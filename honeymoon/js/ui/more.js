import {el, button, busy, problemText} from './dom.js?v=10';
import {inputFor} from './inputs.js?v=10';
import {skyline, setTimeOfDay} from './questionnaire.js?v=10';
import {FOLLOW_UPS, askOf, isKnownFollowUp} from '../engine/followups.js?v=10';
import {PEOPLE, partnerOf} from '../data/scales.js?v=10';
import {hasScene} from './scenes.js?v=10';
import {readTogether, moreQuestionsBox} from './results.js?v=10';

const sceneNameFor = (kind, option) => hasScene(`${kind}.${option}`) ? `${kind}.${option}` : null;

export const roundForMe = store => store.shared?.rounds.find(({answers, mine}) => !answers && !mine);

export function extrasScreen({store, go, topBar}) {
  setTimeOfDay(1);
  return el('div', {class: 'screen screen-review'}, topBar({title: 'Extra questions', detail: ''}), el('main', {class: 'review'},
    el('h1', {class: 'ask', tabindex: -1}, 'A few more, when trips are close.'),
    el('p', {class: 'hint'}, 'You each answer on your own phone. Your trip updates once you’ve both sent.'),
    moreQuestionsBox({together: readTogether(store.shared), store, go, sayWhenNone: true}),
    el('div', {class: 'review-send'}, button('Back to our trip', () => go({name: 'trip'}), {kind: 'soft', iconName: 'back'}))));
}

export function moreScreen({store, go, topBar}) {
  setTimeOfDay(1);
  const round = roundForMe(store);
  const partner = PEOPLE[partnerOf(store.person)].name;
  const given = {};
  const holder = el('div', {class: 'screen screen-question'});

  const show = index => {
    const question = round.questions[index];
    const last = index === round.questions.length - 1;
    const problem = el('p', {class: 'problem', role: 'alert'});
    const asked = {id: String(index), type: 'single', options: isKnownFollowUp(question) ? FOLLOW_UPS[question.kind].options.map(option => ({...option, scene: sceneNameFor(question.kind, option.id)})) : [{id: 'unsure', label: 'I can’t say'}]};
    const send = target => busy(target, async () => {
      try {
        await store.answerRound(round.id, given);
        go({name: 'trip'}, {replace: true});
      } catch (error) { problem.textContent = problemText(error); }
    });
    const moveOn = () => last ? null : show(index + 1);
    const forward = button(last ? 'Send' : 'Next', event => last ? send(event.currentTarget) : moveOn(), {kind: 'primary', disabled: !given[index]});
    const input = inputFor({question: asked, answers: given, onAnswer: value => { given[index] = value; forward.disabled = false; }, onSettled: () => { if (!last) setTimeout(() => { if (input.isConnected) moveOn(); }, 320); }});
    holder.replaceChildren(
      topBar({title: 'A little more', detail: `${index + 1} of ${round.questions.length}`}), skyline((index + 0.5) / round.questions.length),
      el('main', {class: 'question'}, el('h1', {class: 'ask', id: 'ask', tabindex: -1}, isKnownFollowUp(question) ? askOf(question) : 'This question is no longer used.'),
        el('p', {class: 'hint'}, `${partner} answers the same ones. Neither of you sees the other’s until both are in.`), input, problem),
      el('nav', {class: 'dock', 'aria-label': 'Move between questions'}, el('div', {class: 'dock-inner'}, button('Back', () => index ? show(index - 1) : go({name: 'extras'}), {iconName: 'back'}), forward)));
    if (index) holder.querySelector('h1').focus({preventScroll: true});
    window.scrollTo(0, 0);
  };
  if (!round) return null;
  show(0);
  return holder;
}
