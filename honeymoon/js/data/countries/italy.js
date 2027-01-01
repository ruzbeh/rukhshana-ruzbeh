// Costs are planning estimates for two people in US dollars. `stays` is per night.
export default {
  country: {id: 'italy', name: 'Italy', currency: 'USD'},
  visaPerPerson: {INR: 9630},
  entry: 'On an Indian passport, you each need a Schengen visa from Italy before you travel: €90 each plus the visa centre’s service charge, applied for in person.',
  temperatureShift: {w1: -1.5, w2: -0.6, w3: 0.4, w4: 1.4},
  windowNotes: {w4: 'Holy Week: Easter Sunday is 28 March and Easter Monday is a holiday. Rome, Florence and Venice are crowded and dearer, and some sights close on the Sunday. The good side: coast and island hotels reopen for it.'},
  check: {label: 'Italy Schengen visa for Indian passports', url: 'https://ambnewdelhi.esteri.it/en/informazioni_e_servizi/visti/'},
  sources: [
    {label: 'Schengen visa fee', by: 'European Commission', url: 'https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en'},
    {label: 'Italy climate averages, city by city', by: 'Station tables in Wikipedia’s city articles', url: 'https://en.wikipedia.org/wiki/Rome#Climate'},
    {label: 'Mumbai to Rome fares', by: 'Etihad', url: 'https://www.etihad.com/en-in/flights/flights-from-mumbai-to-rome'},
    {label: 'Val Gardena winter season dates, 2026 to 2027', by: 'Val Gardena tourist board', url: 'https://www.valgardena.it/en/winter-holidays-dolomites/slopes-ski-lifts/'},
    {label: 'The Amalfi coast in March, and ferry seasons', by: 'Positano.com', url: 'https://www.positano.com/en/ferry-schedule'}
  ],
  destinations: [
    {
      id: 'rome', name: 'Rome', country: 'italy', region: 'Lazio',
      line: 'Three thousand years piled up in one walkable city, with dinner at nine.',
      does: {neighbourhoods: 0.9, culture: 1, food: 0.9, nature: 0.15, shopping: 0.75, scenic: 0.4, outdoors: 0.35, adventure: 0.15, wellness: 0.3, together: 0.7, unique: 0.8, nightlife: 0.7},
      setting: {bigCity: 0.9, oldTown: 0.8, water: 0.2}, evening: 0.8, crowd: 0.6,
      climate: {high: 16.8, low: 5.6, rainyDays: 7, humid: 0.35, sky: 'mixed', source: 'italy', note: 'Bright days and cold evenings. Take a coat for dinner outdoors.'},
      swim: 0, kinds: ['massage'], demands: {steep: 0.3}, unfamiliar: 0.2,
      diet: {vegetarian: 0.85, vegan: 0.6, noRedMeat: 0.8, noSeafood: 0.85, noRaw: 0.85, allergy: 0.7},
      stayBest: {view: 0.7, character: 0.9, resort: 0.4, pool: 0.25, privateBath: 0.3},
      stays: {comfort: ['a small hotel in Monti or Prati', 170], character: ['rooms in an old palazzo near the Pantheon', 290], luxury: ['a grand hotel above the Spanish Steps', 850]},
      daily: {food: 110, activities: 60, local: 20},
      arrive: 'Bags down, an espresso standing up, then the Pantheon as it gets dark.',
      free: 'A long lunch in Trastevere and no monuments at all.',
      days: [
        {title: 'The ancient city', am: 'Forum and Palatine at opening time', pm: 'Colosseum, then a rest', eve: 'Carbonara in Monti', level: 3, suits: ['culture', 'neighbourhoods', 'food']},
        {title: 'Across the river', am: 'Vatican Museums with the first entry', pm: 'Trastevere lanes and the Gianicolo view', eve: 'Wine bar, then a late walk past the fountains', level: 3, suits: ['culture', 'neighbourhoods', 'scenic', 'nightlife']},
        {title: 'Markets and cooking', am: 'Testaccio market and a pasta class together', pm: 'Aventine keyhole and the orange garden', eve: 'Roman-Jewish dinner in the Ghetto', level: 2, suits: ['food', 'unique', 'together']},
        {title: 'Villas and shops', am: 'Borghese Gallery, booked ahead', pm: 'Leather, paper and coffee round Via del Corso', eve: 'Aperitivo on a roof', level: 2, suits: ['culture', 'shopping', 'nightlife']}
      ]
    },
    {
      id: 'florence', name: 'Florence', country: 'italy', region: 'Tuscany',
      line: 'A small stone city that holds more great painting than most countries.',
      does: {neighbourhoods: 0.8, culture: 1, food: 0.9, nature: 0.2, shopping: 0.8, scenic: 0.5, outdoors: 0.35, adventure: 0.1, wellness: 0.3, together: 0.75, unique: 0.75, nightlife: 0.5},
      setting: {oldTown: 1, water: 0.4, hills: 0.3}, evening: 0.6, crowd: 0.55,
      climate: {high: 16.2, low: 5.1, rainyDays: 7, humid: 0.35, sky: 'mixed', source: 'italy', note: 'Mild at midday, properly cold after dark.'},
      swim: 0, kinds: ['massage'], demands: {steep: 0.25}, unfamiliar: 0.2,
      diet: {vegetarian: 0.8, vegan: 0.55, noRedMeat: 0.7, noSeafood: 0.9, noRaw: 0.8, allergy: 0.7},
      stayBest: {view: 0.75, character: 0.95, resort: 0.4, pool: 0.2, privateBath: 0.3},
      stays: {comfort: ['a guesthouse near Santa Croce', 160], character: ['a frescoed room in an old palazzo', 270], luxury: ['a villa hotel with gardens on the river', 800]},
      daily: {food: 105, activities: 60, local: 10},
      arrive: 'Walk to the river and watch the bridge turn gold.',
      free: 'Coffee in Santo Spirito, then whatever street looks good.',
      days: [
        {title: 'The Renaissance in a morning', am: 'Uffizi at opening, booked ahead', pm: 'Long lunch, then the Duomo terraces', eve: 'Bistecca, or ribollita if you don’t eat beef', level: 3, suits: ['culture', 'food']},
        {title: 'Across the Arno', am: 'Workshops of the Oltrarno: leather, paper, gold', pm: 'Boboli gardens', eve: 'Sunset from San Miniato, then wine', level: 3, suits: ['neighbourhoods', 'shopping', 'scenic', 'together']},
        {title: 'Market and hills', am: 'Sant’Ambrogio market and a cooking class', pm: 'Bus up to Fiesole for the view', eve: 'A small trattoria near the hotel', level: 2, suits: ['food', 'unique', 'scenic']}
      ]
    },
    {
      id: 'venice', name: 'Venice', country: 'italy', region: 'Veneto',
      line: 'A city with canals for streets, at its quietest and most itself before Easter.',
      does: {neighbourhoods: 0.9, culture: 0.9, food: 0.65, nature: 0.15, shopping: 0.55, scenic: 0.85, outdoors: 0.3, adventure: 0.15, wellness: 0.25, together: 0.95, unique: 1, nightlife: 0.3},
      setting: {oldTown: 1, water: 1, sea: 0.5}, evening: 0.35, crowd: 0.5,
      climate: {high: 13.2, low: 4.5, rainyDays: 6, humid: 0.5, sky: 'mixed', source: 'italy', note: 'The coldest stop after the mountains. Damp air, some fog, and now and then a high tide across the low squares.'},
      swim: 0, kinds: [], demands: {steep: 0.2}, unfamiliar: 0.3,
      diet: {vegetarian: 0.7, vegan: 0.5, noRedMeat: 0.85, noSeafood: 0.6, noRaw: 0.8, allergy: 0.6},
      stayBest: {view: 0.95, character: 1, resort: 0.5, pool: 0.15, privateBath: 0.3},
      stays: {comfort: ['a quiet hotel in Cannaregio', 170], character: ['a canal-side room in an old palazzo', 300], luxury: ['a palace hotel on the Grand Canal', 900]},
      daily: {food: 115, activities: 55, local: 30},
      arrive: 'By boat to the door, then get lost on purpose before dinner.',
      free: 'No map. Follow the quiet canals until you find a bar.',
      days: [
        {title: 'The city before the day-trippers', am: 'St Mark’s square and the basilica at eight', pm: 'Doge’s Palace, then a rest', eve: 'Small plates and a glass, bar to bar', level: 3, suits: ['culture', 'food', 'neighbourhoods', 'unique']},
        {title: 'Out on the lagoon', am: 'Boat to Burano’s painted houses and Torcello', pm: 'Glass workshops on Murano', eve: 'A gondola at dusk, down the back canals', level: 2, suits: ['scenic', 'together', 'shopping', 'unique']}
      ]
    },
    {
      id: 'valdorcia', name: 'Val d’Orcia', country: 'italy', region: 'Tuscany',
      line: 'Cypress lanes, hill towns and wine cellars, with a hot spring in the middle.',
      does: {neighbourhoods: 0.4, culture: 0.6, food: 0.9, nature: 0.75, shopping: 0.25, scenic: 0.95, outdoors: 0.7, adventure: 0.3, wellness: 0.75, together: 0.95, unique: 0.65, nightlife: 0.05},
      setting: {countryside: 1, hills: 0.8, oldTown: 0.6}, evening: 0.1, crowd: 0.15,
      climate: {high: 14.6, low: 5.3, rainyDays: 8, humid: 0.35, sky: 'mixed', source: 'italy', note: 'Figures are from Siena, 40 km north. The hills are bright green in March, but outdoor pools are shut and some farm stays open only at Easter.'},
      swim: 0, kinds: ['hotSpring', 'roadTrip', 'hiking', 'massage'], demands: {steep: 0.35}, unfamiliar: 0.2,
      diet: {vegetarian: 0.75, vegan: 0.5, noRedMeat: 0.6, noSeafood: 0.95, noRaw: 0.8, allergy: 0.6},
      stayBest: {view: 1, character: 0.95, resort: 0.7, pool: 0.4, privateBath: 0.5},
      stays: {comfort: ['a farmhouse room outside Pienza', 140], character: ['a restored stone farm with a fireplace', 260], luxury: ['a thermal spa estate among the vines', 750]},
      daily: {food: 95, activities: 40, local: 60},
      arrive: 'A glass of red by the fire while the hills go dark.',
      free: 'Late breakfast, the view, one village for lunch.',
      days: [
        {title: 'Hill towns by car', am: 'Pienza for pecorino and the valley walk', pm: 'Montepulciano’s cellars under the streets', eve: 'Dinner at the farm', level: 2, suits: ['food', 'scenic', 'culture', 'together']},
        {title: 'Warm water', am: 'The old thermal square at Bagno Vignoni', pm: 'Hot pools for two, steam rising in the cold air', eve: 'Pici with garlic and tomato', level: 1, suits: ['wellness', 'together', 'unique']},
        {title: 'Brunello country', am: 'Walk the white roads between cypress rows', pm: 'A tasting in Montalcino, then Sant’Antimo abbey', eve: 'Early night', level: 3, suits: ['outdoors', 'nature', 'food', 'scenic']}
      ]
    },
    {
      id: 'sorrento', name: 'Sorrento', country: 'italy', region: 'Campania',
      line: 'A clifftop town of lemon groves facing Vesuvius, open when the Amalfi villages are not.',
      does: {neighbourhoods: 0.5, culture: 0.8, food: 0.8, nature: 0.6, shopping: 0.45, scenic: 0.85, outdoors: 0.6, adventure: 0.3, wellness: 0.3, together: 0.75, unique: 0.65, nightlife: 0.2},
      setting: {sea: 0.9, hills: 0.6, oldTown: 0.5}, evening: 0.35, crowd: 0.3,
      climate: {high: 16.4, low: 7.3, rainyDays: 9, humid: 0.4, sky: 'mixed', source: 'italy', note: 'Figures are from Naples. Most hotels in Positano and Amalfi are shut until Easter and the coast ferries start in April, so you stay here and see the coast by road. The sea is about 14°C.'},
      swim: 0.03, kinds: ['hiking', 'roadTrip'], demands: {steep: 0.5}, unfamiliar: 0.2,
      diet: {vegetarian: 0.85, vegan: 0.6, noRedMeat: 0.85, noSeafood: 0.7, noRaw: 0.8, allergy: 0.65},
      stayBest: {view: 0.95, character: 0.75, resort: 0.6, pool: 0.3, privateBath: 0.35},
      stays: {comfort: ['a family hotel in the old lanes', 130], character: ['a villa hotel in a lemon grove', 230], luxury: ['a clifftop grand hotel over the bay', 600]},
      daily: {food: 95, activities: 60, local: 30},
      arrive: 'A lemon granita on the cliff terrace, Vesuvius across the water.',
      free: 'The old lanes, a long lunch, the view.',
      days: [
        {title: 'Pompeii without the heat', am: 'Local train to the ruins, with a guide', pm: 'Pizza in Naples, or back for a rest', eve: 'Gnocchi alla sorrentina', level: 3, suits: ['culture', 'food', 'unique']},
        {title: 'The Amalfi road', am: 'Car with a driver to Positano, half asleep and empty', pm: 'Amalfi’s cathedral and Ravello’s gardens', eve: 'Back along the cliffs at dusk', level: 2, suits: ['scenic', 'together', 'neighbourhoods']},
        {title: 'Capri if the sea allows', am: 'The year-round ferry across', pm: 'Walk to Villa Jovis and the Arco Naturale; the Blue Grotto is often closed', eve: 'Dinner in the lanes', level: 3, suits: ['outdoors', 'nature', 'scenic', 'adventure']}
      ]
    },
    {
      id: 'taormina', name: 'Taormina', country: 'italy', region: 'Sicily',
      line: 'A hill town with a Greek theatre, hung between Etna’s snow and the sea.',
      does: {neighbourhoods: 0.55, culture: 0.7, food: 0.8, nature: 0.75, shopping: 0.45, scenic: 0.9, outdoors: 0.65, adventure: 0.6, wellness: 0.3, together: 0.8, unique: 0.7, nightlife: 0.2},
      setting: {sea: 0.8, hills: 0.85, oldTown: 0.7}, evening: 0.3, crowd: 0.25,
      climate: {high: 18.6, low: 6.4, rainyDays: 6, humid: 0.4, sky: 'clear', source: 'italy', note: 'Figures are from Catania, 50 km south. Sunny more often than not, with snow still on Etna. Some of the big hotels and the beach clubs reopen only around Easter.'},
      swim: 0.05, kinds: ['hiking', 'roadTrip', 'massage'], demands: {steep: 0.55}, unfamiliar: 0.25,
      diet: {vegetarian: 0.8, vegan: 0.6, noRedMeat: 0.85, noSeafood: 0.65, noRaw: 0.8, allergy: 0.6},
      stayBest: {view: 1, character: 0.85, resort: 0.6, pool: 0.3, privateBath: 0.35},
      stays: {comfort: ['a small hotel off the main street', 120], character: ['a villa with a terrace facing Etna', 220], luxury: ['a former convent turned grand hotel', 700]},
      daily: {food: 90, activities: 50, local: 25},
      arrive: 'Almond granita and brioche, then the view from the square.',
      free: 'A terrace, a book, the sea below.',
      days: [
        {title: 'Up the volcano', am: 'Jeep and a guided walk on Etna’s craters, in snow', pm: 'Lunch and a tasting at a winery on the slopes', eve: 'Pasta alla Norma', level: 4, suits: ['adventure', 'nature', 'outdoors', 'food']},
        {title: 'The theatre and the town', am: 'Greek theatre before the tour groups', pm: 'Public gardens, ceramics and cannoli', eve: 'Aperitivo over the bay', level: 2, suits: ['culture', 'scenic', 'shopping', 'together']},
        {title: 'Above and below', am: 'Steps up to Castelmola for almond wine', pm: 'Cable car down to Isola Bella, shoes off on the pebbles', eve: 'Fish, or aubergine three ways', level: 3, suits: ['outdoors', 'scenic', 'neighbourhoods']}
      ]
    },
    {
      id: 'ortigia', name: 'Ortigia', country: 'italy', region: 'Sicily',
      line: 'The island heart of Syracuse: honey-coloured baroque, a morning market, sea on every side.',
      does: {neighbourhoods: 0.8, culture: 0.85, food: 0.9, nature: 0.4, shopping: 0.35, scenic: 0.7, outdoors: 0.45, adventure: 0.2, wellness: 0.3, together: 0.85, unique: 0.7, nightlife: 0.4},
      setting: {oldTown: 1, sea: 0.9}, evening: 0.45, crowd: 0.2,
      climate: {high: 18, low: 7, rainyDays: 6, humid: 0.4, sky: 'clear', source: 'italy', note: 'The warmest stop in Italy in March, and still too cold to swim: the sea is about 15°C.'},
      swim: 0.06, kinds: ['roadTrip'], demands: {steep: 0.1}, unfamiliar: 0.3,
      diet: {vegetarian: 0.8, vegan: 0.6, noRedMeat: 0.9, noSeafood: 0.6, noRaw: 0.75, allergy: 0.6},
      stayBest: {view: 0.85, character: 0.9, resort: 0.4, pool: 0.2, privateBath: 0.3},
      stays: {comfort: ['a guesthouse in the old lanes', 110], character: ['a balcony room in a baroque palazzo', 190], luxury: ['a seafront hotel on the island’s edge', 420]},
      daily: {food: 85, activities: 35, local: 15},
      arrive: 'The cathedral square after dark, when the stone glows.',
      free: 'Market breakfast, the sea wall, a siesta.',
      days: [
        {title: 'The island on foot', am: 'The market: a sandwich built in front of you', pm: 'The cathedral made from a Greek temple, then the sea wall', eve: 'Dinner in the old Jewish quarter', level: 2, suits: ['food', 'neighbourhoods', 'culture', 'together']},
        {title: 'Greeks and quarries', am: 'The Greek theatre and the Ear of Dionysius', pm: 'Papyrus workshop, then a puppet show', eve: 'Wine on the waterfront', level: 2, suits: ['culture', 'unique']},
        {title: 'Baroque towns by car', am: 'Noto’s golden main street', pm: 'Marzamemi fishing village, or flamingos at Vendicari', eve: 'Back for a late dinner', level: 3, suits: ['scenic', 'culture', 'nature', 'food']}
      ]
    },
    {
      id: 'dolomites', name: 'Val Gardena', country: 'italy', region: 'Dolomites',
      line: 'Pale rock towers over snowfields, with sun terraces, wood-panelled inns and warm pools.',
      does: {neighbourhoods: 0.3, culture: 0.35, food: 0.7, nature: 1, shopping: 0.3, scenic: 1, outdoors: 0.95, adventure: 0.85, wellness: 0.85, together: 0.8, unique: 0.75, nightlife: 0.3},
      setting: {hills: 1, countryside: 0.6}, evening: 0.3, crowd: 0.5,
      climate: {high: 7, low: -4, rainyDays: 6, humid: 0.2, sky: 'clear', source: 'estimate', note: 'Estimated for Ortisei at 1,200 metres from the Bolzano valley station. Full winter: snow on the ground and strong sun at midday. The lifts run until 4 April 2027, though a few low ones may shut in the last days of March.'},
      swim: 0, kinds: ['snow', 'hiking', 'massage'], demands: {steep: 0.6}, unfamiliar: 0.3,
      diet: {vegetarian: 0.7, vegan: 0.45, noRedMeat: 0.6, noSeafood: 0.95, noRaw: 0.85, allergy: 0.65},
      stayBest: {view: 1, character: 0.85, resort: 0.85, pool: 0.8, privateBath: 0.5},
      stays: {comfort: ['a family guesthouse in Ortisei', 220], character: ['a wood-panelled hotel with a spa', 380], luxury: ['a mountain spa hotel with dinner included', 900]},
      daily: {food: 90, activities: 150, local: 15},
      arrive: 'Hot chocolate, then the sky turning pink over the peaks.',
      free: 'A snowy walk to the little church, then the heated outdoor pool.',
      days: [
        {title: 'First day on snow', am: 'A lesson for two on the gentle slopes of Alpe di Siusi', pm: 'Lunch in the sun at a mountain hut', eve: 'Spa, then dumplings', level: 4, suits: ['adventure', 'outdoors', 'nature', 'unique']},
        {title: 'No skis needed', am: 'Cable car to Seceda for the ridge view', pm: 'Winter walking path or a horse sleigh across the meadow', eve: 'Dinner in a wood-panelled room', level: 2, suits: ['scenic', 'nature', 'together']},
        {title: 'Snowshoes and steam', am: 'Guided snowshoe walk under the Sassolungo', pm: 'A long afternoon in the spa', eve: 'Wine from the valley below', level: 3, suits: ['outdoors', 'wellness', 'nature', 'together']}
      ]
    }
  ],
  routes: [
    {id: 'rome-florence-venice', name: 'The three great cities', flights: 'rome-venice', loose: 0.6,
      stops: [{at: 'rome', nights: [3, 4, 5]}, {at: 'florence', nights: [2, 3, 4]}, {at: 'venice', nights: [2, 2, 3]}]},
    {id: 'rome-sorrento', name: 'The capital, then a clifftop over the bay', flights: 'rome-rome', loose: 0.75,
      stops: [{at: 'rome', nights: [3, 4, 6]}, {at: 'sorrento', nights: [3, 4, 5]}]},
    {id: 'florence-valdorcia-rome', name: 'Tuscany slowly, ending in Rome', flights: 'rome-rome', loose: 0.65,
      stops: [{at: 'florence', nights: [2, 3, 4]}, {at: 'valdorcia', nights: [2, 3, 4]}, {at: 'rome', nights: [3, 3, 5]}]},
    {id: 'venice-dolomites-florence-rome', name: 'Canals, snow peaks and two old capitals', flights: 'venice-rome', loose: 0.4,
      stops: [{at: 'venice', nights: [2, 2, 3]}, {at: 'dolomites', nights: [2, 3, 4]}, {at: 'florence', nights: [2, 2, 3]}, {at: 'rome', nights: [2, 2, 3]}]},
    {id: 'rome-taormina-ortigia', name: 'Rome, then Sicily in early spring', flights: 'rome-catania', loose: 0.55,
      stops: [{at: 'rome', nights: [3, 3, 4]}, {at: 'taormina', nights: [2, 3, 4]}, {at: 'ortigia', nights: [2, 3, 4]}]},
    {id: 'taormina-ortigia', name: 'Sicily’s east coast, unhurried', flights: 'catania-catania', loose: 0.75,
      stops: [{at: 'taormina', nights: [3, 4, 6]}, {at: 'ortigia', nights: [3, 4, 6]}]}
  ],
  legs: {
    'rome>florence': {how: 'Fast train', kind: 'train', hours: 2.25, cost: 110},
    'florence>venice': {how: 'Fast train, then a boat to the hotel', kind: 'train', hours: 3, cost: 120},
    'rome>sorrento': {how: 'Fast train to Naples, then a car round the bay', kind: 'train', hours: 3, cost: 190},
    'florence>valdorcia': {how: 'Hire car through the Chianti hills', kind: 'drive', hours: 2, cost: 60},
    'valdorcia>rome': {how: 'Drive down and hand the car back in Rome', kind: 'drive', hours: 2.75, cost: 60},
    'venice>dolomites': {how: 'Train to Bolzano, then a bus or car up the valley', kind: 'train', hours: 4.25, cost: 130, winding: true},
    'dolomites>florence': {how: 'Car down to Bolzano, then the fast train', kind: 'train', hours: 4.5, cost: 190, winding: true},
    'florence>rome': {how: 'Fast train', kind: 'train', hours: 2.25, cost: 110},
    'rome>taormina': {how: 'Flight to Catania, then a car', kind: 'flight', hours: 4.5, cost: 280},
    'taormina>ortigia': {how: 'Car down the coast, or the slow train', kind: 'drive', hours: 1.75, cost: 140}
  },
  arrivals: {
    rome: {how: 'Taxi from Fiumicino airport', hours: 0.75, cost: 65},
    florence: {how: 'Fast train from Rome airport', hours: 2.75, cost: 120},
    venice: {how: 'Airport boat across the lagoon', hours: 1.25, cost: 40},
    taormina: {how: 'Car from Catania airport', hours: 1, cost: 110}
  },
  departures: {
    rome: {how: 'Taxi to Fiumicino airport, then home', hours: 0.75, cost: 65},
    venice: {how: 'Airport boat, then home', hours: 1.25, cost: 40},
    sorrento: {how: 'Car to Naples, fast train to Rome airport, then home', hours: 3.75, cost: 220},
    ortigia: {how: 'Car to Catania airport, then home', hours: 1, cost: 110}
  },
  flights: {
    'rome-rome': {range: [84000, 136000], nights: 1, out: 'One stop to Rome, about 11 to 14 hours.', back: 'Home from Rome with one stop.'},
    'rome-venice': {range: [90000, 145000], nights: 1, out: 'One stop to Rome, about 11 to 14 hours.', back: 'Home from Venice with one stop.'},
    'venice-rome': {range: [90000, 145000], nights: 1, out: 'One stop to Venice, about 12 to 15 hours.', back: 'Home from Rome with one stop.'},
    'rome-catania': {range: [96000, 152000], nights: 1, out: 'One stop to Rome, about 11 to 14 hours.', back: 'Home from Catania with one or two stops.'},
    'catania-catania': {range: [100000, 160000], nights: 1, out: 'One or two stops to Catania, about 13 to 17 hours.', back: 'Home from Catania with one or two stops.'}
  }
};
