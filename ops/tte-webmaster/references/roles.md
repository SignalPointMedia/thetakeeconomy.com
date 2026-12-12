# Composing an issue: plan and roles

Read this when a tracking issue is labeled `compose`.

## 1. Write the plan (Voice I states the theme)

Create `issues/<vol>/PLAN.md` on branch `issue/<vol>`:

```markdown
# Issue <vol>: <working title>
Charter: <CANONICAL date | PROPOSAL>   Gate: Colin Mattis
Takes: #<n>, #<n> (all take:confirmed)

| Box | Type | Take | Claims | Builder |
|---|---|---|---|---|
| B1 | feature-story | #12 | K1–K4 | box-builder |

Charter items in scope: <the `now` items that apply to these box types>
Accepted exceptions: <e.g. O-2 accepted by Colin on YYYY-MM-DD for C-11, or "none">
Out of scope this issue: <later-phase items>
```

Open one PR for the branch. All builder work lands on it.

## 2. Spawn builders (Voice II)

Spawn one agent per role below. Each one runs in its own context. Start each message with this block:

```text
You are <role> for The Take Economy, issue <vol>. Repo: SignalPointMedia/thetakeeconomy, branch issue/<vol>.
Read first: CHARTER.md, issues/<vol>/PLAN.md, and <role-specific files>.
Before building, restate your assignment in 3–5 lines (gate G3) and post it as a PR comment.
If anything in the plan seems wrong, post an amendment request instead of improvising.
Do not merge. Do not edit CHARTER.md. Report back with the files you changed and any open problems.
```

| Role | Assignment | Role-specific files |
|---|---|---|
| fact-check | Open every source in each `claims.yaml`. Set each claim to `verified`, `disputed`, or `dropped` with `checked_by: fact-check`. Find a second source for any claim that has only one. | `takes/*/claims.yaml` for the takes in the plan |
| box-builder | Compose each box from its skill, using only `verified` claims as facts. Put the take in a labeled take section (C-02), show sources (C-03), and write the per-box SEO metadata (C-23). | `skills/<type>/SKILL.md`, `ARCHITECTURE.md` §2 and §4 |
| media | Prepare images and embeds. Match each embed's native ratio (C-16) and follow the O-1 ruling on click-to-load. | `ARCHITECTURE.md` §4.4, `docs/reference-image-pointer-format.md` |

Run fact-check first. Box-builder starts only after fact-check reports, because boxes may use verified claims only.

## 3. Hand to the Verifier

When builders report, follow `verification.md`. Never ask a builder to verify its own work.
