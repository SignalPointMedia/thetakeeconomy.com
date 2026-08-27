# Signal Archive — Consolidated Architecture

**Status:** v1.0 — consolidated spec
**Author:** Colin Mattis, SignalPoint Media Group
**Last updated:** 2026-08-19

This document merges the corrected product concept, the box-skill system, the
attention lifecycle, and the build pipeline into a single source of truth. It
supersedes the destination-flipbook design from the first prototype.

---

## 1. Vision

A digital magazine where **the site is the magazine**. Inspired by Archive.org
scanned magazines — but conveying the *grammar* of print (boxes, spreads,
issues, page-turning) rather than copying scans. Every page is composed
entirely of boxes. Print loses hyperlinks, selectable text, SEO, and
interactivity; this system restores all of them while keeping the universally
understood magazine reading experience.

Issues are discrete, memorable artifacts — something subscribers anticipate
and collect — delivered through a modern web stack.

**Core principles:**

1. The box is the atomic unit of content.
2. Every box is self-describing: it carries a manifest of its capabilities.
3. Navigation is a page-turn metaphor layered over live boxed layouts.
4. The ranking algorithm is a first-class, human-tunable object — not a
   black box.
5. Privacy and sovereignty are architectural constraints, not policy
   afterthoughts.

---

## 2. The Box System

### 2.1 Box as atomic unit

All content — features, interviews, dossiers, field notes, images, video,
audio, galleries, ads, pull quotes, meta/catalog panels — is a box. There is
no separate "reader view": the boxed layout *is* the view.

### 2.2 Per-box capability manifest

Each box independently supports a subset of:

| Capability | Implementation | Compute location |
|---|---|---|
| Video playback | Native `<video>` / streaming | Client (native) |
| Audio playback | Native `<audio>` | Client (native) |
| Slideshow / gallery | Box-internal carousel | Client (JS) |
| Text-to-speech (read-aloud) | Web Speech API; accessibility-first | Client (native) |
| Deep zoom / pan | Intrinsic box property — wheel zoom, drag-pan, double-click, pinch. Resolution scaling via Cloudinary on-the-fly transforms. **Not a modal.** | Client (math) + CDN (tiles) |
| Presentation mode ("have it your way") | Per-box control: read / watch / listen / listen-while-reading. Box instance property, **not** a site-wide setting. | Client (JS) |
| AI self-rebuild | Regenerates inside its own borders via the authoring tool (see §6) | Build-time / editor session |

### 2.3 Box types (initial set)

- `headline` — title/deck block
- `feature` — long-form story (columns, pull quotes, inline media)
- `interview` — Q&A structure with speaker attribution
- `dossier` — multi-source investigative piece (timeline, citation blocks)
- `field-note` — short-form dispatch
- `image` / `video` / `audio` / `gallery` — media boxes
- `ad` — classified/house ad (also a box; participates in reflow)
- `pull-quote` — standalone emphasis box
- `meta` — issue/catalog information
- `algorithm` — the attention-control panel (see §5.3)
- `authoring` — the AI builder, embedded as a box (editor-only)

---

## 3. Navigation: Flipbook as Global Input Layer

**Correction from v0:** the flipbook is not a destination page. It is a
global navigation layer over the boxed site.

- **Scroll down = next page. Scroll up = previous page.** The whole site is
  "bound" like a magazine; the scroll wheel turns pages.
- Each "page" is a normal boxed layout — live HTML, not a photograph of a
  page. The Archive.org `mode/2up` continuous vertical roll is the feel:
  page-spreads scroll past as a strip, but every spread is real content.
- Page boundaries are defined by box layout, not by fixed viewport heights.
  A page-turn is a scroll position checkpoint, not a separate route.
- The old `issue.html` standalone flipbook is deprecated as a destination;
  its zoom math and spread logic are absorbed into the box capabilities.

---

## 4. Box Skills: The Formatting Computer

Each box type is backed by an **Agent Skill** — a folder following the
Anthropic Agent Skills convention — that acts as the box's formatting
computer. The skill makes the box self-sufficient and flexible: update the
skill, and every box of that type changes behavior without touching the rest
of the system.

### 4.1 Skill folder anatomy

```
skills/
  feature-story/
    SKILL.md        # frontmatter (name, description) + layout grammar
    templates/      # HTML partials per presentation mode
    scripts/        # build-time utilities (Cloudinary URLs, JSON-LD, weights)
    reference/      # style guide, exemplars, a11y rules (loaded on demand)
```

- **SKILL.md frontmatter** — `name` + `description`. The description is the
  router's only discovery signal; write it precisely
  (e.g. *"dossier: multi-source investigative piece with timeline and
  citation blocks"*).
- **SKILL.md body** — layout grammar: column rules, pull-quote placement,
  image ratios, typography constraints, SEO markup requirements. **Keep
  under ~500 lines**; push overflow into `reference/`.

### 4.2 Progressive disclosure — two audiences, one ladder

| Tier | Agent (compose time) | Reader (browse time) |
|---|---|---|
| 1. Discovery | Frontmatter only (~100 tokens/skill) preloaded; router matches content → box type | Box at rest in catalog: headline, deck, cover art, current weight |
| 2. Activation | Full SKILL.md loaded; box composes per layout grammar | Box opened: full article renders per skill's rules |
| 3. Execution | Scripts/resources pulled only when a step requires them | Heavy assets (deep-zoom tiles, audio, source docs) fetched on demand |

The reader's experience recapitulates the agent's loading pattern. This is
deliberate: one disclosure ladder serves both.

### 4.3 Routing

At compose time the router sees only Tier-1 metadata for all installed box
skills and matches incoming content to the correct box type. No hardcoded
per-type templates in the pipeline — the skill owns the presentation logic.

---

## 5. The Attention Engine

**Correction from v0:** box size is a runtime function of an ongoing
engagement score — not a fixed editorial weight set once.

### 5.1 Sizing model

- Each box has a size on the weighted grid (1×1 baseline upward).
- Size = `editorial_floor × attention_multiplier`, where the multiplier
  derives from the engagement score.
- **Decay:** scores decay over time; unattended boxes shrink toward 1×1.
  A 3-year-old story with sustained attention stays large.
- **Rich-get-richer guard:** the editorial floor prevents pure
  attention-weighting from collapsing the catalog into a feedback loop.
  The decay curve is a designed parameter, not a default.

### 5.2 SEO & stability constraint (hard rule)

Cumulative Layout Shift is a Core Web Vitals ranking factor. Therefore:

- Scores update **between page loads or at build time** — never mid-session.
- Mid-session reflow happens only when the reader explicitly triggers it
  (resize handle, filter, algorithm-box control).
- The magazine is stable within a visit; the *next* visit reflects the new
  attention state.

### 5.3 The algorithm box

One special box on the index page **is** the filter/control panel for the
attention algorithm. Readers can see and tune how topics are weighted.

- Makes ranking logic a first-class, inspectable object.
- Doubles as the privacy disclosure: the tracking logic is visible to the
  people being tracked.
- This is a product differentiator, not just a settings panel.

### 5.4 Telemetry posture

- First-party only. Aggregate. No third-party trackers.
- Engagement signals: dwell time, mode selection (read/watch/listen),
  zoom interactions, issue completion. No cross-site anything.
- Everything collected is enumerable in the algorithm box.

---

## 6. The Authoring Tool (AI Computer)

The Box Builder from the prototype proves the concept: a box that can be
rebuilt by AI inside its own borders demonstrates that the box is
self-contained enough to regenerate itself.

- **Audience:** authenticated editors (not readers) in v1. Reader-facing
  generation is deferred — cost, latency, and abuse surface are real.
- **Shape:** skill folders (Audio / Video / Image / AI) hold discoverable
  references; the builder assembles them into a live box preview; a build
  tray tracks what's staged for the page.
- **Integration:** the builder emits the same box markup the skills produce.
  Authoring is not a separate rendering path.

---

## 7. Build Pipeline

```
content in
  → router matches box skills (Tier 1 metadata)
  → skills compose each box (Tier 2: SKILL.md layout grammar)
  → heavy assets wired as on-demand endpoints (Tier 3: Cloudinary transforms)
  → attention scores applied to grid weights (build-time snapshot)
  → static issue out (SEO: meta, Open Graph, JSON-LD per box and per issue)
  → one live component: reader-mode switching + algorithm box controls
```

- **Build-time by default.** Skills compile boxes into static, indexable
  HTML. Fast, cacheable, sovereignty-friendly.
- **Runtime only where it earns it:** per-box mode switching, deep-zoom
  transforms, algorithm-box interaction.
- **Deferred:** reader-facing AI generation, in-browser inference beyond
  bounded tasks (TTS is native; anything heavier needs a quantized,
  worker-based, cached-model approach with cloud fallback — not v1).

---

## 8. Repository Layout

```
signal-archive/
  ARCHITECTURE.md       # this file
  index.html / app.js   # catalog: weighted gallery, reflow, filters, dark mode, SEO/JSON-LD
  issue.html            # DEPRECATED as destination; logic absorbed into scroll layer
  reader.css / reader.js
  builder.html / builder.css / builder.js
  data.js               # catalog items, issue pages, builder references
  style.css / base.css  # tokens, typography, box-weight grid, dark mode
  assets/               # cover art, spread scans
  skills/               # box skill folders (see §4.1) — TO BE ADDED
  engine/               # attention scoring + decay — TO BE ADDED
  pipeline/             # compose/build tooling — TO BE ADDED
```

---

## 9. Build Sequence

1. **Static box system + scroll-as-page-turn layer.** Absorb flipbook logic
   into the global navigation layer; delete the destination reader.
2. **Per-box media capabilities.** Zoom as intrinsic property, TTS,
   per-box mode controls.
3. **Attention engine.** Privacy-preserving telemetry, scoring, decay,
   build-time weight application, algorithm box v1 (read-only display).
4. **Live authoring.** Editor-authenticated AI rebuild inside boxes;
   skill-folder integration.
5. **Algorithm box v2.** Reader-tunable weighting controls.

---

## 10. Known Gaps & Decisions Log

| Date | Item | Status |
|---|---|---|
| 2026-08-15 | Flipbook built as destination page instead of global scroll layer | Corrected in spec (§3); code refactor pending |
| 2026-08-15 | Box-template system (`content-box--*`) and weighted-reflow gallery identified as most reusable v0 pieces | Carried forward |
| 2026-08-19 | Reader-facing AI generation deferred to editor-only | Decided |
| 2026-08-19 | Mid-session reflow restricted to reader-triggered actions (CLS) | Decided (§5.2) |
| 2026-08-19 | In-browser LLM inference beyond bounded tasks out of scope for v1 | Decided |
| 2026-08-19 | Code exists only in local git; not yet pushed to GitHub | **Action required** |
| 2026-08-27 | Front end pushed to GitHub (initially as a separate `signal-archive` repo), then merged into this repo alongside the box-skill architecture | Resolved |
