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
          day: '09',
          month: 'ફેબ્રુઆરી 2027, મંગળવાર',
          name: 'મંડપ રોપણ',
          time: 'શુભ મુહૂર્તે',
          note: 'આશીર્વાદ અને મંગલ શરૂઆત',
          theme: 'theme-sage'
        },
        {
          day: '10',
          month: 'ફેબ્રુઆરી 2027, બુધવાર',
          name: 'ઘડી મુહૂર્ત',
          time: 'સવારે 9:30 વાગ્યે • દક્ષાબેનના હસ્તે',
          note: 'પરિવારના સ્નેહ અને શુભેચ્છાઓ સાથે',
          theme: 'theme-ivory'
        },
        {
          day: '10',
          month: 'ફેબ્રુઆરી 2027, બુધવાર',
          name: 'હલ્દી (પીઠી)',
          time: 'સવારે 10:30 વાગ્યે',
          note: 'સુનહરા રંગો અને ખુશીઓનો પ્રસંગ',
          theme: 'theme-haldi'
        },
        {
          day: '11',
          month: 'ફેબ્રુઆરી 2027, ગુરુવાર',
          name: 'હસ્ત મેળાપ (શુભ લગ્ન)',
          time: 'સવારે 9:30 વાગ્યે',
          note: 'બે હૃદયોનું પવિત્ર મિલન',
          theme: 'theme-ice'
        },
        {
          day: '11',
          month: 'ફેબ્રુઆરી 2027, ગુરુવાર',
          name: 'કોથ ભોજન સમારંભ',
          time: 'સાંજે 8:30 વાગ્યે',
          note: 'આપશ્રીનું સહકુટુંબ સ્નેહપૂર્ણ સ્વાગત',
          theme: 'theme-twilight'
        },
        {
          day: '11',
          month: 'ફેબ્રુઆરી 2027, ગુરુવાર',
          name: 'દાંડિયા રાસ',
          time: 'રાત્રે 12:30 વાગ્યે',
          note: 'સંગીત અને આનંદની રાત્રી',
          highlights: [
            'ફક્ત ડીજે માથે — કોઈ કલાકાર નહીં',
            'વર-કન્યાની ગ્રાન્ડ એન્ટ્રી',
            'પરિવારના ખાસ ડાન્સ પર્ફોર્મન્સ'
          ],
          theme: 'theme-midnight'
        }
      ],
      mameru: {
        title: 'રૂડું મામેરું',
        subtitle: 'ગણેશ નગર નિવાસી (સીજુ પરિવાર)',
        members: [
          'સ્વ. બુધ્ધાભાઈ દાદાભાઈ સીજુ • સ્વ. ધનબાઈ બુધ્ધાભાઈ સીજુ',
          'નાનાશ્રી પાબાભાઈ દાદાભાઈ સીજુ • પરમાબેન પાબાભાઈ સીજુ',
          'નાના સ્વ. જુમાભાઈ ડોસાભાઈ સીજુ • કાનબાઈ જુમાભાઈ સીજુ',
          'નાના સ્વ. પચાણભાઈ દાદાભાઈ સીજુ • ધનબાઈ પચાણભાઈ સીજુ',
          'મામાશ્રી દામજીભાઈ બુધ્ધાભાઈ સીજુ',
          'મામાશ્રી લક્ષ્મીબેન દામજીભાઈ સીજુ',
          'મામાશ્રી રવિભાઈ પચાણભાઈ સીજુ'
        ],
        cousinsTitle: 'મામા પુત્ર',
        cousins: [
          'પ્રવીણભાઈ દામજીભાઈ સીજુ • રસીલાબેન પ્રવીણભાઈ સીજુ',
          'પ્રકાશભાઈ દામજીભાઈ સીજુ • આશાબેન પ્રકાશભાઈ સીજુ',
          'કુમાર મુકેશભાઈ દામજીભાઈ સીજુ'
        ]
      },
      family: {
        title: 'બિપીનભાઈનું કુટુંબ',
        subtitle: 'જેપાર પરિવાર',
        roots: 'સ્વ. લખુભાઈ ખેંગારભાઈ જેપાર • સ્વ. સામાબેન લખુભાઈ જેપાર',
        sonsTitle: 'તેમના ૪ સુપુત્રો',
        sons: [
          'પાલાભાઈ લખુભાઈ જેપાર • ભાનાબેન પાલાભાઈ જેપાર',
          'ધીરાભાઈ લખુભાઈ જેપાર • સામાબેન ધીરાભાઈ જેપાર',
          'પૂજાભાઈ લખુભાઈ જેપાર • પરમાબેન પૂજાભાઈ જેપાર',
          'સ્વ. ચાપશીભાઈ લખુભાઈ જેપાર • સ્વ. હીમાબેન ચાપશીભાઈ જેપાર'
        ],
        branches: [
          {
            heading: 'પાલાભાઈ લખુભાઈનો પરિવાર (૪ દીકરા)',
            members: [
              {
                text: 'ટોપણભાઈ પાલાભાઈ જેપાર • જસુબેન ટોપણભાઈ જેપાર',
                highlight: true,
                subTitle: 'તેમના ૨ દીકરા:',
                children: [
                  'અજયભાઈ ટોપણભાઈ જેપાર • શાંતિબેન અજયભાઈ જેપાર',
                  '<span class="groom-name-shine">ચિ. બિપીનભાઈ ટોપણભાઈ જેપાર (વરરાજા) &#128081;</span>'
                ]
              },
              { text: 'ડાયાભાઈ પાલાભાઈ જેપાર • પ્રેમિલાબેન ડાયાભાઈ જેપાર' },
              { text: 'વીરજીભાઈ પાલાભાઈ જેપાર • સ્વ. ચંપાબેન વીરજીભાઈ જેપાર' },
              { text: 'નરશીભાઈ પાલાભાઈ જેપાર • હીરાબેન નરશીભાઈ જેપાર' }
            ]
          },
          {
            heading: 'ધીરાભાઈનો પરિવાર (૪ દીકરા)',
            members: [
              { text: 'અરવિંદભાઈ ધીરાભાઈ જેપાર • દમયંતીબેન અરવિંદભાઈ જેપાર' },
              { text: 'હીરજીભાઈ ધીરાભાઈ જેપાર • ઉમિયાબેન હીરજીભાઈ જેપાર' },
              { text: 'દેવજીભાઈ ધીરાભાઈ જેપાર • નીતાબેન દેવજીભાઈ જેપાર' },
              { text: 'દામજીભાઈ ધીરાભાઈ જેપાર • પૂનમબેન દામજીભાઈ જેપાર' }
            ]
          },
          {
            heading: 'પૂજાભાઈનો પરિવાર (૨ દીકરા)',
            members: [
              { text: 'માવજીભાઈ પૂજાભાઈ જેપાર • કમદાબેન માવજીભાઈ જેપાર' },
              { text: 'કુમાર જયંતીભાઈ પૂજાભાઈ જેપાર' }
            ]
          },
          {
            heading: 'સ્વ. ચાપશીભાઈનો પરિવાર (૩ દીકરા)',
            members: [
              { text: 'અજયભાઈ ચાપશીભાઈ જેપાર • રમીલાબેન અજયભાઈ જેપાર' },
              { text: 'હરજીભાઈ ચાપશીભાઈ જેપાર • રમીલાબેન હરજીભાઈ જેપાર' },
              { text: 'કાનજીભાઈ ચાપશીભાઈ જેપાર • અનિતાબેન કાનજીભાઈ જેપાર' }
            ]
          },
          {
            heading: 'રામજીભાઈ પાલાભાઈ જેપારનો પરિવાર (૩ દીકરા)',
            members: [
              { text: 'રામજીભાઈ પાલાભાઈ જેપાર • વાલુબેન રામજીભાઈ જેપાર' },
              { text: 'સવજીભાઈ રામજીભાઈ જેપાર • વાલુબેન સવજીભાઈ જેપાર' },
              { text: 'કુમાર ગોપાલભાઈ રામજીભાઈ જેપાર' },
              { text: 'મનોજભાઈ રામજીભાઈ જેપાર' }
            ]
          },
          {
            heading: 'પ્રિય બહેનો',
            members: [
              { text: 'દક્ષાબેન' },
              { text: 'વર્ષાબેન' },
              { text: 'નિશાબેન' },
              { text: 'વનિતાબેન' },
              { text: 'લક્ષ્મીબેન' },
              { text: 'કાવ્યા' },
              { text: 'ફાલ્ગુની' },
              { text: 'અલ્કા' },
              { text: 'કુમકુમ' },
              { text: 'રોશની' },
              { text: 'ભૂમિકા' },
              { text: 'ખુશી' }
            ]
          },
          {
            heading: 'પ્રિય નાના ભાઈ અને ભતીજે',
            members: [
              { text: 'રાહુલ' },
              { text: 'કશ્યપ' },
              { text: 'શ્રેયાંશ' },
              { text: 'ઋત્વિક' },
              { text: 'અયાંશ' },
              { text: 'નક્ષુ' },
              { text: 'દિલશાન ડાયા' },
              { text: 'દિલશાન માવજી' },
              { text: 'વંશ' }
            ],
            poem: '“અમારા કાકા અને કાકીના લગ્નમાં આવજો રે,\nમીઠાં ગીતો ગાઈને ખુશીઓ મનાવજો રે,\nઢોલ-શરણાઈના તાલે સૌ નાચજો રે,\nઆશીર્વાદ અને સ્નેહ વરસાવજો રે!”'
          }
        ]
      }
    },
    bride: {
      badge: 'કન્યા પક્ષની વિગતો',
      title: 'ચિ. ભાવના',
      parents: 'માતા-પિતા: <strong>ઉમિયાબેન</strong> તથા <strong>કાંતિભાઈ ખજૂરભાઈ પાયણ</strong> ની સુપુત્રી',
      village: 'ગામ: દેવીસર',
      eventsHeading: 'શુભ પ્રસંગો • કન્યા પક્ષ',
      events: [
        {
          day: '10',
          month: 'ફેબ્રુઆરી 2027, બુધવાર',
          name: 'ઘડી મુહૂર્ત',
          time: 'સવારે 10:00 વાગ્યે',
          note: 'મંગલ શુભારંભ અને આશીર્વાદ',
          theme: 'theme-ivory'
        },
        {
          day: '10',
          month: 'ફેબ્રુઆરી 2027, બુધવાર',
          name: 'હલ્દી (પીઠી)',
          time: 'સવારે',
          note: 'સુનહરા રંગો અને ખુશીઓનો પ્રસંગ',
          theme: 'theme-haldi'
        },
        {
          day: '10',
          month: 'ફેબ્રુઆરી 2027, બુધવાર',
          name: 'ભોજન સમારંભ',
          time: 'રાત્રે 8:00 વાગ્યે',
          note: 'આપશ્રીનું સહકુટુંબ સ્નેહપૂર્ણ સ્વાગત',
          theme: 'theme-twilight'
        },
        {
          day: '10',
          month: 'ફેબ્રુઆરી 2027, બુધવાર',
          name: 'ડીજે ડાન્સ',
          time: 'રાત્રે 12:00 વાગ્યે',
          note: 'સંગીત, નૃત્ય અને આનંદની રાત્રી',
          theme: 'theme-midnight'
        },
        {
          day: '11',
          month: 'ફેબ્રુઆરી 2027, ગુરુવાર',
          name: 'હસ્ત મેળાપ અને લગ્ન ફેરા',
          time: 'સવારે 9:30 વાગ્યે',
          note: 'બે હૃદયોનું પવિત્ર મિલન',
          theme: 'theme-ice'
        }
      ],
      mameru: {
        title: 'રૂડું મામેરું',
        subtitle: 'ગામ નિરોણા (જોગડિયા પરિવાર)',
        members: [
          'સ્વ. નાના આચાર જોગડિયા',
          'સ્વ. નાની હીરોબેન',
          'સ્વ. મામા મેઘજી આચાર જોગડિયા',
          'મામી હીરાબેન મેઘજી જોગડિયા'
        ],
        cousinsTitle: 'મામાના દીકરા',
        cousins: [
          'મોહન મેઘજી જોગડિયા • વનિતાબેન મોહન જોગડિયા',
          'કાનજી મેઘજી જોગડિયા • શાંતાબેન કાનજી જોગડિયા',
          'નાનજી મેઘજી જોગડિયા • મંજુલાબેન નાનજીભાઈ જોગડિયા',
          'દિનેશ મેઘજી જોગડિયા • ભાવનાબેન દિનેશ જોગડિયા'
        ]
      },
      family: {
        title: 'ભાવનાનું કુટુંબ',
        subtitle: 'પાયણ પરિવાર',
        roots: 'દાદા ખજૂરભાઈ કરસનભાઈ પાયણ તથા દાદી તેજાબેન ખજૂરભાઈ પાયણ',
        sonsTitle: 'પપ્પા - મમ્મી',
        sons: [
          'પપ્પા: કાંતિભાઈ ખજૂરભાઈ પાયણ • મમ્મી: ઉમિયાબેન કાંતિભાઈ પાયણ'
        ],
        branches: [
          {
            heading: 'ભાઈ - ભાભી',
            members: [
              { text: 'મોટા ભાઈ: રમેશભાઈ કાંતિભાઈ પાયણ • ભાભી: હંસાબેન રમેશભાઈ પાયણ' },
              { text: 'નાનો ભાઈ: જીગ્નેશકુમાર પાયણ' },
              { text: 'વીરજીભાઈ નાનજીભાઈ પાયણ • હંસાબેન વીરજીભાઈ પાયણ' },
              { text: 'જગદીશભાઈ રવજીભાઈ પાયણ • રેખાબેન જગદીશભાઈ પાયણ' },
              { text: 'દિનેશભાઈ નાનજીભાઈ પાયણ' },
              { text: 'જયંતીભાઈ નારાયણભાઈ પાયણ' },
              { text: 'મહેશભાઈ નારાયણભાઈ પાયણ' },
              { text: 'પ્રિન્સભાઈ ગોવિંદભાઈ પાયણ' }
            ]
          },
          {
            heading: 'મોટા પપ્પા - મોટા મમ્મી',
            members: [
              { text: 'મોટા પપ્પા: રવજીભાઈ ખજૂરભાઈ પાયણ • મોટા મમ્મી: લક્ષ્મીબેન રવજીભાઈ પાયણ' },
              { text: 'મોટા પપ્પા: નાનજીભાઈ ખજૂરભાઈ પાયણ • મોટા મમ્મી: રામીબેન નાનજીભાઈ પાયણ' }
            ]
          },
          {
            heading: 'પ્રિય બહેનો',
            members: [
              { text: 'મનીષાબેન' },
              { text: 'જસુબેન' },
              { text: 'ચેતનાબેન' },
              { text: 'ભૂમા' }
            ]
          },
          {
            heading: 'પ્રિય ભતીજા અને ભતીજીઓ',
            members: [
              { text: 'ધૈર્યા' },
              { text: 'નાયશુ' },
              { text: 'ધિયાના' },
              { text: 'વરુણ' },
              { text: 'આરવ' }
            ],
            poem: '“અમારા ફુઆ અને ફોઈના લગ્નમાં આવજો રે,\nમીઠાં ગીતો ગાઈને ખુશીઓ મનાવજો રે,\nઢોલ-શરણાઈના તાલે સૌ નાચજો રે,\nઆશીર્વાદ અને સ્નેહ વરસાવજો રે!”'
          },
          {
            heading: 'કાકા - કાકી',
            members: [
              { text: 'કાકા: નારાયણભાઈ ખજૂરભાઈ પાયણ • કાકી: સ્વ. હીરાબેન નારાયણભાઈ પાયણ' },
              { text: 'કાકા: ગોવિંદભાઈ ખજૂરભાઈ પાયણ • કાકી: ભાવનાબેન ગોવિંદભાઈ પાયણ' }
            ]
          }
        ]
      }
    }
  };

  /* =========================================================
     2. OPENING LACE-UP RIBBON CURTAIN REVEAL
     ========================================================= */
  const curtainStage = document.getElementById('curtain-stage');
  const openingVideoLayer = document.getElementById('opening-video-layer');
  const openingVideo = document.getElementById('opening-video');
  const ganeshaReveal = document.getElementById('ganesha-reveal');
  const ribbonTrigger = document.getElementById('ribbon-trigger');
  const skipGaneshaBtn = document.getElementById('skip-ganesha-btn');
  const replayBtn = document.getElementById('replay-btn');
  const footerReplayBtn = document.getElementById('footer-replay-btn');

  let revealTimer = null;

  function finishCurtainReveal() {
    clearTimeout(revealTimer);
    if (openingVideo) openingVideo.pause();
    curtainStage.classList.add('finished');
    document.body.classList.remove('locked');
  }

  function showDevotionalReveal() {
    if (ganeshaReveal) ganeshaReveal.classList.add('on-card');
    boostPetals();
  }

  if (openingVideo) {
    let shownOnCard = false;
    let transitioned = false;
    openingVideo.addEventListener('timeupdate', () => {
      // Fade the 4 devotional portraits right inside the blank floral oval card at ~6.8s
      if (!shownOnCard && openingVideo.currentTime >= 6.8) {
        shownOnCard = true;
        showDevotionalReveal();
      }
      // At 13.0s (before any source text appears at 14s), enter the main card seamlessly
      if (!transitioned && openingVideo.currentTime >= 13.0) {
        transitioned = true;
        openingVideo.pause();
        finishCurtainReveal();
      }
    });
    openingVideo.addEventListener('ended', () => {
      if (!transitioned) {
        transitioned = true;
        finishCurtainReveal();
      }
    });
    openingVideo.addEventListener('seeking', () => {
      if (openingVideo.currentTime < 1) {
        shownOnCard = false;
        transitioned = false;
      }
    });
  }

  function openCurtain() {
    if (curtainStage.classList.contains('unlacing') || curtainStage.classList.contains('opened')) return;
    tryStartMusic();
    curtainStage.classList.add('unlacing');
    if (ribbonTrigger) ribbonTrigger.classList.add('playing');

    if (openingVideo) {
      openingVideo.currentTime = 0;
      openingVideo.play().catch(() => {
        showDevotionalReveal();
        revealTimer = setTimeout(finishCurtainReveal, 3600);
      });
    } else {
      showDevotionalReveal();
      revealTimer = setTimeout(finishCurtainReveal, 3600);
    }
  }

  function replayCurtain() {
    clearTimeout(revealTimer);
    window.scrollTo({ top: 0, behavior: 'instant' });
    curtainStage.classList.remove('finished', 'opened', 'unlacing');
    if (openingVideoLayer) openingVideoLayer.classList.remove('fade-out');
    if (ribbonTrigger) ribbonTrigger.classList.remove('playing');
    if (ganeshaReveal) ganeshaReveal.classList.remove('on-card');
    if (openingVideo) {
      openingVideo.pause();
      openingVideo.currentTime = 0;
    }
    document.body.classList.add('locked');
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

  let activeSide = null;

  function hideDetails() {
    activeSide = null;
    portraitButtons.forEach(btn => {
      btn.classList.remove('active');
      btn.setAttribute('aria-selected', 'false');
    });
    detailsPanel.hidden = true;
  }

  function renderSide(side, scrollIntoView = false) {
    const data = FAMILY_DATA[side];
    if (!data) return;

    // Toggle closed if clicking the already-selected photo
    if (activeSide === side && !detailsPanel.hidden) {
      hideDetails();
      return;
    }

    activeSide = side;
    portraitButtons.forEach(btn => {
      const isActive = btn.dataset.side === side;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    detailsPanel.hidden = false;
    detailsPanel.classList.add('fade-swap');
    setTimeout(() => {
      panelBadge.textContent = data.badge;
      panelTitle.textContent = data.title;
      panelParents.innerHTML = data.parents;
      panelVillage.textContent = data.village;
      eventsHeading.textContent = data.eventsHeading;

      eventsList.innerHTML = data.events
        .map((ev, idx) => {
          const highlightsHtml = ev.highlights
            ? `<ul class="story-highlights">${ev.highlights.map(h => `<li>${h}</li>`).join('')}</ul>`
            : '';
          const particleCount = ev.theme === 'theme-haldi' || ev.theme === 'theme-midnight' ? 12 : 8;
          const particlesHtml = `<div class="story-fx" aria-hidden="true">${Array.from({ length: particleCount }, (_, k) => `<i style="--x:${(k * 9 + 6) % 92}%;--d:${(k * 0.47).toFixed(2)}s;--t:${(3.8 + (k % 4) * 0.9).toFixed(1)}s"></i>`).join('')}</div>`;
          const dandiyaHtml = ev.name.includes('દાંડિયા રાસ')
            ? `<div class="dandiya-emblem" aria-hidden="true">
                <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
                  <g class="dandiya-left">
                    <rect x="33" y="10" width="6" height="52" rx="3" fill="#e6a817"/>
                    <rect x="33" y="18" width="6" height="5" fill="#c93b5a"/>
                    <rect x="33" y="30" width="6" height="5" fill="#f6e4b8"/>
                    <rect x="33" y="42" width="6" height="5" fill="#c93b5a"/>
                    <circle cx="36" cy="64" r="3.5" fill="#f6e4b8"/>
                  </g>
                  <g class="dandiya-right">
                    <rect x="41" y="10" width="6" height="52" rx="3" fill="#4f93b8"/>
                    <rect x="41" y="18" width="6" height="5" fill="#f6e4b8"/>
                    <rect x="41" y="30" width="6" height="5" fill="#c93b5a"/>
                    <rect x="41" y="42" width="6" height="5" fill="#f6e4b8"/>
                    <circle cx="44" cy="64" r="3.5" fill="#f6e4b8"/>
                  </g>
                  <g class="dandiya-spark" stroke="#ffe599" stroke-width="2" stroke-linecap="round">
                    <line x1="40" y1="14" x2="40" y2="20"/>
                    <line x1="28" y1="22" x2="33" y2="25"/>
                    <line x1="52" y1="22" x2="47" y2="25"/>
                  </g>
                </svg>
              </div>`
            : '';
          const thaliHtml = ev.name.includes('ભોજન સમારંભ')
            ? `<div class="event-emblem thali-emblem" aria-hidden="true">
                <svg viewBox="0 0 90 70" xmlns="http://www.w3.org/2000/svg">
                  <g class="steam-group" stroke="#f6e4b8" stroke-width="1.6" fill="none" stroke-linecap="round">
                    <path class="steam s1" d="M32 28 Q29 20 33 12"/>
                    <path class="steam s2" d="M45 26 Q42 18 46 10"/>
                    <path class="steam s3" d="M58 28 Q55 20 59 12"/>
                  </g>
                  <ellipse cx="45" cy="48" rx="34" ry="13" fill="#d9b468" stroke="#f6e4b8" stroke-width="1.6"/>
                  <ellipse cx="45" cy="46" rx="28" ry="9" fill="#fdf8ee"/>
                  <circle cx="32" cy="44" r="5" fill="#e6a817" stroke="#b89154" stroke-width="1"/>
                  <circle cx="45" cy="42" r="5.5" fill="#c94c4c" stroke="#b89154" stroke-width="1"/>
                  <circle cx="58" cy="44" r="5" fill="#6f8773" stroke="#b89154" stroke-width="1"/>
                  <ellipse cx="45" cy="50" rx="8" ry="3.5" fill="#f3e1b4"/>
                </svg>
              </div>`
            : '';
          const hastHtml = ev.name.includes('હસ્ત મેળાપ')
            ? `<div class="event-emblem hast-emblem" aria-hidden="true">
                <svg viewBox="0 0 110 64" xmlns="http://www.w3.org/2000/svg">
                  <g class="hand-left">
                    <path d="M10 38 C24 34, 38 30, 50 32 C54 33, 56 38, 52 41 C40 44, 24 46, 10 48 Z" fill="#f2c49e" stroke="#b89154" stroke-width="1.4"/>
                    <rect x="4" y="34" width="12" height="16" rx="3" fill="#4f8ab3" stroke="#f6e4b8" stroke-width="1"/>
                  </g>
                  <g class="hand-right">
                    <path d="M100 38 C86 34, 72 30, 60 32 C56 33, 54 38, 58 41 C70 44, 86 46, 100 48 Z" fill="#f5cca8" stroke="#b89154" stroke-width="1.4"/>
                    <rect x="94" y="34" width="12" height="16" rx="3" fill="#c95b6e" stroke="#f6e4b8" stroke-width="1"/>
                  </g>
                  <circle class="hast-glow" cx="55" cy="36" r="6" fill="#ffe599" opacity="0.65"/>
                </svg>
              </div>`
            : '';
          const mandapHtml = ev.name.includes('મંડપ રોપણ')
            ? `<div class="event-emblem mandap-emblem" aria-hidden="true">
                <svg viewBox="0 0 110 74" xmlns="http://www.w3.org/2000/svg">
                  <g class="palm-left">
                    <path d="M26 68 Q34 42 46 22" stroke="#8e6b2c" stroke-width="4" fill="none" stroke-linecap="round"/>
                    <path d="M46 22 Q32 10 18 18" stroke="#537a5b" stroke-width="3" fill="none" stroke-linecap="round"/>
                    <path d="M46 22 Q44 6 58 8" stroke="#537a5b" stroke-width="3" fill="none" stroke-linecap="round"/>
                    <path d="M46 22 Q58 14 66 26" stroke="#6f8f73" stroke-width="2.6" fill="none" stroke-linecap="round"/>
                    <circle cx="44" cy="24" r="3" fill="#6b4423"/>
                    <circle cx="48" cy="25" r="2.8" fill="#6b4423"/>
                  </g>
                  <g class="palm-right">
                    <path d="M84 68 Q76 42 64 22" stroke="#8e6b2c" stroke-width="4" fill="none" stroke-linecap="round"/>
                    <path d="M64 22 Q78 10 92 18" stroke="#537a5b" stroke-width="3" fill="none" stroke-linecap="round"/>
                    <path d="M64 22 Q66 6 52 8" stroke="#537a5b" stroke-width="3" fill="none" stroke-linecap="round"/>
                    <path d="M64 22 Q52 14 44 26" stroke="#6f8f73" stroke-width="2.6" fill="none" stroke-linecap="round"/>
                    <circle cx="66" cy="24" r="3" fill="#6b4423"/>
                    <circle cx="62" cy="25" r="2.8" fill="#6b4423"/>
                  </g>
                </svg>
              </div>`
            : '';
          const gadhiHtml = ev.name.includes('ઘડી મુહૂર્ત')
            ? `<div class="event-emblem gadhi-emblem" aria-hidden="true">
                <svg viewBox="0 0 116 74" xmlns="http://www.w3.org/2000/svg">
                  <!-- Left Traditional Auspicious Matki (Gadhi) -->
                  <g class="matki-item">
                    <!-- Mango leaves & coconut top -->
                    <path d="M29 22 Q22 14 18 18 Q24 22 29 24 Z" fill="#4f7c54"/>
                    <path d="M43 22 Q50 14 54 18 Q48 22 43 24 Z" fill="#4f7c54"/>
                    <circle cx="36" cy="18" r="6" fill="#7c4a24" stroke="#b89154" stroke-width="1"/>
                    <!-- Pot neck -->
                    <rect x="28" y="22" width="16" height="6" rx="2" fill="#c96f3b" stroke="#f3d59c" stroke-width="1"/>
                    <!-- Pot body -->
                    <ellipse cx="36" cy="46" rx="19" ry="18" fill="#c25e2e" stroke="#f3d59c" stroke-width="1.6"/>
                    <!-- Decorative gold & white festive band -->
                    <path d="M18 44 Q36 52 54 44" stroke="#f6e4b8" stroke-width="2" fill="none"/>
                    <path d="M20 50 Q36 57 52 50" stroke="#ffe599" stroke-width="1.4" stroke-dasharray="3 3" fill="none"/>
                    <circle cx="36" cy="39" r="2.2" fill="#ffe599"/>
                  </g>
                  <!-- Right Traditional Auspicious Matki (Gadhi) -->
                  <g class="matki-item delay">
                    <path d="M73 22 Q66 14 62 18 Q68 22 73 24 Z" fill="#4f7c54"/>
                    <path d="M87 22 Q94 14 98 18 Q92 22 87 24 Z" fill="#4f7c54"/>
                    <circle cx="80" cy="18" r="6" fill="#7c4a24" stroke="#b89154" stroke-width="1"/>
                    <rect x="72" y="22" width="16" height="6" rx="2" fill="#c96f3b" stroke="#f3d59c" stroke-width="1"/>
                    <ellipse cx="80" cy="46" rx="19" ry="18" fill="#c25e2e" stroke="#f3d59c" stroke-width="1.6"/>
                    <path d="M62 44 Q80 52 98 44" stroke="#f6e4b8" stroke-width="2" fill="none"/>
                    <path d="M64 50 Q80 57 96 50" stroke="#ffe599" stroke-width="1.4" stroke-dasharray="3 3" fill="none"/>
                    <circle cx="80" cy="39" r="2.2" fill="#ffe599"/>
                  </g>
                </svg>
              </div>`
            : '';
          return `
          <article class="story-card ${ev.theme || 'theme-ice'}" style="--i:${idx}">
            ${particlesHtml}
            <div class="story-content">
              ${mandapHtml}${gadhiHtml}${dandiyaHtml}${thaliHtml}${hastHtml}
              <div class="story-date-row">
                <span class="story-day">${ev.day}</span>
                <span class="story-month">${ev.month}</span>
              </div>
              <h5 class="story-title">${ev.name}</h5>
              <p class="story-time">${ev.time}</p>
              ${ev.note ? `<p class="story-note">${ev.note}</p>` : ''}
              ${highlightsHtml}
              <div class="story-ornament" aria-hidden="true">&#10047;</div>
            </div>
          </article>`;
        })
        .join('');

      observeStoryCards();

      const familyExtra = document.getElementById('family-extra');
      if (familyExtra) {
        if (data.mameru || data.family) {
          let extraHtml = '';
          if (data.mameru) {
            extraHtml += `
              <details class="family-accordion" open>
                <summary>
                  <span>${data.mameru.title}</span>
                  <small>${data.mameru.subtitle}</small>
                </summary>
                <div class="family-accordion-body">
                  <ul class="family-list">
                    ${data.mameru.members.map(m => `<li>${m}</li>`).join('')}
                  </ul>
                  <p class="family-subhead">${data.mameru.cousinsTitle}</p>
                  <ul class="family-list">
                    ${data.mameru.cousins.map(c => `<li>${c}</li>`).join('')}
                  </ul>
                </div>
              </details>`;
          }
          if (data.family) {
            extraHtml += `
              <details class="family-accordion" open>
                <summary>
                  <span>${data.family.title}</span>
                  <small>${data.family.subtitle || ''}</small>
                </summary>
                <div class="family-accordion-body">
                  <div class="family-root-card">${data.family.roots}</div>
                  <p class="family-subhead">${data.family.sonsTitle}</p>
                  <ul class="family-list">
                    ${data.family.sons.map(s => `<li>${s}</li>`).join('')}
                  </ul>
                  ${data.family.branches.map(br => `
                    <div class="family-branch">
                      <p class="branch-heading">${br.heading}</p>
                      <ul class="family-list">
                        ${br.members.map(m => `
                          <li class="${m.highlight ? 'member-highlight' : ''}">
                            <span>${m.text}</span>
                            ${m.children ? `
                              <div class="member-children">
                                <small>${m.subTitle}</small>
                                <ul>${m.children.map(ch => `<li>${ch}</li>`).join('')}</ul>
                              </div>` : ''}
                          </li>`).join('')}
                      </ul>
                      ${br.poem ? `<p class="branch-poem">${br.poem.replace(/\n/g, '<br/>')}</p>` : ''}
                    </div>`).join('')}
                </div>
              </details>`;
          }
          familyExtra.innerHTML = extraHtml;
          familyExtra.hidden = false;
        } else {
          familyExtra.innerHTML = '';
          familyExtra.hidden = true;
        }
      }

      detailsPanel.classList.remove('fade-swap');
      if (scrollIntoView) {
        detailsPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 180);
  }

  // Smooth editorial scroll-reveal observer for event scenes
  let storyObserver = null;
  function observeStoryCards() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.story-card').forEach(el => el.classList.add('in-view'));
      return;
    }
    if (!storyObserver) {
      storyObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            storyObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14 });
    }
    document.querySelectorAll('.story-card').forEach(el => storyObserver.observe(el));
  }

  portraitButtons.forEach(btn => {
    btn.addEventListener('click', () => renderSide(btn.dataset.side, true));
  });
  hideDetails();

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
    trackShare();
    const msg = `॥ જય ભીમ ॥\nશુભ વિવાહ: બિપીન & ભાવના\nતારીખ: ૧૧ ફેબ્રુઆરી ૨૦૨૭, ગુરુવાર\nઅમારા આંગણે યોજાનાર શુભ લગ્ન પ્રસંગે આપશ્રીને સહકુટુંબ પધારવા હાર્દિક નિમંત્રણ છે.\n${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });

  shareBtn.addEventListener('click', async () => {
    trackShare();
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
  /* =========================================================
     11. PRIVACY-FIRST ANONYMOUS VIEW & SHARE COUNTER
     No cookies, no personal info — anonymous totals only.
     Open with ?stats=1 to view the dedicated Owner Stats Card.
     ========================================================= */
  const COUNTER_NS = 'bipin-bhavna-wedding-2027';
  const viewCountEl = document.getElementById('view-count');
  const shareCountEl = document.getElementById('share-count');
  const statsBar = document.getElementById('stats-bar');
  const ownerModal = document.getElementById('owner-stats-modal');
  const ownerViewsEl = document.getElementById('owner-views');
  const ownerSharesEl = document.getElementById('owner-shares');
  const ownerCloseBtn = document.getElementById('owner-stats-close');

  const isOwnerView = new URLSearchParams(window.location.search).get('stats') === '1';

  function displayStats(views, shares) {
    if (views != null) {
      if (viewCountEl) viewCountEl.textContent = views;
      if (ownerViewsEl) ownerViewsEl.textContent = views;
    }
    if (shares != null) {
      if (shareCountEl) shareCountEl.textContent = shares;
      if (ownerSharesEl) ownerSharesEl.textContent = shares;
    }
    if (statsBar) statsBar.hidden = false;
  }

  async function apiCounter(key, action = 'get') {
    const url = action === 'up'
      ? `https://api.counterapi.dev/v1/${COUNTER_NS}/${key}/up`
      : `https://api.counterapi.dev/v1/${COUNTER_NS}/${key}/`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('counter failed');
    const data = await res.json();
    return typeof data.count === 'number' ? data.count : null;
  }

  async function trackShare() {
    try {
      const s = await apiCounter('shares', 'up');
      displayStats(null, s);
    } catch {
      // Ignore offline/network errors silently
    }
  }

  async function initStats() {
    try {
      const views = await apiCounter('views', isOwnerView ? 'get' : 'up');
      const shares = await apiCounter('shares', 'get');
      displayStats(views, shares);
    } catch {
      // Graceful fallback if counter service is unreachable
      displayStats('—', '—');
    }
    if (isOwnerView && ownerModal) {
      ownerModal.hidden = false;
    }
  }

  if (ownerCloseBtn && ownerModal) {
    ownerCloseBtn.addEventListener('click', () => {
      ownerModal.hidden = true;
    });
  }

  initStats();
})();
