// Views: each returns the HTML for one page. Charts are drawn after the
// HTML is in the page, by app.js calling drawCharts() for the current view.

import {
  META, HEADLINES, CENSUS, AGE_STRUCTURE, PREFECTURES,
  GDP_GROWTH, CPI, UNEMPLOYMENT, ECONOMY_FACTS, SOCIETY_FACTS,
  LABOUR_FACTS, RELEASES, SOURCES,
} from './data.js';

export const NAV = [
  { hash: '#/', label: 'Overview', id: 'overview' },
  { hash: '#/population', label: 'Population', id: 'population' },
  { hash: '#/economy', label: 'Economy', id: 'economy' },
  { hash: '#/prices', label: 'Prices & Jobs', id: 'prices' },
  { hash: '#/society', label: 'Society', id: 'society' },
  { hash: '#/sources', label: 'Sources', id: 'sources' },
];

function kpiCards() {
  return `<section class="kpis" aria-label="Headline indicators">${HEADLINES.map(
    (k) => `<article class="kpi">
      <p class="kpi-label">${k.label}</p>
      <p class="kpi-value">${k.value}</p>
      <p class="kpi-detail">${k.detail}</p>
      <p class="kpi-change ${k.changeDir}">${k.change}</p>
      <p class="kpi-source">Source: ${k.source}</p>
    </article>`,
  ).join('')}</section>`;
}

function factTable(title, facts) {
  return `<section class="panel"><h2>${title}</h2><table class="facts">
    <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
    <tbody>${facts.map((f) => `<tr><td>${f.label}</td><td class="num">${f.value}</td><td>${f.year}</td><td>${f.source}</td></tr>`).join('')}</tbody>
  </table></section>`;
}

export function overviewView() {
  return `
  <section class="hero">
    <p class="eyebrow">National statistics · ${META.country} ${META.countryJa}</p>
    <h1>Japan in Numbers</h1>
    <p class="lede">The country's population, economy, prices, jobs and society — real
    figures from the Statistics Bureau of Japan, the World Bank and the Cabinet
    Office, checked ${META.checked}. Every number on this site carries its year
    and its source.</p>
    <p class="hero-note">Population is falling, prices are rising, and the workforce is
    older than any other large country's. Start with the six numbers below.</p>
  </section>
  ${kpiCards()}
  <div class="grid-2">
    <section class="panel"><h2>Population at each census</h2>
      <p class="panel-sub">Total population, millions — the 2025 census is the third fall in a row.</p>
      <canvas id="chart-census" height="260" role="img" aria-label="Line chart of Japan's population at the 2010, 2015, 2020 and 2025 censuses"></canvas>
      <p class="chart-note">Peak 128.06m in 2010 · 2025 final count 122.97m, down 3.17m (−2.5%) from 2020.</p>
    </section>
    <section class="panel"><h2>Real GDP growth</h2>
      <p class="panel-sub">Annual % change in real GDP — the pandemic crash, the recovery, and 2025's +1.2%.</p>
      <canvas id="chart-gdp" height="260" role="img" aria-label="Bar chart of Japan's real GDP growth 2020 to 2025"></canvas>
      <p class="chart-note">Source: World Bank, World Development Indicators.</p>
    </section>
  </div>
  <section class="panel"><h2>Latest releases</h2>
    <ul class="releases">${RELEASES.map(
      (r) => `<li><time>${r.date}</time><strong>${r.title}</strong><span>${r.body}</span><em>— ${r.source}</em></li>`,
    ).join('')}</ul>
  </section>
  <p class="foot-note">Figures checked ${META.checked}. See <a href="#/sources">Sources</a> for every publisher.</p>`;
}

export function populationView() {
  return `
  <section class="page-head"><p class="eyebrow">Population</p>
    <h1>A shrinking country</h1>
    <p class="lede">Japan's population peaked at 128.06 million in 2010 and has fallen at
    every census since. The 2025 census counted 122.97 million people — 3.17
    million fewer than in 2020, the largest five-year fall since the census
    began in 1920.</p>
  </section>
  <div class="grid-2">
    <section class="panel"><h2>Population at each census</h2>
      <div class="toggle" role="group" aria-label="Chart type">
        <button class="toggle-btn active" data-chart="line" data-target="chart-census2">Line</button>
        <button class="toggle-btn" data-chart="bar" data-target="chart-census2">Bars</button>
      </div>
      <canvas id="chart-census2" height="260" role="img" aria-label="Chart of Japan's census population"></canvas>
      <p class="chart-note">Millions; axis starts at 115 million to show the decline. Source: Statistics Bureau of Japan, Population Census.</p>
    </section>
    <section class="panel"><h2>Who lives here — age structure, 2025</h2>
      <p class="panel-sub">Three in ten people are 65 or older; only about one in nine is a child.</p>
      <canvas id="chart-age" height="120" role="img" aria-label="Horizontal bar chart of Japan's age structure"></canvas>
      <ul class="legend">
        <li><span class="sw" style="background:#c0392b"></span>0–14 years — 11.2%</li>
        <li><span class="sw" style="background:#1b2a4a"></span>15–64 years — 58.8%</li>
        <li><span class="sw" style="background:#0f766e"></span>65 years and over — 30.0%</li>
      </ul>
      <p class="chart-note">Median age 50.2 years. Source: World Bank, World Development Indicators.</p>
    </section>
  </div>
  <section class="panel"><h2>Largest prefectures, 2025</h2>
    <p class="panel-sub">Click a column heading to sort. Tokyo alone holds more than one in nine people in Japan.</p>
    <table class="facts sortable" id="pref-table">
      <thead><tr><th data-sort="name">Prefecture ↕</th><th data-sort="population">Population (millions) ↕</th><th>Share of Japan</th></tr></thead>
      <tbody>${PREFECTURES.map(
        (p) => `<tr><td>${p.name}</td><td class="num">${p.population.toFixed(1)}</td><td class="num">${(p.population / 122.97 * 100).toFixed(1)}%</td></tr>`,
      ).join('')}</tbody>
    </table>
    <p class="chart-note">2025 estimates. Source: Statistics Bureau of Japan.</p>
  </section>
  <section class="panel"><h2>What comes next</h2>
    <p>The National Institute of Population and Social Security Research projects
    87.0 million people in 2070 under its 2023 medium variant — 69% of the 2020
    count. Only Tokyo and Okinawa grew between the 2020 and 2025 censuses.</p>
  </section>`;
}

export function economyView() {
  return `
  <section class="page-head"><p class="eyebrow">Economy</p>
    <h1>The world's fourth-largest economy</h1>
    <p class="lede">Japan produced $4.44 trillion in 2025 — $35,951 per person, or $55,422
    adjusted for what money buys at home. Real growth was +1.2% in 2025 after
    −0.1% in 2024.</p>
  </section>
  <section class="panel"><h2>Pick an indicator</h2>
    <div class="toggle" role="group" aria-label="Indicator">
      <button class="toggle-btn active" data-indicator="gdp">Real GDP growth</button>
      <button class="toggle-btn" data-indicator="cpi">Consumer price inflation</button>
      <button class="toggle-btn" data-indicator="unemp">Unemployment rate</button>
    </div>
    <canvas id="chart-indicator" height="280" role="img" aria-label="Chart of the selected economic indicator, 2020 to 2025"></canvas>
    <p class="chart-note" id="indicator-note">Annual % change in real GDP. Source: World Bank, World Development Indicators.</p>
  </section>
  ${factTable('Economy in figures', ECONOMY_FACTS)}
  <p class="foot-note">Nominal GDP in yen: ¥609.29 trillion in 2024 (Cabinet Office). The yen's
  fall since 2012 is why the dollar figure looks smaller than the yen figure feels.</p>`;
}

export function pricesView() {
  return `
  <section class="page-head"><p class="eyebrow">Prices &amp; Jobs</p>
    <h1>Prices up, jobs plentiful</h1>
    <p class="lede">Consumer prices rose 3.2% in 2025 — the fourth straight year above the
    Bank of Japan's 2% target after decades of deflation. At the same time the
    jobless rate stayed at 2.5%, with 122 jobs for every 100 job seekers.</p>
  </section>
  <div class="grid-2">
    <section class="panel"><h2>Consumer price inflation</h2>
      <p class="panel-sub">Annual % — deflation in 2020–21, then the sharpest price rises in decades.</p>
      <canvas id="chart-cpi" height="260" role="img" aria-label="Bar chart of Japan's consumer price inflation 2020 to 2025"></canvas>
      <p class="chart-note">Source: Statistics Bureau of Japan, CPI; World Bank.</p>
    </section>
    <section class="panel"><h2>Unemployment rate</h2>
      <p class="panel-sub">Annual average % — one of the lowest jobless rates in the developed world.</p>
      <canvas id="chart-unemp" height="260" role="img" aria-label="Line chart of Japan's unemployment rate 2020 to 2025"></canvas>
      <p class="chart-note">Source: Statistics Bureau of Japan, Labour Force Survey.</p>
    </section>
  </div>
  ${factTable('Labour market in figures', LABOUR_FACTS)}
  <section class="panel"><h2>Reading the two charts together</h2>
    <p>Inflation above target and unemployment near record lows is the combination
    Japan spent thirty years trying to reach — and it arrived with a shrinking
    workforce: employment hit a record 68.28 million in 2025 even as the
    working-age population fell.</p>
  </section>`;
}

export function societyView() {
  return `
  <section class="page-head"><p class="eyebrow">Society</p>
    <h1>Long lives, few births</h1>
    <p class="lede">A newborn in Japan can expect to live 84.0 years — the tenth-longest in
    the world. But only 1.15 children are born per woman, and births (about
    671,000 in 2025) are far outnumbered by deaths (about 1.59 million).</p>
  </section>
  ${factTable('Society in figures', SOCIETY_FACTS)}
  <div class="grid-2">
    <section class="panel"><h2>Age structure, 2025</h2>
      <canvas id="chart-age2" height="120" role="img" aria-label="Horizontal bar chart of Japan's age structure"></canvas>
      <p class="chart-note">30.0% of the population is 65 or older — the second-highest share in the world.</p>
    </section>
    <section class="panel"><h2>Why it matters</h2>
      <p>An older population means fewer workers supporting more retirees: the
      old-age dependency ratio is rising every year, and it is the reason the
      population, the workforce and the tax base are all shrinking at once.
      Japan's answer so far has been to employ more of the people it has —
      record employment, more women and older people in work, and 3.9 million
      foreign residents, the most on record.</p>
    </section>
  </div>`;
}

export function sourcesView() {
  return `
  <section class="page-head"><p class="eyebrow">Sources</p>
    <h1>Where every number comes from</h1>
    <p class="lede">Each figure on this site is the latest year its publisher releases.
    Figures were checked on ${META.checked}. Nothing on this site is estimated
    by the site itself.</p>
  </section>
  <section class="panel"><h2>Publishers</h2>
    <ul class="sources">${SOURCES.map(
      (s) => `<li><strong>${s.name}</strong><span>${s.what}</span><code>${s.url}</code></li>`,
    ).join('')}</ul>
  </section>
  <section class="panel"><h2>How to read the figures</h2>
    <p>Years differ because publishers release on different schedules: the 2025
    census and 2025 World Bank indicators are the latest available, while some
    series (life expectancy, fertility) run to 2024. A figure marked “estimate”
    is the publisher's estimate, not this site's. Figures are rounded for
    display; the underlying values are the publishers' published values.</p>
  </section>`;
}
