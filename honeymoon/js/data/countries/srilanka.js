// Costs are planning estimates for two people in US dollars. `stays` is per night; cars are a private car with a driver.
export default {
  country: {id: 'srilanka', name: 'Sri Lanka', currency: 'USD'},
  visaPerPerson: {USD: 0},
  entry: 'On an Indian passport, you each need a free electronic travel authorisation (ETA) for Sri Lanka, applied for online before you travel.',
  temperatureShift: {w1: -0.3, w2: -0.1, w3: 0.1, w4: 0.3},
  check: {label: 'Sri Lanka ETA for Indian passports', url: 'https://www.eta.gov.lk/'},
  sources: [
    {label: 'Sri Lanka ETA fees by nationality', by: 'Department of Immigration and Emigration, Sri Lanka', url: 'https://www.eta.gov.lk/slvisa/visainfo/fees.jsp?locale=en_US'},
    {label: 'Sri Lanka climate averages', by: 'Station tables collected on Wikipedia', url: 'https://en.wikipedia.org/wiki/Nuwara_Eliya#Climate'},
    {label: 'Mumbai to Colombo fares', by: 'Skyscanner', url: 'https://www.skyscanner.co.in/routes/bom/cmba/mumbai-to-colombo.html'},
    {label: 'Hill-country trains running again between Nanu Oya and Badulla, June 2026', by: 'News 1st', url: 'https://english.newsfirst.lk/2026/06/20/badullananu-oya-train-services-resume-today'}
  ],
  destinations: [
    {
      id: 'sigiriya', name: 'Sigiriya', country: 'srilanka', region: 'Matale, the cultural triangle',
      line: 'A palace on top of a rock, cave temples and ruined capitals in dry forest.',
      does: {neighbourhoods: 0.2, culture: 0.9, food: 0.5, nature: 0.8, shopping: 0.1, scenic: 0.85, outdoors: 0.85, adventure: 0.55, wellness: 0.6, together: 0.7, unique: 0.85, nightlife: 0.05},
      setting: {countryside: 1, water: 0.5, hills: 0.3}, evening: 0.05, crowd: 0.6,
      climate: {high: 34.8, low: 23.5, rainyDays: 5, humid: 0.6, sky: 'clear', source: 'srilanka', note: 'Hot and dry. Figures are from Anuradhapura, 70 km away. Climb at opening time, not at noon.'},
      swim: 0, kinds: ['hiking', 'caves', 'massage'], demands: {steep: 0.7}, unfamiliar: 0.2,
      diet: {vegetarian: 0.85, vegan: 0.8, noRedMeat: 0.9, noSeafood: 0.8, noRaw: 0.95, allergy: 0.45},
      stayBest: {view: 0.9, character: 0.85, resort: 0.7, pool: 0.9, privateBath: 0.5},
      stays: {comfort: ['a garden guesthouse with a pool', 60], character: ['a cottage looking at the rock', 140], luxury: ['a water villa with its own plunge pool', 380]},
      daily: {food: 30, activities: 50, local: 30},
      arrive: 'Pool first, then a first look at the rock above the trees.',
      free: 'Pool, a village lunch on a banana leaf, an ayurvedic massage.',
      days: [
        {title: 'The rock at opening time', am: 'Up Sigiriya’s 1,200 steps before the heat', pm: 'Pool and a long rest', eve: 'Sunset from Pidurangala, the rock next door', level: 4, suits: ['culture', 'outdoors', 'scenic', 'unique']},
        {title: 'Painted caves and elephants', am: 'Dambulla’s cave temples', pm: 'Jeep among wild elephants at Hurulu or Kaudulla', eve: 'Rice and curry at the hotel', level: 3, suits: ['culture', 'nature', 'adventure']},
        {title: 'The lost capital', am: 'Polonnaruwa’s ruins by bicycle', pm: 'Village lunch, back by the lakes', eve: 'Early night', level: 3, suits: ['culture', 'outdoors', 'nature']}
      ]
    },
    {
      id: 'kandy', name: 'Kandy', country: 'srilanka', region: 'Mahaweli valley',
      line: 'The last royal capital, round a lake, with drums at the temple each evening.',
      does: {neighbourhoods: 0.55, culture: 0.85, food: 0.6, nature: 0.6, shopping: 0.45, scenic: 0.6, outdoors: 0.5, adventure: 0.2, wellness: 0.6, together: 0.6, unique: 0.65, nightlife: 0.2},
      setting: {hills: 0.6, water: 0.6, oldTown: 0.5, bigCity: 0.3}, evening: 0.3, crowd: 0.55,
      climate: {high: 30, low: 18, rainyDays: 8, humid: 0.7, sky: 'mixed', source: 'srilanka', note: 'Warm days, fresh nights, a shower some afternoons.'},
      swim: 0, kinds: ['massage', 'hiking'], demands: {steep: 0.3}, unfamiliar: 0.15,
      diet: {vegetarian: 0.9, vegan: 0.8, noRedMeat: 0.9, noSeafood: 0.8, noRaw: 0.95, allergy: 0.5},
      stayBest: {view: 0.85, character: 0.9, resort: 0.55, pool: 0.75, privateBath: 0.3},
      stays: {comfort: ['a guesthouse above the lake', 55], character: ['an old manor house in the hills', 130], luxury: ['a hilltop villa hotel with a long pool', 300]},
      daily: {food: 32, activities: 35, local: 18},
      arrive: 'Once round the lake on foot, then the evening drums.',
      free: 'A verandah, a pot of tea, the hills going blue.',
      days: [
        {title: 'Temple and lake', am: 'Temple of the Tooth at the morning offering', pm: 'Market, gem and batik shops, tea by the lake', eve: 'Kandyan drummers and dancers', level: 2, suits: ['culture', 'neighbourhoods', 'shopping']},
        {title: 'Gardens and three temples', am: 'Peradeniya’s botanical gardens', pm: 'Old temples among the paddy at Embekke and Lankatilaka', eve: 'Dinner on a terrace over the valley', level: 2, suits: ['nature', 'culture', 'together', 'outdoors']}
      ]
    },
    {
      id: 'nuwaraeliya', name: 'Nuwara Eliya', country: 'srilanka', region: 'Ceylon tea country',
      line: 'Tea estates and planters’ bungalows at 1,900 metres, with a fire lit at night.',
      does: {neighbourhoods: 0.35, culture: 0.4, food: 0.45, nature: 0.85, shopping: 0.2, scenic: 0.9, outdoors: 0.85, adventure: 0.4, wellness: 0.45, together: 0.8, unique: 0.75, nightlife: 0.05},
      setting: {hills: 1, countryside: 0.7, water: 0.3}, evening: 0.1, crowd: 0.35,
      climate: {high: 22.3, low: 10.8, rainyDays: 7, humid: 0.78, sky: 'mixed', source: 'srilanka', note: 'Bright mornings, cloud after lunch, cold nights. Take a jumper.'},
      swim: 0, kinds: ['hiking'], demands: {steep: 0.4}, unfamiliar: 0.2,
      diet: {vegetarian: 0.8, vegan: 0.7, noRedMeat: 0.9, noSeafood: 0.85, noRaw: 0.95, allergy: 0.45},
      stayBest: {view: 0.9, character: 0.95, resort: 0.4, pool: 0.15, privateBath: 0.35},
      stays: {comfort: ['a small hotel in town', 65], character: ['a planter’s bungalow on a tea estate', 160], luxury: ['a colonial hill-club hotel suite', 330]},
      daily: {food: 34, activities: 35, local: 20},
      arrive: 'Tea on the lawn, then a fire in the room.',
      free: 'A walk between the tea bushes, cake at four.',
      days: [
        {title: 'How tea is made', am: 'Walk an estate with the pluckers, then the factory', pm: 'Tasting, and high tea at an old hotel', eve: 'Fireside dinner', level: 2, suits: ['unique', 'scenic', 'food', 'together']},
        {title: 'World’s End', am: 'Horton Plains at dawn, to the cliff edge before cloud', pm: 'Sleep it off', eve: 'Soup and an early night', level: 4, suits: ['nature', 'outdoors', 'scenic', 'adventure']}
      ]
    },
    {
      id: 'ella', name: 'Ella', country: 'srilanka', region: 'Uva hills',
      line: 'A small hill village at the end of the famous train ride, all views and short walks.',
      does: {neighbourhoods: 0.45, culture: 0.3, food: 0.6, nature: 0.9, shopping: 0.15, scenic: 0.95, outdoors: 0.95, adventure: 0.6, wellness: 0.55, together: 0.8, unique: 0.8, nightlife: 0.35},
      setting: {hills: 1, countryside: 0.7}, evening: 0.4, crowd: 0.6,
      climate: {high: 27, low: 16, rainyDays: 8, humid: 0.7, sky: 'mixed', source: 'estimate', note: 'Estimated from Badulla, lower down the valley. Clear mornings, a shower some afternoons.'},
      swim: 0, kinds: ['hiking', 'massage'], demands: {steep: 0.6}, unfamiliar: 0.15,
      diet: {vegetarian: 0.9, vegan: 0.85, noRedMeat: 0.9, noSeafood: 0.85, noRaw: 0.95, allergy: 0.5},
      stayBest: {view: 1, character: 0.85, resort: 0.5, pool: 0.7, privateBath: 0.35},
      stays: {comfort: ['a family guesthouse facing the gap', 50], character: ['a chalet in a tea estate', 135], luxury: ['a hilltop bungalow with a few rooms', 380]},
      daily: {food: 30, activities: 28, local: 14},
      arrive: 'Off the train, onto a balcony, facing the gap in the hills.',
      free: 'Balcony breakfast, a cooking class, a short walk for the sunset.',
      days: [
        {title: 'Little Adam’s Peak and the bridge', am: 'An easy climb through tea for the view', pm: 'Nine Arch Bridge when a train is due', eve: 'Rice and ten curries in the village', level: 3, suits: ['scenic', 'outdoors', 'nature', 'food']},
        {title: 'Ella Rock', am: 'Along the railway line and up, with a guide', pm: 'Massage and a nap', eve: 'A quiet bar on the main street', level: 4, suits: ['outdoors', 'adventure', 'wellness']},
        {title: 'Lipton’s Seat', am: 'Tuk-tuk through the estates above Haputale', pm: 'Tea factory, then a waterfall', eve: 'Dinner at the guesthouse', level: 2, suits: ['scenic', 'unique', 'together']}
      ]
    },
    {
      id: 'yala', name: 'Yala', country: 'srilanka', region: 'Ruhuna, the dry south-east',
      line: 'Scrub, lagoons and granite by the sea, with leopards, elephants and sloth bears.',
      does: {neighbourhoods: 0.05, culture: 0.3, food: 0.45, nature: 0.95, shopping: 0.02, scenic: 0.7, outdoors: 0.7, adventure: 0.75, wellness: 0.35, together: 0.75, unique: 0.9, nightlife: 0.02},
      setting: {countryside: 1, sea: 0.4, water: 0.5}, evening: 0.03, crowd: 0.6,
      climate: {high: 31.9, low: 24.3, rainyDays: 4, humid: 0.78, sky: 'clear', source: 'srilanka', note: 'Dry and hot, which brings animals to the waterholes. Figures are from Hambantota, 50 km west. The sea here is too rough to swim in.'},
      swim: 0.05, kinds: [], demands: {steep: 0.05}, unfamiliar: 0.2,
      diet: {vegetarian: 0.8, vegan: 0.7, noRedMeat: 0.9, noSeafood: 0.8, noRaw: 0.95, allergy: 0.45},
      stayBest: {view: 0.8, character: 0.9, resort: 0.6, pool: 0.75, privateBath: 0.4},
      stays: {comfort: ['a lodge by the lake at Tissamaharama', 75], character: ['a tented camp at the edge of the park', 230], luxury: ['a domed tent in the dunes by the sea', 650]},
      daily: {food: 30, activities: 125, local: 10},
      arrive: 'Lunch, the pool, then the first jeep out at three.',
      free: 'The pool through the hot hours, then the lake as the sky goes pink.',
      days: [
        {title: 'Leopard country', am: 'Into the park at first light, the busy central block', pm: 'Pool and a sleep', eve: 'Dinner outdoors by lantern', level: 3, suits: ['nature', 'adventure', 'unique']},
        {title: 'The quiet side', am: 'A second drive in a block with fewer jeeps', pm: 'Kataragama’s shrine at the evening offering', eve: 'Early night', level: 3, suits: ['nature', 'culture', 'adventure', 'together']}
      ]
    },
    {
      id: 'galle', name: 'Galle', country: 'srilanka', region: 'Galle district',
      line: 'A walled sea fort of lanes, verandahs and cafés, with beaches ten minutes away.',
      does: {neighbourhoods: 0.9, culture: 0.8, food: 0.8, nature: 0.5, shopping: 0.7, scenic: 0.75, outdoors: 0.6, adventure: 0.35, wellness: 0.7, together: 0.9, unique: 0.7, nightlife: 0.4},
      setting: {oldTown: 1, sea: 0.85, countryside: 0.3}, evening: 0.45, crowd: 0.55,
      climate: {high: 31.6, low: 24.6, rainyDays: 7, humid: 0.78, sky: 'clear', source: 'srilanka', note: 'This coast is in season: hot, sticky by noon, the sea calm and about 28°C.'},
      swim: 0.65, kinds: ['massage', 'waterSport'], demands: {steep: 0.05}, unfamiliar: 0.15,
      diet: {vegetarian: 0.85, vegan: 0.8, noRedMeat: 0.9, noSeafood: 0.7, noRaw: 0.95, allergy: 0.55},
      stayBest: {view: 0.85, character: 1, resort: 0.75, pool: 0.85, privateBath: 0.45},
      stays: {comfort: ['a guesthouse inside the fort', 70], character: ['a restored merchant’s house with a courtyard pool', 175], luxury: ['a grand old hotel on the ramparts', 480]},
      daily: {food: 45, activities: 30, local: 14},
      arrive: 'The rampart walk at sunset, with half the town.',
      free: 'Lane to lane, then a verandah and a lime soda.',
      days: [
        {title: 'Inside the walls', am: 'The fort’s lanes, churches and lighthouse before the heat', pm: 'Shops, then the pool', eve: 'Ramparts at sunset, dinner in a courtyard', level: 2, suits: ['neighbourhoods', 'culture', 'shopping', 'together']},
        {title: 'Beach and lagoon', am: 'A swim at Jungle Beach or Unawatuna', pm: 'Slow boat on Koggala lake to the cinnamon island', eve: 'Seafood, or a very good vegetable curry', level: 2, suits: ['outdoors', 'nature', 'food']},
        {title: 'Inland by bicycle', am: 'Paddy fields and village lanes behind the coast', pm: 'A tea estate that grows white tea, then a massage', eve: 'Cocktails on a rooftop in the fort', level: 3, suits: ['outdoors', 'unique', 'wellness', 'nightlife']}
      ]
    },
    {
      id: 'mirissa', name: 'Mirissa', country: 'srilanka', region: 'Matara district',
      line: 'A palm-backed bay with warm water, blue whales offshore and dinner on the sand.',
      does: {neighbourhoods: 0.35, culture: 0.2, food: 0.7, nature: 0.85, shopping: 0.15, scenic: 0.8, outdoors: 0.85, adventure: 0.7, wellness: 0.75, together: 0.95, unique: 0.7, nightlife: 0.5},
      setting: {sea: 1, countryside: 0.35}, evening: 0.5, crowd: 0.55,
      climate: {high: 31.6, low: 24.6, rainyDays: 7, humid: 0.78, sky: 'clear', source: 'srilanka', note: 'In season. Figures are from Galle, 35 km away. The sea is about 28°C; some beaches have a strong shore break, so ask where to swim.'},
      swim: 0.8, kinds: ['waterSport', 'massage'], demands: {steep: 0.1}, unfamiliar: 0.15,
      diet: {vegetarian: 0.8, vegan: 0.75, noRedMeat: 0.9, noSeafood: 0.65, noRaw: 0.95, allergy: 0.5},
      stayBest: {view: 0.95, character: 0.75, resort: 0.85, pool: 0.95, privateBath: 0.5},
      stays: {comfort: ['a guesthouse a lane back from the beach', 60], character: ['a small villa hotel above the bay', 150], luxury: ['a clifftop villa with its own pool', 520]},
      daily: {food: 40, activities: 40, local: 12},
      arrive: 'Into the sea, then a king coconut under the palms.',
      free: 'Swim, hammock, swim, and a table on the sand.',
      days: [
        {title: 'Whales at dawn', am: 'Out by boat for blue whales and dolphins, with a careful operator', pm: 'Sleep, then the beach', eve: 'Grilled fish or curry with your feet in the sand', level: 3, suits: ['nature', 'adventure', 'unique']},
        {title: 'Along the bays', am: 'A surf lesson at Weligama, or snorkel with turtles', pm: 'Coconut Tree Hill and Secret Beach', eve: 'Beach bars as the lights come on', level: 3, suits: ['outdoors', 'adventure', 'scenic', 'nightlife']},
        {title: 'Nothing at all', am: 'Late breakfast', pm: 'An ayurvedic treatment for two', eve: 'Sunset from Parrot Rock, a slow dinner', level: 1, suits: ['wellness', 'together']}
      ]
    }
  ],
  routes: [
    {id: 'sigiriya-kandy-ella-galle', name: 'Ancient rock, tea hills, fort by the sea', flights: 'colombo-colombo', loose: 0.6,
      stops: [{at: 'sigiriya', nights: [2, 2, 3]}, {at: 'kandy', nights: [2, 2, 3]}, {at: 'ella', nights: [2, 3, 3]}, {at: 'galle', nights: [2, 3, 4]}]},
    {id: 'kandy-nuwaraeliya-ella-mirissa', name: 'Tea country by train, then the sea', flights: 'colombo-colombo', loose: 0.6,
      stops: [{at: 'kandy', nights: [2, 2, 3]}, {at: 'nuwaraeliya', nights: [1, 2, 2]}, {at: 'ella', nights: [2, 2, 3]}, {at: 'mirissa', nights: [3, 4, 5]}]},
    {id: 'ella-yala-mirissa-galle', name: 'Hills, leopards and the south coast', flights: 'colombo-colombo', loose: 0.55,
      stops: [{at: 'ella', nights: [2, 3, 3]}, {at: 'yala', nights: [2, 2, 3]}, {at: 'mirissa', nights: [2, 3, 4]}, {at: 'galle', nights: [2, 2, 3]}]},
    {id: 'galle-mirissa', name: 'The south coast, slowly', flights: 'colombo-colombo', loose: 0.85,
      stops: [{at: 'galle', nights: [3, 4, 6]}, {at: 'mirissa', nights: [3, 4, 6]}]},
    {id: 'sigiriya-kandy-nuwaraeliya', name: 'Old kingdoms and tea estates', flights: 'colombo-colombo', loose: 0.65,
      stops: [{at: 'sigiriya', nights: [2, 3, 4]}, {at: 'kandy', nights: [2, 3, 4]}, {at: 'nuwaraeliya', nights: [2, 3, 3]}]}
  ],
  legs: {
    'sigiriya>kandy': {how: 'Car and driver, by the Dambulla caves and a spice garden', kind: 'drive', hours: 2.75, cost: 50},
    'kandy>nuwaraeliya': {how: 'Car and driver up through the tea estates', kind: 'drive', hours: 2.75, cost: 55, winding: true},
    'kandy>ella': {how: 'Car to Nanu Oya, then the hill train on to Ella', kind: 'train', hours: 6.5, cost: 95, winding: true},
    'nuwaraeliya>ella': {how: 'The hill train from Nanu Oya, doors open over the tea', kind: 'train', hours: 3.5, cost: 30},
    'ella>galle': {how: 'Car and driver down to the coast', kind: 'drive', hours: 4.5, cost: 95, winding: true},
    'ella>mirissa': {how: 'Car and driver down to the coast', kind: 'drive', hours: 3.75, cost: 85, winding: true},
    'ella>yala': {how: 'Car and driver down past Ravana falls', kind: 'drive', hours: 2.25, cost: 50, winding: true},
    'yala>mirissa': {how: 'Car and driver along the coast road', kind: 'drive', hours: 2.75, cost: 60},
    'mirissa>galle': {how: 'Car or tuk-tuk along the coast road', kind: 'drive', hours: 0.75, cost: 20},
    'galle>mirissa': {how: 'Car or tuk-tuk along the coast road', kind: 'drive', hours: 0.75, cost: 20}
  },
  arrivals: {
    sigiriya: {how: 'Car and driver from Colombo airport', hours: 4, cost: 80},
    kandy: {how: 'Car and driver from Colombo airport', hours: 3.25, cost: 65},
    ella: {how: 'Car and driver from Colombo airport, mostly by expressway', hours: 5.5, cost: 120},
    galle: {how: 'Car from Colombo airport by expressway', hours: 2.25, cost: 75}
  },
  departures: {
    galle: {how: 'Expressway to Colombo airport, then home', hours: 2.25, cost: 75},
    mirissa: {how: 'Expressway to Colombo airport, then home', hours: 2.75, cost: 85},
    nuwaraeliya: {how: 'Car down from the hills to Colombo airport, then home', hours: 5, cost: 105}
  },
  flights: {
    'colombo-colombo': {range: [46000, 74000], nights: 0, out: 'Direct to Colombo, about 2½ hours.', back: 'Direct home from Colombo.'}
  }
};
