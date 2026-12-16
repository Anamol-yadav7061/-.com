/* =========================================================
   ANAMOL // STUDIO — CORE APPLICATION & INTERACTIONS
   ========================================================= */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ls = (k, v) => {
    try {
      if (v === undefined) return localStorage.getItem(k);
      v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
    } catch (e) {
      return null;
    }
  };
  const esc = s =>
    String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Theme Initialization (Dark default + Light toggle) */
  const savedTheme = ls('ay_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const FORM_URL = ''; /* Optional Formspree endpoint URL */
  const MAIL = 'anamolsir7061@gmail.com';
  const pg = location.pathname.split('/').pop() || 'index.html';
  const u = ls('ay_user');

  const SO = [
    ['Email', 'mailto:' + MAIL],
    ['Telegram', 'https://t.me/AnamolKumarsir'],
    ['Instagram', 'https://www.instagram.com/anamol_7061'],
    ['YouTube', 'https://youtube.com/@anamolkumar-e1k'],
    ['X', 'https://x.com/AnamolkumarXA'],
    ['Discord', 'https://discord.gg/anamol_706153'],
    ['Reddit', 'https://reddit.com/user/Devloper7061'],
    ['GitHub', 'https://github.com/Anamol-yadav7061']
  ];

  const ICONS = {
    web: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    webapp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
    app: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/></svg>',
    shop: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    sec: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    fix: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
  };

  const SV = [
    ['web', 'Website', 'Fast, responsive business or portfolio sites.'],
    ['webapp', 'Web app', 'Dashboards, portals and tools with logins.'],
    ['app', 'Mobile app', 'Android and iOS apps built around your idea.'],
    ['shop', 'Online store', 'Catalog, cart and orders that sell.'],
    ['sec', 'Security check', 'Permission-based testing to find weak spots.'],
    ['fix', 'Fixes & upkeep', 'Bugs, speed, updates and support.']
  ];

  const LY = [
    ['Hosting', 'Live on the web with SSL, DNS and global edge speed.'],
    ['Security', 'Audited headers, sanitized inputs and permission boundaries.'],
    ['Backend', 'Authentication, orders, APIs and persistent storage.'],
    ['Frontend', 'Zero-bloat responsive layouts with smooth 60fps motion.'],
    ['Design', 'Clear hierarchy, custom typography and crafted UI systems.']
  ];
  window.__ANAMOL_LAYERS = LY;

  const pick = () => {
    try {
      return JSON.parse(ls('ay_pick') || '[]');
    } catch (e) {
      return [];
    }
  };

  /* Header & Footer */
  const hd = $('#hd');
  if (hd) {
    const themeIcon = savedTheme === 'light' ? ICONS.moon : ICONS.sun;
    hd.innerHTML = `
      <a class="lg" href="index.html">
        <img src="logo.jpg" alt="Anamol Kumar Yadav" onerror="this.outerHTML='<span class=ini>AY</span>'">
        <span>ANAMOL<span class="brand-tag"> // STUDIO</span></span>
      </a>
      <div class="hd-mid">
        <span class="hd-dot" aria-hidden="true"></span>
        <span id="ch">00 / Start</span>
      </div>
      <div class="hd-right">
        <nav aria-label="Main navigation">
          <a href="index.html"${pg === 'index.html' ? ' class="on"' : ''}>HOME</a>
          <a href="order.html"${pg === 'order.html' ? ' class="on"' : ''}>ORDER</a>
          ${u ? `<a href="#" id="out">${esc(u).toUpperCase()} &middot; LOGOUT</a>` : `<a href="login.html"${pg === 'login.html' ? ' class="on"' : ''}>LOGIN</a>`}
        </nav>
        <button type="button" class="theme-btn" id="theme-toggle" aria-label="Toggle color theme">${themeIcon}</button>
      </div>`;

    const themeBtn = $('#theme-toggle');
    if (themeBtn) {
      themeBtn.onclick = () => {
        const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        ls('ay_theme', next);
        themeBtn.innerHTML = next === 'light' ? ICONS.moon : ICONS.sun;
        if (window.__AnamolCanvas) window.__AnamolCanvas.renderFrame(window.scrollY || 0);
      };
    }

    const out = $('#out');
    if (out) {
      out.onclick = e => {
        e.preventDefault();
        ls('ay_user', null);
        location.href = 'index.html';
      };
    }
  }

  const ft = $('#ft');
  if (ft) {
    ft.innerHTML = `
      <span>&copy; ${new Date().getFullYear()} Anamol Kumar Yadav &middot; All rights reserved</span>
      <div class="ft-links">
        <a href="order.html">Order</a>
        <a href="privacy.html">Privacy</a>
        <a href="terms.html">Terms</a>
        <a href="mailto:${MAIL}">${MAIL}</a>
      </div>`;
  }

  /* 01 / Layers DOM Construction */
  const stk = $('#stk');
  const pipsWrap = $('#l-pips');
  if (stk) {
    LY.forEach(([title], k) => {
      const slab = document.createElement('div');
      slab.className = 'slab';
      slab.innerHTML = `
        <div class="slab-top">
          <span>LAYER 0${5 - k}</span>
          <span class="slab-dot"></span>
        </div>
        <div class="slab-title">${title.toUpperCase()}</div>`;
      stk.appendChild(slab);

      if (pipsWrap) {
        const pip = document.createElement('span');
        pip.className = 'layer-pip';
        pipsWrap.appendChild(pip);
      }
    });
  }

  /* 04 / Dual Opposing Marquee DOM */
  const mqWrap = $('#mq');
  if (mqWrap) {
    const rowA = ['WEBSITES', 'WEB APPS', 'MOBILE APPS', 'ONLINE STORES', 'SECURITY', 'BESPOKE UI']
      .map(x => `<span>${x} &bull;</span>`)
      .join('');
    const rowB = ['FAST', 'RESPONSIVE', 'AUDITED', 'SCALABLE', 'HARDENED', 'BUILT TO LAST']
      .map(x => `<span>${x} &bull;</span>`)
      .join('');
    mqWrap.innerHTML = `
      <div class="mq-row"><div class="mq-track" id="mq-a">${rowA}${rowA}${rowA}</div></div>
      <div class="mq-row"><div class="mq-track" id="mq-b">${rowB}${rowB}${rowB}</div></div>`;
  }

  /* 05 / Services Selector Grid (Home) + Checkboxes (Order) */
  const mn = $('#menu-grid');
  if (mn) {
    const P = pick();
    mn.innerHTML = SV.map(
      ([k, t, d], i) => `
      <button type="button" class="svc${P.includes(k) ? ' sel' : ''}" data-k="${k}" aria-pressed="${P.includes(k)}">
        <div class="svc-head">
          <span class="svc-icon">${ICONS[k] || ''}</span>
          <i>0${i + 1}</i>
        </div>
        <b>${t}</b>
        <span>${d}</span>
      </button>`
    ).join('');

    const updateCount = () => {
      const selected = $$('.svc.sel', mn).map(x => x.dataset.k);
      ls('ay_pick', JSON.stringify(selected));
      const pk = $('#pk');
      if (pk) pk.textContent = String(selected.length);
    };

    const pk = $('#pk');
    if (pk) pk.textContent = String(P.length);

    $$('.svc', mn).forEach(b => {
      b.onclick = () => {
        const isSel = b.classList.toggle('sel');
        b.setAttribute('aria-pressed', String(isSel));
        updateCount();
      };
    });
  }

  const ck = $('#chk');
  if (ck) {
    const P = pick();
    ck.innerHTML = SV.map(
      ([k, t]) => `<label><input type="checkbox" value="${t}"${P.includes(k) ? ' checked' : ''}>${t}</label>`
    ).join('');
  }

  /* Social Links */
  $$('[data-so]').forEach(e => {
    e.innerHTML = SO.map(
      ([t, h], idx) =>
        `<a class="btn scrub" style="transition-delay:${idx * 25}ms" href="${h}" target="_blank" rel="noopener noreferrer">${t}</a>`
    ).join('');
  });

  /* Smooth anchor jump for #menu etc. */
  $$('a[href^="#"]').forEach(a => {
    a.onclick = e => {
      const target = $(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    };
  });

  /* Initialize Scroll Choreography Engine */
  if (typeof window.__initScrollEngine === 'function') {
    window.__initScrollEngine();
  }

  /* Send Helper (Formspree or mailto fallback) */
  async function send(subject, data, ok, er) {
    const body = Object.entries(data)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');
    if (FORM_URL) {
      try {
        const r = await fetch(FORM_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ subject, ...data })
        });
        if (!r.ok) throw new Error('Request failed');
        ok.textContent = 'Sent! Anamol will contact you by email.';
        return 1;
      } catch (e) {
        er.textContent = 'Could not send. Try again or email ' + MAIL + ' directly.';
        return 0;
      }
    } else {
      location.href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      ok.textContent = 'Your email app opened with the message. Press send there.';
      return 1;
    }
  }

  /* Order Page Logic */
  const of = $('#of');
  if (of) {
    if (!u) {
      of.hidden = true;
      $('#gate').hidden = false;
    } else {
      $('#who').textContent = u;
      of.onsubmit = async e => {
        e.preventDefault();
        const er = $('#er');
        const ok = $('#ok');
        const sv = $$('#chk input:checked').map(x => x.value);
        const d = $('#dt').value.trim();
        er.textContent = '';
        ok.textContent = '';
        if (!sv.length) return (er.textContent = 'Choose at least one service.');
        if (!d) return (er.textContent = 'Tell me a little about your project.');
        await send(
          'New order from ' + u,
          {
            Name: u,
            Email: ls('ay_mail') || '',
            Services: sv.join(', '),
            Budget: $('#bd').value.trim(),
            Deadline: $('#dl').value.trim(),
            Details: d
          },
          ok,
          er
        );
      };
    }
  }

  /* Login Page Logic */
  const lf = $('#lf');
  if (lf) {
    let up = 0;
    const er = $('#er');
    const nx = new URLSearchParams(location.search).get('next');
    $$('.tab button').forEach(b => {
      b.onclick = () => {
        up = b.dataset.m === 'up';
        $$('.tab button').forEach(x => x.classList.toggle('pri', x === b));
        $('#nl').hidden = !up;
        $('#go').textContent = up ? 'Create account' : 'Login';
        er.textContent = '';
      };
    });
    lf.onsubmit = e => {
      e.preventDefault();
      er.textContent = '';
      const em = $('#em').value.trim();
      const pw = $('#pw').value;
      const nm = $('#nm').value.trim();
      if (up && !nm) return (er.textContent = 'Enter your name.');
      if (!/^\S+@\S+\.\S+$/.test(em)) return (er.textContent = 'Enter a valid email.');
      if (pw.length < 6) return (er.textContent = 'Password needs at least 6 characters.');
      ls('ay_user', nm || em.split('@')[0]);
      ls('ay_mail', em);
      location.href = ['order.html', 'index.html'].includes(nx) ? nx : 'index.html';
    };
  }

  /* Contact Form Logic */
  const cf = $('#cf');
  if (cf) {
    $('#cm').oninput = () => { $('#cer').textContent = ''; };
    cf.onsubmit = async e => {
      e.preventDefault();
      const er = $('#cer');
      const ok = $('#cok');
      er.textContent = '';
      ok.textContent = '';
      const m = $('#cm').value.trim();
      if (!m) return (er.textContent = 'Write a message first.');
      await send(
        'Message from ' + (u || 'a visitor'),
        { Name: u || '', Email: ls('ay_mail') || '', Message: m },
        ok,
        er
      );
    };
  }
})();
