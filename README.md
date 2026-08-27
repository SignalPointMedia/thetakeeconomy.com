# thetakeeconomy.com — box-based digital magazine

A magazine-style site where every piece of content — feature, dossier,
interview, field note — fits into a "box." Each box type is defined as a
self-contained skill (see `skills/`), and a compose-time router matches
incoming content to the right box skill rather than hardcoding one
template per content type.

## Status

This repository holds:

- `ARCHITECTURE.md` — the consolidated v1.0 architecture spec (box
  system, box-skill model, attention engine, build pipeline).
- `skills/` — draft `SKILL.md` skeletons for the four narrative box
  types, plus the reference-image pointer format.
- `prototype/` — earlier single-file HTML bundles kept as historical
  reference; they predate the skill-driven architecture and are **not**
  the current front end.

The real front-end split described in `ARCHITECTURE.md` §8
(`index.html` / `app.js` / `style.css` / `data.js` / `builder.html`) is
still not in this repo — bring that over from wherever the live working
copy currently is before this becomes the canonical, versioned home for
the project. Per `ARCHITECTURE.md`'s own decisions log, the code
previously existed only in local git and had not been pushed anywhere
durable; this repo (and adding the live front end next) is the fix for
that.

## Layout

```
ARCHITECTURE.md — consolidated architecture spec (source of truth)
skills/          — box-type skills (feature-story, dossier, interview, field-note)
docs/            — supporting specs (reference-image pointer format, etc.)
prototype/       — historical single-file HTML bundles, pre-skill-driven-box
```

See [`ARCHITECTURE.md`](ARCHITECTURE.md) for the full spec,
[`skills/README.md`](skills/README.md) for the box-skill model, and
[`docs/reference-image-pointer-format.md`](docs/reference-image-pointer-format.md)
for how reference images are addressed and resolved.
