import {EXPERIENCES, importanceOf} from '../data/scales.js?v=10';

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
const MIXED_DAY_PACE = 2.6;
const NEAR_THE_MIDDLE = 0.35;
const OPEN_DAY_ANSWERS = ['mix', 'depends', 'unsure'];
const lowerTowards = (current, target, reach) => current == null ? target : Math.min(current, Math.max(target, current - reach));
const raiseTowards = (current, target, reach) => current == null ? target : Math.max(current, Math.min(target, current + reach));
const withOne = (list, id) => [...new Set([...list, id])];
const withoutOne = (list, id) => list.filter(other => other !== id);
const seaUnlessSaid = ({seaKind, settingsMust}, kind) => seaKind ?? (settingsMust.includes('sea') ? null : kind);
const bandUnlessSaid = band => profile => profile.temperatures.length ? profile : {...profile, temperatures: [band], temperatureNeutral: false};
const someone = isOpenFor => profiles => profiles.some(isOpenFor);
const namesTheSea = ({settings, seaKind}) => settings.includes('sea') || Boolean(seaKind);
const wantsSnow = ({adventureKinds}) => adventureKinds.includes('snow');
const couldMeetSnow = ({settings, temperatureNeutral}) => settings.includes('hills') || temperatureNeutral;
const favouring = setting => profile => ({...profile, settings: withOne(profile.settings, setting), settingsNeutral: false});
const hasRatedSomething = experiences => Object.values(experiences).some(({weight}) => weight > 0);
const nudge = (experiences, amounts) => hasRatedSomething(experiences) ? addWeight(experiences, amounts) : experiences;
const dayLeftOpen = ({pace, answers}) => pace === null || (OPEN_DAY_ANSWERS.includes(answers.day) && Math.abs(pace - MIXED_DAY_PACE) < NEAR_THE_MIDDLE);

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
 * A question with `leftOpen` is asked while the pair's answers leave that part open; `retires` names an older question covering the same ground.
 * A question with `sharpens` is about the kind of place, and is added whenever anything else is being asked.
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
  },
  sandDay: {
    leftOpen: profiles => !profiles.some(namesTheSea),
    ask: 'A whole day of warm sand and blue water, with nothing else planned. Would you want several?',
    options: [
      {id: 'days', label: 'Yes. I could do it for days', apply: profile => ({...profile, settings: withOne(profile.settings, 'sea'), seaKind: seaUnlessSaid(profile, 'swim')})},
      {id: 'taste', label: 'One at most. Then something else', apply: profile => ({...profile, seaKind: seaUnlessSaid(profile, 'near')})}
    ]
  },
  snowDay: {
    leftOpen: profiles => !profiles.some(wantsSnow) && profiles.some(couldMeetSnow),
    ask: 'Real snow, close enough to make a snowball. Do you want that on this trip?',
    options: [
      {id: 'yes', label: 'Yes. I want to touch snow', apply: profile => ({...profile, adventureKinds: withOne(profile.adventureKinds, 'snow')})},
      {id: 'no', label: 'No. I can happily do without it', apply: profile => ({...profile, adventureKinds: withoutOne(profile.adventureKinds, 'snow')})}
    ]
  },
  middayClothes: {
    leftOpen: someone(({temperatures}) => !temperatures.length),
    retires: ['airOnYourSkin'],
    ask: 'You can pick the weather for a midday walk. What do you put on?',
    options: [
      {id: 'coat', label: 'A warm coat and gloves', apply: bandUnlessSaid([0, 13])},
      {id: 'jacket', label: 'A jumper or a light jacket', apply: bandUnlessSaid([10, 23])},
      {id: 'sleeves', label: 'Short sleeves and sandals', apply: bandUnlessSaid([21, 32])}
    ]
  },
  fourthMorning: {
    leftOpen: someone(dayLeftOpen),
    retires: ['restOrSeeing'],
    ask: 'It’s the fourth morning of the trip. Which would you choose?',
    options: [
      {id: 'sleepIn', label: 'No alarm, a long breakfast, a lazy day', apply: profile => ({...profile, pace: lowerTowards(profile.pace, 2, 0.7)})},
      {id: 'upAndOut', label: 'Up early, out all day, back at dark', apply: profile => ({...profile, pace: raiseTowards(profile.pace, 3.2, 0.7)})}
    ]
  },
  lateOrStill: {
    leftOpen: someone(({evenings}) => evenings === null),
    ask: 'It’s late and you’re walking back to your room. Which walk is it?',
    options: [
      {id: 'late', label: 'Two minutes, through music and people still out', apply: profile => ({...profile, evenings: raiseTowards(profile.evenings, 0.85, 0.2)})},
      {id: 'still', label: 'A quiet lane, with nothing open and the stars out', apply: profile => ({...profile, evenings: lowerTowards(profile.evenings, 0.15, 0.2)})}
    ]
  },
  roomOrOutings: {
    leftOpen: someone(({stayRole}) => stayRole === null),
    ask: 'Someone gives you one treat for the trip. Which do you pick?',
    options: [
      {id: 'room', label: 'A room so lovely we’d never want to leave it', apply: profile => ({...profile, stayRole: raiseTowards(profile.stayRole, 1.5, 0.3)})},
      {id: 'outings', label: 'A day out we’d talk about for years', apply: profile => ({...profile, stayRole: lowerTowards(profile.stayRole, 0.5, 0.3)})}
    ]
  },
  wakeUpView: {
    sharpens: true,
    ask: 'You open the curtains on the first morning. Which view do you hope for?',
    options: [
      {id: 'peaks', label: 'Mountains, right there', apply: favouring('hills')},
      {id: 'water', label: 'A still lake or a slow river', apply: favouring('water')},
      {id: 'rooftops', label: 'Old rooftops and little lanes', apply: favouring('oldTown')},
      {id: 'fields', label: 'Green fields, trees, nobody about', apply: favouring('countryside')},
      {id: 'shore', label: 'The sea, right outside', apply: favouring('sea')}
    ]
  },
  streetOrTrail: {
    sharpens: true,
    ask: 'A free afternoon, just the two of you. Where do you wander?',
    options: [
      {id: 'street', label: 'A lane of little shops and stalls', apply: profile => ({...profile, experiences: nudge(profile.experiences, {shopping: 1, neighbourhoods: 0.5})})},
      {id: 'trail', label: 'A path through the trees', apply: profile => ({...profile, experiences: nudge(profile.experiences, {nature: 1, outdoors: 0.5})})}
    ]
  },
  longDrive: {
    sharpens: true,
    ask: 'A whole day on a beautiful road, stopping wherever looks good. Is that a treat?',
    options: [
      {id: 'yes', label: 'Yes. That is the trip', apply: profile => ({...profile, adventureKinds: withOne(profile.adventureKinds, 'roadTrip'), experiences: nudge(profile.experiences, {scenic: 1}), journeys: {...profile.journeys, drive: raiseTowards(profile.journeys.drive, 1, 0.3)}})},
      {id: 'no', label: 'No. I’d rather just get there', apply: profile => ({...profile, adventureKinds: withoutOne(profile.adventureKinds, 'roadTrip'), journeys: {...profile.journeys, drive: profile.journeys.drive == null ? 0.7 : lowerTowards(profile.journeys.drive, 0.45, 0.3)}})}
    ]
  },
  famousOrHidden: {
    sharpens: true,
    ask: 'You have time for one place today. Which one?',
    options: [
      {id: 'famous', label: 'The famous one, even if it’s busy', apply: profile => ({...profile, conditions: {...profile.conditions, crowds: profile.conditions.crowds == null ? 0.75 : raiseTowards(profile.conditions.crowds, 0.8, 0.25)}, experiences: nudge(profile.experiences, {culture: 0.5})})},
      {id: 'hidden', label: 'A quiet one hardly anyone knows', apply: profile => ({...profile, conditions: {...profile.conditions, crowds: profile.conditions.crowds == null ? 0.5 : lowerTowards(profile.conditions.crowds, 0.25, 0.25)}, experiences: nudge(profile.experiences, {together: 0.5})})}
    ]
  },
  familiarOrNew: {
    sharpens: true,
    ask: 'Which sounds more like a holiday to you?',
    options: [
      {id: 'familiar', label: 'Somewhere that feels easy from the first hour', apply: profile => ({...profile, experiences: nudge(profile.experiences, {unique: -0.5})})},
      {id: 'new', label: 'Somewhere everything is new to us', apply: profile => ({...profile, experiences: nudge(profile.experiences, {unique: 1, culture: 0.5})})}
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
