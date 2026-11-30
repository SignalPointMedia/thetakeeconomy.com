# Source Work Map

One place that lists every piece of source-related work for thetakeeconomy.com, which stage it belongs to, and where the pieces overlap or disagree.

Status: PROPOSAL (2026-11-18; status column updated 2026-11-23 after pull requests 2 and 3 were merged on 2026-11-18). This is a map. It changes no rule. Every item under "Needs Colin's ruling" is open unless marked otherwise.

---

## 1. "Source" has meant two things

| Meaning | Example | The question it raises |
|---|---|---|
| **A source of Takes** | A channel or show whose Take we present | Whose Takes do we present, and how do we get what they said? |
| **A source of evidence** | A court ruling, a filing, a study, a news report | What counts as proof when we check a statement? |

The feasibility audit is about the first meaning. The source-quality standards are about the second. Kept apart, the pieces fit into one line of work with six stages.

## 2. The six stages and who owns each

| Stage | Question | Work that exists | State |
|---|---|---|---|
| 1. Find | Whose Takes do we present? | Gate 1 in [`take-management-spec.md`](take-management-spec.md) Section 6 | Proposal, merged in pull request 3 |
| 2. Fetch | How do we get what they said, within the platforms' rules? | [Feasibility audit](https://www.perplexity.ai/computer/a/111951a2-c4a5-482d-9332-f9e2ff32652b), 2026-08-05 | One-off audit, not a committed build |
| 3. Record | How do we write down what a source said? | Citation template and source record, pull request 2. Check file in `ops/take-check/`, pull request 3. | Both merged. They still overlap (Section 4). |
| 4. Grade | Is a statement established by the evidence? | Digital Collectivism's evidence standard. The claims ledger in `ops/tte-webmaster/references/intake.md`. The test in `ops/take-check/references/verdicts.md`. | Three vocabularies in play (Section 4) |
| 5. Screen | Which outlets may appear on the site at all? | Nonpartisan Research Skill, designed September 2026. Gate 1. | Design only, nothing built. Two filters with different goals (Section 5). |
| 6. Voice | How do we speak about what we found? | Charter C-06 neutral voice, pull request 2 (CANONICAL in the Charter). The Penalty Box, pull request 3 (proposal). | Both merged. They still pull against each other (Section 5). |

Added 2026-11-30 (proposal): [`fact-check-aura-spec.md`](fact-check-aura-spec.md) puts reader challenges in stage 4 (a challenge requests a Take check and never decides a verdict itself) and an outlet record checker in stage 5 (documented court findings, settlements, corrections, and separately shown third-party ratings for outlets cited as counter-evidence). Both depend on ruling 1 below.

Not on this line: the `source-quality-standards-expert` skill (four tiers; Solid, Directional, Weak, Inadmissible). The 2026-11-17 comparison found it is not needed for The Take Economy and stays useful for research wikis.

## 3. What the audit contributes

The audit was sized for 5,000 transcripts a day. An issue under Gate 1 is up to forty Takes, found by screening on the order of a hundred videos. Its heavy parts (job queues, tiered storage, self-hosted transcription, a search index) are for scale and are not needed for issue one.

Three of its findings apply now, as rules:

1. **Official access for production.** The audit calls reading captions from public pages a pilot method, not something to build on. The tariff example's captions came that way. That is acceptable for a pilot and has to change before regular publishing.
2. **No voiceprints.** The audit recommends never keeping a voice signature for a speaker. The Take check already follows this: it attributes statements to the channel and does not identify who is speaking.
3. **Do not keep raw audio.** Keep the transcript, not the recording.

Two of its numbers are useful now:

- Transcribing audio costs $0.0043 to $0.0062 a minute with a cloud service. A 22-minute video is about 10 to 14 cents.
- Podcast feeds are the low-risk way in. A show that publishes a feed can be transcribed from it without relying on a video page.

The rest of the audit becomes the scale-up plan for stages 1 and 2, to open when coverage grows past what one person can review.

## 4. Overlaps to remove

**Two records of what a source said.** Pull request 2 defines a source record whose `assertions` hold the source's exact words and a neutral restatement. The Take check's `check.yaml` holds `statements` with the source's exact words. These are the same information in two formats. Pull request 2 also lists "drafting a record automatically from a transcript" as its next build, which is what the Take check's first four steps do. Direction: once pull request 2 is merged, the Take check reads and writes the source record and keeps no format of its own.

**Three ways of grading in the two repositories, and a fourth outside them.**

| Where | Grades for a source | Labels for a claim |
|---|---|---|
| Digital Collectivism, [`evidence-standard`](https://github.com/SignalPointMedia/digital-collectivism/blob/main/boxes/core/skills/evidence-standard/SKILL.md) (draft) | T1 primary record, T2 official nonpartisan analysis, T3 independent secondary, T4 interested party, T5 unsourced | Verified, Inferred, Carried, Unavailable |
| The Take Economy claims ledger | none | unverified, verified, disputed, dropped |
| Take check (pull request 3) | primary, secondary | held, false, open, not-checkable, skipped |
| `source-quality-standards-expert` (research only) | Tier 1 to 4 | Solid, Directional, Weak, Inadmissible |

The Take check added its row on 2026-11-18 without accounting for the 2026-11-17 comparison, which had recommended settling on Digital Collectivism's standard. `ops/take-check/references/verdicts.md` now marks its source grading as provisional.

Direction: keep the Take check's three outcomes, because they are Colin's rule (Penalty Box, the contributor's record, the Town Square). Grade the evidence behind each outcome with one standard.

What that would change, using the tariff check:

| Statement | Evidence used | Under the evidence standard |
|---|---|---|
| The Supreme Court overturned the tariffs | The Court's opinion (T1) | Verified |
| Tariffs drove up inflation | A Federal Reserve analysis (T2) | Verified, if official analysis is trusted (ruling 2 below) |
| Taxpayers refund the tariffs | ProPublica (T3) | Carried, until the government record is opened |
| The $298 million and $331 million refunds | ProPublica (T3) | Carried, until the company filings are opened |

Four statements held up under the Take check's rule. Two would count as Verified under the evidence standard. The stricter rule costs more per Take, because someone has to open the original record.

## 5. Needs Colin's ruling

1. **One evidence standard.** Whether Digital Collectivism's standard, with a way to mark disputes added, grades evidence for The Take Economy. Recommended on 2026-11-17 and not yet ruled on.
2. **Government analysis.** The evidence standard trusts official analysis (T2) almost as much as the record. The Nonpartisan Research Skill, per the 2026-11-17 comparison, treats government as "among the most biased" and its records as proof of fact only. One of the tariff check's held-up statements rests on a Federal Reserve analysis, so this ruling changes real results.
3. **Screening and Gate 1.** The Nonpartisan Research Skill screens outlets by who owns and funds them. Gate 1 picks Takes by audience. Recommendation: a contributor's Take needs Gate 1 only, because the contributor is then held to the record in public. Keep the outlet screen for outlets the site recommends and for outlets whose reporting is used as evidence.
4. **Neutral voice and the Penalty Box.** C-06 says the site's own words carry no verdict, and `take-spec.md` says the site does not argue with takes. The Penalty Box is a verdict. The word "false" is not on the C-06 word list, but "debunked" is, for being a verdict. Recommendation: an entry shows only what was said and what the record shows, in wording that passes the C-06 check. Placement in the box is the only verdict the site gives.
5. **Order of the pull requests.** Recommendation: rule on pull request 2 first, since merging it approves C-06 and the source record. Then rework the Take check onto the source record before pull request 3 is merged.
   **Overtaken (2026-11-23):** both were merged on 2026-11-18, pull request 2 first. The Take check was not reworked onto the source record first, so that rework is still to do (Section 4).

## 6. Where everything is

| Item | Location |
|---|---|
| Feasibility audit, 2026-08-05 | [Library](https://www.perplexity.ai/computer/a/111951a2-c4a5-482d-9332-f9e2ff32652b) |
| The Take Economy vs. Digital Collectivism's Evidence Standard, 2026-11-17 | [Library](https://www.perplexity.ai/computer/a/77ef8871-a0e9-41b8-bbbe-3ff94762ebc1) |
| Nonpartisan Research Skill, Design Context, last updated 2026-09-27 | Library. Not re-read for this map; described here from the 2026-11-17 comparison. |
| Citation template, source record, Charter C-06 | [Pull request 2](https://github.com/SignalPointMedia/thetakeeconomy/pull/2) |
| Take check skill, take management spec, this map | [Pull request 3](https://github.com/SignalPointMedia/thetakeeconomy/pull/3) |
| Evidence standard and nonpartisan check | `boxes/core/skills/` in `SignalPointMedia/digital-collectivism` |
| `source-quality-standards-expert` skill | Colin's skill library |
