[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/nayr66/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/nayr66/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# Hearth & Ledger — the household budget site

A household budget site where every number is alive. A dashboard
shows the month at a glance — income, spending against budget in
eight categories, where the money went as a chart, and the bills
still to come. The planner edits incomes and category budgets and
compares the plan against the 50/30/20 guide as you type. The
expense log adds, filters and deletes real spending. Savings goals
track progress and time-to-finish, with a calculator for new ones.
Bills and subscriptions are listed by due day with honest yearly
costs, and the money guide carries a working debt-payoff calculator
(avalanche vs snowball) that runs on the household's own debts.

## Pages

- `#/` — dashboard: stat cards, budget-vs-actual bars, spending
  donut, upcoming bills.
- `#/planner` — editable incomes and category budgets, balance
  check, 50/30/20 comparison.
- `#/expenses` — expense log with add form, category filter,
  delete, running totals.
- `#/goals` — savings goals with progress and a goal planner.
- `#/bills` — bills and subscriptions by due day, yearly costs.
- `#/guide` — money guide plus the debt-payoff calculator.

## Run it

```
node serve.ts        # then open http://localhost:8080
```

The site is plain static files in `app/` — no build step, no
network. `main.ts` hands it in: it copies `app/` and
`screenshots/` to the output directory and writes the dossier
with the vendored make.fun library. The seed figures in
`app/data.js` are one household's November 2026; every tool edits
that same live state.

## Layout

- `main.ts` — the hand-in program.
- `app/index.html` — page shell and navigation.
- `app/style.css` — the warm household palette and layout.
- `app/data.js` — categories, the household's seed figures, guides.
- `app/charts.js` — budget bars, spending donut, progress bars.
- `app/views.js` — the six page templates and their controls.
- `app/main.js` — hash router and shared state.
- `screenshots/` — the site's screenshots, cover first.
- `vendor/makefun-frontend.ts` — the scorer's library, unchanged.

## Design notes

One shared state object drives every page, so an expense added in
the log moves the dashboard bars, the donut and the totals at
once. The planner recomputes its 50/30/20 comparison on every
keystroke; the goal planner turns a target and a monthly amount
into a finish line; the debt calculator simulates minimum payments
plus a chosen extra amount month by month, interest included, for
both payoff orders. Charts are hand-drawn inline SVG and CSS
bars — no libraries, no fonts, no network — so the first load is
just the handful of files in `app/`. The palette is ember, sage
and cream: a hearth, not a bank.
