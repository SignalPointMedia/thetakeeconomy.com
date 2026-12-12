---
name: take-check
description: "Fact-check a contributor's Take for The Take Economy: split a video or audio segment into statements, test each fact against the record, and produce Penalty Box entries, the contributor's record, and the falsehood match search. Use for checking a Take. Not for verifying the magazine's own claims ledger."
metadata:
  owner: Colin Mattis
  version: '0.1.0'
  status: PROPOSAL
---

# Take check

Check what a contributor said in one Take. Three things can happen to a statement, and only the first two are ever shown to readers:

- **False** goes to the Penalty Box. The Take is not removed or edited.
- **Held up** adds to the contributor's record.
- **Everything else** is left alone for the Digital Town Square. Record it internally and say nothing about it in public. Do not flag, annotate, or summarize it anywhere a reader can see.

Design background: `docs/take-management-spec.md`.

## Intake (all required)

| Field | What it is |
|---|---|
| Source link | The video or audio URL |
| Contributor | Channel name and handle |
| Published | Date the source was published |
| Segment | Start and end time of the Take |
| Topic | The Magazine it belongs to, for example `tariffs` |
| Take summary | The Take in one or two sentences, in the contributor's framing |

Read the contributor, handle, and publish date from the source page. Ask the user only for what the page cannot supply. Treat a timestamp from the user as a pointer into the Take, then set the segment where the subject actually starts and ends.

## Steps

1. In the `thetakeeconomy` repo, create `checks/<date>-<contributor>-<slug>/` and copy `assets/check.template.yaml` into it as `check.yaml`. Fill in the intake fields.
2. Get the captions for the source and save the raw text. Run `python3 scripts/take_check.py transcript <raw> <folder>/transcript.md`. If the source has no captions, stop and report that; do not reconstruct speech from memory or summaries.
3. List every assertion in the segment as its own statement, in order, quoting the contributor's exact words from the transcript. Set `time` to the caption line where the quote starts.
4. Set each statement's `kind`: `fact`, `opinion`, or `speculation`.
5. For each fact, find the record and open it. When the contributor names a source on air, open that source first and compare wording. Copy the supporting words into `supports`.
6. Assign each verdict using `references/verdicts.md`. Read it before assigning the first one.
7. If any verdict is `false`, read `references/falsehoods.md` and complete it before continuing.
8. Run `python3 scripts/take_check.py render <folder>/check.yaml`. It validates first and writes nothing while an error remains. Fix the check file, never the script, to clear an error.
9. Report to the user: the counts, each Penalty Box entry with its record, and any pattern found.

Done means `render` printed a `Rendered` line and `<folder>/out/` holds `record.json`, `penalty-box.json`, and `result.md`.

## Outputs

| File | Audience | Contents |
|---|---|---|
| `out/penalty-box.json` | Public | One entry per false statement, with the time, the record, sources, and a link to its falsehood folder. Empty list when nothing was false. |
| `out/record.json` | `public` part is public | Held-up and false counts for this Take. The `internal` part also counts what was left to the Town Square. |
| `out/falsehoods/<id>/magazine.md` | Public | The falsehood, the record, and every confirmed place it was also said |
| `out/falsehoods/<id>/handoff.md` | Investigator | Written only when the match search finds a pattern |
| `out/result.md` | Internal only | Every statement with its verdict |

`python3 scripts/take_check.py tally <checks-folder>` adds up held-up and false counts per contributor across checks.

## Hard rules

1. Never mark a statement `false` from captions alone. Auto-captions mishear names and numbers.
2. When in doubt between `false` and `open`, use `open`.
3. Never give an opinion or a guess about motives a verdict.
4. Never publish, link, or describe an `open` statement's notes.
5. A second checker who did not do the first pass must confirm every `false`.

## Examples

- `examples/tariff-refunds/`: a real check. Eleven statements, none false, so the Penalty Box output is empty.
- `examples/synthetic-falsehood/`: a made-up Take that exercises the false path. Every contributor and match in it is invented.
