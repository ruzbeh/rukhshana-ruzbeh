import {ENDPOINT} from './config.js?v=10';
import {useNames} from './data/scales.js?v=10';
import {plainAnswers, settledAnswers, progressOf} from './engine/answers.js?v=10';

const CURRENT = 'little-escape:current';
const SAVE_AFTER_MS = 1200;
const RETRY_AFTER_MS = 15000;
const GIVE_UP_AFTER_MS = 30000;
const draftKey = (session, person) => `little-escape:draft:${session}:${person}`;
const tripKey = (session, person) => `little-escape:trip:${session}:${person}`;

export class ApiError extends Error {
  constructor(code, detail = {}) {
    super(code);
    this.code = code;
    this.detail = detail;
  }
}

export const isSessionId = value => /^[a-f0-9]{32}$/.test(value || '');

async function call(action, body = {}, {keepalive = false} = {}) {
  if (!ENDPOINT) throw new ApiError('not set up');
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), GIVE_UP_AFTER_MS);
  let reply;
  try {
    // text/plain keeps this a simple request: Apps Script can't answer a CORS preflight.
    const response = await fetch(ENDPOINT, {
      method: 'POST', body: JSON.stringify({action, ...body}), headers: {'Content-Type': 'text/plain;charset=utf-8'},
      credentials: 'omit', referrerPolicy: 'no-referrer', keepalive, signal: stop.signal
    });
    reply = await response.json();
  } catch {
    throw new ApiError('offline');
  } finally {
    clearTimeout(timer);
  }
  if (!reply.ok) throw new ApiError(reply.error || 'server', reply);
  return reply;
}

const device = {
  read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  },
  write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Private browsing can refuse. Answers still save online. */ }
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch { /* as above */ }
  }
};

export function openStore({onSync = () => {}, onLocked = () => {}} = {}) {
  const store = {session: null, person: null, token: null, answers: {}, status: null, mine: null, shared: null, sync: 'saved'};
  const unsent = new Set();
  let timer = null;
  let sending = null;

  const setSync = sync => {
    store.sync = sync;
    onSync(sync);
  };
  const remember = () => device.write(CURRENT, {session: store.session, person: store.person, token: store.token});
  const keepDraft = () => device.write(draftKey(store.session, store.person), {answers: store.answers, unsent: [...unsent]});
  const identity = () => ({session: store.session, person: store.person, token: store.token});

  function keepStatus(status) {
    store.status = status;
    useNames(status.names);
  }
  function absorb(reply) {
    if (reply.status) keepStatus(reply.status);
    if (reply.mine) {
      store.mine = reply.mine;
      Object.entries(reply.mine.answers).forEach(([id, entry]) => {
        const local = store.answers[id];
        if (!local || entry.at >= local.at) {
          store.answers[id] = entry;
          unsent.delete(id);
        }
      });
      Object.keys(store.answers).filter(id => !reply.mine.answers[id]).forEach(id => unsent.add(id));
      keepDraft();
    }
    if (reply.shared !== undefined) store.shared = reply.shared;
    return reply;
  }

  async function asMe(action, body, options) {
    try {
      return absorb(await call(action, {...identity(), ...body}, options));
    } catch (error) {
      if (error.code === 'locked') {
        store.token = null;
        remember();
        onLocked();
      }
      throw error;
    }
  }

  const packUnsent = () => Object.fromEntries([...unsent].map(id => [id, store.answers[id]]));
  const progress = () => progressOf(settledAnswers(plainAnswers(store.answers)));

  async function send(options) {
    clearTimeout(timer);
    if (sending) await sending.catch(() => {});
    if (!unsent.size || !store.token) return;
    const answers = packUnsent();
    setSync('saving');
    sending = asMe('save', {answers, progress: progress()}, options);
    try {
      await sending;
      Object.entries(answers).forEach(([id, {at}]) => { if (store.answers[id].at === at) unsent.delete(id); });
      if (store.mine) store.mine.changedSinceSubmit = Boolean(store.mine.submittedAt);
      keepDraft();
      setSync(unsent.size ? 'saving' : 'saved');
      if (unsent.size) timer = setTimeout(quietly, SAVE_AFTER_MS);
    } catch (error) {
      setSync('offline');
      if (error.code !== 'locked') timer = setTimeout(quietly, RETRY_AFTER_MS);
      throw error;
    } finally {
      sending = null;
    }
  }
  const quietly = () => send().catch(() => {});

  window.addEventListener('online', quietly);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && unsent.size) send({keepalive: true}).catch(() => {});
  });

  return Object.assign(store, {
    remembered: () => device.read(CURRENT),
    use(session, person = null, token = null) {
      Object.assign(store, {session, person, token, answers: {}, status: null, mine: null, shared: null});
      unsent.clear();
      const draft = token && device.read(draftKey(session, person));
      if (draft) {
        store.answers = draft.answers || {};
        (draft.unsent || []).forEach(id => unsent.add(id));
      }
      remember();
    },
    async create(names) {
      const {session} = await call('create', {names});
      store.use(session);
      return session;
    },
    async peek() {
      const {status} = await call('open', {session: store.session});
      keepStatus(status);
      return status;
    },
    async join(person, pin) {
      const reply = await call('join', {session: store.session, person, pin});
      store.use(store.session, person, reply.token);
      return absorb(reply);
    },
    load: () => asMe('load', {}).then(reply => {
      if (unsent.size) quietly();
      return reply;
    }),
    set(id, value) {
      const before = store.answers[id];
      store.answers[id] = {v: value, at: Math.max(Date.now(), (before?.at || 0) + 1)};
      unsent.add(id);
      keepDraft();
      setSync('saving');
      clearTimeout(timer);
      timer = setTimeout(quietly, SAVE_AFTER_MS);
    },
    settled: () => settledAnswers(plainAnswers(store.answers)),
    sent: () => settledAnswers(plainAnswers(store.shared?.answers[store.person])),
    startBlank: () => Object.keys(plainAnswers(store.answers)).forEach(id => store.set(id, null)),
    useSent({onlyForOpen = false} = {}) {
      const [sent, now] = [plainAnswers(store.shared.answers[store.person]), plainAnswers(store.answers)];
      const given = store.settled();
      [...new Set([...Object.keys(sent), ...Object.keys(now)])]
        .filter(id => onlyForOpen ? given[id] === undefined : JSON.stringify(sent[id]) !== JSON.stringify(now[id]))
        .forEach(id => store.set(id, sent[id] ?? null));
    },
    progress,
    hasUnsent: () => unsent.size > 0,
    saveNow: () => send(),
    async submit() {
      const settled = store.settled();
      Object.entries(store.answers).filter(([id, entry]) => entry.v !== null && settled[id] === undefined).forEach(([id]) => store.set(id, null));
      clearTimeout(timer);
      if (sending) await sending.catch(() => {});
      const reply = await asMe('submit', {answers: packUnsent(), progress: progress()});
      setSync('saved');
      return reply;
    },
    startRound: questions => asMe('startRound', {questions}),
    answerRound: (round, answers) => asMe('answerRound', {round, answers}),
    shortlist: (route, saved) => asMe('shortlist', {route, saved}),
    keepTrip: trip => asMe('keepTrip', trip),
    keptTrips: () => device.read(tripKey(store.session, store.person)) || {},
    keepTrips: kept => device.write(tripKey(store.session, store.person), kept),
    changePin: pin => asMe('changePin', {pin}),
    resetPartner: () => asMe('resetPartner', {}),
    async lock() {
      if (unsent.size) await send();
      await asMe('leave', {}).catch(error => { if (error.code !== 'locked') throw error; });
      device.remove(draftKey(store.session, store.person));
      device.remove(tripKey(store.session, store.person));
      store.use(store.session);
    }
  });
}
