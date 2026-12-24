(() => {
  'use strict';

  /* =========================================================
     0. AUTOMATIC EXPIRY (12 Feb 2027, 06:00 AM IST)
     After this time, hides the entire card, photos, video & audio
     ========================================================= */
  const EXPIRY_TIME = new Date('2027-02-12T06:00:00+05:30').getTime();

  function checkExpiry() {
    if (Date.now() >= EXPIRY_TIME) {
      const expiredScreen = document.getElementById('expired-screen');
      const mainInvite = document.getElementById('main-invite');
      const curtainStage = document.getElementById('curtain-stage');
      const bgMusic = document.getElementById('bg-music');
      const musicBtn = document.getElementById('music-toggle');
      const replayBtn = document.getElementById('replay-btn');
      const petals = document.getElementById('petals-canvas');
      if (bgMusic) { bgMusic.pause(); bgMusic.removeAttribute('src'); }
      if (mainInvite) mainInvite.remove();
      if (curtainStage) curtainStage.remove();
      if (musicBtn) musicBtn.remove();
      if (replayBtn) replayBtn.remove();
      if (petals) petals.remove();
      if (expiredScreen) expiredScreen.hidden = false;
      document.body.classList.add('locked');
      return true;
    }
    return false;
  }

  if (checkExpiry()) return;
  setInterval(checkExpiry, 60000);

  /* =========================================================
     1. FAMILY DETAILS & EVENTS DATA (GUJARATI)
     Easy to edit anytime with village names / extra events!
     ========================================================= */
  const FAMILY_DATA = {
    groom: {
      badge: 'વર પક્ષની વિગતો',
      title: 'ચિ. બિપીન',
      parents: 'માતા-પિતા: <strong>જસુબેન</strong> તથા <strong>ટોપણભાઈ પાલાભાઈ જેપાર</strong> નો સુપુત્ર',
      village: 'ગામ: વ્યાર',
      eventsHeading: 'શુભ પ્રસંગો • વર પક્ષ',
      events: [
        {
          icon: '🌼',
          name: 'હલ્દી (પીઠી)',
          time: '10 ફેબ્રુઆરી 2027, બુધવાર • સાંજે 6:00 વાગ્યે'
        },
        {
          icon: '💍',
          name: 'શુભ લગ્ન (હસ્ત મેળાપ)',
          time: '11 ફેબ્રુઆરી 2027, ગુરુવાર'
        },
        {
          icon: '💃',
          name: 'દાંડિયા રાસ',
          time: '11 ફેબ્રુઆરી 2027 • રાત્રે 12:00 વાગ્યે',
          highlights: [
            'વર-કન્યાની ગ્રાન્ડ એન્ટ્રી',
            'પરિવારના ખાસ ડાન્સ પર્ફોર્મન્સ'
          ]
        }
      ]
    },
    bride: {
      badge: 'કન્યા પક્ષની વિગતો',
      title: 'ચિ. ભાવના',
      parents: 'માતા-પિતા: <strong>ઉમિયાબેન</strong> તથા <strong>કાંતિભાઈ ખજૂરભાઈ પાયણ</strong> ની સુપુત્રી',
      village: 'ગામ: દેવીસર',
      eventsHeading: 'શુભ પ્રસંગો • કન્યા પક્ષ',
      events: [
        {
          icon: '🌼',
          name: 'હલ્દી (પીઠી)',
          time: '10 ફેબ્રુઆરી 2027, બુધવાર • સાંજે 6:00 વાગ્યે'
        },
        {
          icon: '💍',
          name: 'શુભ લગ્ન (હસ્ત મેળાપ)',
          time: '11 ફેબ્રુઆરી 2027, ગુરુવાર'
        }
      ]
    }
  };

  /* =========================================================
     2. OPENING LACE-UP RIBBON CURTAIN REVEAL
     ========================================================= */
  const curtainStage = document.getElementById('curtain-stage');
  const ribbonTrigger = document.getElementById('ribbon-trigger');
  const skipGaneshaBtn = document.getElementById('skip-ganesha-btn');
  const replayBtn = document.getElementById('replay-btn');
  const footerReplayBtn = document.getElementById('footer-replay-btn');

  let revealTimer = null;

  function finishCurtainReveal() {
    clearTimeout(revealTimer);
    curtainStage.classList.add('finished');
    document.body.classList.remove('locked');
  }

  function openCurtain() {
    if (curtainStage.classList.contains('unlacing') || curtainStage.classList.contains('opened')) return;
    // Start subtle chime on user gesture
    tryStartMusic();

    curtainStage.classList.add('unlacing');
    setTimeout(() => {
      curtainStage.classList.add('opened');
      boostPetals();
      revealTimer = setTimeout(finishCurtainReveal, 3600);
    }, 650);
  }

  function replayCurtain() {
    clearTimeout(revealTimer);
    window.scrollTo({ top: 0, behavior: 'instant' });
    curtainStage.classList.remove('finished', 'opened', 'unlacing');
    document.body.classList.add('locked');
    // Reset door bow too so they can enjoy it again
    doorOverlay.classList.remove('open');
  }

  ribbonTrigger.addEventListener('click', openCurtain);
  skipGaneshaBtn.addEventListener('click', finishCurtainReveal);
  replayBtn.addEventListener('click', replayCurtain);
  footerReplayBtn.addEventListener('click', replayCurtain);

  /* =========================================================
     3. SECOND RIBBON BOW DOORS ("અમારું નિમંત્રણ")
     ========================================================= */
  const doorOverlay = document.getElementById('door-overlay');
  const doorBowBtn = document.getElementById('door-bow-btn');

  doorBowBtn.addEventListener('click', () => {
    doorOverlay.classList.add('open');
    boostPetals();
  });

  /* =========================================================
     4. INTERACTIVE GROOM / BRIDE PHOTO SWITCHER
     ========================================================= */
  const portraitButtons = document.querySelectorAll('.portrait-card');
  const detailsPanel = document.getElementById('details-panel');
  const panelBadge = document.getElementById('panel-badge');
  const panelTitle = document.getElementById('panel-title');
  const panelParents = document.getElementById('panel-parents');
  const panelVillage = document.getElementById('panel-village');
  const eventsHeading = document.getElementById('events-heading');
  const eventsList = document.getElementById('events-list');

  function renderSide(side) {
    const data = FAMILY_DATA[side];
    if (!data) return;

    portraitButtons.forEach(btn => {
      const isActive = btn.dataset.side === side;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    detailsPanel.classList.add('fade-swap');
    setTimeout(() => {
      panelBadge.textContent = data.badge;
      panelTitle.textContent = data.title;
      panelParents.innerHTML = data.parents;
      panelVillage.textContent = data.village;
      eventsHeading.textContent = data.eventsHeading;

      eventsList.innerHTML = data.events
        .map(ev => {
          const highlightsHtml = ev.highlights
            ? `<ul class="event-highlights">${ev.highlights.map(h => `<li>&#10024; ${h}</li>`).join('')}</ul>`
            : '';
          return `
          <div class="event-item">
            <span class="event-icon" aria-hidden="true">${ev.icon}</span>
            <div class="event-info">
              <strong>${ev.name}</strong>
              <span>${ev.time}</span>
              ${highlightsHtml}
            </div>
          </div>`;
        })
        .join('');

      detailsPanel.classList.remove('fade-swap');
    }, 180);
  }

  portraitButtons.forEach(btn => {
    btn.addEventListener('click', () => renderSide(btn.dataset.side));
  });
  renderSide('groom');

  /* =========================================================
     5. FEBRUARY 2027 CALENDAR INSIDE EMBROIDERY HOOP
     Feb 1, 2027 is a Monday (index 0 in Mon-Sun grid)
     ========================================================= */
  const calDates = document.getElementById('cal-dates');
  const WEDDING_DAY = 11;
  const DAYS_IN_FEB_2027 = 28;
  let calHtml = '';
  for (let d = 1; d <= DAYS_IN_FEB_2027; d++) {
    const cls = d === WEDDING_DAY ? 'wedding-day' : '';
    calHtml += `<span class="${cls}">${d}</span>`;
  }
  calDates.innerHTML = calHtml;

  /* =========================================================
     6. LIVE COUNTDOWN TIMER (11 Feb 2027, 00:00 IST)
     ========================================================= */
  const targetTime = new Date('2027-02-11T00:00:00+05:30').getTime();
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, targetTime - now);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    cdDays.textContent = pad(days);
    cdHours.textContent = pad(hours);
    cdMins.textContent = pad(mins);
    cdSecs.textContent = pad(secs);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* =========================================================
     7. FALLING ICE-BLUE & BLUSH PETALS (CANVAS)
     ========================================================= */
  const canvas = document.getElementById('petals-canvas');
  const ctx = canvas.getContext('2d');
  let petals = [];
  const petalColors = ['#d4eaf7', '#f7dce3', '#eef6fc', '#f8ebd1', '#b9d9eb'];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function makePetal(randomY = true) {
    return {
      x: Math.random() * canvas.width,
      y: randomY ? Math.random() * canvas.height : -20,
      size: 4.5 + Math.random() * 5.5,
      speedY: 0.55 + Math.random() * 1.15,
      speedX: (Math.random() - 0.5) * 0.7,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.03,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
      opacity: 0.55 + Math.random() * 0.4
    };
  }

  for (let i = 0; i < 24; i++) petals.push(makePetal(true));

  function boostPetals() {
    for (let i = 0; i < 18; i++) petals.push(makePetal(false));
    if (petals.length > 52) petals = petals.slice(-52);
  }

  function animatePetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of petals) {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.y * 0.015) * 0.4;
      p.rot += p.rotSpeed;

      if (p.y > canvas.height + 20) {
        p.y = -18;
        p.x = Math.random() * canvas.width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(animatePetals);
  }
  animatePetals();

  /* =========================================================
     8. BACKGROUND HINDI SONG (FROM REFERENCE VIDEO)
     Starts automatically on ribbon tap & toggles with FAB
     ========================================================= */
  const musicBtn = document.getElementById('music-toggle');
  const bgMusic = document.getElementById('bg-music');
  const weddingVideo = document.getElementById('wedding-video');
  let musicPlaying = false;

  if (bgMusic) {
    bgMusic.volume = 0.85;
  }

  function tryStartMusic() {
    if (!bgMusic || musicPlaying) return;
    bgMusic.play().then(() => {
      musicPlaying = true;
      musicBtn.classList.add('playing');
    }).catch(() => {
      // Browser blocked autoplay; user can tap music button
    });
  }

  function stopMusic() {
    if (!bgMusic) return;
    bgMusic.pause();
    musicPlaying = false;
    musicBtn.classList.remove('playing');
  }

  musicBtn.addEventListener('click', () => {
    if (musicPlaying) stopMusic();
    else tryStartMusic();
  });

  // Pause background song when user plays the wedding video
  if (weddingVideo) {
    weddingVideo.addEventListener('play', () => {
      if (musicPlaying) stopMusic();
    });
  }

  /* =========================================================
     9. GALLERY LIGHTBOX
     ========================================================= */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.gallery-item').forEach(btn => {
    btn.addEventListener('click', () => {
      lightboxImg.src = btn.dataset.full;
      lightbox.hidden = false;
    });
  });

  lightboxClose.addEventListener('click', () => { lightbox.hidden = true; });
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) lightbox.hidden = true;
  });

  /* =========================================================
     10. SHARE / COPY LINK BUTTON
     ========================================================= */
  const shareBtn = document.getElementById('share-btn');
  const whatsappBtn = document.getElementById('whatsapp-btn');
  const toastMsg = document.getElementById('toast-msg');

  whatsappBtn.addEventListener('click', () => {
    const msg = `॥ શ્રી ગણેશાય નમઃ ॥\nશુભ વિવાહ: બિપીન & ભાવના\nતારીખ: ૧૧ ફેબ્રુઆરી ૨૦૨૭, ગુરુવાર\nઅમારા આંગણે યોજાનાર શુભ લગ્ન પ્રસંગે આપશ્રીને સહકુટુંબ પધારવા હાર્દિક નિમંત્રણ છે.\n${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });

  shareBtn.addEventListener('click', async () => {
    const shareData = {
      title: 'શુભ વિવાહ | બિપીન & ભાવના',
      text: '૧૧ ફેબ્રુઆરી ૨૦૨૭ - બિપીન અને ભાવનાના શુભ લગ્ન પ્રસંગે આપશ્રીને સહકુટુંબ પધારવા હાર્દિક નિમંત્રણ છે.',
      url: window.location.href
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toastMsg.textContent = '✓ લિંક કોપી થઈ ગઈ છે!';
        setTimeout(() => { toastMsg.textContent = ''; }, 2800);
      }
    } catch {
      toastMsg.textContent = 'લિંક શેર કરવા URL કોપી કરો.';
      setTimeout(() => { toastMsg.textContent = ''; }, 2800);
    }
  });
})();
