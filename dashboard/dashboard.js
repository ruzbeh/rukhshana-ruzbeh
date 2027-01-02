(() => {
  'use strict';

  const ENDPOINT = 'https://script.google.com/macros/s/AKfycbx5wDx7YdOppY3Gvi889cd7B_p0Tp92mL9dNrcZdL7mMcj45d-1HVge4kfhe-DEG-tw2A/exec';   // the RSVP Apps Script web app URL (same as RSVP_ENDPOINT in the card's app.js)

  const WEDDING_DAY = '2027-02-26';
  const WEDDING_LABEL = 'Friday 26 February 2027';
  const WEDDING_WHEN = 'Friday, 26 February 2027 · 6 PM';
  const WEDDING_VENUE = 'Albless Baug, Charni Road East, Mumbai';
  const SMS_WHEN = 'Fri 26 Feb 2027, 6 PM';
  const NAME_JOINING_WORDS = /^(and|of|with)$/i;
  const capitalizeLowercaseName = name => /\p{Lu}/u.test(name) ? name
    : name.replace(/[^\s&-]+/g, (word, offset) => offset && NAME_JOINING_WORDS.test(word) ? word : word[0].toUpperCase() + word.slice(1));
  const linkWithHiddenListLabel = link => {
    let url;
    try { url = new URL(link); } catch (error) { return link; }
    const labelled = (url.searchParams.get('guest') || '').match(/^(.*\S)\s*\(([^()]*)\)$/);
    if (!labelled || url.pathname !== '/') return link;
    const code = btoa(String.fromCharCode(...new TextEncoder().encode(labelled[2]))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    url.searchParams.set('guest', labelled[1]);
    url.searchParams.set('k', code);
    return url.href;
  };
  const hideListLabels = data => {
    ((data && data.invitations) || []).forEach(item => { if (item.link) item.link = linkWithHiddenListLabel(item.link); });
  };
  const greetingName = invitation => capitalizeLowercaseName(invitation.name.replace(/^the\s+/i, '').replace(/\s*\([^()]*\)$/, ''));
  const STORE = 'wedding-dashboard:';
  const GROUPS = {ruzbeh: ['Dad', 'Mom', 'Zenia', 'Ruzbeh', 'Common', 'Demo'], rukhshana: ['Dad', 'Mom', 'Xerxes', 'Rukhshana', 'Jamshed', 'Meherzin', 'Cyrus', 'Common', 'Demo']};
  const NO_GROUP = 'none';
  const LIVE_EVERY_MS = 30 * 1000;
  const SIDE_LABELS = {all: 'Everyone', ruzbeh: 'Ruzbeh’s side', rukhshana: 'Rukhshana’s side', unassigned: 'No side set'};
  const SIGNATURE_BY_SIDE = {ruzbeh: 'Ruzbeh & Rukhshana', rukhshana: 'Rukhshana & Ruzbeh', unassigned: 'Ruzbeh & Rukhshana'};
  const VIEWS = ['overview', 'guests', 'send', 'gifts', 'live'];
  const VIEWS_BEFORE_GUESTS = ['waiting', 'opened', 'replies'];
  const ACTIVITY_VIEWS = ['overview', 'live'];
  const PAGE_NAMES = ['Invitation', 'Details', 'Blessings', 'RSVP'];
  const FILM_WORDS = {watched: 'Watched the film', skipped: 'Skipped the film', started: 'Started the film', '': 'Film not played'};
  const OPEN_KINDS = ['opened', 'envelope', 'film', 'pages', 'calendar', 'map'];
  const REPLY_KINDS = ['reply', 'changed'];
  const SIDE_NAMES = {ruzbeh: 'Ruzbeh', rukhshana: 'Rukhshana', unassigned: ''};
  const PASSWORD_MIN_LENGTH = 8;
  const PASSWORD_PROMPT = 'Type your dashboard password.';
  const LINK_PROMPT = 'Paste your private dashboard link. It is in the Summary tab of the RSVP sheet.';
  const SENDERS = ['ruzbeh', 'rukhshana'];
  const CALL_RESULTS = ['Invited', 'No answer', 'Call back'];
  const CALL_EVENT_WORDS = {Invited: 'Called: invited', 'No answer': 'Called: no answer', 'Call back': 'Called: call back'};
  const CALL_ROW_LEADS = {Invited: '', 'No answer': 'No answer · ', 'Call back': 'Call back · '};
  const CALL_STORY_WORDS = {Invited: 'invited them', 'No answer': 'no answer', 'Call back': 'asked to be called back'};
  const CALL_ASK_WITHIN_MS = 2 * 60 * 60 * 1000;
  const DIALER_OPENS_WITHIN_MS = 30 * 1000;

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
    liveShown: {},
    chartDay: '',
    liveSeenAtOnEnter: '',
    exportData: null,
    upload: null,
    emailQuota: null,
    emailProblem: '',
    quotaLoading: false,
    sending: null,
    testEmailOpen: false,
    whatsappAll: false,
    smsAll: false,
    callsAll: false,
    phoneOwner: SENDERS.includes(stored('phoneOwner')) ? stored('phoneOwner') : '',
    phoneGroup: stored('phoneGroup'),
    sendScope: '',
    choosingPhoneSide: '',
    calling: storedCall(),
    callFor: '',
    writesInFlight: 0,
    lastWriteAt: 0,
    reloadWanted: false,
    side: 'all',
    group: 'all',
    view: firstView(stored('view')),
    guestFilter: 'all',
    guestQuery: '',
    guestOpen: '',
    guestToOpenAfterLoad: '',
    giftFilter: 'open',
    liveFilter: 'all',
    liveQuery: '',
    selecting: false,
    selected: new Set(),
    queue: null,
    editing: '',
    matching: null,
    matchAfterAdd: '',
    replying: null
  };

  function firstView(storedView) {
    if (VIEWS.includes(storedView)) return storedView;
    return VIEWS_BEFORE_GUESTS.includes(storedView) ? 'guests' : 'overview';
  }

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

  function storedCall() {
    try {
      const calling = JSON.parse(stored('calling') || 'null');
      return calling && calling.name && Date.now() - calling.at < CALL_ASK_WITHIN_MS ? calling : null;
    } catch (error) { return null; }
  }

  const PAGE_SLUGS = {overview: 'home', guests: 'guests', send: 'invite', live: 'analytics', gifts: 'gifts'};

  // A shared page link names only the page, side and group. It never carries the key, so it still asks for the password.
  function openPageFromAddress() {
    const [page, side, group] = location.hash.slice(1).split('/').map(part => part.toLowerCase());
    const view = Object.keys(PAGE_SLUGS).find(name => PAGE_SLUGS[name] === page);
    if (!view) return false;
    const linkedSide = SENDERS.includes(side) ? side : 'all';
    const linkedGroup = linkedSide === 'all' ? undefined : [...GROUPS[linkedSide], NO_GROUP].find(name => name.toLowerCase() === group);
    Object.assign(state, {view, side: linkedSide, group: 'all', sendScope: ''});
    if (view === 'guests' && linkedGroup) state.group = linkedGroup;
    if (view === 'send') {
      state.sendScope = linkedGroup ? scopeOf(linkedSide, linkedGroup === NO_GROUP ? '' : linkedGroup) : 'all';
      if (linkedGroup) state.side = 'all';
    }
    return true;
  }

  function pageLink() {
    const scope = state.view === 'send' ? sendScope() : '';
    const [side, group] = scope ? scope.split('|') : [state.side, state.view === 'guests' && state.group !== 'all' ? state.group : ''];
    const parts = [PAGE_SLUGS[state.view], side === 'all' ? '' : side, scope ? group || NO_GROUP : group];
    return parts.filter(Boolean).join('/').toLowerCase();
  }

  async function shareLink(url) {
    if (ON_PHONE && navigator.share) {
      navigator.share({url}).catch(() => {});
      return;
    }
    toast(await copyText(url) ? 'Link copied' : 'Couldn’t copy on this device');
  }

  function shareRow() {
    return h('div', {class: 'account-row'},
      h('button', {class: 'link-button', type: 'button', onclick: () => shareLink(`${location.origin}${location.pathname}#${pageLink()}`)}, 'Share a link to this page'));
  }

  function takeLinkFromAddress() {
    if (!location.hash || openPageFromAddress()) return false;
    const fragment = new URLSearchParams(location.hash.slice(1));
    const linkKey = (fragment.get('k') || '').trim();
    const isNewKey = Boolean(linkKey) && linkKey !== stored('key');
    if (linkKey) remember('key', linkKey);
    if (fragment.get('e')) remember('endpoint', fragment.get('e').trim());
    history.replaceState(null, '', location.pathname + location.search);
    return isNewKey;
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
      error.reply = result;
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
    if (action === 'setPassword') return {ok: true};
    const demoSent = invitation => (invitation.sent = invitation.sent || {email: '', whatsapp: '', sms: '', emailError: '', call: null, by: {}});
    const demoPhoneSend = (channel, result, note, apply) => {
      const at = new Date().toISOString();
      const by = SENDERS.includes(extra.by) ? extra.by : '';
      demoData.invitations.filter(item => item.name === extra.invitation).forEach(item => {
        const sent = demoSent(item);
        sent.by = sent.by || {};
        apply(sent, at, by);
        demoData.activity.unshift({at, kind: 'invited', name: item.name, side: item.side, channel, failed: false, detail: '',
          result: channel === 'Call' ? result : '', note, by});
      });
      return {ok: true, at};
    };
    if (action === 'emailQuota') return {ok: true, quota: 100};
    if (action === 'testEmail') return {ok: true, quota: 99};
    if (action === 'markWhatsApp') return demoPhoneSend('WhatsApp', 'Opened WhatsApp', '', (sent, at, by) => { sent.whatsapp = at; sent.by.whatsapp = by; });
    if (action === 'markSms') return demoPhoneSend('SMS', 'Opened Messages', '', (sent, at, by) => { sent.sms = at; sent.by.sms = by; });
    if (action === 'markCall') {
      if (!CALL_RESULTS.includes(extra.result)) throw new Error('Say how the call went');
      const note = String(extra.note || '').trim().slice(0, 200);
      return demoPhoneSend('Call', extra.result, note, (sent, at, by) => { sent.call = {at, result: extra.result, note, by}; });
    }
    if (action === 'sendEmails') {
      const wanted = extra.only ? new Set(extra.only.map(nameKey)) : null;
      const pending = demoData.invitations.filter(item => item.email && !(item.sent && item.sent.email) && (!wanted || wanted.has(nameKey(item.name))));
      pending.slice(0, 20).forEach(item => Object.assign(demoSent(item), {email: new Date().toISOString(), emailError: ''}));
      return {ok: true, sent: Math.min(20, pending.length), failed: [], left: Math.max(0, pending.length - 20), quota: 80};
    }
    if (action === 'removeGuests') {
      const keys = new Set(extra.names.map(nameKey));
      const removed = demoData.invitations.filter(item => keys.has(nameKey(item.name)));
      if (!removed.length) throw new Error('Those names are not on the Invites tab');
      demoData.removed = [...(demoData.removed || []), ...removed];
      demoData.invitations = demoData.invitations.filter(item => !keys.has(nameKey(item.name)));
      return {ok: true, removed: removed.map(item => item.name)};
    }
    if (action === 'restoreGuests') {
      const keys = new Set(extra.names.map(nameKey));
      const back = (demoData.removed || []).filter(item => keys.has(nameKey(item.name))
        && !demoData.invitations.some(known => nameKey(known.name) === nameKey(item.name)));
      demoData.removed = (demoData.removed || []).filter(item => !keys.has(nameKey(item.name)));
      demoData.invitations.push(...back);
      return {ok: true, restored: back.map(item => item.name)};
    }
    if (action === 'setGroup') {
      const keys = new Set(extra.names.map(nameKey));
      const changed = demoData.invitations.filter(item => keys.has(nameKey(item.name)));
      changed.forEach(item => { item.group = extra.group; });
      return {ok: true, changed: changed.map(item => item.name), skipped: []};
    }
    if (action === 'editGuest') {
      const input = extra.guest;
      const known = demoData.invitations.find(item => nameKey(item.name) === nameKey(input.name));
      if (!known) throw new Error('That invitation is not on the Invites tab');
      if (input.newName && demoData.invitations.some(item => item !== known && nameKey(item.name) === nameKey(input.newName))) {
        throw new Error('That name is already on your list');
      }
      Object.assign(known, {name: input.newName || known.name, side: input.side || 'unassigned', group: input.group, phone: input.phone, email: input.email});
      return {ok: true, guest: {name: known.name, side: known.side, phone: known.phone, email: known.email}};
    }
    if (action === 'matchReply') {
      const reply = demoData.replies.find(item => item.key === extra.replyKey);
      const invitation = demoData.invitations.find(item => nameKey(item.name) === nameKey(extra.invitation));
      if (!reply) throw new Error('That reply is no longer in the sheet');
      if (!invitation) throw new Error('That invitation is not on the Invites tab');
      if (invitation.replied) throw new Error(`${invitation.name} already replied`);
      Object.assign(reply, {invitation: invitation.name, side: invitation.side, onList: true});
      Object.assign(invitation, {replied: true, attending: reply.attending, partySize: reply.partySize});
      return {ok: true, invitation: invitation.name};
    }
    if (action === 'addReply') {
      const input = extra.reply;
      const invitation = demoData.invitations.find(item => nameKey(item.name) === nameKey(input.invitation));
      if (!invitation) throw new Error('That invitation is not on the Invites tab');
      if (!TOLD_ON.includes(extra.toldOn)) throw new Error('Say how they told you');
      const guests = input.attending ? input.guests : [];
      const at = new Date().toISOString();
      const added = {by: SENDERS.includes(extra.by) ? extra.by : '', toldOn: extra.toldOn};
      const guestsText = guests.map(guest => `${guest.name} (${guest.meal})`).join(', ');
      const meals = Object.fromEntries(demoData.meals.map(meal => [meal, guests.filter(guest => guest.meal === meal).length]));
      const existing = demoData.replies.find(item => item.onList && nameKey(item.invitation) === nameKey(invitation.name));
      const reply = {updatedAt: at, invitation: invitation.name, side: invitation.side, name: invitation.name, attending: input.attending,
        partySize: guests.length, guests, guestsText, meals, note: input.message || '', submissions: existing ? existing.submissions + 1 : 1,
        key: `invite:${nameKey(invitation.name)}`, added, onList: true};
      if (existing) Object.assign(existing, reply);
      else demoData.replies.unshift(reply);
      Object.assign(invitation, {replied: true, attending: input.attending, partySize: guests.length});
      demoData.activity.unshift({at, kind: existing ? 'changed' : 'reply', name: invitation.name, givenName: '', side: invitation.side,
        attending: input.attending, partySize: guests.length, guests: guestsText, note: reply.note, added});
      return {ok: true, invitation: invitation.name, attending: input.attending, partySize: guests.length};
    }
    if (action === 'importGuests') {
      let added = 0;
      let updated = 0;
      extra.guests.forEach(guest => {
        const known = demoData.invitations.find(item => nameKey(item.name) === nameKey(guest.name));
        if (known) { Object.assign(known, {phone: guest.phone || known.phone, email: guest.email || known.email}); updated++; return; }
        demoData.invitations.push({name: guest.name, side: guest.side || 'unassigned', group: guest.group || '', phone: guest.phone, email: guest.email,
          link: `https://twors.one/?guest=${encodeURIComponent(guest.name)}`, remindedAt: '', replied: false,
          attending: null, partySize: 0, seen: null, sent: null});
        added++;
      });
      return {ok: true, added, updated, unchanged: 0, skipped: []};
    }
    throw new Error('Unknown action');
  }

  const dataSignature = data => JSON.stringify({...data, generatedAt: ''});
  const eventKey = event => [event.at, event.kind, event.visit || '', event.name].join('|');
  const newestActivityAt = data => (data && data.activity && data.activity[0] ? data.activity[0].at : '');

  // A quiet load is the 30-second live poll: no spinner, no error toasts, and no re-render unless something changed.
  // A read that started before a send was noted may not have it yet; drop it and read again once the sends settle.
  async function load({quiet = false} = {}) {
    if (state.loading) { state.reloadWanted = true; return; }
    state.loading = true;
    state.quietLoading = quiet;
    if (!quiet) document.body.classList.add('is-refreshing');
    const startedAt = Date.now();
    try {
      const data = await call('dashboard');
      if (!demo && !accessKey()) return;
      hideListLabels(data);
      if (state.writesInFlight || state.lastWriteAt > startedAt) { state.reloadWanted = true; return; }
      const signature = dataSignature(data);
      state.fetchedAt = Date.now();
      state.liveOk = true;
      if (!quiet || signature !== state.signature) {
        noteFreshActivity(state.data, data, quiet);
        state.data = data;
        state.signature = signature;
        if (!stored('liveSeenAt')) remember('liveSeenAt', newestActivityAt(data) || new Date(0).toISOString());
        if (ACTIVITY_VIEWS.includes(state.view)) remember('liveSeenAt', newestActivityAt(data) || stored('liveSeenAt'));
        if (!demo) remember('snapshot', JSON.stringify({data, fetchedAt: state.fetchedAt}));
        showApp();
        renderKeepingPlace();
      }
      openGuestWaitingForLoad();
    } catch (error) {
      state.liveOk = false;
      if (error.locked) {
        forget('key');
        forget('snapshot');
        state.data = null;
        showConnect({message: 'Please log in again. Type your password, or open the newest link from the Summary tab of the RSVP sheet.'});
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
      if (state.reloadWanted && !state.writesInFlight) {
        state.reloadWanted = false;
        setTimeout(() => load({quiet: true}), 0);
      }
    }
  }

  function noteFreshActivity(before, after, announce) {
    if (!before || !Array.isArray(before.activity) || !Array.isArray(after.activity)) return;
    const known = new Set(before.activity.map(eventKey));
    const fresh = after.activity.filter(event => !known.has(eventKey(event)));
    state.freshKeys = new Set(fresh.map(eventKey));
    if (!announce || !fresh.length) return;
    const newestReply = fresh.find(event => REPLY_KINDS.includes(event.kind) && inSide(event));
    if (newestReply) {
      announceReply(newestReply, fresh.length - 1);
      return;
    }
    const newest = fresh[0];
    toast(fresh.length === 1 ? `${linkTitle(newest.name)}: ${eventWhat(newest)}`
      : `${plural(fresh.length, 'new update')} · latest ${linkTitle(newest.name)}`);
  }

  function announceReply(event, otherUpdates) {
    const who = event.name || event.givenName || 'A guest';
    const more = otherUpdates ? plural(otherUpdates, 'more update') : '';
    if (event.attending) {
      toast(`${who} is coming`, {tone: 'yes', detail: [plural(event.partySize || 1, 'guest'), more].filter(Boolean).join(' · ')});
    } else {
      toast(`${who} can’t come`, {tone: 'no', detail: more});
    }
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
    if (document.visibilityState !== 'visible' || !state.data || state.loading || (!demo && !accessKey())) return;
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
    chart: '<path d="M4 20h16"/><path d="M7 16.5v-5M12 16.5v-10M17 16.5v-7.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
    share: '<path d="M12 14.5V4m0 0L8.5 7.5M12 4l3.5 3.5"/><path d="M6 11v8.5h12V11"/>',
    chat: '<path d="M5 19l1.1-3.3A7.5 7.5 0 1 1 9 18.4z"/>',
    check: '<path d="m5.5 12.5 4 4 9-9"/>',
    plus: '<path d="M12 5.5v13M5.5 12h13"/>',
    download: '<path d="M12 4v11m0 0-4-4m4 4 4-4"/><path d="M5 19.5h14"/>',
    sheet: '<rect x="4.5" y="4.5" width="15" height="15" rx="2"/><path d="M4.5 9.5h15M4.5 14.5h15M10 4.5v15"/>',
    upload: '<path d="M12 20V9m0 0-4 4m4-4 4 4"/><path d="M5 4.5h14"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
    phone: '<path d="M8.6 3.9 6.4 4.4a2 2 0 0 0-1.5 2.1c.6 6.9 6 12.3 12.6 12.9a2 2 0 0 0 2.1-1.5l.5-2.2a1 1 0 0 0-.6-1.2l-3-1.2a1 1 0 0 0-1.1.3l-1.2 1.4a11 11 0 0 1-4.8-4.8l1.4-1.2a1 1 0 0 0 .3-1.1l-1.2-3a1 1 0 0 0-1.2-.6z"/>',
    sms: '<path d="M5 5.5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4.5 3.5v-3.5H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z"/><path d="M8 10h8M8 13h5"/>',
    back: '<path d="m15 6-6 6 6 6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    edit: '<path d="M4.5 19.5h4l10-10-4-4-10 10z"/><path d="m13 7 4 4"/>',
    trash: '<path d="M5 7.5h14M10 7.5V5.5h4v2M7 7.5l1 11.5h8l1-11.5"/>',
    rings: '<circle cx="8.7" cy="12" r="5.2"/><circle cx="15.3" cy="12" r="5.2"/>',
    sparkle: '<path d="M12 3.5c.6 3.9 2.6 5.9 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5 3.9-.6 5.9-2.6 6.5-6.5z"/><path d="M18.5 15.5c.2 1.4.9 2.1 2.3 2.3-1.4.2-2.1.9-2.3 2.3-.2-1.4-.9-2.1-2.3-2.3 1.4-.2 2.1-.9 2.3-2.3z"/>'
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

  const CONFETTI_COLORS = ['var(--band-gold)', 'var(--band-coming)', 'var(--band-ink)', 'var(--rukhshana)', 'var(--ruzbeh)'];
  const CONFETTI_PIECES = 14;

  function confettiPiece(index) {
    const angle = (index / CONFETTI_PIECES) * Math.PI * 2 + Math.random() * .4;
    const distance = 34 + Math.random() * 30;
    return h('span', {class: 'confetti', 'aria-hidden': 'true', style: [
      `--confetti-color:${CONFETTI_COLORS[index % CONFETTI_COLORS.length]}`,
      `--confetti-x:${Math.round(Math.cos(angle) * distance)}px`,
      `--confetti-y:${Math.round(Math.sin(angle) * distance - 18)}px`,
      `--confetti-turn:${Math.round(Math.random() * 540 - 270)}deg`,
      `animation-delay:${Math.round(Math.random() * 80)}ms`].join(';')});
  }

  let toastTimer = 0;
  function toast(message, {tone = '', detail = '', action = null} = {}) {
    const node = $('toast');
    node.className = `toast${tone ? ` toast--${tone}` : ''}`;
    if (action) {
      node.replaceChildren(h('span', {class: 'toast-text', text: message}),
        h('button', {class: 'toast-action', type: 'button', onclick: () => { node.hidden = true; action.run(); }}, action.label));
    } else if (tone) {
      node.replaceChildren(
        h('span', {class: 'toast-icon', 'aria-hidden': 'true'}, icon(tone === 'yes' ? 'sparkle' : 'mail')),
        h('span', {class: 'toast-text'}, h('b', {text: message}), detail ? h('small', {text: detail}) : null),
        ...(tone === 'yes' && !reduceMotion() ? Array.from({length: CONFETTI_PIECES}, (_, index) => confettiPiece(index)) : []));
    } else {
      node.textContent = message;
    }
    node.hidden = false;
    node.style.animation = 'none';
    void node.offsetWidth;
    node.style.animation = '';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { node.hidden = true; }, action ? 7000 : tone ? 5000 : 3200);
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
  const openedElsewhere = () => (state.data.seenElsewhere || []).filter(inSide);
  const activity = () => (state.data.activity || []).filter(inSide);
  const linkTitle = name => name || 'Link without a name';
  const TOLD_ON = ['WhatsApp', 'Call', 'In person'];
  const TOLD_ON_WORDS = {WhatsApp: 'told on WhatsApp', Call: 'told on a call', 'In person': 'told in person'};
  const addedByName = added => SIDE_NAMES[added.by] || '';
  const addedLead = (added, verb) => (addedByName(added) ? `${addedByName(added)} ${verb} their reply` : `Reply ${verb} on the dashboard`);
  const addedText = added => [addedByName(added) || 'Dashboard', TOLD_ON_WORDS[added.toldOn]].filter(Boolean).join(' · ');

  const matches = (query, ...fields) => !query || fields.some(field => nameKey(field).includes(nameKey(query)));

  // ---------- frame ----------

  const BROWSER_BAR = {band: {light: '#1f2430', dark: '#0c0e12'}, paper: {light: '#f2eadd', dark: '#14171d'}};

  function paintBrowserBar(surface) {
    document.querySelectorAll('meta[name="theme-color"]').forEach(meta => {
      meta.content = BROWSER_BAR[surface][/dark/.test(meta.media) ? 'dark' : 'light'];
    });
  }

  function showApp() {
    $('connect').hidden = true;
    $('app').hidden = false;
    paintBrowserBar('band');
  }

  function showConnect({mode = 'password', message = ''} = {}) {
    const byLink = mode === 'link' || !endpoint();
    $('app').hidden = true;
    $('connect').hidden = false;
    paintBrowserBar('paper');
    $('login-form').hidden = byLink;
    $('connect-form').hidden = !byLink;
    $('connect-text').textContent = message || (byLink ? LINK_PROMPT : PASSWORD_PROMPT);
    document.querySelectorAll('[data-connect-mode]').forEach(hint => { hint.hidden = hint.dataset.connectMode !== (byLink ? 'link' : 'password'); });
    $('connect-endpoint-field').hidden = Boolean(ENDPOINT);
    $('connect-endpoint').required = !ENDPOINT;
    $('connect-endpoint').value = stored('endpoint');
  }

  function renderUpdated() {
    const line = $('updated');
    if (!state.fetchedAt) { line.textContent = state.loading ? 'Opening the sheet…' : ''; return; }
    const when = ago(new Date(state.fetchedAt).toISOString());
    const live = state.liveOk && document.visibilityState === 'visible' && Date.now() - state.fetchedAt < LIVE_EVERY_MS * 2.5;
    const narrow = window.matchMedia('(max-width: 359px)').matches;
    const status = state.loading && !state.quietLoading ? 'Updating…' : narrow ? when : `updated ${when}`;
    line.replaceChildren(
      h('span', {class: `live-dot${live ? ' is-live' : ''}`, 'aria-hidden': 'true'}),
      h('b', {class: 'live-word', text: live ? 'Live' : navigator.onLine ? 'Paused' : 'Offline'}),
      ` · ${status}`);
  }

  function showBadge(id, count) {
    $(id).hidden = !count;
    $(id).textContent = count > 99 ? '99+' : count;
  }

  function renderChrome() {
    document.body.classList.toggle('is-home', state.view === 'overview');
    document.body.classList.toggle('is-selecting', state.selecting && state.view === 'guests');
    $('countdown').textContent = `${countdownText()} · ${WEDDING_LABEL.replace(/^\w+ /, '')}`;
    document.querySelectorAll('.sides button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.side === state.side));
    });
    document.querySelectorAll('.tabs button').forEach(button => {
      if (button.dataset.view === state.view) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    showBadge('badge-send', state.data ? invitations().filter(item => !invitedAt(item)).length : 0);
    showBadge('badge-gifts', state.data ? gifts().filter(gift => !gift.thankedAt).length : 0);
    showBadge('badge-home', state.data && !ACTIVITY_VIEWS.includes(state.view)
      ? activity().filter(event => GUEST_KINDS.includes(event.kind) && event.at > stored('liveSeenAt')).length : 0);
    renderUpdated();
  }

  let lastRenderedView = '';
  function render() {
    renderChrome();
    if (!state.data) {
      $('masthead-hero').replaceChildren();
      $('main').replaceChildren(h('div', {class: 'view'}, h('div', {class: 'skeleton'}), h('div', {class: 'skeleton'})));
      return;
    }
    const views = {overview: renderOverview, live: renderLive, guests: renderGuests, gifts: renderGifts, send: renderSend};
    const view = views[state.view]();
    const notice = sideNotice();
    if (notice) view.prepend(notice);
    if (state.view !== lastRenderedView) view.classList.add('is-entering');
    lastRenderedView = state.view;
    $('masthead-hero').replaceChildren(...(state.view === 'live' ? [heroRing()] : []).filter(Boolean));
    view.append(shareRow());
    $('main').replaceChildren(view);
    history.replaceState(null, '', `${location.pathname}${location.search}#${pageLink()}`);
    fillGuestSheet();
  }

  function sideNotice() {
    if (state.side === 'all') return null;
    return h('p', {class: 'side-notice', role: 'status'},
      h('i', {class: `dot dot--${state.side}`, 'aria-hidden': 'true'}),
      h('span', {class: 'grow', text: `Only ${SIDE_LABELS[state.side]}`}),
      h('button', {class: 'link-button', type: 'button', onclick: () => setSide('all')}, 'Show everyone'));
  }

  function renderOffline(error) {
    renderChrome();
    $('masthead-hero').replaceChildren();
    $('main').replaceChildren(h('div', {class: 'view'},
      h('div', {class: 'empty'},
        h('p', {class: 'empty-title', text: 'Couldn’t reach the sheet'}),
        h('p', {text: navigator.onLine ? 'Google didn’t answer this time. Try again in a moment.' : 'You seem to be offline.'}),
        h('p', {class: 'fine', text: String(error.message || error)}),
        h('p', {}, h('button', {class: 'button button--primary', type: 'button', style: 'margin-top:14px', onclick: load}, 'Try again')))));
  }

  function go(view) {
    if (ACTIVITY_VIEWS.includes(view) && !ACTIVITY_VIEWS.includes(state.view)) {
      state.liveSeenAtOnEnter = stored('liveSeenAt');
      state.freshKeys = new Set();
      if (state.data) remember('liveSeenAt', newestActivityAt(state.data) || stored('liveSeenAt'));
    }
    if (view === 'send' && state.view !== 'send') {
      Object.assign(state, {emailQuota: null, emailProblem: '', whatsappAll: false, smsAll: false, callsAll: false});
    }
    if (view !== 'guests') Object.assign(state, {selecting: false, selected: new Set()});
    state.view = view;
    remember('view', view);
    render();
    window.scrollTo({top: 0});
  }

  // ---------- overview ----------

  function ornament() {
    const el = document.createElement('div');
    el.className = 'ornament';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<svg viewBox="0 0 120 12" preserveAspectRatio="xMidYMid meet"><path d="M0 6h48m24 0h48" stroke="currentColor" stroke-width=".5" opacity=".25"/><path d="M52 6a8 8 0 0 1 16 0 8 8 0 0 1-16 0z" fill="none" stroke="currentColor" stroke-width=".6" opacity=".35"/><circle cx="60" cy="6" r="2" fill="currentColor" opacity=".2"/></svg>';
    return el;
  }

  function quickActions() {
    const action = (name, label, run) => h('button', {class: 'quick', type: 'button', onclick: run}, icon(name), h('span', {text: label}));
    return h('div', {class: 'quick-actions'},
      action('plus', 'Add a guest', () => openAddGuest()),
      action('search', 'Find a guest', () => {
        go('guests');
        document.querySelector('.search input')?.focus();
      }),
      action('chat', 'Share the card', () => shareLink(`${location.origin}/`)),
      action('chart', 'Analytics', () => go('live')),
      honeymoonLink());
  }

  function honeymoonStartedHere() {
    try { return Boolean(JSON.parse(localStorage.getItem('little-escape:current')).session); } catch (error) { return false; }
  }

  function honeymoonLink() {
    return h('a', {class: 'quick quick--wide', href: '../honeymoon/'},
      icon('rings'),
      h('span', {class: 'quick-words'},
        h('span', {text: 'Honeymoon planner'}),
        h('small', {text: honeymoonStartedHere() ? 'Carry on where you left off.' : 'One of you begins, then sends the other the private link.'})),
      icon('chevron'));
  }

  function renderOverview() {
    const list = invitations();
    if (!list.length && !replies().length && !openedElsewhere().length) {
      return h('div', {class: 'view'}, passwordCard(), noGuestsYet(), honeymoonLink(), accountRow());
    }
    return h('div', {class: 'view'},
      passwordCard(),
      nextUpCard(),
      homeTiles(list),
      quickActions(),
      Array.isArray(state.data.activity) ? liveCard() : null,
      attentionCard(),
      accountRow());
  }

  function noGuestsYet() {
    return h('div', {class: 'empty'},
      h('p', {class: 'empty-title', text: state.side === 'all' ? 'No guests yet' : `Nothing on ${SIDE_LABELS[state.side]} yet`}),
      h('p', {text: 'Add guests one by one, or upload your list from Excel. Then send the invitations on WhatsApp, email or SMS.'}),
      h('div', {class: 'empty-actions'},
        h('button', {class: 'button button--primary', type: 'button', onclick: () => openAddGuest()}, icon('plus'), 'Add a guest'),
        h('button', {class: 'button', type: 'button', onclick: () => go('send')}, icon('upload'), 'Upload a list')));
  }

  function showGuests(filter) {
    state.guestFilter = filter;
    state.guestQuery = '';
    go('guests');
  }

  function passwordCard() {
    if (demo || !state.data || state.data.hasPassword !== false) return null;
    return h('section', {class: 'card attention'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: 'Make a password'})),
      h('p', {class: 'password-text', text: 'Then either of you can open this dashboard on any phone by typing it. No link needed.'}),
      h('button', {class: 'button button--primary button--small', type: 'button', onclick: openPasswordDialog}, 'Set a password'));
  }

  function accountRow() {
    if (demo) return null;
    return h('div', {class: 'account-row'},
      h('button', {class: 'link-button', type: 'button', onclick: openPasswordDialog},
        state.data && state.data.hasPassword ? 'Change password' : 'Set a password'),
      h('span', {'aria-hidden': 'true', text: '·'}),
      h('button', {class: 'link-button', type: 'button', onclick: logOut}, 'Log out of this phone'));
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
    const seeAll = h('button', {class: 'link-button', type: 'button', onclick: () => showGuests('all')}, 'See every guest', icon('chevron'));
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

  const RING_RADIUS = 56;
  const RING_LENGTH = 2 * Math.PI * RING_RADIUS;
  const RING_GAP = 3;

  // Each part is one dashed circle: its visible length, then a jump past the parts before it.
  function ringParts(coming, declined, total) {
    const length = count => (total ? (count / total) * RING_LENGTH : 0);
    const comingLength = length(coming);
    const declinedLength = length(declined);
    const gap = comingLength && declinedLength ? RING_GAP : 0;
    return {
      coming: {visible: Math.max(0, comingLength - gap), offset: 0},
      declined: {visible: Math.max(0, declinedLength - gap), offset: -comingLength}
    };
  }

  function paintRingPart(circle, part) {
    circle.setAttribute('stroke-dasharray', `${part.visible.toFixed(2)} ${RING_LENGTH.toFixed(2)}`);
    circle.setAttribute('stroke-dashoffset', part.offset.toFixed(2));
    circle.style.opacity = part.visible > .5 ? '1' : '0';
  }

  function ringGraphic(coming, declined, total) {
    const holder = document.createElement('span');
    holder.innerHTML = `<svg viewBox="0 0 132 132" aria-hidden="true">
      <circle class="ring-track" cx="66" cy="66" r="${RING_RADIUS}"/>
      <circle class="ring-coming" cx="66" cy="66" r="${RING_RADIUS}"/>
      <circle class="ring-declined" cx="66" cy="66" r="${RING_RADIUS}"/></svg>`;
    const svg = holder.firstChild;
    const arcs = {coming: svg.querySelector('.ring-coming'), declined: svg.querySelector('.ring-declined')};
    const target = ringParts(coming, declined, total);
    const shown = state.liveShown.ring;
    const start = shown ? ringParts(shown.coming, shown.declined, shown.total) : ringParts(0, 0, total);
    const animate = !reduceMotion() && JSON.stringify(start) !== JSON.stringify(target);
    Object.keys(arcs).forEach(name => paintRingPart(arcs[name], animate ? start[name] : target[name]));
    if (animate) requestAnimationFrame(() => requestAnimationFrame(() => Object.keys(arcs).forEach(name => paintRingPart(arcs[name], target[name]))));
    state.liveShown.ring = {coming, declined, total};
    return svg;
  }

  function heroRing() {
    const list = invitations();
    if (!list.length && !replies().length && !openedElsewhere().length) return null;
    const sum = totals();
    const coming = list.filter(item => item.replied && item.attending).length;
    const declined = list.filter(item => item.replied && !item.attending).length;
    const waiting = list.length - coming - declined;
    const percent = list.length ? Math.round((sum.replied / list.length) * 100) : 0;
    const offListHouseholds = replies().filter(reply => !reply.onList).length;
    const showOffList = () => showGuests('offList');
    return h('section', {class: 'hero-ring', 'aria-label': 'Replies so far'},
      h('div', {class: 'ring'},
        ringGraphic(coming, declined, list.length),
        h('div', {class: 'ring-center'},
          h('span', {class: 'ring-number'}, countingNumber('heroGuests', sum.guests)),
          h('span', {class: 'ring-label', text: sum.guests === 1 ? 'guest coming' : 'guests coming'}))),
      h('div', {class: 'hero-legend'},
        h('p', {class: 'hero-legend-title', text: `Your invite list · ${numberFormat.format(list.length)}`}),
        h('ul', {},
          h('li', {}, h('i', {class: 'ring-key ring-key--coming'}), h('b', {text: numberFormat.format(coming)}), 'coming'),
          h('li', {}, h('i', {class: 'ring-key ring-key--declined'}), h('b', {text: numberFormat.format(declined)}), 'can’t come'),
          h('li', {}, h('i', {class: 'ring-key ring-key--waiting'}), h('b', {text: numberFormat.format(waiting)}), 'waiting')),
        offListHouseholds ? h('button', {class: 'link-button hero-more', type: 'button', onclick: showOffList},
          `+${plural(offListHouseholds, 'reply', 'replies')} from other links`, icon('chevron')) : null),
      h('p', {class: 'hero-fine'}, list.length
        ? `${numberFormat.format(sum.replied)} of ${plural(list.length, 'invitation')} replied · ${percent}%`
        : h('button', {class: 'link-button', type: 'button', onclick: () => go('send')}, 'Upload your guest list to see who’s left', icon('chevron'))));
  }

  const REMIND_AGAIN_AFTER_MS = 2 * 86400000;
  const UNOPENED_NUDGE_AFTER_MS = 3 * 86400000;
  const olderThan = (iso, ms) => Boolean(iso) && Date.now() - Date.parse(iso) > ms;

  function nextUp(title, text, ...actions) {
    return h('section', {class: 'card next-up'},
      h('p', {class: 'label', text: 'Next up'}),
      h('p', {class: 'next-up-title', text: title}),
      text ? h('p', {class: 'next-up-text', text}) : null,
      h('div', {class: 'next-up-actions'}, actions));
  }

  function nextUpCard() {
    const list = invitations();
    const notInvited = list.filter(item => !invitedAt(item));
    if (notInvited.length) {
      return nextUp(`${plural(notInvited.length, 'invitation')} not sent yet`, 'Send them by email, WhatsApp, SMS or a call.',
        h('button', {class: 'button button--primary next-up-main', type: 'button', onclick: () => go('send')}, 'Send invitations'));
    }
    const quiet = list.filter(item => item.seen && !item.replied && !(item.remindedAt && !olderThan(item.remindedAt, REMIND_AGAIN_AFTER_MS)))
      .sort((a, b) => String(a.seen.lastAt).localeCompare(String(b.seen.lastAt)));
    if (quiet.length) {
      const longest = quiet[0];
      const number = whatsappNumber(longest.phone);
      const seeAll = h('button', {class: 'link-button', type: 'button', onclick: () => showGuests('opened')}, quiet.length > 1 ? `See all ${numberFormat.format(quiet.length)}` : 'See who else is waiting', icon('chevron'));
      return nextUp(`${plural(quiet.length, 'invitation')} opened, no reply yet`,
        `Waiting longest: ${longest.name}, opened ${ago(longest.seen.lastAt)}.`,
        number ? h('a', {
          class: 'button button--whatsapp button--small',
          href: whatsappChatUrl(number, reminderText(longest)),
          target: '_blank',
          rel: 'noopener',
          onclick: openWhatsApp(number, reminderText(longest), () => markReminded(longest, renderKeepingPlace))
        }, icon('chat'), 'Remind on WhatsApp') : null,
        seeAll);
    }
    const unopened = list.filter(item => !item.seen && !item.replied && olderThan(invitedAt(item), UNOPENED_NUDGE_AFTER_MS));
    if (unopened.length) {
      return nextUp(`${plural(unopened.length, 'invitation')} not opened yet`, 'Invited more than 3 days ago. A call or a nudge may help.',
        h('button', {class: 'button button--small', type: 'button', onclick: () => showGuests('unopened')}, 'See who'));
    }
    const toThank = gifts().filter(gift => !gift.thankedAt);
    if (toThank.length) {
      return nextUp(`${plural(toThank.length, 'thank-you')} to write`, '',
        h('button', {class: 'button button--small', type: 'button', onclick: () => { state.giftFilter = 'open'; go('gifts'); }}, 'Open gifts'));
    }
    return null;
  }

  function homeTile(key, label, value, total, chip, open) {
    const chipText = chip ? `, ${chip.textContent}` : '';
    return h('button', {class: 'stat-tile', type: 'button', onclick: open,
      'aria-label': `${label}: ${numberFormat.format(value)}${total != null ? ` of ${numberFormat.format(total)}` : ''}${chipText}`},
      h('span', {class: 'stat-label', text: label}),
      h('span', {class: 'stat-value'}, countingNumber(key, value)[0], total != null ? h('span', {class: 'stat-of', text: `/${numberFormat.format(total)}`}) : null),
      chip ? h('span', {class: 'stat-sub'}, chip) : null);
  }

  function homeTiles(list) {
    if (!list.length) return null;
    const numbers = liveNumbers();
    return h('div', {class: 'stat-tiles stat-tiles--home'},
      homeTile('homeInvited', 'Invited', numbers.invited, numbers.total, todayChip(numbers.sentToday, `${numberFormat.format(numbers.sentToday)} today`), () => go('send')),
      homeTile('homeOpened', 'Opened', numbers.opened, null, todayChip(numbers.openedToday, `+${numberFormat.format(numbers.openedToday)} today`), () => showGuests('all')),
      homeTile('homeComing', 'Coming', totals().guests, null, todayChip(numbers.repliedToday, `+${plural(numbers.repliedToday, 'reply', 'replies')}`), () => showGuests('coming')));
  }

  const NAME_FILLER = /^(the|family|mr|mrs|ms|dr)$/i;

  function initials(name) {
    const words = String(name || '').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(word => word && !NAME_FILLER.test(word));
    if (!words.length) return '?';
    if (words.length === 1) return Array.from(words[0]).slice(0, 2).join('').toUpperCase();
    const last = words[words.length - 1];
    const tail = /^\d+$/.test(last) ? last.slice(0, 2) : Array.from(last)[0];
    return (Array.from(words[0])[0] + tail).toUpperCase();
  }

  function avatar(name, side) {
    return h('span', {class: `avatar avatar--${side || 'unassigned'}`, 'aria-hidden': 'true', text: initials(name)});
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
        }))),
      state.data.replies.some(reply => !reply.onList)
        ? h('p', {class: 'fine', text: 'Replied counts your invite list. Coming counts every reply, including links not on your list.'}) : null);
  }

  function attentionCard() {
    const items = [];
    const offList = replies().filter(reply => !reply.onList);
    if (offList.length) {
      items.push(h('li', {},
        h('span', {text: `${plural(offList.length, 'reply', 'replies')} not on your invite list`}),
        h('small', {text: `${offList.map(reply => reply.name).join(', ')}. They count in the totals. Tap one to add them to your list.`}),
        h('button', {class: 'link-button', type: 'button', onclick: () => showGuests('offList')}, 'See them', icon('chevron'))));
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

  // ---------- reminders ----------

  function reminderText(invitation) {
    return `Hello ${greetingName(invitation)}! A gentle reminder from ${SIGNATURE_BY_SIDE[invitation.side] || SIGNATURE_BY_SIDE.unassigned}: `
      + `we would love to know if you can join us on ${WEDDING_LABEL}. You can reply on your invitation here: ${invitation.link}`;
  }

  // Numbers with + or 00 keep their code. Without one: 10 digits → India, 8 digits → Oman.
  // USA (+1) and UK (+44) numbers must be stored with the code.
  function whatsappNumber(phone) {
    const text = String(phone || '').trim().replace(/^'/, '');
    const international = /^(\+|00)/.test(text);
    let digits = text.replace(/\D/g, '');
    if (text.startsWith('00')) digits = digits.slice(2);
    if (!international && digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    if (!international && digits.length === 10) digits = `91${digits}`;
    if (!international && digits.length === 8) digits = `968${digits}`;
    return digits.length >= 10 && digits.length <= 15 ? digits : '';
  }

  // Opening WhatsApp or Messages proves nothing was sent, so only the person's own yes marks it.
  function askIfSent(invitation, app, onYes, onNo = () => {}) {
    let answered = false;
    const answer = sent => {
      if (answered) return;
      answered = true;
      dialog.close();
      dialog.remove();
      if (sent) onYes();
      else onNo();
    };
    const dialog = h('dialog', {class: 'sheet', 'aria-label': 'Did you send it?', oncancel: () => answer(false)},
      h('div', {class: 'sheet-body'},
        h('div', {class: 'sheet-head'}, h('h2', {text: 'Did you send it?'})),
        h('p', {class: 'fine', text: `${linkTitle(invitation.name)} · press send in ${app} first, then answer here.`}),
        app === 'WhatsApp' ? h('p', {class: 'fine', text: 'If the chat is empty, paste the message there. It’s already copied.'}) : null,
        h('div', {class: 'sheet-actions'},
          h('button', {class: 'button', type: 'button', onclick: () => answer(false)}, 'No, not sent'),
          h('button', {class: 'button button--primary', type: 'button', onclick: () => answer(true)}, 'Yes, I sent it'))));
    document.body.append(dialog);
    dialog.showModal();
  }

  function notSentButton(invitation, channel) {
    return h('button', {class: 'link-button', type: 'button', onclick: () => markNotSent(invitation, channel)}, 'Not sent');
  }

  function markNotSent(invitation, channel) {
    const key = channel.toLowerCase();
    const previous = invitation.sent;
    invitation.sent = {...previous, [key]: ''};
    renderKeepingPlace();
    state.writesInFlight++;
    call('markNotSent', {invitation: invitation.name, channel}).catch(() => {
      invitation.sent = previous;
      renderKeepingPlace();
      toast('Couldn’t change that in the sheet');
    }).finally(() => {
      state.writesInFlight--;
      state.lastWriteAt = Date.now();
      if (!state.writesInFlight) load({quiet: true});
    });
  }

  function markReminded(invitation, refresh) {
    askIfSent(invitation, 'WhatsApp or your messages', () => saveReminder(invitation, refresh));
  }

  function saveReminder(invitation, refresh) {
    const previous = invitation.remindedAt;
    invitation.remindedAt = new Date().toISOString();
    refresh();
    call('remind', {invitation: invitation.name}).catch(() => {
      invitation.remindedAt = previous;
      refresh();
      toast('Couldn’t save the reminder date in the sheet');
    });
  }

  function searchBox(value, placeholder, onInput) {
    return h('label', {class: 'search'}, icon('search'),
      h('input', {type: 'search', value, placeholder, 'aria-label': placeholder, autocomplete: 'off',
        oninput: event => onInput(event.target.value)}));
  }

  // ---------- guests ----------

  function allGuestRows() {
    const data = state.data;
    const replyByInvitation = new Map();
    data.replies.filter(reply => reply.onList).forEach(reply => {
      if (!replyByInvitation.has(nameKey(reply.invitation))) replyByInvitation.set(nameKey(reply.invitation), reply);
    });
    const listed = data.invitations.map(invitation => ({
      key: `list:${nameKey(invitation.name)}`, name: invitation.name, side: invitation.side, invitation,
      reply: replyByInvitation.get(nameKey(invitation.name)) || null, seen: invitation.seen || null, offList: false
    }));
    const elsewhere = data.seenElsewhere || [];
    const offListReplies = data.replies.filter(reply => !reply.onList);
    const repliedLinks = new Set(offListReplies.map(reply => nameKey(reply.invitation)).filter(Boolean));
    const offList = [
      ...offListReplies.map(reply => ({
        key: `reply:${nameKey(reply.invitation)}|${nameKey(reply.name)}`, name: reply.name || reply.invitation, side: reply.side,
        invitation: null, reply, offList: true,
        seen: (reply.invitation && elsewhere.find(entry => nameKey(entry.name) === nameKey(reply.invitation))) || null
      })),
      ...elsewhere.filter(entry => !entry.replied && !repliedLinks.has(nameKey(entry.name))).map(entry => ({
        key: `link:${nameKey(entry.name)}|${entry.firstAt || ''}`, name: entry.name, side: entry.side,
        invitation: null, reply: null, seen: entry, offList: true
      }))
    ];
    return [...listed, ...offList].map(row => ({...row, status: guestStatus(row)}));
  }

  const groupsShown = () => state.view === 'guests' && state.side !== 'all';
  const groupOfRow = row => (row.invitation && row.invitation.group) || '';
  const inGroup = row => !groupsShown() || state.group === 'all' || (state.group === NO_GROUP ? Boolean(row.invitation) && !groupOfRow(row) : groupOfRow(row) === state.group);
  const guestRows = () => allGuestRows().filter(row => inSide(row) && inGroup(row));

  function groupBar() {
    const rows = allGuestRows().filter(inSide);
    const ungrouped = rows.filter(row => row.invitation && !groupOfRow(row)).length;
    const choices = [['all', 'All', rows.length],
      ...GROUPS[state.side].map(group => [group, group, rows.filter(row => groupOfRow(row) === group).length]),
      ...(ungrouped || state.group === NO_GROUP ? [[NO_GROUP, 'No group', ungrouped]] : [])];
    return h('div', {class: 'groups', role: 'group', 'aria-label': 'Family group'}, choices.map(([value, label, count]) => h('button', {
      class: 'filter', type: 'button', 'aria-pressed': String(state.group === value),
      onclick: () => {
        state.group = value;
        state.selected = new Set();
        renderKeepingPlace();
      }
    }, label, h('b', {text: numberFormat.format(count)}))));
  }

  async function setGroupForPicked(invitations, group) {
    try {
      const reply = await call('setGroup', {names: invitations.map(item => item.name), group});
      toast(`${plural(reply.changed.length, 'guest')} ${group ? `now under ${group}` : 'taken out of their group'}`);
      stopSelecting();
      await load();
    } catch (error) {
      if (error.locked) { load(); return; }
      toast(`Couldn’t set the group: ${error.message}`);
    }
  }

  function groupPicker(picked) {
    const sides = [...new Set(picked.map(item => item.side))];
    if (sides.length !== 1 || !GROUPS[sides[0]]) return null;
    return h('select', {class: 'group-picker', 'aria-label': 'Move the selected guests to a group', onchange: event => {
      const chosen = event.target.value;
      setGroupForPicked(picked, chosen === NO_GROUP ? '' : chosen);
    }}, h('option', {value: '', text: 'Group…', disabled: true, selected: true}),
      ...GROUPS[sides[0]].map(group => h('option', {value: group, text: group})),
      h('option', {value: NO_GROUP, text: 'No group'}));
  }

  function fillGroupChoices(chosen = '') {
    const form = $('add-guest-form');
    const groups = GROUPS[form.elements.side.value] || [];
    $('add-guest-group').hidden = !groups.length;
    form.elements.group.replaceChildren(h('option', {value: '', text: 'No group'}), ...groups.map(group => h('option', {value: group, text: group})));
    form.elements.group.value = groups.includes(chosen) ? chosen : '';
  }

  function guestStatus(row) {
    const answer = row.reply || (row.invitation && row.invitation.replied ? row.invitation : null);
    if (answer) return answer.attending ? 'coming' : 'declined';
    if (row.seen) return 'opened';
    if (row.invitation && !invitedAt(row.invitation)) return 'notInvited';
    return 'unopened';
  }

  const isWaiting = row => !row.offList && ['notInvited', 'unopened', 'opened'].includes(row.status);
  const partySize = row => (row.reply && row.reply.partySize) || (row.invitation && row.invitation.partySize) || 1;

  const GUEST_FILTERS = {
    all: {label: 'All', test: () => true, always: true},
    waiting: {label: 'No reply', test: isWaiting, always: true},
    opened: {label: 'Opened, no reply', test: row => row.status === 'opened'},
    unopened: {label: 'Not opened', test: row => row.status === 'unopened'},
    notInvited: {label: 'Not invited', test: row => row.status === 'notInvited'},
    coming: {label: 'Coming', test: row => row.status === 'coming', always: true},
    declined: {label: 'Can’t come', test: row => row.status === 'declined', always: true},
    offList: {label: 'Not on your list', test: row => row.offList}
  };
  const CHASE_FILTERS = ['waiting', 'opened', 'unopened'];
  const CHASE_ORDER = {opened: 0, unopened: 1, notInvited: 2, coming: 3, declined: 3};

  const STATUS_CHIPS = {
    notInvited: ['Not invited', 'quiet'],
    unopened: ['Not opened', 'quiet'],
    opened: ['Opened', 'alert'],
    declined: ['Can’t come', 'declined']
  };

  function guestChip(row) {
    if (row.status === 'coming') return h('span', {class: 'chip chip--coming', text: `Coming · ${partySize(row)}`});
    const [text, tone] = STATUS_CHIPS[row.status];
    return h('span', {class: `chip chip--${tone}`, text});
  }

  const remindedLately = row => Boolean(row.invitation && row.invitation.remindedAt && !olderThan(row.invitation.remindedAt, REMIND_AGAIN_AFTER_MS));
  const waitingSince = row => (row.seen ? row.seen.lastAt : row.invitation ? invitedAt(row.invitation) : '') || '';
  const lastMoveAt = row => [row.reply && row.reply.updatedAt, row.seen && row.seen.lastAt, row.invitation && invitedAt(row.invitation),
    row.invitation && row.invitation.remindedAt].filter(Boolean).sort().pop() || '';
  const sortingName = row => (row.name ? row.name.replace(/^the\s+/i, '') : '~');
  const byName = (a, b) => sortingName(a).localeCompare(sortingName(b), 'en', {sensitivity: 'base'});

  function chaseFirst(a, b) {
    return (CHASE_ORDER[a.status] - CHASE_ORDER[b.status]) || (remindedLately(a) - remindedLately(b))
      || waitingSince(a).localeCompare(waitingSince(b)) || byName(a, b);
  }

  function newestFirst(a, b) {
    const aAt = lastMoveAt(a);
    const bAt = lastMoveAt(b);
    if (aAt !== bAt) return !aAt ? 1 : !bAt ? -1 : bAt.localeCompare(aAt);
    return byName(a, b);
  }

  function guestLine(row) {
    const invitation = row.invitation;
    const parts = [];
    if (row.status === 'coming' || row.status === 'declined') parts.push(row.reply ? `Replied ${ago(row.reply.updatedAt)}` : 'Replied');
    else if (row.status === 'opened') parts.push(`Opened ${ago(row.seen.lastAt)}${row.seen.pages.includes(4) ? ', saw the RSVP' : ''}`);
    else if (row.status === 'unopened') parts.push(`Invited ${ago(invitedAt(invitation))}`);
    else parts.push(whatsappNumber(invitation.phone) || invitation.email ? 'Ready to invite' : 'No phone or email yet');
    if (isWaiting(row) && invitation.remindedAt) parts.push(`reminded ${ago(invitation.remindedAt)}`);
    if (row.offList) parts.push(row.name ? 'not on your list' : 'link without a name');
    return parts.join(' · ');
  }

  function guestItem(row) {
    if (state.selecting) {
      const picked = state.selected.has(row.key);
      return h('li', {}, h('button', {class: 'guest-row guest-row--pick', type: 'button', role: 'checkbox', 'aria-checked': String(picked),
        disabled: !row.invitation, onclick: () => togglePick(row.key)},
        h('span', {class: 'pick', 'aria-hidden': 'true'}, icon('check')),
        avatar(row.name, row.side),
        h('span', {class: 'grow'}, h('span', {class: 'name', text: linkTitle(row.name)}), h('span', {class: 'when', text: guestLine(row)})),
        guestChip(row)));
    }
    return h('li', {},
      h('button', {class: 'guest-row', type: 'button', onclick: () => openGuest(row.key)},
        avatar(row.name, row.side),
        h('span', {class: 'grow'}, h('span', {class: 'name', text: linkTitle(row.name)}), h('span', {class: 'when', text: guestLine(row)})),
        guestChip(row)));
  }

  const guestMatches = row => matches(state.guestQuery, row.name, row.invitation && row.invitation.phone,
    row.reply && row.reply.name, row.reply && row.reply.guestsText, row.reply && row.reply.note);

  function visibleGuestRows() {
    const order = CHASE_FILTERS.includes(state.guestFilter) ? chaseFirst : state.guestFilter === 'all' ? byName : newestFirst;
    return guestRows().filter(GUEST_FILTERS[state.guestFilter].test).filter(guestMatches).sort(order);
  }

  let guestList = null;
  function renderGuestList() {
    if (!guestList || !guestList.isConnected) return;
    const rows = visibleGuestRows();
    guestList.replaceChildren(...(rows.length ? rows.map(guestItem) : [h('li', {class: 'guest-empty'},
      h('p', {class: 'empty-title', text: state.guestQuery ? 'No match' : 'Nobody here'}),
      h('p', {text: state.guestQuery ? 'Try another name, or All.' : 'Try another filter.'}))]));
  }

  function renderGuests() {
    const all = guestRows();
    const filterKeys = Object.keys(GUEST_FILTERS).filter(name => GUEST_FILTERS[name].always || name === state.guestFilter || all.some(GUEST_FILTERS[name].test));
    if (!GUEST_FILTERS[state.guestFilter]) state.guestFilter = 'all';
    const filters = h('div', {class: 'filters', role: 'group', 'aria-label': 'Show'}, filterKeys.map(name => h('button', {
      class: 'filter', type: 'button', 'aria-pressed': String(state.guestFilter === name),
      onclick: event => {
        state.guestFilter = name;
        event.currentTarget.parentNode.querySelectorAll('.filter').forEach(button => button.setAttribute('aria-pressed', String(button === event.currentTarget)));
        renderGuestList();
        renderSelection();
      }
    }, GUEST_FILTERS[name].label, h('b', {text: numberFormat.format(all.filter(GUEST_FILTERS[name].test).length)}))));
    const listed = all.filter(row => !row.offList).length;
    guestList = h('ul', {class: 'guest-list'});
    queueMicrotask(() => {
      const pressed = filters.querySelector('[aria-pressed="true"]');
      if (pressed && filters.isConnected) filters.scrollLeft = Math.max(0, pressed.offsetLeft - filters.offsetLeft - 16);
    });
    const view = h('div', {class: 'view'},
      h('div', {class: 'view-head view-head--action view-head--guests'},
        h('div', {},
          h('h2', {class: 'view-title', text: 'Guests'}),
          h('p', {class: 'view-text', text: listed ? `${plural(listed, 'invitation')} on your list. Tap a name to remind, call or see what they opened.` : 'Your guest list, with who opened and who replied.'})),
        h('div', {class: 'head-actions'},
          listed && !state.selecting ? h('button', {class: 'button button--small', type: 'button', onclick: startSelecting}, icon('check'), 'Select') : null,
          h('button', {class: 'button button--primary button--small', type: 'button', onclick: () => openAddGuest()}, icon('plus'), 'Add'))),
      groupsShown() ? groupBar() : null,
      all.length ? h('div', {class: 'tools'},
        state.selecting ? selectionBar : null,
        searchBox(state.guestQuery, 'Search names, guests, notes', value => { state.guestQuery = value; renderGuestList(); renderSelection(); }),
        filters) : null,
      all.length ? h('section', {class: 'card guest-card'}, guestList) : noGuestsYet(),
      state.selecting ? selectionActions : null);
    queueMicrotask(() => { renderGuestList(); renderSelection(); });
    return view;
  }

  // ---------- select, send to many, remove ----------

  const fill = (node, ...children) => node.replaceChildren(...children.filter(Boolean));
  const selectionBar = h('div', {class: 'select-bar', role: 'group', 'aria-label': 'Selection'});
  const selectionActions = h('div', {class: 'select-actions', role: 'group', 'aria-label': 'With the selected guests'});

  function startSelecting() {
    Object.assign(state, {selecting: true, selected: new Set()});
    renderKeepingPlace();
  }

  function stopSelecting() {
    Object.assign(state, {selecting: false, selected: new Set()});
    renderKeepingPlace();
  }

  function togglePick(key) {
    if (state.selected.has(key)) state.selected.delete(key);
    else state.selected.add(key);
    renderGuestList();
    renderSelection();
  }

  const pickedInvitations = () => [...state.selected].map(findGuestRow).filter(row => row && row.invitation).map(row => row.invitation);

  function renderSelection() {
    if (!selectionBar.isConnected) return;
    const picked = pickedInvitations();
    const visible = visibleGuestRows().filter(row => row.invitation);
    const everyVisiblePicked = visible.length > 0 && visible.every(row => state.selected.has(row.key));
    fill(selectionBar,
      h('b', {text: picked.length ? `${numberFormat.format(picked.length)} selected` : 'Tick the names'}),
      visible.length ? h('button', {class: 'link-button', type: 'button', onclick: () => {
        visible.forEach(row => (everyVisiblePicked ? state.selected.delete(row.key) : state.selected.add(row.key)));
        renderGuestList();
        renderSelection();
      }}, everyVisiblePicked ? 'Clear' : `Select all ${numberFormat.format(visible.length)}`) : null,
      h('button', {class: 'link-button', type: 'button', onclick: stopSelecting}, 'Done'));
    const withWhatsApp = picked.filter(item => whatsappNumber(item.phone));
    const toEmail = picked.filter(item => item.email && !sentBy(item, 'email'));
    selectionActions.hidden = !picked.length;
    fill(selectionActions,
      h('button', {class: 'button button--whatsapp', type: 'button', disabled: !withWhatsApp.length, onclick: () => openQueue(withWhatsApp)},
        icon('chat'), `WhatsApp ${numberFormat.format(withWhatsApp.length)}`),
      toEmail.length ? h('button', {class: 'button button--on-band', type: 'button', disabled: Boolean(state.sending),
        onclick: () => sendEmails(toEmail, toEmail.length, toEmail.map(item => item.name))}, icon('mail'), `Email ${numberFormat.format(toEmail.length)}`) : null,
      groupPicker(picked),
      h('button', {class: 'button button--on-band button--remove', type: 'button', onclick: () => confirmRemove(picked)}, icon('trash'), 'Remove'));
  }

  // WhatsApp opens one chat per tap and a page can't open several at once, so many guests go out one tap at a time.
  function openQueue(invitations, mode = '') {
    const remindable = invitations.filter(item => !item.replied);
    const startOnReminder = remindable.length > 0 && invitations.every(item => invitedAt(item));
    state.queue = {names: invitations.map(item => item.name), handled: new Set(), mode: mode || (startOnReminder ? 'remind' : 'invite'), sent: 0, skipped: 0, advancing: false};
    renderQueue();
    $('queue-dialog').showModal();
  }

  const QUEUE_DOTS_UP_TO = 12;

  // Guests who already replied get no reminder, the same as on their guest card.
  const queueNames = queue => (queue.mode === 'remind'
    ? queue.names.filter(name => { const invitation = findInvitation(name); return !(invitation && invitation.replied); })
    : queue.names);

  function queueStatus(invitation) {
    if (invitation.replied) return invitation.attending ? 'replied: coming' : 'replied: can’t come';
    return invitedAt(invitation) ? `invited ${ago(invitedAt(invitation))}` : 'not sent yet';
  }

  function renderQueue() {
    const queue = state.queue;
    if (!queue) return;
    const active = queueNames(queue);
    const pending = active.filter(name => !queue.handled.has(nameKey(name)));
    const close = h('button', {class: 'icon-button', type: 'button', 'aria-label': 'Close', onclick: () => $('queue-dialog').close()}, icon('close'));
    if (!pending.length) {
      const leftOut = queue.names.length - active.length;
      fill($('queue-body'),
        h('div', {class: 'sheet-head'}, h('div', {},
          h('p', {class: 'label', text: 'WhatsApp'}),
          h('h2', {id: 'queue-title', text: queue.sent ? `${plural(queue.sent, 'chat')} opened` : 'Nothing sent'})), close),
        h('p', {class: 'fine', text: [
          queue.skipped ? `${plural(queue.skipped, 'name')} skipped.` : '',
          leftOut ? `${plural(leftOut, 'guest')} already replied, so no reminder.` : '',
          !queue.skipped && !leftOut ? 'That was everyone you picked.' : ''].filter(Boolean).join(' ')}),
        h('div', {class: 'sheet-actions'}, h('button', {class: 'button button--primary', type: 'button', onclick: () => $('queue-dialog').close()}, 'Done')));
      return;
    }
    const current = pending[0];
    const invitation = findInvitation(current);
    const number = invitation && whatsappNumber(invitation.phone);
    if (!number) {
      queue.handled.add(nameKey(current));
      queue.skipped++;
      renderQueue();
      return;
    }
    const message = queue.mode === 'invite' ? inviteText(invitation) : reminderText(invitation);
    const position = active.length - pending.length + 1;
    const skip = () => {
      if (queue.advancing) return;
      queue.handled.add(nameKey(current));
      queue.skipped++;
      renderQueue();
    };
    fill($('queue-body'),
      h('div', {class: 'sheet-head'}, h('div', {},
        h('p', {class: 'label', text: `WhatsApp · ${numberFormat.format(position)} of ${numberFormat.format(active.length)}`}),
        h('h2', {id: 'queue-title', text: 'Send one by one'})), close),
      h('div', {class: 'segmented', role: 'group', 'aria-label': 'Which message'}, [['invite', 'Invitation'], ['remind', 'Reminder']].map(([mode, label]) =>
        h('button', {type: 'button', 'aria-pressed': String(queue.mode === mode), onclick: () => { queue.mode = mode; renderQueue(); }}, label))),
      h('div', {class: 'queue-who'}, avatar(invitation.name, invitation.side),
        h('div', {class: 'grow'},
          h('p', {class: 'name', text: linkTitle(invitation.name)}),
          h('p', {class: 'when', text: [SIDE_NAMES[invitation.side], invitation.phone, queueStatus(invitation)].filter(Boolean).join(' · ')}))),
      h('p', {class: 'queue-message', text: message}),
      h('a', {class: 'button button--whatsapp queue-open', href: whatsappChatUrl(number, message),
        target: '_blank', rel: 'noopener', onclick: async event => {
          event.preventDefault();
          const queue = state.queue;
          if (!queue || queue.advancing) return;
          await copyText(message);
          queue.advancing = true;
          const moveOn = () => {
            if (state.queue !== queue) return;
            queue.sent++;
            queue.handled.add(nameKey(invitation.name));
            queue.advancing = false;
            renderQueue();
          };
          askIfSent(invitation, 'WhatsApp', () => {
            if (queue.mode === 'invite') noteWhatsAppSent(invitation);
            else saveReminder(invitation, renderKeepingPlace);
            moveOn();
          }, () => { queue.advancing = false; });
          toast('Message typed in WhatsApp — press send there');
          showWhatsAppChat(number, message);
        }}, icon('chat'), 'Open WhatsApp'),
      active.length <= QUEUE_DOTS_UP_TO ? h('div', {class: 'queue-dots', 'aria-hidden': 'true'},
        active.map(name => h('i', {class: name === current ? 'is-now' : queue.handled.has(nameKey(name)) ? 'is-done' : ''}))) : null,
      h('p', {class: 'queue-next'}, pending[1] ? `Next: ${linkTitle(pending[1])} · ` : 'Last one · ',
        h('button', {class: 'link-button', type: 'button', onclick: skip}, 'Skip')));
  }

  function confirmRemove(invitations) {
    if (!invitations.length) return;
    const names = invitations.map(item => item.name);
    const count = invitations.length;
    const shown = invitations.slice(0, 8).map(item => linkTitle(item.name)).join(', ') + (count > 8 ? ` and ${numberFormat.format(count - 8)} more` : '');
    const replied = invitations.filter(item => item.replied);
    const repliedText = !replied.length ? ''
      : replied.length === 1
        ? `${linkTitle(replied[0].name)} already replied (${replied[0].attending ? `coming, ${plural(replied[0].partySize || 1, 'guest')}` : 'can’t come'}). Their reply still counts in the totals.`
        : `${numberFormat.format(replied.length)} of them already replied. Their replies still count in the totals.`;
    const removeButton = h('button', {class: 'button button--danger', type: 'button', onclick: () => removeConfirmed(names, removeButton)},
      `Remove ${numberFormat.format(count)}`);
    fill($('remove-body'),
      h('div', {class: 'sheet-head'}, h('div', {},
        h('p', {class: 'label', text: 'Remove'}),
        h('h2', {id: 'remove-title', text: count === 1 ? `Remove ${linkTitle(names[0])} from your list?` : `Remove ${numberFormat.format(count)} from your list?`})),
        h('button', {class: 'icon-button', type: 'button', 'aria-label': 'Close', onclick: () => $('remove-dialog').close()}, icon('close'))),
      count > 1 ? h('p', {class: 'remove-names', text: shown}) : null,
      repliedText ? h('p', {class: 'remove-warn', text: repliedText}) : null,
      h('p', {class: 'fine', text: 'They move to a Removed tab in your sheet. Undo puts them back as they were. Added again later, their sends, opens and reply come back, but the number and email need typing again.'}),
      invitations.some(item => invitedAt(item) && !item.replied)
        ? h('p', {class: 'fine', text: 'A link already sent still opens the card. If they reply, it counts under “not on your list”.'}) : null,
      h('div', {class: 'sheet-actions sheet-actions--stack'}, removeButton,
        h('button', {class: 'link-button', type: 'button', onclick: () => $('remove-dialog').close()}, 'Keep them')));
    $('remove-dialog').showModal();
  }

  async function removeConfirmed(names, button) {
    button.disabled = true;
    button.textContent = 'Removing…';
    try {
      const reply = await call('removeGuests', {names, by: state.phoneOwner});
      const gone = new Set(reply.removed.map(nameKey));
      ['remove-dialog', 'add-guest-dialog', 'guest-dialog'].forEach(id => { if ($(id).open) $(id).close(); });
      state.selected = new Set([...state.selected].filter(key => !gone.has(key.replace(/^list:/, ''))));
      state.data.invitations = state.data.invitations.filter(item => !gone.has(nameKey(item.name)));
      renderKeepingPlace();
      toast(`Removed ${reply.removed.length === 1 ? linkTitle(reply.removed[0]) : plural(reply.removed.length, 'guest')}`,
        {action: {label: 'Undo', run: () => undoRemove(reply.removed)}});
      load({quiet: true});
    } catch (error) {
      if (error.locked) { $('remove-dialog').close(); load(); return; }
      toast(`Couldn’t remove: ${error.message}`);
      button.disabled = false;
      button.textContent = `Remove ${numberFormat.format(names.length)}`;
    }
  }

  async function undoRemove(names) {
    try {
      const reply = await call('restoreGuests', {names});
      toast(reply.restored.length
        ? `Put back ${reply.restored.length === 1 ? linkTitle(reply.restored[0]) : plural(reply.restored.length, 'guest')}`
        : 'They were already back on your list');
      await load();
    } catch (error) {
      if (error.locked) { load(); return; }
      toast(`Couldn’t undo: ${error.message}`);
    }
  }

  // ---------- one guest ----------

  function findGuestRow(key) {
    return state.data ? allGuestRows().find(row => row.key === key) || null : null;
  }

  function guestKeyFor(name) {
    if (!state.data) return '';
    const key = nameKey(name);
    const rows = allGuestRows();
    const row = rows.find(item => !item.offList && nameKey(item.name) === key)
      || rows.find(item => item.offList && (nameKey(item.name) === key || (item.reply && key && nameKey(item.reply.invitation) === key)));
    return row ? row.key : '';
  }

  function openGuest(key) {
    state.guestOpen = key;
    fillGuestSheet();
    if (state.guestOpen && !$('guest-dialog').open) $('guest-dialog').showModal();
  }

  function openGuestWaitingForLoad() {
    const key = state.guestToOpenAfterLoad;
    if (!key || !findGuestRow(key)) return;
    state.guestToOpenAfterLoad = '';
    openGuest(key);
  }

  function fillGuestSheet() {
    if (!state.guestOpen || !state.data) return;
    const row = findGuestRow(state.guestOpen);
    if (!row) {
      state.guestOpen = '';
      if ($('guest-dialog').open) $('guest-dialog').close();
      return;
    }
    $('guest-body').replaceChildren(...[
      h('div', {class: 'sheet-head guest-head'},
        h('div', {class: 'item-who'}, avatar(row.name, row.side),
          h('div', {class: 'grow'},
            h('h2', {id: 'guest-title', text: linkTitle(row.name)}),
            h('p', {class: 'guest-contact'}, ...guestContact(row)))),
        h('div', {class: 'guest-head-actions'},
          row.invitation ? h('button', {class: 'button button--small', type: 'button', onclick: () => openEditGuest(row.invitation)}, icon('edit'), 'Edit') : null,
          h('button', {class: 'icon-button', type: 'button', 'aria-label': 'Close', onclick: () => $('guest-dialog').close()}, icon('close')))),
      h('div', {class: 'guest-status'}, guestChip(row), row.offList ? h('span', {class: 'fine', text: row.name ? 'Not on your invite list' : 'Opened from a link without a name'}) : null),
      guestStory(row),
      row.seen ? journey(row.seen) : null,
      row.reply ? replyDetail(row.reply) : null,
      guestActions(row)].filter(Boolean));
  }

  function guestContact(row) {
    const invitation = row.invitation;
    const bits = [SIDE_LABELS[row.side] || SIDE_LABELS.unassigned];
    if (invitation && invitation.group) bits.push(invitation.group);
    if (invitation && invitation.phone) bits.push(invitation.phone);
    if (invitation && !invitation.phone && !invitation.email) bits.push('No phone or email');
    return [...bits.flatMap((text, index) => [index ? ' · ' : null, h('span', {text})]),
      invitation && invitation.email ? h('span', {class: 'guest-email', text: invitation.email}) : null];
  }

  function guestStory(row) {
    const invitation = row.invitation;
    const sent = (invitation && invitation.sent) || {};
    const steps = [];
    const sentLine = (channel, how) => {
      const who = senderName(invitation, channel);
      return who ? `${who} sent the invitation ${how}` : `Invitation sent ${how}`;
    };
    if (sent.email) steps.push({at: sent.email, text: sentLine('email', 'by email')});
    if (sent.emailError && !sent.email) steps.push({at: '', text: `The invitation email didn’t go: ${sent.emailError}`, tone: 'no'});
    if (sent.whatsapp) steps.push({at: sent.whatsapp, text: sentLine('whatsapp', 'on WhatsApp')});
    if (sent.sms) steps.push({at: sent.sms, text: sentLine('sms', 'by SMS')});
    if (sent.call) {
      const caller = senderName(invitation, 'call');
      steps.push({at: sent.call.at, text: `${caller ? `${caller} called` : 'Called'}: ${CALL_STORY_WORDS[sent.call.result] || sent.call.result}${sent.call.note ? ` · “${sent.call.note}”` : ''}`});
    }
    if (row.seen) {
      const devices = row.seen.devices.length ? ` on ${row.seen.devices.join(' & ')}` : '';
      steps.push({at: row.seen.firstAt, text: `Opened the card${devices}`, tone: 'open'});
      if (row.seen.visits > 1) steps.push({at: row.seen.lastAt, text: `Came back · ${plural(row.seen.visits, 'visit')} in all`, tone: 'open'});
    }
    if (invitation && invitation.remindedAt) steps.push({at: invitation.remindedAt, text: 'Reminded'});
    if (row.reply && row.reply.added) {
      const answer = row.reply.attending ? `coming, ${plural(row.reply.partySize || 1, 'guest')}` : 'can’t come';
      const told = TOLD_ON_WORDS[row.reply.added.toldOn];
      steps.push({at: row.reply.updatedAt, text: `${addedLead(row.reply.added, 'added')}: ${answer}${told ? ` · ${told}` : ''}`,
        tone: row.reply.attending ? 'yes' : 'no'});
    } else if (row.reply) {
      const changed = row.reply.submissions > 1 ? ` (changed ${row.reply.submissions === 2 ? 'once' : `${row.reply.submissions - 1} times`})` : '';
      steps.push({at: row.reply.updatedAt, text: `${row.reply.attending ? `Coming, ${plural(row.reply.partySize || 1, 'guest')}` : 'Can’t come'}${changed}`,
        tone: row.reply.attending ? 'yes' : 'no'});
    } else if (invitation && invitation.replied) {
      steps.push({at: '', text: invitation.attending ? `Coming, ${plural(invitation.partySize || 1, 'guest')}` : 'Can’t come', tone: invitation.attending ? 'yes' : 'no'});
    }
    if (!steps.length) return null;
    steps.sort((a, b) => (a.at && b.at ? a.at.localeCompare(b.at) : a.at ? -1 : b.at ? 1 : 0));
    return h('ol', {class: 'story', 'aria-label': 'What happened'}, steps.map(step => h('li', {class: step.tone ? `story--${step.tone}` : null},
      h('span', {class: 'story-mark', 'aria-hidden': 'true'}),
      h('span', {class: 'story-text', text: step.text}),
      step.at ? h('time', {class: 'story-when', datetime: step.at, text: `${shortDate(step.at)}, ${clockTime(step.at)}`}) : null)));
  }

  function replyDetail(reply) {
    const typedName = reply.onList && reply.name && nameKey(reply.name) !== nameKey(reply.invitation) ? `Replied as ${reply.name}` : '';
    const guests = reply.guests.length
      ? h('ul', {class: 'guests'}, reply.guests.map(guest => h('li', {}, h('span', {text: guest.name}), h('span', {class: 'meal-tag', text: guest.meal}))))
      : reply.attending && reply.guestsText ? h('p', {class: 'gift-detail', text: reply.guestsText}) : null;
    if (!typedName && !guests && !reply.note) return null;
    return h('div', {class: 'reply-detail'},
      typedName ? h('p', {class: 'fine', text: typedName}) : null,
      guests,
      reply.note ? h('p', {class: 'note', text: `“${reply.note}”`}) : null);
  }

  const ON_PHONE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

  // wa.me breaks emojis in a typed message, so on phones the message goes through showWhatsAppChat instead.
  function whatsappChatUrl(number, message) {
    if (ON_PHONE) return `https://wa.me/${number}`;
    return `https://web.whatsapp.com/send?${number ? `phone=${number}&` : ''}text=${encodeURIComponent(message)}`;
  }

  // A wa.me tab stays behind on phones and is what people land on when they come back, so open the app itself.
  function showWhatsAppChat(number, message) {
    const typed = `text=${encodeURIComponent(message)}`;
    if (ON_PHONE) window.location.href = number ? `whatsapp://send?phone=${number}&${typed}` : `whatsapp://send?${typed}`;
    else window.open(whatsappChatUrl(number, message), '_blank', 'noopener');
  }

  function openWhatsApp(number, message, onSend) {
    return async event => {
      event.preventDefault();
      await copyText(message);
      if (onSend) onSend();
      toast('Message typed in WhatsApp — press send there');
      showWhatsAppChat(number, message);
    };
  }

  function whatsappLink(label, number, message, onSend, tone = 'whatsapp') {
    return h('a', {class: `button${tone ? ` button--${tone}` : ''}`, href: whatsappChatUrl(number, message),
      target: '_blank', rel: 'noopener', onclick: openWhatsApp(number, message, onSend)}, icon('chat'), label);
  }

  function guestActions(row) {
    const invitation = row.invitation;
    if (!invitation) {
      const linkName = row.reply ? row.reply.invitation : row.name;
      const canMatch = Boolean(row.reply && row.reply.key && state.data.invitations.length);
      if (!linkName && canMatch) {
        return h('div', {class: 'guest-actions'},
          h('p', {class: 'fine guest-match-note', text: 'They replied on the general link, so the card didn’t know who they are. Say who they are and the reply counts under that guest.'}),
          h('div', {class: 'guest-main-actions guest-main-actions--stack'},
            h('button', {class: 'button button--primary', type: 'button', onclick: () => openMatchReply(row.reply)}, icon('check'), 'Someone on my list'),
            h('button', {class: 'button', type: 'button', onclick: () => openAddGuestForReply(row.reply)}, icon('plus'), 'Add as a new guest')));
      }
      if (!linkName) {
        return h('div', {class: 'guest-actions'},
          h('p', {class: 'fine', text: 'They used a link without a name, so they can’t be matched to anyone on your list. They still count in the totals.'}));
      }
      return h('div', {class: 'guest-actions'},
        h('p', {class: 'fine', text: `Their link says “${linkName}”. They count in the totals. Add that name to your list to send reminders and see them with everyone else.`}),
        h('div', {class: 'guest-main-actions guest-main-actions--stack'},
          h('button', {class: 'button button--primary', type: 'button', onclick: () => openAddGuest({name: linkName, side: row.side})}, icon('plus'), 'Add to your list'),
          canMatch ? h('button', {class: 'button', type: 'button', onclick: () => openMatchReply(row.reply)}, icon('check'), 'It’s someone on my list') : null));
    }
    const number = whatsappNumber(invitation.phone);
    const replied = row.status === 'coming' || row.status === 'declined';
    const main = [];
    const more = [];
    if (row.status === 'notInvited') {
      if (number) {
        main.push(whatsappLink('Send the invitation on WhatsApp', number, inviteText(invitation), () => markWhatsAppSent(invitation)));
        more.push(h('a', {class: 'button button--small', href: smsHref(invitation), onclick: () => markSmsSent(invitation)}, icon('sms'), 'Text'));
      }
      if (invitation.email) {
        const emailButton = h('button', {class: `button${number ? ' button--small' : ' button--primary'}`, type: 'button',
          onclick: () => emailInvitation(invitation, emailButton)}, icon('mail'), number ? 'Email' : 'Email the invitation');
        (number ? more : main).push(emailButton);
      }
      if (!number && !invitation.email) main.push(h('button', {class: 'button button--primary', type: 'button', onclick: () => openAddGuest({name: invitation.name, side: invitation.side})}, icon('plus'), 'Add a number or email'));
    } else if (!replied) {
      if (number) main.push(whatsappLink('Remind on WhatsApp', number, reminderText(invitation), () => markReminded(invitation, renderKeepingPlace)));
      if (number) more.push(h('a', {class: 'button button--small', href: whatsappChatUrl(number, inviteText(invitation)),
        target: '_blank', rel: 'noopener', onclick: openWhatsApp(number, inviteText(invitation), () => markWhatsAppSent(invitation))}, icon('chat'), 'Resend invite'));
      else main.push(h('button', {class: 'button button--primary', type: 'button', onclick: async () => {
        if (await copyText(reminderText(invitation))) { toast('Reminder copied. Paste it in a message.'); markReminded(invitation, renderKeepingPlace); }
      }}, icon('copy'), 'Copy a reminder'));
    }
    if (number) {
      more.push(h('a', {class: 'button button--small', href: telHref(invitation), onclick: () => startCall(invitation)}, icon('phone'), 'Call'));
    }
    more.push(h('a', {class: 'button button--small', href: whatsappChatUrl('', inviteText(invitation)),
      target: '_blank', rel: 'noopener', onclick: openWhatsApp('', inviteText(invitation), () => markWhatsAppSentToAnotherNumber(invitation))}, icon('chat'), 'Send to another number'));
    more.push(h('button', {class: 'button button--small', type: 'button', onclick: async () => {
      toast(await copyText(invitation.link) ? 'Their invitation link is copied' : 'Couldn’t copy on this phone');
    }}, icon('copy'), 'Copy link'));
    if (number && !replied) more.push(h('button', {class: 'link-button', type: 'button', onclick: () => openCallDialog(invitation)}, 'Log a call'));
    ['WhatsApp', 'SMS'].filter(channel => sentBy(invitation, channel.toLowerCase())).forEach(channel =>
      more.push(h('button', {class: 'link-button', type: 'button', onclick: () => markNotSent(invitation, channel)}, `${channel} was not sent`)));
    more.unshift(h('button', {class: 'button button--small', type: 'button', onclick: () => openReplyForm(invitation)},
      icon('edit'), replied ? 'Change their reply' : 'Add their reply'));
    return h('div', {class: 'guest-actions'},
      main.length ? h('div', {class: 'guest-main-actions'}, main) : null,
      h('div', {class: 'guest-more-actions'}, more));
  }

  async function emailInvitation(invitation, button) {
    if (!confirm(`Email the invitation to ${invitation.name} at ${invitation.email} now? Emails can’t be taken back.`)) return;
    button.disabled = true;
    try {
      const reply = await call('sendEmails', {only: [invitation.name], by: phoneSender()});
      if (reply.sent) toast(`Emailed ${invitation.name}`);
      else if (reply.failed && reply.failed.length) toast(`The email didn’t go: ${reply.failed[0].error}`);
      else toast(reply.quota === 0 ? 'Gmail has no emails left for today. Try tomorrow.' : 'Nothing was sent');
      load();
    } catch (error) {
      if (error.locked) load();
      else toast(emailProblemText(error));
      button.disabled = false;
    }
  }

  // ---------- replies that came another way ----------

  const MAX_REPLY_GUESTS = 20;
  const MATCH_IGNORED_WORDS = ['and', 'the', 'family', 'mrs', 'mr', 'ms', 'dr'];
  const nameWords = name => nameKey(name).split(/[^\p{L}]+/u).filter(word => word.length > 1 && !MATCH_IGNORED_WORDS.includes(word));
  const replyAnswer = reply => (reply.attending ? `Coming, ${plural(reply.partySize || 1, 'guest')}` : 'Can’t come');

  function openMatchReply(reply) {
    state.matching = {reply, pick: ''};
    const close = h('button', {class: 'icon-button', type: 'button', 'aria-label': 'Close', onclick: () => $('match-dialog').close()}, icon('close'));
    fill($('match-body'),
      h('div', {class: 'sheet-head'}, h('div', {},
        h('p', {class: 'label', text: 'Who is this?'}),
        h('h2', {id: 'match-title', text: `${reply.name} replied`})), close),
      h('p', {class: 'fine', text: [replyAnswer(reply), reply.updatedAt ? shortDate(reply.updatedAt) : ''].filter(Boolean).join(' · ')}),
      h('label', {class: 'search'}, icon('search'),
        h('input', {type: 'search', id: 'match-search', placeholder: 'Search your list', 'aria-label': 'Search your list', autocomplete: 'off',
          oninput: renderMatchPicks})),
      h('div', {class: 'match-list', id: 'match-list', role: 'radiogroup', 'aria-label': 'Guests on your list'}),
      h('div', {class: 'match-foot', id: 'match-foot'}));
    renderMatchPicks();
    if ($('guest-dialog').open) $('guest-dialog').close();
    $('match-dialog').showModal();
  }

  function matchCandidates(reply, query) {
    const typed = new Set(nameWords(reply.name));
    return state.data.invitations
      .filter(invitation => matches(query, invitation.name))
      .map(invitation => ({invitation, taken: Boolean(invitation.replied),
        shared: nameWords(invitation.name).filter(word => typed.has(word)).length}))
      .sort((a, b) => Number(a.taken) - Number(b.taken) || b.shared - a.shared || byName(a.invitation, b.invitation));
  }

  function matchStatus(invitation) {
    const sentAt = invitedAt(invitation);
    return [SIDE_NAMES[invitation.side] || 'No side set', sentAt ? `invited ${shortDate(sentAt)}` : 'not invited yet',
      invitation.seen ? 'opened' : '', 'no reply'].filter(Boolean).join(' · ');
  }

  function renderMatchPicks() {
    const matching = state.matching;
    if (!matching || !$('match-list')) return;
    const candidates = matchCandidates(matching.reply, $('match-search').value);
    const picked = findInvitation(matching.pick);
    fill($('match-list'), ...(candidates.length ? candidates.map(({invitation, taken}) => {
      const isPicked = nameKey(invitation.name) === nameKey(matching.pick);
      return h('button', {class: `match-pick${isPicked ? ' is-picked' : ''}`, type: 'button', role: 'radio', 'aria-checked': String(isPicked),
        disabled: taken, onclick: () => { matching.pick = invitation.name; renderMatchPicks(); }},
        h('span', {class: 'match-radio', 'aria-hidden': 'true'}), avatar(invitation.name, invitation.side),
        h('span', {class: 'grow'},
          h('span', {class: 'name', text: invitation.name}),
          h('span', {class: 'when', text: taken ? 'Already replied' : matchStatus(invitation)})));
    }) : [h('p', {class: 'fine', text: 'No one on your list by that name.'})]));
    fill($('match-foot'),
      picked ? h('p', {class: 'fine', text: `The reply counts under ${picked.name}. If ${matching.reply.name} changes it on the card later, it stays with them.`}) : null,
      h('p', {class: 'form-error', id: 'match-error', role: 'alert', hidden: true}),
      h('div', {class: 'sheet-actions sheet-actions--stack'},
        h('button', {class: 'button button--primary', type: 'button', id: 'match-save', disabled: !picked, onclick: event => saveMatch(event.currentTarget)},
          picked ? `This is ${picked.name}` : 'Pick who it is'),
        h('button', {class: 'link-button', type: 'button', onclick: () => {
          const reply = matching.reply;
          $('match-dialog').close();
          openAddGuestForReply(reply);
        }}, 'Not on my list: add as a new guest')));
  }

  async function saveMatch(button) {
    const matching = state.matching;
    const invitation = matching && findInvitation(matching.pick);
    if (!invitation) return;
    const label = button.textContent;
    button.disabled = true;
    button.textContent = 'Saving…';
    try {
      const result = await call('matchReply', {replyKey: matching.reply.key, invitation: invitation.name});
      $('match-dialog').close();
      toast(`${matching.reply.name}’s reply now counts under ${result.invitation}`);
      state.guestToOpenAfterLoad = `list:${nameKey(result.invitation)}`;
      await load();
      openGuestWaitingForLoad();
    } catch (error) {
      if (error.locked) { $('match-dialog').close(); load(); return; }
      $('match-error').textContent = `Couldn’t save: ${error.message}`;
      $('match-error').hidden = false;
      button.disabled = false;
      button.textContent = label;
    }
  }

  function replyOnList(invitation) {
    return (state.data.replies || []).find(reply => reply.onList && nameKey(reply.invitation) === nameKey(invitation.name)) || null;
  }

  const looksLikeOnePerson = name => !/&| and |family|parents|friends/i.test(name);

  function openReplyForm(invitation) {
    const reply = replyOnList(invitation);
    const meals = state.data.meals || [];
    state.replying = {
      invitation: invitation.name,
      changing: Boolean(reply || invitation.replied),
      toldOn: 'WhatsApp',
      attending: reply ? reply.attending : invitation.replied ? invitation.attending !== false : true,
      guests: reply && reply.guests.length
        ? reply.guests.map(guest => ({name: guest.name, meal: meals.includes(guest.meal) ? guest.meal : ''}))
        : [{name: looksLikeOnePerson(invitation.name) ? greetingName(invitation) : '', meal: ''}],
      note: reply ? reply.note || '' : ''
    };
    renderReplyForm();
    if ($('guest-dialog').open) $('guest-dialog').close();
    $('reply-dialog').showModal();
  }

  function renderReplyForm(focusLastGuest = false) {
    const form = state.replying;
    if (!form) return;
    const meals = state.data.meals || [];
    const pick = (label, options, current, choose) => h('div', {class: 'segmented segmented--form', role: 'group', 'aria-label': label},
      options.map(([value, text]) => h('button', {type: 'button', 'aria-pressed': String(current === value),
        onclick: () => { choose(value); renderReplyForm(); }}, text)));
    const guestRows = form.attending ? [
      h('p', {class: 'field-legend', text: 'Who is coming'}),
      h('div', {class: 'reply-guests'}, form.guests.map((guest, index) => h('div', {class: 'reply-guest'},
        h('input', {class: 'reply-guest-name', value: guest.name, placeholder: 'Name', maxlength: 100, autocomplete: 'off',
          'aria-label': `Guest ${index + 1}: name`, oninput: event => { guest.name = event.target.value; }}),
        h('select', {class: 'reply-guest-meal', 'aria-label': `Guest ${index + 1}: meal`, onchange: event => { guest.meal = event.target.value; }},
          h('option', {value: '', text: 'Meal…'}),
          meals.map(meal => h('option', {value: meal, text: meal, selected: guest.meal === meal}))),
        form.guests.length > 1 ? h('button', {class: 'icon-button reply-guest-remove', type: 'button', 'aria-label': `Take out guest ${index + 1}`,
          onclick: () => { form.guests.splice(index, 1); renderReplyForm(); }}, icon('close')) : null))),
      form.guests.length < MAX_REPLY_GUESTS ? h('button', {class: 'link-button reply-add-guest', type: 'button', onclick: () => {
        form.guests.push({name: '', meal: ''});
        renderReplyForm(true);
      }}, icon('plus'), 'Add a guest') : null
    ] : [];
    const close = h('button', {class: 'icon-button', type: 'button', 'aria-label': 'Close', onclick: () => $('reply-dialog').close()}, icon('close'));
    fill($('reply-body'),
      h('div', {class: 'sheet-head'}, h('div', {},
        h('p', {class: 'label', text: form.changing ? 'Change their reply' : 'Add their reply'}),
        h('h2', {id: 'reply-title', text: form.invitation})), close),
      h('div', {class: 'reply-part'}, h('p', {class: 'field-legend', text: 'How they told you'}),
        pick('How they told you', TOLD_ON.map(way => [way, way]), form.toldOn, value => { form.toldOn = value; })),
      pick('Their answer', [[true, 'Coming'], [false, 'Can’t come']], form.attending, value => { form.attending = value; }),
      ...guestRows,
      h('label', {class: 'field'}, h('span', {}, 'Note ', h('small', {}, '(optional)')),
        h('textarea', {class: 'reply-note', rows: 2, maxlength: 300, placeholder: 'e.g. coming late', oninput: event => { form.note = event.target.value; }}, form.note)),
      h('p', {class: 'form-error', id: 'reply-error', role: 'alert', hidden: true}),
      h('div', {class: 'sheet-actions'},
        h('button', {class: 'button button--primary', type: 'button', id: 'reply-save', onclick: event => saveReplyForm(event.currentTarget)}, 'Save reply')));
    if (focusLastGuest) {
      const names = $('reply-body').querySelectorAll('.reply-guest-name');
      names[names.length - 1].focus();
    }
  }

  async function saveReplyForm(button) {
    const form = state.replying;
    const guests = form.guests.map(guest => ({name: guest.name.replace(/\s+/g, ' ').trim(), meal: guest.meal})).filter(guest => guest.name);
    const problem = message => {
      $('reply-error').textContent = message;
      $('reply-error').hidden = false;
    };
    if (form.attending && !guests.length) return problem('Type the name of at least one guest who is coming.');
    if (form.attending && guests.some(guest => !guest.meal)) return problem('Pick a meal for everyone coming.');
    button.disabled = true;
    button.textContent = 'Saving…';
    try {
      const result = await call('addReply', {reply: {invitation: form.invitation, attending: form.attending, guests: form.attending ? guests : [],
        message: form.note.trim()}, toldOn: form.toldOn, by: state.phoneOwner});
      $('reply-dialog').close();
      toast(result.attending ? `Saved · ${result.invitation} is coming (${result.partySize})` : `Saved · ${result.invitation} can’t come`,
        {tone: result.attending ? 'yes' : 'no'});
      state.guestToOpenAfterLoad = `list:${nameKey(result.invitation)}`;
      await load();
      openGuestWaitingForLoad();
    } catch (error) {
      if (error.locked) { $('reply-dialog').close(); load(); return; }
      problem(`Couldn’t save: ${error.message}`);
      button.disabled = false;
      button.textContent = 'Save reply';
    }
  }

  // ---------- adding a guest ----------

  function openAddGuest(prefill = {}) {
    const form = $('add-guest-form');
    form.reset();
    state.editing = '';
    form.elements.name.readOnly = false;
    $('add-guest-title').textContent = 'Add a guest';
    $('add-guest-remove').hidden = true;
    form.elements.name.value = prefill.name || '';
    const side = SENDERS.includes(prefill.side) ? prefill.side : state.side !== 'all' ? state.side : '';
    form.querySelectorAll('input[name="side"]').forEach(radio => { radio.checked = radio.value === side; });
    fillGroupChoices(prefill.group || (side === state.side ? state.group : ''));
    $('add-guest-error').hidden = true;
    noteKnownGuest();
    if ($('guest-dialog').open) $('guest-dialog').close();
    $('add-guest-dialog').showModal();
    if (!prefill.name) form.elements.name.focus();
  }

  function openAddGuestForReply(reply) {
    openAddGuest({name: capitalizeLowercaseName(reply.name), side: reply.side});
    state.matchAfterAdd = reply.key;
    $('add-guest-save').textContent = 'Add, with their reply';
  }

  async function moveReplyTo(replyKey, name) {
    try {
      await call('matchReply', {replyKey, invitation: name});
      toast(`${name} is on your list, with their reply`);
    } catch (error) {
      if (error.locked) throw error;
      toast(`${name} is on your list. Their reply didn’t move: ${error.message}`);
    }
  }

  function openEditGuest(invitation) {
    openAddGuest({name: invitation.name, side: invitation.side, group: invitation.group || NO_GROUP});
    const form = $('add-guest-form');
    state.editing = invitation.name;
    form.elements.phone.value = invitation.phone || '';
    form.elements.email.value = invitation.email || '';
    const wentOut = Boolean(invitedAt(invitation) || invitation.seen || invitation.replied);
    form.elements.name.readOnly = wentOut;
    $('add-guest-title').textContent = 'Edit guest';
    $('add-guest-known').hidden = false;
    $('add-guest-known').textContent = wentOut ? 'The name stays as it is: the invitation went out with it in their link.'
      : 'Nothing has been sent yet, so the name can still change. Their link changes with it.';
    $('add-guest-save').textContent = 'Save';
    $('add-guest-remove').hidden = false;
  }

  function noteKnownGuest() {
    if (state.editing) return;
    const form = $('add-guest-form');
    const known = findInvitation(form.elements.name.value.trim());
    $('add-guest-known').hidden = !known;
    $('add-guest-known').textContent = known
      ? `${known.name} is already on your list${known.phone ? ` (${known.phone})` : ''}. Saving fills in or changes their side, number and email.` : '';
    if (known && !form.elements.side.value && SENDERS.includes(known.side)) {
      form.querySelectorAll('input[name="side"]').forEach(radio => { radio.checked = radio.value === known.side; });
      fillGroupChoices(known.group);
    }
    $('add-guest-save').textContent = known ? 'Save changes' : 'Add to the list';
  }

  async function saveAddGuest(event) {
    event.preventDefault();
    const replyToMove = state.matchAfterAdd;
    const form = $('add-guest-form');
    const name = capitalizeLowercaseName(form.elements.name.value.replace(/\s+/g, ' ').trim());
    const side = form.elements.side.value;
    const group = form.elements.group.value;
    const phoneText = form.elements.phone.value.trim();
    const emailText = form.elements.email.value.trim();
    const phone = normalPhone(phoneText);
    const email = normalEmail(emailText);
    const problem = (message, field) => {
      $('add-guest-error').textContent = message;
      $('add-guest-error').hidden = false;
      if (field) form.elements[field].focus();
    };
    if (!name) return problem('Type the name as it should appear on the card.', 'name');
    if (!side) return problem('Pick whose side they’re on. It decides the family wording on their card.');
    if (phoneText && !phone) return problem('That number looks wrong. Indian numbers can be typed as 98200 00001; others need the country code, like +44 7700 900123.', 'phone');
    if (emailText && !email) return problem('That email address looks wrong.', 'email');
    const button = $('add-guest-save');
    const label = button.textContent;
    button.disabled = true;
    button.textContent = 'Saving…';
    try {
      if (state.editing) {
        const editing = state.editing;
        const reply = await call('editGuest', {guest: {name: editing, newName: nameKey(name) === nameKey(editing) ? '' : name, side, group, phone, email}});
        $('add-guest-dialog').close();
        toast(`Saved ${linkTitle(reply.guest.name)}`);
        state.guestToOpenAfterLoad = `list:${nameKey(reply.guest.name)}`;
        await load();
        openGuestWaitingForLoad();
        return;
      }
      const reply = await call('importGuests', {guests: [{name, side, group, phone, email}]});
      $('add-guest-dialog').close();
      if (replyToMove) await moveReplyTo(replyToMove, name);
      else toast(reply.added ? `${name} is on your list` : reply.updated ? `Saved the changes for ${name}` : `${name} was already up to date`);
      state.guestToOpenAfterLoad = `list:${nameKey(name)}`;
      await load();
      openGuestWaitingForLoad();
    } catch (error) {
      if (error.locked) { $('add-guest-dialog').close(); load(); return; }
      problem(`Couldn’t save: ${error.message}`);
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  }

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

  // ---------- live ----------

  const LIVE_FILTERS = {
    all: {label: 'Everything', test: () => true},
    opens: {label: 'Opens', test: event => OPEN_KINDS.includes(event.kind)},
    replies: {label: 'Replies', test: event => REPLY_KINDS.includes(event.kind)},
    sent: {label: 'Sent', test: event => event.kind === 'invited'}
  };

  function listText(words) {
    if (words.length < 2) return words.join('');
    return `${words.slice(0, -1).join(', ')} and ${words[words.length - 1]}`;
  }

  function eventWhat(event) {
    const coming = `coming, ${plural(event.partySize || 0, 'guest')}`;
    if (event.added && REPLY_KINDS.includes(event.kind)) {
      return `${addedLead(event.added, event.kind === 'changed' ? 'changed' : 'added')}: ${event.attending ? coming : 'can’t come'}`;
    }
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
      case 'invited': return invitedWhat(event);
      default: return String(event.kind || '');
    }
  }

  function invitedWhat(event) {
    if (event.failed) return 'Invitation email didn’t go';
    if (event.channel === 'Email') return 'Invitation sent by email';
    if (event.channel === 'SMS') return 'Invitation opened in Messages to send';
    if (event.channel === 'Call') return CALL_EVENT_WORDS[event.result] || 'Called';
    return 'Invitation opened in WhatsApp to send';
  }

  function eventDetail(event) {
    if (event.kind === 'invited') {
      if (event.failed) return event.detail || '';
      return [SIDE_NAMES[event.by] ? `by ${SIDE_NAMES[event.by]}` : '', event.note ? `“${event.note}”` : ''].filter(Boolean).join(' · ');
    }
    if (!REPLY_KINDS.includes(event.kind)) return '';
    return [event.added ? TOLD_ON_WORDS[event.added.toldOn] : '', event.givenName ? `as ${event.givenName}` : '', event.guests,
      event.note ? `“${event.note}”` : ''].filter(Boolean).join(' · ');
  }

  function eventTone(event) {
    if (REPLY_KINDS.includes(event.kind)) return event.attending ? 'yes' : 'no';
    if (event.kind === 'invited') return event.failed ? 'no' : event.channel === 'Call' && event.result !== 'Invited' ? 'step' : 'sent';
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

  const sameVisit = (a, b) => Boolean(a.visit) && a.visit === b.visit && nameKey(a.name) === nameKey(b.name)
    && OPEN_KINDS.includes(a.kind) && OPEN_KINDS.includes(b.kind) && localDayKey(a.at) === localDayKey(b.at);

  function groupByVisit(events) {
    const groups = [];
    events.forEach(event => {
      const last = groups[groups.length - 1];
      if (last && sameVisit(last[0], event)) last.push(event);
      else groups.push([event]);
    });
    return groups;
  }

  const FILM_DONE = {watched: 'watched the film', skipped: 'skipped the film', started: 'started the film'};

  function visitWhat(group) {
    if (group.length === 1) return eventWhat(group[0]);
    const opened = group.find(event => event.kind === 'opened');
    const film = group.find(event => event.kind === 'film');
    const pages = [...new Set(group.filter(event => event.kind === 'pages').flatMap(event => event.pages || []))].sort((a, b) => a - b);
    const pageNames = pages.map(page => PAGE_NAMES[page - 1]).filter(Boolean);
    const parts = [
      opened ? eventWhat(opened) : '',
      film ? FILM_DONE[film.film] || 'played the film' : '',
      pageNames.length === PAGE_NAMES.length ? `saw all ${PAGE_NAMES.length} pages`
        : pageNames.length > 1 ? `saw the ${listText(pageNames)} pages` : pageNames.length ? `saw the ${pageNames[0]} page` : '',
      group.some(event => event.kind === 'calendar') ? 'added the date to their calendar' : '',
      group.some(event => event.kind === 'map') ? 'opened the map' : ''
    ].filter(Boolean);
    if (!parts.length) return eventWhat(group[0]);
    const text = parts.join(' · ');
    return text[0].toUpperCase() + text.slice(1);
  }

  const groupTone = group => (group.some(event => event.kind === 'opened') ? 'open' : eventTone(group[0]));
  const groupDevice = group => (group.find(event => event.device) || {}).device || '';

  function guestNameButton(name, className) {
    const key = guestKeyFor(name);
    if (!key) return h('p', {class: className, text: linkTitle(name)});
    return h('p', {class: className}, h('button', {class: 'name-button', type: 'button', onclick: () => openGuest(key)}, linkTitle(name)));
  }

  function eventItem(group, continued) {
    const event = group[0];
    const fresh = group.some(isFresh);
    const detail = eventDetail(event);
    return h('li', {class: `event event--${groupTone(group)}${fresh ? ' is-new' : ''}${continued ? ' is-continued' : ''}`},
      h('time', {class: 'event-time', datetime: event.at, text: clockTime(event.at)}),
      h('span', {class: 'event-mark', 'aria-hidden': 'true'}),
      h('div', {class: 'event-body'},
        guestNameButton(event.name, 'event-name'),
        h('p', {class: 'event-what', text: visitWhat(group)}),
        detail ? h('p', {class: 'event-detail', text: detail}) : null,
        h('p', {class: 'event-meta'},
          !continued && state.side === 'all' && event.side !== 'unassigned' ? sideTag(event.side) : null,
          !continued && groupDevice(group) ? h('span', {text: groupDevice(group)}) : null,
          fresh && !continued ? h('span', {class: 'chip chip--alert', text: 'New'}) : null)));
  }

  const WHATS_NEW_ROWS = 3;

  function liveCard() {
    const latestPerGuest = new Map();
    groupByVisit(activity()).forEach(group => {
      const key = nameKey(group[0].name) || group[0].visit || group[0].at;
      if (!latestPerGuest.has(key)) latestPerGuest.set(key, group);
    });
    const groups = [...latestPerGuest.values()].slice(0, WHATS_NEW_ROWS);
    const openRow = group => {
      const key = guestKeyFor(group[0].name);
      if (key) openGuest(key);
      else { state.liveQuery = group[0].name; go('live'); }
    };
    return h('section', {class: 'card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label'}, h('span', {class: 'live-dot is-live', 'aria-hidden': 'true'}), ' What’s new')),
      groups.length ? h('ul', {class: 'mini-list'}, groups.map(group => h('li', {},
        h('button', {class: 'mini-row', type: 'button', onclick: () => openRow(group)},
          h('span', {class: `event-mark event--${groupTone(group)}`, 'aria-hidden': 'true'}),
          h('span', {class: 'grow'},
            h('span', {class: 'name', text: linkTitle(group[0].name)}),
            h('span', {class: 'when', text: `${visitWhat(group)} · ${ago(group[0].at)}`})),
          group.some(isFresh) ? h('span', {class: 'chip chip--alert', text: 'New'}) : null)))) :
        h('p', {class: 'fine', text: 'Opens and replies show up here within half a minute of happening.'}),
      h('button', {class: 'link-button', type: 'button', onclick: () => { state.liveQuery = ''; go('live'); }}, 'See analytics', icon('chevron')));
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
    groupByVisit(events).forEach(group => {
      const label = dayLabel(group[0].at);
      if (!days.length || days[days.length - 1].label !== label) days.push({label, groups: []});
      days[days.length - 1].groups.push(group);
    });
    liveList.replaceChildren(...days.map(day => h('section', {class: 'day'},
      h('h3', {class: 'day-label', text: day.label}),
      h('ol', {class: 'events'}, day.groups.map((group, index) => {
        const previous = day.groups[index - 1];
        const continued = Boolean(previous) && nameKey(previous[0].name) === nameKey(group[0].name) && Boolean(group[0].visit) && previous[0].visit === group[0].visit;
        return eventItem(group, continued);
      })))));
  }

  // ---------- live numbers and chart ----------

  const CHART_DAYS = 14;
  const ON_CARD_WINDOW_MS = 10 * 60 * 1000;
  const COUNT_UP_MS = 700;
  const GUEST_KINDS = [...OPEN_KINDS, ...REPLY_KINDS];
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Days are the phone's own calendar days: an ISO string sliced at 10 would file an 1 am open in India under yesterday.
  function localDayKey(value) {
    const date = value instanceof Date ? value : new Date(value || '');
    if (isNaN(date)) return '';
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
  const isToday = value => Boolean(value) && localDayKey(value) === localDayKey(new Date());
  const weekdayDate = date => date.toLocaleDateString('en-IN', {weekday: 'short', day: 'numeric', month: 'short'});

  function householdsOnCardNow() {
    const since = Date.now() - ON_CARD_WINDOW_MS;
    const households = new Set();
    activity().filter(event => GUEST_KINDS.includes(event.kind) && new Date(event.at).getTime() >= since)
      .forEach(event => households.add(nameKey(event.name) || event.visit || 'unnamed'));
    return households.size;
  }

  function fillOnCardNow(line) {
    const count = householdsOnCardNow();
    line.hidden = !count;
    line.replaceChildren(...(count ? [
      h('span', {class: 'live-dot is-live', 'aria-hidden': 'true'}),
      h('span', {}, h('b', {text: numberFormat.format(count)}), ' on the card right now'),
      h('span', {class: 'when', text: '· last 10 min'})] : []));
  }

  function refreshOnCardNow() {
    const line = $('on-card-now');
    if (line && state.data) fillOnCardNow(line);
  }

  function liveNumbers() {
    const list = invitations();
    const sum = totals();
    return {
      total: list.length,
      opened: list.filter(item => item.seen).length,
      openedToday: list.filter(item => item.seen && isToday(item.seen.firstAt)).length,
      replied: sum.replied,
      repliedToday: replies().filter(reply => reply.onList && isToday(reply.updatedAt)).length,
      guests: sum.guests,
      invited: sendCounts(list).invited,
      sentToday: list.filter(item => isToday(invitedAt(item))).length
    };
  }

  // The real number is in the hidden span at once; only the visible digits run up to it.
  function countUp(element, from, to) {
    const startedAt = performance.now();
    const step = now => {
      if (!element.isConnected) return;
      const progress = Math.min(1, (now - startedAt) / COUNT_UP_MS);
      const eased = 1 - (1 - progress) ** 3;
      element.textContent = numberFormat.format(Math.round(from + (to - from) * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function countingNumber(key, value) {
    const shown = state.liveShown[key];
    const start = shown == null ? 0 : shown;
    const animate = start !== value && !reduceMotion();
    const digits = h('span', {'aria-hidden': 'true', text: numberFormat.format(animate ? start : value)});
    if (animate) countUp(digits, start, value);
    state.liveShown[key] = value;
    return [digits, h('span', {class: 'sr-only', text: numberFormat.format(value)})];
  }

  function statTile(key, label, value, ...sub) {
    return h('div', {class: 'stat-tile'},
      h('p', {class: 'stat-label', text: label}),
      h('p', {class: 'stat-value'}, countingNumber(key, value)),
      h('p', {class: 'stat-sub'}, ...sub));
  }

  const todayChip = (count, words) => (count ? h('span', {class: 'chip chip--coming', text: words}) : null);

  function statTiles() {
    const numbers = liveNumbers();
    const ofList = numbers.total ? `of ${numberFormat.format(numbers.total)}` : 'none on your list yet';
    return h('div', {class: 'stat-tiles'},
      statTile('opened', 'Opened', numbers.opened, ofList, todayChip(numbers.openedToday, `+${numberFormat.format(numbers.openedToday)} today`)),
      statTile('replied', 'Replied', numbers.replied, ofList, todayChip(numbers.repliedToday, `+${numberFormat.format(numbers.repliedToday)} today`)),
      statTile('guests', 'Guests coming', numbers.guests, householdsLine(totals())),
      statTile('invited', 'Invited', numbers.invited, ofList, todayChip(numbers.sentToday, `${numberFormat.format(numbers.sentToday)} sent today`)));
  }

  function chartDays() {
    const today = new Date();
    const days = Array.from({length: CHART_DAYS}, (_, index) => {
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (CHART_DAYS - 1 - index));
      return {date, key: localDayKey(date), opened: 0, replied: 0};
    });
    const byKey = new Map(days.map(day => [day.key, day]));
    invitations().forEach(item => {
      const day = item.seen && byKey.get(localDayKey(item.seen.firstAt));
      if (day) day.opened++;
    });
    replies().filter(reply => reply.onList).forEach(reply => {
      const day = byKey.get(localDayKey(reply.updatedAt));
      if (day) day.replied++;
    });
    return days;
  }

  const dayWords = day => `${isToday(day.date) ? 'Today' : weekdayDate(day.date)} · ${numberFormat.format(day.opened)} opened · ${numberFormat.format(day.replied)} replied`;

  function offListLine() {
    const opens = openedElsewhere().length;
    const offListReplies = replies().filter(reply => !reply.onList).length;
    const parts = [opens ? plural(opens, 'open') : '', offListReplies ? plural(offListReplies, 'reply', 'replies') : ''].filter(Boolean);
    return parts.length ? h('p', {class: 'fine', text: `Not counted here: ${parts.join(' and ')} from links not on your list.`}) : null;
  }

  function dayChart() {
    const days = chartDays();
    const top = Math.max(0, ...days.map(day => day.opened + day.replied));
    const head = h('div', {class: 'card-head'}, h('p', {class: 'label', text: `Last ${CHART_DAYS} days`}));
    if (!top) {
      return h('section', {class: 'card'}, head,
        h('p', {class: 'chart-empty', text: 'Bars fill in as guests open their cards and reply.'}), offListLine());
    }
    const picked = days.find(day => day.key === state.chartDay) || null;
    const readout = h('p', {class: 'chart-readout', 'aria-live': 'polite'});
    const showDay = day => { readout.textContent = dayWords(day); };
    const settle = () => showDay(days.find(day => day.key === state.chartDay) || days[days.length - 1]);
    const columns = h('div', {class: `chart-days${picked ? ' has-pick' : ''}`});
    columns.replaceChildren(...days.map(day => {
      const total = day.opened + day.replied;
      const parts = [
        day.replied ? h('span', {class: 'part-replied', style: `flex:${day.replied} 1 0`}) : null,
        day.opened ? h('span', {class: 'part-opened', style: `flex:${day.opened} 1 0`}) : null
      ];
      return h('button', {
        class: 'chart-day', type: 'button', 'aria-label': dayWords(day), 'aria-pressed': String(day === picked),
        onpointerenter: () => showDay(day), onpointerleave: settle, onfocus: () => showDay(day), onblur: settle,
        onclick: event => {
          state.chartDay = state.chartDay === day.key ? '' : day.key;
          columns.classList.toggle('has-pick', Boolean(state.chartDay));
          columns.querySelectorAll('.chart-day').forEach(button => button.setAttribute('aria-pressed', String(button === event.currentTarget && Boolean(state.chartDay))));
          settle();
        }
      }, total ? h('span', {class: 'chart-bar', style: `height:${(total / top) * 100}%`}, ...parts) : null);
    }));
    settle();
    const totalOpened = days.reduce((sum, day) => sum + day.opened, 0);
    const totalReplied = days.reduce((sum, day) => sum + day.replied, 0);
    return h('section', {class: 'card'},
      head,
      h('ul', {class: 'chart-legend'},
        h('li', {}, h('i', {class: 'series-key series-key--opened', 'aria-hidden': 'true'}), 'Opened for the first time', h('b', {text: numberFormat.format(totalOpened)})),
        h('li', {}, h('i', {class: 'series-key series-key--replied', 'aria-hidden': 'true'}), 'Replied', h('b', {text: numberFormat.format(totalReplied)}))),
      h('div', {class: 'chart-plot', role: 'group', 'aria-label': `Opened and replied per day, last ${CHART_DAYS} days`},
        h('span', {class: 'chart-top', 'aria-hidden': 'true'}, h('span', {text: numberFormat.format(top)})),
        columns),
      h('div', {class: 'chart-axis', 'aria-hidden': 'true'},
        h('span', {text: shortDate(days[0].date)}), h('span', {text: shortDate(days[Math.floor(CHART_DAYS / 2)].date)}), h('span', {text: 'Today'})),
      readout,
      h('div', {class: 'sr-only'}, h('table', {},
        h('caption', {text: `Opened and replied per day, last ${CHART_DAYS} days`}),
        h('thead', {}, h('tr', {}, h('th', {text: 'Day'}), h('th', {text: 'Opened for the first time'}), h('th', {text: 'Replied'}))),
        h('tbody', {}, days.map(day => h('tr', {}, h('td', {text: weekdayDate(day.date)}), h('td', {text: day.opened}), h('td', {text: day.replied})))))),
      offListLine());
  }

  function renderLive() {
    const all = activity();
    const total = state.data.activityTotal || all.length;
    liveList = h('div', {class: 'timeline', 'aria-live': 'polite'});
    const onCardNow = h('p', {class: 'right-now', id: 'on-card-now', role: 'status'});
    fillOnCardNow(onCardNow);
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
        h('h2', {class: 'view-title', text: 'Analytics'}),
        h('p', {class: 'view-text', text: 'Every visit and every reply, newest first. Tap a name to see that guest. Updates itself every 30 seconds.'})),
      onCardNow,
      statTiles(),
      dayChart(),
      landingCard(invitations()),
      groupProgressCard(),
      catererCard(totals()),
      state.side === 'all' ? familyCard() : null,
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
    const guestRow = (name, side, phone, onList, seen, remindedAt, link, email = '', sent = null) => {
      const reply = replyByName.get(nameKey(name));
      const call = sent && sent.call;
      return [linkTitle(name), sideName(side), phone || '', email || '', sent ? sent.email || '' : '', sent ? sent.whatsapp || '' : '',
        sent ? sent.sms || '' : '', call ? call.at : '', call ? call.result : '', call ? call.note || '' : '', call ? sideName(call.by) : '',
        sent && sent.emailError ? sent.emailError : '', onList ? 'Yes' : 'No', yes(seen),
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
    const sentRow = (label, test) => [label, ...sides.map(side => data.invitations.filter(item => (side === 'all' || item.side === side) && test(item)).length)];

    return [
      {name: 'Summary', columns: [{header: 'What', width: 30}, ...sides.map(side => ({header: sideHeaders[side], type: 'number', width: 12}))], rows: [
        summaryRow('Invitations on your list', sum => sum.invitations),
        sentRow('Invitation emailed', item => item.sent && item.sent.email),
        sentRow('WhatsApp opened to send', item => item.sent && item.sent.whatsapp),
        sentRow('SMS opened to send', item => item.sent && item.sent.sms),
        sentRow('Invited on a call', item => lastCall(item) && lastCall(item).result === 'Invited'),
        sentRow('Calls to try again', item => lastCall(item) && lastCall(item).result !== 'Invited'),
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
        {header: 'Invitation', width: 30}, {header: 'Side', width: 11}, {header: 'Phone', width: 16}, {header: 'Email', width: 28},
        {header: 'Invitation emailed', type: 'date', width: 21}, {header: 'WhatsApp opened to send', type: 'date', width: 21},
        {header: 'SMS opened to send', type: 'date', width: 21}, {header: 'Last call', type: 'date', width: 21},
        {header: 'Call result', width: 12}, {header: 'Call note', width: 30}, {header: 'Called by', width: 11},
        {header: 'Email problem', width: 24}, {header: 'On invite list', width: 12},
        {header: 'Opened the card', width: 10}, {header: 'First opened', type: 'date', width: 21}, {header: 'Last opened', type: 'date', width: 21},
        {header: 'Visits', type: 'number', width: 8}, {header: 'Devices', width: 14}, {header: 'Opened envelope', width: 10},
        {header: 'Film', width: 10}, {header: 'Pages seen', width: 34}, {header: 'Added to calendar', width: 10}, {header: 'Opened map', width: 10},
        {header: 'Replied', width: 9}, {header: 'Coming', width: 9}, {header: 'Party size', type: 'number', width: 9},
        {header: 'Reminded at', type: 'date', width: 21}, {header: 'Personal link', width: 50}],
      rows: [...data.invitations.map(item => guestRow(item.name, item.side, item.phone, true, item.seen, item.remindedAt, item.link, item.email, item.sent)),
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
        {header: 'Times sent', type: 'number', width: 9}, {header: 'On invite list', width: 12}, {header: 'Added from the dashboard', width: 28}],
      rows: (data.replies || []).map(reply => [reply.updatedAt, reply.invitation, reply.name, sideName(reply.side), reply.attending ? 'Yes' : 'No',
        reply.partySize, reply.guestsText, ...data.meals.map(meal => reply.meals[meal] || 0), reply.note, reply.submissions, reply.onList ? 'Yes' : 'No',
        reply.added ? addedText(reply.added) : ''])},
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

  async function saveFile(bytes, name) {
    const file = new File([bytes], name, {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
    const phone = window.matchMedia('(pointer: coarse)').matches;
    if (phone && navigator.canShare && navigator.canShare({files: [file]})) {
      try {
        await navigator.share({files: [file], title: name});
        return 'shared';
      } catch (error) {
        if (error.name === 'AbortError') return '';
      }
    }
    const url = URL.createObjectURL(file);
    const link = h('a', {href: url, download: name, style: 'display:none'});
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    toast(`Saved ${name}`);
    return 'saved';
  }

  async function saveExport() {
    if (!state.exportData) return;
    if (await saveFile(state.exportData, exportFileName())) $('export-dialog').close();
  }

  // ---------- sending the invitations ----------

  const sentBy = (invitation, channel) => Boolean(invitation.sent && invitation.sent[channel]);
  const sender = (invitation, channel) => (invitation.sent && invitation.sent.by && invitation.sent.by[channel]) || '';
  const senderGroup = (invitation, channel) => (invitation.sent && invitation.sent.from && invitation.sent.from[channel]) || '';
  const senderName = (invitation, channel) => senderGroup(invitation, channel) || SIDE_NAMES[sender(invitation, channel)] || '';
  const fromName = name => (name ? ` by ${name}` : '');
  const phoneGroup = () => ((GROUPS[state.phoneOwner] || []).includes(state.phoneGroup) ? state.phoneGroup : '');
  const phoneSender = () => [state.phoneOwner, phoneGroup()].filter(Boolean).join(' · ');
  const scopeOf = (side, group) => `${side}|${group}`;
  const ownScope = () => (phoneGroup() ? scopeOf(state.phoneOwner, phoneGroup()) : '');
  const sendScope = () => {
    const scope = state.sendScope === 'all' ? '' : state.sendScope || ownScope();
    return state.side === 'all' || scope.startsWith(`${state.side}|`) ? scope : '';
  };
  const inScope = scope => item => scopeOf(item.side, item.group || '') === scope;
  const sendList = () => (sendScope() ? state.data.invitations.filter(inScope(sendScope())) : invitations());
  const scopeTitle = scope => {
    const [side, group] = scope.split('|');
    if (!group) return `${SIDE_NAMES[side]}’s side, no group`;
    return group === SIDE_NAMES[side] ? `${group}’s guests` : `${SIDE_NAMES[side]}’s side · ${group}`;
  };

  function groupScopes(sides) {
    return sides.flatMap(side => [...GROUPS[side], ''].map(group => {
      const scope = scopeOf(side, group);
      const list = state.data.invitations.filter(inScope(scope));
      return {scope, side, group, total: list.length, done: list.filter(item => invitedAt(item)).length};
    })).filter(entry => entry.total);
  }

  function showScope(scope) {
    Object.assign(state, {sendScope: scope, whatsappAll: false, smsAll: false, callsAll: false});
    if (state.view === 'send') renderKeepingPlace();
    else go('send');
  }

  const stepLabel = label => (sendScope() ? label.replace(/^\d · /, '') : label);

  const progressBar = (done, total) => h('span', {class: 'progress', 'aria-hidden': 'true'}, h('i', {style: `width:${total ? Math.round(done / total * 100) : 0}%`}));

  function scopeCard(count) {
    const scope = sendScope();
    const others = groupScopes(state.side === 'all' ? SENDERS : [state.side]);
    if (!scope && !others.some(entry => entry.group)) return null;
    return h('section', {class: 'card scope-card'},
      h('h3', {class: 'scope-title', text: scope ? scopeTitle(scope) : 'Everyone on this screen'}),
      h('p', {class: 'fine', text: `${numberFormat.format(count.invited)} of ${numberFormat.format(count.total)} invited`}),
      progressBar(count.invited, count.total),
      h('details', {class: 'scope-others'}, h('summary', {text: 'Show another group'}),
        h('div', {class: 'groups'},
          h('button', {class: 'filter', type: 'button', 'aria-pressed': String(!scope), onclick: () => showScope('all')}, 'Everyone'),
          others.map(entry => h('button', {class: 'filter', type: 'button', 'aria-pressed': String(entry.scope === scope), onclick: () => showScope(entry.scope)},
            scopeTitle(entry.scope), h('b', {text: `${entry.done}/${entry.total}`}))))));
  }

  function groupProgressCard() {
    const entries = groupScopes(state.side === 'all' ? SENDERS : [state.side]);
    if (!entries.some(entry => entry.group)) return null;
    return h('section', {class: 'card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: 'Invites by group'})),
      entries.map(entry => h('button', {class: 'group-progress', type: 'button', onclick: () => showScope(entry.scope)},
        h('span', {class: 'group-progress-line'},
          h('span', {}, h('i', {class: `dot dot--${entry.side}`}), ` ${scopeTitle(entry.scope)}`),
          h('b', {text: `${numberFormat.format(entry.done)} of ${numberFormat.format(entry.total)}`})),
        progressBar(entry.done, entry.total))));
  }
  const byWhom = side => (SIDE_NAMES[side] ? ` by ${SIDE_NAMES[side]}` : '');
  const lastCall = invitation => (invitation.sent && invitation.sent.call) || null;
  const answeredCallAt = invitation => (lastCall(invitation) && lastCall(invitation).result === 'Invited' ? lastCall(invitation).at : '');

  function invitedAt(invitation) {
    if (!invitation.sent) return '';
    return [invitation.sent.email, invitation.sent.whatsapp, invitation.sent.sms, answeredCallAt(invitation)].filter(Boolean).sort().pop() || '';
  }
  const coupleFor = side => SIGNATURE_BY_SIDE[side] || SIGNATURE_BY_SIDE.unassigned;

  function normalPhone(value) {
    const text = String(value == null ? '' : value).trim().replace(/^'/, '');
    if (!text) return '';
    const international = /^(\+|00)/.test(text);
    let digits = text.replace(/\D/g, '');
    if (text.startsWith('00')) digits = digits.slice(2);
    if (!international && digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    if (!international && digits.length === 10) digits = `91${digits}`;
    if (digits.length < 8 || digits.length > 15) return '';
    return digits.length === 12 && digits.startsWith('91') ? `+91 ${digits.slice(2, 7)} ${digits.slice(7)}` : `+${digits}`;
  }

  function normalEmail(value) {
    const text = String(value == null ? '' : value).trim().toLowerCase();
    return /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(text) ? text : '';
  }

  function sideFromText(value) {
    const text = String(value == null ? '' : value).trim().toLowerCase();
    if (/^(ruzbeh|groom|boy)\b/.test(text)) return 'ruzbeh';
    if (/^(rukhshana|rukshana|bride|girl)\b/.test(text)) return 'rukhshana';
    return '';
  }

  const SIGN_OFFS = {
    ruzbeh: {byGroup: {Zenia: 'Zenia', Ruzbeh: 'Ruzbeh & Rukhshana'}, otherwise: 'Aban and Soli'},
    rukhshana: {
      byGroup: {Xerxes: 'Xerxes', Rukhshana: 'Rukhshana & Ruzbeh', Jamshed: 'Jamshed & Meherzin', Meherzin: 'Meherzin & Jamshed'},
      otherwise: 'Naazlina and Zarir'
    }
  };
  const inviteSignOff = invitation => {
    const [side, group] = phoneGroup() ? [state.phoneOwner, phoneGroup()] : [invitation.side, invitation.group];
    const signOffs = SIGN_OFFS[side] || SIGN_OFFS.rukhshana;
    return signOffs.byGroup[group] || signOffs.otherwise;
  };

  function inviteText(invitation) {
    return [
      'We are delighted to invite you to celebrate the wedding of Rukhshana and Ruzbeh. \u{1F339}',
      'The wedding invite is attached with all the details.',
      'Your blessings and presence at the wedding will make this occasion truly special for us. \u{1F377}',
      `Love,\n${inviteSignOff(invitation)} \u{1F642}`,
      invitation.link
    ].join('\n\n');
  }

  // One emoji or curly quote switches a whole SMS to Unicode (70 characters a part, not 153); plain and short it goes as two parts.
  function smsText(invitation) {
    const couple = coupleFor(invitation.side);
    return [
      `Dear ${greetingName(invitation)},`,
      `With joy, we invite you to our wedding on ${SMS_WHEN} at ${WEDDING_VENUE}.`,
      `Your invitation and RSVP: ${invitation.link}`,
      `With love, ${couple}`
    ].join('\n').replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
  }

  const smsHref = invitation => `sms:+${whatsappNumber(invitation.phone)}?&body=${encodeURIComponent(smsText(invitation))}`;
  const telHref = invitation => `tel:+${whatsappNumber(invitation.phone)}`;

  function sendCounts(list) {
    const withEmail = list.filter(item => item.email);
    const withPhone = list.filter(item => whatsappNumber(item.phone));
    return {
      total: list.length,
      withEmail: withEmail.length,
      emailed: withEmail.filter(item => sentBy(item, 'email')).length,
      withPhone: withPhone.length,
      whatsapped: withPhone.filter(item => sentBy(item, 'whatsapp')).length,
      texted: withPhone.filter(item => sentBy(item, 'sms')).length,
      called: withPhone.filter(answeredCallAt).length,
      invited: list.filter(item => invitedAt(item)).length,
      unreachable: list.filter(item => !item.email && !whatsappNumber(item.phone)).length
    };
  }

  function renderSend() {
    const list = sendList();
    const count = sendCounts(list);
    if (state.emailQuota === null && !state.quotaLoading && !state.emailProblem && count.withEmail) fetchEmailQuota();
    return h('div', {class: 'view send-view'},
      h('div', {class: 'view-head'},
        h('h2', {class: 'view-title', text: 'Send invitations'}),
        h('p', {class: 'view-text', text: state.side === 'all'
          ? 'Add your guests, then send by email, WhatsApp, SMS or a call. Every invitation sent is written to the Sent tab of the sheet.'
          : 'Sending here goes only to the invitations on this side.'})),
      phoneOwnerCard(),
      scopeCard(count),
      sendScope() ? null : guestListCard(count),
      sendScope() ? whatsappCard(list, count) : null,
      count.total ? emailCard(list, count) : null,
      !sendScope() && count.total ? whatsappCard(list, count) : null,
      count.total ? smsCard(list, count) : null,
      count.total ? callsCard(list, count) : null,
      sendScope() ? guestListCard(sendCounts(invitations())) : null,
      count.unreachable ? h('p', {class: 'fine send-note', text: `${plural(count.unreachable, 'invitation')} ${count.unreachable === 1 ? 'has' : 'have'} no phone or email yet. Add them to your file and upload it again.`}) : null);
  }

  function guestListCard(count) {
    const picker = h('input', {type: 'file', hidden: true, accept: '.xlsx,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      onchange: event => {
        const file = event.target.files[0];
        event.target.value = '';
        if (file) openUpload(file);
      }});
    return h('section', {class: 'card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: stepLabel('1 · Guest list')})),
      count.total
        ? h('p', {class: 'big'}, h('span', {class: 'big-number', text: numberFormat.format(count.total)}), h('span', {class: 'big-unit', text: count.total === 1 ? 'invitation' : 'invitations'}))
        : h('p', {class: 'send-lead', text: 'One row per invitation in Excel: the name as printed on the card, the side, a WhatsApp number and an email.'}),
      count.total ? h('p', {class: 'fine', text: `${numberFormat.format(count.withPhone)} with a WhatsApp number · ${numberFormat.format(count.withEmail)} with an email`}) : null,
      h('div', {class: 'send-actions'},
        h('button', {class: 'button button--small', type: 'button', onclick: () => openAddGuest()}, icon('plus'), 'Add one guest'),
        h('button', {class: `button button--small${count.total ? '' : ' button--primary'}`, type: 'button', onclick: () => picker.click()},
          icon('upload'), count.total ? 'Upload more' : 'Upload Excel or CSV'),
        h('button', {class: 'button button--small', type: 'button', onclick: downloadTemplate}, icon('download'), 'Get the template')),
      h('p', {class: 'fine', text: 'Uploading again adds new names and fills in blanks. It never removes anyone or wipes a number.'}),
      picker);
  }

  function emailProblemText(error) {
    const message = String(error && error.message || error);
    if (/permission|authori[sz]/i.test(message)) return 'Email isn’t switched on yet. In the Apps Script editor, run allowEmail once and press Allow.';
    return `Couldn’t reach Gmail: ${message}`;
  }

  async function fetchEmailQuota() {
    state.quotaLoading = true;
    try {
      state.emailQuota = (await call('emailQuota')).quota;
      state.emailProblem = '';
    } catch (error) {
      if (error.locked) { load(); return; }
      state.emailProblem = emailProblemText(error);
    } finally {
      state.quotaLoading = false;
      if (state.view === 'send') renderKeepingPlace();
    }
  }

  function emailCard(list, count) {
    const pending = list.filter(item => item.email && !sentBy(item, 'email'));
    const failed = pending.filter(item => item.sent && item.sent.emailError);
    const quota = state.emailQuota;
    const canSend = quota === null ? pending.length : Math.min(pending.length, quota);
    const quotaText = state.emailProblem
      || (quota === null ? (count.withEmail ? 'Checking how many emails Gmail allows today…' : '')
        : pending.length > quota ? `Gmail lets you send ${numberFormat.format(quota)} more today. Press again tomorrow for the rest.`
          : `Gmail lets you send ${numberFormat.format(quota)} more today.`);
    const testAddress = h('input', {type: 'email', value: stored('testEmail'), placeholder: 'you@example.com', 'aria-label': 'Your email address', autocomplete: 'email'});
    const testButton = h('button', {class: 'button button--small', type: 'submit'}, 'Send test');
    return h('section', {class: 'card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: stepLabel('2 · Email')})),
      h('p', {class: 'big'}, h('span', {class: 'big-number', text: numberFormat.format(count.emailed)}),
        h('span', {class: 'big-unit', text: `of ${numberFormat.format(count.withEmail)} sent`})),
      h('p', {class: 'fine', text: !count.withEmail ? 'No email addresses on the list yet.'
        : pending.length ? `${plural(pending.length, 'invitation')} still to email. Each gets the card picture and their own link, from your Gmail.`
          : 'Everyone with an email has theirs.'}),
      quotaText ? h('p', {class: `fine${state.emailProblem ? ' send-problem' : ''}`, text: quotaText}) : null,
      failed.length ? h('ul', {class: 'send-failed'},
        h('li', {text: `${failed.length === 1 ? 'This one' : 'These'} didn’t go. Correct the address in your file and upload it again:`}),
        failed.map(item => h('li', {}, h('b', {text: item.name}), ` · ${item.sent.emailError}`))) : null,
      state.sending ? h('p', {class: 'send-progress', role: 'status', text: `Sending… ${numberFormat.format(state.sending.done)} of ${numberFormat.format(state.sending.total)}`}) : null,
      h('div', {class: 'send-actions'},
        h('button', {class: 'button button--primary button--small', type: 'button', disabled: !canSend || Boolean(state.sending) || Boolean(state.emailProblem),
          onclick: () => sendEmails(pending, canSend)}, icon('mail'), canSend ? `Email ${plural(canSend, 'invitation')}` : 'Nothing to send'),
        count.withEmail ? h('button', {class: 'button button--small', type: 'button', 'aria-expanded': String(state.testEmailOpen),
          onclick: () => { state.testEmailOpen = !state.testEmailOpen; renderKeepingPlace(); }}, 'Send me a test') : null),
      state.testEmailOpen ? h('form', {class: 'send-test', onsubmit: event => {
        event.preventDefault();
        sendTestEmail(testAddress.value.trim(), testButton);
      }}, testAddress, testButton) : null);
  }

  async function sendEmails(pending, total, only = state.side === 'all' && !(state.view === 'send' && sendScope()) ? undefined : pending.map(item => item.name)) {
    if (!total || state.sending) return;
    const whose = state.view === 'send' && sendScope() ? ` for ${scopeTitle(sendScope())}` : state.side === 'all' ? '' : ` on ${SIDE_LABELS[state.side]}`;
    if (!confirm(`Send ${plural(total, 'invitation')}${whose} by email now? Emails can’t be taken back.`)) return;
    state.sending = {done: 0, total};
    renderKeepingPlace();
    let failed = 0;
    try {
      for (;;) {
        const reply = await call('sendEmails', {only, by: phoneSender()});
        state.sending.done += reply.sent;
        failed += reply.failed.length;
        state.emailQuota = reply.quota;
        renderKeepingPlace();
        if (!reply.sent || !reply.left || !reply.quota || state.sending.done >= total) break;
      }
      const done = state.sending.done;
      toast(failed ? `Emailed ${plural(done, 'invitation')}. ${failed} didn’t go, see the list.` : `Emailed ${plural(done, 'invitation')}`);
    } catch (error) {
      if (!error.locked) toast(emailProblemText(error));
    } finally {
      state.sending = null;
      load();
    }
  }

  async function sendTestEmail(address, button) {
    if (!normalEmail(address)) { toast('That email address looks wrong'); return; }
    button.disabled = true;
    try {
      const reply = await call('testEmail', {to: address});
      remember('testEmail', address);
      state.emailQuota = reply.quota;
      state.testEmailOpen = false;
      toast(`Test sent to ${address}. Check your inbox.`);
      renderKeepingPlace();
    } catch (error) {
      if (error.locked) load();
      else toast(emailProblemText(error));
    } finally {
      button.disabled = false;
    }
  }

  function whatsappCard(list, count) {
    const reachable = list.filter(item => whatsappNumber(item.phone));
    const pending = reachable.filter(item => !sentBy(item, 'whatsapp'));
    const done = reachable.filter(item => sentBy(item, 'whatsapp'))
      .sort((a, b) => String(b.sent.whatsapp).localeCompare(String(a.sent.whatsapp)));
    const shown = state.whatsappAll ? pending : pending.slice(0, 6);
    return h('section', {class: 'card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: stepLabel('3 · WhatsApp')})),
      h('p', {class: 'big'}, h('span', {class: 'big-number', text: numberFormat.format(count.whatsapped)}),
        h('span', {class: 'big-unit', text: `of ${numberFormat.format(count.withPhone)} done`})),
      h('p', {class: 'fine', text: !count.withPhone ? 'No WhatsApp numbers on the list yet.'
        : 'Each tap opens their chat with the invitation and their own link typed in. Press send, then come back for the next one.'}),
      pending.length ? h('details', {class: 'send-preview'}, h('summary', {text: 'See the message'}),
        h('p', {class: 'send-message', text: inviteText(pending[0])})) : null,
      pending.length > 1 ? h('div', {class: 'send-actions'}, h('button', {class: 'button button--whatsapp', type: 'button',
        onclick: () => openQueue(pending, 'invite')}, icon('chat'), `Send all ${numberFormat.format(pending.length)}, one after another`)) : null,
      pending.length ? h('ul', {class: 'send-list'}, shown.map(item => whatsappRow(item, false))) : null,
      pending.length > shown.length ? h('button', {class: 'link-button', type: 'button',
        onclick: () => { state.whatsappAll = true; renderKeepingPlace(); }}, `Show all ${numberFormat.format(pending.length)}`) : null,
      !pending.length && count.withPhone ? h('p', {class: 'fine', text: 'Everyone with a WhatsApp number is done.'}) : null,
      done.length ? h('details', {class: 'send-done'}, h('summary', {text: `Sent (${numberFormat.format(done.length)}) · send again`}),
        h('ul', {class: 'send-list'}, done.map(item => whatsappRow(item, true)))) : null);
  }

  function whatsappRow(invitation, again) {
    const number = whatsappNumber(invitation.phone);
    const sideLabel = state.side === 'all' ? SIDE_NAMES[invitation.side] : '';
    const meta = again ? [senderName(invitation, 'whatsapp') ? `Opened in WhatsApp${fromName(senderName(invitation, 'whatsapp'))} · ${ago(invitation.sent.whatsapp)}` : `Opened in WhatsApp ${ago(invitation.sent.whatsapp)}`]
      : [sideLabel ? `${sideLabel} · ` : '', h('span', {class: 'phone', text: invitation.phone})];
    return h('li', {class: 'send-row'},
      h('span', {class: 'grow'}, h('span', {class: 'name', text: invitation.name}), h('span', {class: 'when'}, ...meta)),
      h('a', {class: `button button--small${again ? '' : ' button--whatsapp'}`, href: whatsappChatUrl(number, inviteText(invitation)),
        target: '_blank', rel: 'noopener', onclick: openWhatsApp(number, inviteText(invitation), () => markWhatsAppSent(invitation))}, icon('chat'), again ? 'Resend' : 'Send'),
      again ? notSentButton(invitation, 'WhatsApp') : null);
  }

  // The list re-draws a moment after the tap, so WhatsApp opens first and the next guest is on top on the way back.
  function markWhatsAppSent(invitation) {
    askIfSent(invitation, 'WhatsApp', () => noteWhatsAppSent(invitation));
  }

  function noteWhatsAppSent(invitation) {
    notePhoneSend(invitation, 'markWhatsApp', sent => ({...sent, whatsapp: new Date().toISOString(), by: {...sent.by, whatsapp: state.phoneOwner}}));
  }

  // A wa.me link without a number lets WhatsApp ask which contact, so the send is noted without one.
  function markWhatsAppSentToAnotherNumber(invitation) {
    askIfSent(invitation, 'WhatsApp', () => notePhoneSend(invitation, 'markWhatsApp',
      sent => ({...sent, whatsapp: new Date().toISOString(), by: {...sent.by, whatsapp: state.phoneOwner}}), {phone: ''}));
  }

  function notePhoneSend(invitation, action, change, extra = {}, redrawAfterMs = 700) {
    const previous = invitation.sent;
    invitation.sent = change({email: '', whatsapp: '', sms: '', emailError: '', call: null, ...(previous || {}), by: {...((previous && previous.by) || {})}});
    const channel = action.replace('mark', '').toLowerCase();
    invitation.sent.from = {...((previous && previous.from) || {}), [channel]: phoneGroup()};
    setTimeout(renderKeepingPlace, redrawAfterMs);
    state.writesInFlight++;
    call(action, {invitation: invitation.name, phone: invitation.phone, by: phoneSender(), ...extra}).catch(error => {
      invitation.sent = previous;
      renderKeepingPlace();
      if (error.locked) load();
      else toast('Couldn’t note that in the sheet');
    }).finally(() => {
      state.writesInFlight--;
      state.lastWriteAt = Date.now();
      if (!state.writesInFlight) load({quiet: true});
    });
  }

  // ---------- whose phone ----------

  function phoneOwnerCard() {
    if (state.choosingPhoneSide) return phoneGroupCard(state.choosingPhoneSide);
    if (state.phoneOwner && !state.phoneGroup) return phoneGroupCard(state.phoneOwner);
    if (state.phoneOwner) {
      const who = phoneGroup() && phoneGroup() !== SIDE_NAMES[state.phoneOwner]
        ? `${SIDE_NAMES[state.phoneOwner]}’s side · ${phoneGroup()}` : `${SIDE_NAMES[state.phoneOwner]}`;
      return h('p', {class: 'fine owner-line'}, `This phone: ${who} · `,
        h('button', {class: 'link-button', type: 'button', onclick: () => choosePhoneOwner('')}, 'Change'));
    }
    return h('section', {class: 'card owner-card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: 'Whose phone is this?'})),
      h('p', {class: 'fine', text: 'Texts and calls go out from this phone’s number. Each one is noted with who sent it, so you two never call the same person twice.'}),
      h('div', {class: 'send-actions'}, SENDERS.map(side => h('button', {class: 'button', type: 'button', onclick: () => { state.choosingPhoneSide = side; renderKeepingPlace(); }},
        h('i', {class: `dot dot--${side}`}), SIDE_NAMES[side]))));
  }

  function phoneGroupCard(side) {
    return h('section', {class: 'card owner-card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: `${SIDE_NAMES[side]}’s side: whose phone?`})),
      h('p', {class: 'fine', text: 'This phone then opens on that group’s guests. You can still open other groups.'}),
      h('div', {class: 'groups'},
        GROUPS[side].map(group => h('button', {class: 'filter', type: 'button', onclick: () => choosePhoneOwner(side, group)}, group)),
        h('button', {class: 'filter', type: 'button', onclick: () => choosePhoneOwner(side, 'all')}, 'Show all guests')),
      h('button', {class: 'link-button', type: 'button', onclick: () => choosePhoneOwner('')}, 'Back'));
  }

  // Choosing the phone no longer narrows the lists to that side: a side picked for you hid the other family's guests.
  function choosePhoneOwner(side, group = '') {
    Object.assign(state, {phoneOwner: side, phoneGroup: group, choosingPhoneSide: '', sendScope: '', whatsappAll: false});
    if (side) remember('phoneOwner', side);
    else forget('phoneOwner');
    if (group) remember('phoneGroup', group);
    else forget('phoneGroup');
    renderKeepingPlace();
  }

  // ---------- SMS ----------

  function smsCard(list, count) {
    const reachable = list.filter(item => whatsappNumber(item.phone));
    const pending = reachable.filter(item => !sentBy(item, 'sms'));
    const done = reachable.filter(item => sentBy(item, 'sms')).sort((a, b) => String(b.sent.sms).localeCompare(String(a.sent.sms)));
    const shown = state.smsAll ? pending : pending.slice(0, 6);
    return h('section', {class: 'card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: stepLabel('4 · SMS')})),
      h('p', {class: 'big'}, h('span', {class: 'big-number', text: numberFormat.format(count.texted)}),
        h('span', {class: 'big-unit', text: `of ${numberFormat.format(count.withPhone)} done`})),
      h('p', {class: 'fine', text: !count.withPhone ? 'No phone numbers on the list yet.'
        : 'For guests without WhatsApp. Each tap opens Messages with a short invitation and their link typed in, sent from this phone’s number. Press send there.'}),
      pending.length ? h('details', {class: 'send-preview'}, h('summary', {text: 'See the message'}),
        h('p', {class: 'send-message', text: smsText(pending[0])})) : null,
      pending.length ? h('ul', {class: 'send-list'}, shown.map(item => smsRow(item, false))) : null,
      pending.length > shown.length ? h('button', {class: 'link-button', type: 'button',
        onclick: () => { state.smsAll = true; renderKeepingPlace(); }}, `Show all ${numberFormat.format(pending.length)}`) : null,
      !pending.length && count.withPhone ? h('p', {class: 'fine', text: 'Everyone with a phone number has had a text.'}) : null,
      done.length ? h('details', {class: 'send-done'}, h('summary', {text: `Sent (${numberFormat.format(done.length)}) · send again`}),
        h('ul', {class: 'send-list'}, done.map(item => smsRow(item, true)))) : null,
      count.withPhone ? h('p', {class: 'fine', text: 'Most Indian plans allow 100 texts a day, and each invitation counts as 2. Use your phone for this; a computer may not open Messages.'}) : null);
  }

  function smsRow(invitation, again) {
    const sideLabel = state.side === 'all' ? SIDE_NAMES[invitation.side] : '';
    const meta = again ? [`Opened in Messages${fromName(senderName(invitation, 'sms'))} · ${ago(invitation.sent.sms)}`]
      : [sideLabel ? `${sideLabel} · ` : '', h('span', {class: 'phone', text: invitation.phone}),
        sentBy(invitation, 'whatsapp') ? h('span', {class: 'send-tag', text: 'Sent on WhatsApp'}) : null];
    return h('li', {class: 'send-row'},
      h('span', {class: 'grow'}, h('span', {class: 'name', text: invitation.name}), h('span', {class: 'when'}, ...meta)),
      h('a', {class: `button button--small${again ? '' : ' button--primary'}`, href: smsHref(invitation),
        onclick: () => markSmsSent(invitation)}, icon('sms'), again ? 'Resend' : 'Text'),
      again ? notSentButton(invitation, 'SMS') : null);
  }

  function markSmsSent(invitation) {
    askIfSent(invitation, 'Messages', () => notePhoneSend(invitation, 'markSms',
      sent => ({...sent, sms: new Date().toISOString(), by: {...sent.by, sms: state.phoneOwner}})));
  }

  // ---------- calls ----------

  function callsCard(list, count) {
    const reachable = list.filter(item => whatsappNumber(item.phone));
    const neverCalled = reachable.filter(item => !lastCall(item));
    const tryAgain = reachable.filter(item => lastCall(item) && lastCall(item).result !== 'Invited')
      .sort((a, b) => String(a.sent.call.at).localeCompare(String(b.sent.call.at)));
    const invited = reachable.filter(answeredCallAt).sort((a, b) => String(b.sent.call.at).localeCompare(String(a.sent.call.at)));
    const pending = [...neverCalled, ...tryAgain];
    const shown = state.callsAll ? pending : pending.slice(0, 6);
    return h('section', {class: 'card'},
      h('div', {class: 'card-head'}, h('p', {class: 'label', text: stepLabel('5 · Calls')})),
      h('p', {class: 'big'}, h('span', {class: 'big-number', text: numberFormat.format(count.called)}),
        h('span', {class: 'big-unit', text: `of ${numberFormat.format(count.withPhone)} invited`})),
      h('p', {class: 'fine', text: !count.withPhone ? 'No phone numbers on the list yet.'
        : 'Call opens your phone’s dialer. When you come back here, say how it went. Log is for a call made from another phone.'}),
      pending.length ? h('ul', {class: 'send-list'}, shown.map(item => callRow(item, false))) : null,
      pending.length > shown.length ? h('button', {class: 'link-button', type: 'button',
        onclick: () => { state.callsAll = true; renderKeepingPlace(); }}, `Show all ${numberFormat.format(pending.length)}`) : null,
      !pending.length && count.withPhone ? h('p', {class: 'fine', text: 'Everyone with a phone number has been invited on a call.'}) : null,
      invited.length ? h('details', {class: 'send-done'}, h('summary', {text: `Invited (${numberFormat.format(invited.length)})`}),
        h('ul', {class: 'send-list'}, invited.map(item => callRow(item, true)))) : null,
      count.withPhone ? h('p', {class: 'fine', text: 'Use your phone for this; a computer may not be able to call.'}) : null);
  }

  function callRow(invitation, invited) {
    const call = lastCall(invitation);
    const sideLabel = state.side === 'all' ? SIDE_NAMES[invitation.side] : '';
    const meta = call
      ? [`${CALL_ROW_LEADS[call.result] || ''}${CALL_ROW_LEADS[call.result] ? 'called' : 'Called'}${fromName(senderName(invitation, 'call'))} · ${ago(call.at)}`,
        call.note ? h('span', {class: 'call-note', text: `“${call.note}”`}) : null]
      : [sideLabel ? `${sideLabel} · ` : '', h('span', {class: 'phone', text: invitation.phone})];
    return h('li', {class: 'send-row'},
      h('span', {class: 'grow'}, h('span', {class: 'name', text: invitation.name}), h('span', {class: 'when'}, ...meta)),
      h('a', {class: `button button--small${invited ? '' : ' button--primary'}`, href: telHref(invitation),
        onclick: () => startCall(invitation)}, icon('phone'), 'Call'),
      invited ? null : h('button', {class: 'button button--small', type: 'button', onclick: () => openCallDialog(invitation)}, 'Log'));
  }

  function startCall(invitation) {
    state.calling = {name: invitation.name, at: Date.now(), left: false};
    remember('calling', JSON.stringify(state.calling));
  }

  function forgetCall() {
    state.calling = null;
    forget('calling');
  }

  function findInvitation(name) {
    return state.data ? state.data.invitations.find(item => nameKey(item.name) === nameKey(name)) || null : null;
  }

  // The dialer hides this page right after a Call tap; a call cancelled at the phone's own prompt never does, so it is dropped.
  function noteCallerLeft() {
    if (!state.calling || state.calling.left) return;
    if (Date.now() - state.calling.at > DIALER_OPENS_WITHIN_MS) { forgetCall(); return; }
    state.calling.left = true;
    remember('calling', JSON.stringify(state.calling));
  }

  function askHowCallWent() {
    const calling = state.calling;
    if (!calling || !calling.left) return;
    forgetCall();
    const invitation = Date.now() - calling.at < CALL_ASK_WITHIN_MS ? findInvitation(calling.name) : null;
    if (invitation) openCallDialog(invitation);
  }

  function openCallDialog(invitation) {
    $('call-form').reset();
    $('call-error').hidden = true;
    state.callFor = invitation.name;
    $('call-who').textContent = `${invitation.name} · ${invitation.phone}`;
    if (!$('call-dialog').open) $('call-dialog').showModal();
  }

  function saveCall(event) {
    event.preventDefault();
    const form = $('call-form');
    const result = form.elements.result.value;
    if (!CALL_RESULTS.includes(result)) {
      $('call-error').textContent = 'Pick how it went.';
      $('call-error').hidden = false;
      return;
    }
    const note = form.elements.note.value.trim().slice(0, 200);
    const invitation = findInvitation(state.callFor);
    $('call-dialog').close();
    if (!invitation) { toast('That invitation is no longer on the list'); return; }
    notePhoneSend(invitation, 'markCall', sent => ({...sent, call: {at: new Date().toISOString(), result, note, by: state.phoneOwner}}), {result, note}, 0);
    if (result === 'Invited') toast(`${invitation.name}: invited`);
  }

  function downloadTemplate() {
    if (!window.WeddingXlsx) { toast('The Excel maker didn’t load. Refresh and try again.'); return; }
    saveFile(WeddingXlsx.workbook([
      {name: 'Guests', columns: [
        {header: 'Invitation name (as printed)', width: 34, type: 'text'}, {header: 'Side (ruzbeh / rukhshana)', width: 24, type: 'text'},
        {header: 'Phone', width: 20, type: 'text'}, {header: 'Email', width: 32, type: 'text'}], rows: []},
      {name: 'How to fill', columns: [{header: 'How to fill the guest list', width: 110, type: 'text'}], rows: [
        ['One row per invitation, with the name exactly as it should appear on the card, like The Mehta Family or Meher & Rustom Irani.'],
        ['Side: ruzbeh or rukhshana. It decides whose family wording the card shows.'],
        ['Phone: the WhatsApp number. Indian numbers can be written as 98200 00001. Others need the country code, like +44 7700 900123.'],
        ['Email: leave it blank if this invitation goes on WhatsApp only.'],
        ['Then on the dashboard: Send invitations, Upload Excel or CSV.']]}
    ]), 'Wedding-guest-list.xlsx');
  }

  const COLUMN_TESTS = {
    email: [/e-?mail/i],
    side: [/\bside\b|whose|bride|groom/i],
    phone: [/phone|mobile|whats ?app|\bcell\b/i, /contact|number/i],
    name: [/invitation|invite/i, /name|guest|family|household/i]
  };

  function guestsFromTable(rows) {
    const headerAt = rows.slice(0, 15).findIndex(row => row.some(cell => COLUMN_TESTS.name.some(test => test.test(cell)))
      && row.some(cell => [...COLUMN_TESTS.phone, ...COLUMN_TESTS.email].some(test => test.test(cell))));
    const columns = {name: 0, side: 1, phone: 2, email: 3};
    const headers = {};
    if (headerAt !== -1) {
      const header = rows[headerAt].map(cell => String(cell || ''));
      const used = new Set();
      ['email', 'side', 'phone', 'name'].forEach(field => {
        columns[field] = -1;
        for (const test of COLUMN_TESTS[field]) {
          const index = header.findIndex((cell, at) => !used.has(at) && test.test(cell));
          if (index !== -1) { columns[field] = index; used.add(index); headers[field] = header[index]; break; }
        }
      });
    }
    if (columns.name === -1) throw new Error('Couldn’t find a column of invitation names. Use the template, or call that column “Invitation name”.');
    const cellAt = (row, field) => (columns[field] === -1 ? '' : String(row[columns[field]] == null ? '' : row[columns[field]]).replace(/\s+/g, ' ').trim());
    const known = new Set(state.data.invitations.map(item => nameKey(item.name)));
    const rowOfName = new Map();
    const guests = [];
    const problems = [];
    rows.slice(headerAt + 1).forEach((row, index) => {
      const rowNumber = headerAt + 2 + index;
      const name = cellAt(row, 'name');
      const sideText = cellAt(row, 'side');
      const phoneText = cellAt(row, 'phone');
      const emailText = cellAt(row, 'email');
      if (!name) {
        if (sideText || phoneText || emailText) problems.push({row: rowNumber, text: 'No name, skipped'});
        return;
      }
      const side = sideFromText(sideText);
      const phone = normalPhone(phoneText);
      const email = normalEmail(emailText);
      if (sideText && !side) problems.push({row: rowNumber, name, text: `Side “${sideText}” isn’t ruzbeh or rukhshana, left blank`});
      if (phoneText && !phone) problems.push({row: rowNumber, name, text: `Phone “${phoneText}” looks wrong, left out`});
      if (emailText && !email) problems.push({row: rowNumber, name, text: `Email “${emailText}” looks wrong, left out`});
      if (rowOfName.has(nameKey(name))) problems.push({row: rowNumber, name, text: `Same name as row ${rowOfName.get(nameKey(name))}, merged`});
      else rowOfName.set(nameKey(name), rowNumber);
      guests.push({name, side, phone, email});
    });
    const names = [...new Set(guests.map(guest => nameKey(guest.name)))];
    return {guests, headers, problems, fresh: names.filter(key => !known.has(key)).length, known: names.filter(key => known.has(key)).length,
      freshNames: guests.filter(guest => !known.has(nameKey(guest.name))).map(guest => guest.name)};
  }

  async function openUpload(file) {
    const dialog = $('upload-dialog');
    state.upload = null;
    $('upload-save').disabled = true;
    $('upload-text').textContent = `Reading ${file.name}…`;
    ['upload-columns', 'upload-problems', 'upload-preview'].forEach(id => { $(id).hidden = true; });
    if (!dialog.open) dialog.showModal();
    try {
      if (!window.WeddingXlsx) throw new Error('The Excel reader didn’t load. Refresh and try again.');
      const isCsv = /\.csv$/i.test(file.name) || /csv/.test(file.type);
      const rows = isCsv ? WeddingXlsx.readCsv(await file.text()) : await WeddingXlsx.readTable(new Uint8Array(await file.arrayBuffer()));
      const result = guestsFromTable(rows);
      if (!result.guests.length) throw new Error('No invitations found in that file.');
      state.upload = result;
      $('upload-text').textContent = `${plural(result.fresh + result.known, 'invitation')} found: ${numberFormat.format(result.fresh)} new, `
        + `${numberFormat.format(result.known)} already on your list.`;
      const headerWords = Object.entries(result.headers).map(([field, header]) => `${{name: 'Name', side: 'Side', phone: 'Phone', email: 'Email'}[field]} from “${header}”`);
      $('upload-columns').textContent = headerWords.length ? headerWords.join(' · ') : 'No header row found, so columns A to D are read as name, side, phone, email.';
      $('upload-columns').hidden = false;
      $('upload-problems').replaceChildren(...result.problems.slice(0, 8).map(problem =>
        h('li', {}, h('b', {text: `Row ${problem.row}${problem.name ? ` · ${problem.name}` : ''}`}), ` ${problem.text}`)),
        ...(result.problems.length > 8 ? [h('li', {text: `and ${result.problems.length - 8} more`})] : []));
      $('upload-problems').hidden = !result.problems.length;
      $('upload-preview').textContent = result.freshNames.length
        ? `New: ${result.freshNames.slice(0, 5).join(', ')}${result.freshNames.length > 5 ? ` and ${result.freshNames.length - 5} more` : ''}` : '';
      $('upload-preview').hidden = !result.freshNames.length;
      $('upload-save').disabled = false;
    } catch (error) {
      $('upload-text').textContent = error.message || 'Couldn’t read that file.';
    }
  }

  async function saveUpload() {
    if (!state.upload) return;
    const button = $('upload-save');
    button.disabled = true;
    $('upload-text').textContent = 'Adding to the sheet…';
    try {
      const reply = await call('importGuests', {guests: state.upload.guests});
      $('upload-dialog').close();
      toast(`Added ${plural(reply.added, 'invitation')}${reply.updated ? `, updated ${numberFormat.format(reply.updated)}` : ''}`);
      state.upload = null;
      await load();
    } catch (error) {
      if (error.locked) { $('upload-dialog').close(); load(); return; }
      $('upload-text').textContent = `Couldn’t add them: ${error.message}`;
      button.disabled = false;
    }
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
    state.group = 'all';
    state.selected = new Set();
    remember('side', side);
    render();
  }

  async function logIn(event) {
    event.preventDefault();
    const field = $('login-password');
    const button = $('login-submit');
    if (!field.value) return;
    button.disabled = true;
    button.textContent = 'Checking…';
    try {
      const result = await call('login', {password: field.value});
      field.value = '';
      remember('key', result.key);
      showApp();
      render();
      load();
    } catch (error) {
      const reply = error.reply || {};
      const say = text => { $('connect-text').textContent = text; };
      if (reply.error === 'no password') {
        field.value = '';
        showConnect({mode: 'link', message: 'There is no password yet. Paste the link from the Summary tab of the RSVP sheet once, and then you can make one.'});
      } else if (reply.error === 'wrong password') {
        say(reply.triesLeft > 3 ? 'That password isn’t right. Try again.'
          : `That password isn’t right. ${plural(reply.triesLeft, 'try', 'tries')} left before a 15-minute pause.`);
        field.select();
      } else if (reply.error === 'wait') {
        say(`Too many wrong tries. Try again after ${clockTime(reply.retryAt)}, or use the link from the sheet.`);
      } else if (reply.error === 'busy') {
        say('The sheet is busy. Try again in a moment.');
      } else {
        say(navigator.onLine ? 'Couldn’t reach the sheet. Try again in a moment.' : 'You seem to be offline.');
      }
    } finally {
      button.disabled = false;
      button.textContent = 'Log in';
    }
  }

  function switchConnect(mode) {
    showConnect({mode});
    (mode === 'link' ? $('connect-key') : $('login-password')).focus();
  }

  function logOut() {
    const hadPassword = Boolean(state.data && state.data.hasPassword);
    const warning = hadPassword ? 'To come back you’ll need the password.' : 'You haven’t made a password yet, so you’ll need the link from the sheet to come back.';
    if (!confirm(`Log out of this phone? ${warning}`)) return;
    forget('key');
    forget('snapshot');
    forget('phoneOwner');
    forget('phoneGroup');
    forget('calling');
    Object.assign(state, {data: null, fetchedAt: 0, signature: '', liveOk: false, exportData: null, freshKeys: new Set(),
      phoneOwner: '', phoneGroup: '', sendScope: '', choosingPhoneSide: '', calling: null, callFor: '', guestOpen: '', guestToOpenAfterLoad: ''});
    showConnect(hadPassword ? {message: 'Logged out of this phone.'} : {mode: 'link', message: 'Logged out. Paste the link from the Summary tab of the RSVP sheet to come back.'});
  }

  function openPasswordDialog() {
    $('password-form').reset();
    $('password-error').hidden = true;
    $('password-dialog').showModal();
  }

  async function savePassword(event) {
    event.preventDefault();
    const typed = $('password-new').value;
    const problem = message => {
      $('password-error').textContent = message;
      $('password-error').hidden = false;
    };
    $('password-error').hidden = true;
    if (typed.length < PASSWORD_MIN_LENGTH) return problem(`Use at least ${PASSWORD_MIN_LENGTH} characters.`);
    if (typed !== $('password-again').value) return problem('The two passwords don’t match.');
    const button = $('password-save');
    button.disabled = true;
    button.textContent = 'Saving…';
    try {
      await call('setPassword', {password: typed});
      $('password-form').reset();
      $('password-dialog').close();
      if (state.data) {
        state.data.hasPassword = true;
        state.signature = dataSignature(state.data);
        if (!demo) remember('snapshot', JSON.stringify({data: state.data, fetchedAt: state.fetchedAt}));
      }
      render();
      toast('Password saved. Use it to log in on any phone.');
    } catch (error) {
      if (error.locked) { $('password-dialog').close(); load(); return; }
      problem(`Couldn’t save: ${error.message}`);
    } finally {
      button.disabled = false;
      button.textContent = 'Save password';
    }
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
    $('connect-key').value = '';
    state.view = 'overview';
    remember('view', 'overview');
    showApp();
    render();
    load();
  }

  function start() {
    if (demo) {
      document.body.classList.add('demo');
      $('demo-banner').hidden = false;
    }
    if (takeLinkFromAddress()) {
      state.view = 'overview';
      remember('view', 'overview');
    }
    document.querySelectorAll('.sides button').forEach(button => button.addEventListener('click', () => setSide(button.dataset.side)));
    document.querySelectorAll('.tabs button').forEach(button => button.addEventListener('click', () => {
      state.guestQuery = '';
      state.guestFilter = 'all';
      go(button.dataset.view);
    }));
    window.addEventListener('hashchange', () => { if (openPageFromAddress() && state.data) render(); });
    $('refresh').addEventListener('click', () => load());
    $('export').addEventListener('click', openExport);
    $('export-close').addEventListener('click', () => $('export-dialog').close());
    $('export-save').addEventListener('click', saveExport);
    $('upload-close').addEventListener('click', () => $('upload-dialog').close());
    $('upload-cancel').addEventListener('click', () => $('upload-dialog').close());
    $('upload-save').addEventListener('click', saveUpload);
    $('upload-dialog').addEventListener('click', event => { if (event.target === $('upload-dialog')) $('upload-dialog').close(); });
    $('export-dialog').addEventListener('click', event => { if (event.target === $('export-dialog')) $('export-dialog').close(); });
    $('connect-form').addEventListener('submit', connect);
    $('login-form').addEventListener('submit', logIn);
    $('show-link-form').addEventListener('click', () => switchConnect('link'));
    $('show-login-form').addEventListener('click', () => switchConnect('password'));
    $('password-form').addEventListener('submit', savePassword);
    $('password-close').addEventListener('click', () => $('password-dialog').close());
    $('password-dialog').addEventListener('click', event => { if (event.target === $('password-dialog')) $('password-dialog').close(); });
    $('gift-form').addEventListener('submit', saveGiftForm);
    $('gift-close').addEventListener('click', () => $('gift-dialog').close());
    $('gift-delete').addEventListener('click', deleteGift);
    $('gift-dialog').addEventListener('click', event => { if (event.target === $('gift-dialog')) $('gift-dialog').close(); });
    $('call-form').addEventListener('submit', saveCall);
    $('call-form').addEventListener('change', () => { $('call-error').hidden = true; });
    $('call-close').addEventListener('click', () => $('call-dialog').close());
    $('call-dialog').addEventListener('click', event => { if (event.target === $('call-dialog')) $('call-dialog').close(); });
    $('guest-dialog').addEventListener('close', () => { state.guestOpen = ''; });
    $('guest-dialog').addEventListener('click', event => { if (event.target === $('guest-dialog')) $('guest-dialog').close(); });
    $('add-guest-form').addEventListener('submit', saveAddGuest);
    $('add-guest-form').elements.name.addEventListener('input', noteKnownGuest);
    $('add-guest-form').addEventListener('input', event => { if (event.target.name !== 'name') $('add-guest-error').hidden = true; });
    $('add-guest-form').addEventListener('change', event => {
      if (event.target.name === 'side') fillGroupChoices($('add-guest-form').elements.group.value);
    });
    $('add-guest-close').addEventListener('click', () => $('add-guest-dialog').close());
    $('add-guest-dialog').addEventListener('click', event => { if (event.target === $('add-guest-dialog')) $('add-guest-dialog').close(); });
    $('add-guest-dialog').addEventListener('close', () => { state.editing = ''; state.matchAfterAdd = ''; });
    $('match-dialog').addEventListener('close', () => { state.matching = null; });
    $('match-dialog').addEventListener('click', event => { if (event.target === $('match-dialog')) $('match-dialog').close(); });
    $('reply-dialog').addEventListener('close', () => { state.replying = null; });
    $('reply-dialog').addEventListener('click', event => { if (event.target === $('reply-dialog')) $('reply-dialog').close(); });
    $('add-guest-remove').addEventListener('click', () => {
      const invitation = findInvitation(state.editing);
      if (invitation) confirmRemove([invitation]);
    });
    $('queue-dialog').addEventListener('close', () => { state.queue = null; });
    $('queue-dialog').addEventListener('click', event => { if (event.target === $('queue-dialog')) $('queue-dialog').close(); });
    $('remove-dialog').addEventListener('click', event => { if (event.target === $('remove-dialog')) $('remove-dialog').close(); });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') noteCallerLeft();
      if (document.visibilityState === 'visible') askHowCallWent();
      if (document.visibilityState === 'visible' && state.data && Date.now() - state.fetchedAt > LIVE_EVERY_MS) load({quiet: true});
      renderUpdated();
    });
    window.addEventListener('online', pollLive);
    window.addEventListener('offline', renderUpdated);
    setInterval(pollLive, LIVE_EVERY_MS);
    setInterval(() => { renderUpdated(); refreshOnCardNow(); }, 10000);

    if (!demo && (!accessKey() || !endpoint())) {
      showConnect(endpoint() ? {} : {mode: 'link', message: accessKey() ? 'Almost there. Paste the web app URL from the Apps Script deployment.' : ''});
      return;
    }
    if (!demo) {
      try {
        const snapshot = JSON.parse(stored('snapshot') || 'null');
        if (snapshot) hideListLabels(snapshot.data);
        if (snapshot && snapshot.data) Object.assign(state, {data: snapshot.data, fetchedAt: snapshot.fetchedAt, signature: dataSignature(snapshot.data)});
      } catch (error) { forget('snapshot'); }
    }
    showApp();
    if (ACTIVITY_VIEWS.includes(state.view)) state.liveSeenAtOnEnter = stored('liveSeenAt');
    render();
    load().then(askHowCallWent);
  }

  start();
})();
