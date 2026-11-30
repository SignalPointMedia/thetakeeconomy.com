# The Take Economy: What a Take Is, and How We Present It

Concept spec for thetakeeconomy.com. Builds on the existing box-based magazine architecture, attention engine, and scroll-as-page-turn layer in `SignalPointMedia/thetakeeconomy`.

Status: PROPOSAL, revision 5 (2026-11-30). Nothing here is built yet, except the citation template and neutral-voice lint ([citation-template.md](citation-template.md)) and the Take check skill (`ops/take-check/`, PROPOSAL).

Revision 2 changes: the paying entity is never named anywhere on the site; the claim we make is algorithmic amplification detection; canonical tags go from mirror pages to the current take (business decision); appointee lifetime-opinion skills added (Section 5a).

Revision 3 changes: "entity pages" under Payouts are now **narrative pages**; story pages list **deliverers**, not entities; new four-page opening for every Payouts narrative issue (Section 6a).

Revision 4 changes: reconciled with the 2026-11-18 Penalty Box and Take check decisions in [`take-management-spec.md`](take-management-spec.md) and [`ops/take-check/`](../ops/take-check/SKILL.md). This revision records how the two Take types relate (Section 1a), where the Penalty Box goes in every layout this spec describes, how deliverers relate to Gate 1, and the C-06 conflicts in the recurring features. It also fixes a leftover from revision 3 in Section 3. Where the two specs still disagree, the point is listed in Section 10 and is not decided here.

Revision 5 changes: pointers only. The Have it your way box's per-medium targets, Town Square challenges, the nightly crossover, and the member ladder are specified in [`fact-check-aura-spec.md`](fact-check-aura-spec.md). A proposed amendment to "Two signals that stay separate" is flagged in Section 2 and listed in Section 10. No rule in this spec changes until Colin rules.

Related: a contributor's own Take, how it is fact-checked, and the Penalty Box are covered in `docs/take-management-spec.md` (PROPOSAL). How the source work fits together is in `docs/source-work-map.md`.

---

## 1. What a take is

A take is a short claim built to move you toward one narrative point.

Every take answers one question: **what does whoever paid for this want you to believe?** That belief is the take's **goal**, its narrative point.

The site does not argue with takes. It does not insult the entity or the message. The one exception is the Penalty Box ([`take-management-spec.md`](take-management-spec.md) Section 3): a statement that passes the test for demonstrably false is entered there. The entry shows only what was said and what the record shows, in wording that passes C-06, and the Take itself is never removed or edited. Half-truths get nothing from us. They are left to the Digital Town Square. Whether placement in the box is the only verdict the site gives is still open ([`source-work-map.md`](source-work-map.md) Section 5, ruling 4). The problem is not that a take exists. The problem is a reader forgetting that a message someone paid to spread is marketing. Our standing advice to readers: always take that into account.

### 1a. Two Take types

| Type | The question it answers | Spec | How it is checked |
|---|---|---|---|
| **Paid narrative** | What does whoever paid for this want you to believe? | This spec | The narrative is flagged by amplification detection (Section 2). The narrative as a whole gets no true-or-false verdict. |
| **Contributor's Take** | What did an independent contributor say on their own channel? | [`take-management-spec.md`](take-management-spec.md) | Statement by statement with `ops/take-check/`. False goes to the Penalty Box, held-up goes to the contributor's record, and everything else goes to the Town Square. |

**Proposed link:** a deliverer carrying a paid narrative (Section 2) is also saying something on a channel, so that delivery is a contributor's Take too. It can be checked the same way once Gate 1 covers that deliverer. Until then the deliverer has no record. How the two types relate is still open ([`take-management-spec.md`](take-management-spec.md) Section 10, item 7).

### Why some people get paid for their take

Persuasion is a market. When changing what people believe affects contracts, regulation, or votes, moving public opinion pays off for whoever pulls it off, so they spend money on lobbying, advertising, sponsored creators, think-tank output, and paid placements. The Payouts section (Section 6) exists to show that return in plain financial terms.

### Does payment create a conflict of honesty

Payment creates an **incentive conflict**. It does not prove the take is false. A paid take can be true. What payment changes is the reason the take exists: it exists because it serves the payer, not because it's the most accurate account available. The research suggests the public already acts on this:

- In a meta-analysis of 61 papers (473 effect sizes, 278,791 respondents), telling people that content was sponsored lowered its credibility and how they rated the source, and raised their resistance to persuasion ([Eisend, van Reijmersdal, Boerman & Tarrahi, 2020](https://www.tandfonline.com/doi/full/10.1080/00913367.2020.1765909)).
- In Gallup's December 2024 survey, 68% of U.S. adults rated lobbyists' honesty and ethics low or very low, and only 4% rated it high. Members of Congress got the same 68% low rating ([Gallup](https://news.gallup.com/poll/655106/americans-ratings-professions-stay-historically-low.aspx)).

So yes, the average non-political person finds paid-by-entity speakers the least credible, but only once they recognize the message as paid. Our job is that recognition.

---

## 2. Political people taxonomy

| Class | Who | Named? | What we show |
|---|---|---|---|
| Elected | House, Senate, other officeholders | Yes | **Related actions we can prove**: votes, bills sponsored, filings, recorded actions. Never their statements. |
| Appointed (paid by the people) | Agency heads, officials at DOJ, FBI, CIA, FCC, FTC | Yes | Their takes, in whatever format the reader prefers (Section 5). |
| Paid by entities | The entity paying for amplification | **Never, anywhere on the site** | The take headline is **what the entity paid to tell you**. |
| Paid deliverers | Mainstream outlets, paid streamers, podcasters, any source we know was paid to carry the take | Yes, as examples of the take being delivered | Their delivery of the take, in the video or audio selector. Who paid them is not shown. |

### Why the payer stays out of the headline

The evidence backs your instinct that knowing who paid changes how people hear a message. In four studies, people's views of a policy depended almost entirely on which party they were told supported it. The party label outweighed both the policy's content and their own ideology, and participants denied being influenced ([Cohen, 2003, "Party Over Policy"](https://pubmed.ncbi.nlm.nih.gov/14599246/)). Naming the payer invites the reader to judge by team. Hiding the name makes them judge the message as paid persuasion. That fits the thesis: **neither side is the people.**

### The rule: we never divulge the payer

Naming who paid immediately injects bias, so the payer isn't named in take boxes, on story pages, or in Payouts. What we claim is narrower and easier to defend:

> **Our algorithms show this take narrative is being amplified by entities paying for takes.**

Who paid isn't the point. The claim is about the take's narrative, and the deliverers are evidence of it.

**Two signals that stay separate.** Amplification detection asks whether a narrative is being pushed by paying entities. The falsehood match search ([`take-management-spec.md`](take-management-spec.md) Section 5) asks whether a false statement is being repeated. A repeated falsehood does not show payment, and an amplified narrative is not shown to be false. Neither signal feeds the other, and neither page says or implies the other.

> **Proposed amendment, pending Colin's ruling (2026-11-30).** Colin asked for facts overturned in the Town Square to be "added to the clues used to track down paid narratives." Proposed wording: confirmed falsehood matches **feed investigation** (the investigator handoff and Case Builder clue suggestions) but **never the public Amplification signal**, and no page says or implies that a repeated falsehood shows payment. See [`fact-check-aura-spec.md`](fact-check-aura-spec.md) Section 5.

Each take box carries an **Amplification signal** badge. Clicking it explains how detection works (the signals the algorithm uses and the threshold for inclusion) without identifying any payer. This keeps the "algorithm is a box" principle: the method is open even when the payer isn't.

### The guardrail on deliverers

Deliverers are named, because their delivery is the example. Showing a named streamer or outlet in a "paid to carry this take" selector is a factual claim about that source. Include a source only when there's a record of payment, such as a sponsorship disclosure on the content, a public filing, or a paid-placement label. The record stays internal and isn't shown. Algorithmic amplification patterns are enough to flag the narrative, but not enough to label a specific named source as paid.

### Deliverers and Gate 1

Deliverers and covered contributors are picked by different rules:

| | Picked by | Gets a record? |
|---|---|---|
| Deliverer (this spec) | A payment record on file | Only if they also pass Gate 1 |
| Covered contributor ([`take-management-spec.md`](take-management-spec.md) Section 6) | Gate 1: audience size, within budget | Yes |

A deliverer shown in the selector without Gate 1 coverage has had nothing checked. Its Penalty Box slot must say **"not checked"**, not "nothing false". Otherwise an empty box looks like a clean record, which is the problem the tariff example found ([`take-management-spec.md`](take-management-spec.md) Section 4).

This is enforced in code. In a source record, `deliverer.paid_delivery: true` fails validation unless `internal.payment_record_ref` is set, and no rendered output ever contains the `internal` block. See the [citation template](citation-template.md).

---

## 3. Is there data on the best way to structure a take?

No study measures "take structure" directly. Several bodies of research apply, and they point somewhere uncomfortable.

### What Twitter's success is made of

Twitter is the most successful written-take format, but the research shows what drives its engagement:

- **Out-group animosity.** Across 2.7 million Facebook and Twitter posts, each additional word attacking the political out-group raised the odds of a share or retweet by about 67% ([Rathje, Van Bavel & van der Linden, PNAS 2021](https://www.pnas.org/doi/pdf/10.1073/pnas.2024292118)).
- **Moral-emotional language** predicts political tweets spreading inside the sender's own ideological network ([Brady et al., PNAS 2017](https://www.pnas.org/doi/pdf/10.1073/pnas.1618923114)).
- **Novelty and falsehood.** False stories were 70% more likely to be retweeted than true ones, and true stories took about six times as long to reach 1,500 people ([MIT News on Vosoughi, Roy & Aral, Science 2018](https://news.mit.edu/2018/study-twitter-false-news-travels-faster-true-stories-0308)).

**Implication:** copy Twitter's compression (one sentence, claim first), not its engagement levers. If we use outrage to win attention, we're running the same play we're exposing.

### Structure that helps readers retain information

- **Narrative beats inverted pyramid for recall.** In a controlled study, narrative-structured news produced better information recognition in every age group. Readers 55 and older still preferred inverted-pyramid stories ([Journalism Studies, 2017](https://www.tandfonline.com/doi/full/10.1080/1461670X.2017.1324316)).
- **Long-form reading time peaks around 7 minutes.** Medium's data showed total reading time peaking at roughly 7 minutes (about 1,600 words) and falling after that ([Buffer's summary of Medium's data](https://buffer.com/resources/the-ideal-length-of-everything-online-according-to-science/)).

### Recommended take structure (hybrid)

| Layer | Form | Basis |
|---|---|---|
| Box headline (H1) | The take as asserted, 1 sentence, claim first | Twitter compression; inverted pyramid for scanning |
| Narrative goal line | "What you're being asked to believe:" one line | Your proposal; makes the persuasive intent explicit, which is what disclosure research says triggers critical reading |
| Image | Only if it carries information | Magazine cover grammar |
| Analytics strip | Weight, trend, mode split, ingestion time | Attention engine (Section 7) |
| Story page | Half page of narrative, then the deliverers carrying it | Narrative improves recall |
| Penalty Box slot | Beside the still image before play, and again at the end of the Take. Reserved in every layout, even when empty. | [`take-management-spec.md`](take-management-spec.md) Section 3; Charter C-24, C-34 |
| Total ingestion | Target under 7 minutes for the core read | Medium peak |

---

## 4. Worked example: a take box

A historical take, so it can be checked against what actually happened.

```
┌──────────────────────────────────────────────────────┐
│  PAYOUTS  ·  Issue: Iraq, 2002–2003     [Amplified ✓]│
│                                                      │
│  H1: "Saddam has weapons of mass destruction         │
│       and we can't wait for proof."                  │
│                                                      │
│  What you were asked to believe:                     │
│  War is urgent, and delay is the bigger risk.        │
│                                                      │
│  [ image: cover art ]                                │
│                                                      │
│  Weight ████████░░  ·  Trend ▲  ·  Read 4m / Watch 9m│
│  Electeds: 3 recorded actions  ·  Appointees: 5 takes│
│  Penalty Box: not checked                            │
│                                                      │
│  The payout: $16B+ in war contracts to a single      │
│  contractor, FY2004–2006.                            │
│                                → Mirrors: [current]  │
└──────────────────────────────────────────────────────┘
```

Payout figure: in the [Center for Public Integrity's](https://publicintegrity.org/national-security/baghdad-bonanza/) analysis, the top contractor won $16.06B in Iraq and Afghanistan contracts in FY2004–2006. Under the never-divulge rule, the published version shows the return, not the recipient. Aggregate returns, like total contract value or sector index performance, keep the investment framing without naming anyone.

The "contracts won after the take" framing is the stock/investment presentation you asked for: **take = the investment, contracts and policy outcomes = the return.**

Two notes from the Take check rules:

- **The H1 is a paraphrase used as a placeholder, not a sourced quote.** Quotation marks read as a quote, so before publishing, the H1 must be a quoted, attributed statement with its source (Charter C-01, C-03), or the quotation marks come off.
- **The Penalty Box line reads "not checked"** because no Take check has been run on this narrative. Whether historical narratives get checked is open (Section 10).

The current mirror take (your Iran example) needs its own sourcing before it ships. None of it has been researched or verified here.

---

## 5. Players, formats, and time budget

- **Format player pop-out.** Hyperlinks to appointee takes or elected actions open a player with a format selector (read / watch / listen / listen-while-reading). This matches the existing decision that presentation mode belongs to each box, not the whole site.
- **Video option = deliverers.** A selection of mainstream media, paid streamers, podcasters, and any source we know was paid to carry the take. These are examples of the take being delivered, not a list of who paid.
- **Click-to-load, with the Penalty Box first.** Every embed shows a still image until the reader presses play (Charter C-34). The Penalty Box sits beside that image and appears again when the Take ends ([`take-management-spec.md`](take-management-spec.md) Section 3).
- **Mixed formats inside one take are expected.** One appointee may only exist on video and another only in text. The player groups by format available.
- **Second-stage selection.** When a take has a lot of significant content, the player first asks "which voices?" before "which format?" Covered contributors in that list are ordered by their accuracy record first and engagement second, if that proposal is approved ([`take-management-spec.md`](take-management-spec.md) Section 7).
- **Best edition per medium.** Each box offers a text, video, and audio edition built from the same claims, with length targets for each. Shorter editions drop claims but never reword them ([`fact-check-aura-spec.md`](fact-check-aura-spec.md) Section 3).
- **"How much time you got?" filter.** Every content piece carries an expected ingestion time. The filter fills a time budget (5 / 15 / 30 / 60 min) with the highest-weight pieces in the reader's chosen formats.
- **Hands-free prompt.** On audio-capable pieces: "Listen hands-free with Bluetooth audio on your favorite device."
- **Save to playlist, cheapest path first.** Open to every visitor. The on-site private playlist is a separate, earned member privilege ([`fact-check-aura-spec.md`](fact-check-aura-spec.md) Section 6).
  1. A personal RSS feed per reader. Any podcast app can subscribe, and it needs no account or app install. This covers audio and video enclosures.
  2. Platform deep links (add to a YouTube playlist, open in a podcast app).
  3. The Tauri planner app as a "take locker". This is worth doing only after 1 and 2 show demand. It's a separate product to build and maintain, and RSS gets most of the value without an install.

---

## 5a. Appointee lifetime opinions (opinion skills)

Every appointee take box links to **"Lifetime record"**, a summary of all of that appointee's available opinions across their career.

Behind it, each appointee gets an **opinion skill**, built the same way as box skills:

| Tier | Contents |
|---|---|
| 1. Metadata | Name, office, tenure dates, topics covered, date range of the corpus, transcript count |
| 2. Opinion map | One entry per topic with the stated position, date, and a short verbatim quote, ordered by date so changes over time are visible |
| 3. Evidence | Full transcripts with source URL and timestamp for every quote, loaded only when needed |

What it does: when a current take touches a topic, the skill suggests **evidentiary content for context**, meaning the appointee's own earlier statements on that topic, linked to the exact timestamp. It always has something to suggest because the corpus grows with each new transcript.

### Transcript sources, best first

1. **Public-record transcripts.** [GovInfo's Congressional Hearings collection](https://www.govinfo.gov/app/collection/chrg) covers the 104th Congress (1995) to the present, though not every hearing is posted. Confirmation hearings and oversight testimony are the core of an appointee's record.
2. **[C-SPAN's Video Library](https://www.c-span.org/about/faq/)**, nearly 300,000 hours of free, searchable political content.
3. **Third-party video and podcasts.** The official YouTube caption download method only works for users with permission to edit the video ([YouTube Data API](https://developers.google.com/youtube/data/reference/rest/v3/captions/download)), so other channels' videos would need to be transcribed by us. Check each platform's terms before doing that.

### Guardrails

- **Quote verbatim, with timestamps.** Summaries are labeled as summaries, and every claim traces back to a timestamped line.
- **Show change, don't charge it.** Position changes appear on a timeline without a "flip-flop" label, matching the no-insult rule.
- **Link instead of rehosting.** Short excerpts plus a link to the timestamp, which keeps the copyright footprint small.
- **No silent gaps.** The skill shows how complete its corpus is ("42 transcripts, 2009–2026"), so a missing period reads as missing, not as silence.
- **One format for quotes.** Store each quote as a source record (`schemas/source-record.schema.json`), the same format the Take check is moving to ([`source-work-map.md`](source-work-map.md) Section 4). An appointee's past statement and a statement in a Take check are then the same object.
- **The same transcript rules as the Take check.** Use official access for production, keep no voiceprints, and keep the transcript but not the raw audio ([`source-work-map.md`](source-work-map.md) Section 3).
- **The record gives context, not a verdict.** The opinion skill suggests earlier statements. It does not run the Take check or feed the Penalty Box. Whether appointee takes get checked is open (Section 10).

---

## 6. Site structure

### Categories (each category page is canonical for its content)

House · Senate · DOJ · FBI · CIA · FCC · FTC · **Payouts**

A category page holds take boxes for every story that meets the inclusion criteria. Categories can have sub-category pages.

**Not yet reconciled with Gate 1.** [`take-management-spec.md`](take-management-spec.md) Section 6 starts issue one with one subject (corruption) and four topics: the Executive, the Judiciary, the House, and the Senate. Proposed mapping: DOJ, FBI, CIA, FCC, and FTC become sub-categories under Executive, Judiciary is added, and Payouts stays its own category. The two specs also name things differently: "subject" and "topic" there, "category" here, and "Topic: the Magazine it belongs to, for example `tariffs`" in the Take check intake. Both are listed in Section 10.

### Payouts

- Payouts home: its own magazine cover on the Home page, showing whatever the algorithm weights highest that week.
- **One narrative page per historical take** (for example, Iraq), presented like an investment return. Each one opens with the four-page sequence in Section 6a.
- One page per elected official and appointee: their payout record.
- No entity pages. The first message's "a page for each entity/elected/appointed" is read as **narrative/elected/appointed**, consistent with the never-divulge rule. Entity returns appear only in aggregate on the narrative page.

### Home page

The heaviest box from each category, shown as a magazine on a rack. Boxes rotate as weight shifts among stories in a category. Rotation happens **between page loads, not during a visit**, which is the existing layout-shift (Core Web Vitals) rule.

Home placement is also the top prize for contributors ([`take-management-spec.md`](take-management-spec.md) Section 1). Box weight here comes from the attention engine, which measures engagement. If accuracy is ranked ahead of engagement (that spec's Section 7), a box that features a contributor shows the highest-standing covered contributor, not the most-engaged one. Whether box weight itself should also depend on accuracy is open.

### Page-turn flow

1. **Home:** the box is the magazine cover.
2. **Click:** the destination opens with the same cover design, then the page turns.
3. **First inner spread:**
   - **Left page:** the standing editorial, which briefly introduces the Take Economy concept every time. Plus "ad" boxes.
   - **Right page:** this week's take list. Five to seven stories paid to enthrall you, each listed by the take it asserts.
4. **Story page:** half a page on the broad narrative, then the **deliverers** pushing it (outlets, streamers, podcasters known to be paid; never the payer). Hyperlinks open appointee takes and elected officials' related actions in the player. The story page has a Penalty Box slot like every layout (C-24).
5. **Payouts narrative path:** clicking a narrative on the Payouts take list (Iraq, for example) opens that narrative as its own issue, with the cover and then the page turn:
   - **Spread 1:** left, the period newspaper front page lined up with the mirror timeline; right, the narrative intro.
   - **Spread 2:** left, ads of the era; right, the page index.
   - **Then:** the sections listed in the index (the payout, the mirror, the deliverers, the record, departments).

   Full detail is in Section 6a.

You said the inner pages would use Rolling Stone as a guide. I couldn't find that decision in the project notes, so treat it as new until it's confirmed and recorded.

### 6a. Payouts narrative issue: the opening four pages

Every Payouts narrative page (Iraq, for example) opens as its own issue. The two opening spreads set the historical scene before the analysis starts.

| Spread | Left page | Right page |
|---|---|---|
| 1 | **Then: the front page.** A newspaper front page from the date that lines up with where the current mirror take is in its timeline | **Narrative intro.** What readers were asked to believe, and why it mirrors the current take |
| 2 | **Ads of the era.** Funny ads from the same period | **Page index.** Contents for the rest of the issue, in the style of a vintage magazine contents page (reference: Road & Track, November 1954) |

The standing Take Economy concept intro stays on the Payouts category spread, so readers see it before they open any narrative issue.

The narrative issue has a Penalty Box slot like every layout (C-24). Until historical narratives are checked, it reads "not checked".

#### Front page aligned to the mirror timeline

Each narrative has the same phases: claim introduced → amplification → official action (vote, authorization, rule) → outcome → payout. The current take is tagged with its present phase, and the left page shows the historical front page from the **same phase** of the old narrative. If the current take is in the amplification phase, Iraq shows a front page from Iraq's amplification phase.

Optional control: a phase strip along the bottom of the page lets the reader step the front page through the whole timeline. Because the reader triggers it, it doesn't break the layout-shift rule.

"Local newspaper" works on two levels. v1 uses one local paper per narrative. Later, the front page could match the reader's region, which supports the goal of visitors seeing **their community's** take.

#### Getting front pages and ads: free to find isn't free to republish

| Source | What it gives | Reuse status |
|---|---|---|
| [Chronicling America (Library of Congress)](https://www.loc.gov/collections/chronicling-america/about-this-collection/) | Digitized newspaper pages, free | Searchable only **through 1963**. Good for older narratives, but it has nothing from 2003. |
| [Freedom Forum Today's Front Pages](https://frontpages.freedomforum.org/) | Daily front pages | The old Newseum version [generally didn't keep archives](https://wiki.archiveteam.org/index.php/Today's_Front_Pages) except for special news events. Archived snapshots are in the Wayback Machine. No reuse permission is stated. |
| Internet Archive scans (like your screenshots) | Magazines, newspapers, ads | Items hosted on Internet Archive [can be embedded with an iframe](https://openlibrary.org/dev/docs/bookreader), which displays the item from its source instead of copying it |
| The newspaper itself | High-resolution front page | Many papers sell reprint or display licenses. Small local papers are often cheap. |

Pre-1964 periodicals had to renew their copyright after 28 years to keep it ([Penn's renewal inventory](https://digital.library.upenn.edu/books//cce/firstperiod.html)), so many old magazines and their ads are public domain. Anything from 2002–2003 is still under copyright.

**Recommended default for modern narratives:** typeset our own period-style front page using the real headlines, dateline, and paper name, and link each headline to the original. Titles and short phrases aren't copyrightable ([U.S. Copyright Office](https://www.copyright.gov/help/faq/faq-forms.html)), so a typeset page shows the historical record without reproducing the paper's photos, layout, or articles. When the issue's hero page needs the real scan, license it from the paper or embed it. Have counsel review any plan to rely on fair use for full-page images.

#### Ads of the era

- **Pre-1964 narratives:** real period ads, after a renewal check.
- **Modern narratives:** two options. Embed real ads from Internet Archive, or commission **original period-style parody ads**. Parodies match the site's "looks like an ad, isn't one" device and have no rights problem.
- Your Viceroy screenshot is itself a paid take that aged badly, because tobacco advertising is a textbook payout story. It could be its own Payouts narrative.

#### Page index (Road & Track 1954 style)

A masthead column on the left. On the right, grouped sections with page numbers, using real anchor links so the index also helps with SEO and navigation:

- **Features:** the narrative, the payout (ROI), the mirror (current take)
- **The deliverers:** outlets, streamers, and podcasters who carried it
- **The record:** appointee lifetime opinions and elected officials' related actions
- **Departments:** Recommended Independent Media, Good Guy Award, Worst of the Worst (the last two depend on the C-06 question in Section 8)

The masthead column can hold the issue metadata: narrative dates, amplification weight, and estimated ingestion time for the whole issue.

---

## 7. Analytics on every box

Built on the existing attention engine, which uses first-party, aggregate, disclosed signals only:

- **Weight** (size on the grid), the same number that drives Home rotation
- **Trend** over the issue window
- **Mode split** (read / watch / listen)
- **Expected ingestion time**
- For "ad" boxes: impressions and click-throughs, reported to the featured channel as proof of the value we sent them
- For covered contributors: held-up and false counts from the Take check. These come from checks, not from audience signals, so they can't be moved by engagement or bots ([`take-management-spec.md`](take-management-spec.md) Sections 4 and 8). Show the counts only until a rate is approved.

Engagement on The Take Economy should count members only, once a rule for what counts as a real member is set ([`take-management-spec.md`](take-management-spec.md) Section 8).

The algorithm box already planned as a control panel doubles as the public explanation of how these numbers are made.

---

## 8. "Ad" boxes that aren't ads

Recurring features: **Recommended Independent Media**, **Good Guy Award**, **Worst of the Worst**. They're tracked like ads so we can show featured channels what we sent them.

Design caution, backed by evidence: people have learned to skip anything that looks like an ad, sits where ads usually go (the top banner or right rail), or sits next to real ads ([Nielsen Norman Group](https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/)). If these boxes copy web ad conventions too closely, readers will scroll past the content we most want them to see.

**C-06 conflict.** "Good Guy Award" and "Worst of the Worst" are verdicts in the site's own voice. "Worst of the Worst" also judges a person, and Penalty Box entries are written so they never characterize the contributor ([`take-management-spec.md`](take-management-spec.md) Section 3). Neither phrase is on the C-06 term list today, but both go against the rule behind it. Proposed:

- **Good Guy Award:** keep it, but tie it to the record (for example, the covered contributor with the most held-up statements and none false this issue), so the award reports a result and is not an opinion.
- **Worst of the Worst:** replace it with a feature about a statement, not a person, such as the most-repeated falsehood the match search found this issue. The name is to be decided.

Recommendation on layout: borrow the **print** magazine full-page-ad look, not the web banner look. Put them inline in the spread, never in a right rail. Add a small "Not an ad" mark, which also turns the gag into a hook.

---

## 9. SEO: old takes pass authority to current takes

**Decision (business call):** historical mirror pages (for example, Iraq) put a `rel=canonical` pointing at the current mirror take (for example, Iran). Few people search for the old takes, so dropping them from search results costs nothing. The aim is to push all ranking value to the current take.

How to make this work as well as it can:

| Practice | Why |
|---|---|
| Canonical from the old mirror page to the current take | The decision. Google treats canonical as "a strong signal," not a command ([Google Search Central](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls?hl=en)). |
| Put a "Mirror" box on the current take page that excerpts the historical take | Google says "a large portion of the duplicate page's content should be present on the canonical version," and may disregard the hint for pages that are only topically similar ([Google](https://developers.google.com/search/blog/2013/04/5-common-mistakes-with-relcanonical)). Sharing content makes "mirror" literally true and makes the hint more likely to be honored. |
| Internal links only from old to new, with descriptive anchor text | Works whether or not Google honors the canonical, so it's the fallback |
| Repoint, don't chain | When a newer mirror appears, update every old page's canonical to the newest take directly. Never go Iraq → Iran → next. |
| Keep the old pages live (no redirect) | Visitors still reach them through the Payouts menu, and the page turns work as designed |
| Story pages and category pages keep self-canonicals | Only mirror pairs use cross-page canonicals |

Check in Search Console's URL Inspection tool which URL Google actually chose as canonical. If Google ignores the hint, the internal links are still passing value.

---

## 10. Open decisions

The five rulings in [`source-work-map.md`](source-work-map.md) Section 5 come first, because two of them (the evidence standard, and neutral voice against the Penalty Box) change both specs.

1. Amplification detection: what signals and what threshold qualify a narrative as a paid-amplified take?
2. Evidence standard for naming a deliverer in the paid selector (recommended: a payment record on file)
3. Whether Rolling Stone is the inner-spread reference
4. Which take ships first as the pilot payout pair (Iraq → current mirror)
5. How quickly the weights for Home rotation should decay
6. Which appointees get opinion skills first, and how far back each corpus goes
7. Which local paper anchors the Iraq issue, and whether to typeset the front page or license it
8. Real embedded ads or original parody ads for modern narratives
9. Whether the definition of each narrative phase (Section 6a) is fixed or editable per narrative
10. How the two Take types relate, including whether a deliverer's delivery is checked as a contributor's Take (Section 1a)
11. How categories map to Gate 1's subject and topics, and one shared term for "category", "subject", and "topic" (Section 6)
12. Whether historical Payouts narratives and appointee takes get Take checks
13. Whether Home box weight depends on accuracy as well as engagement (Section 6)
14. The C-06 fixes for the Good Guy Award and Worst of the Worst (Section 8)
15. Whether confirmed falsehood matches may feed investigation of paid narratives, but not the Amplification signal (Section 2; [`fact-check-aura-spec.md`](fact-check-aura-spec.md) Section 5)
16. The per-medium edition targets for the Have it your way box ([`fact-check-aura-spec.md`](fact-check-aura-spec.md) Section 3)
