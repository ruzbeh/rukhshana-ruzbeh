import {EXPERIENCES, STAY_QUALITIES, SETTINGS, PEOPLE, importanceOf} from '../data/scales.js?v=10';
import {questionById, optionsOf} from '../data/questions.js?v=10';
import {BRIDGES} from '../data/bridges.js?v=10';
import {WINDOWS} from '../data/estimates.js?v=10';
import {sharedInterests} from './matching.js?v=10';
import {listOf, rupees, sentenceCase} from './format.js?v=10';

const nameOf = profile => PEOPLE[profile.person].name;
const mean = values => values.length ? values.reduce((total, value) => total + value, 0) / values.length : null;
const known = values => values.filter(value => value !== null && value !== undefined);
const average = (profiles, read) => mean(known(profiles.map(read)));
const labelOf = (profile, id) => {
  const question = questionById(id);
  const value = profile.answers[id];
  return value ? optionsOf(question, profile.answers).find(option => option.id === value)?.label : null;
};

const FEELING_WORDS = {3: 'must have it', 2: 'would love it', 1: 'thinks it’d be nice', 0: 'is easy either way', '-1': 'isn’t interested', '-2': 'would rather avoid it'};
const feelingOf = level => FEELING_WORDS[importanceOf(level)?.enthusiasm] || 'isn’t sure';

export const STYLE_SCALES = [
  {id: 'pace', question: 'day', label: 'A good day', from: 'Slow', to: 'Full', read: profile => profile.pace === null ? null : (profile.pace - 1.4) / 2.6},
  {id: 'places', question: 'places', label: 'Places to sleep', from: 'One base', to: 'Keep moving', read: profile => profile.places === null ? null : (profile.places - 1) / 3.3},
  {id: 'planning', question: 'planning', label: 'Arranged ahead', from: 'Very little', to: 'Nearly all', read: profile => profile.planning},
  {id: 'evenings', question: 'evenings', label: 'After dinner', from: 'Quiet', to: 'Wide awake', read: profile => profile.evenings},
  {id: 'tasteFor', question: 'food', label: 'Unfamiliar food', from: 'Something I know', to: 'Order five', read: profile => profile.food},
  {id: 'stayRole', question: 'stayRole', label: 'What a hotel is for', from: 'A bed', to: 'The main event', read: profile => profile.stayRole === null ? null : (profile.stayRole - 0.4) / 1.2}
];

export function compareSides(profiles) {
  const rows = (kind, source) => Object.keys(source).map(id => ({
    id, label: source[id].label,
    values: profiles.map(profile => profile[kind][id].known ? profile[kind][id].enthusiasm : null),
    words: profiles.map(profile => importanceOf(profile[kind][id].level)?.label || 'Not answered')
  }));
  return {
    experiences: rows('experiences', EXPERIENCES),
    stay: rows('stay', STAY_QUALITIES),
    style: STYLE_SCALES.map(({id, question, label, from, to, read}) => ({
      id, label, from, to,
      positions: profiles.map(profile => { const at = read(profile); return at === null ? null : Math.min(1, Math.max(0, at)); }),
      words: profiles.map(profile => labelOf(profile, question) || 'Not answered')
    }))
  };
}

const overlap = (first, second) => first.filter(value => second.includes(value));
const bandsMeet = ([a, b]) => a.temperatures.some(([low, high]) => b.temperatures.some(([from, to]) => low < to && from < high));

export function agreements(profiles) {
  const shared = sharedInterests(profiles).filter(topic => topic.known && Math.min(...topic.levels) >= 1 && Math.max(...topic.levels) >= 2)
    .map(topic => ({...topic, strength: Math.min(...topic.levels) + Math.max(...topic.levels) / 10}))
    .sort((a, b) => b.strength - a.strength || Math.min(...b.weights) - Math.min(...a.weights));
  const places = overlap(profiles[0].settings, profiles[1].settings).map(id => SETTINGS[id].short);
  const style = STYLE_SCALES.map(scale => ({scale, at: profiles.map(scale.read)}))
    .filter(({at}) => at.every(value => value !== null) && Math.abs(at[0] - at[1]) <= 0.15)
    .map(({scale}) => ({label: scale.label, words: labelOf(profiles[0], scale.question)}));
  return {shared, places, style};
}

export const complements = profiles => sharedInterests(profiles).filter(topic => topic.known && Math.max(...topic.levels) >= 2 && Math.min(...topic.levels) === 0)
  .map(topic => {
    const keen = topic.levels[0] > topic.levels[1] ? 0 : 1;
    return {...topic, text: `${nameOf(profiles[keen])} ${topic.levels[keen] === 3 ? 'can’t do without' : 'would love'} ${topic.label}, and ${nameOf(profiles[1 - keen])} is flexible.`};
  });

export function differences(profiles) {
  const [a, b] = profiles;
  const found = sharedInterests(profiles).filter(topic => topic.known && Math.min(...topic.levels) < 0 && Math.abs(topic.levels[0] - topic.levels[1]) >= 3)
    .map(topic => ({
      id: topic.id, title: sentenceCase(topic.label),
      text: `${nameOf(a)} ${feelingOf(a[topic.kind][topic.id].level)}. ${nameOf(b)} ${feelingOf(b[topic.kind][topic.id].level)}.`,
      bridge: BRIDGES[topic.id]
    }));
  STYLE_SCALES.forEach(scale => {
    const at = profiles.map(scale.read);
    if (at.some(value => value === null) || Math.abs(at[0] - at[1]) < 0.4) return;
    found.push({id: scale.id, title: scale.label, text: `${nameOf(a)}: “${labelOf(a, scale.question)}”. ${nameOf(b)}: “${labelOf(b, scale.question)}”.`, bridge: BRIDGES[scale.id]});
  });
  if (a.temperatures.length && b.temperatures.length && !bandsMeet(profiles)) {
    found.push({id: 'temperature', title: 'Weather', text: 'You’re comfortable at different temperatures, with no overlap between you.', bridge: BRIDGES.temperature});
  }
  if (a.budget && b.budget && Math.max(a.budget.limit, b.budget.limit) >= 1.5 * Math.min(a.budget.limit, b.budget.limit)) {
    found.push({id: 'budget', title: 'Budget', text: `You have different totals in mind: up to ${rupees(Math.min(a.budget.limit, b.budget.limit))} and up to ${rupees(Math.max(a.budget.limit, b.budget.limit))}.`, bridge: BRIDGES.budget});
  }
  if (a.nights.length && b.nights.length && !overlap(a.nights, b.nights).length) {
    found.push({id: 'nights', title: 'How long', text: `${nameOf(a)} pictured ${Math.min(...a.nights)} to ${Math.max(...a.nights)} nights. ${nameOf(b)} pictured ${Math.min(...b.nights)} to ${Math.max(...b.nights)}.`, bridge: BRIDGES.nights});
  }
  if (a.windows.length && b.windows.length && !overlap(a.windows, b.windows).length) {
    found.push({id: 'dates', title: 'When to leave', text: 'The weeks you each picked don’t meet yet.', bridge: BRIDGES.dates});
  }
  return found;
}

const FEWEST_TO_COMPARE = 4;
export const canCompare = profiles => sharedInterests(profiles).filter(({known}) => known).length + STYLE_SCALES.filter(({read}) => profiles.every(profile => read(profile) !== null)).length >= FEWEST_TO_COMPARE;

export const essentials = profiles => profiles.map(profile => ({
  person: profile.person, name: nameOf(profile),
  musts: [
    ...Object.entries(profile.experiences).filter(([, {level}]) => level === 'must').map(([id]) => EXPERIENCES[id].short),
    ...Object.entries(profile.stay).filter(([, {level}]) => level === 'must').map(([id]) => STAY_QUALITIES[id].short),
    ...profile.settingsMust.map(id => id === 'sea' && profile.seaKind === 'swim' ? 'a sea to swim in' : SETTINGS[id].short)
  ],
  never: [...profile.avoids.filter(({firm}) => firm).map(({label}) => label), ...(profile.budget?.firm ? [`going over ${rupees(profile.budget.limit)}`] : [])],
  rather: profile.avoids.filter(({firm}) => !firm).map(({label}) => label),
  worries: profile.worries.map(({label}) => label),
  ownWords: profile.words
}));

export function unknowns(profiles) {
  const found = [];
  profiles.forEach(profile => {
    const unsure = [
      ...Object.keys(EXPERIENCES).filter(id => !profile.experiences[id].known).map(id => EXPERIENCES[id].short),
      ...Object.keys(STAY_QUALITIES).filter(id => !profile.stay[id].known).map(id => STAY_QUALITIES[id].short)
    ];
    if (unsure.length) found.push(`${nameOf(profile)} hasn’t settled on ${unsure.length > 4 ? `${listOf(unsure.slice(0, 3))}, and ${unsure.length - 3} more` : listOf(unsure)}.`);
    const open = [
      [!profile.budget, 'the budget'], [!profile.windows.length, 'the dates'], [!profile.nights.length, 'how long to be away'],
      [!profile.temperatures.length && !profile.temperatureNeutral, 'the weather they’d like'], [profile.pace === null, 'the pace']
    ].filter(([isOpen]) => isOpen).map(([, topic]) => topic);
    if (open.length) found.push(`${nameOf(profile)} left ${listOf(open)} open.`);
    profile.contradictions.forEach(text => found.push(`Worth asking ${nameOf(profile)}: ${text}.`));
  });
  return found;
}

const PACES = [
  {upTo: 2, word: 'Unhurried', day: 'a late breakfast, one small plan at most, and a long dinner', text: 'Slow. One small thing a day at most.'},
  {upTo: 2.7, word: 'Gentle', day: 'one good thing, then the rest of the day left open', text: 'Gentle. One good thing a day, the rest left open.'},
  {upTo: 3.2, word: 'Easy-paced', day: 'mornings out, then afternoons with nowhere to be', text: 'Balanced. Full mornings, easy afternoons.'},
  {upTo: 9, word: 'Full of days out', day: 'out for most of the day, and happily tired by night', text: 'Active. Out most of the day, rest at night.'}
];

const PACE_OPEN = {word: 'Still taking shape', day: null, text: 'Still open'};

function warmthText(profiles) {
  const chosen = profiles.filter(profile => profile.temperatures.length).map(profile => profile.temperatures);
  if (!chosen.length) return null;
  const degrees = [];
  for (let degree = -5; degree < 35; degree++) if (chosen.every(bands => bands.some(([low, high]) => degree >= low && degree < high))) degrees.push(degree);
  return degrees.length ? `days of ${Math.min(...degrees)} to ${Math.max(...degrees) + 1}°C` : null;
}

const agreedOrAll = (first, second) => overlap(first, second).length ? overlap(first, second) : [...new Set([...first, ...second])];

export function combinedProfile(profiles) {
  const [a, b] = profiles;
  const paceValue = average(profiles, profile => profile.pace);
  const pace = paceValue === null ? PACE_OPEN : PACES.find(({upTo}) => paceValue < upTo);
  const free = average(profiles, profile => profile.freeShare);
  const {shared, places} = agreements(profiles);
  const favourites = shared.filter(topic => topic.kind === 'experiences');
  const stays = shared.filter(topic => topic.kind === 'stay').map(topic => topic.label);
  const settings = (places.length ? places : [...new Set([...a.settings, ...b.settings])].map(id => SETTINGS[id].short)).slice(0, 3);
  const evening = average(profiles, profile => profile.evenings);
  const luxury = average(profiles, profile => profile.stay.luxury.enthusiasm);
  const role = average(profiles, profile => profile.stayRole);
  const stops = average(profiles, profile => profile.places);
  const nights = a.nights.length && b.nights.length ? overlap(a.nights, b.nights) : [...a.nights, ...b.nights];
  const windows = a.windows.length && b.windows.length ? agreedOrAll(a.windows, b.windows) : [...a.windows, ...b.windows];
  const budgets = profiles.map(profile => profile.budget).filter(Boolean);
  const limit = budgets.length ? Math.min(...budgets.map(budget => budget.limit)) : null;
  const stretch = budgets.length ? Math.min(...budgets.map(budget => budget.stretch)) : 0;
  const hardJourneys = ['drive', 'train', 'flight', 'overnight'].filter(kind => Math.min(...profiles.map(profile => profile.journeys[kind] ?? 1)) <= 0.45)
    .map(kind => ({drive: 'long drives', train: 'long train rides', flight: 'extra flights', overnight: 'nights on a boat or train'})[kind]);
  const spoilers = overlap(a.answers.spoil || [], b.answers.spoil || []).filter(id => !['nothing', 'unsure'].includes(id))
    .map(id => questionById('spoil').options.find(option => option.id === id).label.toLowerCase());
  const avoids = [...new Set(profiles.flatMap(profile => profile.avoids.map(({label}) => label)))];
  const quiet = evening === null ? null : evening < 0.35 ? 'quiet evenings' : evening < 0.65 ? 'a little life in the streets after dinner' : 'somewhere still awake at night';
  const warmth = warmthText(profiles);

  const title = `${pace.word}${favourites.length ? `, ${listOf(favourites.slice(0, 2).map(topic => EXPERIENCES[topic.id].portrait))}` : ', with room to find out'}.`;
  const portrait = [
    `${pace.day ? `A good day on this trip looks like ${pace.day}.` : 'You haven’t settled on what a good day looks like yet.'}${free !== null ? ` You’d leave about ${Math.max(1, Math.round(free * 10))} of every ten days completely empty.` : ''}`,
    favourites.length ? `What you both come back to is ${listOf(favourites.slice(0, 3).map(topic => topic.label))}${settings.length ? `, somewhere close to ${listOf(settings, places.length ? 'and' : 'or')}` : ''}.` : 'Your answers don’t share an obvious favourite yet, which is useful to know this early.',
    role === null ? (quiet ? `After dinner, you’d like ${quiet}.` : '')
      : [role >= 1.1 ? 'Where you stay is part of the trip' : role >= 0.9 ? 'Where you stay matters, without being the point' : 'Where you stay matters less than what’s outside the door', stays.length ? `, with ${listOf(stays.slice(0, 2))} high on both lists` : '', quiet ? `, and you’d like ${quiet}` : '', '.'].join(''),
    spoilers.length ? `The surest way to spoil it for both of you: ${listOf(spoilers)}.` : ''
  ].filter(Boolean);

  const details = [
    ['Pace', `${pace.text}`],
    ['Surroundings', [settings.length ? listOf(settings, places.length ? 'and' : 'or') : null, listOf([warmth, quiet])].filter(Boolean).map(sentenceCase).join('. ') || 'Still open'],
    ['What you’d do', sentenceCase(listOf(favourites.slice(0, 5).map(topic => topic.label))) || 'No shared favourites yet'],
    ['Where you’d stay', sentenceCase(listOf(stays.slice(0, 4))) || 'No shared must-haves'],
    ['Level of luxury', luxury === null ? 'Still open' : luxury >= 1.8 ? 'High. You’d both notice the difference' : luxury >= 0.8 ? 'A treat for some nights, simple for others' : 'Comfortable is enough'],
    ['Moving around', `${stops === null ? 'Open on how many stops' : `About ${Math.max(1, Math.round(stops))} ${Math.round(stops) <= 1 ? 'place' : 'places'} to sleep`}${hardJourneys.length ? `. Keep ${listOf(hardJourneys)} to a minimum` : ''}`],
    ['Length', nights.length ? `${Math.min(...nights)} to ${Math.max(...nights)} nights` : a.nights.length && b.nights.length ? 'No overlap yet' : 'Still open'],
    ['When', windows.length === 4 ? 'Any time in March' : windows.length ? `Leaving ${listOf([...new Set(windows)].sort().map(id => WINDOWS[id].short), 'or')}` : 'Still open'],
    ['Budget for two', limit ? `Comfortable up to ${rupees(limit)}${stretch >= 0.1 ? ', with a little room for something exceptional' : ''}` : 'Still open'],
    ['Leave out', sentenceCase(listOf(avoids.slice(0, 5))) || 'Nothing ruled out']
  ].map(([label, text]) => ({label, text}));
  return {title, portrait, details, favourites, settings, limit};
}
