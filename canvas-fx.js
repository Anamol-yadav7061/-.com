/* =========================================================
   ANAMOL // STUDIO — 3D SCROLL-DRIVEN CANVAS DEPTH ENGINE
   ========================================================= */
(() => {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DEPTH = 1400;
  const NODE_COUNT = 78;
  let W = 0;
  let H = 0;
  let dpr = 1;
  let mx = 0;
  let my = 0;
  let tmx = 0;
  let tmy = 0;

  /* Deterministic spatial grid + precision nodes (no random cartoon blobs) */
  const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
    const angle = i * 2.3999632; /* Golden angle distribution */
    const radius = 180 + ((i * 53) % 720);
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius * 0.72,
      z: (i / NODE_COUNT) * DEPTH,
      cross: i % 5 === 0,
      accent: i % 9 === 0
    };
  });

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener(
    'pointermove',
    e => {
      tmx = (e.clientX / Math.max(1, W) - 0.5) * 64;
      tmy = (e.clientY / Math.max(1, H) - 0.5) * 44;
    },
    { passive: true }
  );

  resize();

  function renderFrame(scrollPos) {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const baseInk = isLight ? '15, 23, 42' : '226, 232, 240';
    const blueInk = isLight ? '37, 99, 235' : '59, 130, 246';
    const acInk = isLight ? '225, 29, 72' : '255, 45, 85';

    ctx.clearRect(0, 0, W, H);

    mx += (tmx - mx) * 0.06;
    my += (tmy - my) * 0.06;

    const cx = W * 0.5 - mx;
    const cy = H * 0.5 - my;
    const focal = Math.min(W, H) * 0.65;
    const travel = RM ? 0 : scrollPos * 0.52;
    const camRoll = RM ? 0 : scrollPos * 0.00028;
    const cosR = Math.cos(camRoll);
    const sinR = Math.sin(camRoll);

    /* 1. Subtle architectural perspective grid horizon lines */
    ctx.lineWidth = 1;
    const gridSpacing = 120;
    const gridOffset = RM ? 0 : (scrollPos * 0.15) % gridSpacing;
    ctx.strokeStyle = `rgba(${baseInk}, ${isLight ? 0.045 : 0.04})`;
    ctx.beginPath();
    for (let gx = -gridSpacing; gx <= W + gridSpacing; gx += gridSpacing) {
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
    }
    for (let gy = -gridOffset; gy <= H + gridSpacing; gy += gridSpacing) {
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
    }
    ctx.stroke();

    /* 2. 3D projected coordinate nodes advancing/reversing cleanly with scroll */
    const projected = [];
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      let z = ((n.z - travel) % DEPTH + DEPTH) % DEPTH;
      if (z < 40) z += DEPTH;

      const rx = n.x * cosR - n.y * sinR;
      const ry = n.x * sinR + n.y * cosR;

      const scale = focal / z;
      const sx = cx + rx * scale;
      const sy = cy + ry * scale;
      const alpha = Math.max(0, Math.min(1, 1 - z / DEPTH));

      if (sx < -60 || sx > W + 60 || sy < -60 || sy > H + 60) continue;

      projected.push({ sx, sy, alpha, scale, n });

      if (n.cross) {
        const arm = Math.max(2.5, 5.5 * scale);
        ctx.strokeStyle = `rgba(${n.accent ? acInk : blueInk}, ${(alpha * (isLight ? 0.42 : 0.48)).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(sx - arm, sy);
        ctx.lineTo(sx + arm, sy);
        ctx.moveTo(sx, sy - arm);
        ctx.lineTo(sx, sy + arm);
        ctx.stroke();
      } else {
        const r = Math.max(1, 2.2 * scale);
        ctx.fillStyle = `rgba(${n.accent ? acInk : baseInk}, ${(alpha * (isLight ? 0.32 : 0.42)).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /* 3. Connect nearby foreground nodes with hairline telemetry vectors */
    ctx.lineWidth = 0.75;
    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      if (a.alpha < 0.35) continue;
      for (let j = i + 1; j < Math.min(projected.length, i + 7); j++) {
        const b = projected[j];
        const dx = a.sx - b.sx;
        const dy = a.sy - b.sy;
        const dist = dx * dx + dy * dy;
        if (dist < 22000) {
          const lineA = Math.min(a.alpha, b.alpha) * (1 - dist / 22000) * (isLight ? 0.14 : 0.18);
          ctx.strokeStyle = `rgba(${blueInk}, ${lineA.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }
    }
  }

  /* Expose hook so scroll-engine can drive canvas synchronously with smoothed scroll */
  window.__AnamolCanvas = { renderFrame };
  renderFrame(window.scrollY || 0);
})();
