import {openStore, isSessionId} from './session.js?v=1';
import {el, icon, toast, busy, problemText} from './ui/dom.js?v=1';
import {questionScreen, reviewScreen, firstOpenQuestion, knownQuestion, SAVE_WORDS} from './ui/questionnaire.js?v=1';
import {welcomeScreen, whoScreen, pinScreen, introScreen, waitingScreen, loadingScreen, problemScreen, openMenu} from './ui/entry.js?v=1';
import {resultsScreen} from './ui/results.js?v=1';
import {moreScreen} from './ui/more.js?v=1';
import {PEOPLE, partnerOf} from './data/scales.js?v=1';

const CHECK_PARTNER_EVERY_MS = 45000;
const stage = document.getElementById('app');
let route = {name: 'loading'};
let lockedNote = '';

const store = openStore({
  onSync: sync => document.querySelectorAll('[data-save]').forEach(node => {
    node.textContent = SAVE_WORDS[sync];
    node.dataset.save = sync;
  }),
  onLocked: () => {
    lockedNote = 'This device was signed out, because the PIN changed or was reset.';
    openPeople();
  }
});

const sessionInLink = () => {
  const found = new URLSearchParams(location.hash.slice(1)).get('s');
  return isSessionId(found) ? found : null;
};
const addressFor = session => `${location.pathname}${session ? `#s=${session}` : ''}`;

function topBar({title, detail}) {
  const onQuestions = ['question', 'review', 'intro'].includes(route.name);
  return el('header', {class: 'top no-print'},
    el('div', {class: 'top-inner'},
      el('div', {class: 'top-words'}, el('span', {class: 'top-title'}, title), detail ? el('span', {class: 'top-detail'}, detail) : null),
      onQuestions ? el('span', {class: 'top-save', 'data-save': store.sync, role: 'status'}, SAVE_WORDS[store.sync]) : null,
      el('button', {type: 'button', class: 'icon-button', 'aria-label': 'Menu', on: {click: () => openMenu({store, go, lock, afterReset: refresh, notify: toast})}}, icon('menu'))));
}

const SCREENS = {
  loading: () => loadingScreen(route.text || 'Opening your plan'),
  welcome: () => welcomeScreen({create: async () => {
    await store.create();
    await store.peek();
    go({name: 'who'}, {replace: true});
  }}),
  who: () => whoScreen({status: store.status, go, note: lockedNote}),
  pin: () => pinScreen({person: route.person, status: store.status, go, join: async pin => {
    await store.join(route.person, pin);
    lockedNote = '';
    if (store.mine.pinResetAt) toast('Your PIN was reset, so this is your new one.');
    go(home(), {replace: true});
  }}),
  intro: () => introScreen({store, topBar, start: () => go(resume())}),
  question: () => {
    const question = knownQuestion(route.id);
    return question ? questionScreen({question, store, reviewing: Boolean(route.reviewing), go, topBar}) : reviewScreen({store, go, submit, topBar});
  },
  review: () => reviewScreen({store, go, submit, topBar}),
  waiting: () => waitingScreen({store, go, topBar}),
  results: () => resultsScreen({store, go, topBar}),
  more: () => moreScreen({store, go, topBar}) || resultsScreen({store, go, topBar}),
  problem: () => problemScreen({error: route.error, retry: start, startOver: () => {
    store.use(null);
    go({name: 'welcome'}, {replace: true});
  }})
};

function render({keepScroll = false} = {}) {
  const {scrollY} = window;
  const heading = stage.querySelector('h1');
  stage.replaceChildren(SCREENS[route.name]());
  if (keepScroll) return window.scrollTo(0, scrollY);
  window.scrollTo(0, 0);
  const part = route.part && document.getElementById(route.part);
  if (part) part.scrollIntoView();
  if (heading) (part?.querySelector('h2') || stage.querySelector('h1'))?.focus({preventScroll: true});
  return undefined;
}

function go(next, {replace = false} = {}) {
  route = next;
  const kept = {name: next.name, id: next.id, person: next.person, reviewing: next.reviewing};
  history[replace ? 'replaceState' : 'pushState'](kept, '', addressFor(store.session));
  render();
}

function resume() {
  const open = firstOpenQuestion(store.settled());
  return open ? {name: 'question', id: open.id} : {name: 'review'};
}

function home() {
  if (store.shared) return {name: 'results'};
  if (store.mine?.submittedAt) return store.mine.changedSinceSubmit ? {name: 'review'} : {name: 'waiting'};
  return store.progress().answered ? resume() : {name: 'intro'};
}

const submit = target => busy(target, async () => {
  try {
    await store.submit();
    go(store.shared ? {name: 'results'} : {name: 'waiting'});
  } catch (error) { toast(problemText(error)); }
});

async function lock() {
  await store.lock();
  lockedNote = '';
  await openPeople();
}

async function openPeople() {
  route = {name: 'loading'};
  render();
  try {
    await store.peek();
    go({name: 'who'}, {replace: true});
  } catch (error) {
    go({name: 'problem', error}, {replace: true});
  }
}

const sharedState = () => store.shared && JSON.stringify([store.shared.answers, store.shared.rounds]);

async function refresh() {
  if (!store.token || document.visibilityState !== 'visible') return;
  const before = {shared: sharedState(), status: JSON.stringify(store.status)};
  try { await store.load(); } catch { return; }
  const partner = PEOPLE[partnerOf(store.person)].name;
  if (route.name === 'waiting') {
    if (store.shared) {
      go({name: 'results'}, {replace: true});
      toast(`${partner} has finished. Here’s how your answers meet.`);
    } else if (before.status !== JSON.stringify(store.status)) render({keepScroll: true});
  } else if (route.name === 'results' && before.shared !== sharedState()) {
    render({keepScroll: true});
    toast(`${partner} added something, so this has been updated.`);
  }
}

async function start() {
  const remembered = store.remembered();
  const linked = sessionInLink();
  const session = linked || (isSessionId(remembered?.session) ? remembered.session : null);
  if (!session) return go({name: 'welcome'}, {replace: true});
  const known = remembered?.session === session && remembered.token ? remembered : null;
  store.use(session, known?.person || null, known?.token || null);
  if (!known) return openPeople();
  route = {name: 'loading'};
  render();
  try {
    await store.load();
    return go(home(), {replace: true});
  } catch (error) {
    if (error.code === 'locked') return undefined;
    return go({name: 'problem', error}, {replace: true});
  }
}

const NEEDS_PERSON = ['intro', 'question', 'review', 'waiting', 'results', 'more'];
window.addEventListener('popstate', event => {
  if (sessionInLink() && sessionInLink() !== store.session) return start();
  const next = event.state;
  if (!next || (NEEDS_PERSON.includes(next.name) && !store.token)) return start();
  if (['pin', 'who', 'welcome'].includes(next.name) && store.token) route = home();
  else if (['results', 'more'].includes(next.name) && !store.shared) route = home();
  else route = next;
  return render();
});
window.addEventListener('hashchange', () => { if (sessionInLink() && sessionInLink() !== store.session) start(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refresh(); });
setInterval(() => { if (['waiting', 'results'].includes(route.name)) refresh(); }, CHECK_PARTNER_EVERY_MS);
window.addEventListener('beforeunload', event => { if (store.sync === 'offline' && store.hasUnsent()) event.preventDefault(); });

start();
