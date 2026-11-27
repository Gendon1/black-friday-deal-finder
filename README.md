# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Gendon1/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Gendon1/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

BargainHound is a Black Friday and Cyber Monday deal finder with 36 real deals, each one price-checked on 27 November 2026. Search them, filter by category, store, discount or verdict, sort by biggest cut or most dollars saved, open any deal for its full evidence, and compare the same product's price across two stores before you buy.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. The site is plain static files under `app/` — no build step, no network requests, nothing to install. `main.ts` is the hand-in program: it copies `app/` and `screenshots/` into the output directory and writes `dossier.json` with the kit's library.

## What is inside

- `app/index.html` — the page shell: masthead, search and filters, the board, and the method note.
- `app/style.css` — the whole look: dark masthead, amber accents, white cards, one column on a phone.
- `app/deals.js` — all 36 deals with store, prices, store link, check time, source and verdict.
- `app/filters.js` — searching, filtering and sorting, as pure functions.
- `app/render.js` — the deal cards, the best-deals strip, the detail view and the comparison table.
- `app/compare.js` — five products priced at two stores, so shoppers can see who is cheaper.
- `app/main.js` — the wiring: filter controls, hash routes (`#/` for the board, `#/deal/<id>` for one deal).
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.
- `screenshots/` — four real renders of the site in a browser: the full board, the TVs filter, one deal's detail page, and the board on a phone.

## How the deals were checked

Every deal was found in a published Black Friday 2026 roundup or retailer release and its price read on 27 November 2026 at 10:00 UTC. Each card names the roundup that reported it and links to the product at the store. The verdict on each card is the maker's honest read: **New low** is the lowest price ever reported, **Strong deal** a deep real cut, **Fair deal** a routine seasonal cut, and **Check the list price** a cut that looks bigger than it is because the list price was raised first. Prices move fast on Black Friday, so the site tells shoppers to confirm the price at the store before buying.

---

<sub>Entered on [make.fun](https://make.fun/?ref=qbk7h1vw&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
