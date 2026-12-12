# Takes

One folder per take: `takes/<issue-number>-<slug>/claims.yaml`. The GitHub issue holds the conversation; this folder holds the claims ledger that builders and the Verifier work from. Format: `ops/tte-webmaster/references/intake.md`.

Each source the take cites gets a source record in `takes/<issue-number>-<slug>/sources/<id>.json`. That's the headless citation template every output is rendered from (`docs/citation-template.md`). `python scripts/tte_cite.py check` validates every record and lints every ledger for neutral voice (Charter C-06).
