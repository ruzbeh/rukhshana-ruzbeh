import {DESTINATIONS} from '../data/destinations.js?v=10';
import {ROUTES} from '../data/routes.js?v=10';
import {WINDOWS} from '../data/estimates.js?v=10';
import {STAY_LEVELS, planRoute, costOf, dayByDay, nightLimits} from './planner.js?v=10';
import {placeLine} from './explain.js?v=10';
import {rupees, rupeeRange, sentenceCase, nightsText, dateText, spanText, shortDateText, inOurVoice} from './format.js?v=10';

const TRIP_YEAR = 2027;
const MARCH = 2;
const PLANNED_DAY_SHARE = 1.6;
const sum = numbers => numbers.reduce((total, number) => total + number, 0);
const routeOf = id => ROUTES.find(route => route.id === id);

export const tastesOf = profiles => Object.fromEntries(Object.keys(profiles[0].experiences)
  .map(id => [id, profiles.reduce((sum, profile) => sum + Math.max(0, profile.experiences[id].enthusiasm || 0), 0)]));

export const leaveDays = window => {
  const [first, last] = WINDOWS[window].label.match(/\d+/g).map(Number);
  return {first, last};
};
export const FIRST_LEAVE_DAY = Math.min(...Object.keys(WINDOWS).map(id => leaveDays(id).first));
export const LAST_LEAVE_DAY = Math.max(...Object.keys(WINDOWS).map(id => leaveDays(id).last));
// Every dated note for the country that falls between the day you leave and the day you're home.
export const datedNotes = (country, leave, nightsAway) => Object.keys(WINDOWS)
  .filter(id => leaveDays(id).first <= leave + nightsAway && leaveDays(id).last >= leave)
  .map(id => WINDOWS[id].note[country]).filter(Boolean);
export const windowOf = day => Object.keys(WINDOWS).find(id => day >= leaveDays(id).first && day <= leaveDays(id).last) || null;
export const dateOf = (trip, daysIn) => new Date(Date.UTC(TRIP_YEAR, MARCH, trip.leave + daysIn));

const daysByStop = (plan, days) => {
  let cursor = plan.flight.nights;
  return plan.stops.map(({nights}) => {
    const here = days.slice(cursor, cursor + nights);
    cursor += nights;
    return here;
  });
};

export function suggestedTrip(match, tastes = {}) {
  const {plan, freeShare} = match;
  const byStop = daysByStop(plan, dayByDay(plan, {freeShare, tastes}));
  return {
    route: plan.route.id, leave: leaveDays(plan.window).first,
    stops: plan.stops.map(({nights}, index) => ({nights, level: plan.stayLevel, picks: byStop[index].filter(day => day.kind === 'full').map(day => day.title)}))
  };
}

export const nightRange = (trip, index) => {
  const [fewest, , most] = routeOf(trip.route).stops[index].nights;
  return {fewest, most};
};
const dayTitles = (trip, index) => DESTINATIONS[routeOf(trip.route).stops[index].at].days.map(day => day.title);
const roomFor = stop => Math.max(0, stop.nights - 1);
const changeStop = (trip, index, change) => ({...trip, stops: trip.stops.map((stop, position) => position === index ? change(stop) : stop)});

export function withNights(trip, index, nights) {
  const {fewest, most} = nightRange(trip, index);
  const kept = Math.min(most, Math.max(fewest, nights));
  return changeStop(trip, index, stop => ({...stop, nights: kept, picks: stop.picks.slice(0, Math.max(0, kept - 1))}));
}
export const withLevel = (trip, index, level) => STAY_LEVELS.some(({id}) => id === level) ? changeStop(trip, index, stop => ({...stop, level})) : trip;
export const withLeave = (trip, day) => windowOf(day) ? {...trip, leave: day} : trip;
export function withPick(trip, index, title, wanted) {
  const titles = dayTitles(trip, index);
  if (!titles.includes(title)) return trip;
  return changeStop(trip, index, stop => {
    const picked = wanted ? [...new Set([...stop.picks, title])] : stop.picks.filter(other => other !== title);
    return picked.length > roomFor(stop) ? stop : {...stop, picks: titles.filter(known => picked.includes(known))};
  });
}

// What a phone kept from an earlier visit can be out of date or damaged, so only what still fits the route is used.
export function restoredTrip(kept, suggested) {
  const route = routeOf(suggested.route);
  if (!kept || kept.route !== route.id || !Array.isArray(kept.stops) || kept.stops.length !== route.stops.length) return suggested;
  const stops = route.stops.map((stop, index) => {
    const saved = kept.stops[index] || {};
    const [fewest, , most] = stop.nights;
    const nights = Number.isInteger(saved.nights) ? Math.min(most, Math.max(fewest, saved.nights)) : suggested.stops[index].nights;
    const level = STAY_LEVELS.some(({id}) => id === saved.level) ? saved.level : suggested.stops[index].level;
    const wanted = Array.isArray(saved.picks) ? saved.picks : suggested.stops[index].picks;
    return {nights, level, picks: DESTINATIONS[stop.at].days.map(day => day.title).filter(title => wanted.includes(title)).slice(0, Math.max(0, nights - 1))};
  });
  return {route: route.id, leave: Number.isInteger(kept.leave) && windowOf(kept.leave) ? kept.leave : suggested.leave, stops};
}

export const sameTrip = (first, second) => JSON.stringify(first) === JSON.stringify(second);

export function tripPlan(trip) {
  const route = routeOf(trip.route);
  const base = planRoute(route, {nights: nightLimits(route).ideal, stayLevel: trip.stops[0].level, window: windowOf(trip.leave)});
  const stops = base.stops.map((stop, index) => ({...stop, nights: trip.stops[index].nights, level: trip.stops[index].level}));
  const hotelNights = sum(stops.map(stop => stop.nights));
  return {...base, stops, hotelNights, nightsAway: hotelNights + base.flight.nights};
}

/*
 * The planner prices things to do per night. Here a planned day costs money and an empty one doesn't,
 * scaled so the suggested trip comes to exactly the planner's figure.
 */
export function dayPrices(suggested) {
  const plan = tripPlan(suggested);
  const usual = costOf(plan).parts.activities;
  const rates = plan.stops.map(({place}) => place.daily.activities);
  const nightly = sum(plan.stops.map(({nights}, index) => rates[index] * nights));
  const planned = sum(suggested.stops.map((stop, index) => stop.picks.length * rates[index]));
  if (planned) return {fixed: 0, perDay: rates.map(rate => usual * rate / planned)};
  return {fixed: usual, perDay: rates.map(rate => nightly ? usual * rate / nightly * PLANNED_DAY_SHARE : 0)};
}

export function tripCost(trip, suggested) {
  const {fixed, perDay} = dayPrices(suggested);
  return costOf(tripPlan(trip), {activities: fixed + sum(trip.stops.map((stop, index) => stop.picks.length * perDay[index]))});
}

export function tripDays(trip) {
  const plan = tripPlan(trip);
  const days = dayByDay(plan, {picks: trip.stops.map(stop => stop.picks)}).map((day, index) => ({...day, date: dateOf(trip, index)}));
  const byStop = daysByStop(plan, days);
  return days.map(day => {
    const stop = byStop.findIndex(here => here.includes(day));
    return {...day, stop: stop < 0 ? null : stop};
  });
}

export function tripStops(trip) {
  const plan = tripPlan(trip);
  const days = tripDays(trip);
  let cursor = plan.flight.nights;
  return plan.stops.map((stop, index) => {
    const from = days[cursor].date;
    cursor += stop.nights;
    const open = dayTitles(trip, index);
    return {
      ...stop, index, from, to: days[cursor].date, picks: trip.stops[index].picks, room: roomFor(stop) - trip.stops[index].picks.length,
      ideas: stop.place.days.filter(day => open.includes(day.title)), ...nightRange(trip, index)
    };
  });
}

export function tripAsText(trip, suggested) {
  const [plan, stops, days, cost] = [tripPlan(trip), tripStops(trip), tripDays(trip), tripCost(trip, suggested)];
  const dayLines = index => days.filter(day => day.stop === index && day.kind !== 'travel').map(day => `  Day ${day.number}, ${shortDateText(day.date)}: ${inOurVoice(day.title)}`);
  return [
    `Our little escape: ${placeLine(plan)}`,
    `${dateText(days[0].date)} to ${dateText(days.at(-1).date)}, ${nightsText(plan.nightsAway)} away`,
    '',
    ...stops.flatMap(({place, nights, level, from, to, index}) => [`${place.name}, ${nightsText(nights)} (${spanText(from, to)})`, `  ${sentenceCase(inOurVoice(place.stays[level][0]))}`, ...dayLines(index)]),
    '',
    `About ${rupees(cost.total)} for two, everything included. Likely range ${rupeeRange(cost.low, cost.high)}.`
  ].join('\n');
}
