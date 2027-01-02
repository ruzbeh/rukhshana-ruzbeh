import {QUESTIONS, questionById, optionsOf} from '../data/questions.js?v=10';
import {EXPERIENCES, STAY_QUALITIES, SETTINGS, importanceOf, comfortOf} from '../data/scales.js?v=10';
import {settledAnswers} from './answers.js?v=10';
import {applyFollowUps} from './followups.js?v=10';

const pickedOptions = (answers, id) => {
  const question = questionById(id);
  const value = answers[id];
  const ids = Array.isArray(value) ? value : value ? [value] : [];
  return optionsOf(question, answers).filter(option => ids.includes(option.id));
};
const chosenOption = (answers, id) => pickedOptions(answers, id)[0] || null;

function collectNudges(answers) {
  const signals = {};
  const emphasis = {};
  let crowdPenalty = 0;
  QUESTIONS.filter(question => question.options).forEach(question => {
    pickedOptions(answers, question.id).forEach(option => {
      Object.entries(option.signals || {}).forEach(([key, amount]) => { signals[key] = (signals[key] || 0) + amount; });
      Object.entries(option.emphasis || {}).forEach(([key, factor]) => { emphasis[key] = (emphasis[key] || 1) * factor; });
      crowdPenalty += option.crowdPenalty || 0;
    });
  });
  return {signals, emphasis, crowdPenalty};
}

function ratedPreferences(source, ratings, signals, mustTags = []) {
  return Object.fromEntries(Object.keys(source).map(id => {
    const level = mustTags.includes(id) ? 'must' : ratings[id] || null;
    const importance = importanceOf(level);
    const known = Boolean(importance) && importance.weight !== null;
    const nudge = Math.max(0, signals[id] || 0);
    const enthusiasm = known ? importance.enthusiasm : null;
    const welcomesNudge = enthusiasm === null || enthusiasm >= 0;
    return [id, {
      level, known, enthusiasm,
      weight: (known ? importance.weight : 0) + (welcomesNudge ? nudge : 0),
      nudged: nudge > 0.5
    }];
  }));
}

const comfortMap = ratings => Object.fromEntries(Object.entries(ratings || {})
  .map(([row, level]) => [row, comfortOf(level)?.value ?? null]).filter(([, value]) => value !== null));

const range = ([low, high]) => Array.from({length: high - low + 1}, (_, index) => low + index);

function findContradictions(answers, experiences) {
  const found = [];
  const storyPairs = [['meals', 'food'], ['landscapes', 'nature'], ['stumbled', 'neighbourhoods'], ['people', 'culture'], ['firstTime', 'adventure']];
  storyPairs.forEach(([option, facet]) => {
    if ((answers.story || []).includes(option) && experiences[facet].enthusiasm < 0 && experiences[facet].known) {
      found.push(`the story you’d tell includes ${EXPERIENCES[facet].short}, but it was rated low`);
    }
  });
  const bands = answers.temperature || [];
  if (answers.seaKind === 'swim' && bands.length && !bands.some(id => ['warm', 'hot', 'any', 'unsure'].includes(id))) {
    found.push('swimming in the sea, but only cool daytime temperatures');
  }
  return found;
}

export function buildProfile(person, rawAnswers, followUps = []) {
  const answers = settledAnswers(rawAnswers);
  const {signals, emphasis, crowdPenalty} = collectNudges(answers);
  const experiences = ratedPreferences(EXPERIENCES, {...answers.experiences, ...answers.moreExperiences}, signals, (answers.mustTag || []).filter(id => id !== 'other'));
  const stay = ratedPreferences(STAY_QUALITIES, answers.stay || {}, signals);

  const day = chosenOption(answers, 'day');
  const places = chosenOption(answers, 'places');
  const settings = answers.settings || [];
  const bands = pickedOptions(answers, 'temperature');
  const budget = chosenOption(answers, 'budget');
  const firmness = chosenOption(answers, 'budgetFirm');
  const nights = pickedOptions(answers, 'nights').filter(option => option.range);
  const windows = pickedOptions(answers, 'dates');
  const firmAvoids = answers.avoidFirm || [];
  const paceShift = {fewer: -0.2, fuller: 0.6}[answers.paceOrPlaces] || 0;

  const profile = {
    person, answers, experiences, stay, emphasis, crowdPenalty,
    pace: day?.value ? Math.min(4, Math.max(1.4, day.value + 0.35 * (signals.pace || 0) + paceShift)) : null,
    freeShare: chosenOption(answers, 'emptyDays')?.value ?? null,
    planning: chosenOption(answers, 'planning')?.value ?? null,
    places: places?.value ? places.value + ({fewer: -0.8, fuller: 0.3}[answers.paceOrPlaces] || 0) : null,
    placesNeutral: Boolean(places?.neutral),
    evenings: chosenOption(answers, 'evenings')?.value ?? null,
    settings: Object.keys(SETTINGS).filter(id => settings.includes(id)),
    settingsNeutral: settings.some(id => ['mix', 'flexible'].includes(id)),
    settingsMust: (answers.settingsMust || []).filter(id => id !== 'none'),
    seaKind: answers.seaKind || null,
    temperatures: bands.filter(option => option.range).map(option => option.range),
    temperatureNeutral: bands.some(option => option.neutral),
    conditions: comfortMap(answers.conditions),
    journeys: comfortMap(answers.journeys),
    stayRole: chosenOption(answers, 'stayRole')?.value ?? null,
    food: chosenOption(answers, 'food')?.value ?? null,
    needs: [...new Set(pickedOptions(answers, 'diet').map(option => option.need).filter(Boolean))],
    dietStrict: chosenOption(answers, 'dietStrict')?.value ?? 0.6,
    windows: windows.some(option => option.neutral) ? ['w1', 'w2', 'w3', 'w4'] : windows.map(option => option.window).filter(Boolean),
    nights: nights.flatMap(option => range(option.range)),
    budget: budget?.limit ? {limit: budget.limit, stretch: firmness?.stretch ?? 0.06, firm: answers.budgetFirm === 'firm'} : null,
    spendOn: answers.spendOn || [],
    adventureKinds: pickedOptions(answers, 'adventureKind').map(option => option.place).filter(Boolean),
    wellnessKinds: pickedOptions(answers, 'wellnessKind').map(option => option.place).filter(Boolean),
    privateBathing: (answers.wellnessKind || []).includes('privateOnly') || (answers.avoid || []).includes('sharedBathing'),
    avoids: pickedOptions(answers, 'avoid').filter(option => option.id !== 'nothing')
      .map(option => ({id: option.id, label: option.short, firm: firmAvoids.includes(option.id)})),
    worries: pickedOptions(answers, 'worries').filter(option => option.id !== 'nothing').map(option => ({id: option.id, label: option.short})),
    words: {must: answers.mustText || '', dream: answers.dream || '', allergy: answers.dietNote || ''},
    contradictions: findContradictions(answers, experiences)
  };
  return applyFollowUps(profile, followUps);
}
