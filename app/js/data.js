// All figures for America in Numbers, each with its official source and year.
// Population and state figures: U.S. Census Bureau. Output and income: Bureau of
// Economic Analysis (BEA) and Census. Labour: Bureau of Labor Statistics (BLS).
// Health: CDC National Center for Health Statistics and CMS. Rounded for display;
// the Sources page lists each series and its vintage.

export const headline = [
  { label: 'Population', value: '340.1 million', note: 'Census Bureau estimate, 1 Jan 2025 — up 0.98% in 2024, the fastest growth since 2001' },
  { label: 'Gross domestic product', value: '$29.8 trillion', note: 'BEA, 2024 — about $87,500 per resident' },
  { label: 'Median household income', value: '$80,610', note: 'Census Bureau, 2024 — up 1.3% on the year in real terms' },
  { label: 'Unemployment rate', value: '4.1%', note: 'BLS, December 2024 — 7.0 million people out of work and looking' },
  { label: 'Life expectancy', value: '78.5 years', note: 'CDC, 2023 — back above its pre-pandemic level' },
  { label: 'Land area', value: '9.83M km²', note: '9.83 million square kilometres — third-largest country on Earth, spanning six time zones' },
];

// Resident population, millions. Census decennial counts to 2020, then estimates.
export const populationSeries = [
  [1900, 76.2], [1910, 92.2], [1920, 106.0], [1930, 123.2], [1940, 132.2],
  [1950, 151.3], [1960, 179.3], [1970, 203.3], [1980, 226.5], [1990, 248.7],
  [2000, 281.4], [2010, 308.7], [2020, 331.5], [2024, 340.1],
];

// Age structure, share of population, Census Bureau 2024 estimates.
export const ageGroups = [
  { group: 'Under 5', share: 5.4 },
  { group: '5 to 17', share: 16.0 },
  { group: '18 to 24', share: 9.2 },
  { group: '25 to 44', share: 27.2 },
  { group: '45 to 64', share: 24.4 },
  { group: '65 and over', share: 17.8 },
];

export const populationFacts = [
  { big: '39.2 years', small: 'Median age of the population, a record high (Census Bureau, 2024)' },
  { big: '2.8 million', small: 'Net international migration in 2024 — about 84% of the year\u2019s growth (Census Bureau)' },
  { big: '3.63 million', small: 'Babies born in 2024, up slightly on 2023 (CDC provisional count)' },
  { big: '80%', small: 'Of residents live in urban areas (Census Bureau, 2020 census)' },
  { big: '51.3 people/km²', small: 'Average density in the 50 states and DC — Alaska has 0.5, New Jersey 488' },
  { big: '13.9%', small: 'Of residents were born abroad — 47.8 million people (Census Bureau, 2023)' },
];

// Nominal GDP, trillion dollars. BEA.
export const gdpSeries = [
  [1980, 2.86], [1990, 5.96], [2000, 10.25], [2010, 15.05], [2015, 18.30],
  [2019, 21.52], [2020, 21.35], [2021, 23.68], [2022, 26.01], [2023, 27.72], [2024, 29.77],
];

// Real (inflation-adjusted) GDP growth, percent a year. BEA.
export const gdpGrowth = [
  [2015, 2.9], [2016, 1.8], [2017, 2.5], [2018, 3.0], [2019, 2.6], [2020, -2.2],
  [2021, 6.1], [2022, 2.5], [2023, 2.9], [2024, 2.8],
];

// Share of value added by industry, percent of GDP. BEA, 2024, rounded.
export const sectors = [
  { name: 'Finance, insurance & real estate', share: 21 },
  { name: 'Professional & business services', share: 13 },
  { name: 'Government', share: 12 },
  { name: 'Manufacturing', share: 10 },
  { name: 'Health care & social assistance', share: 8 },
  { name: 'Retail trade', share: 6 },
  { name: 'Wholesale trade', share: 6 },
  { name: 'Information', share: 5 },
  { name: 'Construction', share: 4 },
  { name: 'All other industries', share: 15 },
];

export const economyFacts = [
  { big: '$87,500', small: 'GDP per resident, 2024 (BEA output divided by Census population)' },
  { big: '2.9%', small: 'Consumer price inflation in the year to December 2024 (BLS CPI)' },
  { big: '$2.1 trillion', small: 'Goods trade deficit in 2024 — imports of $4.1T against exports of $2.0T in goods (Census/BEA)' },
  { big: '26%', small: 'Share of world GDP produced by the United States (IMF, 2024)' },
];

export const workStats = [
  { label: 'Labour force', value: '170.7 million', note: 'BLS, December 2024 — 62.5% of everyone 16 and over' },
  { label: 'People in work', value: '161.3 million', note: 'BLS, December 2024' },
  { label: 'Median weekly earnings', value: '$1,192', note: 'Full-time workers, BLS, late 2024 — about $62,000 a year' },
  { label: 'Federal minimum wage', value: '$7.25 / hour', note: 'Unchanged since 2009; 30 states set a higher floor (U.S. Department of Labor)' },
  { label: 'Average hourly earnings', value: '$35.69', note: 'Private non-farm payrolls, BLS, December 2024' },
  { label: 'Self-employed', value: '16.2 million', note: 'Unincorporated and incorporated, BLS 2024 — about 1 worker in 10' },
];

// Unemployment rate, percent, annual averages. BLS.
export const unemploymentSeries = [
  [2000, 4.0], [2005, 5.1], [2009, 9.3], [2010, 9.6], [2015, 5.3], [2019, 3.7],
  [2020, 8.1], [2021, 5.4], [2022, 3.6], [2023, 3.6], [2024, 4.0],
];

export const healthStats = [
  { label: 'Life expectancy at birth', value: '78.5 years', note: 'CDC, 2023 — women 81.1, men 75.8' },
  { label: 'Health spending per person', value: '$14,570', note: 'CMS National Health Expenditure, 2023 — 17.6% of GDP' },
  { label: 'Adults with a degree', value: '37.7%', note: 'Bachelor\u2019s degree or higher, age 25+, Census Bureau 2023' },
  { label: 'High-school completion', value: '91.5%', note: 'Adults 25 and over, Census Bureau 2023' },
  { label: 'Households', value: '131.3 million', note: 'Census Bureau, 2024 — average size 2.5 people' },
  { label: 'Homeownership rate', value: '65.7%', note: 'Census Bureau, late 2024' },
];

// Life expectancy at birth, years. CDC / NCHS historical series.
export const lifeExpectancySeries = [
  [1900, 47.3], [1920, 54.1], [1940, 62.9], [1950, 68.2], [1960, 69.7],
  [1980, 73.7], [2000, 76.8], [2010, 78.7], [2019, 78.8], [2021, 76.4], [2023, 78.5],
];

// The fifty states plus DC: population in millions (Census Bureau 2024 estimates,
// rounded) and median household income in dollars (Census Bureau, 2023 ACS).
export const states = [
  ['California', 39.43, 95236], ['Texas', 31.29, 75780], ['Florida', 23.37, 73000],
  ['New York', 19.87, 84586], ['Pennsylvania', 13.06, 77703], ['Illinois', 12.71, 82636],
  ['Ohio', 11.88, 71065], ['Georgia', 11.18, 75360], ['North Carolina', 11.05, 70804],
  ['Michigan', 10.14, 71685], ['New Jersey', 9.50, 101050], ['Virginia', 8.81, 89931],
  ['Washington', 7.96, 92750], ['Arizona', 7.58, 77212], ['Tennessee', 7.23, 67297],
  ['Massachusetts', 7.14, 99472], ['Indiana', 6.92, 69586], ['Missouri', 6.25, 68890],
  ['Maryland', 6.26, 106632], ['Wisconsin', 5.96, 74298], ['Colorado', 5.96, 97771],
  ['Minnesota', 5.79, 85866], ['South Carolina', 5.48, 67797], ['Alabama', 5.16, 62105],
  ['Louisiana', 4.60, 60523], ['Kentucky', 4.59, 61586], ['Oregon', 4.36, 78965],
  ['Oklahoma', 4.10, 64482], ['Connecticut', 3.68, 93235], ['Utah', 3.50, 93116],
  ['Nevada', 3.27, 76409], ['Iowa', 3.24, 72694], ['Arkansas', 3.09, 58773],
  ['Kansas', 2.97, 70761], ['Mississippi', 2.94, 51214], ['New Mexico', 2.13, 62520],
  ['Idaho', 2.03, 74942], ['Nebraska', 2.03, 74741], ['West Virginia', 1.77, 55112],
  ['Hawaii', 1.45, 95322], ['New Hampshire', 1.41, 92055], ['Maine', 1.41, 69866],
  ['Montana', 1.14, 70109], ['Rhode Island', 1.11, 85686], ['Delaware', 1.05, 81417],
  ['South Dakota', 0.92, 71735], ['North Dakota', 0.80, 76525], ['Alaska', 0.74, 88075],
  ['District of Columbia', 0.70, 108210], ['Vermont', 0.65, 76878], ['Wyoming', 0.59, 74503],
].map(([name, pop, income]) => ({ name, pop, income }));
