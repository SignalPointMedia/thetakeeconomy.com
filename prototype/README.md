# Prototype (superseded)

**Superseded 2026-08-27:** the real, multi-file front end (`index.html`,
`issue.html`, `builder.html`, `app.js`, etc.) now lives at the repo root
— merged in from the `signal-archive` repo, which held the actual working
code. The single-file bundles below are earlier, rougher exports and are
kept only as historical/reference material. They predate — and do not
implement — the skill-driven box architecture described in
[`/ARCHITECTURE.md`](../ARCHITECTURE.md).

- **`The-Signal-Archive.html`** — early catalog/index prototype under the
  project's earlier working name "Signal Archive" (superseded by
  thetakeeconomy.com). Hardcodes `content-box--*` layout inline rather
  than using per-box-type skills.
- **`examples/audio-box-player.html`** — an example rendered audio box
  instance (a "Deep Dive" episode box) from the Box Builder authoring
  tool, useful as a reference for what a composed box output looks like.

Neither file should be treated as the current front end — use the real
`index.html` / `app.js` / `style.css` / `data.js` / `builder.html` at the
repo root instead.
