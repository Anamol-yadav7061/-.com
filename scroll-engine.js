/* =========================================================
   ANAMOL // STUDIO — ZERO-REFLOW 60FPS SCROLL CHOREOGRAPHY
   - Pre-measures layout on init/resize (zero layout reads during scroll)
   - Advances smoothly on scroll DOWN, reverses cleanly on scroll UP
   ========================================================= */
(() => {
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = v => (v < 0 ? 0 : v > 1 ? 1 : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = t => t * t * (3 - 2 * t);

  window.__initScrollEngine = () => {
    const bar = document.getElementById('bar');
    const ch = document.getElementById('ch');

    const heroScene = document.getElementById('s-hero');
    const heroInner = document.getElementById('hero-inner');
    const heroRig = document.getElementById('hero-rig');
    const heroRing1 = document.getElementById('hero-ring-1');
    const heroRing2 = document.getElementById('hero-ring-2');

    const layersScene = document.getElementById('s-layers');
    const stk = document.getElementById('stk');
    const slabs = stk ? [...stk.querySelectorAll('.slab')] : [];
    const lcap = document.getElementById('lcap');
    const pips = [...document.querySelectorAll('.layer-pip')];
    const layerMeta = window.__ANAMOL_LAYERS || [];

    const deliverScene = document.getElementById('s-deliver');
    const gyro = document.getElementById('gyro');
    const r1 = document.getElementById('r1');
    const r2 = document.getElementById('r2');
    const r3 = document.getElementById('r3');
    const r4 = document.getElementById('r4');
    const core = document.getElementById('core-node');
    const phases = [...document.querySelectorAll('.dl-phase')];

    const outcomeScene = document.getElementById('s-outcome');
    const flyPlane = document.getElementById('fly-plane');
    const horizon = document.querySelector('[data-hp]');

    const mqA = document.getElementById('mq-a');
    const mqB = document.getElementById('mq-b');

    const scrubEls = [...document.querySelectorAll('.scrub, .scrub-side, .mask-reveal, .svc')];
    const chapterEls = [...document.querySelectorAll('[data-t]')];

    let vh = window.innerHeight || 800;
    let maxScroll = 1;
    let mHero = null;
    let mLayers = null;
    let mDeliver = null;
    let mOutcome = null;
    let mScrubs = [];
    let mChapters = [];

    let lastChapter = '';
    let lastLayerIdx = -1;
    let lastPhaseIdx = -1;
    let lastPct = -1;
    let rafId = 0;

    function boxMetrics(el) {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { top: r.top + (window.scrollY || 0), height: r.height };
    }

    function measure() {
      vh = window.innerHeight || 800;
      const sy = window.scrollY || 0;
      maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

      mHero = boxMetrics(heroScene);
      mLayers = boxMetrics(layersScene);
      mDeliver = boxMetrics(deliverScene);
      mOutcome = boxMetrics(outcomeScene);

      mScrubs = scrubEls.map(el => ({
        el,
        top: el.getBoundingClientRect().top + sy,
        lastP: -1
      }));

      mChapters = chapterEls.map(el => ({
        title: el.dataset.t,
        top: el.getBoundingClientRect().top + sy
      }));
    }

    function updateFrame() {
      rafId = 0;
      const sy = window.scrollY || 0;

      /* 1. Progress hairline */
      if (bar) {
        bar.style.transform = `scaleX(${clamp(sy / maxScroll).toFixed(4)})`;
      }

      /* 2. Background 3D Canvas */
      if (window.__AnamolCanvas) {
        window.__AnamolCanvas.renderFrame(sy);
      }

      /* 3. Active Chapter Label (only mutate DOM when changed) */
      if (ch && mChapters.length) {
        let active = mChapters[0].title;
        const threshold = sy + vh * 0.45;
        for (let i = 0; i < mChapters.length; i++) {
          if (mChapters[i].top <= threshold) active = mChapters[i].title;
        }
        if (active !== lastChapter) {
          lastChapter = active;
          ch.textContent = active;
        }
      }

      /* 4. Chapter 00 — Hero Rig (only update when in range) */
      if (mHero && heroInner && heroRig) {
        if (sy <= mHero.top + mHero.height + 120) {
          const hp = RM ? 0 : clamp((sy - mHero.top) / Math.max(1, mHero.height - vh));
          heroRig.style.transform = `rotateX(${(16 - hp * 46).toFixed(1)}deg) rotateY(${(24 + hp * 210).toFixed(1)}deg) rotateZ(${(hp * 60).toFixed(1)}deg) scale(${lerp(1, 1.28, hp).toFixed(3)})`;
          if (heroRing1) heroRing1.style.transform = `rotateX(72deg) rotateZ(${(hp * 360).toFixed(1)}deg)`;
          if (heroRing2) heroRing2.style.transform = `rotateY(68deg) rotateZ(${(-hp * 420).toFixed(1)}deg)`;
          heroInner.style.transform = `translate3d(0, ${(hp * -48).toFixed(1)}px, 0) scale(${lerp(1, 0.91, hp).toFixed(3)})`;
          heroInner.style.opacity = lerp(1, 0.14, smoothstep(hp)).toFixed(3);
        }
      }

      /* 5. Chapter 01 — Exploded 3D Engineering Stack */
      if (mLayers && stk && slabs.length) {
        if (sy + vh >= mLayers.top - 100 && sy <= mLayers.top + mLayers.height + 100) {
          const lp = RM ? 0.5 : clamp((sy - mLayers.top) / Math.max(1, mLayers.height - vh));
          const gap = lerp(8, 72, smoothstep(clamp(lp * 1.2)));
          stk.style.transform = `rotateX(${lerp(64, 48, lp).toFixed(1)}deg) rotateY(${(Math.sin(lp * Math.PI) * 14).toFixed(1)}deg) rotateZ(${lerp(-36, 18, lp).toFixed(1)}deg)`;
          for (let k = 0; k < slabs.length; k++) {
            slabs[k].style.transform = `translateZ(${(k * gap).toFixed(1)}px)`;
          }

          const idx = Math.min(slabs.length - 1, Math.floor(lp * slabs.length));
          if (idx !== lastLayerIdx) {
            lastLayerIdx = idx;
            const activeSlab = slabs.length - 1 - idx;
            for (let j = 0; j < slabs.length; j++) slabs[j].classList.toggle('on', j === activeSlab);
            for (let j = 0; j < pips.length; j++) pips[j].classList.toggle('on', j === idx);
            if (lcap && layerMeta[activeSlab]) {
              lcap.innerHTML = `<b>0${idx + 1} ${layerMeta[activeSlab][0]}</b>${layerMeta[activeSlab][1]}`;
            }
          }
        }
      }

      /* 6. Chapter 02 — 3D Orbital Gimbal & Phase Telemetry */
      if (mDeliver && gyro) {
        if (sy + vh >= mDeliver.top - 100 && sy <= mDeliver.top + mDeliver.height + 100) {
          const dp = RM ? 0.75 : clamp((sy - mDeliver.top) / Math.max(1, mDeliver.height - vh));
          const deg = dp * 720;

          gyro.style.transform = `rotateY(${(deg * 0.45).toFixed(1)}deg) rotateX(${(Math.sin(dp * Math.PI) * 26).toFixed(1)}deg) scale(${lerp(0.84, 1.1, dp).toFixed(3)})`;
          if (r1) r1.style.transform = `rotateZ(${deg.toFixed(1)}deg) rotateX(65deg)`;
          if (r2) r2.style.transform = `rotateZ(${(-deg * 1.35).toFixed(1)}deg) rotateY(58deg)`;
          if (r3) r3.style.transform = `rotateZ(${(deg * 1.75).toFixed(1)}deg) rotateX(-48deg)`;
          if (r4) r4.style.transform = `rotateZ(${(-deg * 0.9).toFixed(1)}deg) rotateY(-42deg)`;

          const pct = Math.round(dp * 100);
          if (core) {
            core.style.transform = `scale(${lerp(0.86, 1.15, smoothstep(dp)).toFixed(3)})`;
            if (pct !== lastPct) {
              lastPct = pct;
              core.textContent = pct >= 96 ? 'LIVE' : `${pct}%`;
            }
          }

          const phaseIdx = Math.min(3, Math.floor(dp * 4));
          if (phaseIdx !== lastPhaseIdx) {
            lastPhaseIdx = phaseIdx;
            for (let i = 0; i < phases.length; i++) phases[i].classList.toggle('on', i === phaseIdx);
          }
        }
      }

      /* 7. Chapter 03 — 3D Page Flythrough */
      if (mOutcome && flyPlane) {
        if (sy + vh >= mOutcome.top - 100 && sy <= mOutcome.top + mOutcome.height + 100) {
          const op = RM ? 0.5 : clamp((sy - mOutcome.top) / Math.max(1, mOutcome.height - vh));
          const tilt = op < 0.5 ? lerp(30, 0, smoothstep(op * 2)) : lerp(0, -10, smoothstep((op - 0.5) * 2));
          const sc = op < 0.5 ? lerp(0.86, 1.0, smoothstep(op * 2)) : lerp(1.0, 0.94, smoothstep((op - 0.5) * 2));
          const ty = op < 0.5 ? lerp(60, 0, smoothstep(op * 2)) : lerp(0, -34, smoothstep((op - 0.5) * 2));

          flyPlane.style.transform = `perspective(1200px) rotateX(${tilt.toFixed(1)}deg) translate3d(0, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
          flyPlane.style.opacity = (op < 0.14 ? lerp(0.25, 1, op / 0.14) : 1).toFixed(3);
          if (horizon) {
            horizon.style.setProperty('--hp', (RM ? 1 : smoothstep(op)).toFixed(3));
          }
        }
      }

      /* 8. Chapter 04 — Dual Opposing Scroll Marquee */
      if (!RM) {
        if (mqA) mqA.style.transform = `translate3d(${(-((sy * 0.34) % 720)).toFixed(1)}px, 0, 0)`;
        if (mqB) mqB.style.transform = `translate3d(${(((sy * 0.26) % 720) - 720).toFixed(1)}px, 0, 0)`;
      }

      /* 9. Scrub Elements & Service Cards (update only when --p changes!) */
      const invSpan = 1 / (vh * 0.56);
      for (let i = 0; i < mScrubs.length; i++) {
        const item = mScrubs[i];
        const p = RM ? 1 : clamp((sy + vh - item.top) * invSpan);
        const rounded = Math.round(p * 100) / 100;
        if (rounded !== item.lastP) {
          item.lastP = rounded;
          item.el.style.setProperty('--p', String(rounded));
        }
      }
    }

    function requestTick() {
      if (!rafId) rafId = requestAnimationFrame(updateFrame);
    }

    function refreshAll() {
      measure();
      updateFrame();
    }

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', refreshAll, { passive: true });
    window.addEventListener('load', refreshAll, { once: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshAll);
    }
    refreshAll();
  };
})();
