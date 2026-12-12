# The Take Economy magazine repository

This page lists every box of this repository once, as a tree, so you can see the whole structure on one page. Start at the top, open a box's README to learn what it is, and follow its map, its label or its decisions to go deeper.

- **The Take Economy** (draft): The repository of The Take Economy, a magazine site where every piece of content fits into a box. It holds the working static front end (run locally; the live site is served from the thetakeeconomy.com repository), the skills for each magazine box type, the editorial operations (take intake, issue planning, fact checks), the citation tool, the design specs and the superseded prototype.
  - [README](../README.md) · [label](../box.yaml) · [map](map.json) · 3 decisions
  - Files: root-label, root-readme, architecture, charter, gitignore, atlas
  - **Front End** (draft): The working static front end of the box-based magazine: the catalog page, the single-issue flipbook reader and the Box Builder authoring tool, with their styles, scripts, sample data and cover art. No build step; run locally as static files. It is not deployed: the live site at thetakeeconomy.com is served from the thetakeeconomy.com repository.
    - [README](../boxes/front-end/README.md) · [label](../boxes/front-end/box.yaml) · 1 decision
    - Files: catalog-page, issue-page, builder-page, app-js, reader-js, builder-js, data-js, base-css, style-css, reader-css, builder-css, assets
  - **Magazine Box Types** (draft): The skills that define each magazine box type (a content block on an issue page, not an atlas box). The compose-time router matches content to a box type by each skill's description, and the skill holds that type's layout grammar.
    - [README](../skills/README.md) · [label](../skills/box.yaml) · 0 decisions
    - Files: reference-image-pointer-format
    - Skills: feature-story, dossier, interview, field-note
  - **Operations** (draft): How the magazine is run: the webmaster process that takes in takes, plans and verifies issues and keeps the site healthy, and the Take check process that fact-checks a contributor's Take.
    - [README](../ops/README.md) · [label](../ops/box.yaml) · [map](../ops/atlas/map.json) · 0 decisions
    - **Webmaster** (canonical): The webmaster and Orchestrator (Fugue Voice I): triages takes from GitHub issues, plans issues, assigns builder and verifier agents, enforces the Editorial Charter and runs site checks.
      - [README](../ops/tte-webmaster/SKILL.md) · [label](../ops/tte-webmaster/box.yaml) · 0 decisions
    - **Take Check** (draft): Fact-checks a contributor's Take: splits a video or audio segment into statements, tests each fact against the record, and produces Penalty Box entries, the contributor's record and the falsehood match search.
      - [README](../ops/take-check/SKILL.md) · [label](../ops/take-check/box.yaml) · 0 decisions
    - **Content Engine** (draft): Turns one Take or story into related context, checked against the original quotes and balanced across sides, then packages short YouTube pieces that link back to the magazine, and ends every run at a list for Colin's approval.
      - [README](../ops/content-engine/README.md) · [label](../ops/content-engine/box.yaml) · 0 decisions
  - **Takes** (planned): One folder per take, holding its claims ledger and source records, plus the Submit a take issue form that brings takes in. The GitHub issue holds the conversation; this folder holds what builders and the Verifier work from.
    - [README](../takes/README.md) · [label](../takes/box.yaml) · 0 decisions
    - Files: take-issue-forms
  - **Magazine Issues** (planned): One folder per magazine issue, holding the webmaster's plan and, after publication, its corrections log.
    - [README](../issues/README.md) · [label](../issues/box.yaml) · 0 decisions
  - **Citation Tool** (draft): The headless citation template and the neutral-voice lint. One source record per clip renders the citation outputs, and the lint enforces Charter C-06 on every push and pull request.
    - [README](../boxes/citation/README.md) · [label](../boxes/citation/box.yaml) · 1 decision
    - Files: tte-cite, source-record-schema, example-source, tte-cite-test, citation-spec, tte-check-workflow, neutral-terms
  - **Proposed Specs** (draft): Design specs for work not yet built: takes and take management, fact checks and aura, member chat, presenter pages, and the map of source-related work. Each is a PROPOSAL waiting on Colin's rulings.
    - [README](../docs/README.md) · [label](../docs/box.yaml) · 0 decisions
  - **Prototype** (deprecated): Early single-file HTML bundles under the earlier working name Signal Archive, kept only as historical reference. Superseded on 2026-08-27 by the front end at the top of the repository.
    - [README](../prototype/README.md) · [label](../prototype/box.yaml) · 0 decisions

This page is generated from the box.yaml labels and is not edited by hand. To regenerate it, change a label and run `python -B skills-internal/cs-structure-atlas/scripts/box_maps.py .` from the repository root.
