import {el, button, icon, svg, words} from './dom.js?v=5';
import {inputFor} from './inputs.js?v=5';
import {QUESTIONS, SECTIONS} from '../data/questions.js?v=5';
import {PEOPLE, partnerOf} from '../data/scales.js?v=5';
import {visibleQuestions, isAnswered, describeAnswer, numberOf} from '../engine/answers.js?v=5';

const SETTLE_MS = 320;
export const FEWEST_ANSWERS = 8;

export const SAVE_WORDS = {saved: 'Saved', saving: 'Saving', offline: 'Offline. Kept on this device'};

export function skyline(share) {
  const height = 4 * share * (1 - share);
  return el('div', {class: 'skyline', role: 'progressbar', 'aria-label': 'Questions answered', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(share * 100), style: {'--at': share.toFixed(3), '--height': height.toFixed(3)}},
    svg('svg', {viewBox: '0 0 100 20', preserveAspectRatio: 'none', 'aria-hidden': 'true'}, svg('path', {d: 'M0 19 Q50 -17 100 19', class: 'skyline-path'})),
    el('span', {class: 'skyline-point'}));
}

export const setTimeOfDay = share => document.documentElement.style.setProperty('--day', String(share));

export function questionScreen({question, store, reviewing, go, topBar}) {
  let answers = store.settled();
  const listNow = () => visibleQuestions(store.settled());
  const index = Math.max(0, listNow().findIndex(({id}) => id === question.id));
  const share = index / Math.max(1, listNow().length - 1);
  setTimeOfDay(share);

  const moveOn = () => {
    if (reviewing) {
      const added = listNow().find(next => next.followUp && !isAnswered(next, store.settled()) && next.section === question.section && listNow().indexOf(next) > index);
      return go(added ? {name: 'question', id: added.id, reviewing: true} : {name: 'review'});
    }
    const next = listNow()[listNow().findIndex(({id}) => id === question.id) + 1];
    return go(next ? {name: 'question', id: next.id} : {name: 'review'});
  };
  const moveBack = () => {
    if (reviewing) return go({name: 'review'});
    const before = listNow()[index - 1];
    return go(before ? {name: 'question', id: before.id} : {name: 'intro'});
  };

  const nextButton = button('Skip', moveOn, {kind: 'primary'});
  const showNext = () => {
    const answered = isAnswered(question, answers);
    nextButton.lastChild.textContent = reviewing ? 'Done' : answered ? 'Next' : 'Skip';
    nextButton.classList.toggle('button-quiet', !answered && !reviewing);
  };
  let leaving = null;
  const input = inputFor({
    question, answers,
    onAnswer: value => {
      store.set(question.id, value);
      answers = store.settled();
      showNext();
    },
    onSettled: () => {
      clearTimeout(leaving);
      leaving = setTimeout(() => { if (input.isConnected) moveOn(); }, SETTLE_MS);
    }
  });
  showNext();

  const section = SECTIONS.find(({id}) => id === question.section);
  const {number, total} = numberOf(question, answers);
  return el('div', {class: 'screen screen-question'},
    topBar({title: section.label, detail: `${number} of ${total}`}),
    skyline(share),
    el('main', {class: 'question'},
      el('h1', {class: 'ask', id: 'ask', tabindex: -1}, question.ask),
      question.hint ? el('p', {class: 'hint'}, question.hint) : null,
      input),
    el('nav', {class: 'dock', 'aria-label': 'Move between questions'},
      el('div', {class: 'dock-inner'}, button('Back', moveBack, {kind: 'plain', iconName: 'back'}), nextButton)));
}

export function reviewScreen({store, go, submit, topBar}) {
  const answers = store.settled();
  const visible = visibleQuestions(answers);
  const {answered} = store.progress();
  const open = visible.filter(question => !question.optional && !isAnswered(question, answers));
  const partner = PEOPLE[partnerOf(store.person)].name;
  const sentBefore = Boolean(store.mine?.submittedAt);
  setTimeOfDay(1);

  const groups = SECTIONS.map(section => ({section, questions: visible.filter(question => question.section === section.id)})).filter(({questions}) => questions.length);
  const enough = answered >= FEWEST_ANSWERS;
  const send = button(sentBefore ? 'Send my changes' : 'Send my answers', event => submit(event.currentTarget), {kind: 'primary', disabled: !enough});
  return el('div', {class: 'screen screen-review'},
    topBar({title: 'Your answers', detail: ''}),
    el('main', {class: 'review'},
      el('h1', {class: 'ask', tabindex: -1}, sentBefore ? 'Your answers, still yours to change.' : 'Here’s what you said.'),
      el('p', {class: 'hint'}, open.length ? `Tap any answer to change it. ${open.length === 1 ? 'One question is' : `${open.length} questions are`} still open, and that’s fine: we’ll treat ${open.length === 1 ? 'it' : 'them'} as unknown, not as a no.` : 'Tap any answer to change it.'),
      groups.map(({section, questions}) => el('section', {class: 'review-group'},
        el('h2', {}, section.label),
        el('ul', {}, questions.map(question => {
          const lines = describeAnswer(question, answers);
          return el('li', {}, el('button', {type: 'button', class: 'review-row', on: {click: () => go({name: 'question', id: question.id, reviewing: true})}},
            el('span', {class: 'review-name'}, question.review),
            el('span', {class: `review-answer${lines.length ? '' : ' review-open'}`}, lines.length ? (question.type === 'rate' ? lines.map(line => el('span', {class: 'review-line'}, line)) : lines.join(', ')) : 'Left open'),
            icon('back')));
        })))),
      el('div', {class: 'review-send'},
        words(!enough ? `Answer at least ${FEWEST_ANSWERS} questions, and you can send them.`
          : sentBefore ? 'Sending again updates the comparison for both of you.'
            : `${partner} sees nothing until you’ve both sent your answers. You can still change them later.`),
        send)));
}

export const firstOpenQuestion = answers => visibleQuestions(answers).find(question => !question.optional && !isAnswered(question, answers)) || null;
export const knownQuestion = id => QUESTIONS.find(question => question.id === id) || null;
