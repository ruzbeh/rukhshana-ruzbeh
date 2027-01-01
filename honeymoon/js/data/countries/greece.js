// Costs are planning estimates for two people in US dollars. `stays` is per night.
export default {
  country: {id: 'greece', name: 'Greece', currency: 'USD'},
  visaPerPerson: {INR: 9630},
  entry: 'On an Indian passport, you each need a Schengen visa from Greece before you travel: €90 each plus the visa centre’s service charge, applied for in person.',
  temperatureShift: {w1: -1.1, w2: -0.4, w3: 0.3, w4: 1},
  windowNotes: {
    w3: 'Clean Monday is 15 March: a long weekend of kites and Lenten food. Greeks travel, so Nafplio and the mountain towns fill up and cost more from the 13th to the 15th.',
    w4: 'Greek Easter is not until 2 May, so the islands stay in winter mode all month: Western Easter on 28 March opens nothing. 25 March is the national day, with parades, and some sites shut.'
  },
  check: {label: 'Greece Schengen visa for Indian passports', url: 'https://www.mfa.gr/missionsabroad/en/india-en/visas'},
  sources: [
    {label: 'Schengen visa fee', by: 'European Commission', url: 'https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en'},
    {label: 'Greece climate averages', by: 'Station tables collected on Wikipedia, and its city articles', url: 'https://en.wikipedia.org/wiki/Climate_of_Greece'},
    {label: 'Mumbai to Athens fares', by: 'Etihad', url: 'https://www.etihad.com/en-in/flights/flights-from-mumbai-to-greece'},
    {label: 'Ferry timetables by month', by: 'Greek Travel Pages', url: 'https://www.gtp.gr/ferries/santoriniport/heraklioport'},
    {label: 'Getting to Meteora while the rail line is cut', by: 'Visit Meteora', url: 'https://visitmeteora.travel/getting-to-meteora-by-train/'}
  ],
  destinations: [
    {
      id: 'athens', name: 'Athens', country: 'greece', region: 'Attica',
      line: 'A loud, warm, scruffy capital with a marble temple floating above it.',
      does: {neighbourhoods: 0.85, culture: 0.95, food: 0.85, nature: 0.2, shopping: 0.55, scenic: 0.5, outdoors: 0.4, adventure: 0.2, wellness: 0.35, together: 0.55, unique: 0.7, nightlife: 0.85},
      setting: {bigCity: 1, oldTown: 0.5, hills: 0.3, sea: 0.2}, evening: 0.9, crowd: 0.4,
      climate: {high: 17, low: 9.2, rainyDays: 11, humid: 0.35, sky: 'mixed', source: 'greece', note: 'Good walking weather, with the Acropolis far emptier than in summer. Some days are grey and showery.'},
      swim: 0.03, kinds: ['massage'], demands: {steep: 0.4}, unfamiliar: 0.3,
      diet: {vegetarian: 0.8, vegan: 0.7, noRedMeat: 0.8, noSeafood: 0.8, noRaw: 0.9, allergy: 0.6},
      stayBest: {view: 0.9, character: 0.7, resort: 0.5, pool: 0.3, privateBath: 0.3},
      stays: {comfort: ['a small hotel in Koukaki', 120], character: ['a design hotel with the Acropolis from the roof', 200], luxury: ['a grand hotel on the main square', 520]},
      daily: {food: 80, activities: 50, local: 15},
      arrive: 'Up to a roof terrace to see the Parthenon lit, then grilled things nearby.',
      free: 'Coffee that lasts two hours, the way Athenians do it.',
      days: [
        {title: 'The rock', am: 'Acropolis at opening, then its museum', pm: 'Lunch in Plaka, a rest', eve: 'Small plates and wine in Psyrri', level: 3, suits: ['culture', 'food', 'neighbourhoods']},
        {title: 'Markets and hills', am: 'Central market and the spice street, with a guide who knows every stall', pm: 'Ancient Agora, then up Filopappou hill for sunset', eve: 'Live rebetiko in a taverna', level: 3, suits: ['food', 'culture', 'scenic', 'nightlife']},
        {title: 'Down the coast', am: 'Tram or car along the shore', pm: 'Lunch by the water, then the temple at Sounion at dusk', eve: 'Cocktails in the centre', level: 2, suits: ['scenic', 'together', 'nightlife']}
      ]
    },
    {
      id: 'santorini', name: 'Santorini', country: 'greece', region: 'Cyclades',
      line: 'White villages on the rim of a drowned volcano, almost empty and half shut.',
      does: {neighbourhoods: 0.4, culture: 0.55, food: 0.5, nature: 0.6, shopping: 0.2, scenic: 1, outdoors: 0.6, adventure: 0.3, wellness: 0.35, together: 0.85, unique: 0.8, nightlife: 0.05},
      setting: {sea: 1, hills: 0.6, oldTown: 0.5}, evening: 0.1, crowd: 0.12,
      climate: {high: 16.1, low: 11.3, rainyDays: 7, humid: 0.45, sky: 'mixed', source: 'greece', note: 'Windy and cool. Most hotels, beach places and many restaurants are shut until April or May, outdoor pools are cold or empty, and only the slow ferry runs. Fira has the most open; fly in.'},
      swim: 0.03, kinds: ['hiking'], demands: {steep: 0.6}, unfamiliar: 0.3,
      diet: {vegetarian: 0.7, vegan: 0.6, noRedMeat: 0.8, noSeafood: 0.7, noRaw: 0.9, allergy: 0.5},
      stayBest: {view: 1, character: 0.85, resort: 0.4, pool: 0.25, privateBath: 0.75},
      stays: {comfort: ['a year-round hotel in Fira', 130], character: ['a cave house on the rim with a heated tub', 260], luxury: ['one of the few cliff suites open in winter', 600]},
      daily: {food: 85, activities: 50, local: 40},
      arrive: 'Straight to the rim to see how far down the sea is.',
      free: 'A blanket, the terrace, ships crossing the caldera.',
      days: [
        {title: 'Along the rim', am: 'Walk the cliff path from Fira to Oia, three hours, nobody on it', pm: 'Late lunch in Oia at whichever place is open', eve: 'Sunset without the summer crowd', level: 4, suits: ['outdoors', 'scenic', 'together']},
        {title: 'Ash and wine', am: 'Akrotiri, the town buried by the eruption', pm: 'Tastings at two wineries, then the hill village of Pyrgos', eve: 'Your own hot tub', level: 2, suits: ['culture', 'food', 'unique']}
      ]
    },
    {
      id: 'chania', name: 'Chania', country: 'greece', region: 'Crete',
      line: 'A Venetian harbour town under snow-capped mountains, where people live all year.',
      does: {neighbourhoods: 0.8, culture: 0.65, food: 0.9, nature: 0.7, shopping: 0.45, scenic: 0.75, outdoors: 0.7, adventure: 0.4, wellness: 0.25, together: 0.75, unique: 0.6, nightlife: 0.3},
      setting: {sea: 0.9, oldTown: 0.9, hills: 0.6, countryside: 0.5}, evening: 0.45, crowd: 0.2,
      climate: {high: 16.1, low: 8.9, rainyDays: 12, humid: 0.45, sky: 'mixed', source: 'greece', note: 'Green, full of wildflowers and still showery. The Samaria gorge does not open until May, beach resorts are shut and the sea is about 16°C; the town itself is fully open.'},
      swim: 0.05, kinds: ['hiking', 'roadTrip'], demands: {steep: 0.3}, unfamiliar: 0.3,
      diet: {vegetarian: 0.85, vegan: 0.75, noRedMeat: 0.8, noSeafood: 0.8, noRaw: 0.9, allergy: 0.55},
      stayBest: {view: 0.85, character: 0.9, resort: 0.4, pool: 0.25, privateBath: 0.35},
      stays: {comfort: ['rooms above the old harbour', 90], character: ['a restored Venetian townhouse', 160], luxury: ['a harbour-front mansion suite', 380]},
      daily: {food: 70, activities: 40, local: 45},
      arrive: 'Round the harbour to the lighthouse, then raki and small plates.',
      free: 'The covered lanes, a bakery, the sea wall.',
      days: [
        {title: 'The old town', am: 'Market hall and the leather lane', pm: 'Lighthouse walk, the old shipyards', eve: 'Slow-cooked Cretan dinner in a roofless ruin', level: 2, suits: ['neighbourhoods', 'food', 'shopping', 'together']},
        {title: 'Villages and olive oil', am: 'Drive into the foothills: an olive mill and a thousand-year-old tree', pm: 'Lunch at a farm that cooks on wood', eve: 'Back for music in a kafeneio', level: 2, suits: ['food', 'nature', 'culture', 'unique']},
        {title: 'A gorge that is open', am: 'Walk the short Imbros gorge if it is dry, with a guide', pm: 'Fish lunch on the south coast at Loutro or Sfakia', eve: 'Early night', level: 4, suits: ['outdoors', 'adventure', 'nature', 'scenic']},
        {title: 'To the lagoon', am: 'Drive west to Elafonisi or Falassarna, empty and windy', pm: 'Picnic on the sand, coats on', eve: 'Harbour dinner', level: 2, suits: ['scenic', 'nature', 'together']}
      ]
    },
    {
      id: 'nafplio', name: 'Nafplio', country: 'greece', region: 'Peloponnese',
      line: 'A small harbour town of balconies and bougainvillea, with Bronze Age citadels up the road.',
      does: {neighbourhoods: 0.8, culture: 0.85, food: 0.7, nature: 0.5, shopping: 0.4, scenic: 0.75, outdoors: 0.55, adventure: 0.2, wellness: 0.25, together: 0.9, unique: 0.55, nightlife: 0.35},
      setting: {oldTown: 1, sea: 0.85, hills: 0.4, countryside: 0.4}, evening: 0.4, crowd: 0.2,
      climate: {high: 17, low: 8, rainyDays: 8, humid: 0.4, sky: 'mixed', source: 'estimate', note: 'Estimated from nearby stations. Orange trees in blossom, quiet on weekdays, busy with Athenians at weekends. A year-round town, so nearly everything is open.'},
      swim: 0.04, kinds: ['roadTrip', 'hiking'], demands: {steep: 0.35}, unfamiliar: 0.3,
      diet: {vegetarian: 0.8, vegan: 0.7, noRedMeat: 0.8, noSeafood: 0.75, noRaw: 0.9, allergy: 0.55},
      stayBest: {view: 0.9, character: 0.9, resort: 0.5, pool: 0.3, privateBath: 0.3},
      stays: {comfort: ['a pension on the old town steps', 95], character: ['a neoclassical mansion with a balcony', 160], luxury: ['a hilltop suite over the bay', 400]},
      daily: {food: 70, activities: 35, local: 35},
      arrive: 'The seafront walk round the headland, then ice cream in the square.',
      free: 'A balcony, the marble square, coffee by the water.',
      days: [
        {title: 'The town and its fortress', am: 'Up to Palamidi, 900 steps or a taxi', pm: 'Lanes, worry-bead workshops, the little island fort from the quay', eve: 'Taverna under the vines', level: 3, suits: ['neighbourhoods', 'scenic', 'culture', 'together']},
        {title: 'Mycenae and Epidaurus', am: 'The Lion Gate and the beehive tombs', pm: 'The ancient theatre: whisper from the stage', eve: 'Wine from Nemea', level: 3, suits: ['culture', 'unique', 'scenic']},
        {title: 'Vineyards and a quiet shore', am: 'Nemea’s wineries and the temple of Zeus', pm: 'Fish lunch on the sand at Tolo or Karathona', eve: 'Nothing planned', level: 2, suits: ['food', 'nature', 'together']}
      ]
    },
    {
      id: 'meteora', name: 'Meteora', country: 'greece', region: 'Thessaly',
      line: 'Monasteries built on top of rock pillars, with cloud drifting between them.',
      does: {neighbourhoods: 0.25, culture: 0.85, food: 0.5, nature: 0.9, shopping: 0.1, scenic: 1, outdoors: 0.85, adventure: 0.6, wellness: 0.15, together: 0.75, unique: 1, nightlife: 0.05},
      setting: {hills: 1, countryside: 0.8}, evening: 0.1, crowd: 0.25,
      climate: {high: 17.3, low: 5.7, rainyDays: 9, humid: 0.4, sky: 'mixed', source: 'estimate', note: 'Temperatures are from Trikala, 20 km away; rainy days are estimated. Cold mornings, often with mist round the rocks. Each monastery shuts one or two days a week on winter hours, so check which are open.'},
      swim: 0, kinds: ['hiking'], demands: {steep: 0.7}, unfamiliar: 0.35,
      diet: {vegetarian: 0.7, vegan: 0.6, noRedMeat: 0.6, noSeafood: 0.9, noRaw: 0.9, allergy: 0.45},
      stayBest: {view: 1, character: 0.65, resort: 0.3, pool: 0.15, privateBath: 0.3},
      stays: {comfort: ['a guesthouse in Kastraki under the cliffs', 85], character: ['a stone inn with the rocks at the window', 150], luxury: ['a suite with a fireplace and a rock view', 300]},
      daily: {food: 60, activities: 40, local: 20},
      arrive: 'Drive up to the sunset rock before you even unpack.',
      free: 'Wood smoke, the rocks changing colour, the town lights coming on.',
      days: [
        {title: 'Up to the monasteries', am: 'Great Meteoron and Varlaam, with the steps that go with them', pm: 'Village lunch, then a smaller monastery', eve: 'Sunset from the viewing rocks', level: 3, suits: ['culture', 'scenic', 'unique']},
        {title: 'The old monks’ paths', am: 'Guided walk on the footpaths between the pillars', pm: 'Hermit caves and a ruined monastery', eve: 'Grilled things and local red by the fire', level: 4, suits: ['outdoors', 'nature', 'adventure', 'together']}
      ]
    },
    {
      id: 'thessaloniki', name: 'Thessaloniki', country: 'greece', region: 'Macedonia',
      line: 'Greece’s second city: a long seafront, Byzantine churches, and the best eating in the country.',
      does: {neighbourhoods: 0.85, culture: 0.75, food: 0.95, nature: 0.15, shopping: 0.6, scenic: 0.35, outdoors: 0.3, adventure: 0.1, wellness: 0.3, together: 0.5, unique: 0.5, nightlife: 0.85},
      setting: {bigCity: 0.85, sea: 0.5, oldTown: 0.4}, evening: 0.9, crowd: 0.3,
      climate: {high: 14.7, low: 5.6, rainyDays: 12, humid: 0.4, sky: 'mixed', source: 'greece', note: 'Cooler and wetter than Athens, with a cold wind off the bay some days. A lived-in city, open as usual.'},
      swim: 0, kinds: ['massage'], demands: {steep: 0.3}, unfamiliar: 0.35,
      diet: {vegetarian: 0.8, vegan: 0.7, noRedMeat: 0.75, noSeafood: 0.8, noRaw: 0.9, allergy: 0.55},
      stayBest: {view: 0.7, character: 0.7, resort: 0.4, pool: 0.25, privateBath: 0.25},
      stays: {comfort: ['a central hotel near the seafront', 100], character: ['a boutique hotel in an old merchant’s building', 170], luxury: ['a grand hotel facing the bay', 380]},
      daily: {food: 70, activities: 30, local: 12},
      arrive: 'The seafront to the White Tower, then the first of many small plates.',
      free: 'Cream-filled pastry for breakfast, and a slow walk by the water.',
      days: [
        {title: 'Eat the city', am: 'The two covered markets, with pastry on the way', pm: 'Long meze lunch in Ladadika', eve: 'Bars in the old arcades', level: 2, suits: ['food', 'neighbourhoods', 'nightlife', 'shopping']},
        {title: 'The upper town', am: 'Byzantine churches and the Rotunda', pm: 'Climb to the old walls and wooden houses', eve: 'Sunset over the bay, then live music', level: 3, suits: ['culture', 'scenic', 'neighbourhoods', 'nightlife']},
        {title: 'A king’s tomb', am: 'Drive to Vergina: the gold of Alexander’s father, under a mound', pm: 'Winery lunch near Naoussa', eve: 'Seafront walk', level: 2, suits: ['culture', 'unique', 'food']}
      ]
    }
  ],
  routes: [
    {id: 'athens-nafplio', name: 'The capital and a harbour town', flights: 'athens-athens', loose: 0.85,
      stops: [{at: 'athens', nights: [3, 4, 5]}, {at: 'nafplio', nights: [3, 4, 6]}]},
    {id: 'athens-santorini-chania', name: 'City, caldera, and Crete in spring', flights: 'athens-athens', loose: 0.4,
      stops: [{at: 'athens', nights: [2, 3, 4]}, {at: 'santorini', nights: [2, 2, 3]}, {at: 'chania', nights: [3, 4, 6]}]},
    {id: 'athens-meteora-thessaloniki', name: 'North through the mainland', flights: 'athens-thessaloniki', loose: 0.55,
      stops: [{at: 'athens', nights: [3, 3, 5]}, {at: 'meteora', nights: [2, 2, 3]}, {at: 'thessaloniki', nights: [2, 3, 4]}]},
    {id: 'athens-chania', name: 'Athens, then western Crete by car', flights: 'athens-athens', loose: 0.8,
      stops: [{at: 'athens', nights: [3, 3, 5]}, {at: 'chania', nights: [4, 5, 7]}]}
  ],
  legs: {
    'athens>nafplio': {how: 'Private car, or the coach', kind: 'drive', hours: 2, cost: 140},
    'athens>santorini': {how: 'Short flight; the winter ferry takes eight hours', kind: 'flight', hours: 3.5, cost: 170},
    'santorini>chania': {how: 'Two flights via Athens: no direct ferry to Crete in March', kind: 'flight', hours: 5.5, cost: 280},
    'athens>meteora': {how: 'Train to Palaiofarsalos and the rail bus, or the direct coach', kind: 'train', hours: 5, cost: 80},
    'meteora>thessaloniki': {how: 'Private car, or the rail bus and train', kind: 'drive', hours: 3, cost: 190},
    'athens>chania': {how: 'Short flight', kind: 'flight', hours: 3, cost: 150}
  },
  arrivals: {
    athens: {how: 'Taxi or metro from the airport', hours: 0.75, cost: 45}
  },
  departures: {
    nafplio: {how: 'Car to Athens airport, then home', hours: 2.25, cost: 150},
    chania: {how: 'Short flight to Athens, then home', hours: 3.5, cost: 150, kind: 'flight'},
    thessaloniki: {how: 'Taxi to the airport, then home', hours: 0.5, cost: 30}
  },
  flights: {
    'athens-athens': {range: [78000, 128000], nights: 1, out: 'Direct to Athens on some days, about 7½ hours, or one stop on others.', back: 'Home from Athens, direct or with one stop.'},
    'athens-thessaloniki': {range: [88000, 142000], nights: 1, out: 'Direct to Athens on some days, about 7½ hours, or one stop on others.', back: 'Home from Thessaloniki with one stop.'}
  }
};
