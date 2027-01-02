import {questionById} from '../data/questions.js?v=10';
import {PEOPLE_IDS} from '../data/scales.js?v=10';
import {COUNTRIES} from '../data/destinations.js?v=10';
import {buildProfile} from './profile.js?v=10';
import {rankRoutes, countryLean} from './matching.js?v=10';
import {stopNames} from './explain.js?v=10';
import {listOf, lowerFirst, nightsText, rupees} from './format.js?v=10';

const BUDGETS = questionById('budget').options.filter(option => option.limit);
const budgetStep = answers => BUDGETS.findIndex(option => option.id === answers.budget);
const sameChoice = (picked = [], wanted) => picked.length === wanted.length && wanted.every(id => picked.includes(id));
const forBoth = (answers, change) => Object.fromEntries(PEOPLE_IDS.map(person => [person, {...answers[person], ...change}]));

const budgetBend = (id, label, nextStep) => ({id, label, change({answers}) {
  const known = PEOPLE_IDS.map(person => budgetStep(answers[person])).filter(step => step >= 0);
  const step = known.length ? nextStep(known) : -1;
  if (step < 0 || step >= BUDGETS.length) return null;
  return {answers: forBoth(answers, {budget: BUDGETS[step].id}), detail: `With both of you at ${lowerFirst(BUDGETS[step].label)}`};
}});

const weatherBend = (id, label, bands, detail) => ({id, label, change({answers}) {
  if (PEOPLE_IDS.every(person => sameChoice(answers[person].temperature, bands))) return null;
  return {answers: forBoth(answers, {temperature: bands}), detail};
}});

const leanBend = (id, label, option, detail) => ({id, label, change({followUps}) {
  const already = person => followUps[person].some(({question, option: picked}) => question.kind === 'restOrSeeing' && picked === option);
  if (PEOPLE_IDS.every(already)) return null;
  return {
    followUps: Object.fromEntries(PEOPLE_IDS.map(person => [person, [...followUps[person].filter(({question}) => question.kind !== 'restOrSeeing'), {question: {kind: 'restOrSeeing'}, option}]])),
    detail
  };
}});

const placesBend = (id, label, option, settled, detail) => ({id, label, change({answers}) {
  if (PEOPLE_IDS.every(person => settled.includes(answers[person].places))) return null;
  return {answers: forBoth(answers, {places: option, paceOrPlaces: undefined}), detail};
}});

export const BENDS = [
  budgetBend('spendMore', 'A bigger budget', known => Math.max(...known) + 1),
  budgetBend('spendLess', 'A smaller budget', known => Math.min(...known) - 1),
  weatherBend('cooler', 'Only cool days', ['crisp', 'mild'], 'If you both only wanted days of 8 to 22°C'),
  weatherBend('warmer', 'Only warm days', ['warm', 'hot'], 'If you both only wanted days of 22°C and up'),
  leanBend('rest', 'More rest', 'rest', 'If you’d both miss deep rest more than seeing things'),
  leanBend('seeing', 'More seeing and doing', 'seeing', 'If you’d both miss seeing things more than rest'),
  placesBend('unpackOnce', 'Unpack only once', 'one', ['one'], 'If you both wanted one place to sleep'),
  placesBend('moreStops', 'More places', 'three', ['three', 'four'], 'If you both wanted three places to sleep')
];

// One answer changed, then the same scoring run again: what would come first?
export function bendOutcome(bend, {answers, followUps}, ranked) {
  const changed = bend.change({answers, followUps});
  if (!changed) return null;
  const profiles = PEOPLE_IDS.map(person => buildProfile(person, (changed.answers || answers)[person], (changed.followUps || followUps)[person]));
  const then = rankRoutes(profiles);
  const [first] = then;
  const now = ranked[0];
  return {
    id: bend.id, label: bend.label, detail: changed.detail, match: first,
    sameRoute: first.plan.route.id === now.plan.route.id, sameCountry: first.plan.country === now.plan.country,
    close: countryLean(then).verdict === 'even'
  };
}

export function bendText({match, sameRoute, sameCountry, close}, {nights, total} = {nights: match.plan.nightsAway, total: match.cost.total}) {
  const places = listOf(stopNames(match.plan));
  if (sameRoute) return [`Still ${places}.`, close ? 'Another country comes close, though.' : ''];
  const facts = `${nightsText(nights)}, about ${rupees(total)} for two.`;
  const title = sameCountry ? `Then ${places} would come first.` : `Then it’s ${COUNTRIES[match.plan.country].name}: ${places}.`;
  return [title, close ? `${facts} It’s close, so either would suit you.` : facts];
}
