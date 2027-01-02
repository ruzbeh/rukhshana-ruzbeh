import {MORE_COUNTRIES} from './countries/index.js?v=10';
import {OFFERED} from './destinations.js?v=10';

/*
 * Every price, rate and seasonal assumption in one place. These are planning estimates, not quotes.
 * To refresh: change the numbers here, move `reviewedOn`, and run the tests.
 */
export const ESTIMATES = {
  reviewedOn: '2026-12-31',
  rupeesPer: {JPY: 0.574, USD: 93.5},
  spread: {low: 0.88, high: 1.18},
  miscShare: 0.08,
  visaPerPerson: {japan: {INR: 1300}, vietnam: {USD: 25}},
  insurancePerPerson: {INR: 2200},
  stayUpliftByWindow: {japanBlossom: {w1: 1, w2: 1, w3: 1.12, w4: 1.3}, other: {w1: 1, w2: 1, w3: 1, w4: 1}},
  temperatureShift: {japan: {w1: -2, w2: -0.7, w3: 0.6, w4: 2.4}, vietnam: {w1: -0.7, w2: -0.2, w3: 0.3, w4: 0.8}}
};

// Economy, two people, Mumbai and back, in rupees.
export const FLIGHTS = {
  'tokyo-tokyo': {range: [105000, 160000], nights: 1, out: 'Direct to Tokyo overnight, about 8 to 9 hours.', back: 'Direct home from Tokyo.'},
  'tokyo-osaka': {range: [115000, 178000], nights: 1, out: 'Direct to Tokyo overnight, about 8 to 9 hours.', back: 'Home from Osaka with one stop.'},
  'tokyo-okinawa': {range: [118000, 182000], nights: 1, out: 'Direct to Tokyo overnight, about 8 to 9 hours.', back: 'Home from Okinawa with one stop.'},
  'osaka-osaka': {range: [108000, 170000], nights: 1, out: 'One stop to Osaka, about 13 to 16 hours.', back: 'Home from Osaka with one stop.'},
  'osaka-fukuoka': {range: [115000, 180000], nights: 1, out: 'One stop to Osaka, about 13 to 16 hours.', back: 'Home from Fukuoka with one stop.'},
  'fukuoka-fukuoka': {range: [115000, 180000], nights: 1, out: 'One stop to Fukuoka, about 13 to 16 hours.', back: 'Home from Fukuoka with one stop.'},
  'hanoi-hanoi': {range: [55000, 86000], nights: 0, out: 'Direct to Hanoi, about 4½ hours.', back: 'Direct home from Hanoi.'},
  'hanoi-danang': {range: [64000, 100000], nights: 0, out: 'Direct to Hanoi, about 4½ hours.', back: 'Home from Da Nang with one stop.'},
  'hanoi-hcmc': {range: [58000, 92000], nights: 0, out: 'Direct to Hanoi, about 4½ hours.', back: 'Direct home from Ho Chi Minh City.'},
  'danang-danang': {range: [68000, 106000], nights: 0, out: 'One stop to Da Nang, about 8 to 11 hours.', back: 'Home from Da Nang with one stop.'},
  'danang-hcmc': {range: [64000, 100000], nights: 0, out: 'One stop to Da Nang, about 8 to 11 hours.', back: 'Direct home from Ho Chi Minh City.'},
  'hcmc-hcmc': {range: [56000, 90000], nights: 0, out: 'Direct to Ho Chi Minh City, about 5 hours.', back: 'Direct home from Ho Chi Minh City.'}
};

export const WINDOWS = {
  w1: {label: '1 to 7 March', short: 'early March', note: {japan: 'Late winter: cold, clear and quiet. Plum blossom, not cherry.'}},
  w2: {label: '8 to 14 March', short: 'the second week of March', note: {japan: 'Still coat weather. Quiet, with better prices than late March.'}},
  w3: {label: '15 to 21 March', short: 'mid March', note: {japan: 'Warming up. The first Tokyo cherry flowers are forecast for around 19 to 21 March. 20 to 22 March is a public holiday weekend.'}},
  w4: {label: '22 to 31 March', short: 'late March', note: {japan: 'Cherry blossom is likely: the first forecast puts full bloom near 27 March in Tokyo and 1 April in Kyoto. Expect crowds and higher prices.'}}
};

export const SOURCES = [
  {label: 'Japan climate averages, 1991 to 2020', by: 'Japan Meteorological Agency', url: 'https://www.data.jma.go.jp/stats/data/en/normal/normal.html'},
  {label: 'Vietnam climate averages', by: 'Station tables collected on Wikipedia', url: 'https://en.wikipedia.org/wiki/Climate_of_Vietnam'},
  {label: 'First 2027 cherry blossom forecast, 17 December 2026', by: 'Tokyo Cheapo, from the Japan Meteorological Corporation', url: 'https://tokyocheapo.com/editorial/first-cherry-blossom-forecast-released-for-2027/'},
  {label: '2027 season dates, Tateyama Kurobe Alpine Route', by: 'Official site', url: 'https://www.alpen-route.com/en/2027info'},
  {label: 'Mumbai to Tokyo fares', by: 'ANA', url: 'https://flights.ana.co.jp/en-in/flights-from-mumbai'},
  {label: 'Mumbai to Hanoi fares', by: 'Google Flights', url: 'https://www.google.com/travel/flights/flights-from-mumbai-to-hanoi.html?gl=IN&hl=en'}
];

export const ENTRY = {
  japan: 'On an Indian passport, you each need a visa for Japan before you travel.',
  vietnam: 'On an Indian passport, you each need an e-visa for Vietnam, applied for online before you travel.'
};

export const CHECK_BEFORE_BOOKING = [
  {label: 'Japan visa for Indian passports', url: 'https://www.in.emb-japan.go.jp/'},
  {label: 'Vietnam e-visa', url: 'https://evisa.gov.vn/'}
];

MORE_COUNTRIES.forEach(({country, visaPerPerson, temperatureShift, flights, windowNotes = {}, sources, entry, check}) => {
  ESTIMATES.visaPerPerson[country.id] = visaPerPerson;
  ESTIMATES.temperatureShift[country.id] = temperatureShift;
  Object.assign(FLIGHTS, flights);
  Object.entries(windowNotes).forEach(([window, note]) => { WINDOWS[window].note[country.id] = note; });
  ENTRY[country.id] = entry;
  if (!OFFERED.includes(country.id)) return;
  SOURCES.push(...sources);
  CHECK_BEFORE_BOOKING.push(check);
});
