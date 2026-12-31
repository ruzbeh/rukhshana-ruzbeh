import {JAPAN} from './destinations-japan.js?v=3';
import {VIETNAM} from './destinations-vietnam.js?v=3';

export const COUNTRIES = {
  japan: {id: 'japan', name: 'Japan', currency: 'JPY'},
  vietnam: {id: 'vietnam', name: 'Vietnam', currency: 'USD'}
};
export const DESTINATIONS = Object.fromEntries([...JAPAN, ...VIETNAM].map(place => [place.id, place]));
