import {ROUTES} from '../data/routes.js?v=3';
import {EXPERIENCES, STAY_QUALITIES, SETTINGS} from '../data/scales.js?v=3';
import {planRoute, costOf, effortOf, restShareFor, nightLimits, weatherAt, crowdAt, countryOf, STAY_LEVELS} from './planner.js?v=3';

/*
 * How a route is judged, in order:
 *   1. essentials: unmet must-haves and broken firm limits. Fewer always ranks higher.
 *   2. the couple score below, which leans on whichever partner the route suits less.
 * Scores describe fit with the answers given. They are not a chance of enjoying the trip.
 */
export const COUPLE_WEIGHTS = {lower: 0.45, average: 0.15, shared: 0.2, complementary: 0.05, practical: 0.15};
export const PERSON_WEIGHTS = {experiences: 28, pace: 13, surroundings: 15, weather: 17, moving: 11, stay: 10, food: 6};
const TYPICAL = 0.62;
const LOWEST_FIT = 0.12;
const BLOSSOM_LIFT = {nature: 0.15, scenic: 0.12, unique: 0.12};
const MET = 0.65;
const PARTLY_MET = 0.45;
const PARTIAL_COST = 3;
const STRICT_FOOD_EMPHASIS = 2.5;
const OVER_BUDGET_COST = 130;
const MOST_OVER_BUDGET_COST = 40;
const CLOSE_CALL = 4;

export const BANDS = [
  {id: 'strong', from: 80, label: 'Strong fit'},
  {id: 'good', from: 67, label: 'Good fit'},
  {id: 'partial', from: 52, label: 'Partial fit'},
  {id: 'weak', from: 0, label: 'Weak fit'}
];
export const bandOf = score => BANDS.find(band => score >= band.from);
const TOO_EARLY = {id: 'early', label: 'Too early'};
const ENOUGH_COVERAGE = 0.35;
export const hasSaidEnough = ({coverage}) => coverage >= ENOUGH_COVERAGE;
export const personBand = person => hasSaidEnough(person) ? bandOf(person.score) : TOO_EARLY;
export const coupleBand = match => match.people.every(hasSaidEnough) ? bandOf(match.score) : TOO_EARLY;

const clamp = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value));
const sum = numbers => numbers.reduce((total, number) => total + number, 0);
const weighted = pairs => {
  const total = sum(pairs.map(([, weight]) => weight));
  return total ? sum(pairs.map(([value, weight]) => value * weight)) / total : null;
};
// A geometric mean: one part that fits badly pulls the whole down more than an average would let it.
const balanced = pairs => Math.exp(weighted(pairs.map(([value, weight]) => [Math.log(clamp(value, LOWEST_FIT)), weight])));
const spreadOut = fit => clamp((fit - 0.35) / 0.58);
const overNights = (plan, read) => weighted(plan.stops.map(stop => [read(stop.place, stop), stop.nights]));
const best = (plan, read) => Math.max(...plan.stops.map(stop => read(stop.place, stop)));

const strengthOf = (plan, read) => 0.6 * best(plan, read) + 0.4 * overNights(plan, read);
const inBlossom = (place, plan) => Boolean(place.blossom) && plan.window === 'w4';
export const experienceStrength = (plan, id) => strengthOf(plan, place => clamp(place.does[id] + (inBlossom(place, plan) ? BLOSSOM_LIFT[id] || 0 : 0)));
export const settingStrength = (plan, id) => strengthOf(plan, place => place.setting[id] || 0);
const swimStrength = plan => Math.max(...plan.stops.map(stop => stop.nights >= 2 ? stop.place.swim : stop.place.swim * 0.6));

const STAY_LIFT = {
  luxury: {comfort: 0.3, character: 0.65, luxury: 1},
  privacy: {comfort: 0.4, character: 0.7, luxury: 0.95},
  view: {comfort: 0.55, character: 0.85, luxury: 1},
  character: {comfort: 0.45, character: 1, luxury: 0.8},
  fullService: {comfort: 0.45, character: 0.3, luxury: 1},
  pool: {comfort: 0.5, character: 0.8, luxury: 1}
};
export function stayStrength(plan, id) {
  const lift = STAY_LIFT[id][plan.stayLevel];
  if (id === 'luxury' || id === 'privacy') return lift;
  const quality = id === 'fullService' ? 'resort' : id;
  return lift * strengthOf(plan, place => place.stayBest[quality]);
}

const prepared = new WeakMap();
function factsOf(plan) {
  if (!prepared.has(plan)) {
    prepared.set(plan, {
      experiences: Object.fromEntries(Object.keys(EXPERIENCES).map(id => [id, experienceStrength(plan, id)])),
      settings: Object.fromEntries(Object.keys(SETTINGS).map(id => [id, settingStrength(plan, id)])),
      stay: Object.fromEntries(Object.keys(STAY_QUALITIES).map(id => [id, stayStrength(plan, id)])),
      swim: swimStrength(plan),
      evening: overNights(plan, place => place.evening),
      crowd: overNights(plan, place => crowdAt(place, plan.window)),
      weather: plan.stops.map(({place, nights}) => ({...weatherAt(place, plan.window), nights})),
      cost: costOf(plan)
    });
  }
  return prepared.get(plan);
}
export const costFor = plan => factsOf(plan).cost;

function preferenceFit(preferences, strengths, source) {
  const pairs = [];
  Object.entries(preferences).forEach(([id, {weight, enthusiasm}]) => {
    if (!weight) return;
    const strength = strengths[id];
    if (enthusiasm !== null && enthusiasm < 0) {
      const unavoidable = source[id].skippable ? 0.25 : 0.8;
      pairs.push([1 - strength * unavoidable, weight]);
    } else pairs.push([strength, weight]);
  });
  return weighted(pairs);
}

const kindsFit = (plan, wanted) => wanted.length ? sum(wanted.map(kind => plan.stops.some(({place}) => place.kinds.includes(kind)) ? 1 : 0)) / wanted.length : null;

function experiencesFit(profile, plan, facts) {
  const base = preferenceFit(profile.experiences, facts.experiences, EXPERIENCES);
  if (base === null) return null;
  return weighted([[base, 5], ...[profile.adventureKinds, profile.wellnessKinds].map(kinds => kindsFit(plan, kinds)).filter(fit => fit !== null).map(fit => [fit, 1.5])]);
}

function paceFit(profile, plan, freeShare) {
  if (!profile.pace) return null;
  const gap = effortOf(plan, freeShare) - profile.pace;
  return clamp(1 - Math.abs(gap) * (gap > 0 ? 0.5 : 0.4));
}

function surroundingsFit(profile, facts) {
  const pairs = [];
  if (profile.settings.length) {
    const strengths = profile.settings.map(id => facts.settings[id]).sort((a, b) => b - a);
    pairs.push([0.6 * strengths[0] + 0.4 * sum(strengths) / strengths.length, 3]);
  } else if (profile.settingsNeutral) pairs.push([0.75, 1]);
  if (profile.seaKind === 'swim' || profile.seaKind === 'both') pairs.push([facts.swim, profile.seaKind === 'swim' ? 2 : 1]);
  if (profile.evenings !== null) pairs.push([1 - Math.abs(facts.evening - profile.evenings) * 1.1, 1.5]);
  const crowdEase = profile.conditions.crowds;
  if (crowdEase !== undefined || profile.crowdPenalty) {
    const ease = clamp((crowdEase ?? 0.6) - profile.crowdPenalty);
    pairs.push([1 - facts.crowd * (1 - ease), 1.5]);
  }
  return weighted(pairs);
}

const degreesOutside = (temperature, bands) => Math.min(...bands.map(([low, high]) => temperature < low ? low - temperature : temperature > high ? temperature - high : 0));

const WEATHER_LOADS = {
  coldEvenings: day => clamp((8 - day.low) / 8),
  heat: day => clamp((day.high - 29) / 5),
  humidity: day => clamp((day.humid - 0.4) / 0.45) * clamp((day.high - 18) / 8),
  rain: day => clamp((day.rainyDays - 4) / 12),
  mist: day => ({clear: 0, mixed: 0.35, misty: 1})[day.sky]
};
function weatherFit(profile, facts) {
  const pairs = [];
  facts.weather.forEach(day => {
    if (profile.temperatures.length) pairs.push([clamp(1 - degreesOutside(day.high, profile.temperatures) / 9), 3 * day.nights]);
    else if (profile.temperatureNeutral) pairs.push([0.9, day.nights]);
    Object.entries(WEATHER_LOADS).forEach(([id, load]) => {
      const ease = profile.conditions[id];
      if (ease !== undefined) pairs.push([1 - load(day) * (1 - ease), 0.8 * day.nights]);
    });
  });
  return weighted(pairs);
}

const journeyKinds = plan => {
  const legs = [...plan.journeys.between, {kind: 'none', ...plan.journeys.depart}];
  return {
    drive: legs.some(leg => leg.kind === 'drive' && leg.hours >= 4),
    train: legs.some(leg => leg.kind === 'train' && leg.hours >= 3),
    flight: legs.some(leg => leg.kind === 'flight'),
    overnight: plan.stops.some(({place}) => place.demands.overnight)
  };
};
function movingFit(profile, plan) {
  const pairs = [];
  if (profile.places) {
    const extra = plan.stops.length - profile.places;
    pairs.push([clamp(1 - (extra > 0 ? 0.32 * extra : 0.16 * -extra)), 3]);
  } else if (profile.placesNeutral) pairs.push([0.85, 1]);
  const kinds = journeyKinds(plan);
  const comfort = Object.entries(kinds).filter(([kind, present]) => present && profile.journeys[kind] !== undefined).map(([kind]) => profile.journeys[kind]);
  if (comfort.length) pairs.push([0.6 * Math.min(...comfort) + 0.4 * sum(comfort) / comfort.length, 2]);
  else if (Object.keys(profile.journeys).length) pairs.push([0.95, 1.5]);
  if (profile.planning !== null) pairs.push([1 - Math.max(0, 0.6 - profile.planning) * (1 - plan.route.loose), 0.7]);
  return weighted(pairs);
}

const isStrictEater = profile => profile.dietStrict === 1 && profile.needs.length > 0;

function foodFit(profile, plan) {
  const pairs = [];
  const unfamiliar = overNights(plan, place => place.unfamiliar);
  if (profile.food !== null) pairs.push([1 - unfamiliar * (1 - profile.food) * 0.9, 1]);
  profile.needs.forEach(need => {
    const ease = overNights(plan, place => place.diet[need]);
    pairs.push([1 - (1 - ease) * (0.4 + 0.6 * profile.dietStrict), 1 + profile.dietStrict]);
  });
  return weighted(pairs);
}

const AVOID_CHECKS = {
  overnight: plan => plan.stops.some(({place}) => place.demands.overnight),
  boats: plan => plan.stops.some(({place}) => place.demands.boats),
  winding: plan => plan.journeys.between.some(leg => leg.winding && leg.hours >= 2),
  steep: plan => plan.stops.some(({place}) => place.demands.steep >= 0.7),
  sharedBathing: () => false,
  freezing: (plan, facts) => facts.weather.some(day => day.low <= 0),
  scorching: (plan, facts) => facts.weather.some(day => day.high >= 33),
  packed: plan => plan.stops.some(({place}) => crowdAt(place, plan.window) >= 0.85),
  oneNighters: plan => plan.stops.some(({nights}) => nights === 1)
};

function essentialsOf(profile, plan, facts) {
  const unmet = [];
  const partly = [];
  const judge = (strength, topic) => {
    if (strength < PARTLY_MET) unmet.push(topic);
    else if (strength < MET) partly.push(topic);
  };
  Object.entries(profile.experiences).filter(([, {level}]) => level === 'must').forEach(([id]) => judge(facts.experiences[id], EXPERIENCES[id].short));
  Object.entries(profile.stay).filter(([, {level}]) => level === 'must').forEach(([id]) => judge(facts.stay[id], STAY_QUALITIES[id].short));
  profile.settingsMust.forEach(id => {
    if (id === 'sea' && profile.seaKind === 'swim') judge(facts.swim, 'a sea warm enough to swim in');
    else judge(best(plan, place => place.setting[id] || 0), SETTINGS[id].short);
  });

  const broken = [];
  const dislikes = [];
  profile.avoids.forEach(({id, label, firm}) => {
    if (AVOID_CHECKS[id](plan, facts)) (firm ? broken : dislikes).push(label);
  });
  Object.entries(profile.experiences).filter(([id, {level}]) => level === 'avoid' && !EXPERIENCES[id].skippable && overNights(plan, place => place.does[id]) >= 0.75)
    .forEach(([id]) => dislikes.push(`a lot of ${EXPERIENCES[id].short}`));
  if (profile.budget?.firm && facts.cost.total > profile.budget.limit * 1.02) broken.push('a firm budget limit');
  const hardToEatIn = isStrictEater(profile) ? [...new Set(plan.stops.filter(({place}) => profile.needs.some(need => place.diet[need] < 0.45)).map(({place}) => place.name))] : [];
  return {unmet, partly, broken, dislikes, hardToEatIn};
}

export const COMPONENT_LABELS = {
  experiences: 'What you’d do', pace: 'Pace', surroundings: 'Surroundings', weather: 'March weather',
  moving: 'Getting around', stay: 'Where you’d stay', food: 'Food'
};

export function matchPerson(profile, plan, freeShare) {
  const facts = factsOf(plan);
  const fits = {
    experiences: experiencesFit(profile, plan, facts),
    pace: paceFit(profile, plan, freeShare),
    surroundings: surroundingsFit(profile, facts),
    weather: weatherFit(profile, facts),
    moving: movingFit(profile, plan),
    stay: preferenceFit(profile.stay, facts.stay, STAY_QUALITIES),
    food: foodFit(profile, plan)
  };
  const parts = Object.entries(fits).map(([id, fit]) => ({
    id, fit, label: COMPONENT_LABELS[id],
    weight: PERSON_WEIGHTS[id] * (profile.emphasis[id] || 1) * (id === 'stay' ? profile.stayRole ?? 1 : 1) * (id === 'food' && isStrictEater(profile) ? STRICT_FOOD_EMPHASIS : 1)
  }));
  const known = parts.filter(part => part.fit !== null);
  const coverage = sum(known.map(part => part.weight)) / sum(parts.map(part => part.weight));
  const raw = known.length ? spreadOut(balanced(known.map(part => [part.fit, part.weight]))) : TYPICAL;
  const settled = raw * (0.5 + 0.5 * coverage) + TYPICAL * (0.5 - 0.5 * coverage);
  return {person: profile.person, score: 100 * settled, coverage, parts, essentials: essentialsOf(profile, plan, facts)};
}

export function sharedInterests(profiles) {
  const [a, b] = profiles;
  const gather = (kind, source) => Object.keys(source).map(id => {
    const first = a[kind][id];
    const second = b[kind][id];
    return {kind, id, label: source[id].short, known: first.known && second.known, levels: [first.enthusiasm, second.enthusiasm], weights: [first.weight, second.weight]};
  });
  return [...gather('experiences', EXPERIENCES), ...gather('stay', STAY_QUALITIES)];
}
const bothKeen = topic => topic.known && Math.min(...topic.levels) >= 1;
const oneKeenOneEasy = topic => topic.known && Math.max(...topic.levels) >= 2 && Math.min(...topic.levels) === 0;

function budgetFit(profiles, cost, plan) {
  const fits = profiles.filter(profile => profile.budget).map(({budget, emphasis, spendOn}) => {
    const comfortable = budget.limit;
    const ceiling = comfortable * (1 + budget.stretch);
    const eased = spendOn.includes('stay') && plan.stayLevel === 'luxury' ? 0.05 : 0;
    const thrift = spendOn.includes('save') ? 0.3 : 0.12;
    if (cost.total <= comfortable) return 1 - thrift * clamp((cost.total / comfortable - 0.5) / 0.5);
    if (cost.total <= ceiling) return 0.8 + eased - 0.3 * (cost.total - comfortable) / (ceiling - comfortable);
    return clamp(0.5 - 1.6 * (emphasis.budget || 1) * (cost.total / ceiling - 1));
  });
  return fits.length ? Math.min(...fits) : null;
}
const overshootOf = (profiles, cost) => Math.max(0, ...profiles.filter(profile => profile.budget).map(({budget}) => cost.total / (budget.limit * (1 + budget.stretch)) - 1));
const nightsFit = (profiles, plan) => {
  const fits = profiles.filter(profile => profile.nights.length).map(({nights}) => clamp(1 - 0.22 * Math.min(...nights.map(count => Math.abs(count - plan.nightsAway)))));
  return fits.length ? Math.min(...fits) : null;
};
const datesFit = (profiles, plan) => {
  const fits = profiles.filter(profile => profile.windows.length).map(({windows}) => windows.includes(plan.window) ? 1 : 0.35);
  return fits.length ? Math.min(...fits) : null;
};
const skyFit = facts => weighted(facts.weather.map(day => [1 - 0.5 * clamp(day.rainyDays / 18) - (day.sky === 'misty' ? 0.2 : 0), day.nights]));
const easeOfTravel = plan => clamp(1 - plan.travelHours / (plan.nightsAway * 3.2));

export function matchCouple(profiles, plan, freeShare = restShareFor(profiles)) {
  const facts = factsOf(plan);
  const people = profiles.map(profile => matchPerson(profile, plan, freeShare));
  const topics = sharedInterests(profiles);
  const strength = topic => facts[topic.kind][topic.id];
  const shared = weighted(topics.filter(bothKeen).map(topic => [strength(topic), Math.min(...topic.weights)]));
  const complementary = weighted(topics.filter(oneKeenOneEasy).map(topic => [strength(topic), Math.max(...topic.weights)]));
  const practicalParts = [
    ['budget', budgetFit(profiles, facts.cost, plan), 5], ['nights', nightsFit(profiles, plan), 2.5], ['dates', datesFit(profiles, plan), 1.5],
    ['length', clamp(1 - 0.08 * Math.abs(plan.nightsAway - nightLimits(plan.route).ideal)), 1.5], ['travel', easeOfTravel(plan), 1.5], ['sky', skyFit(facts), 1.5]
  ].filter(([, fit]) => fit !== null);
  const practical = weighted(practicalParts.map(([, fit, weight]) => [fit, weight]));
  const scores = people.map(match => match.score / 100);
  const lower = Math.min(...scores);
  const pieces = [
    [lower, COUPLE_WEIGHTS.lower], [sum(scores) / scores.length, COUPLE_WEIGHTS.average], [practical, COUPLE_WEIGHTS.practical],
    ...(shared === null ? [] : [[shared, COUPLE_WEIGHTS.shared]]),
    ...(complementary === null ? [] : [[complementary, COUPLE_WEIGHTS.complementary]])
  ];
  const partial = sum(people.map(({essentials}) => essentials.partly.length + essentials.dislikes.length + essentials.hardToEatIn.length));
  const missed = sum(people.map(({essentials}) => essentials.unmet.length + essentials.broken.length));
  return {
    plan, people, shared, complementary, cost: facts.cost, missed, partial, freeShare, effort: effortOf(plan, freeShare),
    practical: Object.fromEntries(practicalParts.map(([id, fit]) => [id, fit])),
    score: clamp(100 * weighted(pieces) - PARTIAL_COST * Math.min(5, partial) - Math.min(MOST_OVER_BUDGET_COST, OVER_BUDGET_COST * overshootOf(profiles, facts.cost)), 0, 100)
  };
}

export const compareMatches = (a, b) => a.missed - b.missed || b.score - a.score;

function candidateNights(route, profiles) {
  const {fewest, ideal, most} = nightLimits(route);
  const wanted = profiles.filter(profile => profile.nights.length).map(profile => profile.nights);
  const inRange = nights => nights.filter(count => count >= fewest && count <= most);
  const agreed = wanted.length === 2 ? wanted[0].filter(count => wanted[1].includes(count)) : wanted[0] || [];
  const options = inRange(agreed).length ? inRange(agreed) : inRange(wanted.flat());
  if (!options.length) return wanted.length ? [Math.min(...wanted.flat()) > most ? most : fewest] : [ideal];
  const middle = options.reduce((closest, count) => Math.abs(count - ideal) < Math.abs(closest - ideal) ? count : closest);
  return [...new Set([Math.min(...options), middle, Math.max(...options)])];
}

function candidateWindows(profiles) {
  const wanted = profiles.filter(profile => profile.windows.length).map(profile => profile.windows);
  if (!wanted.length) return ['w1', 'w2', 'w3', 'w4'];
  const agreed = wanted.length === 2 ? wanted[0].filter(window => wanted[1].includes(window)) : wanted[0];
  return agreed.length ? agreed : [...new Set(wanted.flat())];
}

const planCache = new Map();
function cachedPlan(route, choice) {
  const key = `${route.id}|${choice.nights}|${choice.stayLevel}|${choice.window}`;
  if (!planCache.has(key)) planCache.set(key, planRoute(route, choice));
  return planCache.get(key);
}

export function bestVersion(route, profiles, fixed = {}) {
  const freeShare = restShareFor(profiles);
  const nights = fixed.nights ? [fixed.nights] : candidateNights(route, profiles);
  const windows = fixed.window ? [fixed.window] : candidateWindows(profiles);
  const levels = fixed.stayLevel ? [fixed.stayLevel] : STAY_LEVELS.map(level => level.id);
  let winner = null;
  nights.forEach(count => windows.forEach(window => levels.forEach(stayLevel => {
    const match = matchCouple(profiles, cachedPlan(route, {nights: count, window, stayLevel}), freeShare);
    if (!winner || compareMatches(match, winner) < 0) winner = match;
  })));
  return winner;
}

export const rankRoutes = (profiles, fixedByRoute = {}) => ROUTES.map(route => bestVersion(route, profiles, fixedByRoute[route.id])).sort(compareMatches);

// The five to show. If one country fills all five, the other's best route takes the last place, provided it breaks no more essentials.
export function topFive(ranked) {
  const five = ranked.slice(0, 5);
  const countries = new Set(five.map(match => match.plan.country));
  if (countries.size > 1) return five;
  const other = ranked.slice(5).find(match => !countries.has(match.plan.country));
  return other && other.missed <= five[4].missed ? [...five.slice(0, 4), {...other, includedForBreadth: true}] : five;
}

export function countryLean(ranked) {
  const bestOf = country => ranked.find(match => countryOf(match.plan.route) === country);
  const [japan, vietnam] = [bestOf('japan'), bestOf('vietnam')];
  const [first, second] = compareMatches(japan, vietnam) <= 0 ? [japan, vietnam] : [vietnam, japan];
  const gap = first.score - second.score;
  const quiet = first.people.filter(person => !hasSaidEnough(person)).map(({person}) => person);
  if (quiet.length) return {lead: first, other: second, gap, verdict: 'early', quiet};
  if (first.missed !== second.missed) return {lead: first, other: second, gap, verdict: 'essentials'};
  return {lead: first, other: second, gap, verdict: gap < CLOSE_CALL ? 'even' : gap < 9 ? 'lean' : 'clear'};
}
export const isCloseCall = ranked => ranked.length > 1 && ranked[0].missed === ranked[1].missed && ranked[0].score - ranked[1].score < CLOSE_CALL;
