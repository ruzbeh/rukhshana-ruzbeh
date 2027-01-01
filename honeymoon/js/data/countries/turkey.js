// Costs are planning estimates for two people in US dollars. `stays` is per night.
export default {
  country: {id: 'turkey', name: 'Türkiye', currency: 'USD'},
  visaPerPerson: {INR: 11000},
  entry: 'On an Indian passport with no valid Schengen, US, UK or Irish visa, you each need a sticker visa from a Turkish consulate before you travel; the online e-visa is not open to you.',
  temperatureShift: {w1: -1.5, w2: -0.5, w3: 0.4, w4: 1.3},
  windowNotes: {
    w1: 'The last week of Ramazan: restaurants in visitor areas stay open by day, and evenings after sunset are festive.',
    w2: 'Ramazan Bayramı is expected on 9 to 11 March 2027: a three-day holiday when the Grand Bazaar shuts for at least the first day, and flights and coast hotels fill with local travellers.'
  },
  check: {label: 'Türkiye visa rules for Indian passports', url: 'https://www.mfa.gov.tr/visa-information-for-foreigners.en.mfa'},
  sources: [
    {label: 'Türkiye climate averages, 1991 to 2020', by: 'Station normals, as tabled on Wikipedia', url: 'https://en.wikipedia.org/wiki/Climate_of_Turkey'},
    {label: 'Mumbai to Istanbul fares', by: 'Turkish Airlines', url: 'https://www.turkishairlines.com/en/flights-from-mumbai-to-istanbul'},
    {label: 'Sea temperature at Kaş in March', by: 'seatemperature.info', url: 'https://seatemperature.info/kas-water-temperature.html'},
    {label: 'Public holidays in Türkiye, 2027', by: 'Office Holidays', url: 'https://www.officeholidays.com/countries/turkey/2027'}
  ],
  destinations: [
    {
      id: 'istanbul', name: 'Istanbul', country: 'turkey', region: 'Bosphorus',
      line: 'Domes, ferries and tea glasses on two continents, with a meal every hundred metres.',
      does: {neighbourhoods: 1, culture: 1, food: 0.95, nature: 0.15, shopping: 0.9, scenic: 0.6, outdoors: 0.3, adventure: 0.2, wellness: 0.75, together: 0.6, unique: 0.85, nightlife: 0.75},
      setting: {bigCity: 1, oldTown: 0.7, water: 0.8, sea: 0.3}, evening: 0.85, crowd: 0.6,
      climate: {high: 12, low: 4.9, rainyDays: 13, humid: 0.6, sky: 'mixed', source: 'turkey', note: 'Coat and umbrella weather, with a raw wind off the water. Shorter queues than in any other season.'},
      swim: 0, kinds: ['massage'], demands: {steep: 0.45}, unfamiliar: 0.3,
      diet: {vegetarian: 0.75, vegan: 0.6, noRedMeat: 0.8, noSeafood: 0.9, noRaw: 0.95, allergy: 0.6},
      stayBest: {view: 0.9, character: 0.9, resort: 0.6, pool: 0.4, privateBath: 0.4},
      stays: {comfort: ['a small hotel in Sultanahmet or Karaköy', 95], character: ['a townhouse hotel in Galata with a roof terrace', 175], luxury: ['a palace hotel on the Bosphorus', 560]},
      daily: {food: 70, activities: 65, local: 15},
      arrive: 'Tea on a roof terrace with the domes in front of you, then an easy dinner.',
      free: 'A ferry to nowhere in particular, and a long breakfast.',
      days: [
        {title: 'The old peninsula', am: 'Hagia Sophia and the Blue Mosque at opening time', pm: 'The underground cistern, then a rest', eve: 'Meze and grilled fish in Karaköy', level: 3, suits: ['culture', 'unique', 'food']},
        {title: 'Bazaars and a hammam', am: 'Spice market and the lanes up to the Grand Bazaar', pm: 'A scrub and soak in a 16th-century bath', eve: 'Rooftop dinner', level: 2, suits: ['shopping', 'wellness', 'neighbourhoods', 'together']},
        {title: 'Across to Asia', am: 'Ferry to Kadıköy, market breakfast', pm: 'Moda’s tea gardens by the sea', eve: 'Bars and live music back in Beyoğlu', level: 2, suits: ['food', 'neighbourhoods', 'nightlife']},
        {title: 'Palace and Bosphorus', am: 'Topkapı and its harem rooms', pm: 'A boat up the strait past the wooden mansions', eve: 'Balat’s coloured streets, then dinner', level: 3, suits: ['culture', 'scenic', 'neighbourhoods']}
      ]
    },
    {
      id: 'cappadocia', name: 'Cappadocia', country: 'turkey', region: 'Anatolia',
      line: 'Valleys of rock towers and cave churches, with a room carved into the stone.',
      does: {neighbourhoods: 0.4, culture: 0.7, food: 0.6, nature: 0.9, shopping: 0.5, scenic: 1, outdoors: 0.75, adventure: 0.8, wellness: 0.5, together: 0.9, unique: 1, nightlife: 0.1},
      setting: {countryside: 0.9, hills: 0.8, oldTown: 0.4}, evening: 0.15, crowd: 0.4,
      climate: {high: 10.9, low: 1, rainyDays: 13, humid: 0.4, sky: 'mixed', source: 'turkey', note: 'Cold, with frost at dawn and snow on about a week of March days. Balloons are grounded on roughly one morning in four, so keep two or three mornings free.'},
      swim: 0, kinds: ['hiking', 'caves', 'massage'], demands: {steep: 0.5}, unfamiliar: 0.35,
      diet: {vegetarian: 0.65, vegan: 0.5, noRedMeat: 0.7, noSeafood: 0.95, noRaw: 0.95, allergy: 0.5},
      stayBest: {view: 0.95, character: 1, resort: 0.45, pool: 0.3, privateBath: 0.65},
      stays: {comfort: ['a simple cave room in Göreme', 100], character: ['a cave suite with a terrace in Uçhisar', 200], luxury: ['a restored cave house with its own hammam', 560]},
      daily: {food: 60, activities: 170, local: 30},
      arrive: 'Up to the terrace for the valley going pink, then a clay-pot dinner.',
      free: 'Terrace, tea, a short walk into the nearest valley.',
      days: [
        {title: 'Balloon morning', am: 'A balloon at sunrise if the wind allows, breakfast after', pm: 'Sleep, then the open-air museum’s painted churches', eve: 'Wine from the local grapes', level: 3, suits: ['unique', 'scenic', 'adventure', 'culture']},
        {title: 'Valleys on foot', am: 'Walk the Rose and Red valleys with a guide', pm: 'Çavuşin’s rock village, tea', eve: 'Sunset from a ridge', level: 4, suits: ['outdoors', 'nature', 'scenic', 'together']},
        {title: 'Underground city', am: 'Kaymaklı’s tunnels, eight floors down', pm: 'A potter’s wheel in Avanos', eve: 'Hammam at the hotel', level: 3, suits: ['culture', 'unique', 'shopping', 'wellness']}
      ]
    },
    {
      id: 'selcuk', name: 'Selçuk', country: 'turkey', region: 'Aegean',
      line: 'A storks-and-ruins market town beside Ephesus, with a wine village in the hills.',
      does: {neighbourhoods: 0.55, culture: 0.9, food: 0.7, nature: 0.5, shopping: 0.3, scenic: 0.6, outdoors: 0.6, adventure: 0.15, wellness: 0.3, together: 0.75, unique: 0.7, nightlife: 0.1},
      setting: {countryside: 0.8, oldTown: 0.6, hills: 0.5, sea: 0.2}, evening: 0.15, crowd: 0.3,
      climate: {high: 17.9, low: 6.4, rainyDays: 7, humid: 0.5, sky: 'mixed', source: 'turkey', note: 'Mild spring days with showers and cold evenings. Ephesus is green and uncrowded.'},
      swim: 0.05, kinds: ['hiking'], demands: {steep: 0.3}, unfamiliar: 0.3,
      diet: {vegetarian: 0.8, vegan: 0.65, noRedMeat: 0.8, noSeafood: 0.9, noRaw: 0.95, allergy: 0.55},
      stayBest: {view: 0.7, character: 0.9, resort: 0.3, pool: 0.3, privateBath: 0.35},
      stays: {comfort: ['a family guesthouse under the castle', 70], character: ['a stone house with a fireplace in Şirince', 140], luxury: ['a hilltop house hotel among the olives', 290]},
      daily: {food: 50, activities: 75, local: 25},
      arrive: 'Storks on the old columns, and gözleme in the square.',
      free: 'Village breakfast until noon, a walk in the olive groves.',
      days: [
        {title: 'Ephesus early', am: 'The marble street, the library and the terrace houses, in at opening', pm: 'The museum in town, then a rest', eve: 'Aegean greens and olive oil dishes', level: 3, suits: ['culture', 'unique', 'food']},
        {title: 'Şirince', am: 'Lanes and old Greek houses of the hill village', pm: 'Fruit wine, olive oil, a long lunch', eve: 'A fire in the room', level: 2, suits: ['neighbourhoods', 'food', 'together', 'scenic']}
      ]
    },
    {
      id: 'alacati', name: 'Alaçatı', country: 'turkey', region: 'Aegean',
      line: 'Stone houses with blue shutters, windmills, and tables under bougainvillea.',
      does: {neighbourhoods: 0.8, culture: 0.35, food: 0.8, nature: 0.45, shopping: 0.6, scenic: 0.6, outdoors: 0.55, adventure: 0.4, wellness: 0.5, together: 0.8, unique: 0.5, nightlife: 0.3},
      setting: {oldTown: 0.9, sea: 0.6, countryside: 0.4}, evening: 0.3, crowd: 0.1,
      climate: {high: 16.6, low: 8.1, rainyDays: 6, humid: 0.55, sky: 'clear', source: 'turkey', note: 'Figures are from Çeşme, next door. Sunny but windy and out of season: few hotels stay open through winter, many restaurants and shops open only at weekends, and the sea is about 16°C.'},
      swim: 0.05, kinds: ['waterSport', 'massage', 'hotSpring'], demands: {steep: 0.1}, unfamiliar: 0.3,
      diet: {vegetarian: 0.85, vegan: 0.7, noRedMeat: 0.85, noSeafood: 0.75, noRaw: 0.9, allergy: 0.55},
      stayBest: {view: 0.5, character: 0.95, resort: 0.5, pool: 0.4, privateBath: 0.35},
      stays: {comfort: ['a small stone guesthouse', 85], character: ['a restored Greek house with a courtyard', 165], luxury: ['a design hotel with a heated pool', 360]},
      daily: {food: 65, activities: 40, local: 25},
      arrive: 'A walk through the empty lanes, then meze somewhere with a stove lit.',
      free: 'Courtyard breakfast, the Saturday market, a nap.',
      days: [
        {title: 'Lanes and windmills', am: 'Old Greek streets, antique shops, the windmills', pm: 'Wild-herb lunch, mastic ice cream', eve: 'Fish and rakı in the village', level: 2, suits: ['neighbourhoods', 'food', 'shopping', 'together']},
        {title: 'Round the peninsula', am: 'Çeşme castle and harbour', pm: 'Thermal pools at Ilıca, or a walk on an empty beach', eve: 'Early night', level: 2, suits: ['scenic', 'wellness', 'culture', 'outdoors']}
      ]
    },
    {
      id: 'pamukkale', name: 'Pamukkale', country: 'turkey', region: 'Denizli province',
      line: 'A white hillside of warm mineral terraces, with a Roman city on top.',
      does: {neighbourhoods: 0.1, culture: 0.75, food: 0.35, nature: 0.7, shopping: 0.05, scenic: 0.85, outdoors: 0.5, adventure: 0.3, wellness: 0.7, together: 0.6, unique: 0.95, nightlife: 0.02},
      setting: {countryside: 0.8, hills: 0.5, water: 0.4}, evening: 0.05, crowd: 0.5,
      climate: {high: 16.5, low: 6, rainyDays: 11, humid: 0.5, sky: 'mixed', source: 'turkey', note: 'Figures are from Denizli, 20 km away. You walk the terraces barefoot: the water is warm but the air can be cold.'},
      swim: 0, kinds: ['hotSpring'], demands: {steep: 0.35}, unfamiliar: 0.3,
      diet: {vegetarian: 0.65, vegan: 0.5, noRedMeat: 0.7, noSeafood: 0.95, noRaw: 0.95, allergy: 0.45},
      stayBest: {view: 0.6, character: 0.45, resort: 0.6, pool: 0.75, privateBath: 0.4},
      stays: {comfort: ['a family pension below the terraces', 60], character: ['a small hotel with a thermal pool', 110], luxury: ['a thermal spa resort in Karahayıt', 230]},
      daily: {food: 40, activities: 90, local: 20},
      arrive: 'Up the white slope for the last light, shoes in hand.',
      free: 'A long soak in a thermal pool and nothing else.',
      days: [
        {title: 'Terraces and Hierapolis', am: 'In by the south gate before the coaches, the theatre and the street of tombs', pm: 'Float among fallen columns in the antique pool', eve: 'Simple dinner in the village', level: 3, suits: ['unique', 'culture', 'wellness', 'scenic']},
        {title: 'Aphrodisias', am: 'Drive to the marble stadium and the sculptors’ city', pm: 'Back for the thermal pool', eve: 'Early night', level: 3, suits: ['culture', 'outdoors', 'together']}
      ]
    },
    {
      id: 'kas', name: 'Kaş', country: 'turkey', region: 'Lycia',
      line: 'A small harbour town under steep mountains, with rock tombs above the rooftops.',
      does: {neighbourhoods: 0.7, culture: 0.55, food: 0.7, nature: 0.85, shopping: 0.4, scenic: 0.9, outdoors: 0.8, adventure: 0.6, wellness: 0.4, together: 0.9, unique: 0.6, nightlife: 0.3},
      setting: {sea: 1, hills: 0.8, oldTown: 0.6}, evening: 0.3, crowd: 0.1,
      climate: {high: 18.1, low: 11.4, rainyDays: 6, humid: 0.55, sky: 'clear', source: 'turkey', note: 'Mild and bright, with a few stormy days. The sea is about 17°C, too cold for most people, and only some boats and restaurants are running.'},
      swim: 0.1, kinds: ['hiking', 'roadTrip', 'waterSport'], demands: {steep: 0.5}, unfamiliar: 0.3,
      diet: {vegetarian: 0.8, vegan: 0.65, noRedMeat: 0.85, noSeafood: 0.75, noRaw: 0.9, allergy: 0.55},
      stayBest: {view: 1, character: 0.8, resort: 0.45, pool: 0.5, privateBath: 0.4},
      stays: {comfort: ['a pension near the harbour', 70], character: ['a small hotel on the peninsula with a sea terrace', 135], luxury: ['a hillside suite with its own heated pool', 320]},
      daily: {food: 60, activities: 55, local: 25},
      arrive: 'Down the bougainvillea street to the fishing boats in the harbour.',
      free: 'Terrace, book, the Greek island across the water.',
      days: [
        {title: 'The sunken city', am: 'Drive to Üçağız, a small boat over Kekova’s drowned walls if the sea is calm', pm: 'Castle village of Kaleköy, lunch on a jetty', eve: 'Meze in the old lanes', level: 3, suits: ['scenic', 'culture', 'unique', 'nature']},
        {title: 'A piece of the Lycian Way', am: 'Coast path from town to Limanağzı among spring flowers', pm: 'Rock tombs and the little theatre facing the sea', eve: 'Sunset from the theatre steps', level: 3, suits: ['outdoors', 'nature', 'together', 'scenic']},
        {title: 'Along the coast road', am: 'Drive the cliffs to Kaputaş beach and Patara’s dunes and ruins', pm: 'Lunch in Kalkan', eve: 'Fish by the harbour', level: 2, suits: ['scenic', 'adventure', 'culture', 'food']}
      ]
    },
    {
      id: 'antalya', name: 'Antalya', country: 'turkey', region: 'Pamphylia',
      line: 'A walled old harbour on a cliff, with Roman theatres and snow mountains behind.',
      does: {neighbourhoods: 0.7, culture: 0.8, food: 0.7, nature: 0.6, shopping: 0.6, scenic: 0.7, outdoors: 0.55, adventure: 0.35, wellness: 0.75, together: 0.7, unique: 0.45, nightlife: 0.5},
      setting: {sea: 0.9, oldTown: 0.75, bigCity: 0.6, hills: 0.3}, evening: 0.55, crowd: 0.3,
      climate: {high: 18.4, low: 8.3, rainyDays: 8, humid: 0.55, sky: 'clear', source: 'turkey', note: 'Spring sun between heavy showers. The sea is about 16 to 17°C, so it is a pool and old-town month, not a beach one.'},
      swim: 0.1, kinds: ['massage', 'roadTrip', 'hiking'], demands: {steep: 0.2}, unfamiliar: 0.3,
      diet: {vegetarian: 0.8, vegan: 0.65, noRedMeat: 0.85, noSeafood: 0.8, noRaw: 0.95, allergy: 0.6},
      stayBest: {view: 0.85, character: 0.85, resort: 0.95, pool: 0.8, privateBath: 0.4},
      stays: {comfort: ['a pension in the old town', 75], character: ['an Ottoman house hotel with a courtyard', 145], luxury: ['a clifftop resort with a spa', 400]},
      daily: {food: 60, activities: 60, local: 20},
      arrive: 'Through Hadrian’s Gate and down to the old harbour.',
      free: 'Courtyard breakfast, glass after glass of tea, a hammam.',
      days: [
        {title: 'Inside the walls', am: 'Kaleiçi’s lanes and the harbour', pm: 'The archaeology museum’s hall of gods', eve: 'Dinner on the cliff edge', level: 2, suits: ['neighbourhoods', 'culture', 'food', 'together']},
        {title: 'Theatres and falls', am: 'Aspendos, the best-kept Roman theatre anywhere, and Perge', pm: 'Düden falls dropping into the sea', eve: 'Hammam, then a bar in the old town', level: 3, suits: ['culture', 'scenic', 'wellness', 'nightlife']}
      ]
    }
  ],
  routes: [
    {id: 'istanbul-cappadocia', name: 'The great city and the rock valleys', flights: 'istanbul-istanbul', loose: 0.7,
      stops: [{at: 'istanbul', nights: [4, 5, 7]}, {at: 'cappadocia', nights: [3, 4, 5]}]},
    {id: 'istanbul-cappadocia-antalya-kas', name: 'City, cave rooms, then the turquoise coast', flights: 'istanbul-istanbul', loose: 0.45,
      stops: [{at: 'istanbul', nights: [3, 3, 4]}, {at: 'cappadocia', nights: [2, 3, 3]}, {at: 'antalya', nights: [1, 2, 2]}, {at: 'kas', nights: [2, 3, 4]}]},
    {id: 'istanbul-alacati-selcuk', name: 'The Aegean before the season', flights: 'istanbul-istanbul', loose: 0.75,
      stops: [{at: 'istanbul', nights: [3, 4, 5]}, {at: 'alacati', nights: [2, 3, 4]}, {at: 'selcuk', nights: [2, 3, 4]}]},
    {id: 'istanbul-cappadocia-pamukkale-selcuk', name: 'The classic loop: domes, chimneys, terraces, Ephesus', flights: 'istanbul-istanbul', loose: 0.35,
      stops: [{at: 'istanbul', nights: [3, 3, 4]}, {at: 'cappadocia', nights: [2, 3, 3]}, {at: 'pamukkale', nights: [1, 1, 2]}, {at: 'selcuk', nights: [2, 2, 3]}]},
    {id: 'selcuk-pamukkale-kas-antalya', name: 'A spring road trip from ruins to the coast', flights: 'izmir-antalya', loose: 0.6,
      stops: [{at: 'selcuk', nights: [2, 3, 4]}, {at: 'pamukkale', nights: [1, 1, 2]}, {at: 'kas', nights: [3, 4, 5]}, {at: 'antalya', nights: [2, 2, 3]}]}
  ],
  legs: {
    'istanbul>cappadocia': {how: 'Short flight to Kayseri or Nevşehir, then a shuttle', kind: 'flight', hours: 3.75, cost: 180},
    'istanbul>alacati': {how: 'Short flight to Izmir, then an hour by car', kind: 'flight', hours: 4, cost: 200},
    'cappadocia>antalya': {how: 'Flight from Kayseri, direct on some days, otherwise through Istanbul', kind: 'flight', hours: 5.5, cost: 240},
    'cappadocia>pamukkale': {how: 'Flight through Istanbul to Denizli, then a car', kind: 'flight', hours: 7, cost: 270},
    'antalya>kas': {how: 'Private car along the coast road', kind: 'drive', hours: 3.25, cost: 150, winding: true},
    'kas>antalya': {how: 'Private car along the coast road', kind: 'drive', hours: 3.25, cost: 150, winding: true},
    'alacati>selcuk': {how: 'Private car', kind: 'drive', hours: 1.75, cost: 110},
    'pamukkale>selcuk': {how: 'Private car, or the slow train from Denizli', kind: 'drive', hours: 3, cost: 130},
    'selcuk>pamukkale': {how: 'Private car, or the slow train to Denizli', kind: 'drive', hours: 3, cost: 130},
    'pamukkale>kas': {how: 'Private car over the Taurus mountains', kind: 'drive', hours: 4, cost: 200, winding: true}
  },
  arrivals: {
    istanbul: {how: 'Car or metro from the airport', hours: 1, cost: 40},
    selcuk: {how: 'Car from Izmir airport', hours: 1, cost: 55}
  },
  departures: {
    cappadocia: {how: 'Shuttle to Kayseri or Nevşehir, flight to Istanbul, then home', hours: 4.5, cost: 190, kind: 'flight'},
    kas: {how: 'Car to Dalaman airport, flight to Istanbul, then home', hours: 5.5, cost: 270, kind: 'flight'},
    selcuk: {how: 'Car to Izmir airport, flight to Istanbul, then home', hours: 4, cost: 190, kind: 'flight'},
    antalya: {how: 'Car to the airport, then home', hours: 0.5, cost: 20}
  },
  flights: {
    'istanbul-istanbul': {range: [95000, 165000], nights: 1, out: 'Direct to Istanbul by day, about 7 hours.', back: 'Direct home from Istanbul overnight.'},
    'izmir-antalya': {range: [108000, 180000], nights: 1, out: 'One stop through Istanbul to Izmir, about 11 hours.', back: 'Home from Antalya through Istanbul, overnight.'}
  }
};
