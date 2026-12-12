# Front End

The working static front end, run locally. It is not deployed: the live site
at thetakeeconomy.com is served from the separate `thetakeeconomy.com`
repository. Its files sit at the top of the repository;
this folder holds only the label (`box.yaml`) that claims them.

| Page | Files | What it is |
|---|---|---|
| Catalog | `index.html`, `app.js`, `style.css`, `base.css` | Gallery of boxes sized by weight, filter chips, dark mode |
| Issue reader | `issue.html`, `reader.js`, `reader.css` | Flipbook reader; deprecated as a destination (`ARCHITECTURE.md` §3) |
| Box Builder | `builder.html`, `builder.js`, `builder.css` | Editor-only AI authoring concept tool |

Shared: `data.js` (sample data) and `assets/` (cover art and spread scans).

How to run it locally: see the repository `README.md`.
