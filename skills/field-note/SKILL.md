---
name: field-note
description: >
  Box skill for short-form dispatches. Router match: brief, single-item
  observational pieces, shorter than a feature-story and without the
  multi-source structure of dossier or the Q&A structure of interview.
  Confirmed by ARCHITECTURE.md §2.3 (2026-08-19): "field-note — short-form
  dispatch."
box_type: field-note
version: 0.1.0
status: draft
---

# Field Note Box

Status: DRAFT skeleton. The box type itself is confirmed
(`/ARCHITECTURE.md` §2.3: "field-note — short-form dispatch"), but exact
length bounds, layout grammar, and typography are not yet specified —
those below are still placeholders pending confirmation.

## Layout grammar

- TODO — needs definition (length bounds, image treatment, whether it
  supports pull-quotes).

## Typography constraints

- TODO.

## SEO markup requirements

- TODO.

## Reference Images

Resolved by `ref_key`, never by file name or list position. See
`reference/manifest.json` for the machine-readable version this table
must match — see `/docs/reference-image-pointer-format.md` for the full
format spec.

| ref_key | file | purpose | ratio | status |
|---|---|---|---|---|
| note-default | reference/images/note-default.jpg | Placeholder default image slot | 4:5 | placeholder |

## Resources

- `templates/` — layout templates (empty, pending build-out)
- `scripts/` — compose-time helpers (empty, pending build-out)
- `reference/manifest.json` — authoritative reference-image pointer table
