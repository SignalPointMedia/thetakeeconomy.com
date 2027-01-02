# The Take Economy

## What this repository is

This is the website at thetakeeconomy.com and the workshop behind it, in one place.
The two were merged on 2026-12-12. The workshop came from the `thetakeeconomy`
repository, and its history is now part of this one. The site is plain HTML, CSS
and JavaScript, served by GitHub Pages from the `main` branch. The domain is set
in `CNAME`.

## What is live

- `index.html`: the landing page.
- `about-us.html`: who publishes The Take Economy and how it shows its work.
- `after-the-wave.html`: Magazine 01, "After the wave", a draft.
- `aletheist-party/`: the Aletheist Party home page, how the platform supports independent representatives.
- `aletheist-party/why-it-works/`: the page for members of Congress about the Transparency Charter.
- `prospectus/`: the Alethecratic Initiative capital prospectus.
- `prospectus/join/`: the sign-up page.
- `prospectus/workforce-ai-trust/`: the Workforce AI Trust draft charter.

## The workshop

GitHub Pages publishes this whole repository, so treat every file here as public.

- `CHARTER.md`: the promises each issue is checked against before it ships.
- `ARCHITECTURE.md`: the design document for the magazine. Read its status note first.
- `docs/`: specifications, mostly proposals for work not yet built.
- `ops/`: how the magazine is run (webmaster, take check, content engine).
- `skills/`: one folder for each box type (feature story, dossier, interview, field note).
- `takes/`: the claims ledger and source records for each take.
- `issues/`: one folder for each magazine issue.
- `boxes/`: labels that group related files (citation tool and front end).
- `schemas/`, `scripts/`, `tests/`: the source record format, the citation and wording check, and its tests.
- `atlas/`: a generated map of the repository.

## What was retired

The first front end, a flipbook, was removed:

- `issue.html`, `reader.css`, `reader.js`: the flipbook reader.
- `builder.html`, `builder.css`, `builder.js`: the box builder.
- `data.js`, `base.css`: shared sample data and styles.
- `assets/covers/`, `assets/scans/`: cover art and page scans.
- `prototype/`: early prototypes.

The old gallery page (the workshop's own `index.html`, `style.css` and `app.js`)
was also replaced by the live files.

Why: the magazine turns pages by scrolling, and each page fits the screen.
`after-the-wave.html` is built that way.

Where to find the old files: in the merged git history.

## Running locally

```
python3 -m http.server 3000
```

Then open `http://localhost:3000`.

## Known stale

- `ARCHITECTURE.md` describes the retired front end, except section 3.
- The maps in `atlas/` name retired files.
