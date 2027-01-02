import {QUESTIONS, optionsOf} from '../data/questions.js?v=10';
import {SCALES} from '../data/scales.js?v=10';

export const visibleQuestions = answers => QUESTIONS.filter(question => !question.showIf || question.showIf(answers));

export function isAnswered(question, answers) {
  const value = answers[question.id];
  if (question.type === 'multi') return Array.isArray(value) && value.length > 0;
  if (question.type === 'rate') return Boolean(value) && Object.keys(value).length > 0;
  if (question.type === 'text') return typeof value === 'string' && value.trim() !== '';
  return Boolean(value);
}

export function progressOf(answers) {
  const required = visibleQuestions(answers).filter(question => !question.optional);
  return {answered: required.filter(question => isAnswered(question, answers)).length, total: required.length};
}

export const leftOpenSince = (sent, now) => visibleQuestions(now).filter(question => !question.optional && isAnswered(question, sent) && !isAnswered(question, now));

// The number shown to the person: follow-ups share the number of the question that led to them, so the total never grows.
export function numberOf(question, answers) {
  const isCounted = ({followUp, continues}) => !followUp && !continues;
  const visible = visibleQuestions(answers);
  const upToHere = visible.slice(0, visible.findIndex(({id}) => id === question.id) + 1);
  return {number: upToHere.filter(isCounted).length, total: QUESTIONS.filter(isCounted).length};
}

export function toggleOption(question, current, optionId, answers = {}) {
  const options = optionsOf(question, answers);
  const picked = options.find(option => option.id === optionId);
  const chosen = Array.isArray(current) ? current : [];
  if (!picked) return chosen;
  if (chosen.includes(optionId)) return chosen.filter(id => id !== optionId);
  if (picked.alone) return [optionId];
  const others = chosen.filter(id => !options.find(option => option.id === id)?.alone);
  if (question.max && others.length >= question.max) return others;
  return [...others, optionId];
}

function cleanValue(question, value, answers) {
  const ids = optionsOf(question, answers).map(option => option.id);
  if (question.type === 'single') return ids.includes(value) ? value : null;
  if (question.type === 'multi') {
    if (!Array.isArray(value)) return null;
    const known = [...new Set(value)].filter(id => ids.includes(id)).slice(0, question.max || ids.length);
    return known.length ? known : null;
  }
  if (question.type === 'rate') {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
    const levels = SCALES[question.scale].map(level => level.id);
    const rows = question.rows.filter(row => levels.includes(value[row.id])).map(row => [row.id, value[row.id]]);
    return rows.length ? Object.fromEntries(rows) : null;
  }
  const text = typeof value === 'string' ? value.trim().slice(0, question.limit) : '';
  return text || null;
}

// Keeps only answers that still make sense: known options, and follow-ups whose trigger still holds.
export function settledAnswers(raw) {
  const settled = {};
  QUESTIONS.forEach(question => {
    if (question.showIf && !question.showIf(settled)) return;
    const value = cleanValue(question, (raw || {})[question.id], settled);
    if (value !== null) settled[question.id] = value;
  });
  return settled;
}

export const plainAnswers = stamped => Object.fromEntries(
  Object.entries(stamped || {}).filter(([, entry]) => entry && entry.v !== null && entry.v !== undefined).map(([id, entry]) => [id, entry.v]));

export function describeAnswer(question, answers) {
  if (!isAnswered(question, answers)) return [];
  const value = answers[question.id];
  const labelOf = id => optionsOf(question, answers).find(option => option.id === id)?.label;
  if (question.type === 'single') return [labelOf(value)].filter(Boolean);
  if (question.type === 'multi') return value.map(labelOf).filter(Boolean);
  if (question.type === 'text') return [value];
  const levels = SCALES[question.scale];
  return question.rows.filter(row => value[row.id])
    .map(row => `${row.label}: ${levels.find(level => level.id === value[row.id])?.label.toLowerCase()}`);
}
