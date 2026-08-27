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
| `feature-story` | draft skeleton | Single-subject long-form narrative with a hero image |
| `dossier` | draft skeleton | Multi-source investigative piece with timeline + citations |
| `interview` | draft skeleton | Q&A transcript with a subject headshot |
| `field-note` | draft skeleton, description unconfirmed | Working guess: short-form dispatch/observation |

None of these are implementation-complete. Layout grammar, typography, and
SEO rules are all `TODO` placeholders — only the folder shape and the
reference-image pointer format are settled. `field-note` additionally has
an unconfirmed `description`, since its content shape was never specified
in prior discussion; don't rely on it for real router matching until
someone confirms it.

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
