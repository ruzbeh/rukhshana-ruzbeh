import {el, button, words, svg, busy, problemText, icon} from './dom.js?v=10';
import {PEOPLE, PEOPLE_IDS, NAME_LIMIT, partnerOf} from '../data/scales.js?v=10';
import {copyText, privateLink, openWhatsApp, inviteText, nudgeText, friendsText} from './share.js?v=10';
import {setTimeOfDay} from './questionnaire.js?v=10';
import {tripsSoFar} from './trip.js?v=10';
import {roundForMe} from './more.js?v=10';

export const mark = () => svg('svg', {class: 'mark', viewBox: '0 0 64 40', 'aria-hidden': 'true'},
  svg('circle', {cx: 24, cy: 20, r: 17, class: 'mark-one'}), svg('circle', {cx: 41, cy: 20, r: 17, class: 'mark-two'}));

const problemLine = () => el('p', {class: 'problem', role: 'alert'});

const nameField = label => {
  const input = el('input', {class: 'name-field', type: 'text', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', maxlength: NAME_LIMIT});
  return {input, holder: el('label', {class: 'name-row'}, el('span', {}, label), input)};
};

export function welcomeScreen({create}) {
  setTimeOfDay(0);
  const problem = problemLine();
  const yours = nameField('Your name');
  const theirs = nameField('Your partner’s name');
  const begin = event => {
    event.preventDefault();
    problem.textContent = '';
    const [mine, partners] = [yours, theirs].map(({input}) => input.value.replace(/\s+/g, ' ').trim());
    if (!mine || !partners) {
      problem.textContent = 'Add both names, so you each know which one to pick.';
      return (mine ? theirs : yours).input.focus();
    }
    if (mine.toLowerCase() === partners.toLowerCase()) {
      problem.textContent = 'Those are the same. Use a nickname for one of you.';
      return theirs.input.focus();
    }
    const [first, second] = PEOPLE_IDS;
    return busy(event.submitter || form, async () => {
      try { await create({[first]: mine, [second]: partners}); } catch (error) { problem.textContent = problemText(error); }
    });
  };
  const form = el('form', {class: 'pin-form names-form', novalidate: true, on: {submit: begin}}, yours.holder, theirs.holder,
    el('button', {type: 'submit', class: 'button button-primary'}, el('span', {}, 'Begin')), problem);
  return el('div', {class: 'screen screen-entry'}, el('main', {class: 'entry'},
    mark(),
    el('h1', {class: 'title', tabindex: -1}, 'Our Little Escape'),
    el('p', {class: 'subtitle'}, 'Let’s discover our perfect honeymoon together.'),
    el('div', {class: 'prose'}, words(
      'You each answer a little over twenty questions, on your own. When you’ve both finished, your answers meet, and five routes come out of them.',
      'It takes about ten minutes each, and it saves as you go.')),
    form,
    el('p', {class: 'aside'}, 'Trips leave from Mumbai in March 2027, with costs in rupees.'),
    el('p', {class: 'aside'}, 'Already started? Open the private link one of you was sent.')));
}

const progressWords = person => {
  if (person.submittedAt) return 'Finished';
  if (!person.joined) return 'Not started';
  return person.progress.answered ? `${person.progress.answered} of ${person.progress.total} answered` : 'Just started';
};

export function whoScreen({status, go, note}) {
  setTimeOfDay(0);
  return el('div', {class: 'screen screen-entry'}, el('main', {class: 'entry'},
    mark(),
    el('h1', {class: 'ask', tabindex: -1}, 'Who’s here?'),
    note ? el('p', {class: 'hint'}, note) : null,
    el('div', {class: 'people'}, PEOPLE_IDS.map(id => el('button', {type: 'button', class: `person person-${id}`, on: {click: () => go({name: 'pin', person: id})}},
      el('span', {class: 'person-dot', 'aria-hidden': 'true'}), el('span', {class: 'person-name'}, PEOPLE[id].name), el('span', {class: 'person-state'}, progressWords(status.people[id])))))));
}

const minutesUntil = time => Math.max(1, Math.ceil((time - Date.now()) / 60000));

function pinField(isNew) {
  const field = el('input', {class: 'pin-field', type: 'text', inputmode: 'numeric', autocomplete: 'off', maxlength: 8, 'aria-label': isNew ? 'New PIN, four to eight digits' : 'PIN', on: {input: () => { field.value = field.value.replace(/\D/g, ''); }}});
  const reveal = el('button', {type: 'button', class: 'reveal', 'aria-pressed': 'false', on: {click: () => {
    const shown = field.classList.toggle('pin-shown');
    reveal.setAttribute('aria-pressed', String(shown));
    reveal.textContent = shown ? 'Hide' : 'Show';
  }}}, 'Show');
  return {field, holder: el('div', {class: 'pin-holder'}, field, reveal)};
}

export function pinScreen({person, status, join, go}) {
  const {name} = PEOPLE[person];
  const partner = PEOPLE[partnerOf(person)].name;
  const isNew = !status.people[person].joined;
  const {field, holder} = pinField(isNew);
  const problem = problemLine();
  const enter = async event => {
    event.preventDefault();
    problem.textContent = '';
    if (!/^\d{4,8}$/.test(field.value)) {
      problem.textContent = 'Use four to eight digits.';
      return field.focus();
    }
    return busy(event.submitter || form, async () => {
      try {
        await join(field.value);
      } catch (error) {
        field.value = '';
        const {triesLeft, retryAt} = error.detail || {};
        problem.textContent = error.code === 'wrong pin' ? `That PIN isn’t right. ${triesLeft === 1 ? 'One try' : `${triesLeft} tries`} left before a short pause.`
          : error.code === 'wait' ? `Too many tries. Please wait ${minutesUntil(retryAt)} minutes.` : problemText(error);
        field.focus();
      }
    });
  };
  const form = el('form', {class: 'pin-form', novalidate: true, on: {submit: enter}}, holder, el('button', {type: 'submit', class: 'button button-primary'}, el('span', {}, 'Continue')), problem);
  return el('div', {class: 'screen screen-entry'}, el('main', {class: 'entry'},
    mark(),
    el('h1', {class: 'ask', tabindex: -1}, isNew ? `Choose a PIN, ${name}.` : `Welcome back, ${name}.`),
    el('p', {class: 'hint'}, isNew ? `Four to eight digits. You and ${partner} share one link, so the PIN is what keeps your answers yours.` : 'Enter your PIN to carry on.'),
    form,
    isNew ? null : el('details', {class: 'aside'}, el('summary', {}, 'Forgotten it?'),
      el('p', {}, `${partner} can reset it from the menu on their screen. If you haven’t both finished yet, that also clears your answers, so nobody can use it to read them.`)),
    button(`Not ${name}?`, () => go({name: 'who'}), {kind: 'text'})));
}

export const inviteButtons = (session, text = inviteText(session)) => el('div', {class: 'button-row'},
  button('Send on WhatsApp', () => openWhatsApp(text), {kind: 'soft', iconName: 'chat'}),
  button('Copy private link', () => copyText(privateLink(session), 'Private link copied'), {kind: 'soft', iconName: 'copy'}));

export function introScreen({store, start, topBar}) {
  setTimeOfDay(0);
  const partner = partnerOf(store.person);
  const {joined} = store.status.people[partner];
  const {name} = PEOPLE[partner];
  const {answered} = store.progress();
  return el('div', {class: 'screen screen-entry'}, topBar({title: 'Before you start', detail: ''}), el('main', {class: 'entry entry-left'},
    el('h1', {class: 'ask', tabindex: -1}, 'Answer for yourself, not for the two of you.'),
    el('div', {class: 'prose'}, words(
      'There’s no right answer, and nothing to work out. If a question doesn’t matter to you, say so, or skip it.',
      `${name} can see how far you’ve got, but not what you’ve said, until you’ve both finished.`)),
    button(answered ? 'Carry on' : 'Start', start, {kind: 'primary'}),
    joined ? null : el('section', {class: 'invite'},
      el('h2', {}, `Invite ${name}`),
      el('p', {}, 'The same link works for both of you. Keep it between you: it opens this plan.'),
      inviteButtons(store.session))));
}

export function waitingScreen({store, go, topBar}) {
  setTimeOfDay(1);
  const partner = partnerOf(store.person);
  const {name} = PEOPLE[partner];
  const state = store.status.people[partner];
  const share = state.progress.total ? state.progress.answered / state.progress.total : 0;
  return el('div', {class: 'screen screen-entry'}, topBar({title: 'Sent', detail: ''}), el('main', {class: 'entry entry-left'},
    el('h1', {class: 'ask', tabindex: -1}, `That’s your half. Now it’s ${name}’s turn.`),
    el('p', {class: 'hint'}, 'This page checks for you. As soon as you’ve both finished, your answers open here together.'),
    el('div', {class: 'partner-state'},
      el('span', {class: `person-dot person-${partner}`, 'aria-hidden': 'true'}),
      el('span', {class: 'partner-words'}, `${name}: ${progressWords(state).toLowerCase()}`),
      el('span', {class: 'partner-track', 'aria-hidden': 'true'}, el('span', {style: {width: `${Math.round(share * 100)}%`}}))),
    inviteButtons(store.session, nudgeText(store.session)),
    button('Look over my answers', () => go({name: 'review'}), {kind: 'text'})));
}

export const loadingScreen = text => el('div', {class: 'screen screen-entry'}, el('main', {class: 'entry', 'aria-busy': 'true'},
  el('div', {class: 'loading-mark'}, mark()), el('p', {class: 'hint', role: 'status'}, text)));

export function problemScreen({error, retry, startOver}) {
  setTimeOfDay(0);
  return el('div', {class: 'screen screen-entry'}, el('main', {class: 'entry'}, mark(),
    el('h1', {class: 'ask', tabindex: -1}, error.code === 'no session' ? 'This link doesn’t open anything.' : 'We couldn’t open this just now.'),
    el('p', {class: 'hint'}, problemText(error)),
    error.code === 'no session' ? button('Start a new one', startOver, {kind: 'primary'}) : button('Try again', retry, {kind: 'primary'})));
}

export function openMenu({store, go, lock, afterReset, notify}) {
  const partner = partnerOf(store.person);
  const partnerName = PEOPLE[partner].name;
  const body = el('div', {class: 'sheet-body'});
  const sheet = el('dialog', {class: 'sheet', 'aria-label': 'Menu', on: {click: event => { if (event.target === sheet) sheet.close(); }, close: () => sheet.remove()}},
    el('div', {class: 'sheet-head'}, el('p', {class: 'sheet-title'}, PEOPLE[store.person].name), el('button', {type: 'button', class: 'icon-button', 'aria-label': 'Close', on: {click: () => sheet.close()}}, icon('close'))), body);
  const leaveTo = route => () => { sheet.close(); go(route); };
  const item = (label, action) => el('button', {type: 'button', class: 'sheet-item', on: {click: action}}, label);

  const showChangePin = () => {
    const {field, holder} = pinField(true);
    const problem = problemLine();
    body.replaceChildren(el('form', {class: 'pin-form', novalidate: true, on: {submit: async event => {
      event.preventDefault();
      if (!/^\d{4,8}$/.test(field.value)) { problem.textContent = 'Use four to eight digits.'; return; }
      try {
        await store.changePin(field.value);
        sheet.close();
        notify('PIN changed. Other devices will ask for the new one.');
      } catch (error) { problem.textContent = problemText(error); }
    }}}, el('p', {}, 'Choose a new PIN. Your other devices will be asked for it.'), holder, el('button', {type: 'submit', class: 'button button-primary'}, el('span', {}, 'Change PIN')), problem));
    field.focus();
  };
  const showReset = () => {
    const problem = problemLine();
    const bothDone = store.status.ready;
    body.replaceChildren(
      el('p', {}, bothDone ? `${partnerName} will choose a new PIN. Every answer already sent is kept.` : `${partnerName} will choose a new PIN and start again. Any answers ${partnerName} has given so far will be deleted, so that a reset can’t be used to read them. This can’t be undone.`),
      el('div', {class: 'button-row'},
        button(bothDone ? 'Reset the PIN' : 'Delete answers and reset', async event => busy(event.currentTarget, async () => {
          try {
            await store.resetPartner();
            sheet.close();
            notify(`${partnerName} can now choose a new PIN.`);
            afterReset();
          } catch (error) { problem.textContent = problemText(error); }
        }), {kind: 'primary'}),
        button('Cancel', () => sheet.close())), problem);
  };

  const waitingForMe = roundForMe(store);
  body.append(...[
    store.shared ? item('Our trip', leaveTo({name: 'trip'})) : null,
    store.shared ? item('How it was worked out', leaveTo({name: 'results'})) : null,
    tripsSoFar(store.shared).length > 1 ? item('Our trips so far', leaveTo({name: 'versions'})) : null,
    store.shared ? item(waitingForMe ? `Extra questions (${waitingForMe.questions.length} for you)` : 'Extra questions', leaveTo({name: waitingForMe ? 'more' : 'extras'})) : null,
    item('Look over my answers', leaveTo({name: 'review'})),
    store.shared ? item('Answer the questions again', leaveTo({name: 'again'})) : null,
    item('Copy private link', () => { copyText(privateLink(store.session), 'Private link copied'); sheet.close(); }),
    store.status.people[partner].submittedAt ? null : item(`Send the link to ${partnerName}`, () => { openWhatsApp(inviteText(store.session)); sheet.close(); }),
    item('Share the planner with another couple', () => { openWhatsApp(friendsText()); sheet.close(); }),
    item('Change my PIN', showChangePin),
    store.status.people[partner].joined ? item(`${partnerName} forgot their PIN`, showReset) : null,
    item('Lock on this device', async () => {
      try {
        await lock();
        sheet.close();
      } catch { notify('Can’t lock while offline. Your latest answers haven’t been saved online yet.'); }
    })
  ].filter(Boolean));
  document.body.append(sheet);
  sheet.showModal();
}
