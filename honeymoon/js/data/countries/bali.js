// Costs are planning estimates for two people in US dollars. `stays` is per night; flight ranges are rupees.
export default {
  country: {id: 'bali', name: 'Bali', currency: 'USD'},
  visaPerPerson: {USD: 39},
  entry: 'On an Indian passport, you each buy a 30-day visa on arrival for Indonesia (Rp 500,000, at the airport or online beforehand), fill in the free All Indonesia arrival form, and pay Bali’s Rp 150,000 tourist levy.',
  temperatureShift: {w1: -0.1, w2: 0, w3: 0, w4: 0.1},
  windowNotes: {
    w1: 'Still properly wet season. On the evening of 7 March, giant ogoh-ogoh monsters are paraded through every village, the night before Nyepi.',
    w2: 'Nyepi, the day of silence, runs from 6 am on 8 March to 6 am on 9 March: the airport shuts, nobody may leave their hotel, and lights stay low. Do not land, leave or change hotels that day.',
    w4: 'The rains are easing: more dry mornings than at the start of the month, though afternoon downpours still come.'
  },
  check: {label: 'Indonesia visa on arrival for Indian passports', url: 'https://evisa.imigrasi.go.id/'},
  sources: [
    {label: 'Bali climate averages, 1991 to 2020', by: 'Ngurah Rai airport station table on Wikipedia', url: 'https://en.wikipedia.org/wiki/Denpasar'},
    {label: 'Ubud climate averages', by: 'Climate-Data.org table on Wikipedia', url: 'https://en.wikipedia.org/wiki/Ubud'},
    {label: 'Indonesia visa on arrival list and fee', by: 'Wikipedia, from Indonesian immigration', url: 'https://en.wikipedia.org/wiki/Visa_policy_of_Indonesia'},
    {label: 'Mumbai to Bali fares', by: 'Kayak', url: 'https://www.kayak.co.in/flight-routes/Mumbai-Chhatrapati-Shivaji-Intl-BOM/Bali-Denpasar-DPS'}
  ],
  destinations: [
    {
      id: 'ubud', name: 'Ubud', country: 'bali', region: 'Gianyar hills',
      line: 'Temples, dance and rice terraces round a busy little town of cafés and spas.',
      does: {neighbourhoods: 0.75, culture: 0.9, food: 0.85, nature: 0.75, shopping: 0.75, scenic: 0.75, outdoors: 0.7, adventure: 0.45, wellness: 1, together: 0.85, unique: 0.85, nightlife: 0.3},
      setting: {countryside: 0.8, hills: 0.6, oldTown: 0.45, water: 0.35}, evening: 0.4, crowd: 0.6,
      climate: {high: 29.9, low: 21.4, rainyDays: 16, humid: 0.85, sky: 'mixed', source: 'bali', note: 'The tail of the wet season: bright mornings, heavy rain most afternoons, everything very green. The rainy-day count is an estimate. Paths are slippery and the town’s traffic is slow.'},
      swim: 0, kinds: ['massage', 'hiking'], demands: {steep: 0.4}, unfamiliar: 0.3,
      diet: {vegetarian: 0.95, vegan: 0.95, noRedMeat: 0.85, noSeafood: 0.85, noRaw: 0.9, allergy: 0.6},
      stayBest: {view: 1, character: 0.95, resort: 0.95, pool: 1, privateBath: 0.85},
      stays: {comfort: ['a family compound guesthouse with a pool', 55], character: ['a villa among the rice fields', 140], luxury: ['a pool villa above the river gorge', 480]},
      daily: {food: 40, activities: 35, local: 15},
      arrive: 'Petals on the path, a flower bath, then dinner looking over the rice.',
      free: 'Pool, a massage, a walk when the rain stops.',
      days: [
        {title: 'The ridge at dawn', am: 'Walk the Campuhan ridge before breakfast', pm: 'A long spa afternoon while it rains', eve: 'Legong dance at the palace', level: 2, suits: ['outdoors', 'wellness', 'culture', 'together']},
        {title: 'Water temples', am: 'Tirta Empul’s spring pools, then the rock shrines of Gunung Kawi', pm: 'Lunch over the Tegallalang terraces', eve: 'A quiet dinner in a garden', level: 3, suits: ['culture', 'scenic', 'unique', 'nature']},
        {title: 'Make something', am: 'Market and a Balinese cooking class', pm: 'A silver-ring or batik workshop', eve: 'Cocktails and small plates in town', level: 2, suits: ['food', 'unique', 'shopping', 'neighbourhoods']},
        {title: 'Back lanes by bicycle', am: 'A downhill ride through villages and rice', pm: 'Galleries, or the pool', eve: 'An early night', level: 3, suits: ['outdoors', 'nature', 'culture', 'adventure']}
      ]
    },
    {
      id: 'sidemen', name: 'Sidemen', country: 'bali', region: 'Karangasem valleys',
      line: 'A quiet valley of rice terraces under Mount Agung: what Ubud was thirty years ago.',
      does: {neighbourhoods: 0.3, culture: 0.65, food: 0.5, nature: 0.95, shopping: 0.15, scenic: 0.9, outdoors: 0.85, adventure: 0.5, wellness: 0.75, together: 1, unique: 0.7, nightlife: 0.02},
      setting: {countryside: 1, hills: 0.8, water: 0.35}, evening: 0.05, crowd: 0.15,
      climate: {high: 29, low: 21, rainyDays: 17, humid: 0.85, sky: 'mixed', source: 'estimate', note: 'Estimated from Ubud. Rain most afternoons, and the volcano is usually in cloud by ten, so the view belongs to early risers.'},
      swim: 0, kinds: ['hiking', 'massage'], demands: {steep: 0.4}, unfamiliar: 0.35,
      diet: {vegetarian: 0.8, vegan: 0.7, noRedMeat: 0.8, noSeafood: 0.85, noRaw: 0.9, allergy: 0.45},
      stayBest: {view: 1, character: 0.9, resort: 0.55, pool: 0.95, privateBath: 0.6},
      stays: {comfort: ['a homestay in the rice', 45], character: ['a bamboo villa with a valley view', 110], luxury: ['a pool villa facing the volcano', 280]},
      daily: {food: 30, activities: 25, local: 12},
      arrive: 'Tea on the terrace, palms and green fields all the way to the hills.',
      free: 'Watch the weather come and go from the pool.',
      days: [
        {title: 'Through the terraces', am: 'A guided walk across the rice and the river, with Agung clear', pm: 'Pool and a massage', eve: 'Dinner at the lodge', level: 3, suits: ['nature', 'outdoors', 'scenic', 'together']},
        {title: 'Looms and a hidden waterfall', am: 'Tukad Cepung waterfall inside its canyon', pm: 'A songket weaving house in the village', eve: 'Early night to frogs and rain', level: 3, suits: ['adventure', 'culture', 'unique', 'nature']},
        {title: 'The mother temple', am: 'Besakih on the slope of Agung, early', pm: 'A cooking lesson in a family kitchen', eve: 'Dinner by lamplight', level: 2, suits: ['culture', 'food', 'scenic']}
      ]
    },
    {
      id: 'munduk', name: 'Munduk', country: 'bali', region: 'Buleleng highlands',
      line: 'A cool ridge village of waterfalls, clove trees and crater lakes, often in cloud.',
      does: {neighbourhoods: 0.25, culture: 0.6, food: 0.45, nature: 0.95, shopping: 0.05, scenic: 0.85, outdoors: 0.9, adventure: 0.6, wellness: 0.65, together: 0.85, unique: 0.65, nightlife: 0.02},
      setting: {hills: 1, countryside: 0.8, water: 0.6}, evening: 0.05, crowd: 0.2,
      climate: {high: 25, low: 18, rainyDays: 19, humid: 0.9, sky: 'misty', source: 'estimate', note: 'No station nearby, so this is an estimate. The wettest stop on the island in March: mist, cool nights, thundering waterfalls and muddy trails.'},
      swim: 0, kinds: ['hiking', 'hotSpring', 'massage', 'roadTrip'], demands: {steep: 0.65}, unfamiliar: 0.35,
      diet: {vegetarian: 0.75, vegan: 0.65, noRedMeat: 0.8, noSeafood: 0.85, noRaw: 0.9, allergy: 0.4},
      stayBest: {view: 1, character: 0.85, resort: 0.6, pool: 0.9, privateBath: 0.5},
      stays: {comfort: ['a guesthouse on the ridge', 45], character: ['a cottage on a coffee plantation', 105], luxury: ['a villa with a pool above the clouds', 290]},
      daily: {food: 30, activities: 30, local: 15},
      arrive: 'Ginger tea and a jumper as the cloud rolls in.',
      free: 'A book, the view when it shows, a hot bath.',
      days: [
        {title: 'Waterfall trail', am: 'Walk between three waterfalls through clove and coffee', pm: 'Coffee tasting, then a rest', eve: 'Dinner on the ridge', level: 4, suits: ['nature', 'outdoors', 'adventure', 'scenic']},
        {title: 'The twin lakes', am: 'Dugout canoe to a forest temple on Tamblingan', pm: 'The lake temple at Bratan', eve: 'A fire and an early night', level: 3, suits: ['culture', 'nature', 'unique', 'together']},
        {title: 'Hot springs', am: 'Drive down to the Banjar hot springs and the Buddhist monastery', pm: 'Massage at the lodge', eve: 'Soup and a blanket', level: 2, suits: ['wellness', 'culture', 'together']}
      ]
    },
    {
      id: 'amed', name: 'Amed', country: 'bali', region: 'Karangasem coast',
      line: 'Black-sand fishing bays under the volcano, with coral a few strokes from shore.',
      does: {neighbourhoods: 0.3, culture: 0.5, food: 0.55, nature: 0.85, shopping: 0.05, scenic: 0.85, outdoors: 0.85, adventure: 0.8, wellness: 0.65, together: 0.9, unique: 0.65, nightlife: 0.1},
      setting: {sea: 1, hills: 0.5, countryside: 0.5}, evening: 0.12, crowd: 0.2,
      climate: {high: 31, low: 24, rainyDays: 11, humid: 0.8, sky: 'mixed', source: 'estimate', note: 'Estimated. This is the dry corner of the island, so less rain than the south, but a downpour can cloud the water for a day. The sea is about 29°C.'},
      swim: 0.75, kinds: ['waterSport', 'massage', 'roadTrip', 'hiking'], demands: {steep: 0.3}, unfamiliar: 0.35,
      diet: {vegetarian: 0.75, vegan: 0.65, noRedMeat: 0.8, noSeafood: 0.55, noRaw: 0.9, allergy: 0.4},
      stayBest: {view: 0.95, character: 0.75, resort: 0.5, pool: 0.9, privateBath: 0.45},
      stays: {comfort: ['a seafront guesthouse', 40], character: ['a small hotel above its own bay', 95], luxury: ['a cliff villa with a pool', 220]},
      daily: {food: 30, activities: 35, local: 10},
      arrive: 'Mask on and into the bay before sunset.',
      free: 'Snorkel, lunch, hammock, snorkel.',
      days: [
        {title: 'Reefs from the beach', am: 'Snorkel Jemeluk bay and the small Japanese wreck', pm: 'Lunch and shade', eve: 'Grilled fish as the outriggers come in', level: 2, suits: ['nature', 'outdoors', 'together']},
        {title: 'The wreck at Tulamben', am: 'A first dive, or a snorkel, over the Liberty wreck', pm: 'Massage', eve: 'Sunset on the hill with Agung behind', level: 3, suits: ['adventure', 'unique', 'scenic']},
        {title: 'Water palaces', am: 'Tirta Gangga’s pools and stepping stones, early', pm: 'The coast road by scooter or car', eve: 'A quiet dinner', level: 3, suits: ['culture', 'scenic', 'outdoors']}
      ]
    },
    {
      id: 'lembongan', name: 'Nusa Lembongan', country: 'bali', region: 'Klungkung islands',
      line: 'A small island half an hour off Bali: scooters, seaweed farmers and clear water.',
      does: {neighbourhoods: 0.4, culture: 0.3, food: 0.6, nature: 0.85, shopping: 0.15, scenic: 0.9, outdoors: 0.85, adventure: 0.85, wellness: 0.65, together: 0.9, unique: 0.6, nightlife: 0.3},
      setting: {sea: 1, countryside: 0.35}, evening: 0.3, crowd: 0.4,
      climate: {high: 31, low: 25, rainyDays: 11, humid: 0.8, sky: 'mixed', source: 'estimate', note: 'Estimated: a little drier than the mainland. Fast boats cross in open swell and can be cancelled for a day in March, so keep a day in hand. Currents are strong outside the sheltered bays.'},
      swim: 0.6, kinds: ['waterSport', 'massage'], demands: {steep: 0.3, boats: true}, unfamiliar: 0.3,
      diet: {vegetarian: 0.8, vegan: 0.7, noRedMeat: 0.8, noSeafood: 0.6, noRaw: 0.9, allergy: 0.45},
      stayBest: {view: 0.95, character: 0.75, resort: 0.6, pool: 0.95, privateBath: 0.5},
      stays: {comfort: ['a bungalow behind the beach', 55], character: ['a clifftop hut with a pool', 130], luxury: ['a villa over the bay', 320]},
      daily: {food: 38, activities: 45, local: 10},
      arrive: 'Wade ashore, find the pool, watch the sun go down behind Bali.',
      free: 'Mushroom Bay, a coconut, the tide going out.',
      days: [
        {title: 'Mantas and reef', am: 'Small boat to look for manta rays, if the swell allows', pm: 'Drift over coral in the channel', eve: 'Beach barbecue', level: 3, suits: ['adventure', 'nature', 'unique', 'outdoors']},
        {title: 'Two islands by scooter', am: 'The mangroves by punt, then the yellow bridge to Ceningan', pm: 'The blue lagoon and a cliff café', eve: 'Sunset at Devil’s Tear', level: 3, suits: ['scenic', 'outdoors', 'neighbourhoods', 'together']},
        {title: 'Across to Penida', am: 'Boat and car to the cliffs at Kelingking, early', pm: 'Crystal Bay, then back', eve: 'A quiet dinner', level: 4, suits: ['scenic', 'adventure', 'nature']}
      ]
    },
    {
      id: 'uluwatu', name: 'Uluwatu', country: 'bali', region: 'Bukit peninsula',
      line: 'High limestone cliffs, a sea temple and Bali’s grandest villas, on its driest corner.',
      does: {neighbourhoods: 0.3, culture: 0.5, food: 0.8, nature: 0.55, shopping: 0.3, scenic: 0.9, outdoors: 0.65, adventure: 0.6, wellness: 0.9, together: 0.95, unique: 0.6, nightlife: 0.65},
      setting: {sea: 1, hills: 0.4}, evening: 0.6, crowd: 0.55,
      climate: {high: 31, low: 25, rainyDays: 13, humid: 0.8, sky: 'mixed', source: 'bali', note: 'Figures are from the airport, 15 km away. Showers on about half the days, usually short. The sea is 29°C but this is surf coast: swimming is at a few beaches, at the right tide, and wet-season currents can wash rubbish ashore.'},
      swim: 0.4, kinds: ['waterSport', 'massage'], demands: {steep: 0.6}, unfamiliar: 0.2,
      diet: {vegetarian: 0.9, vegan: 0.85, noRedMeat: 0.85, noSeafood: 0.75, noRaw: 0.9, allergy: 0.6},
      stayBest: {view: 1, character: 0.75, resort: 1, pool: 1, privateBath: 0.95},
      stays: {comfort: ['a small hotel near Bingin', 70], character: ['a cliff-top villa with a plunge pool', 190], luxury: ['a pool villa on the cliff edge', 700]},
      daily: {food: 55, activities: 30, local: 20},
      arrive: 'A drink at the cliff edge as the surfers come in.',
      free: 'Your own pool, the horizon, lunch brought to you.',
      days: [
        {title: 'The temple at sunset', am: 'Down the steps to Padang Padang at low tide', pm: 'Pool', eve: 'Uluwatu temple and the kecak fire dance', level: 3, suits: ['culture', 'scenic', 'unique', 'outdoors']},
        {title: 'A day by the pool', am: 'Late breakfast', pm: 'A long treatment for two', eve: 'Seafood on the sand at Jimbaran', level: 1, suits: ['wellness', 'together', 'food']},
        {title: 'Cliff beaches', am: 'A surf lesson, or the empty sand at Nyang Nyang', pm: 'Lunch at a cliff café in Bingin', eve: 'A beach club, or a bar above the break', level: 3, suits: ['adventure', 'outdoors', 'nightlife', 'food']}
      ]
    }
  ],
  routes: [
    {id: 'ubud-uluwatu', name: 'Rice terraces, then the cliffs', flights: 'denpasar-denpasar', loose: 0.85,
      stops: [{at: 'ubud', nights: [3, 5, 6]}, {at: 'uluwatu', nights: [3, 4, 6]}]},
    {id: 'ubud-sidemen-amed', name: 'Quiet valleys and a fishing coast', flights: 'denpasar-denpasar', loose: 0.7,
      stops: [{at: 'ubud', nights: [3, 4, 5]}, {at: 'sidemen', nights: [2, 2, 3]}, {at: 'amed', nights: [2, 3, 4]}]},
    {id: 'ubud-munduk-uluwatu', name: 'Hill town, cloud forest, sea cliffs', flights: 'denpasar-denpasar', loose: 0.65,
      stops: [{at: 'ubud', nights: [3, 3, 5]}, {at: 'munduk', nights: [2, 2, 3]}, {at: 'uluwatu', nights: [3, 4, 5]}]},
    {id: 'sidemen-lembongan-uluwatu', name: 'Valley, small island, cliff villa', flights: 'denpasar-denpasar', loose: 0.55,
      stops: [{at: 'sidemen', nights: [2, 3, 4]}, {at: 'lembongan', nights: [2, 3, 4]}, {at: 'uluwatu', nights: [2, 3, 4]}]},
    {id: 'lembongan-ubud', name: 'A small island, then the hill town', flights: 'denpasar-denpasar', loose: 0.75,
      stops: [{at: 'lembongan', nights: [3, 4, 5]}, {at: 'ubud', nights: [3, 5, 7]}]}
  ],
  legs: {
    'ubud>uluwatu': {how: 'Private car', kind: 'drive', hours: 2, cost: 32},
    'ubud>sidemen': {how: 'Private car on back roads', kind: 'drive', hours: 1.25, cost: 25, winding: true},
    'sidemen>amed': {how: 'Private car round the foot of the volcano', kind: 'drive', hours: 1.5, cost: 28, winding: true},
    'ubud>munduk': {how: 'Private car up past the lakes', kind: 'drive', hours: 2.25, cost: 38, winding: true},
    'munduk>uluwatu': {how: 'Private car down the length of the island', kind: 'drive', hours: 3.5, cost: 55, winding: true},
    'sidemen>lembongan': {how: 'Car to Sanur harbour, then a fast boat', kind: 'boat', hours: 2.5, cost: 65},
    'lembongan>ubud': {how: 'Fast boat to Sanur, then a car', kind: 'boat', hours: 2.25, cost: 62},
    'lembongan>uluwatu': {how: 'Fast boat to Sanur, then a car', kind: 'boat', hours: 2.5, cost: 68}
  },
  arrivals: {
    ubud: {how: 'Car from the airport', hours: 1.5, cost: 25},
    sidemen: {how: 'Car from the airport', hours: 2, cost: 35},
    lembongan: {how: 'Car to Sanur harbour, then a fast boat', hours: 1.75, cost: 55}
  },
  departures: {
    uluwatu: {how: 'Car to the airport, then home', hours: 0.75, cost: 18},
    amed: {how: 'Car to the airport, then home', hours: 3, cost: 50},
    ubud: {how: 'Car to the airport, then home', hours: 1.5, cost: 25}
  },
  flights: {
    'denpasar-denpasar': {range: [76000, 104000], nights: 1, out: 'Overnight to Bali: about 8 to 9 hours on the direct flight when it runs, otherwise 11 to 13 hours with one stop.', back: 'Home from Bali the same way.'}
  }
};
