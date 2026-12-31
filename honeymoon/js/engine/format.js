export function rupees(amount) {
  const rounded = Math.round(amount / 1000) * 1000;
  if (rounded >= 100000) return `₹${(rounded / 100000).toFixed(2).replace(/\.?0+$/, '')} lakh`;
  return `₹${rounded.toLocaleString('en-IN')}`;
}

export const rupeesInFull = (amount, nearest = 1000) => `₹${(Math.round(amount / nearest) * nearest).toLocaleString('en-IN')}`;

export function rupeeRange(low, high) {
  const lakh = value => (Math.round(value / 5000) * 5000 / 100000).toFixed(2).replace(/\.?0+$/, '');
  return `₹${lakh(low)} to ${lakh(high)} lakh`;
}

export function listOf(items, joiner = 'and') {
  const words = items.filter(Boolean);
  if (words.length < 2) return words[0] || '';
  const needsComma = words.some(word => word.includes(` ${joiner} `));
  return `${words.slice(0, -1).join(', ')}${needsComma ? ',' : ''} ${joiner} ${words[words.length - 1]}`;
}

export const sentenceCase = text => text ? text[0].toUpperCase() + text.slice(1) : '';
export const nightsText = count => `${count} ${count === 1 ? 'night' : 'nights'}`;
export const hoursText = hours => hours < 1 ? `${Math.round(hours * 60)} minutes` : `about ${String(Math.round(hours * 2) / 2).replace('.5', '½')} ${hours < 1.25 ? 'hour' : 'hours'}`;
// The planner's texts speak to the two of you. On the page you read together, the same lines are in your own voice.
export const inOurVoice = text => text.replace(/\bYour\b/g, 'Our').replace(/\bYou\b/g, 'We').replace(/\byour\b/g, 'our').replace(/\b(of|for|to|with|lets|let|near) you\b/g, '$1 us').replace(/\byou\b/g, 'we');
export const lowerFirst = text => text ? text[0].toLowerCase() + text.slice(1) : '';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const shortDateText = date => `${WEEKDAYS[date.getUTCDay()]} ${date.getUTCDate()} ${MONTHS[date.getUTCMonth()].slice(0, 3)}`;
export const spanText = (from, to) => `${shortDateText(from)} to ${shortDateText(to)}`;
export const dateText = date => `${WEEKDAYS[date.getUTCDay()]} ${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}`;
