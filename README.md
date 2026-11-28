# makefun-national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/zymphoto/makefun-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/zymphoto/makefun-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Japan in Numbers — a national statistics site for Japan: population, economy,
prices, jobs and society, with real figures from the Statistics Bureau of
Japan, the World Bank and the Cabinet Office, each carrying its year and its
source. Six pages (overview, population, economy, prices &amp; jobs, society,
sources), charts drawn in code, and every control working: page navigation,
an indicator switcher, a line/bar toggle and a sortable prefecture table.

## Run it

```sh
node main.ts            # writes the hand-in to /output (or $MAKEFUN_OUTPUT_DIR)
```

To look at the site in a browser, serve `app/` with any static server, e.g.
`python3 -m http.server -d app 8080`, then open http://localhost:8080.

## Entry

- Competition: [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
- `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
  to `/output` and writes `dossier.json` with the vendored
  `vendor/makefun-frontend.ts` (the kit's copy, unchanged).
- `screenshots/` holds 4 real renders of the site (desktop overview, population
  page, economy page, phone overview).
- Figures checked 28 November 2026. License: MIT.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7ywqr6a5&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
