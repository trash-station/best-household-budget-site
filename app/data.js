// JarLedger data: the Alvarez household's real figures for September–November 2026.
// Every spent total on the site is computed from these transactions, never typed twice,
// so the jars, the dashboard and the reports always agree with each other.
// "Today" is fixed to 27 November 2026 so the site renders the same every time.

// The household. Maya is an ER nurse, Daniel teaches history; Sofia is 14, Leo is 9.
export const HOUSEHOLD = {
  name: 'The Alvarez Family',
  tagline: 'Every dollar has a jar.',
  income: 7050, // Maya $3,900 + Daniel $3,150, paid monthly
  month: '2026-11',
  today: { year: 2026, month: 11, day: 27 },
};

export const MEMBERS = [
  { name: 'Maya', role: 'Mom · ER nurse', pay: 3900, allowance: 120, note: 'Pays the rent and the groceries. Keeps the jars honest.' },
  { name: 'Daniel', role: 'Dad · History teacher', pay: 3150, allowance: 120, note: 'Pays the bills on the 1st and drives the school run.' },
  { name: 'Sofia', role: '14 · 9th grade', pay: 0, allowance: 40, note: 'Piano on Tuesdays, library card always maxed out.' },
  { name: 'Leo', role: '9 · 4th grade', pay: 0, allowance: 25, note: 'Saving for a blue bike. Currently at $210 of $400.' },
];

// The twelve jars. Budget is what the family puts in each jar on the 1st of the month.
// Spent is never typed here: it is the sum of the month's transactions in that jar.
export const JARS = [
  { id: 'rent', name: 'Rent & Utilities', budget: 2150, color: '#2d4a33', mono: 'Re', blurb: 'Rent, light, water, internet and phones.' },
  { id: 'groceries', name: 'Groceries', budget: 640, color: '#5b8c5a', mono: 'Gr', blurb: 'The weekly shop at GreenMart, plus the corner store.' },
  { id: 'transport', name: 'Transport', budget: 320, color: '#4a6fa5', mono: 'Tr', blurb: 'Gas for the Civic, bus passes, the odd car wash.' },
  { id: 'eating', name: 'Eating Out', budget: 180, color: '#c96f4a', mono: 'Ea', blurb: 'Pizza Fridays, tacos, one sushi night a month.' },
  { id: 'kids', name: 'Kids', budget: 260, color: '#b98a1d', mono: 'Ki', blurb: 'Piano lessons and school lunches for Sofia and Leo.' },
  { id: 'health', name: 'Health', budget: 150, color: '#7d5ba6', mono: 'He', blurb: 'Pharmacy, gym, and whatever the dentist says.' },
  { id: 'fun', name: 'Fun', budget: 120, color: '#d95d7e', mono: 'Fu', blurb: 'Movies, books, games, and the streaming pile.' },
  { id: 'clothing', name: 'Clothing', budget: 90, color: '#3e7c7b', mono: 'Cl', blurb: 'Shoes that get outgrown before they wear out.' },
  { id: 'home', name: 'Home', budget: 110, color: '#8a6d3b', mono: 'Ho', blurb: 'Garbage, bulbs, and the small things that break.' },
  { id: 'giving', name: 'Giving', budget: 150, color: '#b56576', mono: 'Gi', blurb: 'Food bank and the neighbourhood community fund.' },
  { id: 'buffer', name: 'Buffer', budget: 180, color: '#8a94a6', mono: 'Bu', blurb: 'Money with no job yet, for the surprises.' },
  { id: 'savings', name: 'Savings', budget: 2700, color: '#1f7a5c', mono: 'Sa', blurb: 'Moved to the goals on the 1st. Never spent from here.' },
];

// Transactions: [day, merchant, jar id, member, amount in dollars].
// November's jars add up to: rent 2140, groceries 586, transport 274, eating 193,
// kids 211, health 86, fun 118, clothing 64, home 42, giving 150 — $3,864 spent.
export const TRANSACTIONS = {
  '2026-11': [
    [1, 'Landlord — November rent', 'rent', 'Maya', 1850.00],
    [1, 'City Transit — bus passes', 'transport', 'Maya', 90.00],
    [2, 'GreenMart Supermarket', 'groceries', 'Maya', 96.40],
    [2, 'Riverside Food Bank', 'giving', 'Maya', 75.00],
    [3, 'Piano lessons — Sofia', 'kids', 'Maya', 120.00],
    [3, 'Shell — gas', 'transport', 'Daniel', 42.00],
    [4, 'Corner Pharmacy', 'health', 'Daniel', 24.60],
    [5, 'School lunches — Sofia & Leo', 'kids', 'Maya', 34.50],
    [6, 'Pizza Friday — Tony’s', 'eating', 'Daniel', 28.50],
    [7, 'GreenMart Supermarket', 'groceries', 'Maya', 112.75],
    [7, 'Leo’s new shoes', 'clothing', 'Maya', 38.00],
    [8, 'Internet — Northline', 'rent', 'Daniel', 65.00],
    [8, 'Board game — The Hobby Shop', 'fun', 'Sofia', 24.99],
    [9, 'Taco truck', 'eating', 'Maya', 19.75],
    [9, 'Hardware — light bulbs', 'home', 'Daniel', 14.00],
    [10, 'GreenMart Supermarket', 'groceries', 'Daniel', 58.30],
    [10, 'Gym — Riverside Fitness', 'health', 'Daniel', 45.00],
    [11, 'Shell — gas', 'transport', 'Daniel', 48.50],
    [12, 'Electric — City Power', 'rent', 'Maya', 132.00],
    [12, 'School lunches — Sofia & Leo', 'kids', 'Maya', 28.75],
    [13, 'Sushi night — Kaito', 'eating', 'Daniel', 46.00],
    [14, 'GreenMart Supermarket', 'groceries', 'Maya', 89.55],
    [14, 'Movie night — Cineplex', 'fun', 'Maya', 32.00],
    [15, 'Water — City Water', 'rent', 'Daniel', 58.00],
    [15, 'Socks & tee — Sofia', 'clothing', 'Maya', 26.00],
    [16, 'Café — morning coffee', 'eating', 'Maya', 12.40],
    [16, 'Community fund', 'giving', 'Daniel', 75.00],
    [17, 'GreenMart Supermarket', 'groceries', 'Maya', 74.20],
    [18, 'Vitamins — Corner Pharmacy', 'health', 'Maya', 16.40],
    [18, 'Garbage — City Services', 'home', 'Daniel', 28.00],
    [19, 'Shell — gas', 'transport', 'Daniel', 45.75],
    [19, 'School lunches — Sofia & Leo', 'kids', 'Maya', 27.75],
    [20, 'Mobile — Northline', 'rent', 'Maya', 35.00],
    [20, 'Burgers — Route 9 Diner', 'eating', 'Daniel', 31.80],
    [21, 'GreenMart Supermarket', 'groceries', 'Daniel', 103.60],
    [21, 'Books — Second Chapter', 'fun', 'Sofia', 18.50],
    [22, 'Streaming — monthly pile', 'fun', 'Daniel', 18.00],
    [22, 'Car wash', 'transport', 'Daniel', 9.50],
    [23, 'Noodle bar', 'eating', 'Maya', 24.60],
    [25, 'GreenMart Supermarket', 'groceries', 'Maya', 51.20],
    [25, 'Arcade — Leo’s birthday treat', 'fun', 'Leo', 24.51],
    [26, 'Shell — gas', 'transport', 'Daniel', 38.25],
    [26, 'Ice cream — Scoops', 'eating', 'Daniel', 29.95],
  ],
  // October: rent 2122, groceries 612, transport 298, eating 164, kids 238,
  // health 112, fun 96, clothing 141, home 58, giving 150 — $3,991 spent.
  '2026-10': [
    [1, 'Landlord — October rent', 'rent', 'Maya', 1850.00],
    [1, 'City Transit — bus passes', 'transport', 'Maya', 90.00],
    [2, 'Riverside Food Bank', 'giving', 'Maya', 75.00],
    [3, 'GreenMart Supermarket', 'groceries', 'Maya', 98.20],
    [3, 'Piano lessons — Sofia', 'kids', 'Maya', 120.00],
    [4, 'Shell — gas', 'transport', 'Daniel', 44.00],
    [5, 'Pizza Friday — Tony’s', 'eating', 'Daniel', 26.00],
    [6, 'GreenMart Supermarket', 'groceries', 'Maya', 104.60],
    [6, 'School lunches — Sofia & Leo', 'kids', 'Maya', 38.25],
    [7, 'Corner Pharmacy', 'health', 'Daniel', 38.40],
    [8, 'Internet — Northline', 'rent', 'Daniel', 65.00],
    [9, 'Taco truck', 'eating', 'Maya', 18.50],
    [9, 'Hardware — tools', 'home', 'Daniel', 34.00],
    [10, 'GreenMart Supermarket', 'groceries', 'Daniel', 87.30],
    [10, 'Gym — Riverside Fitness', 'health', 'Daniel', 45.00],
    [11, 'Books — Second Chapter', 'fun', 'Sofia', 21.50],
    [12, 'Shell — gas', 'transport', 'Daniel', 51.00],
    [12, 'Winter jacket — Sofia', 'clothing', 'Maya', 89.00],
    [13, 'Electric — City Power', 'rent', 'Maya', 118.00],
    [13, 'School lunches — Sofia & Leo', 'kids', 'Maya', 41.50],
    [13, 'Sushi night — Kaito', 'eating', 'Daniel', 41.00],
    [14, 'GreenMart Supermarket', 'groceries', 'Maya', 76.40],
    [15, 'Water — City Water', 'rent', 'Daniel', 54.00],
    [16, 'Community fund', 'giving', 'Daniel', 75.00],
    [16, 'Parking — downtown', 'transport', 'Daniel', 27.00],
    [17, 'Café — morning coffee', 'eating', 'Maya', 22.75],
    [17, 'Movie night — Cineplex', 'fun', 'Maya', 28.00],
    [18, 'GreenMart Supermarket', 'groceries', 'Maya', 95.50],
    [19, 'Shoes — Leo', 'clothing', 'Maya', 52.00],
    [20, 'Mobile — Northline', 'rent', 'Maya', 35.00],
    [20, 'Shell — gas', 'transport', 'Daniel', 47.00],
    [20, 'School lunches — Sofia & Leo', 'kids', 'Maya', 38.25],
    [21, 'Dentist — check-up copay', 'health', 'Maya', 28.60],
    [22, 'GreenMart Supermarket', 'groceries', 'Daniel', 88.10],
    [22, 'Streaming — monthly pile', 'fun', 'Daniel', 18.00],
    [23, 'Burgers — Route 9 Diner', 'eating', 'Daniel', 30.25],
    [24, 'Hardware — light bulbs', 'home', 'Daniel', 24.00],
    [25, 'Game — The Hobby Shop', 'fun', 'Sofia', 28.50],
    [27, 'GreenMart Supermarket', 'groceries', 'Maya', 61.90],
    [27, 'Shell — gas', 'transport', 'Daniel', 39.00],
    [28, 'Noodle bar', 'eating', 'Maya', 25.50],
  ],
  // September: rent 2131, groceries 598, transport 266, eating 171, kids 196,
  // health 74, fun 104, clothing 0, home 36, giving 150 — $3,726 spent.
  '2026-09': [
    [1, 'Landlord — September rent', 'rent', 'Maya', 1850.00],
    [1, 'City Transit — bus passes', 'transport', 'Maya', 90.00],
    [2, 'GreenMart Supermarket', 'groceries', 'Maya', 92.40],
    [2, 'Riverside Food Bank', 'giving', 'Maya', 75.00],
    [3, 'Piano lessons — Sofia', 'kids', 'Maya', 120.00],
    [4, 'Shell — gas', 'transport', 'Daniel', 41.00],
    [5, 'GreenMart Supermarket', 'groceries', 'Maya', 108.75],
    [6, 'Pizza Friday — Tony’s', 'eating', 'Daniel', 24.00],
    [7, 'Books — Second Chapter', 'fun', 'Sofia', 25.00],
    [8, 'Internet — Northline', 'rent', 'Daniel', 65.00],
    [8, 'School lunches — Sofia & Leo', 'kids', 'Maya', 26.50],
    [9, 'GreenMart Supermarket', 'groceries', 'Daniel', 84.20],
    [10, 'Taco truck', 'eating', 'Maya', 19.00],
    [10, 'Gym — Riverside Fitness', 'health', 'Daniel', 45.00],
    [11, 'Shell — gas', 'transport', 'Daniel', 46.00],
    [12, 'Electric — City Power', 'rent', 'Maya', 127.00],
    [13, 'GreenMart Supermarket', 'groceries', 'Maya', 79.60],
    [13, 'Movie night — Cineplex', 'fun', 'Maya', 30.00],
    [14, 'Sushi night — Kaito', 'eating', 'Daniel', 44.00],
    [14, 'Toll road', 'transport', 'Daniel', 10.00],
    [15, 'Water — City Water', 'rent', 'Daniel', 54.00],
    [15, 'School lunches — Sofia & Leo', 'kids', 'Maya', 24.75],
    [16, 'Community fund', 'giving', 'Daniel', 75.00],
    [16, 'Corner Pharmacy', 'health', 'Maya', 29.00],
    [17, 'GreenMart Supermarket', 'groceries', 'Maya', 101.35],
    [18, 'Shell — gas', 'transport', 'Daniel', 43.00],
    [18, 'Café — morning coffee', 'eating', 'Maya', 21.50],
    [19, 'Hardware — faucet washer', 'home', 'Daniel', 36.00],
    [20, 'Mobile — Northline', 'rent', 'Maya', 35.00],
    [20, 'Game — The Hobby Shop', 'fun', 'Sofia', 31.00],
    [22, 'GreenMart Supermarket', 'groceries', 'Daniel', 88.90],
    [22, 'Streaming — monthly pile', 'fun', 'Daniel', 18.00],
    [22, 'School lunches — Sofia & Leo', 'kids', 'Maya', 24.75],
    [23, 'Burgers — Route 9 Diner', 'eating', 'Daniel', 33.00],
    [25, 'Shell — gas', 'transport', 'Daniel', 36.00],
    [26, 'GreenMart Supermarket', 'groceries', 'Maya', 42.80],
    [27, 'Noodle bar', 'eating', 'Maya', 29.50],
  ],
};

// Recurring bills. "day" is the day of the month it is due. Paid state is derived:
// a bill is paid when a transaction for it exists in the current month's list.
export const BILLS = [
  { name: 'Rent', amount: 1850, day: 1, jar: 'rent', note: 'Due on the 1st. Paid by bank transfer.' },
  { name: 'Bus passes', amount: 90, day: 1, jar: 'transport', note: 'Autopay. Two adult, two student passes.' },
  { name: 'Piano lessons — Sofia', amount: 120, day: 3, jar: 'kids', note: 'Mrs. Okafor, Tuesdays at 4 pm.' },
  { name: 'Internet — Northline', amount: 65, day: 8, jar: 'rent', note: '200 Mbps. The kids would notice first.' },
  { name: 'Gym — Riverside Fitness', amount: 45, day: 10, jar: 'health', note: 'Daniel’s membership. Maya runs outside.' },
  { name: 'Electric — City Power', amount: 132, day: 12, jar: 'rent', note: 'Varies with the season. November was mild.' },
  { name: 'Water — City Water', amount: 58, day: 15, jar: 'rent', note: 'Includes the garden tap in summer.' },
  { name: 'Garbage — City Services', amount: 28, day: 18, jar: 'home', note: 'Bins out on Sunday night.' },
  { name: 'Mobile — Northline', amount: 35, day: 20, jar: 'rent', note: 'Maya’s line. Daniel is on the family plan.' },
  { name: 'Streaming — monthly pile', amount: 18, day: 22, jar: 'fun', note: 'One video, one music. The rest were cancelled.' },
];

// Savings goals. "monthly" is what the Savings jar sends each goal on the 1st:
// 1400 + 600 + 450 + 250 = $2,700, exactly the Savings jar's budget.
export const GOALS = [
  { name: 'Emergency fund', target: 12000, saved: 8400, monthly: 1400, note: 'Three months of expenses, for the month nobody plans.' },
  { name: 'New roof', target: 6000, saved: 2300, monthly: 600, note: 'The roofer quoted $6,000 in March. Two winters left in the old one.' },
  { name: 'Summer trip to the coast', target: 3000, saved: 1150, monthly: 450, note: 'A week by the sea. Leo has already packed a bag.' },
  { name: 'Leo’s bike', target: 400, saved: 210, monthly: 250, note: 'A blue one, with a bell. Leo counts the jar every Sunday.' },
];

// Six-month history for the reports chart. June–August are summaries (no transaction
// detail kept that far back); September–November are computed from the lists above.
export const HISTORY = [
  { month: 'Jun 2026', income: 7050, spent: 3912 },
  { month: 'Jul 2026', income: 7050, spent: 4205 },
  { month: 'Aug 2026', income: 7050, spent: 3788 },
];

export const MONTHS = [
  { key: '2026-09', label: 'September 2026' },
  { key: '2026-10', label: 'October 2026' },
  { key: '2026-11', label: 'November 2026' },
];
