# Member Chat and Associations: Comments That Follow the Member, Not the Platform

Concept spec for thetakeeconomy.com.

Status: PROPOSAL, revision 2, for later review. Spec and stubs only. Nothing is to be built from this document yet.

Revision 2: members connect only takes **already on the site**. They don't bring outside content in. This is the same model as the streamer Case Builder.

Related: `docs/take-spec.md` (boxes, never-divulge rule, opinion skills), `docs/presenter-pages-spec.md` (presenter mode, Case Builder, CastManager firewall).

---

## 1. The problem and the idea

Today, comments live where the video lives. To comment on a YouTube take you go to YouTube; to comment on a TikTok take about the same topic you go to TikTok. The conversation about one narrative is scattered across platforms, and none of it belongs to the person commenting.

**The idea: chat becomes member-centric.** The comment section is its own page, and members gather the conversation there. The takes are already on the site as boxes: the deliverers' YouTube videos, TikToks, podcasts, and articles that each take box carries. A member's page holds every comment they've made on any of them, whatever platform the take originally came from.

Example: a member opens the MeidasTouch take box and comments from their member page. The thread shows their comments and other site members' comments, like YouTube comments but limited to our members. Then the member connects a box from a different take that's already on the site, for example the same narrative as delivered on TikTok, and the conversation now spans both.

## 2. Three building blocks

| Block | What it is | Like |
|---|---|---|
| **Box thread** | Every take box has one comment thread shared by all members | YouTube comments, but members only |
| **Member page** | Everything a member has said, across all threads, plus the threads and associations they follow | Your own message inbox |
| **Association** | A member-created link between two or more boxes, with its own thread | A group chat |

## 3. Associations

Any member can create an association: choose two or more boxes **already on the site** ("these takes are the same story") and start a thread about the connection. Everyone else can join and talk about it.

### Group chat behavior

You compared this to adding someone to a group text: they suddenly see the whole history. Applied to boxes:

- **Adding a box brings it into the history.** When a box joins an association, the whole association thread shows on that box's page under an Associations tab. Anyone reading that box can see the full conversation.
- **A visible system line marks the change.** "@colin added [TikTok take] · 3 days ago" appears in the timeline, just like "Colin added Sam to the conversation." Earlier comments are clearly from before that box was part of it, so no one's old comment looks like it was about something it wasn't.
- **Box threads stay separate.** An association has its own thread. It doesn't merge the threads of the boxes inside it. Each box keeps its own conversation, and the association is the conversation *about the connection*.

### Keeping associations from splintering

- **Duplicate check.** When a member tries to create an association with the same set of boxes as an existing one, the site suggests joining that one instead.
- **Who can add boxes.** The creator can add boxes. Recommended: members above a credibility-ladder threshold can also add boxes, and anyone else can propose a box for the creator to approve. This stops a group chat from being hijacked.

### Associations and cases are the same object

A Case Builder case (presenter spec Section 5b) and an association are both "a set of boxes and their connections." The recommendation is one shared data model with two modes:

- **Case mode:** arranged for presenting, with strings and a board layout
- **Association mode:** arranged for discussing, with a thread

A streamer's case can open an association ("Discuss this case"), and a popular association can be turned into a case by a streamer.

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
| Points | Each award earns the commenter points toward the credibility ladder (defined elsewhere) |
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

- **Community lane.** In presenter mode, a lane shows comments on the presented boxes or association from the streamer's community. A member counts as part of a streamer's community if they joined through the streamer's link or follow them.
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
association:              # shares a model with case (mode: discuss)
  id: string
  mode: discuss | present
  created_by: member_id
  boxes:
    - box_id: string
      box_version: string
      added_by: member_id
      added_at: datetime   # rendered as a system line in the thread
  thread_id: string
  box_set_hash: string     # duplicate detection

comment:
  id: string
  thread_id: string        # box thread or association thread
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
3. Who can add boxes to an association (creator, threshold members, or anyone)
4. Whether threads are members-only (assumed) or publicly readable
5. Credibility ladder: where it's defined, and how award points feed it
6. Whether to ship associations attached to presented takes first (recommended) or sitewide
