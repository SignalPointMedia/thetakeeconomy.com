# Presenter Pages: Take Pages Built for Streamers to React To

Concept spec for thetakeeconomy.com, with a CastManager tie-in.

Status: PROPOSAL, revision 3 (2026-11-24), for later review. Spec and stubs only. Nothing is to be built from this document yet.

Revision 2 adds: any take on the site, from any date, is available to present; the Case Builder for assembling a streamer's own narrative from existing boxes (Section 5b).

Revision 3 adds Colin's 2026-11-08 brief, which was posted and then left unanswered until 2026-11-24: every streamer gets a format no other streamer has (Section 5c), set up from their channel URL (Section 5d); how to measure how much of a stream needs video (Section 5e); and the content built for pages with no video (Section 5f). It also adds the Penalty Box slot from `docs/take-management-spec.md` to the fixed parts of the page.

Colin's brief, verbatim:

> Design each page for ease and optimization of streaming by content creators. The better it makes them look the more frequently they will use your work.
> Never give the same format to different streamers.
> Could the page have enough branding customizations to give each streamer their own format?
> What % of their stream shows video takes?
> What % could be pulled to a nonvideo only format.
> What content can we make available that is optimal for no video pages. Math seems likely.
> Charts, graphs with interactivity. Those floating 3d maps of links between websites. The horizontal scrolling image icon with music showing posts over time by some category.
> Enter your channels URL to adapt.

Related: `docs/take-spec.md` (take structure, the never-divulge rule, deliverers, format player). `docs/member-chat-associations-spec.md` (member chat, associations, community lane on stream).

---

## 1. The concept in one paragraph

Political streamers react to other people's pages. They put a site up on screen, read its take, then give their own. Presenter Pages are take pages designed to be shown on stream. The streamer signs up and picks how the page lays out around their stream: where their camera picture-in-picture (PiP) sits, which format each take box uses, how big things are, and how much motion there is. They have **no editorial ability**. It's the same as showing their audience the Wall Street Journal, except they choose how the content is displayed.

## 2. Why this format

- **Political live content is large and growing.** Streams Charts reports political content was over 11% of all livestream viewing in Q1 2025, with viewing up 56% in 2024 over 2023 ([Streams Charts](https://streamscharts.com/news/political-livestream-content-2022-2025)).
- **YouTube is where the viewing happens.** Nearly 98% of political livestream viewing from 2022 to early 2025 was on YouTube, even though Twitch hosts over half of political channels ([Streams Charts](https://streamscharts.com/news/political-livestream-content-2022-2025)). Target YouTube Live first.
- **React content needs a page to react to.** Most sites are built for one reader at a time, not to be shown on a 1080p stream with a face camera covering a corner. A page built for this becomes the easiest thing to put on screen.
- **Distribution we don't pay for.** Every stream that presents a take page shows the brand and the take to that streamer's audience.

## 3. What the streamer controls, and what they don't

| Streamer can | Streamer cannot |
|---|---|
| Pick **any take on the site, from any date** | Edit any text, headline, caption, or quote |
| Assemble their own case from existing boxes (Section 5b) | Change a box's content, date, or source link inside a case |
| Pick which boxes to show, and in what order on their screen | Change what a box says or which sources a take cites |
| Choose the format for each box (read, watch, listen, map) | Add annotations that get saved or published |
| Mark keep-out zones (PiP, chat, alerts) | Remove the attribution badge (Section 6) |
| Set text size, motion level, and their own format (Section 5c) | Publish a "version" of the page |
| Highlight or zoom live, like a pointer (temporary, never saved) | See or reveal who paid for a take (no one can; see take spec) |
| Set assumptions in a math box, within the range the box allows (Section 5f) | Hide or restyle the Penalty Box slot (Section 5c) |

Rule of thumb: if it changes how the content **looks on their screen**, the streamer controls it. If it changes what the content **says**, they can't.

## 4. Keep-out zones (the "taken" PiP space)

- **Presets:** bottom-right, bottom-left, top-right, top-left PiP, in common sizes (for example, 20%, 25%, or 30% of the frame width).
- **Custom:** drag to draw one or more rectangles, for the camera, a chat overlay, or an alert area.
- **Behavior:** content reflows so nothing renders inside a zone. Zones are empty, not just covered, so nothing important ever sits behind the camera.
- **Saved to the profile:** set it once, and it loads the same way every stream.

## 5. Presentation types by content format

Takes come in different formats, so the streamer can change presentation within a single show.

| Content format | Presentation options |
|---|---|
| Text | Large quote card · full article column · claim-by-claim step-through |
| Video | Official embedded player · timestamped clip queue · player beside text |
| Audio | Waveform with live captions · captions-only card |
| Connections | **3D connection map** (Section 5a) |
| Mixed take (several deliverers in different formats) | Grid of deliverer cards; pick one to expand |

**Cue mode:** a hotkey (for example, the right arrow key) advances to the next box or claim, so the streamer can keep talking without hunting with the mouse.

### 5a. 3D connection map

A 3D force-directed graph. Spheres are the take narrative and its deliverers, and links show how they connect, such as carrying the same take or shared timing in amplification. Hovering a sphere reveals details. The [3d-force-graph](https://vasturiano.github.io/3d-force-graph/) library (ThreeJS/WebGL) already does this, with hover and click handling.

**Never-divulge rule applies:** the map has nodes only for narratives and deliverers. There are no payer nodes, and no link encodes who paid.

**Stream performance:** WebGL running on the streamer's machine competes with their encoder for the GPU. Ship it with a motion setting (full / reduced / static) and a frame-rate cap.

## 5b. Case Builder: streamers assemble their own narrative

**The idea:** every take on the site, from whenever it was published, is a resource the streamer can use. The Case Builder lets them pull boxes from anywhere on the site and assemble their own narrative, like a detective pinning clues to a board. The site supplies the evidence. The streamer makes the case.

### How it works

1. **Collect.** Signed-in streamers see a **Clip** button on every box sitewide: take boxes, deliverer cards, appointee quotes, elected officials' actions, Payouts front pages, the mirror box. Clipped boxes go to their **evidence locker**.
2. **Assemble.** The **case board** is a corkboard canvas. Boxes are clue cards. The streamer arranges them, groups them, and draws strings between them.
3. **Connect.** Strings use a **fixed vocabulary**: *same take*, *came before*, *repeated by*, *contradicts*, *mirrors*. The fixed list lets the streamer show relationships without writing new claims onto our content.
4. **Present.** In presenter mode the case plays as a sequence. Cue mode steps clue by clue, and keep-out zones and format choices apply. Two automatic views come free:
   - **Timeline:** clues ordered by their original publish date
   - **3D map:** the case rendered as the connection graph (still no payer nodes)
5. **Suggest.** As the case grows, the builder suggests related boxes, using the appointee opinion skills (take spec Section 5a) to surface earlier statements on the same topic. These are suggestions only. The streamer decides what goes in.

### Where the editorial line sits

| Ours, locked | Theirs, attributed |
|---|---|
| Every box's content, date, and source link | Which boxes are in the case, and the order |
| The box's original permalink back to its page | Groupings and strings (from the fixed vocabulary) |
| | Case title and short notes, shown in a visibly different style and signed with their handle |

Every case carries a banner: **"Case assembled by @handle from Take Economy evidence."** It never presents as a Take Economy narrative. That keeps the "no editorial ability" promise intact: the streamer curates and argues, but never edits.

### Making old takes safe to reuse

- **Versioned boxes.** A clip points to a specific version of a box, not just its page, so a case never changes under the streamer mid-show.
- **Corrections show up.** If a clipped box is corrected later, the case shows a "corrected since clipped" flag with a one-click update. The old version is never silently swapped.
- **Removals leave a tombstone.** If a box is taken down, for example for legal reasons, the case shows a placeholder that says so instead of failing to load.

### Why it changes the game

- **The archive becomes a toolkit.** Old takes never go stale because every one is a possible clue.
- **Cases are the community's take.** The first concept said visitors should see their community's take represented, with pride in the leader. A streamer's case is exactly that: a community leader's take, built from our evidence and shown to their audience.
- **Best engagement signal on the site.** A clip is a stronger signal than dwell time. It can feed the attention engine as a disclosed first-party signal.
- **CastManager value.** The cases a streamer builds show what they cover and how they argue, which is far richer than follower counts.

### Stub schema (for review)

```yaml
case:
  id: string
  owner: streamer_profile_id
  title: string               # streamer-authored, attributed
  visibility: private | link | public
  clues:
    - box_id: string
      box_version: string     # pinned version; never auto-updated
      position: {x: float, y: float}
      group: string | null
      note: string | null     # streamer-authored, styled and attributed separately
  strings:
    - from: box_id
      to: box_id
      relation: same_take | came_before | repeated_by | contradicts | mirrors
  created_at: datetime
  updated_at: datetime
```

### SEO

Case pages are user-assembled from boxes that already have their own canonical pages. Default them to `noindex`, with each clue linking to its box's canonical page. Whether featured public cases should be indexed is an open decision.

## 5c. A format of their own

**Goal (Colin):** the better the page makes the streamer look, the more often they use it. No two streamers get the same format.

**What a format is.** Seven parts, each with a small set of options:

| Part | Options (examples) |
|---|---|
| Palette | Drawn from the streamer's channel art, then adjusted to pass the compression-safe contrast rule (Section 6) |
| Type pairing | From a fixed, licensed set of heading and body fonts |
| Box frame | Corner shape, border weight, shadow, card or flat |
| Layout grammar | One column, two columns, stacked cards, or a full-screen single box |
| Motion signature | How boxes enter and leave: cut, slide, flip, or fade, at full, reduced, or static |
| Lower third | How a box's title and source line sit at the bottom of the frame |
| Cue style | How the next box or claim is revealed when the streamer presses the cue key |

**How "never the same" is kept.** Every format is stored as a short fingerprint of its seven choices. A new or edited format is saved only if it differs from every active format by at least a set number of parts (starting value: three of seven). When it's too close, the builder suggests the nearest change that clears it. This is a rule in code, in the same way `paid_delivery` is validated in the source record.

**Fixed for everyone.** These never change, so the page is still recognizably The Take Economy and still follows the Charter:

- the attribution badge with the short URL (Section 6)
- the Penalty Box slot, reserved in every layout (Charter C-24, `docs/take-management-spec.md` Section 3)
- source links on every box that states facts (Charter C-03)
- the site's own words, which stay neutral (Charter C-06)

**Tradeoff.** The more each page looks like the streamer's show, the less it looks like ours. Recognition then rests on the badge and the Penalty Box, not on a house style. That is the intended trade: streamers come back because they look good, and every appearance still carries the short URL.

## 5d. "Enter your channel URL to adapt"

1. **Paste the channel URL.** The page looks up the channel's public details (name, handle, avatar) through the YouTube Data API ([channels resource](https://developers.google.com/youtube/data/reference/rest/v3/channels)) and drafts a palette from the avatar.
2. **Upload a screenshot of your stream scene.** The page finds the camera, chat, and alert boxes in the screenshot and proposes keep-out zones (Section 4). The streamer confirms or redraws them.
3. **Pick a stream style.** Solo react, panel, or call-in. This sets the default layout grammar.
4. **Preview at 1080p and at phone size**, then save. The uniqueness check runs on save.

What it does not do: download or analyze the streamer's past streams. Reading other channels' video is limited by the platforms' terms (feasibility audit, 2026-08-05), and a screenshot gives the layout without it.

## 5e. How much of a stream needs video

**No public figure exists.** A search on 2026-11-24 found no published measure of how much of a political react stream is spent showing video, as opposed to text pages or the streamer's camera alone. This spec does not estimate one.

Two ways to measure it:

| Method | What it measures | When |
|---|---|---|
| Our own analytics | Minutes on Presenter Pages spent in each format (video, text, audio, map, math), per streamer. First-party and exact (Section 8). | Once pages are live |
| Pilot tally with the first three streamers | For one week of their streams, with permission: minutes showing video, minutes showing a page or text, minutes on camera only | Before build, to size v1 |

**"What could be pulled to a non-video format."** In the pilot tally, tag each clip a streamer reacts to by what they actually react to:

- **Words:** a statement someone made. This becomes a quote card or claim step-through.
- **Numbers:** a figure, a vote count, or a dollar amount. This becomes a math box or chart (Section 5f).
- **Picture only:** footage whose point is visual, such as a crowd, a gesture, or an event. This stays video.

The share of clips tagged words or numbers is the share that could move to non-video. The pilot gives a range across three streamers, not a general rule.

## 5f. Content built for pages with no video

| Type | What it is | Editorial line |
|---|---|---|
| **Math box** | A live calculation on a sourced figure, for example what a refund or a tariff comes to per household. The streamer can move a slider on air, within a range the box sets. | Every input number is sourced (C-01, C-03). Slider values are labeled as the streamer's assumption, never as our figure. |
| **Interactive chart** | Line, bar, or comparison charts that step forward on the cue key, with hover detail | Data is sourced and fixed. The streamer controls only the view, such as zoom, compare, and step. |
| **3D connection map** | The existing floating map of linked spheres (Section 5a) | No payer nodes |
| **Timeline ticker** | A horizontal strip that scrolls through every delivery of a narrative over time, as deliverer icons grouped by category. A bar chart race ([Flourish template](https://flourish.studio/visualisations/bar-chart-race/)) is a close relative: the same data shown as ranked bars over time. | Deliverers are named, payers never (take spec Section 2) |
| **Quote card and claim step-through** | Already in Section 5 | Exact words, with time and link |
| **Penalty Box card** | The record for a Take: what was said, what the record shows, the sources | Wording passes C-06 |
| **Then and now** | A historical front page beside the current take, from the Payouts issues (take spec Section 6a) | Same rules as Section 6a |

**Music on the ticker.** The page ships with **no music, muted by default**. Unlicensed music is the fastest way to get a stream taken down. Twitch says to "only include music in your Twitch channel if you're sure you have the necessary rights" ([Twitch Music Guidelines](https://legal.twitch.com/en/legal/music/)). Streamers already run their own music, so the ticker leaves the sound to them. If a soundtrack is wanted later, it has to be a track we license for streaming use, offered as an opt-in.

## 6. Built for how streams look

- **Compression-safe styling:** heavy weights, high contrast, no thin lines or subtle gradients, because streaming compression blurs those out.
- **Readable on a phone:** many viewers watch on mobile, so set minimum text sizes based on a 1080p frame shrunk to phone size.
- **Format, not house style:** each streamer's page uses their own format (Section 5c). These styling rules apply to every format.
- **Attribution badge:** a small, fixed, non-removable mark with the short URL (for example, `thetakeeconomy.com/t/abc`). This is the equivalent of the WSJ masthead: it's what turns stream exposure into visits.
- **Stream-safe embeds:** video plays only through official embedded players. Streamers already deal with copyright claims when they play third-party video. We shouldn't add new risk, and the page should make clear which boxes contain third-party media.

## 7. How streamers load the page

Two paths, same result:

1. **Browser window capture.** The streamer opens the presenter URL in their browser and captures the window. This is the most common react setup.
2. **OBS browser source.** OBS lets a browser source set its width, height, and custom CSS, and by default it makes the background transparent ([OBS Knowledge Base](https://obsproject.com/kb/Browser-Source)). A transparent mode would let our content sit directly on their scene.

Presenter URLs carry the profile, so they render the same both ways: `thetakeeconomy.com/present/<take-id>?profile=<streamer-profile>`.

### SEO housekeeping

Presenter pages duplicate the public take page, so each presenter URL gets `noindex` and a `rel=canonical` pointing to the public take page. This is the duplicate-content case canonical tags are designed for, unlike the mirror-page decision in the take spec.

## 8. Sign-up and what we learn

- **The only requirement is a user account.** No approval and no editorial role.
- **First-party analytics** (consistent with the attention engine): which takes were presented, for how long, which formats were chosen, and visits that came through the attribution short URL during or after a stream.
- **Community lane:** presenter mode can show the streamer's community's comments on the presented take, highlighted live. See `member-chat-associations-spec.md` Section 6.
- **Feeds CastManager:** a signed-up streamer is a known creator relationship with real usage data attached.

## 9. CastManager: a list of top political independent media

A way to build and maintain the list, not the list itself.

| Step | Source | Notes |
|---|---|---|
| 1. Seed | Pew's news influencer study | Pew screened more than 28,000 accounts with over 100,000 followers, found 2,058 influencers who regularly discuss news and are **run by individuals, not organizations**, and studied a sample of 500 listed in an appendix ([Pew Research Center](https://www.pewresearch.org/journalism/2024/11/18/how-we-created-a-list-of-popular-news-influencers-and-where-they-post/)). Whether the full list can be downloaded hasn't been confirmed. |
| 2. Live-stream ranking | Streams Charts | Channel rankings by platform and category are on its paid plans ([Streams Charts](https://streamscharts.com/pricing/streamer)) |
| 3. Refresh audience size | YouTube Data API `channels.list` | Returns channel statistics, including subscriber count, which YouTube rounds for display ([YouTube Data API](https://developers.google.com/youtube/data/reference/rest/v3/channels/list)) |
| 4. Classify | Our rules | Independent = run by an individual (Pew's test). Add: main platform, format (react, debate, solo commentary), stream schedule, PiP position (from screenshots) |
| 5. Store | CastManager / Odoo | One record per creator with platform accounts, ranking history, and Presenter Pages usage |

**Stub schema (for review):**

```yaml
creator:
  id: string
  display_name: string
  independent: bool            # run by an individual, not an organization
  platforms:
    - name: youtube | twitch | kick | rumble | x | tiktok
      handle: string
      audience: int            # rounded as reported by the platform
      measured_at: date
  formats: [react, debate, solo, interview]
  pip_position: br | bl | tr | tl | none
  presenter_profile_id: string | null   # set once they sign up
  sources: [url]               # where each value came from
```

## 10. The conflict to settle first

The take spec names **deliverers**: outlets and streamers known to have been paid to carry a take. Presenter Pages **recruit streamers as users**, and CastManager **courts them as relationships**. Sooner or later, a streamer we're recruiting will show up as a paid deliverer on a take page, possibly while presenting it.

Options for review:

1. **Firewall.** Inclusion as a deliverer is decided only by the evidence standard. CastManager status never influences it, and that policy is published.
2. **Disclose the overlap.** If a presenting streamer is also listed as a deliverer on that take, the page shows it, and they can't hide it.
3. **Both.** (Recommended.) The firewall protects credibility, and disclosure makes it visible.

## 11. Open decisions

1. Resolution of the deliverer and recruiting conflict (Section 10)
2. Whether cue mode and live highlight are v1 or later
3. Whether to ship OBS transparent mode in v1 or start with window capture only
4. Whether to pay for Streams Charts data or start from Pew and the YouTube API only
5. Exact attribution badge size and placement rules, so it never collides with a keep-out zone
6. Which three streamers to show it to first for feedback (from the CastManager list)
7. Case visibility: private only in v1, or shareable links from the start?
8. Whether to have a featured public cases gallery, and whether those cases get indexed
9. Final string vocabulary for the case board, and whether streamers can propose additions
10. Whether a streamer listed as a deliverer can build cases that include takes they delivered (the firewall policy in Section 10 applies either way)
11. How different two formats must be: the starting value is three of seven parts (Section 5c)
12. Which fonts are in the licensed set (Section 5c)
13. Whether to run the one-week pilot tally before any build (Section 5e). Recommended, because it sizes how much of v1 should be non-video.
14. Which non-video types ship in v1. Recommendation: the math box and the timeline ticker, because they're the two the existing spec doesn't already cover (Section 5f).
15. Whether a licensed soundtrack is ever offered on the ticker (Section 5f)
