(() => {
  'use strict';

  // ---- RSVP delivery. Leave both empty to let guests share or copy their reply. ----
  const RSVP_ENDPOINT = 'https://script.google.com/macros/s/AKfycbx5wDx7YdOppY3Gvi889cd7B_p0Tp92mL9dNrcZdL7mMcj45d-1HVge4kfhe-DEG-tw2A/exec';   // the Google Apps Script web app URL from ../rsvp-sheet (ends in /exec)
  const RSVP_WHATSAPP = '';   // e.g. '919876543210' (country code, digits only)
  const COUPLE = 'Rukhshana & Ruzbeh';

  const $ = id => document.getElementById(id);
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const clamp = (value, lo, hi) => Math.max(lo, Math.min(hi, value));
  const animate = (element, keyframes, options) => element.animate(keyframes, {fill: 'forwards', ...options});
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const body = document.body;
  // Show the envelope (and the tap hint) only once its art has arrived, so a slow phone never shows a hint with no envelope.
  const coverArt = [...document.querySelectorAll('#cover-card img:not(.env-letter)')].map(image => image.currentSrc || image.src)
    .concat([...document.querySelectorAll('.env-front, .flap-face--front')].map(layer => (getComputedStyle(layer).backgroundImage.match(/url\("?(.*?)"?\)/) || [])[1]).filter(Boolean));
  const coverLoaded = coverArt.map(source => new Promise(resolve => { const probe = new Image(); probe.onload = probe.onerror = resolve; probe.src = source; }));
  Promise.race([Promise.all(coverLoaded), new Promise(resolve => setTimeout(resolve, 8000))]).then(() => {
    body.classList.add('cover-ready');
    const loader = document.getElementById('card-loader');
    if (loader) { loader.classList.add('is-loaded'); setTimeout(() => loader.remove(), 1000); }
    const film = document.getElementById('env-film');
    if (film && !reducedMotion.matches) { film.preload = 'auto'; film.load(); }
  });
  const sealed = $('sealed');
  const envelope = $('envelope');
  const envWrap = $('env-wrap');
  const stage = $('stage');
  stage.inert = true;
  const filmScreen = $('film-screen');
  const storyVideo = $('story-video');
  const storySource = $('story-source');
  const score = $('score');
  const live = $('live');

  let state = 'sealed';

  let surpriseTimer = 0;
  let guestDanceAnimations = [];
  function clearCardSurprise() {
    clearTimeout(surpriseTimer);
    guestDanceAnimations.forEach(animation => animation.cancel());
    guestDanceAnimations = [];
    $('card-surprise').hidden = true;
    $('party-reaction').hidden = true;
    $('card-sparkles').replaceChildren();
  }
  function celebrateCard(message, {dance = false, persistent = false} = {}) {
    clearCardSurprise();
    const reaction = persistent ? $('party-reaction') : $('card-surprise');
    reaction.textContent = message;
    reaction.hidden = false;
    if (!reducedMotion.matches) {
      for (let i = 0; i < 14; i++) {
        const sparkle = document.createElement('span');
        sparkle.textContent = i % 3 ? '✦' : '♡';
        const angle = i * 2 * Math.PI / 14;
        sparkle.style.setProperty('--dx', `${Math.cos(angle) * stage.clientWidth * .4}px`);
        sparkle.style.setProperty('--dy', `${Math.sin(angle) * stage.clientHeight * .36}px`);
        sparkle.style.setProperty('--spin', `${i % 2 ? 90 : -90}deg`);
        sparkle.style.animationDelay = `${i % 4 * 45}ms`;
        $('card-sparkles').append(sparkle);
      }
      if (dance) {
        guestDanceAnimations = [...document.querySelectorAll('.seat-pip')].map((person, index) => person.animate([
          {transform: 'translateY(0) rotate(-12deg)'},
          {transform: 'translateY(-7px) rotate(12deg)', offset: .5},
          {transform: 'translateY(0) rotate(-12deg)'}
        ], {duration: 420, iterations: 6, delay: index % 3 * 70, easing: 'ease-in-out'}));
      }
    }
    surpriseTimer = setTimeout(() => {
      if (persistent) {
        guestDanceAnimations.forEach(animation => animation.cancel());
        guestDanceAnimations = [];
        $('card-sparkles').replaceChildren();
      } else clearCardSurprise();
    }, 3200);
  }
  document.querySelectorAll('.card-luck').forEach(button => {
    button.addEventListener('click', () => celebrateCard('A little luck. A lot of love.'));
  });


  // ---------- guest ----------
  const cleanName = value => String(value || '').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 360);
  const NAME_JOINING_WORDS = /^(and|of|with)$/i;
  const capitalizeLowercaseName = name => /\p{Lu}/u.test(name) ? name
    : name.replace(/[^\s&;-]+/g, (word, offset) => offset && NAME_JOINING_WORDS.test(word) ? word : word[0].toUpperCase() + word.slice(1));
  const guestName = value => capitalizeLowercaseName(cleanName(value));
  const params = new URLSearchParams(location.search);
  const decodedListLabel = code => {
    try { return new TextDecoder('utf-8', {fatal: true}).decode(Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))); }
    catch (error) { return ''; }
  };
  const linkedGuest = guestName(params.get('guest') || params.get('g') || params.get('to'));
  const listLabel = guestName(decodedListLabel(params.get('k') || ''));
  const guest = linkedGuest && listLabel ? `${linkedGuest} (${listLabel})` : linkedGuest;
  const invitees = params.getAll('guest').length > 1 ? params.getAll('guest').map(guestName).filter(Boolean) : guest.split(/\s*(?:;|\n)\s*/).filter(Boolean);
  const withoutListLabel = name => name.replace(/\s*\([^()]*\)$/, '') || name;
  const shownGuest = withoutListLabel(guest);
  if (guest) {
    $('env-for').hidden = false;
    $('env-name').textContent = shownGuest;
    $('env-name').classList.add('is-guest');
    $('env-name').classList.toggle('is-long', shownGuest.length > 18);
    $('p-guest').replaceChildren(...invitees.map(name => { const line = document.createElement('span'); line.textContent = withoutListLabel(name); return line; }));
    $('p-guest').classList.add('is-named');
    $('p-guest').classList.toggle('is-long', shownGuest.length > 18);
    document.title = `For ${shownGuest} · ${document.title}`;
    envelope.setAttribute('aria-label', `Open the invitation for ${shownGuest}`);
    $('rsvp-name').value = shownGuest.slice(0, 100);
    if (invitees.length > 1) $('env-name').textContent = invitees.join(', ');
    const envelopeNames = $('env-name').textContent;
    $('env-name').classList.toggle('is-long', envelopeNames.length > 18);
    envelope.classList.toggle('has-many-invitees', envelopeNames.length > 80);
  }

  const family = (params.get('family') || params.get('side') || '').trim().toLowerCase();
  const host = family === 'ruzbeh' || family === 'groom' ? 'ruzbeh'
    : family === 'rukhshana' || family === 'bride' ? 'rukhshana' : null;
  const noFlowers = document.createElement('p');
  noFlowers.className = 'print-no-flowers';
  noFlowers.textContent = 'No flowers please';
  document.querySelector('.print-rsvp-nudge').after(noFlowers);
  const rsvpNoFlowers = () => {
    const line = document.createElement('p');
    line.className = 'rs-no-flowers';
    line.textContent = noFlowers.textContent;
    return line;
  };
  document.querySelector('.rs-step[data-step="3"]').append(rsvpNoFlowers());
  document.getElementById('rsvp-done-text').after(rsvpNoFlowers());
  // Ruzbeh's links use his family's invitation; bride and unassigned links retain the original.
  if (host === 'ruzbeh') {
    const sealedNames = document.querySelector('.sealed-names');
    const [sealedBride, sealedAnd, sealedGroom] = sealedNames.children;
    sealedNames.replaceChildren(sealedGroom, sealedAnd, sealedBride);
    sealedNames.setAttribute('aria-label', 'Ruzbeh and Rukhshana');
    if (!guest) $('env-name').textContent = 'Ruzbeh & Rukhshana';
    $('env-letter').dataset.src = 'assets/art/bluebird/card-1-groom.webp?v=groom-1';
    document.querySelector('.rs-masthead span').textContent = 'Ruzbeh & Rukhshana';
    document.querySelector('.rsvp-signoff').textContent = 'With love, Ruzbeh & Rukhshana';
    document.title = document.title.replace('Rukhshana & Ruzbeh', 'Ruzbeh & Rukhshana');
    const invitation = document.querySelector('.print-invitation');
    invitation.classList.add('print-invitation--groom');
    const intro = invitation.querySelector('.print-intro');
    intro.querySelector('.print-host-names').textContent = 'Aban and Soli Irani';
    intro.lastChild.textContent = 'of their son';
    const groomName = invitation.querySelector('.print-name--groom');
    const brideName = invitation.querySelector('.print-name--bride');
    const and = invitation.querySelector('.print-and');
    invitation.insertBefore(groomName, and);
    invitation.insertBefore(brideName, and.nextSibling);
    invitation.querySelector('.print-parent-label').textContent = 'daughter of';
    invitation.querySelector('.print-parent-names').textContent = 'Naazlina and Zarir Patwa';
    const familyPortraits = {
      'Zenia Irani': 'zenia-cameo.webp',
      'Hanoz Daruwala & Monaz Khambatta': 'hanoz-cameo.webp'
    };
    const replacePeople = (selector, names) => {
      document.querySelector(selector).replaceChildren(...names.map(name => {
        const person = document.createElement('li');
        person.className = 'person';
        person.textContent = name;
        if (familyPortraits[name]) {
          const portrait = document.createElement('img');
          portrait.src = `assets/family/${familyPortraits[name]}`;
          portrait.alt = '';
          portrait.className = 'family-cameo';
          person.classList.add('person--cameo');
          person.prepend(portrait);
        }
        return person;
      }));
    };
    replacePeople('.print-people--blessings', [
      'Rustom & Soultoon Irani', 'Perin & Minoo Pithawala',
      'Dosabai & Dhunjisha Pagdhiwala', 'Katy & Polly Daruwala'
    ]);
    replacePeople('.print-people--compliments', [
      'Aban & Soli Irani', 'Zenia Irani', 'Hanoz Daruwala & Monaz Khambatta',
      'Farida & Pervez', 'Pericher & Viraf', 'Mahiyar, Rohinton & Maharukh'
    ]);
    const groomFamilies = document.querySelector('.print-families');
    groomFamilies.classList.add('print-families--groom');
    const groomFrame = groomFamilies.querySelector('.print-frame');
    groomFrame.dataset.src = groomFrame.dataset.groomSrc || 'assets/art/frame-unified-3-groom.svg?v=1';
    // The printed PDF carries the Patwa hosting wording.
    document.querySelector('.original-invitation').remove();
  }

  const parentPresentations = {
    ruzbeh: {
      name: 'Ruzbeh',
      poster: 'assets/guides/parents-approach-poster.png',
      video: 'assets/guides/parents-approach-v1.mp4',
      still: 'assets/guides/parents-presenting-v1.png',
      bounds: [.14, .449, .738, .247]
    },
    rukhshana: {
      name: 'Rukhshana',
      poster: 'assets/guides/rukhshana-parents-approach-poster.png',
      video: 'assets/guides/rukhshana-parents-approach-v1.mp4',
      still: 'assets/guides/rukhshana-parents-approach-poster.png',
      bounds: [.085, .412, .855, .31]
    }
  };
  const parentPresentation = document.body.dataset.handover === 'off' ? null : parentPresentations[host];
  const parentsPresenting = Boolean(parentPresentation);
  body.classList.toggle('has-presenting-parents', parentsPresenting);
  const parentsStill = $('presenting-parents');
  parentsStill.hidden = !parentsPresenting;
  if (parentPresentation) {
    parentsStill.src = parentPresentation.still;
    parentsStill.alt = `${parentPresentation.name}’s parents warmly presenting your invitation`;
    parentsStill.classList.toggle('is-portrait', host === 'rukhshana');
    const video = $('parents-delivery');
    video.poster = parentPresentation.poster;
    video.setAttribute('aria-label', `${parentPresentation.name}’s parents approach and hand you the invitation`);
    video.querySelector('source').src = parentPresentation.video;
    video.load();
  }

  // ---------- who opened the card, for the couple's dashboard ----------
  const CARD_HOSTS = ['twors.one', 'ruzbeh.github.io'];
  // Previews, automated browsers and phones that have opened the couple's dashboard are never counted.
  const storedValue = name => { try { return localStorage.getItem(name); } catch (error) { return null; } };
  const viewsCounted = Boolean(RSVP_ENDPOINT) && (storedValue('wedding-card:count-views') === 'yes'
    || (CARD_HOSTS.includes(location.hostname) && !navigator.webdriver && !storedValue('wedding-dashboard:key')));
  const FILM_PROGRESS = ['', 'started', 'skipped', 'watched'];
  const STEPS_SENT_AT_ONCE = ['calendar', 'map', 'replied'];
  const cardVisit = {
    action: 'seen',
    visit: window.crypto && crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`,
    guest,
    side: host || '',
    device: deviceKind(),
    envelope: false,
    film: '',
    pages: [],
    calendar: false,
    map: false,
    replied: false
  };
  let lastVisitSent = '';
  let visitSendTimer = 0;

  function deviceKind() {
    const agent = navigator.userAgent || '';
    if (/iPhone|iPod/.test(agent)) return 'iPhone';
    if (/iPad/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1)) return 'iPad';
    if (/Android/.test(agent)) return 'Android';
    if (/Macintosh|Mac OS X/.test(agent)) return 'Mac';
    if (/Windows/.test(agent)) return 'Windows';
    return 'Other';
  }

  // keepalive lets the last update finish after the guest leaves. sendBeacon would also do that, but it carries Google
  // cookies, which can trip the web app for guests signed in to several Google accounts.
  function sendCardVisit() {
    clearTimeout(visitSendTimer);
    const body = JSON.stringify(cardVisit);
    if (!viewsCounted || body === lastVisitSent) return;
    lastVisitSent = body;
    fetch(RSVP_ENDPOINT, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body, keepalive: true}).catch(() => {});
  }

  function noteCardVisit(step, value) {
    if (!viewsCounted) return;
    if (step === 'film') {
      if (FILM_PROGRESS.indexOf(value) <= FILM_PROGRESS.indexOf(cardVisit.film)) return;
      cardVisit.film = value;
    } else if (step === 'page') {
      if (cardVisit.pages.includes(value)) return;
      cardVisit.pages = [...cardVisit.pages, value].sort((a, b) => a - b);
    } else {
      if (cardVisit[step]) return;
      cardVisit[step] = true;
    }
    clearTimeout(visitSendTimer);
    if (STEPS_SENT_AT_ONCE.includes(step)) sendCardVisit();
    else visitSendTimer = setTimeout(sendCardVisit, 4000);
  }

  storyVideo.addEventListener('ended', () => { if (filmWanted) noteCardVisit('film', 'watched'); });
  document.querySelectorAll('.print-when, .print-where').forEach(link => link.addEventListener('click', event => {
    if (!event.defaultPrevented) noteCardVisit(link.classList.contains('print-when') ? 'calendar' : 'map');
  }));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sendCardVisit(); });
  window.addEventListener('pagehide', sendCardVisit);
  sendCardVisit();

  const guideActor = $('guide-actor');
  const guideReach = $('guide-reach');
  guideActor.dataset.host = host || '';
  let pageGuideLearned = false;
  let guidePageIndex = null;
  let pageHint = null;
  let pageHintTimer;

  function positionGuideActor() {
    if (guideActor.hidden || guideActor.dataset.mode === 'page') return;
    const rect = $('env-seal').getBoundingClientRect();
    const size = Math.min(150, innerWidth * 0.34, innerHeight * 0.22);
    guideActor.style.width = `${size}px`;
    guideActor.style.height = `${size}px`;
    guideActor.style.left = `${rect.left + rect.width * 0.48 - size * (guideActor.dataset.host === 'ruzbeh' ? 0.94 : 0.87)}px`;
    guideActor.style.top = `${rect.top + rect.height * 0.48 - size * 0.075}px`;
  }
  window.addEventListener('resize', positionGuideActor);
  envWrap.addEventListener('transitionend', positionGuideActor);


  function cancelPageHint() {
    clearTimeout(pageHintTimer);
    if (!pageHint) return;
    const index = pageHint.index;
    cancelAnimationFrame(pageHint.raf);
    pageHint = null;
    guidePageIndex = null;
    guideActor.hidden = true;
    leaves[index].classList.remove('is-turning');
    paintCurl(index, index < currentPage - 1 ? 1 : 0, 0);
    turning = flights.size > 0 || turn.active;
  }
  function hideGuide() {
    cancelPageHint();
    guidePageIndex = null;
    guideActor.hidden = true;
    body.classList.remove('has-opening-guide', 'bird-teaching');
    guideActor.getAnimations({subtree: true}).forEach(animation => animation.cancel());
  }
  function showOpeningGuide() {
    hideGuide();
    if (parentsPresenting) { startParentDelivery(); return; }
    showSealGuide();
  }
  function showSealGuide() {
    body.classList.add('bird-teaching');
  }
  function startPageGuide(index) {
    if (!host || reducedMotion.matches || document.body.dataset.pageGuide === 'off') return;
    guidePageIndex = index;
    guideActor.dataset.mode = 'page';
    guideActor.hidden = false;
  }
  function positionPageGuide(index, progress, lift) {
    if (guidePageIndex !== index) return;
    if (progress >= 1) { guidePageIndex = null; guideActor.hidden = true; return; }
    const rect = book.getBoundingClientRect();
    const size = Math.min(185, rect.width * 0.46, innerHeight * 0.27);
    const cornerX = rect.left + rect.width * (1 - 2 * progress);
    const cornerY = rect.bottom - lift * Math.sin(Math.PI * progress) * rect.height / book.clientHeight;
    guideActor.style.width = `${size}px`;
    guideActor.style.height = `${size}px`;
    guideActor.style.left = `${cornerX - 8 - size * 0.95}px`;
    guideActor.style.top = `${cornerY - 8 - size * 0.88}px`;
    guideActor.style.opacity = String(clamp((0.42 - progress) / 0.13, 0, 1));
    guideActor.hidden = progress >= 0.42;
  }
  const PEEK_REACH = {3: 0.12};   // page 3's bird sits on the ses rim, inside a full-size lift
  function schedulePageHint(delay = 1000) {
    clearTimeout(pageHintTimer);
    if (reducedMotion.matches || state !== 'deck' || currentPage === pageCount || document.hidden) return;
    pageHintTimer = setTimeout(() => {
      if (state !== 'deck' || document.hidden || currentPage === pageCount) return;
      if (turning || turn.pointerId !== null) { schedulePageHint(3000); return; }
      if (window.deckBird && window.deckBird.busy) { schedulePageHint(1200); return; }
      const index = currentPage - 1;
      const reach = PEEK_REACH[currentPage] || 0.23;
      const lift = book.clientHeight * 0.34;
      const started = performance.now();
      pageHint = {index, raf: 0};
      turning = true;
      leaves[index].classList.add('is-turning');
      startPageGuide(index);
      const frame = now => {
        if (!pageHint || pageHint.index !== index) return;
        const elapsed = now - started;
        const progress = elapsed < 350 ? 0
          : elapsed < 1550 ? reach * easeInOutCubic((elapsed - 350) / 1200)
          : elapsed < 2550 ? reach
          : reach * (1 - easeInOutCubic(clamp((elapsed - 2550) / 1000, 0, 1)));
        paintCurl(index, progress, lift);
        if (elapsed < 3550) pageHint.raf = requestAnimationFrame(frame);
        else { cancelPageHint(); schedulePageHint(pageGuideLearned ? 7000 : 4200); }
      };
      pageHint.raf = requestAnimationFrame(frame);
    }, delay);
  }
  const deliveryVideo = $('parents-delivery');
  const deliveryControl = $('delivery-control');
  let deliveryRun = 0;
  let deliveryPlaying = false;

  function startParentDelivery() {
    hideGuide();
    if (reducedMotion.matches) { showSealGuide(); return; }
    const run = ++deliveryRun;
    deliveryPlaying = true;
    body.classList.remove('parents-film-landed');
    body.classList.add('parents-film-active');
    deliveryVideo.hidden = false;
    deliveryVideo.currentTime = 0;
    envelope.disabled = true;
    $('tap-hint').classList.add('is-hidden');
    deliveryControl.hidden = false;
    deliveryControl.textContent = 'Skip handover';
    // Low Power Mode and slow networks can block or stall the clip; never leave the envelope unreachable.
    const handOverWithoutClip = () => {
      if (run !== deliveryRun || !deliveryPlaying || state !== 'sealed') return;
      deliveryVideo.pause();
      deliveryPlaying = false;
      body.classList.add('parents-film-landed');
      settleParentEnvelope(run);
    };
    deliveryVideo.play().catch(handOverWithoutClip);
    setTimeout(() => { if (deliveryVideo.currentTime === 0) handOverWithoutClip(); }, 5000);
  }
  function settleParentEnvelope(run) {
    body.classList.remove('parents-film-active');
    deliveryVideo.hidden = true;
    envelope.disabled = false;
    $('tap-hint').classList.remove('is-hidden');
    deliveryControl.textContent = 'Replay handover';
    deliveryControl.hidden = false;
    live.textContent = `${parentPresentation.name}’s parents have handed you the invitation. Tap the envelope to open it.`;
    // Let the envelope settle into place before pointing at its seal.
    setTimeout(() => {
      if (run === deliveryRun && state === 'sealed') showSealGuide();
    }, 800);
  }
  async function receiveParentEnvelope() {
    if (!body.classList.contains('parents-film-active')) return;
    const run = ++deliveryRun;
    deliveryVideo.pause();
    deliveryPlaying = false;
    deliveryControl.hidden = true;
    body.classList.add('parents-film-landed');
    // The live envelope starts at the offered envelope's last-frame position.
    const width = envWrap.clientWidth;
    const height = envWrap.clientHeight;
    const envelopeTop = height - envelope.clientHeight;
    const videoWidth = deliveryVideo.videoWidth || 800;
    const videoHeight = deliveryVideo.videoHeight || 1136;
    const videoScale = Math.min(width / videoWidth, height / videoHeight);
    const frameWidth = videoWidth * videoScale;
    const frameHeight = videoHeight * videoScale;
    // Each clip's measured final-frame envelope bounds, normalized to the frame.
    const [left, top, offeredWidth, offeredHeight] = parentPresentation.bounds;
    const offeredX = (width - frameWidth) / 2 + frameWidth * left;
    const offeredY = (height - frameHeight) / 2 + frameHeight * top - envelopeTop;
    const offeredScaleX = frameWidth * offeredWidth / width;
    const offeredScaleY = frameHeight * offeredHeight / envelope.clientHeight;
    const offeredTransform = `translate(${offeredX}px, ${offeredY}px) scale(${offeredScaleX}, ${offeredScaleY})`;
    const flight = animate(envelope, [
      {transform: offeredTransform, opacity: 0},
      {transform: offeredTransform, opacity: 1, offset: .18},
      {transform: 'translate(0,0) scale(1)', opacity: 1}
    ], {duration: 1100, easing: 'cubic-bezier(.2,.65,.2,1)'});
    try { await flight.finished; } catch (_) { return; }
    if (run !== deliveryRun || state !== 'sealed') return;
    flight.cancel();
    settleParentEnvelope(run);
  }
  deliveryVideo.addEventListener('ended', receiveParentEnvelope);
  deliveryVideo.addEventListener('error', receiveParentEnvelope);
  deliveryControl.addEventListener('click', () => {
    if (state !== 'sealed') return;
    if (deliveryPlaying) receiveParentEnvelope();
    else startParentDelivery();
  });

  $('env-seal').classList.add('seal-invitation');
  showOpeningGuide();

  // ---------- petals ----------
  function sprinklePetals(holder, count, sizeBase, seed) {
    for (let i = 0; i < count; i++) {
      const petal = document.createElement('i');
      const k = i + seed;
      petal.className = 'petal';
      petal.style.setProperty('--x', `${(k * 73) % 100}%`);
      petal.style.setProperty('--size', `${sizeBase + (k * 37) % 9}px`);
      petal.style.setProperty('--dur', `${20 + (k * 53) % 10}s`);
      petal.style.setProperty('--delay', `${-((k * 29) % 14)}s`);
      petal.style.setProperty('--sway', `${(k % 2 ? 1 : -1) * (24 + (k * 17) % 40)}px`);
      holder.append(petal);
    }
  }
  sprinklePetals($('petals-far'), 6, 9, 0);
  sprinklePetals($('petals-near'), 3, 14, 7);

  function buildSparkles() {
    const holder = $('env-sparkles');
    if (holder.childElementCount) return;
    const reach = envelope.clientWidth * 0.55;
    for (let i = 0; i < 24; i++) {
      const spark = document.createElement('i');
      const angle = -Math.PI / 2 + ((i / 24) - 0.5) * Math.PI * 1.4 + (((i * 7) % 5) - 2) * 0.06;
      const distance = reach * (0.35 + ((i * 41) % 65) / 100);
      spark.style.setProperty('--tx', `${(Math.cos(angle) * distance).toFixed(1)}px`);
      spark.style.setProperty('--ty', `${(Math.sin(angle) * distance).toFixed(1)}px`);
      spark.style.setProperty('--delay', `${((i * 13) % 45) / 100}s`);
      spark.style.setProperty('--dur', `${0.9 + ((i * 7) % 6) / 10}s`);
      if (i % 4 === 0) { spark.className = 'star'; spark.style.setProperty('--s', '14px'); }
      holder.append(spark);
    }
  }

  // ---------- depth: parallax from pointer, tilt, or a slow idle drift ----------
  const sealedLayers = [...sealed.querySelectorAll('[data-depth]')];
  const pageLayers = [...stage.querySelectorAll('[data-depth]')];
  const parallax = {targetX: 0, targetY: 0, x: 0, y: 0, lastInput: 0, on: !reducedMotion.matches};
  window.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    parallax.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
    parallax.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    parallax.lastInput = performance.now();
  });
  window.addEventListener('deviceorientation', event => {
    if (event.gamma == null || event.beta == null) return;
    parallax.targetX = clamp(event.gamma / 28, -1, 1);
    parallax.targetY = clamp((event.beta - 50) / 28, -1, 1);
    parallax.lastInput = performance.now();
  });
  let turning = false;
  function parallaxFrame(now) {
    if (parallax.on && (state === 'sealed' || state === 'deck')) {
      const idle = now - parallax.lastInput > 2600;
      const aimX = idle ? Math.sin(now / 2900) * 0.4 : parallax.targetX;
      const aimY = idle ? Math.cos(now / 3700) * 0.3 : parallax.targetY;
      parallax.x += (aimX - parallax.x) * 0.045;
      parallax.y += (aimY - parallax.y) * 0.045;
      if (state === 'sealed') {
        sealedLayers.forEach(layer => {
          const depth = parseFloat(layer.dataset.depth);
          layer.style.transform = `translate3d(${(parallax.x * depth * 24).toFixed(1)}px, ${(parallax.y * depth * 18).toFixed(1)}px, 0)`;
        });
        envWrap.style.transform = `rotateX(${(-parallax.y * 6).toFixed(2)}deg) rotateY(${(parallax.x * 7).toFixed(2)}deg)`;
      } else {
        pageLayers.forEach(layer => {
          const depth = parseFloat(layer.dataset.depth);
          layer.style.transform = `translate3d(${(parallax.x * depth * 14).toFixed(1)}px, ${(parallax.y * depth * 10).toFixed(1)}px, 0)`;
        });
        if (!turning) stage.style.transform = `translate(-50%,-50%) rotateX(${(-parallax.y * 3.5).toFixed(2)}deg) rotateY(${(parallax.x * 4.5).toFixed(2)}deg)`;
      }
    }
    requestAnimationFrame(parallaxFrame);
  }
  requestAnimationFrame(parallaxFrame);

  function settleSealedDepth() {
    const easing = {duration: 650, easing: 'ease-out'};
    animate(envWrap, [{transform: envWrap.style.transform || 'rotateX(0) rotateY(0)'}, {transform: 'rotateX(0deg) rotateY(0deg)'}], easing);
    sealedLayers.forEach(layer => animate(layer, [{transform: layer.style.transform || 'translate3d(0,0,0)'}, {transform: 'translate3d(0,0,0)'}], easing));
  }

  // ---------- sound ----------
  let soundOn = true;
  let scoreBlocked = false;
  let filmWanted = false;

  let fadeToken = 0;
  // The song plays from the seal tap through the film and the pages; only closing the card fades it out.
  function startScore() {
    const songStillPlaying = !score.paused && !score.ended && !scoreStopping;
    fadeToken += 1;
    try { score.volume = 1; } catch (error) { /* iOS keeps volume read-only */ }
    score.muted = !soundOn;
    if (songStillPlaying) return;
    try { score.currentTime = 0; } catch (error) { /* not seekable yet */ }
    const attempt = score.play();
    if (attempt && attempt.catch) attempt.catch(() => { scoreBlocked = true; applySound(); });
  }

  let scoreStopping = false;
  score.addEventListener('play', () => { scoreStopping = false; });
  score.addEventListener('playing', () => { if (scoreBlocked) { scoreBlocked = false; applySound(); } });
  score.addEventListener('pause', () => {
    if (!scoreStopping && !score.ended && state === 'film') scoreBlocked = true;
  });

  function fadeOutScore(ms = 1600) {
    if (score.paused) return;
    scoreStopping = true;
    const token = fadeToken;
    const startVolume = score.volume;
    const startedAt = performance.now();
    const step = now => {
      if (token !== fadeToken) return;
      const k = Math.min(1, (now - startedAt) / ms);
      try { score.volume = startVolume * (1 - k); } catch (error) { /* iOS keeps volume read-only */ }
      if (k < 1) requestAnimationFrame(step);
      else stop();
    };
    const stop = () => {
      if (token !== fadeToken || score.paused) return;
      score.pause();
      try { score.volume = 1; } catch (error) { /* ignore */ }
    };
    requestAnimationFrame(step);
    setTimeout(stop, ms + 150);
  }

  const musicToggle = $('music-toggle');
  function applySound() {
    score.muted = !soundOn;
    storyVideo.muted = !(soundOn && scoreBlocked);
    const button = $('sound-toggle');
    button.textContent = soundOn ? '♪ Sound on' : '♪ Sound off';
    button.setAttribute('aria-pressed', String(soundOn));
    const songAudible = soundOn && !score.paused;
    musicToggle.querySelector('span').textContent = songAudible ? 'Music on' : 'Music off';
    musicToggle.setAttribute('aria-pressed', String(songAudible));
  }
  $('sound-toggle').addEventListener('click', () => { soundOn = !soundOn; applySound(); });
  musicToggle.addEventListener('click', () => {
    if (soundOn && !score.paused) { soundOn = false; applySound(); return; }
    soundOn = true;
    if (score.paused) {
      fadeToken += 1;
      try { score.volume = 1; } catch (error) { /* iOS keeps volume read-only */ }
      if (score.ended) score.currentTime = 0;
      score.play().catch(() => {});
    }
    applySound();
  });
  score.addEventListener('play', () => { musicToggle.hidden = false; applySound(); });
  score.addEventListener('pause', applySound);

  let songPausedWhileHidden = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (score.paused) return;
      songPausedWhileHidden = true;
      scoreStopping = true;
      score.pause();
    } else if (songPausedWhileHidden) {
      songPausedWhileHidden = false;
      if (['opening', 'film', 'deck'].includes(state)) score.play().catch(() => {});
    }
  });

  function chooseStoryLayout() {
    const portrait = window.innerHeight >= window.innerWidth;
    const wanted = portrait ? 'assets/our-story-mobile-wc17.mp4' : 'assets/our-story-wc17.mp4';
    filmScreen.dataset.layout = portrait ? 'portrait' : 'landscape';
    storyVideo.poster = portrait ? 'assets/story-mobile-poster-wc4.jpg' : 'assets/story-poster-wc4.jpg';
    if (storySource.getAttribute('src') !== wanted && storyVideo.paused) {
      storySource.setAttribute('src', wanted);
      storyVideo.load();
    }
  }
  chooseStoryLayout();
  window.addEventListener('resize', () => { if (state !== 'film') chooseStoryLayout(); });

  function warmUpVideo() {
    storyVideo.muted = true;
    const attempt = storyVideo.play();
    if (attempt && attempt.then) {
      attempt.then(() => {
        if (!filmWanted) { storyVideo.pause(); storyVideo.currentTime = 0; }
      }).catch(() => {});
    }
  }

  // ---------- hummingbirds ----------
  const flock = $('flock');
  // the lead bird carries the sprig; the followers are smaller, further back, and out of step with each other
  const flockPlan = [
    {lead: true, size: 1, dy: 0, swoop: 1, delay: 0, flap: 85, duration: 3400, bob: 5, bobPeriod: 420, alpha: 1},
    {size: 0.56, dy: -0.09, swoop: 1.2, delay: 220, flap: 72, duration: 3650, bob: 4, bobPeriod: 360, alpha: 0.95},
    {size: 0.42, dy: 0.11, swoop: 0.8, delay: 480, flap: 96, duration: 3850, bob: 3, bobPeriod: 470, alpha: 0.85},
    {size: 0.33, dy: -0.17, swoop: 1.35, delay: 700, flap: 66, duration: 3750, bob: 3, bobPeriod: 330, alpha: 0.72, far: true},
    {size: 0.47, dy: 0.03, swoop: 0.9, delay: 950, flap: 80, duration: 3500, bob: 4, bobPeriod: 400, alpha: 0.9}
  ];
  const birds = flockPlan.map(plan => {
    const bird = document.createElement('div');
    bird.className = `bird${plan.lead ? ' bird--lead' : ''}${plan.far ? ' bird--far' : ''}`;
    bird.style.setProperty('--flap', `${plan.flap}ms`);
    bird.style.setProperty('--phase', `${-Math.round(Math.random() * plan.flap)}ms`);
    bird.style.setProperty('--sway', `${plan.lead ? 1.5 : 2.5}deg`);
    bird.innerHTML = `<img class="bird-body" src="${document.body.dataset.birdArt || 'assets/art'}/${plan.lead ? 'hb-body' : 'hb-body-plain'}.webp" alt="" draggable="false">` +
      `<img class="bird-wing" src="${document.body.dataset.birdArt || 'assets/art'}/hb-wing.webp" alt="" draggable="false">` +
      `<img class="bird-wing bird-wing--blur" src="${document.body.dataset.birdArt || 'assets/art'}/hb-wing.webp" alt="" draggable="false">`;
    flock.appendChild(bird);
    return {element: bird, plan};
  });

  function flyFlock() {
    const width = sealed.clientWidth;
    const height = sealed.clientHeight;
    const baseWidth = birds[0].element.getBoundingClientRect().width || 140;
    // the birds are drawn facing left, so they enter from the right, swoop close past the envelope, climb away top-left
    birds.forEach(({element, plan}) => {
      const y = height * (0.5 + plan.dy);
      const lift = height * plan.swoop;
      const hover = (x, yy, rot, scale) => `translate(${x}px, ${yy}px) rotate(${rot}deg) scale(${scale * plan.size})`;
      animate(element, [
        {opacity: 0, transform: hover(width + 20, y + lift * 0.02, 6, 0.5)},
        {opacity: plan.alpha, transform: hover(width * 0.78, y - lift * 0.02, 10, 0.62), offset: 0.12},
        {opacity: plan.alpha, transform: hover(width * 0.6, y - lift * 0.1, 4, 0.8), offset: 0.3},
        {opacity: plan.alpha, transform: hover(width * 0.42, y - lift * 0.16, -2, 1), offset: 0.48},
        {opacity: plan.alpha, transform: hover(width * 0.24, y - lift * 0.2, 0, 1.12), offset: 0.62},
        {opacity: plan.alpha, transform: hover(width * 0.06, y - lift * 0.3, 9, 1.08), offset: 0.78},
        {opacity: plan.alpha, transform: hover(-width * 0.1, y - lift * 0.44, 16, 0.95), offset: 0.9},
        {opacity: 0, transform: hover(-baseWidth - 80, y - lift * 0.6, 22, 0.8)}
      ], {duration: plan.duration, delay: plan.delay, easing: 'cubic-bezier(.35,.05,.5,.95)'});
      // hover bob, like a real hummingbird holding position between beats; each bird on its own rhythm
      animate(element, [{marginTop: '0px'}, {marginTop: `${-plan.bob}px`}, {marginTop: '0px'}],
        {duration: plan.bobPeriod, delay: plan.delay, iterations: Math.round(plan.duration / plan.bobPeriod), easing: 'ease-in-out', composite: 'add'});
    });
  }

  // ---------- opening ----------
  const perchedBird = $('env-bird');
  const perchedBirdArt = perchedBird.querySelector('img');
  // Where the bird's feet are, as a fraction of its box: it lands on, grips and carries the card by them.
  const feetGrip = {x: 0.549, y: 0.671};
  const birdHopPivot = '54.9% 73.7%';
  const placeAt = (x, y) => `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;

  // Wings open while the bird is in the air during a hop, then fold as it lands.
  let birdMotion = 0;
  async function hopWings(bird, airborne) {
    const run = birdMotion;
    bird.dataset.pose = 'land-1';
    await wait(airborne);
    if (run !== birdMotion) return;
    bird.dataset.pose = 'land-2';
    await wait(150);
    if (run !== birdMotion) return;
    delete bird.dataset.pose;
  }

  function cubicBezier(x1, y1, x2, y2) {
    const along = (t, a, b) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
    return x => {
      let low = 0, high = 1, t = x;
      for (let step = 0; step < 24; step++) {
        t = (low + high) / 2;
        if (along(t, x1, x2) < x) low = t; else high = t;
      }
      return along(t, y1, y2);
    };
  }
  const cardFlightEasing = 'cubic-bezier(.25,.1,.15,1)';
  const cardFlightProgress = cubicBezier(.25, .1, .15, 1);

  function currentTranslation(element) {
    const transform = getComputedStyle(element).transform;
    const matrix = new DOMMatrix(transform === 'none' ? undefined : transform);
    return {x: matrix.m41, y: matrix.m42};
  }
  function removeCarryingBirds() {
    document.querySelectorAll('.carrying-bird').forEach(carrier => carrier.remove());
  }

  // The bird pulls the flap up by the seal and lets go just short of upright; the flap swings over and settles flat on
  // the card. One ease-in-out curve, fastest where the flap is edge-on, so it is only a sliver for a frame or two.
  const flapSwing = {duration: 850, upright: 0.5, birdLetsGo: 0.46};
  const flapAngleAt = time => 180 * (time < 0.5 ? 2 * time ** 2 : 1 - (2 - 2 * time) ** 2 / 2);
  const flapViewingDistance = 4;
  // The light comes from above the card, so a lifted flap or bird throws its shadow down the card.
  const flapShadowReach = 0.35;
  const px = value => parseFloat(value) || 0;
  const birdRestShadow = 'drop-shadow(0px 2px 2px rgba(110,78,48,0.2))';
  const birdShadowAt = height => `drop-shadow(0px ${(2 + flapShadowReach * height).toFixed(1)}px ${(2 + 0.15 * height).toFixed(1)}px rgba(110,78,48,${(0.2 - 0.06 * Math.min(1, height / 40)).toFixed(3)}))`;

  // The seal rides on the flap's tip, so it turns about the same hinge, and the bird's feet stay on it while it pulls,
  // growing a little as they come up towards the eye. Past upright the flap shows its lining, the seal is on the hidden
  // side, and the flap drops behind the letter and the pocket; the swap happens edge-on, where it cannot be seen.
  function openFlap(flap, seal, bird) {
    const flapStyle = getComputedStyle(flap), sealStyle = getComputedStyle(seal), birdStyle = getComputedStyle(bird);
    const [originX, originY] = flapStyle.transformOrigin.split(' ').map(px);
    const hingeX = px(flapStyle.left) + originX, hingeY = px(flapStyle.top) + originY;
    seal.style.transformOrigin = `${(hingeX - px(sealStyle.left)).toFixed(2)}px ${(hingeY - px(sealStyle.top)).toFixed(2)}px`;
    const viewingDistance = flap.offsetHeight * flapViewingDistance;
    const flapPerspective = `perspective(${Math.round(viewingDistance)}px)`;
    const feetX = px(birdStyle.left) + px(birdStyle.width) * feetGrip.x, feetY = px(birdStyle.top) + px(birdStyle.height) * feetGrip.y;
    bird.style.transformOrigin = `${feetGrip.x * 100}% ${feetGrip.y * 100}%`;
    const birdOnFlapAt = angle => {
      const radians = angle * Math.PI / 180;
      const height = (feetY - hingeY) * Math.sin(radians);
      const nearer = viewingDistance / (viewingDistance - height);
      const x = hingeX + (feetX - hingeX) * nearer - feetX;
      const y = hingeY + (feetY - hingeY) * Math.cos(radians) * nearer - feetY;
      return {transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${nearer.toFixed(3)})`, filter: birdShadowAt(height)};
    };

    const steps = 60;
    const offsets = Array.from({length: steps + 1}, (_, step) => step / steps).filter(offset => Math.abs(offset - flapSwing.upright) > 1e-6);
    offsets.push(flapSwing.upright, flapSwing.upright + 1e-4);
    offsets.sort((a, b) => a - b);
    const shadow = document.createElement('span');
    shadow.className = 'env-flap-shadow';
    shadow.setAttribute('aria-hidden', 'true');
    flap.before(shadow);

    const flapFrames = [], sealFrames = [], frontFrames = [], liningFrames = [], shadowFrames = [];
    offsets.forEach(offset => {
      const angle = flapAngleAt(Math.min(offset, 1));
      const radians = angle * Math.PI / 180;
      const pastUpright = offset > flapSwing.upright;
      const turn = `${flapPerspective} rotateX(${angle.toFixed(2)}deg)`;
      const frontLight = `brightness(${(1 + 0.06 * Math.sin(radians)).toFixed(3)})`;
      const liningLight = `brightness(${(0.86 + 0.14 * Math.max(0, -Math.cos(radians))).toFixed(3)})`;
      const shadowLength = Math.max(0.02, Math.cos(radians) + flapShadowReach * Math.sin(radians));
      const shadowStrength = 0.3 * Math.sin(radians) * Math.min(1, Math.max(0, (105 - angle) / 30));
      shadowFrames.push({offset, transform: `scaleY(${shadowLength.toFixed(3)})`, opacity: shadowStrength.toFixed(3)});
      flapFrames.push({offset, transform: turn, zIndex: pastUpright ? 1 : 7});
      sealFrames.push({offset, transform: `${turn} translate(-50%,-50%)`, opacity: pastUpright ? 0 : 1, filter: frontLight});
      frontFrames.push({offset, opacity: pastUpright ? 0 : 1, filter: frontLight});
      liningFrames.push({offset, opacity: pastUpright ? 1 : 0, filter: liningLight});
    });
    const swing = {duration: flapSwing.duration, easing: 'linear'};
    animate(seal, sealFrames, swing);
    const front = flap.querySelector('.flap-face--front'), lining = flap.querySelector('.flap-face--back');
    if (front) animate(front, frontFrames, swing);
    if (lining) animate(lining, liningFrames, swing);
    animate(shadow, shadowFrames, swing);
    const pullSteps = 24;
    const pullFrames = Array.from({length: pullSteps + 1}, (_, step) => ({offset: step / pullSteps, ...birdOnFlapAt(flapAngleAt(step / pullSteps * flapSwing.birdLetsGo))}));
    return {
      opening: animate(flap, flapFrames, swing),
      birdPull: animate(bird, pullFrames, {duration: flapSwing.duration * flapSwing.birdLetsGo, easing: 'linear'}),
      letGo: pullFrames[pullSteps]
    };
  }

  // The painted opening: the bird pulls the flap open and lands on the letter, as a clip whose first and last frames
  // are this page. It plays only if it can start at once; otherwise the drawn opening runs instead.
  const envelopeFilm = $('env-film');
  let filmRolling = false;
  // iOS lets a clip start later only if it was first played inside the tap itself, so it starts here, unseen.
  function primeEnvelopeFilm() {
    if (!envelopeFilm || reducedMotion.matches) return;
    filmRolling = false;
    const attempt = envelopeFilm.play();
    if (attempt && attempt.then) attempt.then(() => {
      if (filmRolling) return;
      envelopeFilm.pause();
      try { envelopeFilm.currentTime = 0; } catch (error) { /* metadata pending */ }
    }, () => {});
  }
  function stopEnvelopeFilm() {
    if (!envelopeFilm) return;
    filmRolling = false;
    envelopeFilm.getAnimations().forEach(animation => animation.cancel());
    envelopeFilm.pause();
    envelopeFilm.style.visibility = '';
  }
  const nextFilmFrame = () => new Promise(resolve => {
    if (envelopeFilm.requestVideoFrameCallback) envelopeFilm.requestVideoFrameCallback(() => resolve());
    else requestAnimationFrame(() => requestAnimationFrame(resolve));
    setTimeout(resolve, 120);
  });
  async function playEnvelopeFilm(stillOpening) {
    if (!envelopeFilm || envelopeFilm.error || !stillOpening()) return false;
    filmRolling = true;
    try { envelopeFilm.currentTime = 0; } catch (error) { return false; }
    envelopeFilm.style.visibility = 'visible';
    const started = await Promise.race([envelopeFilm.play().then(() => true, () => false), wait(900).then(() => false)]);
    if (!stillOpening()) return false;
    if (!started || envelopeFilm.paused) { stopEnvelopeFilm(); return false; }
    await nextFilmFrame();
    animate(envelopeFilm, [{opacity: 0}, {opacity: 1}], {duration: 150, easing: 'ease-out'});
    animate($('sealed-head'), [{opacity: 1}, {opacity: 0}], {duration: 150, easing: 'ease-out'});
    await wait(80);
    perchedBird.style.visibility = 'hidden';
    const ended = new Promise(resolve => {
      envelopeFilm.addEventListener('ended', resolve, {once: true});
      setTimeout(resolve, ((envelopeFilm.duration || 2.5) + 1.5) * 1000);
    });
    await ended;
    return stillOpening();
  }
  function layFlapOpen(flap, seal) {
    const open = `perspective(${Math.round(flap.offsetHeight * flapViewingDistance)}px) rotateX(180deg)`;
    const at = (element, frame) => element && animate(element, [frame, frame], {duration: 0});
    at(flap, {transform: open, zIndex: 1});
    at(seal, {opacity: 0});
    at(flap.querySelector('.flap-face--front'), {opacity: 0});
    at(flap.querySelector('.flap-face--back'), {opacity: 1, filter: 'brightness(1)'});
  }

  // Where the bird must stand to hold the letter's top edge, and how far the letter reaches down inside the envelope,
  // from layout boxes, so a tilt or a moving envelope cannot skew them.
  function letterHold(letter, bird) {
    const windowStyle = getComputedStyle(letter.parentElement), letterStyle = getComputedStyle(letter), birdStyle = getComputedStyle(bird);
    const birdWidth = px(birdStyle.width), birdHeight = px(birdStyle.height);
    const letterTop = px(windowStyle.top) + px(letterStyle.top);
    const letterCentre = px(windowStyle.left) + px(letterStyle.left) + px(letterStyle.width) / 2;
    return {
      birdWidth, birdHeight,
      x: letterCentre - (px(birdStyle.left) + birdWidth * feetGrip.x),
      y: letterTop + birdHeight * 0.006 - (px(birdStyle.top) + birdHeight * feetGrip.y),
      letterBottom: letterTop + px(letterStyle.height)
    };
  }

  let openingRun = 0;
  async function openEnvelope() {
    if (state !== 'sealed') return;
    document.querySelectorAll('[data-src]').forEach(el => { el.src = el.dataset.src; delete el.dataset.src; });
    document.querySelectorAll('[data-poster]').forEach(el => { el.poster = el.dataset.poster; delete el.dataset.poster; });
    body.classList.add('deck-ready');
    const envFilm = document.getElementById('env-film');
    if (envFilm && !reducedMotion.matches) { envFilm.preload = 'auto'; envFilm.load(); }
    score.preload = 'auto'; storyVideo.preload = 'auto';
    const birdPose = getComputedStyle(perchedBird).transform;
    const birdArtPose = getComputedStyle(perchedBirdArt).transform;
    const birdStandsAside = (({x, y}) => Math.abs(x) > 0.5 || Math.abs(y) > 0.5)(currentTranslation(perchedBird));
    primeEnvelopeFilm();
    hideGuide();
    state = 'opening';
    noteCardVisit('envelope');
    const run = ++openingRun;
    const stillOpening = () => state === 'opening' && run === openingRun;
    deliveryControl.hidden = true;
    $('skip-opening').hidden = false;
    envelope.disabled = true;
    startScore();
    warmUpVideo();
    settleSealedDepth();

    if (reducedMotion.matches) {
      finishOpening();
      showDeck(1);
      return;
    }

    const seal = $('env-seal');
    const flap = $('env-flap');
    const letter = $('env-letter');
    let flyer = null;
    $('tap-hint').classList.add('is-hidden');

    try {
      // If the tap caught the bird beside the seal, it hops back onto it; then it crouches and takes hold.
      perchedBirdArt.style.transformOrigin = birdHopPivot;
      animate(perchedBirdArt, [{transform: birdArtPose}, {transform: 'none'}], {duration: 200, easing: 'ease-out'});
      if (birdStandsAside) {
        animate(perchedBird, [{transform: birdPose}, {transform: 'translate(-30%,-22%)', offset: .5}, {transform: 'none'}], {duration: 420, easing: 'ease-in-out'});
        hopWings(perchedBird, 300);
        await wait(440);
        if (!stillOpening()) return;
      }
      const hold = letterHold(letter, perchedBird);
      const {birdWidth} = hold;
      const filmPlayed = await playEnvelopeFilm(stillOpening);
      if (!stillOpening()) return;
      if (filmPlayed) {
        // The painted clip ends on exactly this page: flap open, the bird on the letter's top edge. Swap under it.
        layFlapOpen(flap, seal);
        perchedBird.getAnimations().forEach(animation => animation.cancel());
        animate(perchedBird, [{transform: placeAt(hold.x, hold.y)}, {transform: placeAt(hold.x, hold.y)}], {duration: 0});
        perchedBird.style.visibility = '';
        await animate(envelopeFilm, [{opacity: 1}, {opacity: 0}], {duration: 180, easing: 'ease-in'}).finished;
        stopEnvelopeFilm();
      } else {
        if (!stillOpening()) return;
        await animate(perchedBirdArt, [{transform: 'none'}, {transform: 'scale(1.05,.88)'}, {transform: 'none'}], {duration: 160, easing: 'ease-in-out'}).finished;
        perchedBirdArt.getAnimations().forEach(animation => animation.cancel());
        delete perchedBird.dataset.pose;
        if (!stillOpening()) return;

        // Wings beating hard, it pulls the flap up by the seal, lets go short of upright, and the flap flops open.
        animate($('sealed-head'), [{opacity: 1}, {opacity: 0}], {duration: 800, easing: 'ease'});
        perchedBird.getAnimations().forEach(animation => animation.cancel());
        perchedBird.classList.add('is-flapping', 'is-straining', 'is-carrying');
        const {birdPull, letGo} = openFlap(flap, seal, perchedBird);
        await birdPull.finished;
        if (!stillOpening()) return;

        // It drops straight onto the top edge of the letter, just below where it let go.
        perchedBird.classList.remove('is-straining', 'is-carrying');
        const birdLands = animate(perchedBird, [
          letGo,
          {transform: `${placeAt(hold.x, hold.y)} scale(1)`, filter: birdRestShadow}
        ], {duration: 380, easing: 'cubic-bezier(.3,0,.3,1)'});
        await wait(120);
        perchedBird.classList.remove('is-flapping');
        perchedBird.dataset.pose = 'land-1';
        await wait(160);
        perchedBird.dataset.pose = 'land-2';
        await birdLands.finished;
        delete perchedBird.dataset.pose;
      }
      if (!stillOpening()) return;
      perchedBirdArt.style.transformOrigin = birdHopPivot;
      await animate(perchedBirdArt, [{transform: 'none'}, {transform: 'rotate(14deg)', offset: 0.5}, {transform: 'none'}], {duration: 220, easing: 'ease-in-out'}).finished;
      perchedBirdArt.getAnimations().forEach(animation => animation.cancel());
      if (!stillOpening()) return;

      // It draws the whole letter up out of the pocket, slow to start under the weight, swaying a little, while the
      // envelope slips down the other way.
      const pocketTop = -0.06 * envelope.offsetHeight;
      const rise = hold.letterBottom - pocketTop;
      const envelopeSlips = rise * 0.25;
      const liftProgress = cubicBezier(.42, 0, .45, 1);
      const liftSteps = 30;
      const liftAt = step => {
        const progress = liftProgress(step / liftSteps);
        return {offset: step / liftSteps, progress, sway: birdWidth * 0.035 * Math.sin(progress * Math.PI * 2)};
      };
      const lift = {duration: 1500, easing: 'linear'};
      perchedBird.classList.add('is-flapping', 'is-straining', 'is-carrying');
      animate(perchedBird, Array.from({length: liftSteps + 1}, (_, step) => {
        const {offset, progress, sway} = liftAt(step);
        return {offset, transform: placeAt(hold.x + sway, hold.y - rise * progress)};
      }), lift);
      animate(envelope, Array.from({length: liftSteps + 1}, (_, step) => {
        const {offset, progress} = liftAt(step);
        return {offset, transform: `translateY(${(envelopeSlips * progress).toFixed(1)}px)`};
      }), lift);
      animate(letter, Array.from({length: liftSteps + 1}, (_, step) => {
        const {offset, progress, sway} = liftAt(step);
        return {offset, transform: `translate(${sway.toFixed(1)}px, ${(-rise * progress).toFixed(1)}px)`};
      }), lift);
      // The card starts towards the eye while the last of the lift is still easing out, so it never stops dead.
      await wait(lift.duration * 0.88);
      perchedBird.classList.remove('is-straining');

      if (!stillOpening()) return;
      const from = letter.getBoundingClientRect();
      stage.style.transform = 'translate(-50%,-50%)';
      const to = stage.getBoundingClientRect();
      flyer = document.createElement('img');
      flyer.src = letter.currentSrc || letter.src;
      flyer.alt = '';
      flyer.className = 'flying-card';
      Object.assign(flyer.style, {left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`});

      body.append(flyer);
      letter.style.visibility = 'hidden';
      const envelopeNow = currentTranslation(envelope).y;
      envelope.getAnimations().forEach(animation => animation.cancel());
      animate(envelope, [{transform: `translateY(${envelopeNow.toFixed(1)}px)`, opacity: 1}, {transform: `translateY(${(envelopeNow + 60).toFixed(1)}px)`, opacity: 0}], {duration: 1000, easing: 'ease-in'});
      animate(sealed, [{opacity: 1}, {opacity: 1, offset: 0.5}, {opacity: 0}], {duration: 1400, delay: 100, easing: 'ease'});
      // blank paper waits under the flight, so nothing of the live page shows behind the printed card
      const veil = document.createElement('div');
      veil.className = 'stage-veil';
      stage.append(veil);
      // uniform scale only: the printed card keeps its proportions and settles centred on the screen
      const fit = Math.min(to.width / from.width, to.height / from.height);
      const landX = to.left + (to.width - from.width * fit) / 2 - from.left;
      const landY = to.top + (to.height - from.height * fit) / 2 - from.top;

      // The bird keeps hold of the card's top edge as it flies to the screen, then lets go and leaves before it lands.
      const birdRect = perchedBird.getBoundingClientRect();
      const carrier = document.createElement('div');
      carrier.className = 'carrying-bird';
      carrier.append(...[...perchedBird.children].map(part => {
        const copy = part.cloneNode(true);
        copy.removeAttribute('style');
        return copy;
      }));
      Object.assign(carrier.style, {left: `${birdRect.left}px`, top: `${birdRect.top}px`, width: `${birdRect.width}px`, height: `${birdRect.height}px`});
      body.append(carrier);
      perchedBird.style.visibility = 'hidden';
      perchedBird.classList.remove('is-flapping', 'is-carrying');
      carrier.classList.add('is-flapping', 'is-carrying');
      const letGoAt = 0.78;
      const carrierPath = Array.from({length: 25}, (_, step) => {
        const time = step / 24;
        const progress = cardFlightProgress(time);
        const cardScale = 1 + progress * (fit - 1);
        let x = progress * landX + (cardScale - 1) * from.width / 2;
        let y = progress * landY;
        let tilt = 0, opacity = 1;
        if (time > letGoAt) {
          const away = (time - letGoAt) / (1 - letGoAt);
          x += away * away * innerWidth * 0.55;
          y -= away * innerHeight * 0.3;
          tilt = -14 * away;
          opacity = 1 - away ** 1.6;
        }
        return {offset: time, transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${tilt.toFixed(1)}deg) scale(${(1 + progress * 0.25).toFixed(3)})`, opacity};
      });
      animate(carrier, carrierPath, {duration: 1600, easing: 'linear'});

      await animate(flyer, [
        {transform: 'translate(0,0) scale(1)'},
        {transform: `translate(${landX.toFixed(1)}px, ${landY.toFixed(1)}px) scale(${fit.toFixed(4)})`}
      ], {duration: 1600, easing: cardFlightEasing}).finished;
      // Hand the emerging card straight to the moving film.
      // The live invitation is revealed only after the film has finished.

    } catch (error) {
      /* an interrupted animation still ends on the opened card */
    }

    if (!stillOpening()) return;
    if (storySeen) {
      finishOpening(flyer);
      showDeck(1);
    } else {
      playStory();
      finishOpening(flyer);
    }
    stage.querySelectorAll('.stage-veil').forEach(veil => veil.remove());
  }

  function finishOpening(flyer) {
    stopEnvelopeFilm();
    $('skip-opening').hidden = true;
    body.classList.remove('is-sealed');
    sealed.hidden = true;
    if (flyer) flyer.remove();
    removeCarryingBirds();
    goToPage(1);
  }

  $('skip-opening').addEventListener('click', () => {
    if (state !== 'opening') return;
    // Cancelling the current await cannot let later opening phases run.
    state = 'deck';
    birdMotion += 1;
    sealed.getAnimations({subtree: true}).forEach(animation => animation.cancel());
    document.querySelectorAll('.flying-card').forEach(card => { card.getAnimations().forEach(animation => animation.cancel()); card.remove(); });
    stage.querySelectorAll('.stage-veil').forEach(veil => veil.remove());
    finishOpening();
    showDeck(1);
  });

  // ---------- our story, full screen ----------
  let releaseFilm = null;
  let storySeen = false;
  let filmSession = 0;

  const filmFinished = () => new Promise(resolve => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      clearTimeout(guard);
      storyVideo.removeEventListener('ended', done);
      storyVideo.removeEventListener('error', done);
      storyVideo.removeEventListener('pause', resumeOrRelease);
      releaseFilm = null;
      resolve();
    };
    const resumeOrRelease = () => {
      if (!filmWanted || storyVideo.ended || document.hidden) return;
      storyVideo.play().catch(done);
    };
    const guard = setTimeout(done, ((storyVideo.duration || 28) + 5) * 1000);
    releaseFilm = done;
    storyVideo.addEventListener('ended', done);
    storyVideo.addEventListener('error', done);
    storyVideo.addEventListener('pause', resumeOrRelease);
  });

  async function playStory() {
    if (state === 'film') return;
    hideGuide();
    state = 'film';
    body.classList.add('is-playing-story');
    storySeen = true;
    noteCardVisit('film', 'started');
    stage.inert = true;
    const session = ++filmSession;
    filmWanted = true;
    chooseStoryLayout();
    applySound();
    filmScreen.hidden = false;
    requestAnimationFrame(() => filmScreen.classList.add('is-visible'));
    try { storyVideo.currentTime = 0; } catch (error) { /* metadata pending */ }
    let played = false;
    try { await Promise.race([storyVideo.play().then(() => { played = true; }), wait(7000)]); } catch (error) { /* retry muted */ }
    if (state !== 'film' || session !== filmSession) return;
    if (!played) {
      try { storyVideo.muted = true; await Promise.race([storyVideo.play(), wait(7000).then(() => { throw new Error('stalled'); })]); played = true; } catch (error) { played = false; }
    }
    if (state !== 'film' || session !== filmSession) return;
    if (played) await filmFinished();
    if (state !== 'film' || session !== filmSession) return;
    endStory();
  }

  function endStory() {
    body.classList.remove('is-playing-story');
    filmWanted = false;
    storyVideo.pause();
    filmScreen.classList.remove('is-visible');
    filmScreen.hidden = true;
    showDeck(currentPage || 1);
    $('swipe-hint').classList.add('is-visible');
    setTimeout(() => $('swipe-hint').classList.remove('is-visible'), 4200);
  }

  function skipFilm() {
    if (state !== 'film') return;
    noteCardVisit('film', 'skipped');
    if (releaseFilm) releaseFilm();
    state = 'deck';
    endStory();
    book.focus({preventScroll: true});
  }
  $('skip-film').addEventListener('click', skipFilm);
  $('story-button').addEventListener('click', () => { startScore(); playStory(); });
  $('rsvp-button').addEventListener('click', () => { goToPage(pageCount); $('rsvp-name').focus({preventScroll: true}); });

  // ---------- close: fold the card back into its envelope ----------
  function resetEnvelope() {
    body.classList.remove('parents-handing-over');
    const flap = $('env-flap'), letter = $('env-letter'), seal = $('env-seal');
    [sealed, envelope, envWrap, flap, letter, seal, $('env-glow'), $('sealed-head'), perchedBird, perchedBirdArt, ...birds.map(bird => bird.element), ...sealedLayers].filter(Boolean).forEach(element => element.getAnimations().forEach(animation => animation.cancel()));
    flap.getAnimations({subtree: true}).forEach(animation => animation.cancel());
    removeCarryingBirds();
    perchedBird.style.visibility = '';
    perchedBirdArt.style.transformOrigin = '';
    seal.style.transformOrigin = '';
    perchedBird.style.transformOrigin = '';
    stopEnvelopeFilm();
    envelope.querySelectorAll('.env-flap-shadow').forEach(shadow => shadow.remove());
    perchedBird.classList.remove('is-flapping', 'is-straining', 'is-carrying');
    delete perchedBird.dataset.pose;
    birdMotion += 1;
    envWrap.style.transform = '';
    sealedLayers.forEach(layer => { layer.style.transform = ''; });
    flap.style.visibility = '';
    letter.style.visibility = '';
    $('env-sparkles').classList.remove('is-burst');
    $('tap-hint').classList.remove('is-hidden');
    envelope.disabled = false;
    sealed.style.opacity = '';
    sealed.hidden = false;
  }
  async function closeCard() {
    if (state !== 'deck') return;
    hideGuide();
    state = 'closing';
    fadeOutScore(500);
    try {
      await animate(stage, [{opacity: 1, transform: getComputedStyle(stage).transform === 'none' ? 'scale(1)' : getComputedStyle(stage).transform}, {opacity: 0, transform: 'scale(.92)'}], {duration: reducedMotion.matches ? 0 : 450, easing: 'ease-in'}).finished;
    } catch (error) { /* fine */ }
    resetEnvelope();
    body.classList.add('is-sealed');
    parallax.on = !reducedMotion.matches;
    state = 'sealed';
    showOpeningGuide();
    stage.getAnimations().forEach(animation => animation.cancel());
    stage.style.transform = '';
    stage.inert = true;
    goToPage(1);
    envelope.focus({preventScroll: true});
    live.textContent = 'The card is back in its envelope. Tap the envelope to open it again.';
  }
  $('close-card').addEventListener('click', closeCard);
  document.addEventListener('visibilitychange', () => {
    if (state === 'deck') {
      if (document.hidden) cancelPageHint();
      else schedulePageHint();
      return;
    }
    if (state !== 'film') return;
    if (document.hidden) storyVideo.pause();
    else if (filmWanted && !storyVideo.ended) storyVideo.play().catch(() => {});
  });

  // ---------- the booklet: pages peel over like paper ----------
  const book = $('book');
  const leaves = [...book.querySelectorAll('.leaf')];
  const pageCount = leaves.length;
  const dots = $('deck-dots');
  let currentPage = 1;
  const bookShade = document.createElement('div');
  bookShade.className = 'book-shade';
  book.append(bookShade);
  const curls = leaves.map(leaf => {
    const curl = document.createElement('div');
    curl.className = 'curl';
    leaf.append(curl);
    return curl;
  });
  const liftShadows = leaves.map(leaf => {
    const shadow = document.createElement('div');
    shadow.className = 'curl-shadow';
    leaf.append(shadow);
    return shadow;
  });

  leaves.forEach((leaf, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Page ${index + 1} of ${pageCount}`);
    dot.addEventListener('click', () => goToPage(index + 1));
    dots.append(dot);
  });

  function setActivePage(n) {
    const changed = currentPage !== n;
    currentPage = n;
    if (state === 'deck') noteCardVisit('page', n);
    if (changed) clearCardSurprise();
    stage.classList.toggle('is-rsvp', n === pageCount);
    if (changed && state === 'deck') {
      cancelPageHint();
    }
    [...dots.children].forEach((dot, index) => {
      dot.classList.toggle('is-active', index === n - 1);
      dot.setAttribute('aria-selected', String(index === n - 1));
    });
    $('deck-prev').disabled = false;
    $('deck-prev').setAttribute('aria-label', n === 1 ? 'Close the invitation into its envelope' : 'Previous page');
    $('deck-next').disabled = n === pageCount;
    $('turn-back-label').textContent = n === 1 ? 'Envelope' : 'Previous';
    $('turn-back').setAttribute('aria-label', n === 1 ? 'Back to the envelope' : 'Back to the previous page');
    $('turn-cue').disabled = n === pageCount;
    const turnCueLabel = $('turn-cue').querySelector('span');
    turnCueLabel.textContent = n === pageCount - 1 ? 'RSVP' : 'Next';
    $('turn-cue').setAttribute('aria-label', n === pageCount - 1 ? 'Turn to the RSVP page' : 'Turn to the next page');
    $('page-count').textContent = `${n} of ${pageCount}`;
    leaves.forEach((leaf, index) => { leaf.setAttribute('aria-hidden', String(index !== n - 1)); leaf.inert = index !== n - 1; });
    $('rsvp-button').classList.toggle('is-hidden', n === pageCount);
  }

  // The bottom-right corner C of a page travels to a point P. The fold is the perpendicular
  // bisector of CP: the part of the page on C's side folds over and lands, mirrored, on P's side.
  function clipRectByLine(W, H, mx, my, nx, ny, keepPositiveSide) {
    const corners = [[0, 0], [W, 0], [W, H], [0, H]];
    const side = ([x, y]) => ((x - mx) * nx + (y - my) * ny) * (keepPositiveSide ? 1 : -1);
    const out = [];
    for (let i = 0; i < 4; i += 1) {
      const a = corners[i], b = corners[(i + 1) % 4];
      const sa = side(a), sb = side(b);
      if (sa >= 0) out.push(a);
      if ((sa >= 0) !== (sb >= 0)) {
        const k = sa / (sa - sb);
        out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
      }
    }
    return out;
  }
  const polygonCss = points => points.length < 3
    ? 'polygon(0 0, 0 0, 0 0)'
    : `polygon(${points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})`;
  function gradientAlong(W, H, vx, vy, mx, my, stops) {
    const angle = Math.atan2(vx, -vy) * 180 / Math.PI;
    const rad = angle * Math.PI / 180;
    const length = Math.abs(W * Math.sin(rad)) + Math.abs(H * Math.cos(rad));
    const foldAt = length / 2 + (mx - W / 2) * vx + (my - H / 2) * vy;
    return `linear-gradient(${angle.toFixed(2)}deg, ${stops(foldAt)})`;
  }

  function paintCurl(index, t, lift) {
    positionPageGuide(index, t, lift);
    const leaf = leaves[index], curl = curls[index], liftShadow = liftShadows[index];
    if (t <= 0 || t >= 1) {
      leaf.style.clipPath = t >= 1 ? 'polygon(0 0, 0 0, 0 0)' : '';
      curl.style.display = 'none';
      liftShadow.style.display = 'none';
      if (flights.size <= 1) bookShade.style.opacity = '0';
      return;
    }
    const W = book.clientWidth, H = book.clientHeight;
    const cx = W, cy = H;
    const px = W - 2 * W * t, py = H - lift * Math.sin(Math.PI * t);
    let nx = px - cx, ny = py - cy;
    const span = Math.hypot(nx, ny) || 1;
    nx /= span; ny /= span;
    const mx = (cx + px) / 2, my = (cy + py) / 2;

    leaf.style.clipPath = polygonCss(clipRectByLine(W, H, mx, my, nx, ny, true));

    curl.style.display = 'block';
    curl.style.clipPath = polygonCss(clipRectByLine(W, H, mx, my, nx, ny, false));
    const dx = -ny, dy = nx;
    const a = 2 * dx * dx - 1, b = 2 * dx * dy, d = 2 * dy * dy - 1;
    const e = mx - (a * mx + b * my), f = my - (b * mx + d * my);
    curl.style.transform = `matrix(${a.toFixed(5)},${b.toFixed(5)},${b.toFixed(5)},${d.toFixed(5)},${e.toFixed(2)},${f.toFixed(2)})`;
    const reach = Math.min(W * 0.34, span / 2);
    curl.style.setProperty('--curl-light', gradientAlong(W, H, -nx, -ny, mx, my, s =>
      `rgba(70,35,40,0) ${(s - 2).toFixed(1)}px, rgba(70,35,40,.42) ${s.toFixed(1)}px, rgba(70,35,40,.14) ${(s + reach * 0.16).toFixed(1)}px, rgba(255,255,255,.34) ${(s + reach * 0.40).toFixed(1)}px, rgba(255,255,255,.08) ${(s + reach * 0.75).toFixed(1)}px, rgba(90,50,55,.16) ${(s + reach).toFixed(1)}px`));

    const openness = Math.sin(Math.PI * t);
    const width = W * (0.06 + 0.26 * openness);
    // the lifted edge of the folded part throws a soft shadow onto the flat page in front of it
    const edge = span / 2;
    liftShadow.style.display = 'block';
    liftShadow.style.backgroundImage = gradientAlong(W, H, nx, ny, mx, my, s =>
      `rgba(60,30,35,0) ${(s + edge - 1).toFixed(1)}px, rgba(60,30,35,${(0.16 + 0.12 * openness).toFixed(3)}) ${(s + edge).toFixed(1)}px, rgba(60,30,35,0) ${(s + edge + width * 0.7).toFixed(1)}px`);
    bookShade.style.zIndex = String(19 - 2 * index);
    bookShade.style.opacity = '1';
    bookShade.style.backgroundImage = gradientAlong(W, H, -nx, -ny, mx, my, s =>
      `rgba(60,30,35,0) ${(s - 1).toFixed(1)}px, rgba(60,30,35,${(0.22 + 0.14 * openness).toFixed(3)}) ${s.toFixed(1)}px, rgba(60,30,35,.08) ${(s + width * 0.45).toFixed(1)}px, rgba(60,30,35,0) ${(s + width).toFixed(1)}px`);
  }

  const flights = new Map();
  const easeOutCubic = k => 1 - Math.pow(1 - k, 3);
  const easeInOutCubic = k => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  function flipLeaf(index, from, to, lift, duration, easing = easeInOutCubic, delay = 0) {
    const leaf = leaves[index];
    const previous = flights.get(index);
    if (previous) cancelAnimationFrame(previous.raf);
    leaf.classList.add('is-turning');
    return new Promise(resolve => {
      const start = performance.now() + delay;
      const finish = () => {
        flights.delete(index);
        leaf.classList.toggle('is-turned', to >= 1);
        leaf.classList.remove('is-turning');
        paintCurl(index, to, lift);
        turning = flights.size > 0;
        resolve();
      };
      if (duration <= 0) { finish(); return; }
      const frame = now => {
        const k = clamp((now - start) / duration, 0, 1);
        if (k > 0) paintCurl(index, from + (to - from) * easing(k), lift);
        if (k < 1) flights.set(index, {raf: requestAnimationFrame(frame)});
        else finish();
      };
      flights.set(index, {raf: requestAnimationFrame(frame)});
      turning = true;
    });
  }

  function goToPage(n, options = {}) {
    if (state !== 'sealed') hideGuide();
    n = clamp(n, 1, pageCount);
    const animate = options.animate ?? (state === 'deck' && !reducedMotion.matches);
    const from = currentPage;
    if (state === 'deck' && from !== n && options.animate !== false) pageGuideLearned = true;
    setActivePage(n);
    if (state === 'deck') schedulePageHint(1800);
    if (!animate || from === n) {
      flights.forEach(flight => cancelAnimationFrame(flight.raf));
      flights.clear();
      turning = false;
      leaves.forEach((leaf, index) => {
        leaf.classList.remove('is-turning');
        leaf.classList.toggle('is-turned', index < n - 1);
        paintCurl(index, index < n - 1 ? 1 : 0, 0);
      });
      return;
    }
    const lift = book.clientHeight * 0.3;
    if (n > from) {
      for (let index = from - 1; index <= n - 2; index += 1) flipLeaf(index, 0, 1, lift, 760, easeInOutCubic, (index - (from - 1)) * 130);
    } else {
      for (let index = from - 2; index >= n - 1; index -= 1) flipLeaf(index, 1, 0, lift, 760, easeInOutCubic, ((from - 2) - index) * 130);
    }
  }

  const turn = {pointerId: null, startX: 0, startY: 0, active: false, closing: false, forward: true, index: -1, t: 0, lift: 0, lastX: 0, lastTime: 0, velocity: 0};
  book.addEventListener('pointerdown', event => {
    cancelPageHint();
    if (state !== 'deck' || event.button !== 0 || turn.pointerId !== null || flights.size > 0) return;
    if (event.target.closest('input, textarea, select, button, a:not(.print-when):not(.print-where), .topbar, .bottombar, .p-copy')) return;
    hideGuide();
    turn.pointerId = event.pointerId;
    turn.startX = event.clientX;
    turn.startY = event.clientY;
    turn.lastX = event.clientX;
    turn.lastTime = event.timeStamp;
    turn.velocity = 0;
    turn.active = false;
    turn.closing = false;
    turn.index = -1;
    turn.vertical = false;
  });
  book.addEventListener('pointermove', event => {
    if (event.pointerId !== turn.pointerId) return;
    const dx = event.clientX - turn.startX;
    const dy = event.clientY - turn.startY;
    if (turn.vertical) { turn.lastY = event.clientY; event.preventDefault(); return; }
    if (!turn.active) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        // Swipe up for the next page (matching the arrow under the card), swipe down to go back. The RSVP page keeps
        // vertical drags for its form, and page 1 has nothing before it.
        const vertical = dy < 0 ? currentPage < pageCount : currentPage > 1 && currentPage < pageCount;
        if (vertical) {
          turn.vertical = true;
          turn.lastY = event.clientY;
          try { book.setPointerCapture(event.pointerId); } catch (error) { /* pointer already gone */ }
          event.preventDefault();
          return;
        }
        turn.pointerId = null; schedulePageHint(5000); return;
      }
      turn.forward = dx < 0;
      turn.closing = !turn.forward && currentPage === 1;
      turn.index = turn.forward ? currentPage - 1 : currentPage - 2;
      if ((!turn.closing && turn.index < 0) || (turn.forward && currentPage === pageCount)) { turn.pointerId = null; schedulePageHint(5000); return; }
      turn.active = true;
      turning = true;
      const localY = event.clientY - book.getBoundingClientRect().top;
      turn.lift = clamp((book.clientHeight - localY) * 0.5, book.clientHeight * 0.08, book.clientHeight * 0.55);
      if (!turn.closing) leaves[turn.index].classList.add('is-turning');
      try { book.setPointerCapture(event.pointerId); } catch (error) { /* pointer already gone */ }
    }
    const elapsed = event.timeStamp - turn.lastTime;
    if (elapsed > 0) turn.velocity = (event.clientX - turn.lastX) / elapsed;
    turn.lastX = event.clientX;
    turn.lastTime = event.timeStamp;
    const travel = book.clientWidth * 0.9;
    turn.t = turn.forward ? clamp(-dx / travel, 0, 1) : 1 - clamp(dx / travel, 0, 1);
    if (!turn.closing) paintCurl(turn.index, turn.t, turn.lift);
    event.preventDefault();
  });
  const endTurn = event => {
    if (event.pointerId !== turn.pointerId) { schedulePageHint(5000); return; }
    turn.pointerId = null;
    if (turn.vertical) {
      turn.vertical = false;
      turn.endedAt = performance.now();
      const travel = turn.lastY - turn.startY;
      if (event.type === 'pointercancel' || Math.abs(travel) < 48) return;
      pageGuideLearned = true;
      goToPage(currentPage + (travel < 0 ? 1 : -1));
      return;
    }
    if (!turn.active || (!turn.closing && turn.index < 0)) { schedulePageHint(5000); return; }
    turn.active = false;
    turn.endedAt = performance.now();
    const flung = Math.abs(turn.velocity) > 0.45;
    let complete;
    if (event.type === 'pointercancel') complete = false;
    else if (turn.forward) complete = flung ? turn.velocity < 0 : turn.t > 0.3;
    else complete = flung ? turn.velocity > 0 : turn.t < 0.7;
    if (turn.closing) {
      // A deliberate backward swipe closes the cover; small drags and cancelled
      // touches leave it open, even if a short movement reports a high velocity.
      const enoughTravel = turn.lastX - turn.startX >= Math.max(36, book.clientWidth * 0.18);
      turn.closing = false;
      turning = false;
      if (complete && enoughTravel) closeCard();
      else schedulePageHint(5000);
      return;
    }
    const target = turn.forward ? (complete ? 1 : 0) : (complete ? 0 : 1);
    const distance = Math.abs(target - turn.t);
    if (complete) pageGuideLearned = true;
    flipLeaf(turn.index, turn.t, target, turn.lift, 260 + 420 * distance, easeOutCubic).then(() => {
      schedulePageHint(complete ? 1800 : 5000);
    });
    if (complete) setActivePage(currentPage + (turn.forward ? 1 : -1));
  };
  // On the window, so a finger or mouse released outside the card still ends the turn (otherwise paging locks up).
  window.addEventListener('pointerup', endTurn);
  window.addEventListener('pointercancel', endTurn);
  book.addEventListener('click', event => { if (turn.active || performance.now() - (turn.endedAt || 0) < 400) event.preventDefault(); }, true);
  function turnFromPageControl(direction) {
    if (direction < 0 && currentPage === 1) { closeCard(); return; }
    goToPage(currentPage + direction, {animate: false});
    book.focus({preventScroll: true});
    announcePage();
  }
  $('deck-prev').addEventListener('click', () => turnFromPageControl(-1));
  $('deck-next').addEventListener('click', () => turnFromPageControl(1));
  const announcePage = () => {
    live.textContent = `Page ${currentPage} of ${pageCount}: ${['Invitation', 'Wedding details', 'Blessings and compliments', 'RSVP'][currentPage - 1]}.`;
  };
  // Quick repeated Previous taps step back a page each, but the one that lands on page 1 mid-flip must not also close the card.
  $('turn-back').addEventListener('click', () => {
    if (state !== 'deck') return;
    if (currentPage === 1) { if (flights.size === 0) closeCard(); return; }
    goToPage(currentPage - 1);
    announcePage();
  });
  $('turn-cue').addEventListener('click', () => {
    if (state !== 'deck' || currentPage >= pageCount) return;
    pageGuideLearned = true;
    goToPage(currentPage + 1);
    announcePage();
  });
  book.addEventListener('keydown', event => {
    if (event.target.closest('input, textarea, select')) return;
    if (event.key === 'ArrowRight') { goToPage(currentPage + 1); event.preventDefault(); }
    if (event.key === 'ArrowLeft') {
      if (currentPage === 1) closeCard();
      else goToPage(currentPage - 1);
      event.preventDefault();
    }
  });

  function showDeck(page = 1) {
    state = 'deck';
    stage.inert = false;
    $('rsvp-button').hidden = false;
    goToPage(page, {animate: false});
    schedulePageHint();
    live.textContent = 'The invitation is open. Swipe to turn the pages of the card. The RSVP is on the last page.';
  }

  // ---------- family photos reveal themselves when the files exist ----------
  document.querySelectorAll('.person[data-photo]').forEach(person => {
    const probe = new Image();
    probe.onload = () => {
      const slot = person.querySelector('.portrait');
      const picture = document.createElement('img');
      picture.src = person.dataset.photo;
      picture.alt = '';
      slot.append(picture);
      slot.hidden = false;
    };
    probe.src = person.dataset.photo;
  });

  // ---------- RSVP ----------
  const form = $('rsvp-form');
  const chip = label => { const button = document.createElement('button'); button.type = 'button'; button.className = 'chip'; button.textContent = label; return button; };

  const meals = ['Parsi non veg', 'Parsi veg', 'Jain veg', 'Veg'];
  const guestRows = $('rsvp-guests');
  const guestDrafts = [];
  let flowStep = 0;
  let firstGuestRenamed = false;
  const readGuest = row => ({name: row.querySelector('.guest-name').value, meal: row.querySelector('.guest-meal').value});

  // owner 6 Dec: a big party typed one guest per screen. Now every guest is one row on a single list, one tap gives
  // everyone the same meal, the keyboard's Next goes to the next name, a pasted list fills a row per name, and names
  // already on the invitation ("Freny & Sohrab Patwa") are filled in.
  function namesOnInvitation() {
    if (invitees.length > 1) return invitees.slice(0, 20);
    if (!guest || /\b(?:family|parivar)\b|^the\s/i.test(guest)) return [];
    const pair = guest.match(/^(.+?)\s+(?:&|and)\s+(.+)$/i);
    if (!pair) return [];
    let [, first, second] = pair.map(part => part.trim());
    if (!/\s/.test(first) && /\s/.test(second)) first = `${first} ${second.split(/\s+/).pop()}`;
    return [first, second];
  }
  const invitedParty = namesOnInvitation();
  invitedParty.forEach((name, i) => { guestDrafts[i] = {name, meal: ''}; });
  if (invitedParty.length > 1) $('rsvp-count').value = String(invitedParty.length);
  const namesPasted = text => String(text || '').split(/\s*(?:[,;\n\r]+|\s&\s|\s+and\s+)\s*/i).map(cleanName).filter(Boolean);

  const mealForAll = $('meal-for-all-choices');
  meals.forEach(meal => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'meal-all-choice';
    button.dataset.meal = meal;
    button.textContent = meal;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      guestRows.querySelectorAll('.guest-meal').forEach(select => { select.value = meal; });
      guestRows.querySelectorAll('.rsvp-person').forEach(row => row.classList.remove('is-missing'));
      syncMealForAll();
      $('rsvp-error').hidden = true;
    });
    mealForAll.append(button);
  });
  function syncMealForAll() {
    const chosen = [...guestRows.querySelectorAll('.guest-meal')].map(select => select.value);
    const shared = chosen.length && chosen.every(meal => meal && meal === chosen[0]) ? chosen[0] : '';
    mealForAll.querySelectorAll('.meal-all-choice').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.meal === shared)));
  }

  function saveDrafts() {
    guestRows.querySelectorAll('.rsvp-person').forEach((row, i) => { guestDrafts[i] = readGuest(row); });
  }
  function setGuestCount(count, {focusRow = -1} = {}) {
    $('rsvp-count').value = String(Math.max(1, Math.min(20, count)));
    syncGuestRows({drafted: true});
    const row = guestRows.children[focusRow];
    if (row) row.querySelector('.guest-name').focus();
  }

  function guestRow(i, count) {
    const row = document.createElement('li');
    row.className = 'rsvp-person';
    const number = document.createElement('span');
    number.className = 'guest-number';
    number.setAttribute('aria-hidden', 'true');
    number.textContent = String(i + 1);
    const input = document.createElement('input');
    input.type = 'text'; input.className = 'guest-name'; input.maxLength = 100; input.required = i === 0;
    input.autocomplete = 'off'; input.name = `guestName${i + 1}`; input.enterKeyHint = i === count - 1 ? 'done' : 'next';
    input.placeholder = i === 0 ? 'Your name' : 'Name (optional)';
    input.setAttribute('aria-label', `Guest ${i + 1} name`);
    input.value = guestDrafts[i]?.name || '';
    if (i === 0) input.addEventListener('input', () => { firstGuestRenamed = true; });
    input.addEventListener('keydown', event => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      const next = guestRows.children[i + 1];
      if (next) next.querySelector('.guest-name').focus();
      else input.blur();
    });
    input.addEventListener('paste', event => {
      const names = namesPasted(event.clipboardData?.getData('text'));
      if (names.length < 2) return;
      event.preventDefault();
      saveDrafts();
      names.slice(0, 20 - i).forEach((name, offset) => { guestDrafts[i + offset] = {name, meal: guestDrafts[i + offset]?.meal || ''}; });
      if (i === 0) firstGuestRenamed = true;
      const filledTo = Math.min(20, i + names.length);
      setGuestCount(Math.max(guestRows.children.length, filledTo), {focusRow: Math.min(filledTo, 19)});
    });
    const meal = document.createElement('select');
    meal.className = 'guest-meal'; meal.name = `guestMeal${i + 1}`; meal.required = true;
    meal.setAttribute('aria-label', `Guest ${i + 1} meal`);
    meal.append(new Option('Meal', ''), ...meals.map(choice => new Option(choice, choice)));
    meal.value = guestDrafts[i]?.meal || '';
    meal.addEventListener('change', () => { row.classList.remove('is-missing'); syncMealForAll(); });
    row.append(number, input, meal);
    if (i > 0) {
      const remove = document.createElement('button');
      remove.type = 'button'; remove.className = 'guest-remove'; remove.textContent = '×';
      remove.setAttribute('aria-label', `Remove guest ${i + 1}`);
      remove.addEventListener('click', () => {
        saveDrafts();
        guestDrafts.splice(i, 1);
        setGuestCount(guestRows.children.length - 1);
        $('rsvp-error').hidden = true;
      });
      row.append(remove);
    }
    return row;
  }

  function syncGuestRows({drafted = false} = {}) {
    const count = Number($('rsvp-count').value);
    if (!Number.isInteger(count) || count < 1 || count > 20) return;
    if (!drafted) saveDrafts();
    guestRows.replaceChildren(...Array.from({length: count}, (_, i) => guestRow(i, count)));
    syncFirstGuest();
    syncTable(count);
    syncMealForAll();
    renderGuestList();
  }

  // The reply screen already asked for a name, so Guest 1 takes it: a party of one only picks a meal, and a larger
  // party sees it filled in (the first name on the invitation when it names two), editable in case it is a family.
  function syncFirstGuest() {
    const firstRow = guestRows.children[0];
    if (!firstRow) return;
    const soloParty = guestRows.children.length === 1;
    const replyName = cleanName($('rsvp-name').value).slice(0, 100);
    const invitationUnchanged = replyName === shownGuest.slice(0, 100);
    if (soloParty) firstGuestRenamed = false;
    if (!firstGuestRenamed) firstRow.querySelector('.guest-name').value = !soloParty && invitationUnchanged && invitedParty.length > 1 ? invitedParty[0] : replyName;
  }
  const guestSurprises = [
    'Solo entry. Main-character energy.',
    'Double trouble. We approve.',
    'Three’s a dance crew!',
    'Four seats. One very loud table.',
    'Five already? Warm up those dance moves.',
    'OH MY GOD, TOO MANY! YOU GUYS HAVE TO DANCE!',
    'Seven! Who’s starting the dance-off?',
    'Eight plates. Zero excuses to sit out.',
    'Nine guests. The dance floor is getting nervous.',
    'We’re going to need more cake!',
    'Eleven! This is officially a squad.',
    'A dozen legends. Save us some cake.',
    'Lucky thirteen. Unlucky for the dessert table.',
    'Fourteen! Turn up the music!',
    'Fifteen! Even the cake wants to dance.',
    'Sixteen! Family group chat: assembled.',
    'Seventeen. The party has backup dancers.',
    'Eighteen! Hope you’ve all rehearsed.',
    'Nineteen! Is this a wedding or a festival?',
    'Full house! Nobody escapes the dance floor.'
  ];
  function celebrateGuestCount(count) {
    if (guestSurprises[count - 1]) celebrateCard(guestSurprises[count - 1], {dance: count >= 6, persistent: true});
  }

  function syncTable(count) {
    const people = $('table-people');
    const previousCount = people.children.length;
    while (people.children.length > count) people.lastElementChild.remove();
    for (let i = 0; i < count; i++) {
      let person = people.children[i];
      if (!person) {
        person = document.createElement('i');
        person.className = 'seat-pip';
        people.append(person);
      }
    }
    [...people.children].forEach((person, index) => person.classList.toggle('is-newest', index === count - 1));
    $('seat-summary').textContent = `${count} ${count === 1 ? 'guest' : 'guests'}`;
    $('seat-remove').disabled = count <= 1;
    $('seat-add').disabled = count >= 20;
    if (flowStep === 1 && count !== previousCount) celebrateGuestCount(count);
  }

  $('rsvp-count').addEventListener('input', () => syncGuestRows());
  [['seat-remove', -1], ['seat-add', 1]].forEach(([id, step]) => {
    $(id).addEventListener('click', () => {
      const current = Number($('rsvp-count').value);
      $('rsvp-count').value = Math.max(1, Math.min(20, (Number.isInteger(current) ? current : 1) + step));
      syncGuestRows();
      $('rsvp-error').hidden = true;
    });
  });
  $('guest-add-row').addEventListener('click', () => {
    saveDrafts();
    setGuestCount(guestRows.children.length + 1, {focusRow: guestRows.children.length});
    $('rsvp-error').hidden = true;
  });
  syncGuestRows();

  function renderGuestList() {
    const count = guestRows.children.length;
    const soloParty = count === 1;
    const panel = guestRows.closest('.rs-step');
    panel.classList.toggle('is-solo', soloParty);
    guestRows.hidden = soloParty;
    $('meal-for-all-label').textContent = soloParty ? 'Your meal' : 'Same meal for everyone?';
    $('guest-add-row').hidden = count >= 20;
    $('guest-add-row').textContent = soloParty ? '+ Add a guest' : '+ Add another guest';
  }
  // owner 6 Dec: the first name matters, the rest are nice to have. A guest left without a name reaches the sheet as
  // "Guest 3 of Meher Irani", so the dashboard still counts their meal.
  function guestsForReply() {
    const people = [...guestRows.children].map(row => { const person = readGuest(row); return {name: cleanName(person.name).slice(0, 100), meal: person.meal}; });
    const leadName = people[0]?.name || '';
    return people.map((person, i) => ({...person, name: person.name || (i > 0 && leadName ? `Guest ${i + 1} of ${leadName}`.slice(0, 100) : '')}));
  }
  function updateNextLabel() {
    $('rs-next').textContent = flowStep === 2 ? 'Review →' : 'Next →';
    $('rs-next').setAttribute('aria-label', flowStep === 2 ? 'Review your reply' : 'Next step');
  }
  function showReplyStep(step) {
    const previousStep = flowStep;
    clearCardSurprise();
    flowStep = step;
    form.querySelectorAll('.rs-step').forEach(panel => { panel.hidden = Number(panel.dataset.step) !== step; panel.scrollTop = 0; });
    const soloParty = Number($('rsvp-count').value) === 1;
    const titles = ['Will you join us?', 'How many guests?', soloParty ? 'Your meal' : 'Names & meals', 'Your reply'];
    const subtitles = ['The best part of our day? Sharing it with you.', 'Add your favourite people to the celebration.', soloParty ? 'Pick your favourite.' : 'One tap for everyone’s meal; names after yours are optional.', 'One last look, then send your love our way.'];
    $('rs-heading').textContent = titles[step];
    $('rs-subtitle').textContent = subtitles[step];
    document.querySelectorAll('.rs-progress span').forEach((item, index) => { item.classList.toggle('is-current', index === Math.min(step, 2)); item.classList.toggle('is-complete', index < Math.min(step, 2)); });
    document.querySelector('.rs-progress span:last-child').textContent = step === 3 ? 'Review' : 'Meals';
    document.querySelectorAll('.rs-progress span').forEach((item, index) => {
      if (index === Math.min(step, 2)) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    });
    $('rs-back').hidden = step === 0;
    $('rs-next').hidden = step === 3;
    $('rsvp-submit').hidden = step !== 3;
    $('rsvp-error').hidden = true;
    if (step === 2) { syncFirstGuest(); renderGuestList(); }
    if (step === 3) {
      const attending = form.attending.value === 'yes';
      const people = [...guestRows.children].map(readGuest);
      $('rs-review-summary').textContent = attending ? `${people.length} ${people.length === 1 ? 'guest attending' : 'guests attending'}` : 'Unable to attend';
      $('rs-review-meals').textContent = attending ? meals.map(meal => { const count = people.filter(person => person.meal === meal).length; return count ? `${count} × ${meal}` : ''; }).filter(Boolean).join('\n') : 'We’ll miss you.';
    }
    updateNextLabel();
    $('rs-heading').focus({preventScroll: true});
    if (step === 1 && previousStep === 0) celebrateGuestCount(Number($('rsvp-count').value));
  }
  function replyError(message, input) {
    $('rsvp-error').textContent = message;
    $('rsvp-error').hidden = false;
    input?.focus({preventScroll: true});
  }
  function advanceReply() {
    if (flowStep === 0) {
      if (!cleanName($('rsvp-name').value)) return replyError('Tell us your name or family name.', $('rsvp-name'));
      if (!form.attending.value) return replyError('Choose whether you’ll be joining us.', form.querySelector('input[name=attending]'));
      return showReplyStep(form.attending.value === 'yes' ? 1 : 3);
    }
    if (flowStep === 1) {
      const count = Number($('rsvp-count').value);
      if (!Number.isInteger(count) || count < 1 || count > 20) return replyError('Choose between 1 and 20 guests.', $('rsvp-count'));
      return showReplyStep(2);
    }
    if (flowStep === 2) {
      const rows = [...guestRows.children];
      const soloParty = rows.length === 1;
      rows.forEach(row => row.classList.remove('is-missing'));
      const unfed = rows.findIndex(row => !meals.includes(readGuest(row).meal));
      if (soloParty && unfed !== -1) return replyError('Choose your meal.', mealForAll.querySelector('button'));
      const leadUnnamed = !cleanName(readGuest(rows[0]).name);
      const missing = leadUnnamed ? {row: rows[0], what: 'name'} : unfed !== -1 ? {row: rows[unfed], what: 'meal'} : null;
      if (missing) {
        const index = rows.indexOf(missing.row);
        missing.row.classList.add('is-missing');
        const mealsLeft = rows.filter(row => !meals.includes(readGuest(row).meal)).length;
        const message = missing.what === 'name' ? 'Add your name on the first line' : `Choose a meal for ${cleanName(readGuest(missing.row).name) || `guest ${index + 1}`}`;
        replyError(missing.what === 'meal' && mealsLeft > 1 ? `${message} (${mealsLeft} meals left).` : `${message}.`, missing.row.querySelector(missing.what === 'name' ? '.guest-name' : '.guest-meal'));
        requestAnimationFrame(() => missing.row.scrollIntoView({block: 'nearest', behavior: reducedMotion.matches ? 'auto' : 'smooth'}));
        return;
      }
      showReplyStep(3);
    }
  }
  $('rs-next').addEventListener('click', advanceReply);
  $('rs-back').addEventListener('click', () => {
    if (flowStep === 3) showReplyStep(form.attending.value === 'yes' ? 2 : 0);
    else showReplyStep(flowStep - 1);
  });
  form.addEventListener('input', () => { $('rsvp-error').hidden = true; });
  form.addEventListener('change', () => { $('rsvp-error').hidden = true; });

  function nextReplyAction() {
    if (flowStep === 3) return [$('rsvp-submit'), 'One tap left: send your reply'];
    if (flowStep > 0) return [$('rs-next'), 'Tap Next to finish your reply'];
    if (!cleanName($('rsvp-name').value)) return [$('rsvp-name'), 'Add your name to RSVP'];
    if (!form.querySelector('input[name="attending"]:checked')) return [form.querySelector('.p-choices'), 'Will you be there? Tap one'];
    return [$('rs-next'), 'Tap Next to finish your reply'];
  }
  function nudgeReply() {
    if (!$('rsvp-done').hidden) return;
    const [target, message] = nextReplyAction();
    $('rsvp-error').textContent = message;
    $('rsvp-error').hidden = false;
    navigator.vibrate?.(35);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shift = x => still ? 'none' : `translateX(${x}px)`;
    target.animate([0, -12, 10, -7, 4, 0].map((x, i) => ({transform: shift(x), boxShadow: i > 0 && i < 5 ? '0 0 0 3px rgba(165,42,64,.45)' : '0 0 0 0 rgba(165,42,64,0)'})), {duration: 650, easing: 'ease-out'});
  }
  const scrollsWithin = node => {
    for (; node && node !== book; node = node.parentElement) {
      if (node.scrollHeight > node.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(node).overflowY)) return true;
    }
    return false;
  };
  let lastPageSwipe = null;
  book.addEventListener('touchstart', event => {
    const touch = event.touches[0];
    lastPageSwipe = currentPage === pageCount && event.touches.length === 1 && !scrollsWithin(event.target) ? {x: touch.clientX, y: touch.clientY} : null;
  }, {passive: true});
  book.addEventListener('touchend', event => {
    if (!lastPageSwipe) return;
    const dx = event.changedTouches[0].clientX - lastPageSwipe.x;
    const dy = event.changedTouches[0].clientY - lastPageSwipe.y;
    lastPageSwipe = null;
    if ((Math.abs(dx) > Math.abs(dy) ? dx : dy) < -48) nudgeReply();
  }, {passive: true});

  function composeReply(reply) {
    const lines = [`RSVP for ${COUPLE}`, `${reply.name}: ${reply.attending ? 'Joyfully attending' : 'Unable to attend'}`];
    if (reply.attending) lines.push(`${reply.partySize} ${reply.partySize === 1 ? 'guest' : 'guests'}`);
    reply.guests.forEach(person => lines.push(`${person.name}: ${person.meal}`));
    if (reply.message) lines.push(`Note: ${reply.message}`);
    return lines.join('\n');
  }

  const whatsappLink = text => `https://wa.me/${RSVP_WHATSAPP.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

  async function sendToEndpoint(reply) {
    // text/plain keeps this a simple CORS request; Google Apps Script cannot answer a preflight.
    // A stalled request would leave the button on "Sending…" for minutes; give up after 20 s so the guest can retry.
    const stop = new AbortController();
    const giveUp = setTimeout(() => stop.abort(), 20000);
    let result;
    try {
      const response = await fetch(RSVP_ENDPOINT, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(reply), signal: stop.signal});
      if (!response.ok) throw new Error(`RSVP endpoint responded ${response.status}`);
      result = await response.json();
    } finally {
      clearTimeout(giveUp);
    }
    if (!result.ok) throw new Error(result.error || 'RSVP endpoint refused the reply');
  }

  function showDone(reply, {sent = false, whatsapp = false, text = ''} = {}) {
    form.hidden = true;
    const done = $('rsvp-done');
    done.hidden = false;
    const handedToGuest = !sent && !whatsapp;
    $('rsvp-done-title').textContent = handedToGuest ? 'Almost there' : reply.attending ? 'See you there' : 'We’ll miss you';
    $('rsvp-done-text').textContent = sent
      ? `Thank you, ${reply.name}. Your reply has reached us.`
      : whatsapp
        ? `Thank you, ${reply.name}. Tap send in WhatsApp to finish. If it didn’t open, tap the button below.`
        : 'Your reply is ready. Send it on WhatsApp to finish.';
    const actions = $('rsvp-done-actions');
    actions.replaceChildren();
    const copyBox = $('rsvp-copy');
    copyBox.hidden = sent;
    if (!sent) {
      copyBox.textContent = text;
      const sendOnWhatsApp = chip('Send on WhatsApp');
      sendOnWhatsApp.classList.add('chip--primary');
      sendOnWhatsApp.addEventListener('click', () => { location.href = whatsappLink(text); });
      actions.append(sendOnWhatsApp);
      if (navigator.share) {
        const share = chip('Share reply');
        share.addEventListener('click', () => navigator.share({text}).catch(() => {}));
        actions.append(share);
      }
      if (navigator.clipboard) {
        const copy = chip('Copy');
        copy.addEventListener('click', async () => {
          try { await navigator.clipboard.writeText(text); copy.textContent = 'Copied'; } catch (error) { copy.textContent = 'Select the text above'; }
        });
        actions.append(copy);
      }
    }
    const edit = chip('Change my reply');
    edit.addEventListener('click', () => { done.hidden = true; form.hidden = false; showReplyStep(0); });
    actions.append(edit);
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (flowStep !== 3) { advanceReply(); return; }
    const error = $('rsvp-error');
    error.hidden = true;
    const name = cleanName($('rsvp-name').value);
    const attending = form.attending.value;
    if (!name) { error.textContent = 'Please tell us your name or family name.'; error.hidden = false; $('rsvp-name').focus(); return; }
    if (!attending) { error.textContent = 'Please let us know whether you can attend.'; error.hidden = false; return; }
    const countValue = Number($('rsvp-count').value);
    if (attending === 'yes' && (!Number.isInteger(countValue) || countValue < 1 || countValue > 20)) { error.textContent = 'How many of you are coming? Enter 1 to 20.'; error.hidden = false; $('rsvp-count').focus(); return; }
    const partySize = attending === 'yes' ? countValue : 0;
    const guests = attending === 'yes' ? guestsForReply() : [];
    if (attending === 'yes') {
      const invalid = guests.findIndex(person => !person.name || !meals.includes(person.meal));
      if (invalid !== -1) {
        showReplyStep(2);
        advanceReply();
        return;
      }
    }
    const reply = {
      guest,
      side: host || '',
      name,
      attending: attending === 'yes',
      partySize,
      guests,
      message: $('rsvp-message').value.trim().slice(0, 300),
      submittedAt: new Date().toISOString()
    };
    const text = composeReply(reply);
    const submit = $('rsvp-submit');
    submit.disabled = true;
    submit.textContent = 'Sending…';
    try {
      if (RSVP_ENDPOINT) {
        await sendToEndpoint(reply);
        noteCardVisit('replied');
        showDone(reply, {sent: true});
      } else if (RSVP_WHATSAPP) {
        window.open(whatsappLink(text), '_blank', 'noopener');
        showDone(reply, {whatsapp: true, text});
      } else {
        showDone(reply, {text});
      }
    } catch (failure) {
      error.textContent = 'We couldn’t send your reply just now. Please try again in a moment.';
      error.hidden = false;
    }
    submit.disabled = false;
    submit.textContent = 'Send our reply';
  });

  // ---------- start ----------
  envelope.addEventListener('click', openEnvelope);
  $('tap-hint').addEventListener('click', openEnvelope);
  goToPage(1);
  const target = location.hash.slice(1);
  if (target === 'rsvp' || target === 'families') {
    hideGuide();
    state = 'opening';
    finishOpening();
    showDeck(target === 'rsvp' ? 4 : 3);
  }
})();
