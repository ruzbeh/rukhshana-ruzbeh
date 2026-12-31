// Costs are planning estimates for two people in US dollars. `stays` is per night; bay cruises include meals and outings.
export const VIETNAM = [
  {
    id: 'hanoi', name: 'Hanoi', country: 'vietnam', region: 'Red River delta',
    line: 'Lakes, balconies and pavement cafés, and a thousand years of layers.',
    does: {neighbourhoods: 1, culture: 0.85, food: 1, nature: 0.15, shopping: 0.7, scenic: 0.15, outdoors: 0.25, adventure: 0.25, wellness: 0.5, together: 0.45, unique: 0.75, nightlife: 0.65},
    setting: {bigCity: 0.95, oldTown: 0.55, water: 0.35}, evening: 0.8, crowd: 0.7,
    climate: {high: 23.3, low: 17.9, rainyDays: 15, humid: 0.8, sky: 'misty', source: 'vn', note: 'Drizzle more than downpours, and very little sun: about 48 hours in the whole month.'},
    swim: 0, kinds: ['massage'], demands: {steep: 0.1}, unfamiliar: 0.45,
    diet: {vegetarian: 0.75, vegan: 0.65, noRedMeat: 0.6, noSeafood: 0.55, noRaw: 0.9, allergy: 0.45},
    stayBest: {view: 0.45, character: 0.9, resort: 0.4, pool: 0.4, privateBath: 0.2},
    stays: {comfort: ['a small hotel in the Old Quarter', 55], character: ['a boutique hotel in an old villa', 100], luxury: ['a grand colonial-era hotel', 290]},
    daily: {food: 36, activities: 30, local: 10},
    arrive: 'Egg coffee by the lake, then an early dinner.',
    free: 'Walk until you find a balcony, then stay on it.',
    days: [
      {title: 'The Old Quarter on foot', am: 'Street breakfast with someone who knows where', pm: 'Temple of Literature, then a rest', eve: 'Water puppets or a rooftop', level: 3, suits: ['food', 'neighbourhoods', 'culture', 'unique']},
      {title: 'Lakes and lanes', am: 'Tran Quoc pagoda and West Lake', pm: 'Silk, lacquer and coffee', eve: 'Bia hoi corner, or jazz', level: 2, suits: ['neighbourhoods', 'shopping', 'nightlife', 'culture']}
    ]
  },
  {
    id: 'ninhbinh', name: 'Ninh Binh', country: 'vietnam', region: 'Red River delta',
    line: 'Limestone towers standing in rice fields, seen from a rowing boat.',
    does: {neighbourhoods: 0.35, culture: 0.7, food: 0.5, nature: 0.95, shopping: 0.05, scenic: 0.95, outdoors: 0.95, adventure: 0.45, wellness: 0.4, together: 0.75, unique: 0.85, nightlife: 0.05},
    setting: {countryside: 1, water: 0.85, hills: 0.5}, evening: 0.08, crowd: 0.5,
    climate: {high: 23, low: 18, rainyDays: 14, humid: 0.8, sky: 'misty', source: 'estimate', note: 'Soft grey light and mist round the towers are common.'},
    swim: 0, kinds: ['caves', 'hiking'], demands: {steep: 0.5, boats: true}, unfamiliar: 0.5,
    diet: {vegetarian: 0.65, vegan: 0.55, noRedMeat: 0.45, noSeafood: 0.7, noRaw: 0.9, allergy: 0.4},
    stayBest: {view: 0.95, character: 0.85, resort: 0.45, pool: 0.75, privateBath: 0.2},
    stays: {comfort: ['a family-run lodge among the rice', 45], character: ['bungalows under the cliffs', 95], luxury: ['a valley resort', 220]},
    daily: {food: 28, activities: 32, local: 12},
    arrive: 'Bicycles out for the last hour of light.',
    free: 'Hammock, pool, one short ride.',
    days: [
      {title: 'By rowing boat', am: 'Trang An’s caves and river, early', pm: 'Pool and a nap', eve: 'Dinner among the fields', level: 3, suits: ['nature', 'scenic', 'outdoors', 'unique']},
      {title: 'Old capital by bicycle', am: 'Hoa Lu temples on back lanes', pm: 'Mua cave steps if you feel like 500 of them', eve: 'Early night', level: 4, suits: ['culture', 'outdoors', 'adventure']}
    ]
  },
  {
    id: 'halong', name: 'Ha Long Bay', country: 'vietnam', region: 'Gulf of Tonkin',
    line: 'The famous bay of islands, seen from your cabin window.',
    does: {neighbourhoods: 0.02, culture: 0.25, food: 0.6, nature: 0.95, shopping: 0.02, scenic: 1, outdoors: 0.7, adventure: 0.45, wellness: 0.5, together: 0.85, unique: 0.95, nightlife: 0.1},
    setting: {sea: 0.9, water: 0.6}, evening: 0.1, crowd: 0.7,
    climate: {high: 21.8, low: 17.5, rainyDays: 14, humid: 0.85, sky: 'misty', source: 'vn', note: 'Often misty in March. Moody rather than blue. Fog can cancel a sailing.'},
    swim: 0.12, kinds: ['caves', 'waterSport'], demands: {boats: true, overnight: true, steep: 0.35}, unfamiliar: 0.35,
    diet: {vegetarian: 0.65, vegan: 0.55, noRedMeat: 0.7, noSeafood: 0.45, noRaw: 0.9, allergy: 0.45},
    stayBest: {view: 1, character: 0.6, resort: 0.6, pool: 0.35, privateBath: 0.25},
    stays: {comfort: ['a mid-size cruise cabin', 260], character: ['a small wooden boat, few cabins', 380], luxury: ['a suite with its own balcony', 620]}, allInclusive: true, maxNights: 2,
    daily: {food: 0, activities: 0, local: 0},
    arrive: 'Board by noon, lunch as the islands begin.',
    free: 'Deck chairs, and the islands going by.',
    days: [
      {title: 'Deeper into the bay', am: 'Kayak through a sea cave', pm: 'A quiet beach, then the deck', eve: 'Dinner on board', level: 3, suits: ['nature', 'outdoors', 'adventure', 'scenic']}
    ]
  },
  {
    id: 'lanha', name: 'Lan Ha Bay', country: 'vietnam', region: 'Gulf of Tonkin',
    line: 'The same islands as Ha Long, with fewer boats between them.',
    does: {neighbourhoods: 0.05, culture: 0.3, food: 0.6, nature: 1, shopping: 0.02, scenic: 1, outdoors: 0.85, adventure: 0.6, wellness: 0.5, together: 0.95, unique: 0.95, nightlife: 0.05},
    setting: {sea: 0.95, water: 0.6}, evening: 0.05, crowd: 0.35,
    climate: {high: 21.8, low: 17.5, rainyDays: 14, humid: 0.85, sky: 'misty', source: 'vn', note: 'Often misty in March. Calm water, cool for swimming. Fog can cancel a sailing.'},
    swim: 0.15, kinds: ['caves', 'waterSport'], demands: {boats: true, overnight: true, steep: 0.25}, unfamiliar: 0.35,
    diet: {vegetarian: 0.65, vegan: 0.55, noRedMeat: 0.7, noSeafood: 0.45, noRaw: 0.9, allergy: 0.45},
    stayBest: {view: 1, character: 0.75, resort: 0.6, pool: 0.4, privateBath: 0.3},
    stays: {comfort: ['a mid-size cruise cabin', 270], character: ['a small boat, about ten cabins', 400], luxury: ['a balcony suite with a deep bath', 640]}, allInclusive: true, maxNights: 2,
    daily: {food: 0, activities: 0, local: 0},
    arrive: 'Board by noon, and drop anchor somewhere empty.',
    free: 'Tea on the balcony while the islands go by.',
    days: [
      {title: 'By kayak and bicycle', am: 'Kayak the lagoons, or ride to Viet Hai village', pm: 'Swim if it’s warm, deck if it isn’t', eve: 'Dinner on board', level: 3, suits: ['outdoors', 'nature', 'adventure', 'together']}
    ]
  },
  {
    id: 'sapa', name: 'Sapa', country: 'vietnam', region: 'Northern mountains',
    line: 'Terraced valleys and hill villages under Vietnam’s highest peak.',
    does: {neighbourhoods: 0.4, culture: 0.8, food: 0.5, nature: 0.95, shopping: 0.3, scenic: 0.95, outdoors: 0.95, adventure: 0.7, wellness: 0.55, together: 0.65, unique: 0.85, nightlife: 0.1},
    setting: {hills: 1, countryside: 0.85}, evening: 0.15, crowd: 0.45,
    climate: {high: 18.2, low: 10.8, rainyDays: 16, humid: 0.75, sky: 'misty', source: 'vn', note: 'Cloud can sit on the valley for a day, then lift in minutes. The terraces are brown or being flooded in March, not green.'},
    swim: 0, kinds: ['hiking', 'massage'], demands: {steep: 0.75, winding: true}, unfamiliar: 0.55,
    diet: {vegetarian: 0.6, vegan: 0.5, noRedMeat: 0.45, noSeafood: 0.75, noRaw: 0.9, allergy: 0.4},
    stayBest: {view: 1, character: 0.8, resort: 0.5, pool: 0.35, privateBath: 0.35},
    stays: {comfort: ['a hotel in town with a valley view', 55], character: ['a lodge out among the terraces', 130], luxury: ['a grand mountain hotel', 270]},
    daily: {food: 30, activities: 40, local: 12},
    arrive: 'Tea, a blanket, and whatever the cloud lets you see.',
    free: 'A fire, a book, and the valley when it shows.',
    days: [
      {title: 'Village to village', am: 'Walk the Muong Hoa valley with a local guide', pm: 'Lunch in a village house, lift back', eve: 'Herbal bath', level: 4, suits: ['outdoors', 'culture', 'nature', 'adventure']},
      {title: 'Above the cloud', am: 'Cable car to Fansipan if it’s clear', pm: 'Market and coffee', eve: 'Hotpot', level: 3, suits: ['scenic', 'nature', 'shopping', 'unique']}
    ]
  },
  {
    id: 'puluong', name: 'Pu Luong', country: 'vietnam', region: 'Thanh Hoa hills',
    line: 'A valley of rice terraces, waterwheels and stilt houses that few people reach.',
    does: {neighbourhoods: 0.35, culture: 0.65, food: 0.5, nature: 1, shopping: 0.02, scenic: 0.9, outdoors: 0.95, adventure: 0.5, wellness: 0.55, together: 0.95, unique: 0.85, nightlife: 0},
    setting: {countryside: 1, hills: 0.9, water: 0.4}, evening: 0.02, crowd: 0.12,
    climate: {high: 27, low: 18, rainyDays: 7, humid: 0.7, sky: 'mixed', source: 'estimate', note: 'Estimated from the nearest station. Warm days, hazy views, young rice in the terraces.'},
    swim: 0.05, kinds: ['hiking', 'massage'], demands: {steep: 0.5, winding: true}, unfamiliar: 0.55,
    diet: {vegetarian: 0.6, vegan: 0.5, noRedMeat: 0.45, noSeafood: 0.8, noRaw: 0.9, allergy: 0.35},
    stayBest: {view: 1, character: 0.9, resort: 0.45, pool: 0.85, privateBath: 0.2},
    stays: {comfort: ['a stilt-house lodge', 50], character: ['a bungalow over the terraces', 105], luxury: ['a pool villa on the hillside', 185]},
    daily: {food: 28, activities: 25, local: 10},
    arrive: 'Pool at the edge of the terraces before dinner.',
    free: 'The view, the pool, nowhere to be.',
    days: [
      {title: 'Through the terraces', am: 'Walk between Thai villages', pm: 'Bamboo raft by the waterwheels', eve: 'Dinner at the lodge', level: 3, suits: ['nature', 'outdoors', 'culture', 'scenic']},
      {title: 'Up to Son Ba Muoi', am: 'Motorbike or car to the high villages', pm: 'Pool, massage', eve: 'Early night', level: 3, suits: ['scenic', 'adventure', 'culture']}
    ]
  },
  {
    id: 'maichau', name: 'Mai Chau', country: 'vietnam', region: 'Hoa Binh hills',
    line: 'A flat green valley ringed by hills, best on a bicycle.',
    does: {neighbourhoods: 0.4, culture: 0.75, food: 0.5, nature: 0.85, shopping: 0.2, scenic: 0.8, outdoors: 0.9, adventure: 0.35, wellness: 0.55, together: 0.85, unique: 0.7, nightlife: 0.02},
    setting: {countryside: 1, hills: 0.75}, evening: 0.05, crowd: 0.25,
    climate: {high: 29.5, low: 19.1, rainyDays: 5, humid: 0.7, sky: 'mixed', source: 'vn', note: 'Warm days, often hazy.'},
    swim: 0.02, kinds: ['hiking', 'massage', 'caves'], demands: {steep: 0.15, winding: true}, unfamiliar: 0.5,
    diet: {vegetarian: 0.6, vegan: 0.5, noRedMeat: 0.45, noSeafood: 0.8, noRaw: 0.9, allergy: 0.35},
    stayBest: {view: 0.85, character: 0.85, resort: 0.4, pool: 0.75, privateBath: 0.2},
    stays: {comfort: ['a village stilt-house stay', 45], character: ['an ecolodge above the rice', 115], luxury: ['a hillside lodge suite', 190]},
    daily: {food: 28, activities: 22, local: 8},
    arrive: 'A flat ride between villages as it cools.',
    free: 'Pool, weaving looms next door, a long lunch.',
    days: [
      {title: 'The valley by bicycle', am: 'White Thai villages and looms', pm: 'Pool', eve: 'Rice wine and a village dinner', level: 2, suits: ['outdoors', 'culture', 'neighbourhoods', 'together']}
    ]
  },
  {
    id: 'hue', name: 'Hue', country: 'vietnam', region: 'Central coast',
    line: 'The old imperial capital: a walled city, garden tombs, a slow river.',
    does: {neighbourhoods: 0.65, culture: 1, food: 0.95, nature: 0.4, shopping: 0.25, scenic: 0.6, outdoors: 0.5, adventure: 0.2, wellness: 0.5, together: 0.65, unique: 0.75, nightlife: 0.25},
    setting: {oldTown: 0.75, water: 0.8, countryside: 0.3}, evening: 0.35, crowd: 0.3,
    climate: {high: 29.4, low: 20, rainyDays: 11, humid: 0.75, sky: 'mixed', source: 'vn'},
    swim: 0.15, kinds: ['massage'], demands: {steep: 0.2}, unfamiliar: 0.45,
    diet: {vegetarian: 0.85, vegan: 0.8, noRedMeat: 0.6, noSeafood: 0.55, noRaw: 0.9, allergy: 0.4},
    stayBest: {view: 0.7, character: 0.9, resort: 0.5, pool: 0.7, privateBath: 0.2},
    stays: {comfort: ['a riverside hotel', 45], character: ['a garden house', 95], luxury: ['an art deco hotel on the river', 200]},
    daily: {food: 30, activities: 28, local: 10},
    arrive: 'River path at sunset, bowls of bun bo.',
    free: 'Garden, tea, a cyclo if you like.',
    days: [
      {title: 'The citadel', am: 'Imperial City before the heat', pm: 'Garden-house lunch and a rest', eve: 'A boat on the Perfume River', level: 3, suits: ['culture', 'food', 'scenic']},
      {title: 'Tombs by bicycle', am: 'Tu Duc’s lake tomb and Thuy Xuan', pm: 'Pagoda lunch cooked by nuns', eve: 'Imperial-style dinner', level: 3, suits: ['culture', 'outdoors', 'unique', 'food']}
    ]
  },
  {
    id: 'langco', name: 'Lang Co', country: 'vietnam', region: 'Central coast',
    line: 'A long empty beach between a lagoon and green mountains.',
    does: {neighbourhoods: 0.1, culture: 0.2, food: 0.55, nature: 0.85, shopping: 0.02, scenic: 0.9, outdoors: 0.7, adventure: 0.4, wellness: 0.85, together: 1, unique: 0.5, nightlife: 0.05},
    setting: {sea: 1, hills: 0.5, countryside: 0.5, water: 0.6}, evening: 0.05, crowd: 0.1,
    climate: {high: 28.5, low: 21, rainyDays: 8, humid: 0.7, sky: 'mixed', source: 'estimate', note: 'Between two stations. The sea is about 23°C and getting calmer.'},
    swim: 0.6, kinds: ['massage', 'waterSport'], demands: {steep: 0.1}, unfamiliar: 0.3,
    diet: {vegetarian: 0.65, vegan: 0.55, noRedMeat: 0.7, noSeafood: 0.5, noRaw: 0.9, allergy: 0.5},
    stayBest: {view: 0.95, character: 0.4, resort: 1, pool: 1, privateBath: 0.45},
    stays: {comfort: ['a lagoon hotel', 75], character: ['a low-key beach resort', 165], luxury: ['a pool villa on the beach', 420]},
    daily: {food: 45, activities: 20, local: 8},
    arrive: 'Shoes off.',
    free: 'Beach, book, nap, dinner.',
    days: [
      {title: 'The Hai Van pass', am: 'Over the pass by jeep or car', pm: 'Lagoon lunch, then the beach', eve: 'Dinner by the water', level: 3, suits: ['scenic', 'food', 'adventure']},
      {title: 'Spa and sand', am: 'Late breakfast', pm: 'A long treatment for two', eve: 'A table on the beach', level: 1, suits: ['wellness', 'together']}
    ]
  },
  {
    id: 'danang', name: 'Da Nang', country: 'vietnam', region: 'Central coast',
    line: 'A bright beach city with easy flights and good seafood.',
    does: {neighbourhoods: 0.5, culture: 0.4, food: 0.85, nature: 0.6, shopping: 0.4, scenic: 0.65, outdoors: 0.65, adventure: 0.45, wellness: 0.75, together: 0.7, unique: 0.4, nightlife: 0.6},
    setting: {sea: 0.95, bigCity: 0.6, hills: 0.35, water: 0.3}, evening: 0.65, crowd: 0.45,
    climate: {high: 28.3, low: 21.8, rainyDays: 5, humid: 0.7, sky: 'clear', source: 'vn', note: 'One of the best months. The sea is about 23 to 24°C.'},
    swim: 0.65, kinds: ['massage', 'waterSport', 'roadTrip', 'caves'], demands: {steep: 0.25}, unfamiliar: 0.3,
    diet: {vegetarian: 0.75, vegan: 0.65, noRedMeat: 0.7, noSeafood: 0.55, noRaw: 0.9, allergy: 0.5},
    stayBest: {view: 0.95, character: 0.35, resort: 1, pool: 1, privateBath: 0.35},
    stays: {comfort: ['a hotel a street from the beach', 60], character: ['a small beachfront hotel', 120], luxury: ['a resort on the Son Tra headland', 360]},
    daily: {food: 40, activities: 28, local: 12},
    arrive: 'A swim before unpacking.',
    free: 'Beach in the morning, massage after lunch.',
    days: [
      {title: 'Son Tra headland', am: 'Drive the headland, watch for langurs', pm: 'Beach', eve: 'Seafood on the front', level: 2, suits: ['nature', 'scenic', 'food', 'outdoors']},
      {title: 'Marble Mountains', am: 'Cave temples before the heat', pm: 'Cham museum, coffee', eve: 'Dragon bridge and a bar', level: 3, suits: ['culture', 'adventure', 'nightlife']}
    ]
  },
  {
    id: 'hoian', name: 'Hoi An', country: 'vietnam', region: 'Central coast',
    line: 'A lantern-lit trading port, with rice fields on one side and beach on the other.',
    does: {neighbourhoods: 0.95, culture: 0.9, food: 1, nature: 0.55, shopping: 0.85, scenic: 0.6, outdoors: 0.8, adventure: 0.3, wellness: 0.85, together: 0.95, unique: 0.85, nightlife: 0.35},
    setting: {oldTown: 1, sea: 0.7, countryside: 0.55, water: 0.65}, evening: 0.45, crowd: 0.65,
    climate: {high: 28.3, low: 21.8, rainyDays: 5, humid: 0.7, sky: 'clear', source: 'vn', note: 'Warm and mostly dry. Figures are from Da Nang, 30 km away.'},
    swim: 0.6, kinds: ['massage', 'waterSport'], demands: {steep: 0.05}, unfamiliar: 0.3,
    diet: {vegetarian: 0.85, vegan: 0.75, noRedMeat: 0.65, noSeafood: 0.6, noRaw: 0.9, allergy: 0.5},
    stayBest: {view: 0.75, character: 0.95, resort: 0.85, pool: 0.95, privateBath: 0.35},
    stays: {comfort: ['a homestay with a pool', 55], character: ['a riverside boutique hotel', 125], luxury: ['a beach or rice-field resort', 370]},
    daily: {food: 38, activities: 30, local: 8},
    arrive: 'Bicycles into town as the lanterns come on.',
    free: 'Breakfast that turns into lunch. Beach if you feel like it.',
    days: [
      {title: 'The old port', am: 'Merchant houses before nine', pm: 'Tailor, then the pool', eve: 'Riverside dinner by lantern light', level: 2, suits: ['culture', 'neighbourhoods', 'shopping', 'together']},
      {title: 'Cook together', am: 'Market and a cooking class in the herb village', pm: 'An Bang beach', eve: 'Something small in town', level: 2, suits: ['food', 'unique', 'outdoors']},
      {title: 'My Son at dawn', am: 'Cham temples before the buses', pm: 'Massage and a nap', eve: 'Long dinner', level: 3, suits: ['culture', 'nature', 'wellness']},
      {title: 'Fields and river', am: 'Cycle the rice paths to Cam Kim island', pm: 'Basket boats or a workshop', eve: 'Beach bar at sunset', level: 3, suits: ['outdoors', 'nature', 'neighbourhoods', 'scenic']}
    ]
  },
  {
    id: 'quynhon', name: 'Quy Nhon', country: 'vietnam', region: 'South-central coast',
    line: 'Fishing villages, Cham towers and long bays that haven’t filled up yet.',
    does: {neighbourhoods: 0.45, culture: 0.5, food: 0.75, nature: 0.85, shopping: 0.1, scenic: 0.85, outdoors: 0.8, adventure: 0.5, wellness: 0.75, together: 0.95, unique: 0.6, nightlife: 0.15},
    setting: {sea: 1, countryside: 0.55, hills: 0.3}, evening: 0.2, crowd: 0.15,
    climate: {high: 29.3, low: 23.1, rainyDays: 5, humid: 0.7, sky: 'clear', source: 'vn', note: 'Dry and sunny. The sea is about 25°C.'},
    swim: 0.75, kinds: ['waterSport', 'massage', 'roadTrip'], demands: {steep: 0.15}, unfamiliar: 0.5,
    diet: {vegetarian: 0.55, vegan: 0.45, noRedMeat: 0.65, noSeafood: 0.4, noRaw: 0.85, allergy: 0.4},
    stayBest: {view: 1, character: 0.65, resort: 0.9, pool: 0.95, privateBath: 0.4},
    stays: {comfort: ['a guesthouse in Bai Xep village', 45], character: ['a small beach hotel', 125], luxury: ['a cliffside pool villa', 400]},
    daily: {food: 36, activities: 24, local: 14},
    arrive: 'A swim, and grilled fish on the sand.',
    free: 'One bay, all day.',
    days: [
      {title: 'Ky Co and Eo Gio', am: 'Boat to the clear-water beach', pm: 'Cliff path at Eo Gio', eve: 'Fishing-village dinner', level: 3, suits: ['nature', 'outdoors', 'scenic', 'adventure']},
      {title: 'Towers and salt', am: 'Cham towers', pm: 'Coast road by car or motorbike', eve: 'Seafood street', level: 3, suits: ['culture', 'scenic', 'food', 'neighbourhoods']}
    ]
  },
  {
    id: 'dalat', name: 'Da Lat', country: 'vietnam', region: 'Central Highlands',
    line: 'Pine woods, flower farms and coffee at 1,500 metres.',
    does: {neighbourhoods: 0.6, culture: 0.45, food: 0.75, nature: 0.8, shopping: 0.4, scenic: 0.8, outdoors: 0.8, adventure: 0.75, wellness: 0.45, together: 0.8, unique: 0.55, nightlife: 0.35},
    setting: {hills: 0.95, water: 0.5, oldTown: 0.3, countryside: 0.5}, evening: 0.45, crowd: 0.45,
    climate: {high: 25.1, low: 13, rainyDays: 6, humid: 0.45, sky: 'clear', source: 'vn', note: 'Sunny days, cool nights. Take a jumper.'},
    swim: 0, kinds: ['hiking', 'caves', 'roadTrip'], demands: {steep: 0.35, winding: true}, unfamiliar: 0.4,
    diet: {vegetarian: 0.8, vegan: 0.75, noRedMeat: 0.65, noSeafood: 0.75, noRaw: 0.9, allergy: 0.45},
    stayBest: {view: 0.85, character: 0.85, resort: 0.45, pool: 0.35, privateBath: 0.25},
    stays: {comfort: ['a hillside guesthouse', 45], character: ['a restored French villa', 110], luxury: ['a lakeside heritage hotel', 230]},
    daily: {food: 32, activities: 34, local: 14},
    arrive: 'Coffee above the pines.',
    free: 'Jumper on, coffee, a lake.',
    days: [
      {title: 'Farms and falls', am: 'Coffee farm and a waterfall', pm: 'Flower gardens or the old railway', eve: 'Night market', level: 3, suits: ['nature', 'food', 'scenic', 'shopping']},
      {title: 'Into the canyon', am: 'Canyoning, or a gentle pine-forest walk', pm: 'Café afternoon', eve: 'Hotpot', level: 4, suits: ['adventure', 'outdoors', 'nature']}
    ]
  },
  {
    id: 'nhatrang', name: 'Nha Trang', country: 'vietnam', region: 'South-central coast',
    line: 'A lively bay city with islands, reefs and mud baths.',
    does: {neighbourhoods: 0.35, culture: 0.35, food: 0.8, nature: 0.65, shopping: 0.4, scenic: 0.65, outdoors: 0.8, adventure: 0.7, wellness: 0.85, together: 0.7, unique: 0.4, nightlife: 0.7},
    setting: {sea: 1, bigCity: 0.45}, evening: 0.7, crowd: 0.55,
    climate: {high: 29, low: 23, rainyDays: 5, humid: 0.7, sky: 'clear', source: 'estimate', note: 'Dry season. The sea is about 25°C.'},
    swim: 0.8, kinds: ['waterSport', 'massage', 'hotSpring'], demands: {steep: 0.05}, unfamiliar: 0.25,
    diet: {vegetarian: 0.65, vegan: 0.55, noRedMeat: 0.7, noSeafood: 0.45, noRaw: 0.9, allergy: 0.45},
    stayBest: {view: 0.9, character: 0.35, resort: 1, pool: 1, privateBath: 0.35},
    stays: {comfort: ['a high-rise near the beach', 55], character: ['a quiet bay resort', 145], luxury: ['a villa reached by boat', 430]},
    daily: {food: 40, activities: 34, local: 10},
    arrive: 'Beach until dinner.',
    free: 'Sun lounger, warm sea, nothing else.',
    days: [
      {title: 'Out to the islands', am: 'Snorkel or dive off Hon Mun', pm: 'Quiet beach', eve: 'Seafood', level: 3, suits: ['adventure', 'outdoors', 'nature']},
      {title: 'Mud and towers', am: 'Po Nagar Cham towers', pm: 'Mud bath and hot pools', eve: 'Rooftop drink', level: 2, suits: ['wellness', 'culture', 'nightlife', 'together']}
    ]
  },
  {
    id: 'phuquoc', name: 'Phu Quoc', country: 'vietnam', region: 'Gulf of Thailand',
    line: 'A warm island with calm water and sunsets over the sea.',
    does: {neighbourhoods: 0.25, culture: 0.25, food: 0.75, nature: 0.75, shopping: 0.25, scenic: 0.7, outdoors: 0.8, adventure: 0.6, wellness: 0.95, together: 1, unique: 0.4, nightlife: 0.4},
    setting: {sea: 1, countryside: 0.35}, evening: 0.35, crowd: 0.45,
    climate: {high: 32.1, low: 24.9, rainyDays: 7, humid: 0.75, sky: 'clear', source: 'vn', note: 'Hot, sunny and calm. The sea is about 29°C.'},
    swim: 1, kinds: ['waterSport', 'massage'], demands: {steep: 0.05}, unfamiliar: 0.25,
    diet: {vegetarian: 0.65, vegan: 0.55, noRedMeat: 0.7, noSeafood: 0.45, noRaw: 0.9, allergy: 0.45},
    stayBest: {view: 0.95, character: 0.5, resort: 1, pool: 1, privateBath: 0.4},
    stays: {comfort: ['a small beach hotel', 70], character: ['bungalows in a garden by the sea', 155], luxury: ['a pool villa on a private bay', 430]},
    daily: {food: 44, activities: 28, local: 14},
    arrive: 'In the sea within the hour.',
    free: 'Swim, shade, swim.',
    days: [
      {title: 'The southern islands', am: 'Snorkel by small boat', pm: 'Beach lunch', eve: 'Sunset on Long Beach', level: 3, suits: ['adventure', 'outdoors', 'nature', 'scenic']},
      {title: 'North of the island', am: 'Forest walk and a pepper farm', pm: 'Empty beaches up north', eve: 'Night market or a beach table', level: 2, suits: ['nature', 'food', 'outdoors', 'neighbourhoods']},
      {title: 'Nothing but water', am: 'Late breakfast', pm: 'A massage by the sea', eve: 'Dinner with your feet in the sand', level: 1, suits: ['wellness', 'together']}
    ]
  },
  {
    id: 'hcmc', name: 'Ho Chi Minh City', country: 'vietnam', region: 'The south',
    line: 'Fast, warm and modern, with old apartment blocks full of cafés.',
    does: {neighbourhoods: 0.85, culture: 0.65, food: 1, nature: 0.1, shopping: 0.8, scenic: 0.1, outdoors: 0.2, adventure: 0.35, wellness: 0.6, together: 0.4, unique: 0.6, nightlife: 1},
    setting: {bigCity: 1, water: 0.2}, evening: 1, crowd: 0.75,
    climate: {high: 33.6, low: 24.9, rainyDays: 1, humid: 0.6, sky: 'clear', source: 'vn', note: 'Dry and hot. Plan indoors from noon to four.'},
    swim: 0, kinds: ['massage'], demands: {steep: 0.05}, unfamiliar: 0.35,
    diet: {vegetarian: 0.85, vegan: 0.75, noRedMeat: 0.7, noSeafood: 0.65, noRaw: 0.9, allergy: 0.55},
    stayBest: {view: 0.6, character: 0.7, resort: 0.6, pool: 0.75, privateBath: 0.2},
    stays: {comfort: ['a hotel in District 1 or 3', 60], character: ['a design hotel in an old building', 105], luxury: ['a river-view tower hotel', 270]},
    daily: {food: 42, activities: 30, local: 12},
    arrive: 'Iced coffee, a shower, dinner on a roof.',
    free: 'Café to café, with a nap in the hot hours.',
    days: [
      {title: 'Apartments and alleys', am: 'Café apartment blocks and the old post office', pm: 'War Remnants Museum, or a long lunch', eve: 'Street food by scooter', level: 3, suits: ['neighbourhoods', 'culture', 'food', 'nightlife']},
      {title: 'Cholon', am: 'Temples and markets of the Chinese quarter', pm: 'Pool in the heat', eve: 'Cocktails up high', level: 2, suits: ['culture', 'shopping', 'food', 'nightlife']}
    ]
  }
];
