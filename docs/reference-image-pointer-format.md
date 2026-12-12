# Reference-Image Pointer Format for Box Skills

Status: DRAFT — for review before any box-type SKILL.md is written against it.
Applies to: thetakeeconomy.com box-skill architecture (feature-story, dossier, interview, field-note, and the Audio/Video/Image/AI folders in Box Builder).

## Problem this solves

The Box Builder preview once showed the same image regardless of which reference a user selected in the sidebar. Root cause of that class of bug is **implicit resolution** — the preview grabbed "whatever was last loaded" or picked by list position instead of resolving an explicit, stable identifier. This format fixes that by making every reference image addressable by a named key (`ref_key`) that never changes even if the underlying file is swapped, reordered, or renamed.

It also keeps the tiering discipline intact: the router (Tier 1) never touches image bytes — it only ever sees skill name + description. Compose (Tier 2) reads this pointer table to know what's available. The actual image bytes are opened only at Tier 3, on demand, when a `ref_key` is resolved.

## Where it lives

```
skills/<box-type>/
  SKILL.md                  # Tier 1 metadata + Tier 2 body (includes the pointer table below)
  reference/
    manifest.json            # machine-readable mirror of the pointer table — source of truth for tooling
    images/
      hero-default.jpg
      hero-portrait.jpg
      pull-quote-bg.png
  templates/
  scripts/
```

`SKILL.md` carries the human-readable version for anyone reading/authoring the skill. `reference/manifest.json` carries the machine-readable version that Box Builder and the compose-time router actually resolve against — parsing markdown tables at runtime is exactly the kind of fragility that caused the original bug, so the manifest is the authoritative source and the SKILL.md table must stay in sync with it.

## SKILL.md frontmatter (unchanged, Tier 1)

```yaml
---
name: feature-story
description: >
  Box skill for long-form editorial features with a lead image, pull quotes,
  and multi-column body. Router match: single-subject narrative pieces with
  a hero image and 800-2000 words. Not for multi-source investigations (use
  dossier) or Q&A transcripts (use interview).
box_type: feature-story
version: 1.2.0
---
```

Do not add image data to frontmatter. The router only ever loads this block; keeping it free of asset references is what keeps Tier 1 cheap even with dozens of box types installed.

## Reference Images section (Tier 2 body)

Add this section to the SKILL.md body, after the layout grammar:

```markdown
## Reference Images

Resolved by `ref_key`, never by file name or list position. See
`reference/manifest.json` for the machine-readable version this table
must match.

| ref_key         | file                              | purpose                                   | ratio | status |
|------------------|-----------------------------------|--------------------------------------------|-------|--------|
| hero-default     | reference/images/hero-default.jpg | Default hero crop for the lead image slot  | 16:9  | active |
| hero-portrait    | reference/images/hero-portrait.jpg| Mobile-first portrait alt for the hero     | 4:5   | active |
| pull-quote-bg    | reference/images/pull-quote-bg.png| Background texture for pull-quote blocks   | 1:1   | active |
```

## reference/manifest.json (Tier 3, authoritative)

```json
{
  "box_type": "feature-story",
  "skill_version": "1.2.0",
  "images": [
    {
      "ref_key": "hero-default",
      "file": "reference/images/hero-default.jpg",
      "purpose": "Default hero crop for the lead image slot",
      "ratio": "16:9",
      "alt_text": "Default lead-image crop for feature-story boxes",
      "status": "active"
    },
    {
      "ref_key": "hero-portrait",
      "file": "reference/images/hero-portrait.jpg",
      "purpose": "Mobile-first portrait alt for the hero",
      "ratio": "4:5",
      "alt_text": "Portrait crop of the lead image for narrow viewports",
      "status": "active"
    },
    {
      "ref_key": "pull-quote-bg",
      "file": "reference/images/pull-quote-bg.png",
      "purpose": "Background texture for pull-quote blocks",
      "ratio": "1:1",
      "alt_text": "Subtle texture behind a pull-quote block",
      "status": "active"
    }
  ]
}
```

Fields:

- `ref_key` — stable identifier, never reused for a different image once published. Kebab-case, `<slot>-<variant>` (e.g. `hero-portrait`, not `image2` or `img-b`).
- `file` — path relative to the skill folder. This is the only field allowed to change when an image is swapped; `ref_key` stays put so every caller that already points at it keeps working.
- `purpose` — one line, why this reference exists, not what it looks like.
- `ratio` — aspect ratio the template expects; the preview must reject or letterbox a file that doesn't match rather than silently stretching it.
- `alt_text` — required for any `ref_key` that can render on a published page (not just in the builder preview).
- `status` — `active`, `deprecated`, or `retired`. See versioning below.

## Resolution contract

1. Box Builder passes a `ref_key`, never a filename or a list index, when a user selects a reference in the sidebar.
2. The compose step looks up `ref_key` in `reference/manifest.json` for the matched box type and reads `file` from that entry. It never infers the file from selection order, load order, or "most recently opened."
3. If a `ref_key` is missing, misspelled, or marked `retired`, resolution fails loudly (visible error in the builder, not a silent fallback to some other image) — silent fallback is what produced the original "always shows the same image" bug.
4. `active` fallback is allowed only for one declared default per box type (e.g. `hero-default`), and only when no `ref_key` was supplied at all — not as a catch-all for bad keys.
5. Image bytes are read only when a `ref_key` is actually resolved during compose or preview. The router never opens `reference/images/*`; it only ever sees the SKILL.md frontmatter.
6. `SKILL.md`'s Reference Images table and `reference/manifest.json` must match. Manifest is authoritative for tooling; treat a mismatch as a build error, not a warning.

## Versioning

- Swapping the underlying file for an existing `ref_key`: replace `file`, keep `ref_key` unchanged, bump `skill_version`.
- Retiring a reference: set `status: retired`, keep the entry in the manifest (don't delete), so old compose output or cached pages referencing it fail explicitly instead of resolving to nothing.
- Adding a new reference: new `ref_key`, `status: active`.
- Never repurpose a `ref_key` to point at an unrelated image — that breaks the "stable identifier" guarantee the whole format exists to provide.

## Validation checklist

Before marking any box type's reference-image support done:

- [ ] Every `ref_key` in `SKILL.md`'s table has a matching entry in `reference/manifest.json`, and vice versa.
- [ ] Every `file` path in the manifest resolves to a real file in `reference/images/`.
- [ ] Selecting each `ref_key` in the Box Builder preview renders the correct image, not the previously selected one.
- [ ] An unknown or `retired` `ref_key` produces a visible error, not a silent fallback.
- [ ] `alt_text` is present for every `active` entry that can appear on a published page.
- [ ] Repeat across all four box types (feature-story, dossier, interview, field-note) — the original bug was general to the builder, not specific to one box type.
