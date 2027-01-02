import {el, icon, svg} from './dom.js?v=10';
import {SCALES} from '../data/scales.js?v=10';
import {optionsOf} from '../data/questions.js?v=10';
import {toggleOption} from '../engine/answers.js?v=10';
import {sceneOf} from './scenes.js?v=10';

const NUMBERS = ['none', 'one', 'two', 'three', 'four', 'five'];

function choiceRow({type, name, option, checked, onChange}) {
  const input = el('input', {type, name, value: option.id, checked, class: 'choice-input', on: {change: () => onChange(option.id, input)}});
  return el('label', {class: option.scene ? 'choice choice-pictured' : 'choice'}, input,
    option.scene ? el('span', {class: 'choice-scene'}, sceneOf(option.scene)) : null,
    el('span', {class: 'choice-text'}, el('span', {class: 'choice-label'}, option.label), option.detail ? el('span', {class: 'choice-detail'}, option.detail) : null),
    el('span', {class: `choice-mark choice-mark-${type}`, 'aria-hidden': 'true'}, type === 'checkbox' ? icon('tick') : null));
}

// Moves on by itself after a tap, but not after an arrow key, where the choice may still be changing.
function singleInput({question, answers, onAnswer, onSettled}) {
  let tapped = false;
  const pictured = optionsOf(question, answers).some(option => option.scene);
  const holder = el('div', {class: pictured ? 'choices choices-pictured' : 'choices', role: 'radiogroup', 'aria-labelledby': 'ask', on: {pointerdown: () => { tapped = true; }, keydown: () => { tapped = false; }}});
  holder.append(...optionsOf(question, answers).map(option => choiceRow({
    type: 'radio', name: question.id, option, checked: answers[question.id] === option.id,
    onChange: id => {
      onAnswer(id);
      if (tapped) onSettled();
    }
  })));
  return holder;
}

function multiInput({question, answers, onAnswer}) {
  let chosen = answers[question.id] || [];
  const note = el('p', {class: 'limit-note', 'aria-live': 'polite'});
  const rows = optionsOf(question, answers).map(option => choiceRow({
    type: 'checkbox', name: question.id, option, checked: chosen.includes(option.id),
    onChange: id => {
      const next = toggleOption(question, chosen, id, answers);
      const refused = !chosen.includes(id) && !next.includes(id);
      note.textContent = refused ? `That’s ${NUMBERS[question.max]} already. Tap one to take it off first.` : '';
      chosen = next;
      rows.forEach(row => {
        const input = row.querySelector('input');
        input.checked = chosen.includes(input.value);
      });
      if (!refused) onAnswer(chosen.length ? chosen : null);
    }
  }));
  return el('div', {role: 'group', 'aria-labelledby': 'ask'}, el('div', {class: 'choices'}, rows), note);
}

const strengthMark = (scale, level) => {
  const amount = scale === 'importance' ? level.enthusiasm : level.value === null ? null : Math.round(level.value * 3);
  return svg('svg', {class: 'strength', viewBox: '0 0 12 12', 'aria-hidden': 'true'},
    amount === null ? svg('circle', {cx: 6, cy: 6, r: 4.5, class: 'strength-open'}) : svg('circle', {cx: 6, cy: 6, r: 1.8 + Math.abs(amount) * 1.2, class: amount < 0 ? 'strength-no' : 'strength-yes'}));
};

function rateInput({question, answers, onAnswer}) {
  const levels = SCALES[question.scale];
  const ratings = {...answers[question.id]};
  const holder = el('div', {class: 'rates', role: 'group', 'aria-labelledby': 'ask'});
  let open = question.rows.find(row => !ratings[row.id])?.id || null;

  const draw = focusOn => {
    holder.replaceChildren(...question.rows.map(row => {
      const isOpen = row.id === open;
      const level = levels.find(({id}) => id === ratings[row.id]);
      const head = el('button', {
        type: 'button', class: 'rate-head', 'aria-expanded': String(isOpen), 'data-row': row.id,
        on: {click: () => { open = isOpen ? null : row.id; draw(row.id); }}
      }, el('span', {class: 'rate-label'}, row.label), el('span', {class: 'rate-value'}, level ? level.label : isOpen ? '' : 'Choose'));
      const levelsRow = isOpen ? el('div', {class: 'levels', role: 'group', 'aria-label': row.label}, levels.map(option => el('button', {
        type: 'button', class: 'level', 'aria-pressed': String(ratings[row.id] === option.id),
        on: {click: () => {
          if (ratings[row.id] === option.id) delete ratings[row.id];
          else ratings[row.id] = option.id;
          onAnswer(Object.keys(ratings).length ? {...ratings} : null);
          const from = question.rows.indexOf(row);
          const next = [...question.rows.slice(from + 1), ...question.rows.slice(0, from)].find(other => !ratings[other.id]);
          open = ratings[row.id] ? next?.id || null : row.id;
          draw(open || row.id);
        }}
      }, strengthMark(question.scale, option), option.label))) : null;
      return el('div', {class: `rate${isOpen ? ' rate-open' : ''}${level ? ' rate-done' : ''}`}, head, levelsRow);
    }));
    if (focusOn) holder.querySelector(`[data-row="${focusOn}"]`)?.focus({preventScroll: true});
  };
  draw();
  return holder;
}

function textInput({question, answers, onAnswer}) {
  const count = el('span', {class: 'text-count', 'aria-hidden': 'true'});
  const field = el('textarea', {
    class: 'text-field', rows: 5, maxlength: question.limit, placeholder: question.placeholder, 'aria-labelledby': 'ask', value: answers[question.id] || '',
    on: {input: () => { showCount(); onAnswer(field.value.trim() ? field.value : null); }}
  });
  const showCount = () => { count.textContent = field.value.length > question.limit * 0.7 ? `${question.limit - field.value.length} left` : ''; };
  showCount();
  return el('div', {class: 'text-holder'}, field, count);
}

const INPUTS = {single: singleInput, multi: multiInput, rate: rateInput, text: textInput};
export const inputFor = context => INPUTS[context.question.type](context);
