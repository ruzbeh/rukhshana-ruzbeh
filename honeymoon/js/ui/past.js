import {el, button, icon} from './dom.js?v=10';
import {setTimeOfDay, differencesBetween} from './questionnaire.js?v=10';
import {tripThen, tripsSoFar, offeredCountries, pastTripScreen} from './trip.js?v=10';
import {PEOPLE} from '../data/scales.js?v=10';
import {COUNTRIES, DESTINATIONS} from '../data/destinations.js?v=10';
import {ROUTES} from '../data/routes.js?v=10';
import {countryOf} from '../engine/planner.js?v=10';
import {dayText, timeText} from '../engine/history.js?v=10';
import {placeLine} from '../engine/explain.js?v=10';
import {rupees, nightsText, listOf} from '../engine/format.js?v=10';

function whyItMoved({movedBy, first, changedBy, rounds, shared}, before) {
  if (movedBy === 'fewerCountries') return `Same answers. The planner now looks only at ${offeredCountries()}`;
  if (movedBy === 'newFacts') return 'Same answers. The places or prices in the planner have changed since';
  if (first) return 'You had both sent your answers';
  const sent = changedBy.map(person => {
    const count = differencesBetween(before.shared.answers[person], shared.answers[person]);
    return `${PEOPLE[person].name} changed ${count === 1 ? 'one answer' : `${count} answers`}`;
  });
  return listOf([...sent, ...rounds.map(number => `you both finished extra questions, round ${number}`)]).replace(/^you/, 'You');
}

const workedOut = new Map();
// Ranking every route takes a moment for each version, so a trip that was kept is read straight from what was kept.
function atAGlance(version) {
  const route = version.kept && !version.crossedCut && ROUTES.find(({id}) => id === version.kept.route);
  if (route) return {places: route.stops.map(({at}) => DESTINATIONS[at].name).join(' · '), country: countryOf(route), ...version.kept};
  const key = `${version.id}|${version.kept?.route}|${version.countries.length}`;
  if (!workedOut.has(key)) {
    const {model: {plan}, figures} = tripThen(version);
    workedOut.set(key, {places: placeLine(plan), country: plan.country, ...figures});
  }
  return workedOut.get(key);
}

export function versionsScreen({store, go, topBar, at, wanted}) {
  const versions = tripsSoFar(store.shared);
  const opened = at && versions.slice(1).find(({id}) => id === at);
  if (opened) return pastTripScreen({version: opened, wanted, store, go, topBar});
  setTimeOfDay(1);
  return el('div', {class: 'screen screen-review'},
    topBar({title: 'Our trips so far', detail: ''}),
    el('main', {class: 'review'},
      el('h1', {class: 'ask', tabindex: -1}, 'Where your answers have led.'),
      el('p', {class: 'hint'}, 'Each time your answers change, you get a new version. The ones before stay here with their own ranking. Tap one to open it.'),
      el('ul', {class: 'versions'}, versions.map((version, index) => {
        const {places, country, nights, total} = atAGlance(index ? version : {...version, kept: null});
        return el('li', {}, el('button', {type: 'button', class: 'review-row', on: {click: () => go(index ? {name: 'versions', id: version.id} : {name: 'trip'})}},
          el('span', {class: 'review-name'}, version.number ? `Version ${version.number} · ${dayText(version.from)}, ${timeText(version.from)}` : 'Your trip', index ? null : el('span', {class: 'version-now'}, 'Now')),
          el('span', {class: 'review-answer version-trip'}, places),
          el('span', {class: 'version-facts'}, `${COUNTRIES[country].name} · ${nightsText(nights)} · about ${rupees(total)}`),
          el('span', {class: 'version-why'}, whyItMoved(version, versions[index + 1])),
          icon('back')));
      })),
      el('div', {class: 'review-send'}, el('div', {class: 'button-row'},
        button('Answer the questions again', () => go({name: 'again'}), {kind: 'primary'}),
        button('Back to our trip', () => go({name: 'trip'}), {kind: 'soft', iconName: 'back'})))));
}
