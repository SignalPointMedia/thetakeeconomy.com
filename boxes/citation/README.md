# Citation Tool

The headless citation template and the Charter C-06 neutral-voice lint. Its
files are spread across the repository; this folder holds only the label
(`box.yaml`) that claims them.

- `scripts/tte_cite.py`: renders the citation outputs and runs `check`.
- `schemas/source-record.schema.json`: the source record format.
- `examples/sources/`: an example source record.
- `tests/test_tte_cite.py`: its tests.
- `docs/citation-template.md`: the spec.
- `.github/workflows/tte-check.yml`: runs the lint on every push and pull request.
- `ops/tte-webmaster/references/neutral-terms.json`: the terms the lint rejects.

Run the check: `python scripts/tte_cite.py check`.
