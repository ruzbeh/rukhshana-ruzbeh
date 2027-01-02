import {MORE_PHOTOS} from './photos-more.js?v=10';

/*
 * Photographs of each stop, all from Wikimedia Commons under licences that allow reuse with credit.
 * `fits` says where one belongs: the arrival, a day with nothing planned, the stop's card, or a named day.
 * A photo of a named day `shows` its morning unless it says otherwise.
 */
const PHOTOS = {
  hoian: [
    {file: 'hoian-1.jpg', fits: 'arrive', alt: 'A wooden boat on the Hoi An river in golden evening light', title: 'Hoi An river at dusk, Vietnam, Jan 2012', by: 'calflier001', licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:HOI_AN_RIVER_AT_DUSK_VIETNAM_JAN_2012_(7060120109).jpg'},
    {file: 'hoian-2.jpg', fits: 'free', alt: 'Thatched beach umbrellas and a palm against the rising sun at Cua Dai beach, Hoi An', title: 'Sunrise at Cua Dai Beach', by: 'Dragfyre', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Sunrise_at_Cua_Dai_Beach.jpg'},
    {file: 'hoian-3.jpg', fits: 'card', alt: 'Boats on the river in Hoi An at blue hour, with the old town houses behind', title: 'Hoi’an by the river', by: 'John Lian', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Hoi%27an_by_the_river.jpg'},
    {file: 'hoian-4.jpg', fits: 'The old port', alt: 'An empty street in Hoi An at sunrise, lanterns strung between old houses', title: 'Hoi An at sunrise 4', by: 'Christophe95', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Hoi_An_at_sunrise_4.jpg'}
  ],
  quynhon: [
    {file: 'quynhon-1.jpg', fits: 'arrive', alt: 'Clear green water, pale sand and small islands at Nhon Hai, Quy Nhon', title: 'Nhơn Hải, Quy Nhơn', by: 'Trường Sơn', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Nh%C6%A1n_H%E1%BA%A3i,_Quy_Nh%C6%A1n_-_33275233023.jpg'},
    {file: 'quynhon-2.jpg', fits: 'free', alt: 'Ky Co beach from above, an empty curve of white sand under bare hills', title: 'Ky Co beach, Quy Nhon city, Binh Dinh province, Vietnam', by: 'Lê Hồ Bắc', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ky_Co_beach,_Quy_Nhon_city,_Binh_Dinh_province,_Vietnam.jpg'},
    {file: 'quynhon-3.jpg', fits: 'card', alt: 'Small fishing boats on bright blue water below green hills at Nhon Ly, Quy Nhon', title: 'Nhon Ly, Quy Nhon, Vietnam', by: 'Pulencio', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Nhon_Ly,_Quy_Nhon,_Vietnam_(53001404016).jpg'},
    {file: 'quynhon-4.jpg', fits: 'Ky Co and Eo Gio', shows: 'afternoon', alt: 'A footpath across green cliffs above the sea at Eo Gio, Quy Nhon', title: 'Eo Gió, Nhơn Lý', by: 'Hưng Hồ Bá', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Eo_Gi%C3%B3_-_Nh%C6%A1n_L%C3%BD.jpg'}
  ],
  tokyo: [
    {file: 'tokyo-1.jpg', fits: 'arrive', alt: 'A quiet back lane in Kagurazaka, Tokyo, at night, with a paper lantern glowing beside an ivy-covered wooden house', title: 'Evening view - Kagurazaka, Tokyo - DSC04547', by: 'Daderot', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Evening_view_-_Kagurazaka,_Tokyo_-_DSC04547.jpg'},
    {file: 'tokyo-2.jpg', fits: 'free', alt: 'A small café front in Yanaka, Tokyo, by day, with a row of paper lanterns over a weathered wooden wall, potted plants and a red bicycle parked outside', title: 'Cafe with Lanterns and Bicycle, Yanaka (53431278377)', by: 'Stephen Kelly', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Cafe_with_Lanterns_and_Bicycle,_Yanaka_(53431278377).jpg'},
    {file: 'tokyo-3.jpg', fits: 'card', alt: 'The Tokyo skyline in warm late-afternoon light, with Tokyo Tower among the towers of Minato and low rooftops spreading out in front', title: 'Minato City, Tokyo, Japan', by: 'David Kernan', licence: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Minato_City,_Tokyo,_Japan.jpg'}
  ],
  kyoto: [
    {file: 'kyoto-1.jpg', fits: 'arrive', alt: 'The Kamo river in Kyoto at blue hour, with the last light on the shallows and a bridge and hills in silhouette', title: 'Blue hour in Kyoto, View across Kamo River towards Marutamachi Bridge (165453643)', by: 'Thomas Roessler', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Blue_hour_in_Kyoto,_View_across_Kamo_River_towards_Marutamachi_Bridge_(165453643).jpg'},
    {file: 'kyoto-2.jpg', fits: 'free', alt: 'Wooden tables and chairs on a café terrace beside the narrow Takase canal in central Kyoto, under overhanging branches', title: '京都 Kyoto (55083135899)', by: 'nagi usano', licence: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:%E4%BA%AC%E9%83%BD_Kyoto_(55083135899).jpg'},
    {file: 'kyoto-3.jpg', fits: 'card', alt: 'Temple roofs and gardens of Ginkaku-ji seen from the hillside above, with Kyoto and its wooded hills beyond under shafts of sunlight', title: 'Sunlight through clouds and view of Ginkaku-ji Temple from above, Kyoto, Japan', by: 'Basile Morin', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Sunlight_through_clouds_and_view_of_Ginkaku-ji_Temple_from_above,_Kyoto,_Japan.jpg'}
  ],
  osaka: [
    {file: 'osaka-1.jpg', fits: 'arrive', alt: 'Hozenji Yokocho in Osaka at night, a narrow stone lane wet with rain and lit by lanterns and small restaurant signs', title: 'Osaka Neon - OsakaNeon6671', by: 'lumoplank', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Osaka_Neon_-_OsakaNeon6671.jpg'},
    {file: 'osaka-2.jpg', fits: 'free', alt: 'Okonomiyaki glazed with sauce, sizzling on the iron griddle at a restaurant table in Osaka', title: 'Okonomiyaki Osaka 2', by: 'Fresh Marv', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Okonomiyaki_Osaka_2.JPG'},
    {file: 'osaka-3.jpg', fits: 'card', alt: 'A street in Shinsekai, Osaka, on a clear afternoon, lined with kushikatsu restaurants under big paper lanterns and painted signs', title: 'Osaka 20221209141547 (52653637922)', by: 'inunami', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Osaka_20221209141547_(52653637922).jpg'}
  ],
  hakone: [
    {file: 'hakone-1.jpg', fits: 'arrive', alt: 'Lake Ashi in Hakone in soft half-light: still water below a wooded shore, a red shrine gate at the water’s edge and Mount Fuji beyond', title: 'Mt.Fuji sunrise at Lake Ashi', by: '自遊人フォトグラファー', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Mt.Fuji_sunrise_at_Lake_Ashi.jpg'},
    {file: 'hakone-2.jpg', fits: 'free', alt: 'A private open-air hot spring tub carved from stone, steaming on a wooden deck beside a rattan chair and footstool, at an inn in Gora, Hakone', title: 'Gorakadan Onsen Rotenburo 1', by: 'Chris 73 / Wikimedia Commons', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Gorakadan_Onsen_Rotenburo_1.jpg'},
    {file: 'hakone-3.jpg', fits: 'card', alt: 'The timber and plaster Flower Palace wing of the Fujiya Hotel at Miyanoshita, Hakone, set against a wooded hillside in warm light', title: 'FlowerPalaceOfFujiyaHotel-1', by: 'NHotelman', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:FlowerPalaceOfFujiyaHotel-1.jpg'}
  ],
  kawaguchiko: [
    {file: 'kawaguchiko-1.jpg', fits: 'arrive', alt: 'Mount Fuji turning pink at sunset across Lake Kawaguchiko, seen from the pebbles of the north shore', title: 'Japan (16230424045)', by: 'Moyan Brenn', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Japan_(16230424045).jpg'},
    {file: 'kawaguchiko-2.jpg', fits: 'free', alt: 'Wooden jetties and dry reeds on the shore of Lake Kawaguchiko on a bright March day, with the Misaka hills across the blue water', title: 'Kawaguchiko rowing center jetties on Lake Kawaguchi, with Mount Setto in the background, Fujikawaguchiko, 2016', by: 'DimiTalen', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Kawaguchiko_rowing_center_jetties_on_Lake_Kawaguchi,_with_Mount_Setto_in_the_background,_Fujikawaguchiko,_2016.jpg'},
    {file: 'kawaguchiko-3.jpg', fits: 'card', alt: 'Snow-capped Mount Fuji straight across the deep blue water of Lake Kawaguchiko on a clear winter morning, with bare reeds on the near shore', title: 'Fuji Mt', by: 'AhmedAlElg', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Fuji_Mt.jpg'}
  ],
  izu: [
    {file: 'izu-1.jpg', fits: 'arrive', alt: 'An empty rock-pool hot spring bath at Atagawa Onsen on the Izu coast, with the blue Pacific right in front of it', title: 'Takaiso no yu, -Atagawa Onsen 01', by: 'のべ吉', licence: 'CC BY 2.1 jp', page: 'https://commons.wikimedia.org/wiki/File:Takaiso_no_yu,_-Atagawa_Onsen_01.jpg'},
    {file: 'izu-2.jpg', fits: 'free', alt: 'A round open-air tub lit by a single lamp at night, on the timber deck of an inn at Atagawa Onsen on the Izu coast', title: 'Atagawa onsen Takami hotel', by: 'Masahiro Hayata', licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Atagawa_onsen_Takami_hotel.jpg'},
    {file: 'izu-3.jpg', fits: 'card', alt: 'Rocky islets and glittering sea at Dogashima on the west coast of the Izu Peninsula, with a fenced cliff path and a small harbour village behind', title: 'Hebi Island (Doga Islands)', by: 'Alpsdake', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Hebi_Island_(Doga_Islands).jpg'}
  ],
  yufuin: [
    {file: 'yufuin-1.jpg', fits: 'arrive', alt: 'Morning mist rising off Lake Kinrin in Yufuin, with cedars on the far shore and a mountain behind', title: '大分縣由布市湯布院町金鱗湖景1', by: 'Rick888chen', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:%E5%A4%A7%E5%88%86%E7%B8%A3%E7%94%B1%E5%B8%83%E5%B8%82%E6%B9%AF%E5%B8%83%E9%99%A2%E7%94%BA%E9%87%91%E9%B1%97%E6%B9%96%E6%99%AF1.jpg'},
    {file: 'yufuin-2.jpg', fits: 'free', alt: 'An empty stone outdoor bath at an inn in Yufuin Onsen, steaming in low sunlight beside a bamboo screen', title: 'Yufuin Onsen Rotenburo', by: 'R34SkylineGT-R V-SpecⅡNür', licence: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Yufuin_Onsen_Rotenburo.JPG'},
    {file: 'yufuin-3.jpg', fits: 'card', alt: 'The twin peaks of Mount Yufu at dusk, seen over tiled roofs and the small town of Yufuin in its valley', title: 'Mount Yufu 20221022', by: 'Suicasmo', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Mount_Yufu_20221022.jpg'}
  ],
  kurokawa: [
    {file: 'kurokawa-1.jpg', fits: 'arrive', alt: 'Round bamboo lanterns glowing over the river at night in Kurokawa Onsen, beside the wooden Anayu bathhouse', title: 'Kurokawa-Onsen Light-up', by: 'MaedaAkihiko', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Kurokawa-Onsen_Light-up.jpg'},
    {file: 'kurokawa-2.jpg', fits: 'free', alt: 'An empty outdoor bath with milky blue water and smooth boulders under a mossy thatched roof at Kurokawa Onsen', title: 'Kurokawa-onsen', by: 'Igorberger', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Kurokawa-onsen.jpg'},
    {file: 'kurokawa-3.jpg', fits: 'card', alt: 'A dark timber inn with lit lanterns and windows at dusk, set among cedar woods above the river at Kurokawa Onsen', title: '黒川温泉 (268551239)', by: 'veroyama', licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:%E9%BB%92%E5%B7%9D%E6%B8%A9%E6%B3%89_(268551239).jpg'}
  ],
  kanazawa: [
    {file: 'kanazawa-1.jpg', fits: 'arrive', alt: 'A teahouse street in the Nishi Chaya district of Kanazawa at twilight, with wooden lattice fronts and a street lamp lit and nobody about', title: 'Kanazawa Nishi Chaya Dusk (45916568732)', by: 'Benh LIEU SONG', licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Kanazawa_Nishi_Chaya_Dusk_(45916568732).jpg'},
    {file: 'kanazawa-2.jpg', fits: 'free', alt: 'The water mirror garden of the D. T. Suzuki Museum in Kanazawa, a still pool reflecting a low white wall and the trees behind it', title: 'D. T. Suzuki Museum, Kanazawa - May 3, 2015 (2)', by: 'Masayuki (Yuki) Kawagishi', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:D._T._Suzuki_Museum,_Kanazawa_-_May_3,_2015_(2).jpg'},
    {file: 'kanazawa-3.jpg', fits: 'card', alt: 'Pine trees in Kenrokuen garden, Kanazawa, in March, held by tall cones of rope above a pond under a clear sky', title: 'Kenrokuen Garden, Kanazawa (53621201294)', by: 'Winniepix', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Kenrokuen_Garden,_Kanazawa_(53621201294).jpg'}
  ],
  takayama: [
    {file: 'takayama-1.jpg', fits: 'arrive', alt: 'A lane of dark timber houses in the old town of Takayama after dark, empty, with one street lamp lit at the far end', title: 'Takayama Old Town At Night (135528503)', by: 'Harald Johnsen', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Takayama_Old_Town_At_Night_(135528503).jpeg'},
    {file: 'takayama-2.jpg', fits: 'free', alt: 'A room at a ryokan in Takayama, with a tea set on a low lacquer table and two chairs by the window looking onto the garden', title: 'Sumiyoshi ryokan, Takayama (3810365308)', by: 'Andrea Schaffer', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Sumiyoshi_ryokan,_Takayama_(3810365308).jpg'},
    {file: 'takayama-3.jpg', fits: 'card', alt: 'The front of a sake brewery in Takayama: dark timber, a cedar ball hanging over the sliding doors, carved signboards and a ceramic tanuki by the wall', title: 'Brasserie de saké Takayama', by: 'Bernard Gagnon', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Brasserie_de_sak%C3%A9_Takayama.jpg'}
  ],
  alps: [
    {file: 'alps-1.jpg', fits: 'arrive', alt: 'An empty lamplit street of old wooden inns at night in the bath town of Shibu Onsen, Nagano', title: 'Nighttime street view near Shibu Onsen - Japan 20170406110932 (33327856113)', by: 'Yiannis Theologos Michellis', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Nighttime_street_view_near_Shibu_Onsen_-_Japan_20170406110932_(33327856113).jpg'},
    {file: 'alps-2.jpg', fits: 'free', alt: 'A round red post box half buried in deep snow outside an inn at Shibu Onsen, Nagano', title: 'Round red post box at Shibu-onsen, Nagano (15731049113)', by: '╬ಠ益ಠ)', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Round_red_post_box_at_Shibu-onsen,_Nagano_(15731049113).jpg'},
    {file: 'alps-3.jpg', fits: 'card', alt: 'The black keep of Matsumoto Castle above its moat on a clear winter day, with the snowy peaks of the Japanese Alps in the distance', title: '松本城 - Matsumoto Castle - Flickr - tsuruta yosuke', by: 'tsuruta yosuke', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:%E6%9D%BE%E6%9C%AC%E5%9F%8E_-_Matsumoto_Castle_-_Flickr_-_tsuruta_yosuke.jpg'}
  ],
  fukuoka: [
    {file: 'fukuoka-1.jpg', fits: 'arrive', alt: 'A cook at a Fukuoka street food stall filling bowls of Hakata ramen, with baskets of mushrooms and vegetables on the counter', title: 'Hakata Ramen preparations at Yatai Keiji', by: 'Ominae', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Hakata_Ramen_preparations_at_Yatai_Keiji.jpg'},
    {file: 'fukuoka-2.jpg', fits: 'free', alt: 'A cup on a red lacquer tray on a wooden café counter beside Ohori Park in Fukuoka, looking out to the path and the pond', title: 'Ōhori Terrace The interior of the café Ōhori-kōen Chūō-ku Fukuoka 20260605 165738', by: 'Hirho', licence: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:%C5%8Chori_Terrace_The_interior_of_the_caf%C3%A9_%C5%8Chori-k%C5%8Den_Ch%C5%AB%C5%8D-ku_Fukuoka_20260605_165738.jpg'},
    {file: 'fukuoka-3.jpg', fits: 'card', alt: 'Sunset over the beach at Momochi in Fukuoka, with Fukuoka Tower standing against an orange sky and small waves on the sand', title: 'Seaside Momochi Seaside Park Fukuoka Tower and Marizon at sunset Sawara-ku Fukuoka 20240116', by: 'Hirho', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Seaside_Momochi_Seaside_Park_Fukuoka_Tower_and_Marizon_at_sunset_Sawara-ku_Fukuoka_20240116.jpg'}
  ],
  okinawa: [
    {file: 'okinawa-1.jpg', fits: 'arrive', alt: 'Clear shallow water lapping white sand beside dark rocks at Furuzamami beach on Zamami Island, Okinawa, with green islands on the horizon', title: 'Küste', by: 'Valentin Haug', licence: 'CC BY 2.0 de', page: 'https://commons.wikimedia.org/wiki/File:K%C3%BCste.jpg'},
    {file: 'okinawa-2.jpg', fits: 'free', alt: 'A long empty curve of white sand on Zamami Island, Okinawa, with tree shade on the beach and calm clear shallows', title: 'Beach on Zamami Island', by: 'Felix Filnkoessl', licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Beach_on_Zamami_Island.jpg'},
    {file: 'okinawa-3.jpg', fits: 'card', alt: 'Green islands and sheltered blue bays of the Kerama group, seen from the Takatsukiyama lookout on Zamami Island, Okinawa', title: 'Takatsukiyama', by: 'Guillaume 1995', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Takatsukiyama.jpg'}
  ],
  hanoi: [
    {file: 'hanoi-1.jpg', fits: 'arrive', alt: 'A cup of egg coffee in its warm-water bowl on a marble tray at Café Giảng in Hanoi’s Old Quarter, in the evening', title: 'Egg Coffee at Cafe Giảng, Hà Nội, Vietnam', by: 'travel oriented', licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Egg_Coffee_at_Cafe_Gi%E1%BA%A3ng,_H%C3%A0_N%E1%BB%99i,_Vietnam.jpg'},
    {file: 'hanoi-2.jpg', fits: 'free', alt: 'A small café balcony on an old yellow house on Dinh Tien Hoang Street in Hanoi, with a striped awning and green shutters, late on a March afternoon', title: 'Cafe, Dinh Tien Hoang street, Hanoi', by: 'Nam-ho Park', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Cafe,_Dinh_Tien_Hoang_street,_Hanoi.jpg'},
    {file: 'hanoi-3.jpg', fits: 'card', alt: 'A quiet Old Quarter street in Hanoi on a cool morning, with pavement café tables under an iron balcony and a cyclist riding past', title: 'HA NOI VIETNAM FEB 2012 (7013738617)', by: 'calflier001', licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:HA_NOI_VIETNAM_FEB_2012_(7013738617).jpg'}
  ],
  ninhbinh: [
    {file: 'ninhbinh-1.jpg', fits: 'arrive', alt: 'Sunset over the water at Ninh Hải near Tam Coc, Ninh Binh, with the clouds mirrored in the still surface and small rowing boats moored in front', title: 'Sunset in Ninh Hải, Ninh Binh province, Vietnam, 20240202 1724 5418', by: 'Jakub Hałun', licence: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Sunset_in_Ninh_H%E1%BA%A3i,_Ninh_Binh_province,_Vietnam,_20240202_1724_5418.jpg'},
    {file: 'ninhbinh-2.jpg', fits: 'free', alt: 'A narrow lane curving through newly planted, flooded rice fields towards a limestone tower at Tam Coc, Ninh Binh, on a hazy March day', title: 'Tam Coc Ninh Binh (29079)', by: 'Andre Hospers', licence: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Tam_Coc_Ninh_Binh_(29079).jpg'},
    {file: 'ninhbinh-3.jpg', fits: 'card', alt: 'The view from the bow of a rowing boat on the river at Tam Coc, Ninh Binh, with limestone hills and trees mirrored in still water', title: 'Tam Coc (3)', by: 'Ji-Elle', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Tam_Coc_(3).jpg'}
  ],
  halong: [
    {file: 'halong-1.jpg', fits: 'arrive', alt: 'Ha Long Bay opening up ahead of a junk’s bow on a clear bright day, seen past the rope ladder of the rigging, with a tall green limestone island on the right', title: 'Bahía de Halong (14847473738)', by: 'Guerretto', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Bah%C3%ADa_de_Halong_(14847473738).jpg'},
    {file: 'halong-2.jpg', fits: 'free', alt: 'The wooden top deck of a junk in Ha Long Bay on a misty March morning, with striped sun loungers laid out and limestone islands close by', title: 'Ha Long Bay, Vietnam, Boat deck', by: 'Vyacheslav Argenberg', licence: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ha_Long_Bay,_Vietnam,_Boat_deck.jpg'},
    {file: 'halong-3.jpg', fits: 'card', alt: 'Sunset over Ha Long Bay, with the sun slipping behind layered limestone islands under a pink sky and a single junk at anchor', title: 'We were really lucky to catch the sunset over Ha Long Bay, Vietnam (31635849475)', by: 'shankar s.', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:We_were_really_lucky_to_catch_the_sunset_over_Ha_Long_Bay,_Vietnam_(31635849475).jpg'}
  ],
  lanha: [
    {file: 'lanha-1.jpg', fits: 'arrive', alt: 'Still, empty water in Lan Ha Bay on a quiet morning, with a line of limestone islands and their reflections and no other boats in sight', title: 'Lan Ha Bay 09', by: 'Christophe95', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Lan_Ha_Bay_09.jpg'},
    {file: 'lanha-2.jpg', fits: 'free', alt: 'Looking out from a boat as it passes between two sheer limestone cliffs in Lan Ha Bay, with blue sky above and one small junk ahead', title: 'Lan Ha Bay 23', by: 'Christophe95', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Lan_Ha_Bay_23.jpg'},
    {file: 'lanha-3.jpg', fits: 'card', alt: 'A sheer limestone island rising from calm green water in Lan Ha Bay under a soft grey sky, with a single wooden junk passing behind it', title: 'Lan Ha bay 1', by: 'Velvet', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Lan_Ha_bay_1.jpg'}
  ],
  sapa: [
    {file: 'sapa-1.jpg', fits: 'arrive', alt: 'White cloud pouring over a dark mountain ridge near Sapa under a deep blue sky, with more cloud filling the valley below', title: 'Sapa Clouds (32331255838)', by: 'Rod Waddington', licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Sapa_Clouds_(32331255838).jpg'},
    {file: 'sapa-2.jpg', fits: 'free', alt: 'A band of cloud drifting across the mountainside above the Sapa valley, with stepped rice terraces in front and the village showing below', title: 'Ville de Sa Pa', by: 'Sabourock', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ville_de_Sa_Pa.jpg'},
    {file: 'sapa-3.jpg', fits: 'card', alt: 'Wooden houses of Lao Chai village clustered among flooded rice terraces in the Muong Hoa valley below Sapa on a hazy March day', title: 'Ta Van Muong Ha vallei (84346)', by: 'Andre Hospers', licence: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ta_Van_Muong_Ha_vallei_(84346).jpg'}
  ],
  puluong: [
    {file: 'puluong-1.jpg', fits: 'arrive', alt: 'Sunset over Pu Luong, with pink clouds reflected in flooded rice terraces below a wooden stilt house and blue hills fading into the distance', title: 'Sunset in Pu Luong- Nov 2025', by: 'Wakada111', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Sunset_in_Pu_Luong-_Nov_2025.jpg'},
    {file: 'puluong-2.jpg', fits: 'free', alt: 'A thatched hut on stilts beside a still pond near Pu Luong, with forested hills fading into the haze behind', title: 'Pù Luông - 05', by: 'Benjamin Smith', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:P%C3%B9_Lu%C3%B4ng_-_05.jpg'},
    {file: 'puluong-3.jpg', fits: 'card', alt: 'A small village of stilt houses among green rice terraces in a wooded valley near Pu Luong, seen from the hillside above', title: 'Pù Luông - 01', by: 'Benjamin Smith', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:P%C3%B9_Lu%C3%B4ng_-_01.jpg'}
  ],
  maichau: [
    {file: 'maichau-1.jpg', fits: 'arrive', alt: 'A flat path running between green rice paddies towards a village in the Mai Chau valley, with limestone hills dark against a warm low sun', title: 'Mai Village', by: 'Rod Waddington', licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Mai_Village.jpg'},
    {file: 'maichau-2.jpg', fits: 'free', alt: 'A wooden hand loom strung with bright orange thread under a stilt house in Mai Chau, with woven cloths hanging behind it', title: 'Traditional-Crafts3,-Mai-Chau,-Vietnam', by: 'Steven C. Price', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Traditional-Crafts3,-Mai-Chau,-Vietnam.jpg'},
    {file: 'maichau-3.jpg', fits: 'card', alt: 'The flat floor of the Mai Chau valley covered in young green rice, ringed by wooded hills under a bright sky', title: 'Hundo staras en rizkampo (Distrikto Mai Chau, Vjetnamio) 01', by: 'RG72', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Hundo_staras_en_rizkampo_(Distrikto_Mai_Chau,_Vjetnamio)_01.jpg'}
  ],
  hue: [
    {file: 'hue-1.jpg', fits: 'arrive', alt: 'The Perfume River in Hue just after sunset, with a pink glow over the far bank and still water', title: 'Sunset on the Perfume River 9', by: 'Christophe95', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Sunset_on_the_Perfume_River_9.jpg'},
    {file: 'hue-2.jpg', fits: 'free', alt: 'A covered wooden gallery with a green tiled roof beside a bonsai and rock garden in the Imperial City of Hue', title: 'Covered gallery and bonsai garden in the Imperial City of Huế', by: 'Deepak-nsk', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Covered_gallery_and_bonsai_garden_in_the_Imperial_City_of_Hu%E1%BA%BF.jpg'},
    {file: 'hue-3.jpg', fits: 'card', alt: 'A quiet courtyard at the Tomb of Tu Duc in Hue, with steps to a small gate among frangipani trees and pines', title: '4.4 Hue-45 (36580696536)', by: 'Esmée Winnubst', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:4.4_Hue-45_(36580696536).jpg'}
  ],
  langco: [
    {file: 'langco-1.jpg', fits: 'arrive', alt: 'A red and black fishing boat pulled up on the empty sand at Lang Co in late afternoon, with misty mountains behind', title: 'Vietnamese fishing boat, Lang Co, Vietnam', by: 'Vyacheslav Argenberg', licence: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Vietnamese_fishing_boat,_Lang_Co,_Vietnam.jpg'},
    {file: 'langco-2.jpg', fits: 'free', alt: 'A small wooden boat moored on the still Lap An lagoon at Lang Co, with clouds and pines mirrored in the water', title: 'Lang Co-Barque (2)', by: 'Ji-Elle', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Lang_Co-Barque_(2).jpg'},
    {file: 'langco-3.jpg', fits: 'card', alt: 'Lang Co seen from the hillside above: a white sand spit and village between turquoise water and green mountains', title: 'Langco', by: 'Ruoudevn', licence: 'Public domain', page: 'https://commons.wikimedia.org/wiki/File:Langco.jpg'}
  ],
  danang: [
    {file: 'danang-1.jpg', fits: 'arrive', alt: 'Sunrise over the sea at Da Nang, with gold-lit clouds, small waves and a few early swimmers far out', title: 'Sunrise sea in Da Nang (30595689967)', by: 'Raita Futo', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Sunrise_sea_in_Da_Nang_(30595689967).jpg'},
    {file: 'danang-2.jpg', fits: 'free', alt: 'Round woven basket boats resting on the sand of a Da Nang beach, with surf and fishermen far behind', title: 'Da-Nang Vietnam Coracles-01', by: 'CEphoto, Uwe Aranas', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Da-Nang_Vietnam_Coracles-01.jpg'},
    {file: 'danang-3.jpg', fits: 'card', alt: 'My Khe beach in Da Nang on a bright day, with surf running up the sand, the city’s towers and the Son Tra hills behind', title: 'Da Nang china Beach 2020 IMG 4009', by: 'Kuroczynski', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Da_Nang_china_Beach_2020_IMG_4009.jpg'}
  ],
  dalat: [
    {file: 'dalat-1.jpg', fits: 'arrive', alt: 'A hilltop café terrace in Da Lat with pale blue parasols and flower beds, set against pine-covered hills', title: 'Da Lat Cable Car 05', by: 'Diane Selwyn', licence: 'Public domain', page: 'https://commons.wikimedia.org/wiki/File:Da_Lat_Cable_Car_05.JPG'},
    {file: 'dalat-2.jpg', fits: 'free', alt: 'Xuan Huong Lake in Da Lat on a clear, cool morning, seen under pine branches with the town across the water', title: 'View of Xuan Huong Lake, Da Lat', by: 'Deepak-nsk', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:View_of_Xuan_Huong_Lake,_Da_Lat.jpg'},
    {file: 'dalat-3.jpg', fits: 'card', alt: 'Early sun breaking through tall pines on a grassy hill outside Da Lat, with long shadows across the ground', title: 'Sớm Đồi Thông hai Mộ', by: 'Bem photography', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:S%E1%BB%9Bm_%C4%90%E1%BB%93i_Th%C3%B4ng_hai_M%E1%BB%99.jpg'}
  ],
  nhatrang: [
    {file: 'nhatrang-1.jpg', fits: 'arrive', alt: 'The long town beach at Nha Trang in soft low light, with calm water, bare sand and mountains across the bay', title: 'Nha Trang năm 2013 (bãi biển du lịch) (2)', by: 'Phương Huy', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Nha_Trang_n%C4%83m_2013_(b%C3%A3i_bi%E1%BB%83n_du_l%E1%BB%8Bch)_(2).jpg'},
    {file: 'nhatrang-2.jpg', fits: 'free', alt: 'Two leaning coconut palms over rows of white parasols and sun loungers on the beach at Nha Trang, under a deep blue sky', title: 'Nha-trang-3039566', by: 'Quangpraha', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Nha-trang-3039566.jpg'},
    {file: 'nhatrang-3.jpg', fits: 'card', alt: 'Nha Trang bay seen from a hillside, with blue fishing boats at anchor and the city and mountains beyond', title: 'Bờ biển ở Nha Trang', by: 'Bùi Thụy Đào Nguyên', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:B%E1%BB%9D_bi%E1%BB%83n_%E1%BB%9F_Nha_Trang.jpg'}
  ],
  phuquoc: [
    {file: 'phuquoc-1.jpg', fits: 'arrive', alt: 'Clear, shallow water running up white sand at Sao Beach on Phu Quoc, with a green headland behind', title: 'Star Beach (Bãi Sao)', by: 'Vnecofriendly', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Star_Beach_(B%C3%A3i_Sao).jpg'},
    {file: 'phuquoc-2.jpg', fits: 'free', alt: 'Wooden sun loungers under thatched shelters and coconut palms on a sandy beach on Phu Quoc', title: 'Phu quoc plage', by: 'ntt', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Phu_quoc_plage.jpg'},
    {file: 'phuquoc-3.jpg', fits: 'card', alt: 'Sunset over the sea on Phu Quoc, seen between coconut palms from a lawn above the beach', title: '1 Phu Quoc sunset', by: 'Elmschrat', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:1_Phu_Quoc_sunset.jpg'}
  ],
  hcmc: [
    {file: 'hcmc-1.jpg', fits: 'arrive', alt: 'A table set for two on a rooftop bar in Ho Chi Minh City at night, with the lit towers of the city centre beyond a glass railing', title: 'Ho Chi Minh’s rooftop bar (31663805138)', by: 'Raita Futo', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh%27s_rooftop_bar_(31663805138).jpg'},
    {file: 'hcmc-2.jpg', fits: 'free', alt: 'A quiet courtyard café in Ho Chi Minh City seen from above, with blue-clothed tables in the shade of flowering bougainvillea', title: 'Lâu đài đá, Tân Phú, tháng 12 năm 2021 (bàn ghế phủ khăn xanh) (4)', by: 'Phương Huy', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:L%C3%A2u_%C4%91%C3%A0i_%C4%91%C3%A1,_T%C3%A2n_Ph%C3%BA,_th%C3%A1ng_12_n%C4%83m_2021_(b%C3%A0n_gh%E1%BA%BF_ph%E1%BB%A7_kh%C4%83n_xanh)_(4).jpg'},
    {file: 'hcmc-3.jpg', fits: 'card', alt: 'An old apartment block full of cafés in central Ho Chi Minh City at night, every balcony lit by a different café', title: 'Saigon cafe apartment', by: 'Tranminhthong124', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Saigon_cafe_apartment.jpg'}
  ]
};

Object.assign(PHOTOS, MORE_PHOTOS);

export const PHOTO_FOLDER = 'assets/places/';
export const photoFor = (place, fits) => (PHOTOS[place] || []).find(photo => photo.fits === fits) || null;
export const photosOf = place => PHOTOS[place] || [];
