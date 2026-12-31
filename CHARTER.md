# The Take Economy — Editorial Charter

**Status:** CANONICAL (approved 2026-11-04 by Colin Mattis; amended 2026-11-10, C-06; amended 2026-12-30, C-22 and C-34)
**Owner (root composer):** Colin Mattis
**Steward (Voice I):** the webmaster — any session running `ops/tte-webmaster`
**Source of the promises:** the public landing page at https://thetakeeconomy.com (repo `SignalPointMedia/thetakeeconomy.com`) and `ARCHITECTURE.md` in this repo.

The landing page promises readers what this magazine will do. This charter lists those promises, each with a test that passes or fails, so every issue can be checked before it ships. **An issue does not publish while any promise marked `now` fails.** A promise marked with a later phase is not checked until that phase ships. Until then, the public copy must describe it as planned.

If an item here conflicts with `ARCHITECTURE.md`, the charter wins on what readers see, and the conflict is brought to Colin as a ruling. It is not settled silently.

---

## How to read each item

- **ID**: stable; never renumbered. Retired items are struck through, not deleted.
- **Promise**: the reader-facing claim.
- **Test**: what the Verifier checks. Every test must be checkable from the built issue, the claims ledger, or the live site.
- **Phase**: `now` (enforced on every issue) or `P2`–`P5` (build-sequence phase in `ARCHITECTURE.md` §9 that makes it real).

---

## A. Facts before takes (the media-literacy core)

| ID | Promise | Test | Phase |
|---|---|---|---|
| C-01 | Facts are settled before the arguing starts. | Every factual claim in an issue has an entry in that take's `claims.yaml` with at least one source URL and a status of `verified`. No claim with status `unverified` or `disputed` appears as fact. | now |
| C-02 | Takes are labeled as takes. | Opinion, interpretation, and prediction sit in a part of the box labeled as the take (or as the subject's view in an interview). They are never mixed into the sourced facts section. | now |
| C-03 | Sources are visible to the reader. | Each box that states facts shows its sources to the reader as links, through a citation block or inline links. Links resolve at publish time. | now |
| C-04 | Disputed facts are shown as disputed. | When credible sources conflict, the box states the conflict and cites both sides. It does not pick one silently. | now |
| C-05 | Corrections are public. | A post-publish correction is made in place with a dated correction note on the box. It is also logged in `issues/<issue>/CORRECTIONS.md`. | now |
| C-06 | Our own words carry no verdict. | Every field written in the site's voice passes `python scripts/tte_cite.py check`: source-record restatements, research questions, and clip labels; `claims.yaml` claim text; and built issue pages. The terms in `ops/tte-webmaster/references/neutral-terms.json` (for example *allegation*, *claims that*, *admits*, *slams*, *debunked*) may appear only inside an attributed quotation of the source's own words, or with a `neutral_overrides` entry approved by Colin. The Verifier lists every override. | now |

## B. The site is the magazine

| ID | Promise | Test | Phase |
|---|---|---|---|
| C-10 | Everything is a box. | Every content element on an issue page is a box of a type registered in `skills/`. There are no one-off hand-styled sections. | now |
| C-11 | Each box type knows how to lay itself out. | Each box follows its skill's layout grammar. Where that grammar is still `TODO`, the Verifier reports the check as unverifiable. That is not a pass. Only issue one may ship with UNVERIFIABLE results, and only with Colin's sign-off recorded in its `PLAN.md`. The grammar for the box types issue one uses is written as part of that issue (ruling O-2). | now |
| C-12 | Feature: long-form reporting with columns, pull quotes and images placed by the box's own rules. | Built with `feature-story`; satisfies C-11. | now |
| C-13 | Dossier: multi-source investigation with a timeline and a citation for every claim. | Has a timeline component and a citation block; every claim maps to C-01. | now |
| C-14 | Interview: read, or play as the original audio. | A transcript is present. When original audio exists, it is embedded per C-16. | now |
| C-15 | Field note: a place, a date, and a point. | All three are present and labeled. | now |
| C-16 | Embeds match the shape of their source. | Box aspect ratio equals the source's native ratio (Shorts/Reels 9:16, long-form 16:9). TikTok is not used until the live-width test passes. Instagram Reels are not used until the Meta token and App Review are in place (`ARCHITECTURE.md` §4.4). | now |
| C-17 | Pull quote: one line from the story, set in its own box. | The quoted text appears verbatim in the linked story or transcript. | now |
| C-18 | Gallery: deep zoom without a pop-up. | Zoom works inside the box; no modal. | P2 |

## C. Reading experience

| ID | Promise | Test | Phase |
|---|---|---|---|
| C-20 | Read, watch, or listen, chosen per box. | Each box offers only the modes it can actually deliver. Mode switching is per box, not site-wide. | P2 (read-only boxes are acceptable before P2) |
| C-21 | Scroll turns the page. | Scroll down = next page, up = previous; pages are live HTML with real links. | P1 (in progress) |
| C-22 | Magazines worth collecting. A magazine covers one topic and has a number and a permanent URL. It holds Dossiers, and each Dossier covers one take. A magazine or a Dossier can go up before it is finished, as long as the page says plainly what is still to come. Everything that is up has passed the checks that apply to it, and each addition is dated. | The magazine page shows its number, sits at its permanent URL, and lists its Dossiers. Each unfinished page carries a visible line naming what is still to come. Everything shown passes every other `now` item. Each addition shows the date it went up. | now |
| C-23 | Fast and findable. | Issue pages are static HTML with title, description, Open Graph, and JSON-LD per issue and per box. | now |
| C-24 | The page doesn't jump around while you read. | Cumulative Layout Shift < 0.1 on issue pages. Nothing reflows mid-visit unless the reader triggers it (`ARCHITECTURE.md` §5.2). | now |

## D. The visible algorithm and privacy

| ID | Promise | Test | Phase |
|---|---|---|---|
| C-30 | Box size reflects sustained reader attention, with decay and an editorial floor. | Sizes come from the attention engine snapshot at build time. Before P3, the issue states that sizes are editorial choices. | P3 |
| C-31 | The algorithm is a box you can see. | An algorithm box on the index lists the signals and how sizes are computed. | P3 (read-only) |
| C-32 | You can adjust it. | Reader-tunable controls in the algorithm box. | P5 |
| C-33 | We list every signal we collect. | Collected signals are exactly the ones listed publicly: time on story, mode choice, zoom interactions, issue completion. Until P3, the site collects none of them. | now |
| C-34 | No third-party trackers, no cross-site tracking. | No third-party analytics, ad, or tracking scripts on any page. Every third-party embed (YouTube, Spotify, Instagram, TikTok, Facebook) is click-to-load: a static thumbnail, or for a post its quoted words and link, until the reader presses, with no third-party request before then. The page says which site the press loads from. YouTube uses `youtube-nocookie.com` (ruling O-1). | now |
| C-35 | Reader-facing AI generation is off. | AI authoring is for editors only. Readers never trigger generation (`ARCHITECTURE.md` §6). | now |

---

## Rulings (resolved open items)

| ID | Question | Ruling (2026-11-04) |
|---|---|---|
| O-1 | Do third-party embeds violate C-34? | Not when they are click-to-load. Every embed shows a static thumbnail and loads the player only when the reader presses play. YouTube uses `youtube-nocookie.com`. Folded into C-34. |
| O-2 | May an issue ship with C-11 unverifiable? | Issue one only, with Colin's sign-off recorded in its `PLAN.md`. The layout grammar for the box types issue one uses is written during issue one. Folded into C-11. |
| O-3 | Who may submit takes? | Colin only, for now. The webmaster ignores `take` issues opened by anyone else and flags them to Colin. Revisit when contributors join. |

---

## Change control

This charter is CANONICAL once approved. Voices (agents, Claude, Perplexity) restate it; they never renegotiate it. A needed change goes to Colin as an amendment request that names the item ID and the reason. Approved amendments are recorded below.

| Date | Change | Approved by |
|---|---|---|
| 2026-11-04 | Initial charter approved with rulings O-1 to O-3 as recommended | Colin Mattis |
| 2026-11-10 | Added C-06 (neutral voice), enforced by `scripts/tte_cite.py` and the `tte-check` workflow. Requested by Colin. | Colin Mattis, by merging the amendment PR |
| 2026-12-30 | Added Facebook posts to the click-to-load embeds in C-34. | Colin Mattis, by merging the amendment PR |
| 2026-12-30 | Changed C-22: a magazine or a Dossier can go up before it is finished, if the page says what is still to come. It used to say each issue publishes complete. Requested by Colin on 2026-12-29. | Colin Mattis, by merging the amendment PR |
