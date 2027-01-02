import {EXPERIENCES} from '../data/scales.js?v=10';
import {rankRoutes, isCloseCall, countryLean} from './matching.js?v=10';
import {FOLLOW_UPS, applyFollowUps, followUpKey} from './followups.js?v=10';

export const MOST_QUESTIONS = 6;

const fillsAGap = kind => Boolean(FOLLOW_UPS[kind].leftOpen);
const gapQuestions = profiles => Object.keys(FOLLOW_UPS).filter(kind => fillsAGap(kind) && FOLLOW_UPS[kind].leftOpen(profiles)).map(kind => ({kind}));
const sharpeners = () => Object.keys(FOLLOW_UPS).filter(kind => FOLLOW_UPS[kind].sharpens).map(kind => ({kind}));
const retiredBy = asked => new Set(Object.keys(FOLLOW_UPS).filter(kind => asked.has(kind)).flatMap(kind => FOLLOW_UPS[kind].retires || []));

function candidates(profiles) {
  const disputed = Object.keys(EXPERIENCES).filter(id => {
    const [a, b] = profiles.map(profile => profile.experiences[id]);
    if (!a.known || !b.known) return true;
    return Math.abs(a.enthusiasm - b.enthusiasm) >= 3;
  });
  const general = Object.keys(FOLLOW_UPS).filter(kind => kind !== 'howMuchOf' && !fillsAGap(kind) && !FOLLOW_UPS[kind].sharpens && (kind !== 'worthMore' || profiles.some(profile => profile.budget)));
  return [...general.map(kind => ({kind})), ...disputed.map(facet => ({kind: 'howMuchOf', facet}))];
}

const needsMore = (ranked, profiles) => isCloseCall(ranked) || countryLean(ranked).verdict === 'even' || ranked[0].missed > 0
  || Object.keys(EXPERIENCES).some(id => {
    const [a, b] = profiles.map(profile => profile.experiences[id].enthusiasm);
    return a !== null && b !== null && Math.abs(a - b) >= 4;
  });

function orderChangers(profiles, ranked, questions) {
  const fixed = Object.fromEntries(ranked.map(({plan}) => [plan.route.id, {nights: plan.nightsAway, window: plan.window}]));
  const leader = ranked[0].plan.route.id;
  const leadingCountry = ranked[0].plan.country;
  return questions.map(question => {
    let impact = 0;
    FOLLOW_UPS[question.kind].options.filter(({id}) => id !== 'unsure').forEach(({id}) => profiles.forEach((_, index) => {
      const trial = profiles.map((profile, position) => position === index ? applyFollowUps(profile, [{question, option: id}]) : profile);
      const first = rankRoutes(trial, fixed)[0].plan;
      if (first.route.id !== leader) impact += first.country === leadingCountry ? 1 : 2;
    }));
    return {question, impact};
  }).filter(({impact}) => impact > 0).sort((a, b) => b.impact - a.impact).map(({question}) => question);
}

export function questionsWorthAsking(profiles, ranked, alreadyAsked = []) {
  const asked = new Set(alreadyAsked.map(followUpKey));
  const unasked = question => !asked.has(followUpKey(question));
  const gaps = gapQuestions(profiles).filter(unasked);
  const undecided = needsMore(ranked, profiles);
  const aboutPlaces = sharpeners().filter(unasked);
  const roundsHaveBegun = asked.size > 0;
  if (!gaps.length && !undecided && !(roundsHaveBegun && aboutPlaces.length)) return [];
  const first = [...gaps, ...aboutPlaces].slice(0, MOST_QUESTIONS);
  if (first.length === MOST_QUESTIONS || !undecided) return first;
  const retired = retiredBy(asked);
  const stillOpen = candidates(profiles).filter(question => unasked(question) && !retired.has(question.kind));
  return [...first, ...orderChangers(profiles, ranked, stillOpen)].slice(0, MOST_QUESTIONS);
}
