/* =========================================================
   ANAMOL // STUDIO — ULTRA-FAST 3D CANVAS DEPTH ENGINE
   ========================================================= */
(() => {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DEPTH = 1200;
  const NODE_COUNT = 44;
  let W = 0;
  let H = 0;
  let dpr = 1;
  let mx = 0;
  let my = 0;
  let lastScroll = -1;
  let lastTheme = '';

  const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
    const angle = i * 2.3999632;
    const radius = 160 + ((i * 61) % 680);
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius * 0.72,
      z: (i / NODE_COUNT) * DEPTH,
      cross: i % 4 === 0,
      accent: i % 8 === 0
    };
  });

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lastScroll = -1;
    renderFrame(window.scrollY || 0);
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener(
    'pointermove',
    e => {
      if (RM) return;
      mx = (e.clientX / Math.max(1, W) - 0.5) * 42;
      my = (e.clientY / Math.max(1, H) - 0.5) * 30;
      lastScroll = -1;
      renderFrame(window.scrollY || 0);
    },
    { passive: true }
  );

  function renderFrame(scrollPos) {
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    if (scrollPos === lastScroll && theme === lastTheme) return;
    lastScroll = scrollPos;
    lastTheme = theme;

    const isLight = theme === 'light';
    const baseInk = isLight ? '15, 23, 42' : '226, 232, 240';
    const blueInk = isLight ? '37, 99, 235' : '59, 130, 246';
    const acInk = isLight ? '225, 29, 72' : '255, 45, 85';

    ctx.clearRect(0, 0, W, H);

    const cx = W * 0.5 - mx;
    const cy = H * 0.5 - my;
    const focal = Math.min(W, H) * 0.62;
    const travel = RM ? 0 : scrollPos * 0.45;
    const camRoll = RM ? 0 : scrollPos * 0.00022;
    const cosR = Math.cos(camRoll);
    const sinR = Math.sin(camRoll);

    /* 1. Single-batch perspective grid */
    ctx.lineWidth = 1;
    const gridSpacing = 128;
    const gridOffset = RM ? 0 : (scrollPos * 0.14) % gridSpacing;
    ctx.strokeStyle = `rgba(${baseInk}, ${isLight ? 0.045 : 0.035})`;
    ctx.beginPath();
    for (let gx = 0; gx <= W; gx += gridSpacing) {
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
    }
    for (let gy = -gridOffset; gy <= H; gy += gridSpacing) {
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
    }
    ctx.stroke();

    /* 2. Batched 3D nodes & crosshairs */
    ctx.beginPath();
    ctx.strokeStyle = `rgba(${blueInk}, ${isLight ? 0.32 : 0.36})`;
    const dots = [];
    const acDots = [];

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      let z = ((n.z - travel) % DEPTH + DEPTH) % DEPTH;
      if (z < 60) z += DEPTH;

      const rx = n.x * cosR - n.y * sinR;
      const ry = n.x * sinR + n.y * cosR;
      const scale = focal / z;
      const sx = cx + rx * scale;
      const sy = cy + ry * scale;

      if (sx < -20 || sx > W + 20 || sy < -20 || sy > H + 20) continue;

      if (n.cross) {
        const arm = Math.max(2.5, 4.8 * scale);
        ctx.moveTo(sx - arm, sy);
        ctx.lineTo(sx + arm, sy);
        ctx.moveTo(sx, sy - arm);
        ctx.lineTo(sx, sy + arm);
      } else if (n.accent) {
        acDots.push(sx, sy, Math.max(1.2, 2.2 * scale));
      } else {
        dots.push(sx, sy, Math.max(1, 1.8 * scale));
      }
    }
    ctx.stroke();

    if (dots.length) {
      ctx.fillStyle = `rgba(${baseInk}, ${isLight ? 0.24 : 0.32})`;
      ctx.beginPath();
      for (let i = 0; i < dots.length; i += 3) {
        ctx.moveTo(dots[i] + dots[i + 2], dots[i + 1]);
        ctx.arc(dots[i], dots[i + 1], dots[i + 2], 0, 6.2832);
      }
      ctx.fill();
    }

    if (acDots.length) {
      ctx.fillStyle = `rgba(${acInk}, ${isLight ? 0.45 : 0.55})`;
      ctx.beginPath();
      for (let i = 0; i < acDots.length; i += 3) {
        ctx.moveTo(acDots[i] + acDots[i + 2], acDots[i + 1]);
        ctx.arc(acDots[i], acDots[i + 1], acDots[i + 2], 0, 6.2832);
      }
      ctx.fill();
    }
  }

  window.__AnamolCanvas = { renderFrame };
  resize();
})();
