import {svg} from './dom.js?v=10';

const DAY_SKY = '#dbe7f8';
const WARM_SKY = '#fbe9d2';
const COOL_SKY = '#e3e9f4';
const NIGHT_SKY = '#1f2a44';
const DUSK = '#2c3f75';
const SUN = '#f6c667';
const SEA = '#6fa8d6';
const SEA_LIGHT = '#a9cdea';
const SAND = '#f1dcb3';
const SAND_DEEP = '#e2c58f';
const GRASS = '#9cc3a0';
const GRASS_DEEP = '#6f9f7c';
const SNOW = '#ffffff';
const ROCK = '#8794b8';
const ROCK_DEEP = '#5e6c96';
const WOOD = '#8a6a55';
const CORAL = '#e58f73';
const LILAC = '#b58bd9';
const LAMP = '#ffd98a';
const INK = '#1f2a44';
const PAPER = '#f7f9fd';

const rect = (x, y, width, height, fill, more = {}) => ['rect', {x, y, width, height, fill, ...more}];
const circle = (cx, cy, r, fill, more = {}) => ['circle', {cx, cy, r, fill, ...more}];
const path = (d, fill, more = {}) => ['path', {d, fill, ...more}];
const line = (d, stroke, width = 2, more = {}) => ['path', {d, fill: 'none', stroke, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...more}];
const sky = fill => rect(0, 0, 160, 100, fill);
const stars = points => points.map(([x, y, r = 0.9]) => circle(x, y, r, PAPER));
const flakes = points => points.map(([x, y]) => circle(x, y, 1.3, SNOW));
const litWindows = (points, fill = LAMP) => points.map(([x, y]) => rect(x, y, 5, 6, fill, {rx: 1}));
const person = (x, y, coat) => [circle(x, y - 13, 2.6, INK), path(`M${x - 3} ${y}v-8a3 3 0 0 1 6 0v8z`, coat)];

export const SCENES = {
  'sandDay.days': [
    sky(DAY_SKY), circle(124, 24, 11, SUN),
    rect(0, 46, 160, 22, SEA), path('M0 52q20 -4 40 0t40 0t40 0t40 0v4H0z', SEA_LIGHT, {opacity: 0.7}),
    path('M0 64q40 -8 80 -2t80 -4v42H0z', SAND),
    line('M58 88V52', WOOD, 2.2), path('M30 56q28 -26 56 0q-7 -5 -14 0q-7 -5 -14 0q-7 -5 -14 0q-7 -5 -14 0z', CORAL),
    path('M36 86l20 -7h14v4H58l-18 7z', PAPER), path('M72 90l20 -7h14v4H94l-18 7z', PAPER),
    line('M40 90v4M66 83v8M76 94v3M102 87v8', WOOD, 1.6)
  ],
  'sandDay.taste': [
    sky(DAY_SKY), circle(30, 22, 9, SUN),
    path('M0 58q22 -6 44 -2v44H0z', SEA), path('M0 70q30 -10 62 -6v36H0z', SAND),
    path('M40 100q10 -44 60 -56q34 -8 60 4v52z', GRASS), path('M84 100q8 -30 40 -40q20 -6 36 0v40z', GRASS_DEEP),
    line('M30 92q26 -6 40 -20t36 -22q14 -5 28 -4', PAPER, 3, {'stroke-dasharray': '1 7'}),
    path('M112 40l10 -10l10 10v12h-20z', PAPER), path('M109 41l13 -13l13 13', 'none', {stroke: CORAL, 'stroke-width': 3, 'stroke-linejoin': 'round'}),
    rect(119, 44, 5, 8, DUSK, {rx: 1})
  ],
  'snowDay.yes': [
    sky(COOL_SKY),
    path('M-6 74L40 22l26 30l16 -18l50 54z', ROCK), path('M40 22l-13 15l8 4l6 -5l7 6l5 -5z', SNOW), path('M82 34l-9 11l7 2l4 -4l8 4z', SNOW),
    path('M70 80l44 -40l52 44z', ROCK_DEEP), path('M114 40l-11 10l8 3l5 -4l9 5z', SNOW),
    path('M0 72q40 -10 80 -2t80 -6v36H0z', SNOW),
    circle(46, 80, 8, PAPER, {stroke: ROCK, 'stroke-width': 1}), circle(46, 67, 5.5, PAPER, {stroke: ROCK, 'stroke-width': 1}),
    circle(44.3, 66, 0.8, INK), circle(47.8, 66, 0.8, INK), path('M46 68l5 1.2l-5 0.8z', CORAL), line('M41 72h10', CORAL, 2.2),
    ...flakes([[14, 16], [28, 44], [64, 12], [96, 20], [128, 14], [146, 40], [112, 64], [80, 60], [20, 62], [150, 70]])
  ],
  'snowDay.no': [
    sky(DAY_SKY), circle(122, 24, 12, SUN),
    path('M-10 78q40 -40 84 -22t96 -18v62H-10z', GRASS), path('M-10 86q50 -22 96 -8t84 -14v36H-10z', GRASS_DEEP),
    line('M36 66v-16', WOOD, 2.4), circle(36, 44, 11, GRASS_DEEP), circle(29, 49, 7, GRASS_DEEP), circle(43, 49, 7, GRASS_DEEP),
    ...[[70, 84, CORAL], [84, 90, LILAC], [100, 82, PAPER], [118, 88, CORAL], [134, 80, LILAC], [54, 92, PAPER], [146, 92, PAPER]].map(([x, y, fill]) => circle(x, y, 2.4, fill)),
    ...[[70, 84], [84, 90], [100, 82], [118, 88], [134, 80], [54, 92], [146, 92]].map(([x, y]) => circle(x, y, 0.9, SUN))
  ],
  'middayClothes.coat': [
    sky(COOL_SKY), circle(128, 22, 8, PAPER),
    path('M0 84q80 -10 160 0v16H0z', SNOW),
    line('M28 84V46M28 60l-10 -10M28 54l10 -12M28 68l-8 -5', ROCK_DEEP, 2.4),
    path('M64 34l12 -6h8l12 6l10 30l-9 4l-5 -14v32H68V54l-5 14l-9 -4z', DUSK),
    line('M80 28v58', PAPER, 1.2), ...[40, 52, 64].map(y => circle(83.5, y, 1.3, LAMP)),
    path('M72 27h16v7H72z', CORAL), path('M84 33h6v18h-6z', CORAL),
    ...flakes([[50, 20], [112, 46], [140, 62], [14, 30], [100, 14]])
  ],
  'middayClothes.jacket': [
    sky(DAY_SKY), circle(126, 24, 10, SUN, {opacity: 0.85}), path('M100 30a8 8 0 0 1 15 -3a7 7 0 0 1 9 7a6 6 0 0 1 -2 11h-20a8 8 0 0 1 -2 -15z', PAPER),
    path('M0 86q80 -10 160 0v14H0z', GRASS),
    line('M28 86V54', WOOD, 2.6), circle(28, 44, 13, CORAL), circle(20, 50, 8, SUN), circle(37, 50, 8, CORAL),
    path('M64 38l12 -6h8l12 6l9 24l-8 4l-5 -12v24H68V54l-5 12l-8 -4z', GRASS_DEEP),
    path('M76 32q4 5 8 0', 'none', {stroke: PAPER, 'stroke-width': 2}), rect(68, 74, 24, 4, DUSK, {opacity: 0.25})
  ],
  'middayClothes.sleeves': [
    sky(WARM_SKY), circle(124, 26, 15, SUN),
    ...[0, 45, 90, 135, 180, 225, 270, 315].map(turn => line('M124 5v-5', SUN, 2.4, {transform: `rotate(${turn} 124 26)`})),
    path('M0 84q80 -8 160 0v16H0z', SAND),
    path('M64 36l12 -5q4 5 8 0l12 5l8 12l-8 5l-4 -6v25H68V47l-4 6l-8 -5z', PAPER, {stroke: SEA, 'stroke-width': 1.2}),
    ...[50, 58, 66].map(y => line(`M69 ${y}h22`, SEA, 2.6)),
    path('M30 92c0 -5 12 -5 12 0c0 4 -12 4 -12 0z', CORAL), path('M46 95c0 -5 12 -5 12 0c0 4 -12 4 -12 0z', CORAL),
    line('M33 91l3 -3l3 3M49 94l3 -3l3 3', DUSK, 1.3)
  ],
  'fourthMorning.sleepIn': [
    sky(WARM_SKY),
    rect(98, 12, 46, 42, DAY_SKY, {rx: 3, stroke: PAPER, 'stroke-width': 3}), circle(128, 26, 8, SUN), line('M121 12v42M98 33h46', PAPER, 2.4),
    rect(8, 60, 104, 24, PAPER, {rx: 6}), rect(8, 48, 12, 40, WOOD, {rx: 3}), rect(22, 52, 30, 14, DAY_SKY, {rx: 6}),
    path('M48 62q30 -12 64 0v22H48z', LILAC), line('M56 70q22 -7 48 0', PAPER, 1.6, {opacity: 0.7}),
    rect(8, 84, 104, 5, WOOD, {rx: 2}),
    rect(124, 76, 26, 3, WOOD, {rx: 1.5}), line('M137 79v14', WOOD, 2.4),
    path('M130 66h11v7a4 4 0 0 1 -4 3h-3a4 4 0 0 1 -4 -3z', CORAL), line('M141 68h3v4h-3', CORAL, 1.6),
    line('M133 62q-2 -3 0 -6M138 62q-2 -3 0 -6', ROCK, 1.3)
  ],
  'fourthMorning.upAndOut': [
    sky(WARM_SKY), circle(48, 52, 15, SUN),
    ...[-70, -35, 0, 35, 70].map(turn => line('M48 32v-7', SUN, 2.2, {transform: `rotate(${turn} 48 52)`})),
    path('M-8 70L36 38l24 20l30 -30l76 60v12H-8z', ROCK), path('M90 28l-12 12l9 3l5 -4l8 6z', PAPER),
    path('M-8 78q60 -20 100 -6t76 -10v38H-8z', GRASS_DEEP),
    line('M20 98q20 -10 44 -12t30 -14q10 -8 6 -20', PAPER, 3, {'stroke-dasharray': '1 7'}),
    ...person(112, 76, CORAL), ...person(122, 78, DUSK),
    rect(107, 64, 4, 8, WOOD, {rx: 1.5}), rect(124, 66, 4, 8, WOOD, {rx: 1.5})
  ],
  'lateOrStill.late': [
    sky(NIGHT_SKY), ...stars([[16, 10], [70, 8], [140, 14], [104, 6]]),
    rect(0, 26, 44, 74, DUSK), rect(46, 38, 34, 62, ROCK_DEEP), rect(116, 22, 44, 78, DUSK), rect(86, 44, 28, 56, ROCK_DEEP),
    ...litWindows([[8, 34], [22, 34], [8, 50], [22, 50], [54, 46], [66, 46], [54, 60], [124, 30], [138, 30], [124, 46], [138, 46], [92, 52], [102, 52]]),
    ...litWindows([[66, 60], [8, 66]], CORAL),
    line('M0 30q40 18 80 4t80 6', LAMP, 1, {opacity: 0.7}),
    ...[[14, 36, CORAL], [30, 40, LAMP], [46, 41, LILAC], [62, 39, LAMP], [78, 35, CORAL], [96, 35, LAMP], [114, 36, LILAC], [132, 37, LAMP], [148, 38, CORAL]].map(([x, y, fill]) => circle(x, y, 2.4, fill)),
    rect(0, 86, 160, 14, INK), rect(4, 72, 36, 14, CORAL, {rx: 2}), rect(120, 72, 36, 14, LAMP, {rx: 2}),
    ...person(60, 92, LAMP), ...person(70, 93, CORAL), ...person(92, 92, LILAC), ...person(104, 93, PAPER),
    line('M82 62v-9l7 -2v9', PAPER, 1.5), circle(80.2, 62.5, 2, PAPER), circle(87.2, 60.5, 2, PAPER)
  ],
  'lateOrStill.still': [
    sky(NIGHT_SKY),
    ...stars([[12, 12, 1.2], [30, 26], [52, 10], [66, 30, 1.2], [84, 14], [100, 34], [112, 8, 1.2], [146, 30], [150, 10], [20, 42], [92, 46], [42, 20]]),
    circle(128, 22, 9, PAPER), circle(132, 19, 8, NIGHT_SKY),
    path('M0 70q30 -14 60 -8t50 -4t50 -10v52H0z', DUSK), path('M0 80q50 -12 90 -4t70 -8v32H0z', '#17203a'),
    path('M64 100q4 -20 14 -30q8 -8 14 -8h4q-2 8 2 20t10 18z', ROCK_DEEP, {opacity: 0.75}),
    path('M20 70l9 -8l9 8v10H20z', ROCK_DEEP), rect(27, 73, 4, 5, LAMP, {rx: 0.8}),
    line('M118 92V60', ROCK, 2), path('M113 56h10l-2 6h-6z', LAMP), circle(118, 62, 11, LAMP, {opacity: 0.18}),
    ...person(84, 88, PAPER), ...person(92, 89, CORAL)
  ],
  'roomOrOutings.room': [
    sky('#efe6f6'),
    rect(14, 10, 132, 50, DAY_SKY, {rx: 4, stroke: PAPER, 'stroke-width': 4}),
    circle(118, 26, 7, SUN), path('M16 58L52 30l20 16l22 -20l50 32z', ROCK), path('M16 58h128v-8q-60 -8 -128 2z', SEA_LIGHT),
    line('M80 10v50', PAPER, 3),
    path('M0 10h12q4 30 -4 54H0zM160 10h-12q-4 30 4 54h8z', LILAC),
    rect(0, 78, 160, 22, '#d9c9b8'),
    rect(28, 66, 104, 22, PAPER, {rx: 7}), rect(36, 60, 28, 13, DAY_SKY, {rx: 6}), rect(68, 60, 28, 13, DAY_SKY, {rx: 6}),
    path('M28 76q52 -10 104 0v12H28z', CORAL), rect(28, 88, 104, 5, WOOD, {rx: 2}),
    circle(146, 70, 5, LAMP), line('M146 75v18', WOOD, 2)
  ],
  'roomOrOutings.outings': [
    sky(DAY_SKY), circle(30, 22, 10, SUN),
    path('M-8 64L34 30l22 18l26 -24l34 30l20 -14l40 30v30H-8z', ROCK), path('M82 24l-10 10l8 2l4 -4l8 5z', PAPER),
    path('M-8 70q50 -16 90 -6t86 -10v46H-8z', GRASS), path('M60 100q30 -30 108 -28v28z', GRASS_DEEP),
    line('M-4 96q40 -4 60 -14t16 -20t30 -12t62 -6', '#5e6c96', 9), line('M-4 96q40 -4 60 -14t16 -20t30 -12t62 -6', PAPER, 1.2, {'stroke-dasharray': '5 6'}),
    path('M30 86l4 -8h16l6 8h4v7H26v-7z', CORAL), path('M36 85l2.5 -5h10l3.5 5z', DAY_SKY),
    circle(34, 93, 3.4, INK), circle(54, 93, 3.4, INK), circle(34, 93, 1.2, PAPER), circle(54, 93, 1.2, PAPER),
    line('M128 44v-12', WOOD, 1.6), path('M128 32l10 3l-10 3z', CORAL)
  ],
  'wakeUpView.peaks': [
    sky(WARM_SKY), circle(34, 30, 10, SUN),
    path('M-10 84L38 26l24 28l22 -34l32 40l18 -16l40 46z', ROCK), path('M84 20l-11 17l8 3l5 -5l9 7z', SNOW), path('M38 26l-10 12l7 3l5 -4l7 5z', SNOW),
    path('M40 90l54 -44l76 50z', ROCK_DEEP), path('M94 46l-10 8l7 3l5 -4l8 5z', SNOW),
    path('M-10 82q50 -12 90 -2t90 -6v30H-10z', GRASS_DEEP),
    ...[[20, 80], [32, 84], [128, 80], [142, 84]].flatMap(([x, y]) => [path(`M${x} ${y}l5 -14l5 14z`, GRASS), line(`M${x + 5} ${y}v4`, WOOD, 1.6)])
  ],
  'wakeUpView.water': [
    sky(DAY_SKY), circle(120, 24, 9, SUN),
    path('M-10 56L30 34l26 16l30 -22l40 24l44 -14v20z', ROCK, {opacity: 0.8}),
    path('M-10 58q40 -8 70 -4t100 -4v10H-10z', GRASS_DEEP),
    rect(0, 58, 160, 42, SEA_LIGHT), path('M0 58h160v8q-40 4 -80 0t-80 2z', SEA, {opacity: 0.55}),
    line('M20 74h22M60 82h30M104 72h26M34 90h20M120 88h24', PAPER, 1.6, {opacity: 0.8}),
    path('M62 70h30l-5 7H67z', WOOD), line('M77 70V56', WOOD, 1.6), path('M77 56l10 12H77z', PAPER),
    path('M0 100q10 -16 26 -18l-4 18z', GRASS_DEEP), line('M10 96v-16M16 98v-13M5 99v-10', GRASS, 2)
  ],
  'wakeUpView.rooftops': [
    sky(WARM_SKY), circle(128, 20, 9, SUN),
    ...[[-4, 52, 30, 'pitched', CORAL], [28, 40, 26, 'flat', '#d98a6a'], [56, 56, 30, 'pitched', '#c9785c'], [88, 44, 24, 'flat', CORAL], [114, 54, 28, 'pitched', '#d98a6a'], [140, 46, 26, 'flat', '#c9785c']].flatMap(([x, y, width, kind, roof]) => [
      rect(x, y, width, 100 - y, PAPER), kind === 'pitched' ? path(`M${x - 3} ${y}l${width / 2 + 3} -12l${width / 2 + 3} 12z`, roof) : rect(x - 2, y - 4, width + 4, 5, roof, {rx: 1}),
      rect(x + 5, y + 8, 6, 8, DUSK, {rx: 1}), rect(x + width - 12, y + 8, 6, 8, DUSK, {rx: 1}), rect(x + 5, y + 24, 6, 8, DUSK, {rx: 1})
    ]),
    line('M40 40q24 10 50 4', WOOD, 0.8), ...[[50, 44, SEA], [60, 46, PAPER], [70, 46, LILAC], [80, 45, SUN]].map(([x, y, fill]) => rect(x, y, 6, 7, fill, {rx: 0.8, stroke: ROCK, 'stroke-width': 0.4})),
    path('M0 86h160v14H0z', '#e9dcc9'), path('M68 100l8 -14h8l8 14z', '#dccbb4'),
    ...[[18, 86], [104, 86], [146, 86]].map(([x, y]) => circle(x, y - 3, 4, GRASS_DEEP)), ...[[18, 86], [104, 86], [146, 86]].map(([x, y]) => rect(x - 3, y - 1, 6, 5, CORAL, {rx: 1}))
  ],
  'wakeUpView.fields': [
    sky(DAY_SKY), circle(34, 22, 9, SUN), path('M96 24a7 7 0 0 1 13 -3a6 6 0 0 1 8 6a5 5 0 0 1 -2 10H98a7 7 0 0 1 -2 -13z', PAPER),
    path('M-10 60q50 -16 90 -6t90 -10v56H-10z', GRASS), path('M-10 74q60 -14 100 -4t80 -8v38H-10z', '#b9d6a6'), path('M-10 88q50 -10 90 -2t90 -6v20H-10z', GRASS_DEEP),
    line('M0 80q50 -10 100 -2M10 70q40 -8 80 -4M60 96q40 -8 100 -6', PAPER, 1.2, {opacity: 0.6}),
    ...[[118, 56, 10], [134, 60, 8], [22, 62, 9]].flatMap(([x, y, r]) => [line(`M${x} ${y + r + 6}v-8`, WOOD, 2), circle(x, y, r, GRASS_DEEP)]),
    path('M62 62l9 -8l9 8v9H62z', PAPER), path('M60 63l11 -10l11 10', 'none', {stroke: CORAL, 'stroke-width': 2.6, 'stroke-linejoin': 'round'})
  ],
  'wakeUpView.shore': [
    sky(DAY_SKY), circle(118, 26, 11, SUN), path('M30 22a6 6 0 0 1 11 -2a5 5 0 0 1 7 5a4 4 0 0 1 -2 8H32a6 6 0 0 1 -2 -11z', PAPER),
    rect(0, 44, 160, 30, SEA), path('M0 50q20 -4 40 0t40 0t40 0t40 0v5H0z', SEA_LIGHT, {opacity: 0.7}), path('M0 62q20 -4 40 0t40 0t40 0t40 0v4H0z', SEA_LIGHT, {opacity: 0.5}),
    path('M0 72q40 -8 80 -3t80 -5v36H0z', SAND), path('M0 70q30 -4 60 0t50 -2t50 0', 'none', {stroke: PAPER, 'stroke-width': 2, 'stroke-linecap': 'round'}),
    path('M96 44h18l-3 5h-12z', WOOD), line('M105 44V33', WOOD, 1.4), path('M105 33l8 9h-8z', PAPER),
    ...[[30, 88], [42, 84], [54, 90]].map(([x, y]) => circle(x, y, 1.6, SAND_DEEP)),
    ...person(118, 90, CORAL), ...person(127, 91, PAPER)
  ],
  'streetOrTrail.street': [
    sky(WARM_SKY),
    rect(0, 14, 50, 86, PAPER), rect(110, 10, 50, 90, PAPER), rect(52, 30, 56, 70, '#f3e3cf'),
    path('M0 44h52l-6 12H0z', CORAL), path('M160 40h-52l6 12h46z', LILAC), path('M56 52h48l-4 9H60z', SEA),
    rect(6, 60, 34, 26, DAY_SKY, {rx: 2}), rect(120, 56, 34, 30, DAY_SKY, {rx: 2}), rect(66, 64, 28, 22, DAY_SKY, {rx: 2}),
    ...[[12, 70, CORAL], [22, 70, SUN], [32, 70, LILAC], [126, 68, SUN], [137, 68, CORAL], [148, 68, GRASS_DEEP], [73, 73, LILAC], [86, 73, CORAL]].map(([x, y, fill]) => rect(x - 3, y, 7, 10, fill, {rx: 1.5})),
    ...litWindows([[10, 22], [28, 22], [122, 18], [140, 18], [70, 38], [86, 38]], DUSK),
    rect(0, 88, 160, 12, '#e2d3c0'),
    line('M0 12q40 14 80 4t80 6', WOOD, 0.8), ...[[20, 19, CORAL], [44, 21, SUN], [68, 18, LILAC], [92, 15, CORAL], [116, 15, SUN], [140, 17, LILAC]].map(([x, y, fill]) => path(`M${x - 3} ${y}h6l-3 6z`, fill)),
    ...person(54, 96, CORAL), ...person(63, 97, DUSK), path('M66 90h5v6h-5z', SUN)
  ],
  'streetOrTrail.trail': [
    sky('#dcebd9'),
    ...[[14, 8], [44, 14], [126, 10], [150, 16]].flatMap(([x, r]) => [rect(x - 3, 0, 6, 100, WOOD), circle(x, 12, 16 + r, GRASS_DEEP), circle(x - 10, 26, 12, GRASS), circle(x + 11, 28, 12, GRASS_DEEP)]),
    ...[[76, 0], [100, 4]].flatMap(([x]) => [rect(x - 2, 0, 4, 70, WOOD, {opacity: 0.6}), circle(x, 14, 15, GRASS, {opacity: 0.9})]),
    circle(88, 34, 12, SUN, {opacity: 0.35}),
    path('M0 76q80 -14 160 0v24H0z', GRASS), path('M62 100q8 -24 22 -34q6 -4 10 -4q-4 10 0 20t12 18z', SAND),
    ...[[26, 86], [40, 92], [124, 88], [140, 94], [112, 82]].map(([x, y]) => path(`M${x} ${y}q3 -8 0 -12q6 4 4 12z`, GRASS_DEEP)),
    ...person(82, 84, CORAL), ...person(91, 86, PAPER)
  ],
  'longDrive.yes': [
    sky(WARM_SKY), circle(120, 30, 13, SUN),
    path('M-10 66L30 40l30 20l40 -30l70 44v26H-10z', ROCK, {opacity: 0.85}),
    path('M-10 66q60 -14 100 -4t80 -10v48H-10z', GRASS), path('M90 100q20 -30 80 -34v34z', GRASS_DEEP),
    line('M-6 94q50 0 66 -14t10 -22t34 -12t60 -4', '#5e6c96', 10), line('M-6 94q50 0 66 -14t10 -22t34 -12t60 -4', PAPER, 1.2, {'stroke-dasharray': '5 6'}),
    path('M22 84l5 -9h18l7 9h5v8H18v-8z', CORAL), path('M29 83l3 -6h12l4.5 6z', DAY_SKY),
    circle(27, 92, 3.8, INK), circle(49, 92, 3.8, INK), circle(27, 92, 1.3, PAPER), circle(49, 92, 1.3, PAPER),
    rect(30, 71, 14, 3.5, WOOD, {rx: 1.5}), line('M104 62v-9', WOOD, 1.6), rect(99, 46, 10, 7, PAPER, {rx: 1})
  ],
  'longDrive.no': [
    sky(DAY_SKY), circle(128, 22, 9, SUN),
    path('M-10 70q50 -16 90 -6t90 -10v46H-10z', GRASS),
    path('M44 46l36 -22l36 22v38H44z', PAPER), path('M38 48l42 -26l42 26', 'none', {stroke: CORAL, 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round'}),
    rect(72, 62, 16, 22, DUSK, {rx: 2}), circle(84, 74, 1.2, LAMP), rect(52, 56, 12, 12, DAY_SKY, {rx: 1.5}), rect(96, 56, 12, 12, DAY_SKY, {rx: 1.5}),
    path('M60 100q10 -10 20 -16q10 6 20 16z', SAND),
    rect(18, 76, 14, 12, CORAL, {rx: 2}), line('M22 76v-4h6v4', WOOD, 1.6), rect(34, 79, 11, 9, LILAC, {rx: 2}), line('M37 79v-3h5v3', WOOD, 1.6),
    ...person(122, 90, CORAL), ...person(131, 91, DUSK), line('M124 80l5 -6M133 81l-4 -7', INK, 1.4)
  ],
  'famousOrHidden.famous': [
    sky(DAY_SKY), circle(134, 18, 9, SUN),
    path('M20 78V20q30 -14 60 -12t60 12v58z', ROCK), path('M56 78V10q12 -3 24 -2t24 3v67z', SEA_LIGHT),
    line('M64 14v60M74 10v66M86 10v66M96 14v60', PAPER, 2.4, {opacity: 0.85}), path('M44 78q36 -16 72 0v8H44z', PAPER, {opacity: 0.85}),
    path('M20 78q-14 -30 4 -56l6 8q-8 22 0 48zM140 78q14 -30 -4 -56l-6 8q8 22 0 48z', GRASS_DEEP),
    rect(0, 80, 160, 20, SAND), line('M0 80h160', WOOD, 2), ...[12, 36, 60, 84, 108, 132, 154].map(x => line(`M${x} 80v-7`, WOOD, 1.6)), line('M0 73h160', WOOD, 1.4),
    ...[[12, CORAL], [22, DUSK], [33, LILAC], [44, SUN], [55, GRASS_DEEP], [66, CORAL], [77, PAPER], [88, DUSK], [99, SUN], [110, LILAC], [121, CORAL], [132, GRASS_DEEP], [143, DUSK], [153, CORAL]].flatMap(([x, coat], index) => person(x, 95 + (index % 3) * 2, coat)),
    ...[[30, 76], [96, 75], [128, 77]].map(([x, y]) => rect(x, y, 5, 3.5, INK, {rx: 0.8}))
  ],
  'famousOrHidden.hidden': [
    sky(WARM_SKY), circle(30, 24, 10, SUN),
    path('M-10 72q40 -30 80 -16t100 -20v64H-10z', GRASS), path('M-10 84q60 -18 100 -6t80 -10v32H-10z', GRASS_DEEP),
    path('M100 44q16 -8 34 -2t36 -4v14q-30 4 -70 4z', SEA_LIGHT),
    line('M100 80V52', WOOD, 3.4), circle(100, 42, 17, GRASS_DEEP), circle(87, 50, 10, GRASS), circle(114, 50, 11, GRASS_DEEP),
    rect(112, 74, 26, 3.5, WOOD, {rx: 1.5}), line('M116 77v7M134 77v7', WOOD, 2), line('M112 68h26', WOOD, 2.4),
    ...person(121, 74, CORAL), ...person(130, 74, PAPER),
    path('M30 100q14 -14 36 -18t40 -8', 'none', {stroke: SAND, 'stroke-width': 5, 'stroke-linecap': 'round'}),
    ...[[20, 90, LILAC], [60, 94, PAPER], [150, 90, CORAL], [76, 78, LILAC]].map(([x, y, fill]) => circle(x, y, 2.2, fill))
  ]
};

export const hasScene = id => Object.hasOwn(SCENES, String(id));

export function sceneOf(id) {
  const shapes = hasScene(id) ? SCENES[id] : [];
  return svg('svg', {viewBox: '0 0 160 100', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true'}, shapes.map(([tag, attributes]) => svg(tag, attributes)));
}
