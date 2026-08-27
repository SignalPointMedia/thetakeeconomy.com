# thetakeeconomy.com — box-based digital magazine

A magazine-style site where every piece of content — feature, dossier,
interview, field note — fits into a "box." Each box type is defined as a
self-contained skill (see `skills/`), and a compose-time router matches
incoming content to the right box skill rather than hardcoding one
template per content type.

## Status

This repository currently holds the **skill architecture skeleton only**:
folder structure, draft `SKILL.md` files, and the reference-image pointer
format. The site's actual front end (`index.html`, `issue.html`,
`app.js`, `style.css`, etc.) and the working prototype are not yet in
this repo — bring those over from wherever they currently live before
this becomes the canonical, versioned home for the project.

## Layout

```
skills/     — box-type skills (feature-story, dossier, interview, field-note)
docs/       — architecture specs (reference-image pointer format, etc.)
```

See [`skills/README.md`](skills/README.md) for the box-skill model and
[`docs/reference-image-pointer-format.md`](docs/reference-image-pointer-format.md)
for how reference images are addressed and resolved.
