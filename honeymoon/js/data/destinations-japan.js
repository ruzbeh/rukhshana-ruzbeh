// Costs are planning estimates for two people in yen. `stays` is per night; hot spring inns include dinner and breakfast.
export const JAPAN = [
  {
    id: 'tokyo', name: 'Tokyo', country: 'japan', region: 'Kanto',
    line: 'A vast city that feels like a hundred small ones, each a few stops apart.',
    does: {neighbourhoods: 0.95, culture: 0.65, food: 1, nature: 0.2, shopping: 1, scenic: 0.25, outdoors: 0.35, adventure: 0.3, wellness: 0.45, together: 0.5, unique: 0.8, nightlife: 0.95},
    setting: {bigCity: 1}, evening: 0.9, crowd: 0.75, blossom: true,
    climate: {high: 14.2, low: 5, rainyDays: 10, humid: 0.25, sky: 'clear', source: 'jma'},
    swim: 0, kinds: ['massage'], demands: {steep: 0.2}, unfamiliar: 0.45,
    diet: {vegetarian: 0.65, vegan: 0.55, noRedMeat: 0.75, noSeafood: 0.6, noRaw: 0.85, allergy: 0.6},
    stayBest: {view: 0.75, character: 0.65, resort: 0.6, pool: 0.45, privateBath: 0.3},
    stays: {comfort: ['a well-run hotel near a station', 25000], character: ['a small design hotel in Yanaka or Kuramae', 42000], luxury: ['a high-floor room looking over the city', 105000]},
    daily: {food: 13000, activities: 6000, local: 2600},
    arrive: 'Drop the bags, find a bath, and take one slow walk near the hotel.',
    free: 'Nothing booked. Pick one neighbourhood and stay in it.',
    days: [
      {title: 'The old east side', am: 'Senso-ji before the crowds, then the lanes of Kuramae', pm: 'Paper, knives and coffee: small makers’ shops', eve: 'Counter dinner for two in Asakusa', level: 3, suits: ['neighbourhoods', 'culture', 'food', 'shopping']},
      {title: 'Gardens and quiet streets', am: 'Meiji shrine and its forest', pm: 'Backstreets of Aoyama and Nakameguro', eve: 'A small jazz bar or an early night', level: 3, suits: ['neighbourhoods', 'nature', 'shopping', 'nightlife']},
      {title: 'Eat your way round', am: 'Tsukiji outer market breakfast', pm: 'A cooking or ceramics class together', eve: 'Izakaya lanes in Yurakucho', level: 3, suits: ['food', 'unique', 'nightlife']},
      {title: 'Yanaka, slowly', am: 'Temples and old shopfronts in Yanaka', pm: 'Nezu shrine, then tea', eve: 'Dinner close to the hotel', level: 2, suits: ['neighbourhoods', 'culture', 'together']}
    ]
  },
  {
    id: 'kyoto', name: 'Kyoto', country: 'japan', region: 'Kansai',
    line: 'Temples, gardens and workshops at the foot of wooded hills.',
    does: {neighbourhoods: 0.8, culture: 1, food: 0.85, nature: 0.5, shopping: 0.7, scenic: 0.4, outdoors: 0.55, adventure: 0.15, wellness: 0.5, together: 0.75, unique: 0.85, nightlife: 0.4},
    setting: {oldTown: 0.75, bigCity: 0.45, water: 0.4, hills: 0.35}, evening: 0.55, crowd: 0.8, blossom: true,
    climate: {high: 14.1, low: 4.3, rainyDays: 11, humid: 0.25, sky: 'mixed', source: 'jma'},
    swim: 0, kinds: ['massage', 'hiking'], demands: {steep: 0.55}, unfamiliar: 0.45,
    diet: {vegetarian: 0.75, vegan: 0.7, noRedMeat: 0.8, noSeafood: 0.6, noRaw: 0.85, allergy: 0.55},
    stayBest: {view: 0.6, character: 1, resort: 0.45, pool: 0.2, privateBath: 0.45},
    stays: {comfort: ['a quiet hotel near the river', 27000], character: ['a restored wooden townhouse', 50000], luxury: ['a garden hotel in the eastern hills', 120000]},
    daily: {food: 13000, activities: 6000, local: 2200},
    arrive: 'Walk the river at dusk and have an easy dinner nearby.',
    free: 'Leave the temples alone. River walk, coffee, a long lunch.',
    days: [
      {title: 'The eastern hills early', am: 'Kiyomizu and the stone lanes before eight', pm: 'Home for a rest, then a tea ceremony', eve: 'Gion side streets after dark', level: 3, suits: ['culture', 'neighbourhoods', 'unique']},
      {title: 'Arashiyama and the river', am: 'Bamboo grove at first light, then the garden at Tenryu-ji', pm: 'A slow boat or a riverside lunch', eve: 'Tofu dinner', level: 3, suits: ['nature', 'outdoors', 'scenic', 'food']},
      {title: 'Make something', am: 'Nishiki market', pm: 'An indigo, pottery or sweets workshop', eve: 'A small restaurant along Pontocho', level: 2, suits: ['food', 'culture', 'unique', 'shopping']},
      {title: 'Fushimi before breakfast', am: 'The red gates while it’s quiet', pm: 'Sake district by the canal', eve: 'Nothing planned', level: 3, suits: ['culture', 'outdoors', 'food']},
      {title: 'North to Ohara', am: 'Village temples and moss gardens', pm: 'Farm lunch, bus back', eve: 'Bath and an early night', level: 2, suits: ['nature', 'culture', 'together']}
    ]
  },
  {
    id: 'osaka', name: 'Osaka', country: 'japan', region: 'Kansai',
    line: 'A loud, friendly port city that is mostly about dinner.',
    does: {neighbourhoods: 0.75, culture: 0.4, food: 1, nature: 0.1, shopping: 0.9, scenic: 0.1, outdoors: 0.2, adventure: 0.2, wellness: 0.4, together: 0.35, unique: 0.5, nightlife: 0.95},
    setting: {bigCity: 1, water: 0.2}, evening: 0.95, crowd: 0.75, blossom: true,
    climate: {high: 14.2, low: 6, rainyDays: 10, humid: 0.25, sky: 'clear', source: 'jma'},
    swim: 0, kinds: ['massage'], demands: {steep: 0.1}, unfamiliar: 0.45,
    diet: {vegetarian: 0.55, vegan: 0.45, noRedMeat: 0.65, noSeafood: 0.5, noRaw: 0.85, allergy: 0.55},
    stayBest: {view: 0.55, character: 0.4, resort: 0.6, pool: 0.4, privateBath: 0.2},
    stays: {comfort: ['a central hotel in Honmachi', 21000], character: ['a small hotel in a converted building', 34000], luxury: ['a tall hotel over the river', 80000]},
    daily: {food: 12000, activities: 4500, local: 2000},
    arrive: 'Straight to dinner: Hozenji lane is made for a first evening.',
    free: 'Sleep in, then follow lunch into dinner.',
    days: [
      {title: 'Markets and backstreets', am: 'Kuromon market', pm: 'Nakazakicho’s old houses and cafés', eve: 'Dotonbori, then a quieter bar', level: 3, suits: ['food', 'neighbourhoods', 'nightlife']},
      {title: 'A half day in Nara', am: 'Todai-ji and the deer park', pm: 'Old merchants’ quarter', eve: 'Back for okonomiyaki', level: 3, suits: ['culture', 'outdoors']},
      {title: 'Last shopping', am: 'Kitchen street and department-store food halls', pm: 'Pack slowly', eve: 'One last long dinner', level: 2, suits: ['shopping', 'food']}
    ]
  },
  {
    id: 'hakone', name: 'Hakone', country: 'japan', region: 'Mountains west of Tokyo',
    line: 'Hot spring inns in a wooded valley, ninety minutes from the city.',
    does: {neighbourhoods: 0.2, culture: 0.45, food: 0.6, nature: 0.75, shopping: 0.15, scenic: 0.85, outdoors: 0.55, adventure: 0.25, wellness: 1, together: 0.9, unique: 0.75, nightlife: 0.05},
    setting: {hills: 0.9, countryside: 0.45, water: 0.6}, evening: 0.1, crowd: 0.55,
    climate: {high: 10.7, low: 2.9, rainyDays: 12, humid: 0.3, sky: 'mixed', source: 'jma', note: 'Mount Fuji often hides behind cloud. Treat a clear view as a bonus.'},
    swim: 0, kinds: ['hotSpring', 'massage', 'hiking'], demands: {steep: 0.35, winding: true, sharedBathing: 0.5}, unfamiliar: 0.6,
    diet: {vegetarian: 0.5, vegan: 0.35, noRedMeat: 0.65, noSeafood: 0.4, noRaw: 0.65, allergy: 0.45},
    stayBest: {view: 0.85, character: 0.9, resort: 0.4, pool: 0.15, privateBath: 0.95},
    stays: {comfort: ['a simple inn with a private bath to reserve', 48000], character: ['a hot spring inn with a bath on your own terrace', 84000], luxury: ['one of the valley’s great inns', 165000]},
    daily: {food: 4500, activities: 5000, local: 3500},
    arrive: 'Check in by three, bathe, and let the inn bring dinner.',
    free: 'Bath, book, nap, bath.',
    days: [
      {title: 'Round the lake', am: 'Mountain railway and ropeway', pm: 'Boat across Lake Ashi, cedar avenue on foot', eve: 'Long inn dinner', level: 3, suits: ['scenic', 'nature', 'outdoors']},
      {title: 'Art outdoors', am: 'The open-air sculpture museum', pm: 'Back early for the bath', eve: 'Inn dinner', level: 2, suits: ['culture', 'wellness', 'together']}
    ]
  },
  {
    id: 'kawaguchiko', name: 'Lake Kawaguchiko', country: 'japan', region: 'Fuji Five Lakes',
    line: 'A quiet lake with Mount Fuji straight across the water, on a clear day.',
    does: {neighbourhoods: 0.15, culture: 0.3, food: 0.45, nature: 0.9, shopping: 0.1, scenic: 0.85, outdoors: 0.75, adventure: 0.35, wellness: 0.75, together: 0.8, unique: 0.7, nightlife: 0.02},
    setting: {hills: 0.75, countryside: 0.6, water: 1}, evening: 0.08, crowd: 0.5,
    climate: {high: 10.5, low: -1.3, rainyDays: 10, humid: 0.3, sky: 'mixed', source: 'jma', note: 'Mornings are the best chance of a clear mountain. Nights can freeze.'},
    swim: 0, kinds: ['hotSpring', 'hiking', 'caves'], demands: {steep: 0.25, sharedBathing: 0.4}, unfamiliar: 0.5,
    diet: {vegetarian: 0.45, vegan: 0.35, noRedMeat: 0.6, noSeafood: 0.45, noRaw: 0.7, allergy: 0.45},
    stayBest: {view: 1, character: 0.7, resort: 0.45, pool: 0.15, privateBath: 0.85},
    stays: {comfort: ['a lakeside inn', 38000], character: ['a small inn with a terrace bath facing the mountain', 72000], luxury: ['a glass-fronted cabin in the woods', 150000]},
    daily: {food: 6000, activities: 5000, local: 3500},
    arrive: 'Settle in and watch the light go off the mountain.',
    free: 'Stay in the room with the view. That’s the plan.',
    days: [
      {title: 'Lake by bicycle', am: 'Ride the north shore early, when the mountain is clearest', pm: 'Lunch by the water, a craft village', eve: 'Bath at dusk', level: 3, suits: ['outdoors', 'nature', 'scenic']},
      {title: 'Lava caves and forest', am: 'Ice caves and the edge of Aokigahara', pm: 'Free afternoon', eve: 'Hoto noodles by the fire', level: 3, suits: ['adventure', 'nature', 'food']}
    ]
  },
  {
    id: 'izu', name: 'Izu Peninsula', country: 'japan', region: 'Pacific coast',
    line: 'Fishing harbours, sea cliffs and hot spring inns above the Pacific.',
    does: {neighbourhoods: 0.3, culture: 0.35, food: 0.75, nature: 0.85, shopping: 0.05, scenic: 0.9, outdoors: 0.7, adventure: 0.35, wellness: 0.95, together: 0.95, unique: 0.7, nightlife: 0.03},
    setting: {sea: 0.95, hills: 0.5, countryside: 0.65, water: 0.3}, evening: 0.08, crowd: 0.25,
    climate: {high: 14.2, low: 6.6, rainyDays: 11, humid: 0.35, sky: 'mixed', source: 'jma', note: 'The sea is for looking at in March, about 15°C.'},
    swim: 0.02, kinds: ['hotSpring', 'hiking', 'roadTrip'], demands: {steep: 0.35, winding: true, sharedBathing: 0.45}, unfamiliar: 0.65,
    diet: {vegetarian: 0.4, vegan: 0.3, noRedMeat: 0.75, noSeafood: 0.2, noRaw: 0.5, allergy: 0.35},
    stayBest: {view: 1, character: 0.9, resort: 0.35, pool: 0.2, privateBath: 0.95},
    stays: {comfort: ['a family-run inn near the harbour', 42000], character: ['a cliffside inn with a bath facing the sea', 78000], luxury: ['a villa above the Pacific', 155000]},
    daily: {food: 4500, activities: 4000, local: 4500},
    arrive: 'Coast train, then a bath with the sea in front of you.',
    free: 'Hear the sea, read, soak, sleep.',
    days: [
      {title: 'Jogasaki cliffs', am: 'The clifftop path and its rope bridge', pm: 'Harbour lunch, back to the inn', eve: 'Seafood dinner in the room', level: 3, suits: ['nature', 'outdoors', 'food', 'scenic']},
      {title: 'Shuzenji', am: 'Bamboo path and the old bath town', pm: 'Wasabi farms in the hills', eve: 'Bath and dinner', level: 2, suits: ['culture', 'neighbourhoods', 'together']},
      {title: 'Down to Shimoda', am: 'The coast railway to its end', pm: 'White beaches and the old port lane', eve: 'Quiet evening', level: 3, suits: ['scenic', 'nature', 'neighbourhoods']}
    ]
  },
  {
    id: 'yufuin', name: 'Yufuin', country: 'japan', region: 'Oita, Kyushu',
    line: 'A small bath town in a farm valley, with a twin-peaked mountain behind.',
    does: {neighbourhoods: 0.5, culture: 0.4, food: 0.7, nature: 0.75, shopping: 0.35, scenic: 0.7, outdoors: 0.6, adventure: 0.3, wellness: 1, together: 0.95, unique: 0.7, nightlife: 0.03},
    setting: {countryside: 0.9, hills: 0.8, oldTown: 0.4, water: 0.35}, evening: 0.08, crowd: 0.35,
    climate: {high: 12.9, low: 1.1, rainyDays: 12, humid: 0.3, sky: 'mixed', source: 'jma', note: 'Cold mornings bring mist off the warm lake.'},
    swim: 0, kinds: ['hotSpring', 'massage', 'hiking'], demands: {steep: 0.2, sharedBathing: 0.4}, unfamiliar: 0.65,
    diet: {vegetarian: 0.4, vegan: 0.3, noRedMeat: 0.55, noSeafood: 0.45, noRaw: 0.6, allergy: 0.4},
    stayBest: {view: 0.85, character: 1, resort: 0.25, pool: 0.1, privateBath: 1},
    stays: {comfort: ['a country inn with private baths', 42000], character: ['a cottage inn with its own open-air bath', 78000], luxury: ['one of the town’s three classic inns', 150000]},
    daily: {food: 4500, activities: 3500, local: 2500},
    arrive: 'Walk to the lake, then dinner in the room.',
    free: 'Bath before breakfast, bath before dinner, very little between.',
    days: [
      {title: 'Lake and lanes', am: 'Kinrin lake while the mist is up', pm: 'Small galleries and coffee', eve: 'Inn dinner', level: 2, suits: ['nature', 'neighbourhoods', 'shopping', 'together']},
      {title: 'Up the mountain, or not', am: 'Walk the lower slopes of Mount Yufu', pm: 'Long soak', eve: 'Inn dinner', level: 3, suits: ['outdoors', 'nature', 'adventure', 'wellness']}
    ]
  },
  {
    id: 'kurokawa', name: 'Kurokawa Onsen', country: 'japan', region: 'Kumamoto, Kyushu',
    line: 'About thirty inns along one wooded river, with no big hotels at all.',
    does: {neighbourhoods: 0.45, culture: 0.5, food: 0.65, nature: 0.85, shopping: 0.1, scenic: 0.75, outdoors: 0.6, adventure: 0.35, wellness: 1, together: 1, unique: 0.9, nightlife: 0},
    setting: {countryside: 1, hills: 0.85, water: 0.7, oldTown: 0.45}, evening: 0.03, crowd: 0.25,
    climate: {high: 13.5, low: 0.9, rainyDays: 12, humid: 0.3, sky: 'mixed', source: 'jma', note: 'Nights are close to freezing.'},
    swim: 0, kinds: ['hotSpring', 'hiking', 'roadTrip'], demands: {steep: 0.3, winding: true, sharedBathing: 0.55}, unfamiliar: 0.7,
    diet: {vegetarian: 0.4, vegan: 0.3, noRedMeat: 0.45, noSeafood: 0.45, noRaw: 0.55, allergy: 0.35},
    stayBest: {view: 0.75, character: 1, resort: 0.1, pool: 0.05, privateBath: 0.95},
    stays: {comfort: ['a riverside inn', 40000], character: ['a thatched inn with a private outdoor bath', 68000], luxury: ['a detached room above the river', 120000]},
    daily: {food: 3500, activities: 3500, local: 2500},
    arrive: 'Lanterns, wooden sandals, and a bath by the river.',
    free: 'One bath, one walk, one nap.',
    days: [
      {title: 'Aso’s grasslands', am: 'Drive the crater rim and the wide volcanic plain', pm: 'Village lunch, back by three', eve: 'Fireside dinner', level: 3, suits: ['nature', 'scenic', 'adventure', 'food']},
      {title: 'From bath to bath', am: 'A bath pass between three inns, or your own private one', pm: 'Forest path along the river', eve: 'Inn dinner', level: 2, suits: ['wellness', 'together', 'unique', 'outdoors']}
    ]
  },
  {
    id: 'kanazawa', name: 'Kanazawa', country: 'japan', region: 'Sea of Japan coast',
    line: 'A craft city with a great garden, old teahouse streets and far fewer visitors.',
    does: {neighbourhoods: 0.85, culture: 0.95, food: 0.9, nature: 0.35, shopping: 0.65, scenic: 0.4, outdoors: 0.35, adventure: 0.1, wellness: 0.4, together: 0.65, unique: 0.8, nightlife: 0.35},
    setting: {oldTown: 0.8, bigCity: 0.25, sea: 0.2}, evening: 0.45, crowd: 0.45,
    climate: {high: 11.6, low: 3.4, rainyDays: 17, humid: 0.35, sky: 'mixed', source: 'jma', note: 'Rain on more than half of March days, usually in passing.'},
    swim: 0, kinds: ['hotSpring'], demands: {steep: 0.15}, unfamiliar: 0.55,
    diet: {vegetarian: 0.45, vegan: 0.4, noRedMeat: 0.8, noSeafood: 0.35, noRaw: 0.75, allergy: 0.45},
    stayBest: {view: 0.4, character: 0.95, resort: 0.35, pool: 0.1, privateBath: 0.4},
    stays: {comfort: ['a hotel near the market', 21000], character: ['a merchant’s house in the teahouse district', 38000], luxury: ['a modern inn near the garden', 85000]},
    daily: {food: 12000, activities: 5000, local: 1800},
    arrive: 'Teahouse lanes in the evening light.',
    free: 'Coffee, the museum if it rains, a nap if it doesn’t.',
    days: [
      {title: 'Garden and castle', am: 'Kenroku-en as it opens', pm: 'Samurai quarter and the modern art museum', eve: 'Sushi or a small kappo counter', level: 3, suits: ['culture', 'nature', 'food']},
      {title: 'Gold and glaze', am: 'Omicho market', pm: 'A gold-leaf or lacquer workshop', eve: 'Higashi Chaya after the day visitors leave', level: 2, suits: ['unique', 'culture', 'shopping', 'neighbourhoods']}
    ]
  },
  {
    id: 'takayama', name: 'Takayama', country: 'japan', region: 'Hida mountains',
    line: 'A timber town in the mountains, with morning markets and sake breweries.',
    does: {neighbourhoods: 0.8, culture: 0.9, food: 0.75, nature: 0.7, shopping: 0.4, scenic: 0.85, outdoors: 0.5, adventure: 0.25, wellness: 0.7, together: 0.75, unique: 0.8, nightlife: 0.1},
    setting: {oldTown: 1, hills: 0.85, countryside: 0.5, water: 0.3}, evening: 0.2, crowd: 0.45,
    climate: {high: 9.8, low: -1.6, rainyDays: 14, humid: 0.35, sky: 'mixed', source: 'jma', note: 'Snow can lie into mid March, more so in the villages above.'},
    swim: 0, kinds: ['hotSpring', 'snow'], demands: {steep: 0.2, sharedBathing: 0.35}, unfamiliar: 0.6,
    diet: {vegetarian: 0.45, vegan: 0.4, noRedMeat: 0.5, noSeafood: 0.6, noRaw: 0.75, allergy: 0.4},
    stayBest: {view: 0.6, character: 1, resort: 0.25, pool: 0.05, privateBath: 0.7},
    stays: {comfort: ['a small hotel with a rooftop bath', 24000], character: ['an old-town inn with dinner', 48000], luxury: ['a wooden inn with its own garden', 92000]},
    daily: {food: 8000, activities: 4500, local: 2000},
    arrive: 'A walk through the timber lanes as the shops close.',
    free: 'Morning market, then the inn.',
    days: [
      {title: 'Market and breweries', am: 'Riverside morning market', pm: 'Sake tasting and woodcarvers’ shops', eve: 'Inn dinner', level: 2, suits: ['food', 'neighbourhoods', 'shopping', 'culture']},
      {title: 'Thatched villages', am: 'Bus to Shirakawa-go', pm: 'Farmhouses and the viewpoint', eve: 'Bath, then an easy dinner', level: 3, suits: ['culture', 'scenic', 'unique', 'nature']}
    ]
  },
  {
    id: 'alps', name: 'Japanese Alps', country: 'japan', region: 'Nagano',
    line: 'Snow peaks, a black castle, and an old bath town where monkeys bathe too.',
    does: {neighbourhoods: 0.45, culture: 0.65, food: 0.6, nature: 0.95, shopping: 0.15, scenic: 0.9, outdoors: 0.75, adventure: 0.75, wellness: 0.85, together: 0.7, unique: 0.95, nightlife: 0.1},
    setting: {hills: 1, countryside: 0.65, oldTown: 0.5, water: 0.2}, evening: 0.12, crowd: 0.35,
    climate: {high: 11.2, low: -1, rainyDays: 9, humid: 0.3, sky: 'clear', source: 'jma', note: 'Figures are for Matsumoto. Higher up it is still winter. Kamikochi and the Alpine Route stay shut until mid April.'},
    swim: 0, kinds: ['hotSpring', 'snow', 'hiking'], demands: {steep: 0.45, winding: true, sharedBathing: 0.5}, unfamiliar: 0.6,
    diet: {vegetarian: 0.45, vegan: 0.35, noRedMeat: 0.55, noSeafood: 0.6, noRaw: 0.75, allergy: 0.4},
    stayBest: {view: 0.9, character: 0.95, resort: 0.4, pool: 0.15, privateBath: 0.8},
    stays: {comfort: ['a simple inn in Shibu Onsen', 32000], character: ['an old timber bathhouse inn', 55000], luxury: ['a lodge under the peaks', 115000]},
    daily: {food: 7000, activities: 7500, local: 4000},
    arrive: 'Up to the bath town, straight into hot water.',
    free: 'Slippers, snow outside, nothing on.',
    days: [
      {title: 'Snow monkeys', am: 'Forest path to the monkeys’ pool', pm: 'Stamp your way round the bath town', eve: 'Inn dinner', level: 3, suits: ['unique', 'nature', 'outdoors', 'wellness']},
      {title: 'Matsumoto', am: 'The black castle and its moat', pm: 'Old merchants’ street, soba lunch', eve: 'Quiet dinner', level: 3, suits: ['culture', 'food', 'neighbourhoods']},
      {title: 'A day in the snow', am: 'Snowshoeing with a guide, or a gentle ski slope', pm: 'Hot bath', eve: 'Hotpot', level: 4, suits: ['adventure', 'outdoors', 'nature']}
    ]
  },
  {
    id: 'fukuoka', name: 'Fukuoka', country: 'japan', region: 'Kyushu',
    line: 'Kyushu’s easygoing harbour city, and the door to its hot spring country.',
    does: {neighbourhoods: 0.75, culture: 0.5, food: 0.95, nature: 0.35, shopping: 0.75, scenic: 0.3, outdoors: 0.45, adventure: 0.2, wellness: 0.4, together: 0.5, unique: 0.55, nightlife: 0.8},
    setting: {bigCity: 0.7, sea: 0.45}, evening: 0.75, crowd: 0.45, blossom: true,
    climate: {high: 15, low: 7.2, rainyDays: 11, humid: 0.3, sky: 'mixed', source: 'jma'},
    swim: 0.02, kinds: ['massage'], demands: {steep: 0.1}, unfamiliar: 0.55,
    diet: {vegetarian: 0.45, vegan: 0.4, noRedMeat: 0.5, noSeafood: 0.45, noRaw: 0.8, allergy: 0.5},
    stayBest: {view: 0.5, character: 0.55, resort: 0.55, pool: 0.35, privateBath: 0.2},
    stays: {comfort: ['a hotel in Tenjin', 19000], character: ['a design hotel by the canal', 31000], luxury: ['a harbour hotel', 68000]},
    daily: {food: 11000, activities: 4000, local: 1800},
    arrive: 'Ramen at a riverside food stall.',
    free: 'Ohori park, a café, a late lunch.',
    days: [
      {title: 'City by foot', am: 'Yanagibashi market', pm: 'Ohori park and Imaizumi’s small shops', eve: 'Food stalls along the river', level: 3, suits: ['food', 'neighbourhoods', 'shopping', 'nightlife']},
      {title: 'Itoshima coast', am: 'Beach road and the sea shrine', pm: 'Oyster huts and coffee on the sand', eve: 'Back for dinner', level: 3, suits: ['scenic', 'outdoors', 'nature', 'food']}
    ]
  },
  {
    id: 'okinawa', name: 'Okinawa', country: 'japan', region: 'Subtropical islands',
    line: 'Coral islands with their own kitchen, music and pace.',
    does: {neighbourhoods: 0.45, culture: 0.6, food: 0.7, nature: 0.85, shopping: 0.25, scenic: 0.8, outdoors: 0.85, adventure: 0.65, wellness: 0.6, together: 0.85, unique: 0.7, nightlife: 0.25},
    setting: {sea: 1, countryside: 0.45}, evening: 0.25, crowd: 0.3,
    climate: {high: 21.9, low: 16.7, rainyDays: 13, humid: 0.5, sky: 'mixed', source: 'jma', note: 'Light-jacket weather. The sea is about 21°C, so most people snorkel in a wetsuit.'},
    swim: 0.35, kinds: ['waterSport', 'massage', 'roadTrip', 'caves'], demands: {steep: 0.15}, unfamiliar: 0.5,
    diet: {vegetarian: 0.5, vegan: 0.4, noRedMeat: 0.45, noSeafood: 0.5, noRaw: 0.8, allergy: 0.45},
    stayBest: {view: 0.95, character: 0.65, resort: 0.95, pool: 0.85, privateBath: 0.35},
    stays: {comfort: ['a beachside hotel', 28000], character: ['a small coral-walled guesthouse', 46000], luxury: ['a low-rise resort on its own bay', 110000]},
    daily: {food: 10000, activities: 6500, local: 6000},
    arrive: 'Pick up the car, and stop at the first beach.',
    free: 'Beach, hammock, repeat.',
    days: [
      {title: 'The north', am: 'Aquarium early, or mangrove kayaking', pm: 'Kouri bridge and a beach', eve: 'Island dinner with music', level: 3, suits: ['outdoors', 'adventure', 'nature', 'scenic']},
      {title: 'Clear water', am: 'Snorkel trip to the Kerama islands', pm: 'Nap', eve: 'Sunset on the west coast', level: 4, suits: ['adventure', 'outdoors', 'unique', 'nature']},
      {title: 'Old Ryukyu', am: 'Castle ruins on the hill', pm: 'Pottery street in Naha', eve: 'Market supper', level: 2, suits: ['culture', 'shopping', 'food', 'neighbourhoods']}
    ]
  }
];
