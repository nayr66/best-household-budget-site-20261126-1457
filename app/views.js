// Page templates: each returns a DOM node for one hash route and
// wires its own controls to the shared household state.

import { CATEGORIES, GUIDES } from "./data.js";
import { budgetBars, donut, legend, progressBar } from "./charts.js";

function h(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

const money = (v) => `$${v.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
const money2 = (v) => `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || id;
const catColor = (id) => (CATEGORIES.find((c) => c.id === id) || {}).color || "#888";

function totals(state) {
  const income = state.incomes.reduce((s, i) => s + i.amount, 0);
  const budgetTotal = Object.values(state.budgets).reduce((s, v) => s + v, 0);
  const spentByCat = {};
  for (const c of CATEGORIES) spentByCat[c.id] = 0;
  for (const e of state.expenses) spentByCat[e.category] = (spentByCat[e.category] || 0) + e.amount;
  const spent = Object.values(spentByCat).reduce((s, v) => s + v, 0);
  const goalMonthly = state.goals.reduce((s, g) => s + g.monthly, 0);
  return { income, budgetTotal, spentByCat, spent, goalMonthly };
}

function statCard(label, value, note) {
  const card = h("article", "stat-card");
  card.append(h("h3", "stat-label", label), h("p", "stat-value", value), h("p", "stat-note", note));
  return card;
}

export function dashboardView(state) {
  const page = h("div", "page");
  const t = totals(state);
  const hero = h("section", "hero");
  hero.append(
    h("p", "hero-kicker", `Household budget · ${state.monthLabel}`),
    h("h1", "hero-title", "Hearth & Ledger"),
    h("p", "hero-tagline", "Where the household's money goes, planned before it leaves."),
    h("p", "hero-sub", `${money(t.income)} coming in, ${money(t.spent)} spent so far, ${money(t.goalMonthly)} a month going to savings goals. Every number below is live — change anything in the planner or the expense log and this page follows.`),
  );
  page.appendChild(hero);

  const stats = h("div", "stat-grid");
  stats.append(
    statCard("Income this month", money(t.income), state.incomes.map((i) => i.name).join(" + ")),
    statCard("Budgeted to spend", money(t.budgetTotal), `across ${CATEGORIES.length} categories`),
    statCard("Spent so far", money(t.spent), `${state.expenses.length} expenses logged`),
    statCard("Left in budget", money(t.budgetTotal - t.spent), t.budgetTotal - t.spent >= 0 ? "still to spend or save" : "over plan — see categories below"),
    statCard("To savings goals", money(t.goalMonthly), "every month, automatically"),
    statCard("Savings rate", `${(((t.income - t.budgetTotal) / t.income) * 100).toFixed(0)}%`, "of income kept after the plan"),
  );
  page.appendChild(stats);

  const cols = h("div", "two-col");
  const left = h("section", "panel");
  left.append(h("h2", "panel-title", "Budget vs actual, by category"));
  left.appendChild(budgetBars(CATEGORIES.map((c) => ({ label: c.name, budget: state.budgets[c.id] || 0, spent: t.spentByCat[c.id] || 0, color: c.color }))));
  const right = h("section", "panel");
  right.append(h("h2", "panel-title", "Where the money went"));
  const slices = CATEGORIES.map((c) => ({ label: c.name, value: t.spentByCat[c.id] || 0, color: c.color })).filter((s) => s.value > 0);
  const donutWrap = h("div", "donut-wrap");
  donutWrap.append(donut(slices, state.monthLabel.split(" ")[0]), legend(slices));
  right.appendChild(donutWrap);
  cols.append(left, right);
  page.appendChild(cols);

  const upcoming = h("section", "panel");
  upcoming.append(h("h2", "panel-title", "Coming up: bills still to leave the account"));
  const list = h("ul", "bill-list");
  for (const b of [...state.bills].sort((a, b) => a.dueDay - b.dueDay).slice(0, 5)) {
    const li = h("li");
    li.append(h("span", "bill-name", b.name), h("span", "bill-when", `due on the ${b.dueDay}`), h("span", "bill-amount", money(b.amount)));
    list.appendChild(li);
  }
  upcoming.appendChild(list);
  const more = h("p", "panel-link");
  const a = h("a", "", "See every bill and subscription →");
  a.href = "#/bills";
  more.appendChild(a);
  upcoming.appendChild(more);
  page.appendChild(upcoming);
  return page;
}

export function plannerView(state, rerender) {
  const page = h("div", "page");
  page.append(h("h1", "page-title", "Budget planner"), h("p", "page-intro", "Set what comes in and what each category may spend. The totals, the 50/30/20 comparison and the dashboard all follow as you type."));

  const incomePanel = h("section", "panel");
  incomePanel.append(h("h2", "panel-title", "Money in"));
  const incomeRows = h("div", "edit-rows");
  state.incomes.forEach((inc, i) => {
    const row = h("div", "edit-row");
    const name = document.createElement("input");
    name.className = "field name-field";
    name.value = inc.name;
    name.setAttribute("aria-label", "Income name");
    const amt = document.createElement("input");
    amt.className = "field amount-field";
    amt.type = "number";
    amt.min = "0";
    amt.value = inc.amount;
    amt.setAttribute("aria-label", "Income amount");
    name.addEventListener("input", () => { inc.name = name.value; });
    amt.addEventListener("input", () => { inc.amount = Math.max(0, Number(amt.value) || 0); refresh(); });
    const del = h("button", "mini-button", "Remove");
    del.type = "button";
    del.addEventListener("click", () => { state.incomes.splice(i, 1); rerender(); });
    row.append(name, amt, del);
    incomeRows.appendChild(row);
  });
  const addIncome = h("button", "control-button", "Add an income");
  addIncome.type = "button";
  addIncome.addEventListener("click", () => { state.incomes.push({ name: "New income", amount: 0 }); rerender(); });
  incomePanel.append(incomeRows, addIncome);
  page.appendChild(incomePanel);

  const budgetPanel = h("section", "panel");
  budgetPanel.append(h("h2", "panel-title", "Money out — monthly budget per category"));
  const budgetRows = h("div", "edit-rows");
  for (const c of CATEGORIES) {
    const row = h("div", "edit-row");
    const lab = h("span", "row-label", c.name);
    const amt = document.createElement("input");
    amt.className = "field amount-field";
    amt.type = "number";
    amt.min = "0";
    amt.value = state.budgets[c.id] || 0;
    amt.setAttribute("aria-label", `Budget for ${c.name}`);
    amt.addEventListener("input", () => { state.budgets[c.id] = Math.max(0, Number(amt.value) || 0); refresh(); });
    row.append(lab, amt);
    budgetRows.appendChild(row);
  }
  budgetPanel.appendChild(budgetRows);
  page.appendChild(budgetPanel);

  const summary = h("section", "panel");
  summary.append(h("h2", "panel-title", "Does the plan balance?"));
  const summaryBody = h("div", "summary-body");
  summary.appendChild(summaryBody);
  page.appendChild(summary);

  function refresh() {
    const t = totals(state);
    const needs = ["housing", "groceries", "transport", "utilities", "health", "kids"].reduce((s, id) => s + (state.budgets[id] || 0), 0);
    const wants = (state.budgets.fun || 0) + (state.budgets.other || 0);
    const save = t.income - needs - wants;
    const pct = (v) => (t.income > 0 ? `${((v / t.income) * 100).toFixed(0)}%` : "—");
    summaryBody.textContent = "";
    const grid = h("div", "stat-grid");
    grid.append(
      statCard("Total income", money(t.income), "per month"),
      statCard("Total budgeted", money(t.budgetTotal), "per month"),
      statCard("Unallocated", money(t.income - t.budgetTotal), t.income - t.budgetTotal >= 0 ? "free to save or assign" : "over income — trim a category"),
      statCard("Needs", `${money(needs)} · ${pct(needs)}`, "50/30/20 guide: about 50%"),
      statCard("Wants", `${money(wants)} · ${pct(wants)}`, "50/30/20 guide: about 30%"),
      statCard("Savings & goals", `${money(save)} · ${pct(save)}`, "50/30/20 guide: about 20%"),
    );
    summaryBody.appendChild(grid);
    summaryBody.appendChild(h("p", "panel-note", "Needs here are housing, groceries, transport, utilities, health and kids. Savings is whatever income the plan does not spend — the goals page puts it to work."));
  }
  refresh();
  return page;
}

export function expensesView(state, rerender) {
  const page = h("div", "page");
  page.append(h("h1", "page-title", "Expense log"), h("p", "page-intro", "Every spend, as it happens. Add one and the dashboard, the category bars and the totals move with it."));

  const formPanel = h("section", "panel");
  formPanel.append(h("h2", "panel-title", "Add an expense"));
  const form = h("div", "controls");
  const date = document.createElement("input");
  date.type = "date";
  date.className = "field";
  date.value = "2026-11-21";
  date.setAttribute("aria-label", "Date");
  const cat = document.createElement("select");
  cat.className = "field";
  cat.setAttribute("aria-label", "Category");
  for (const c of CATEGORIES) {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = c.name;
    cat.appendChild(opt);
  }
  const amount = document.createElement("input");
  amount.type = "number";
  amount.min = "0";
  amount.step = "0.01";
  amount.placeholder = "Amount $";
  amount.className = "field amount-field";
  amount.setAttribute("aria-label", "Amount");
  const note = document.createElement("input");
  note.type = "text";
  note.placeholder = "What was it?";
  note.className = "field note-field";
  note.setAttribute("aria-label", "Note");
  const add = h("button", "control-button", "Add expense");
  add.type = "button";
  const msg = h("p", "form-msg");
  add.addEventListener("click", () => {
    const v = Number(amount.value);
    if (!date.value || !(v > 0)) {
      msg.textContent = "Give the expense a date and an amount above zero.";
      return;
    }
    state.expenses.push({ date: date.value, category: cat.value, amount: v, note: note.value.trim() || catName(cat.value) });
    state.expenses.sort((a, b) => a.date.localeCompare(b.date));
    rerender();
  });
  form.append(date, cat, amount, note, add);
  formPanel.append(form, msg);
  page.appendChild(formPanel);

  const filterPanel = h("section", "panel");
  const head = h("div", "panel-head");
  head.append(h("h2", "panel-title", "This month's spending"));
  const filter = document.createElement("select");
  filter.className = "field";
  filter.setAttribute("aria-label", "Filter by category");
  const allOpt = document.createElement("option");
  allOpt.value = "all";
  allOpt.textContent = "All categories";
  filter.appendChild(allOpt);
  for (const c of CATEGORIES) {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = c.name;
    filter.appendChild(opt);
  }
  filter.value = state.expenseFilter;
  head.appendChild(filter);
  filterPanel.appendChild(head);
  const tableWrap = h("div", "table-wrap");
  filterPanel.appendChild(tableWrap);
  page.appendChild(filterPanel);

  function renderTable() {
    const rows = state.expenses.filter((e) => state.expenseFilter === "all" || e.category === state.expenseFilter);
    tableWrap.textContent = "";
    const table = h("table", "data-table");
    const thead = h("thead");
    const hrow = h("tr");
    for (const t of ["Date", "Category", "What", "Amount", ""]) hrow.appendChild(h("th", "", t));
    thead.appendChild(hrow);
    const tbody = h("tbody");
    for (const e of rows) {
      const tr = h("tr");
      const del = h("button", "mini-button", "Delete");
      del.type = "button";
      del.addEventListener("click", () => {
        state.expenses.splice(state.expenses.indexOf(e), 1);
        rerender();
      });
      const delCell = h("td");
      delCell.appendChild(del);
      tr.append(h("td", "", e.date), h("td", "", catName(e.category)), h("td", "", e.note), h("td", "num", money2(e.amount)), delCell);
      tbody.appendChild(tr);
    }
    table.append(thead, tbody);
    tableWrap.appendChild(table);
    const sum = rows.reduce((s, e) => s + e.amount, 0);
    tableWrap.appendChild(h("p", "table-note", `${rows.length} expenses · ${money2(sum)} total`));
  }
  filter.addEventListener("change", () => { state.expenseFilter = filter.value; renderTable(); });
  renderTable();
  return page;
}

export function goalsView(state, rerender) {
  const page = h("div", "page");
  page.append(h("h1", "page-title", "Savings goals"), h("p", "page-intro", "What the unspent money is for. Each goal shows how far it has come and when the monthly amount finishes it."));

  const grid = h("div", "goal-grid");
  for (const g of state.goals) {
    const pct = g.target > 0 ? (g.saved / g.target) * 100 : 0;
    const left = Math.max(0, g.target - g.saved);
    const months = g.monthly > 0 ? Math.ceil(left / g.monthly) : Infinity;
    const card = h("article", "goal-card");
    card.append(h("h3", "goal-name", g.name));
    card.appendChild(progressBar(pct, "#5b8c5a"));
    card.append(
      h("p", "goal-figs", `${money(g.saved)} of ${money(g.target)} · ${pct.toFixed(0)}%`),
      h("p", "goal-note", left <= 0 ? "Done — fully funded." : `${money(g.monthly)} a month · about ${months} month${months === 1 ? "" : "s"} to go`),
    );
    grid.appendChild(card);
  }
  page.appendChild(grid);

  const calc = h("section", "panel");
  calc.append(h("h2", "panel-title", "Plan a new goal"));
  const controls = h("div", "controls");
  const name = document.createElement("input");
  name.type = "text";
  name.placeholder = "Goal name";
  name.className = "field note-field";
  name.setAttribute("aria-label", "Goal name");
  const target = document.createElement("input");
  target.type = "number";
  target.min = "0";
  target.placeholder = "Target $";
  target.className = "field amount-field";
  target.setAttribute("aria-label", "Target amount");
  const monthly = document.createElement("input");
  monthly.type = "number";
  monthly.min = "0";
  monthly.placeholder = "$ a month";
  monthly.className = "field amount-field";
  monthly.setAttribute("aria-label", "Monthly amount");
  const out = h("p", "calc-out", "Type a target and a monthly amount to see the finish line.");
  const update = () => {
    const t = Number(target.value) || 0;
    const m = Number(monthly.value) || 0;
    out.textContent = t > 0 && m > 0 ? `${money(m)} a month reaches ${money(t)} in about ${Math.ceil(t / m)} months.` : "Type a target and a monthly amount to see the finish line.";
  };
  target.addEventListener("input", update);
  monthly.addEventListener("input", update);
  const add = h("button", "control-button", "Add this goal");
  add.type = "button";
  add.addEventListener("click", () => {
    const t = Number(target.value) || 0;
    const m = Number(monthly.value) || 0;
    if (!name.value.trim() || t <= 0) { out.textContent = "Give the goal a name and a target above zero."; return; }
    state.goals.push({ name: name.value.trim(), target: t, saved: 0, monthly: m });
    rerender();
  });
  controls.append(name, target, monthly, add);
  calc.append(controls, out);
  page.appendChild(calc);
  return page;
}

export function billsView(state) {
  const page = h("div", "page");
  page.append(h("h1", "page-title", "Bills & subscriptions"), h("p", "page-intro", "Everything that leaves the account on a schedule, by due day — and what the subscriptions really cost over a year."));

  const monthlyTotal = state.bills.reduce((s, b) => s + b.amount, 0);
  const subs = state.bills.filter((b) => b.kind === "Subscription");
  const subsMonthly = subs.reduce((s, b) => s + b.amount, 0);
  const stats = h("div", "stat-grid");
  stats.append(
    statCard("All scheduled bills", money(monthlyTotal), "every month"),
    statCard("Subscriptions", money(subsMonthly), `${subs.length} services`),
    statCard("Subscriptions per year", money(subsMonthly * 12), "the number to judge them by"),
  );
  page.appendChild(stats);

  const panel = h("section", "panel");
  panel.append(h("h2", "panel-title", "By due day"));
  const table = h("table", "data-table");
  const thead = h("thead");
  const hrow = h("tr");
  for (const t of ["Due", "Bill", "Kind", "Amount", "Per year"]) hrow.appendChild(h("th", "", t));
  thead.appendChild(hrow);
  const tbody = h("tbody");
  for (const b of [...state.bills].sort((a, b) => a.dueDay - b.dueDay)) {
    const tr = h("tr");
    tr.append(h("td", "", `the ${b.dueDay}`), h("td", "", b.name), h("td", "", b.kind), h("td", "num", money(b.amount)), h("td", "num", money(b.amount * 12)));
    tbody.appendChild(tr);
  }
  table.append(thead, tbody);
  panel.appendChild(table);
  panel.appendChild(h("p", "panel-note", "Tip from the guide: cancel anything unused for two months — the yearly column is the honest price."));
  page.appendChild(panel);
  return page;
}

export function guideView(state) {
  const page = h("div", "page");
  page.append(h("h1", "page-title", "Money guide"), h("p", "page-intro", "Short, practical notes for running a household's money — plus a debt payoff calculator that runs on this household's own debts."));

  const calc = h("section", "panel");
  calc.append(h("h2", "panel-title", "Debt payoff: avalanche vs snowball"));
  const controls = h("div", "controls");
  const extra = document.createElement("input");
  extra.type = "number";
  extra.min = "0";
  extra.value = "150";
  extra.className = "field amount-field";
  extra.setAttribute("aria-label", "Extra payment per month");
  const lab = h("label", "field-label", "Extra $ a month beyond minimums:");
  lab.appendChild(extra);
  controls.appendChild(lab);
  calc.appendChild(controls);
  const out = h("div", "calc-out");
  calc.appendChild(out);

  function simulate(strategy, extraAmt) {
    const debts = state.debts.map((d) => ({ ...d }));
    let months = 0;
    let interest = 0;
    while (debts.some((d) => d.balance > 0.005) && months < 600) {
      months++;
      for (const d of debts) {
        if (d.balance <= 0) continue;
        const i = (d.balance * d.apr) / 1200;
        interest += i;
        d.balance += i;
      }
      let pool = extraAmt;
      for (const d of debts) {
        if (d.balance <= 0) continue;
        const pay = Math.min(d.minPayment, d.balance);
        d.balance -= pay;
      }
      const order = debts.filter((d) => d.balance > 0).sort((a, b) => (strategy === "avalanche" ? b.apr - a.apr : a.balance - b.balance));
      for (const d of order) {
        if (pool <= 0) break;
        const pay = Math.min(pool, d.balance);
        d.balance -= pay;
        pool -= pay;
      }
    }
    return { months, interest };
  }

  function renderCalc() {
    const extraAmt = Math.max(0, Number(extra.value) || 0);
    const av = simulate("avalanche", extraAmt);
    const sn = simulate("snowball", extraAmt);
    out.textContent = "";
    const grid = h("div", "stat-grid");
    grid.append(
      statCard("Avalanche (highest APR first)", `${av.months} months`, `${money(av.interest)} interest paid`),
      statCard("Snowball (smallest balance first)", `${sn.months} months`, `${money(sn.interest)} interest paid`),
      statCard("Difference", money(Math.abs(av.interest - sn.interest)), av.interest <= sn.interest ? "avalanche is cheaper here" : "snowball is cheaper here"),
    );
    out.appendChild(grid);
    out.appendChild(h("p", "panel-note", `Debts: ${state.debts.map((d) => `${d.name} ${money(d.balance)} at ${d.apr}%`).join(" · ")}. Minimum payments are always made; the extra goes to one debt at a time.`));
  }
  extra.addEventListener("input", renderCalc);
  renderCalc();
  page.appendChild(calc);

  for (const g of GUIDES) {
    const card = h("article", "guide-card");
    card.append(h("h3", "guide-title", g.title), h("p", "guide-body", g.body));
    page.appendChild(card);
  }
  return page;
}
