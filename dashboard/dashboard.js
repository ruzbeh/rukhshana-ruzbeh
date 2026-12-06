(() => {
  'use strict';

  const ENDPOINT = 'https://script.google.com/macros/s/AKfycbx5wDx7YdOppY3Gvi889cd7B_p0Tp92mL9dNrcZdL7mMcj45d-1HVge4kfhe-DEG-tw2A/exec';   // the RSVP Apps Script web app URL (same as RSVP_ENDPOINT in the card's app.js)

  const WEDDING_DAY = '2027-02-26';
  const WEDDING_LABEL = 'Friday 26 February 2027';
  const STORE = 'wedding-dashboard:';
  const LIVE_EVERY_MS = 30 * 1000;
  const SIDE_LABELS = {all: 'Everyone', ruzbeh: 'Ruzbeh’s side', rukhshana: 'Rukhshana’s side', unassigned: 'No side set'};
  const SIGNATURE_BY_SIDE = {ruzbeh: 'Ruzbeh & Rukhshana', rukhshana: 'Rukhshana & Ruzbeh', unassigned: 'Ruzbeh & Rukhshana'};
  const VIEWS = ['overview', 'live', 'waiting', 'opened', 'replies', 'gifts'];
  const PAGE_NAMES = ['Invitation', 'Details', 'Blessings', 'RSVP'];
  const FILM_WORDS = {watched: 'Watched the film', skipped: 'Skipped the film', started: 'Started the film', '': 'Film not played'};
  const OPEN_KINDS = ['opened', 'envelope', 'film', 'pages', 'calendar', 'map'];
  const REPLY_KINDS = ['reply', 'changed'];
  const SIDE_NAMES = {ruzbeh: 'Ruzbeh', rukhshana: 'Rukhshana', unassigned: ''};

  const $ = id => document.getElementById(id);
  const demo = new URLSearchParams(location.search).has('demo');
  const memory = new Map();

  const state = {
    data: null,
    fetchedAt: 0,
    loading: false,
    quietLoading: false,
    liveOk: false,
    signature: '',
    renderPending: false,
    freshKeys: new Set(),
    liveSeenAtOnEnter: '',
    exportData: null,
    side: stored('side') || 'all',
    view: VIEWS.includes(stored('view')) ? stored('view') : 'overview',
    replyFilter: 'all',
    giftFilter: 'open',
    openedFilter: 'all',
    liveFilter: 'all',
    liveQuery: '',
    waitingQuery: '',
    replyQuery: '',
    openedQuery: ''
  };

  // ---------- storage ----------

  function stored(name) {
    try {
      const value = localStorage.getItem(STORE + name);
      if (value != null) return value;
    } catch (error) { /* private mode */ }
    return memory.get(name) || '';
  }

  function remember(name, value) {
    memory.set(name, value);
    try { localStorage.setItem(STORE + name, value); } catch (error) { /* private mode */ }
  }

  function forget(name) {
    memory.delete(name);
    try { localStorage.removeItem(STORE + name); } catch (error) { /* private mode */ }
  }

  function takeLinkFromAddress() {
    if (!location.hash) return;
    const fragment = new URLSearchParams(location.hash.slice(1));
    if (fragment.get('k')) remember('key', fragment.get('k').trim());
    if (fragment.get('e')) remember('endpoint', fragment.get('e').trim());
    history.replaceState(null, '', location.pathname + location.search);
  }

  const endpoint = () => ENDPOINT || stored('endpoint');
  const accessKey = () => stored('key');

  // ---------- talking to the sheet ----------

  async function call(action, extra = {}) {
    if (demo) return demoCall(action, extra);
    // text/plain keeps this a simple CORS request; Google Apps Script cannot answer a preflight.
    const response = await fetch(endpoint(), {
      method: 'POST',
      headers: {'Content-Type': 'text/plain;charset=utf-8'},
      body: JSON.stringify({action, key: accessKey(), ...extra}),
      cache: 'no-store'
    });
    if (!response.ok) throw new Error(`The sheet answered ${response.status}`);
    const result = await response.json();
    if (!result.ok) {
      const error = new Error(result.error || 'The sheet said no');
      error.locked = result.error === 'locked';
      throw error;
    }
    return result;
  }

  let demoData = null;

  async function demoCall(action, extra) {
    if (!demoData) demoData = await (await fetch('demo/payload.json', {cache: 'no-store'})).json();
    await new Promise(resolve => setTimeout(resolve, 280));
    const copy = value => JSON.parse(JSON.stringify(value));
    if (action === 'dashboard') return {ok: true, ...copy(demoData)};
    if (action === 'remind') {
      const remindedAt = new Date().toISOString();
      demoData.invitations.filter(item => item.name === extra.invitation).forEach(item => { item.remindedAt = remindedAt; });
      return {ok: true, remindedAt};
    }
    if (action === 'saveGift') {
      const input = extra.gift;
      const existing = demoData.gifts.find(gift => gift.id === input.id);
      const gift = {
        id: existing ? existing.id : `demo-${Date.now()}`,
        addedAt: existing ? existing.addedAt : new Date().toISOString(),
        from: input.from.trim(),
        side: input.side || 'unassigned',
        gift: (input.gift || '').trim(),
        amount: Number(String(input.amount || '').replace(/[^\d.]/g, '')) || null,
        thankedAt: input.thanked ? (existing && existing.thankedAt) || new Date().toISOString() : '',
        note: (input.note || '').trim()
      };
      if (existing) Object.assign(existing, gift);
      else demoData.gifts.push(gift);
      return {ok: true, gift: copy(gift), gifts: copy(demoData.gifts)};
    }
    if (action === 'deleteGift') {
      demoData.gifts = demoData.gifts.filter(gift => gift.id !== extra.id);
      return {ok: true, gifts: copy(demoData.gifts)};
    }
    throw new Error('Unknown action');
  }

  const dataSignature = data => JSON.stringify({...data, generatedAt: ''});
  const eventKey = event => [event.at, event.kind, event.visit || '', event.name].join('|');
  const newestActivityAt = data => (data && data.activity && data.activity[0] ? data.activity[0].at : '');

  // A quiet load is the 30-second live poll: no spinner, no error toasts, and no re-render unless something changed.
  async function load({quiet = false} = {}) {
    if (state.loading) return;
    state.loading = true;
    state.quietLoading = quiet;
    if (!quiet) document.body.classList.add('is-refreshing');
    try {
      const data = await call('dashboard');
      const signature = dataSignature(data);
      state.fetchedAt = Date.now();
      state.liveOk = true;
      if (!quiet || signature !== state.signature) {
        noteFreshActivity(state.data, data, quiet);
        state.data = data;
        state.signature = signature;
        if (!stored('liveSeenAt')) remember('liveSeenAt', newestActivityAt(data) || new Date(0).toISOString());
        if (state.view === 'live') remember('liveSeenAt', newestActivityAt(data) || stored('liveSeenAt'));
        if (!demo) remember('snapshot', JSON.stringify({data, fetchedAt: state.fetchedAt}));
        showApp();
        renderKeepingPlace();
      }
    } catch (error) {
      state.liveOk = false;
      if (error.locked) {
        forget('key');
        forget('snapshot');
        state.data = null;
        showConnect('This link no longer opens the dashboard. Open the newest link from the Summary tab of the RSVP sheet.');
      } else if (quiet) {
        renderChrome();
      } else if (state.data) {
        toast('Couldn’t reach the sheet. Showing your last update.');
      } else {
        showApp();
        renderOffline(error);
      }
    } finally {
      state.loading = false;
      state.quietLoading = false;
      document.body.classList.remove('is-refreshing');
      renderUpdated();
    }
  }

  function noteFreshActivity(before, after, announce) {
    if (!before || !Array.isArray(before.activity) || !Array.isArray(after.activity)) return;
    const known = new Set(before.activity.map(eventKey));
    const fresh = after.activity.filter(event => !known.has(eventKey(event)));
    state.freshKeys = new Set(fresh.map(eventKey));
    if (!announce || !fresh.length) return;
    const newest = fresh[0];
    toast(fresh.length === 1 ? `${linkTitle(newest.name)}: ${eventWhat(newest)}`
      : `${plural(fresh.length, 'new update')} · latest ${linkTitle(newest.name)}`);
  }

  // Re-rendering replaces the view, which would steal focus from a search box mid-typing; wait for the next tick instead.
  function renderKeepingPlace() {
    const typing = document.activeElement && document.activeElement.matches('#main input');
    if (typing) {
      state.renderPending = true;
      renderChrome();
      return;
    }
    state.renderPending = false;
    const scrolled = window.scrollY;
    render();
    window.scrollTo({top: scrolled});
  }

  function pollLive() {
    if (document.visibilityState !== 'visible' || !state.data || state.loading) return;
    if (state.renderPending) renderKeepingPlace();
    if (!navigator.onLine) {
      state.liveOk = false;
      renderUpdated();
      return;
    }
    load({quiet: true});
  }

  // ---------- small helpers ----------

  function h(tag, props, ...children) {
    const node = document.createElement(tag);
    Object.entries(props || {}).forEach(([name, value]) => {
      if (value == null || value === false) return;
      if (name === 'class') node.className = value;
      else if (name === 'text') node.textContent = value;
      else if (name.startsWith('on')) node.addEventListener(name.slice(2), value);
      else node.setAttribute(name, value === true ? '' : value);
    });
    node.append(...children.flat(Infinity).filter(child => child != null && child !== false && child !== '')
      .map(child => (typeof child === 'number' ? String(child) : child)));
    return node;
  }

  const ICONS = {
    chevron: '<path d="m9 6 6 6-6 6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
    share: '<path d="M12 14.5V4m0 0L8.5 7.5M12 4l3.5 3.5"/><path d="M6 11v8.5h12V11"/>',
    chat: '<path d="M5 19l1.1-3.3A7.5 7.5 0 1 1 9 18.4z"/>',
    check: '<path d="m5.5 12.5 4 4 9-9"/>',
    plus: '<path d="M12 5.5v13M5.5 12h13"/>',
    download: '<path d="M12 4v11m0 0-4-4m4 4 4-4"/><path d="M5 19.5h14"/>',
    sheet: '<rect x="4.5" y="4.5" width="15" height="15" rx="2"/><path d="M4.5 9.5h15M4.5 14.5h15M10 4.5v15"/>'
  };

  function icon(name) {
    const holder = document.createElement('span');
    holder.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
    return holder.firstChild;
  }

  const numberFormat = new Intl.NumberFormat('en-IN');
  const rupees = value => `₹${numberFormat.format(value)}`;
  const plural = (count, one, many = `${one}s`) => `${numberFormat.format(count)} ${count === 1 ? one : many}`;
  const nameKey = value => String(value || '').replace(/\s+/g, ' ').trim().replace(/^'/, '').toLowerCase();

  function shortDate(iso) {
    const date = new Date(iso);
    if (isNaN(date)) return '';
    const sameYear = date.getFullYear() === new Date().getFullYear();
    return date.toLocaleDateString('en-IN', {day: 'numeric', month: 'short', year: sameYear ? undefined : 'numeric'});
  }

  function ago(iso) {
    const time = Date.parse(iso);
    if (!time) return '';
    const seconds = (Date.now() - time) / 1000;
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} h ago`;
    if (seconds < 86400 * 2) return 'yesterday';
    if (seconds < 86400 * 7) return `${Math.floor(seconds / 86400)} days ago`;
    return shortDate(iso);
  }

  function daysToWedding() {
    const todayInMumbai = new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Kolkata'}).format(new Date());
    return Math.round((Date.parse(WEDDING_DAY) - Date.parse(todayInMumbai)) / 86400000);
  }

  function countdownText() {
    const days = daysToWedding();
    if (days > 1) return `${numberFormat.format(days)} days to go`;
    if (days === 1) return 'Tomorrow';
    if (days === 0) return 'Today';
    return `Married ${plural(-days, 'day')}`;
  }

  let toastTimer = 0;
  function toast(message) {
    const node = $('toast');
    node.textContent = message;
    node.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { node.hidden = true; }, 3200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      const area = h('textarea', {style: 'position:fixed;opacity:0', readonly: true});
      area.value = text;
      document.body.append(area);
      area.select();
      const copied = document.execCommand('copy');
      area.remove();
      return copied;
    }
  }

  function sideTag(side) {
    return h('span', {class: 'side-tag'}, h('i', {class: `dot dot--${side}`}), SIDE_LABELS[side] || SIDE_LABELS.unassigned);
  }

  // ---------- what the current side sees ----------

  const inSide = item => state.side === 'all' || item.side === state.side;
  const totals = () => state.data.totals[state.side] || state.data.totals.all;
  const invitations = () => state.data.invitations.filter(inSide);
  const replies = () => state.data.replies.filter(inSide);
  const gifts = () => state.data.gifts.filter(inSide);
  const waitingInvitations = () => invitations().filter(item => !item.replied);
  const openedElsewhere = () => (state.data.seenElsewhere || []).filter(inSide);
  const activity = () => (state.data.activity || []).filter(inSide);
  const linkTitle = name => name || 'Link without a name';

  function openedRows() {
    const listed = invitations().map(item => ({...item, seen: item.seen || null, offList: false}));
    const elsewhere = openedElsewhere().map(entry => ({
      name: entry.name,
      side: entry.side,
      seen: entry,
      offList: true,
      replied: entry.replied || replies().some(reply => reply.invitation && nameKey(reply.invitation) === nameKey(entry.name))
    }));
    return [...listed, ...elsewhere].sort((a, b) => {
      if (!a.seen !== !b.seen) return a.seen ? -1 : 1;
      if (a.seen) return String(b.seen.lastAt).localeCompare(String(a.seen.lastAt));
      return a.name.localeCompare(b.name);
    });
  }

  function furthestStep(row) {
    if (row.replied) return 'Replied';
    if (row.seen.pages.includes(4)) return 'Saw the RSVP';
    if (row.seen.film === 'watched') return 'Watched the film';
    if (row.seen.envelope) return 'Opened envelope';
    return 'Opened the link';
  }

  function sortedWaiting() {
    return waitingInvitations().sort((a, b) => {
      if (!a.remindedAt !== !b.remindedAt) return a.remindedAt ? 1 : -1;
      if (a.remindedAt && b.remindedAt && a.remindedAt !== b.remindedAt) return a.remindedAt < b.remindedAt ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
  }

  const matches = (query, ...fields) => !query || fields.some(field => nameKey(field).includes(nameKey(query)));

  // ---------- frame ----------

  function showApp() {
    $('connect').hidden = true;
    $('app').hidden = false;
  }

  function showConnect(message) {
    $('app').hidden = true;
    $('connect').hidden = false;
    if (message) $('connect-text').textContent = message;
    $('connect-endpoint-field').hidden = Boolean(ENDPOINT);
    $('connect-endpoint').required = !ENDPOINT;
    $('connect-endpoint').value = stored('endpoint');
  }

  function renderUpdated() {
    const line = $('updated');
    if (!state.fetchedAt) { line.textContent = state.loading ? 'Opening the sheet…' : ''; return; }
    const when = ago(new Date(state.fetchedAt).toISOString());
    const live = state.liveOk && document.visibilityState === 'visible' && Date.now() - state.fetchedAt < LIVE_EVERY_MS * 2.5;
    const status = state.loading && !state.quietLoading ? 'Updating…' : `updated ${when}`;
    line.replaceChildren(
      h('span', {class: `live-dot${live ? ' is-live' : ''}`, 'aria-hidden': 'true'}),
      h('b', {class: 'live-word', text: live ? 'Live' : navigator.onLine ? 'Paused' : 'Offline'}),
      ` · ${status}`);
  }

  function renderChrome() {
    $('countdown').textContent = `${countdownText()} · ${WEDDING_LABEL.replace(/^\w+ /, '')}`;
    document.querySelectorAll('.sides button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.side === state.side));
    });
    document.querySelectorAll('.tabs button').forEach(button => {
      if (button.dataset.view === state.view) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    const waiting = state.data ? waitingInvitations().length : 0;
    const toThank = state.data ? gifts().filter(gift => !gift.thankedAt).length : 0;
    $('badge-waiting').hidden = !waiting;
    $('badge-waiting').textContent = waiting > 99 ? '99+' : waiting;
    $('badge-gifts').hidden = !toThank;
    $('badge-gifts').textContent = toThank;
    const unseen = state.data && state.view !== 'live' ? activity().filter(event => event.at > stored('liveSeenAt')).length : 0;
    $('badge-live').hidden = !unseen;
    $('badge-live').textContent = unseen > 99 ? '99+' : unseen;
    renderUpdated();
  }

  let lastRenderedView = '';
  function render() {
    renderChrome();
    if (!state.data) {
      $('main').replaceChildren(h('div', {class: 'view'}, h('div', {class: 'skeleton'}), h('div', {class: 'skeleton'})));
      return;
    }
    const views = {overview: renderOverview, live: renderLive, waiting: renderWaiting, opened: renderOpened, replies: renderReplies, gifts: renderGifts};
    const view = views[state.view]();
    if (state.view !== lastRenderedView) view.classList.add('is-entering');
    lastRenderedView = state.view;
    $('main').replaceChildren(view);
  }

  function renderOffline(error) {
    renderChrome();
    $('main').replaceChildren(h('div', {class: 'view'},
      h('div', {class: 'empty'},
        h('p', {class: 'empty-title', text: 'Couldn’t reach the sheet'}),
        h('p', {text: navigator.onLine ? 'Google didn’t answer this time. Try again in a moment.' : 'You seem to be offline.'}),
        h('p', {class: 'fine', text: String(error.message || error)}),
        h('p', {}, h('button', {class: 'button button--primary', type: 'button', style: 'margin-top:14px', onclick: load}, 'Try again')))));
  }

  function go(view) {
    if (view === 'live' && state.view !== 'live') {
      state.liveSeenAtOnEnter = stored('liveSeenAt');
      state.freshKeys = new Set();
      if (state.data) remember('liveSeenAt', newestActivityAt(state.data) || stored('liveSeenAt'));
    }
    state.view = view;
    remember('view', view);
    render();
    window.scrollTo({top: 0});
  }

  // ---------- overview ----------

  function renderOverview() {
    const sum = totals();
    const list = invitations();
    if (!list.length && !replies().length && !openedElsewhere().length) {
      return h('div', {class: 'view'}, h('div', {class: 'empty'},
        h('p', {class: 'empty-title', text: state.side === 'all' ? 'No invitations yet' : `Nothing on ${SIDE_LABELS[state.side]} yet`}),
        h('p', {text: 'Add one row per invitation to the Invites tab of the sheet. Replies show up here as they arrive.'})));
    }
    const hasActivity = Array.isArray(state.data.activity);
    return h('div', {class: 'view'},
      heroCard(sum, list),
      hasActivity ? liveCard() : null,
      landingCard(list),
      catererCard(sum),
      state.side === 'all' ? familyCard() : null,
      latestCard(),
      hasActivity ? null : latestOpensCard(),
      attentionCard());
  }

  const LANDING_STEPS = [
    ['Invited', () => true],
    ['Opened', item => Boolean(item.seen)],
    ['Watched the film', item => Boolean(item.seen && item.seen.film === 'watched')],
    ['Reached the RSVP', item => Boolean(item.seen && item.seen.pages.includes(4))],
    ['Replied', item => item.replied]
  ];

  function landingCard(list) {
    const elsewhere = openedElsewhere();
    const seeAll = h('button', {class: 'link-button', type: 'button', onclick: () => { state.openedFilter = 'all'; go('opened'); }}, 'Who opened what', icon('chevron'));
    if (!list.length) {
      if (!elsewhere.length) return null;
      return h('section', {class: 'card'},
        h('p', {class: 'label', text: 'Opened the card'}),
        h('p', {class: 'big'}, h('span', {class: 'big-number', text: numberFormat.format(elsewhere.length)}),
          h('span', {class: 'big-unit', text: elsewhere.length === 1 ? 'link' : 'links'})),
        h('p', {class: 'fine', text: 'Add your guest list to the Invites tab of the sheet to see who hasn’t opened theirs yet.'}),
        seeAll);
    }
    const quiet = list.filter(item => item.seen && !item.replied).length;
    return h('section', {class: 'card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: 'How the card is landing'})),
      h('div', {class: 'meals funnel'}, LANDING_STEPS.map(([label, test]) => {
        const count = list.filter(test).length;
        return h('div', {class: 'meal'},
          h('span', {text: label}),
          h('span', {class: 'meal-bar'}, h('span', {style: `--share:${(count / list.length) * 100}%`})),
          h('span', {class: 'meal-count', text: numberFormat.format(count)}));
      })),
      quiet ? h('p', {class: 'fine', text: `${plural(quiet, 'invitation')} opened but not replied yet.`}) : null,
      elsewhere.length ? h('p', {class: 'fine', text: `Also opened from ${plural(elsewhere.length, 'link')} not on your invite list.`}) : null,
      seeAll);
  }

  function latestOpensCard() {
    const rows = openedRows().filter(row => row.seen).slice(0, 4);
    if (!rows.length) return null;
    return h('section', {class: 'card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: 'Latest opens'})),
      h('ul', {class: 'mini-list'}, rows.map(row => h('li', {},
        h('button', {class: 'mini-row', type: 'button', onclick: () => { state.openedFilter = 'all'; state.openedQuery = row.name; go('opened'); }},
          h('span', {class: 'grow'}, h('span', {class: 'name', text: linkTitle(row.name)}), h('span', {class: 'when', text: ago(row.seen.lastAt)})),
          h('span', {class: `chip ${row.replied ? 'chip--coming' : 'chip--quiet'}`, text: furthestStep(row)}))))),
      h('button', {class: 'link-button', type: 'button', onclick: () => { state.openedFilter = 'all'; go('opened'); }}, 'Who opened what', icon('chevron')));
  }

  function heroCard(sum, list) {
    const coming = list.filter(item => item.replied && item.attending).length;
    const declined = list.filter(item => item.replied && !item.attending).length;
    const waiting = list.length - coming - declined;
    const share = count => `${list.length ? (count / list.length) * 100 : 0}%`;
    const percent = list.length ? Math.round((sum.replied / list.length) * 100) : 0;
    return h('section', {class: 'card'},
      h('p', {class: 'label', text: 'Guests coming'}),
      h('p', {class: 'big'}, h('span', {class: 'big-number', text: numberFormat.format(sum.guests)}),
        h('span', {class: 'big-unit', text: sum.guests === 1 ? 'guest' : 'guests'})),
      h('p', {class: 'sub', text: householdsLine(sum)}),
      h('div', {class: 'progress', role: 'img', 'aria-label': `${coming} coming, ${declined} can’t come, ${waiting} waiting`},
        h('span', {class: 'coming', style: `width:${share(coming)}`}),
        h('span', {class: 'declined', style: `width:${share(declined)}`})),
      h('ul', {class: 'legend'},
        h('li', {}, h('i', {class: 'dot dot--coming'}), h('b', {text: coming}), 'coming'),
        h('li', {}, h('i', {class: 'dot dot--declined'}), h('b', {text: declined}), 'can’t come'),
        h('li', {}, h('i', {class: 'dot dot--waiting'}), h('b', {text: waiting}), 'waiting')),
      h('p', {class: 'fine', text: `${numberFormat.format(sum.replied)} of ${plural(list.length, 'invitation')} replied · ${percent}%`}));
  }

  function householdsLine(sum) {
    if (!sum.householdsAttending) return 'No one has said yes yet';
    const offListComing = replies().filter(reply => reply.attending && !reply.onList).length;
    const households = `from ${plural(sum.householdsAttending, 'household')}`;
    return offListComing ? `${households}, ${offListComing} not on your invite list` : households;
  }

  function catererText(sum) {
    const today = new Date().toLocaleDateString('en-IN', {day: 'numeric', month: 'short', year: 'numeric'});
    const lines = [`Ruzbeh & Rukhshana · ${WEDDING_LABEL}`, `Confirmed guests as of ${today}: ${sum.guests}`];
    if (state.side !== 'all') lines.push(`(${SIDE_LABELS[state.side]} only)`);
    state.data.meals.forEach(meal => lines.push(`${meal}: ${sum.meals[meal]}`));
    return lines.join('\n');
  }

  function catererCard(sum) {
    const meals = state.data.meals;
    const most = Math.max(1, ...meals.map(meal => sum.meals[meal]));
    const mealTotal = meals.reduce((total, meal) => total + sum.meals[meal], 0);
    const copy = h('button', {class: 'button button--small', type: 'button', onclick: async () => {
      toast(await copyText(catererText(sum)) ? 'Copied. Paste it to the caterer.' : 'Couldn’t copy on this phone');
    }}, icon('copy'), 'Copy');
    return h('section', {class: 'card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: 'For the caterer'}), copy),
      h('div', {class: 'meals'},
        meals.map(meal => h('div', {class: 'meal'},
          h('span', {text: meal}),
          h('span', {class: 'meal-bar'}, h('span', {style: `--share:${(sum.meals[meal] / most) * 100}%`})),
          h('span', {class: 'meal-count', text: numberFormat.format(sum.meals[meal])}))),
        h('div', {class: 'meal meal--total'}, h('span', {text: 'Total meals'}), h('span'),
          h('span', {class: 'meal-count', text: numberFormat.format(mealTotal)}))));
  }

  function familyCard() {
    const sides = ['ruzbeh', 'rukhshana', 'unassigned'].filter(side => side !== 'unassigned'
      || state.data.totals.unassigned.invitations || state.data.totals.unassigned.guests);
    return h('section', {class: 'card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: 'By family'})),
      h('table', {class: 'family-table'},
        h('thead', {}, h('tr', {}, h('th', {text: ''}), h('th', {text: 'Invited'}), h('th', {text: 'Replied'}), h('th', {text: 'Coming'}))),
        h('tbody', {}, sides.map(side => {
          const sum = state.data.totals[side];
          const row = h('tr', side === 'unassigned' ? {} : {'data-side': side},
            h('td', {}, h('span', {class: 'family-name'}, h('i', {class: `dot dot--${side}`}), SIDE_LABELS[side])),
            h('td', {text: numberFormat.format(sum.invitations)}),
            h('td', {text: numberFormat.format(sum.replied)}),
            h('td', {text: numberFormat.format(sum.guests)}));
          if (side !== 'unassigned') row.addEventListener('click', () => setSide(side));
          return row;
        }))));
  }

  function replyStatus(reply) {
    return reply.attending
      ? h('span', {class: 'chip chip--coming', text: `Coming · ${reply.partySize}`})
      : h('span', {class: 'chip chip--declined', text: 'Can’t come'});
  }

  function latestCard() {
    const latest = replies().slice(0, 4);
    if (!latest.length) return null;
    return h('section', {class: 'card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: 'Latest replies'})),
      h('ul', {class: 'mini-list'}, latest.map(reply => h('li', {},
        h('button', {class: 'mini-row', type: 'button', onclick: () => { state.replyFilter = 'all'; state.replyQuery = reply.name; go('replies'); }},
          h('span', {class: 'grow'}, h('span', {class: 'name', text: reply.onList ? reply.invitation : reply.name}),
            h('span', {class: 'when', text: ago(reply.updatedAt)})),
          replyStatus(reply))))),
      h('button', {class: 'link-button', type: 'button', onclick: () => go('replies')}, 'All replies', icon('chevron')));
  }

  function attentionCard() {
    const items = [];
    const offList = replies().filter(reply => !reply.onList);
    if (offList.length) {
      items.push(h('li', {},
        h('span', {text: `${plural(offList.length, 'reply', 'replies')} not on your invite list`}),
        h('small', {text: `${offList.map(reply => reply.name).join(', ')}. They count in the totals. Add them to the Invites tab if they should be there.`})));
    }
    if (state.side === 'all' && state.data.duplicateNames.length) {
      items.push(h('li', {},
        h('span', {text: 'Two invitations share a name'}),
        h('small', {text: `${state.data.duplicateNames.join(', ')}. They get the same link, so their replies overwrite each other. Make each name unique.`})));
    }
    const noSide = state.side === 'all' ? state.data.invitations.filter(item => item.side === 'unassigned').length : 0;
    if (noSide) {
      items.push(h('li', {},
        h('span', {text: `${plural(noSide, 'invitation')} with no side`}),
        h('small', {text: 'Put ruzbeh or rukhshana in column B of the Invites tab so the card shows the right family wording.'})));
    }
    if (!items.length) return null;
    return h('section', {class: 'card attention'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: 'Worth a look'})),
      h('ul', {}, items));
  }

  // ---------- waiting ----------

  function reminderText(invitation) {
    return `Hello ${invitation.name.replace(/^the\s+/i, '')}! A gentle reminder from ${SIGNATURE_BY_SIDE[invitation.side] || SIGNATURE_BY_SIDE.unassigned}: `
      + `we would love to know if you can join us on ${WEDDING_LABEL}. You can reply on your invitation here: ${invitation.link}`;
  }

  function whatsappNumber(phone) {
    let digits = String(phone || '').replace(/\D/g, '');
    if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    if (digits.length === 10) digits = `91${digits}`;
    return digits.length >= 11 ? digits : '';
  }

  function markReminded(invitation, refresh) {
    const previous = invitation.remindedAt;
    invitation.remindedAt = new Date().toISOString();
    refresh();
    call('remind', {invitation: invitation.name}).catch(() => {
      invitation.remindedAt = previous;
      refresh();
      toast('Couldn’t save the reminder date in the sheet');
    });
  }

  function waitingItem(invitation) {
    const number = whatsappNumber(invitation.phone);
    const message = reminderText(invitation);
    let item = null;
    const refresh = () => {
      if (!item || !item.isConnected) return;
      const updated = waitingItem(invitation);
      item.replaceWith(updated);
      item = updated;
    };
    const actions = [];
    if (number) {
      actions.push(h('a', {
        class: 'button button--whatsapp button--small',
        href: `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
        target: '_blank',
        rel: 'noopener',
        onclick: () => markReminded(invitation, refresh)
      }, icon('chat'), 'Remind on WhatsApp'));
    }
    if (navigator.share) {
      actions.push(h('button', {class: 'button button--small', type: 'button', onclick: () => {
        navigator.share({text: message}).then(() => markReminded(invitation, refresh)).catch(() => {});
      }}, icon('share'), number ? 'Share' : 'Send reminder'));
    } else {
      actions.push(h('button', {class: 'button button--small', type: 'button', onclick: async () => {
        if (await copyText(message)) { toast('Reminder copied. Paste it in a message.'); markReminded(invitation, refresh); }
      }}, icon('copy'), number ? 'Copy' : 'Copy reminder'));
    }
    item = h('li', {class: 'item'},
      h('p', {class: 'item-name', text: invitation.name}),
      h('p', {class: 'item-meta'},
        state.side === 'all' ? sideTag(invitation.side) : null,
        invitation.phone ? h('span', {text: invitation.phone}) : h('span', {text: 'No phone'}),
        invitation.seen
          ? h('span', {class: 'opened', text: `Opened ${ago(invitation.seen.lastAt)}${invitation.seen.pages.includes(4) ? ', saw the RSVP' : ''}`})
          : h('span', {text: 'Not opened'}),
        invitation.remindedAt
          ? h('span', {class: 'reminded', text: `Reminded ${ago(invitation.remindedAt)}`})
          : h('span', {text: 'Not reminded yet'})),
      h('div', {class: 'item-actions'}, actions));
    return item;
  }

  let waitingList = null;
  function renderWaitingList() {
    if (!waitingList || !waitingList.isConnected) return;
    const list = sortedWaiting().filter(item => matches(state.waitingQuery, item.name, item.phone));
    waitingList.replaceChildren(...(list.length ? list.map(waitingItem) : [h('li', {class: 'empty'},
      h('p', {class: 'empty-title', text: state.waitingQuery ? 'No match' : 'Everyone has replied'}),
      h('p', {text: state.waitingQuery ? 'Try another name.' : 'Nobody left to chase. Lovely.'}))]));
  }

  function searchBox(value, placeholder, onInput) {
    return h('label', {class: 'search'}, icon('search'),
      h('input', {type: 'search', value, placeholder, 'aria-label': placeholder, autocomplete: 'off',
        oninput: event => onInput(event.target.value)}));
  }

  function renderWaiting() {
    const count = waitingInvitations().length;
    waitingList = h('ul', {class: 'list'});
    const view = h('div', {class: 'view'},
      h('div', {class: 'view-head'},
        h('h2', {class: 'view-title', text: count ? `${plural(count, 'invitation')} waiting` : 'All replied'}),
        h('p', {class: 'view-text', text: 'Reminding opens WhatsApp with a message and their link ready. You press send.'})),
      count > 6 || state.waitingQuery ? searchBox(state.waitingQuery, 'Search names', value => { state.waitingQuery = value; renderWaitingList(); }) : null,
      waitingList);
    queueMicrotask(renderWaitingList);
    return view;
  }

  // ---------- opened ----------

  const OPENED_FILTERS = {
    all: {label: 'All', test: () => true},
    opened: {label: 'Opened', test: row => Boolean(row.seen)},
    unopened: {label: 'Not opened', test: row => !row.seen},
    quiet: {label: 'Opened, no reply', test: row => Boolean(row.seen) && !row.replied}
  };

  function journey(seen) {
    const steps = [
      ['Opened envelope', seen.envelope],
      [FILM_WORDS[seen.film] || FILM_WORDS[''], seen.film === 'watched' ? true : seen.film ? 'part' : false],
      ...PAGE_NAMES.map((name, index) => [name, seen.pages.includes(index + 1)]),
      ...(seen.calendar ? [['Added to calendar', true]] : []),
      ...(seen.map ? [['Opened the map', true]] : [])
    ];
    return h('ol', {class: 'journey', 'aria-label': 'What they saw'}, steps.map(([label, done]) =>
      h('li', {class: done === true ? 'is-done' : done ? 'is-part' : null}, label)));
  }

  function openedItem(row) {
    const seen = row.seen;
    const status = row.replied ? h('span', {class: 'chip chip--coming', text: 'Replied'})
      : seen ? h('span', {class: 'chip chip--alert', text: 'Opened'})
        : h('span', {class: 'chip chip--quiet', text: 'Not opened'});
    return h('li', {class: 'item'},
      h('div', {class: 'item-top'}, h('p', {class: 'item-name', text: linkTitle(row.name)}), status),
      h('p', {class: 'item-meta'},
        state.side === 'all' ? sideTag(row.side) : null,
        seen ? h('span', {class: 'opened', text: `Opened ${ago(seen.lastAt)}`}) : h('span', {text: row.remindedAt ? `Reminded ${ago(row.remindedAt)}` : 'Link not opened yet'}),
        seen && seen.visits > 1 ? h('span', {text: `${plural(seen.visits, 'visit')} since ${shortDate(seen.firstAt)}`}) : null,
        seen && seen.devices.length ? h('span', {text: seen.devices.join(' & ')}) : null,
        row.offList ? h('span', {class: 'chip chip--quiet', text: row.name ? 'Not on your list' : 'No name in the link'}) : null),
      seen ? journey(seen) : null);
  }

  let openedList = null;
  function renderOpenedList() {
    if (!openedList || !openedList.isConnected) return;
    const all = openedRows();
    const rows = all.filter(OPENED_FILTERS[state.openedFilter].test).filter(row => matches(state.openedQuery, row.name));
    openedList.replaceChildren(...(rows.length ? rows.map(openedItem) : [h('li', {class: 'empty'},
      h('p', {class: 'empty-title', text: all.length ? 'No match' : 'Nobody has opened it yet'}),
      h('p', {text: all.length ? 'Try another filter or name.' : 'Names show up here the moment someone opens their card.'}))]));
  }

  function renderOpened() {
    const all = openedRows();
    const listed = invitations();
    const openedCount = listed.filter(item => item.seen).length;
    const filterKeys = listed.length ? Object.keys(OPENED_FILTERS) : ['all'];
    if (!filterKeys.includes(state.openedFilter)) state.openedFilter = 'all';
    openedList = h('ul', {class: 'list'});
    const filters = filterKeys.length > 1 ? h('div', {class: 'filters', role: 'group', 'aria-label': 'Show'}, filterKeys.map(name => h('button', {
      class: 'filter', type: 'button', 'aria-pressed': String(state.openedFilter === name),
      onclick: event => {
        state.openedFilter = name;
        event.currentTarget.parentNode.querySelectorAll('.filter').forEach(button => button.setAttribute('aria-pressed', String(button === event.currentTarget)));
        renderOpenedList();
      }
    }, OPENED_FILTERS[name].label, h('b', {text: all.filter(OPENED_FILTERS[name].test).length})))) : null;
    const title = listed.length ? `${numberFormat.format(openedCount)} of ${plural(listed.length, 'invitation')} opened`
      : all.length ? `${plural(all.length, 'link')} opened` : 'Opened';
    const view = h('div', {class: 'view'},
      h('div', {class: 'view-head'},
        h('h2', {class: 'view-title', text: title}),
        h('p', {class: 'view-text', text: 'Who opened their card and how far they got. Opens from this browser aren’t counted.'})),
      h('div', {class: 'tools'},
        all.length > 6 || state.openedQuery ? searchBox(state.openedQuery, 'Search names', value => { state.openedQuery = value; renderOpenedList(); }) : null,
        filters),
      openedList);
    queueMicrotask(renderOpenedList);
    return view;
  }

  // ---------- live ----------

  const LIVE_FILTERS = {
    all: {label: 'Everything', test: () => true},
    opens: {label: 'Opens', test: event => OPEN_KINDS.includes(event.kind)},
    replies: {label: 'Replies', test: event => REPLY_KINDS.includes(event.kind)}
  };

  function listText(words) {
    if (words.length < 2) return words.join('');
    return `${words.slice(0, -1).join(', ')} and ${words[words.length - 1]}`;
  }

  function eventWhat(event) {
    const coming = `coming, ${plural(event.partySize || 0, 'guest')}`;
    switch (event.kind) {
      case 'opened': return event.visitNumber > 1 ? `Opened the card again (visit ${event.visitNumber})` : 'Opened the card';
      case 'envelope': return 'Opened the envelope';
      case 'film': return {watched: 'Watched the whole film', skipped: 'Skipped the film', started: 'Started the film'}[event.film] || 'Played the film';
      case 'pages': {
        const names = (event.pages || []).map(page => PAGE_NAMES[page - 1]).filter(Boolean);
        return names.length > 1 ? `Saw the ${listText(names)} pages` : `Saw the ${names[0] || 'next'} page`;
      }
      case 'calendar': return 'Added the date to their calendar';
      case 'map': return 'Opened the map';
      case 'reply': return event.attending ? `Replied: ${coming}` : 'Replied: can’t come';
      case 'changed': return event.attending ? `Changed reply: ${coming}` : 'Changed reply: can’t come';
      default: return String(event.kind || '');
    }
  }

  function eventDetail(event) {
    if (!REPLY_KINDS.includes(event.kind)) return '';
    return [event.givenName ? `as ${event.givenName}` : '', event.guests, event.note ? `“${event.note}”` : ''].filter(Boolean).join(' · ');
  }

  function eventTone(event) {
    if (REPLY_KINDS.includes(event.kind)) return event.attending ? 'yes' : 'no';
    return event.kind === 'opened' ? 'open' : 'step';
  }

  function clockTime(iso) {
    const date = new Date(iso);
    return isNaN(date) ? '' : date.toLocaleTimeString('en-IN', {hour: 'numeric', minute: '2-digit'});
  }

  function dayLabel(iso) {
    const date = new Date(iso);
    if (isNaN(date)) return '';
    const startOf = value => new Date(value.getFullYear(), value.getMonth(), value.getDate()).getTime();
    const days = Math.round((startOf(new Date()) - startOf(date)) / 86400000);
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    const sameYear = date.getFullYear() === new Date().getFullYear();
    return date.toLocaleDateString('en-IN', {weekday: 'short', day: 'numeric', month: 'short', year: sameYear ? undefined : 'numeric'});
  }

  const isFresh = event => state.freshKeys.has(eventKey(event))
    || Boolean(state.liveSeenAtOnEnter && event.at > state.liveSeenAtOnEnter);

  function eventItem(event, fresh, continued) {
    const detail = eventDetail(event);
    return h('li', {class: `event event--${eventTone(event)}${fresh ? ' is-new' : ''}${continued ? ' is-continued' : ''}`},
      h('time', {class: 'event-time', datetime: event.at, text: clockTime(event.at)}),
      h('span', {class: 'event-mark', 'aria-hidden': 'true'}),
      h('div', {class: 'event-body'},
        h('p', {class: 'event-name', text: linkTitle(event.name)}),
        h('p', {class: 'event-what', text: eventWhat(event)}),
        detail ? h('p', {class: 'event-detail', text: detail}) : null,
        h('p', {class: 'event-meta'},
          !continued && state.side === 'all' && event.side !== 'unassigned' ? sideTag(event.side) : null,
          !continued && event.device ? h('span', {text: event.device}) : null,
          fresh && !continued ? h('span', {class: 'chip chip--alert', text: 'New'}) : null)));
  }

  function liveCard() {
    const latestPerPerson = new Map();
    activity().forEach(event => { if (!latestPerPerson.has(nameKey(event.name))) latestPerPerson.set(nameKey(event.name), event); });
    const events = [...latestPerPerson.values()].slice(0, 5);
    const seeAll = h('button', {class: 'link-button', type: 'button', onclick: () => go('live')}, 'Everything, live', icon('chevron'));
    return h('section', {class: 'card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label'}, h('span', {class: 'live-dot is-live', 'aria-hidden': 'true'}), ' Live activity')),
      events.length ? h('ul', {class: 'mini-list'}, events.map(event => h('li', {},
        h('button', {class: 'mini-row', type: 'button', onclick: () => { state.liveQuery = event.name; go('live'); }},
          h('span', {class: `event-mark event--${eventTone(event)}`, 'aria-hidden': 'true'}),
          h('span', {class: 'grow'},
            h('span', {class: 'name', text: linkTitle(event.name)}),
            h('span', {class: 'when', text: `${eventWhat(event)} · ${ago(event.at)}`})))))) :
        h('p', {class: 'fine', text: 'Opens and replies show up here within half a minute of happening.'}),
      seeAll);
  }

  let liveList = null;
  function renderLiveList() {
    if (!liveList || !liveList.isConnected) return;
    const all = activity();
    const events = all.filter(LIVE_FILTERS[state.liveFilter].test)
      .filter(event => matches(state.liveQuery, event.name, event.givenName || ''));
    if (!events.length) {
      liveList.replaceChildren(h('div', {class: 'empty'},
        h('p', {class: 'empty-title', text: all.length ? 'No match' : 'Nothing yet'}),
        h('p', {text: all.length ? 'Try another filter or name.' : 'The moment a guest opens their card or replies, it shows up here.'})));
      return;
    }
    const days = [];
    events.forEach(event => {
      const label = dayLabel(event.at);
      if (!days.length || days[days.length - 1].label !== label) days.push({label, events: []});
      days[days.length - 1].events.push(event);
    });
    liveList.replaceChildren(...days.map(day => h('section', {class: 'day'},
      h('h3', {class: 'day-label', text: day.label}),
      h('ol', {class: 'events'}, day.events.map((event, index) => {
        const previous = day.events[index - 1];
        const continued = Boolean(previous) && nameKey(previous.name) === nameKey(event.name) && (previous.visit || '') === (event.visit || '');
        return eventItem(event, isFresh(event), continued);
      })))));
  }

  function renderLive() {
    const all = activity();
    const total = state.data.activityTotal || all.length;
    liveList = h('div', {class: 'timeline', 'aria-live': 'polite'});
    const filters = h('div', {class: 'filters', role: 'group', 'aria-label': 'Show'}, Object.keys(LIVE_FILTERS).map(name => h('button', {
      class: 'filter', type: 'button', 'aria-pressed': String(state.liveFilter === name),
      onclick: event => {
        state.liveFilter = name;
        event.currentTarget.parentNode.querySelectorAll('.filter').forEach(button => button.setAttribute('aria-pressed', String(button === event.currentTarget)));
        renderLiveList();
      }
    }, LIVE_FILTERS[name].label, h('b', {text: numberFormat.format(all.filter(LIVE_FILTERS[name].test).length)}))));
    const view = h('div', {class: 'view'},
      h('div', {class: 'view-head'},
        h('h2', {class: 'view-title', text: 'Live'}),
        h('p', {class: 'view-text', text: 'Every open, every page and every reply, newest first. This screen updates itself every 30 seconds while it is open.'})),
      h('div', {class: 'export-strip'},
        h('button', {class: 'button button--primary button--small', type: 'button', onclick: openExport}, icon('download'), 'Download Excel'),
        state.data.sheetUrl ? h('a', {class: 'button button--small', href: state.data.sheetUrl, target: '_blank', rel: 'noopener'}, icon('sheet'), 'Open the Google Sheet') : null),
      h('div', {class: 'tools'},
        searchBox(state.liveQuery, 'Search names', value => { state.liveQuery = value; renderLiveList(); }),
        filters),
      liveList,
      total > all.length && state.side === 'all' ? h('p', {class: 'fine', text: `Showing the latest ${numberFormat.format(all.length)} of ${numberFormat.format(total)}. The Excel file has every one.`}) : null);
    queueMicrotask(renderLiveList);
    return view;
  }

  // ---------- Excel ----------

  const yes = flag => (flag ? 'Yes' : '');
  const sideName = side => SIDE_NAMES[side] || '';
  const pagesText = pages => (pages || []).map(page => PAGE_NAMES[page - 1] || `Page ${page}`).join(', ');

  function excelSheets(data) {
    const replyByName = new Map();
    (data.replies || []).forEach(reply => {
      const key = nameKey(reply.invitation || reply.name);
      if (!replyByName.has(key)) replyByName.set(key, reply);
    });
    const guestRow = (name, side, phone, onList, seen, remindedAt, link) => {
      const reply = replyByName.get(nameKey(name));
      return [linkTitle(name), sideName(side), phone || '', onList ? 'Yes' : 'No', yes(seen),
        seen ? seen.firstAt : '', seen ? seen.lastAt : '', seen ? seen.visits : '', seen ? seen.devices.join(', ') : '',
        seen ? yes(seen.envelope) : '', seen ? (seen.film ? seen.film.charAt(0).toUpperCase() + seen.film.slice(1) : '') : '',
        seen ? pagesText(seen.pages) : '', seen ? yes(seen.calendar) : '', seen ? yes(seen.map) : '',
        yes(reply), reply ? (reply.attending ? 'Yes' : 'No') : '', reply ? reply.partySize : '', remindedAt || '', link || ''];
    };
    const listedKeys = new Set(data.invitations.map(item => nameKey(item.name)));
    const seenOffList = (data.seenElsewhere || []).map(entry => guestRow(entry.name, entry.side, '', false, entry, '', ''));
    const seenOffListKeys = new Set((data.seenElsewhere || []).map(entry => nameKey(entry.name)));
    const repliedOffList = (data.replies || []).filter(reply => !reply.onList)
      .filter(reply => !seenOffListKeys.has(nameKey(reply.invitation || reply.name)) && !listedKeys.has(nameKey(reply.invitation || reply.name)))
      .map(reply => guestRow(reply.invitation || reply.name, reply.side, '', false, null, '', ''));

    const sides = ['all', 'ruzbeh', 'rukhshana', ...(data.totals.unassigned && data.totals.unassigned.invitations ? ['unassigned'] : [])];
    const sideHeaders = {all: 'Everyone', ruzbeh: 'Ruzbeh', rukhshana: 'Rukhshana', unassigned: 'No side'};
    const summaryRow = (label, pick) => [label, ...sides.map(side => pick(data.totals[side] || data.totals.all))];

    return [
      {name: 'Summary', columns: [{header: 'What', width: 30}, ...sides.map(side => ({header: sideHeaders[side], type: 'number', width: 12}))], rows: [
        summaryRow('Invitations on your list', sum => sum.invitations),
        summaryRow('Opened the card', sum => sum.opened || 0),
        summaryRow('Replied', sum => sum.replied),
        summaryRow('Still waiting', sum => sum.waiting),
        summaryRow('Households coming', sum => sum.householdsAttending),
        summaryRow('Households not coming', sum => sum.householdsDeclining),
        summaryRow('Guests coming', sum => sum.guests),
        ...data.meals.map(meal => summaryRow(meal, sum => sum.meals[meal] || 0)),
        [],
        [`File made ${new Date().toLocaleString('en-IN', {dateStyle: 'medium', timeStyle: 'short'})}`]
      ]},
      {name: 'Guests', columns: [
        {header: 'Invitation', width: 30}, {header: 'Side', width: 11}, {header: 'Phone', width: 16}, {header: 'On invite list', width: 12},
        {header: 'Opened the card', width: 10}, {header: 'First opened', type: 'date', width: 21}, {header: 'Last opened', type: 'date', width: 21},
        {header: 'Visits', type: 'number', width: 8}, {header: 'Devices', width: 14}, {header: 'Opened envelope', width: 10},
        {header: 'Film', width: 10}, {header: 'Pages seen', width: 34}, {header: 'Added to calendar', width: 10}, {header: 'Opened map', width: 10},
        {header: 'Replied', width: 9}, {header: 'Coming', width: 9}, {header: 'Party size', type: 'number', width: 9},
        {header: 'Reminded at', type: 'date', width: 21}, {header: 'Personal link', width: 50}],
      rows: [...data.invitations.map(item => guestRow(item.name, item.side, item.phone, true, item.seen, item.remindedAt, item.link)),
        ...seenOffList, ...repliedOffList]},
      {name: 'Activity', columns: [
        {header: 'When', type: 'date', width: 21}, {header: 'Who', width: 30}, {header: 'Side', width: 11},
        {header: 'What happened', width: 40}, {header: 'Details', width: 50}, {header: 'Device', width: 10}, {header: 'Visit', type: 'number', width: 7}],
      rows: (data.activity || []).map(event => [event.at, linkTitle(event.name), sideName(event.side), eventWhat(event), eventDetail(event),
        event.device || '', event.visitNumber || ''])},
      {name: 'Replies', columns: [
        {header: 'Updated at', type: 'date', width: 21}, {header: 'Invitation', width: 30}, {header: 'Name given', width: 22}, {header: 'Side', width: 11},
        {header: 'Coming', width: 9}, {header: 'Party size', type: 'number', width: 9}, {header: 'Guests and meals', width: 50},
        ...data.meals.map(meal => ({header: meal, type: 'number', width: 12})), {header: 'Note', width: 40},
        {header: 'Times sent', type: 'number', width: 9}, {header: 'On invite list', width: 12}],
      rows: (data.replies || []).map(reply => [reply.updatedAt, reply.invitation, reply.name, sideName(reply.side), reply.attending ? 'Yes' : 'No',
        reply.partySize, reply.guestsText, ...data.meals.map(meal => reply.meals[meal] || 0), reply.note, reply.submissions, reply.onList ? 'Yes' : 'No'])},
      {name: 'Gifts', columns: [
        {header: 'Added at', type: 'date', width: 21}, {header: 'From', width: 30}, {header: 'Side', width: 11}, {header: 'Gift', width: 26},
        {header: 'Amount (₹)', type: 'number', width: 12}, {header: 'Thank-you sent', type: 'date', width: 21}, {header: 'Note', width: 40}],
      rows: (data.gifts || []).map(gift => [gift.addedAt, gift.from, sideName(gift.side), gift.gift, gift.amount, gift.thankedAt, gift.note])}
    ];
  }

  function exportFileName() {
    const stamp = new Intl.DateTimeFormat('en-CA', {year: 'numeric', month: '2-digit', day: '2-digit'}).format(new Date());
    return `Ruzbeh-Rukhshana-guests-${stamp}.xlsx`;
  }

  // The file is made first and saved on a second tap: iPhones only open the share sheet straight from a tap.
  async function openExport() {
    if (!state.data) return;
    const dialog = $('export-dialog');
    state.exportData = null;
    $('export-save').disabled = true;
    $('export-text').textContent = 'Getting everything from the sheet…';
    $('export-tabs').hidden = true;
    $('export-sheet').hidden = !state.data.sheetUrl;
    if (state.data.sheetUrl) $('export-sheet').href = state.data.sheetUrl;
    if (!dialog.open) dialog.showModal();
    let data = state.data;
    let note = '';
    try {
      if (!demo) data = await call('export');
    } catch (error) {
      if (error.locked) { dialog.close(); load(); return; }
      note = ' Couldn’t reach the sheet, so this has your last update.';
    }
    if (!dialog.open) return;
    if (!window.WeddingXlsx) {
      $('export-text').textContent = 'The Excel maker didn’t load. Refresh the page and try again.';
      return;
    }
    const sheets = excelSheets(data);
    state.exportData = WeddingXlsx.workbook(sheets);
    $('export-text').textContent = `${exportFileName()} is ready.${note}`;
    $('export-tabs').replaceChildren(...sheets.map(sheet => h('li', {},
      h('b', {text: sheet.name}), ` ${plural(sheet.rows.filter(row => row.length).length, 'row')}`)));
    $('export-tabs').hidden = false;
    $('export-save').disabled = false;
  }

  async function saveExport() {
    if (!state.exportData) return;
    const name = exportFileName();
    const file = new File([state.exportData], name, {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
    const phone = window.matchMedia('(pointer: coarse)').matches;
    if (phone && navigator.canShare && navigator.canShare({files: [file]})) {
      try {
        await navigator.share({files: [file], title: name});
        $('export-dialog').close();
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    const url = URL.createObjectURL(file);
    const link = h('a', {href: url, download: name, style: 'display:none'});
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    $('export-dialog').close();
    toast(`Saved ${name}`);
  }

  // ---------- replies ----------

  const REPLY_FILTERS = {
    all: {label: 'All', test: () => true},
    coming: {label: 'Coming', test: reply => reply.attending},
    declined: {label: 'Can’t come', test: reply => !reply.attending},
    notes: {label: 'With a note', test: reply => Boolean(reply.note)},
    offList: {label: 'Not on list', test: reply => !reply.onList}
  };

  function replyItem(reply) {
    const title = reply.onList ? reply.invitation : reply.name;
    const changed = reply.submissions > 1 ? `changed ${reply.submissions === 2 ? 'once' : `${reply.submissions - 1} times`}` : '';
    return h('li', {class: 'item'},
      h('div', {class: 'item-top'}, h('p', {class: 'item-name', text: title}), replyStatus(reply)),
      h('p', {class: 'item-meta'},
        state.side === 'all' ? sideTag(reply.side) : null,
        h('span', {text: `Replied ${ago(reply.updatedAt)}`}),
        changed ? h('span', {text: changed}) : null,
        reply.onList && nameKey(reply.name) !== nameKey(reply.invitation) ? h('span', {text: `as ${reply.name}`}) : null,
        reply.onList ? null : h('span', {class: 'chip chip--alert', text: reply.invitation ? 'Name not on list' : 'Link without a name'})),
      reply.guests.length
        ? h('ul', {class: 'guests'}, reply.guests.map(guest => h('li', {}, h('span', {text: guest.name}), h('span', {class: 'meal-tag', text: guest.meal}))))
        : reply.attending && reply.guestsText ? h('p', {class: 'gift-detail', text: reply.guestsText}) : null,
      reply.note ? h('p', {class: 'note', text: `“${reply.note}”`}) : null);
  }

  let replyList = null;
  function renderReplyList() {
    if (!replyList || !replyList.isConnected) return;
    const list = replies().filter(REPLY_FILTERS[state.replyFilter].test)
      .filter(reply => matches(state.replyQuery, reply.name, reply.invitation, reply.guestsText, reply.note));
    replyList.replaceChildren(...(list.length ? list.map(replyItem) : [h('li', {class: 'empty'},
      h('p', {class: 'empty-title', text: replies().length ? 'No match' : 'No replies yet'}),
      h('p', {text: replies().length ? 'Try another filter or name.' : 'They show up here the moment someone answers.'}))]));
  }

  function renderReplies() {
    const all = replies();
    replyList = h('ul', {class: 'list'});
    const filterKeys = Object.keys(REPLY_FILTERS).filter(name => name !== 'offList' || all.some(REPLY_FILTERS.offList.test));
    if (!filterKeys.includes(state.replyFilter)) state.replyFilter = 'all';
    const filters = h('div', {class: 'filters', role: 'group', 'aria-label': 'Show'}, filterKeys.map(name => h('button', {
      class: 'filter', type: 'button', 'aria-pressed': String(state.replyFilter === name),
      onclick: event => {
        state.replyFilter = name;
        event.currentTarget.parentNode.querySelectorAll('.filter').forEach(button => button.setAttribute('aria-pressed', String(button === event.currentTarget)));
        renderReplyList();
      }
    }, REPLY_FILTERS[name].label, h('b', {text: all.filter(REPLY_FILTERS[name].test).length}))));
    const view = h('div', {class: 'view'},
      h('div', {class: 'view-head'},
        h('h2', {class: 'view-title', text: all.length ? plural(all.length, 'reply', 'replies') : 'Replies'}),
        h('p', {class: 'view-text', text: 'Newest first. Each household’s latest answer.'})),
      h('div', {class: 'tools'},
        all.length > 6 || state.replyQuery ? searchBox(state.replyQuery, 'Search names, guests, notes', value => { state.replyQuery = value; renderReplyList(); }) : null,
        filters),
      replyList);
    queueMicrotask(renderReplyList);
    return view;
  }

  // ---------- gifts ----------

  function giftItem(gift) {
    const thanked = Boolean(gift.thankedAt);
    return h('li', {class: `item gift${thanked ? ' is-thanked' : ''}`},
      h('button', {
        class: 'thank', type: 'button', role: 'checkbox', 'aria-checked': String(thanked),
        'aria-label': `Thank-you sent to ${gift.from}`,
        onclick: () => toggleThanked(gift)
      }, icon('check')),
      h('button', {class: 'gift-body', type: 'button', onclick: () => openGift(gift)},
        h('p', {class: 'item-name', text: gift.from}),
        h('p', {class: 'gift-detail'},
          gift.gift || null,
          gift.amount ? h('span', {class: 'amount', text: `${gift.gift ? ' · ' : ''}${rupees(gift.amount)}`}) : null,
          thanked ? h('span', {text: `${gift.gift || gift.amount ? ' · ' : ''}thanked ${shortDate(gift.thankedAt)}`}) : null),
        gift.note ? h('p', {class: 'gift-detail', text: gift.note}) : null),
      icon('chevron'));
  }

  async function toggleThanked(gift) {
    const previous = gift.thankedAt;
    gift.thankedAt = previous ? '' : new Date().toISOString();
    render();
    try {
      const result = await call('saveGift', {gift: {...gift, thanked: !previous}});
      state.data.gifts = result.gifts;
      render();
    } catch (error) {
      gift.thankedAt = previous;
      render();
      toast('Couldn’t save that in the sheet. Try again.');
    }
  }

  function renderGifts() {
    const all = gifts();
    const open = all.filter(gift => !gift.thankedAt);
    if (state.giftFilter === 'open' && !open.length) state.giftFilter = 'all';
    const shown = (state.giftFilter === 'open' ? open : all).slice().sort((a, b) => String(b.addedAt).localeCompare(String(a.addedAt)));
    const cash = all.reduce((sum, gift) => sum + (gift.amount || 0), 0);
    const filter = (name, label, count) => h('button', {
      class: 'filter', type: 'button', 'aria-pressed': String(state.giftFilter === name),
      onclick: () => { state.giftFilter = name; render(); }
    }, label, h('b', {text: count}));
    return h('div', {class: 'view'},
      h('div', {class: 'view-head gift-summary'},
        h('div', {},
          h('h2', {class: 'view-title', text: all.length ? plural(all.length, 'gift') : 'Gifts'}),
          h('p', {class: 'gift-total', text: all.length
            ? open.length ? `${plural(open.length, 'thank-you')} to write` : 'Every thank-you sent'
            : 'Note gifts as they come, tick them off as you thank people.'}),
          cash ? h('p', {class: 'gift-total gift-total--cash', text: `${rupees(cash)} in envelopes`}) : null),
        h('button', {class: 'button button--primary', type: 'button', onclick: () => openGift(null)}, icon('plus'), 'Add')),
      all.length ? h('div', {class: 'filters', role: 'group', 'aria-label': 'Show'},
        filter('open', 'To thank', open.length), filter('all', 'All', all.length)) : null,
      h('ul', {class: 'list'}, shown.length ? shown.map(giftItem) : [h('li', {class: 'empty'},
        h('p', {class: 'empty-title', text: 'No gifts noted yet'}),
        h('p', {text: 'Tap Add after the wedding, or type them straight into the Gifts tab.'}))]));
  }

  let editingGift = null;
  let deleteArmed = false;

  function openGift(gift) {
    editingGift = gift;
    deleteArmed = false;
    const form = $('gift-form');
    form.reset();
    $('gift-title').textContent = gift ? 'Edit gift' : 'Add a gift';
    form.from.value = gift ? gift.from : '';
    form.gift.value = gift ? gift.gift : '';
    form.amount.value = gift && gift.amount ? numberFormat.format(gift.amount) : '';
    form.note.value = gift ? gift.note : '';
    form.thanked.checked = Boolean(gift && gift.thankedAt);
    $('gift-delete').hidden = !gift;
    $('gift-delete').textContent = 'Delete';
    $('gift-error').hidden = true;
    const names = [...new Set([...state.data.invitations.map(item => item.name), ...state.data.replies.map(item => item.name)])].sort();
    $('gift-names').replaceChildren(...names.map(name => h('option', {value: name})));
    $('gift-dialog').showModal();
    if (!gift) form.from.focus();
  }

  function giftSide(from) {
    const invitation = state.data.invitations.find(item => nameKey(item.name) === nameKey(from));
    if (invitation) return invitation.side;
    if (editingGift && nameKey(editingGift.from) === nameKey(from)) return editingGift.side;
    return state.side === 'all' ? 'unassigned' : state.side;
  }

  async function saveGiftForm(event) {
    event.preventDefault();
    const form = $('gift-form');
    const from = form.from.value.trim();
    if (!from) {
      $('gift-error').textContent = 'Say who the gift is from.';
      $('gift-error').hidden = false;
      form.from.focus();
      return;
    }
    const save = $('gift-save');
    save.disabled = true;
    save.textContent = 'Saving…';
    try {
      const result = await call('saveGift', {gift: {
        id: editingGift ? editingGift.id : '',
        from,
        side: giftSide(from),
        gift: form.gift.value.trim(),
        amount: form.amount.value,
        note: form.note.value.trim(),
        thanked: form.thanked.checked
      }});
      state.data.gifts = result.gifts;
      $('gift-dialog').close();
      if (!editingGift) state.giftFilter = 'open';
      render();
      toast(editingGift ? 'Saved' : `Noted the gift from ${from}`);
    } catch (error) {
      $('gift-error').textContent = `Couldn’t save: ${error.message}`;
      $('gift-error').hidden = false;
    } finally {
      save.disabled = false;
      save.textContent = 'Save';
    }
  }

  async function deleteGift() {
    if (!editingGift) return;
    if (!deleteArmed) {
      deleteArmed = true;
      $('gift-delete').textContent = 'Tap again to delete';
      return;
    }
    const button = $('gift-delete');
    button.disabled = true;
    try {
      const result = await call('deleteGift', {id: editingGift.id});
      state.data.gifts = result.gifts;
      $('gift-dialog').close();
      render();
      toast('Deleted');
    } catch (error) {
      $('gift-error').textContent = `Couldn’t delete: ${error.message}`;
      $('gift-error').hidden = false;
    } finally {
      button.disabled = false;
    }
  }

  // ---------- wiring ----------

  function setSide(side) {
    state.side = side;
    remember('side', side);
    render();
  }

  function connect(event) {
    event.preventDefault();
    const pasted = $('connect-key').value.trim();
    const hashAt = pasted.indexOf('#');
    const fragment = new URLSearchParams(hashAt === -1 ? '' : pasted.slice(hashAt + 1));
    const key = fragment.get('k') || (hashAt === -1 ? pasted : '');
    if (!/^[0-9a-f]{32,}$/i.test(key)) {
      $('connect-text').textContent = 'That doesn’t look like the dashboard link. Copy the whole link from the Summary tab and paste it here.';
      return;
    }
    remember('key', key);
    const typedEndpoint = fragment.get('e') || $('connect-endpoint').value.trim();
    if (typedEndpoint) remember('endpoint', typedEndpoint);
    if (!endpoint()) { $('connect-text').textContent = 'Paste the web app URL too. It ends in /exec.'; return; }
    showApp();
    render();
    load();
  }

  function start() {
    if (demo) {
      document.body.classList.add('demo');
      $('demo-banner').hidden = false;
    }
    takeLinkFromAddress();
    document.querySelectorAll('.sides button').forEach(button => button.addEventListener('click', () => setSide(button.dataset.side)));
    document.querySelectorAll('.tabs button').forEach(button => button.addEventListener('click', () => {
      state.waitingQuery = '';
      state.replyQuery = '';
      state.openedQuery = '';
      go(button.dataset.view);
    }));
    $('refresh').addEventListener('click', () => load());
    $('export').addEventListener('click', openExport);
    $('export-close').addEventListener('click', () => $('export-dialog').close());
    $('export-save').addEventListener('click', saveExport);
    $('export-dialog').addEventListener('click', event => { if (event.target === $('export-dialog')) $('export-dialog').close(); });
    $('connect-form').addEventListener('submit', connect);
    $('gift-form').addEventListener('submit', saveGiftForm);
    $('gift-close').addEventListener('click', () => $('gift-dialog').close());
    $('gift-delete').addEventListener('click', deleteGift);
    $('gift-dialog').addEventListener('click', event => { if (event.target === $('gift-dialog')) $('gift-dialog').close(); });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && state.data && Date.now() - state.fetchedAt > LIVE_EVERY_MS) load({quiet: true});
      renderUpdated();
    });
    window.addEventListener('online', pollLive);
    window.addEventListener('offline', renderUpdated);
    setInterval(pollLive, LIVE_EVERY_MS);
    setInterval(renderUpdated, 10000);

    if (!demo && (!accessKey() || !endpoint())) {
      showConnect(accessKey() ? 'Almost there. Paste the web app URL from the Apps Script deployment.' : '');
      return;
    }
    if (!demo) {
      try {
        const snapshot = JSON.parse(stored('snapshot') || 'null');
        if (snapshot && snapshot.data) Object.assign(state, {data: snapshot.data, fetchedAt: snapshot.fetchedAt, signature: dataSignature(snapshot.data)});
      } catch (error) { forget('snapshot'); }
    }
    showApp();
    if (state.view === 'live') state.liveSeenAtOnEnter = stored('liveSeenAt');
    render();
    load();
  }

  start();
})();
