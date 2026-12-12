---
name: feature-story
description: >
  Renders long-form feature articles with a headline, hero image,
  pull-quotes, and body columns. Router match: a content record's type is
  "Feature" — multi-paragraph editorial pieces with a lead image and at
  least one pull-quote, distinct from short-form field notes (field-note)
  or single-source interviews (interview).
box_type: feature-story
version: 0.2.0
status: draft
---

# Feature Story Box

Status: DRAFT, layout grammar carried over from an earlier retrofit draft
(`feature-story-SKILL.md-retrofit-example.md`, 2026-08-17 session) — real
content, not a placeholder, but not yet implemented against live
`data.js`/`style.css`. Renders `data.js` records of type `Feature` into
the `content-box--feature` markup used on both the catalog card (compact)
and issue page (full) presentations.

## Layout grammar

- Hero image: 16:9, full box width, caption below in `Space Mono` per
  house style.
- Headline: `Fraunces` 32-40px depending on editorial weight tier.
- Body: two-column above 768px, single column below; max 720px measure
  per column.
- Pull-quote: inserted after the 2nd paragraph if body exceeds 400 words,
  styled per `reference/pullquote-style.md` (not yet authored).
- SEO: emit `Article` JSON-LD block with `headline`, `datePublished`,
  `author`.

## Presentation modes

- **Catalog card** — `templates/catalog-card.html` (not yet created):
  headline + deck + hero thumbnail only.
- **Issue page** — `templates/issue-full.html` (not yet created): full
  body, pull-quotes, byline block.
- **Scroll-strip spread** — `templates/scroll-spread.html` (pending — see
  known gap in issue.html reconciliation, `/ARCHITECTURE.md` §3).

## When to defer to reference files

- Non-standard pull-quote placement (mid-sentence break, run-around
  image) -> `reference/pullquote-style.md` (not yet authored).
- Multi-author bylines -> `reference/byline-formats.md` (not yet
  authored).
- Accessibility requirements for the deep-zoom hero variant ->
  `reference/a11y-deepzoom.md` (not yet authored).

## Build-time contract

Input: one `data.js` record with `type: "Feature"`.
Output: HTML fragment matching the current `content-box--feature` DOM
shape, so `style.css` selectors keep working unchanged during the
transition.

## Reference Images

Resolved by `ref_key`, never by file name or list position. See
`reference/manifest.json` for the machine-readable version this table
must match — see `/docs/reference-image-pointer-format.md` for the full
format spec.

| ref_key | file | purpose | ratio | status |
|---|---|---|---|---|
| hero-default | reference/images/hero-default.jpg | Default hero crop for the lead image slot | 16:9 | placeholder |

## Resources

- `templates/` — layout templates (empty, pending build-out: see
  Presentation modes above for expected filenames)
- `scripts/` — compose-time helpers (empty, pending build-out)
- `reference/manifest.json` — authoritative reference-image pointer table
