---
name: feature-story
description: >
  Box skill for long-form editorial features with a lead image, pull quotes,
  and multi-column body. Router match: single-subject narrative pieces with
  a hero image and roughly 800-2000 words. Not for multi-source
  investigations (use dossier) or Q&A transcripts (use interview).
box_type: feature-story
version: 0.1.0
status: draft
---

# Feature Story Box

Status: DRAFT skeleton — layout grammar and typography rules below are
placeholders pending confirmation. Do not treat as decided until reviewed.

## Layout grammar

- TODO: column rules, pull-quote placement, image ratio for the hero slot.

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
| hero-default | reference/images/hero-default.jpg | Default hero crop for the lead image slot | 16:9 | placeholder |

## Resources

- `templates/` — layout templates (empty, pending build-out)
- `scripts/` — compose-time helpers (empty, pending build-out)
- `reference/manifest.json` — authoritative reference-image pointer table
