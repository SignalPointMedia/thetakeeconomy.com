# Take intake (gate G1)

Read this when an issue is labeled `take` or when Colin confirms one.

## On a new `take`

0. Check the issue author. Only Colin (`SignalPointMedia` or `cmattis`) may submit takes (Charter O-3). For anyone else, post no restatement; comment that the take is waiting for Colin's review, and stop.
1. Read the issue form fields: source link(s), the take, why it matters, box type (optional), attachments.
2. Open every source link. If a link fails, say so; do not guess its content.
3. Create `takes/<issue-number>-<short-slug>/claims.yaml` on a branch `take/<issue-number>` and open a draft PR titled `Take #<n>: <slug>`. The PR exists to carry files; it is not a publication.
4. For each source, write a source record at `takes/<issue-number>-<short-slug>/sources/<id>.json` (format: `docs/citation-template.md`). Run `python scripts/tte_cite.py package <record> --out takes/<issue-number>-<short-slug>/package/` and merge `claims.seed.yaml` into `claims.yaml`. Fix any C-06 neutral-voice failure before continuing; never add an override yourself.
5. Post the restatement comment below on the issue. Add the label `take:restated`.
6. Stop. Do not compose boxes until Colin confirms.

### Restatement comment template

```markdown
**Restatement (G1)**: please confirm or correct.

**The take, as I understand it:** <one or two sentences, in Colin's framing; preserve his argument. Neutral voice (C-06): say what the source said; no verdict words outside quotation marks>
**What has to be true for it to stand:** <the factual claims, numbered, matching claims.yaml IDs>
**Proposed box:** <feature-story | dossier | interview | field-note | video-embed | audio-embed>, because <one line>
**Sources read:** <list; mark any that failed to load>
**Concerns:** <weak sourcing, disputes (Charter C-04), embed limits (C-16), C-06 neutral-voice failures, or "none">

Reply `confirm` or correct any line. Charter status: <CANONICAL | PROPOSAL>.

— TTE webmaster <!-- tte-webmaster -->
```

## Signature

The webmaster posts from the same GitHub account Colin uses. So every comment it posts on GitHub must end with the line `— TTE webmaster <!-- tte-webmaster -->`. The intake automation ignores signed comments. A comment without the signature is treated as Colin's.

## claims.yaml format

```yaml
take: 12                     # GitHub issue number
restatement_frozen: false    # true once Colin confirms
claims:
  - id: K1
    text: "Exact factual claim as it will appear in the box"
    sources:
      - url: https://example.org/report
        note: "Where in the source this is supported"
    status: unverified       # unverified | verified | disputed | dropped
    checked_by: null         # role that set the status (fact-check builder or Verifier)
    disputed_by: []          # source URLs that conflict, if status is disputed
```

Use status `verified` only when a fact-check role has opened the source and confirmed it supports the exact claim text.

## Search and prompt fields

Every claim carries both fields, inside its own entry in `claims.yaml`.

```yaml
    repro_search:
      exact_queries:         # every search run for this claim, as typed, in order
        - '"exact phrase" name'
      search_scope: ""       # where it was searched, and the date
      included_sources: []   # the same URLs as this claim's sources
      excluded_noise: ""     # what was dropped, and why
      verified_date: null    # set by the fact-check role, never by the builder
    challenge_prompt: |
      Text a reader can copy into any AI to check the claim.
```

**`repro_search`**
1. It lists every search that was run, including any that found nothing.
2. `included_sources` matches the claim's `sources` exactly.
3. A source found some other way, such as a link Colin supplied, is named in `search_scope`.

**`challenge_prompt`**
1. It gives the claim word for word, as in `text`.
2. It gives every search in `exact_queries`.
3. It ends with the site's own status for the claim, and asks the reader's AI whether its evidence supports that. The status comes last, so the AI looks before it compares. The fact-check role fills it in when it sets `status`.
4. It asks for evidence for the claim, evidence against it, and links with dates.
5. It names what is unsettled, without saying which answer the site expects.

**When a claim changes,** both fields are rebuilt in the same commit.

**A check fails if** a search, a source or the claim's wording differs between the fields, or the status in the prompt differs from the claim's `status`.

## On confirmation

When Colin comments `confirm` or adds `take:confirmed`:
1. Apply any corrections he gave to the restatement and the claims list.
2. Set `restatement_frozen: true`, commit, and mark the take PR ready for review. Colin merges it to file the take.
3. Swap `take:restated` for `take:confirmed`.
4. Comment with one line: what was frozen.

If he corrects without confirming, post a revised restatement and wait again.

## Labels

| Label | Meaning |
|---|---|
| `take` | New take from Colin (applied by the issue form) |
| `take:restated` | Restatement posted; waiting on Colin |
| `take:confirmed` | Restatement frozen; ready to be placed in an issue |
| `take:parked` | Kept for later; not in an issue plan |
| `take:published` | Appeared in a published issue |
| `compose` | On a tracking issue: start composing that magazine issue |
| `charter-fail` | A Verifier report found a failing `now` item |
