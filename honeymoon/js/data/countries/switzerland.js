// Costs are planning estimates for two people in US dollars. `stays` is per night; March is ski high season in the mountain villages.
export default {
  country: {id: 'switzerland', name: 'Switzerland', currency: 'USD'},
  visaPerPerson: {INR: 12290},
  entry: 'On an Indian passport, you each need a Schengen visa for Switzerland, applied for in person at a visa centre before you travel.',
  temperatureShift: {w1: -1.8, w2: -0.6, w3: 0.5, w4: 1.6},
  windowNotes: {w4: 'Easter falls on 28 March 2027, so 26 to 29 March is a holiday weekend: ski villages fill up and rooms cost more.'},
  check: {label: 'Schengen visa for Switzerland from India', url: 'https://www.schweiz-indien.eda.admin.ch/en/schengen-visa-fees'},
  sources: [
    {label: 'Switzerland climate averages, 1991 to 2020', by: 'MeteoSwiss normals, as tabled on Wikipedia town pages', url: 'https://en.wikipedia.org/wiki/Zermatt#Climate'},
    {label: 'Mumbai to Zurich fares', by: 'Kayak', url: 'https://www.kayak.co.in/flight-routes/Mumbai-Chhatrapati-Shivaji-BOM/Zurich-ZRH'},
    {label: 'Visa centre service charge', by: 'VFS Global', url: 'https://visa.vfsglobal.com/one-pager/switzerland/india/english/'},
    {label: 'Glacier Express winter timetable, 5 December 2026 to 7 May 2027', by: 'Official site', url: 'https://glacierexpress.ch/en/travel-planning/timetables'}
  ],
  destinations: [
    {
      id: 'lucerne', name: 'Lucerne', country: 'switzerland', region: 'Vierwaldstättersee',
      line: 'A small painted town on a lake, with snow peaks standing behind it.',
      does: {neighbourhoods: 0.6, culture: 0.6, food: 0.55, nature: 0.75, shopping: 0.6, scenic: 0.9, outdoors: 0.6, adventure: 0.3, wellness: 0.5, together: 0.75, unique: 0.55, nightlife: 0.3},
      setting: {water: 0.95, oldTown: 0.7, hills: 0.6}, evening: 0.35, crowd: 0.4,
      climate: {high: 10.9, low: 1.5, rainyDays: 11, humid: 0.4, sky: 'mixed', source: 'switzerland', note: 'Cool and changeable; cloud can hide the peaks for a day. Lake boats run a thin winter timetable and the Pilatus cogwheel line is shut until May (the gondola runs).'},
      swim: 0, kinds: ['snow', 'massage'], demands: {steep: 0.25}, unfamiliar: 0.4,
      diet: {vegetarian: 0.75, vegan: 0.55, noRedMeat: 0.75, noSeafood: 0.9, noRaw: 0.9, allergy: 0.75},
      stayBest: {view: 0.9, character: 0.8, resort: 0.7, pool: 0.5, privateBath: 0.35},
      stays: {comfort: ['a tidy hotel in the old town', 230], character: ['a lakefront hotel with a balcony', 340], luxury: ['a grand hotel on the promenade', 850]},
      daily: {food: 150, activities: 130, local: 25},
      arrive: 'Across the wooden bridge at dusk, then something warm with cheese in it.',
      free: 'Walk the lake promenade until a café looks right.',
      days: [
        {title: 'Up the Rigi', am: 'Boat across the lake, cogwheel train to the top', pm: 'Snow, a long view, hot chocolate', eve: 'Fondue in the old town', level: 2, suits: ['scenic', 'nature', 'together', 'unique']},
        {title: 'The old town slowly', am: 'Covered bridges, the lion carved in the rock, the town wall', pm: 'Chocolate and watch shops, coffee by the river', eve: 'A concert at the lakeside hall, or an early night', level: 2, suits: ['neighbourhoods', 'culture', 'shopping']},
        {title: 'Titlis in the snow', am: 'Train to Engelberg and the revolving cable car', pm: 'Glacier walk or a sledge run', eve: 'Dinner back by the lake', level: 3, suits: ['adventure', 'outdoors', 'scenic', 'nature']}
      ]
    },
    {
      id: 'wengen', name: 'Wengen', country: 'switzerland', region: 'Bernese Oberland',
      line: 'A car-free village on a ledge under the Eiger, Mönch and Jungfrau.',
      does: {neighbourhoods: 0.3, culture: 0.25, food: 0.5, nature: 1, shopping: 0.15, scenic: 1, outdoors: 0.9, adventure: 0.7, wellness: 0.55, together: 0.9, unique: 0.85, nightlife: 0.2},
      setting: {hills: 1, countryside: 0.6}, evening: 0.2, crowd: 0.55,
      climate: {high: 4, low: -4, rainyDays: 11, humid: 0.4, sky: 'mixed', source: 'estimate', note: 'Estimated from the valley station at Interlaken. Full winter: snow on the ground, ski runs open, summer trails and the Schynige Platte line shut. A cloudy day hides everything.'},
      swim: 0, kinds: ['snow', 'hiking'], demands: {steep: 0.5}, unfamiliar: 0.4,
      diet: {vegetarian: 0.7, vegan: 0.45, noRedMeat: 0.7, noSeafood: 0.9, noRaw: 0.9, allergy: 0.65},
      stayBest: {view: 1, character: 0.85, resort: 0.55, pool: 0.45, privateBath: 0.35},
      stays: {comfort: ['a family-run chalet hotel', 280], character: ['a wooden hotel with a Jungfrau balcony', 420], luxury: ['a belle époque hotel with a spa', 800]},
      daily: {food: 160, activities: 180, local: 30},
      arrive: 'Up from the valley by rack railway, bags on a sledge, tea on the balcony.',
      free: 'Balcony, blanket, the mountains changing colour.',
      days: [
        {title: 'The Jungfraujoch', am: 'Train through the Eiger to 3,454 metres, early and only if clear', pm: 'Ice palace and the glacier terrace', eve: 'Rösti and an early night', level: 3, suits: ['scenic', 'unique', 'nature', 'adventure']},
        {title: 'A winter path', am: 'Cable car to Männlichen, the cleared snow path towards Kleine Scheidegg', pm: 'Long lunch on a sun terrace under the Eiger', eve: 'Raclette in the village', level: 3, suits: ['outdoors', 'nature', 'scenic', 'together']},
        {title: 'Valley of waterfalls', am: 'Down to Lauterbrunnen and the cable car to Mürren', pm: 'Sledging or a first ski lesson', eve: 'Hotel sauna', level: 3, suits: ['adventure', 'outdoors', 'wellness', 'nature']}
      ]
    },
    {
      id: 'zermatt', name: 'Zermatt', country: 'switzerland', region: 'Valais',
      line: 'A car-free mountain town with the Matterhorn at the end of the street.',
      does: {neighbourhoods: 0.45, culture: 0.3, food: 0.7, nature: 0.95, shopping: 0.4, scenic: 1, outdoors: 0.9, adventure: 0.85, wellness: 0.7, together: 0.85, unique: 0.7, nightlife: 0.5},
      setting: {hills: 1}, evening: 0.5, crowd: 0.65,
      climate: {high: 5.7, low: -4, rainyDays: 5, humid: 0.3, sky: 'clear', source: 'switzerland', note: 'Cold, dry and often sunny. Peak ski season: the town is busy and summer hiking trails are under snow.'},
      swim: 0, kinds: ['snow', 'hiking', 'massage'], demands: {steep: 0.5}, unfamiliar: 0.4,
      diet: {vegetarian: 0.7, vegan: 0.5, noRedMeat: 0.75, noSeafood: 0.9, noRaw: 0.9, allergy: 0.7},
      stayBest: {view: 1, character: 0.9, resort: 0.7, pool: 0.65, privateBath: 0.5},
      stays: {comfort: ['a small hotel off the main street', 320], character: ['a chalet hotel with a Matterhorn view', 500], luxury: ['a mountain lodge suite with its own hot tub', 1300]},
      daily: {food: 180, activities: 200, local: 20},
      arrive: 'Electric taxi from the station, then walk to the bridge for the first look.',
      free: 'Sleep in, spa, the peak from the window.',
      days: [
        {title: 'Gornergrat', am: 'Rack railway to 3,089 metres for the glacier and the peak', pm: 'Sledge run or snowshoes from Rotenboden', eve: 'Valais cheese and wine', level: 3, suits: ['scenic', 'nature', 'adventure', 'unique']},
        {title: 'Lunch on the mountain', am: 'Winter walking path to the hamlet of Findeln', pm: 'A long lunch on a terrace facing the Matterhorn', eve: 'Hot tub, then a small dinner', level: 3, suits: ['food', 'outdoors', 'together', 'scenic']},
        {title: 'Glacier paradise', am: 'Cable cars to the highest station in Europe', pm: 'Old wooden barns in the Hinterdorf lanes, then the spa', eve: 'A bar with a fire', level: 2, suits: ['adventure', 'wellness', 'neighbourhoods', 'nightlife']}
      ]
    },
    {
      id: 'montreux', name: 'Montreux', country: 'switzerland', region: 'Vaud',
      line: 'A mild lakeside promenade with a castle in the water and vineyards above.',
      does: {neighbourhoods: 0.5, culture: 0.6, food: 0.7, nature: 0.6, shopping: 0.35, scenic: 0.8, outdoors: 0.5, adventure: 0.2, wellness: 0.6, together: 0.8, unique: 0.5, nightlife: 0.3},
      setting: {water: 1, hills: 0.6, oldTown: 0.35, countryside: 0.4}, evening: 0.3, crowd: 0.2,
      climate: {high: 9.6, low: 2.4, rainyDays: 12, humid: 0.45, sky: 'mixed', source: 'switzerland', note: 'Figures are the 1961 to 1990 table. Quiet season: the vines are bare, few lake boats run, and the Rochers-de-Naye train rests on Mondays and Tuesdays.'},
      swim: 0, kinds: ['massage'], demands: {steep: 0.3}, unfamiliar: 0.4,
      diet: {vegetarian: 0.75, vegan: 0.55, noRedMeat: 0.8, noSeafood: 0.85, noRaw: 0.9, allergy: 0.75},
      stayBest: {view: 0.95, character: 0.8, resort: 0.7, pool: 0.55, privateBath: 0.35},
      stays: {comfort: ['a simple hotel near the station', 200], character: ['a belle époque hotel on the lake', 310], luxury: ['a palace hotel with a spa', 700]},
      daily: {food: 150, activities: 80, local: 20},
      arrive: 'Walk the flower promenade to the water and watch the light go off the Alps.',
      free: 'Promenade, pastry, a bench facing France.',
      days: [
        {title: 'Castle and lakefront', am: 'Lakeside path to Château de Chillon', pm: 'Back by boat or bus, then the spa', eve: 'Perch or a cheese dinner by the lake', level: 2, suits: ['culture', 'scenic', 'together']},
        {title: 'Lavaux and Vevey', am: 'Train to the wine terraces, a short walk between villages', pm: 'A cellar tasting, then Vevey’s old streets', eve: 'Dinner in Vevey', level: 2, suits: ['food', 'scenic', 'neighbourhoods', 'outdoors']}
      ]
    },
    {
      id: 'lugano', name: 'Lugano', country: 'switzerland', region: 'Ticino',
      line: 'Italian-speaking Switzerland: a warm lake, palms, and the first flowers of spring.',
      does: {neighbourhoods: 0.6, culture: 0.5, food: 0.75, nature: 0.65, shopping: 0.55, scenic: 0.8, outdoors: 0.6, adventure: 0.25, wellness: 0.5, together: 0.8, unique: 0.45, nightlife: 0.35},
      setting: {water: 1, hills: 0.7, oldTown: 0.5, bigCity: 0.2}, evening: 0.4, crowd: 0.25,
      climate: {high: 13.5, low: 5.2, rainyDays: 6, humid: 0.4, sky: 'clear', source: 'switzerland', note: 'The sunniest, mildest corner in March, with camellias and magnolias out later in the month. Lake boats are few, and the Monte Brè funicular starts again on the first Saturday of March.'},
      swim: 0, kinds: ['hiking', 'massage'], demands: {steep: 0.3}, unfamiliar: 0.3,
      diet: {vegetarian: 0.85, vegan: 0.6, noRedMeat: 0.8, noSeafood: 0.85, noRaw: 0.9, allergy: 0.7},
      stayBest: {view: 0.9, character: 0.75, resort: 0.7, pool: 0.5, privateBath: 0.3},
      stays: {comfort: ['a hotel in the pedestrian centre', 190], character: ['a villa hotel above the lake', 300], luxury: ['a lakefront grand hotel in a park', 680]},
      daily: {food: 140, activities: 70, local: 20},
      arrive: 'An espresso in the piazza, then the lakeside park.',
      free: 'A long Italian lunch and the lake path.',
      days: [
        {title: 'Monte Brè and Gandria', am: 'Funicular up Monte Brè for the lake from above', pm: 'Walk the olive path to the village of Gandria', eve: 'Risotto in a grotto', level: 3, suits: ['scenic', 'outdoors', 'nature', 'food']},
        {title: 'Piazzas and the park', am: 'Arcaded lanes, the frescoed church, the market stalls', pm: 'Parco Ciani among the first blossom', eve: 'Aperitivo, then pasta', level: 2, suits: ['neighbourhoods', 'shopping', 'food', 'culture']},
        {title: 'Across to Morcote', am: 'Bus or boat to the lakeside village', pm: 'Steps to the church and the terraced garden', eve: 'Dinner back on the piazza', level: 2, suits: ['scenic', 'together', 'neighbourhoods']}
      ]
    },
    {
      id: 'stmoritz', name: 'St Moritz', country: 'switzerland', region: 'Engadin',
      line: 'A high, bright valley of frozen lakes, larch woods and painted villages.',
      does: {neighbourhoods: 0.3, culture: 0.35, food: 0.7, nature: 0.95, shopping: 0.6, scenic: 0.95, outdoors: 0.9, adventure: 0.8, wellness: 0.7, together: 0.75, unique: 0.7, nightlife: 0.5},
      setting: {hills: 1, water: 0.5, countryside: 0.5}, evening: 0.45, crowd: 0.5,
      climate: {high: 4, low: -9.6, rainyDays: 4, humid: 0.25, sky: 'clear', source: 'switzerland', note: 'Figures are from Samedan, 5 km down the valley, which is colder at night. Deep winter at 1,800 metres: dry, sunny, lakes frozen, everything white.'},
      swim: 0, kinds: ['snow', 'hiking', 'massage', 'hotSpring'], demands: {steep: 0.4}, unfamiliar: 0.4,
      diet: {vegetarian: 0.7, vegan: 0.5, noRedMeat: 0.75, noSeafood: 0.9, noRaw: 0.9, allergy: 0.7},
      stayBest: {view: 0.95, character: 0.85, resort: 0.9, pool: 0.7, privateBath: 0.4},
      stays: {comfort: ['a village inn in Celerina or Pontresina', 300], character: ['an old Engadin house hotel with a spa', 520], luxury: ['a palace hotel above the lake', 1500]},
      daily: {food: 190, activities: 170, local: 25},
      arrive: 'Walk out onto the frozen lake path before dark.',
      free: 'Sun terrace, blanket, mineral baths.',
      days: [
        {title: 'Over the Bernina', am: 'The red train past glaciers to Alp Grüm', pm: 'Lunch looking into Italy, train back', eve: 'Pizzoccheri by a stove', level: 2, suits: ['scenic', 'unique', 'nature']},
        {title: 'Muottas Muragl', am: 'Funicular up for the whole valley', pm: 'The philosophers’ snow path, or the long sledge run down', eve: 'Mineral baths', level: 3, suits: ['outdoors', 'scenic', 'adventure', 'wellness']},
        {title: 'Val Roseg by sleigh', am: 'Horse sleigh from Pontresina into the side valley', pm: 'Cake at the hotel at the end, walk some of the way back', eve: 'A quiet dinner', level: 2, suits: ['together', 'nature', 'unique']},
        {title: 'Painted villages', am: 'Train to Guarda or Zuoz for the decorated houses', pm: 'Nut tart, then the shops in St Moritz', eve: 'A hotel bar with a pianist', level: 2, suits: ['neighbourhoods', 'culture', 'shopping', 'nightlife']}
      ]
    },
    {
      id: 'zurich', name: 'Zurich', country: 'switzerland', region: 'Zürichsee',
      line: 'A calm, rich city of guild houses, river baths and very good museums.',
      does: {neighbourhoods: 0.8, culture: 0.7, food: 0.75, nature: 0.3, shopping: 0.8, scenic: 0.45, outdoors: 0.35, adventure: 0.1, wellness: 0.6, together: 0.5, unique: 0.4, nightlife: 0.7},
      setting: {bigCity: 0.7, oldTown: 0.6, water: 0.7}, evening: 0.7, crowd: 0.4,
      climate: {high: 10.2, low: 1.9, rainyDays: 11, humid: 0.4, sky: 'mixed', source: 'switzerland', note: 'Coat weather, with grey days and the odd snow flurry.'},
      swim: 0, kinds: ['massage', 'hotSpring'], demands: {steep: 0.15}, unfamiliar: 0.35,
      diet: {vegetarian: 0.9, vegan: 0.75, noRedMeat: 0.85, noSeafood: 0.9, noRaw: 0.9, allergy: 0.8},
      stayBest: {view: 0.6, character: 0.8, resort: 0.6, pool: 0.4, privateBath: 0.25},
      stays: {comfort: ['a modern hotel near the main station', 240], character: ['a small hotel in an old-town house', 360], luxury: ['a grand hotel on the lake', 950]},
      daily: {food: 160, activities: 60, local: 25},
      arrive: 'Tram to the old town, a walk along the river, an early dinner.',
      free: 'One museum, one café, the lake.',
      days: [
        {title: 'Both banks of the Limmat', am: 'Guild houses, the Chagall windows, lanes of the Niederdorf', pm: 'The art museum, then chocolate', eve: 'Dinner in a guild hall', level: 2, suits: ['neighbourhoods', 'culture', 'food']},
        {title: 'Viaduct and rooftop baths', am: 'Shops under the railway arches in Zürich West', pm: 'Thermal pools on the roof of the old brewery', eve: 'Bars along Langstrasse', level: 2, suits: ['shopping', 'wellness', 'nightlife', 'unique']}
      ]
    }
  ],
  routes: [
    {id: 'lucerne-wengen-zermatt', name: 'A lake, the Jungfrau, the Matterhorn', flights: 'zurich-zurich', loose: 0.55,
      stops: [{at: 'lucerne', nights: [2, 3, 4]}, {at: 'wengen', nights: [3, 3, 4]}, {at: 'zermatt', nights: [2, 3, 4]}]},
    {id: 'lucerne-wengen', name: 'One lake town, one mountain village', flights: 'zurich-zurich', loose: 0.75,
      stops: [{at: 'lucerne', nights: [3, 4, 6]}, {at: 'wengen', nights: [3, 4, 6]}]},
    {id: 'zurich-stmoritz-zermatt-montreux', name: 'Across the Alps on the Glacier Express', flights: 'zurich-geneva', loose: 0.3,
      stops: [{at: 'zurich', nights: [1, 2, 2]}, {at: 'stmoritz', nights: [2, 3, 3]}, {at: 'zermatt', nights: [2, 3, 4]}, {at: 'montreux', nights: [2, 2, 3]}]},
    {id: 'lucerne-lugano-zurich', name: 'Lakes north and south, no snow boots', flights: 'zurich-zurich', loose: 0.8,
      stops: [{at: 'lucerne', nights: [3, 3, 4]}, {at: 'lugano', nights: [3, 4, 5]}, {at: 'zurich', nights: [1, 2, 3]}]},
    {id: 'zurich-stmoritz', name: 'A winter week in the Engadin', flights: 'zurich-zurich', loose: 0.6,
      stops: [{at: 'zurich', nights: [2, 2, 3]}, {at: 'stmoritz', nights: [4, 5, 7]}]}
  ],
  legs: {
    'lucerne>wengen': {how: 'Train over the Brünig pass, then the rack railway', kind: 'train', hours: 3, cost: 130},
    'wengen>zermatt': {how: 'Train through the Lötschberg tunnel, then up the valley', kind: 'train', hours: 3.5, cost: 210},
    'zurich>stmoritz': {how: 'Train by Chur and the Albula spirals', kind: 'train', hours: 3.25, cost: 170},
    'stmoritz>zermatt': {how: 'The Glacier Express, one train a day in winter, seats booked ahead', kind: 'train', hours: 8, cost: 520},
    'zermatt>montreux': {how: 'Train down the Rhône valley', kind: 'train', hours: 2.75, cost: 170},
    'lucerne>lugano': {how: 'Train through the Gotthard', kind: 'train', hours: 2, cost: 150},
    'lugano>zurich': {how: 'Direct train', kind: 'train', hours: 2.25, cost: 170}
  },
  arrivals: {
    lucerne: {how: 'Train from Zurich airport', hours: 1.25, cost: 80},
    zurich: {how: 'Ten minutes by train from the airport', hours: 0.25, cost: 18}
  },
  departures: {
    zermatt: {how: 'Train to Zurich airport, then home', hours: 3.75, cost: 320},
    wengen: {how: 'Rack railway and train to Zurich airport, then home', hours: 3.25, cost: 230},
    montreux: {how: 'Lakeside train to Geneva airport, then home', hours: 1.25, cost: 90},
    zurich: {how: 'Ten minutes to the airport, then home', hours: 0.25, cost: 18},
    stmoritz: {how: 'Train to Zurich airport, then home', hours: 3.75, cost: 190}
  },
  flights: {
    'zurich-zurich': {range: [98000, 150000], nights: 1, out: 'Direct to Zurich overnight, about 9 hours. One-stop fares are cheaper.', back: 'Direct home from Zurich.'},
    'zurich-geneva': {range: [104000, 160000], nights: 1, out: 'Direct to Zurich overnight, about 9 hours.', back: 'Home from Geneva with one stop.'}
  }
};
