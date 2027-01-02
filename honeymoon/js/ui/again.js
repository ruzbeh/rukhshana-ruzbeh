import {el, button, words, busy, toast, problemText} from './dom.js?v=10';
import {setTimeOfDay, nextToAnswer} from './questionnaire.js?v=10';
import {PEOPLE, partnerOf} from '../data/scales.js?v=10';
import {visibleQuestions, leftOpenSince} from '../engine/answers.js?v=10';

const isPartWay = store => leftOpenSince(store.sent(), store.settled()).length > 0;

const keepWhatWasSent = (store, go) => button('Keep the answers I sent', event => busy(event.currentTarget, async () => {
  try {
    store.useSent();
    await store.submit();
    go({name: 'trip'});
    toast('Your answers are as you last sent them.');
  } catch (error) { toast(problemText(error)); }
}), {kind: 'text'});

export function unsentBox({store, go}) {
  const partWay = isPartWay(store);
  if (!store.mine.changedSinceSubmit && !partWay) return null;
  const {answered, total} = store.progress();
  return el('div', {class: 'more-questions no-print'}, partWay
    ? [el('h3', {}, 'You’re answering again'), el('p', {}, `${answered} of ${total} answered. Your trip stays as it is until you send.`),
      button('Carry on', () => go(nextToAnswer(store)), {kind: 'primary'}), keepWhatWasSent(store, go)]
    : [el('h3', {}, 'You’ve changed some answers'), el('p', {}, 'They won’t count until you send them again.'),
      button('Look and send', () => go({name: 'review'}), {kind: 'primary'})]);
}

export function againScreen({store, go, topBar}) {
  setTimeOfDay(0);
  const partner = PEOPLE[partnerOf(store.person)].name;
  const partWay = isPartWay(store);
  const hasUnsentChanges = store.mine.changedSinceSubmit && !partWay;
  const finishedExtras = store.shared.rounds.some(round => round.answers);
  const saidYes = Object.values(store.shared.shortlist).some(people => people.includes(store.person));
  const startBlank = () => {
    store.startBlank();
    go(nextToAnswer(store));
  };
  const firstQuestion = () => go({name: 'question', id: visibleQuestions(store.settled())[0].id});
  return el('div', {class: 'screen screen-entry'}, topBar({title: 'Answer again', detail: ''}), el('main', {class: 'entry entry-left'},
    el('h1', {class: 'ask', tabindex: -1}, partWay ? 'You’re part-way through.' : 'Answer the questions again.'),
    el('div', {class: 'prose'}, words(
      'Your trip stays as it is until you send. The trip and the answers you have now are kept, so you can always look back.',
      `${partner} can do the same on their own phone.`,
      finishedExtras ? 'The extra questions you’ve both finished still count.' : null,
      saidYes ? 'You’ve said yes to a trip. That stays until you take it back.' : null,
      hasUnsentChanges ? 'You have changes you haven’t sent. A clean page clears them.' : null)),
    el('div', {class: 'button-row'}, partWay
      ? [button('Carry on', () => go(nextToAnswer(store)), {kind: 'primary'}), button('Start over', startBlank, {kind: 'soft'}), keepWhatWasSent(store, go)]
      : [button('Start with a clean page', startBlank, {kind: 'primary'}), button('Go through my last answers', firstQuestion, {kind: 'soft'})])));
}
