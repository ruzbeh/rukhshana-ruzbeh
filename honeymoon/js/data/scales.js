// Two places in a plan, not two particular people: each plan brings its own names. The ids stay because the first plan is stored under them.
export const PEOPLE = {
  rukhshana: {id: 'rukhshana', name: 'Rukhshana'},
  ruzbeh: {id: 'ruzbeh', name: 'Ruzbeh'}
};
export const PEOPLE_IDS = Object.keys(PEOPLE);
export const NAME_LIMIT = 24;
const NAMES_BEFORE_PLANS_HAD_THEM = Object.fromEntries(PEOPLE_IDS.map(id => [id, PEOPLE[id].name]));
export const useNames = names => PEOPLE_IDS.forEach(id => { PEOPLE[id].name = (names || NAMES_BEFORE_PLANS_HAD_THEM)[id]; });
export const coupleNames = () => PEOPLE_IDS.map(id => PEOPLE[id].name).join(' & ');
export const partnerOf = person => PEOPLE_IDS.find(id => id !== person);

export const IMPORTANCE = [
  {id: 'must', label: 'Must have', weight: 4, enthusiasm: 3},
  {id: 'love', label: 'Would love', weight: 3, enthusiasm: 2},
  {id: 'nice', label: 'Nice to have', weight: 1.5, enthusiasm: 1},
  {id: 'flexible', label: 'Flexible', weight: 0, enthusiasm: 0},
  {id: 'notInterested', label: 'Not interested', weight: 1, enthusiasm: -1},
  {id: 'avoid', label: 'Strongly prefer to avoid', weight: 2.5, enthusiasm: -2},
  {id: 'unsure', label: 'Not sure', weight: null, enthusiasm: null}
];

export const COMFORT = [
  {id: 'happy', label: 'Happy with it', value: 1},
  {id: 'fine', label: 'Fine if it’s worth it', value: 0.8},
  {id: 'sometimes', label: 'Only if there’s no better way', value: 0.45},
  {id: 'no', label: 'I’d rather not', value: 0.1},
  {id: 'unsure', label: 'Not sure', value: null}
];

export const SCALES = {importance: IMPORTANCE, comfort: COMFORT};
export const importanceOf = id => IMPORTANCE.find(level => level.id === id) || null;
export const comfortOf = id => COMFORT.find(level => level.id === id) || null;

// `skippable`: a route can offer this without making anyone take part, so disliking it costs little.
export const EXPERIENCES = {
  neighbourhoods: {label: 'Wandering local neighbourhoods', short: 'local neighbourhoods', portrait: 'happiest exploring on foot'},
  culture: {label: 'Traditions, craft and historic places', short: 'culture and history', portrait: 'curious about how a place came to be'},
  food: {label: 'Local food, markets and cafés', short: 'local food and cafés', portrait: 'led by good food'},
  nature: {label: 'Time in big natural landscapes', short: 'natural landscapes', portrait: 'drawn to open landscapes'},
  shopping: {label: 'Shopping', short: 'shopping', portrait: 'glad of a good shop', skippable: true},
  scenic: {label: 'Journeys that are beautiful in themselves', short: 'scenic journeys', portrait: 'fond of a beautiful journey'},
  outdoors: {label: 'Gentle outdoors: walks, cycling, boats', short: 'gentle outdoor days', portrait: 'better for some fresh air'},
  adventure: {label: 'Something that raises your pulse', short: 'adventure', portrait: 'ready for a little adventure', skippable: true},
  wellness: {label: 'Spa, baths and wellness', short: 'spa and wellness', portrait: 'keen to be properly looked after', skippable: true},
  together: {label: 'Quiet time for the two of you', short: 'quiet time for two', portrait: 'protective of time for just the two of you'},
  unique: {label: 'Something you couldn’t do anywhere else', short: 'one-of-a-kind experiences', portrait: 'looking for something you’ve never done before'},
  nightlife: {label: 'Evenings out: bars, music, late nights', short: 'evenings out', portrait: 'up for a late night', skippable: true}
};

export const STAY_QUALITIES = {
  luxury: {label: 'A luxurious room', short: 'a luxurious room'},
  privacy: {label: 'Real privacy', short: 'real privacy'},
  view: {label: 'A view worth waking up for', short: 'a view worth waking up for'},
  character: {label: 'A small place with character', short: 'a small place with character'},
  fullService: {label: 'A larger hotel with everything on site', short: 'a hotel with everything on site'},
  pool: {label: 'A pool', short: 'a pool'}
};

export const SETTINGS = {
  sea: {label: 'By the sea', short: 'the sea'},
  hills: {label: 'Among hills or mountains', short: 'hills and mountains'},
  countryside: {label: 'Deep in the countryside', short: 'open countryside'},
  oldTown: {label: 'In a small, old town', short: 'small old towns'},
  bigCity: {label: 'In a big, busy city', short: 'a big city'},
  water: {label: 'Beside a lake or river', short: 'a lake or river'}
};
