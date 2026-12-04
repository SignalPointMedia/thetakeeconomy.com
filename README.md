# thetakeeconomy.com — box-based digital magazine

A magazine-style site where every piece of content — feature, dossier,
interview, field note — fits into a "box." Each box type is defined as a
self-contained skill (see `skills/`), and a compose-time router matches
incoming content to the right box skill rather than hardcoding one
template per content type.

## Status

This repository now holds both the live front end and the architecture
docs, merged 2026-08-27 from two previously separate repos (the working
front end had ended up in `signal-archive`, an earlier working name for
this project, while the architecture skeleton was built here):

- `index.html` / `issue.html` / `builder.html` / `app.js` / `builder.js`
  / `reader.js` / `data.js` / `style.css` / `base.css` / `reader.css` /
  `builder.css` / `assets/` — the real, working front end.
- `ARCHITECTURE.md` — the consolidated v1.0 architecture spec (box
  system, box-skill model, attention engine, build pipeline).
- `skills/` — draft `SKILL.md` skeletons for the four narrative box
  types, plus the reference-image pointer format. Not yet wired up to
  the front end above — the front end still hardcodes `content-box--*`
  layout in `app.js`/`style.css` rather than compiling from these skills.
- `prototype/` — superseded, single-file HTML bundles kept only as
  historical reference.

## Operations

- [`CHARTER.md`](CHARTER.md): the Editorial Charter. These are the reader-facing promises every issue is checked against before it publishes.
- [`ops/tte-webmaster/`](ops/tte-webmaster/SKILL.md): the webmaster skill (Fugue Voice I). It covers take intake, issue composition, verification, and site health.
- [`ops/take-check/`](ops/take-check/SKILL.md): the Take check skill (PROPOSAL). It fact-checks a contributor's Take and produces the Penalty Box entries, the contributor's record, and the falsehood match search. Design: [`docs/take-management-spec.md`](docs/take-management-spec.md).
- [`docs/source-work-map.md`](docs/source-work-map.md): one map of all source-related work (finding Takes, fetching, recording, grading evidence, screening outlets, voice), with the overlaps and the rulings still open.
- Takes come in through the **Submit a take** issue form and are tracked in `takes/`; issue plans live in `issues/`.
- [`docs/citation-template.md`](docs/citation-template.md): the headless citation template. One source record per clip renders JSON-LD, CSL-JSON, the box citation block, a claims seed, and a Planner research task (`scripts/tte_cite.py`). The `tte-check` workflow runs the Charter C-06 neutral-voice lint on every push and PR.

## Pages

| File | Description |
|---|---|
| `index.html` | Catalog/index page — a gallery of boxes sized by weight; resize handles cycle sm/md/lg/xl and the grid reflows. Filter chips, dark mode, full SEO metadata (Open Graph, JSON-LD `CollectionPage`). |
| `issue.html` | Single-issue page — an Archive.org-style flipbook reader (two-page spread, thumbnails, deep-zoom modal) plus a boxed-content section demonstrating headline/image/body/ad/quote/meta box types. |
| `builder.html` | "Box Builder" — the AI-authoring concept tool: Audio/Video/Image/AI skill folders hold discoverable references; selecting one renders a live preview using the same box templates as `issue.html`. |

Known open item (from the original build): `issue.html` is a standalone
flipbook destination page, but the goal per `ARCHITECTURE.md` §3 is for
page-turning to be a scroll-driven overlay on top of normal boxed pages,
not a separate page you navigate to. That reconciliation hasn't been
done yet.

## Running locally

No build step — static files only.

```bash
python3 -m http.server 3000
```

Then open `http://localhost:3000/index.html`. Use `python3 -m http.server`,
not `npx serve --single` — the latter 301-redirects and strips query
strings, which breaks issue navigation (`issue.html?v=12`).

## Layout

```
index.html / issue.html / builder.html   Pages
base.css / style.css                     Design tokens, typography, box-weight grid
reader.css / reader.js                   Flipbook reader + deep-zoom modal
builder.css / builder.js                 Box Builder tool
app.js                                    Theme toggle, mobile nav, gallery reflow logic
data.js                                   Sample catalog, issue, and builder reference data
assets/covers/, assets/scans/            Generated cover art and spread scans
ARCHITECTURE.md                          Consolidated architecture spec (source of truth)
skills/                                   Box-type skills (feature-story, dossier, interview, field-note)
docs/                                     Supporting specs (reference-image pointer format, etc.)
prototype/                                Superseded single-file HTML bundles
```

## Structure atlas

[`atlas/ATLAS.md`](atlas/ATLAS.md) is the front door to this repository's
structure: every part of the repo as a labelled box (`box.yaml`), with
generated maps. An atlas box is a part of the repository, not a magazine box;
the magazine's box types are the Magazine Box Types box (`skills/`).

See [`ARCHITECTURE.md`](ARCHITECTURE.md) for the full spec,
[`skills/README.md`](skills/README.md) for the box-skill model, and
[`docs/reference-image-pointer-format.md`](docs/reference-image-pointer-format.md)
for how reference images are addressed and resolved.
