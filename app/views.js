// Page renderers. Each takes the view model main.js builds (plain data, no DOM
// access here) and returns an HTML string. Every control on a page is wired in
// main.js through data-action attributes.

import { money, money0, pct, shortDate, esc } from './format.js';
import { barChart, donut, jarBar } from './charts.js';

function monthSwitcher(vm) {
  return `<label class="month-switch">Month
    <select id="month-select" data-action="month">${vm.months.map((m) => `<option value="${m.key}"${m.key === vm.month ? ' selected' : ''}>${m.label}</option>`).join('')}</select>
  </label>`;
}

function jarRow(j) {
  const left = j.budget - j.spent;
  const over = left < 0;
  return `<a class="jar-row" href="#/jars">
    <span class="mono" style="background:${j.color}">${j.mono}</span>
    <span class="jar-name">${j.name}<small>${j.blurb}</small></span>
    <span class="jar-nums"><b>${money0(j.spent)}</b><span>of ${money0(j.budget)}</span><small class="${over ? 'over-text' : ''}">${over ? money0(-left) + ' over' : money0(left) + ' left'}</small></span>
    ${jarBar(j.spent / j.budget, j.color, over)}
  </a>`;
}

export function renderDashboard(vm) {
  const recent = vm.txns.slice(0, 8);
  const upcoming = vm.bills.filter((b) => b.dueIn >= 0 && b.dueIn <= 7);
  return `
  <section class="hero">
    <div>
      <p class="kicker">JarLedger · ${vm.household.name}</p>
      <h1>November, on the table.</h1>
      <p class="lede">${vm.household.tagline} ${money0(vm.income)} came in. ${money0(vm.spent)} is spent, ${money0(vm.saved)} is already in the goals, and ${money0(vm.left)} is still sitting in its jars.</p>
    </div>
    ${monthSwitcher(vm)}
  </section>

  <section class="cards">
    <div class="stat"><span>Income</span><b>${money(vm.income)}</b><small>Maya $3,900 + Daniel $3,150</small></div>
    <div class="stat"><span>Spent so far</span><b>${money(vm.spent)}</b><small>${vm.txns.length} transactions this month</small></div>
    <div class="stat"><span>Saved</span><b>${money(vm.saved)}</b><small>${pct(vm.saved / vm.income)} of income, on the 1st</small></div>
    <div class="stat ${vm.left < 0 ? 'bad' : 'good'}"><span>Left in the jars</span><b>${money(vm.left)}</b><small>${vm.overJars.length ? vm.overJars.map((j) => j.name).join(', ') + ' over budget' : 'Every jar inside its budget'}</small></div>
  </section>

  <section class="note">
    <h2>Sunday table note</h2>
    <p>${vm.sundayNote}</p>
  </section>

  <div class="two-col">
    <section class="panel">
      <h2><a href="#/jars">The jars</a></h2>
      ${vm.jars.slice(0, 6).map(jarRow).join('')}
      <p class="more"><a href="#/jars">All twelve jars →</a></p>
    </section>

    <section class="panel">
      <h2><a href="#/bills">Coming up</a></h2>
      ${upcoming.length ? `<ul class="bills-mini">${upcoming.map((b) => `<li><span>${b.nextLabel}</span><b>${b.name}</b><span class="amt">${money0(b.amount)}</span></li>`).join('')}</ul>`
      : '<p>Nothing due in the next seven days.</p>'}
      <h2 class="sub">Latest spending</h2>
      <ul class="tx-mini">${recent.map((t) => `<li><span>${shortDate(t.year, t.month, t.day)}</span><b>${esc(t.merchant)}</b><span class="amt">${money(t.amount)}</span></li>`).join('')}</ul>
      <p class="more"><a href="#/transactions">All transactions →</a></p>
    </section>
  </div>

  <section class="panel">
    <h2><a href="#/goals">The goals</a></h2>
    <div class="goals-mini">${vm.goals.map((g) => `<div class="goal-mini"><span>${g.name}</span>${jarBar(g.saved / g.target, '#1f7a5c', false)}<b>${money0(g.saved)} of ${money0(g.target)}</b></div>`).join('')}</div>
  </section>`;
}

export function renderTransactions(vm) {
  return `
  <section class="hero slim">
    <div>
      <p class="kicker">Transactions · ${vm.monthLabel}</p>
      <h1>Every dollar, named.</h1>
      <p class="lede">${vm.txns.length} transactions, ${money(vm.spent)} in all. Add one below and the jars move with it.</p>
    </div>
    ${monthSwitcher(vm)}
  </section>

  <form class="add-form" id="add-txn" data-action="add-txn">
    <h2>Add a transaction</h2>
    <div class="form-grid">
      <label>Day of month<input type="number" name="day" min="1" max="31" value="27" required></label>
      <label>What was it?<input type="text" name="merchant" maxlength="80" placeholder="GreenMart Supermarket" required></label>
      <label>Jar<select name="jar">${vm.jars.map((j) => `<option value="${j.id}">${j.name}</option>`).join('')}</select></label>
      <label>Who spent it?<select name="member">${vm.members.map((m) => `<option>${m.name}</option>`).join('')}</select></label>
      <label>Amount $<input type="number" name="amount" min="0.01" step="0.01" placeholder="24.50" required></label>
      <button type="submit" class="btn">Add it to the jars</button>
    </div>
    <p class="form-note" id="add-txn-note" role="status"></p>
  </form>

  <section class="panel">
    <div class="filters">
      <label>Search <input type="search" id="txn-search" data-action="search" placeholder="merchant, e.g. GreenMart" value="${esc(vm.filter.q)}"></label>
      <label>Jar <select id="txn-jar" data-action="filter-jar">${['', ...vm.jars.map((j) => j.id)].map((id) => `<option value="${id}"${id === vm.filter.jar ? ' selected' : ''}>${id ? vm.jars.find((j) => j.id === id).name : 'All jars'}</option>`).join('')}</select></label>
      <label>Who <select id="txn-member" data-action="filter-member">${['', ...vm.members.map((m) => m.name)].map((n) => `<option value="${n}"${n === vm.filter.member ? ' selected' : ''}>${n || 'Everyone'}</option>`).join('')}</select></label>
      <span class="count">${vm.filtered.length} shown · ${money(vm.filteredTotal)} in total</span>
    </div>
    <table class="tx-table">
      <thead><tr><th>Date</th><th>What</th><th>Jar</th><th>Who</th><th class="num">Amount</th></tr></thead>
      <tbody>${vm.filtered.map((t) => `<tr><td>${shortDate(t.year, t.month, t.day)}</td><td>${esc(t.merchant)}</td><td><span class="tag" style="background:${t.color}">${t.jarName}</span></td><td>${t.member}</td><td class="num">${money(t.amount)}</td></tr>`).join('') || '<tr><td colspan="5">Nothing matches those filters.</td></tr>'}</tbody>
    </table>
  </section>`;
}

export function renderJars(vm) {
  return `
  <section class="hero slim">
    <div>
      <p class="kicker">The jars · ${vm.monthLabel}</p>
      <h1>Twelve jars, one rule.</h1>
      <p class="lede">Money goes into a jar on the 1st. When a jar is empty, the spending stops — or moves from another jar, out in the open. Move money below and both jars update.</p>
    </div>
    ${monthSwitcher(vm)}
  </section>

  <section class="panel">
    <h2>Move money between jars</h2>
    <form class="move-form" id="move-money" data-action="move-money">
      <label>From <select name="from">${vm.jars.map((j) => `<option value="${j.id}">${j.name} (${money0(j.budget - j.spent)} left)</option>`).join('')}</select></label>
      <label>To <select name="to">${vm.jars.map((j) => `<option value="${j.id}">${j.name}</option>`).join('')}</select></label>
      <label>Amount $<input type="number" name="amount" min="1" step="1" placeholder="50" required></label>
      <button type="submit" class="btn">Move it</button>
      <span class="form-note" id="move-note" role="status"></span>
    </form>
  </section>

  <div class="jar-grid">
    ${vm.jars.map((j) => {
    const left = j.budget - j.spent;
    const over = left < 0;
    return `<article class="jar-card${over ? ' over-card' : ''}">
      <header><span class="mono big" style="background:${j.color}">${j.mono}</span>
      <div><h2>${j.name}</h2><p>${j.blurb}</p></div></header>
      <div class="jar-figures">
        <div><span>Budget</span><b>${money0(j.budget)}</b></div>
        <div><span>Spent</span><b>${money0(j.spent)}</b></div>
        <div><span>${over ? 'Over by' : 'Left'}</span><b class="${over ? 'over-text' : ''}">${money0(Math.abs(left))}</b></div>
      </div>
      ${jarBar(j.spent / j.budget, j.color, over)}
      <form class="budget-form" data-action="budget" data-jar="${j.id}">
        <label>Set budget $<input type="number" name="budget" min="0" step="10" value="${j.budget}" required></label>
        <button type="submit" class="btn small">Save</button>
      </form>
    </article>`;
  }).join('')}
  </div>`;
}

export function renderBills(vm) {
  const dueTotal = vm.bills.reduce((s, b) => s + (b.paid ? 0 : b.amount), 0);
  return `
  <section class="hero slim">
    <div>
      <p class="kicker">Bills · ${vm.monthLabel}</p>
      <h1>Nothing slips past the 1st.</h1>
      <p class="lede">${vm.bills.filter((b) => b.paid).length} of ${vm.bills.length} bills paid. ${money0(dueTotal)} still to go this month.</p>
    </div>
    ${monthSwitcher(vm)}
  </section>

  <section class="panel">
    <table class="tx-table">
      <thead><tr><th>Due</th><th>Bill</th><th>Jar</th><th class="num">Amount</th><th>Paid?</th></tr></thead>
      <tbody>${vm.bills.map((b) => `<tr class="${b.paid ? 'paid-row' : ''}">
        <td>${b.dueLabel}</td>
        <td><b>${b.name}</b><small class="muted">${b.note}</small></td>
        <td><span class="tag" style="background:${b.color}">${b.jarName}</span></td>
        <td class="num">${money(b.amount)}</td>
        <td><label class="paid-check"><input type="checkbox" data-action="pay-bill" data-bill="${esc(b.name)}"${b.paid ? ' checked' : ''}> ${b.paid ? 'Paid' : 'Unpaid'}</label></td>
      </tr>`).join('')}</tbody>
    </table>
    <p class="more"><button class="btn" data-action="pay-all">Mark all paid</button>
    <span class="muted">A bill counts as paid when its payment shows in this month’s transactions — or when you tick it here.</span></p>
  </section>

  <section class="panel">
    <h2>Next seven days</h2>
    <ul class="bills-mini">${vm.bills.filter((b) => b.dueIn >= 0 && b.dueIn <= 7).map((b) => `<li><span>${b.nextLabel}</span><b>${b.name}</b><span class="amt">${money0(b.amount)}</span></li>`).join('') || '<li>Nothing due in the next seven days.</li>'}</ul>
  </section>`;
}

export function renderGoals(vm) {
  return `
  <section class="hero slim">
    <div>
      <p class="kicker">Savings goals</p>
      <h1>The future has four jars.</h1>
      <p class="lede">${money0(vm.saved)} moves to these goals on the 1st of every month — ${vm.goals.map((g) => `${money0(g.monthly)} to ${g.name.toLowerCase()}`).join(', ')}. Add a little extra below and the bars move.</p>
    </div>
    ${monthSwitcher(vm)}
  </section>

  <div class="jar-grid">
    ${vm.goals.map((g) => {
    const p = g.saved / g.target;
    const monthsLeft = g.saved >= g.target ? 0 : Math.ceil((g.target - g.saved) / g.monthly);
    return `<article class="jar-card">
      <header><span class="mono big" style="background:#1f7a5c">Go</span>
      <div><h2>${g.name}</h2><p>${g.note}</p></div></header>
      <div class="jar-figures">
        <div><span>Saved</span><b>${money0(g.saved)}</b></div>
        <div><span>Target</span><b>${money0(g.target)}</b></div>
        <div><span>To go</span><b>${money0(Math.max(0, g.target - g.saved))}</b></div>
      </div>
      ${jarBar(p, '#1f7a5c', false)}
      <p class="goal-pace">${g.saved >= g.target ? 'Reached. Time to pick a new goal.' : pct(p) + ' there — about ' + monthsLeft + ' more month' + (monthsLeft === 1 ? '' : 's') + ' at ' + money0(g.monthly) + ' a month.'}</p>
      <div class="add-money">
        <span>Add extra:</span>
        ${[25, 50, 100].map((a) => `<button class="btn small" data-action="add-goal" data-goal="${esc(g.name)}" data-amount="${a}">+$${a}</button>`).join('')}
      </div>
    </article>`;
  }).join('')}
  </div>`;
}

export function renderReports(vm) {
  return `
  <section class="hero slim">
    <div>
      <p class="kicker">Reports · ${vm.monthLabel}</p>
      <h1>Six months, no surprises.</h1>
      <p class="lede">Income against spending since June, this month by jar, and by who spent it. The numbers below are computed from the same transactions as every other page.</p>
    </div>
    ${monthSwitcher(vm)}
  </section>

  <section class="panel">
    <h2>Income vs spending</h2>
    ${barChart(vm.history)}
    <p class="legend-line"><span class="sw" style="background:#2d4a33"></span>Income <span class="sw" style="background:#c96f4a"></span>Spent</p>
  </section>

  <div class="two-col">
    <section class="panel">
      <h2>This month, by jar</h2>
      ${donut(vm.donut)}
    </section>
    <section class="panel">
      <h2>By who spent it</h2>
      <table class="tx-table">
        <thead><tr><th>Who</th><th class="num">Spent</th><th class="num">Share</th></tr></thead>
        <tbody>${vm.byMember.map((m) => `<tr><td>${m.name}</td><td class="num">${money(m.spent)}</td><td class="num">${pct(m.spent / vm.spent)}</td></tr>`).join('')}</tbody>
      </table>
      <h2 class="sub">What the numbers say</h2>
      <ul class="insights">${vm.insights.map((s) => `<li>${s}</li>`).join('')}</ul>
    </section>
  </div>`;
}

export function renderHousehold(vm) {
  return `
  <section class="hero slim">
    <div>
      <p class="kicker">The household</p>
      <h1>Four people, one table.</h1>
      <p class="lede">Who brings the money in, who spends it, and what each person gets to decide alone. Allowances are the one jar nobody else votes on.</p>
    </div>
    ${monthSwitcher(vm)}
  </section>

  <div class="jar-grid">
    ${vm.members.map((m) => `<article class="jar-card">
      <header><span class="mono big" style="background:#2d4a33">${esc(m.name.slice(0, 2))}</span>
      <div><h2>${esc(m.name)}</h2><p>${esc(m.role)}</p></div></header>
      <div class="jar-figures">
        <div><span>${m.pay ? 'Brings in' : 'Allowance'}</span><b>${money0(m.pay || m.allowance)}/mo</b></div>
        <div><span>Spent in ${vm.monthShort}</span><b>${money0(m.spent)}</b></div>
      </div>
      <p class="goal-pace">${esc(m.note)}</p>
    </article>`).join('')}
  </div>

  <section class="panel">
    <h2>Add a person</h2>
    <form class="add-form" id="add-member" data-action="add-member">
      <div class="form-grid">
        <label>Name<input type="text" name="name" maxlength="30" placeholder="Grandma Rosa" required></label>
        <label>Role<input type="text" name="role" maxlength="60" placeholder="Visiting for the winter" required></label>
        <label>Monthly allowance $<input type="number" name="allowance" min="0" step="5" value="30" required></label>
        <button type="submit" class="btn">Add them to the table</button>
      </div>
      <p class="form-note" id="add-member-note" role="status"></p>
    </form>
    <h2 class="sub">Start over</h2>
    <p>Every change you make — a transaction, a moved jar, a ticked bill — is saved in this browser only. <button class="btn small" data-action="reset">Reset the demo data</button></p>
  </section>`;
}
