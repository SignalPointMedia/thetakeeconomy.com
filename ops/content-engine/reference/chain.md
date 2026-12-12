# The chain and its handoffs

Colin's chain (2 December 2026, adopted plan):

Firehose → Receptacle → Sorter → Tracer → Context stage → Colin approves → Magazine

Colin's own words: "Our Content engine needs a Skill that combines the ability to categorize the information to the political category where it should live and then another skill runs the SEO reverse engineering skill we built (did we build it already?) to follow the firehose back to the source. Once the Source is understood we have another skill, The Context Engine (attached) to fan out for additional content."

## What each stage hands on

| Stage | Built? | Hands to the next | Until built |
|---|---|---|---|
| Firehose | not ours | Raw items: videos, alerts, government feeds | A person picks the item |
| Receptacle | no | One inbox of items, each with a link and, for a video, the start time and one line saying what it claims | A person writes the item down in that shape; no API calls, no alerts, no daily job |
| Sorter | no (enhancement 171 is a companion) | For each item: the topic, the magazine or "new magazine?", the test, and which role's yardstick applies. Colin approves or corrects | Done by hand |
| Tracer | no (enhancements 169, 170, 171) | An origin note: where the Take started, who else carries it, why it is showing up now. A trace shows a common origin, never intent or truth | Done by hand; leave the origin note blank if not done |
| **Context stage** | **this skill** | A ranked table, a balance report and an anchor | Defined in `context-stage.md` |
| Packaging | **this skill** | Up to five YouTube pieces, each with a bridge line to the magazine | Defined in `packaging.md` |
| Colin approves | him | Yes, no, or a change, per piece | Nothing goes live before this |
| Magazine | not ours | The published issue | — |

## Intake for a run

Take the following from the Sorter's and Tracer's handoff (or ask once, in one message):

- The Take or story: link, date range, place, who said it.
- The magazine it belongs to.
- The origin note from the Tracer, or "none yet".
- How many entries to score (default 10) and package (default 5).
- Any topic to leave out.

Do not ask for audience, tone or channel. The audience is the magazine's reader; the tone is the site's neutral voice; the channel is YouTube.

## Where a run ends

At a list for Colin's approval (`packaging.md`). The skill does not publish, post, send or upload.

## Neighbours

`ops/take-check` fact-checks what a contributor said in a Take and produces Penalty Box entries. This skill does not rule on whether a Take is true; it supplies context and checks its own quotes. Where a run turns up a statement that needs a fact check, name it on the approval list and leave it for take-check.
