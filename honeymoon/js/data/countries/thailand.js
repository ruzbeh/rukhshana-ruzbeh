// Costs are planning estimates for two people in US dollars. `stays` is per night; flight ranges are rupees.
export default {
  country: {id: 'thailand', name: 'Thailand', currency: 'USD'},
  visaPerPerson: {USD: 0},
  entry: 'On an Indian passport, you can each enter Thailand without a visa for up to 30 days as tourists, and you each fill in the Thailand Digital Arrival Card online shortly before you fly.',
  temperatureShift: {w1: -0.5, w2: -0.2, w3: 0.2, w4: 0.5},
  windowNotes: {w4: 'The hottest week of the month, and usually the smokiest in Chiang Mai and Chiang Rai. The beaches stay clear and calm.'},
  check: {label: 'Thailand entry rules for Indian passports', url: 'https://newdelhi.thaiembassy.org/en/content/latest-update-on-revision-to-thailand-s-visa-exemp'},
  sources: [
    {label: 'Thailand climate averages', by: 'Station tables on Wikipedia’s pages for Bangkok, Chiang Mai, Chiang Rai, Krabi, Ko Lanta, Ko Samui and Phuket', url: 'https://en.wikipedia.org/wiki/Bangkok#Climate'},
    {label: 'March smoke in Chiang Mai', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Chiang_Mai'},
    {label: 'Mumbai to Bangkok fares', by: 'Kayak', url: 'https://www.kayak.co.in/flight-routes/Mumbai-Chhatrapati-Shivaji-Intl-BOM/Bangkok-BKK'},
    {label: 'Mumbai to Phuket fares', by: 'Kayak', url: 'https://www.kayak.co.in/flight-routes/Mumbai-Chhatrapati-Shivaji-Intl-BOM/Phuket-HKT'}
  ],
  destinations: [
    {
      id: 'bangkok', name: 'Bangkok', country: 'thailand', region: 'Chao Phraya plain',
      line: 'Gold temples, canal boats and the best street food anywhere, in real heat.',
      does: {neighbourhoods: 0.9, culture: 0.85, food: 1, nature: 0.1, shopping: 0.95, scenic: 0.2, outdoors: 0.2, adventure: 0.3, wellness: 0.7, together: 0.45, unique: 0.75, nightlife: 1},
      setting: {bigCity: 1, water: 0.5}, evening: 1, crowd: 0.75,
      climate: {high: 34.7, low: 26.4, rainyDays: 3, humid: 0.7, sky: 'clear', source: 'thailand', note: 'Hot and sticky by day and warm all night. Plan indoors from noon to four.'},
      swim: 0, kinds: ['massage'], demands: {steep: 0.05}, unfamiliar: 0.3,
      diet: {vegetarian: 0.8, vegan: 0.65, noRedMeat: 0.8, noSeafood: 0.6, noRaw: 0.9, allergy: 0.45},
      stayBest: {view: 0.85, character: 0.8, resort: 0.75, pool: 0.9, privateBath: 0.3},
      stays: {comfort: ['a modern hotel near a Skytrain stop', 60], character: ['a small hotel in an old house by the river', 130], luxury: ['a grand riverside hotel', 340]},
      daily: {food: 45, activities: 30, local: 12},
      arrive: 'A shower, a foot massage, and dinner by the river.',
      free: 'Pool through the hot hours, one market after dark.',
      days: [
        {title: 'Temples before the heat', am: 'Wat Pho at opening, then the ferry across to Wat Arun', pm: 'A two-hour Thai massage and a rest', eve: 'Chinatown’s food stalls on Yaowarat', level: 3, suits: ['culture', 'food', 'wellness', 'neighbourhoods']},
        {title: 'Canals and old lanes', am: 'Longtail through the Thonburi canals', pm: 'Talat Noi’s workshops and cafés on foot', eve: 'A rooftop drink, then noodles downstairs', level: 2, suits: ['neighbourhoods', 'unique', 'nightlife', 'together']},
        {title: 'Silk and markets', am: 'Jim Thompson’s teak house', pm: 'Chatuchak at the weekend, or the cool malls of Siam', eve: 'A proper Thai dinner, then a jazz bar', level: 2, suits: ['shopping', 'culture', 'food', 'nightlife']}
      ]
    },
    {
      id: 'chiangmai', name: 'Chiang Mai', country: 'thailand', region: 'Lanna hills',
      line: 'A walled old city of temples, craft and coffee. March brings smoke haze.',
      does: {neighbourhoods: 0.85, culture: 0.9, food: 0.9, nature: 0.4, shopping: 0.75, scenic: 0.25, outdoors: 0.4, adventure: 0.4, wellness: 0.85, together: 0.7, unique: 0.75, nightlife: 0.5},
      setting: {oldTown: 0.8, hills: 0.5, bigCity: 0.35, countryside: 0.35}, evening: 0.55, crowd: 0.35,
      climate: {high: 35.4, low: 20.1, rainyDays: 2, humid: 0.45, sky: 'misty', source: 'thailand', note: 'March is the peak of the burning season: the air is often smoky enough to hide the mountains and to bother anyone with asthma. Days are hot, mornings pleasant.'},
      swim: 0, kinds: ['massage', 'hotSpring', 'hiking'], demands: {steep: 0.2}, unfamiliar: 0.35,
      diet: {vegetarian: 0.85, vegan: 0.8, noRedMeat: 0.7, noSeafood: 0.75, noRaw: 0.9, allergy: 0.45},
      stayBest: {view: 0.55, character: 0.95, resort: 0.8, pool: 0.85, privateBath: 0.4},
      stays: {comfort: ['a guesthouse with a pool inside the walls', 50], character: ['a teak-house hotel in the old city', 115], luxury: ['a resort among rice fields outside town', 320]},
      daily: {food: 35, activities: 35, local: 12},
      arrive: 'A walk round the moat as it cools, and khao soi for dinner.',
      free: 'Coffee, a massage, the pool.',
      days: [
        {title: 'Inside the walls', am: 'Wat Chedi Luang and Wat Phra Singh while it’s cool', pm: 'A long massage, then the pool', eve: 'The night market, or the Sunday walking street', level: 2, suits: ['culture', 'neighbourhoods', 'wellness', 'shopping']},
        {title: 'Cook together', am: 'Market visit and a cooking class at a farm', pm: 'Rest out of the heat', eve: 'Dinner by the Ping river', level: 2, suits: ['food', 'unique', 'together']},
        {title: 'A day with elephants', am: 'An observation-only sanctuary in the Mae Taeng valley', pm: 'Feed and walk with the herd, no riding', eve: 'Something simple near the hotel', level: 3, suits: ['nature', 'unique', 'outdoors', 'adventure']},
        {title: 'Craft and forest temples', am: 'Wat Umong’s tunnels and Baan Kang Wat’s workshops', pm: 'Nimman cafés and small shops', eve: 'Northern food and live music', level: 2, suits: ['culture', 'shopping', 'neighbourhoods', 'nightlife']}
      ]
    },
    {
      id: 'chiangrai', name: 'Chiang Rai', country: 'thailand', region: 'Lanna hills',
      line: 'Tea hills, strange modern temples and the Mekong, with few visitors.',
      does: {neighbourhoods: 0.4, culture: 0.75, food: 0.6, nature: 0.65, shopping: 0.3, scenic: 0.45, outdoors: 0.55, adventure: 0.4, wellness: 0.65, together: 0.8, unique: 0.8, nightlife: 0.15},
      setting: {countryside: 0.85, hills: 0.75, water: 0.5}, evening: 0.2, crowd: 0.2,
      climate: {high: 33.7, low: 17.5, rainyDays: 3, humid: 0.5, sky: 'misty', source: 'thailand', note: 'Smoke haze is at its worst in March and can be heavier here than in Chiang Mai. Cool mornings, hot afternoons, hills often hidden.'},
      swim: 0, kinds: ['massage', 'hotSpring', 'hiking', 'roadTrip'], demands: {steep: 0.3}, unfamiliar: 0.4,
      diet: {vegetarian: 0.7, vegan: 0.6, noRedMeat: 0.6, noSeafood: 0.8, noRaw: 0.9, allergy: 0.4},
      stayBest: {view: 0.8, character: 0.8, resort: 0.85, pool: 0.8, privateBath: 0.45},
      stays: {comfort: ['a garden guesthouse by the Kok river', 45], character: ['a small riverside resort', 105], luxury: ['a hilltop resort in the Golden Triangle', 330]},
      daily: {food: 30, activities: 35, local: 20},
      arrive: 'Tea on the terrace above the river.',
      free: 'The pool, a book, the clock tower at dusk.',
      days: [
        {title: 'White, blue and black', am: 'The White Temple at opening', pm: 'The Blue Temple and the Black House', eve: 'Night bazaar dinner', level: 2, suits: ['culture', 'unique', 'food']},
        {title: 'Tea and the Mekong', am: 'A tea plantation in the hills, with lunch', pm: 'Chiang Saen’s ruins and the river where three countries meet', eve: 'Dinner at the hotel', level: 3, suits: ['scenic', 'nature', 'culture', 'together']},
        {title: 'A slow one', am: 'Bicycles along the Kok river', pm: 'Hot spring soak, then a massage', eve: 'Early night', level: 2, suits: ['outdoors', 'wellness', 'together']}
      ]
    },
    {
      id: 'khaosok', name: 'Khao Sok', country: 'thailand', region: 'Surat Thani rainforest',
      line: 'Old rainforest and a green lake of limestone towers, slept on from a floating hut.',
      does: {neighbourhoods: 0.05, culture: 0.15, food: 0.4, nature: 1, shopping: 0.02, scenic: 0.95, outdoors: 0.95, adventure: 0.8, wellness: 0.35, together: 0.8, unique: 0.9, nightlife: 0.02},
      setting: {water: 0.95, hills: 0.8, countryside: 0.7}, evening: 0.05, crowd: 0.35,
      climate: {high: 34, low: 23, rainyDays: 5, humid: 0.8, sky: 'mixed', source: 'estimate', note: 'Estimated from Surat Thani, 100 km east. One of the drier months here, though forest showers still happen.'},
      swim: 0.15, kinds: ['hiking', 'caves', 'waterSport'], demands: {steep: 0.45, boats: true}, unfamiliar: 0.4,
      diet: {vegetarian: 0.6, vegan: 0.5, noRedMeat: 0.7, noSeafood: 0.6, noRaw: 0.9, allergy: 0.35},
      stayBest: {view: 1, character: 0.9, resort: 0.4, pool: 0.45, privateBath: 0.15},
      stays: {comfort: ['a jungle bungalow by the river', 55], character: ['a floating bungalow on the lake, meals included', 170], luxury: ['a tented camp on the water', 440]},
      daily: {food: 28, activities: 55, local: 10},
      arrive: 'A swim off your own deck before the gibbons start.',
      free: 'Kayak, swim, hammock, repeat.',
      days: [
        {title: 'Out on the lake', am: 'Longtail between the towers of Cheow Lan', pm: 'A cave walk, then kayaks at the raft house', eve: 'Dinner over the water, very dark skies', level: 3, suits: ['nature', 'scenic', 'outdoors', 'unique']},
        {title: 'Into the forest', am: 'Dawn boat to look for hornbills and gibbons', pm: 'A guided walk in the national park', eve: 'An early night to frog song', level: 4, suits: ['nature', 'adventure', 'outdoors']},
        {title: 'Down the river', am: 'Bamboo raft or canoe on the Sok river', pm: 'Hammock and a swim', eve: 'Curry at the lodge', level: 2, suits: ['outdoors', 'together', 'nature']}
      ]
    },
    {
      id: 'kohyao', name: 'Koh Yao Noi', country: 'thailand', region: 'Phang Nga Bay',
      line: 'A quiet fishing island in the middle of the famous bay, facing the limestone towers.',
      does: {neighbourhoods: 0.3, culture: 0.4, food: 0.6, nature: 0.9, shopping: 0.05, scenic: 0.95, outdoors: 0.85, adventure: 0.6, wellness: 0.85, together: 1, unique: 0.7, nightlife: 0.05},
      setting: {sea: 1, countryside: 0.7}, evening: 0.08, crowd: 0.2,
      climate: {high: 34, low: 25.4, rainyDays: 7, humid: 0.7, sky: 'clear', source: 'thailand', note: 'Dry season with the odd short shower. Figures are from Phuket, 20 km away. The sea is about 29°C, but the island’s own beaches go very shallow at low tide.'},
      swim: 0.65, kinds: ['waterSport', 'massage'], demands: {steep: 0.1, boats: true}, unfamiliar: 0.35,
      diet: {vegetarian: 0.6, vegan: 0.5, noRedMeat: 0.85, noSeafood: 0.45, noRaw: 0.9, allergy: 0.4},
      stayBest: {view: 1, character: 0.8, resort: 0.95, pool: 0.95, privateBath: 0.7},
      stays: {comfort: ['a bungalow behind the beach', 80], character: ['a small resort facing the towers', 190], luxury: ['a pool villa on the hillside', 650]},
      daily: {food: 45, activities: 40, local: 12},
      arrive: 'Speedboat in, shoes off, the bay turning pink.',
      free: 'The pool, the view, a scooter if you get restless.',
      days: [
        {title: 'Your own longtail', am: 'Private boat to the Koh Hong lagoon before the day boats', pm: 'A picnic on an empty sandbar', eve: 'Grilled fish at a beach shack', level: 3, suits: ['scenic', 'nature', 'together', 'adventure']},
        {title: 'Round the island', am: 'Scooter or bicycle past rubber trees and buffalo', pm: 'Kayak the mangroves at high tide', eve: 'Sunset from the west pier', level: 3, suits: ['outdoors', 'neighbourhoods', 'nature', 'culture']},
        {title: 'Nothing at all', am: 'Late breakfast facing the bay', pm: 'A long massage for two', eve: 'Dinner on the sand', level: 1, suits: ['wellness', 'together']}
      ]
    },
    {
      id: 'railay', name: 'Railay', country: 'thailand', region: 'Krabi coast',
      line: 'Beaches walled in by cliffs and reached only by boat. Busy by day, lovely once the boats leave.',
      does: {neighbourhoods: 0.15, culture: 0.15, food: 0.55, nature: 0.9, shopping: 0.1, scenic: 1, outdoors: 0.9, adventure: 0.9, wellness: 0.6, together: 0.85, unique: 0.7, nightlife: 0.35},
      setting: {sea: 1, hills: 0.5}, evening: 0.35, crowd: 0.7,
      climate: {high: 34.3, low: 23, rainyDays: 9, humid: 0.8, sky: 'clear', source: 'thailand', note: 'Dry season: sunny, with short late-afternoon showers on some days. Figures are from Krabi town. The sea is about 29°C and calm.'},
      swim: 0.85, kinds: ['waterSport', 'hiking', 'caves', 'massage'], demands: {steep: 0.4, boats: true}, unfamiliar: 0.3,
      diet: {vegetarian: 0.65, vegan: 0.55, noRedMeat: 0.8, noSeafood: 0.5, noRaw: 0.9, allergy: 0.4},
      stayBest: {view: 1, character: 0.6, resort: 0.9, pool: 0.9, privateBath: 0.5},
      stays: {comfort: ['a bungalow on the east side', 90], character: ['a beachfront resort on the west beach', 210], luxury: ['a pavilion in a coconut grove under the cliffs', 650]},
      daily: {food: 45, activities: 40, local: 10},
      arrive: 'Longtail to the sand, then straight into the sea.',
      free: 'Phra Nang beach early, shade by eleven.',
      days: [
        {title: 'Four islands, early', am: 'Private longtail to Koh Poda and the sandbar before nine', pm: 'Snorkel, then back for a nap', eve: 'Sunset on the west beach', level: 3, suits: ['scenic', 'nature', 'outdoors', 'together']},
        {title: 'On the rock', am: 'A beginners’ climbing morning with a guide', pm: 'The cave beach at Phra Nang', eve: 'A quiet bar on the east side', level: 4, suits: ['adventure', 'outdoors', 'unique']},
        {title: 'Mangroves by kayak', am: 'Paddle the canyons at Ao Thalane', pm: 'Massage and a swim', eve: 'Dinner with your feet in the sand', level: 3, suits: ['nature', 'adventure', 'wellness']}
      ]
    },
    {
      id: 'lanta', name: 'Koh Lanta', country: 'thailand', region: 'Krabi coast',
      line: 'A long, easy-going island of west-facing beaches with room on every one.',
      does: {neighbourhoods: 0.45, culture: 0.35, food: 0.65, nature: 0.8, shopping: 0.15, scenic: 0.75, outdoors: 0.8, adventure: 0.65, wellness: 0.8, together: 0.95, unique: 0.45, nightlife: 0.3},
      setting: {sea: 1, countryside: 0.5, hills: 0.3, oldTown: 0.25}, evening: 0.3, crowd: 0.3,
      climate: {high: 33.9, low: 24.7, rainyDays: 5, humid: 0.75, sky: 'clear', source: 'thailand', note: 'Hot, dry and calm. The sea is about 29°C.'},
      swim: 0.9, kinds: ['waterSport', 'massage', 'roadTrip', 'caves'], demands: {steep: 0.15}, unfamiliar: 0.3,
      diet: {vegetarian: 0.65, vegan: 0.55, noRedMeat: 0.8, noSeafood: 0.5, noRaw: 0.9, allergy: 0.4},
      stayBest: {view: 0.9, character: 0.7, resort: 0.9, pool: 0.95, privateBath: 0.5},
      stays: {comfort: ['a bungalow a minute from the beach', 60], character: ['a small beachfront hotel in the quiet south', 150], luxury: ['a hillside pool villa above Kantiang Bay', 450]},
      daily: {food: 40, activities: 35, local: 14},
      arrive: 'A swim, then the whole sunset from a beach mat.',
      free: 'One beach in the morning, another for the sunset.',
      days: [
        {title: 'Koh Rok by speedboat', am: 'Snorkel over clear reef off two empty islands', pm: 'Lunch on white sand, back by four', eve: 'Barbecue on the beach', level: 3, suits: ['nature', 'adventure', 'outdoors', 'scenic']},
        {title: 'The other coast', am: 'Scooter or car to the old town’s stilt houses', pm: 'Lunch over the water, then the national park headland', eve: 'Sunset at a cliff bar', level: 2, suits: ['neighbourhoods', 'culture', 'scenic', 'food']},
        {title: 'Beach and spa', am: 'Late breakfast', pm: 'A massage in a beach sala', eve: 'A table on the sand', level: 1, suits: ['wellness', 'together']}
      ]
    },
    {
      id: 'samui', name: 'Koh Samui', country: 'thailand', region: 'Samui archipelago',
      line: 'A palm island with its own airport, fine spas and calm March water.',
      does: {neighbourhoods: 0.35, culture: 0.25, food: 0.75, nature: 0.7, shopping: 0.3, scenic: 0.75, outdoors: 0.75, adventure: 0.6, wellness: 0.95, together: 0.9, unique: 0.4, nightlife: 0.6},
      setting: {sea: 1, hills: 0.4, countryside: 0.3}, evening: 0.55, crowd: 0.5,
      climate: {high: 30.4, low: 25.4, rainyDays: 5, humid: 0.8, sky: 'clear', source: 'thailand', note: 'One of the island’s driest, calmest months, and a few degrees cooler than Bangkok. The sea is about 29°C.'},
      swim: 0.85, kinds: ['waterSport', 'massage', 'roadTrip'], demands: {steep: 0.15}, unfamiliar: 0.25,
      diet: {vegetarian: 0.75, vegan: 0.65, noRedMeat: 0.8, noSeafood: 0.55, noRaw: 0.9, allergy: 0.5},
      stayBest: {view: 1, character: 0.6, resort: 1, pool: 1, privateBath: 0.75},
      stays: {comfort: ['a small hotel near Fisherman’s Village', 75], character: ['beach bungalows on the quiet north shore', 180], luxury: ['a hillside pool villa over the sea', 600]},
      daily: {food: 50, activities: 35, local: 18},
      arrive: 'Twenty minutes from the runway to the water.',
      free: 'Pool, sea, a massage, a long dinner.',
      days: [
        {title: 'The marine park', am: 'Boat to the Ang Thong islands', pm: 'Kayak, the viewpoint steps, the green lagoon', eve: 'Dinner at Fisherman’s Village', level: 4, suits: ['nature', 'scenic', 'adventure', 'outdoors']},
        {title: 'The quiet south', am: 'Drive the coconut roads to a hill temple', pm: 'Longtail to Koh Madsum for lunch', eve: 'Sunset on the west coast', level: 2, suits: ['scenic', 'together', 'outdoors', 'culture']},
        {title: 'A spa day', am: 'Yoga or a slow breakfast', pm: 'A half-day treatment in a hillside spa', eve: 'A beach table, or a bar in Bophut', level: 1, suits: ['wellness', 'together', 'nightlife']},
        {title: 'Eat the island', am: 'A southern Thai cooking class', pm: 'Beach', eve: 'The walking-street market', level: 2, suits: ['food', 'shopping', 'neighbourhoods']}
      ]
    }
  ],
  routes: [
    {id: 'bangkok-chiangmai-chiangrai', name: 'Capital, temple city and tea hills', flights: 'bangkok-bangkok', loose: 0.65,
      stops: [{at: 'bangkok', nights: [2, 3, 3]}, {at: 'chiangmai', nights: [3, 4, 5]}, {at: 'chiangrai', nights: [2, 3, 4]}]},
    {id: 'bangkok-chiangmai-kohyao', name: 'City, old walls, then a quiet island', flights: 'bangkok-phuket', loose: 0.55,
      stops: [{at: 'bangkok', nights: [2, 2, 3]}, {at: 'chiangmai', nights: [3, 3, 4]}, {at: 'kohyao', nights: [3, 5, 7]}]},
    {id: 'bangkok-samui', name: 'A few days of city, then one island', flights: 'bangkok-bangkok', loose: 0.8,
      stops: [{at: 'bangkok', nights: [2, 3, 4]}, {at: 'samui', nights: [4, 6, 8]}]},
    {id: 'khaosok-kohyao-railay', name: 'Rainforest lake and limestone islands', flights: 'phuket-krabi', loose: 0.45,
      stops: [{at: 'khaosok', nights: [2, 2, 3]}, {at: 'kohyao', nights: [3, 4, 5]}, {at: 'railay', nights: [2, 3, 4]}]},
    {id: 'kohyao-lanta', name: 'Two quiet islands, slowly', flights: 'phuket-krabi', loose: 0.7,
      stops: [{at: 'kohyao', nights: [3, 5, 6]}, {at: 'lanta', nights: [3, 5, 7]}]},
    {id: 'bangkok-khaosok-samui', name: 'City, jungle lake, palm island', flights: 'bangkok-bangkok', loose: 0.5,
      stops: [{at: 'bangkok', nights: [2, 2, 3]}, {at: 'khaosok', nights: [2, 3, 3]}, {at: 'samui', nights: [3, 5, 7]}]}
  ],
  legs: {
    'bangkok>chiangmai': {how: 'Short flight', kind: 'flight', hours: 3.25, cost: 110},
    'chiangmai>chiangrai': {how: 'Private car through the hills, or the comfortable bus', kind: 'drive', hours: 3.25, cost: 75, winding: true},
    'chiangmai>kohyao': {how: 'Direct flight to Phuket, then a speedboat', kind: 'flight', hours: 5.5, cost: 210},
    'bangkok>samui': {how: 'Direct flight', kind: 'flight', hours: 3.5, cost: 280},
    'bangkok>khaosok': {how: 'Flight to Surat Thani, then a car', kind: 'flight', hours: 4.5, cost: 150},
    'khaosok>samui': {how: 'Car to Don Sak pier, then the ferry', kind: 'boat', hours: 4.5, cost: 85},
    'khaosok>kohyao': {how: 'Car to the pier on Phuket, then a speedboat', kind: 'drive', hours: 3.75, cost: 100},
    'kohyao>railay': {how: 'Speedboat across the bay, then a longtail', kind: 'boat', hours: 1.5, cost: 45},
    'kohyao>lanta': {how: 'Speedboat to the Krabi side, then a car and a short car ferry', kind: 'boat', hours: 3.5, cost: 95}
  },
  arrivals: {
    bangkok: {how: 'Car or airport train', hours: 0.75, cost: 14},
    khaosok: {how: 'Car from Phuket airport', hours: 2.5, cost: 80},
    kohyao: {how: 'Car to the pier, then a speedboat from Phuket', hours: 1.5, cost: 40}
  },
  departures: {
    chiangrai: {how: 'Flight to Bangkok, then home', hours: 3.5, cost: 130, kind: 'flight'},
    samui: {how: 'Flight to Bangkok, then home', hours: 3.5, cost: 280, kind: 'flight'},
    kohyao: {how: 'Speedboat and car to Phuket airport, then home', hours: 1.5, cost: 40},
    railay: {how: 'Longtail and car to Krabi airport, then home', hours: 1.5, cost: 30},
    lanta: {how: 'Car and ferry to Krabi airport, then home', hours: 2.25, cost: 70}
  },
  flights: {
    'bangkok-bangkok': {range: [45000, 64000], nights: 0, out: 'Direct to Bangkok, about 4½ hours.', back: 'Direct home from Bangkok.'},
    'bangkok-phuket': {range: [47000, 68000], nights: 0, out: 'Direct to Bangkok, about 4½ hours.', back: 'Direct home from Phuket.'},
    'phuket-krabi': {range: [50000, 74000], nights: 0, out: 'Direct to Phuket, about 4½ hours.', back: 'Home from Krabi, usually with one stop in Bangkok.'}
  }
};
