import {JAPAN} from './destinations-japan.js?v=6';
import {VIETNAM} from './destinations-vietnam.js?v=6';
import {MORE_COUNTRIES} from './countries/index.js?v=6';

export const COUNTRIES = {
  japan: {id: 'japan', name: 'Japan', currency: 'JPY'},
  vietnam: {id: 'vietnam', name: 'Vietnam', currency: 'USD'},
  ...Object.fromEntries(MORE_COUNTRIES.map(({country}) => [country.id, country]))
};
export const DESTINATIONS = Object.fromEntries([...JAPAN, ...VIETNAM, ...MORE_COUNTRIES.flatMap(({destinations}) => destinations)].map(place => [place.id, place]));
