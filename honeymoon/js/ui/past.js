import {el, button, icon} from './dom.js?v=6';
import {setTimeOfDay, differencesBetween} from './questionnaire.js?v=6';
import {tripThen, pastTripScreen} from './trip.js?v=6';
import {PEOPLE} from '../data/scales.js?v=6';
import {COUNTRIES, DESTINATIONS} from '../data/destinations.js?v=6';
import {ROUTES} from '../data/routes.js?v=6';
import {countryOf} from '../engine/planner.js?v=6';
import {iterations, dayText, timeText} from '../engine/history.js?v=6';
import {placeLine} from '../engine/explain.js?v=6';
import {rupees, nightsText, listOf} from '../engine/format.js?v=6';

function whyItMoved({first, changedBy, rounds, shared}, before) {
  if (first) return 'You had both sent your answers';
  const sent = changedBy.map(person => {
    const count = differencesBetween(before.shared.answers[person], shared.answers[person]);
    return `${PEOPLE[person].name} changed ${count === 1 ? 'one answer' : `${count} answers`}`;
  });
  return listOf([...sent, ...rounds.map(number => `you both finished extra questions, round ${number}`)]).replace(/^you/, 'You');
}

// Ranking every route takes a moment for each version, so a trip that was kept is read straight from what was kept.
function atAGlance(version) {
  const route = version.kept && ROUTES.find(({id}) => id === version.kept.route);
  if (route) return {places: route.stops.map(({at}) => DESTINATIONS[at].name).join(' · '), country: countryOf(route), ...version.kept};
  const {model: {plan}, figures} = tripThen(version);
  return {places: placeLine(plan), country: plan.country, ...figures};
}

export function versionsScreen({store, go, topBar, at}) {
  const versions = iterations(store.shared);
  const opened = at && versions.slice(1).find(version => String(version.at) === at);
  if (opened) return pastTripScreen({version: opened, store, go, topBar});
  setTimeOfDay(1);
  return el('div', {class: 'screen screen-review'},
    topBar({title: 'Our trips so far', detail: ''}),
    el('main', {class: 'review'},
      el('h1', {class: 'ask', tabindex: -1}, 'Where your answers have led.'),
      el('p', {class: 'hint'}, 'Each time one of you sends changes, or you both finish extra questions, the trip from before stays here.'),
      el('ul', {class: 'versions'}, versions.map((version, index) => {
        const {places, country, nights, total} = atAGlance(index ? version : {...version, kept: null});
        return el('li', {}, el('button', {type: 'button', class: 'review-row', on: {click: () => go(index ? {name: 'versions', id: String(version.at)} : {name: 'trip'})}},
          el('span', {class: 'review-name'}, `${dayText(version.at)}, ${timeText(version.at)}`, index ? null : el('span', {class: 'version-now'}, 'Now')),
          el('span', {class: 'review-answer version-trip'}, places),
          el('span', {class: 'version-facts'}, `${COUNTRIES[country].name} · ${nightsText(nights)} · about ${rupees(total)}`),
          el('span', {class: 'version-why'}, whyItMoved(version, versions[index + 1])),
          icon('back')));
      })),
      el('div', {class: 'review-send'}, button('Back to our trip', () => go({name: 'trip'}), {kind: 'soft', iconName: 'back'}))));
}
