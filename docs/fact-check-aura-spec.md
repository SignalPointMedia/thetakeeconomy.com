# Town Square Fact Checks, Aura, and the Member Ladder

Concept spec for thetakeeconomy.com.

Status: PROPOSAL, revision 1 (2026-11-30), for later review. Spec and stubs only. Nothing here is built. Sections marked **Stated** record what Colin said on 2026-11-30. Sections marked **Proposed** are recommendations waiting on his ruling.

This spec builds on work that already exists and doesn't replace it:

| Existing piece | What this spec uses it for |
|---|---|
| Source record (`docs/citation-template.md`): `assertions` with `verbatim`, `restated`, `keywords`; `appearance.clips` with timestamps | Packaging each take by fact (Section 1) and the copy-for-search tool (Section 2) |
| Claims ledger (`ops/tte-webmaster/references/intake.md`): `claims.yaml` statuses | What changes when a site claim is overturned (Section 4) |
| Take check (`ops/take-check/`): verdicts `held`, `false`, `open`, `not-checkable`; the seven-line test for `false`; the falsehood match search | How a challenge is decided (Section 4) and the nightly crossover (Section 5) |
| Take management spec (`docs/take-management-spec.md`): Penalty Box, contributor's record, Town Square, aura for contributors, Gate 1 | Where results go, and how member aura relates to contributor aura (Section 6) |
| Charter (CANONICAL): C-01, C-02, C-04, C-05, C-06, C-20, C-33, C-35, ruling O-3 | Limits on everything below |

---

## 1. Every take is packaged by fact (Stated, with proposed mechanics)

**Stated:** each take's transcript is packaged by the proposed facts that support the take.

**Proposed:** most of this already exists. A source record holds each assertion's exact words (`verbatim`), our neutral restatement (`restated`), and `keywords`, and `appearance.clips` holds timestamps. The missing piece is the link from one claim to every place it's delivered:

```yaml
# claims.yaml: one new field per claim
claims:
  - id: K1
    text: "..."
    status: verified
    delivered_in:                 # NEW
      - source_record: sources/<id>.json
        assertion: A3             # the matching assertion in that record
        clip: {start: "04:12", end: "04:31"}
```

This adds a link only, not a third record format. The source work map (Section 4) already notes that the source record and the Take check's `check.yaml` hold the same information twice. Packaging should follow whichever format survives that rework.

Result: every medium of a take (Section 3) points to the same claim IDs, so a visitor can check claim K1 whether they're reading, watching, or listening.

## 2. Quick fact-check tools (Stated, with proposed mechanics)

**Stated:** give visitors tools to fact-check quickly by copying and pasting into a search engine.

**Proposed**, next to every claim unit:

- **Copy for search.** One click copies `restated` plus `keywords` from the source record: a neutral, search-ready version of the claim. The visitor pastes it into any search engine. We don't choose the engine, and nothing loads from a third party (C-34).
- **Existing fact checks.** At build time, look up each claim with Google's Fact Check Tools API, which searches published fact-checked claims ([Google for Developers](https://developers.google.com/fact-check/tools/api/reference/rest/v1alpha1/claims)). Matches show as plain links. Because this runs at build time, no reader action triggers it (C-35).
- **Rate as untrue.** Opens a challenge (Section 4).

## 3. Have it your way: the best version for each medium (Stated, with proposed targets)

**Stated:** the Have it your way box offers the best version of the take for each delivery medium. Text uses the length studies show is optimal, video uses what works for display, and audio uses whatever its optimization metrics are.

**Proposed targets**, each built from the same claim package:

| Medium | Target | Basis | Confidence |
|---|---|---|---|
| Text | Core read under 7 minutes (about 1,600 words), with a short version for scanning | Medium's data showed total reading time peaking at about 7 minutes ([Buffer's summary of Medium's data](https://buffer.com/resources/the-ideal-length-of-everything-online-according-to-science/)) | Moderate. Old data from one platform. |
| Video | A 60-second cut and an under-5-minute cut, plus the full delivery | Across 13 million videos, those under 1 minute averaged 52% engagement, engagement declined after 5 minutes, and dropped another 11% after 30 minutes ([Wistia](https://wistia.com/blog/optimal-video-length)) | Moderate. Marketing video, not political commentary. |
| Audio | One edition that fits a single commute, about 25 minutes | Average one-way US commute was 26.4 minutes in 2022 ([U.S. Census Bureau](https://www2.census.gov/library/publications/2024/demo/acsbr-018.pdf)). The median podcast episode on Buzzsprout in October 2026 was about 24 minutes ([Kiin, citing Buzzsprout](https://kiin.co/research/podcast-statistics)). | Low. No public data on the best length for completion was found, only what podcasters actually publish. This fits the hands-free Bluetooth prompt. |

Rules:

- **Same claims in every edition.** Shorter editions drop claims; they never reword them. Dropped claims are listed under "In the full version."
- **Same Penalty Box slot in every edition** (take management spec Section 3; C-24).
- **Only modes the box can actually deliver** (C-20). No audio edition if the take has no audio.
- **Measure our own.** Once members are using it, the first-party signals the attention engine already lists (C-33) replace these outside benchmarks.

## 4. Challenges in the Town Square (Stated, with proposed mechanics)

**Stated:** when a visitor rates a comment or a take as untrue, the system prompts them for a source URL. If they overturn a fact they earn aura points. If they lose, they still earn points for being part of the team and helping engagement.

**Proposed:** the take management spec already says "a challenge never creates a Penalty Box entry. Only a check does." So a challenge is a **request for a check**, not a verdict.

### Flow

1. **Submit.** Rate as untrue, paste a counter-source URL. No URL, no challenge.
2. **Screen (mechanical only).** The link loads, isn't a duplicate, and isn't the visitor challenging their own comment. No AI runs when the visitor clicks (C-35). Anything that needs reading goes into the checkers' queue.
3. **Check.** A checker runs the Take check on the challenged statement with the counter source added. The seven-line test for `false` applies unchanged, including the second checker.
4. **Result.**

| Check result | Site claim (`claims.yaml`) | Contributor's Take | Challenger earns |
|---|---|---|---|
| `false` | Corrected or dropped, with a dated correction note (C-05) | Entered in the Penalty Box | **Aura** (large) |
| `open`, reason `disputed` | Status `disputed`, both sides shown (C-04) | Nothing public. Stays in the Town Square. | Aura (small) |
| Any other `open` | Wording narrowed if the site claim overstated, with a correction note | Nothing public | Participation points |
| `held` | No change. Counts toward the claim's record. | Counts toward the contributor's record | Participation points |

For a challenged member comment, the result attaches to the comment as a "challenged" label with the counter source. Site claims don't change.

### Why the half-truth rule matters here

The take management spec says the site says nothing about half-truths. A challenge that ends `open` is exactly that case: the site stays silent on contributor Takes, and the challenge stays visible in the Town Square as the member's own. That is the Town Square doing its job.

### Keeping participation points from being farmed

- Participation points only for challenges that pass screening.
- A daily cap on participation points.
- After repeated `held` results on challenges citing the same kind of weak source, that member's participation points stop until a challenge of theirs succeeds.

### Source record checker (the "bias checker")

**Stated:** a bias checker against the counter sources would help. Colin's example: Fox News's 2020 claims about Dominion voting machines ended in a $787 million settlement.

**Proposed:** this belongs to stage 5 (Screen) in the source work map, the outlet screen for outlets whose reporting is used as evidence. It shows an outlet's **documented record**: court findings, settlements, retractions, published corrections, and third-party ratings such as [AllSides](https://www.allsides.com/about/media-bias-rating-methods) and [Ad Fontes Media](https://adfontesmedia.com/methodology/). Each rating is shown separately with a link to its method, never merged into a score of our own.

Charter C-06 rules out "lies" in the site's voice, so the record has to do the work. Colin's example, written to pass C-06:

> **Fox News · Dominion Voting Systems.** Before trial, Delaware Superior Court Judge Eric Davis ruled that "it is CRYSTAL clear that none of the statements relating to Dominion about the 2020 election are true" ([CBS News](https://www.cbsnews.com/news/fox-news-dominion-defamation-lawsuit-cbs-explains/)). Fox settled for $787.5 million on April 18, 2023, and said, "We acknowledge the Court's rulings finding certain claims about Dominion to be false" ([NPR via KPBS](https://www.kpbs.org/news/news/politics/2023/04/18/fox-news-settles-blockbuster-defamation-lawsuit-with-dominion-voting-systems)).

Two rules:

- **Same format for every outlet on every side.** A checker that only surfaces one side's records becomes a take itself.
- **The record is context, not a verdict on this claim.** An outlet with a bad record can be right about a given fact. The check decides the claim.

## 5. Nightly crossover (Stated, with proposed mechanics)

**Stated:** if a fact is countered through a challenge, search for the same fact sitewide every night. Where it appears in other takes in other narratives, highlight it and add it to the clues used to track down paid narratives.

**Proposed:** this is the inside-the-site half of the falsehood match search in take management spec Section 5. That search looks for the falsehood online. The nightly crossover looks for it in our own claims and statements.

1. **Nightly batch, run by checkers.** Search every `claims.yaml` and `check.yaml` for each statement found `false` that day, using exact wording and meaning-based matching. It's a scheduled checker job, not triggered by readers (C-35).
2. **Possible matches only.** Each match goes to a checker. Nothing changes status until a checker confirms the same fact, under the same test.
3. **Confirmed matches are highlighted** on those takes and corrected or entered as in Section 4.
4. **Credit flows back.** The member whose challenge started it earns bonus aura for each confirmed match.
5. **Added to the clues.** See the conflict below.

### Conflict with the take spec: needs Colin's ruling

`docs/take-spec.md` (revision 4) says: "A repeated falsehood does not show payment, and an amplified narrative is not shown to be false. **Neither signal feeds the other.**" Colin's new statement asks for countered facts to be "added to the clues used to track down paid narratives." These conflict.

Proposed reconciliation: **clues, not proof.**

- Confirmed crossover matches go into the **investigator handoff** (take management spec Section 5) and into **Case Builder clue suggestions** (presenter pages spec Section 5b). That's where clues belong.
- They never set or raise the **Amplification signal** badge, and no page says or implies that a repeated falsehood shows payment.

Under this reconciliation, the take spec's rule would be amended: falsehood matches feed investigation, but not the public amplification claim. This needs Colin's ruling.

## 6. The member ladder (Stated, with proposed mechanics)

**Stated:**

- Recognition from streamers could be a motivator.
- At a certain rank, engaged visitors earn a private playlist.
- At a higher rank, they can deploy their favorite creators' takes in public comments.
- At the highest rank, they can create takes in their playlist and deploy them.

**Proposed:**

| Rank | Earned privilege |
|---|---|
| 1. Member | Comment, give "Adds value," challenge facts |
| 2. | Private playlist: save and arrange takes on the site, in each take's chosen edition |
| 3. | Deploy: drop a take box from the site into the narrative's comment thread |
| 4. | Create a member take in their playlist and deploy it (see the Charter issue below) |

Rank thresholds and point values are TBD.

### Aura means two things now

The take management spec gives aura to **contributors** for being consistently accurate. This spec gives aura to **members** for successful challenges. Recommended: one idea ("being right on the record") with **two separate tracks** that never convert into each other. A contributor can't buy standing with member points, and a member can't gain standing as a contributor through challenges.

### Streamer recognition: a badge, not aura

Streamers can give a "Recognized by @streamer" badge, and the community lane (member chat spec Section 6) can spotlight a community's top fact-checkers. Recommended: recognition **doesn't** add aura. Aura should come only from being right. If streamers can hand it out, the ladder measures popularity.

### Playlists: earned on the site, open everywhere else

The take spec lets every visitor save a take to a personal RSS feed or an outside playlist app. Keep that open to everyone, since it's distribution. The earned rank 2 privilege is the **on-site** private playlist.

### Rank 4 needs a Charter ruling

Charter ruling O-3 says only Colin submits Takes, "for now," to be revisited when contributors join. Take management spec Section 10 item 7 also leaves the Take types open. A member take would be a third type, after the paid narrative and the contributor's Take. To fit the Charter:

- **Labeled as a member take**, with the author's handle (C-02).
- **Facts only from claims already `verified` on the site**, plus the member's own view in the labeled take section. This keeps facts before takes (C-01) without a check on every member take.
- **Never shown as a site take**, and carries the member's banner like a Case Builder case.

O-3 needs either an amendment for member takes or a clarification that it covers site Takes only.

## 7. Stub schemas (for review)

```yaml
challenge:
  id: string
  target: {type: site_claim | contributor_statement | comment, id: string}
  challenger: member_id
  counter_source_url: string
  screened: bool              # mechanical checks only (C-35)
  check_ref: string | null    # the Take check run that decided it
  result: pending | false | open | held
  open_reason: overstated | disputed | beyond-disclosure | unresolved | null
  aura_awarded: int
  participation_awarded: int

crossover_match:
  false_statement: string     # claim or statement ID found false
  matched: string             # claim or statement ID elsewhere on the site
  match_type: exact | meaning
  status: possible | confirmed | rejected
  confirmed_by: string | null
  sent_to: [investigator_handoff, case_builder_clues]   # never amplification_signal

outlet_record:
  outlet: string
  items:
    - type: court_finding | settlement | retraction | correction | third_party_rating
      summary: string         # must pass tte_cite.py check (C-06)
      date: date
      source_url: string

member_standing:
  member_aura: int            # separate from contributor aura
  participation: int
  rank: 1 | 2 | 3 | 4
  badges: [{type: streamer_recognition, by: streamer_profile_id}]
```

## 8. Open for Colin

The rulings in `docs/source-work-map.md` Section 5 come first. Ruling 1, the evidence standard, decides how challenges are graded.

1. Falsehood matches as clues: amend the take spec's "neither signal feeds the other" to "feeds investigation, not the public amplification claim" (Section 5)
2. Charter O-3 and member takes (Section 6)
3. Member aura and contributor aura as separate tracks (recommended) or one score
4. Streamer recognition as a badge only (recommended) or also aura
5. Rank thresholds and point values; the daily cap on participation points
6. Who runs challenge checks at scale: checkers only, or high-rank members as first readers
7. Whether third-party bias ratings appear in the source record checker, or only adjudicated items
8. The per-medium targets in Section 3, until first-party data replaces them
