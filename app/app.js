// Japan in Numbers — hash router, chart drawing and controls.
// No network requests: every page, chart and table is built from data.js.

import { lineChart, barChart, hbarChart, VERMILION, INK, TEAL } from './charts.js';
import {
  CENSUS, AGE_STRUCTURE, GDP_GROWTH, CPI, UNEMPLOYMENT,
} from './data.js';
import {
  NAV, overviewView, populationView, economyView,
  pricesView, societyView, sourcesView,
} from './views.js';

const VIEWS = {
  overview: overviewView,
  population: populationView,
  economy: economyView,
  prices: pricesView,
  society: societyView,
  sources: sourcesView,
};

const AGE_COLORS = ['#c0392b', '#1b2a4a', '#0f766e'];

function ageRows() {
  return AGE_STRUCTURE.map((a, i) => ({
    label: a.group, value: a.share, color: AGE_COLORS[i],
  }));
}

const INDICATORS = {
  gdp: {
    title: 'Real GDP growth',
    series: { labels: GDP_GROWTH.map((d) => d.year), values: GDP_GROWTH.map((d) => d.value) },
    format: (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`,
    note: 'Annual % change in real GDP. Source: World Bank, World Development Indicators.',
    kind: 'bar',
    color: INK,
  },
  cpi: {
    title: 'Consumer price inflation',
    series: { labels: CPI.map((d) => d.year), values: CPI.map((d) => d.value) },
    format: (v) => `${v.toFixed(1)}%`,
    note: 'Annual % change in consumer prices. Source: Statistics Bureau of Japan, CPI; World Bank.',
    kind: 'bar',
    color: VERMILION,
  },
  unemp: {
    title: 'Unemployment rate',
    series: { labels: UNEMPLOYMENT.map((d) => d.year), values: UNEMPLOYMENT.map((d) => d.value) },
    format: (v) => `${v.toFixed(1)}%`,
    note: 'Annual average % of the labour force. Source: Statistics Bureau of Japan, Labour Force Survey.',
    kind: 'line',
    color: TEAL,
  },
};

let currentIndicator = 'gdp';
let censusChartType = 'line';

function drawIndicator() {
  const canvas = document.getElementById('chart-indicator');
  if (!canvas) return;
  const ind = INDICATORS[currentIndicator];
  if (ind.kind === 'bar') barChart(canvas, ind.series, { format: ind.format, color: ind.color });
  else lineChart(canvas, ind.series, { format: ind.format, color: ind.color });
  const note = document.getElementById('indicator-note');
  if (note) note.textContent = ind.note;
}

function drawCharts(view) {
  const census = { labels: CENSUS.map((d) => d.year), values: CENSUS.map((d) => d.value) };
  const censusFmt = (v) => `${v.toFixed(2)}m`;
  const byId = (id) => document.getElementById(id);
  if (view === 'overview') {
    // Floor the axis at 115m so the 2010–2025 decline is visible, not a flat line.
    if (byId('chart-census')) lineChart(byId('chart-census'), census, { format: censusFmt, color: VERMILION, yMin: 115, yMax: 130 });
    if (byId('chart-gdp')) barChart(byId('chart-gdp'), { labels: GDP_GROWTH.map((d) => d.year), values: GDP_GROWTH.map((d) => d.value) }, { format: (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`, color: INK });
  }
  if (view === 'population') {
    const c = byId('chart-census2');
    if (c) {
      if (censusChartType === 'line') lineChart(c, census, { format: censusFmt, color: VERMILION, yMin: 115, yMax: 130 });
      else barChart(c, census, { format: censusFmt, color: INK, yMin: 115, yMax: 130 });
    }
    if (byId('chart-age')) hbarChart(byId('chart-age'), ageRows());
  }
  if (view === 'economy') drawIndicator();
  if (view === 'prices') {
    if (byId('chart-cpi')) barChart(byId('chart-cpi'), { labels: CPI.map((d) => d.year), values: CPI.map((d) => d.value) }, { format: (v) => `${v.toFixed(1)}%`, color: VERMILION });
    if (byId('chart-unemp')) lineChart(byId('chart-unemp'), { labels: UNEMPLOYMENT.map((d) => d.year), values: UNEMPLOYMENT.map((d) => d.value) }, { format: (v) => `${v.toFixed(1)}%`, color: TEAL });
  }
  if (view === 'society') {
    if (byId('chart-age2')) hbarChart(byId('chart-age2'), ageRows());
  }
}

function currentView() {
  const hash = window.location.hash || '#/';
  const id = hash.replace(/^#\/?/, '').split('/')[0] || 'overview';
  return VIEWS[id] ? id : 'overview';
}

function render() {
  const view = currentView();
  const main = document.getElementById('view');
  main.innerHTML = VIEWS[view]();
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.dataset.view === view);
    if (a.dataset.view === view) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  drawCharts(view);
  window.scrollTo(0, 0);
}

function sortTable(table, key, dir) {
  const tbody = table.querySelector('tbody');
  const rows = [...tbody.querySelectorAll('tr')];
  rows.sort((a, b) => {
    const av = a.children[key === 'name' ? 0 : 1].textContent.trim();
    const bv = b.children[key === 'name' ? 0 : 1].textContent.trim();
    const cmp = key === 'name' ? av.localeCompare(bv) : parseFloat(av) - parseFloat(bv);
    return dir * cmp;
  });
  tbody.append(...rows);
}

document.addEventListener('click', (e) => {
  const toggle = e.target.closest('.toggle-btn');
  if (toggle) {
    const group = toggle.parentElement;
    group.querySelectorAll('.toggle-btn').forEach((b) => b.classList.remove('active'));
    toggle.classList.add('active');
    if (toggle.dataset.indicator) {
      currentIndicator = toggle.dataset.indicator;
      drawIndicator();
    }
    if (toggle.dataset.chart) {
      censusChartType = toggle.dataset.chart;
      drawCharts('population');
    }
    return;
  }
  const th = e.target.closest('th[data-sort]');
  if (th) {
    const table = th.closest('table');
    const key = th.dataset.sort;
    // First click: name sorts A→Z, numbers sort largest first (the table's
    // initial order). Later clicks flip the direction.
    const dir = th.dataset.dir === 'asc' ? -1 : th.dataset.dir === 'desc' ? 1 : (key === 'name' ? 1 : -1);
    table.querySelectorAll('th[data-sort]').forEach((h) => delete h.dataset.dir);
    th.dataset.dir = dir === 1 ? 'asc' : 'desc';
    sortTable(table, key, dir);
  }
});

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => drawCharts(currentView()), 150);
});
window.addEventListener('hashchange', render);

const nav = document.getElementById('nav');
nav.innerHTML = NAV.map(
  (n) => `<a class="nav-link" data-view="${n.id}" href="${n.hash}">${n.label}</a>`,
).join('');
render();
