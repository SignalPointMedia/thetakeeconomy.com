#!/usr/bin/env python3
"""tte_cite: headless citation records for The Take Economy.

One source record (schemas/source-record.schema.json) in, any receptor out.

  python scripts/tte_cite.py check                  # validate + lint everything (CI runs this)
  python scripts/tte_cite.py validate <record.json>
  python scripts/tte_cite.py lint [paths...]        # Charter C-06 neutral voice
  python scripts/tte_cite.py render <record.json> --to jsonld|csl|citation|claims|planner
  python scripts/tte_cite.py package <record.json> --out <dir>   # all receptors at once

Validation needs the `jsonschema` package. Lint and render use the standard library only.
"""
from __future__ import annotations

import argparse
import copy
import datetime as dt
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCHEMA = ROOT / "schemas" / "source-record.schema.json"
TERMS = ROOT / "ops" / "tte-webmaster" / "references" / "neutral-terms.json"

# Fields written in the site's own voice. These are linted.
# Verbatim quotes, source titles, and keywords are the source's words and are not.
VOICE_FIELDS = [
    ("assertions", "restated"),
    ("assertions", "research_questions"),
    ("appearance.clips", "label"),
    ("csl", "note"),
]

PUBLIC_DROP = {"internal", "neutral_overrides", "amplification_signal"}


# ---------------------------------------------------------------- helpers

def load(path: Path) -> dict:
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def record_paths() -> list[Path]:
    return sorted(ROOT.glob("takes/**/sources/*.json")) + sorted(ROOT.glob("examples/sources/*.json"))


def public(record: dict) -> dict:
    """Copy of the record with every internal-only block removed."""
    r = copy.deepcopy(record)
    for k in PUBLIC_DROP:
        r.pop(k, None)
    if "deliverer" in r:
        r["deliverer"].pop("paid_delivery", None)
    return r


def ts_url(url: str, seconds: int | None) -> str:
    if not seconds:
        return url
    if "youtube.com" in url or "youtu.be" in url:
        sep = "&" if "?" in url else "?"
        return f"{url}{sep}t={seconds}s"
    return f"{url}#t={seconds}"


def csl_date_text(d: dict | None) -> str:
    if not d or "date-parts" not in d:
        return (d or {}).get("literal", "n.d.")
    parts = d["date-parts"][0]
    months = ["January", "February", "March", "April", "May", "June", "July",
              "August", "September", "October", "November", "December"]
    if len(parts) == 3:
        return f"{months[parts[1]-1]} {parts[2]}, {parts[0]}"
    if len(parts) == 2:
        return f"{months[parts[1]-1]} {parts[0]}"
    return str(parts[0])


def iso_date(d: dict | None) -> str | None:
    if not d or "date-parts" not in d:
        return None
    p = d["date-parts"][0]
    return "-".join(f"{v:02d}" if i else str(v) for i, v in enumerate(p))


# ---------------------------------------------------------------- validate

def validate(record: dict, path: str) -> list[str]:
    errors: list[str] = []
    try:
        import jsonschema
    except ImportError:
        return [f"{path}: install jsonschema to validate (pip install jsonschema)"]
    validator = jsonschema.Draft202012Validator(load(SCHEMA), format_checker=jsonschema.FormatChecker())
    for e in sorted(validator.iter_errors(record), key=lambda e: list(e.path)):
        loc = "/".join(str(p) for p in e.path) or "(root)"
        errors.append(f"{path}: {loc}: {e.message}")
    if errors:
        return errors

    clips = {c["id"]: c for c in record["appearance"].get("clips", [])}
    for c in clips.values():
        if "end" in c and c["end"] <= c["start"]:
            errors.append(f"{path}: clip {c['id']}: end must be after start")
    for a in record["assertions"]:
        if a.get("clip") and a["clip"] not in clips:
            errors.append(f"{path}: assertion {a['id']}: clip {a['clip']} does not exist")
    d = record.get("deliverer", {})
    if d.get("paid_delivery") and not record.get("internal", {}).get("payment_record_ref"):
        errors.append(f"{path}: deliverer.paid_delivery is true but internal.payment_record_ref is empty. "
                      "A deliverer is shown as paid only with a payment record on file (take spec, section 2).")
    ids = [a["id"] for a in record["assertions"]]
    if len(ids) != len(set(ids)):
        errors.append(f"{path}: assertion ids must be unique")
    return errors


# ---------------------------------------------------------------- lint (Charter C-06)

def compile_terms() -> list[tuple[re.Pattern, dict]]:
    terms = load(TERMS)["terms"]
    return [(re.compile(rf"\b{t['pattern']}\b", re.IGNORECASE), t) for t in terms]


QUOTE_RE = re.compile(r"“[^”]*”|\"[^\"\n]*\"|<q>.*?</q>|<blockquote>.*?</blockquote>", re.IGNORECASE | re.DOTALL)


def strip_quotes(text: str) -> str:
    """Attributed quotation is the source's voice, not ours. Blank it out, keeping offsets."""
    return QUOTE_RE.sub(lambda m: " " * len(m.group(0)), text)


def scan(text: str, where: str, terms, overrides: set[tuple[str, str]] = frozenset()) -> list[str]:
    hits = []
    clean = strip_quotes(text)
    for rx, t in terms:
        for m in rx.finditer(clean):
            word = m.group(0)
            field = where.split(" ", 1)[-1]
            if (field, word.lower()) in overrides:
                continue
            hits.append(f"{where}: \"{word}\" - {t['why']} Use instead: {t['use_instead']}.")
    return hits


def voice_values(record: dict):
    for a_i, a in enumerate(record.get("assertions", [])):
        if "restated" in a:
            yield f"assertions[{a_i}].restated", a["restated"]
        for q_i, q in enumerate(a.get("research_questions", [])):
            yield f"assertions[{a_i}].research_questions[{q_i}]", q
    for c_i, c in enumerate(record.get("appearance", {}).get("clips", [])):
        yield f"appearance.clips[{c_i}].label", c.get("label", "")
    if "note" in record.get("csl", {}):
        yield "csl.note", record["csl"]["note"]


def lint_record(record: dict, path: str, terms) -> list[str]:
    overrides = {(o["field"], o["term"].lower()) for o in record.get("neutral_overrides", [])}
    hits = []
    for field, value in voice_values(record):
        hits += scan(value, f"{path} {field}", terms, overrides)
    return hits


CLAIM_TEXT_RE = re.compile(r"^\s*(?:-\s*)?text:\s*(.+)$")


def lint_claims_yaml(path: Path, terms) -> list[str]:
    hits = []
    for n, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        m = CLAIM_TEXT_RE.match(line)
        if m:
            value = m.group(1).strip()
            if len(value) >= 2 and value[0] == value[-1] and value[0] in "\"'":
                value = value[1:-1]  # YAML string quotes, not quotation marks
            hits += scan(value, f"{path.relative_to(ROOT)}:{n} text", terms)
    return hits


TAG_RE = re.compile(r"<(script|style)\b.*?</\1>|<[^>]+>", re.IGNORECASE | re.DOTALL)


def lint_prose(path: Path, terms) -> list[str]:
    text = path.read_text(encoding="utf-8")
    if path.suffix == ".html":
        text = re.sub(r"<blockquote\b.*?</blockquote>|<q\b.*?</q>", " ", text, flags=re.I | re.S)
        text = TAG_RE.sub(" ", text)
    else:
        text = "\n".join(l for l in text.splitlines() if not l.lstrip().startswith(">"))
    hits = []
    for n, line in enumerate(text.splitlines(), 1):
        hits += scan(line, f"{path.relative_to(ROOT)}:{n}", terms)
    return hits


def default_lint_targets() -> list[Path]:
    return (record_paths()
            + sorted(ROOT.glob("takes/**/claims.yaml"))
            + sorted(p for p in ROOT.glob("issues/**/*") if p.suffix in {".html", ".md"}
                     and p.name not in {"PLAN.md", "CORRECTIONS.md"}))


def lint(paths: list[Path]) -> list[str]:
    terms = compile_terms()
    hits = []
    for p in paths:
        p = p.resolve()
        if p.suffix == ".json":
            hits += lint_record(load(p), str(p.relative_to(ROOT)), terms)
        elif p.name.endswith("claims.yaml"):
            hits += lint_claims_yaml(p, terms)
        elif p.suffix in {".html", ".md"}:
            hits += lint_prose(p, terms)
    return hits


# ---------------------------------------------------------------- receptors

def to_csl(record: dict) -> list[dict]:
    item = copy.deepcopy(record["csl"])
    item["id"] = record["id"]
    return [item]


def person_or_org(deliverer: dict | None) -> dict | None:
    if not deliverer:
        return None
    kind = deliverer["kind"]
    t = "Person" if kind in {"individual-creator", "appointee", "elected"} else "Organization"
    return {"@type": t, "name": deliverer["name"]}


def to_jsonld(record: dict) -> dict:
    """Schema.org JSON-LD. Claim + appearance, no ClaimReview: the site reports takes, it does not rate them."""
    r = public(record)
    app, csl = r["appearance"], r["csl"]
    media_type = {"video": "VideoObject", "audio": "AudioObject", "text": "Article"}[app["format"]]
    media: dict = {"@type": media_type, "@id": app["url"], "name": csl["title"], "url": app["url"]}
    if iso_date(csl.get("issued")):
        media["uploadDate" if app["format"] == "video" else "datePublished"] = iso_date(csl["issued"])
    if app.get("thumbnail_url"):
        media["thumbnailUrl"] = app["thumbnail_url"]
    if app.get("embed_url"):
        media["embedUrl"] = app["embed_url"]
    if app.get("duration_seconds"):
        media["duration"] = f"PT{app['duration_seconds']}S"
    if r.get("deliverer"):
        media["author"] = person_or_org(r["deliverer"])
    if app.get("clips"):
        media["hasPart"] = []
        for c in app["clips"]:
            clip = {"@type": "Clip", "name": c["label"], "startOffset": c["start"],
                    "url": ts_url(app["url"], c["start"])}
            if "end" in c:
                clip["endOffset"] = c["end"]
            media["hasPart"].append(clip)
    if r.get("keywords"):
        media["keywords"] = ", ".join(r["keywords"])

    claims = []
    clips = {c["id"]: c for c in app.get("clips", [])}
    for a in r["assertions"]:
        claim = {"@type": "Claim", "text": a.get("verbatim") or a["restated"], "appearance": {"@id": app["url"]}}
        if a.get("verbatim"):
            claim["description"] = a["restated"]
        if r.get("deliverer"):
            claim["author"] = person_or_org(r["deliverer"])
        if a.get("clip") in clips:
            claim["appearance"] = {"@type": "Clip", "url": ts_url(app["url"], clips[a["clip"]]["start"]),
                                   "isPartOf": {"@id": app["url"]}}
        claims.append(claim)
    return {"@context": "https://schema.org", "@graph": [media] + claims}


def to_citation(record: dict) -> str:
    """Box citation block (Charter C-03), markdown. For APA/MLA/Chicago, feed the CSL output to citeproc or pandoc."""
    r = public(record)
    csl, app = r["csl"], r["appearance"]
    who = (r.get("deliverer") or {}).get("name") or (csl.get("author") or [{}])[0].get("literal", "")
    parts = [p for p in [who, f"\"{csl['title']}\"", csl.get("publisher") or app.get("platform"),
                         csl_date_text(csl.get("issued"))] if p]
    lines = [f"- {', '.join(parts)}. [{app['url']}]({app['url']})"]
    for c in app.get("clips", []):
        end = f"–{c['end']//60}:{c['end']%60:02d}" if "end" in c else ""
        lines.append(f"  - {c['start']//60}:{c['start']%60:02d}{end} {c['label']}: "
                     f"[{ts_url(app['url'], c['start'])}]({ts_url(app['url'], c['start'])})")
    return "\n".join(lines) + "\n"


def to_claims(record: dict) -> str:
    """claims.yaml seed. Attribution claims only: 'the source said X' is checkable against the clip itself.
    Whether X is true is research (see the planner receptor), and is added by fact-check, not here."""
    r = public(record)
    app = r["appearance"]
    clips = {c["id"]: c for c in app.get("clips", [])}
    out = [f"# Seed from source record {r['id']}. Merge into takes/<n>-<slug>/claims.yaml; renumber K ids if needed.",
           f"take: {r['take']['issue']}", "restatement_frozen: false", "claims:"]
    for i, a in enumerate(r["assertions"], 1):
        clip = clips.get(a.get("clip"))
        url = ts_url(app["url"], clip["start"]) if clip else app["url"]
        note = clip["label"] if clip else "Whole source"
        out += [f"  - id: K{i}",
                f"    text: {json.dumps(a['restated'], ensure_ascii=False)}",
                "    sources:",
                f"      - url: {url}",
                f"        note: {json.dumps(note + ' (source record ' + r['id'] + ', ' + a['id'] + ')', ensure_ascii=False)}",
                "    status: unverified",
                "    checked_by: null",
                "    disputed_by: []"]
    return "\n".join(out) + "\n"


def to_planner(record: dict, today: str | None = None) -> str:
    """WORKING-README.md in the Planner parse-contract shape (exact ## headers)."""
    r = public(record)
    today = today or dt.date.today().isoformat()
    who = (r.get("deliverer") or {}).get("name", "the source")
    n = r["take"]["issue"]
    app = r["appearance"]
    clips = {c["id"]: c for c in app.get("clips", [])}
    nxt = []
    for a in r["assertions"]:
        qs = a.get("research_questions") or [f"Find a primary source for: {a['restated']}"]
        for q in qs:
            nxt.append(f"- [{a['id']}] {q}")
    nxt.append(f"- Add each finding to `takes/{n}-<slug>/claims.yaml` as a new claim with its source URL and status `unverified`; fact-check sets `verified`.")
    nxt.append("- Run `python scripts/tte_cite.py check` before opening the PR.")
    kw = sorted({k for a in r["assertions"] for k in a.get("keywords", [])} | set(r.get("keywords", [])))
    related = [f"- Source: {app['url']}",
               f"- Source record: `takes/{n}-<slug>/sources/{r['id']}.json`",
               f"- Claims ledger: `takes/{n}-<slug>/claims.yaml`"]
    for c in clips.values():
        related.append(f"- Clip {c['id']} ({c['label']}): {ts_url(app['url'], c['start'])}")
    return "\n".join([
        f"# Research take #{n}: {r['csl']['title']} - Working Notes",
        "",
        "**Status:** Active",
        f"**Last Updated:** {today}",
        "",
        "## Where I Left Off",
        "",
        f"Source record `{r['id']}` created from {who} ({app['format']}). "
        f"{len(r['assertions'])} assertion(s) extracted. None checked yet.",
        "",
        "## What's Next",
        "",
        *nxt,
        "",
        "## Related Files",
        "",
        *related,
        "",
        "## What's Been Done",
        "",
        f"- Source record created {today}",
        "",
        "## Notes",
        "",
        f"Keywords: {', '.join(kw) if kw else 'none'}.",
        "Write findings in neutral voice (Charter C-06): say what each source said, never rate it in our words.",
        "Never record or publish who paid for a take (take spec, section 2).",
        "",
    ])


RECEPTORS = {
    "jsonld": lambda r: json.dumps(to_jsonld(r), indent=2, ensure_ascii=False) + "\n",
    "csl": lambda r: json.dumps(to_csl(r), indent=2, ensure_ascii=False) + "\n",
    "citation": to_citation,
    "claims": to_claims,
    "planner": to_planner,
}


# ---------------------------------------------------------------- cli

def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("check", help="validate every source record and lint every take and issue file")
    v = sub.add_parser("validate"); v.add_argument("paths", nargs="+", type=Path)
    l = sub.add_parser("lint"); l.add_argument("paths", nargs="*", type=Path)
    r = sub.add_parser("render"); r.add_argument("path", type=Path)
    r.add_argument("--to", required=True, choices=sorted(RECEPTORS)); r.add_argument("--out", type=Path)
    pk = sub.add_parser("package", help="write every receptor for one record into a folder")
    pk.add_argument("path", type=Path); pk.add_argument("--out", required=True, type=Path)
    args = ap.parse_args(argv)

    if args.cmd == "package":
        rec = load(args.path)
        errs = validate(rec, str(args.path))
        terms = compile_terms()
        errs += lint_record(rec, str(args.path), terms)
        if errs:
            print("\n".join(errs), file=sys.stderr); return 1
        args.out.mkdir(parents=True, exist_ok=True)
        files = {"jsonld": "source.jsonld", "csl": "source.csl.json", "citation": "citation.md",
                 "claims": "claims.seed.yaml", "planner": "WORKING-README.md"}
        for name, fname in files.items():
            (args.out / fname).write_text(RECEPTORS[name](rec), encoding="utf-8")
        print(f"tte_cite: wrote {len(files)} files to {args.out}")
        return 0

    if args.cmd == "render":
        rec = load(args.path)
        errs = validate(rec, str(args.path))
        if errs:
            print("\n".join(errs), file=sys.stderr); return 1
        out = RECEPTORS[args.to](rec)
        if args.out:
            args.out.write_text(out, encoding="utf-8")
        else:
            sys.stdout.write(out)
        return 0

    problems: list[str] = []
    if args.cmd in {"check", "validate"}:
        paths = args.paths if args.cmd == "validate" else record_paths()
        for p in paths:
            problems += validate(load(p), str(Path(p).resolve().relative_to(ROOT)))
    if args.cmd in {"check", "lint"}:
        paths = (args.paths or default_lint_targets()) if args.cmd == "lint" else default_lint_targets()
        hits = lint(paths)
        if hits:
            problems.append("Neutral voice (Charter C-06) - our own words carry no verdict:")
            problems += [f"  {h}" for h in hits]
            problems.append("Fix the wording, put the source's words in quotation marks, or add a neutral_overrides "
                            "entry approved by Colin Mattis.")
    if problems:
        print("\n".join(problems), file=sys.stderr)
        return 1
    print("tte_cite: OK")
    return 0


if __name__ == "__main__":
    sys.exit(main())
