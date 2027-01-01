// Costs are planning estimates for two people in US dollars. `stays` is per night.
export default {
  country: {id: 'korea', name: 'South Korea', currency: 'USD'},
  visaPerPerson: {INR: 3600},
  entry: 'On an Indian passport, you each need a tourist visa for South Korea, applied for through the Korea Visa Application Centre before you travel.',
  temperatureShift: {w1: -2.6, w2: -1, w3: 0.6, w4: 2.6},
  windowNotes: {
    w1: 'Still winter: bare trees, cold wind and frost at night. Quiet and cheap, with plum and apricot blossom only in the far south.',
    w4: 'Spring arrives from the south. On the long-term average the first cherry flowers open about 25 March on Jeju and 28 March in Busan; Gyeongju follows at the very end of the month and Seoul not until April.'
  },
  check: {label: 'South Korea visa for Indian passports', url: 'https://overseas.mofa.go.kr/in-mumbai-en/brd/m_1978/list.do'},
  sources: [
    {label: 'South Korea climate averages, 1991 to 2020', by: 'Korea Meteorological Administration station tables collected on Wikipedia', url: 'https://en.wikipedia.org/wiki/Seoul#Climate'},
    {label: 'Mumbai to Seoul fares', by: 'Kayak', url: 'https://www.kayak.com/flight-routes/Mumbai-Chhatrapati-Shivaji-Intl-BOM/Seoul-SEL'},
    {label: 'Seoraksan spring trail closures', by: 'Korea JoongAng Daily', url: 'https://www.koreajoongangdaily.com/korea/hikers-swarm-mount-seorak-before-dawn-as-trails-reopen-after-73-day-closure/12578496'},
    {label: 'Average cherry blossom dates', by: 'Stars and Stripes Korea, from the Korea Meteorological Administration', url: 'https://korea.stripes.com/travel/cherry-blossom-forecast-korea.html'}
  ],
  destinations: [
    {
      id: 'seoul', name: 'Seoul', country: 'korea', region: 'Han River basin',
      line: 'Palaces and tiled-roof lanes under granite hills, in a city that stays up very late.',
      does: {neighbourhoods: 0.9, culture: 0.75, food: 0.85, nature: 0.25, shopping: 0.95, scenic: 0.3, outdoors: 0.4, adventure: 0.2, wellness: 0.6, together: 0.45, unique: 0.75, nightlife: 0.95},
      setting: {bigCity: 1, hills: 0.35, water: 0.3, oldTown: 0.3}, evening: 0.95, crowd: 0.6,
      climate: {high: 11, low: 1.9, rainyDays: 5, humid: 0.3, sky: 'clear', source: 'korea', note: 'Dry and bright but properly cold until mid-month, and spring dust can haze the sky for a day or two.'},
      swim: 0, kinds: ['massage', 'hiking'], demands: {steep: 0.35}, unfamiliar: 0.6,
      diet: {vegetarian: 0.5, vegan: 0.4, noRedMeat: 0.6, noSeafood: 0.5, noRaw: 0.85, allergy: 0.45},
      stayBest: {view: 0.75, character: 0.85, resort: 0.55, pool: 0.45, privateBath: 0.35},
      stays: {comfort: ['a tidy hotel near a metro stop', 105], character: ['a tiled-roof hanok guesthouse in Bukchon', 185], luxury: ['a high-floor room over the river and the hills', 430]},
      daily: {food: 65, activities: 40, local: 12},
      arrive: 'Warm up over a bowl of something, then walk the stream through the centre.',
      free: 'One neighbourhood, three cafés, no plan.',
      days: [
        {title: 'Palace and hanok lanes', am: 'Gyeongbokgung at opening, in hired hanbok if you like', pm: 'Bukchon’s lanes, then tea in a courtyard house', eve: 'Grilled dinner in Ikseon-dong', level: 3, suits: ['culture', 'neighbourhoods', 'unique', 'food']},
        {title: 'Markets and makers', am: 'Gwangjang market breakfast', pm: 'Seongsu’s workshops and shops', eve: 'The city wall lit up from Naksan', level: 3, suits: ['food', 'shopping', 'neighbourhoods', 'scenic']},
        {title: 'Steam and a slow day', am: 'A bathhouse morning: hot rooms, scrub, nap', pm: 'The secret garden at Changdeokgung', eve: 'A quiet bar in Euljiro', level: 1, suits: ['wellness', 'culture', 'together', 'nightlife']},
        {title: 'Up a granite hill', am: 'Inwangsan along the old wall', pm: 'Seochon’s galleries and noodle shops', eve: 'Hongdae after dark, or an early night', level: 4, suits: ['outdoors', 'nature', 'neighbourhoods', 'nightlife']}
      ]
    },
    {
      id: 'busan', name: 'Busan', country: 'korea', region: 'Gyeongsang coast',
      line: 'A port city of fish markets, hillside lanes and long winter-bright beaches.',
      does: {neighbourhoods: 0.8, culture: 0.5, food: 0.85, nature: 0.4, shopping: 0.65, scenic: 0.6, outdoors: 0.5, adventure: 0.2, wellness: 0.65, together: 0.55, unique: 0.6, nightlife: 0.8},
      setting: {bigCity: 0.9, sea: 0.85, hills: 0.4}, evening: 0.8, crowd: 0.45,
      climate: {high: 13.8, low: 5.3, rainyDays: 8, humid: 0.35, sky: 'clear', source: 'korea', note: 'Milder than Seoul but windy on the seafront, and the sea is about 13°C.'},
      swim: 0.02, kinds: ['massage', 'hotSpring', 'hiking'], demands: {steep: 0.4}, unfamiliar: 0.65,
      diet: {vegetarian: 0.4, vegan: 0.3, noRedMeat: 0.65, noSeafood: 0.35, noRaw: 0.75, allergy: 0.4},
      stayBest: {view: 0.9, character: 0.5, resort: 0.7, pool: 0.65, privateBath: 0.4},
      stays: {comfort: ['a seafront hotel in Gwangalli', 90], character: ['a sea-view room above Haeundae’s quiet end', 165], luxury: ['a spa hotel over the beach', 390]},
      daily: {food: 60, activities: 30, local: 14},
      arrive: 'Straight to the seafront for the bridge lights.',
      free: 'A sea-view spa, then coffee facing the water.',
      days: [
        {title: 'Harbour and hillside', am: 'Jagalchi fish market, breakfast upstairs', pm: 'Gamcheon’s painted lanes, slowly', eve: 'Street food in Nampo', level: 3, suits: ['food', 'neighbourhoods', 'unique', 'culture']},
        {title: 'The temple on the rocks', am: 'Haedong Yonggungsa before the buses', pm: 'The coast train and sky capsule to Cheongsapo', eve: 'Grilled shellfish, or barbecue, by the harbour', level: 2, suits: ['culture', 'scenic', 'together', 'food']},
        {title: 'Soak and stroll', am: 'A long morning in a seawater spa', pm: 'Igidae cliff path if the wind is kind', eve: 'Gwangalli’s bars facing the bridge', level: 2, suits: ['wellness', 'outdoors', 'nightlife', 'scenic']}
      ]
    },
    {
      id: 'gyeongju', name: 'Gyeongju', country: 'korea', region: 'Gyeongsang',
      line: 'A small city scattered with grass-covered royal tombs and thousand-year-old temples.',
      does: {neighbourhoods: 0.65, culture: 0.95, food: 0.6, nature: 0.6, shopping: 0.3, scenic: 0.6, outdoors: 0.7, adventure: 0.15, wellness: 0.4, together: 0.8, unique: 0.85, nightlife: 0.2},
      setting: {oldTown: 0.85, countryside: 0.6, hills: 0.4, water: 0.35}, evening: 0.3, crowd: 0.35,
      climate: {high: 14.4, low: 1, rainyDays: 8, humid: 0.35, sky: 'clear', source: 'korea', note: 'Sunny afternoons and frosty nights; the tomb mounds are still winter-brown until the blossom at the very end of the month.'},
      swim: 0, kinds: ['hiking'], demands: {steep: 0.3}, unfamiliar: 0.65,
      diet: {vegetarian: 0.4, vegan: 0.3, noRedMeat: 0.55, noSeafood: 0.55, noRaw: 0.85, allergy: 0.35},
      stayBest: {view: 0.55, character: 0.95, resort: 0.5, pool: 0.3, privateBath: 0.4},
      stays: {comfort: ['a guesthouse near the tomb park', 70], character: ['a hanok with a heated floor and a courtyard', 150], luxury: ['a lakeside resort at Bomun', 300]},
      daily: {food: 50, activities: 25, local: 18},
      arrive: 'Walk among the tomb mounds as the light goes gold.',
      free: 'Bicycles, a bakery, and a window seat facing the tombs.',
      days: [
        {title: 'Tombs by bicycle', am: 'Daereungwon and the old observatory', pm: 'Hwangnidan-gil’s hanok cafés', eve: 'Woljeong bridge and Donggung pond lit up', level: 2, suits: ['culture', 'neighbourhoods', 'together', 'scenic']},
        {title: 'Bulguksa and the grotto', am: 'Bulguksa temple early', pm: 'Seokguram’s stone Buddha, then the woods', eve: 'A long set dinner of small dishes', level: 3, suits: ['culture', 'nature', 'unique', 'food']},
        {title: 'Namsan’s carved hillside', am: 'Walk up past rock-cut Buddhas', pm: 'Tea and a rest on a heated floor', eve: 'Nothing planned', level: 4, suits: ['outdoors', 'culture', 'nature']}
      ]
    },
    {
      id: 'jeju', name: 'Jeju', country: 'korea', region: 'Jeju Strait',
      line: 'A volcanic island of black-rock coast, crater walks and tangerine groves.',
      does: {neighbourhoods: 0.35, culture: 0.5, food: 0.75, nature: 0.9, shopping: 0.3, scenic: 0.85, outdoors: 0.9, adventure: 0.55, wellness: 0.65, together: 0.9, unique: 0.75, nightlife: 0.25},
      setting: {sea: 0.95, countryside: 0.8, hills: 0.6}, evening: 0.3, crowd: 0.4,
      climate: {high: 13.3, low: 6.6, rainyDays: 10, humid: 0.45, sky: 'mixed', source: 'korea', note: 'Windy and changeable, with a cold sea of about 14°C. Yellow canola fields are out all month; the first cherry blossom comes in the last week.'},
      swim: 0.03, kinds: ['hiking', 'caves', 'roadTrip', 'massage'], demands: {steep: 0.45}, unfamiliar: 0.65,
      diet: {vegetarian: 0.35, vegan: 0.3, noRedMeat: 0.55, noSeafood: 0.35, noRaw: 0.75, allergy: 0.35},
      stayBest: {view: 0.95, character: 0.75, resort: 0.9, pool: 0.75, privateBath: 0.65},
      stays: {comfort: ['a small hotel in Seogwipo', 85], character: ['a stone-walled house among tangerine trees', 175], luxury: ['a clifftop resort with a heated pool', 410]},
      daily: {food: 60, activities: 35, local: 55},
      arrive: 'Pick up the car, find the coast road, stop for tangerines.',
      free: 'A café facing the sea and a walk when the wind drops.',
      days: [
        {title: 'Sunrise peak', am: 'Climb Seongsan’s crater at first light', pm: 'Canola fields and the diving women’s shore', eve: 'Black pork, or grilled fish, in a village', level: 3, suits: ['nature', 'scenic', 'outdoors', 'unique']},
        {title: 'The south coast', am: 'Jusangjeolli’s rock columns and a waterfall', pm: 'A coastal stretch of the Olle trail', eve: 'Seogwipo’s market lane', level: 3, suits: ['outdoors', 'nature', 'scenic', 'food']},
        {title: 'Hallasan', am: 'The Yeongsil trail to the high plateau, if it is clear', pm: 'A hot soak and a tea plantation', eve: 'Early night', level: 4, suits: ['adventure', 'outdoors', 'nature', 'wellness']},
        {title: 'Slow roads', am: 'A lava-tube cave and a forest of nutmeg yews', pm: 'West-coast cafés and a windmill shore', eve: 'Sunset from the car bonnet', level: 2, suits: ['together', 'scenic', 'nature', 'unique']}
      ]
    },
    {
      id: 'jeonju', name: 'Jeonju', country: 'korea', region: 'Jeolla',
      line: 'Seven hundred tiled roofs in one village, and the best home cooking in the country.',
      does: {neighbourhoods: 0.85, culture: 0.8, food: 0.85, nature: 0.25, shopping: 0.45, scenic: 0.3, outdoors: 0.3, adventure: 0.1, wellness: 0.3, together: 0.7, unique: 0.8, nightlife: 0.4},
      setting: {oldTown: 0.95, hills: 0.2, water: 0.2}, evening: 0.5, crowd: 0.45,
      climate: {high: 13, low: 1.4, rainyDays: 9, humid: 0.4, sky: 'mixed', source: 'korea', note: 'Cold mornings on the heated floor, mild afternoons; weekends fill with day-trippers.'},
      swim: 0, kinds: [], demands: {steep: 0.1}, unfamiliar: 0.65,
      diet: {vegetarian: 0.55, vegan: 0.4, noRedMeat: 0.6, noSeafood: 0.55, noRaw: 0.8, allergy: 0.35},
      stayBest: {view: 0.4, character: 0.95, resort: 0.15, pool: 0.05, privateBath: 0.3},
      stays: {comfort: ['a simple hanok room with floor bedding', 65], character: ['a century-old hanok with its own courtyard', 125], luxury: ['a restored scholar’s house, breakfast brought to the room', 230]},
      daily: {food: 50, activities: 22, local: 8},
      arrive: 'Shoes off, floor warm, then out for bibimbap.',
      free: 'Tea house to tea house, past wooden gates and old pines.',
      days: [
        {title: 'The hanok village', am: 'Gyeonggijeon shrine and the bamboo behind it', pm: 'Make paper or rice wine with a local family', eve: 'A table covered in small dishes', level: 2, suits: ['culture', 'food', 'unique', 'neighbourhoods']},
        {title: 'Eat like Jeonju', am: 'Bean-sprout soup at Nambu market', pm: 'Jaman mural lanes and the hilltop pavilion', eve: 'Makgeolli alley, where the dishes keep coming', level: 2, suits: ['food', 'neighbourhoods', 'nightlife', 'together']}
      ]
    },
    {
      id: 'sokcho', name: 'Sokcho', country: 'korea', region: 'Gangwon',
      line: 'A fishing town between a cold blue sea and the granite spires of Seoraksan.',
      does: {neighbourhoods: 0.45, culture: 0.4, food: 0.7, nature: 0.85, shopping: 0.15, scenic: 0.85, outdoors: 0.8, adventure: 0.5, wellness: 0.65, together: 0.8, unique: 0.55, nightlife: 0.15},
      setting: {sea: 0.8, hills: 0.9, water: 0.3}, evening: 0.2, crowd: 0.2,
      climate: {high: 10.6, low: 1.8, rainyDays: 8, humid: 0.35, sky: 'clear', source: 'korea', note: 'Snow still falls about four days in March. From early March to mid May the high Seoraksan trails are shut for fire season; the valley walks and Ulsanbawi stay open.'},
      swim: 0, kinds: ['hiking', 'hotSpring'], demands: {steep: 0.6}, unfamiliar: 0.7,
      diet: {vegetarian: 0.3, vegan: 0.25, noRedMeat: 0.6, noSeafood: 0.3, noRaw: 0.7, allergy: 0.3},
      stayBest: {view: 0.9, character: 0.5, resort: 0.65, pool: 0.5, privateBath: 0.6},
      stays: {comfort: ['a sea-view room near the harbour', 80], character: ['a small hotel facing the peaks', 150], luxury: ['a hot spring resort under Ulsanbawi', 300]},
      daily: {food: 50, activities: 20, local: 25},
      arrive: 'City lights on the water, then something hot from the market.',
      free: 'Hot spring, sea view, repeat.',
      days: [
        {title: 'Ulsanbawi', am: 'Up the long staircase to the rock wall, in snow grips if needed', pm: 'Hot spring soak at Cheoksan', eve: 'Fried chicken and squid from the central market', level: 4, suits: ['outdoors', 'adventure', 'scenic', 'wellness']},
        {title: 'Valley and shore', am: 'The flat walk to Biseondae’s pools', pm: 'Sinheungsa temple, then the lake path', eve: 'Abai village by hand-pulled ferry', level: 3, suits: ['nature', 'culture', 'together', 'unique']},
        {title: 'The empty coast', am: 'Sunrise at Naksansa temple above the sea', pm: 'Beach cafés at Yangyang, wrapped up warm', eve: 'A private bath with a mountain view', level: 2, suits: ['scenic', 'culture', 'together', 'wellness']}
      ]
    }
  ],
  routes: [
    {id: 'seoul-gyeongju-busan', name: 'Capital, royal tombs, harbour city', flights: 'seoul-busan', loose: 0.65,
      stops: [{at: 'seoul', nights: [3, 4, 5]}, {at: 'gyeongju', nights: [2, 2, 3]}, {at: 'busan', nights: [2, 3, 4]}]},
    {id: 'seoul-jeju', name: 'One city, one volcanic island', flights: 'seoul-jeju', loose: 0.75,
      stops: [{at: 'seoul', nights: [3, 4, 6]}, {at: 'jeju', nights: [3, 4, 6]}]},
    {id: 'seoul-sokcho-gyeongju-busan', name: 'Down the east coast', flights: 'seoul-busan', loose: 0.45,
      stops: [{at: 'seoul', nights: [2, 3, 4]}, {at: 'sokcho', nights: [2, 2, 3]}, {at: 'gyeongju', nights: [2, 2, 3]}, {at: 'busan', nights: [2, 2, 3]}]},
    {id: 'seoul-jeonju-jeju', name: 'City, hanok town, island', flights: 'seoul-jeju', loose: 0.55,
      stops: [{at: 'seoul', nights: [3, 3, 5]}, {at: 'jeonju', nights: [2, 2, 3]}, {at: 'jeju', nights: [3, 4, 5]}]}
  ],
  legs: {
    'seoul>gyeongju': {how: 'Fast train, then a short taxi', kind: 'train', hours: 2.75, cost: 95},
    'seoul>jeju': {how: 'Short flight from the city airport', kind: 'flight', hours: 3.5, cost: 120},
    'seoul>sokcho': {how: 'Express bus through the mountains', kind: 'drive', hours: 3, cost: 35},
    'seoul>jeonju': {how: 'Fast train', kind: 'train', hours: 2.25, cost: 55},
    'gyeongju>busan': {how: 'Local train or bus', kind: 'train', hours: 1.25, cost: 20},
    'sokcho>gyeongju': {how: 'Bus to Gangneung, then the east-coast line', kind: 'train', hours: 6, cost: 85},
    'jeonju>jeju': {how: 'Car to Gunsan or Gwangju airport, then a short flight', kind: 'flight', hours: 4.5, cost: 140}
  },
  arrivals: {
    seoul: {how: 'Airport express from Incheon', hours: 1.25, cost: 20}
  },
  departures: {
    busan: {how: 'Taxi to Gimhae airport, then home', hours: 0.75, cost: 22},
    jeju: {how: 'Return the car at Jeju airport, then home', hours: 1, cost: 12}
  },
  flights: {
    'seoul-busan': {range: [88000, 145000], nights: 1, out: 'One stop to Seoul, about 10 to 14 hours; there is no direct flight from Mumbai.', back: 'Home from Busan with one or two stops.'},
    'seoul-jeju': {range: [92000, 152000], nights: 1, out: 'One stop to Seoul, about 10 to 14 hours; there is no direct flight from Mumbai.', back: 'Home from Jeju with one or two stops, usually back through Seoul.'}
  }
};
