import {EXPERIENCES, PEOPLE} from '../data/scales.js?v=10';
import {WINDOWS} from '../data/estimates.js?v=10';
import {sharedInterests, experienceStrength, stayStrength, personBand, hasSaidEnough, COMPONENT_LABELS} from './matching.js?v=10';
import {weatherAt, COST_LABELS, STAY_LEVELS} from './planner.js?v=10';
import {listOf, sentenceCase, rupeeRange, nightsText, hoursText, lowerFirst} from './format.js?v=10';

export const stopNames = plan => plan.stops.map(({place}) => place.name).filter((name, index, all) => all.indexOf(name) === index);
export const placeLine = plan => plan.stops.map(({place}) => place.name).join(' · ');
const strongestStops = (plan, id) => stopNames(plan).filter(name => plan.stops.find(({place}) => place.name === name).place.does[id] >= 0.8);

export function reasonsFor(match, profiles) {
  const {plan} = match;
  const topics = sharedInterests(profiles).filter(topic => topic.known && Math.min(...topic.levels) >= 1);
  const reasons = topics.map(topic => ({topic, strength: topic.kind === 'experiences' ? experienceStrength(plan, topic.id) : stayStrength(plan, topic.id)}))
    .filter(({strength}) => strength >= 0.7)
    .sort((a, b) => b.strength * Math.min(...b.topic.weights) - a.strength * Math.min(...a.topic.weights))
    .slice(0, 3).map(({topic}) => {
      const where = topic.kind === 'experiences' ? strongestStops(plan, topic.id) : [];
      const wanted = Math.min(...topic.levels) >= 2 ? 'you both rated this highly' : 'you both want this';
      return `${sentenceCase(topic.label)}: ${wanted}${where.length ? `, and ${listOf(where)} ${where.length === 1 ? 'does' : 'do'} it well` : ''}.`;
    });
  sharedInterests(profiles).filter(topic => topic.kind === 'experiences' && topic.known && Math.max(...topic.levels) >= 2 && Math.min(...topic.levels) === 0)
    .filter(topic => experienceStrength(plan, topic.id) >= 0.75).slice(0, 1).forEach(topic => {
      const keen = profiles[topic.levels[0] > topic.levels[1] ? 0 : 1];
      reasons.push(`${sentenceCase(topic.label)} for ${PEOPLE[keen.person].name}, and ${PEOPLE[profiles.find(profile => profile !== keen).person].name} is flexible.`);
    });
  const both = id => match.people.every(person => (person.parts.find(part => part.id === id).fit ?? 0) >= 0.85);
  if (both('pace')) reasons.push('The pace suits both of you.');
  if (both('weather')) reasons.push('The weather sits inside what you both called comfortable.');
  if (match.practical.budget >= 0.88) reasons.push(profiles.every(profile => profile.budget) ? 'The middle estimate is inside the lower of your two budgets.' : 'The middle estimate is inside the one budget you’ve given.');
  return reasons.slice(0, 5);
}

const LOW_FIT_TEXT = {
  experiences: name => `Fewer of ${name}’s favourite things to do.`,
  surroundings: name => `The surroundings are less ${name}’s kind of place.`,
  weather: (name, plan) => `The weather is outside ${name}’s comfortable range: ${weatherText(plan)}.`,
  moving: name => `More moving about than ${name} would choose.`,
  stay: name => `The places to stay miss some of what ${name} asked for.`,
  food: name => `Meals will take ${name} some planning.`
};

function paceText(match, profiles) {
  const off = profiles.filter((_, index) => (match.people[index].parts.find(part => part.id === 'pace').fit ?? 1) < 0.62)
    .map(profile => ({name: PEOPLE[profile.person].name, fuller: match.effort > profile.pace}));
  if (!off.length) return null;
  const words = fuller => fuller ? 'Fuller days' : 'Slower days';
  if (off.length === 2 && off[0].fuller === off[1].fuller) return `${words(off[0].fuller)} than you both pictured.`;
  return off.length === 2 ? `${words(off[0].fuller)} than ${off[0].name} pictured, and ${words(off[1].fuller).toLowerCase()} than ${off[1].name} did.` : `${words(off[0].fuller)} than ${off[0].name} pictured.`;
}

export function compromisesFor(match, profiles) {
  const {plan} = match;
  const found = match.people.flatMap(person => person.parts.filter(part => part.id !== 'pace' && part.fit !== null && part.fit < 0.6)
    .sort((a, b) => a.fit * b.weight - b.fit * a.weight).slice(0, 2)
    .map(part => ({id: part.id, fit: part.fit, text: LOW_FIT_TEXT[part.id](PEOPLE[person.person].name, plan)})));
  const repeated = found.filter((item, index) => found.some((other, position) => position !== index && other.id === item.id));
  const merged = [...new Set(repeated.map(item => item.id))].map(id => LOW_FIT_TEXT[id]('either of you', plan).replace('either of you’s', 'your').replace('than either of you would', 'than you’d both').replace('take either of you', 'take you both'));
  const single = found.filter(item => !repeated.includes(item)).sort((a, b) => a.fit - b.fit).map(item => item.text);
  const extra = [paceText(match, profiles)].filter(Boolean);
  match.people.forEach(({essentials}) => {
    essentials.dislikes.forEach(text => extra.push(`Includes ${text}.`));
    essentials.partly.forEach(text => extra.push(`Only partly delivers ${text}.`));
    if (essentials.hardToEatIn.length) extra.unshift(`Strict food needs are hard to meet in ${listOf(essentials.hardToEatIn)}. Agree meals with each place before you book.`);
  });
  if (match.practical.budget !== undefined && match.practical.budget < 0.8) extra.push('Costs more than the lower of your two budgets.');
  if (match.practical.nights !== undefined && match.practical.nights < 0.9) extra.push('The length isn’t quite what you both asked for.');
  if (profiles.some(profile => profile.privateBathing) && plan.stops.some(({place}) => place.demands.sharedBathing)) extra.push('Baths are often shared here. Book a room with its own, or reserve a private one.');
  if (plan.window === 'w4' && plan.stops.some(({place}) => place.blossom)) extra.push('Late March is cherry blossom time: beautiful, busier and dearer.');
  return [...new Set([...merged, ...extra, ...single])].slice(0, 5);
}

export const unmetEssentials = match => match.people.flatMap(({person, essentials}) => [
  ...essentials.unmet.map(topic => `${PEOPLE[person].name}’s must-have isn’t met: ${topic}.`),
  ...essentials.broken.map(topic => `Crosses ${PEOPLE[person].name}’s firm no: ${topic}.`)
]);

export function weatherText(plan) {
  const days = plan.stops.map(({place}) => weatherAt(place, plan.window));
  const highs = days.map(day => day.high);
  const lows = days.map(day => day.low);
  const span = values => Math.min(...values) === Math.max(...values) ? `${values[0]}` : `${Math.min(...values)} to ${Math.max(...values)}`;
  return `days of ${span(highs)}°C, nights of ${span(lows)}°C`;
}

export const mainExperiences = days => days.filter(day => day.kind === 'full').slice(0, 6).map(({title, place}) => ({title, place}));

export const travelText = plan => {
  const {between} = plan.journeys;
  if (!between.length) return `${plan.flight.out} ${plan.flight.back} One place, so no journeys in between.`;
  const longest = between.reduce((most, leg) => leg.hours > most.hours ? leg : most);
  return `${plan.flight.out} ${plan.flight.back} Longest hop in between: ${lowerFirst(longest.how)}, ${hoursText(longest.hours)}.`;
};

export function planAsText(match, days) {
  const {plan, cost} = match;
  const lines = [
    plan.route.name, placeLine(plan), '',
    `${nightsText(plan.nightsAway)} away, leaving ${WINDOWS[plan.window].label} 2027`,
    `Estimated ${rupeeRange(cost.low, cost.high)} for two from Mumbai, ${STAY_LEVELS.find(level => level.id === plan.stayLevel).label.toLowerCase()} stays`,
    `Weather: ${weatherText(plan)}`, '', 'Day by day'
  ];
  days.forEach(day => {
    lines.push(`Day ${day.number}: ${day.title}`);
    [day.travel, day.morning, day.afternoon, day.evening].filter(Boolean).forEach(text => lines.push(`  ${text}`));
    if (day.stay !== 'Home') lines.push(`  Stay: ${day.stay}`);
  });
  lines.push('', 'Estimated costs for two');
  Object.entries(cost.parts).forEach(([id, amount]) => lines.push(`  ${COST_LABELS[id]}: ₹${(Math.round(amount / 1000) * 1000).toLocaleString('en-IN')}`));
  lines.push('', 'Planning estimates, not live prices. Check before booking.');
  return lines.join('\n');
}

// Written for showing other people: no names against preferences, no budget, no one's own words.
export function profileAsText(combined, ranked) {
  const keep = combined.details.filter(({label}) => !['Budget for two', 'Leave out'].includes(label));
  return [
    'Our Little Escape', combined.title, '', ...combined.portrait.slice(0, 3), '',
    ...keep.map(({label, text}) => `${label}: ${text}`), '',
    'Routes that suit us both', ...ranked.slice(0, 3).map((match, index) => `${index + 1}. ${placeLine(match.plan)}`)
  ].join('\n');
}

export const personBands = match => match.people.map(person => ({person: person.person, name: PEOPLE[person.person].name, score: hasSaidEnough(person) ? person.score : null, band: personBand(person)}));
export {COMPONENT_LABELS, EXPERIENCES};
