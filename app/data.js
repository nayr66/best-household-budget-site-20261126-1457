// The household's starting figures: a two-income home in a mid-sized
// city, one month (November 2026) planned and partly spent. Every
// tool on the site edits this state live.

export const CATEGORIES = [
  { id: "housing", name: "Housing", color: "#b4552d" },
  { id: "groceries", name: "Groceries", color: "#5b8c5a" },
  { id: "transport", name: "Transport", color: "#3e6b8c" },
  { id: "utilities", name: "Utilities", color: "#c9a227" },
  { id: "health", name: "Health", color: "#8c5a7d" },
  { id: "kids", name: "Kids & school", color: "#d97b4f" },
  { id: "fun", name: "Eating out & fun", color: "#4f9d94" },
  { id: "other", name: "Everything else", color: "#7d8590" },
];

export const SEED = {
  monthLabel: "November 2026",
  incomes: [
    { name: "Salary — Alex", amount: 4200 },
    { name: "Salary — Priya", amount: 3650 },
    { name: "Freelance design", amount: 450 },
  ],
  budgets: {
    housing: 1850,
    groceries: 780,
    transport: 420,
    utilities: 310,
    health: 240,
    kids: 520,
    fun: 380,
    other: 300,
  },
  expenses: [
    { date: "2026-11-01", category: "housing", amount: 1850, note: "Rent" },
    { date: "2026-11-02", category: "groceries", amount: 96.4, note: "Weekly shop — market" },
    { date: "2026-11-03", category: "transport", amount: 58, note: "Fuel" },
    { date: "2026-11-04", category: "utilities", amount: 112.75, note: "Electricity" },
    { date: "2026-11-05", category: "kids", amount: 145, note: "School fees (term)" },
    { date: "2026-11-06", category: "groceries", amount: 74.2, note: "Top-up shop" },
    { date: "2026-11-07", category: "fun", amount: 64, note: "Family dinner out" },
    { date: "2026-11-08", category: "health", amount: 38.5, note: "Pharmacy" },
    { date: "2026-11-09", category: "transport", amount: 24, note: "Bus passes" },
    { date: "2026-11-10", category: "groceries", amount: 88.9, note: "Weekly shop — supermarket" },
    { date: "2026-11-11", category: "other", amount: 52.3, note: "Household supplies" },
    { date: "2026-11-12", category: "utilities", amount: 64.1, note: "Water + internet" },
    { date: "2026-11-13", category: "kids", amount: 39, note: "School trip" },
    { date: "2026-11-14", category: "fun", amount: 27.5, note: "Cinema tickets" },
    { date: "2026-11-15", category: "groceries", amount: 102.6, note: "Weekly shop — market" },
    { date: "2026-11-16", category: "health", amount: 85, note: "Dentist check-up" },
    { date: "2026-11-17", category: "transport", amount: 61.4, note: "Fuel + parking" },
    { date: "2026-11-18", category: "other", amount: 44.99, note: "Birthday gift" },
    { date: "2026-11-19", category: "groceries", amount: 69.8, note: "Top-up shop" },
    { date: "2026-11-20", category: "fun", amount: 48, note: "Coffee & cake with friends" },
  ],
  goals: [
    { name: "Emergency fund (3 months)", target: 12000, saved: 8450, monthly: 450 },
    { name: "Family holiday — coast", target: 3500, saved: 1975, monthly: 200 },
    { name: "New washing machine", target: 900, saved: 620, monthly: 90 },
    { name: "Kids' education fund", target: 20000, saved: 4100, monthly: 300 },
  ],
  bills: [
    { name: "Rent", amount: 1850, dueDay: 1, kind: "Housing" },
    { name: "Electricity", amount: 112, dueDay: 4, kind: "Utility" },
    { name: "Water", amount: 38, dueDay: 12, kind: "Utility" },
    { name: "Internet", amount: 26, dueDay: 12, kind: "Utility" },
    { name: "Phone plans (2)", amount: 44, dueDay: 15, kind: "Subscription" },
    { name: "Music streaming", amount: 11, dueDay: 9, kind: "Subscription" },
    { name: "Video streaming", amount: 15, dueDay: 21, kind: "Subscription" },
    { name: "Cloud storage", amount: 3, dueDay: 6, kind: "Subscription" },
    { name: "Gym (family)", amount: 52, dueDay: 18, kind: "Subscription" },
    { name: "Car insurance", amount: 96, dueDay: 25, kind: "Insurance" },
    { name: "Home insurance", amount: 41, dueDay: 25, kind: "Insurance" },
  ],
  debts: [
    { name: "Credit card", balance: 1240, apr: 22.9, minPayment: 35 },
    { name: "Store card", balance: 480, apr: 29.9, minPayment: 15 },
    { name: "Personal loan", balance: 5600, apr: 9.4, minPayment: 132 },
  ],
};

export const GUIDES = [
  {
    title: "The 50/30/20 starting point",
    body: "A common first budget: about 50% of take-home pay to needs (housing, groceries, transport, utilities), 30% to wants (eating out, hobbies, holidays), and 20% to savings and extra debt payments. It is a starting point, not a law — high-rent cities push needs higher, and the planner page shows your own split against it.",
  },
  {
    title: "Size your emergency fund",
    body: "Add up one month of essentials — the bills that continue if income stops. Three months of that is the usual first target; six if income is irregular or one salary carries the home. Keep it in an instant-access savings account, separate from everyday money.",
  },
  {
    title: "Pay debts: avalanche or snowball?",
    body: "Avalanche pays the highest interest rate first — cheapest overall. Snowball pays the smallest balance first — quicker wins, slightly more interest. The calculator on this page runs both on your debts so you can see the difference in months and money.",
  },
  {
    title: "The weekly money check-in",
    body: "Fifteen minutes a week beats a three-hour panic once a quarter. Log the week's spending, glance at each category against its budget, and move one small amount to a goal. The expense log and dashboard here are built for exactly that habit.",
  },
  {
    title: "Subscriptions: the quiet leak",
    body: "List every recurring charge with its due day (the bills page does this). Multiply by twelve before deciding — an $11 service is $132 a year. Cancel anything unused for two months; you can always rejoin.",
  },
];
