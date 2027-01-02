import {el, svg} from './dom.js?v=10';
import {PEOPLE, PEOPLE_IDS} from '../data/scales.js?v=10';
import {COST_LABELS} from '../engine/planner.js?v=10';
import {rupees, rupeeRange, sentenceCase} from '../engine/format.js?v=10';

const LOWEST = -2;
const HIGHEST = 3;
const along = value => (value - LOWEST) / (HIGHEST - LOWEST) * 100;

export const peopleKey = () => el('ul', {class: 'key'}, PEOPLE_IDS.map(id => el('li', {}, el('span', {class: `key-dot fill-${id}`, 'aria-hidden': 'true'}), PEOPLE[id].name)));

const RADIUS = {1: 9, 2: 14, 3: 19};
function overlapMark(levels) {
  const [first, second] = levels.map(level => RADIUS[level]);
  const middle = 40;
  const apart = (first + second) * 0.32;
  return svg('svg', {class: 'overlap', viewBox: '0 0 80 42', 'aria-hidden': 'true'},
    svg('circle', {cx: middle - apart, cy: 21, r: first, class: `overlap-circle paint-${PEOPLE_IDS[0]}`}),
    svg('circle', {cx: middle + apart, cy: 21, r: second, class: `overlap-circle paint-${PEOPLE_IDS[1]}`}));
}

const levelWords = levels => {
  const [first, second] = levels.map(level => ['', 'nice to have', 'would love', 'must have'][level]);
  return first === second ? `Both: ${first}` : PEOPLE_IDS.map((id, index) => `${PEOPLE[id].name}: ${[first, second][index]}`).join(' · ');
};

export const overlapList = topics => el('ul', {class: 'overlaps'}, topics.map(topic => el('li', {}, overlapMark(topic.levels),
  el('span', {class: 'overlap-text'}, el('strong', {}, sentenceCase(topic.label)), el('span', {}, levelWords(topic.levels))))));

const sideLine = (value, word, person) => {
  const from = Math.min(along(0), along(value ?? 0));
  const width = Math.abs(along(value ?? 0) - along(0));
  return el('div', {class: 'side-line'},
    el('span', {class: 'side-track', 'aria-hidden': 'true'},
      value === null ? null : value === 0 ? el('span', {class: `side-dot fill-${person}`, style: {left: `${along(0)}%`}})
        : el('span', {class: `side-bar fill-${person} ${value < 0 ? 'side-bar-left' : 'side-bar-right'}`, style: {left: `${from}%`, width: `${width}%`}})),
    el('span', {class: `side-word${value === null ? ' side-unknown' : ''}`}, el('span', {class: 'unseen'}, `${PEOPLE[person].name}: `), word));
};

const total = row => row.values.reduce((sum, value) => sum + (value ?? 0), 0);

export const preferenceBars = rows => el('div', {class: 'sides'},
  el('div', {class: 'side-scale', 'aria-hidden': 'true'}, el('span', {class: 'side-scale-track'},
    [[LOWEST, 'Avoid'], [0, 'Flexible'], [HIGHEST, 'Must have']].map(([value, label]) => el('span', {style: {left: `${along(value)}%`}}, label)))),
  [...rows].sort((a, b) => total(b) - total(a)).map(row => el('div', {class: 'side-row'}, el('h4', {}, row.label), row.values.map((value, index) => sideLine(value, row.words[index], PEOPLE_IDS[index])))));

export const spectrums = rows => el('div', {class: 'spectrums'}, rows.map(({label, from, to, positions, words}) => {
  const close = positions.every(at => at !== null) && Math.abs(positions[0] - positions[1]) < 0.05;
  return el('div', {class: 'spectrum'}, el('h4', {}, label),
    el('div', {class: 'spectrum-line', 'aria-hidden': 'true'}, positions.map((at, index) => at === null ? null
      : el('span', {class: `spectrum-dot fill-${PEOPLE_IDS[index]}`, style: {left: `${at * 100}%`, '--nudge': close ? `${index ? 6 : -6}px` : '0px'}}))),
    el('div', {class: 'spectrum-ends', 'aria-hidden': 'true'}, el('span', {}, from), el('span', {}, to)),
    el('ul', {class: 'spectrum-words'}, words.map((word, index) => el('li', {}, el('span', {class: `key-dot fill-${PEOPLE_IDS[index]}`, 'aria-hidden': 'true'}), el('span', {}, el('span', {class: 'unseen'}, `${PEOPLE[PEOPLE_IDS[index]].name}: `), word)))));
}));

export const meter = ({label, score, word, tone}) => el('div', {class: 'meter'},
  el('span', {class: 'meter-name'}, label),
  el('span', {class: 'meter-track', 'aria-hidden': 'true'}, el('span', {class: `meter-bar fill-${tone}`, style: {width: `${Math.round(score ?? 0)}%`}})),
  el('span', {class: 'meter-word'}, word));

const niceTop = amount => Math.ceil(amount / 100000) * 100000;

export function costRanges(matches, nameOf, limit) {
  const top = niceTop(Math.max(...matches.map(({cost}) => cost.high), limit || 0));
  const at = amount => amount / top * 100;
  const step = top > 800000 ? 400000 : 200000;
  const ticks = Array.from({length: Math.floor(top / step) + 1}, (_, index) => index * step);
  return el('div', {class: 'ranges'},
    limit ? el('p', {class: 'range-note'}, el('span', {class: 'range-limit-key', 'aria-hidden': 'true'}), `The lower of your two comfortable totals: ${rupees(limit)}`) : null,
    matches.map((match, index) => el('div', {class: 'range'},
      el('div', {class: 'range-name'}, el('span', {}, `${index + 1}. ${nameOf(match)}`), el('span', {class: 'range-total'}, rupeeRange(match.cost.low, match.cost.high))),
      el('div', {class: 'range-track', 'aria-hidden': 'true'},
        el('span', {class: 'range-bar', style: {left: `${at(match.cost.low)}%`, width: `${at(match.cost.high - match.cost.low)}%`}}),
        el('span', {class: 'range-middle', style: {left: `${at(match.cost.total)}%`}}),
        limit ? el('span', {class: 'range-limit', style: {left: `${at(limit)}%`}}) : null))),
    el('div', {class: 'range-axis', 'aria-hidden': 'true'}, ticks.map(tick => el('span', {style: {left: `${at(tick)}%`}}, tick ? `₹${tick / 100000}L` : '0'))));
}

const thousands = amount => `₹${(Math.round(amount / 1000) * 1000).toLocaleString('en-IN')}`;

export const costTable = (matches, nameOf) => el('div', {class: 'table-scroll', tabindex: 0, role: 'region', 'aria-label': 'Estimated costs for two, by route'}, el('table', {class: 'costs'},
  el('thead', {}, el('tr', {}, el('th', {scope: 'col'}, 'For two people'), matches.map((match, index) => el('th', {scope: 'col'}, el('span', {class: 'costs-rank'}, String(index + 1)), nameOf(match))))),
  el('tbody', {}, Object.entries(COST_LABELS).map(([id, label]) => el('tr', {}, el('th', {scope: 'row'}, label), matches.map(({cost}) => el('td', {}, thousands(cost.parts[id])))))),
  el('tfoot', {}, el('tr', {}, el('th', {scope: 'row'}, 'Middle estimate'), matches.map(({cost}) => el('td', {}, thousands(cost.total)))),
    el('tr', {}, el('th', {scope: 'row'}, 'Likely range'), matches.map(({cost}) => el('td', {}, rupeeRange(cost.low, cost.high)))))));
