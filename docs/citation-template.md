# Headless citation template

Status: PROPOSAL (lands with Charter amendment C-06)

One clip in, every output out. A **source record** is a single JSON file that holds everything we know about one source appearance, such as a YouTube video, a podcast episode, or an article. Nothing about it is tied to a format. Each place that needs a citation (a **receptor**) gets its own version rendered from the same record.

```
YouTube clip ──► keyword / assertion export ──► source record (JSON)
                                                    │
        ┌───────────────┬───────────────┬───────────┼────────────────┬──────────────────┐
        ▼               ▼               ▼           ▼                ▼                  ▼
  Schema.org JSON-LD  CSL-JSON     box citation  claims.yaml      Planner           (future receptors)
  (SEO, C-23)        (Zotero,      block (C-03)  seed (C-01)      WORKING-README    
                     Pandoc, APA)                                 research task
```

## Is there a standard citation schema in JSON?

Yes. The closest match to "headless" is **CSL-JSON**, the data format of the Citation Style Language. It's format-agnostic by design: the item holds only data, and separate style files turn it into APA, MLA, Chicago, and others. That's the same split as source record → receptor, which is why the record's `csl` block is plain CSL-JSON.

**Schema.org JSON-LD** is the standard for the web receptor. A take is a `Claim`. The video it appears in is a `VideoObject`, and the exact segment is a `Clip` with `startOffset` and `endOffset` in seconds. We don't use `ClaimReview`. It declares the publisher a fact-checker issuing a rating, the site doesn't rate takes, and Google has announced it is phasing out `ClaimReview` support in Search.

Neither standard holds what's specific to The Take Economy: the narrative, its phase, the mirror, the deliverer, the extracted assertions, and research questions. The source record adds those around the CSL core.

## The record

Schema: [`schemas/source-record.schema.json`](../schemas/source-record.schema.json). Example: [`examples/sources/example-channel-clip.json`](../examples/sources/example-channel-clip.json).

| Block | Holds | Public? |
|---|---|---|
| `csl` | Standard CSL-JSON item: type, title, author, channel (`container-title`), platform (`publisher`), URL, `issued` date | Yes |
| `take` | GitHub issue number, `narrative_id`, `mirror_of`, `phase` | Yes |
| `deliverer` | Who delivered the take, and their kind (channel, podcast, appointee, and so on) | Name yes. `paid_delivery` is not rendered. |
| `appearance` | Format, URL, click-to-load embed URL (C-34), aspect ratio (C-16), duration, `ingestion_seconds`, timestamped `clips` | Yes |
| `assertions` | Per assertion: `verbatim` (the source's exact words), `restated` (our neutral restatement), `keywords`, `research_questions` | Yes, except research questions, which only go to the Planner |
| `amplification_signal` | Score and detection method version | Not rendered into citations |
| `neutral_overrides` | Reviewed exceptions to the C-06 lint | Never rendered |
| `internal` | `payment_record_ref`, notes | **Never rendered** (never-divulge rule) |

Two rules are checked by code, not just stated:
- `deliverer.paid_delivery: true` fails validation unless `internal.payment_record_ref` is set. This enforces the take spec's guardrail that we name a deliverer as paid only with a payment record on file.
- A test confirms that no receptor's output contains any internal field.

## Receptors

```bash
python scripts/tte_cite.py package takes/12-slug/sources/<id>.json --out takes/12-slug/package/
```

| File | Receptor | Used by |
|---|---|---|
| `source.jsonld` | Schema.org `VideoObject` + `Clip` + `Claim` graph | Per-box JSON-LD (C-23) |
| `source.csl.json` | CSL-JSON | Zotero, Pandoc, citeproc for formal styles |
| `citation.md` | Box citation block with timestamp links | Box-builder (C-03) |
| `claims.seed.yaml` | Attribution claims ("the channel said X"), status `unverified` | Merged into the take's `claims.yaml` (C-01) |
| `WORKING-README.md` | Planner research task in the parse-contract shape (exact `##` headers) | Planner / Cognitive Scaffolding task folder |

Single receptors: `render <record> --to jsonld|csl|citation|claims|planner`.

### Why the claims seed holds attribution only

"The channel said X" can be checked against the clip itself. Whether X is true is research. The Planner task carries those research questions, and fact-check adds verified results to the ledger. That keeps C-01 intact: a source repeating something never makes it a fact.

## Neutral voice (Charter C-06)

Every field written in our voice is linted against [`ops/tte-webmaster/references/neutral-terms.json`](../ops/tte-webmaster/references/neutral-terms.json). Those fields are `restated`, `research_questions`, clip `label`, and CSL `note`. The lint also covers `claims.yaml` claim text and built issue pages. Words like *allegation*, *claims that*, *admits*, *slams*, *debunked*, and *so-called* put a verdict or a side into our voice before any check is done. The lint blocks them.

The source's own words are not linted, but they must be marked as theirs:
- the `verbatim` field in a record
- text in quotation marks
- `<q>` / `<blockquote>` in HTML, or `>` quotes in markdown

When a term is right in a specific place, such as the title of a report that contains "so-called," add a `neutral_overrides` entry with the field, the term, a reason, and `approved_by: Colin Mattis`. The Verifier lists every override in its report.

Where it runs:
1. `package` refuses to write output from a record that fails.
2. `.github/workflows/tte-check.yml` runs `check` on every push and PR.
3. The Verifier reports C-06 PASS/FAIL like every other `now` item, so a failing issue doesn't publish.

To add or remove a term, open a PR against `neutral-terms.json`. Colin approves.

## From a YouTube clip to a record

1. Export keywords and timestamps from the video (any tool).
2. Fill in a record: `csl` from the video page, `clips` from the timestamps, one `assertion` per thing the channel asserts, with `verbatim` copied exactly and `restated` written neutrally.
3. Run `package`. If the lint stops you, it shows the word, why it was flagged, and what to use instead.

Automating step 2 (transcript + keywords → draft record) is the natural next build. Its output goes through the same validation and lint, so automation can't skip the guardrails.
