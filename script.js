(() => {
  'use strict';

  /* =========================================================
     0. AUTO-EXPIRY (12 Feb 2027, 06:00 AM IST)
     ========================================================= */
  const EXPIRY_TIME = new Date('2027-02-12T06:00:00+05:30').getTime();

  function checkExpiry() {
    if (Date.now() >= EXPIRY_TIME) {
      const expired = document.getElementById('expired-screen');
      const main = document.getElementById('storybook');
      const opening = document.getElementById('opening-stage');
      const bgMusic = document.getElementById('bg-music');
      if (bgMusic) { bgMusic.pause(); bgMusic.removeAttribute('src'); }
      if (main) main.remove();
      if (opening) opening.remove();
      document.querySelectorAll('.fab').forEach(el => el.remove());
      if (expired) expired.hidden = false;
      document.body.classList.add('locked');
      return true;
    }
    return false;
  }

  if (checkExpiry()) return;
  setInterval(checkExpiry, 60000);

  /* =========================================================
     1. FAMILY DATA & CONTINUOUS FULL-BLEED EVENTS (GUJARATI)
     ========================================================= */
  const FAMILY_DATA = {
    groom: {
      role: 'વર પક્ષની વિગતો',
      name: 'ચિ. બિપીન',
      parents: 'માતા-પિતા: <strong>જસુબેન</strong> તથા <strong>ટોપણભાઈ પાલાભાઈ જેપાર</strong> નો સુપુત્ર',
      village: 'ગામ: વ્યાર',
      events: [
        { day: '09', month: 'ફેબ્રુઆરી 2027, મંગળવાર', name: 'મંડપ રોપણ', time: 'શુભ મુહૂર્તે', note: 'આશીર્વાદ અને મંગલ શરૂઆત', cls: 'scene-mandap' },
        { day: '10', month: 'ફેબ્રુઆરી 2027, બુધવાર', name: 'ગઢી મુહૂર્ત', time: 'દક્ષાબેનના હસ્તે', note: 'પરિવારના સ્નેહ અને શુભેચ્છાઓ સાથે', cls: 'scene-gadhi' },
        { day: '10', month: 'ફેબ્રુઆરી 2027, બુધવાર', name: 'હલ્દી (પીઠી)', time: 'સાંજે 6:00 વાગ્યે', note: 'સુનહરા રંગો અને ખુશીઓની સાંજ', cls: 'scene-haldi' },
        { day: '11', month: 'ફેબ્રુઆરી 2027, ગુરુવાર', name: 'હસ્ત મેળાપ (શુભ લગ્ન)', time: 'સવારે 9:30 વાગ્યે', note: 'બે હૃદયોનું પવિત્ર મિલન', cls: 'scene-phere' },
        { day: '11', month: 'ફેબ્રુઆરી 2027, ગુરુવાર', name: 'કોથ ભોજન સમારંભ', time: 'સાંજે 8:30 વાગ્યે', note: 'આપશ્રીનું સહકુટુંબ સ્નેહપૂર્ણ સ્વાગત', cls: 'scene-dinner' },
        {
          day: '11',
          month: 'ફેબ્રુઆરી 2027, ગુરુવાર',
          name: 'દાંડિયા રાસ',
          time: 'રાત્રે 12:30 વાગ્યે',
          note: 'સંગીત અને આનંદની રાત્રી',
          highlights: ['ફક્ત ડીજે માથે — કોઈ કલાકાર નહીં', 'વર-કન્યાની ગ્રાન્ડ એન્ટ્રી', 'પરિવારના ખાસ ડાન્સ પર્ફોર્મન્સ'],
          cls: 'scene-dj'
        }
      ],
      boxes: [
        {
          heading: 'રૂડું મામેરું',
          sub: 'ગણેશ નગર નિવાસી (સીજુ પરિવાર)',
          items: [
            'સ્વ. બુદ્ધાભાઈ દાદુભાઈ સીજુ',
            'સ્વ. ધનબાઈ બુદ્ધાભાઈ સીજુ',
            'નાનાશ્રી પાબાભાઈ દાદુભાઈ સીજુ તથા તેમના પત્ની પરમાબેન પાબાભાઈ સીજુ',
            'નાના સ્વ. જુમાભાઈ દાદુભાઈ સીજુ તથા તેમના પત્ની કાનબાઈ જુમાભાઈ સીજુ',
            'મામાશ્રી દામજીભાઈ બુદ્ધાભાઈ સીજુ',
            'મામાશ્રી લક્ષ્મીબેન દામજીભાઈ સીજુ',
            'મામાશ્રી રવિભાઈ પાંચણભાઈ સીજુ'
          ],
          subHeading: 'મામા પુત્ર',
          subItems: [
            'પ્રવીણભાઈ દામજીભાઈ સીજુ તથા તેમના પત્ની રસીલાબેન પ્રવીણભાઈ સીજુ',
            'પ્રકાશભાઈ દામજીભાઈ સીજુ તથા તેમના પત્ની આશાબેન પ્રકાશભાઈ સીજુ',
            'કુમાર મુકેશભાઈ દામજીભાઈ સીજુ'
          ]
        },
        {
          heading: 'બિપીનભાઈનું કુટુંબ',
          sub: 'જેપાર પરિવાર',
          root: 'સ્વ. લખુભાઈ ખેંગારભાઈ જેપાર તથા તેમના પત્ની સ્વ. સામાબેન લખુભાઈ જેપાર',
          subHeading: 'તેમના ૪ સુપુત્રો',
          subItems: [
            'પાલાભાઈ લખુભાઈ જેપાર તથા તેમના પત્ની ભાનાબેન પાલાભાઈ જેપાર',
            'ધીરાભાઈ લખુભાઈ જેપાર તથા તેમના પત્ની સામાબેન ધીરાભાઈ જેપાર',
            'પૂજાભાઈ લખુભાઈ જેપાર તથા તેમના પત્ની પરમાબેન પૂજાભાઈ જેપાર',
            'સ્વ. ચાપશીભાઈ લખુભાઈ જેપાર તથા તેમના પત્ની સ્વ. હીમાબેન ચાપશીભાઈ જેપાર'
          ]
        },
        {
          heading: 'પાલાભાઈ લખુભાઈનો પરિવાર (૪ દીકરા)',
          members: [
            {
              text: 'ટોપણભાઈ પાલાભાઈ જેપાર તથા તેમના પત્ની જસુબેન ટોપણભાઈ જેપાર',
              highlight: true,
              childTitle: 'તેમના ૨ દીકરા:',
              children: [
                'અજયભાઈ ટોપણભાઈ જેપાર તથા તેમના પત્ની શાંતિબેન અજયભાઈ જેપાર',
                '<span class="groom-name-shine">ચિ. બિપીનભાઈ ટોપણભાઈ જેપાર (વરરાજા) &#128081;</span>'
              ]
            },
            { text: 'ડાયાભાઈ પાલાભાઈ જેપાર તથા તેમના પત્ની પ્રેમિલાબેન ડાયાભાઈ જેપાર' },
            { text: 'વીરજીભાઈ પાલાભાઈ જેપાર તથા તેમના પત્ની સ્વ. ચંપાબેન વીરજીભાઈ જેપાર' },
            { text: 'નરશીભાઈ પાલાભાઈ જેપાર તથા તેમના પત્ની હીરાબેન નરશીભાઈ જેપાર' }
          ]
        },
        {
          heading: 'ધીરાભાઈનો પરિવાર (૪ દીકરા)',
          items: [
            'અરવિંદભાઈ ધીરાભાઈ જેપાર તથા તેમના પત્ની દમયંતીબેન અરવિંદભાઈ જેપાર',
            'હીરજીભાઈ ધીરાભાઈ જેપાર તથા તેમના પત્ની ઉમિયાબેન હીરજીભાઈ જેપાર',
            'દેવજીભાઈ ધીરાભાઈ જેપાર તથા તેમના પત્ની નીતાબેન દેવજીભાઈ જેપાર',
            'દામજીભાઈ ધીરાભાઈ જેપાર તથા તેમના પત્ની પૂનમબેન દામજીભાઈ જેપાર'
          ]
        },
        {
          heading: 'પૂજાભાઈનો પરિવાર (૨ દીકરા)',
          items: [
            'માવજીભાઈ પૂજાભાઈ જેપાર તથા તેમના પત્ની કમદાબેન માવજીભાઈ જેપાર',
            'કુમાર જયંતીભાઈ પૂજાભાઈ જેપાર'
          ]
        },
        {
          heading: 'સ્વ. ચાપશીભાઈનો પરિવાર (૩ દીકરા)',
          items: [
            'અજયભાઈ ચાપશીભાઈ જેપાર તથા તેમના પત્ની રમીલાબેન અજયભાઈ જેપાર',
            'હરજીભાઈ ચાપશીભાઈ જેપાર તથા તેમના પત્ની રમીલાબેન હરજીભાઈ જેપાર',
            'કાનજીભાઈ ચાપશીભાઈ જેપાર તથા તેમના પત્ની અનિતાબેન કાનજીભાઈ જેપાર'
          ]
        }
      ]
    },
    bride: {
      role: 'કન્યા પક્ષની વિગતો',
      name: 'ચિ. ભાવના',
      parents: 'માતા-પિતા: <strong>ઉમિયાબેન</strong> તથા <strong>કાંતિભાઈ ખજૂરભાઈ પાયણ</strong> ની સુપુત્રી',
      village: 'ગામ: દેવીસર',
      events: [
        { day: '10', month: 'ફેબ્રુઆરી 2027, બુધવાર', name: 'ગઢી મુહૂર્ત', time: 'સવારે 10:00 વાગ્યે', note: 'મંગલ શુભારંભ અને આશીર્વાદ', cls: 'scene-gadhi' },
        { day: '10', month: 'ફેબ્રુઆરી 2027, બુધવાર', name: 'હલ્દી (પીઠી)', time: 'સવારે', note: 'સુનહરા રંગો અને ખુશીઓનો પ્રસંગ', cls: 'scene-haldi' },
        { day: '10', month: 'ફેબ્રુઆરી 2027, બુધવાર', name: 'ભોજન સમારંભ', time: 'રાત્રે 8:00 વાગ્યે', note: 'આપશ્રીનું સહકુટુંબ સ્નેહપૂર્ણ સ્વાગત', cls: 'scene-dinner' },
        { day: '10', month: 'ફેબ્રુઆરી 2027, બુધવાર', name: 'ડીજે ડાન્સ', time: 'રાત્રે 12:00 વાગ્યે', note: 'સંગીત, નૃત્ય અને આનંદની રાત્રી', cls: 'scene-dj' },
        { day: '11', month: 'ફેબ્રુઆરી 2027, ગુરુવાર', name: 'હસ્ત મેળાપ અને લગ્ન ફેરા', time: 'સવારે 9:30 વાગ્યે', note: 'બે હૃદયોનું પવિત્ર મિલન', cls: 'scene-phere' }
      ],
      boxes: [
        {
          heading: 'રૂડું મામેરું',
          sub: 'ગામ નિરોણા (જોગડિયા પરિવાર)',
          items: [
            'સ્વ. નાના આચાર જોગડિયા',
            'સ્વ. નાની હીરોબેન',
            'સ્વ. મામા મેઘજી આચાર જોગડિયા',
            'મામી હીરાબેન મેઘજી જોગડિયા'
          ],
          subHeading: 'મામાના દીકરા',
          subItems: [
            'મોહન મેઘજી જોગડિયા',
            'કાનજી મેઘજી જોગડિયા',
            'નાનજી મેઘજી જોગડિયા',
            'દિનેશ મેઘજી જોગડિયા તથા તેમના પત્ની ભાવનાબેન દિનેશ જોગડિયા'
          ]
        },
        {
          heading: 'ભાવનાનું કુટુંબ',
          sub: 'પાયણ પરિવાર',
          root: 'દાદા ખજૂરભાઈ કરસનભાઈ પાયણ તથા દાદી તેજાબેન ખજૂરભાઈ પાયણ',
          subHeading: 'પપ્પા - મમ્મી',
          subItems: [
            'પપ્પા: કાંતિભાઈ ખજૂરભાઈ પાયણ • મમ્મી: ઉમિયાબેન કાંતિભાઈ પાયણ'
          ]
        },
        {
          heading: 'ભાઈ - ભાભી',
          items: [
            'મોટા ભાઈ: રમેશભાઈ કાંતિભાઈ પાયણ • ભાભી: હંસાબેન રમેશભાઈ પાયણ',
            'નાનો ભાઈ: જીગ્નેશકુમાર પાયણ'
          ]
        },
        {
          heading: 'મોટા પપ્પા - મોટા મમ્મી',
          items: [
            'મોટા પપ્પા: રવજીભાઈ ખજૂરભાઈ પાયણ • મોટા મમ્મી: લક્ષ્મીબેન રવજીભાઈ પાયણ',
            'મોટા પપ્પા: નાનજીભાઈ ખજૂરભાઈ પાયણ'
          ]
        },
        {
          heading: 'કાકા - કાકી',
          items: [
            'કાકા: નઉભાઈ ખજૂરભાઈ પાયણ • કાકી: સ્વ. હીરાબેન નઉભાઈ પાયણ',
            'કાકા: ગોવિંદભાઈ ખજૂરભાઈ પાયણ • કાકી: ભાવનાબેન ગોવિંદભાઈ પાયણ'
          ]
        }
      ]
    }
  };

  /* =========================================================
     2. SCALLOPED DOOR & RIBBON OPENING SEQUENCE
     ========================================================= */
  const openingStage = document.getElementById('opening-stage');
  const openBowBtn = document.getElementById('open-bow-btn');
  const enterCardBtn = document.getElementById('enter-card-btn');
  const replayBtn = document.getElementById('replay-btn');
  const footerReplayBtn = document.getElementById('footer-replay-btn');
  let timer = null;

  function finishOpening() {
    clearTimeout(timer);
    openingStage.classList.add('finished');
    document.body.classList.remove('locked');
  }

  function startOpening() {
    if (openingStage.classList.contains('unlacing') || openingStage.classList.contains('opened')) return;
    tryStartMusic();
    openingStage.classList.add('unlacing');
    setTimeout(() => {
      openingStage.classList.add('opened');
      timer = setTimeout(finishOpening, 3400);
    }, 520);
  }

  function replayOpening() {
    clearTimeout(timer);
    window.scrollTo({ top: 0, behavior: 'instant' });
    openingStage.classList.remove('finished', 'opened', 'unlacing');
    document.body.classList.add('locked');
  }

  openBowBtn.addEventListener('click', startOpening);
  enterCardBtn.addEventListener('click', finishOpening);
  replayBtn.addEventListener('click', replayOpening);
  footerReplayBtn.addEventListener('click', replayOpening);

  /* =========================================================
     3. CLICK-TO-REVEAL PORTRAIT SWITCHER + FULL-BLEED EVENTS
     ========================================================= */
  const portraitBtns = document.querySelectorAll('.oval-portrait-btn');
  const dynamicStory = document.getElementById('dynamic-story');
  const bannerRole = document.getElementById('banner-role');
  const bannerName = document.getElementById('banner-name');
  const bannerParents = document.getElementById('banner-parents');
  const bannerVillage = document.getElementById('banner-village');
  const fullbleedEvents = document.getElementById('fullbleed-events');
  const familySection = document.getElementById('family-section');

  let activeSide = null;
  let observer = null;

  function observeScenes() {
    const cards = document.querySelectorAll('.fb-scene');
    if (!('IntersectionObserver' in window)) {
      cards.forEach(c => c.classList.add('in-view'));
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }
    cards.forEach(c => observer.observe(c));
  }

  function renderSide(side) {
    if (activeSide === side && !dynamicStory.hidden) {
      activeSide = null;
      dynamicStory.hidden = true;
      portraitBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      return;
    }
    const data = FAMILY_DATA[side];
    if (!data) return;
    activeSide = side;

    portraitBtns.forEach(b => {
      const on = b.dataset.side === side;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });

    bannerRole.textContent = data.role;
    bannerName.textContent = data.name;
    bannerParents.innerHTML = data.parents;
    bannerVillage.textContent = data.village;

    fullbleedEvents.innerHTML = data.events.map(ev => `
      <article class="fb-scene ${ev.cls}">
        <span class="fb-day">${ev.day}</span>
        <span class="fb-month">${ev.month}</span>
        <h4 class="fb-title">${ev.name}</h4>
        <p class="fb-time">${ev.time}</p>
        ${ev.note ? `<p class="fb-note">${ev.note}</p>` : ''}
        ${ev.highlights ? `<ul class="fb-highlights">${ev.highlights.map(h => `<li>${h}</li>`).join('')}</ul>` : ''}
      </article>
    `).join('');

    familySection.innerHTML = data.boxes.map(box => {
      const membersHtml = box.members
        ? `<ul class="box-list">${box.members.map(m => `
            <li class="${m.highlight ? 'highlight-member' : ''}">
              <span>${m.text}</span>
              ${m.children ? `<div class="sub-children"><small>${m.childTitle}</small><ul>${m.children.map(ch => `<li>${ch}</li>`).join('')}</ul></div>` : ''}
            </li>`).join('')}</ul>`
        : '';
      const itemsHtml = box.items
        ? `<ul class="box-list">${box.items.map(i => `<li>${i}</li>`).join('')}</ul>`
        : '';
      const subHtml = box.subItems
        ? `<p class="sub-label">${box.subHeading}</p><ul class="box-list">${box.subItems.map(i => `<li>${i}</li>`).join('')}</ul>`
        : '';
      return `
        <div class="stationery-box">
          <h4 class="box-heading">${box.heading}</h4>
          ${box.sub ? `<p class="box-sub">${box.sub}</p>` : ''}
          ${box.root ? `<p class="box-root">${box.root}</p>` : ''}
          ${membersHtml}
          ${itemsHtml}
          ${subHtml}
        </div>`;
    }).join('');

    dynamicStory.hidden = false;
    observeScenes();
    dynamicStory.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  portraitBtns.forEach(btn => btn.addEventListener('click', () => renderSide(btn.dataset.side)));

  /* =========================================================
     4. LIVE COUNTDOWN (11 Feb 2027, 00:00 IST)
     ========================================================= */
  const targetTime = new Date('2027-02-11T00:00:00+05:30').getTime();
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');

  function pad(n) { return String(n).padStart(2, '0'); }

  function updateCountdown() {
    const diff = Math.max(0, targetTime - Date.now());
    cdDays.textContent = pad(Math.floor(diff / 86400000));
    cdHours.textContent = pad(Math.floor((diff / 3600000) % 24));
    cdMins.textContent = pad(Math.floor((diff / 60000) % 60));
    cdSecs.textContent = pad(Math.floor((diff / 1000) % 60));
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* =========================================================
     5. BACKGROUND MUSIC
     ========================================================= */
  const musicBtn = document.getElementById('music-toggle');
  const bgMusic = document.getElementById('bg-music');
  let musicPlaying = false;
  if (bgMusic) bgMusic.volume = 0.85;

  function tryStartMusic() {
    if (!bgMusic || musicPlaying) return;
    bgMusic.play().then(() => {
      musicPlaying = true;
      musicBtn.classList.add('playing');
    }).catch(() => {});
  }

  function stopMusic() {
    if (!bgMusic) return;
    bgMusic.pause();
    musicPlaying = false;
    musicBtn.classList.remove('playing');
  }

  musicBtn.addEventListener('click', () => (musicPlaying ? stopMusic() : tryStartMusic()));

  /* =========================================================
     6. LIGHTBOX
     ========================================================= */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  document.querySelectorAll('.photo-tile').forEach(btn => {
    btn.addEventListener('click', () => {
      lightboxImg.src = btn.dataset.full;
      lightbox.hidden = false;
    });
  });
  document.getElementById('lightbox-close').addEventListener('click', () => { lightbox.hidden = true; });
  lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.hidden = true; });

  /* =========================================================
     7. SHARE & ANONYMOUS LIVE COUNTER (?stats=1)
     ========================================================= */
  const COUNTER_NS = 'bipin-bhavna-wedding-2027';
  const viewCountEl = document.getElementById('view-count');
  const shareCountEl = document.getElementById('share-count');
  const statsBar = document.getElementById('stats-bar');
  const ownerModal = document.getElementById('owner-stats-modal');
  const ownerViewsEl = document.getElementById('owner-views');
  const ownerSharesEl = document.getElementById('owner-shares');
  const toastMsg = document.getElementById('toast-msg');
  const isOwnerView = new URLSearchParams(window.location.search).get('stats') === '1';

  function displayStats(v, s) {
    if (v != null) { viewCountEl.textContent = v; ownerViewsEl.textContent = v; }
    if (s != null) { shareCountEl.textContent = s; ownerSharesEl.textContent = s; }
    statsBar.hidden = false;
  }

  async function apiCounter(key, action = 'get') {
    const url = action === 'up'
      ? `https://api.counterapi.dev/v1/${COUNTER_NS}/${key}/up`
      : `https://api.counterapi.dev/v1/${COUNTER_NS}/${key}/`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('err');
    const data = await res.json();
    return typeof data.count === 'number' ? data.count : null;
  }

  async function trackShare() {
    try { displayStats(null, await apiCounter('shares', 'up')); } catch {}
  }

  document.getElementById('whatsapp-btn').addEventListener('click', () => {
    trackShare();
    const msg = `શુભ વિવાહ: બિપીન & ભાવના\nતારીખ: 11 ફેબ્રુઆરી 2027, ગુરુવાર\nઅમારા આંગણે યોજાનાર શુભ લગ્ન પ્રસંગે આપશ્રીને સહકુટુંબ પધારવા હાર્દિક નિમંત્રણ છે.\n${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });

  document.getElementById('share-btn').addEventListener('click', async () => {
    trackShare();
    try {
      await navigator.clipboard.writeText(window.location.href);
      toastMsg.textContent = '✓ લિંક કોપી થઈ ગઈ છે!';
    } catch {
      toastMsg.textContent = 'લિંક શેર કરવા URL કોપી કરો.';
    }
    setTimeout(() => { toastMsg.textContent = ''; }, 2800);
  });

  document.getElementById('owner-stats-close').addEventListener('click', () => { ownerModal.hidden = true; });

  (async () => {
    try {
      const v = await apiCounter('views', isOwnerView ? 'get' : 'up');
      const s = await apiCounter('shares', 'get');
      displayStats(v, s);
    } catch {
      displayStats('—', '—');
    }
    if (isOwnerView) ownerModal.hidden = false;
  })();
})();
