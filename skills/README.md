# Box Skills

Each subfolder here is a "box skill" — a self-contained content type that
the compose-time router can match content against and use to render a box
on thetakeeconomy.com. This mirrors Anthropic's Agent Skills three-tier
progressive disclosure model:

1. **Tier 1 — discovery.** The router sees only each skill's `SKILL.md`
   frontmatter (`name` + `description`), a few hundred tokens total even
   with many box types installed. The `description` is the *only* signal
   the router has at this stage, so it needs to say precisely what content
   this box type is for and what it is not for.
2. **Tier 2 — activation.** Once a box type is matched, its full
   `SKILL.md` body loads: layout grammar, typography constraints, SEO
   markup requirements, and the reference-image pointer table.
3. **Tier 3 — execution.** `templates/`, `scripts/`, and `reference/`
   (including image bytes) load only when a compose step actually needs
   them.

## Current box types

| box type | status | one-line purpose |
|---|---|---|
| `feature-story` | draft, real layout grammar carried over from prior work | Single-subject long-form narrative with a hero image |
| `dossier` | draft skeleton | Multi-source investigative piece with timeline + citations |
| `interview` | draft skeleton | Q&A transcript with a subject headshot |
| `field-note` | draft skeleton, box type confirmed | Short-form dispatch (confirmed by `/ARCHITECTURE.md` §2.3) |

None of these are implementation-complete. Layout grammar, typography, and
SEO rules are mostly `TODO` placeholders — `feature-story` has real layout
rules carried over from an earlier retrofit draft, the rest don't yet.
See [`/ARCHITECTURE.md`](../ARCHITECTURE.md) for the consolidated spec
these box types are drawn from, including the full box-type list (this
repo only has skill folders for the four narrative/content types so far —
media boxes like `image`/`video`/`audio`/`gallery` and system boxes like
`algorithm`/`authoring` are named in the spec but have no skill folder
yet).

## Reference-image pointers

Every box type resolves its reference images by a stable `ref_key`,
looked up in `reference/manifest.json` — never by filename or list
position. This is what keeps a box preview from showing the wrong image
when a different reference is selected. Full format spec:
[`/docs/reference-image-pointer-format.md`](../docs/reference-image-pointer-format.md).

## Folder shape (per box type)

```
skills/<box-type>/
  SKILL.md                  # Tier 1 metadata + Tier 2 body
  reference/
    manifest.json            # authoritative reference-image pointer table
    images/                  # actual image assets, loaded on demand
  templates/                 # layout templates
  scripts/                   # compose-time helpers
```
