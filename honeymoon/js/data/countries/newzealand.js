// Costs are planning estimates for two people in US dollars. `stays` is per night; `local` includes a hire car where you drive yourselves.
export default {
  country: {id: 'newzealand', name: 'New Zealand', currency: 'USD'},
  visaPerPerson: {USD: 256},
  entry: 'On an Indian passport, you each need a New Zealand visitor visa, applied for online a good month before you travel.',
  temperatureShift: {w1: 0.8, w2: 0.3, w3: -0.2, w4: -0.8},
  windowNotes: {
    w1: 'Late summer: the warmest water, the longest evenings, and the last of the peak-season crowds.',
    w4: 'Early autumn: cooler, quieter, and the first gold in the poplars and willows around Wanaka and Arrowtown. Full colour comes in April. Easter falls on 26 to 29 March 2027: a four-day holiday with fuller roads and rooms, and many shops and restaurants shut on Good Friday and Easter Sunday.'
  },
  check: {label: 'New Zealand visitor visa', url: 'https://www.immigration.govt.nz/visas/visitor-visa/'},
  sources: [
    {label: 'New Zealand climate averages, 1991 to 2020', by: 'NIWA station tables collected on Wikipedia', url: 'https://en.wikipedia.org/wiki/Queenstown,_New_Zealand#Climate'},
    {label: 'Mumbai to Queenstown fares', by: 'Singapore Airlines', url: 'https://www.singaporeair.com/en-in/flights-from-mumbai-to-queenstown'},
    {label: 'Mumbai to Auckland fares', by: 'Cheapflights', url: 'https://www.in.cheapflights.com/flights/Mumbai-BOM/Auckland-AKL.SQ.ksp'},
    {label: 'Great Walks season, 2026 to 2027', by: 'Department of Conservation', url: 'https://www.doc.govt.nz/milfordtrack'}
  ],
  destinations: [
    {
      id: 'queenstown', name: 'Queenstown', country: 'newzealand', region: 'Otago',
      line: 'A small, lively town on a deep blue lake, walled in by mountains.',
      does: {neighbourhoods: 0.45, culture: 0.2, food: 0.7, nature: 0.85, shopping: 0.4, scenic: 0.95, outdoors: 0.95, adventure: 1, wellness: 0.6, together: 0.75, unique: 0.65, nightlife: 0.6},
      setting: {water: 0.95, hills: 0.95, countryside: 0.4}, evening: 0.7, crowd: 0.65,
      climate: {high: 19.1, low: 7.3, rainyDays: 7, humid: 0.5, sky: 'mixed', source: 'newzealand', note: 'Warm in the sun, cool the moment it goes; a southerly can bring a day of rain and fresh snow on the tops.'},
      swim: 0.1, kinds: ['hiking', 'waterSport', 'roadTrip', 'massage'], demands: {steep: 0.5}, unfamiliar: 0.15,
      diet: {vegetarian: 0.85, vegan: 0.75, noRedMeat: 0.85, noSeafood: 0.9, noRaw: 0.95, allergy: 0.8},
      stayBest: {view: 1, character: 0.75, resort: 0.8, pool: 0.5, privateBath: 0.75},
      stays: {comfort: ['a lake-view apartment up the hill', 180], character: ['a small lodge with a fire and a hot tub', 320], luxury: ['a lakeside suite facing the Remarkables', 780]},
      daily: {food: 110, activities: 150, local: 70},
      arrive: 'Walk the lakefront, find a burger or a glass of pinot, sleep.',
      free: 'Lake path in the morning, hot pool in the afternoon.',
      days: [
        {title: 'Up the lake to Glenorchy', am: 'The lakeside road, stopping wherever you like', pm: 'A short walk in beech forest at the head of the lake', eve: 'Dinner back in town', level: 2, suits: ['scenic', 'nature', 'together', 'outdoors']},
        {title: 'The brave day', am: 'Jet boat through a canyon, or the bungy bridge if one of you insists', pm: 'Gondola and luge above town', eve: 'Bars on the waterfront', level: 3, suits: ['adventure', 'unique', 'nightlife']},
        {title: 'Arrowtown and the vines', am: 'The gold-rush street and river path at Arrowtown', pm: 'Pinot noir tastings in Gibbston', eve: 'Private cedar hot pool over the river gorge', level: 2, suits: ['food', 'neighbourhoods', 'wellness', 'together']},
        {title: 'A hill of your own', am: 'Queenstown Hill, or the harder climb to Ben Lomond saddle', pm: 'Lake swim for the hardy, coffee for the rest', eve: 'The old steamship at sunset', level: 4, suits: ['outdoors', 'nature', 'scenic', 'adventure']}
      ]
    },
    {
      id: 'wanaka', name: 'Wanaka', country: 'newzealand', region: 'Otago',
      line: 'Queenstown’s quieter sister: a still lake, a famous lone tree and big empty valleys.',
      does: {neighbourhoods: 0.45, culture: 0.2, food: 0.7, nature: 0.95, shopping: 0.3, scenic: 0.95, outdoors: 0.95, adventure: 0.75, wellness: 0.6, together: 0.9, unique: 0.55, nightlife: 0.3},
      setting: {water: 0.95, hills: 0.9, countryside: 0.6}, evening: 0.35, crowd: 0.4,
      climate: {high: 20.7, low: 8.1, rainyDays: 6, humid: 0.45, sky: 'clear', source: 'estimate', note: 'Temperatures are the published averages; rain days are estimated. Usually the most settled month, with the first autumn colour at the very end.'},
      swim: 0.15, kinds: ['hiking', 'waterSport', 'roadTrip'], demands: {steep: 0.55}, unfamiliar: 0.15,
      diet: {vegetarian: 0.85, vegan: 0.75, noRedMeat: 0.85, noSeafood: 0.9, noRaw: 0.95, allergy: 0.8},
      stayBest: {view: 0.95, character: 0.8, resort: 0.55, pool: 0.35, privateBath: 0.65},
      stays: {comfort: ['a motel suite a street back from the lake', 150], character: ['a lodge among vines above the water', 270], luxury: ['a high-country retreat with its own outdoor bath', 650]},
      daily: {food: 95, activities: 80, local: 65},
      arrive: 'Down to the lake with fish and chips for the sunset.',
      free: 'Kayak if it is calm, watch the sails if it is not.',
      days: [
        {title: 'Into the Matukituki', am: 'Drive the valley to Rob Roy glacier track', pm: 'Walk up through beech to the ice view', eve: 'Pizza and local wine', level: 4, suits: ['outdoors', 'nature', 'scenic', 'adventure']},
        {title: 'Lake day', am: 'Paddle or boat to Mou Waho island', pm: 'Vineyard lunch above the lake', eve: 'The little cinema with sofas and warm cookies', level: 2, suits: ['together', 'nature', 'food', 'unique']},
        {title: 'One big view', am: 'Isthmus Peak or the short climb up Mount Iron', pm: 'The blue pools on the Haast road', eve: 'Outdoor bath under the stars', level: 3, suits: ['outdoors', 'scenic', 'wellness']}
      ]
    },
    {
      id: 'teanau', name: 'Te Anau', country: 'newzealand', region: 'Fiordland',
      line: 'The lakeside doorstep to Milford and Doubtful Sound, with rainforest across the water.',
      does: {neighbourhoods: 0.2, culture: 0.2, food: 0.45, nature: 1, shopping: 0.1, scenic: 1, outdoors: 0.95, adventure: 0.7, wellness: 0.35, together: 0.85, unique: 0.9, nightlife: 0.1},
      setting: {water: 0.95, hills: 0.95, sea: 0.5, countryside: 0.5}, evening: 0.15, crowd: 0.45,
      climate: {high: 18.1, low: 7.3, rainyDays: 11, humid: 0.6, sky: 'mixed', source: 'estimate', note: 'Temperatures are the published averages; rain days are estimated. The fiords themselves are among the wettest places in the country, and rain is when the waterfalls are best.'},
      swim: 0.03, kinds: ['hiking', 'caves', 'roadTrip', 'waterSport'], demands: {steep: 0.45, boats: true}, unfamiliar: 0.15,
      diet: {vegetarian: 0.7, vegan: 0.55, noRedMeat: 0.8, noSeafood: 0.85, noRaw: 0.95, allergy: 0.7},
      stayBest: {view: 0.9, character: 0.7, resort: 0.4, pool: 0.1, privateBath: 0.45},
      stays: {comfort: ['a lakefront motel', 140], character: ['a small lodge looking over the lake', 250], luxury: ['a log-built lodge, dinner included', 620]},
      daily: {food: 85, activities: 170, local: 65},
      arrive: 'Lakefront walk as the mountains go dark.',
      free: 'Late breakfast and the lake path to the bird sanctuary.',
      days: [
        {title: 'The road to Milford', am: 'Leave early: mirror lakes, the tunnel, the valley', pm: 'Cruise the fiord under the waterfalls', eve: 'Venison or a vegetable pie back in town', level: 3, suits: ['scenic', 'nature', 'unique', 'together']},
        {title: 'Doubtful Sound', am: 'Boat across Manapouri and over the pass', pm: 'Hours on a silent fiord, engines off for a while', eve: 'Early night', level: 2, suits: ['nature', 'scenic', 'together', 'unique']},
        {title: 'A piece of the Kepler', am: 'Water taxi to Brod Bay, walk the forest shore', pm: 'Glow-worm caves by boat', eve: 'The stars from the jetty', level: 3, suits: ['outdoors', 'nature', 'adventure']}
      ]
    },
    {
      id: 'tekapo', name: 'Tekapo', country: 'newzealand', region: 'Canterbury high country',
      line: 'A milky turquoise lake under the Southern Alps, with some of the darkest night skies on earth.',
      does: {neighbourhoods: 0.15, culture: 0.25, food: 0.45, nature: 0.95, shopping: 0.05, scenic: 1, outdoors: 0.85, adventure: 0.55, wellness: 0.65, together: 0.9, unique: 0.9, nightlife: 0.05},
      setting: {water: 0.95, hills: 0.85, countryside: 0.85}, evening: 0.1, crowd: 0.5,
      climate: {high: 19.5, low: 6, rainyDays: 5, humid: 0.4, sky: 'clear', source: 'newzealand', note: 'Dry and sunny with cold nights. The upper Hooker valley track at Aoraki was shut for a new bridge through 2026, so check it has reopened.'},
      swim: 0.03, kinds: ['hiking', 'hotSpring', 'roadTrip'], demands: {steep: 0.4}, unfamiliar: 0.15,
      diet: {vegetarian: 0.7, vegan: 0.55, noRedMeat: 0.8, noSeafood: 0.85, noRaw: 0.9, allergy: 0.7},
      stayBest: {view: 1, character: 0.7, resort: 0.4, pool: 0.25, privateBath: 0.6},
      stays: {comfort: ['a lake-view motel unit', 150], character: ['a glass-fronted cabin facing the water', 280], luxury: ['a lodge with a skylight over the bed', 680]},
      daily: {food: 85, activities: 90, local: 65},
      arrive: 'Stretch your legs along the lake, then wait for the stars.',
      free: 'Hot pools, a book, the colour of the water.',
      days: [
        {title: 'To the foot of Aoraki', am: 'Drive beside Pukaki to Mount Cook village', pm: 'The Hooker valley track towards the glacier lake, as far as it is open', eve: 'Back for a late, simple dinner', level: 4, suits: ['outdoors', 'scenic', 'nature', 'adventure']},
        {title: 'Water by day, sky by night', am: 'Walk up Mount John for coffee at the top', pm: 'Hot pools above the lake', eve: 'A guided night at the observatory', level: 2, suits: ['unique', 'wellness', 'together', 'scenic']}
      ]
    },
    {
      id: 'rotorua', name: 'Rotorua', country: 'newzealand', region: 'Taupo volcanic plateau',
      line: 'Steaming ground, hot pools and redwoods, in the heartland of Maori culture.',
      does: {neighbourhoods: 0.3, culture: 0.7, food: 0.55, nature: 0.75, shopping: 0.25, scenic: 0.6, outdoors: 0.75, adventure: 0.8, wellness: 0.95, together: 0.7, unique: 0.9, nightlife: 0.25},
      setting: {water: 0.8, countryside: 0.6, hills: 0.35}, evening: 0.35, crowd: 0.5,
      climate: {high: 21.1, low: 11.1, rainyDays: 8, humid: 0.65, sky: 'mixed', source: 'newzealand', note: 'Mild and green. The town smells of sulphur, which you stop noticing after a day.'},
      swim: 0.1, kinds: ['hotSpring', 'massage', 'hiking', 'caves', 'waterSport'], demands: {steep: 0.25}, unfamiliar: 0.15,
      diet: {vegetarian: 0.8, vegan: 0.7, noRedMeat: 0.85, noSeafood: 0.9, noRaw: 0.95, allergy: 0.75},
      stayBest: {view: 0.7, character: 0.7, resort: 0.7, pool: 0.75, privateBath: 0.85},
      stays: {comfort: ['a motel with its own mineral pool', 120], character: ['a lakeside lodge among tree ferns', 230], luxury: ['a private lodge on its own bay', 720]},
      daily: {food: 85, activities: 130, local: 60},
      arrive: 'Straight into a hot pool by the lake.',
      free: 'Soak, eat, soak.',
      days: [
        {title: 'Steam and song', am: 'Geysers and mud pools at Te Puia', pm: 'Mineral pools on the lake edge', eve: 'A Maori village evening: welcome, song, a meal from the earth oven', level: 2, suits: ['culture', 'unique', 'wellness', 'food']},
        {title: 'Among the redwoods', am: 'Walk or cycle the redwood forest', pm: 'Raft or kayak the Kaituna, or the treetop walkway', eve: 'The forest lanterns after dark', level: 3, suits: ['outdoors', 'adventure', 'nature']},
        {title: 'Coloured pools', am: 'Wai-O-Tapu’s orange and green terraces', pm: 'A hot stream in the bush, free and unfenced', eve: 'Mud bath and a private pool', level: 2, suits: ['nature', 'scenic', 'wellness', 'together']}
      ]
    },
    {
      id: 'abeltasman', name: 'Abel Tasman', country: 'newzealand', region: 'Nelson Tasman',
      line: 'Golden coves and green water, reached on foot or by water taxi.',
      does: {neighbourhoods: 0.25, culture: 0.3, food: 0.65, nature: 0.95, shopping: 0.15, scenic: 0.9, outdoors: 0.95, adventure: 0.65, wellness: 0.5, together: 0.9, unique: 0.6, nightlife: 0.1},
      setting: {sea: 1, countryside: 0.6, hills: 0.4}, evening: 0.15, crowd: 0.35,
      climate: {high: 22, low: 10, rainyDays: 6, humid: 0.5, sky: 'clear', source: 'estimate', note: 'Temperatures are from Motueka nearby; rain days are estimated. One of the sunniest corners of the country, with the sea at about 18°C.'},
      swim: 0.4, kinds: ['hiking', 'waterSport'], demands: {steep: 0.35, boats: true}, unfamiliar: 0.15,
      diet: {vegetarian: 0.75, vegan: 0.65, noRedMeat: 0.85, noSeafood: 0.8, noRaw: 0.95, allergy: 0.7},
      stayBest: {view: 0.85, character: 0.8, resort: 0.5, pool: 0.4, privateBath: 0.5},
      stays: {comfort: ['a beach motel at Kaiteriteri', 140], character: ['a lodge inside the park, reached by boat', 260], luxury: ['a hillside villa over the bay', 620]},
      daily: {food: 85, activities: 110, local: 45},
      arrive: 'Shoes off on the sand before dinner.',
      free: 'One cove, one picnic, one swim if you are brave.',
      days: [
        {title: 'Boat in, walk out', am: 'Water taxi past the seal colony to Bark Bay', pm: 'Walk the coast track to Anchorage, cove by cove', eve: 'Fish, or wood-fired pizza, in Marahau', level: 3, suits: ['outdoors', 'nature', 'scenic', 'together']},
        {title: 'By kayak', am: 'Paddle with a guide to Split Apple Rock and beyond', pm: 'Beach lunch and a sail back', eve: 'Sunset from the deck', level: 3, suits: ['adventure', 'outdoors', 'nature', 'unique']},
        {title: 'Orchards and studios', am: 'Nelson’s Saturday market, or the potters and glassblowers of Mapua', pm: 'Cellar doors and a long lunch', eve: 'Quiet night', level: 1, suits: ['food', 'shopping', 'culture', 'neighbourhoods']}
      ]
    },
    {
      id: 'waiheke', name: 'Waiheke', country: 'newzealand', region: 'Hauraki Gulf',
      line: 'A vineyard island forty minutes by ferry from Auckland, all olive groves and small beaches.',
      does: {neighbourhoods: 0.55, culture: 0.3, food: 0.8, nature: 0.6, shopping: 0.3, scenic: 0.75, outdoors: 0.65, adventure: 0.3, wellness: 0.65, together: 0.95, unique: 0.5, nightlife: 0.25},
      setting: {sea: 0.95, countryside: 0.75, hills: 0.35}, evening: 0.35, crowd: 0.45,
      climate: {high: 23.5, low: 13.3, rainyDays: 8, humid: 0.65, sky: 'mixed', source: 'estimate', note: 'Temperatures are the published averages; rain days are estimated. Grape harvest month, with the sea at its warmest, about 20°C.'},
      swim: 0.4, kinds: ['waterSport', 'massage', 'hiking'], demands: {steep: 0.25}, unfamiliar: 0.15,
      diet: {vegetarian: 0.85, vegan: 0.75, noRedMeat: 0.9, noSeafood: 0.8, noRaw: 0.9, allergy: 0.8},
      stayBest: {view: 0.95, character: 0.85, resort: 0.6, pool: 0.65, privateBath: 0.7},
      stays: {comfort: ['a studio above Oneroa beach', 170], character: ['a cottage among the vines', 320], luxury: ['a clifftop lodge with its own plunge pool', 820]},
      daily: {food: 120, activities: 90, local: 40},
      arrive: 'The ferry out as the sun drops, then a glass of something local.',
      free: 'Beach in the morning, vineyard lunch that lasts until four.',
      days: [
        {title: 'Three cellar doors', am: 'Swim or stroll at Oneroa', pm: 'A driver takes you between hilltop vineyards', eve: 'Sunset dinner looking back at the city', level: 1, suits: ['food', 'together', 'scenic']},
        {title: 'Headland walk', am: 'The coast path round Church Bay', pm: 'Olive oil tasting and the village galleries', eve: 'Fish and chips on the sand', level: 3, suits: ['outdoors', 'nature', 'neighbourhoods', 'shopping']},
        {title: 'The far end', am: 'Zipline over the forest, or kayak from Onetangi', pm: 'Empty beaches at the eastern end', eve: 'A massage, then nothing', level: 3, suits: ['adventure', 'outdoors', 'wellness', 'unique']}
      ]
    }
  ],
  routes: [
    {id: 'queenstown-teanau', name: 'Mountain town, then the fiords', flights: 'queenstown-queenstown', loose: 0.7,
      stops: [{at: 'queenstown', nights: [3, 4, 6]}, {at: 'teanau', nights: [2, 3, 4]}]},
    {id: 'tekapo-wanaka-queenstown', name: 'Turquoise lakes by road', flights: 'christchurch-queenstown', loose: 0.65,
      stops: [{at: 'tekapo', nights: [2, 2, 3]}, {at: 'wanaka', nights: [2, 3, 4]}, {at: 'queenstown', nights: [3, 4, 5]}]},
    {id: 'tekapo-wanaka-teanau-queenstown', name: 'The great southern drive', flights: 'christchurch-queenstown', loose: 0.45,
      stops: [{at: 'tekapo', nights: [2, 2, 3]}, {at: 'wanaka', nights: [2, 2, 3]}, {at: 'teanau', nights: [1, 2, 3]}, {at: 'queenstown', nights: [2, 3, 3]}]},
    {id: 'rotorua-waiheke', name: 'Hot pools, then a vineyard island', flights: 'auckland-auckland', loose: 0.75,
      stops: [{at: 'rotorua', nights: [3, 3, 5]}, {at: 'waiheke', nights: [3, 4, 5]}]},
    {id: 'waiheke-abeltasman-queenstown', name: 'Island, golden coast, mountains', flights: 'auckland-queenstown', loose: 0.4,
      stops: [{at: 'waiheke', nights: [2, 3, 4]}, {at: 'abeltasman', nights: [2, 3, 4]}, {at: 'queenstown', nights: [3, 3, 4]}]}
  ],
  legs: {
    'queenstown>teanau': {how: 'Drive yourselves along the lake and across open country', kind: 'drive', hours: 2.25, cost: 25},
    'tekapo>wanaka': {how: 'Drive yourselves over the Lindis Pass', kind: 'drive', hours: 2.5, cost: 30},
    'wanaka>queenstown': {how: 'Drive yourselves over the Crown Range', kind: 'drive', hours: 1.25, cost: 15, winding: true},
    'wanaka>teanau': {how: 'Drive yourselves south through the Kawarau gorge', kind: 'drive', hours: 3.25, cost: 40},
    'teanau>queenstown': {how: 'Drive yourselves back across open country', kind: 'drive', hours: 2.25, cost: 25},
    'rotorua>waiheke': {how: 'Drive to Auckland, return the car, then the ferry', kind: 'drive', hours: 4.75, cost: 95},
    'waiheke>abeltasman': {how: 'Ferry to Auckland, flight to Nelson, then an hour by car', kind: 'flight', hours: 6, cost: 340},
    'abeltasman>queenstown': {how: 'Flight from Nelson, changing in Christchurch', kind: 'flight', hours: 6, cost: 430}
  },
  arrivals: {
    queenstown: {how: 'Collect the car at the airport, fifteen minutes to town', hours: 0.5, cost: 10},
    tekapo: {how: 'Collect the car at Christchurch airport and drive inland', hours: 3, cost: 35},
    rotorua: {how: 'Collect the car at Auckland airport and drive south', hours: 3, cost: 35},
    waiheke: {how: 'Car to the pier, then the ferry across the gulf', hours: 2, cost: 95}
  },
  departures: {
    queenstown: {how: 'Return the car at Queenstown airport, then home', hours: 0.5, cost: 10},
    teanau: {how: 'Drive back to Queenstown airport, then home', hours: 2.25, cost: 25},
    waiheke: {how: 'Ferry and car to Auckland airport, then home', hours: 2, cost: 95}
  },
  flights: {
    'queenstown-queenstown': {range: [235000, 330000], nights: 2, out: 'Two stops to Queenstown, usually through Singapore and Auckland, about 24 to 30 hours; there is no direct flight from India.', back: 'Home from Queenstown the same way, about 26 to 32 hours.'},
    'christchurch-queenstown': {range: [225000, 320000], nights: 2, out: 'One or two stops to Christchurch, usually through Singapore, about 20 to 26 hours; there is no direct flight from India.', back: 'Home from Queenstown with two stops, about 26 to 32 hours.'},
    'auckland-auckland': {range: [190000, 275000], nights: 2, out: 'One stop to Auckland, usually through Singapore, about 19 to 24 hours; there is no direct flight from India.', back: 'Home from Auckland with one stop, about 20 to 26 hours.'},
    'auckland-queenstown': {range: [215000, 305000], nights: 2, out: 'One stop to Auckland, usually through Singapore, about 19 to 24 hours; there is no direct flight from India.', back: 'Home from Queenstown with two stops, about 26 to 32 hours.'}
  }
};
