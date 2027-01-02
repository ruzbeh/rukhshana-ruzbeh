import {el, button, icon, list, words, busy, toast, problemText, fill} from './dom.js?v=10';
import {overlapList, preferenceBars, spectrums, peopleKey, costRanges, costTable} from './charts.js?v=10';
import {itinerary} from './itinerary.js?v=10';
import {setTimeOfDay} from './questionnaire.js?v=10';
import {unsentBox} from './again.js?v=10';
import {copyText, openWhatsApp} from './share.js?v=10';
import {PEOPLE, PEOPLE_IDS, partnerOf} from '../data/scales.js?v=10';
import {COUNTRIES} from '../data/destinations.js?v=10';
import {ESTIMATES, SOURCES, CHECK_BEFORE_BOOKING} from '../data/estimates.js?v=10';
import {plainAnswers} from '../engine/answers.js?v=10';
import {buildProfile} from '../engine/profile.js?v=10';
import {rankRoutes, topFive, countryLean} from '../engine/matching.js?v=10';
import {agreements, complements, differences, canCompare, essentials, unknowns, combinedProfile, compareSides} from '../engine/insights.js?v=10';
import {questionsWorthAsking} from '../engine/discovery.js?v=10';
import {placeLine, profileAsText, stopNames} from '../engine/explain.js?v=10';
import {listOf, sentenceCase} from '../engine/format.js?v=10';

const MOST_ROUNDS = 3;

const followUpsOf = (person, rounds) => rounds.filter(round => round.answers)
  .flatMap(round => round.questions.map((question, index) => ({question, option: round.answers[person][index]})));

export function readTogether(shared, countries) {
  const profilesAfter = rounds => PEOPLE_IDS.map(person => buildProfile(person, plainAnswers(shared.answers[person]), followUpsOf(person, rounds)));
  const profiles = profilesAfter(shared.rounds);
  const ranked = rankRoutes(profiles, {}, countries);
  const finished = shared.rounds.filter(round => round.answers);
  const said = {
    answers: Object.fromEntries(PEOPLE_IDS.map(person => [person, plainAnswers(shared.answers[person])])),
    followUps: Object.fromEntries(PEOPLE_IDS.map(person => [person, followUpsOf(person, shared.rounds)]))
  };
  return {profiles, ranked, five: topFive(ranked), lean: countryLean(ranked), said, waiting: shared.rounds.find(round => !round.answers) || null,
    get before() { return finished.length ? rankRoutes(profilesAfter(finished.slice(0, -1)), {}, countries) : null; }};
}

const section = (id, title, intro, ...content) => el('section', {class: 'part', id}, el('h2', {tabindex: -1}, title), intro ? el('p', {class: 'part-intro'}, intro) : null, ...content);

const NAV = [['personality', 'Personality'], ['agree', 'Agree'], ['differ', 'Differ'], ['sides', 'Side by side'], ['essentials', 'Must-haves'], ['routes', 'Five routes'], ['costs', 'Costs'], ['more', 'More routes'], ['share', 'Share']];

function resultsNav() {
  const links = NAV.map(([id, label]) => el('a', {href: `#${id}`, 'data-part': id, on: {click: event => {
    event.preventDefault();
    const part = document.getElementById(id);
    part.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    part.querySelector('h2').focus({preventScroll: true});
  }}}, label));
  const nav = el('nav', {class: 'parts no-print', 'aria-label': 'Results'}, el('div', {class: 'parts-row'}, links));
  const watcher = new IntersectionObserver(entries => entries.filter(entry => entry.isIntersecting).forEach(entry => links.forEach(link => {
    const here = link.dataset.part === entry.target.id;
    link.toggleAttribute('aria-current', here);
    if (here) link.parentElement.scrollTo({left: link.offsetLeft - 40, behavior: 'smooth'});
  })), {rootMargin: '-25% 0px -65% 0px'});
  requestAnimationFrame(() => NAV.forEach(([id]) => { const part = document.getElementById(id); if (part) watcher.observe(part); }));
  return nav;
}

const quietText = quiet => quiet.length === 2 ? 'Most questions are still open for both of you, so treat all of this as a first sketch.'
  : `${PEOPLE[quiet[0]].name} left most questions open, so this leans on ${PEOPLE[partnerOf(quiet[0])].name}’s answers.`;

function personalityPart(combined, quiet) {
  return section('personality', 'Our honeymoon personality', null,
    el('p', {class: 'personality-title'}, combined.title),
    el('div', {class: 'prose prose-large'}, words(...combined.portrait), quiet ? el('p', {}, quietText(quiet)) : null),
    el('dl', {class: 'details'}, combined.details.map(({label, text}) => el('div', {}, el('dt', {}, label), el('dd', {}, text)))));
}

function agreePart(profiles) {
  const {shared, places, style} = agreements(profiles);
  const together = complements(profiles);
  return section('agree', 'Where we agree', shared.length ? 'The larger the circle, the more it matters to that person.' : null,
    shared.length ? [peopleKey(), overlapList(shared)] : el('p', {}, 'No strong favourite in common yet. The routes lean on what neither of you minds.'),
    places.length || style.length ? el('ul', {class: 'points'},
      places.length ? el('li', {}, `You’re both at ease near ${listOf(places)}.`) : null,
      style.map(({label, words: answer}) => el('li', {}, `${label}: you’re close to the same answer. ${answer ? `“${answer}”.` : ''}`))) : null,
    together.length ? [el('h3', {}, 'One of you loves it, the other’s happy to come along'), list(together.map(({text}) => text), 'points')] : null);
}

const differPart = profiles => {
  const found = differences(profiles);
  return section('differ', 'Where we differ', found.length ? 'None of these is a problem to solve. Each has a way to plan around it.' : null,
    found.length ? el('div', {class: 'differences'}, found.map(({title, text, bridge}) => el('div', {class: 'difference'}, el('h3', {}, title), el('p', {}, text), bridge ? el('p', {class: 'bridge'}, bridge) : null)))
      : el('p', {}, canCompare(profiles) ? 'Nothing far apart. Your answers sit close together on everything you both rated.' : 'Too early to tell. There are only a few things you’ve both given an answer on.'));
};

function sidesPart(profiles) {
  const sides = compareSides(profiles);
  const views = [['experiences', 'What we’d do', () => preferenceBars(sides.experiences)], ['stay', 'Where we’d stay', () => preferenceBars(sides.stay)], ['style', 'How we’d travel', () => spectrums(sides.style)]];
  const holder = el('div', {class: 'sides-holder'});
  const tabs = views.map(([id, label, view]) => el('button', {type: 'button', class: 'segment', 'aria-pressed': 'false', 'data-view': id, on: {click: () => choose(id, view)}}, label));
  const choose = (id, view) => {
    tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.view === id)));
    holder.replaceChildren(view());
  };
  choose('experiences', views[0][2]);
  return section('sides', 'Side by side', 'What each of you said, on the same scale.', el('div', {class: 'segments', role: 'group', 'aria-label': 'Choose what to compare'}, tabs), peopleKey(), holder);
}

function essentialsPart(profiles) {
  const open = unknowns(profiles);
  return section('essentials', 'Must-haves and never', 'Routes that keep these come first, whatever else they offer.',
    el('div', {class: 'essentials'}, essentials(profiles).map(({person, name, musts, never, rather, worries, ownWords}) => el('div', {class: 'essential'},
      el('h3', {}, el('span', {class: `key-dot fill-${person}`, 'aria-hidden': 'true'}), name),
      el('dl', {}, [['Must have', musts, 'Nothing marked as essential'], ['Firm no', never, 'Nothing ruled out'], ['Rather not', rather], ['On their mind', worries]]
        .filter(([, items, empty]) => items.length || empty).map(([label, items, empty]) => el('div', {}, el('dt', {}, label), el('dd', {}, sentenceCase(listOf(items)) || empty)))),
      [ownWords.must, ownWords.dream].filter(Boolean).map(text => el('blockquote', {}, text)),
      ownWords.allergy ? el('p', {class: 'route-missed'}, icon('alert'), `Allergy: ${ownWords.allergy}`) : null))),
    open.length ? [el('h3', {}, 'Still open'), el('p', {}, 'We treat these as unknown. They don’t count against any route.'), list(open, 'points')] : null);
}

function leanText({lead, other, verdict, quiet}) {
  if (verdict === 'early') return ['It’s too early to lean towards a country.', `${quietText(quiet)} These five are places to start talking from.`];
  const first = COUNTRIES[lead.plan.country].name;
  const second = COUNTRIES[other.plan.country].name;
  if (verdict === 'even') return [`${first} and ${second} suit you about equally.`, `Your best ${first} route and your best ${second} route come out level. That’s a real result, not a gap in the answers, and you don’t need to settle it today.`];
  if (verdict === 'essentials') return [`${first} keeps more of your must-haves.`, lead.missed ? `Every ${second} route misses more of what you called essential than the first route here does.` : `Every ${second} route misses something one of you called essential. The first route here doesn’t.`];
  if (verdict === 'lean') return [`Your answers lean towards ${first}.`, `Not by much. The best ${second} route is close behind.`];
  return [`${first} fits your answers better.`, `The best ${second} route is still worth a look, but it asks more of you both.`];
}

function changeText({before, ranked}) {
  if (!before) return null;
  const now = ranked[0].plan;
  const place = before.findIndex(({plan}) => plan.route.id === now.route.id);
  return place === 0 ? `Your extra answers kept ${listOf(stopNames(now))} in first place.` : `Your extra answers moved ${listOf(stopNames(now))} from number ${place + 1} to first.`;
}

export function moreQuestionsBox({together, store, go, sayWhenNone = false}) {
  const partner = PEOPLE[partnerOf(store.person)].name;
  const holder = el('div', {class: 'more-questions no-print'});
  const {waiting, lean} = together;
  const count = number => number === 1 ? 'One more question' : `${sentenceCase(['', 'one', 'two', 'three', 'four', 'five', 'six'][number])} more questions`;
  if (waiting) {
    holder.append(...(waiting.mine
      ? [el('h3', {}, `Waiting for ${partner}’s extra answers`), el('p', {}, 'Yours are in. The routes will update here once you’ve both answered.')]
      : [el('h3', {}, `${count(waiting.questions.length)} for you`), el('p', {}, waiting.partnerDone ? `${partner} has already answered.` : 'You both answer the same ones, separately.'), button('Answer now', () => go({name: 'more'}), {kind: 'primary'})]));
    return holder;
  }
  const nothingToAsk = (title, text) => holder.append(el('h3', {}, title), el('p', {}, text));
  if (store.shared.rounds.length >= MOST_ROUNDS) {
    if (!sayWhenNone) return null;
    nothingToAsk('You’ve both done all three rounds', 'There are no more after that. What you said in them still counts.');
    return holder;
  }
  setTimeout(() => {
    const questions = questionsWorthAsking(together.profiles, together.ranked, store.shared.rounds.flatMap(round => round.questions));
    if (!questions.length) {
      const even = lean.verdict === 'even' ? 'There’s nothing left to ask that would change the order. When two trips fit this evenly, either is a good choice.' : null;
      if (sayWhenNone) nothingToAsk('Nothing more to ask right now', even || 'No other question would change the order of your trips. If either of you changes an answer, new ones can come up here.');
      else if (even) holder.append(el('p', {}, even));
      return;
    }
    holder.append(el('h3', {}, `${count(questions.length)} for you both`), el('p', {}, 'Quick picks, a few seconds each. You’d each answer on your own.'),
      button('Answer them', event => busy(event.currentTarget, async () => {
        try {
          await store.startRound(questions);
          go({name: 'more'});
        } catch (error) { toast(problemText(error)); }
      }), {kind: 'primary'}));
  }, 60);
  return holder;
}

const FIRST_SHOWN = 4;
const averageHigh = ({plan}) => plan.stops.reduce((sum, {place, nights}) => sum + place.climate.high * nights, 0) / plan.hotelNights;
const FILTERS = [
  {id: 'all', label: 'All', keep: () => true},
  {id: 'same', label: 'Same country', keep: (match, first) => match.plan.country === first.plan.country},
  {id: 'elsewhere', label: 'Other countries', keep: (match, first) => match.plan.country !== first.plan.country},
  {id: 'slower', label: 'Slower', keep: (match, first) => match.effort < first.effort - 0.1},
  {id: 'warmer', label: 'Warmer', keep: (match, first) => averageHigh(match) > averageHigh(first) + 3},
  {id: 'cheaper', label: 'Costs less', keep: (match, first) => match.cost.total < first.cost.total * 0.92},
  {id: 'fewer', label: 'Fewer moves', keep: (match, first) => match.plan.hotelChanges < first.plan.hotelChanges}
];

function alternativesPart({ranked, five}, routeCard) {
  const shown = new Set(five.map(match => match.plan.route.id));
  const rest = ranked.filter(match => !shown.has(match.plan.route.id));
  const holder = el('div', {class: 'routes'});
  const chips = FILTERS.map(filter => el('button', {type: 'button', class: 'chip', 'aria-pressed': 'false', on: {click: () => choose(filter)}}, filter.label));
  const choose = filter => {
    chips.forEach((chip, index) => chip.setAttribute('aria-pressed', String(FILTERS[index] === filter)));
    const kept = rest.filter(match => filter.keep(match, ranked[0]));
    const showAll = button(`Show all ${kept.length}`, () => fill(holder, kept.map(match => routeCard(match))), {kind: 'soft'});
    fill(holder, kept.slice(0, FIRST_SHOWN).map(match => routeCard(match)), kept.length > FIRST_SHOWN ? el('div', {class: 'button-row'}, showAll) : null,
      kept.length ? null : el('p', {}, 'Nothing outside your five matches that.'));
  };
  choose(FILTERS[0]);
  return section('more', 'More routes', 'The rest, in order of fit. “Slower”, “warmer” and the others compare with your number one.', el('div', {class: 'chips', role: 'group', 'aria-label': 'Filter routes'}, chips), holder);
}

const howItWorks = () => el('details', {class: 'how'}, el('summary', {}, 'How the order is worked out'),
  words(
    'Must-haves and firm limits come first. A route that misses fewer of them ranks higher, whatever its score.',
    'After that, almost half the score is how well a route suits whichever of you it suits less. So one that you both enjoy beats one that only one of you loves.',
    'The rest is what you both want, what one wants and the other doesn’t mind, and practical things: budget, length, dates and time spent travelling.',
    'Questions you skipped or weren’t sure about count as unknown. They pull a score towards the middle, never down to a no.',
    '“Fit” means how closely a route matches what you told us. It isn’t a prediction of how much you’ll enjoy it.'),
  el('h3', {}, 'Where the numbers come from'),
  el('p', {}, `Prices and exchange rates are planning estimates, last reviewed on ${new Date(`${ESTIMATES.reviewedOn}T00:00:00`).toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'})}. They aren’t live, and nothing here checks availability. Weather is a long-term average, not a forecast.`),
  el('ul', {class: 'points'}, SOURCES.map(({label, by, url}) => el('li', {}, el('a', {href: url, target: '_blank', rel: 'noopener noreferrer'}, label), `. ${by}.`))),
  el('h3', {}, 'Check before you book'),
  el('ul', {class: 'points'}, CHECK_BEFORE_BOOKING.map(({label, url}) => el('li', {}, el('a', {href: url, target: '_blank', rel: 'noopener noreferrer'}, label)))));

export function resultsScreen({store, go, topBar}) {
  setTimeOfDay(1);
  const together = readTogether(store.shared);
  const {profiles, ranked, five, lean} = together;
  const combined = combinedProfile(profiles);
  const savedBy = id => store.shared.shortlist[id] || [];
  const routeCard = (match, rank, startOpen) => itinerary({
    match, rank, profiles, person: store.person, savedBy: savedBy(match.plan.route.id), startOpen,
    toggleSaved: async (route, saved) => {
      await store.shortlist(route, saved);
      drawSaved();
      return savedBy(route);
    }
  });

  const savedHolder = el('div', {class: 'saved'});
  const drawSaved = () => {
    const kept = ranked.filter(match => savedBy(match.plan.route.id).length);
    savedHolder.replaceChildren(...(kept.length ? [el('h3', {}, 'Said yes to'), el('ul', {class: 'points'}, kept.map(match => {
      const by = savedBy(match.plan.route.id);
      return el('li', {}, `${placeLine(match.plan)}: ${by.length === 2 ? 'both of you' : PEOPLE[by[0]].name}`);
    }))] : []));
  };
  drawSaved();

  const [leanTitle, leanBody] = leanText(lean);
  const nameOf = match => stopNames(match.plan).join(', ');
  const profileText = () => profileAsText(combined, ranked);
  const changed = changeText(together);

  return el('div', {class: 'screen screen-results'},
    topBar({title: 'Our Little Escape', detail: ''}),
    resultsNav(),
    el('main', {class: 'results'},
      el('h1', {class: 'unseen', tabindex: -1}, 'How this was worked out'),
      el('p', {class: 'back-to-trip no-print'}, button('Back to our trip', () => go({name: 'trip'}), {kind: 'soft', iconName: 'back'})),
      unsentBox({store, go}),
      personalityPart(combined, lean.quiet),
      agreePart(profiles),
      differPart(profiles),
      sidesPart(profiles),
      essentialsPart(profiles),
      section('routes', 'Five routes for the two of you', null,
        el('div', {class: 'lean'}, el('p', {class: 'lean-title'}, leanTitle), el('p', {}, leanBody), changed ? el('p', {}, changed) : null),
        moreQuestionsBox({together, store, go}),
        savedHolder,
        el('div', {class: 'routes'}, five.map((match, index) => routeCard(match, index + 1, false)))),
      section('costs', 'What each would cost', 'Everything for two from Mumbai, in rupees. These are planning estimates, not live prices.', costRanges(five, nameOf, combined.limit), costTable(five, nameOf)),
      alternativesPart(together, routeCard),
      section('share', 'Take it with you', 'The shared profile describes the two of you together. It leaves out who said what, your budget and your own words.',
        el('div', {class: 'button-row no-print'},
          button('Copy our profile', () => copyText(profileText(), 'Profile copied'), {kind: 'soft', iconName: 'copy'}),
          button('Send on WhatsApp', () => openWhatsApp(profileText()), {kind: 'soft', iconName: 'chat'}),
          button('Print or save as PDF', () => window.print(), {kind: 'soft', iconName: 'print'}),
          button('Change my answers', () => go({name: 'review'}), {kind: 'soft'})),
        howItWorks())));
}
