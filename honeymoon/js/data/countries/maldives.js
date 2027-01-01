// Costs are planning estimates for two people in US dollars. `stays` is per night with taxes, service charge and green tax; a seaplane or speedboat return is split between the way in and the way out.
export default {
  country: {id: 'maldives', name: 'Maldives', currency: 'USD'},
  visaPerPerson: {USD: 0},
  entry: 'On an Indian passport, you each get a free 30-day visa on arrival in the Maldives, and must file the free online traveller declaration within 96 hours before you land and again before you leave.',
  temperatureShift: {w1: -0.2, w2: -0.1, w3: 0.1, w4: 0.2},
  windowNotes: {
    w1: 'Ramadan is expected to last until about 9 March 2027. Resorts carry on as normal; on Fulidhoo the cafés shut by day and the island wakes after sunset.',
    w2: 'Eid is expected on 9 or 10 March 2027: a holiday on inhabited islands, with public boats and shops on short hours for a few days.'
  },
  check: {label: 'Maldives traveller declaration and entry rules', url: 'https://imuga.immigration.gov.mv/'},
  sources: [
    {label: 'Free 30-day visa on arrival for all nationalities', by: 'High Commission of the Maldives, London', url: 'https://www.maldiveshighcommission.uk/index.php/maldives/maldives-visa-and-passport-information'},
    {label: 'Malé climate normals, 1991 to 2020', by: 'World Meteorological Organization station table collected on Wikipedia', url: 'https://en.wikipedia.org/wiki/Mal%C3%A9#Climate'},
    {label: 'Mumbai to Malé fares', by: 'Kayak', url: 'https://www.kayak.co.in/flight-routes/Mumbai-Chhatrapati-Shivaji-BOM/Male-MLE'},
    {label: 'Green tax per person per night', by: 'Maldives Inland Revenue Authority', url: 'https://mira.gov.mv/Pages/View/FAQ_GreenTax'},
    {label: 'Seaplane and speedboat transfer prices', by: 'Trip Cabinet', url: 'https://tripcabinet.com/blog/maldives-resort-transfer-cost-seaplane-speedboat'}
  ],
  destinations: [
    {
      id: 'kaafu', name: 'Malé Atoll', country: 'maldives', region: 'Kaafu, a speedboat from the airport',
      line: 'A resort island half an hour by speedboat from the runway, so no day is lost.',
      does: {neighbourhoods: 0.02, culture: 0.1, food: 0.6, nature: 0.8, shopping: 0.02, scenic: 0.9, outdoors: 0.75, adventure: 0.65, wellness: 0.95, together: 1, unique: 0.75, nightlife: 0.15},
      setting: {sea: 1}, evening: 0.2, crowd: 0.3,
      climate: {high: 31.6, low: 26.8, rainyDays: 5, humid: 0.76, sky: 'clear', source: 'maldives', note: 'The end of the dry season: hot, sunny and calm, with the sea about 29°C.'},
      swim: 1, kinds: ['waterSport', 'massage'], demands: {steep: 0, boats: true}, unfamiliar: 0.15,
      diet: {vegetarian: 0.85, vegan: 0.7, noRedMeat: 0.95, noSeafood: 0.8, noRaw: 0.95, allergy: 0.8},
      stayBest: {view: 0.95, character: 0.6, resort: 1, pool: 0.95, privateBath: 0.85},
      stays: {comfort: ['a beach room on a small resort island', 330], character: ['a villa on stilts over the lagoon', 560], luxury: ['an overwater villa with its own pool and a butler', 1500]},
      daily: {food: 140, activities: 90, local: 0},
      arrive: 'Off the plane, onto a boat, into the lagoon before lunch.',
      free: 'From the sand into the water and back, all day.',
      days: [
        {title: 'The house reef', am: 'Snorkel the reef edge with the resort’s marine biologist', pm: 'Shade, book, lagoon', eve: 'Dinner on the sand', level: 2, suits: ['nature', 'outdoors', 'together']},
        {title: 'Out by dhoni', am: 'A first dive, or snorkel with turtles on an outer reef', pm: 'A treatment for two over the water', eve: 'Sunset cruise looking for dolphins', level: 3, suits: ['adventure', 'wellness', 'scenic', 'nature']},
        {title: 'A sandbank and nobody else', am: 'Late breakfast in the villa', pm: 'Dropped on a sandbank with a picnic and a parasol', eve: 'Stars from the deck', level: 1, suits: ['together', 'unique', 'scenic']}
      ]
    },
    {
      id: 'baa', name: 'Baa Atoll', country: 'maldives', region: 'Maalhosmadulu, a seaplane north-west of Malé',
      line: 'A protected atoll of small quiet islands, reached by half an hour in a seaplane.',
      does: {neighbourhoods: 0.02, culture: 0.1, food: 0.7, nature: 0.9, shopping: 0.02, scenic: 1, outdoors: 0.7, adventure: 0.65, wellness: 1, together: 1, unique: 0.9, nightlife: 0.1},
      setting: {sea: 1}, evening: 0.15, crowd: 0.15,
      climate: {high: 31.5, low: 26.8, rainyDays: 5, humid: 0.76, sky: 'clear', source: 'estimate', note: 'Estimated from Malé, 120 km away. Calm and clear. The famous manta gathering at Hanifaru runs from May to November, not in March.'},
      swim: 1, kinds: ['waterSport', 'massage'], demands: {steep: 0, boats: true}, unfamiliar: 0.15,
      diet: {vegetarian: 0.85, vegan: 0.75, noRedMeat: 0.95, noSeafood: 0.8, noRaw: 0.95, allergy: 0.85},
      stayBest: {view: 1, character: 0.8, resort: 1, pool: 1, privateBath: 0.95},
      stays: {comfort: ['a beach villa on a low-key resort island', 520], character: ['a villa over the lagoon with a plunge pool', 850], luxury: ['a large villa in the trees with its own beach', 2400]},
      daily: {food: 170, activities: 110, local: 0},
      arrive: 'The seaplane lands on the lagoon. Shoes come off for the week.',
      free: 'Barefoot from bed to reef to hammock.',
      days: [
        {title: 'Reef and lagoon', am: 'Snorkel the house reef: turtles, reef sharks, clouds of fish', pm: 'Paddleboard or kayak round the island', eve: 'Dinner under the palms', level: 2, suits: ['nature', 'outdoors', 'together']},
        {title: 'The outer reefs', am: 'A dive or guided snorkel on a coral pinnacle', pm: 'A long spa afternoon', eve: 'Open-air cinema on the beach', level: 3, suits: ['adventure', 'nature', 'wellness', 'unique']},
        {title: 'Dolphins and a sandbank', am: 'Breakfast on a sandbank', pm: 'Nothing', eve: 'Sunset sail with spinner dolphins', level: 1, suits: ['scenic', 'together', 'unique']},
        {title: 'An island that isn’t a resort', am: 'Boat to a village island: lacquer work, tea, the mosque from outside', pm: 'Back to the lagoon', eve: 'Maldivian curry night', level: 2, suits: ['culture', 'neighbourhoods', 'food']}
      ]
    },
    {
      id: 'ari', name: 'Ari Atoll', country: 'maldives', region: 'Alifu Dhaalu, a seaplane south-west of Malé',
      line: 'The southern rim of a big atoll, where whale sharks cruise the reef all year.',
      does: {neighbourhoods: 0.02, culture: 0.1, food: 0.6, nature: 1, shopping: 0.02, scenic: 0.9, outdoors: 0.75, adventure: 0.8, wellness: 0.9, together: 1, unique: 0.9, nightlife: 0.15},
      setting: {sea: 1}, evening: 0.2, crowd: 0.25,
      climate: {high: 31.5, low: 26.8, rainyDays: 5, humid: 0.76, sky: 'clear', source: 'estimate', note: 'Estimated from Malé, 100 km away. Calm, clear water. Whale sharks are wild: likely, never promised.'},
      swim: 1, kinds: ['waterSport', 'massage'], demands: {steep: 0, boats: true}, unfamiliar: 0.15,
      diet: {vegetarian: 0.85, vegan: 0.7, noRedMeat: 0.95, noSeafood: 0.8, noRaw: 0.95, allergy: 0.8},
      stayBest: {view: 1, character: 0.7, resort: 1, pool: 1, privateBath: 0.9},
      stays: {comfort: ['a beach villa on a mid-size resort island', 400], character: ['a villa over the water, steps down into the lagoon', 680], luxury: ['an overwater villa with its own pool', 1800]},
      daily: {food: 150, activities: 120, local: 0},
      arrive: 'Twenty-five minutes over the atolls with your nose on the window.',
      free: 'Steps from the deck into the lagoon. Repeat.',
      days: [
        {title: 'Looking for whale sharks', am: 'By boat along the outer reef, mask ready', pm: 'Sleep and shade', eve: 'Dinner on the jetty', level: 3, suits: ['nature', 'adventure', 'unique']},
        {title: 'Mantas and turtles', am: 'Snorkel a manta cleaning station', pm: 'A treatment for two', eve: 'Sunset by dhoni', level: 3, suits: ['nature', 'outdoors', 'wellness', 'scenic']},
        {title: 'Under the surface', am: 'A first dive in the lagoon, or the reef wall if you’re certified', pm: 'Paddleboards', eve: 'Night snorkel off the house reef', level: 3, suits: ['adventure', 'outdoors']},
        {title: 'Just the two of you', am: 'Floating breakfast, if you must', pm: 'A picnic on a sandbank', eve: 'A table on the beach', level: 1, suits: ['together', 'wellness', 'scenic']}
      ]
    },
    {
      id: 'fulidhoo', name: 'Fulidhoo', country: 'maldives', region: 'Vaavu Atoll',
      line: 'A tiny lived-in island of sand lanes and swings, with a guesthouse instead of a resort. No alcohol.',
      does: {neighbourhoods: 0.45, culture: 0.4, food: 0.45, nature: 0.9, shopping: 0.05, scenic: 0.9, outdoors: 0.85, adventure: 0.75, wellness: 0.35, together: 0.8, unique: 0.8, nightlife: 0.02},
      setting: {sea: 1}, evening: 0.1, crowd: 0.25,
      climate: {high: 31.5, low: 26.8, rainyDays: 5, humid: 0.76, sky: 'clear', source: 'estimate', note: 'Estimated from Malé, 55 km north. Swimwear only on the marked beach; cover up in the village.'},
      swim: 0.95, kinds: ['waterSport'], demands: {steep: 0, boats: true}, unfamiliar: 0.3,
      diet: {vegetarian: 0.55, vegan: 0.45, noRedMeat: 0.95, noSeafood: 0.45, noRaw: 0.95, allergy: 0.4},
      stayBest: {view: 0.7, character: 0.65, resort: 0.1, pool: 0.05, privateBath: 0.05},
      stays: {comfort: ['a simple guesthouse room in the village', 80], character: ['a small beachfront guesthouse', 135], luxury: ['the best sea-view room on the island', 220]},
      daily: {food: 35, activities: 80, local: 0},
      arrive: 'Bags on a wheelbarrow, bare feet on sand lanes.',
      free: 'The beach, a swing in the shade, tea when the boats come in.',
      days: [
        {title: 'Sharks and rays', am: 'Snorkel with nurse sharks off Alimatha', pm: 'Stingrays come to the shallows by the jetty', eve: 'Tuna curry, or dal, at the guesthouse', level: 3, suits: ['nature', 'adventure', 'unique']},
        {title: 'Sandbank day', am: 'Boat to an empty sandbank with a picnic', pm: 'Snorkel a reef on the way home', eve: 'Drums on the beach if the island band is out', level: 2, suits: ['scenic', 'together', 'outdoors', 'culture']},
        {title: 'Island time', am: 'Walk the whole island in twenty minutes', pm: 'Tea and short eats with the neighbours', eve: 'Night fishing from a dhoni', level: 1, suits: ['neighbourhoods', 'culture', 'together']}
      ]
    }
  ],
  routes: [
    {id: 'kaafu', name: 'One island, a short boat from the airport', flights: 'male-male', loose: 0.3,
      stops: [{at: 'kaafu', nights: [5, 7, 11]}]},
    {id: 'fulidhoo-ari', name: 'A village island, then a villa over the water', flights: 'male-male', loose: 0.35,
      stops: [{at: 'fulidhoo', nights: [2, 3, 4]}, {at: 'ari', nights: [4, 5, 7]}]},
    {id: 'kaafu-baa', name: 'Two islands, the second by seaplane', flights: 'male-male', loose: 0.25,
      stops: [{at: 'kaafu', nights: [2, 3, 4]}, {at: 'baa', nights: [4, 5, 7]}]}
  ],
  legs: {
    'kaafu>baa': {how: 'Speedboat back to the airport, then a seaplane', kind: 'flight', hours: 2.5, cost: 695},
    'fulidhoo>ari': {how: 'Speedboat back to Malé, then a seaplane', kind: 'flight', hours: 4, cost: 625}
  },
  arrivals: {
    kaafu: {how: 'Resort speedboat from the airport jetty', hours: 0.75, cost: 180},
    fulidhoo: {how: 'Scheduled speedboat from Malé, one or two sailings a day', hours: 2, cost: 110},
    baa: {how: 'Seaplane from Malé; they fly in daylight only, so land by early afternoon', hours: 2, cost: 515},
    ari: {how: 'Seaplane from Malé; they fly in daylight only, so land by early afternoon', hours: 1.75, cost: 515}
  },
  departures: {
    kaafu: {how: 'Resort speedboat to the airport, then home', hours: 0.75, cost: 180},
    fulidhoo: {how: 'Scheduled speedboat to Malé, then home', hours: 2, cost: 110},
    baa: {how: 'Seaplane to Malé, then home', hours: 2, cost: 515, kind: 'flight'},
    ari: {how: 'Seaplane to Malé, then home', hours: 1.75, cost: 515, kind: 'flight'}
  },
  flights: {
    'male-male': {range: [46000, 78000], nights: 0, out: 'Direct to Malé, about 3 hours.', back: 'Direct home from Malé.'}
  }
};
