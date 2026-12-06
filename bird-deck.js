// One bluebird for the whole card (lab prototype, owner 3 Dec: "the bird should feel continuous"). A single bird lives
// above the card: it flies in after the film, and on every page turn it takes off from its perch and flies to the next
// page's perch while the page turns underneath.
// The rule (owner: "left to right was only good, reverse again is bad"): the bird always faces the way it flies, and it
// turns round only while sitting (a hop-turn), never in mid-air.
// Page 3 (once per opening): the bird keeps flying left from wherever it was, takes the pink flower off the top-left
// vine in passing, dives and lands on the flowers left of the ses, hops round, flies right over the ses shedding the
// petals onto the tray, and settles on the tray rim. Coming back to page 3 later it just flies to that rim.
// Everything runs on the Web Animations API, so tests can pause and seek it with document.getAnimations().
(() => {
  const stage = document.getElementById('stage');
  const leaves = [...document.querySelectorAll('#book .leaf')];
  const families = document.querySelector('.print-families');
  if (!stage || !leaves.length) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const WIDTH = 24.5;                    // bird box width, % of the card
  const BOX_RATIO = 121 / 98;            // bird box width / height
  const TOES = {x: 0.5477, y: 0.6726};   // toes in the bird box (real-bird.json)
  const FLIGHT_BILL = {x: 0.693, y: 0.104};
  const PERCHES = {                      // toes on a surface, % of the card; facing 1 = right, -1 = left
    1: {x: 86.5, y: 14.6, facing: 1},    // vine stem, top right of the names page
    2: {x: 78.5, y: 45.9, facing: -1},   // twig on the bougainvillea right of the venue, looking at the building
    3: {x: 74.5, y: 79.8, facing: 1},    // back rim of the ses tray, where the page-3 visit ends
    4: {x: 88.5, y: 76.9, facing: 1},    // stem of the right-hand spray on the RSVP page
  };
  const OFF_CARD = {entry: {x: -22, y: 4}, right: {x: 112, y: -14}};
  const LANDING = {touch: 170, settle: 270, perched: 390};
  const ART = 'assets/art/bluebird/';

  const bird = document.createElement('span');
  bird.className = 'deck-bird';
  bird.setAttribute('aria-hidden', 'true');
  bird.innerHTML = `<span class="deck-bird-body"><img src="${ART}env-bird.webp?v=bigbird-1" alt="" draggable="false"><span class="bird-flight"></span><span class="bird-land"></span><img class="deck-bird-bloom" src="${ART}vine-flower.webp?v=pluck-2" alt="" draggable="false"></span>`;
  stage.append(bird);
  const body = bird.firstElementChild;
  const [perchedArt, wings, landPoses, bloom] = body.children;

  const size = () => {
    const w = stage.clientWidth * WIDTH / 100;
    return {card: {w: stage.clientWidth, h: stage.clientHeight}, box: {w, h: w / BOX_RATIO}};
  };
  // translate of the bird box that puts its toes on a card point given in %
  const boxAt = point => {
    const {card, box} = size();
    return {x: point.x / 100 * card.w - TOES.x * box.w, y: point.y / 100 * card.h - TOES.y * box.h};
  };
  const toesOf = boxPx => {
    const {card, box} = size();
    return {x: (boxPx.x + TOES.x * box.w) / card.w * 100, y: (boxPx.y + TOES.y * box.h) / card.h * 100};
  };
  // the bill of the flight picture, in card %, from the toes
  const billOffset = () => {
    const {card, box} = size();
    return {x: (FLIGHT_BILL.x - TOES.x) * box.w / card.w * 100, y: (TOES.y - FLIGHT_BILL.y) * box.h / card.h * 100};
  };
  const now = {at: null, facing: 1, perch: null, visible: false};
  let running = [];

  const stopAll = () => { running.forEach(animation => animation.cancel()); running = []; };
  const play = (element, frames, options) => { const animation = element.animate(frames, {fill: 'forwards', ...options}); running.push(animation); return animation; };
  // picture swaps hold each keyframe's value until the next one (per-keyframe easing; an animation-wide step-end would
  // hold the first keyframe for the whole animation)
  const stepped = frames => frames.map(frame => ({...frame, easing: 'step-end'}));
  function currentBox() {
    const matrix = new DOMMatrix(getComputedStyle(bird).transform);
    return {x: matrix.m41, y: matrix.m42};
  }
  function showPerched(perch) {
    stopAll();
    const at = boxAt(perch);
    bird.style.transform = `translate(${at.x}px,${at.y}px)`;
    body.style.transform = `scaleX(${perch.facing})`;
    perchedArt.style.opacity = '1'; wings.style.opacity = '0'; landPoses.style.opacity = '0'; bloom.style.opacity = '0';
    bird.style.opacity = '1';
    Object.assign(now, {at, facing: perch.facing, perch, visible: true});
  }
  function hide() {
    stopAll();
    bird.style.opacity = '0';
    Object.assign(now, {perch: null, visible: false});
  }

  const cubic = (p0, p1, p2, p3, t) => {
    const u = 1 - t;
    return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
  };
  const bezier = (points, t) => ({x: cubic(...points.map(p => p.x), t), y: cubic(...points.map(p => p.y), t)});
  const lerp = (a, b, t) => ({x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t});
  const easeInOut = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const easeOut = t => 1 - (1 - t) * (1 - t);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  // One flight between perches: optional take-off (with a turn on the perch if the bird must face the other way), a
  // curved glide that only moves in the direction the bird faces, then flare, touchdown, settle and the perched picture.
  function fly(target, {fromPerch, offCardStart = null}) {
    const {box} = size();
    const start = offCardStart ? boxAt(offCardStart) : (now.visible ? currentBox() : boxAt(target));
    const end = boxAt(target);
    const dx = end.x - start.x, dy = end.y - start.y;
    const facing = Math.abs(dx) > box.w * 0.08 ? Math.sign(dx) : (fromPerch ? fromPerch.facing : now.facing);
    const distance = Math.hypot(dx, dy);
    const takeoff = fromPerch && !offCardStart ? (fromPerch.facing !== facing ? 160 : 140) : 0;
    const glide = Math.round(Math.min(1300, Math.max(650, 420 + distance * 1.6)));
    const flare = {x: end.x - facing * 0.22 * box.w, y: end.y - 0.34 * box.h};
    const lift = Math.min(box.h * 0.9, distance * 0.22);
    const c1 = {x: start.x + (flare.x - start.x) * 0.3, y: start.y - lift};
    const c2 = {x: flare.x - (flare.x - start.x) * 0.15, y: flare.y - lift * 0.35};
    const total = takeoff + glide + LANDING.perched;
    const at = ms => ms / total;

    stopAll();
    bird.style.opacity = '1';
    const path = [{offset: 0, transform: `translate(${start.x}px,${start.y}px)`}];
    if (takeoff) path.push({offset: at(takeoff * 0.5), transform: `translate(${start.x}px,${start.y - box.h * 0.06}px)`});
    const steps = 18;
    for (let i = 0; i <= steps; i += 1) {
      const k = easeInOut(i / steps);
      path.push({offset: at(takeoff + glide * i / steps), transform: `translate(${cubic(start.x, c1.x, c2.x, flare.x, k)}px,${cubic(start.y, c1.y, c2.y, flare.y, k)}px)`});
    }
    path.push({offset: at(takeoff + glide + LANDING.touch), transform: `translate(${end.x - facing * 0.05 * box.w}px,${end.y - 0.08 * box.h}px)`});
    path.push({offset: at(takeoff + glide + LANDING.settle), transform: `translate(${end.x}px,${end.y + 0.015 * box.h}px)`});
    path.push({offset: 1, transform: `translate(${end.x}px,${end.y}px)`});
    play(bird, path, {duration: total, easing: 'linear'});

    // body: facing (turn on the perch at the top of the hop), nose down while descending, level for landing
    const tilt = Math.max(-16, Math.min(16, Math.atan2(dy, Math.abs(dx) + 1) * 180 / Math.PI * 0.35));
    const startFacing = fromPerch ? fromPerch.facing : facing;
    play(body, [
      {offset: 0, transform: `rotate(0deg) scaleX(${startFacing})`},
      ...(takeoff ? [{offset: at(takeoff * 0.5), transform: `rotate(0deg) scaleX(${startFacing})`, easing: 'step-end'},
                     {offset: at(takeoff * 0.5 + 1), transform: `rotate(0deg) scaleX(${facing})`}] : []),
      {offset: at(takeoff + glide * 0.45), transform: `rotate(${(tilt * facing).toFixed(1)}deg) scaleX(${facing})`},
      {offset: at(takeoff + glide), transform: `rotate(${(-3 * facing)}deg) scaleX(${facing})`},
      {offset: 1, transform: `rotate(0deg) scaleX(${facing})`},
    ], {duration: total, easing: 'linear'});

    const flying = at(takeoff), flaring = at(takeoff + glide);
    play(perchedArt, stepped([{offset: 0, opacity: fromPerch && !offCardStart ? 1 : 0}, {offset: flying, opacity: 0}, {offset: at(takeoff + glide + LANDING.perched) - 0.0001, opacity: 0}, {offset: 1, opacity: 1}]), {duration: total});
    play(wings, stepped([{offset: 0, opacity: takeoff ? 0 : 1}, {offset: flying, opacity: 1}, {offset: flaring, opacity: 0}, {offset: 1, opacity: 0}]), {duration: total});
    play(landPoses, stepped([{offset: 0, opacity: 0, backgroundPosition: '0 0'}, {offset: flaring, opacity: 1, backgroundPosition: '0 0'},
      {offset: at(takeoff + glide + LANDING.touch), opacity: 1, backgroundPosition: '50% 0'},
      {offset: at(takeoff + glide + LANDING.settle), opacity: 1, backgroundPosition: '100% 0'},
      {offset: at(takeoff + glide + LANDING.perched), opacity: 0, backgroundPosition: '100% 0'}, {offset: 1, opacity: 0, backgroundPosition: '100% 0'}]),
    {duration: total});
    play(bloom, [{opacity: 0}, {opacity: 0}], {duration: total});
    running[0].finished.then(() => {
      if (target.facing !== facing) turnOnPerch(target);
      else showPerched(target);
    }, () => {});
    Object.assign(now, {facing, perch: target, visible: true});
  }

  function turnOnPerch(perch) {
    showPerched({...perch, facing: -perch.facing});
    const at = boxAt(perch);
    play(bird, [{transform: `translate(${at.x}px,${at.y}px)`}, {transform: `translate(${at.x}px,${at.y - size().box.h * 0.05}px)`, offset: 0.5}, {transform: `translate(${at.x}px,${at.y}px)`}], {duration: 160, easing: 'ease-out'});
    play(body, [{transform: `scaleX(${-perch.facing})`}, {transform: `scaleX(${-perch.facing})`, offset: 0.5, easing: 'step-end'}, {transform: `scaleX(${perch.facing})`, offset: 0.51}, {transform: `scaleX(${perch.facing})`}], {duration: 160});
    running[running.length - 1].finished.then(() => showPerched(perch), () => {});
  }

  // ---------- page 3: the flower visit ----------
  // The bird comes in from the left at the height of "Blessings", rises to the pink bougainvillea top right, takes its
  // left-most bloom, and dives down to the flowers at the left of the ses. The larger top-left flower is decoration only.
  const BLOOM = {left: 77.885, top: 6.512, width: 6.19, height: 4.872};   // make_vine_pluck.py vine-pluck.json "bloom"
  const BLOOM_GRIP = {x: 0.70, y: 0.42};                                  // where the bill closes, fraction of the bloom
  const FLOWER_GRIP = {x: BLOOM.left + BLOOM_GRIP.x * BLOOM.width, y: BLOOM.top + BLOOM_GRIP.y * BLOOM.height};
  const CARRIED_CENTRE = {x: (0.5 - (1 - BLOOM_GRIP.x)) * BLOOM.width, y: (0.5 - BLOOM_GRIP.y) * BLOOM.height};
  const ENTRY = {x: -16, y: 24.5};                  // toes off the left edge, level with "Blessings"
  const TWIG = {x: 90.6, y: 12.4};                  // stem right of the bloom where the bird lands and turns round
  const SPRAY = {x: 15.0, y: 76.0};                 // the flowers left of the ses, where the bird turns round
  const DRIFT = {from: 31, to: 63, y: 64, slope: 0.04};
  const PETALS = [   // sprite, width % of the card, landing on the tray (card %), in shedding order (left to right)
    ['throw-bract-front', 2.4, 34, 84], ['throw-pair-front', 3.2, 38, 87], ['throw-bract-curled', 2.3, 42, 83.5],
    ['throw-pair-back', 3.3, 46, 86.5], ['throw-bract-front', 2.6, 50, 84.5], ['throw-pair-front', 3.0, 54, 88],
    ['throw-bract-curled', 2.4, 57, 83.5], ['throw-bract-front', 2.3, 61, 86], ['throw-pair-back', 3.1, 64, 84],
    ['throw-bract-curled', 2.5, 68, 87.5], ['throw-pair-front', 2.9, 71, 83], ['throw-bract-front', 2.4, 66, 81.5],
  ];
  const SHED = {after: 120, every: 75, fall: 720};
  let petals = [], pageAnimations = [], visit = null, visited3 = false, bloomGaps = [];
  if (families) {
    const frame = families.querySelector('.print-frame');
    const vineBloom = document.createElement('span');
    vineBloom.className = 'vine-bloom-left';
    vineBloom.innerHTML = `<img src="${ART}vine-flower-left.webp?v=left-1" alt="" draggable="false">`;
    frame.after(vineBloom);
    for (const name of ['groom', 'bride']) {
      const gap = document.createElement('img');
      gap.className = `vine-gap-left vine-gap-left--${name}`;
      gap.src = `${ART}vine-gap-left${name === 'groom' ? '-groom' : ''}.webp?v=left-1`;
      gap.alt = ''; gap.draggable = false;
      frame.after(gap);
      const bloomGap = document.createElement('img');
      bloomGap.className = `vine-gap-right vine-gap-right--${name}`;
      bloomGap.src = `${ART}vine-gap${name === 'groom' ? '-groom' : ''}.webp?v=pluck-2`;
      bloomGap.alt = ''; bloomGap.draggable = false;
      frame.after(bloomGap);
      bloomGaps.push(bloomGap);
    }
  }
  const showBloomGap = shown => bloomGaps.forEach(gap => { gap.style.opacity = shown ? '1' : '0'; });

  // how much of the bird shows: it fades out beyond the card's sides, so a turn made off the card is never seen
  const shownAt = toes => clamp(1 - Math.max(-2 - toes.x, toes.x - 102, 0) / 10, 0, 1);

  // The whole visit as a function of time: where the toes are, which way it faces, which picture shows.
  function planVisit(start) {
    const bill = billOffset();
    const pluck = {x: FLOWER_GRIP.x + bill.x, y: FLOWER_GRIP.y + bill.y};   // toes while the bill is on the bloom, facing left
    const segments = [];
    let t = 0;
    const add = (duration, state) => { segments.push({from: t, to: t + duration, state}); t += duration; };
    const hop = (toes, from, to, lift = 0.9) => k => ({toes: {x: toes.x, y: toes.y - lift * Math.sin(k * Math.PI)}, facing: from === to ? to : (k < 0.5 ? from : to), pose: 'perched', nose: 0});
    const wingFrame = {pose: 'flight'};
    const land = (from, perch, facing, extra = {}) => k => {
      const ms = k * 350;
      if (ms < 150) return {toes: lerp(from, {x: perch.x - facing * 0.4, y: perch.y - 0.9}, ms / 150), facing, pose: 'land', frame: 0, nose: 0, ...extra};
      if (ms < 250) return {toes: {x: perch.x, y: perch.y + 0.25}, facing, pose: 'land', frame: 1, nose: 0, ...extra};
      return {toes: perch, facing, pose: 'land', frame: 2, nose: 0, ...extra};
    };

    if (!start.offCard) {
      // leave the card the way it is facing; it comes back in from the left once it is out of sight
      if (start.perched) add(140, hop(start.toes, start.facing, start.facing));
      const exit = start.facing === 1 ? {x: 116, y: start.toes.y - 10} : {x: ENTRY.x, y: Math.min(start.toes.y - 10, 30)};
      const away = [start.toes, {x: lerp(start.toes, exit, 0.35).x, y: start.toes.y - 6}, {x: lerp(start.toes, exit, 0.7).x, y: exit.y - 2}, exit];
      add(clamp(Math.abs(exit.x - start.toes.x) * 9, 450, 950), k => ({...wingFrame, toes: bezier(away, easeInOut(k)), facing: start.facing, nose: -8 * Math.sin(k * Math.PI)}));
      add(220, () => ({...wingFrame, toes: ENTRY, facing: 1, nose: 0, hidden: true}));
    }
    const approach = {x: TWIG.x - 2.6, y: TWIG.y - 1.6};
    const rise = [ENTRY, {x: 24, y: ENTRY.y}, {x: 56, y: 19}, approach];
    add(1500, k => ({...wingFrame, toes: bezier(rise, easeInOut(k)), facing: 1, nose: -7 * Math.sin(k * Math.PI)}));
    add(350, land(approach, TWIG, 1));
    add(300, () => ({toes: TWIG, facing: 1, pose: 'perched', nose: 0}));
    add(160, hop(TWIG, 1, -1));
    add(240, () => ({toes: TWIG, facing: -1, pose: 'perched', nose: 0}));
    const reach = [TWIG, {x: TWIG.x - 1, y: TWIG.y - 1.4}, {x: pluck.x + 1.4, y: pluck.y - 1}, pluck];
    add(360, k => ({...wingFrame, toes: bezier(reach, easeInOut(k)), facing: -1, nose: 0}));
    const hoverStart = t;
    add(700, k => {
      const ms = k * 700;
      let tug = 0;
      for (const tugAt of [200, 400]) if (ms >= tugAt && ms < tugAt + 140) tug = Math.sin((ms - tugAt) / 140 * Math.PI);
      return {...wingFrame, toes: {x: pluck.x + 0.7 * tug, y: pluck.y + 0.35 * Math.sin(ms / 90)}, facing: -1, nose: tug ? 4 : 0, bloom: ms >= 500};
    });
    const detach = hoverStart + 500;
    const dive = [pluck, {x: 66, y: 30}, {x: SPRAY.x + 11, y: 56}, {x: SPRAY.x + 0.9, y: 68.5}];
    add(1150, k => {
      const e = easeInOut(k);
      return {...wingFrame, toes: bezier(dive, e), facing: -1, nose: 24 * Math.sin(Math.min(1, e * 1.3) * Math.PI) * (1 - e * 0.6), bloom: true};
    });
    add(350, land(dive[3], SPRAY, -1, {bloom: true}));
    add(400, () => ({toes: SPRAY, facing: -1, pose: 'perched', nose: 0, bloom: true}));
    add(160, k => ({...hop(SPRAY, -1, 1)(k), bloom: true}));
    add(290, () => ({toes: SPRAY, facing: 1, pose: 'perched', nose: 0, bloom: true}));
    add(120, k => ({...hop(SPRAY, 1, 1)(k), bloom: true}));
    const driftAt = x => ({x, y: DRIFT.y + (x - DRIFT.from) * DRIFT.slope});
    const lift = [SPRAY, {x: 21, y: 66}, {x: 26, y: DRIFT.y}, driftAt(DRIFT.from)];
    add(480, k => ({...wingFrame, toes: bezier(lift, easeInOut(k)), facing: 1, nose: -8 * Math.sin(k * Math.PI), bloom: true}));
    const driftStart = t, driftLength = 1050;
    const lastRelease = SHED.after + (PETALS.length - 1) * SHED.every;
    // owner 4 Dec: the flower shakes while it sprinkles. It swings in the bill every two petals, each petal comes loose
    // at the fastest point of a swing, the head flicks with it, and the flower shrinks as it empties.
    add(driftLength, k => {
      const ms = k * driftLength;
      const swing = Math.PI * (ms - SHED.after) / SHED.every;
      const shaking = clamp(ms / SHED.after, 0, 1);
      const emptied = clamp((ms - SHED.after) / (lastRelease - SHED.after), 0, 1);
      return {...wingFrame, toes: driftAt(DRIFT.from + (DRIFT.to - DRIFT.from) * k), facing: 1,
        nose: 3.5 * shaking * Math.sin(swing + 0.5), bloom: ms < lastRelease,
        shake: shaking * (18 * Math.sin(swing) + 4 * Math.sin(2.3 * swing)), bloomScale: 1 - 0.45 * emptied};
    });
    const glide = [driftAt(DRIFT.to), {x: 67, y: 66}, {x: 71.5, y: 72}, {x: 73.2, y: 76.8}];
    add(450, k => ({...wingFrame, toes: bezier(glide, easeInOut(k)), facing: 1, nose: 12 * Math.sin(k * Math.PI)}));
    add(350, land(glide[3], PERCHES[3], 1));
    add(1, () => ({toes: PERCHES[3], facing: 1, pose: 'perched', nose: 0}));
    const total = t;
    const stateAt = ms => {
      const segment = segments.find(s => ms < s.to) || segments[segments.length - 1];
      const state = {bloom: false, frame: 0, shake: 0, bloomScale: 1, hidden: false,
        ...segment.state(clamp((ms - segment.from) / (segment.to - segment.from), 0, 1))};
      return {...state, shown: state.hidden ? 0 : shownAt(state.toes), plucked: ms >= detach};
    };
    const releases = PETALS.map((_, i) => {
      const ms = driftStart + SHED.after + i * SHED.every;
      const {toes, bloomScale} = stateAt(ms);
      return {ms, from: {x: toes.x + bill.x + CARRIED_CENTRE.x * bloomScale, y: toes.y - bill.y + CARRIED_CENTRE.y * bloomScale}};
    });
    return {total, stateAt, detach, releases};
  }

  function petalFrames(index, release) {
    const [, , x, y] = PETALS[index];
    const spin = (index % 2 ? 1 : -1) * 220, rest = (index * 47) % 120 - 60;
    const frames = [];
    for (let i = 0; i <= 24; i += 1) {
      const k = i / 24;
      const left = release.from.x + (x - release.from.x) * easeOut(k) + 0.8 * Math.sin(k * 7 + index) * (1 - k);
      const top = release.from.y + (y - release.from.y) * Math.pow(k, 1.6);
      const squash = 1 - 0.18 * Math.max(0, (k - 0.85) / 0.15);
      frames.push({offset: k, left: `${left.toFixed(3)}%`, top: `${top.toFixed(3)}%`, opacity: 1,
        transform: `scale(1,${squash.toFixed(3)}) rotate(${(rest + (1 - k) * spin).toFixed(1)}deg)`});
    }
    return frames;
  }
  function makePetals() {
    if (petals.length || !families) return;
    petals = PETALS.map(([sprite, width], i) => {
      const img = document.createElement('img');
      img.className = 'deck-petal';
      img.src = `${ART}${sprite}.webp?v=throw-1`;
      img.alt = ''; img.draggable = false;
      img.style.width = `${width}%`;
      families.append(img);
      return img;
    });
  }
  function page3Finished() {
    pageAnimations.forEach(animation => animation.cancel());
    pageAnimations = [];
    showBloomGap(true);
    makePetals();
    petals.forEach((petal, i) => {
      const last = petalFrames(i, {from: {x: PETALS[i][2], y: PETALS[i][3]}}).at(-1);
      Object.assign(petal.style, {left: last.left, top: last.top, transform: last.transform, opacity: '1'});
    });
    visited3 = true;
  }
  function page3Reset() {
    pageAnimations.forEach(animation => animation.cancel());
    pageAnimations = [];
    showBloomGap(false);
    petals.forEach(petal => petal.remove());
    petals = [];
    visited3 = false;
  }

  function startVisit() {
    let start;
    if (now.visible && now.perch && !running.length) start = {toes: {x: now.perch.x, y: now.perch.y}, facing: now.perch.facing, perched: true};
    else if (now.visible) start = {toes: toesOf(currentBox()), facing: now.facing, perched: false};
    else start = {toes: ENTRY, facing: 1, perched: false, offCard: true};
    stopAll();
    const plan = planVisit(start);
    const frames = {bird: [], shown: [], body: [], perched: [], wings: [], land: [], bloom: [], bloomSwing: [], gap: []};
    const step = 1000 / 60;
    const samples = Math.ceil(plan.total / step);
    for (let i = 0; i <= samples; i += 1) {
      const ms = Math.min(i * step, plan.total);
      const s = plan.stateAt(ms);
      const offset = ms / plan.total;
      const box = boxAt(s.toes);
      frames.bird.push({offset, transform: `translate(${box.x.toFixed(2)}px,${box.y.toFixed(2)}px)`});
      frames.shown.push({offset, opacity: s.shown.toFixed(3)});
      frames.body.push({offset, transform: `rotate(${(s.nose * s.facing).toFixed(2)}deg) scaleX(${s.facing})`});
      frames.perched.push({offset, opacity: s.pose === 'perched' ? 1 : 0});
      frames.wings.push({offset, opacity: s.pose === 'flight' ? 1 : 0});
      frames.land.push({offset, opacity: s.pose === 'land' ? 1 : 0, backgroundPosition: `${s.frame * 50}% 0`});
      frames.bloom.push({offset, opacity: s.bloom ? 1 : 0});
      frames.bloomSwing.push({offset, transform: `rotate(${s.shake.toFixed(2)}deg) scale(${(-s.bloomScale).toFixed(3)},${s.bloomScale.toFixed(3)})`});
      frames.gap.push({offset, opacity: s.plucked ? 1 : 0});
    }
    frames.bird.at(-1).offset = 1;
    Object.values(frames).forEach(list => { list.at(-1).offset = 1; });
    bird.style.opacity = '1';
    const options = {duration: plan.total, easing: 'linear'};
    play(bird, frames.bird, options);
    play(bird, frames.shown, options);
    play(body, frames.body, options);
    for (const [element, list] of [[perchedArt, frames.perched], [wings, frames.wings], [landPoses, frames.land], [bloom, frames.bloom]]) {
      play(element, stepped(list), {duration: plan.total});
    }
    play(bloom, frames.bloomSwing, options);
    bloomGaps.forEach(gap => pageAnimations.push(gap.animate(stepped(frames.gap), {duration: plan.total, fill: 'forwards'})));
    makePetals();
    petals.forEach((petal, i) => pageAnimations.push(petal.animate(petalFrames(i, plan.releases[i]), {duration: SHED.fall, delay: plan.releases[i].ms, fill: 'forwards', easing: 'linear'})));
    visit = {plan, startedAt: running[0]};
    Object.assign(now, {facing: 1, perch: null, visible: true});
    running[0].finished.then(() => {
      visit = null;
      page3Finished();
      showPerched(PERCHES[3]);
    }, () => {});
  }
  // leaving page 3 in the middle of the visit: the page keeps its finished look, the bird flies on from where it is
  function cutVisit() {
    if (!visit) return;
    const elapsed = Number(visit.startedAt.currentTime) || 0;
    const s = visit.plan.stateAt(elapsed);
    const sitting = s.pose !== 'flight';
    const box = currentBox();
    const pluckedAlready = elapsed >= visit.plan.detach;
    visit = null;
    stopAll();
    bird.style.transform = `translate(${box.x}px,${box.y}px)`;
    body.style.transform = `scaleX(${s.facing})`;
    perchedArt.style.opacity = sitting ? '1' : '0'; wings.style.opacity = sitting ? '0' : '1';
    landPoses.style.opacity = '0'; bloom.style.opacity = '0';
    // left before the flower came off: the visit plays again next time; after that the page keeps its finished look
    if (pluckedAlready) page3Finished();
    else page3Reset();
    Object.assign(now, {facing: s.facing, perch: sitting ? {...toesOf(box), facing: s.facing} : null, visible: true});
  }

  // ---------- following the card ----------
  const activePage = () => leaves.findIndex(leaf => leaf.getAttribute('aria-hidden') === 'false') + 1;
  const cardShowing = () => !document.body.classList.contains('is-sealed') && !document.body.classList.contains('is-playing-story') && !stage.inert;
  let shownPage = null;
  let settleTimer = null;
  function arrive(page) {
    const perch = PERCHES[page];
    if (page === 3 && !visited3) { startVisit(); return; }
    if (!now.visible) { fly(perch, {offCardStart: OFF_CARD.entry}); return; }
    fly(perch, {fromPerch: running.length ? null : now.perch});
  }
  function follow() {
    if (!cardShowing()) {
      clearTimeout(settleTimer);
      if (visit) { visit = null; }
      if (now.visible) hide();
      page3Reset();
      shownPage = null;
      return;
    }
    const page = activePage();
    if (page === shownPage) return;
    clearTimeout(settleTimer);
    const previous = shownPage;
    shownPage = page;
    if (previous === 3) cutVisit();
    if (reducedMotion.matches) {
      if (page === 3) page3Finished();
      showPerched(PERCHES[page]);
      return;
    }
    if (previous === null) {
      // the card has just appeared (after the film or a skip): wait until it has settled, then fly in
      settleTimer = setTimeout(() => {
        if (!cardShowing() || activePage() !== page) return;
        if (page === 3 && !visited3) startVisit();
        else fly(PERCHES[page], {offCardStart: OFF_CARD.entry});
      }, 500);
      return;
    }
    arrive(page);
  }
  new MutationObserver(follow).observe(document.body, {attributes: true, attributeFilter: ['class']});
  leaves.forEach(leaf => new MutationObserver(follow).observe(leaf, {attributes: true, attributeFilter: ['aria-hidden']}));
  new MutationObserver(follow).observe(stage, {attributes: true, attributeFilter: ['inert']});
  // the flights are laid out in pixels, so when the card changes size (a phone turned round) the bird goes straight to
  // where it was heading; resize events that leave the card as it was (a phone's toolbar sliding) change nothing
  let laidOutAs = `${stage.clientWidth}x${stage.clientHeight}`;
  addEventListener('resize', () => {
    const cardSize = `${stage.clientWidth}x${stage.clientHeight}`;
    if (cardSize === laidOutAs) return;
    laidOutAs = cardSize;
    if (visit) { visit = null; page3Finished(); showPerched(PERCHES[3]); }
    else if (now.visible && now.perch) showPerched(now.perch);
  });
  window.deckBird = {fly, showPerched, hide, startVisit, PERCHES, get visited3() { return visited3; }, get busy() { return Boolean(visit) || running.length > 0; }};
  follow();
})();
