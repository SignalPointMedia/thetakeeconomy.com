# Prototype (pre-skill-driven-box)

These are single-file HTML bundles generated in earlier working sessions,
kept here as historical/reference material. They predate — and do not yet
implement — the skill-driven box architecture described in
[`/ARCHITECTURE.md`](../ARCHITECTURE.md). Per that spec's Known Gaps log
(2026-08-19), this code previously existed only in local git and had not
been pushed anywhere durable; this repo is the fix for that.

- **`The-Signal-Archive.html`** — early catalog/index prototype under the
  project's earlier working name "Signal Archive" (superseded by
  thetakeeconomy.com). Hardcodes `content-box--*` layout inline rather
  than using per-box-type skills.
- **`examples/audio-box-player.html`** — an example rendered audio box
  instance (a "Deep Dive" episode box) from the Box Builder authoring
  tool, useful as a reference for what a composed box output looks like.

Neither file should be treated as the current front end. The real
front-end split (`index.html` / `app.js` / `style.css` / `data.js` /
`builder.html`, per `/ARCHITECTURE.md` §8) has not been added to this
repo yet — bring that over next, from wherever the live working copy
currently is.
