import {el, button, icon, svg, words} from './dom.js?v=10';
import {inputFor} from './inputs.js?v=10';
import {QUESTIONS, SECTIONS} from '../data/questions.js?v=10';
import {PEOPLE, partnerOf} from '../data/scales.js?v=10';
import {visibleQuestions, isAnswered, leftOpenSince, describeAnswer, numberOf, settledAnswers, plainAnswers} from '../engine/answers.js?v=10';
import {FOLLOW_UPS, askOf, isKnownFollowUp} from '../engine/followups.js?v=10';
import {earlierVersions, dayText, timeText} from '../engine/history.js?v=10';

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
    return go(before ? {name: 'question', id: before.id} : {name: store.shared ? 'again' : 'intro'});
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

const answerWords = (question, lines) => el('span', {class: `review-answer${lines.length ? '' : ' review-open'}`},
  lines.length ? (question.type === 'rate' ? lines.map(line => el('span', {class: 'review-line'}, line)) : lines.join(', ')) : 'Left open');
const bySection = questions => SECTIONS.map(section => ({section, questions: questions.filter(question => question.section === section.id)})).filter(group => group.questions.length);
const saidDifferently = (question, then, now) => describeAnswer(question, then).join('|') !== describeAnswer(question, now).join('|');
const questionsChanged = (then, now) => [...new Set([...visibleQuestions(then), ...visibleQuestions(now)])].filter(question => saidDifferently(question, then, now)).length;
export const differencesBetween = (before, after) => questionsChanged(...[before, after].map(answers => settledAnswers(plainAnswers(answers))));
const earlierSets = store => earlierVersions(store.shared?.answers[store.person], store.shared?.earlier?.[store.person])
  .map(({at, answers}) => ({at, answers: settledAnswers(plainAnswers(answers))}));

function pickWords(question, picked) {
  const label = isKnownFollowUp(question) && FOLLOW_UPS[question.kind].options.find(({id}) => id === picked)?.label;
  return label || (picked === 'unsure' ? 'I can’t say' : 'An answer no longer offered');
}

function extraRounds(store) {
  const partner = PEOPLE[partnerOf(store.person)].name;
  return (store.shared?.rounds || []).map((round, index) => !round.mine ? null : el('section', {class: 'review-group'},
    el('h2', {}, `Extra questions, round ${index + 1}`),
    el('p', {class: 'review-when'}, [round.mineAt ? `Answered ${dayText(round.mineAt)}.` : '', round.answers ? 'Both of you have answered, so these stay as they are.' : `${partner} hasn’t answered these yet.`].filter(Boolean).join(' ')),
    el('ul', {}, round.questions.map((question, place) => extraRow(question, round.mine[place])))));
}

const extraRow = (question, picked) => el('li', {}, el('div', {class: 'review-row review-fixed'},
  el('span', {class: 'review-name'}, isKnownFollowUp(question) ? askOf(question) : 'A question no longer used'),
  el('span', {class: 'review-answer'}, pickWords(question, picked))));

function earlierList(versions, now, go) {
  if (!versions.length) return null;
  return el('section', {class: 'review-group'},
    el('h2', {}, 'Earlier answers'),
    el('p', {class: 'review-when'}, 'Each time you send changes, what you had before stays here.'),
    el('ul', {}, versions.map(({at, answers}) => {
      const count = questionsChanged(answers, now);
      return el('li', {}, el('button', {type: 'button', class: 'review-row', on: {click: () => go({name: 'review', id: String(at)})}},
        el('span', {class: 'review-name'}, `Sent ${dayText(at)}, ${timeText(at)}`),
        el('span', {class: 'review-answer'}, !count ? 'The same as now' : count === 1 ? 'One answer was different' : `${count} answers were different`),
        icon('back')));
    })));
}

function earlierScreen({version, now, go, topBar}) {
  setTimeOfDay(1);
  return el('div', {class: 'screen screen-review'},
    topBar({title: 'Earlier answers', detail: ''}),
    el('main', {class: 'review'},
      el('h1', {class: 'ask', tabindex: -1}, `What you sent on ${dayText(version.at)}.`),
      el('p', {class: 'hint'}, `Sent at ${timeText(version.at)}. Kept to look back on. The answers that count are the ones you have now.`),
      bySection(visibleQuestions(version.answers)).map(({section, questions}) => el('section', {class: 'review-group'},
        el('h2', {}, section.label),
        el('ul', {}, questions.map(question => {
          const today = describeAnswer(question, now);
          return el('li', {}, el('div', {class: 'review-row review-fixed'},
            el('span', {class: 'review-name'}, question.review),
            answerWords(question, describeAnswer(question, version.answers)),
            saidDifferently(question, version.answers, now) ? el('span', {class: 'review-now'}, `Now: ${today.length ? today.join(', ') : 'left open'}`) : null));
        })))),
      el('div', {class: 'review-send'}, button('Back to your answers', () => go({name: 'review'}), {kind: 'soft', iconName: 'back'}))));
}

export function reviewScreen({store, go, submit, topBar, earlier}) {
  const answers = store.settled();
  const versions = earlierSets(store);
  const version = earlier && versions.find(({at}) => String(at) === earlier);
  if (version) return earlierScreen({version, now: answers, go, topBar});
  const visible = visibleQuestions(answers);
  const {answered} = store.progress();
  const open = visible.filter(question => !question.optional && !isAnswered(question, answers));
  const partner = PEOPLE[partnerOf(store.person)].name;
  const sentBefore = Boolean(store.mine?.submittedAt);
  setTimeOfDay(1);

  const groups = bySection(visible);
  const enough = answered >= FEWEST_ANSWERS;
  const openAgain = leftOpenSince(store.sent(), answers).length;
  const useEarlier = () => {
    store.useSent({onlyForOpen: true});
    go({name: 'review'}, {replace: true});
  };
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
            answerWords(question, lines),
            icon('back')));
        })))),
      extraRounds(store),
      earlierList(versions, answers, go),
      el('div', {class: 'review-send'},
        openAgain ? [words(`${openAgain === 1 ? 'One question you answered last time is' : `${openAgain} questions you answered last time are`} open now. Sent like this, we’ll treat ${openAgain === 1 ? 'it' : 'them'} as unknown.`),
          button(openAgain === 1 ? 'Use my last answer for it' : 'Use my last answers for those', useEarlier, {kind: 'soft'})] : null,
        words(!enough ? `Answer at least ${FEWEST_ANSWERS} questions, and you can send them.`
          : sentBefore ? 'Sending again updates the comparison for both of you.'
            : `${partner} sees nothing until you’ve both sent your answers. You can still change them later.`),
        send)));
}

export const firstOpenQuestion = answers => visibleQuestions(answers).find(question => !question.optional && !isAnswered(question, answers)) || null;
export function nextToAnswer(store) {
  const open = firstOpenQuestion(store.settled());
  return open ? {name: 'question', id: open.id} : {name: 'review'};
}
export const knownQuestion = id => QUESTIONS.find(question => question.id === id) || null;
