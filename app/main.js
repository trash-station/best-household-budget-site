// JarLedger: the router, the view model and every control.
// The site is one page with hash routes. All figures come from data.js; the only
// thing that changes at run time is what the household edits, saved in this
// browser under one localStorage key. "Today" is fixed in data.js, so the site
// renders the same on every load.

import { HOUSEHOLD, MEMBERS, JARS, TRANSACTIONS, BILLS, GOALS, HISTORY, MONTHS } from './data.js';
import { money, money0, pct, shortDate } from './format.js';
import { renderDashboard, renderTransactions, renderJars, renderBills, renderGoals, renderReports, renderHousehold } from './views.js';

const STORE_KEY = 'jarledger-v1';
const PAGES = {
  '': { title: 'JarLedger — the Alvarez family budget', render: renderDashboard },
  '/': { title: 'JarLedger — the Alvarez family budget', render: renderDashboard },
  '/transactions': { title: 'Transactions — JarLedger', render: renderTransactions },
  '/jars': { title: 'The jars — JarLedger', render: renderJars },
  '/bills': { title: 'Bills — JarLedger', render: renderBills },
  '/goals': { title: 'Savings goals — JarLedger', render: renderGoals },
  '/reports': { title: 'Reports — JarLedger', render: renderReports },
  '/household': { title: 'The household — JarLedger', render: renderHousehold },
};

let store = loadStore();
let month = HOUSEHOLD.month;
let filter = { q: '', jar: '', member: '' };

function loadStore() {
  const empty = { added: {}, budgets: {}, paid: {}, goalExtra: {}, members: null };
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return empty;
    const s = JSON.parse(raw);
    return { ...empty, ...s };
  } catch { return empty; }
}

function saveStore() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch { /* private mode: keep it in memory */ }
}

// ---- the view model: everything a page needs, computed from data + edits ----

function monthTxns(key) {
  const [y, m] = key.split('-').map(Number);
  const base = (TRANSACTIONS[key] || []).map(([day, merchant, jar, member, amount]) => ({ year: y, month: m, day, merchant, jar, member, amount }));
  const added = (store.added[key] || []).map((t) => ({ ...t, year: y, month: m }));
  return [...base, ...added].sort((a, b) => b.day - a.day || a.merchant.localeCompare(b.merchant));
}

function jarById(id) { return JARS.find((j) => j.id === id); }

function budgetOf(id) {
  return store.budgets[id] !== undefined ? store.budgets[id] : jarById(id).budget;
}

function spentByJar(txns) {
  const s = {};
  for (const t of txns) s[t.jar] = (s[t.jar] || 0) + t.amount;
  return s;
}

function billPaid(bill, txns) {
  const key = bill.name + '@' + month;
  if (store.paid[key] !== undefined) return store.paid[key];
  const word = bill.name.split(' ')[0].toLowerCase();
  return txns.some((t) => t.merchant.toLowerCase().includes(word) && Math.abs(t.amount - bill.amount) < 0.005);
}

function dueInfo(bill) {
  // Next occurrence of the bill from the fixed "today": its day this month if
  // that is still ahead, else the same day next month.
  const t = HOUSEHOLD.today;
  const daysInMonth = new Date(t.year, t.month, 0).getDate();
  if (bill.day >= t.day) return { dueIn: bill.day - t.day, nextLabel: shortDate(t.year, t.month, bill.day) };
  const nextMonth = t.month === 12 ? 1 : t.month + 1;
  const nextYear = t.month === 12 ? t.year + 1 : t.year;
  return { dueIn: (daysInMonth - t.day) + bill.day, nextLabel: shortDate(nextYear, nextMonth, bill.day) };
}

function buildModel() {
  const txns = monthTxns(month);
  const spentMap = spentByJar(txns);
  const spent = txns.reduce((s, t) => s + t.amount, 0);
  const saved = budgetOf('savings');
  const income = HOUSEHOLD.income;
  const left = income - spent - saved;
  const jars = JARS.map((j) => ({ ...j, budget: budgetOf(j.id), spent: +(spentMap[j.id] || 0).toFixed(2) }));
  const overJars = jars.filter((j) => j.spent > j.budget && j.id !== 'savings');
  const bills = BILLS.map((b) => {
    const d = dueInfo(b);
    const [vy, vm] = month.split('-').map(Number);
    return { ...b, jarName: jarById(b.jar).name, color: jarById(b.jar).color, paid: billPaid(b, txns), dueLabel: shortDate(vy, vm, b.day), ...d };
  });
  const goals = GOALS.map((g) => ({ ...g, saved: g.saved + (store.goalExtra[g.name] || 0) }));
  const members = (store.members || MEMBERS).map((m) => ({
    ...m,
    spent: +txns.filter((t) => t.member === m.name).reduce((s, t) => s + t.amount, 0).toFixed(2),
  }));
  const byMember = members.map((m) => ({ name: m.name, spent: m.spent })).filter((m) => m.spent > 0)
    .sort((a, b) => b.spent - a.spent);
  const prevKey = month === '2026-11' ? '2026-10' : month === '2026-10' ? '2026-09' : null;
  const prevSpent = prevKey ? monthTxns(prevKey).reduce((s, t) => s + t.amount, 0) : null;
  const history = [
    ...HISTORY,
    ...['2026-09', '2026-10', '2026-11'].map((k) => ({
      month: shortDate(2026, Number(k.slice(5)), 1).slice(0, 3),
      income,
      spent: Math.round(monthTxns(k).reduce((s, t) => s + t.amount, 0)),
    })),
  ];
  const donut = jars.filter((j) => j.spent > 0 && j.id !== 'savings')
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 7)
    .map((j) => ({ label: j.name, value: j.spent, color: j.color }));
  const biggest = [...jars].filter((j) => j.id !== 'rent' && j.id !== 'savings').sort((a, b) => b.spent - a.spent)[0];
  const insights = [
    `${biggest.name} is the biggest everyday cost at ${money0(biggest.spent)} this month — ${pct(biggest.spent / spent)} of everything the family spent.`,
    overJars.length
      ? `${overJars.map((j) => j.name).join(' and ')} ${overJars.length === 1 ? 'is' : 'are'} over budget. The Sunday rule: move money from the Buffer before spending more.`
      : 'No jar is over budget this month. Even Eating Out behaved.',
    `The Buffer jar still holds ${money0(jars.find((j) => j.id === 'buffer').budget - jars.find((j) => j.id === 'buffer').spent)} untouched — the surprises have not shown up yet.`,
    prevSpent === null ? '' : `Spending is ${money0(Math.abs(spent - prevSpent))} ${spent < prevSpent ? 'lower' : 'higher'} than last month (${money0(prevSpent)}).`,
    `The family saves ${pct(saved / income)} of its income before the month even starts.`,
  ].filter(Boolean);
  const sundayNote = overJars.length
    ? `${overJars.map((j) => j.name).join(' and ')} ${overJars.length === 1 ? 'is' : 'are'} over budget by ${overJars.map((j) => money0(j.spent - j.budget)).join(' and ')}. Everything else is inside its jar, and the Buffer still holds ${money0(jars.find((j) => j.id === 'buffer').budget - jars.find((j) => j.id === 'buffer').spent)}. Move money at the table, not after.`
    : `Every jar is inside its budget with three days left in the month. ${biggest.name} took the most (${money0(biggest.spent)}), the Buffer is untouched, and ${money0(left)} is still sitting in the jars. A quiet Sunday.`;
  const filtered = txns
    .filter((t) => (!filter.q || t.merchant.toLowerCase().includes(filter.q.toLowerCase()))
      && (!filter.jar || t.jar === filter.jar)
      && (!filter.member || t.member === filter.member))
    .map((t) => ({ ...t, jarName: jarById(t.jar).name, color: jarById(t.jar).color }));
  const monthShort = MONTHS.find((m) => m.key === month).label.split(' ')[0].slice(0, 3);
  return {
    household: HOUSEHOLD, month, months: MONTHS,
    monthLabel: MONTHS.find((m) => m.key === month).label, monthShort,
    income, spent, saved, left, overJars, jars, txns, filtered,
    filteredTotal: filtered.reduce((s, t) => s + t.amount, 0),
    filter, bills, goals, members, byMember, history, donut, insights, sundayNote,
  };
}

// ---- rendering + routing ----

const app = document.getElementById('app');

function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const page = PAGES[hash] || PAGES['/'];
  document.title = page.title;
  app.innerHTML = page.render(buildModel());
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + hash);
  });
  window.scrollTo(0, 0);
}

// ---- controls ----

function rerender() { route(); }

document.addEventListener('change', (e) => {
  const el = e.target;
  const action = el.dataset.action;
  if (action === 'month') { month = el.value; rerender(); return; }
  if (action === 'filter-jar') { filter.jar = el.value; rerender(); return; }
  if (action === 'filter-member') { filter.member = el.value; rerender(); return; }
  if (action === 'pay-bill') {
    store.paid[el.dataset.bill + '@' + month] = el.checked;
    saveStore(); rerender();
  }
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'txn-search') {
    filter.q = e.target.value;
    const vm = buildModel();
    const tbody = document.querySelector('.tx-table tbody');
    const count = document.querySelector('.count');
    if (tbody) {
      tbody.innerHTML = vm.filtered.map((t) => `<tr><td>${shortDate(t.year, t.month, t.day)}</td><td>${t.merchant.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</td><td><span class="tag" style="background:${t.color}">${t.jarName}</span></td><td>${t.member}</td><td class="num">${money(t.amount)}</td></tr>`).join('') || '<tr><td colspan="5">Nothing matches those filters.</td></tr>';
    }
    if (count) count.textContent = `${vm.filtered.length} shown · ${money(vm.filteredTotal)} in total`;
  }
});

document.addEventListener('submit', (e) => {
  const form = e.target;
  const action = form.dataset.action;
  if (!action) return;
  e.preventDefault();
  const fd = new FormData(form);
  if (action === 'add-txn') {
    const day = Number(fd.get('day'));
    const merchant = String(fd.get('merchant') || '').trim();
    const jar = String(fd.get('jar'));
    const member = String(fd.get('member'));
    const amount = Number(fd.get('amount'));
    const note = document.getElementById('add-txn-note');
    if (!merchant || !(amount > 0) || day < 1 || day > 31) {
      if (note) note.textContent = 'That needs a day, a name and an amount over $0.';
      return;
    }
    (store.added[month] = store.added[month] || []).push({ day, merchant, jar, member, amount });
    saveStore(); rerender();
    const n2 = document.getElementById('add-txn-note');
    if (n2) n2.textContent = `Added ${merchant} — ${money(amount)} to ${jarById(jar).name}. The jars moved.`;
  }
  if (action === 'move-money') {
    const from = String(fd.get('from'));
    const to = String(fd.get('to'));
    const amount = Number(fd.get('amount'));
    const note = document.getElementById('move-note');
    const vm = buildModel();
    const fromJar = vm.jars.find((j) => j.id === from);
    if (from === to) { if (note) note.textContent = 'Pick two different jars.'; return; }
    if (!(amount > 0)) { if (note) note.textContent = 'Pick an amount over $0.'; return; }
    if (amount > fromJar.budget - fromJar.spent) {
      if (note) note.textContent = `${fromJar.name} only has ${money0(fromJar.budget - fromJar.spent)} left to move.`;
      return;
    }
    store.budgets[from] = budgetOf(from) - amount;
    store.budgets[to] = budgetOf(to) + amount;
    saveStore(); rerender();
    const n2 = document.getElementById('move-note');
    if (n2) n2.textContent = `Moved ${money0(amount)} from ${fromJar.name} to ${jarById(to).name}.`;
  }
  if (action === 'budget') {
    const jar = form.dataset.jar;
    const amount = Number(fd.get('budget'));
    if (!(amount >= 0)) return;
    store.budgets[jar] = amount;
    saveStore(); rerender();
  }
  if (action === 'add-member') {
    const name = String(fd.get('name') || '').trim();
    const role = String(fd.get('role') || '').trim();
    const allowance = Number(fd.get('allowance'));
    const note = document.getElementById('add-member-note');
    if (!name || !role) { if (note) note.textContent = 'A name and a role, please.'; return; }
    const members = store.members || MEMBERS.map((m) => ({ ...m }));
    members.push({ name, role, pay: 0, allowance, note: 'New at the table — allowance set, spending to follow.' });
    store.members = members;
    saveStore(); rerender();
    const n2 = document.getElementById('add-member-note');
    if (n2) n2.textContent = `${name} has a seat at the table.`;
  }
});

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  if (el.dataset.action === 'pay-all') {
    for (const b of BILLS) store.paid[b.name + '@' + month] = true;
    saveStore(); rerender();
  }
  if (el.dataset.action === 'add-goal') {
    const name = el.dataset.goal;
    const amount = Number(el.dataset.amount);
    store.goalExtra[name] = (store.goalExtra[name] || 0) + amount;
    saveStore(); rerender();
  }
  if (el.dataset.action === 'reset') {
    if (window.confirm('Reset everything back to the Alvarez family’s November figures?')) {
      store = { added: {}, budgets: {}, paid: {}, goalExtra: {}, members: null };
      try { localStorage.removeItem(STORE_KEY); } catch { /* ignore */ }
      filter = { q: '', jar: '', member: '' };
      rerender();
    }
  }
});

window.addEventListener('hashchange', route);
route();
