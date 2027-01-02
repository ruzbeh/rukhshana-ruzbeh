import {el, svg, button, busy, toast, problemText} from './dom.js?v=10';
import {setTimeOfDay} from './questionnaire.js?v=10';
import {readTogether, moreQuestionsBox} from './results.js?v=10';
import {unsentBox} from './again.js?v=10';
import {copyText, openWhatsApp} from './share.js?v=10';
import {PEOPLE, partnerOf, coupleNames} from '../data/scales.js?v=10';
import {COUNTRIES, OFFERED, OFFERED_BEFORE, offeredAt} from '../data/destinations.js?v=10';
import {ROUTES} from '../data/routes.js?v=10';
import {WINDOWS} from '../data/estimates.js?v=10';
import {PHOTO_FOLDER, photoFor, photosOf} from '../data/photos.js?v=10';
import {STAY_LEVELS, COST_LABELS, weatherAt, stayPerNight, isOffered} from '../engine/planner.js?v=10';
import {bestVersion, topFive} from '../engine/matching.js?v=10';
import {tastesOf, suggestedTrip, restoredTrip, sameTrip, tripPlan, tripCost, tripDays, tripStops, dayPrices, tripAsText, datedNotes, withNights, withLevel, withPick, withLeave, windowOf, FIRST_LEAVE_DAY, LAST_LEAVE_DAY} from '../engine/package.js?v=10';
import {BENDS, bendOutcome, bendText} from '../engine/bends.js?v=10';
import {iterations, dayText, timeText} from '../engine/history.js?v=10';
import {essentials, combinedProfile} from '../engine/insights.js?v=10';
import {reasonsFor, unmetEssentials, stopNames, placeLine} from '../engine/explain.js?v=10';
import {rupees, rupeesInFull, rupeeRange, sentenceCase, lowerFirst, nightsText, hoursText, dateText, spanText, shortDateText, inOurVoice, listOf} from '../engine/format.js?v=10';

const LEG_ICONS = {
  flight: 'M21 3 3 10.5l7 2.5 2.5 7L21 3Z',
  train: 'M9 3h6a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM6 11h12M9 21l1.5-4M15 21l-1.5-4',
  drive: 'M5 17v-5l2-5h10l2 5v5M3 17h18M5 12h14M7.5 17v2M16.5 17v2'
};
const FIRST_RANKED = 5;
const DAY_KINDS = {travel: 'Travel day', full: 'Planned day', free: 'Free day'};

/*
 * Redraws by changing only what differs, so photos don't flicker and the button just pressed keeps the focus.
 * Nodes that stay keep their old listeners, which is why every tap here is read from data- attributes by one listener.
 */
function settle(shown, wanted) {
  if (shown.isEqualNode(wanted)) return shown;
  const alike = shown.nodeType === Node.ELEMENT_NODE && wanted.nodeType === Node.ELEMENT_NODE
    && shown.tagName === wanted.tagName && shown.childNodes.length === wanted.childNodes.length;
  if (!alike) {
    shown.replaceWith(wanted);
    return wanted;
  }
  [...shown.attributes].forEach(({name}) => { if (!wanted.hasAttribute(name) && name !== 'open') shown.removeAttribute(name); });
  [...wanted.attributes].forEach(({name, value}) => { if (shown.getAttribute(name) !== value) shown.setAttribute(name, value); });
  const fresh = [...wanted.childNodes];
  [...shown.childNodes].forEach((child, index) => settle(child, fresh[index]));
  return shown;
}

const part = (id, title, intro, ...content) => el('section', {class: 'trip-part', id},
  el('div', {}, el('h2', {tabindex: -1}, title), intro ? el('p', {class: 'trip-intro'}, intro) : null), ...content);
const tap = (action, details = {}) => ({type: 'button', 'data-do': action, ...Object.fromEntries(Object.entries(details).map(([name, value]) => [`data-${name}`, value]))});
const legIcon = kind => svg('svg', {class: 'icon', viewBox: '0 0 24 24', 'aria-hidden': 'true'}, svg('path', {d: LEG_ICONS[kind] || LEG_ICONS.drive}));
const photo = (found, shape) => el('img', {
  src: `${PHOTO_FOLDER}${found.file}`, alt: found.alt, loading: 'lazy', decoding: 'async',
  width: shape === 'wide' ? 1100 : 720, height: shape === 'wide' ? 688 : 900
});
const orderLine = names => names.length < 3 ? names.join(' first, then ') : `${names.slice(0, -1).join(', ')}, then ${names.at(-1)}`;
const warmthWord = high => high < 10 ? 'cold days' : high < 16 ? 'crisp days' : high < 23 ? 'mild days' : high < 30 ? 'warm days' : 'hot days';

function heroPart({plan, stops}, {headline, notes = []}) {
  const window = plan.window;
  const high = Math.round(stops.reduce((sum, {place, nights}) => sum + weatherAt(place, window).high * nights, 0) / plan.hotelNights);
  const tile = (figure, label) => el('div', {class: 'trip-tile'}, el('p', {class: 'trip-figure'}, figure), el('p', {}, label));
  return el('header', {class: 'trip-hero'},
    el('div', {class: 'trip-names'},
      el('p', {}, coupleNames(), el('br'), 'Our little escape'),
      el('div', {class: 'trip-bird', role: 'img', 'aria-label': 'A bluebird in flight'}, el('img', {src: 'assets/art/bird-flight.webp', alt: '', width: 1056, height: 347}))),
    el('h1', {tabindex: -1}, headline),
    el('p', {class: 'trip-lede'}, `${orderLine(stopNames(plan))}. ${plan.route.name}.`),
    notes.map(note => el('p', {class: 'trip-note'}, note)),
    el('img', {class: 'trip-art', src: 'assets/art/couple-drive.webp', alt: 'The two of you in an open car on a mountain road at sunset', width: 940, height: 583}),
    el('div', {class: 'trip-tiles'},
      tile(String(plan.nightsAway), plan.nightsAway === 1 ? 'night away' : 'nights away'),
      tile(`${high}°C`, warmthWord(high)),
      tile(String(plan.hotelChanges), plan.hotelChanges === 1 ? 'hotel change' : 'hotel changes')));
}

function momentsOf({stops, days}) {
  const each = stops.length > 2 ? 2 : 3;
  const seen = new Set();
  return stops.filter(({place}) => !seen.has(place.id) && seen.add(place.id)).flatMap(({place, index}) => {
    const here = days.filter(day => day.stop === index);
    const pictured = here.filter(day => day.kind === 'full' && photoFor(place.id, day.title));
    return [
      {order: 0, line: inOurVoice(place.arrive), where: `${place.name} · the day we arrive`, found: photoFor(place.id, 'arrive')},
      here.some(day => day.kind === 'free') ? {order: 2, line: inOurVoice(place.free), where: `${place.name} · a day with nothing planned`, found: photoFor(place.id, 'free')} : null,
      ...pictured.map(day => {
        const found = photoFor(place.id, day.title);
        return {order: 1, line: `${inOurVoice(day[found.shows || 'morning'])}.`, where: `${place.name} · ${inOurVoice(day.title)}`, found};
      })
    ].filter(Boolean).slice(0, each).sort((first, second) => first.order - second.order).map(moment => ({...moment, place}));
  });
}

const momentsPart = model => part('feel', 'How it will feel', null,
  el('div', {class: 'moments', role: 'region', 'aria-label': 'Moments from the trip. Swipe sideways.', tabindex: 0},
    momentsOf(model).map(({line, where, found}) => el('figure', {class: found ? 'moment' : 'moment moment-plain'},
      found ? photo(found, 'tall') : null,
      el('figcaption', {}, el('p', {class: 'moment-line'}, line), el('p', {class: 'moment-where'}, where))))));

function routePart({plan, trip, stops, days}, nextLeave) {
  const {arrive, between, depart} = plan.journeys;
  const end = (name, detail, controls) => el('li', {class: 'leg leg-end'}, el('span', {class: 'leg-mark', 'aria-hidden': 'true'}), el('div', {}, el('p', {class: 'leg-name'}, name), el('p', {class: 'leg-detail'}, detail), controls));
  const move = (kind, text) => el('li', {class: 'leg leg-move'}, el('span', {class: 'leg-mark', 'aria-hidden': 'true'}, legIcon(kind)), el('p', {}, text));
  const stay = ({place, nights, from, to}) => el('li', {class: 'leg leg-stay'}, el('span', {class: 'leg-mark', 'aria-hidden': 'true'}),
    el('div', {}, el('p', {class: 'leg-place'}, place.name), el('p', {class: 'leg-detail'}, `${nightsText(nights)} · ${spanText(from, to)}`)));
  const shift = (step, label) => el('button', {...tap('leave', {step}), class: 'chip', 'aria-disabled': String(nextLeave(trip.leave, step) === null)}, label);
  return part('route', 'Where we go', null, el('ol', {class: 'legs'},
    end('Mumbai', `We leave on ${dateText(days[0].date)}`, nextLeave ? el('div', {class: 'chips', role: 'group', 'aria-label': 'Change the day we leave'}, shift(-1, 'A day earlier'), shift(1, 'A day later')) : null),
    move('flight', `${plan.flight.out}${['', ' We land the next day.', ' We land two days later.'][plan.flight.nights]} Then ${lowerFirst(arrive.how)}, ${hoursText(arrive.hours)}.`),
    stops.flatMap((stop, index) => [
      stay(stop),
      index < between.length ? move(between[index].kind, `${dateText(stop.to)}. ${between[index].how}, ${hoursText(between[index].hours)}.`) : null
    ]),
    move('flight', `${depart.how.replace(/, then home$/, '')}. ${plan.flight.back}`),
    end('Mumbai', `Home on ${dateText(days.at(-1).date)}`)),
    datedNotes(plan.country, trip.leave, plan.nightsAway).map(note => el('p', {class: 'trip-note'}, note)));
}

function askedPart({match}, profiles) {
  const said = essentials(profiles).flatMap(({person, name, ownWords}) => [ownWords.must, ownWords.dream].filter(Boolean).map(text => ({person, name, text})));
  const allergies = essentials(profiles).filter(({ownWords}) => ownWords.allergy);
  const missed = unmetEssentials(match);
  return part('asked', said.length ? 'What you each asked for' : 'Why this one fits', null,
    said.length ? el('div', {class: 'asked'}, said.map(({person, name, text}) => el('div', {class: 'asked-card'},
      el('p', {class: 'asked-by'}, el('span', {class: `key-dot fill-${person}`, 'aria-hidden': 'true'}), name),
      el('blockquote', {}, `“${text}”`)))) : null,
    said.length ? el('h3', {}, 'Why this one fits') : null,
    el('ul', {class: 'points'}, reasonsFor(match, profiles).map(reason => el('li', {}, reason))),
    missed.length ? el('ul', {class: 'points points-missed'}, missed.map(text => el('li', {}, text))) : null,
    allergies.map(({name, ownWords}) => el('p', {class: 'trip-small'}, `To tell every hotel and kitchen, for ${name}: ${ownWords.allergy}`)));
}

const roomText = ({nights, room}) => {
  if (nights === 1) return 'One night here, so there’s no full day to plan.';
  if (room === 0) return 'Every day here has a plan. Take one out to leave a day free.';
  return room === 1 ? 'One day left with nothing planned.' : `${room} days left with nothing planned.`;
};

function stopCard(stop, {plan, prices}) {
  const {place, index, nights, level, picks, room, fewest, most, ideas, from, to} = stop;
  const found = photoFor(place.id, 'card');
  const step = (change, label, sign) => el('button', {...tap('nights', {stop: index, step: change}), class: 'step', 'aria-label': `${label} in ${place.name}`, 'aria-disabled': String(nights + change < fewest || nights + change > most)}, sign);
  const perDay = prices.perDay[index];
  return el('article', {class: 'stop-card'},
    found ? photo(found, 'wide') : null,
    el('div', {class: 'stop-body'},
      el('div', {}, el('p', {class: 'trip-small'}, place.region), el('h3', {}, place.name), el('p', {}, inOurVoice(place.line))),
      el('div', {class: 'stop-nights'},
        el('div', {}, el('p', {class: 'stop-label'}, 'Nights'), el('p', {class: 'trip-small'}, spanText(from, to))),
        el('div', {class: 'stepper'}, step(-1, 'One night fewer', '−'), el('span', {class: 'step-count', 'aria-live': 'polite'}, String(nights)), step(1, 'One night more', '+'))),
      el('div', {},
        el('p', {class: 'stop-label'}, 'Where we sleep'),
        el('div', {class: 'stay-levels', role: 'group', 'aria-label': `Where we sleep in ${place.name}`}, STAY_LEVELS.map(({id, label}) => el('button', {...tap('level', {stop: index, level: id}), class: 'stay-level', 'aria-pressed': String(id === level)},
          el('span', {class: 'stay-level-name'}, label), el('span', {class: 'stay-level-price'}, rupeesInFull(stayPerNight(place, id, plan.window), 100))))),
        el('p', {class: 'trip-small stop-after'}, `${sentenceCase(inOurVoice(place.stays[level][0]))}, about ${rupeesInFull(stayPerNight(place, level, plan.window), 100)} a night.`)),
      el('div', {},
        el('p', {class: 'stop-label'}, 'What we’ll do'),
        nights > 1 ? el('div', {class: 'ideas'}, ideas.map(idea => {
          const chosen = picks.includes(idea.title);
          return el('button', {...tap('pick', {stop: index, title: idea.title}), class: 'idea', 'aria-pressed': String(chosen), 'aria-disabled': String(!chosen && room === 0)},
            el('span', {class: 'idea-title'}, inOurVoice(idea.title)), el('span', {class: 'idea-mark'}, chosen ? 'In the plan' : room ? 'Add' : 'No room'),
            el('span', {class: 'idea-detail'}, inOurVoice(`${idea.am}. ${idea.pm}.`)),
            perDay ? el('span', {class: 'idea-detail'}, `About ${rupeesInFull(perDay, 100)} for two`) : null);
        })) : null,
        el('p', {class: 'trip-small stop-after'}, roomText({nights, room})))));
}

const planPart = model => part('ours', 'Make it ours', 'Change the nights, the hotel or the days. The total at the bottom keeps up.',
  model.stops.map(stop => stopCard(stop, model)),
  el('p', {class: 'trip-small'}, 'Your changes stay on this phone. Send the plan from the cost section to share them.'));

const daysPart = ({days}) => part('days', 'Day by day', null, el('ol', {class: 'trip-days'}, days.map(day => el('li', {class: `trip-day trip-day-${day.kind}`},
  el('div', {}, el('p', {class: 'trip-day-number'}, `Day ${day.number}`), el('p', {class: 'trip-day-date'}, shortDateText(day.date))),
  el('div', {},
    el('p', {class: 'trip-day-kind'}, DAY_KINDS[day.kind]),
    el('p', {class: 'trip-day-title'}, inOurVoice(day.title)),
    [day.travel, day.morning, day.afternoon, day.evening].filter(Boolean).map(text => el('p', {}, inOurVoice(text))))))));

function budgetLine(total, limit) {
  if (!limit) return null;
  return total <= limit
    ? {inside: true, short: `inside ${rupees(limit)}`, full: `Inside ${rupees(limit)}, with about ${rupeesInFull(limit - total)} to spare.`}
    : {inside: false, short: `${rupeesInFull(total - limit)} over ${rupees(limit)}`, full: `About ${rupeesInFull(total - limit)} over ${rupees(limit)}.`};
}

const totalBar = ({cost, plan}, limit) => {
  const budget = budgetLine(cost.total, limit);
  return el('button', {...tap('goto', {target: 'costs'}), class: 'trip-total'},
    el('span', {class: 'trip-total-sum'}, rupees(cost.total)),
    el('span', {class: 'trip-total-words'}, `${nightsText(plan.nightsAway)} · ${budget ? budget.short : 'for two, from Mumbai'}`));
};

function costPart({cost, changed}, limit, twoBudgets, {lookingBack = false} = {}) {
  const budget = budgetLine(cost.total, limit);
  return part('costs', 'What it costs', null,
    el('div', {class: 'cost-card'},
      el('p', {class: 'trip-small'}, 'Everything for two, from Mumbai'),
      el('p', {class: 'cost-sum', role: 'status'}, rupees(cost.total)),
      budget ? el('p', {class: `cost-budget ${budget.inside ? '' : 'cost-over'}`}, budget.full, twoBudgets ? ' That’s the lower of your two budgets.' : '') : null,
      el('dl', {class: 'cost-rows'}, Object.keys(COST_LABELS).map(id => el('div', {}, el('dt', {}, COST_LABELS[id]), el('dd', {}, rupeesInFull(cost.parts[id]))))),
      el('p', {class: 'trip-small'}, `Likely range ${rupeeRange(cost.low, cost.high)}. These are planning estimates, not live prices.`)),
    lookingBack ? null : el('div', {class: 'button-row'},
      el('button', {...tap('send'), class: 'button button-soft'}, 'Send this plan on WhatsApp'),
      el('button', {...tap('copy'), class: 'button button-soft'}, 'Copy it'),
      changed ? el('button', {...tap('reset'), class: 'button button-soft'}, 'Back to the suggested plan') : null));
}

function bendsPart(offered, picked, bent) {
  if (!offered.length) return null;
  const {outcome, facts: figures} = bent || {};
  const [title, facts] = outcome ? bendText(outcome, figures) : [];
  return part('bends', 'If one of us bends a little', 'Tap one to see where it would take us.',
    el('div', {class: 'chips', role: 'group', 'aria-label': 'Ways to bend'}, offered.map(({id, label}) => el('button', {...tap('bend', {bend: id}), class: 'chip', 'aria-pressed': String(id === picked)}, label))),
    outcome ? el('div', {class: 'bend-card', role: 'status'},
      el('p', {class: 'trip-small'}, `${outcome.detail}:`),
      el('p', {class: 'bend-title'}, title),
      facts ? el('p', {}, facts) : null,
      outcome.sameRoute ? null : el('button', {...tap('bent', {bend: picked}), class: 'button button-soft'}, 'Show me that trip')) : null);
}

function othersPart(others, markOf, versionCount) {
  return part('others', 'Other trips that fit', 'Tap one to look at it the same way.',
    el('div', {class: 'others'}, others.map(match => el('button', {...tap('route', {route: match.plan.route.id}), class: 'other'},
      el('span', {class: 'other-places'}, placeLine(match.plan)),
      markOf(match) ? el('span', {class: 'other-mark'}, markOf(match)) : null,
      el('span', {class: 'other-facts'}, `${COUNTRIES[match.plan.country].name} · ${nightsText(match.plan.nightsAway)} · about ${rupees(match.cost.total)}`)))),
    el('button', {...tap('worked'), class: 'button button-text'}, 'How this was worked out'),
    versionCount > 1 ? el('button', {...tap('versions'), class: 'button button-text'}, `Earlier trips (${versionCount - 1})`) : null,
    el('button', {...tap('again'), class: 'button button-text'}, 'Answer the questions again'));
}

function yesPart({plan}, saidYes, person) {
  const partner = PEOPLE[partnerOf(person)].name;
  const mine = saidYes.includes(person);
  const theirs = saidYes.includes(partnerOf(person));
  const country = COUNTRIES[plan.country].name;
  const words = mine && theirs ? `You’ve both said yes. ${country} it is.`
    : mine ? `You’ve said yes. Now it’s ${partner}’s turn.`
      : theirs ? `${partner} has already said yes to this one.` : null;
  return el('section', {class: 'trip-yes', id: 'yes'},
    el('img', {src: 'assets/art/couple-cafe.webp', alt: 'The two of you at a café table with two coffees', width: 480, height: 476, loading: 'lazy', decoding: 'async'}),
    el('h2', {tabindex: -1}, mine && theirs ? 'Then it’s settled' : 'Shall we?'),
    words ? el('p', {role: 'status'}, words) : null,
    el('div', {class: 'trip-yes-buttons'},
      mine ? null : el('button', {...tap('yes'), class: 'button button-primary'}, 'Yes, this one'),
      mine && !theirs ? el('button', {...tap('send'), class: 'button button-primary'}, `Send it to ${partner}`) : null,
      mine ? el('button', {...tap('no'), class: 'button button-soft'}, 'Take my yes back') : el('button', {...tap('goto', {target: 'costs'}), class: 'button button-soft'}, 'Look at the cost again')));
}

function creditsPart({stops}) {
  const seen = new Set();
  const used = stops.filter(({place}) => !seen.has(place.id) && seen.add(place.id)).flatMap(({place}) => photosOf(place.id));
  return el('footer', {class: 'trip-foot'},
    el('p', {}, 'Dates, prices and weather here are for planning. Nothing is booked, and nothing checks what’s available.'),
    used.length ? el('details', {}, el('summary', {}, 'Photo credits'),
      el('ul', {}, used.map(({title, by, licence, page}) => el('li', {}, el('a', {href: page, target: '_blank', rel: 'noopener noreferrer'}, title), ` by ${by}, ${licence}, cropped.`)))) : null);
}

const hasTwoBudgets = profiles => new Set(profiles.filter(profile => profile.budget).map(profile => profile.budget.limit)).size > 1;
const modelOf = (match, suggested, trip) => ({
  match, suggested, trip, plan: tripPlan(trip), stops: tripStops(trip), days: tripDays(trip),
  cost: tripCost(trip, suggested), prices: dayPrices(suggested), changed: !sameTrip(trip, suggested)
});
const figuresOf = ({match, plan, cost}) => ({route: match.plan.route.id, nights: plan.nightsAway, total: Math.round(cost.total)});

export const offeredCountries = () => listOf(OFFERED.map(id => COUNTRIES[id].name));

const routeKept = kept => kept && ROUTES.find(({id}) => id === kept.route);

// Newest first. The same answers can lead elsewhere once the planner itself changes, so what was seen before that gets its own line.
// “newFacts” goes away with the next send, so it takes no number: the numbers people remember must never move.
export function tripsSoFar(shared, rankedNow) {
  const versions = iterations(shared).map(version => ({...version, id: String(version.at), from: version.at, countries: OFFERED}));
  const last = OFFERED_BEFORE.at(-1);
  const cutDown = versions.findIndex(({at, kept}) => at < last.until || (routeKept(kept) && !isOffered(routeKept(kept))));
  const overtaken = ({kept}) => routeKept(kept) && kept.route !== (rankedNow || readTogether(shared).ranked)[0].plan.route.id;
  const lines = versions.flatMap((version, index) => {
    if (index === cutDown) return [
      {...version, from: Math.max(version.at, last.until), kept: null, movedBy: 'fewerCountries'},
      {...version, id: `${version.id}-before`, countries: last.countries, crossedCut: true}
    ];
    if (index === 0 && overtaken(version)) return [{...version, kept: null, movedBy: 'newFacts'}, {...version, id: `${version.id}-before`}];
    return [cutDown >= 0 && index > cutDown ? {...version, countries: offeredAt(Math.min(versions[index - 1].at, last.until) - 1)} : version];
  });
  const numbered = lines.filter(({movedBy}) => movedBy !== 'newFacts');
  return lines.map(line => ({...line, number: numbered.includes(line) ? numbered.length - numbered.indexOf(line) : null}));
}

// The trip kept at the time stays first. The rest of the order was never kept, so the answers of that time are worked through again.
// A trip is kept when a version is first opened, so one opened only after the list was cut down kept a trip from the shorter list.
export function tripThen({kept, shared, countries, crossedCut}, wanted) {
  const {profiles, ranked} = readTogether(shared, countries);
  const idOf = match => match.plan.route.id;
  const keptFirst = Boolean(routeKept(kept)) && (!crossedCut || !isOffered(routeKept(kept)) || idOf(ranked[0]) === kept.route);
  const byFit = keptFirst ? [bestVersion(routeKept(kept), profiles), ...ranked.filter(match => idOf(match) !== kept.route)] : ranked;
  const five = topFive(byFit);
  const ranking = [...five, ...byFit.filter(match => !five.some(shown => idOf(shown) === idOf(match)))];
  const match = ranking.find(each => idOf(each) === wanted) || ranking[0];
  const place = ranking.indexOf(match) + 1;
  const suggested = suggestedTrip(match, tastesOf(profiles));
  const model = modelOf(match, suggested, suggested);
  const asSeen = keptFirst && place === 1;
  return {model, profiles, ranking, place, keptFirst, asSeen, figures: asSeen ? kept : figuresOf(model)};
}

function rankingPart({ranking, model, version, keptFirst, go}) {
  const row = (match, index) => {
    const {route, country, nightsAway} = match.plan;
    const open = route.id === model.match.plan.route.id;
    return el('li', {}, el('button', {type: 'button', class: 'other other-ranked', 'aria-current': open ? 'true' : null, on: {click: () => go({name: 'versions', id: version.id, trip: route.id})}},
      el('span', {class: 'other-rank'}, String(index + 1)),
      el('span', {class: 'other-places'}, placeLine(match.plan)),
      open ? el('span', {class: 'other-mark'}, 'You’re looking at this one') : null,
      el('span', {class: 'other-facts'}, `${COUNTRIES[country].name} · ${nightsText(nightsAway)} · about ${rupees(match.cost.total)}`)));
  };
  const list = el('ol', {class: 'others'}, ranking.slice(0, FIRST_RANKED).map(row));
  const showAll = button(`Show all ${ranking.length}`, () => {
    list.append(...ranking.slice(FIRST_RANKED).map((match, index) => row(match, index + FIRST_RANKED)));
    list.children[FIRST_RANKED].querySelector('button').focus({preventScroll: true});
    showAll.remove();
  }, {kind: 'soft'});
  return part('ranking', 'The ranking then', keptFirst
    ? 'The first is the trip you saw. The rest are worked out again from your answers then, at today’s prices.'
    : 'Worked out again from your answers then, at today’s prices.', list, el('div', {class: 'button-row'}, showAll));
}

export function pastTripScreen({version, wanted, store, go, topBar}) {
  setTimeOfDay(0);
  const {model, profiles, ranking, place, keptFirst, figures, asSeen} = tripThen(version, wanted);
  const {plan, cost} = model;
  const bothSaidYes = route => (store.shared.shortlist[route.id] || []).length === 2;
  const settled = ROUTES.some(route => isOffered(route) && bothSaidYes(route));
  const stillOffered = isOffered(model.match.plan.route);
  const sameAnswers = version.sentAt[store.person] === store.shared.sentAt[store.person];
  const notes = [
    place > 1 ? `Number ${place} in your ranking then, at today’s prices.` : asSeen ? null : 'Worked out again from what you’d both said by then, with the places and prices in the planner today. It may not be the exact trip you saw.',
    asSeen && rupees(figures.total) !== rupees(cost.total) ? `That day it came to about ${rupees(figures.total)}. Prices here are today’s.` : null,
    stillOffered ? null : `The planner now looks only at ${offeredCountries()}, so this one is here to look back on.`,
    !stillOffered && bothSaidYes(model.match.plan.route) ? 'You had both said yes to it.' : null
  ].filter(Boolean);
  const bringBack = () => {
    store.keepTrips({...store.keptTrips(), chosen: model.match.plan.route.id});
    go({name: 'trip'});
  };
  return el('div', {class: 'screen screen-trip'},
    topBar({title: `Version ${version.number}`, detail: dayText(version.from)}),
    el('main', {class: 'trip'},
      el('div', {class: 'trip-region'}, heroPart(model, {headline: `${COUNTRIES[plan.country].name}, as of ${dayText(version.from)}`, notes}),
        rankingPart({ranking, model, version, keptFirst, go})),
      el('div', {class: 'trip-region'},
        momentsPart(model), routePart(model), askedPart(model, profiles), daysPart(model),
        costPart(model, combinedProfile(profiles).limit, hasTwoBudgets(profiles), {lookingBack: true}),
        part('then', 'From here', `This is where you stood at ${timeText(version.from)} on ${dayText(version.from)}.`,
          el('div', {class: 'button-row'},
            settled || !stillOffered ? null : button('Look at this trip again', bringBack, {kind: 'primary'}),
            sameAnswers ? null : button('Your answers then', () => go({name: 'review', id: String(version.sentAt[store.person])}), {kind: 'soft'}),
            button('Our trips so far', () => go({name: 'versions'}), {kind: 'soft'})))),
      creditsPart(model)));
}

export function tripScreen({store, go, topBar}) {
  setTimeOfDay(0);
  const together = readTogether(store.shared);
  const {profiles, ranked, five, lean, waiting, said} = together;
  const tastes = tastesOf(profiles);
  const combined = combinedProfile(profiles);
  const twoBudgets = hasTwoBudgets(profiles);
  const versions = tripsSoFar(store.shared, ranked);
  const [latest] = iterations(store.shared);
  const best = ranked[0];
  const matchOf = id => ranked.find(match => match.plan.route.id === id);
  const idOf = match => match.plan.route.id;
  const partner = partnerOf(store.person);
  const saidYes = id => store.shared.shortlist[id] || [];
  const kept = store.keptTrips();
  const trips = kept.trips && typeof kept.trips === 'object' ? {...kept.trips} : {};
  const settled = ranked.find(match => saidYes(idOf(match)).length === 2);
  const theirs = ranked.find(match => saidYes(idOf(match)).includes(partner));
  let routeId = idOf(settled || matchOf(kept.chosen) || theirs || best);
  let pickedBend = null;
  const bent = new Map();
  const offered = BENDS.filter(bend => bend.change(said));
  const agreedWeeks = Object.keys(WINDOWS).filter(id => profiles.every(profile => !profile.windows.length || profile.windows.includes(id)));
  const nextLeave = (day, step) => {
    for (let next = day + step; next >= FIRST_LEAVE_DAY && next <= LAST_LEAVE_DAY; next += step) if (!agreedWeeks.length || agreedWeeks.includes(windowOf(next))) return next;
    return null;
  };

  const read = () => {
    const match = matchOf(routeId);
    const suggested = suggestedTrip(match, tastes);
    return modelOf(match, suggested, restoredTrip(trips[routeId], suggested));
  };
  if (latest && !latest.kept) {
    const suggested = suggestedTrip(best, tastes);
    store.keepTrip({at: latest.at, ...figuresOf(modelOf(best, suggested, suggested))}).catch(() => {});
  }
  const bentTo = outcome => {
    const usual = suggestedTrip(matchOf(idOf(outcome.match)), tastes);
    const trip = restoredTrip(suggestedTrip(outcome.match, tastes), usual);
    return {outcome, trip, usual, facts: {nights: tripPlan(trip).nightsAway, total: tripCost(trip, usual).total}};
  };

  function headline({plan}) {
    const country = COUNTRIES[plan.country].name;
    if (saidYes(routeId).length === 2) return {headline: `We’re going to ${country}`, notes: routeId === idOf(best) ? [] : [`Our answers now point to ${orderLine(stopNames(best.plan))}. It’s further down.`]};
    const elsewhere = ranked.find(match => idOf(match) !== routeId && saidYes(idOf(match)).includes(partner));
    const notes = elsewhere ? [`${PEOPLE[partner].name} has said yes to ${orderLine(stopNames(elsewhere.plan))}. It’s further down.`] : [];
    if (routeId !== idOf(best)) return {headline: plan.country === best.plan.country ? `${country}, another way` : `What about ${country}?`, notes: elsewhere === best ? notes : [...notes, `Our best fit is still ${orderLine(stopNames(best.plan))}. It’s further down.`]};
    if (lean.verdict === 'early') return {headline: `A first idea: ${country}`, notes: [...notes, 'Most questions are still open, so treat this as a first sketch.']};
    if (lean.verdict === 'even') return {headline: `Shall we go to ${country}?`, notes: [...notes, `${COUNTRIES[lean.other.plan.country].name} suits you just as well. Its best trip is further down.`]};
    return {headline: waiting || lean.verdict === 'lean' ? `Shall we go to ${country}?` : `We’re going to ${country}`, notes};
  }
  const markOf = match => [
    match === best ? 'Our best fit' : null,
    saidYes(idOf(match)).length === 2 ? 'You’ve both said yes' : saidYes(idOf(match)).includes(partner) ? `${PEOPLE[partner].name} said yes` : saidYes(idOf(match)).length ? 'You said yes' : null
  ].filter(Boolean).join(' · ');
  const others = () => [...new Map([best, ...ranked.filter(match => saidYes(idOf(match)).length), lean.other, ...five].map(match => [idOf(match), match])).values()].filter(match => idOf(match) !== routeId).slice(0, 6);

  const drawTop = model => el('div', {class: 'trip-region'}, heroPart(model, headline(model)));
  const drawMiddle = model => el('div', {class: 'trip-region'},
    momentsPart(model), routePart(model, nextLeave), askedPart(model, profiles),
    el('div', {class: 'trip-region trip-planning'}, planPart(model), daysPart(model), totalBar(model, combined.limit)),
    costPart(model, combined.limit, twoBudgets),
    bendsPart(offered, pickedBend, bent.get(pickedBend)));
  const drawEnd = model => el('div', {class: 'trip-region'},
    othersPart(others(), markOf, versions.length), yesPart(model, saidYes(routeId), store.person), creditsPart(model));

  let model = read();
  let top = drawTop(model);
  let middle = drawMiddle(model);
  let end = drawEnd(model);
  const redraw = () => {
    model = read();
    top = settle(top, drawTop(model));
    middle = settle(middle, drawMiddle(model));
    end = settle(end, drawEnd(model));
  };
  const keep = () => store.keepTrips({chosen: routeId === best.plan.route.id ? null : routeId, trips});
  const change = edit => {
    const next = edit(model.trip);
    if (sameTrip(next, model.suggested)) delete trips[routeId];
    else trips[routeId] = next;
    keep();
    redraw();
  };
  const openRoute = id => {
    routeId = id;
    pickedBend = null;
    keep();
    redraw();
    window.scrollTo({top: 0});
    top.querySelector('h1').focus({preventScroll: true});
  };
  const moveTo = id => {
    const target = document.getElementById(id);
    target.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    target.querySelector('h2').focus({preventScroll: true});
  };
  const answer = (target, saved) => busy(target, async () => {
    try {
      await store.shortlist(routeId, saved);
      redraw();
    } catch (error) { toast(problemText(error)); }
  });

  const ACTIONS = {
    nights: ({stop, step}) => change(trip => withNights(trip, Number(stop), trip.stops[Number(stop)].nights + Number(step))),
    level: ({stop, level}) => change(trip => withLevel(trip, Number(stop), level)),
    pick: ({stop, title}) => change(trip => withPick(trip, Number(stop), title, !trip.stops[Number(stop)].picks.includes(title))),
    leave: ({step}) => change(trip => withLeave(trip, nextLeave(trip.leave, Number(step)) ?? trip.leave)),
    reset: () => change(() => model.suggested),
    bend: ({bend}) => {
      pickedBend = pickedBend === bend ? null : bend;
      if (pickedBend && !bent.has(bend)) bent.set(bend, bentTo(bendOutcome(BENDS.find(({id}) => id === bend), said, ranked)));
      redraw();
    },
    route: ({route}) => { if (matchOf(route)) openRoute(route); },
    bent: ({bend}) => {
      const {outcome, trip, usual} = bent.get(bend);
      if (sameTrip(trip, usual)) delete trips[idOf(outcome.match)];
      else trips[idOf(outcome.match)] = trip;
      openRoute(idOf(outcome.match));
    },
    goto: ({target}) => moveTo(target),
    worked: () => go({name: 'results'}),
    versions: () => go({name: 'versions'}),
    again: () => go({name: 'again'}),
    send: () => openWhatsApp(tripAsText(model.trip, model.suggested)),
    copy: () => copyText(tripAsText(model.trip, model.suggested), 'Plan copied'),
    yes: (details, target) => answer(target, true),
    no: (details, target) => answer(target, false)
  };
  const onTap = event => {
    const target = event.target.closest('[data-do]');
    if (!target || target.getAttribute('aria-disabled') === 'true') return;
    ACTIONS[target.dataset.do]({...target.dataset}, target);
  };

  const questions = moreQuestionsBox({together, store, go});

  return el('div', {class: 'screen screen-trip'},
    topBar({title: 'Our Little Escape', detail: ''}),
    el('main', {class: 'trip', on: {click: onTap}}, top, unsentBox({store, go}), waiting ? questions : null, middle, waiting ? null : questions, end));
}
