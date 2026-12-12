# Verdicts

## Kinds

| Kind | What it is | Can it get a verdict? |
|---|---|---|
| `fact` | A claim about something that happened or exists and could be looked up | Yes |
| `opinion` | A judgment, label, or interpretation ("in my opinion", "ripped off", "pays twice") | No, always `not-checkable` |
| `speculation` | A claim about what someone knew, intended, or will do ("I think they knew") | No, always `not-checkable` |

## Verdicts

| Verdict | Meaning | Where it goes |
|---|---|---|
| `false` | Passes every line of the test below | Penalty Box |
| `held` | An opened source supports the statement as worded | Contributor's record |
| `open` | A fact that is neither of the above | Nowhere public. Town Square. |
| `not-checkable` | Opinion or speculation | Nowhere |
| `skipped` | A fact outside the Take's subject | Nowhere. Say why in `note`. |

## The test for `false`

Every line must be true. If one is not, the verdict is `open`.

1. It is a fact, not an opinion or a guess about motives or knowledge.
2. It is specific: a number, a date, a named event, a ruling, a quote, a record.
3. A primary record contradicts it. Primary means the ruling, filing, dataset, or official document itself, or the original of something the contributor claims to quote.
4. No credible source supports it as stated. When credible sources disagree, it is `open` with reason `disputed`.
5. It is false under the most generous reasonable reading. Rounding, shorthand, and a slip corrected in the same breath do not count.
6. The words were confirmed against the audio, not only the captions.
7. A second checker reached the same verdict without seeing the first checker's reasoning.

## Reasons for `open`

| Reason | Use when | From the tariff example |
|---|---|---|
| `overstated` | An absolute where the record shows a partial truth | "The corporations didn't absorb the tariffs": studies put the shoppers' share anywhere from about a quarter to all of it |
| `beyond-disclosure` | The statement goes further than any record shows, and no record contradicts it | Bonuses going to the top of the board: the companies did not say who gets them |
| `disputed` | A credible report supports it and the party named denies it | The refund-rights purchases: reported from a company letter, denied by the company |
| `unresolved` | No record found either way, or one line of the test for `false` failed | |

A denial is not a contradiction by a primary record. A statement introduced with "there was a report" is checked two ways: does the report exist, and does the contributor then state its contents as settled.

## Source grading is provisional

`type: primary | secondary` is a stand-in. Which evidence standard The Take Economy uses is not yet ruled on (`docs/source-work-map.md`, Section 5). If Digital Collectivism's standard is adopted, `primary` becomes T1, every source carries a T1 to T5 grade, and `held` requires a T1 or T2 source opened in the session. Until then, write the kind of source in `record` whenever a `held` verdict rests on reporting and not on the record itself.

## Source rules

- Open every source. A search excerpt counts only when it contains the exact supporting words. For `false`, open the full source.
- Copy the supporting words into `supports`. No quote, no source.
- When you read an account of a source and not the source, say so in `record`.
- For `held` on a statement read from a named source, compare against that source's wording.
- Mark the scope when a statement is true only within limits. Record it in `record`; the verdict stays `held`.
