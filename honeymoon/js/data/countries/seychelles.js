// Costs are planning estimates for two people in US dollars. `stays` is per night. Ferry and island-flight prices are converted from euros.
export default {
  country: {id: 'seychelles', name: 'Seychelles', currency: 'USD'},
  visaPerPerson: {USD: 12},
  entry: 'On an Indian passport, you need no visa for Seychelles, but you each must get a paid Travel Authorisation online before you fly, with your return ticket and every hotel booking attached.',
  temperatureShift: {w1: -0.1, w2: 0, w3: 0, w4: 0.1},
  windowNotes: {
    w4: 'Easter is on 28 March: ferries, island flights and small guesthouses fill early for that weekend.'
  },
  check: {label: 'Seychelles Travel Authorisation', url: 'https://seychelles.govtas.com/'},
  sources: [
    {label: 'Seychelles climate normals, Victoria, 1991 to 2020', by: 'Climates to Travel, from weather-service station tables', url: 'https://www.climatestotravel.com/climate/seychelles'},
    {label: 'Seychelles airport climate table', by: 'Seychelles National Meteorological Services figures collected on Wikipedia', url: 'https://en.wikipedia.org/wiki/Geography_of_Seychelles'},
    {label: 'Mumbai to Seychelles fares', by: 'Cheapflights India', url: 'https://www.in.cheapflights.com/flights-to-Seychelles/Mumbai/'},
    {label: 'Entry without a visa and the Travel Authorisation fee', by: 'Seychelles Ministry of Foreign Affairs', url: 'https://mfa.gov.sc/travelling-to-seychelles/'},
    {label: 'Ferry and island-flight times and prices', by: 'SeyVillas travel guide', url: 'https://www.seyvillas.com/en/guide/travel-info/on-site/local-transfers'}
  ],
  destinations: [
    {
      id: 'mahe', name: 'Mahé', country: 'seychelles', region: 'Seychelles inner islands',
      line: 'Granite peaks in cloud forest, a tiny capital, and sixty-odd beaches round the edge.',
      does: {neighbourhoods: 0.4, culture: 0.4, food: 0.65, nature: 0.85, shopping: 0.3, scenic: 0.9, outdoors: 0.9, adventure: 0.65, wellness: 0.85, together: 0.85, unique: 0.6, nightlife: 0.3},
      setting: {sea: 1, hills: 0.75, countryside: 0.3}, evening: 0.3, crowd: 0.4,
      climate: {high: 31.3, low: 25.5, rainyDays: 15, humid: 0.85, sky: 'mixed', source: 'seychelles', note: 'One of the hottest, stickiest months: about 200 mm of rain in short heavy bursts, little wind, and a flat sea at 29°C.'},
      swim: 0.9, kinds: ['waterSport', 'hiking', 'massage', 'roadTrip'], demands: {steep: 0.4}, unfamiliar: 0.35,
      diet: {vegetarian: 0.6, vegan: 0.45, noRedMeat: 0.9, noSeafood: 0.55, noRaw: 0.9, allergy: 0.5},
      stayBest: {view: 0.95, character: 0.65, resort: 1, pool: 1, privateBath: 0.7},
      stays: {comfort: ['a self-catering guesthouse near Beau Vallon', 150], character: ['a small hillside hotel over the bay', 290], luxury: ['a pool villa on a granite headland', 780]},
      daily: {food: 90, activities: 60, local: 45},
      arrive: 'Into the sea at Beau Vallon, then grilled fish or a curry from the beach stalls.',
      free: 'One beach, a patch of shade, and a swim every hour.',
      days: [
        {title: 'Victoria and the tea hills', am: 'The market, the little clock tower and the Hindu temple', pm: 'Over the Sans Souci road to the tea estate and the mission viewpoint', eve: 'Creole dinner', level: 2, suits: ['culture', 'neighbourhoods', 'scenic', 'food']},
        {title: 'Into the marine park', am: 'Boat to Sainte Anne marine park, snorkel over the reef', pm: 'Lunch on an islet', eve: 'Sunset at Beau Vallon', level: 3, suits: ['nature', 'outdoors', 'adventure', 'together']},
        {title: 'The wild south', am: 'Drive the coast road to Anse Intendance and Anse Takamaka', pm: 'Rum distillery in an old plantation house', eve: 'A table on the sand', level: 2, suits: ['scenic', 'outdoors', 'unique', 'food']},
        {title: 'Morne Blanc', am: 'Climb through the cloud forest early, before the heat', pm: 'Massage and the pool', eve: 'Early night', level: 4, suits: ['outdoors', 'nature', 'adventure', 'wellness']}
      ]
    },
    {
      id: 'praslin', name: 'Praslin', country: 'seychelles', region: 'Seychelles inner islands',
      line: 'A slow island with a prehistoric palm forest in the middle and two of the world’s loveliest beaches.',
      does: {neighbourhoods: 0.15, culture: 0.25, food: 0.55, nature: 0.95, shopping: 0.1, scenic: 0.95, outdoors: 0.9, adventure: 0.6, wellness: 0.9, together: 1, unique: 0.85, nightlife: 0.1},
      setting: {sea: 1, hills: 0.5, countryside: 0.4}, evening: 0.12, crowd: 0.35,
      climate: {high: 31, low: 25.5, rainyDays: 14, humid: 0.85, sky: 'mixed', source: 'estimate', note: 'Estimated from Mahé, 45 km away. Hot and sticky with short downpours. The sea is calm on both sides of the island in March.'},
      swim: 0.95, kinds: ['waterSport', 'hiking', 'massage'], demands: {steep: 0.3}, unfamiliar: 0.4,
      diet: {vegetarian: 0.5, vegan: 0.4, noRedMeat: 0.9, noSeafood: 0.5, noRaw: 0.9, allergy: 0.45},
      stayBest: {view: 1, character: 0.65, resort: 1, pool: 1, privateBath: 0.75},
      stays: {comfort: ['a guesthouse a short walk from Côte d’Or', 160], character: ['a small beach hotel under the takamaka trees', 320], luxury: ['a hillside pool villa over the bay', 850]},
      daily: {food: 90, activities: 65, local: 40},
      arrive: 'Bags down, then the long shallow bay at Côte d’Or until dark.',
      free: 'Swim, shade, swim, and fruit bats overhead at dusk.',
      days: [
        {title: 'Vallée de Mai and Anse Lazio', am: 'The coco de mer forest at opening time, listening for black parrots', pm: 'Anse Lazio for the afternoon', eve: 'Grilled fish, or a vegetable curry, by the water', level: 3, suits: ['nature', 'unique', 'scenic', 'outdoors']},
        {title: 'Curieuse and St Pierre', am: 'Boat to Curieuse to walk among giant tortoises', pm: 'Snorkel round the St Pierre rocks', eve: 'Dinner at the hotel', level: 3, suits: ['nature', 'adventure', 'outdoors', 'unique']},
        {title: 'One bay, all day', am: 'Late breakfast', pm: 'A treatment for two, then Anse Georgette if the hotel there lets you through', eve: 'Sunset from Grand Anse', level: 1, suits: ['wellness', 'together', 'scenic']}
      ]
    },
    {
      id: 'ladigue', name: 'La Digue', country: 'seychelles', region: 'Seychelles inner islands',
      line: 'An island of bicycles, where pink granite boulders lean over the sand.',
      does: {neighbourhoods: 0.55, culture: 0.3, food: 0.55, nature: 0.9, shopping: 0.1, scenic: 1, outdoors: 0.95, adventure: 0.55, wellness: 0.6, together: 1, unique: 0.85, nightlife: 0.1},
      setting: {sea: 1, countryside: 0.6, hills: 0.35}, evening: 0.15, crowd: 0.45,
      climate: {high: 31, low: 25.5, rainyDays: 14, humid: 0.85, sky: 'mixed', source: 'estimate', note: 'Estimated from Mahé, 50 km away. Hot, sticky, with short downpours. The surf beaches on the far side have strong currents all year.'},
      swim: 0.8, kinds: ['waterSport', 'hiking'], demands: {steep: 0.3, boats: true}, unfamiliar: 0.4,
      diet: {vegetarian: 0.45, vegan: 0.35, noRedMeat: 0.9, noSeafood: 0.5, noRaw: 0.9, allergy: 0.4},
      stayBest: {view: 0.85, character: 0.85, resort: 0.7, pool: 0.8, privateBath: 0.5},
      stays: {comfort: ['a family guesthouse in La Passe', 140], character: ['a villa hotel in a garden near the beach', 270], luxury: ['a hillside villa with its own pool', 620]},
      daily: {food: 80, activities: 40, local: 18},
      arrive: 'Hire two bicycles at the jetty and ride until the road runs out.',
      free: 'Ride to whichever beach is nearest, and stay.',
      days: [
        {title: 'Anse Source d’Argent', am: 'Through the old coconut estate to the boulders, at low tide and before the day boats', pm: 'Fresh juice in the shade, another swim', eve: 'Takeaway curry on the jetty wall', level: 2, suits: ['scenic', 'outdoors', 'together', 'unique']},
        {title: 'The far side', am: 'Cycle to Grand Anse, walk over the headlands to Petite Anse and Anse Cocos', pm: 'Swim only in the rock pool at Anse Cocos', eve: 'Dinner in the village', level: 4, suits: ['outdoors', 'nature', 'adventure', 'scenic']},
        {title: 'Round the top', am: 'Ride the shore road to Anse Sévère and Anse Patates, snorkel with turtles', pm: 'Hammock', eve: 'Sunset drink at the water’s edge', level: 2, suits: ['nature', 'neighbourhoods', 'outdoors', 'together']}
      ]
    }
  ],
  routes: [
    {id: 'mahe-praslin', name: 'Two islands, slowly', flights: 'mahe-mahe', loose: 0.7,
      stops: [{at: 'mahe', nights: [3, 4, 6]}, {at: 'praslin', nights: [3, 4, 6]}]},
    {id: 'mahe-ladigue-praslin', name: 'Peaks, bicycles and palm forest', flights: 'mahe-mahe', loose: 0.5,
      stops: [{at: 'mahe', nights: [2, 2, 3]}, {at: 'ladigue', nights: [3, 4, 5]}, {at: 'praslin', nights: [2, 3, 4]}]},
    {id: 'mahe-praslin-ladigue-mahe', name: 'All three islands in a loop', flights: 'mahe-mahe', loose: 0.35,
      stops: [{at: 'mahe', nights: [2, 2, 3]}, {at: 'praslin', nights: [2, 3, 4]}, {at: 'ladigue', nights: [2, 3, 4]}, {at: 'mahe', nights: [1, 1, 2]}]}
  ],
  legs: {
    'mahe>praslin': {how: 'Fast catamaran from Victoria', kind: 'boat', hours: 2.25, cost: 170},
    'mahe>ladigue': {how: 'Fast catamaran from Victoria, by way of Praslin', kind: 'boat', hours: 2.75, cost: 210},
    'ladigue>praslin': {how: 'Fifteen-minute ferry across the channel', kind: 'boat', hours: 1, cost: 70},
    'praslin>ladigue': {how: 'Fifteen-minute ferry across the channel', kind: 'boat', hours: 1, cost: 70},
    'ladigue>mahe': {how: 'Fast catamaran to Victoria, by way of Praslin', kind: 'boat', hours: 2.75, cost: 210}
  },
  arrivals: {
    mahe: {how: 'Taxi over the hill from the airport', hours: 0.75, cost: 40}
  },
  departures: {
    mahe: {how: 'Taxi to the airport, then home', hours: 0.75, cost: 40},
    praslin: {how: 'Twenty-minute island flight to Mahé, then home', hours: 2.5, cost: 260, kind: 'flight'}
  },
  flights: {
    'mahe-mahe': {range: [72000, 104000], nights: 0, out: 'Direct to Mahé, about 4½ hours, four days a week.', back: 'Direct home from Mahé.'}
  }
};
