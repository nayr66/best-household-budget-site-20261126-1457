// Router + shared state: hash routes swap the page inside <main>;
// the household state lives here so every tool edits the same figures.

import { SEED } from "./data.js";
import { billsView, dashboardView, expensesView, goalsView, guideView, plannerView } from "./views.js";

const state = {
  monthLabel: SEED.monthLabel,
  incomes: SEED.incomes.map((i) => ({ ...i })),
  budgets: { ...SEED.budgets },
  expenses: SEED.expenses.map((e) => ({ ...e })),
  goals: SEED.goals.map((g) => ({ ...g })),
  bills: SEED.bills.map((b) => ({ ...b })),
  debts: SEED.debts.map((d) => ({ ...d })),
  expenseFilter: "all",
};

const ROUTES = {
  "/": () => dashboardView(state),
  "/planner": () => plannerView(state, render),
  "/expenses": () => expensesView(state, render),
  "/goals": () => goalsView(state, render),
  "/bills": () => billsView(state),
  "/guide": () => guideView(state),
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, "") || "/";
  return ROUTES[hash] ? hash : "/";
}

function render() {
  const route = currentRoute();
  const main = document.getElementById("app");
  main.textContent = "";
  main.appendChild(ROUTES[route]());
  for (const link of document.querySelectorAll(".nav-link")) {
    link.classList.toggle("active", link.getAttribute("href") === `#${route}`);
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
