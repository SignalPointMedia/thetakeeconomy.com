# Verification (Voice III)

Read this when an issue PR is ready for checking or is updated.

## Spawn the Verifier

Spawn a fresh agent that has had no part in building. Message:

```text
You are the Verifier for The Take Economy, issue <vol>. Repo SignalPointMedia/thetakeeconomy, PR #<n>.
Read CHARTER.md and issues/<vol>/PLAN.md. Build or serve the branch locally and check the rendered pages in a browser at desktop and 375px width.
For every Charter item marked `now`, and every later-phase item the plan puts in scope, record PASS, FAIL, or UNVERIFIABLE with evidence: a file and line, a URL, a screenshot, or a measured value.
Re-open a sample of at least three verified claims per take and confirm the sources support the exact wording.
Post the report below as a PR comment. Do not fix anything yourself.
```

## Checks that need a method

- **C-01/C-03**: every factual sentence in a box maps to a ledger claim with `verified` status, and every source link returns HTTP 200.
- **C-06**: run `python scripts/tte_cite.py check` on the branch. Any lint hit is a FAIL. List every `neutral_overrides` entry in the evidence column, with its reason, so Colin sees each exception.
- **C-17**: the pull-quote text is found verbatim in the linked story.
- **C-24**: measure CLS with Lighthouse or a Playwright PerformanceObserver on page load and on scroll; it must be below 0.1.
- **C-33/C-34**: list every script and request origin on the page. Any origin other than the site itself, the font host, or a click-to-load embed after the reader clicks counts as a FAIL.

## Report format

```markdown
**Charter report: issue <vol>**  Charter status: <CANONICAL | PROPOSAL>
Result: <READY FOR COLIN | BLOCKED (n failing)>

| ID | Result | Evidence |
|---|---|---|
| C-01 | PASS | 14/14 claims verified; sample K2, K5, K9 re-opened |

Accepted exceptions applied: <from PLAN.md, or none>
```

If any `now` item fails, add the `charter-fail` label to the PR. The webmaster then reassigns the fix to the right builder and runs verification again after the fix. Remove the label only when a new report shows no failures.
