# Member Chat and Associations: Comments That Follow the Member, Not the Platform

Concept spec for thetakeeconomy.com.

Status: PROPOSAL, revision 3 (2026-11-30), for later review. Spec and stubs only. Nothing is to be built from this document yet.

Revision 2: members connect only takes **already on the site**. They don't bring outside content in. This is the same model as the streamer Case Builder.

Revision 3: **comments are about the narrative, not the take, so all comments live in one thread per narrative** (Colin, 2026-11-30). Box threads are gone. Associations now connect boxes across narratives (Section 3). Challenges, aura, and the member ladder are in `docs/fact-check-aura-spec.md`.

Related: `docs/take-spec.md` (boxes, never-divulge rule, opinion skills), `docs/presenter-pages-spec.md` (presenter mode, Case Builder, CastManager firewall), `docs/fact-check-aura-spec.md` (challenges, aura, member ladder).

---

## 1. The problem and the idea

Today, comments live where the video lives. To comment on a YouTube take you go to YouTube; to comment on a TikTok take about the same topic you go to TikTok. The conversation about one narrative is scattered across platforms, and none of it belongs to the person commenting.

**The idea: chat becomes member-centric.** The comment section is its own page, and members gather the conversation there. The takes are already on the site as boxes: the deliverers' YouTube videos, TikToks, podcasts, and articles that each take box carries. A member's page holds every comment they've made on any of them, whatever platform the take originally came from.

Example: a member opens the MeidasTouch take box and comments from their member page. The comment goes into **the narrative's thread**, alongside members' comments on every other delivery of that narrative, whether it came from YouTube, TikTok, or a podcast. Their comment is tagged to the MeidasTouch box, so anyone can filter to it, but the conversation is one.

## 2. Three building blocks

| Block | What it is | Like |
|---|---|---|
| **Narrative thread** | One comment thread per narrative, shared by all members. Every comment on any take in the narrative lives here. | YouTube comments for the whole story, not one video, members only |
| **Member page** | Everything a member has said, across all narrative threads, plus the threads they follow | Your own message inbox |
| **Association** | A member-created link between boxes in **different** narratives (Section 3) | Adding someone to a group chat |

### How one thread per narrative works

- **Tagged to a box.** A comment can be tagged to the box or claim it's about. A box page opens the narrative thread filtered to that box, with one click to see the whole thread.
- **Challenges start from a comment or a claim** and are decided by a check (`docs/fact-check-aura-spec.md` Section 4).
- **Deploying takes.** Rank 3 members can drop a take box from the site into the thread (`docs/fact-check-aura-spec.md` Section 6).
- **Why one thread:** the narrative is what's being sold. Splitting comments by delivery would recreate the YouTube/TikTok split inside our own site.

## 3. Associations

Inside a narrative, there's nothing to associate: every take is already in the same thread. Associations are now how a member says **"this take in one narrative belongs with that take in another."**

### Group chat behavior (Proposed)

You compared this to adding someone to a group text: they suddenly see the whole history. Applied to narratives:

1. **Propose.** A member links a box in narrative A to a box in narrative B. A system line appears in both threads: "@colin linked [take] from [narrative B] · 3 days ago."
2. **Discuss in place.** Members in both threads can react and comment on the link. There's no separate association thread, so all comments still live in a narrative thread.
3. **Confirmed links join the threads.** If a checker confirms the two are the same narrative, or a mirror (take spec Section 6a), the threads join. Each side then sees the other's full history, and a system line marks the moment they joined, like "Colin added Sam to the conversation." Comments from before the join stay marked as made in their original narrative.
4. **Unconfirmed links stay as clues.** A link that isn't confirmed stays visible as a member's proposal and can be clipped into a Case Builder case.

### Keeping associations from splintering

- **Duplicate check.** A link that already exists can't be proposed again. The member is pointed to the existing one.
- **Who can propose.** Recommended: members at or above a ladder rank. Anyone else can suggest one for a higher-rank member to pick up. This stops threads from being joined by brigading.
- **Joining is a checker decision**, not a vote, because it changes what two narratives' readers see.

### Associations and cases are the same object

A Case Builder case (presenter spec Section 5b) and an association are both "a set of boxes and their connections." The recommendation is one shared data model with two modes:

- **Case mode:** arranged for presenting, with strings and a board layout
- **Association mode:** a cross-narrative link, discussed in the narrative threads it touches

A streamer can turn a set of associations into a case, and a case can propose associations between the narratives it draws on.

## 4. Only boxes already on the site

Associations connect existing boxes only, exactly like the streamer Case Builder:

- **Same Clip button.** Members collect boxes with the Clip button on any box sitewide (take boxes, deliverer cards, appointee quotes, elected officials' actions, Payouts pages). Clipped boxes go to their locker, and they build associations from there.
- **Same locked content.** A box's content, date, and source link can't be changed. The member owns only which boxes are connected and what they say about the connection.
- **Same versioning.** Each connected box is pinned to the version that was added. Corrections are flagged, and removed boxes leave a placeholder.
- **Nothing comes in from outside.** No pasted links or outside embeds. If a take isn't on the site, it can't be connected. This keeps every box under the site's editorial standards, including the amplification signal and the never-divulge rule.

## 5. Comment lifecycle: "Adds value" keeps it visible

| Rule | Detail |
|---|---|
| Default visibility | 7 days |
| **Adds value** (thumbs up) | Keeps the comment visible. **Assumed:** each award extends visibility 7 days from that award, so comments still drawing value stay up and fade when they stop. |
| No awards in 7 days | Auto-archived. Not deleted: still on the member's page and available through an "Archived" toggle on the thread. |
| Points | Each award earns the commenter member aura toward the member ladder (`docs/fact-check-aura-spec.md` Section 6) |
| No downvote | Weak comments simply expire. There's no pile-on mechanic. |

Result: the most valuable commentary stays in view, and the rest makes room without anyone having to bury it.

### Protecting the points from gaming

Points create an incentive to farm them, and streamer communities can award in bulk.

- One award per member per comment, and no self-awards.
- New accounts' awards start counting after a short waiting period.
- **Awards from outside your usual circle count more.** An award from a member who doesn't normally engage with you, or from another streamer's community, is worth more points than one from your regular group. This matches the original goal of "leaders" being respected by other leaders, not just their own followers.
- Visibility needs only one award. Points are where awarder diversity matters.

## 6. Your comment, highlighted on stream

When a streamer presents a take or case, the members from that streamer's community who've commented on it can see their comment **highlighted while their favorite streamer is presenting**.

- **Community lane.** In presenter mode, a lane shows comments from the presented narrative's thread, tagged to the boxes on screen, written by the streamer's community. A member counts as part of a streamer's community if they joined through the streamer's link or follow them.
- **"On stream now."** The member's own page marks their comment live in real time, so they know it's on screen.
- **Streamer controls:** lane on or off, position (it respects keep-out zones), and either automatic (top "Adds value" comments) or hand-picked spotlight.
- **Safety:** nothing appears on stream unless it passes the content filter and either has an award or was picked by the streamer. The streamer can hide any comment instantly.
- **Precedent:** chatters already value being highlighted. "Highlight My Message" is one of Twitch's built-in default Channel Points rewards ([Twitch](https://help.twitch.tv/s/article/channel-points-guide?language=en_US)).

This turns a streamer's chat into a reason to join the site, and gives CastManager a direct measure of each streamer's active community. The CastManager firewall from the presenter spec still applies.

## 7. Will people want this?

There's no data yet on demand for this exact model. What exists:

- **The pieces are proven separately.** Twitch shows chatters value highlights. Group chats show people are used to threads that gain members and keep their history.
- **The real risk is an empty room.** YouTube comment sections have millions of people in them. A new member-only thread starts with none, and an empty thread makes people leave.
- **The fix is the streamer pipeline.** Streamers bring their communities with them, which seeds threads with people who already know each other. Start with associations attached to presented takes, where the audience already exists, rather than opening chat sitewide on day one.
- **What makes it different is the cross-platform conversation.** Nobody else gives one conversation about a narrative regardless of which platform carried each take. That's the part to test first with a pilot.

## 8. Rule to settle: members and the never-divulge rule

The site never names who paid for a take. Members, though, will name payers in comments. Options:

1. **Editorial rule only.** The never-divulge rule binds the site, not members. Member speech is member speech.
2. **Community guideline.** Comments focus on the take, not the payer. Payer-naming comments are collapsed behind a note.
3. **Hard rule.** Payer names are filtered.

This is a real conflict between the core editorial principle and member freedom. No recommendation is made here. It's a business and values call.

## 9. Stub schemas (for review)

```yaml
narrative_thread:
  id: string
  narrative_id: string
  joined_with: [narrative_thread_id]   # set when a checker confirms an association

association:              # shares a model with case (mode: discuss)
  id: string
  mode: discuss | present
  proposed_by: member_id
  from: {box_id: string, box_version: string, narrative_id: string}
  to:   {box_id: string, box_version: string, narrative_id: string}
  status: proposed | confirmed_same | confirmed_mirror | rejected
  confirmed_by: checker | null
  proposed_at: datetime    # rendered as a system line in both threads

comment:
  id: string
  thread_id: string        # always a narrative thread
  tagged_box: string | null  # the box or claim the comment is about
  author: member_id
  body: string
  created_at: datetime
  visible_until: datetime  # created_at + 7d, extended by awards
  status: visible | archived | hidden
  on_stream: bool          # set while highlighted in presenter mode

award:                     # "Adds value"
  comment_id: string
  awarded_by: member_id
  awarded_at: datetime
  points: float            # weighted by awarder diversity
```

## 10. Open decisions

1. Members and the never-divulge rule (Section 8)
2. Award extension rule: rolling 7 days from each award (assumed), or a fixed extension per award
3. Who can propose associations (rank threshold recommended) and whether checkers alone confirm joins (recommended)
4. Whether threads are members-only (assumed) or publicly readable
5. How "Adds value" points feed member aura (`docs/fact-check-aura-spec.md` Section 6)
6. Whether to ship associations attached to presented takes first (recommended) or sitewide
