import {JAPAN} from './destinations-japan.js?v=8';
import {VIETNAM} from './destinations-vietnam.js?v=8';
import {MORE_COUNTRIES} from './countries/index.js?v=8';

// The only countries the planner suggests. The rest stay loaded so a trip seen before this list changed can still be opened.
export const OFFERED = ['japan', 'vietnam', 'taiwan'];
export const COUNTRIES = {
  japan: {id: 'japan', name: 'Japan', currency: 'JPY'},
  vietnam: {id: 'vietnam', name: 'Vietnam', currency: 'USD'},
  ...Object.fromEntries(MORE_COUNTRIES.map(({country}) => [country.id, country]))
};
export const DESTINATIONS = Object.fromEntries([...JAPAN, ...VIETNAM, ...MORE_COUNTRIES.flatMap(({destinations}) => destinations)].map(place => [place.id, place]));
