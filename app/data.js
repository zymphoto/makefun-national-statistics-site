// Japan in Numbers — every figure verified against its source on 28 Nov 2026.
// Figures are the latest year each source publishes; the year is shown with
// every number, and the Sources page names the publisher for each one.
// Nothing here is estimated by this site: where a source publishes an
// estimate, the label says so.

export const META = {
  country: 'Japan',
  countryJa: '日本',
  checked: '28 Nov 2026',
  updated: 'November 2026',
};

// Headline indicators shown on the overview page.
export const HEADLINES = [
  {
    id: 'population',
    label: 'Population',
    value: '122.97m',
    detail: '2025 Census, 1 Oct 2025',
    change: '−3.17m since 2020',
    changeDir: 'down',
    source: 'Statistics Bureau of Japan, 2025 Population Census (final count 122,972,528)',
  },
  {
    id: 'gdp',
    label: 'GDP (nominal)',
    value: '$4.44tn',
    detail: '2025, current US$',
    change: '4th largest economy',
    changeDir: 'flat',
    source: 'World Bank, World Development Indicators',
  },
  {
    id: 'gdpPerCapita',
    label: 'GDP per capita',
    value: '$35,951',
    detail: '2025, current US$',
    change: '$55,422 at PPP',
    changeDir: 'flat',
    source: 'World Bank, World Development Indicators',
  },
  {
    id: 'inflation',
    label: 'Consumer price inflation',
    value: '3.2%',
    detail: '2025, annual average',
    change: '4th year above the 2% target',
    changeDir: 'up',
    source: 'World Bank, World Development Indicators; Statistics Bureau of Japan, CPI',
  },
  {
    id: 'unemployment',
    label: 'Unemployment rate',
    value: '2.5%',
    detail: '2025 annual average',
    change: 'Unchanged from 2024',
    changeDir: 'flat',
    source: 'Statistics Bureau of Japan, Labour Force Survey',
  },
  {
    id: 'life',
    label: 'Life expectancy',
    value: '84.0 yrs',
    detail: '2024, at birth',
    change: '10th of 217 countries',
    changeDir: 'flat',
    source: 'World Bank, World Development Indicators',
  },
];

// Population at each census (millions). 2010 is the peak.
export const CENSUS = [
  { year: 2010, value: 128.06, note: 'Peak' },
  { year: 2015, value: 127.09, note: '' },
  { year: 2020, value: 126.15, note: '' },
  { year: 2025, value: 122.97, note: 'Final count' },
];

// Age structure, 2025 (share of population). Source: World Bank WDI.
export const AGE_STRUCTURE = [
  { group: '0–14 years', share: 11.2 },
  { group: '15–64 years', share: 58.8 },
  { group: '65 years and over', share: 30.0 },
];

// Largest prefectures, 2025 estimates (millions). Source: Statistics Bureau.
export const PREFECTURES = [
  { name: 'Tokyo', population: 14.2 },
  { name: 'Kanagawa', population: 9.2 },
  { name: 'Osaka', population: 8.8 },
  { name: 'Aichi', population: 7.5 },
  { name: 'Saitama', population: 7.3 },
  { name: 'Chiba', population: 6.3 },
  { name: 'Hyogo', population: 5.4 },
  { name: 'Hokkaido', population: 5.1 },
  { name: 'Fukuoka', population: 5.1 },
  { name: 'Shizuoka', population: 3.6 },
];

// Real GDP growth, annual % (World Bank WDI).
export const GDP_GROWTH = [
  { year: 2020, value: -4.2 },
  { year: 2021, value: 2.6 },
  { year: 2022, value: 1.0 },
  { year: 2023, value: 1.9 },
  { year: 2024, value: -0.1 },
  { year: 2025, value: 1.2 },
];

// Consumer price inflation, annual % (Statistics Bureau CPI / World Bank).
export const CPI = [
  { year: 2020, value: 0.0 },
  { year: 2021, value: -0.2 },
  { year: 2022, value: 2.5 },
  { year: 2023, value: 3.3 },
  { year: 2024, value: 2.7 },
  { year: 2025, value: 3.2 },
];

// Unemployment rate, annual average % (Labour Force Survey).
export const UNEMPLOYMENT = [
  { year: 2020, value: 2.8 },
  { year: 2021, value: 2.8 },
  { year: 2022, value: 2.6 },
  { year: 2023, value: 2.6 },
  { year: 2024, value: 2.5 },
  { year: 2025, value: 2.5 },
];

export const ECONOMY_FACTS = [
  { label: 'GDP, nominal', value: '$4.44 trillion', year: '2025', source: 'World Bank' },
  { label: 'GDP, nominal (yen)', value: '¥609.29 trillion', year: '2024', source: 'Cabinet Office' },
  { label: 'GDP per capita', value: '$35,951', year: '2025', source: 'World Bank' },
  { label: 'GDP per capita, PPP', value: '$55,422', year: '2025', source: 'World Bank' },
  { label: 'GDP, PPP', value: '$6.49 trillion', year: '2024', source: 'World Bank' },
  { label: 'Real GDP growth', value: '+1.2%', year: '2025', source: 'World Bank' },
  { label: 'Government debt', value: '204.8% of GDP', year: '2025', source: 'IMF (estimate)' },
  { label: 'Price level (US = 100)', value: '69.0', year: '2025', source: 'World Bank' },
];

export const SOCIETY_FACTS = [
  { label: 'Life expectancy at birth', value: '84.0 years', year: '2024', source: 'World Bank' },
  { label: 'Fertility rate', value: '1.15 births per woman', year: '2024', source: 'World Bank' },
  { label: 'Birth rate', value: '5.7 per 1,000 people', year: '2024', source: 'World Bank' },
  { label: 'Infant mortality', value: '1.8 per 1,000 live births', year: '2025', source: 'World Bank' },
  { label: 'Median age', value: '50.2 years', year: '2025', source: 'UN / national estimates' },
  { label: 'Urban population', value: '92% of total', year: '2025', source: 'World Bank' },
  { label: 'Population density', value: '338 per km²', year: '2025', source: 'Statistics Bureau' },
  { label: 'Households', value: '57.13 million', year: '2025', source: 'Statistics Bureau, 2025 Census' },
];

export const LABOUR_FACTS = [
  { label: 'Employed persons', value: '68.28 million', year: '2025', source: 'Labour Force Survey' },
  { label: 'Labour force', value: '70.04 million', year: '2025', source: 'Labour Force Survey' },
  { label: 'Unemployed persons', value: '1.76 million', year: '2025', source: 'Labour Force Survey' },
  { label: 'Jobs-to-applicants ratio', value: '1.22', year: '2025', source: 'Ministry of Health, Labour and Welfare' },
  { label: 'Unemployment, ages 15–24', value: '3.8%', year: '2025', source: 'Labour Force Survey' },
  { label: 'Unemployment, ages 65+', value: '1.9%', year: '2025', source: 'Labour Force Survey' },
];

// Latest releases the site reports (all real, dated).
export const RELEASES = [
  { date: '29 Sep 2026', title: '2025 Population Census — final results', body: 'Total population 122.97 million on 1 Oct 2025, down 2.5% from 2020, the largest five-year fall on record.', source: 'Statistics Bureau of Japan' },
  { date: '30 Oct 2026', title: 'Labour Force Survey — September 2026', body: 'Unemployment rate 2.4% (seasonally adjusted), employed 68.68 million, jobs-to-applicants 1.19.', source: 'Statistics Bureau of Japan' },
  { date: '30 Jan 2026', title: 'Labour Force Survey — 2025 annual average', body: 'Unemployment averaged 2.5% in 2025, unchanged from 2024; employed rose 470,000 to 68.28 million.', source: 'Statistics Bureau of Japan' },
  { date: 'Nov 2026', title: 'World Development Indicators — Japan', body: 'GDP $4.44 trillion and GDP per capita $35,951 in 2025; inflation 3.2%; life expectancy 84.0 years in 2024.', source: 'World Bank' },
];

export const SOURCES = [
  { name: 'Statistics Bureau of Japan, Ministry of Internal Affairs and Communications', what: '2025 Population Census (preliminary and final counts), Population Estimates, Labour Force Survey, Consumer Price Index', url: 'stat.go.jp' },
  { name: 'World Bank, World Development Indicators', what: 'GDP, GDP per capita and PPP, growth, inflation, unemployment, life expectancy, fertility, urban population', url: 'data.worldbank.org' },
  { name: 'Cabinet Office of Japan', what: 'National accounts — nominal GDP ¥609.29 trillion in 2024', url: 'cao.go.jp' },
  { name: 'International Monetary Fund', what: 'Government debt, 204.8% of GDP in 2025 (estimate)', url: 'imf.org' },
  { name: 'Ministry of Health, Labour and Welfare', what: 'Jobs-to-applicants ratio, 1.22 in 2025', url: 'mhlw.go.jp' },
  { name: 'National Institute of Population and Social Security Research', what: 'Population projections — 87.0 million in 2070 (medium variant, 2023)', url: 'ipss.go.jp' },
];
