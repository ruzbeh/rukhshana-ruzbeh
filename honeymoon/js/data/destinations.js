import {JAPAN} from './destinations-japan.js?v=10';
import {VIETNAM} from './destinations-vietnam.js?v=10';
import {MORE_COUNTRIES} from './countries/index.js?v=10';

// The only countries the planner suggests. The rest stay loaded so a trip seen before this list changed can still be opened.
export const OFFERED = ['japan', 'vietnam', 'taiwan'];
// What the list was before, oldest first, so an earlier ranking can be shown the way it was. When OFFERED changes, add the list it replaces here.
export const OFFERED_BEFORE = [
  {until: Date.parse('2026-12-31T23:25:00+05:30'), countries: ['japan', 'vietnam']},
  {until: Date.parse('2027-01-02T16:23:00+05:30'), countries: ['japan', 'vietnam', 'thailand', 'bali', 'srilanka', 'maldives', 'mauritius', 'seychelles', 'italy', 'greece', 'switzerland', 'turkey', 'korea', 'newzealand']}
];
export const offeredAt = at => (OFFERED_BEFORE.find(({until}) => at < until) || {countries: OFFERED}).countries;
export const COUNTRIES = {
  japan: {id: 'japan', name: 'Japan', currency: 'JPY'},
  vietnam: {id: 'vietnam', name: 'Vietnam', currency: 'USD'},
  ...Object.fromEntries(MORE_COUNTRIES.map(({country}) => [country.id, country]))
};
export const DESTINATIONS = Object.fromEntries([...JAPAN, ...VIETNAM, ...MORE_COUNTRIES.flatMap(({destinations}) => destinations)].map(place => [place.id, place]));
