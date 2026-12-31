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
  ]
};

export const PHOTO_FOLDER = 'assets/places/';
export const photoFor = (place, fits) => (PHOTOS[place] || []).find(photo => photo.fits === fits) || null;
export const photosOf = place => PHOTOS[place] || [];
