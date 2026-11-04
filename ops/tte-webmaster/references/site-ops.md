# Site operations

Read this after a publish merge, and on the weekly site-health run.

## Current hosting (verified 2026-11-04)

- `thetakeeconomy.com`: GitHub Pages from `SignalPointMedia/thetakeeconomy.com`, branch `main`, root folder; `CNAME` file holds the domain.
- DNS: apex A records 185.199.108.153, .109, .110, .111; `www` CNAME `signalpointmedia.github.io`.
- HTTPS: GitHub-issued certificate for apex and `www`, enforced. GitHub renews it automatically.
- Contents today: the pre-launch landing page only. The magazine front end has not been moved there yet.

## Weekly health check

1. `gh api repos/SignalPointMedia/thetakeeconomy.com/pages --jq '{status,cname,https_enforced,cert:.https_certificate.state,expires:.https_certificate.expires_at}'`. Expect `built`, `thetakeeconomy.com`, `true`, `approved`.
2. Resolve the apex and `www` with a public resolver (`dig +short @8.8.8.8`). Expect the four Pages IPs.
3. Fetch `https://thetakeeconomy.com/` and `https://www.thetakeeconomy.com/` from outside the sandbox. The sandbox gateway rewrites TLS and can show false 502 errors. Expect the current page title.
4. Check that every link on live pages returns HTTP 200.
5. Run the C-33/C-34 origin check from `verification.md` on the live index.
6. Compare the public copy with the Charter's phase column. Flag any promise the copy makes that the Charter marks as a later phase.

Stay quiet when every check passes: no issue comment and no notification. When something fails, open or update one issue titled `Site health: <date>`, listing the failures, and notify Colin.

## After a publish merge

Wait for the Pages build to finish (`/pages/builds/latest` status is `built`). Load the live issue URL, confirm it matches the merged commit, and relabel its takes `take:published`.
