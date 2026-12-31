import {el, button, icon, list, toast, fill} from './dom.js?v=1';
import {meter} from './charts.js?v=1';
import {copyText, openWhatsApp, printOnly} from './share.js?v=1';
import {PEOPLE, partnerOf} from '../data/scales.js?v=1';
import {COUNTRIES} from '../data/destinations.js?v=1';
import {WINDOWS, ENTRY} from '../data/estimates.js?v=1';
import {coupleBand, bestVersion} from '../engine/matching.js?v=1';
import {STAY_LEVELS, COST_LABELS, dayByDay, nightLimits, weatherAt} from '../engine/planner.js?v=1';
import {placeLine, reasonsFor, compromisesFor, unmetEssentials, weatherText, mainExperiences, travelText, planAsText, personBands} from '../engine/explain.js?v=1';
import {essentials} from '../engine/insights.js?v=1';
import {nightsText, rupeeRange, sentenceCase} from '../engine/format.js?v=1';

const ESTIMATE_NOTE = 'Costs, weather and travel times are planning estimates. Check each one before you book.';

const DAY_WORDS = {1: 'Easy', 2: 'Gentle', 3: 'Full', 4: 'Big'};
const hotelChanges = count => count === 0 ? 'one hotel' : count === 1 ? '1 hotel change' : `${count} hotel changes`;

const dayLevel = level => el('span', {class: 'day-level'},
  el('span', {class: 'day-bars', 'aria-hidden': 'true'}, [1, 2, 3, 4].map(step => el('span', {class: step <= level ? 'on' : ''}))), `${DAY_WORDS[level]} day`);

const dayPlan = days => el('ol', {class: 'days'}, days.map(day => el('li', {class: 'day'},
  el('span', {class: 'day-number'}, el('span', {class: 'unseen'}, 'Day '), String(day.number)),
  el('div', {class: 'day-body'},
    el('div', {class: 'day-head'}, el('h5', {}, day.title), dayLevel(day.level)),
    day.travel ? el('p', {class: 'day-travel'}, day.travel) : null,
    el('dl', {class: 'day-parts'}, [['Morning', day.morning], [day.kind === 'free' ? 'The day' : 'Afternoon', day.afternoon], ['Evening', day.evening], ['Rest', day.rest], ['Stay', day.stay]]
      .filter(([label, text]) => text && !(label === 'Stay' && text === 'Home')).map(([label, text]) => el('div', {}, el('dt', {}, label), el('dd', {}, text))))))));

const stopTable = plan => el('table', {class: 'stops'},
  el('thead', {}, el('tr', {}, ['Stop', 'Nights', 'Day / night', 'Rainy days'].map(label => el('th', {scope: 'col'}, label)))),
  el('tbody', {}, plan.stops.map(({place, nights}) => {
    const {high, low, rainyDays} = weatherAt(place, plan.window);
    return el('tr', {}, el('th', {scope: 'row'}, place.name), el('td', {}, String(nights)), el('td', {}, `${high}° / ${low}°`), el('td', {}, String(rainyDays)));
  })));

const savedText = (savedBy, person) => {
  const partner = partnerOf(person);
  if (savedBy.length === 2) return 'Saved by both of you';
  if (savedBy.includes(person)) return 'Saved';
  return savedBy.includes(partner) ? `${PEOPLE[partner].name} saved this` : '';
};

export const tastesOf = profiles => Object.fromEntries(Object.keys(profiles[0].experiences)
  .map(id => [id, profiles.reduce((sum, profile) => sum + Math.max(0, profile.experiences[id].enthusiasm || 0), 0)]));

export function itinerary({match: suggested, rank, profiles, person, savedBy, toggleSaved, startOpen = false}) {
  let match = suggested;
  let saved = savedBy;
  let open = startOpen;
  let choice = {};
  const tastes = tastesOf(profiles);
  const holder = el('article', {class: 'route', id: `route-${suggested.plan.route.id}`});

  const save = async event => {
    const wanted = !saved.includes(person);
    const before = saved;
    saved = wanted ? [...saved, person] : saved.filter(id => id !== person);
    draw(event.currentTarget.dataset.keep);
    try {
      saved = await toggleSaved(suggested.plan.route.id, wanted);
      draw();
    } catch {
      saved = before;
      draw();
      toast('That didn’t save. Please try again.');
    }
  };

  const adjust = (key, value) => {
    choice = {...choice, [key]: value};
    const {plan} = match;
    match = bestVersion(plan.route, profiles, {nights: plan.nightsAway, window: plan.window, stayLevel: plan.stayLevel, ...choice});
    draw(`adjust-${key}`);
  };
  const picker = (key, label, value, options) => el('label', {class: 'adjust'}, el('span', {}, label),
    el('select', {'data-keep': `adjust-${key}`, on: {change: event => adjust(key, key === 'nights' ? Number(event.target.value) : event.target.value)}},
      options.map(([id, text]) => el('option', {value: id, selected: id === value}, text))));

  function details() {
    const {plan, cost} = match;
    const {fewest, most} = nightLimits(plan.route);
    const days = dayByDay(plan, {freeShare: match.freeShare, tastes});
    const missed = unmetEssentials(match);
    const reasons = reasonsFor(match, profiles);
    const trade = compromisesFor(match, profiles);
    const nothingEssential = essentials(profiles).every(({musts, never}) => !musts.length && !never.length);
    const asText = () => planAsText(match, days);
    const changed = Object.keys(choice).length > 0;
    const windowNote = WINDOWS[plan.window].note[plan.country];
    return el('div', {class: 'route-details', id: `details-${plan.route.id}`},
      el('div', {class: 'route-columns'},
        el('section', {}, el('h4', {}, 'Why it fits'), reasons.length ? list(reasons, 'points') : el('p', {}, 'Nothing stands out for you both. It’s here because it misses little.')),
        el('section', {}, el('h4', {}, 'What you’d trade'), trade.length ? list(trade, 'points') : el('p', {}, 'Nothing significant.'))),
      el('section', {}, el('h4', {}, 'Must-haves and firm limits'),
        missed.length ? list(missed, 'points points-missed') : el('p', {}, nothingEssential ? 'Neither of you has marked anything as essential.' : 'Every must-have is met, and it crosses no firm limits.')),
      el('section', {}, el('h4', {}, 'What you’d do'), list(mainExperiences(days).map(({place, title}) => `${title}, ${place}`), 'points')),
      el('section', {}, el('h4', {}, 'March weather and travel'), stopTable(plan), el('p', {}, travelText(plan)), el('p', {}, ENTRY[plan.country]), windowNote ? el('p', {}, windowNote) : null),
      el('section', {class: 'adjusts no-print'}, el('h4', {}, 'Try it differently'),
        el('div', {class: 'adjust-row'},
          picker('nights', 'Nights away', plan.nightsAway, Array.from({length: most - fewest + 1}, (_, index) => [fewest + index, nightsText(fewest + index)])),
          picker('stayLevel', 'Places to stay', plan.stayLevel, STAY_LEVELS.map(({id, label}) => [id, label])),
          picker('window', 'Leaving', plan.window, Object.entries(WINDOWS).map(([id, {label}]) => [id, label]))),
        changed ? button('Back to the version suggested for you', () => { match = suggested; choice = {}; draw('toggle'); }, {kind: 'text'}) : null),
      el('section', {}, el('h4', {}, 'Day by day'), dayPlan(days)),
      el('section', {class: 'only-print'}, el('h4', {}, 'Estimated costs for two'),
        list([...Object.entries(cost.parts).map(([id, amount]) => `${COST_LABELS[id]}: ₹${(Math.round(amount / 1000) * 1000).toLocaleString('en-IN')}`), `Likely total: ${rupeeRange(cost.low, cost.high)}`], 'points'),
        el('p', {}, ESTIMATE_NOTE)),
      el('p', {class: 'aside no-print'}, ESTIMATE_NOTE),
      el('div', {class: 'button-row no-print'},
        button('Copy this plan', () => copyText(asText(), 'Plan copied'), {kind: 'soft', iconName: 'copy'}),
        button('Send on WhatsApp', () => openWhatsApp(asText()), {kind: 'soft', iconName: 'chat'}),
        button('Print or save as PDF', () => printOnly(holder), {kind: 'soft', iconName: 'print'})));
  }

  function draw(keep) {
    const {plan, cost} = match;
    const isSaved = saved.includes(person);
    const missed = unmetEssentials(match);
    fill(holder,
      el('header', {class: 'route-head'},
        rank ? el('span', {class: 'route-rank'}, el('span', {class: 'unseen'}, 'Number '), String(rank)) : null,
        el('div', {class: 'route-title'},
          el('p', {class: 'route-country'}, COUNTRIES[plan.country].name),
          el('h3', {}, placeLine(plan)),
          el('p', {class: 'route-name'}, plan.route.name)),
        el('button', {type: 'button', class: 'save-button no-print', 'aria-pressed': String(isSaved), 'aria-label': isSaved ? 'Remove from shortlist' : 'Add to shortlist', 'data-keep': 'save', on: {click: save}}, icon('save'))),
      savedText(saved, person) ? el('p', {class: 'route-saved'}, savedText(saved, person)) : null,
      match.includedForBreadth || suggested.includedForBreadth ? el('p', {class: 'route-note'}, 'Shown so you can compare both countries. Others in the list below fit your answers more closely.') : null,
      el('div', {class: 'meters'},
        personBands(match).map(({person: id, name, score, band}) => meter({label: name, score, word: band.label, tone: id})),
        meter({label: 'Together', score: coupleBand(match).id === 'early' ? null : match.score, word: coupleBand(match).label, tone: 'both'})),
      missed.length ? el('p', {class: 'route-missed'}, icon('alert'), missed.length === 1 ? missed[0] : `${missed[0]} And ${missed.length - 1} more.`) : null,
      el('p', {class: 'route-facts'}, [`${nightsText(plan.nightsAway)} away`, hotelChanges(plan.hotelChanges), `${rupeeRange(cost.low, cost.high)} for two`].join(' · ')),
      el('p', {class: 'route-facts'}, `${sentenceCase(WINDOWS[plan.window].short)}: ${weatherText(plan)}`),
      el('button', {type: 'button', class: 'button button-text route-toggle no-print', 'data-keep': 'toggle', 'aria-expanded': String(open), on: {click: () => { open = !open; draw('toggle'); }}},
        el('span', {}, open ? 'Close the plan' : 'See the whole plan'), icon('down')),
      open ? details() : null);
    if (keep) holder.querySelector(`[data-keep="${keep}"]`)?.focus({preventScroll: true});
  }
  draw();
  return holder;
}
