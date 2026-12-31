import {EXPERIENCES} from '../data/scales.js?v=1';
import {rankRoutes, isCloseCall, countryLean} from './matching.js?v=1';
import {FOLLOW_UPS, applyFollowUps, followUpKey} from './followups.js?v=1';

export const MOST_QUESTIONS = 3;

function candidates(profiles) {
  const disputed = Object.keys(EXPERIENCES).filter(id => {
    const [a, b] = profiles.map(profile => profile.experiences[id]);
    if (!a.known || !b.known) return true;
    return Math.abs(a.enthusiasm - b.enthusiasm) >= 3;
  });
  const general = Object.keys(FOLLOW_UPS).filter(kind => kind !== 'howMuchOf' && (kind !== 'worthMore' || profiles.some(profile => profile.budget)));
  return [...general.map(kind => ({kind})), ...disputed.map(facet => ({kind: 'howMuchOf', facet}))];
}

const needsMore = (ranked, profiles) => isCloseCall(ranked) || countryLean(ranked).verdict === 'even' || ranked[0].missed > 0
  || Object.keys(EXPERIENCES).some(id => {
    const [a, b] = profiles.map(profile => profile.experiences[id].enthusiasm);
    return a !== null && b !== null && Math.abs(a - b) >= 4;
  });

export function questionsWorthAsking(profiles, ranked, alreadyAsked = []) {
  if (!needsMore(ranked, profiles)) return [];
  const asked = new Set(alreadyAsked.map(followUpKey));
  const fixed = Object.fromEntries(ranked.map(({plan}) => [plan.route.id, {nights: plan.nightsAway, window: plan.window}]));
  const leader = ranked[0].plan.route.id;
  const leadingCountry = ranked[0].plan.country;
  return candidates(profiles).filter(question => !asked.has(followUpKey(question))).map(question => {
    let impact = 0;
    FOLLOW_UPS[question.kind].options.filter(({id}) => id !== 'unsure').forEach(({id}) => profiles.forEach((_, index) => {
      const trial = profiles.map((profile, position) => position === index ? applyFollowUps(profile, [{question, option: id}]) : profile);
      const first = rankRoutes(trial, fixed)[0].plan;
      if (first.route.id !== leader) impact += first.country === leadingCountry ? 1 : 2;
    }));
    return {question, impact};
  }).filter(({impact}) => impact > 0).sort((a, b) => b.impact - a.impact).slice(0, MOST_QUESTIONS).map(({question}) => question);
}
