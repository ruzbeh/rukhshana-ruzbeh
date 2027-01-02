import {DESTINATIONS, COUNTRIES, OFFERED} from '../data/destinations.js?v=10';
import {LEGS, ARRIVALS, DEPARTURES} from '../data/routes.js?v=10';
import {ESTIMATES, FLIGHTS} from '../data/estimates.js?v=10';
import {hoursText} from './format.js?v=10';

export const STAY_LEVELS = [
  {id: 'comfort', label: 'Comfortable'},
  {id: 'character', label: 'Characterful'},
  {id: 'luxury', label: 'Indulgent'}
];

export const countryOf = route => DESTINATIONS[route.stops[0].at].country;
export const isOffered = route => OFFERED.includes(countryOf(route));
const toRupees = (country, amount) => amount * ESTIMATES.rupeesPer[COUNTRIES[country].currency];
const sum = numbers => numbers.reduce((total, number) => total + number, 0);

export function nightLimits(route) {
  const inFlight = FLIGHTS[route.flights].nights;
  const total = index => sum(route.stops.map(stop => stop.nights[index])) + inFlight;
  return {fewest: total(0), ideal: total(1), most: total(2)};
}

function shareNights(route, hotelNights) {
  const nights = route.stops.map(stop => stop.nights[0]);
  let left = hotelNights - sum(nights);
  while (left > 0) {
    const open = route.stops.map((stop, index) => ({index, room: stop.nights[2] - nights[index], need: (nights[index] + 1) / stop.nights[1]})).filter(({room}) => room > 0);
    if (!open.length) break;
    const next = open.reduce((best, stop) => stop.need < best.need ? stop : best);
    nights[next.index] += 1;
    left -= 1;
  }
  return nights;
}

export function weatherAt(place, window) {
  const shift = ESTIMATES.temperatureShift[place.country][window];
  const {climate} = place;
  return {high: Math.round(climate.high + shift), low: Math.round(climate.low + shift), rainyDays: climate.rainyDays, humid: climate.humid, sky: climate.sky, note: climate.note};
}

export const crowdAt = (place, window) => Math.min(1, place.crowd + (place.blossom ? {w1: 0, w2: 0, w3: 0.05, w4: 0.18}[window] : 0));

function journeysOf(route, stops) {
  const between = stops.slice(1).map((stop, index) => ({...LEGS[`${stops[index].at}>${stop.at}`], from: stops[index].at, to: stop.at}));
  const first = stops[0].at;
  const last = stops[stops.length - 1].at;
  return {
    arrive: ARRIVALS[first],
    between,
    depart: DEPARTURES[last]
  };
}

export function planRoute(route, {nights, stayLevel = 'character', window = 'w2'}) {
  const country = countryOf(route);
  const flight = FLIGHTS[route.flights];
  const shared = shareNights(route, nights - flight.nights);
  const stops = route.stops.map((stop, index) => ({at: stop.at, place: DESTINATIONS[stop.at], nights: shared[index]}));
  const hotelNights = sum(shared);
  const journeys = journeysOf(route, stops);
  return {
    route, country, window, stayLevel, stops, journeys, flight, hotelNights,
    nightsAway: hotelNights + flight.nights,
    hotelChanges: stops.length - 1,
    travelHours: sum(journeys.between.map(leg => leg.hours)) + journeys.arrive.hours + journeys.depart.hours
  };
}

const stayUplift = (place, window) => ESTIMATES.stayUpliftByWindow[place.blossom && place.country === 'japan' ? 'japanBlossom' : 'other'][window];
export const stayPerNight = (place, level, window) => toRupees(place.country, place.stays[level][1] * stayUplift(place, window));

export function costOf(plan, {activities} = {}) {
  const {country, window, stayLevel, stops, journeys, flight} = plan;
  const inRupees = amount => toRupees(country, amount);
  const stays = sum(stops.map(({place, nights, level = stayLevel}) => {
    return stayPerNight(place, level, window) * nights;
  }));
  const daily = key => sum(stops.map(({place, nights}) => inRupees(place.daily[key] * nights)));
  const legs = inRupees(sum([journeys.arrive, ...journeys.between, journeys.depart].map(leg => leg.cost)));
  const visa = ESTIMATES.visaPerPerson[country];
  const visaRupees = 2 * (visa.INR ?? visa.USD * ESTIMATES.rupeesPer.USD);
  const parts = {
    flights: (flight.range[0] + flight.range[1]) / 2,
    stays,
    transport: legs + daily('local'),
    food: daily('food'),
    activities: activities ?? daily('activities'),
    paperwork: visaRupees + 2 * ESTIMATES.insurancePerPerson.INR
  };
  parts.misc = ESTIMATES.miscShare * (parts.stays + parts.transport + parts.food + parts.activities);
  const ground = sum(Object.values(parts)) - parts.flights;
  return {
    parts,
    total: ground + parts.flights,
    low: ground * ESTIMATES.spread.low + flight.range[0],
    high: ground * ESTIMATES.spread.high + flight.range[1]
  };
}

export const COST_LABELS = {
  flights: 'International flights', stays: 'Places to stay', transport: 'Getting around', food: 'Food',
  activities: 'Things to do', paperwork: 'Visas and insurance', misc: 'Everything else'
};

const legEffort = hours => hours <= 1.5 ? 1.8 : hours <= 3 ? 2.4 : hours <= 4.5 ? 3 : 3.6;

export function effortOf(plan, freeShare) {
  const efforts = [2.2, ...plan.journeys.between.map(leg => legEffort(leg.hours)), 2];
  plan.stops.forEach(({place, nights}) => {
    const blocks = place.days.map(day => day.level);
    const usual = sum(blocks) / blocks.length;
    for (let day = 1; day < nights; day++) efforts.push(freeShare * 1.1 + (1 - freeShare) * usual);
  });
  return sum(efforts) / efforts.length;
}

export const restShareFor = profiles => {
  const wanted = profiles.map(profile => profile.freeShare ?? (profile.pace ? Math.max(0.08, 0.72 - 0.19 * profile.pace) : null)).filter(value => value !== null);
  return wanted.length ? sum(wanted) / wanted.length : 0.25;
};

const REST = {1: 'All day', 2: 'Most of the afternoon', 3: 'Late afternoon back at the hotel', 4: 'A slow evening'};

function pickBlocks(place, count, tastes, used) {
  const open = place.days.map((day, order) => ({day, order, appeal: sum(day.suits.map(id => tastes[id] || 0)) / Math.sqrt(day.suits.length)}))
    .filter(({day}) => !used.has(`${place.id}:${day.title}`));
  return open.sort((a, b) => b.appeal - a.appeal || a.order - b.order).slice(0, count).sort((a, b) => a.order - b.order).map(({day}) => day);
}

export function dayByDay(plan, {freeShare = 0.25, tastes = {}, picks = null} = {}) {
  const {stops, journeys, flight, stayLevel} = plan;
  const fullDays = stops.map(stop => stop.nights - 1);
  let freeLeft = Math.round(sum(fullDays) * freeShare);
  if (sum(fullDays) >= 4) freeLeft = Math.max(1, freeLeft);
  const freeAt = stops.map(() => 0);
  while (freeLeft > 0) {
    const open = stops.map((_, index) => ({index, filled: fullDays[index] - freeAt[index]})).filter(({filled}) => filled > 0);
    if (!open.length) break;
    const next = open.reduce((best, stop) => stop.filled > best.filled ? stop : best);
    freeAt[next.index] += 1;
    freeLeft -= 1;
  }

  const days = [];
  const used = new Set();
  const add = day => days.push({number: days.length + 1, ...day});
  if (flight.nights) add({title: 'Leave Mumbai', stay: 'On the plane', travel: flight.out, level: 1, rest: 'Sleep on board if you can', kind: 'travel'});
  for (let night = 1; night < flight.nights; night++) add({title: 'Still on the way', stay: 'On the plane', travel: 'A change of planes, and a second night in the air.', level: 1, rest: 'Sleep on board if you can', kind: 'travel'});

  stops.forEach(({place, nights, level = stayLevel}, index) => {
    const stay = `${place.name}, ${place.stays[level][0]}`;
    if (index === 0) {
      add({title: `Arrive in ${place.name}`, stay, travel: flight.nights ? journeys.arrive.how : `${flight.out} ${journeys.arrive.how}.`, afternoon: place.arrive, level: 2, rest: 'The rest of the day', kind: 'travel'});
    } else {
      const leg = journeys.between[index - 1];
      const from = stops[index - 1].place.name;
      add({title: `${from} to ${place.name}`, stay, travel: `${leg.how}, ${hoursText(leg.hours)}`, afternoon: place.arrive, level: Math.max(1, Math.min(4, Math.round(legEffort(leg.hours)))), rest: leg.hours > 4 ? 'The evening' : 'Late afternoon and evening', kind: 'travel'});
    }
    const blocks = picks ? place.days.filter(day => picks[index].includes(day.title)).slice(0, Math.max(0, nights - 1)) : pickBlocks(place, nights - 1 - freeAt[index], tastes, used);
    blocks.forEach(block => used.add(`${place.id}:${block.title}`));
    const full = [];
    const freeCount = nights - 1 - blocks.length;
    for (let slot = 0, free = 0; slot < nights - 1; slot++) {
      const freeDue = free < freeCount && (slot % 2 === 1 || blocks.length - (slot - free) <= 0);
      if (freeDue) { full.push(null); free += 1; } else full.push(blocks[slot - free]);
    }
    full.forEach(block => add(block
      ? {title: block.title, place: place.name, stay, morning: block.am, afternoon: block.pm, evening: block.eve, level: block.level, rest: REST[block.level], kind: 'full'}
      : {title: `A free day in ${place.name}`, stay, afternoon: place.free, level: 1, rest: REST[1], kind: 'free'}));
  });
  const last = stops[stops.length - 1].place;
  add({title: 'Home to Mumbai', stay: 'Home', travel: journeys.depart.how, morning: `A last breakfast in ${last.name}`, level: 2, rest: 'On the way', kind: 'travel'});
  return days;
}
