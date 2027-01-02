// Costs are planning estimates for two people in US dollars. `stays` is per night.
export default {
  country: {id: 'taiwan', name: 'Taiwan', currency: 'USD'},
  visaPerPerson: {USD: 50},
  entry: 'On an Indian passport, you each need a permit before you travel: free and online if you hold, or held in the last ten years, a visa from Japan, South Korea, the UK, the US, Canada, Australia, New Zealand or a Schengen country; otherwise a paid visitor visa from Taiwan’s office in Mumbai.',
  temperatureShift: {w1: -1, w2: -0.4, w3: 0.4, w4: 1.3},
  windowNotes: {
    w1: '27 February to 1 March is a long weekend in Taiwan, so trains and hotels fill. The Taiwan Lantern Festival is planned in Miaoli until about 7 March.',
    w3: 'The pale Yoshino cherry trees on Alishan usually open in the second half of March. Lovely, busy, and rooms there go weeks ahead.',
    w4: 'Cherry blossom on Alishan is usually at its best now. Book the mountain night and the train seats early.'
  },
  check: {label: 'Taiwan travel permit for Indian passports', url: 'https://www.boca.gov.tw/cp-220-1885-b6ae7-2.html'},
  sources: [
    {label: 'Taiwan climate averages, 1991 to 2020', by: 'Central Weather Administration station tables collected on Wikipedia', url: 'https://en.wikipedia.org/wiki/Taipei#Climate'},
    {label: 'Mumbai to Taipei fares', by: 'Expedia', url: 'https://www.expedia.co.in/lp/flights/bom/tpe/mumbai-to-taipei'},
    {label: 'Alishan Forest Railway trains and tickets', by: 'Alishan Forest Railway and Cultural Heritage Office', url: 'https://afrch.forest.gov.tw/EN/0000119'},
    {label: 'Taiwan in March 2027', by: 'Taiwan Obsessed', url: 'https://www.taiwanobsessed.com/taiwan-in-march/'}
  ],
  destinations: [
    {
      id: 'taipei', name: 'Taipei', country: 'taiwan', region: 'Tamsui River basin',
      line: 'Night markets, tea houses and old shopfront lanes, with hot springs at the end of the metro line.',
      does: {neighbourhoods: 0.95, culture: 0.7, food: 0.95, nature: 0.45, shopping: 0.8, scenic: 0.5, outdoors: 0.55, adventure: 0.2, wellness: 0.75, together: 0.6, unique: 0.7, nightlife: 0.75},
      setting: {bigCity: 1, hills: 0.5, water: 0.3, oldTown: 0.35}, evening: 0.85, crowd: 0.55,
      climate: {high: 22.7, low: 16, rainyDays: 14.5, humid: 0.7, sky: 'mixed', source: 'taiwan', note: 'Mild, but rain or drizzle falls on about half the days.'},
      swim: 0, kinds: ['hotSpring', 'massage', 'hiking'], demands: {steep: 0.25}, unfamiliar: 0.45,
      diet: {vegetarian: 0.85, vegan: 0.75, noRedMeat: 0.7, noSeafood: 0.6, noRaw: 0.9, allergy: 0.5},
      stayBest: {view: 0.7, character: 0.75, resort: 0.5, pool: 0.45, privateBath: 0.55},
      stays: {comfort: ['a tidy hotel near a metro stop', 85], character: ['a small design hotel in the old Dadaocheng quarter', 160], luxury: ['a high-floor room with the skyline, or a spring-fed bath in Beitou', 390]},
      daily: {food: 48, activities: 32, local: 10},
      arrive: 'Drop the bags, walk an old street of tea and cloth shops, then eat your way down a night market.',
      free: 'A tea house, a bookshop open late, and no plan.',
      days: [
        {title: 'Old Taipei, slowly', am: 'Dadaocheng’s tea and fabric shops on Dihua Street', pm: 'Longshan Temple, then a long tea tasting', eve: 'Ningxia night market, one small plate at a time', level: 2, suits: ['neighbourhoods', 'food', 'culture', 'shopping']},
        {title: 'Steam at Beitou', am: 'The metro to Beitou and the steaming green valley', pm: 'A private hot spring room for two', eve: 'Dinner back in town, early', level: 1, suits: ['wellness', 'together', 'nature', 'unique']},
        {title: 'Lanterns over the sea', am: 'The Pingxi branch line past waterfalls', pm: 'Jiufen’s stair lanes and a tea house with a sea view', eve: 'Stay until the lanterns are lit and the buses have gone', level: 3, suits: ['scenic', 'neighbourhoods', 'unique', 'together']},
        {title: 'Tea hills and the skyline', am: 'The gondola up to Maokong’s tea gardens', pm: 'A lazy lunch among the tea bushes', eve: 'Elephant Mountain for the city lights', level: 3, suits: ['nature', 'outdoors', 'scenic', 'food']}
      ]
    },
    {
      id: 'jiaoxi', name: 'Jiaoxi', country: 'taiwan', region: 'Yilan plain',
      line: 'A hot spring town between green mountains and the Pacific, an hour or so from Taipei. Plain streets, very good baths.',
      does: {neighbourhoods: 0.4, culture: 0.35, food: 0.75, nature: 0.55, shopping: 0.25, scenic: 0.45, outdoors: 0.55, adventure: 0.25, wellness: 0.85, together: 0.7, unique: 0.4, nightlife: 0.2},
      setting: {hills: 0.7, countryside: 0.6, sea: 0.35}, evening: 0.35, crowd: 0.5,
      climate: {high: 22.7, low: 16, rainyDays: 17, humid: 0.75, sky: 'mixed', source: 'taiwan', note: 'One of the wetter corners of the island: rain on about half the days, which suits a hot bath and not much else.'},
      swim: 0.1, kinds: ['hotSpring', 'massage', 'hiking'], demands: {steep: 0.3}, unfamiliar: 0.5,
      diet: {vegetarian: 0.7, vegan: 0.6, noRedMeat: 0.65, noSeafood: 0.5, noRaw: 0.85, allergy: 0.4},
      stayBest: {view: 0.6, character: 0.45, resort: 0.75, pool: 0.7, privateBath: 0.85},
      stays: {comfort: ['a simple spring hotel in town', 80], character: ['a room with its own spring-fed tub', 170], luxury: ['a hillside spa resort over the Lanyang plain', 400]},
      daily: {food: 42, activities: 20, local: 16},
      arrive: 'Fill the tub in your room before you unpack.',
      free: 'Bath, nap, noodles, bath.',
      days: [
        {title: 'Waterfalls and warm water', am: 'The Wufengqi waterfall path, short and green', pm: 'A long soak, with a view if the cloud lifts', eve: 'Spring onion pancakes and Yilan duck', level: 2, suits: ['wellness', 'nature', 'food', 'together']},
        {title: 'Out to the Pacific', am: 'The old cobbled Caoling trail above the sea, or its first hour', pm: 'Waiao’s black-sand beach and a surf café', eve: 'Feet in the public hot spring park', level: 3, suits: ['outdoors', 'scenic', 'nature', 'wellness']},
        {title: 'Whisky and farm lanes', am: 'The Kavalan distillery, with a tasting', pm: 'Bicycles between the flooded paddies', eve: 'Luodong night market', level: 2, suits: ['food', 'unique', 'together', 'nature']}
      ]
    },
    {
      id: 'sunmoonlake', name: 'Sun Moon Lake', country: 'taiwan', region: 'Nantou highlands',
      line: 'A still jade-green lake in the hills, with tea gardens and a path around the water.',
      does: {neighbourhoods: 0.25, culture: 0.5, food: 0.5, nature: 0.8, shopping: 0.2, scenic: 0.9, outdoors: 0.8, adventure: 0.25, wellness: 0.6, together: 0.9, unique: 0.5, nightlife: 0.05},
      setting: {water: 1, hills: 0.85, countryside: 0.5}, evening: 0.1, crowd: 0.55,
      climate: {high: 22.1, low: 13.9, rainyDays: 10.6, humid: 0.65, sky: 'misty', source: 'taiwan', note: 'Mist on the water at dawn, warm by noon. Weekends bring coach groups; weekdays are calm.'},
      swim: 0, kinds: ['hiking', 'massage'], demands: {steep: 0.3}, unfamiliar: 0.5,
      diet: {vegetarian: 0.65, vegan: 0.55, noRedMeat: 0.6, noSeafood: 0.65, noRaw: 0.9, allergy: 0.4},
      stayBest: {view: 1, character: 0.65, resort: 0.8, pool: 0.75, privateBath: 0.6},
      stays: {comfort: ['a lake-view room in Ita Thao village', 90], character: ['a balcony right above the water', 190], luxury: ['a quiet lakeside hotel where every room faces the lake', 480]},
      daily: {food: 40, activities: 28, local: 14},
      arrive: 'Straight to the water for the last of the light.',
      free: 'A balcony, a pot of black tea, and the lake changing colour.',
      days: [
        {title: 'Round the lake', am: 'Bicycles on the lakeside path before the coaches', pm: 'The boat across to Xuanguang Temple for tea eggs', eve: 'Ita Thao’s little food street', level: 2, suits: ['outdoors', 'scenic', 'together', 'food']},
        {title: 'Tea and a long view', am: 'Maolan hill’s tea gardens, above the mist', pm: 'The ropeway over the ridge', eve: 'Dinner by the water', level: 2, suits: ['nature', 'scenic', 'unique', 'together']},
        {title: 'Temple steps and bells', am: 'The steps up to Ci’en Pagoda', pm: 'Wenwu Temple over the lake, then a massage', eve: 'Nothing but the dark water', level: 3, suits: ['culture', 'scenic', 'wellness', 'outdoors']}
      ]
    },
    {
      id: 'alishan', name: 'Alishan', country: 'taiwan', region: 'Chiayi mountains',
      line: 'Giant cypress forest, a little red mountain train, and sunrise over a sea of cloud.',
      does: {neighbourhoods: 0.1, culture: 0.4, food: 0.4, nature: 1, shopping: 0.1, scenic: 0.95, outdoors: 0.85, adventure: 0.5, wellness: 0.45, together: 0.85, unique: 0.95, nightlife: 0.02},
      setting: {hills: 1, countryside: 0.4}, evening: 0.05, crowd: 0.65,
      climate: {high: 13.9, low: 6.1, rainyDays: 10, humid: 0.65, sky: 'misty', source: 'taiwan', note: 'Over 2,000 metres up, so bring a proper jacket; the sunrise shows itself only when the cloud allows.'},
      swim: 0, kinds: ['hiking'], demands: {steep: 0.4}, unfamiliar: 0.55,
      diet: {vegetarian: 0.55, vegan: 0.45, noRedMeat: 0.5, noSeafood: 0.75, noRaw: 0.9, allergy: 0.35},
      stayBest: {view: 0.9, character: 0.75, resort: 0.3, pool: 0.02, privateBath: 0.25},
      stays: {comfort: ['a plain mountain hotel by the station', 105], character: ['a tea farmer’s guesthouse over the valley', 165], luxury: ['the historic forest hotel, in its old wing', 320]},
      daily: {food: 36, activities: 24, local: 14},
      arrive: 'Cold clean air, tall trees, and a pot of high-mountain oolong.',
      free: 'Walk the cypress boardwalk until the mist comes in.',
      days: [
        {title: 'Sunrise train', am: 'The dark little train up to Zhushan for first light', pm: 'The giant cypress trail, the quiet end first', eve: 'Oolong and an early night', level: 3, suits: ['scenic', 'nature', 'unique', 'together']},
        {title: 'Tea terraces at Shizhuo', am: 'A walk between tea rows above the cloud', pm: 'Roasting and tasting with a grower', eve: 'Stars, if it is clear', level: 2, suits: ['nature', 'food', 'outdoors', 'unique']}
      ]
    },
    {
      id: 'tainan', name: 'Tainan', country: 'taiwan', region: 'Chianan plain',
      line: 'The old capital: temple courtyards, lanes of tiled houses, and a snack on every corner.',
      does: {neighbourhoods: 0.95, culture: 0.95, food: 0.95, nature: 0.35, shopping: 0.5, scenic: 0.4, outdoors: 0.4, adventure: 0.1, wellness: 0.35, together: 0.75, unique: 0.8, nightlife: 0.45},
      setting: {oldTown: 0.95, bigCity: 0.45, sea: 0.2, water: 0.2}, evening: 0.55, crowd: 0.45,
      climate: {high: 26.5, low: 18, rainyDays: 4.3, humid: 0.6, sky: 'clear', source: 'taiwan', note: 'Warm, dry and sunny while the north is still grey.'},
      swim: 0.2, kinds: ['massage'], demands: {steep: 0.05}, unfamiliar: 0.5,
      diet: {vegetarian: 0.75, vegan: 0.65, noRedMeat: 0.65, noSeafood: 0.5, noRaw: 0.9, allergy: 0.4},
      stayBest: {view: 0.35, character: 0.95, resort: 0.35, pool: 0.35, privateBath: 0.3},
      stays: {comfort: ['a neat hotel near the old streets', 65], character: ['a restored old house with a courtyard', 120], luxury: ['a grand hotel with a rooftop pool', 260]},
      daily: {food: 38, activities: 20, local: 12},
      arrive: 'Out on foot at once: a lane of lanterns, then milkfish soup or sweet tofu.',
      free: 'Coffee in an old house, a nap, and a slow walk at dusk.',
      days: [
        {title: 'Temples and tiled lanes', am: 'The Confucius Temple under its banyan trees', pm: 'Shennong Street’s old wooden shophouses', eve: 'Small plates in the Guohua Street lanes', level: 2, suits: ['culture', 'neighbourhoods', 'food', 'unique']},
        {title: 'Anping by the water', am: 'The old fort and the house the trees swallowed', pm: 'The mangrove tunnel by flat boat', eve: 'Sunset over the salt pans', level: 2, suits: ['culture', 'nature', 'scenic', 'together']},
        {title: 'Make something, eat something', am: 'Beef soup, or sweet soy milk, for breakfast', pm: 'The Blueprint quarter’s studios and a hands-on class', eve: 'A tiny cocktail bar behind a shopfront', level: 1, suits: ['food', 'neighbourhoods', 'nightlife', 'shopping']}
      ]
    },
    {
      id: 'taitung', name: 'Taitung', country: 'taiwan', region: 'Huadong Valley',
      line: 'Rice fields under green mountains, an empty Pacific coast road, and hot springs by the river.',
      does: {neighbourhoods: 0.35, culture: 0.55, food: 0.65, nature: 0.9, shopping: 0.15, scenic: 0.9, outdoors: 0.9, adventure: 0.6, wellness: 0.7, together: 0.9, unique: 0.7, nightlife: 0.1},
      setting: {countryside: 0.95, hills: 0.8, sea: 0.7}, evening: 0.15, crowd: 0.2,
      climate: {high: 25.4, low: 19, rainyDays: 9.3, humid: 0.6, sky: 'mixed', source: 'taiwan', note: 'Warm and green, with passing showers. The Pacific here is for looking at, not for swimming.'},
      swim: 0.2, kinds: ['hotSpring', 'hiking', 'roadTrip', 'massage'], demands: {steep: 0.25}, unfamiliar: 0.55,
      diet: {vegetarian: 0.6, vegan: 0.5, noRedMeat: 0.6, noSeafood: 0.55, noRaw: 0.85, allergy: 0.35},
      stayBest: {view: 0.85, character: 0.7, resort: 0.65, pool: 0.55, privateBath: 0.65},
      stays: {comfort: ['a friendly guesthouse in the valley', 75], character: ['a small house between rice fields and hills', 145], luxury: ['a hot spring resort in the Zhiben gorge', 330]},
      daily: {food: 38, activities: 28, local: 42},
      arrive: 'Windows down, mountains on both sides, a boxed lunch from Chishang station.',
      free: 'Borrowed bicycles and a field road with no cars on it.',
      days: [
        {title: 'Chishang by bicycle', am: 'The straight road through the rice, early', pm: 'Lunch at a farm table, then Dapo pond', eve: 'A hot spring soak at Zhiben', level: 2, suits: ['outdoors', 'scenic', 'together', 'wellness']},
        {title: 'The coast road', am: 'Jialulan’s driftwood shore, then north with the sea on your right', pm: 'Dulan’s old sugar factory and a beach café', eve: 'Live music, if it is a weekend', level: 2, suits: ['scenic', 'unique', 'culture', 'nature']},
        {title: 'Up in the air', am: 'A tandem paraglide or a tea terrace walk at Luye', pm: 'The Zhiben forest trails under old banyans', eve: 'River stones and warm water', level: 3, suits: ['adventure', 'nature', 'outdoors', 'wellness']},
        {title: 'Nothing on the list', am: 'Breakfast that turns into lunch', pm: 'A seaside forest path in the town park', eve: 'Fish, or wild greens, by the harbour', level: 1, suits: ['together', 'food', 'nature']}
      ]
    },
    {
      id: 'kenting', name: 'Kenting', country: 'taiwan', region: 'Hengchun peninsula',
      line: 'The warm southern tip: white coves, grass cliffs and the meeting of three seas.',
      does: {neighbourhoods: 0.25, culture: 0.35, food: 0.6, nature: 0.8, shopping: 0.15, scenic: 0.85, outdoors: 0.85, adventure: 0.65, wellness: 0.7, together: 0.9, unique: 0.45, nightlife: 0.4},
      setting: {sea: 1, hills: 0.4, countryside: 0.4}, evening: 0.45, crowd: 0.45,
      climate: {high: 27.3, low: 20.5, rainyDays: 3.2, humid: 0.6, sky: 'clear', source: 'taiwan', note: 'The driest, sunniest corner in March, though a strong dry wind off the hills can blow for a day or two.'},
      swim: 0.65, kinds: ['waterSport', 'hiking', 'roadTrip', 'massage'], demands: {steep: 0.2}, unfamiliar: 0.45,
      diet: {vegetarian: 0.5, vegan: 0.4, noRedMeat: 0.6, noSeafood: 0.4, noRaw: 0.85, allergy: 0.35},
      stayBest: {view: 0.9, character: 0.55, resort: 0.85, pool: 0.9, privateBath: 0.35},
      stays: {comfort: ['a surf guesthouse near the beach', 80], character: ['a white room over Nanwan bay', 165], luxury: ['a beach resort with its own stretch of sand', 370]},
      daily: {food: 44, activities: 34, local: 36},
      arrive: 'Shoes off, sand first, room later.',
      free: 'A cove in the morning, shade at noon, the cliffs at sunset.',
      days: [
        {title: 'White sand and a lighthouse', am: 'Baisha beach before anyone else', pm: 'The Eluanbi lighthouse and its coral-rock garden', eve: 'Sunset from Guanshan', level: 2, suits: ['together', 'scenic', 'nature', 'wellness']},
        {title: 'Under the water', am: 'Snorkel or try a first dive at Houbihu', pm: 'Sleep it off under a tree', eve: 'Kenting’s street of food stalls', level: 3, suits: ['adventure', 'outdoors', 'food', 'nature']},
        {title: 'The windy side', am: 'The Longpan grass cliffs by scooter or car', pm: 'Hengchun’s old town gates and a slow lunch', eve: 'Stars from the open grassland', level: 2, suits: ['scenic', 'outdoors', 'culture', 'together']}
      ]
    }
  ],
  routes: [
    {id: 'taipei-sunmoonlake-alishan-tainan', name: 'City, lake, cloud forest, old capital', flights: 'taipei-kaohsiung', loose: 0.45,
      stops: [{at: 'taipei', nights: [2, 3, 4]}, {at: 'sunmoonlake', nights: [2, 2, 3]}, {at: 'alishan', nights: [1, 2, 2]}, {at: 'tainan', nights: [2, 3, 4]}]},
    {id: 'taipei-jiaoxi-taitung', name: 'Hot springs and the rice valley', flights: 'taipei-taipei', loose: 0.6,
      stops: [{at: 'taipei', nights: [2, 3, 4]}, {at: 'jiaoxi', nights: [2, 2, 3]}, {at: 'taitung', nights: [3, 4, 5]}]},
    {id: 'tainan-kenting', name: 'The old capital and the warm south', flights: 'kaohsiung-kaohsiung', loose: 0.75,
      stops: [{at: 'tainan', nights: [3, 4, 5]}, {at: 'kenting', nights: [4, 5, 7]}]},
    {id: 'taipei-tainan-kenting', name: 'Two cities, then the sea', flights: 'taipei-kaohsiung', loose: 0.7,
      stops: [{at: 'taipei', nights: [2, 3, 4]}, {at: 'tainan', nights: [2, 3, 4]}, {at: 'kenting', nights: [3, 4, 5]}]},
    {id: 'taipei-sunmoonlake', name: 'One city, one lake', flights: 'taipei-taipei', loose: 0.7,
      stops: [{at: 'taipei', nights: [3, 4, 6]}, {at: 'sunmoonlake', nights: [3, 4, 5]}]},
    {id: 'taipei-alishan-tainan-kenting', name: 'Cloud forest to coral beach', flights: 'taipei-kaohsiung', loose: 0.45,
      stops: [{at: 'taipei', nights: [2, 3, 3]}, {at: 'alishan', nights: [1, 2, 2]}, {at: 'tainan', nights: [2, 2, 3]}, {at: 'kenting', nights: [3, 3, 4]}]},
    {id: 'taipei-taitung-kenting', name: 'Down the quiet side of the island', flights: 'taipei-kaohsiung', loose: 0.65,
      stops: [{at: 'taipei', nights: [2, 3, 4]}, {at: 'taitung', nights: [3, 4, 4]}, {at: 'kenting', nights: [3, 3, 5]}]}
  ],
  legs: {
    'taipei>sunmoonlake': {how: 'Fast train to Taichung, then a bus or car up to the lake', kind: 'train', hours: 3, cost: 65},
    'taipei>jiaoxi': {how: 'Express bus through the mountain tunnel', kind: 'drive', hours: 1.5, cost: 12},
    'taipei>tainan': {how: 'Fast train down the west coast, then a short taxi', kind: 'train', hours: 2.5, cost: 98},
    'taipei>alishan': {how: 'Fast train to Chiayi, then the mountain road', kind: 'train', hours: 4.75, cost: 90, winding: true},
    'taipei>taitung': {how: 'Express train down the Pacific coast', kind: 'train', hours: 4.25, cost: 55},
    'sunmoonlake>alishan': {how: 'Private car over the mountain road', kind: 'drive', hours: 3.5, cost: 150, winding: true},
    'alishan>tainan': {how: 'The mountain road down to Chiayi, then a local train', kind: 'drive', hours: 3.75, cost: 35, winding: true},
    'jiaoxi>taitung': {how: 'Express train along the Pacific', kind: 'train', hours: 4, cost: 45},
    'tainan>kenting': {how: 'Train to Kaohsiung, then the express bus down the coast', kind: 'drive', hours: 3.5, cost: 35},
    'taitung>kenting': {how: 'Private car round the southern mountains', kind: 'drive', hours: 2.75, cost: 120, winding: true}
  },
  arrivals: {
    taipei: {how: 'Airport metro into the city', hours: 1, cost: 10},
    tainan: {how: 'Car from Kaohsiung airport', hours: 1, cost: 45}
  },
  departures: {
    sunmoonlake: {how: 'Bus to Taichung, then the fast train to the airport', hours: 3.5, cost: 60},
    taitung: {how: 'Short flight to Taipei, then across to the main airport', hours: 4.5, cost: 150, kind: 'flight'},
    tainan: {how: 'Car to Kaohsiung airport', hours: 1, cost: 45},
    kenting: {how: 'Car to Kaohsiung airport', hours: 2.25, cost: 75}
  },
  flights: {
    'taipei-taipei': {range: [80000, 132000], nights: 1, out: 'One stop to Taipei, about 10 to 15 hours; there is no direct flight from Mumbai.', back: 'Home from Taipei with one stop.'},
    'taipei-kaohsiung': {range: [86000, 142000], nights: 1, out: 'One stop to Taipei, about 10 to 15 hours; there is no direct flight from Mumbai.', back: 'Home from Kaohsiung with one stop.'},
    'kaohsiung-kaohsiung': {range: [88000, 145000], nights: 1, out: 'One stop to Kaohsiung, about 11 to 16 hours; there is no direct flight from Mumbai.', back: 'Home from Kaohsiung with one stop.'}
  }
};
