#!/usr/bin/env python3
"""Take check: convert a caption transcript, validate a check file, render its outputs.

Usage:
  take_check.py transcript <raw-captions.txt> <transcript.md>
  take_check.py validate <check.yaml>
  take_check.py render <check.yaml> [--pattern-min 3]
  take_check.py tally <folder-containing-checks>

`render` writes to an `out/` folder next to the check file. It refuses to
write anything while `validate` reports an error.
"""
import json
import re
import sys
from pathlib import Path

import yaml

KINDS = {"fact", "opinion", "speculation"}
VERDICTS = {"held", "false", "open", "not-checkable", "skipped"}
OPEN_REASONS = {"overstated", "disputed", "beyond-disclosure", "unresolved"}
WORDINGS = {"same", "close", "different-words"}
TIME_TOLERANCE = 15  # seconds between `time` and where the quote is found


def secs(mmss):
    parts = [int(p) for p in str(mmss).split(":")]
    return parts[0] * 60 + parts[1] if len(parts) == 2 else parts[0] * 3600 + parts[1] * 60 + parts[2]


def mmss(s):
    return f"{s // 60:02d}:{s % 60:02d}"


def norm(text):
    return re.sub(r"\s+", " ", str(text)).strip()


def cmd_transcript(raw_path, out_path):
    """Turn `{ts:895} words` caption text into `[14:55] words` lines."""
    raw = Path(raw_path).read_text()
    parts = re.split(r"\{ts:(\d+)\}", raw.replace("\n", " "))[1:]
    if not parts:
        sys.exit("No {ts:N} markers found. Is this the caption text returned for the video?")
    lines = [f"[{mmss(int(parts[i]))}] {norm(parts[i + 1])}" for i in range(0, len(parts), 2)]
    Path(out_path).write_text("\n".join(lines) + "\n")
    print(f"{len(lines)} caption lines written to {out_path} (last at {lines[-1][:7]})")


def read_transcript(path):
    rows = []
    for line in Path(path).read_text().splitlines():
        m = re.match(r"\[(\d+:\d\d(?::\d\d)?)\]\s*(.*)", line)
        if m:
            rows.append((secs(m.group(1)), m.group(2)))
    return rows


def find_quote(rows, quote):
    """Return the timestamp of the caption line where the quote starts, or None."""
    text, starts = "", []
    for ts, words in rows:
        starts.append((len(text), ts))
        text += norm(words) + " "
    pos = text.find(norm(quote))
    if pos < 0:
        return None
    return max(ts for offset, ts in starts if offset <= pos)


def load(path):
    path = Path(path)
    check = yaml.safe_load(path.read_text())
    for st in check.get("statements") or []:
        if st.get("verdict") is False:  # YAML reads an unquoted `false` as a boolean
            st["verdict"] = "false"
    return check, path.parent


def validate(check, base):
    errors = []
    need = lambda cond, msg: errors.append(msg) if not cond else None

    for field in ("check", "topic", "take_summary", "checked", "checked_by"):
        need(check.get(field), f"intake: `{field}` is required")
    src = check.get("source") or {}
    for field in ("url", "platform", "contributor", "published"):
        need(src.get(field), f"intake: `source.{field}` is required")
    seg = src.get("segment") or {}
    need(seg.get("start") and seg.get("end"), "intake: `source.segment.start` and `.end` are required")
    tr = check.get("transcript") or {}
    need(tr.get("kind") in {"auto-captions", "publisher-captions", "human"},
         "intake: `transcript.kind` must be auto-captions, publisher-captions, or human")
    rows = []
    if tr.get("file") and (base / tr["file"]).exists():
        rows = read_transcript(base / tr["file"])
    need(rows, "intake: `transcript.file` is missing or has no [mm:ss] lines")
    if errors:
        return errors

    start, end = secs(seg["start"]), secs(seg["end"])
    statements = check.get("statements") or []
    need(statements, "no statements listed")
    seen = set()
    for st in statements:
        sid = st.get("id", "?")
        need(sid not in seen, f"{sid}: duplicate id")
        seen.add(sid)
        kind, verdict = st.get("kind"), st.get("verdict")
        need(kind in KINDS, f"{sid}: kind must be one of {sorted(KINDS)}")
        need(verdict in VERDICTS, f"{sid}: verdict must be one of {sorted(VERDICTS)}")
        need(st.get("quote"), f"{sid}: quote is required")
        need(st.get("time"), f"{sid}: time is required")
        if not (st.get("quote") and st.get("time")):
            continue
        at = secs(st["time"])
        need(start <= at <= end, f"{sid}: time {st['time']} is outside the segment")
        found = find_quote(rows, st["quote"])
        if found is None:
            errors.append(f"{sid}: quote is not in the transcript word for word")
        elif abs(found - at) > TIME_TOLERANCE:
            errors.append(f"{sid}: quote starts at {mmss(found)}, not {st['time']}")

        sources = st.get("sources") or []
        for i, s in enumerate(sources, 1):
            need(s.get("url") and s.get("supports"), f"{sid}: source {i} needs `url` and `supports`")
        if kind in {"opinion", "speculation"}:
            need(verdict in {"not-checkable", "skipped"},
                 f"{sid}: an {kind} cannot be given a verdict; use not-checkable")
        if verdict in {"held", "false", "open"}:
            need(kind == "fact", f"{sid}: only a fact can be {verdict}")
            need(st.get("record"), f"{sid}: `record` (what the evidence shows) is required")
        if verdict == "held":
            need(len(sources) >= 1, f"{sid}: held needs at least one source")
        if verdict == "open":
            need(st.get("open_reason") in OPEN_REASONS, f"{sid}: open_reason must be one of {sorted(OPEN_REASONS)}")
        if verdict == "false":
            need(len(sources) >= 2, f"{sid}: false needs at least two sources")
            need(any(s.get("type") == "primary" for s in sources), f"{sid}: false needs a primary source")
            need(st.get("audio_confirmed") is True, f"{sid}: false needs audio_confirmed: true")
            sc = st.get("second_check")
            need(sc and sc != check.get("checked_by"), f"{sid}: false needs a second_check by someone else")
            need(st.get("false_statement"), f"{sid}: false needs `false_statement` (the Penalty Box wording)")
            need((st.get("match_search") or {}).get("run"), f"{sid}: false needs a match_search with a `run` date")
            for i, m in enumerate(st.get("matches") or [], 1):
                for field in ("url", "who", "date", "quote", "wording"):
                    need(m.get(field), f"{sid}: match {i} needs `{field}`")
                need(m.get("wording") in WORDINGS, f"{sid}: match {i} wording must be one of {sorted(WORDINGS)}")
    return errors


def tally(statements):
    count = lambda v: sum(1 for s in statements if s["verdict"] == v)
    held, false, open_ = count("held"), count("false"), count("open")
    return {"checkable": held + false + open_, "held": held, "false": false, "open": open_,
            "not_checkable": count("not-checkable"), "skipped": count("skipped")}


def jump_url(url, at):
    if "youtube.com/watch" in url or "youtu.be/" in url:
        return f"{url}{'&' if '?' in url else '?'}t={at}"
    return None


def cmd_render(path, pattern_min):
    check, base = load(path)
    errors = validate(check, base)
    if errors:
        sys.exit("Not rendered. Fix these first:\n- " + "\n- ".join(errors))
    out = base / "out"
    out.mkdir(exist_ok=True)
    src, statements = check["source"], check["statements"]
    counts = tally(statements)

    # 1. Contributor record. `public` is what a reader may see; `internal` stays with us.
    record = {"check": check["check"], "contributor": src["contributor"], "handle": src.get("handle"),
              "topic": check["topic"], "checked": str(check["checked"]),
              "public": {"held": counts["held"], "false": counts["false"]},
              "internal": counts}
    (out / "record.json").write_text(json.dumps(record, indent=2) + "\n")

    # 2. Penalty Box entries and one folder per falsehood.
    entries = []
    for st in (s for s in statements if s["verdict"] == "false"):
        fid = f"{check['check']}-{st['id'].lower()}"
        matches = [m for m in st.get("matches") or [] if m.get("confirmed") is True]
        others = {m["who"] for m in matches if m["who"] != src["contributor"]}
        pattern = len(others) >= pattern_min
        entries.append({"id": fid, "contributor": src["contributor"], "time": st["time"],
                        "jump_url": jump_url(src["url"], secs(st["time"])),
                        "statement": st["false_statement"], "record": norm(st["record"]),
                        "sources": [s["url"] for s in st["sources"]],
                        "result": f"falsehoods/{fid}/", "also_said_by": len(others), "pattern": pattern})
        folder = out / "falsehoods" / fid
        folder.mkdir(parents=True, exist_ok=True)
        md = [f"# {st['false_statement']}", "",
              f"Said by {src['contributor']} at {st['time']} ({src['url']}), published {src['published']}.", "",
              f"> {norm(st['quote'])}", "", "## What the record shows", "", norm(st["record"]), ""]
        md += [f"- {s['url']}: {norm(s['supports'])}" for s in st["sources"]]
        md += ["", "## Where else this has been said", "",
               f"Searched {st['match_search']['run']}. {len(matches)} confirmed, from {len(others)} other sources.", ""]
        if matches:
            md += ["| Date | Who | Where | Wording | Their words |", "|---|---|---|---|---|"]
            md += [f"| {m['date']} | {m['who']} | {m['url']} | {m['wording']} | {norm(m['quote'])} |"
                   for m in sorted(matches, key=lambda m: str(m["date"]))]
        (folder / "magazine.md").write_text("\n".join(md) + "\n")
        if pattern:
            first = min(matches, key=lambda m: str(m["date"]))
            same = sum(1 for m in matches if m["wording"] == "same")
            hand = [f"# Investigator handoff: {st['false_statement']}", "",
                    f"Falsehood id: `{fid}`. Prepared {check['checked']} by {check['checked_by']}.", "",
                    "## What is established", "",
                    f"- The statement is false. {norm(st['record'])}",
                    f"- {len(others)} sources other than {src['contributor']} have said it "
                    f"(threshold for a pattern: {pattern_min}).",
                    f"- Earliest instance found: {first['who']}, {first['date']}, {first['url']}",
                    f"- {same} of {len(matches)} instances use the same wording.", "",
                    "## What is not established", "",
                    "- Where the statement started. The earliest instance found is the earliest found, not the origin.",
                    "- Why it spread. Nothing here shows coordination, payment, or intent.",
                    "- Whether the search found every instance.", "",
                    "## Searches run", ""]
            hand += [f"- {q}" for q in st["match_search"].get("queries", [])]
            hand += ["", "## Instances", "", "See `magazine.md` in this folder."]
            (folder / "handoff.md").write_text("\n".join(hand) + "\n")
    (out / "penalty-box.json").write_text(json.dumps(entries, indent=2) + "\n")

    # 3. Internal result table. Never published: it describes statements we leave alone.
    md = [f"# Take check (internal): {check['check']}", "",
          f"{src['contributor']}, {src['url']}, segment {src['segment']['start']} to {src['segment']['end']}. "
          f"Checked {check['checked']} by {check['checked_by']}. Transcript: {check['transcript']['kind']}.", "",
          f"**The Take:** {norm(check['take_summary'])}", "",
          "| # | Time | Their words | Kind | Verdict | What the evidence shows | Sources |", "|---|---|---|---|---|---|---|"]
    for st in statements:
        verdict = st["verdict"] + (f" ({st['open_reason']})" if st["verdict"] == "open" else "")
        links = " ".join(f"[{i}]({s['url']})" for i, s in enumerate(st.get("sources") or [], 1))
        md.append(f"| {st['id']} | {st['time']} | {norm(st['quote'])} | {st['kind']} | {verdict} | "
                  f"{norm(st.get('record') or st.get('note') or '')} | {links} |")
    md += ["", f"Held up: {counts['held']}. False: {counts['false']}. Left to the Town Square: {counts['open']}. "
               f"Not checkable: {counts['not_checkable']}. Skipped: {counts['skipped']}."]
    (out / "result.md").write_text("\n".join(md) + "\n")

    patterns = sum(1 for e in entries if e["pattern"])
    print(f"Rendered {check['check']}: held {counts['held']}, false {counts['false']}, open {counts['open']}, "
          f"not checkable {counts['not_checkable']}, skipped {counts['skipped']}. "
          f"Penalty Box entries: {len(entries)}. Patterns: {patterns}. Output: {out}")


def cmd_tally(folder):
    totals = {}
    for path in sorted(Path(folder).rglob("out/record.json")):
        rec = json.loads(path.read_text())
        t = totals.setdefault(rec["contributor"], {"checks": 0, "held": 0, "false": 0})
        t["checks"] += 1
        t["held"] += rec["public"]["held"]
        t["false"] += rec["public"]["false"]
    for who, t in sorted(totals.items()):
        print(f"{who}: {t['checks']} checks, {t['held']} held up, {t['false']} false")


def main(argv):
    if len(argv) >= 4 and argv[1] == "transcript":
        cmd_transcript(argv[2], argv[3])
    elif len(argv) == 3 and argv[1] == "validate":
        check, base = load(argv[2])
        errors = validate(check, base)
        if errors:
            sys.exit("\n".join(errors))
        print(f"OK: {len(check['statements'])} statements, {tally(check['statements'])}")
    elif len(argv) >= 3 and argv[1] == "render":
        pattern_min = int(argv[argv.index("--pattern-min") + 1]) if "--pattern-min" in argv else 3
        cmd_render(argv[2], pattern_min)
    elif len(argv) == 3 and argv[1] == "tally":
        cmd_tally(argv[2])
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main(sys.argv)
