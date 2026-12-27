// ============================================================
//  ✨ fx.js — анимации сайта (загрузка, печать, глитч, ки-частицы,
//  появление при прокрутке, 3D-наклон карточек, вкладки, прогресс)
// ============================================================
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const body = document.body;
  const nick = (window.SITE && window.SITE.nick) || 'cactu_c';

  // ---------- 1. экран загрузки (раз за визит) ----------
  function boot(done) {
    let seen = false;
    try { seen = sessionStorage.getItem('cactuBoot'); sessionStorage.setItem('cactuBoot', '1'); } catch (e) {}
    if (reduce || seen) return done();
    body.classList.add('is-booting');
    const box = document.createElement('div'); box.className = 'boot'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<pre class="boot__log"></pre><div class="boot__bar"><i></i></div><div class="boot__skip">loading</div>';
    body.appendChild(box);
    const log = $('.boot__log', box), bar = $('.boot__bar i', box);
    const L = []; const OLD = [
      ['dim', 'CACTU-BIOS v9.0.01  (c) capsule corp.'],
      ['', '> mounting /home/' + nick + ' ...'],
      ['ok', '  [ OK ] strawberries.dll'],
      ['ok', '  [ OK ] cosy_chaos.sys'],
      ['ok', '  [ OK ] roblox_studio.exe'],
      ['wr', '  [WARN] power level rising ...'],
      ['wr', '  [WARN] it\'s over 9000!!'],
      ['', '> starting ' + nick + '.exe'],
    ];
    let i = 0, finished = false;
    const step = () => {
      if (finished) return;
      if (i < L.length) {
        const s = document.createElement('span'); s.className = L[i][0]; s.textContent = L[i][1]; log.appendChild(s);
        i++; bar.style.width = Math.round(i / L.length * 100) + '%';
        setTimeout(step, 150 + Math.random() * 110);
      } else {
        // ждём нажатия: без него браузер не разрешит включить музыку
        const sk = $('.boot__skip', box); sk.textContent = 'PRESS START'; sk.classList.add('is-start');
      }
    };
    const end = () => {
      if (finished) return; finished = true;
      dispatchEvent(new Event('cactu:enter'));        // music.js включает музыку
      removeEventListener('keydown', end); box.removeEventListener('click', end);
      box.classList.add('is-out');
      setTimeout(() => {
        box.remove(); body.classList.remove('is-booting'); body.classList.add('crt-on');
        setTimeout(() => body.classList.remove('crt-on'), 700);
        done();
      }, 520);
    };
    addEventListener('keydown', end); box.addEventListener('click', end);
    setTimeout(step, 250);
  }

  // ---------- 2. печать заголовка + глитч ----------
  const h1 = $('.hello__cmd'), nickEl = $('#nick');
  const textNodes = [];
  if (h1) {
    const walk = (n) => n.childNodes.forEach((c) => {
      if (c.nodeType === 3) textNodes.push([c, c.textContent]);
      else if (!c.classList.contains('cursor')) walk(c);
    });
    walk(h1);
    if (!reduce) textNodes.forEach(([n]) => { n.textContent = ''; });
  }
  function typeTitle() {
    if (reduce || !textNodes.length) return glitchLoop();
    let ni = 0, ci = 0;
    const tick = () => {
      const [n, full] = textNodes[ni];
      n.textContent = full.slice(0, ++ci);
      if (ci >= full.length) { ni++; ci = 0; }
      if (ni < textNodes.length) setTimeout(tick, 45 + Math.random() * 55);
      else { glitch(); glitchLoop(); }
    };
    setTimeout(tick, 200);
  }
  function glitch() {
    if (!nickEl) return;
    nickEl.dataset.text = nickEl.textContent;
    nickEl.classList.remove('is-glitch'); void nickEl.offsetWidth; nickEl.classList.add('is-glitch');
    setTimeout(() => nickEl.classList.remove('is-glitch'), 500);
  }
  function glitchLoop() {
    if (!nickEl || reduce) return;
    nickEl.dataset.text = nickEl.textContent;
    nickEl.addEventListener('mouseenter', glitch);
    (function loop() { setTimeout(() => { if (!document.hidden) glitch(); loop(); }, 3500 + Math.random() * 3500); })();
  }

  // ---------- 3. ки-частицы на фоне ----------
  function ki() {
    if (reduce) return;
    const c = document.createElement('canvas'); c.className = 'ki'; c.setAttribute('aria-hidden', 'true'); body.prepend(c);
    const ctx = c.getContext('2d');
    const COLORS = ['#bfe6cb', '#f2e2b6', '#e08d7c', '#bfe6cb', '#FBFDFF'];
    let W, H, parts = [];
    const S = 3;                                   // размер «пикселя»
    const resize = () => {
      W = c.width = Math.ceil(innerWidth / S); H = c.height = Math.ceil(innerHeight / S);
      const n = Math.min(70, Math.round(W * H / 2600));
      parts = Array.from({ length: n }, () => spawn(true));
    };
    const spawn = (any) => ({ x: Math.random() * W, y: any ? Math.random() * H : H + 2, v: .08 + Math.random() * .25,
      w: Math.random() * Math.PI * 2, c: COLORS[(Math.random() * COLORS.length) | 0], s: Math.random() < .2 ? 2 : 1, a: .25 + Math.random() * .5 });
    let mx = -99, my = -99;
    addEventListener('pointermove', (e) => { mx = e.clientX / S; my = e.clientY / S; }, { passive: true });
    let last = 0;
    const draw = (t) => {
      requestAnimationFrame(draw);
      if (document.hidden || t - last < 33) return; last = t;
      ctx.clearRect(0, 0, W, H);
      parts.forEach((p, i) => {
        p.y -= p.v; p.w += .03; p.x += Math.sin(p.w) * .15;
        const dx = p.x - mx, dy = p.y - my, d = dx * dx + dy * dy;     // разлетаются от курсора
        if (d < 400) { p.x += dx / 12; p.y += dy / 12; }
        if (p.y < -3) parts[i] = spawn(false);
        ctx.globalAlpha = p.a * (.6 + .4 * Math.sin(p.w * 2));
        ctx.fillStyle = p.c; ctx.fillRect(p.x | 0, p.y | 0, p.s, p.s);
      });
    };
    resize(); addEventListener('resize', resize); requestAnimationFrame(draw);
  }

  // ---------- 4. появление при прокрутке ----------
  function reveal() {
    $$('.code .ln').forEach((l, i) => l.style.setProperty('--i', i));
    if (reduce || !('IntersectionObserver' in window)) { $$('.code .ln').forEach((l) => { l.style.opacity = 1; }); return; }
    const blocks = $$('.grid > .file, .file--wide, .scene');
    $$('.grid > .file').forEach((f, i) => f.style.setProperty('--d', (i * 120) + 'ms'));
    blocks.forEach((b) => b.classList.add('rv'));
    // элементы, которые выскакивают по очереди внутри блока
    const groups = ['.socials', '.links', '.log', '.proj', '.reel'];
    groups.forEach((g) => $$(g).forEach((p) => Array.from(p.children).forEach((ch, i) => {
      ch.classList.add('pop-in'); ch.style.setProperty('--i', i);
      ch.addEventListener('animationend', (e) => { if (e.animationName === 'pop-in') ch.classList.remove('pop-in'); });
    })));
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { threshold: .12, rootMargin: '0px 0px -30px 0px' });
    blocks.forEach((b) => io.observe(b));
  }

  // ---------- 5. 3D-наклон карточек ----------
  function tilt() {
    if (reduce || matchMedia('(hover: none)').matches) return;
    $$('.pj, .tile, .discord').forEach((card) => {
      card.classList.add('tilt');
      const MAX = card.classList.contains('discord') ? 4 : 8;
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (x * 100) + '%'); card.style.setProperty('--my', (y * 100) + '%');
        card.style.setProperty('--ry', ((x - .5) * MAX * 2).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((.5 - y) * MAX * 2).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
    });
  }

  // ---------- 6. вкладки следят за прокруткой + полоса прогресса ----------
  function scrollUi() {
    const bar = document.createElement('div'); bar.className = 'scrollbar'; bar.setAttribute('aria-hidden', 'true'); body.appendChild(bar);
    const tabs = $$('.tabs .tab');
    const secs = tabs.map((t) => document.getElementById(t.getAttribute('href').slice(1))).filter(Boolean);
    let ticking = false, want = location.hash.slice(1), moved = false;
    const upd = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
      // если секции стоят рядом в одной строке, считается только первая
      let cur = secs[0], prevTop = null;
      secs.forEach((s) => {
        const top = s.getBoundingClientRect().top;
        if (prevTop !== null && Math.abs(top - prevTop) < 6) return;
        prevTop = top;
        if (top < 140) cur = s;
      });
      if (max - scrollY < 4) cur = secs[secs.length - 1];
      // links и telegram стоят рядом: подсвечиваем тот, который выбрали
      const w = want && secs.find((s) => s.id === want);
      if (w && cur && Math.abs(w.getBoundingClientRect().top - cur.getBoundingClientRect().top) < 6) cur = w;
      tabs.forEach((t) => t.classList.toggle('is-on', cur && t.getAttribute('href') === '#' + cur.id));
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    tabs.forEach((t) => t.addEventListener('click', () => { want = t.getAttribute('href').slice(1); moved = true; upd(); }));
    addEventListener('hashchange', () => { want = location.hash.slice(1); upd(); });
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((e) => addEventListener(e, () => { if (!body.classList.contains('is-booting')) moved = true; }, { passive: true }));
    // блоки догружаются и сдвигают страницу: держим открытую по ссылке секцию на месте, пока её не начали листать
    let t0 = performance.now();
    const hold = () => {
      const s = want && !moved && (body.classList.contains('is-booting') || performance.now() - t0 < 6000) && secs.find((x) => x.id === want);
      if (s) s.scrollIntoView({ behavior: 'instant' });
      upd();
    };
    new ResizeObserver(hold).observe(body);
    addEventListener('load', hold);
    addEventListener('cactu:enter', () => { t0 = performance.now(); setTimeout(hold, 560); });
    upd();
  }


  // ---------- 7. Веджита над кнопкой говорит фирменные фразы ----------
  function vegetaTalk() {
    const wrap = $('.cta-wrap'), pic = $('.hello__point');
    if (!wrap || !pic) return;
    const LINES = [
      "I am the prince of all Saiyans!",
      "It's over 9000!!",
      "Kakarot!! ...hmph.",
      "Final Flash!!",
      "Big Bang Attack!",
      "Garlic Cannon... FIRE!",
      "Tch. Don't touch me, earthling.",
      "Leave a comment. That's an order.",
      "Bulma! Where's my dinner?",
      "Train harder. Then come back.",
    ];
    let order = [], typer, hideT;
    const next = () => { if (!order.length) order = LINES.map((l) => l).sort(() => Math.random() - .5); return order.pop(); };
    const hit = document.createElement('button');
    hit.type = 'button'; hit.className = 'point-hit'; hit.setAttribute('aria-label', 'Talk to Vegeta'); hit.title = 'talk to Vegeta';
    const box = document.createElement('div'); box.className = 'vsay'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite');
    box.innerHTML = '<span class="vsay__name">VEGETA</span><span class="vsay__txt"></span><span class="vsay__more" aria-hidden="true">\u25BC</span>';
    wrap.appendChild(hit); wrap.appendChild(box);
    const txt = $('.vsay__txt', box), more = $('.vsay__more', box);
    hit.addEventListener('click', (e) => {
      e.stopPropagation();
      const line = next();
      clearInterval(typer); clearTimeout(hideT);
      pic.classList.remove('is-hop'); void pic.offsetWidth; pic.classList.add('is-hop');
      box.classList.add('is-on'); more.hidden = true;
      if (reduce) { txt.textContent = line; more.hidden = false; }
      else {
        let i = 0; txt.textContent = '';
        typer = setInterval(() => { txt.textContent = line.slice(0, ++i); if (i >= line.length) { clearInterval(typer); more.hidden = false; } }, 38);
      }
      hideT = setTimeout(() => box.classList.remove('is-on'), 3200 + line.length * 40);
    });
  }

  // ---------- запуск ----------
  ki(); reveal(); tilt(); scrollUi(); vegetaTalk();
  boot(typeTitle);
})();
