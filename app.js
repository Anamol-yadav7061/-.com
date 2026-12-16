(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ls = (k, v) => {
    try {
      if (v === undefined) return localStorage.getItem(k);
      v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
    } catch (e) {
      return null;
    }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const FORM_URL = ''; /* paste your Formspree form URL here to receive orders and messages straight in your inbox */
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

  const SV = [
    ['web', 'Website', 'Fast, responsive business or portfolio sites.'],
    ['webapp', 'Web app', 'Dashboards, portals and tools with logins.'],
    ['app', 'Mobile app', 'Android and iOS apps built around your idea.'],
    ['shop', 'Online store', 'Catalog, cart and orders that sell.'],
    ['sec', 'Security check', 'Permission-based testing to find weak spots.'],
    ['fix', 'Fixes & upkeep', 'Bugs, speed, updates and support.']
  ];

  const LY = [
    ['Hosting', 'Live on the web and ready for customers.'],
    ['Security', 'Tested for weak spots before anyone else finds them.'],
    ['Backend', 'Logins, orders and data that just work.'],
    ['Frontend', 'Fast pages that run on every screen.'],
    ['Design', 'Layouts and motion that feel premium.']
  ];

  const pick = () => {
    try { return JSON.parse(ls('ay_pick') || '[]'); } catch (e) { return []; }
  };

  /* Header + Footer */
  $('#hd').innerHTML = `<a class="lg" href="index.html"><img src="logo.jpg" alt="" onerror="this.outerHTML='<span class=ini>AY</span>'">ANAMOL // STUDIO</a><span id="ch"></span><nav><a href="index.html"${pg == 'index.html' ? ' class="on"' : ''}>HOME</a><a href="order.html"${pg == 'order.html' ? ' class="on"' : ''}>ORDER</a>${u ? `<a href="#" id="out">${esc(u).toUpperCase()} &middot; LOGOUT</a>` : `<a href="login.html"${pg == 'login.html' ? ' class="on"' : ''}>LOGIN</a>`}</nav>`;
  $('#ft').innerHTML = `<span>&copy; ${new Date().getFullYear()} Anamol Kumar Yadav</span><span><a href="mailto:${MAIL}">${MAIL}</a></span>`;
  const out = $('#out');
  if (out) out.onclick = e => { e.preventDefault(); ls('ay_user', null); location.href = 'index.html'; };

  /* Services menu (home) + checkbox list (order) */
  const mn = $('#menu-grid');
  if (mn) {
    const P = pick();
    mn.innerHTML = SV.map(([k, t, d], i) => `<button class="svc rv-flip${P.includes(k) ? ' sel' : ''}" data-k="${k}" style="transition-delay:${i * 0.08}s"><i>0${i + 1}</i><b>${t}</b><span>${d}</span></button>`).join('');
    $('#pk').textContent = P.length;
    $$('.svc', mn).forEach(b => b.onclick = () => {
      b.classList.toggle('sel');
      ls('ay_pick', JSON.stringify($$('.svc.sel', mn).map(x => x.dataset.k)));
      $('#pk').textContent = $$('.svc.sel', mn).length;
    });
  }

  const ck = $('#chk');
  if (ck) {
    const P = pick();
    ck.innerHTML = SV.map(([k, t]) => `<label><input type="checkbox" value="${t}"${P.includes(k) ? ' checked' : ''}>${t}</label>`).join('');
  }

  $$('[data-so]').forEach(e => e.innerHTML = SO.map(([t, h]) => `<a class="btn" href="${h}" target="_blank" rel="noopener">${t}</a>`).join(''));

  const mq = $('#mq');
  if (mq) {
    const h = ['WEBSITES', 'APPS', 'ONLINE STORES', 'SECURITY', 'FAST', 'RESPONSIVE'].map(x => `<span>${x} &bull;</span>`).join('');
    mq.innerHTML = `<div>${h}${h}</div>`;
  }

  /* =========================================================
     DOWN-SWIPE-ONLY REVEAL ENGINE
     - Animates when swiping/scrolling DOWN
     - Settles immediately without animation when scrolling UP
     ========================================================= */
  let lastY = scrollY;
  let scrollDir = 'down';
  addEventListener('scroll', () => {
    const y = scrollY;
    if (y > lastY) scrollDir = 'down';
    else if (y < lastY) scrollDir = 'up';
    lastY = y;
  }, { passive: true });

  const rvEls = $$('.rv, .rv-left, .rv-right, .rv-scale, .rv-flip');
  if ('IntersectionObserver' in window && !RM) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          if (scrollDir === 'up') {
            e.target.classList.add('instant', 'on');
          } else {
            e.target.classList.add('on');
          }
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.16 });
    rvEls.forEach(el => io.observe(el));
  } else {
    rvEls.forEach(el => el.classList.add('on'));
  }

  /* Sticky scroll-driven scenes (progresses forward on down-swipe, stays settled on up-swipe) */
  const E = t => t * t * (3 - 2 * t);
  const L = (a, b, t) => a + (b - a) * t;
  const C = t => Math.min(1, Math.max(0, t));
  const SC = [];

  const lay = $('#stk');
  if (lay) {
    const sl = LY.map(([t], k) => {
      const d = document.createElement('div');
      d.className = 'slab';
      d.textContent = `0${5 - k} ${t.toUpperCase()}`;
      lay.appendChild(d);
      return d;
    });
    SC.push([$('#s-layers'), p => {
      const g = L(6, 78, E(C(p * 1.4)));
      sl.forEach((s, k) => s.style.transform = `translateZ(${k * g}px)`);
      const i = Math.min(4, Math.floor(p * 5)), k = 4 - i;
      sl.forEach((s, j) => s.classList.toggle('on', j == k));
      $('#lcap').innerHTML = `<b>0${i + 1} ${LY[k][0]}</b>${LY[k][1]}`;
    }]);
  }

  const dv = $('#tr');
  if (dv) {
    const set = (id, a, v) => document.getElementById(id).setAttribute(a, v);
    const PH = ['Your idea gets picked up.', 'Built, tested and loaded.', 'On the road to you.', 'Delivered. Live.'];
    SC.push([$('#s-deliver'), p => {
      const sk = (a, b) => C((p - a) / (b - a));
      const X = p < 0.5 ? L(300, 110, E(sk(0, 0.15))) : L(110, 620, E(sk(0.5, 0.7)));
      const Y = p < 0.3 ? L(70, 212, E(sk(0.15, 0.3))) : p < 0.7 ? L(212, 90, E(sk(0.35, 0.5))) : p < 0.85 ? L(90, 278, E(sk(0.7, 0.8))) : L(278, 90, E(sk(0.85, 0.92)));
      const T = L(520, 1000, E(sk(0.88, 1)));
      set('tr', 'transform', `translate(${X},0)`);
      set('cb', 'y2', Y);
      set('sp', 'transform', `translate(0,${Y})`);
      set('tk', 'transform', `translate(${T},0)`);
      set('cx', 'transform', p < 0.3 ? 'translate(110,222)' : p < 0.8 ? `translate(${X},${Y + 10})` : `translate(${T + 100},288)`);
      $('#dcap').textContent = PH[p < 0.3 ? 0 : p < 0.5 ? 1 : p < 0.88 ? 2 : 3];
    }]);
  }

  const hp = $$('[data-hp]');
  let req = 0;
  const R = document.documentElement;
  function tick() {
    req = 0;
    const vh = innerHeight, h = document.documentElement.scrollHeight - vh;
    $('#bar').style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    let c = null;
    $$('[data-bg]').forEach(s => { if (s.getBoundingClientRect().top < vh * 0.5) c = s; });
    if (c) {
      R.style.setProperty('--bg', c.dataset.bg);
      R.style.setProperty('--fg', c.dataset.fg);
      const t = $('#ch');
      if (t) t.textContent = c.dataset.t;
    }
    SC.forEach(([el, fn]) => {
      const r = el.getBoundingClientRect();
      el._p = Math.max(el._p || 0, C(-r.top / (r.height - vh)));
      fn(RM ? 1 : el._p);
    });
    hp.forEach(e => {
      const r = e.getBoundingClientRect();
      e._p = Math.max(e._p || 0, C((vh - r.top) / (vh * 1.3)));
      e.style.setProperty('--hp', e._p.toFixed(3));
    });
  }
  const rq = () => req || (req = requestAnimationFrame(tick));
  addEventListener('scroll', rq, { passive: true });
  addEventListener('resize', rq);
  tick();

  /* Send an order or message */
  async function send(subject, data, ok, er) {
    const body = Object.entries(data).map(([k, v]) => k + ': ' + v).join('\n');
    if (FORM_URL) {
      try {
        const r = await fetch(FORM_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ subject, ...data })
        });
        if (!r.ok) throw 0;
        ok.textContent = 'Sent! Anamol will contact you by email.';
        return 1;
      } catch (e) {
        er.textContent = 'Could not send. Try again or email ' + MAIL + ' directly.';
      }
    } else {
      location.href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      ok.textContent = 'Your email app opened with the order. Press send there.';
      return 1;
    }
  }

  /* Order page */
  const of = $('#of');
  if (of) {
    if (!u) {
      of.hidden = true;
      $('#gate').hidden = false;
    } else {
      $('#who').textContent = u;
      of.onsubmit = async e => {
        e.preventDefault();
        const er = $('#er'), ok = $('#ok'), sv = $$('#chk input:checked').map(x => x.value), d = $('#dt').value.trim();
        er.textContent = ok.textContent = '';
        if (!sv.length) return er.textContent = 'Choose at least one service.';
        if (!d) return er.textContent = 'Tell me a little about your project.';
        await send('New order from ' + u, { Name: u, Email: ls('ay_mail') || '', Services: sv.join(', '), Budget: $('#bd').value, Deadline: $('#dl').value, Details: d }, ok, er);
      };
    }
  }

  /* Login page */
  const lf = $('#lf');
  if (lf) {
    let up = 0;
    const er = $('#er'), nx = new URLSearchParams(location.search).get('next');
    $$('.tab button').forEach(b => b.onclick = () => {
      up = b.dataset.m == 'up';
      $$('.tab button').forEach(x => x.classList.toggle('pri', x == b));
      $('#nl').hidden = !up;
      $('#go').textContent = up ? 'Create account' : 'Login';
    });
    lf.onsubmit = e => {
      e.preventDefault();
      const em = $('#em').value.trim(), pw = $('#pw').value, nm = $('#nm').value.trim();
      if (up && !nm) return er.textContent = 'Enter your name.';
      if (!/^\S+@\S+\.\S+$/.test(em)) return er.textContent = 'Enter a valid email.';
      if (pw.length < 6) return er.textContent = 'Password needs at least 6 characters.';
      ls('ay_user', nm || em.split('@')[0]);
      ls('ay_mail', em);
      location.href = ['order.html', 'index.html'].includes(nx) ? nx : 'index.html';
    };
  }

  /* Contact form */
  const cf = $('#cf');
  if (cf) {
    cf.onsubmit = async e => {
      e.preventDefault();
      const er = $('#cer'), ok = $('#cok');
      er.textContent = ok.textContent = '';
      const m = $('#cm').value.trim();
      if (!m) return er.textContent = 'Write a message first.';
      await send('Message from ' + (u || 'a visitor'), { Name: u || '', Email: ls('ay_mail') || '', Message: m }, ok, er);
    };
  }
})();
