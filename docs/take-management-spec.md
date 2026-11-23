# Take Management: Accuracy, the Penalty Box, and Placement

Concept spec for thetakeeconomy.com. Companion to `docs/take-spec.md` and the check skill at `ops/take-check/`.

Status: PROPOSAL, revision 2 (2026-11-18). Nothing here is built. Sections marked **Stated** record what Colin said. Sections marked **Proposed** are recommendations waiting on his ruling.

Revision 2 changes: Gate 1 is budget driven and decides who is covered (new Section 6); placement moved to Section 7; a record exists only for covered contributors (Section 4).

---

## 1. Purpose (Stated)

Motivate the Digital Fourth Estate to be accurate and honest. Contributors who are consistently accurate gain aura and visibility. Visibility is placement in the Magazine for a subject, such as Tariffs. Home Page placement is the top prize.

This spec covers a **contributor's Take**: something an independent contributor said on their own channel. `docs/take-spec.md` defines a Take as a paid narrative. Both types, and a proposed link between them, are set out in `docs/take-spec.md` Section 1a. How the two relate is still open (Section 10).

## 2. What happens to a statement (Stated)

Every Take is checked statement by statement (`ops/take-check/`). A statement ends up in one of three places.

| Result | What we do | What the reader sees |
|---|---|---|
| Demonstrably false | Enter it in the Penalty Box | The falsehood, where it was said, and the record |
| Held up | Add it to the contributor's record | A count (Section 4) |
| Anything else, including half-truths | Nothing | Nothing from us. The audience is free to challenge it in the Digital Town Square, or not. |

Two rules follow from Colin's clarification:

- **We do not point out half-truths.** "Goes to the Town Square" means we stay silent. The check records these statements internally and publishes nothing about them.
- **Falsehoods are not removed or censored.** The Take stays as the contributor made it. The falsehood also appears in the Penalty Box.

## 3. The Penalty Box (working name)

**Stated:** every page layout has one. It sits where the reader sees it before the emotional reaction to the Take has done its damage. Clicking a falsehood opens the check result as its own Magazine (Section 5).

**Proposed:**

- **Before play.** Embeds are already click-to-load: the reader sees a still image until they press play (Charter C-34). Put the Penalty Box beside that still image, so it is read before the video starts.
- **Again after.** In a study of 2,683 people, a "false" tag shown right after a headline cut later misjudgment by 25.3 percent, against 8.6 percent when shown alongside and little or no gain when shown before ([MIT News on Brashier, Pennycook, Berinsky & Rand, PNAS 2021](https://news.mit.edu/2021/false-news-fact-check-timing-0125)). The study used headlines, not video, so it does not settle the question for Takes. It is a reason to show the entry both before play and at the end of the Take.
- **Never absent.** The slot is always in the layout, which also keeps the page from shifting (Charter C-24). When a Take has no falsehoods, the box says so and shows the count of statements that held up. An empty Penalty Box is then a credit to the contributor, not a blank.
- **Each entry shows** the statement in one plain sentence, the time it was said with a link to that moment, what the record shows, and the sources. It does not characterize the contributor.

## 4. The contributor's record (Proposed)

The Penalty Box only records misses. Three contributors can each have an empty one:

- one stated forty checkable facts and all forty held up;
- one stated none, only opinion and guesses about motives;
- one worded every fact loosely enough that none can be shown false.

Only the first is accurate. If an empty Penalty Box were the whole record, the safest way to keep it empty would be to stop stating checkable facts. So the record counts two things per contributor: statements that **held up** and statements that were **false**. Held-up statements earn standing. False ones cost it.

A record exists only for a contributor who has passed Gate 1 (Section 6). With up to forty Takes in an issue, a contributor will have only a few checked Takes per issue, so a rating means little until several issues have run. Until then, show the plain counts.

Not yet decided:

- **Count or rate.** A raw count rewards volume. A rate rewards a contributor with one checked statement. Recommendation: a rate, shown only after a minimum number of checked Takes.
- **Even coverage.** Counts are comparable only when contributors are checked about equally often.
- **Weight.** Recommendation: one false statement costs more than one held-up statement earns.
- **Corrections.** Whether a contributor who corrects a falsehood on air earns anything back. The magazine holds itself to public, dated corrections (Charter C-05).

## 5. The falsehood's Magazine and the investigator handoff

**Stated:** a click on a falsehood in the Penalty Box opens the check result as a new Magazine. That Magazine searches online for matching falsehoods. If a pattern exists, it creates new content that is handed to an investigator. The investigator is to be determined.

**Proposed:**

- **Its subject is one falsehood.** It holds the statement, the record, and every confirmed place the same falsehood was said, in date order.
- **The search runs when the falsehood is entered, and again when a checker reruns it.** It does not run when a reader clicks. The Charter keeps readers from triggering AI work (C-35), and the pages are built ahead of time. The reader's click opens the result already found.
- **A pattern is three or more other sources saying it.** Three is a starting number to be tuned.
- **The handoff says what is established and what is not.** It lists the instances, the earliest one found, how many share the same wording, and the searches run. It does not guess who is behind the pattern or why, which keeps the never-name-the-payer rule in `docs/take-spec.md`.
- **Related, not the same:** `docs/take-spec.md` describes detecting narratives amplified by paying entities. A repeated falsehood is a repeated statement. It does not show payment.

`ops/take-check/` produces all of this as files: `penalty-box.json`, a folder per falsehood with `magazine.md`, and `handoff.md` when there is a pattern.

## 6. Gate 1: who we cover

**Stated:**

- Gate 1 is budget driven. Checking every Take on a subject across every issue would cost too much. Until there is revenue, coverage is selective in both topics and contributors.
- An accuracy record can exist only after a contributor passes Gate 1.
- Starting shape of an issue: one subject, corruption. Four topics: the Executive, the Judiciary, the House, and the Senate. Up to ten Takes per topic, so up to forty Takes.
- The goal is to educate the public by presenting Takes. The Takes swaying the largest audience are the ones to find.
- If an existing source already tracks what is getting the most eyeballs, paying for it may be cheaper than having AI run the first search.

**Proposed: how the forty are found.** YouTube only for the first issue.

1. **Roster.** Start from rankings that already exist, not an AI search (table below).
2. **Views.** Pull each roster channel's recent videos and view counts from YouTube's own data service.
3. **Screen.** Read the transcripts of the most-viewed videos to find the segments about each topic. Titles cannot do this step: the tariff Take sat fifteen minutes into a video whose title never mentions tariffs.
4. **Pick.** The most-viewed Takes per topic.

Why not let AI run the first search: tested 2026-11-18, a video search for "Senate corruption" returned cable news, C-SPAN, and senators' own pages, with no view counts, and a YouTube page read returned no view, like, or subscriber figures. AI search can find videos. It cannot rank them by audience.

### Sources checked 2026-11-18

| Source | What it gives | Cost | Use for us |
|---|---|---|---|
| [YouTube Data API](https://developers.google.com/youtube/v3/determine_quota_cost) | View counts per video; search by keyword and date, sortable by views | Free: 100 searches a day plus 10,000 units a day for other calls. Video and channel lookups cost 1 unit. | Steps 2 and 4 |
| [Chaotic Era](https://www.chaoticera.news/p/the-biggest-political-youtube-channels-of-2026-so-far) | Rankings of political YouTube channels by views, covering 300+ channels | Newsletter. Full-list access not confirmed. | Roster |
| [Social Blade](https://socialblade.com/products/subscription/personal) | Channel-level views and subscribers over time | $59.99 to $1,439.99 a year | Roster upkeep |
| [Podscribe ranker](https://podscribe.com/podcastrankings) | Top podcasts by monthly reach, including YouTube views | Public rankings | Roster, shows only |
| [Edison Podcast Metrics](https://ssrs.com/ssrs-solutions/edison-podcast-metrics/us/) | Top 50 podcasts by weekly reach, from 20,000 listener interviews a year | Public top-50 list | Roster, shows only |
| [Media Matters](https://www.mediamatters.org/tariffs-trade/study-most-pro-trump-podcasters-support-trumps-tariffs-some-fractures-emerge) | A list of 320 online shows with a political bent and their followings | Published studies | Roster cross-check |
| [Tubular Labs](https://tubularlabs.com/resources/tubular-labs-pricing-plans) | Video-level data across platforms | Quote only, priced per seat | Closest to a ready-made answer. Ask for a quote once there is revenue. |
| [BuzzSumo](https://outlierkit.com/resources/buzzsumo-pricing/) | Most-shared content; YouTube analysis on the $499 a month plan only | $199 to $999 a month | Not needed for issue one |
| [Streams Charts](https://streamscharts.com/pricing) | Live-stream audiences | $300 a month for one platform | Later, for live shows |
| [Rephonic](https://rephonic.com/developers) | Estimated listeners per podcast episode | $299 a month for data access | Later, for audio-only shows |
| [X](https://docs.x.com/x-api/getting-started/pricing) | Posts and their counts | $0.005 per post read | Later |
| [TikTok Research Tools](https://developers.tiktok.com/products/research-api/) | Public TikTok data | Academic institutions and EU nonprofits only | Not open to us |
| [Meta Content Library](https://transparency.meta.com/researchtools/meta-content-library/) | Public Facebook and Instagram content | Researchers only, by application | Not open to us |
| [Junkipedia](https://www.junkipedia.org/apply) | Cross-platform monitoring of problem content | Public-purpose organizations only, by application | Possible later, for the match search |

No affordable source was found that answers the whole question at the level of a Take. The existing rankers work at the level of a channel or show. YouTube's own data service fills the gap at the level of a video, for free.

### Cost notes

These are sizes and list prices, not a quote. They do not predict what the same work costs inside a Perplexity session.

- **Data:** nothing for issue one, within YouTube's free daily allowance.
- **Reading to screen:** the 22-minute example video's captions are 22,882 characters, about 6,000 tokens. Screening 100 such videos is about 600,000 tokens read. At [$2 per million tokens read](https://docs.anthropic.com/en/docs/about-claude/pricing) for a mid-tier model, that is about $1.20, plus a smaller amount for what the model writes.
- **Checking:** the tariff check read roughly 110,000 characters of captions and sources, about 28,000 tokens. Forty Takes read once is about 1.1 million tokens, or about $2.20 at the same rate. A working check re-reads material as it goes, so the true figure is a multiple of that. The multiple is not measured yet.
- **Captions:** YouTube's official service does not hand out other people's captions (finding from the 2026-08-05 feasibility audit). The example's captions came from reading the public page.

The honest way to cost an issue is to run one topic end to end and read the meter before and after.

## 7. Placement within the Magazine (Stated, with one proposed change)

**Stated:** the engagement rate on the contributor's channel orders contributors, with engagement on The Take Economy as a large boost. An earlier statement set a subscriber minimum (for example 100,000 on YouTube, 1 million on TikTok); whether that still applies alongside Gate 1 is open.

**Proposed:** accuracy ranks ahead of engagement.

1. **Gate 1.** Covered or not (Section 6). It does not rank.
2. **Accuracy.** The contributor's record sets their standing.
3. **Engagement.** Orders contributors whose standing is similar.

The reason is in `docs/take-spec.md` Section 3: each added word attacking the other side raised the odds of a share by about 67 percent ([Rathje, Van Bavel & van der Linden, PNAS 2021](https://www.pnas.org/doi/pdf/10.1073/pnas.2024292118)). Ranked on engagement alone, the heated Take wins the Home Page. Ranked on accuracy first, heat can only reorder contributors who are already equally accurate.

## 8. Bots (Proposed)

| Where bots can act | What limits it |
|---|---|
| Bought views and subscribers on an outside platform | Open. Gate 1 picks by views, so bought views can buy a slot. Recommendation: compare a video's views with its channel's usual range before picking it. |
| Bought likes and comments on an outside platform | Outside engagement only orders contributors within the same standing |
| Fake accounts engaging on The Take Economy | Open. Count engagement from members only; what proves a member is real is undecided. |
| Mass challenges in the Town Square | A challenge never creates a Penalty Box entry. Only a check does. |
| Networks repeating a falsehood | This is what the match search looks for |

The record itself cannot be moved by bots, because no audience signal feeds it. One constraint: common bot-detection tools load third-party scripts, which the Charter rules out (C-34).

## 9. Charter touchpoints

- C-24: the Penalty Box slot is reserved in every layout.
- C-34: click-to-load embeds make "before play" placement possible, and rule out third-party bot detection.
- C-35: the match search is run by checkers, not by reader clicks.
- O-3: only Colin submits Takes for now. Which contributor Takes get checked is his call until that ruling is revisited.
- The Charter makes no promise about the Penalty Box yet. Promising it to readers needs an amendment.

## 10. Open for Colin

How this spec fits with the feasibility audit, the citation template, and the evidence standards is in `docs/source-work-map.md`. Its five rulings come before the ones below, because two of them (the evidence standard, and neutral voice against the Penalty Box) change this spec.

1. The bar for "demonstrably false". A proposed seven-line test is in `ops/take-check/references/verdicts.md`.
2. How the record becomes standing (Section 4).
3. Accuracy ahead of engagement (Section 7).
4. Gate 1 picking rules (Section 6): whether one contributor may hold more than one of a topic's ten slots (recommendation: no); whether the ten are the raw top ten by views or spread across viewpoints; the time window an issue covers.
5. The pattern threshold, and who the investigator is.
6. What counts as a real member (Section 8).
7. The contributor title, and the Take types (length, format, paid narrative versus a contributor's own).
8. A final name for the Penalty Box.
