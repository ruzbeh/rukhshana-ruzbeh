import {EXPERIENCES, importanceOf} from '../data/scales.js?v=3';

const setLevel = (preferences, id, level) => {
  const {weight, enthusiasm} = importanceOf(level);
  return {...preferences, [id]: {...preferences[id], level, known: true, weight, enthusiasm}};
};
const addWeight = (preferences, amounts) => {
  const next = {...preferences};
  Object.entries(amounts).forEach(([id, amount]) => {
    if (next[id].enthusiasm === null || next[id].enthusiasm >= 0) next[id] = {...next[id], weight: Math.max(0, next[id].weight + amount)};
  });
  return next;
};
const shiftPace = (profile, amount) => Math.min(4, Math.max(1.4, (profile.pace ?? 2.5) + amount));

const lean = (rest, amount) => profile => ({
  ...profile, pace: shiftPace(profile, rest ? -amount : amount),
  freeShare: Math.min(0.7, Math.max(0.05, (profile.freeShare ?? 0.25) + (rest ? 0.15 : -0.1) * amount)),
  experiences: addWeight(profile.experiences, rest
    ? {wellness: 2 * amount, together: 1.5 * amount, culture: -amount}
    : {culture: 2 * amount, neighbourhoods: 1.5 * amount, unique: amount, wellness: -amount})
});

/*
 * Questions held back until the results show they matter. `apply` says what an answer changes in that person's profile.
 * A question with `facet` is written for whichever experience the two of you see differently, or haven't decided on.
 */
export const FOLLOW_UPS = {
  restOrSeeing: {
    ask: 'If the trip could be truly great at only one thing, which would you miss more?',
    options: [
      {id: 'rest', label: 'Deep rest, by a long way', apply: lean(true, 0.9)},
      {id: 'restSlightly', label: 'Rest, but only just', apply: lean(true, 0.4)},
      {id: 'equal', label: 'I’d miss both the same', apply: profile => profile},
      {id: 'seeingSlightly', label: 'Seeing and doing, but only just', apply: lean(false, 0.4)},
      {id: 'seeing', label: 'Seeing and doing, by a long way', apply: lean(false, 0.9)},
      {id: 'unsure', label: 'I can’t say', apply: profile => profile}
    ]
  },
  airOnYourSkin: {
    ask: 'Think of the air when you step outside each morning. What are you hoping for?',
    options: [
      {id: 'hot', label: 'Warm enough to go straight into the sea', apply: profile => ({...profile, temperatures: [[25, 34]], temperatureNeutral: false, emphasis: {...profile.emphasis, weather: 1.5}})},
      {id: 'warm', label: 'Short sleeves, no fierce heat', apply: profile => ({...profile, temperatures: [[21, 29]], temperatureNeutral: false, emphasis: {...profile.emphasis, weather: 1.3}})},
      {id: 'cool', label: 'Cool and crisp, coat on', apply: profile => ({...profile, temperatures: [[7, 17]], temperatureNeutral: false, emphasis: {...profile.emphasis, weather: 1.3}})},
      {id: 'any', label: 'I really don’t mind', apply: profile => ({...profile, temperatures: [], temperatureNeutral: true})},
      {id: 'unsure', label: 'I can’t say', apply: profile => profile}
    ]
  },
  greySkies: {
    ask: 'You’ve come a long way for a view, and it stays behind mist all day. How is that day?',
    options: [
      {id: 'charm', label: 'Still lovely. Mist has its own beauty', apply: profile => ({...profile, conditions: {...profile.conditions, mist: 1, rain: Math.max(0.8, profile.conditions.rain ?? 0.8)}})},
      {id: 'fine', label: 'A little sad, then we’d find something else', apply: profile => ({...profile, conditions: {...profile.conditions, mist: 0.65}})},
      {id: 'spoilt', label: 'It would really take the shine off', apply: profile => ({...profile, conditions: {...profile.conditions, mist: 0, rain: Math.min(0.2, profile.conditions.rain ?? 0.2)}, emphasis: {...profile.emphasis, weather: 1.5}})},
      {id: 'unsure', label: 'I can’t say', apply: profile => profile}
    ]
  },
  oneMoreMove: {
    ask: 'One more change of hotel would add somewhere completely different. Worth the packing?',
    options: [
      {id: 'yes', label: 'Yes, gladly', apply: profile => ({...profile, places: (profile.places ?? 2.5) + 1})},
      {id: 'maybe', label: 'Only if the journey is easy', apply: profile => ({...profile, places: profile.places ?? 2.5})},
      {id: 'no', label: 'No. I’d rather settle in', apply: profile => ({...profile, places: Math.max(1, (profile.places ?? 2.5) - 1), emphasis: {...profile.emphasis, moving: 1.4}})},
      {id: 'unsure', label: 'I can’t say', apply: profile => profile}
    ]
  },
  bigCityDays: {
    ask: 'Two or three days in a very big city: how does that sit with you?',
    options: [
      {id: 'highlight', label: 'That would be a highlight', apply: profile => ({...profile, settings: [...new Set([...profile.settings, 'bigCity'])], evenings: Math.max(0.6, profile.evenings ?? 0.6)})},
      {id: 'fine', label: 'Good, as long as somewhere quiet follows', apply: profile => ({...profile, evenings: 0.4})},
      {id: 'skip', label: 'I’d rather keep it to a night, or skip it', apply: profile => ({...profile, settings: profile.settings.filter(id => id !== 'bigCity'), evenings: 0.15, conditions: {...profile.conditions, crowds: Math.min(0.2, profile.conditions.crowds ?? 0.2)}, emphasis: {...profile.emphasis, surroundings: 1.7}})},
      {id: 'unsure', label: 'I can’t say', apply: profile => profile}
    ]
  },
  worthMore: {
    ask: 'Suppose the trip you both like best costs about a fifth more than you’d planned. What then?',
    options: [
      {id: 'stretch', label: 'Find the money. We’ll do this once', apply: profile => profile.budget ? {...profile, budget: {...profile.budget, stretch: 0.3, firm: false}} : profile},
      {id: 'trim', label: 'Same trip, simpler hotels', apply: profile => ({...profile, budget: profile.budget ? {...profile.budget, stretch: 0.1} : null, stay: addWeight(profile.stay, {luxury: -1.5})})},
      {id: 'other', label: 'Pick a different trip that fits', apply: profile => ({...profile, budget: profile.budget ? {...profile.budget, stretch: 0} : null, emphasis: {...profile.emphasis, budget: 1.6}})},
      {id: 'unsure', label: 'I can’t say', apply: profile => profile}
    ]
  },
  howMuchOf: {
    ask: facet => `How much ${EXPERIENCES[facet].short} would feel right on this trip?`,
    options: [
      {id: 'none', label: 'None, please', apply: (profile, facet) => ({...profile, experiences: setLevel(profile.experiences, facet, 'avoid')})},
      {id: 'taste', label: 'An afternoon or so', apply: (profile, facet) => ({...profile, experiences: setLevel(profile.experiences, facet, 'flexible')})},
      {id: 'some', label: 'A couple of days', apply: (profile, facet) => ({...profile, experiences: setLevel(profile.experiences, facet, 'nice')})},
      {id: 'lots', label: 'As much as we can fit in', apply: (profile, facet) => ({...profile, experiences: setLevel(profile.experiences, facet, 'love')})},
      {id: 'unsure', label: 'I can’t say', apply: profile => profile}
    ]
  }
};

export const followUpKey = ({kind, facet}) => facet ? `${kind}:${facet}` : kind;
export const askOf = ({kind, facet}) => {
  const {ask} = FOLLOW_UPS[kind];
  return typeof ask === 'function' ? ask(facet) : ask;
};
export const isKnownFollowUp = ({kind, facet} = {}) => Object.hasOwn(FOLLOW_UPS, String(kind)) && (kind === 'howMuchOf' ? Object.hasOwn(EXPERIENCES, String(facet)) : !facet);

export function applyFollowUps(profile, answered) {
  return answered.filter(({question}) => isKnownFollowUp(question)).reduce((current, {question, option}) => {
    const picked = FOLLOW_UPS[question.kind].options.find(({id}) => id === option);
    return picked ? picked.apply(current, question.facet) : current;
  }, profile);
}
