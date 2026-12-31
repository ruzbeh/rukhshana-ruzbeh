// Costs are planning estimates for two people in US dollars. `stays` is per night. March is inside the cyclone season.
export default {
  country: {id: 'mauritius', name: 'Mauritius', currency: 'USD'},
  visaPerPerson: {USD: 0},
  entry: 'On an Indian passport, you each get a free 60-day visa stamped on arrival in Mauritius, as long as you carry a return ticket and a hotel booking and have filled in the online All-in-One travel form before you fly.',
  temperatureShift: {w1: 0.3, w2: 0.1, w3: -0.1, w4: -0.3},
  windowNotes: {
    w1: 'The height of the cyclone season. Most storms stay out at sea, but one passing close can shut the airport, the roads and the beaches for two or three days.',
    w2: 'Still one of the wettest stretches of the year: hot, sticky, with heavy showers most afternoons on the east side and in the hills.',
    w4: 'The cyclone season runs to mid May, so the risk is lower but not gone. Easter is on 28 March, and resorts fill for that weekend.'
  },
  check: {label: 'Mauritius entry rules for Indian passports', url: 'https://passport.govmu.org/passport/?page_id=605'},
  sources: [
    {label: 'Mauritius climate normals by station', by: 'Climates to Travel, from weather-service station tables', url: 'https://www.climatestotravel.com/climate/mauritius'},
    {label: 'Port Louis climate table and cyclone months', by: 'World Meteorological Organization figures collected on Wikipedia', url: 'https://en.wikipedia.org/wiki/Geography_of_Mauritius'},
    {label: 'Mumbai to Mauritius fares, March 2027', by: 'Air Mauritius', url: 'https://www.airmauritius.com/flights/en-in/flights-from-mumbai-to-mauritius'},
    {label: 'Visas are issued free of charge', by: 'Passport and Immigration Office, Mauritius', url: 'https://passport.govmu.org/passport/?page_id=620'}
  ],
  destinations: [
    {
      id: 'grandbaie', name: 'Grand Baie', country: 'mauritius', region: 'Rivière du Rempart',
      line: 'A sheltered bay of catamarans, cafés and Tamil temples, on the drier side of the island.',
      does: {neighbourhoods: 0.5, culture: 0.45, food: 0.75, nature: 0.55, shopping: 0.6, scenic: 0.6, outdoors: 0.7, adventure: 0.55, wellness: 0.7, together: 0.7, unique: 0.45, nightlife: 0.65},
      setting: {sea: 1, countryside: 0.3}, evening: 0.65, crowd: 0.5,
      climate: {high: 31.5, low: 23.8, rainyDays: 8, humid: 0.8, sky: 'mixed', source: 'mauritius', note: 'Figures are from Port Louis, 20 km away. Hot and sticky, with short heavy showers. March is inside the cyclone season.'},
      swim: 0.8, kinds: ['waterSport', 'massage'], demands: {steep: 0.05}, unfamiliar: 0.1,
      diet: {vegetarian: 0.9, vegan: 0.7, noRedMeat: 0.9, noSeafood: 0.8, noRaw: 0.95, allergy: 0.6},
      stayBest: {view: 0.8, character: 0.55, resort: 0.9, pool: 0.95, privateBath: 0.45},
      stays: {comfort: ['a small hotel a street back from the bay', 85], character: ['a boutique hotel on the sand at Trou aux Biches', 180], luxury: ['a resort suite on its own cove', 450]},
      daily: {food: 55, activities: 45, local: 28},
      arrive: 'A swim in the lagoon, then dholl puri from a stall.',
      free: 'Beach until the afternoon shower, then a long lunch under cover.',
      days: [
        {title: 'The northern islets', am: 'Catamaran out to Gabriel islet, snorkel on the way', pm: 'Grilled lunch on board, sail back', eve: 'Dinner on the bay', level: 2, suits: ['outdoors', 'scenic', 'together', 'adventure']},
        {title: 'Port Louis and the garden', am: 'Central market and the Aapravasi Ghat landing steps', pm: 'Giant lilies at Pamplemousses, under an umbrella if need be', eve: 'Street food, then a bar', level: 3, suits: ['culture', 'food', 'neighbourhoods', 'shopping']},
        {title: 'Cap Malheureux', am: 'The red-roofed church and the fishermen’s landing', pm: 'Pereybere beach', eve: 'Seafood curry, or a good vegetarian thali', level: 2, suits: ['scenic', 'neighbourhoods', 'food', 'nightlife']},
        {title: 'Under the water', am: 'A first dive or a snorkel at Trou aux Biches', pm: 'Massage for two', eve: 'Sunset drink on the sand', level: 2, suits: ['adventure', 'wellness', 'nature', 'together']}
      ]
    },
    {
      id: 'bellemare', name: 'Belle Mare', country: 'mauritius', region: 'Flacq',
      line: 'A long white beach on a wide turquoise lagoon, with little to do but be in it.',
      does: {neighbourhoods: 0.15, culture: 0.25, food: 0.6, nature: 0.65, shopping: 0.1, scenic: 0.8, outdoors: 0.75, adventure: 0.5, wellness: 0.95, together: 1, unique: 0.4, nightlife: 0.15},
      setting: {sea: 1, countryside: 0.4}, evening: 0.15, crowd: 0.35,
      climate: {high: 30, low: 24, rainyDays: 15, humid: 0.85, sky: 'mixed', source: 'estimate', note: 'Estimated from the airport station. The east faces the wind and takes more rain: showers about every other day, and the first swell if a cyclone passes.'},
      swim: 0.85, kinds: ['waterSport', 'massage'], demands: {steep: 0.05}, unfamiliar: 0.15,
      diet: {vegetarian: 0.85, vegan: 0.65, noRedMeat: 0.9, noSeafood: 0.75, noRaw: 0.95, allergy: 0.65},
      stayBest: {view: 0.95, character: 0.5, resort: 1, pool: 1, privateBath: 0.65},
      stays: {comfort: ['a guesthouse near the public beach', 110], character: ['a low-rise beach hotel in a palm garden', 240], luxury: ['a pool villa on the lagoon', 600]},
      daily: {food: 60, activities: 40, local: 25},
      arrive: 'Shoes off, into the lagoon before the bags are unpacked.',
      free: 'Lagoon, shade, a book. Indoors with tea while the shower passes.',
      days: [
        {title: 'Île aux Cerfs', am: 'Speedboat to the sandbanks before the day boats', pm: 'The waterfall at Grand River South East', eve: 'Dinner at the hotel', level: 2, suits: ['scenic', 'outdoors', 'nature', 'adventure']},
        {title: 'Flacq market', am: 'The island’s biggest open market, Wednesday or Sunday', pm: 'Lagoon and a nap', eve: 'A table on the sand', level: 2, suits: ['food', 'neighbourhoods', 'shopping', 'culture']},
        {title: 'Spa and sand', am: 'Sunrise walk the length of the beach', pm: 'A long treatment for two', eve: 'Nothing planned', level: 1, suits: ['wellness', 'together']}
      ]
    },
    {
      id: 'chamarel', name: 'Chamarel', country: 'mauritius', region: 'Rivière Noire',
      line: 'A village in the green hills, with a tall waterfall, striped earth and the island’s last forest.',
      does: {neighbourhoods: 0.25, culture: 0.4, food: 0.65, nature: 0.9, shopping: 0.1, scenic: 0.85, outdoors: 0.9, adventure: 0.65, wellness: 0.5, together: 0.85, unique: 0.7, nightlife: 0.02},
      setting: {hills: 0.9, countryside: 0.9, water: 0.3}, evening: 0.05, crowd: 0.35,
      climate: {high: 28, low: 21.5, rainyDays: 17, humid: 0.85, sky: 'misty', source: 'estimate', note: 'Estimated from the Vacoas hill station. The wettest month up here: cloud on the ridges, muddy trails, and a waterfall at its fullest.'},
      swim: 0, kinds: ['hiking', 'roadTrip'], demands: {steep: 0.6}, unfamiliar: 0.2,
      diet: {vegetarian: 0.75, vegan: 0.55, noRedMeat: 0.85, noSeafood: 0.8, noRaw: 0.95, allergy: 0.5},
      stayBest: {view: 0.95, character: 0.9, resort: 0.35, pool: 0.7, privateBath: 0.5},
      stays: {comfort: ['a guesthouse in the village', 90], character: ['a hillside lodge looking down to the sea', 200], luxury: ['a forest villa with its own plunge pool', 390]},
      daily: {food: 50, activities: 45, local: 30},
      arrive: 'Rum tasting if it’s raining, the viewpoint if it isn’t.',
      free: 'The veranda, the valley, and the rain on the roof.',
      days: [
        {title: 'Falls and coloured earth', am: 'Chamarel waterfall, then the seven-coloured dunes while the sun is on them', pm: 'Creole lunch at a family table', eve: 'Early night', level: 2, suits: ['nature', 'scenic', 'food', 'unique']},
        {title: 'Black River Gorges', am: 'A forest trail with a guide, as far as the mud allows', pm: 'The sacred lake at Grand Bassin', eve: 'Dinner at the lodge', level: 4, suits: ['outdoors', 'nature', 'culture', 'adventure']}
      ]
    },
    {
      id: 'lemorne', name: 'Le Morne', country: 'mauritius', region: 'Rivière Noire',
      line: 'A great rock standing in a pale lagoon, with the sunset straight off the beach.',
      does: {neighbourhoods: 0.1, culture: 0.45, food: 0.55, nature: 0.8, shopping: 0.05, scenic: 0.9, outdoors: 0.85, adventure: 0.7, wellness: 0.9, together: 1, unique: 0.6, nightlife: 0.1},
      setting: {sea: 1, hills: 0.6, countryside: 0.4}, evening: 0.12, crowd: 0.3,
      climate: {high: 30.5, low: 24, rainyDays: 11, humid: 0.8, sky: 'mixed', source: 'estimate', note: 'Estimated between two stations. Sheltered from the wind, so drier than the east, but still hot, sticky and inside the cyclone season.'},
      swim: 0.85, kinds: ['waterSport', 'hiking', 'massage'], demands: {steep: 0.35}, unfamiliar: 0.15,
      diet: {vegetarian: 0.8, vegan: 0.6, noRedMeat: 0.9, noSeafood: 0.75, noRaw: 0.95, allergy: 0.65},
      stayBest: {view: 1, character: 0.55, resort: 1, pool: 1, privateBath: 0.6},
      stays: {comfort: ['a guesthouse in La Gaulette village', 120], character: ['a beach hotel under the rock', 270], luxury: ['a suite on the lagoon with its own pool', 620]},
      daily: {food: 60, activities: 50, local: 30},
      arrive: 'Walk the beach to the point and watch the sun go into the sea.',
      free: 'Lagoon in the morning, hammock in the afternoon.',
      days: [
        {title: 'Up the rock', am: 'Climb Le Morne Brabant at dawn with a guide, if the trail is dry and open', pm: 'Lagoon and sleep', eve: 'Dinner on the beach', level: 4, suits: ['outdoors', 'adventure', 'scenic', 'culture']},
        {title: 'Dolphins off Tamarin', am: 'An early boat to watch dolphins from a distance', pm: 'Snorkel by Crystal Rock, lunch on board', eve: 'Sunset from the sand', level: 3, suits: ['nature', 'outdoors', 'adventure', 'unique']},
        {title: 'Nothing but the lagoon', am: 'Late breakfast, paddleboards', pm: 'A massage for two', eve: 'A table at the water’s edge', level: 1, suits: ['wellness', 'together']}
      ]
    }
  ],
  routes: [
    {id: 'bellemare-lemorne', name: 'Sunrise lagoon, sunset lagoon', flights: 'mauritius-mauritius', loose: 0.75,
      stops: [{at: 'bellemare', nights: [3, 4, 6]}, {at: 'lemorne', nights: [3, 4, 6]}]},
    {id: 'grandbaie-chamarel-lemorne', name: 'Lively bay, green hills, quiet lagoon', flights: 'mauritius-mauritius', loose: 0.6,
      stops: [{at: 'grandbaie', nights: [3, 3, 4]}, {at: 'chamarel', nights: [2, 2, 3]}, {at: 'lemorne', nights: [2, 3, 5]}]},
    {id: 'grandbaie-bellemare', name: 'The drier bay, then the wide lagoon', flights: 'mauritius-mauritius', loose: 0.8,
      stops: [{at: 'grandbaie', nights: [3, 4, 6]}, {at: 'bellemare', nights: [3, 4, 5]}]}
  ],
  legs: {
    'bellemare>lemorne': {how: 'Private car across the island', kind: 'drive', hours: 1.75, cost: 70},
    'grandbaie>chamarel': {how: 'Private car down the west side and up into the hills', kind: 'drive', hours: 1.75, cost: 70, winding: true},
    'chamarel>lemorne': {how: 'Car down the hairpins to the sea', kind: 'drive', hours: 0.5, cost: 25, winding: true},
    'grandbaie>bellemare': {how: 'Private car through the cane fields', kind: 'drive', hours: 1, cost: 45}
  },
  arrivals: {
    bellemare: {how: 'Car up the east side from the airport', hours: 1, cost: 50},
    grandbaie: {how: 'Car the length of the island from the airport', hours: 1.25, cost: 60}
  },
  departures: {
    lemorne: {how: 'Car along the south to the airport, then home', hours: 1.25, cost: 60},
    bellemare: {how: 'Car down the east side to the airport, then home', hours: 1, cost: 50}
  },
  flights: {
    'mauritius-mauritius': {range: [100000, 175000], nights: 0, out: 'Direct to Mauritius, about 6 hours.', back: 'Direct home from Mauritius.'}
  }
};
