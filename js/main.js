(function () {
  'use strict';

  const { WALLS, PROJECTS, BANDS } = window.ADAM_OFFICE_DATA;
  const TOTAL_WALLS = WALLS.length;
  const PHOTO_STORAGE_PREFIX = 'adam-office-wall-photo-';

  let currentWall = 0;

  /* =========================================================
     DOM REFERENCES
     ========================================================= */
  const roomViewport = document.getElementById('roomViewport');
  const roomTrack = document.getElementById('roomTrack');
  const hudAngleText = document.getElementById('hudAngleText');
  const prevWallBtn = document.getElementById('prevWallBtn');
  const nextWallBtn = document.getElementById('nextWallBtn');
  const compassBtns = document.querySelectorAll('.compass-btn');

  const doorScrollArea = document.getElementById('doorScrollArea');
  const doorScrollHint = document.getElementById('doorScrollHint');
  const projectDrawer = document.getElementById('projectDrawer');
  const overlayBackdrop = document.getElementById('overlayBackdrop');
  const photoModal = document.getElementById('photoModal');
  const toastEl = document.getElementById('toast');

  /* =========================================================
     ROOM NAVIGATION & URL HASH SYNC
     ========================================================= */
  function isOverlayOpen() {
    return projectDrawer.classList.contains('is-open') || photoModal.classList.contains('is-open');
  }

  function wallIndexFromHash() {
    const slug = window.location.hash.replace(/^#/, '').toLowerCase();
    const found = WALLS.find((w) => w.slug === slug);
    return found ? found.index : 0;
  }

  function goToWall(index, updateHash) {
    currentWall = Math.max(0, Math.min(TOTAL_WALLS - 1, index));
    roomTrack.classList.remove('is-dragging');
    roomTrack.style.transform = `translate3d(${-currentWall * 100}vw, 0, 0)`;

    const wall = WALLS[currentWall];
    hudAngleText.textContent = wall.label;
    prevWallBtn.classList.toggle('is-hidden', currentWall === 0);
    nextWallBtn.classList.toggle('is-hidden', currentWall === TOTAL_WALLS - 1);

    compassBtns.forEach((btn) => {
      const isActive = Number(btn.dataset.wall) === currentWall;
      btn.classList.toggle('active', isActive);
      if (isActive) {
        btn.setAttribute('aria-current', 'step');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    if (updateHash !== false) {
      const targetHash = `#${wall.slug}`;
      if (window.location.hash !== targetHash) {
        history.replaceState(null, '', targetHash);
      }
    }
  }

  prevWallBtn.addEventListener('click', () => goToWall(currentWall - 1));
  nextWallBtn.addEventListener('click', () => goToWall(currentWall + 1));

  compassBtns.forEach((btn) => {
    btn.addEventListener('click', () => goToWall(Number(btn.dataset.wall)));
  });

  document.getElementById('backDeskBtn').addEventListener('click', () => goToWall(0));
  document.getElementById('jumpGuitarBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    goToWall(2);
  });

  document.querySelectorAll('[data-go-wall]').forEach((btn) => {
    btn.addEventListener('click', () => goToWall(Number(btn.dataset.goWall)));
  });

  document.getElementById('wbWakeTvBtn').addEventListener('click', () => {
    document.getElementById('philipsTv').click();
  });

  window.addEventListener('hashchange', () => {
    goToWall(wallIndexFromHash(), false);
  });

  window.addEventListener('keydown', (e) => {
    if (isOverlayOpen()) {
      if (e.key === 'Escape') closeAllOverlays();
      return;
    }
    if (e.key === 'ArrowRight') goToWall(currentWall + 1);
    if (e.key === 'ArrowLeft') goToWall(currentWall - 1);
  });

  /* =========================================================
     HORIZONTAL SWIPE, DRAG & TRACKPAD WHEEL NAVIGATION
     ========================================================= */
  let pointerActive = false;
  let startX = 0;
  let startY = 0;
  let deltaX = 0;
  let gestureLock = null; // 'horizontal' | 'vertical' | null
  let suppressNextClick = false;

  roomViewport.addEventListener('pointerdown', (e) => {
    if (isOverlayOpen()) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointerActive = true;
    startX = e.clientX;
    startY = e.clientY;
    deltaX = 0;
    gestureLock = null;
    suppressNextClick = false;
  });

  window.addEventListener('pointermove', (e) => {
    if (!pointerActive) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!gestureLock) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        gestureLock = 'vertical';
        pointerActive = false;
        return;
      }
      gestureLock = 'horizontal';
      suppressNextClick = true;
      roomTrack.classList.add('is-dragging');
    }

    if (gestureLock === 'horizontal') {
      deltaX = dx;
      const isEdge = (currentWall === 0 && dx > 0) || (currentWall === TOTAL_WALLS - 1 && dx < 0);
      const dampedDx = isEdge ? dx * 0.25 : dx;
      roomTrack.style.transform = `translate3d(calc(${-currentWall * 100}vw + ${dampedDx}px), 0, 0)`;
    }
  });

  function endDrag() {
    if (!pointerActive && gestureLock !== 'horizontal') return;
    pointerActive = false;

    if (gestureLock === 'horizontal') {
      const threshold = Math.min(90, window.innerWidth * 0.16);
      if (deltaX < -threshold && currentWall < TOTAL_WALLS - 1) {
        goToWall(currentWall + 1);
      } else if (deltaX > threshold && currentWall > 0) {
        goToWall(currentWall - 1);
      } else {
        goToWall(currentWall);
      }
    }
    gestureLock = null;
    deltaX = 0;
    setTimeout(() => {
      suppressNextClick = false;
    }, 60);
  }

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  // Two-finger horizontal trackpad swipe support
  let lastWheelNav = 0;
  roomViewport.addEventListener('wheel', (e) => {
    if (isOverlayOpen()) return;
    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);
    if (absX > absY * 1.25 && absX > 28) {
      const now = Date.now();
      if (now - lastWheelNav < 520) return;
      lastWheelNav = now;
      if (e.deltaX > 0 && currentWall < TOTAL_WALLS - 1) {
        goToWall(currentWall + 1);
      } else if (e.deltaX < 0 && currentWall > 0) {
        goToWall(currentWall - 1);
      }
    }
  }, { passive: true });

  /* =========================================================
     WALL 1 INTERACTIONS (HEATER & PHILIPS TV)
     ========================================================= */
  const heaterBtn = document.getElementById('heaterBtn');
  const heaterAmbient = document.getElementById('heaterAmbient');
  heaterBtn.addEventListener('click', () => {
    const isOff = heaterBtn.classList.toggle('is-off');
    heaterAmbient.classList.toggle('is-off', isOff);
    heaterBtn.setAttribute('aria-pressed', String(!isOff));
  });

  const philipsTv = document.getElementById('philipsTv');
  philipsTv.addEventListener('click', () => {
    const isAwake = philipsTv.classList.toggle('is-awake');
    philipsTv.setAttribute('aria-pressed', String(isAwake));
  });

  const officeCatBtn = document.getElementById('officeCatBtn');
  officeCatBtn.addEventListener('click', () => {
    officeCatBtn.classList.remove('is-purring');
    void officeCatBtn.offsetWidth;
    officeCatBtn.classList.add('is-purring');
    showToast('Meow! 🐾');
  });

  document.getElementById('floatyStickyBtn').addEventListener('click', () => {
    openProjectDrawer('floatynote');
  });

  /* =========================================================
     WALL 2 INTERACTIONS (DOOR SCROLL HINT & PROJECT DRAWER)
     ========================================================= */
  doorScrollArea.addEventListener('scroll', () => {
    doorScrollHint.classList.toggle('is-hidden', doorScrollArea.scrollTop > 18);
  }, { passive: true });

  function openProjectDrawer(key) {
    const data = PROJECTS[key];
    if (!data) return;
    document.getElementById('drawerTag').textContent = data.tag;
    document.getElementById('drawerTitle').textContent = data.title;
    document.getElementById('drawerRole').textContent = data.role;
    document.getElementById('drawerSummary').textContent = data.summary;

    const listEl = document.getElementById('drawerHighlights');
    listEl.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      listEl.appendChild(li);
    });

    const sectionsEl = document.getElementById('drawerSections');
    sectionsEl.innerHTML = '';
    if (Array.isArray(data.sections)) {
      data.sections.forEach((section) => {
        const block = document.createElement('div');
        const heading = document.createElement('div');
        heading.className = 'drawer-section-title';
        heading.textContent = section.heading;
        block.appendChild(heading);

        const itemsWrap = document.createElement('div');
        itemsWrap.className = 'drawer-subitems';
        section.items.forEach((item) => {
          const link = document.createElement('a');
          link.className = 'drawer-subitem';
          link.href = item.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';

          const textWrap = document.createElement('div');
          const title = document.createElement('div');
          title.className = 'drawer-subitem-title';
          title.textContent = item.title;
          const meta = document.createElement('div');
          meta.className = 'drawer-subitem-meta';
          meta.textContent = item.meta;
          textWrap.appendChild(title);
          textWrap.appendChild(meta);

          const arrow = document.createElement('span');
          arrow.className = 'drawer-subitem-arrow';
          arrow.textContent = '↗';

          link.appendChild(textWrap);
          link.appendChild(arrow);
          itemsWrap.appendChild(link);
        });

        block.appendChild(itemsWrap);
        sectionsEl.appendChild(block);
      });
    }

    const actionsEl = document.getElementById('drawerActions');
    actionsEl.innerHTML = '';
    if (typeof data.jumpToWall === 'number') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'drawer-cta-btn';
      btn.textContent = data.jumpLabel || 'Visit Wall →';
      btn.addEventListener('click', () => {
        closeAllOverlays();
        goToWall(data.jumpToWall);
      });
      actionsEl.appendChild(btn);
    }

    if (Array.isArray(data.links)) {
      data.links.forEach((linkInfo) => {
        const a = document.createElement('a');
        a.className = 'drawer-cta-btn';
        a.href = linkInfo.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = linkInfo.label;
        actionsEl.appendChild(a);
      });
    }

    projectDrawer.classList.add('is-open');
    projectDrawer.setAttribute('aria-hidden', 'false');
    overlayBackdrop.classList.add('is-open');
  }

  document.querySelectorAll('[data-project]').forEach((card) => {
    card.addEventListener('click', () => {
      if (suppressNextClick) return;
      openProjectDrawer(card.dataset.project);
    });
    if (card.tagName !== 'BUTTON') {
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('button')) return;
          e.preventDefault();
          openProjectDrawer(card.dataset.project);
        }
      });
    }
  });

  function closeAllOverlays() {
    projectDrawer.classList.remove('is-open');
    projectDrawer.setAttribute('aria-hidden', 'true');
    photoModal.classList.remove('is-open');
    overlayBackdrop.classList.remove('is-open');
  }

  document.getElementById('closeDrawerBtn').addEventListener('click', closeAllOverlays);
  document.getElementById('closePhotoModalBtn').addEventListener('click', closeAllOverlays);
  overlayBackdrop.addEventListener('click', closeAllOverlays);

  /* =========================================================
     USE MY PHOTOS MODAL (WITH LOCAL PERSISTENCE & CLEAR)
     ========================================================= */
  function applyWallPhoto(wallIndex, dataUrl) {
    const bgEl = document.getElementById(`photoBg-${wallIndex}`);
    const clearBtn = document.querySelector(`[data-wall-clear="${wallIndex}"]`);
    if (!bgEl) return;

    if (dataUrl) {
      bgEl.style.backgroundImage = `url("${dataUrl}")`;
      bgEl.classList.add('has-photo');
      if (clearBtn) clearBtn.hidden = false;
    } else {
      bgEl.style.backgroundImage = '';
      bgEl.classList.remove('has-photo');
      if (clearBtn) clearBtn.hidden = true;
    }
  }

  function saveWallPhoto(wallIndex, dataUrl) {
    try {
      if (dataUrl) {
        localStorage.setItem(`${PHOTO_STORAGE_PREFIX}${wallIndex}`, dataUrl);
      } else {
        localStorage.removeItem(`${PHOTO_STORAGE_PREFIX}${wallIndex}`);
      }
    } catch (err) {
      // Ignore storage quota errors cleanly
    }
  }

  function resizeImageToDataUrl(file, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 1400;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        callback(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function loadSavedWallPhotos() {
    for (let i = 0; i < TOTAL_WALLS; i++) {
      try {
        const saved = localStorage.getItem(`${PHOTO_STORAGE_PREFIX}${i}`);
        if (saved) applyWallPhoto(i, saved);
      } catch (err) {
        // Ignore storage read issues
      }
    }
  }

  document.getElementById('openPhotosBtn').addEventListener('click', () => {
    photoModal.classList.add('is-open');
    overlayBackdrop.classList.add('is-open');
  });

  document.querySelectorAll('[data-wall-upload]').forEach((input) => {
    input.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const wallIndex = input.dataset.wallUpload;
      resizeImageToDataUrl(file, (dataUrl) => {
        applyWallPhoto(wallIndex, dataUrl);
        saveWallPhoto(wallIndex, dataUrl);
        showToast(`Updated Wall ${Number(wallIndex) + 1} photo!`);
      });
      input.value = '';
    });
  });

  document.querySelectorAll('[data-wall-clear]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const wallIndex = btn.dataset.wallClear;
      applyWallPhoto(wallIndex, null);
      saveWallPhoto(wallIndex, null);
      showToast(`Cleared Wall ${Number(wallIndex) + 1} photo`);
    });
  });

  loadSavedWallPhotos();

  /* =========================================================
     WALL 3: WEB AUDIO GUITARS, MUSIC TABS & ARPEGGIO PLAYER
     ========================================================= */
  let audioCtx = null;

  function getAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function strumChord(freqs) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.032);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1900, now + i * 0.032);
      filter.frequency.exponentialRampToValueAtTime(380, now + i * 0.032 + 1.4);

      gain.gain.setValueAtTime(0.001, now + i * 0.032);
      gain.gain.linearRampToValueAtTime(0.11, now + i * 0.032 + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.032 + 1.5);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + i * 0.032);
      osc.stop(now + i * 0.032 + 1.55);
    });
  }

  function triggerGuitarVisual(btn, freqs) {
    btn.classList.remove('is-strumming');
    void btn.offsetWidth;
    btn.classList.add('is-strumming');
    strumChord(freqs);
  }

  document.getElementById('redGuitarBtn').addEventListener('click', function () {
    triggerGuitarVisual(this, [146.83, 220.0, 277.18, 329.63, 369.99]);
  });

  document.getElementById('sunburstGuitarBtn').addEventListener('click', function () {
    triggerGuitarVisual(this, [164.81, 246.94, 293.66, 369.99, 493.88]);
  });

  // Ambient Arpeggio Player + Retina Canvas Waveform
  const musicBandTitle = document.getElementById('musicBandTitle');
  const musicBandDesc = document.getElementById('musicBandDesc');
  const musicLinksEl = document.getElementById('musicLinks');
  const arpTrackLabel = document.getElementById('arpTrackLabel');
  const arpPlayBtn = document.getElementById('arpPlayBtn');
  const waveCanvas = document.getElementById('waveCanvas');
  const waveCtx = waveCanvas.getContext('2d');

  let activeBandKey = 'puppets';
  let arpPlaying = false;
  let arpStep = 0;
  let arpTimer = null;
  let wavePhase = 0;

  function playArpNote(freq) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.6);
  }

  function startArpLoop() {
    clearInterval(arpTimer);
    const band = BANDS[activeBandKey];
    playArpNote(band.arpNotes[arpStep % band.arpNotes.length]);
    arpStep++;
    arpTimer = setInterval(() => {
      const currentBand = BANDS[activeBandKey];
      playArpNote(currentBand.arpNotes[arpStep % currentBand.arpNotes.length]);
      arpStep++;
    }, band.tempoMs);
  }

  function selectBand(bandKey) {
    const band = BANDS[bandKey];
    if (!band) return;
    activeBandKey = bandKey;

    document.querySelectorAll('.music-tab').forEach((tab) => {
      const isSelected = tab.dataset.band === bandKey;
      tab.classList.toggle('active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });

    musicBandTitle.textContent = band.title;
    musicBandDesc.textContent = band.desc;
    arpTrackLabel.textContent = band.trackLabel;

    musicLinksEl.innerHTML = '';
    if (Array.isArray(band.links)) {
      band.links.forEach((item) => {
        const a = document.createElement('a');
        a.className = 'music-link-pill';
        a.href = item.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = item.label;
        musicLinksEl.appendChild(a);
      });
    }

    if (arpPlaying) {
      arpStep = 0;
      startArpLoop();
    }
  }

  selectBand('puppets');

  document.querySelectorAll('.music-tab').forEach((tab) => {
    tab.addEventListener('click', () => selectBand(tab.dataset.band));
  });

  arpPlayBtn.addEventListener('click', () => {
    arpPlaying = !arpPlaying;
    arpPlayBtn.textContent = arpPlaying ? '❚❚' : '▶';
    arpPlayBtn.setAttribute('aria-pressed', String(arpPlaying));
    if (arpPlaying) {
      startArpLoop();
    } else {
      clearInterval(arpTimer);
    }
  });

  function syncCanvasDpr() {
    const dpr = window.devicePixelRatio || 1;
    const rect = waveCanvas.getBoundingClientRect();
    const cssW = Math.max(200, Math.round(rect.width || 320));
    const cssH = 28;
    if (waveCanvas.width !== cssW * dpr || waveCanvas.height !== cssH * dpr) {
      waveCanvas.width = cssW * dpr;
      waveCanvas.height = cssH * dpr;
    }
    return { w: cssW, h: cssH, dpr };
  }

  function drawWave() {
    const { w, h, dpr } = syncCanvasDpr();
    waveCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    waveCtx.clearRect(0, 0, w, h);

    waveCtx.beginPath();
    waveCtx.strokeStyle = arpPlaying ? '#f59e0b' : 'rgba(245, 158, 11, 0.35)';
    waveCtx.lineWidth = 2;

    const amp = arpPlaying ? 9 : 2;
    for (let x = 0; x < w; x++) {
      const y = h / 2 + Math.sin(x * 0.045 + wavePhase) * amp * Math.sin((x / w) * Math.PI);
      if (x === 0) waveCtx.moveTo(x, y);
      else waveCtx.lineTo(x, y);
    }
    waveCtx.stroke();

    wavePhase += arpPlaying ? 0.14 : 0.03;
    requestAnimationFrame(drawWave);
  }
  drawWave();

  /* =========================================================
     WALL 4: ONE-CLICK COPY WITH TOAST
     ========================================================= */
  let toastTimeout = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove('show'), 2000);
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`Copied: ${text}`);
    } catch (err) {
      showToast('Unable to copy');
    }
    document.body.removeChild(ta);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(`Copied: ${text}`))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  document.querySelectorAll('[data-copy]').forEach((card) => {
    card.addEventListener('click', () => copyText(card.dataset.copy));
  });

  // Initialize at hash wall (or Wall 0)
  goToWall(wallIndexFromHash(), false);
})();
