/* =========================================================
   ANAMOL // STUDIO — BIDIRECTIONAL DAMPED SCROLL ENGINE
   - Everything advances on scroll DOWN and reverses on scroll UP
   ========================================================= */
(() => {
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = v => Math.min(1, Math.max(0, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = t => t * t * (3 - 2 * t);

  window.__initScrollEngine = () => {
    const bar = document.getElementById('bar');
    const ch = document.getElementById('ch');

    /* Chapter 00: Hero Rig */
    const heroScene = document.getElementById('s-hero');
    const heroInner = document.getElementById('hero-inner');
    const heroRig = document.getElementById('hero-rig');
    const heroRing1 = document.getElementById('hero-ring-1');
    const heroRing2 = document.getElementById('hero-ring-2');

    /* Chapter 01: Layers */
    const layersScene = document.getElementById('s-layers');
    const stk = document.getElementById('stk');
    const slabs = stk ? [...stk.querySelectorAll('.slab')] : [];
    const lcap = document.getElementById('lcap');
    const pips = [...document.querySelectorAll('.layer-pip')];
    const layerMeta = window.__ANAMOL_LAYERS || [];

    /* Chapter 02: Delivery */
    const deliverScene = document.getElementById('s-deliver');
    const gyro = document.getElementById('gyro');
    const r1 = document.getElementById('r1');
    const r2 = document.getElementById('r2');
    const r3 = document.getElementById('r3');
    const r4 = document.getElementById('r4');
    const core = document.getElementById('core-node');
    const phases = [...document.querySelectorAll('.dl-phase')];

    /* Chapter 03: Flythrough */
    const outcomeScene = document.getElementById('s-outcome');
    const flyPlane = document.getElementById('fly-plane');
    const horizon = document.querySelector('[data-hp]');

    /* Chapter 04: Dual Marquee */
    const mqA = document.getElementById('mq-a');
    const mqB = document.getElementById('mq-b');

    /* Generic Scrubbed Elements */
    const scrubs = [...document.querySelectorAll('.scrub, .scrub-side, .mask-reveal')];
    const svcs = [...document.querySelectorAll('.svc')];
    const chapters = [...document.querySelectorAll('[data-t]')];

    let targetY = window.scrollY || 0;
    let smoothY = targetY;
    let prevSmoothY = targetY;
    let rafId = 0;

    function updateFrame() {
      rafId = 0;
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

      targetY = window.scrollY || 0;
      const diff = targetY - smoothY;

      if (RM || Math.abs(diff) < 0.25) {
        smoothY = targetY;
      } else {
        smoothY += diff * 0.16;
        rafId = requestAnimationFrame(updateFrame);
      }

      const vel = Math.max(-45, Math.min(45, smoothY - prevSmoothY));
      prevSmoothY = smoothY;

      /* 1. Global Scroll Progress Bar */
      if (bar) {
        bar.style.transform = `scaleX(${clamp(smoothY / maxScroll).toFixed(4)})`;
      }

      /* 2. Canvas 3D Depth Coordinate Backdrop */
      if (window.__AnamolCanvas) {
        window.__AnamolCanvas.renderFrame(smoothY);
      }

      /* 3. Active Chapter Indicator */
      if (ch && chapters.length) {
        let activeTitle = chapters[0].dataset.t;
        for (let i = 0; i < chapters.length; i++) {
          if (chapters[i].getBoundingClientRect().top <= vh * 0.45) {
            activeTitle = chapters[i].dataset.t;
          }
        }
        ch.textContent = activeTitle;
      }

      /* 4. Chapter 00 — Hero 3D Rig & Parallax */
      if (heroScene && heroInner && heroRig) {
        const hr = heroScene.getBoundingClientRect();
        const span = Math.max(1, hr.height - vh);
        const hp = RM ? 0 : clamp(-hr.top / span);
        const rotY = 24 + hp * 210;
        const rotX = 16 - hp * 48;
        const rotZ = hp * 65;

        heroRig.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${lerp(1, 1.32, hp).toFixed(3)})`;
        if (heroRing1) heroRing1.style.transform = `rotateX(72deg) rotateZ(${(hp * 360).toFixed(1)}deg)`;
        if (heroRing2) heroRing2.style.transform = `rotateY(68deg) rotateZ(${(-hp * 420).toFixed(1)}deg)`;

        heroInner.style.transform = `translate3d(0, ${(hp * -54).toFixed(1)}px, ${(hp * -140).toFixed(1)}px) scale(${lerp(1, 0.9, hp).toFixed(3)})`;
        heroInner.style.opacity = String(lerp(1, 0.12, smoothstep(hp)).toFixed(3));
      }

      /* 5. Chapter 01 — Exploded 3D Engineering Stack */
      if (layersScene && stk && slabs.length) {
        const lr = layersScene.getBoundingClientRect();
        const lp = RM ? 0.5 : clamp(-lr.top / Math.max(1, lr.height - vh));
        const gap = lerp(8, 76, smoothstep(clamp(lp * 1.2)));
        const rotX = lerp(64, 48, lp);
        const rotZ = lerp(-36, 18, lp);
        const rotY = Math.sin(lp * Math.PI) * 14;

        stk.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`;
        for (let k = 0; k < slabs.length; k++) {
          slabs[k].style.transform = `translateZ(${(k * gap).toFixed(1)}px)`;
        }

        const idx = Math.min(slabs.length - 1, Math.floor(lp * slabs.length));
        const activeSlab = slabs.length - 1 - idx;
        for (let j = 0; j < slabs.length; j++) {
          slabs[j].classList.toggle('on', j === activeSlab);
        }
        for (let j = 0; j < pips.length; j++) {
          pips[j].classList.toggle('on', j === idx);
        }
        if (lcap && layerMeta[activeSlab]) {
          lcap.innerHTML = `<b>0${idx + 1} ${layerMeta[activeSlab][0]}</b>${layerMeta[activeSlab][1]}`;
        }
      }

      /* 6. Chapter 02 — 3D Orbital Gimbal & Pipeline */
      if (deliverScene && gyro) {
        const dr = deliverScene.getBoundingClientRect();
        const dp = RM ? 0.75 : clamp(-dr.top / Math.max(1, dr.height - vh));
        const deg = dp * 720;

        gyro.style.transform = `rotateY(${(deg * 0.45).toFixed(1)}deg) rotateX(${(Math.sin(dp * Math.PI) * 28).toFixed(1)}deg) scale(${lerp(0.84, 1.12, dp).toFixed(3)})`;
        if (r1) r1.style.transform = `rotateZ(${deg.toFixed(1)}deg) rotateX(65deg)`;
        if (r2) r2.style.transform = `rotateZ(${(-deg * 1.35).toFixed(1)}deg) rotateY(58deg)`;
        if (r3) r3.style.transform = `rotateZ(${(deg * 1.75).toFixed(1)}deg) rotateX(-48deg)`;
        if (r4) r4.style.transform = `rotateZ(${(-deg * 0.9).toFixed(1)}deg) rotateY(-42deg)`;
        if (core) {
          core.style.transform = `scale(${lerp(0.86, 1.16, smoothstep(dp)).toFixed(3)})`;
          const pct = Math.round(dp * 100);
          core.textContent = pct >= 96 ? 'LIVE' : `${pct}%`;
        }

        const phaseIdx = Math.min(3, Math.floor(dp * 4));
        for (let i = 0; i < phases.length; i++) {
          phases[i].classList.toggle('on', i === phaseIdx);
        }
      }

      /* 7. Chapter 03 — 3D Page Flythrough Showcase */
      if (outcomeScene && flyPlane) {
        const or = outcomeScene.getBoundingClientRect();
        const op = RM ? 0.5 : clamp(-or.top / Math.max(1, or.height - vh));
        /* Enters tilted forward (32deg), flattens smoothly to 0deg mid-scroll, tilts out (-10deg) */
        const tilt = op < 0.5
          ? lerp(32, 0, smoothstep(op * 2))
          : lerp(0, -12, smoothstep((op - 0.5) * 2));
        const sc = op < 0.5
          ? lerp(0.84, 1.0, smoothstep(op * 2))
          : lerp(1.0, 0.94, smoothstep((op - 0.5) * 2));
        const ty = op < 0.5
          ? lerp(70, 0, smoothstep(op * 2))
          : lerp(0, -40, smoothstep((op - 0.5) * 2));

        flyPlane.style.transform = `perspective(1400px) rotateX(${tilt.toFixed(2)}deg) translate3d(0, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        flyPlane.style.opacity = String(op < 0.15 ? lerp(0.25, 1, op / 0.15).toFixed(3) : 1);

        if (horizon) {
          horizon.style.setProperty('--hp', (RM ? 1 : smoothstep(op)).toFixed(3));
        }
      }

      /* 8. Chapter 04 — Dual Opposing Scroll Marquee + Velocity Skew */
      if (!RM) {
        const skew = (vel * 0.22).toFixed(2);
        if (mqA) {
          const offsetA = -((smoothY * 0.36) % 720);
          mqA.style.transform = `translate3d(${offsetA.toFixed(1)}px, 0, 0) skewX(${skew}deg)`;
        }
        if (mqB) {
          const offsetB = ((smoothY * 0.28) % 720) - 720;
          mqB.style.transform = `translate3d(${offsetB.toFixed(1)}px, 0, 0) skewX(${(-skew).toFixed(2)}deg)`;
        }
      }

      /* 9. Bidirectional .scrub, .scrub-side, .mask-reveal Elements */
      for (let i = 0; i < scrubs.length; i++) {
        const el = scrubs[i];
        if (RM) {
          el.style.setProperty('--p', '1');
          continue;
        }
        const rect = el.getBoundingClientRect();
        const p = clamp((vh - rect.top) / (vh * 0.56));
        el.style.setProperty('--p', p.toFixed(3));
      }

      /* 10. Service Cards 3D Perspective Tilt + Genie Velocity Compression */
      for (let i = 0; i < svcs.length; i++) {
        const card = svcs[i];
        if (RM) continue;
        const rect = card.getBoundingClientRect();
        const p = clamp((vh - rect.top) / (vh * 0.62));
        const rx = lerp(18, 0, smoothstep(p));
        const ty = lerp(42, 0, smoothstep(p));
        const genie = 1 - Math.min(0.035, Math.abs(vel) * 0.0012);
        card.style.opacity = String(lerp(0.1, 1, p).toFixed(3));
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) translate3d(0, ${ty.toFixed(1)}px, 0) scaleX(${genie.toFixed(3)})`;
      }
    }

    function requestTick() {
      if (!rafId) {
        rafId = requestAnimationFrame(updateFrame);
      }
    }

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick, { passive: true });
    updateFrame();
  };
})();
