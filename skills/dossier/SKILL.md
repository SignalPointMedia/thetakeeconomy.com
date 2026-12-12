---
name: dossier
description: >
  Box skill for multi-source investigative pieces with a timeline and
  citation blocks. Router match: content built from several sources that
  needs chronological structure and per-claim sourcing. Not for a
  single-subject narrative (use feature-story) or Q&A transcripts (use
  interview).
box_type: dossier
version: 0.1.0
status: draft
---

# Dossier Box

Status: DRAFT skeleton — layout grammar and typography rules below are
placeholders pending confirmation. Do not treat as decided until reviewed.

## Layout grammar

- TODO: timeline component rules, citation-block placement, source-list
  treatment.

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
| timeline-default | reference/images/timeline-default.jpg | Default header treatment for the timeline block | 16:9 | placeholder |

## Resources

- `templates/` — layout templates (empty, pending build-out)
- `scripts/` — compose-time helpers (empty, pending build-out)
- `reference/manifest.json` — authoritative reference-image pointer table
