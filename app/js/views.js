// One renderer per route. Each returns the HTML for <main>; mount() then wires
// the interactive controls of the view that needs them (economy toggle, state table).
import {
  headline, populationSeries, ageGroups, populationFacts, gdpSeries, gdpGrowth,
  sectors, economyFacts, workStats, unemploymentSeries, healthStats,
  lifeExpectancySeries, states,
} from './data.js';
import { lineChart, barChart, shareBars } from './charts.js';

const cards = (items) => `<div class="cards">${items.map((c) => `
  <div class="card"><div class="label">${c.label}</div><div class="value">${c.value}</div><div class="note">${c.note}</div></div>`).join('')}
</div>`;

const facts = (items) => `<div class="facts">${items.map((f) => `
  <div class="fact"><b>${f.big}</b><span>${f.small}</span></div>`).join('')}
</div>`;

export function overview() {
  return `
  <div class="hero">
    <p class="kicker">The United States, by the numbers</p>
    <h1>A country of 340 million people, measured properly.</h1>
    <p class="lede">The headline figures of the United States — its people, its $29.8 trillion economy, its work, health and schooling — drawn from the Census Bureau, the Bureau of Economic Analysis and the Bureau of Labor Statistics, each with its source and year.</p>
  </div>
  <section class="block">${cards(headline)}</section>
  <section class="block">
    <div class="grid-2">
      <div class="panel"><h3>Population growth, 1900–2024</h3><p class="sub">Resident population, millions — the country has grown more than fourfold since 1900.</p>
      ${lineChart(populationSeries, { yLabel: 'millions of people', formatY: (v) => Math.round(v) + 'M', aria: 'Population of the United States 1900 to 2024' })}
      <p class="src">Source: U.S. Census Bureau, decennial censuses and 2024 estimates.</p></div>
      <div class="panel"><h3>The economy, 1980–2024</h3><p class="sub">Gross domestic product in current dollars — the largest national economy in the world.</p>
      ${lineChart(gdpSeries, { yLabel: 'trillion dollars', formatY: (v) => '$' + v.toFixed(0) + 'T', color: '#177e70', aria: 'United States GDP 1980 to 2024' })}
      <p class="src">Source: Bureau of Economic Analysis, 2024.</p></div>
    </div>
  </section>
  <section class="block">
    <h2>Where to look next</h2>
    <p class="sub">Each section goes a level deeper, with the chart behind the headline.</p>
    ${facts([
      { big: 'Population →', small: 'Age structure, births, migration and a median age at a record high. See the Population section.' },
      { big: 'Economy →', small: 'What the country makes, industry by industry, and how fast it is growing. See the Economy section.' },
      { big: 'The 50 States →', small: 'Every state ranked by population and median income, searchable and sortable. See The 50 States.' },
    ])}
  </section>`;
}

export function population() {
  return `
  <div class="hero"><p class="kicker">Section · Population</p><h1>340.1 million people, and getting older</h1>
  <p class="lede">The United States grew by 3.3 million people in 2024 — its fastest growth in more than two decades — and almost all of it came from migration rather than births over deaths.</p></div>
  <section class="block"><div class="panel"><h3>Resident population, 1900–2024</h3><p class="sub">Millions. Growth slowed after 2010, dipped in the pandemic years, then rebounded in 2024.</p>
  ${lineChart(populationSeries, { yLabel: 'millions', formatY: (v) => Math.round(v) + 'M', aria: 'Population 1900 to 2024' })}
  <p class="src">Source: U.S. Census Bureau.</p></div></section>
  <section class="block"><h2>Age structure</h2><p class="sub">Share of the population in each age band. The 65-and-over group is the fastest growing: one resident in six is now past retirement age.</p>
  <div class="panel">${shareBars(ageGroups.map((a) => ({ name: a.group, share: a.share })), { aria: 'Population by age group' })}
  <p class="src">Source: U.S. Census Bureau, 2024 population estimates.</p></div></section>
  <section class="block"><h2>People in brief</h2>${facts(populationFacts)}</section>`;
}

export function economy() {
  return `
  <div class="hero"><p class="kicker">Section · Economy</p><h1>The largest economy on Earth</h1>
  <p class="lede">Output of $29.8 trillion in 2024 — roughly a quarter of everything the world produces — growing at 2.8% after inflation.</p></div>
  <section class="block"><div class="panel"><h3>Gross domestic product</h3>
  <div class="toggle" role="group" aria-label="GDP chart choice">
    <button id="gdpLevelBtn" class="on" type="button">Size of the economy</button>
    <button id="gdpGrowthBtn" type="button">Yearly growth</button>
  </div>
  <div id="gdpChart">${lineChart(gdpSeries, { yLabel: 'trillion dollars, current prices', formatY: (v) => '$' + v.toFixed(0) + 'T', color: '#177e70', aria: 'GDP level' })}</div>
  <p class="src">Source: Bureau of Economic Analysis, 2024.</p></div></section>
  <section class="block"><h2>What the economy is made of</h2><p class="sub">Each industry's share of value added. Services dominate: finance and real estate alone are a fifth of the whole.</p>
  <div class="panel">${shareBars(sectors, { aria: 'GDP by industry' })}
  <p class="src">Source: Bureau of Economic Analysis, GDP by industry, 2024. Rounded; rows may not sum to 100.</p></div></section>
  <section class="block"><h2>Economy in brief</h2>${facts(economyFacts)}</section>`;
}

export function work() {
  return `
  <div class="hero"><p class="kicker">Section · Work &amp; Income</p><h1>161 million people at work</h1>
  <p class="lede">Unemployment is low by historical standards and typical pay passed $1,190 a week for full-time workers — but the federal minimum wage has not moved since 2009.</p></div>
  <section class="block">${cards(workStats)}</section>
  <section class="block"><div class="panel"><h3>Unemployment rate, 2000–2024</h3><p class="sub">Percent of the labour force, annual average. The Great Recession peak of 9.6% and the pandemic spike of 8.1% stand out.</p>
  ${barChart(unemploymentSeries.map((p) => [String(p[0]), p[1]]), { formatY: (v) => v.toFixed(1) + '%', aria: 'Unemployment rate by year' })}
  <p class="src">Source: Bureau of Labor Statistics, Current Population Survey.</p></div></section>
  <section class="block"><div class="callout"><h3>Reading the income figures</h3>
  <p>The <strong>median household income of $80,610</strong> (Census Bureau, 2024) is the midpoint of all households — half earn more, half less. It counts every earner in the home together, so it sits above the typical individual wage. The gap between states is wide: a median Maryland household earns about twice a median Mississippi one — see <a href="#/states">the state table</a>.</p></div></section>`;
}

export function health() {
  return `
  <div class="hero"><p class="kicker">Section · Health &amp; Education</p><h1>Living longer, learning more</h1>
  <p class="lede">Life expectancy has recovered from its pandemic fall, and more than a third of adults now hold a bachelor's degree — a share that has doubled since 1990.</p></div>
  <section class="block">${cards(healthStats)}</section>
  <section class="block"><div class="panel"><h3>Life expectancy at birth, 1900–2023</h3><p class="sub">Years. A child born in 1900 could expect 47 years; the pandemic knocked more than two years off the figure before the recovery.</p>
  ${lineChart(lifeExpectancySeries, { yLabel: 'years', formatY: (v) => v.toFixed(0), color: '#b31942', aria: 'Life expectancy 1900 to 2023' })}
  <p class="src">Source: CDC National Center for Health Statistics.</p></div></section>
  <section class="block"><h2>Worth knowing</h2>${facts([
    { big: '$14,570 a year', small: 'Spent on health care per resident — roughly twice the rich-country average (CMS, 2023)' },
    { big: '8.0%', small: 'Of residents had no health insurance in 2023 (Census Bureau) — down from 16% before the Affordable Care Act' },
    { big: '62,000+', small: 'Students from abroad choose the U.S. each year per million residents — over 1.1 million enrolled in 2024 (IIE Open Doors)' },
  ])}</section>`;
}

export function statesView() {
  return `
  <div class="hero"><p class="kicker">Section · The 50 States</p><h1>Every state, ranked</h1>
  <p class="lede">Population (Census Bureau 2024 estimates) and median household income (Census Bureau, 2023) for all fifty states and the District of Columbia. Search for a state, or click a column heading to sort.</p></div>
  <section class="block">
    <div class="tools">
      <input type="search" id="stateSearch" placeholder="Search states — try “new” or “carolina”" aria-label="Search states">
      <span class="count" id="stateCount"></span>
    </div>
    <div class="table-wrap"><table id="stateTable">
      <thead><tr>
        <th><button type="button" data-sort="name">State ↕</button></th>
        <th class="num"><button type="button" data-sort="pop">Population (millions) ↕</button></th>
        <th class="num"><button type="button" data-sort="income">Median household income ↕</button></th>
      </tr></thead>
      <tbody id="stateBody"></tbody>
    </table></div>
    <p class="src">Population: U.S. Census Bureau, Vintage 2024 estimates, rounded to two decimals. Income: U.S. Census Bureau, American Community Survey 2023, one-year estimates. California, Texas and Florida together hold 27% of the nation.</p>
  </section>`;
}

export function about() {
  return `
  <div class="prose">
    <p class="kicker">About this site</p>
    <h2>Sources &amp; methods</h2>
    <p>America in Numbers republishes official United States statistics in a readable form. Nothing here is surveyed or estimated by the site itself: every figure comes from a federal statistical agency, and each page names the agency and the year beside the number.</p>
    <ul>
      <li><strong>U.S. Census Bureau</strong> — population counts and estimates (Vintage 2024), the American Community Survey 2023 for state incomes, and the Current Population Survey income release for 2024.</li>
      <li><strong>Bureau of Economic Analysis</strong> — gross domestic product, GDP by industry and international trade, 2024.</li>
      <li><strong>Bureau of Labor Statistics</strong> — unemployment, earnings and consumer prices, December 2024 and annual averages.</li>
      <li><strong>CDC National Center for Health Statistics</strong> — life expectancy and births; <strong>CMS</strong> National Health Expenditure Accounts for health spending.</li>
      <li><strong>IMF and the Institute of International Education</strong> — world GDP share and international students, as labelled on the page.</li>
    </ul>
    <p>Figures are rounded for display — populations to the nearest hundred thousand, incomes to the dollar as published. "2024 estimate" means the agency's own estimate for that year, which it may later revise. Where two agencies measure the same thing differently (the Census Bureau and the BLS both publish employment figures, from different surveys), the page uses the one named in its source line.</p>
    <div class="callout"><h3>Found an error?</h3><p>Check the figure against the agency's own release for the year shown. Statistical agencies revise: the number here is the one published in the vintage named, and later vintages may differ slightly.</p></div>
  </div>`;
}

// ---- interactivity for the views that need it ----

export function mountEconomy() {
  const box = document.getElementById('gdpChart');
  const levelBtn = document.getElementById('gdpLevelBtn');
  const growthBtn = document.getElementById('gdpGrowthBtn');
  if (!box || !levelBtn || !growthBtn) return;
  levelBtn.addEventListener('click', () => {
    levelBtn.classList.add('on'); growthBtn.classList.remove('on');
    box.innerHTML = lineChart(gdpSeries, { yLabel: 'trillion dollars, current prices', formatY: (v) => '$' + v.toFixed(0) + 'T', color: '#177e70', aria: 'GDP level' });
  });
  growthBtn.addEventListener('click', () => {
    growthBtn.classList.add('on'); levelBtn.classList.remove('on');
    box.innerHTML = barChart(gdpGrowth.map((p) => [String(p[0]), p[1]]), { formatY: (v) => v.toFixed(1) + '%', aria: 'Real GDP growth by year' });
  });
}

let stateSort = { key: 'pop', dir: -1 };
function renderStateRows() {
  const body = document.getElementById('stateBody');
  const count = document.getElementById('stateCount');
  const q = (document.getElementById('stateSearch')?.value || '').trim().toLowerCase();
  if (!body) return;
  const rows = states
    .filter((s) => s.name.toLowerCase().includes(q))
    .sort((a, b) => {
      const k = stateSort.key;
      const cmp = k === 'name' ? a.name.localeCompare(b.name) : a[k] - b[k];
      return cmp * stateSort.dir;
    });
  body.innerHTML = rows.map((s) => `<tr><td>${s.name}</td><td class="num">${s.pop.toFixed(2)}</td><td class="num">$${s.income.toLocaleString('en-US')}</td></tr>`).join('');
  if (count) count.textContent = `${rows.length} of ${states.length} shown`;
}

export function mountStates() {
  const search = document.getElementById('stateSearch');
  if (!search) return;
  search.addEventListener('input', renderStateRows);
  document.querySelectorAll('#stateTable [data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sort');
      if (stateSort.key === key) stateSort.dir *= -1;
      else stateSort = { key, dir: key === 'name' ? 1 : -1 };
      renderStateRows();
    });
  });
  renderStateRows();
}
