# The Context stage

Answers: "what else was on the record, and how does it link to this story?" It rewrites the Perplexity Context Engine v0.1 for a magazine. The method has a name from Colin's project document "Dialectical Tangentiality": tangential links that lead from an isolated claim to the whole picture.

## Steps

1. **Anchor.** One paragraph: the date window, the place, the key people, and the statement or event everything else is measured against. When the story is a run of separate remarks rather than one decision, say so.
2. **Map the field** with the five lenses, over the anchor's window (widen to a generation for causes and consequences):

| Lens | The question, for a magazine |
|---|---|
| Geographic | Who else is affected? |
| Causal | What led here, and what did it set off? |
| Parallel | The same test for the other party, or for earlier leaders |
| Ground level | What does it mean for an ordinary household? |
| Echo | The older story that mirrors this one (Colin's "Payouts" idea) |

3. **Check quotes and balance** before scoring (`sourcing-rules.md`).
4. **Score** every candidate 1 to 5 on connection strength and tag confidence.
5. **Rank** by connection score, then hook strength, then evidence confidence.

## Scores (kept from v0.1)

| Score | Meaning |
|---|---|
| 5 Direct | Causally involved: participant, cause, or immediate consequence |
| 4 Interacting | In contact with the main people at the time |
| 3 Pressuring | Shaped conditions without direct contact |
| 2 Parallel | Same era or a thematic mirror, no link |
| 1 Ambient | Era colour only |

Confidence: **Solid** (the original record read), **Directional** (a report of the record, or the link is inferred), **Weak** (thin or contested).

- Never score a link 4 or 5 without a sourced connection. With an empty or secondary-only Sources cell, the score is 3 or lower.
- Drop Weak 1s and 2s.
- Connection strength governs inclusion: an entertaining but unconnected entry never outranks a direct one.

## Wording rules

- Say what was said, where, when, and what links to it. Do not write that anyone lied, meant to mislead, or is wrong on a contested matter. Show the record.
- A trace or a link shows a common origin or a shared theme. It does not show intent, and it does not show that anything is true or false.
- Mark speculation as speculation. Where exact simultaneity is not sourced, say "around the same year".
- Where the record is contested, show the competing view next to it.

## Output of the stage

- The anchor paragraph.
- A ranked table: `# | Entry | Lens | Score | Confidence | Link to the anchor (one line) | Sources`.
- The balance report (`sourcing-rules.md`).
- Entries dropped, with the reason (for example, Weak 2).
