import {MORE_COUNTRIES} from './countries/index.js?v=10';

/*
 * A route is an ordered list of stops. `nights` is [fewest, ideal, most].
 * `loose` is how easily the route can be improvised once you're there, 0 to 1.
 * A stop may appear twice, for example a night back in the city between two journeys.
 */
export const ROUTES = [
  {id: 'tokyo-hakone-kyoto', name: 'City, hot springs, old capital', flights: 'tokyo-osaka', loose: 0.55,
    stops: [{at: 'tokyo', nights: [3, 4, 5]}, {at: 'hakone', nights: [1, 2, 3]}, {at: 'kyoto', nights: [3, 4, 6]}]},
  {id: 'tokyo-fuji-kyoto', name: 'City, a lake under Fuji, old capital', flights: 'tokyo-osaka', loose: 0.5,
    stops: [{at: 'tokyo', nights: [2, 3, 5]}, {at: 'kawaguchiko', nights: [2, 2, 3]}, {at: 'kyoto', nights: [3, 4, 6]}]},
  {id: 'tokyo-kanazawa-takayama-kyoto', name: 'Craft towns across the mountains', flights: 'tokyo-osaka', loose: 0.5,
    stops: [{at: 'tokyo', nights: [2, 3, 4]}, {at: 'kanazawa', nights: [2, 2, 3]}, {at: 'takayama', nights: [2, 2, 3]}, {at: 'kyoto', nights: [2, 3, 5]}]},
  {id: 'tokyo-alps-takayama-osaka', name: 'The last of the snow', flights: 'tokyo-osaka', loose: 0.35,
    stops: [{at: 'tokyo', nights: [2, 2, 4]}, {at: 'alps', nights: [3, 3, 5]}, {at: 'takayama', nights: [2, 2, 3]}, {at: 'osaka', nights: [2, 2, 3]}]},
  {id: 'fukuoka-yufuin-kurokawa', name: 'Kyushu’s bath towns', flights: 'fukuoka-fukuoka', loose: 0.35,
    stops: [{at: 'fukuoka', nights: [2, 2, 3]}, {at: 'yufuin', nights: [2, 2, 3]}, {at: 'kurokawa', nights: [2, 2, 3]}]},
  {id: 'kyoto-yufuin-fukuoka', name: 'Old capital to hot spring valley', flights: 'osaka-fukuoka', loose: 0.45,
    stops: [{at: 'kyoto', nights: [3, 4, 6]}, {at: 'yufuin', nights: [2, 3, 3]}, {at: 'fukuoka', nights: [2, 2, 3]}]},
  {id: 'tokyo-izu-kyoto', name: 'City, Pacific cliffs, old capital', flights: 'tokyo-osaka', loose: 0.5,
    stops: [{at: 'tokyo', nights: [3, 3, 5]}, {at: 'izu', nights: [2, 3, 4]}, {at: 'kyoto', nights: [3, 4, 6]}]},
  {id: 'tokyo-izu', name: 'One city, one inn by the sea', flights: 'tokyo-tokyo', loose: 0.7,
    stops: [{at: 'tokyo', nights: [3, 4, 6]}, {at: 'izu', nights: [2, 3, 4]}]},
  {id: 'tokyo-okinawa', name: 'City, then islands', flights: 'tokyo-okinawa', loose: 0.65,
    stops: [{at: 'tokyo', nights: [3, 3, 5]}, {at: 'okinawa', nights: [3, 4, 6]}]},
  {id: 'kyoto-osaka', name: 'Kansai, slowly', flights: 'osaka-osaka', loose: 0.8,
    stops: [{at: 'kyoto', nights: [4, 5, 7]}, {at: 'osaka', nights: [2, 2, 3]}]},

  {id: 'hanoi-lanha-hoian', name: 'Old quarter, quiet bay, lantern town', flights: 'hanoi-danang', loose: 0.55,
    stops: [{at: 'hanoi', nights: [2, 2, 3]}, {at: 'lanha', nights: [1, 2, 2]}, {at: 'hoian', nights: [3, 5, 7]}]},
  {id: 'hanoi-lanha-hoian-phuquoc', name: 'North to south, ending on an island', flights: 'hanoi-hcmc', loose: 0.4,
    stops: [{at: 'hanoi', nights: [2, 2, 3]}, {at: 'lanha', nights: [1, 1, 2]}, {at: 'hoian', nights: [3, 3, 4]}, {at: 'phuquoc', nights: [3, 4, 5]}]},
  {id: 'hoian-langco-hue', name: 'The central coast, unhurried', flights: 'danang-danang', loose: 0.75,
    stops: [{at: 'hoian', nights: [3, 4, 6]}, {at: 'langco', nights: [2, 3, 4]}, {at: 'hue', nights: [2, 2, 3]}]},
  {id: 'hoian-quynhon', name: 'Lantern town and an empty coast', flights: 'danang-hcmc', loose: 0.7,
    stops: [{at: 'hoian', nights: [3, 4, 5]}, {at: 'quynhon', nights: [3, 4, 6]}]},
  {id: 'hcmc-phuquoc', name: 'A warm city, then the sea', flights: 'hcmc-hcmc', loose: 0.8,
    stops: [{at: 'hcmc', nights: [2, 2, 3]}, {at: 'phuquoc', nights: [4, 5, 7]}]},
  {id: 'hanoi-puluong-ninhbinh-lanha', name: 'Terraces, towers and a quiet bay', flights: 'hanoi-hanoi', loose: 0.35,
    stops: [{at: 'hanoi', nights: [2, 2, 3]}, {at: 'puluong', nights: [2, 3, 4]}, {at: 'ninhbinh', nights: [2, 2, 3]}, {at: 'lanha', nights: [1, 1, 2]}]},
  {id: 'hanoi-sapa-halong', name: 'High valleys and the bay', flights: 'hanoi-hanoi', loose: 0.3,
    stops: [{at: 'hanoi', nights: [2, 2, 3]}, {at: 'sapa', nights: [3, 3, 4]}, {at: 'hanoi', nights: [1, 1, 1]}, {at: 'halong', nights: [1, 1, 2]}]},
  {id: 'hcmc-dalat-nhatrang', name: 'Pine hills, then warm water', flights: 'hcmc-hcmc', loose: 0.6,
    stops: [{at: 'hcmc', nights: [2, 2, 3]}, {at: 'dalat', nights: [2, 3, 4]}, {at: 'nhatrang', nights: [3, 3, 5]}]},
  {id: 'hanoi-maichau-ninhbinh-hue', name: 'Villages and an imperial city', flights: 'hanoi-danang', loose: 0.45,
    stops: [{at: 'hanoi', nights: [2, 2, 3]}, {at: 'maichau', nights: [2, 2, 3]}, {at: 'ninhbinh', nights: [2, 2, 3]}, {at: 'hue', nights: [2, 3, 4]}]},
  {id: 'danang-hoian', name: 'Beach city and old port', flights: 'danang-danang', loose: 0.85,
    stops: [{at: 'danang', nights: [3, 3, 5]}, {at: 'hoian', nights: [3, 4, 6]}]},
  {id: 'hanoi-ninhbinh-halong', name: 'The north in a week', flights: 'hanoi-hanoi', loose: 0.5,
    stops: [{at: 'hanoi', nights: [3, 3, 4]}, {at: 'ninhbinh', nights: [2, 2, 3]}, {at: 'halong', nights: [1, 1, 2]}]}
];

// Door to door, two people, in the country's currency. `kind` is what the questionnaire asks about.
export const LEGS = {
  'tokyo>hakone': {how: 'Express train', kind: 'train', hours: 1.75, cost: 5200},
  'tokyo>kawaguchiko': {how: 'Direct train or bus', kind: 'train', hours: 2.25, cost: 8200},
  'tokyo>kanazawa': {how: 'Bullet train', kind: 'train', hours: 3, cost: 28800},
  'tokyo>alps': {how: 'Bullet train to Nagano, then a local line', kind: 'train', hours: 3, cost: 20000},
  'tokyo>izu': {how: 'Coast express', kind: 'train', hours: 2.5, cost: 12500},
  'tokyo>okinawa': {how: 'Domestic flight', kind: 'flight', hours: 5, cost: 38000},
  'hakone>kyoto': {how: 'Bus to Odawara, then the bullet train', kind: 'train', hours: 3.25, cost: 25500},
  'kawaguchiko>kyoto': {how: 'Bus to Mishima, then the bullet train', kind: 'train', hours: 4.25, cost: 27500},
  'izu>kyoto': {how: 'Coast line to Atami, then the bullet train', kind: 'train', hours: 4, cost: 29000},
  'kanazawa>takayama': {how: 'Mountain bus, past the thatched villages', kind: 'drive', hours: 2.25, cost: 8400},
  'takayama>kyoto': {how: 'River-valley express, then the bullet train', kind: 'train', hours: 3.5, cost: 21000},
  'takayama>osaka': {how: 'River-valley express, then the bullet train', kind: 'train', hours: 4.25, cost: 23000},
  'alps>takayama': {how: 'Mountain bus over the pass', kind: 'drive', hours: 4.5, cost: 11000, winding: true},
  'kyoto>osaka': {how: 'Local train', kind: 'train', hours: 0.75, cost: 1200},
  'kyoto>yufuin': {how: 'Bullet train, then the green Yufuin express', kind: 'train', hours: 5.75, cost: 42000},
  'yufuin>fukuoka': {how: 'Yufuin express', kind: 'train', hours: 2.5, cost: 10500},
  'fukuoka>yufuin': {how: 'Yufuin express', kind: 'train', hours: 2.5, cost: 10500},
  'yufuin>kurokawa': {how: 'Bus across the highlands', kind: 'drive', hours: 1.75, cost: 5000, winding: true},

  'hanoi>lanha': {how: 'Car to the harbour, then a tender', kind: 'drive', hours: 2.75, cost: 50},
  'hanoi>halong': {how: 'Car to the harbour', kind: 'drive', hours: 2.5, cost: 50},
  'hanoi>ninhbinh': {how: 'Car or train', kind: 'drive', hours: 2, cost: 35},
  'hanoi>puluong': {how: 'Private car into the hills', kind: 'drive', hours: 4, cost: 95, winding: true},
  'hanoi>maichau': {how: 'Private car into the hills', kind: 'drive', hours: 3.5, cost: 75, winding: true},
  'hanoi>sapa': {how: 'Limousine van', kind: 'drive', hours: 5.75, cost: 50, winding: true},
  'sapa>hanoi': {how: 'Limousine van', kind: 'drive', hours: 5.75, cost: 50, winding: true},
  'lanha>hoian': {how: 'Car to Hai Phong, flight to Da Nang', kind: 'flight', hours: 5.5, cost: 150},
  'hoian>phuquoc': {how: 'Flight from Da Nang', kind: 'flight', hours: 4.5, cost: 160},
  'hoian>langco': {how: 'Car over the Hai Van pass', kind: 'drive', hours: 1.75, cost: 48, winding: true},
  'langco>hue': {how: 'Car or the coast train', kind: 'drive', hours: 1.25, cost: 38},
  'hoian>quynhon': {how: 'Coast train or private car', kind: 'train', hours: 5.5, cost: 85},
  'hcmc>phuquoc': {how: 'Short flight', kind: 'flight', hours: 3.5, cost: 120},
  'hcmc>dalat': {how: 'Short flight', kind: 'flight', hours: 3.5, cost: 105},
  'dalat>nhatrang': {how: 'Car down from the highlands', kind: 'drive', hours: 3.5, cost: 70, winding: true},
  'puluong>ninhbinh': {how: 'Private car', kind: 'drive', hours: 3, cost: 80, winding: true},
  'maichau>ninhbinh': {how: 'Private car', kind: 'drive', hours: 3, cost: 75},
  'ninhbinh>lanha': {how: 'Car to the harbour, then a tender', kind: 'drive', hours: 3.25, cost: 70},
  'ninhbinh>halong': {how: 'Car to the harbour', kind: 'drive', hours: 3.5, cost: 65},
  'ninhbinh>hue': {how: 'Car back to Hanoi, then a flight', kind: 'flight', hours: 5.5, cost: 155},
  'danang>hoian': {how: 'Car along the beach road', kind: 'drive', hours: 0.75, cost: 16}
};

export const ARRIVALS = {
  tokyo: {how: 'Train in from the airport', hours: 1.25, cost: 6500},
  kyoto: {how: 'Airport express from Kansai', hours: 1.25, cost: 7300},
  fukuoka: {how: 'Ten minutes on the metro', hours: 0.25, cost: 600},
  hanoi: {how: 'Car from the airport', hours: 0.75, cost: 14},
  danang: {how: 'Ten minutes by car', hours: 0.25, cost: 6},
  hoian: {how: 'Car from Da Nang airport', hours: 0.75, cost: 16},
  hcmc: {how: 'Car from the airport', hours: 0.75, cost: 10}
};

export const DEPARTURES = {
  kyoto: {how: 'Airport express to Kansai, then home', hours: 1.25, cost: 7300},
  osaka: {how: 'Train to Kansai airport, then home', hours: 1, cost: 2900},
  fukuoka: {how: 'Ten minutes to the airport, then home', hours: 0.25, cost: 600},
  kurokawa: {how: 'Highway bus to Fukuoka airport, then home', hours: 2.75, cost: 7000},
  izu: {how: 'Coast express and airport train, then home', hours: 3.25, cost: 18000},
  okinawa: {how: 'Return the car at Naha airport, then home', hours: 1.25, cost: 1500},
  hoian: {how: 'Car to Da Nang airport, then home', hours: 0.75, cost: 16},
  hue: {how: 'Car to Da Nang airport, then home', hours: 2, cost: 55},
  lanha: {how: 'Tender and car to Hanoi airport, then home', hours: 2.75, cost: 50},
  halong: {how: 'Car to Hanoi airport, then home', hours: 2.75, cost: 50},
  quynhon: {how: 'Short flight to Ho Chi Minh City, then home', hours: 3.5, cost: 110, kind: 'flight'},
  phuquoc: {how: 'Short flight to Ho Chi Minh City, then home', hours: 3.5, cost: 120, kind: 'flight'},
  nhatrang: {how: 'Short flight to Ho Chi Minh City, then home', hours: 3.5, cost: 105, kind: 'flight'}
};

MORE_COUNTRIES.forEach(({routes, legs, arrivals, departures}) => {
  ROUTES.push(...routes);
  Object.assign(LEGS, legs);
  Object.assign(ARRIVALS, arrivals);
  Object.assign(DEPARTURES, departures);
});
