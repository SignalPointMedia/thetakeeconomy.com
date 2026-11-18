# When a statement is false

Read this only when a statement has passed lines 1 to 5 of the test in `verdicts.md`.

## 1. Confirm before it stands

1. Play the source at the statement's time and confirm the words. Set `audio_confirmed: true`. If you cannot play it, ask the user to, and hold the verdict at `open` until they answer.
2. Hand the quote, the time, and the source link to a fresh checker with no access to your reasoning. Record who it was in `second_check`. If they disagree, the verdict is `open`.

A wrong Penalty Box entry is a false statement of fact, published by us, about a named person. That is why both steps are required.

## 2. Write the Penalty Box wording

`false_statement` is the claim in one plain sentence, in the contributor's meaning, with no adjectives. `record` is what the primary record shows, in one or two sentences. Neither characterizes the contributor.

## 3. Run the match search

The search looks for the same falsehood said elsewhere.

1. Write three to six searches: the exact phrase, a paraphrase, and the claim alongside the names of the main platforms. Search the web and video. List the searches in `match_search.queries` and the date in `match_search.run`.
2. Keep only results that assert the falsehood. Drop anything that quotes it to rebut it.
3. Open each result. Set `confirmed: true` only when you have seen the words there. Record who, where, the date, their exact words, and `wording`: `same`, `close`, or `different-words`.
4. Keep earlier instances by the same contributor. They are listed and do not count toward a pattern.

## 4. Pattern and handoff

A pattern is three or more confirmed instances from sources other than the contributor. Three is a proposed default; pass `--pattern-min N` to `render` to change it.

When there is a pattern, `render` writes `handoff.md` in the falsehood's folder. It states what is established and what is not. Do not add to it any guess about who is behind the pattern, who paid, or why; `docs/take-spec.md` rules out naming a payer anywhere. No investigator is assigned yet, so report the handoff to the user and leave the file in place.

## 5. Limits

- Readers never trigger a search. The match search runs at check time and when a checker reruns it (Charter C-35).
- A falsehood stays in the Penalty Box. Do not remove, hide, or edit the Take.
- As of version 0.1.0 this path has run only on the made-up example. Treat the first real falsehood as its test and report anything the steps did not cover.
