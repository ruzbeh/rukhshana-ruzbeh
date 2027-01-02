import {EXPERIENCES, STAY_QUALITIES, SETTINGS} from './scales.js?v=10';

const rowsFrom = (source, ids) => ids.map(id => ({id, label: source[id].label}));
const has = (answers, id, ...options) => {
  const value = answers[id];
  return Array.isArray(value) ? options.some(option => value.includes(option)) : options.includes(value);
};
const rated = (answers, id, row, ...levels) => levels.includes((answers[id] || {})[row]);
const NOTHING_SAID = /^((again|honestly|sorry|no)\s+)*(i\s+|i\s?[’']?m\s+|i\s+am\s+)?(really\s+|still\s+)?(do\s?n[o’']?t\s+know|dunno|idk|not\s+sure|unsure|no\s+idea|ca\s?n[’']?t\s+(say|think(\s+of\s+(anything|any|one))?)|nothing(\s+comes\s+to\s+mind)?|none|nil|no|nope|nah|not\s+really|not\s+yet|na|n\s?a)(\s+(yet|really|much|at\s+all|in\s+particular|thanks|sorry|tbh|honestly))*$/;
export const saysSomething = words => {
  const plain = String(words || '').toLowerCase().replace(/[^\p{L}\p{N}’'\s]/gu, ' ').replace(/\s+/g, ' ').trim();
  return plain !== '' && !NOTHING_SAID.test(plain);
};

export const SECTIONS = [
  {id: 'feeling', label: 'The feeling'},
  {id: 'doing', label: 'What you’d do'},
  {id: 'around', label: 'What’s around you'},
  {id: 'moving', label: 'How you’d travel'},
  {id: 'staying', label: 'Where you’d stay'},
  {id: 'eating', label: 'At the table'},
  {id: 'practical', label: 'The practical part'},
  {id: 'you', label: 'Just you'}
];

/*
 * type: single | multi | rate | text
 * signals: nudges the engine adds to a preference when that option is picked
 * value: the position the option stands for on the scale its question measures
 * alone: picking this option clears the others
 * showIf: a follow-up, asked only when an earlier answer leaves something open
 * followUp, continues: shown under the number of the question before it
 */
export const QUESTIONS = [
  {
    id: 'story', section: 'feeling', type: 'multi', max: 3,
    ask: 'Years from now, you’re telling a friend about this trip. What do you hope the story is about?',
    hint: 'Pick up to three.',
    review: 'The story you’d tell',
    options: [
      {id: 'switchedOff', label: 'How completely we switched off', signals: {pace: -0.4, wellness: 0.6, together: 0.4}},
      {id: 'different', label: 'Being somewhere unlike anywhere we’d been', signals: {unique: 1, culture: 0.4}},
      {id: 'meals', label: 'The things we ate', signals: {food: 1}},
      {id: 'landscapes', label: 'The landscapes we woke up to', signals: {nature: 1, view: 0.6}},
      {id: 'firstTime', label: 'Something we did for the first time', signals: {adventure: 0.6, unique: 0.7}},
      {id: 'stumbled', label: 'What we stumbled on with no plan', signals: {neighbourhoods: 1}},
      {id: 'lookedAfter', label: 'A place that looked after us beautifully', signals: {luxury: 0.8, wellness: 0.4}},
      {id: 'people', label: 'How people live there, and what we learnt', signals: {culture: 1, neighbourhoods: 0.4}},
      {id: 'eachOther', label: 'Having so much time for each other', signals: {together: 1, privacy: 0.6}},
      {id: 'unsure', label: 'I don’t know yet', alone: true}
    ]
  },
  {
    id: 'feeling', section: 'feeling', type: 'multi', max: 3,
    ask: 'How would you like to feel while you’re away, and in the week after you’re back?',
    hint: 'Pick up to three.',
    review: 'How you’d like to feel',
    options: [
      {id: 'rested', label: 'Properly rested', signals: {pace: -0.5, wellness: 0.4}},
      {id: 'energised', label: 'Full of energy', signals: {pace: 0.3, outdoors: 0.5}},
      {id: 'inspired', label: 'Curious and full of ideas', signals: {culture: 0.6, neighbourhoods: 0.4}},
      {id: 'close', label: 'Closer to each other', signals: {together: 0.8}},
      {id: 'spoilt', label: 'A bit spoilt', signals: {luxury: 0.8}},
      {id: 'free', label: 'Free of any timetable', signals: {pace: -0.2, freeTime: 0.1}},
      {id: 'awed', label: 'A little awestruck', signals: {nature: 0.5, unique: 0.6}},
      {id: 'unsure', label: 'Not sure', alone: true}
    ]
  },
  {
    id: 'day', section: 'feeling', type: 'single',
    ask: 'Picture one good day of it. Which sounds closest?',
    review: 'A good day',
    options: [
      {id: 'slow', label: 'Slow from start to finish', detail: 'Late breakfast, a walk or a swim, a long dinner', value: 1.7},
      {id: 'oneThing', label: 'One lovely thing, then the day is ours', value: 2.2},
      {id: 'morningOut', label: 'A full morning out, an easy afternoon', value: 2.8},
      {id: 'fullDay', label: 'Out most of the day, happily tired by night', value: 3.6},
      {id: 'mix', label: 'A mix: some full days, some empty ones', value: 2.6},
      {id: 'depends', label: 'Depends where we are', value: null},
      {id: 'unsure', label: 'Not sure', value: null}
    ]
  },
  {
    id: 'emptyDays', section: 'feeling', type: 'single', followUp: true,
    showIf: answers => has(answers, 'day', 'mix', 'depends', 'unsure') || has(answers, 'feeling', 'free'),
    ask: 'Say you had ten days. How many would you leave completely empty?',
    review: 'Days left empty, out of ten',
    options: [
      {id: 'none', label: 'None or one', value: 0.06},
      {id: 'few', label: 'Two or three', value: 0.25},
      {id: 'half', label: 'Four or five', value: 0.45},
      {id: 'most', label: 'More than half', value: 0.6},
      {id: 'unsure', label: 'I’d see how we feel', value: null}
    ]
  },
  {
    id: 'planning', section: 'feeling', type: 'single',
    ask: 'How much would you want arranged before you leave home?',
    review: 'How much to arrange ahead',
    options: [
      {id: 'all', label: 'Nearly everything, so there’s nothing to think about', value: 1},
      {id: 'big', label: 'The big things booked, the rest open', value: 0.65},
      {id: 'rough', label: 'A rough idea, and we decide each morning', value: 0.35},
      {id: 'none', label: 'Somewhere to sleep, and that’s it', value: 0.05},
      {id: 'depends', label: 'Depends on the place', value: null},
      {id: 'flexible', label: 'No strong preference', value: null, neutral: true}
    ]
  },
  {
    id: 'spoil', section: 'feeling', type: 'multi', max: 4,
    ask: 'And what would quietly spoil it for you?',
    hint: 'Pick up to four.',
    review: 'What would spoil it',
    options: [
      {id: 'rushed', label: 'Feeling rushed', emphasis: {pace: 1.4}, signals: {pace: -0.2}},
      {id: 'packing', label: 'Always packing and moving on', emphasis: {moving: 1.5}},
      {id: 'weather', label: 'The weather', emphasis: {weather: 1.5}},
      {id: 'crowds', label: 'Crowds and queues', emphasis: {surroundings: 1.4}, crowdPenalty: 0.25},
      {id: 'bored', label: 'Not enough to do', emphasis: {pace: 1.2}, signals: {pace: 0.3}},
      {id: 'anywhere', label: 'Feeling we could have been anywhere', signals: {unique: 0.8, culture: 0.4}},
      {id: 'food', label: 'Struggling to find food I enjoy', emphasis: {food: 1.8}},
      {id: 'hotel', label: 'A disappointing hotel', emphasis: {stay: 1.5}},
      {id: 'money', label: 'Worrying about what it cost', emphasis: {budget: 1.4}},
      {id: 'privacy', label: 'Hardly any time alone together', signals: {together: 0.7, privacy: 0.7}},
      {id: 'nothing', label: 'Not much bothers me', alone: true},
      {id: 'unsure', label: 'Not sure', alone: true}
    ]
  },
  {
    id: 'experiences', section: 'doing', type: 'rate', scale: 'importance',
    ask: 'How does each of these sound, for this trip?',
    hint: 'Go with your first thought. Leave any you’d rather not judge.',
    review: 'Things to do',
    rows: rowsFrom(EXPERIENCES, ['neighbourhoods', 'culture', 'food', 'nature', 'shopping', 'scenic'])
  },
  {
    id: 'moreExperiences', section: 'doing', type: 'rate', scale: 'importance', continues: true,
    ask: 'A few more. How do these sound?',
    review: 'More things to do',
    rows: rowsFrom(EXPERIENCES, ['outdoors', 'adventure', 'wellness', 'together', 'unique', 'nightlife'])
  },
  {
    id: 'adventureKind', section: 'doing', type: 'multi', followUp: true,
    showIf: answers => rated(answers, 'moreExperiences', 'adventure', 'must', 'love', 'nice'),
    ask: 'When you say something that raises your pulse, what comes to mind?',
    hint: 'Pick any.',
    review: 'Kind of adventure',
    options: [
      {id: 'water', label: 'In or under the water', place: 'waterSport'},
      {id: 'hike', label: 'A proper hike', place: 'hiking'},
      {id: 'snow', label: 'Snow', place: 'snow'},
      {id: 'caves', label: 'Caves, canyons or cliffs', place: 'caves'},
      {id: 'wheels', label: 'A road trip or a motorbike', place: 'roadTrip'},
      {id: 'open', label: 'Open to ideas', alone: true}
    ]
  },
  {
    id: 'wellnessKind', section: 'doing', type: 'multi', followUp: true,
    showIf: answers => rated(answers, 'moreExperiences', 'wellness', 'must', 'love', 'nice', 'unsure'),
    ask: 'What does being looked after look like for you?',
    hint: 'Pick any.',
    review: 'Kind of wellness',
    options: [
      {id: 'massage', label: 'Massages and treatments', place: 'massage'},
      {id: 'soak', label: 'A long soak in hot water', place: 'hotSpring'},
      {id: 'privateOnly', label: 'Only somewhere private, never shared', privateBathing: true},
      {id: 'quiet', label: 'Just quiet, and nobody needing me', signals: {together: 0.3}},
      {id: 'unsure', label: 'Not sure', alone: true}
    ]
  },
  {
    id: 'settings', section: 'around', type: 'multi',
    ask: 'Where do you feel most at ease?',
    hint: 'Pick as many as are true.',
    review: 'Where you feel at ease',
    options: [
      ...Object.entries(SETTINGS).map(([id, {label}]) => ({id, label})),
      {id: 'mix', label: 'I like moving between them', alone: false, neutral: true},
      {id: 'flexible', label: 'No strong preference', alone: true, neutral: true},
      {id: 'unsure', label: 'Not sure', alone: true}
    ]
  },
  {
    id: 'settingsMust', section: 'around', type: 'multi', followUp: true,
    showIf: answers => Object.keys(SETTINGS).some(id => has(answers, 'settings', id)),
    ask: 'Would the trip feel incomplete without any of these?',
    hint: 'Pick only what you’d truly miss.',
    review: 'Settings you’d truly miss',
    optionsFrom: answers => [
      ...Object.entries(SETTINGS).filter(([id]) => has(answers, 'settings', id)).map(([id, {label}]) => ({id, label})),
      {id: 'none', label: 'No, I’d be fine either way', alone: true}
    ]
  },
  {
    id: 'seaKind', section: 'around', type: 'single', followUp: true,
    showIf: answers => has(answers, 'settings', 'sea'),
    ask: 'By the sea: to be in it, or to be near it?',
    review: 'What the sea is for',
    options: [
      {id: 'swim', label: 'In it. I want to swim'},
      {id: 'near', label: 'Near it is enough: the air, the sound, a walk'},
      {id: 'both', label: 'Both would be lovely'},
      {id: 'unsure', label: 'Not sure'}
    ]
  },
  {
    id: 'evenings', section: 'around', type: 'single',
    ask: 'You step outside after dinner. What would you like to find?',
    review: 'After dinner',
    options: [
      {id: 'silence', label: 'Almost nothing. Dark sky, quiet', value: 0.05},
      {id: 'soft', label: 'A few lights and a slow walk', value: 0.3},
      {id: 'street', label: 'Street life, but not too late', value: 0.6},
      {id: 'awake', label: 'A place that’s still wide awake', value: 0.95},
      {id: 'mix', label: 'A bit of each on different nights', value: null, neutral: true},
      {id: 'flexible', label: 'No strong preference', value: null, neutral: true}
    ]
  },
  {
    id: 'temperature', section: 'around', type: 'multi',
    ask: 'Daytime temperatures you’d happily walk around in?',
    hint: 'Pick every one that works.',
    review: 'Comfortable temperatures',
    options: [
      {id: 'cold', label: 'Under 8°C', detail: 'Proper winter clothes', range: [-5, 8]},
      {id: 'crisp', label: '8 to 15°C', detail: 'Coat and scarf', range: [8, 15]},
      {id: 'mild', label: '15 to 22°C', detail: 'A light jacket', range: [15, 22]},
      {id: 'warm', label: '22 to 28°C', detail: 'Short sleeves', range: [22, 28]},
      {id: 'hot', label: '28 to 34°C', detail: 'Shade and cold drinks', range: [28, 35]},
      {id: 'any', label: 'I don’t mind', alone: true, neutral: true},
      {id: 'unsure', label: 'Not sure', alone: true}
    ]
  },
  {
    id: 'conditions', section: 'around', type: 'rate', scale: 'comfort', continues: true,
    ask: 'And if the days turned out like this?',
    review: 'Weather and crowds',
    rows: [
      {id: 'coldEvenings', label: 'Cold evenings, near freezing'},
      {id: 'heat', label: 'Strong midday heat'},
      {id: 'humidity', label: 'Humid, sticky air'},
      {id: 'rain', label: 'A couple of rainy days'},
      {id: 'mist', label: 'Grey, misty skies'},
      {id: 'crowds', label: 'Popular sights full of people'}
    ]
  },
  {
    id: 'places', section: 'moving', type: 'single',
    ask: 'In about ten days, how many different places would you like to sleep in?',
    review: 'Places to sleep',
    options: [
      {id: 'one', label: 'One. Unpack once', value: 1},
      {id: 'two', label: 'Two', value: 2},
      {id: 'three', label: 'Three', value: 3},
      {id: 'four', label: 'Four or more, I like to keep moving', value: 4.3},
      {id: 'depends', label: 'Whatever suits the route', value: null, neutral: true},
      {id: 'unsure', label: 'Not sure', value: null}
    ]
  },
  {
    id: 'paceOrPlaces', section: 'moving', type: 'single', followUp: true,
    showIf: answers => has(answers, 'day', 'slow', 'oneThing') && has(answers, 'places', 'three', 'four'),
    ask: 'You like slow days, and also seeing several places. If something had to give?',
    review: 'Slow days or more places',
    options: [
      {id: 'fewer', label: 'Fewer places, and keep the days slow'},
      {id: 'fuller', label: 'More places, and I’ll take fuller days'},
      {id: 'longer', label: 'Neither. I’d rather be away longer'},
      {id: 'unsure', label: 'Not sure'}
    ]
  },
  {
    id: 'journeys', section: 'moving', type: 'rate', scale: 'comfort',
    ask: 'Getting from place to place: how do you feel about these?',
    review: 'Getting around',
    rows: [
      {id: 'drive', label: 'A drive of four hours or more'},
      {id: 'train', label: 'A train ride of three hours or more'},
      {id: 'flight', label: 'A short flight in the middle of the trip'},
      {id: 'overnight', label: 'A night on a boat or a train'},
      {id: 'early', label: 'An alarm before six for something special'}
    ]
  },
  {
    id: 'stayRole', section: 'staying', type: 'single',
    ask: 'What is a hotel for, on a trip like this?',
    review: 'What the hotel is for',
    options: [
      {id: 'sleep', label: 'Sleeping. We’ll be out all day', value: 0.4},
      {id: 'base', label: 'A comfortable base to come back to', value: 0.8},
      {id: 'part', label: 'Part of the trip itself', value: 1.2},
      {id: 'event', label: 'For a few nights, the main event', value: 1.6},
      {id: 'depends', label: 'Depends on the place', value: null},
      {id: 'unsure', label: 'Not sure', value: null}
    ]
  },
  {
    id: 'stay', section: 'staying', type: 'rate', scale: 'importance',
    ask: 'Where you stay: how much do these matter?',
    review: 'What matters in a hotel',
    rows: rowsFrom(STAY_QUALITIES, ['luxury', 'privacy', 'view', 'character', 'fullService', 'pool'])
  },
  {
    id: 'food', section: 'eating', type: 'single',
    ask: 'A menu you can’t read and dishes you don’t recognise. What happens next?',
    review: 'Unfamiliar food',
    options: [
      {id: 'everything', label: 'Order five and find out', value: 1},
      {id: 'most', label: 'Try most things, within reason', value: 0.75},
      {id: 'someFamiliar', label: 'Enjoy it, if something familiar is nearby', value: 0.4},
      {id: 'familiar', label: 'Look for somewhere I know I’ll like', value: 0.1},
      {id: 'depends', label: 'Depends on the day', value: 0.55}
    ]
  },
  {
    id: 'diet', section: 'eating', type: 'multi',
    ask: 'Anything you don’t eat?',
    hint: 'Pick all that apply.',
    review: 'What you don’t eat',
    options: [
      {id: 'nothing', label: 'I eat everything', alone: true},
      {id: 'vegetarian', label: 'Vegetarian', need: 'vegetarian'},
      {id: 'vegan', label: 'Vegan', need: 'vegan'},
      {id: 'jain', label: 'Jain', need: 'vegan'},
      {id: 'noBeef', label: 'No beef', need: 'noRedMeat'},
      {id: 'noPork', label: 'No pork', need: 'noRedMeat'},
      {id: 'noSeafood', label: 'No fish or seafood', need: 'noSeafood'},
      {id: 'noRaw', label: 'No raw fish or raw egg', need: 'noRaw'},
      {id: 'allergy', label: 'An allergy', need: 'allergy'}
    ]
  },
  {
    id: 'dietStrict', section: 'eating', type: 'single', followUp: true,
    showIf: answers => (answers.diet || []).some(id => id !== 'nothing'),
    ask: 'When you’re travelling, how strict is that?',
    review: 'How strict',
    options: [
      {id: 'strict', label: 'Completely. Stock and sauces count too', value: 1},
      {id: 'mostly', label: 'I avoid it, but won’t ask about the stock', value: 0.6},
      {id: 'relaxed', label: 'I relax a little when I’m away', value: 0.25}
    ]
  },
  {
    id: 'dietNote', section: 'eating', type: 'text', followUp: true, optional: true, limit: 300,
    showIf: answers => has(answers, 'diet', 'allergy'),
    ask: 'What are you allergic to, and how serious is it?',
    review: 'Allergy details',
    placeholder: 'So we plan meals around it'
  },
  {
    id: 'dates', section: 'practical', type: 'multi',
    ask: 'When in March 2027 could you leave?',
    hint: 'Pick every window that works.',
    review: 'When you could leave',
    options: [
      {id: 'w1', label: '1 to 7 March', window: 'w1'},
      {id: 'w2', label: '8 to 14 March', window: 'w2'},
      {id: 'w3', label: '15 to 21 March', window: 'w3'},
      {id: 'w4', label: '22 to 31 March', window: 'w4'},
      {id: 'any', label: 'Any of them', alone: true, neutral: true},
      {id: 'unsure', label: 'Not sure yet', alone: true}
    ]
  },
  {
    id: 'nights', section: 'practical', type: 'multi',
    ask: 'How many nights away from home feels right?',
    hint: 'Pick every length that works, flights included.',
    review: 'Nights away',
    options: [
      {id: 'n5', label: '5 to 7 nights', range: [5, 7]},
      {id: 'n8', label: '8 or 9 nights', range: [8, 9]},
      {id: 'n10', label: '10 to 12 nights', range: [10, 12]},
      {id: 'n13', label: '13 to 15 nights', range: [13, 15]},
      {id: 'n16', label: '16 nights or more', range: [16, 18]},
      {id: 'unsure', label: 'Not sure', alone: true}
    ]
  },
  {
    id: 'budget', section: 'practical', type: 'single',
    ask: 'For both of you, everything included, what total feels comfortable?',
    hint: 'Flights, hotels, food, visas, the lot.',
    review: 'Comfortable total',
    options: [
      {id: 'b3', label: 'Up to ₹3 lakh', limit: 300000},
      {id: 'b45', label: '₹3 to 4.5 lakh', limit: 450000},
      {id: 'b6', label: '₹4.5 to 6 lakh', limit: 600000},
      {id: 'b8', label: '₹6 to 8 lakh', limit: 800000},
      {id: 'b10', label: '₹8 to 10 lakh', limit: 1000000},
      {id: 'b15', label: '₹10 to 15 lakh', limit: 1500000},
      {id: 'bMore', label: 'More than ₹15 lakh', limit: 2500000},
      {id: 'unsure', label: 'Not sure. I’d rather talk it over', limit: null}
    ]
  },
  {
    id: 'budgetFirm', section: 'practical', type: 'single', followUp: true,
    showIf: answers => Boolean(answers.budget) && answers.budget !== 'unsure',
    ask: 'And if something exceptional cost more than that?',
    review: 'If it cost more',
    options: [
      {id: 'firm', label: 'That number is the limit', stretch: 0},
      {id: 'little', label: 'I’d stretch a little', stretch: 0.12},
      {id: 'lot', label: 'For the right thing, I’d stretch a lot', stretch: 0.35},
      {id: 'unsure', label: 'Not sure', stretch: 0.06}
    ]
  },
  {
    id: 'spendOn', section: 'practical', type: 'multi', max: 3,
    ask: 'If there were a little extra to spend, where should it go?',
    hint: 'Pick up to three.',
    review: 'Where extra money should go',
    options: [
      {id: 'stay', label: 'Somewhere special to stay', signals: {luxury: 0.7, view: 0.3}, emphasis: {stay: 1.2}},
      {id: 'experience', label: 'One unforgettable experience', signals: {unique: 0.8}},
      {id: 'food', label: 'Better meals', signals: {food: 0.6}},
      {id: 'flights', label: 'More comfortable flights'},
      {id: 'days', label: 'More days away'},
      {id: 'guide', label: 'A private guide or car'},
      {id: 'shopping', label: 'Things to bring home', signals: {shopping: 0.7}},
      {id: 'save', label: 'Nowhere. I’d keep it', alone: true},
      {id: 'unsure', label: 'Not sure', alone: true}
    ]
  },
  {
    id: 'avoid', section: 'you', type: 'multi',
    ask: 'Is there anything you’d really rather not do?',
    hint: 'Pick any that apply.',
    review: 'Rather not',
    options: [
      {id: 'overnight', label: 'Sleep on a boat or a train', short: 'a night on a boat or train'},
      {id: 'boats', label: 'Boats of any kind', short: 'boats'},
      {id: 'winding', label: 'Long, winding mountain roads', short: 'long winding roads'},
      {id: 'steep', label: 'A lot of steps or steep walking', short: 'a lot of steps or steep walking'},
      {id: 'sharedBathing', label: 'Bathing with strangers', short: 'shared bathing'},
      {id: 'freezing', label: 'Be properly cold', short: 'being properly cold'},
      {id: 'scorching', label: 'Be out in fierce heat', short: 'fierce heat'},
      {id: 'packed', label: 'Stand in packed crowds', short: 'packed crowds'},
      {id: 'oneNighters', label: 'Move hotel after a single night', short: 'single-night stops'},
      {id: 'nothing', label: 'Nothing comes to mind', alone: true}
    ]
  },
  {
    id: 'avoidFirm', section: 'you', type: 'multi', followUp: true,
    showIf: answers => (answers.avoid || []).some(id => id !== 'nothing'),
    ask: 'Are any of those a firm no?',
    hint: 'A firm no rules a plan out. The rest just count against it.',
    review: 'Firm no',
    optionsFrom: answers => [
      ...QUESTIONS.find(question => question.id === 'avoid').options.filter(option => option.id !== 'nothing' && has(answers, 'avoid', option.id)),
      {id: 'none', label: 'None. I could live with them', alone: true}
    ]
  },
  {
    id: 'worries', section: 'you', type: 'multi',
    ask: 'Does anything about the travelling itself worry you?',
    hint: 'Pick any that apply.',
    review: 'Travel worries',
    options: [
      {id: 'language', label: 'Getting by without the language', short: 'getting by without the language'},
      {id: 'food', label: 'Finding food I can eat', short: 'finding food'},
      {id: 'traffic', label: 'Traffic and getting about safely', short: 'traffic and safety'},
      {id: 'sickness', label: 'Travel sickness', short: 'travel sickness'},
      {id: 'health', label: 'My health, or medicines I need', short: 'health'},
      {id: 'longFlight', label: 'A long flight', short: 'a long flight'},
      {id: 'paperwork', label: 'Visas and paperwork', short: 'visas and paperwork'},
      {id: 'walking', label: 'Too much walking', short: 'too much walking'},
      {id: 'nothing', label: 'Nothing in particular', alone: true}
    ]
  },
  {
    id: 'mustText', section: 'you', type: 'text', optional: true, limit: 600,
    ask: 'Is there one thing this trip must have for you?',
    hint: 'In your own words. Your partner will read this once you’ve both finished.',
    review: 'Must have, in your words',
    placeholder: 'It can be small'
  },
  {
    id: 'mustTag', section: 'you', type: 'multi', max: 2, followUp: true,
    showIf: answers => saysSomething(answers.mustText),
    ask: 'So it counts when we compare routes, what is that closest to?',
    hint: 'Pick up to two. We can’t read meaning from your words, so this is how they get weighed.',
    review: 'Closest to',
    options: [
      ...Object.entries(EXPERIENCES).map(([id, {short}]) => ({id, label: short[0].toUpperCase() + short.slice(1)})),
      {id: 'other', label: 'Something else. Just keep my words', alone: true}
    ]
  },
  {
    id: 'dream', section: 'you', type: 'text', optional: true, limit: 800,
    ask: 'Anything you’ve always wanted to try, or anything else you’d like to say?',
    hint: 'Your partner will read this once you’ve both finished.',
    review: 'Anything else',
    placeholder: 'Optional'
  }
];

export const questionById = id => QUESTIONS.find(question => question.id === id);
export const optionsOf = (question, answers = {}) => question.optionsFrom ? question.optionsFrom(answers) : question.options || [];
