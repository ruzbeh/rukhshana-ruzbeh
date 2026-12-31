const SVG = 'http://www.w3.org/2000/svg';

function build(node, props, children) {
  Object.entries(props || {}).forEach(([name, value]) => {
    if (value === null || value === undefined || value === false) return;
    if (name === 'on') Object.entries(value).forEach(([event, handler]) => node.addEventListener(event, handler));
    else if (name === 'style') Object.entries(value).forEach(([property, setting]) => node.style.setProperty(property, setting));
    else if (['value', 'checked', 'disabled'].includes(name) && name in node) node[name] = value;
    else node.setAttribute(name, value === true ? '' : value);
  });
  node.append(...children.flat(Infinity).filter(shown));
  return node;
}

const shown = child => child !== null && child !== undefined && child !== false && child !== '';
// Like replaceChildren, but leaves out the empty parts instead of printing the word “null”.
export const fill = (node, ...children) => node.replaceChildren(...children.flat(Infinity).filter(shown));

export const el = (tag, props, ...children) => build(document.createElement(tag), props, children);
export const svg = (tag, props, ...children) => build(document.createElementNS(SVG, tag), props, children);

const ICONS = {
  back: 'M15 5l-7 7 7 7',
  down: 'M6 9l6 6 6-6',
  tick: 'M5 12.5l4.5 4.5L19 7.5',
  menu: 'M5 8h14M5 16h14',
  close: 'M6 6l12 12M18 6L6 18',
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z',
  copy: 'M9 9h10v11H9zM5 15V4h10',
  save: 'M7 4h10v16l-5-4-5 4z',
  print: 'M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z',
  alert: 'M12 4l9 16H3zM12 10v4.5M12 17.2v.1',
  chat: 'M5 19.5l1-3.7a7.6 7.6 0 1 1 3 2.7z'
};
export const icon = name => svg('svg', {class: 'icon', viewBox: '0 0 24 24', 'aria-hidden': 'true'}, svg('path', {d: ICONS[name]}));

export const button = (label, onClick, {kind = 'plain', iconName, ...props} = {}) =>
  el('button', {type: 'button', class: `button button-${kind}`, on: {click: onClick}, ...props}, iconName ? icon(iconName) : null, el('span', {}, label));

export const words = (...paragraphs) => paragraphs.filter(Boolean).map(text => el('p', {}, text));
export const list = (items, className) => el('ul', {class: className}, items.map(item => el('li', {}, item)));

export async function busy(target, action) {
  if (target.getAttribute('aria-busy') === 'true') return;
  target.setAttribute('aria-busy', 'true');
  try {
    await action();
  } finally {
    target.removeAttribute('aria-busy');
  }
}

let toastTimer;
export function toast(message) {
  const holder = document.getElementById('toast');
  holder.textContent = message;
  holder.dataset.open = 'true';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { delete holder.dataset.open; }, 3800);
}

const PROBLEMS = {
  'not set up': 'Saving isn’t connected yet, so this can’t start.',
  offline: 'Can’t reach the server. Check your connection and try again.',
  busy: 'It’s busy for a moment. Please try again.',
  full: 'There’s no room for another private link right now.',
  'no session': 'This link doesn’t open anything. Check that all of it was copied.',
  locked: 'Please enter your PIN again.',
  'too few': 'Answer at least eight questions before sending.',
  'enough rounds': 'You’ve already answered three rounds of extra questions.',
  'round closed': 'You’ve both answered these already.'
};
export const problemText = error => PROBLEMS[error?.code] || 'Something went wrong. Please try again.';
