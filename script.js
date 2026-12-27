(() => {
  const S = window.SITE || {};
  const P = window.POSTS || { posts: [] };
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ICONS = {
    discord: 'M8 4c-2 .4-3.5 1-4.5 2C2 9 1.8 13 2 17c1.3 1.5 3 2.3 5 3l1-2M16 4c2 .4 3.5 1 4.5 2 1.5 3 1.7 7 1.5 11-1.3 1.5-3 2.3-5 3l-1-2M7 17c3 1.3 7 1.3 10 0M9 12h.01M15 12h.01',
    telegram: 'M21 4 3 11l6 2.5M21 4l-3.5 16L9 13.5M21 4 9 13.5v5.5l3-3.5',
    instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM17.5 6.5h.01',
    tiktok: 'M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.5 4.5 5 4.5',
    twitch: 'M4 3h17v11l-4 4h-4l-3 3H8v-3H4zM11 8v4M16 8v4',
    steam: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM3.5 14l5 2a2.5 2.5 0 1 0 4-2.5l2-3.5',
    roblox: 'M6.5 2.5 21.5 6.5 17.5 21.5 2.5 17.5zM10.5 9.5l4 1-1 4-4-1z',
    ask: 'M4 5h16v11H9l-5 4zM10 9a2 2 0 1 1 2.5 2c-.5.2-.5.6-.5 1M12 14h.01',
    heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
    youtube: 'M3 8c0-1.7 1.3-3 3-3h12c1.7 0 3 1.3 3 3v8c0 1.7-1.3 3-3 3H6c-1.7 0-3-1.3-3-3zM10 9l5 3-5 3z',
    pinterest: 'M12 3a9 9 0 0 0-3.3 17.4M12 3a9 9 0 0 1 0 18M10.5 21l2-8.5M10 9.5a3 3 0 1 1 3.5 4.3',
    github: 'M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21',
  };
  const svg = (name) => {
    const ns = 'http://www.w3.org/2000/svg';
    const s = document.createElementNS(ns, 'svg');
    [['viewBox', '0 0 24 24'], ['fill', 'none'], ['stroke', 'currentColor'], ['stroke-width', '1.8'], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round'], ['aria-hidden', 'true']].forEach(([k, v]) => s.setAttribute(k, v));
    const p = document.createElementNS(ns, 'path'); p.setAttribute('d', ICONS[name] || ICONS.heart); s.appendChild(p);
    return s;
  };
  const safeUrl = (u) => (/^(https?:|mailto:|#|assets\/)/i.test(u || '') ? u : '#');
  const ext = (a, url) => { a.href = safeUrl(url); if (/^https?:/i.test(url || '')) { a.target = '_blank'; a.rel = 'noopener'; } };
  const span = (cls, t) => el('span', cls, t);

  // ---- hello ----
  const nick = S.nick || 'cactu_c';
  $('nick').textContent = nick; $('hudNick').textContent = nick;
  if (S.tagline && $('tagline')) $('tagline').textContent = S.tagline;
  const role = $('role');
  if (role) {
    (S.role || []).forEach((r, i) => { if (i) role.appendChild(span('hello__sep', '·')); role.appendChild(el('b', null, r)); });
    if (S.now) { role.appendChild(span('hello__sep', '·')); role.appendChild(span('hello__now', S.now)); }
  }
  $('about').textContent = S.about || '';
  $('year').textContent = new Date().getFullYear();
  if (S.avatar) { const a = $('avatar'); a.querySelector('svg')?.remove(); const img = el('img'); img.src = S.avatar; img.alt = nick; a.prepend(img);
    // стопка полароидов: клик показывает следующее фото (список photos в config.js)
    const ph = (S.photos || []).length ? S.photos : [{ src: S.avatar, text: 'me ♥' }]; let n = 0;
    const put = () => { img.src = ph[n].src; img.alt = ph[n].text; a.dataset.text = ph[n].text; };
    put();
    if (ph.length > 1) {
      a.classList.add('is-stack'); a.tabIndex = 0; a.setAttribute('role', 'button'); a.title = 'next photo';
      ph.slice(1).forEach((p) => { new Image().src = p.src; });
      const next = () => { if (a.classList.contains('is-flip')) return; a.classList.add('is-flip'); setTimeout(() => { n = (n + 1) % ph.length; put(); }, 200); setTimeout(() => a.classList.remove('is-flip'), 420); };
      a.addEventListener('click', next); a.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } });
    } }

  // ---- player.js (подсветка синтаксиса руками) ----
  const code = $('playerCode');
  const line = (...parts) => { const l = span('ln'); parts.forEach((p) => l.append(typeof p === 'string' ? p : p)); code.appendChild(l); };
  const str = (t) => span('s', `"${t}"`);
  line(span('k', 'const'), ' player = ', span('p', '{'));
  line('  ', span('key', 'name'), span('p', ': '), str(nick), span('p', ','));
  if (S.status) line('  ', span('key', 'status'), span('p', ': '), str(S.status), span('p', ','));
  const cl = span(); cl.append(span('p', '['));
  (S.classes || []).forEach((c, i) => { if (i) cl.append(span('p', ', ')); cl.append(str(c)); });
  cl.append(span('p', ']'));
  line('  ', span('key', 'class'), span('p', ': '), cl, span('p', ','));
  line('  ', span('key', 'hp'), span('p', ': '), span('m', '"♥♥♥♥♥"'), span('p', ','));
  const pw = span('n', '0');
  line('  ', span('key', 'power'), span('p', ': '), pw, span('p', ','));
  line(span('p', '};'));
  let n = 0;
  const hud = $('power');
  const pt = setInterval(() => { n = Math.min(9001, n + 211); pw.textContent = n; if (hud) hud.textContent = String(n).padStart(6, '0'); if (n >= 9001) { pw.textContent = '9001 // over 9000!'; clearInterval(pt); } }, reduce ? 1 : 25);

  const so = $('socials');
  Object.entries(S.socials || {}).forEach(([k, url]) => {
    if (!url) return;
    const NAMES = { discord: 'Discord', telegram: 'Telegram', instagram: 'Instagram', tiktok: 'TikTok', twitch: 'Twitch', steam: 'Steam', youtube: 'YouTube', pinterest: 'Pinterest', roblox: 'Roblox', github: 'GitHub' };
    const a = el('a'); ext(a, url); a.dataset.k = k; a.appendChild(svg(k)); a.appendChild(span(null, NAMES[k] || k)); so.appendChild(a);
  });

  // ---- discord ----
  const D = S.discord;
  if (D) { const a = $('discord'); ext(a, D.href); $('dcName').textContent = D.name; $('dcMeta').textContent = D.meta || ''; const ic = $('dcIcon'); ic.src = D.icon || ''; ic.alt = D.name; ic.onerror = () => { ic.style.visibility = 'hidden'; }; }
  else $('discord').hidden = true;
  // имя, значок и число участников подтягиваются из самого Discord; если не вышло, остаётся то, что в config.js
  const inv = D && (/discord\.gg\/([\w-]+)/.exec(D.href || '') || [])[1];
  // строка из кусочков, которые не рвутся посередине: «50 members · 22 online»
  const metaLine = (box, parts) => { box.textContent = ''; parts.forEach((t, i) => { box.appendChild(span('nb', (i ? '· ' : '') + t)); box.append(' '); }); };
  const loadDiscord = () => fetch(`https://discord.com/api/v10/invites/${inv}?with_counts=true`).then((r) => (r.ok ? r.json() : Promise.reject())).then((j) => {
    const G = j.guild; if (!G) return;
    $('dcName').textContent = G.name;
    metaLine($('dcMeta'), [`${j.approximate_member_count} members`, `${j.approximate_presence_count} online`]);
    if (G.icon) { const ic = $('dcIcon'), u = `https://cdn.discordapp.com/icons/${G.id}/${G.icon}.${G.icon.startsWith('a_') ? 'gif' : 'png'}?size=128`; ic.style.visibility = ''; if (ic.src !== u) ic.src = u; ic.alt = G.name; }
  }).catch(() => {});
  // цифры обновляются сами раз в минуту, пока вкладка открыта
  if (inv) { loadDiscord(); setInterval(() => { if (!document.hidden) loadDiscord(); }, 60000); }

  // ---- links.json ----
  const menu = $('menu');
  (S.cards || []).forEach((c) => {
    const li = el('li', c.hl ? 'hl' : null); const a = el('a'); ext(a, c.href);
    a.className = 'lwin';
    const ic = span('lwin__ic'); ic.appendChild(svg(c.icon)); a.appendChild(ic);
    const t = span('lwin__t'); t.appendChild(el('b', null, c.title)); const m = el('small'); t.appendChild(m); a.appendChild(t);
    // live: "telegram" = рядом с подписью число подписчиков канала из posts.js (его обновляет робот)
    const n = c.live === 'telegram' && P.subscribers;
    metaLine(m, [n ? "" : c.note, n && `${n} ${n === '1' ? 'subscriber' : 'subscribers'}`].filter(Boolean));
    a.appendChild(span('arrow', '→'));
    li.appendChild(a); menu.appendChild(li);
  });

  // ---- telegram.log ----
  const fmt = (iso) => { const d = new Date(iso); if (isNaN(d)) return ''; const p = (x) => String(x).padStart(2, '0'); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); };
  const HIDE = (S.tgHide || []).map(String);
  const postId = (p) => String((p.url || '').split('/').pop());
  const postPhotos = (p) => (HIDE.includes(postId(p)) ? [] : (p.photos || (p.photo ? [p.photo] : [])).filter(Boolean));
  const log = $('scores');
  (P.posts || []).slice(0, 3).forEach((p, i) => {
    const li = el('li'); const a = el('a'); ext(a, p.url);
    a.appendChild(span('tgdot'));
    const t = el('time', null, fmt(p.date)); t.dateTime = p.date || ''; a.appendChild(t);
    a.appendChild(el('p', null, p.text || (p.photo ? '[photo]' : '')));
    const ph = postPhotos(p);
    if (ph.length) { const th = el('img', 'th'); th.src = safeUrl(ph[0]); th.alt = ''; th.loading = 'lazy'; a.appendChild(th); a.classList.add('has-th'); }
    li.appendChild(a); log.appendChild(li);
  });
  if (P.demo) $('demoBadge').hidden = false;
  const ch = S.telegramChannel || P.channel;
  if (ch) { const m = $('tgMore'); m.href = `https://t.me/${ch}`; m.hidden = false; }
  if (!(P.posts || []).length) log.appendChild(el('li', 'cm', 'no posts yet'));

  // ---- projects/ ----
  const proj = $('proj');
  const ST = { live: '● live', wip: '◐ wip', done: '✓ done', school: '✎ school' };
  (S.projects || []).forEach((p) => {
    const st = ST[p.status] ? p.status : 'wip';
    // телевизор листает картинки со страницы плейса (game.js обновляется сам); клик переключает канал
    const tv = (f, i, spare) => {
      const list = (window.GAME_SHOTS || []).length ? window.GAME_SHOTS : [spare];
      let n = 0, t; i.src = list[0];
      if (list.length < 2) return;
      const next = () => {
        clearTimeout(t); n = (n + 1) % list.length;
        const pre = new Image(), go = (ok) => { if (ok) { i.src = pre.src; f.classList.remove('is-zap'); void f.offsetWidth; f.classList.add('is-zap'); } t = setTimeout(next, 5000); };
        pre.onload = () => go(true); pre.onerror = () => go(false); pre.src = list[n];
      };
      f.title = 'next channel'; f.addEventListener('click', next); t = setTimeout(next, 5000);
    };
    const card = el('article', 'pj pj--' + st);
    const top = el('div', 'pj__top');
    top.appendChild(span('pj__path', '~/projects/' + (p.slug || '')));
    top.appendChild(span('pj__st', ST[st]));
    card.appendChild(top);
    card.appendChild(el('h3', 'pj__name', p.name || ''));
    if (p.desc) card.appendChild(el('p', 'pj__desc', p.desc));
    if ((p.facts || []).length) { const f = el('ul', 'pj__facts'); (window.GAME_FACTS || p.facts).forEach((t) => f.appendChild(el('li', null, t))); card.appendChild(f); }
    if (p.shot) { const f = el('figure', 'pj__shot'), i = el('img'); i.alt = 'pictures of ' + p.name; tv(f, i, p.shot); f.append(i, span('tv__ant'), span('tv__knobs'), span('tv__foot tv__foot--l'), span('tv__foot tv__foot--r')); card.appendChild(f); card.classList.add('has-shot'); }
    const tags = el('ul', 'pj__tags');
    (p.tags || []).forEach((t) => tags.appendChild(el('li', null, t)));
    card.appendChild(tags);
    if (p.href) { const a = el('a', 'pj__go', 'play on roblox'); ext(a, p.href); card.appendChild(a); }
    proj.appendChild(card);
  });
  if (!proj.children.length) $('projects').hidden = true;

  // ---- dragon_ball/ ----
  const reel = $('reel');
  (S.gifs || []).filter(Boolean).forEach((g) => {
    const f = el('figure', 'tile' + (g.px ? ' tile--px' : ''));
    const box = el('div', 'tile__img'); const img = el('img'); img.loading = 'lazy';
    img.src = g.giphy ? `https://media.giphy.com/media/${encodeURIComponent(g.giphy)}/giphy.gif` : safeUrl(g.src);
    img.alt = g.name || 'gif'; box.appendChild(img); f.appendChild(box);
    const cap = el('figcaption'); cap.appendChild(span('fn', g.name || ''));
    f.appendChild(cap); reel.appendChild(f);
  });

  // пиксельный фильтр: рисуем гифку в маленький холст и растягиваем без сглаживания
  function pixelate(img, box) {
    const px = Math.max(2, S.pixelSize || 4);
    const out = document.createElement('canvas'); const small = document.createElement('canvas');
    const octx = out.getContext('2d'); const sctx = small.getContext('2d');
    img.style.position = 'absolute'; img.style.inset = '0'; img.style.opacity = '0.01'; img.style.pointerEvents = 'none';
    box.appendChild(out);
    let last = 0;
    const draw = (t) => {
      requestAnimationFrame(draw);
      if (t - last < 80 || !img.naturalWidth) return; last = t;
      const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
      if (out.width !== W || out.height !== H) { out.width = W; out.height = H; }
      const sw = Math.ceil(W / px), sh = Math.ceil(H / px);
      if (small.width !== sw || small.height !== sh) { small.width = sw; small.height = sh; }
      const r = Math.max(sw / img.naturalWidth, sh / img.naturalHeight);   // как object-fit: cover
      const dw = img.naturalWidth * r, dh = img.naturalHeight * r;
      sctx.imageSmoothingEnabled = true; sctx.clearRect(0, 0, sw, sh);
      sctx.drawImage(img, (sw - dw) / 2, (sh - dh) / 2, dw, dh);
      octx.imageSmoothingEnabled = false; octx.drawImage(small, 0, 0, sw * px, sh * px);
    };
    requestAnimationFrame(draw);
  }

  // ---- guestbook (Supabase) ----
  const C = S.comments || {};
  const gbList = $('gbList'), gbForm = $('gbForm');
  if (gbList && C.supabaseUrl && C.supabaseKey) {
    const API = C.supabaseUrl.replace(/\/$/, '') + '/rest/v1/comments';
    const H = { apikey: C.supabaseKey, 'Content-Type': 'application/json' };
    const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    // на телефоне видно два последних, остальные по кнопке со стрелкой
    let gbTotal = 0;
    const gbAll = el('button', 'gb__all'); gbAll.type = 'button'; gbAll.hidden = true; gbAll.setAttribute('aria-controls', 'gbList'); gbList.after(gbAll);
    const gbLabel = () => { const on = gbList.classList.contains('is-all'); gbAll.textContent = on ? 'show less ↑' : `show all comments (${gbTotal}) ↓`; gbAll.setAttribute('aria-expanded', on); };
    gbAll.addEventListener('click', () => { const on = gbList.classList.toggle('is-all'); gbLabel(); if (!on) $('guestbook').scrollIntoView({ block: 'start' }); });
    const load = () => fetch(API + '?select=id,name,body,created_at&order=created_at.desc&limit=50', { headers: H })
      .then((r) => r.ok ? r.json() : Promise.reject(r.status))
      .then((rows) => {
        gbList.textContent = '';
        if (!rows.length) { const li = el('li', 'cm'); li.textContent = 'no comments yet. be the first! ✨'; gbList.appendChild(li); return; }
        rows.forEach((c) => {
          const li = el('li', 'gb__item');
          const meta = el('div', 'gb__meta'); meta.textContent = fmt(c.created_at);
          const who = el('b', 'gb__who'); who.textContent = (c.name || 'anonymous'); meta.appendChild(who);
          const body = el('p', 'gb__body'); body.textContent = c.body;
          li.appendChild(meta); li.appendChild(body); gbList.appendChild(li);
        });
        // свободное место на доске
        const inv = el('li', 'gb__li'), ia = el('a', 'gb__inv', 'your note could be here ✎'); ia.href = '#gbForm';
        ia.addEventListener('click', (e) => { e.preventDefault(); $('gbBody').focus(); }); inv.appendChild(ia);
        const stk = el('li', 'gb__stk'), si = el('img'); si.src = 'assets/gifs/bret-wave.gif'; si.alt = 'Bret'; stk.appendChild(si); gbList.append(inv, stk);
        gbAll.hidden = rows.length <= 2; gbTotal = rows.length; gbLabel();
      })
      .catch(() => { gbList.textContent = ''; const li = el('li', 'cm'); li.textContent = 'could not load comments right now'; gbList.appendChild(li); });
    load();
    const body = $('gbBody'), count = $('gbCount'), msg = $('gbMsg');
    body.addEventListener('input', () => { count.textContent = body.value.length + '/500'; });
    gbForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (gbForm.website.value) return;                       // ловушка для ботов
      const text = body.value.trim(), name = gbForm.name.value.trim();
      if (!text) return;
      const last = +localStorage.getItem('gbLast') || 0;
      if (Date.now() - last < 60000) { msg.textContent = 'slow down a bit, try again in a minute ⏳'; return; }
      const btn = gbForm.querySelector('button'); btn.disabled = true; msg.textContent = 'sending…';
      fetch(API, { method: 'POST', headers: Object.assign({ Prefer: 'return=minimal' }, H), body: JSON.stringify({ name: name || null, body: text }) })
        .then((r) => {
          if (!r.ok) throw r.status;
          localStorage.setItem('gbLast', Date.now());
          gbForm.reset(); count.textContent = '0/500'; load();
          msg.textContent = 'thanks! your comment is posted 💚';
        })
        .catch(() => { msg.textContent = 'oops, could not send. try again later'; })
        .finally(() => { btn.disabled = false; });
    });
  } else if (gbForm) { gbForm.hidden = true; }

  // ---- Веджита: клик = Super Saiyan, ещё клик = обычная форма ----
  const VEG = { base: 'assets/gifs/vegeta-base.gif', up: 'assets/gifs/vegeta-up.gif', ssj: 'assets/gifs/vegeta-ssj-idle.png', down: 'assets/gifs/vegeta-down.gif' };
  const UP_MS = 1250, DOWN_MS = 750;
  Object.values(VEG).forEach((u) => { const i = new Image(); i.src = u; });   // заранее загрузить
  document.querySelectorAll('.veg').forEach((btn) => {
    const img = btn.querySelector('img'); let busy = false;
    btn.addEventListener('click', () => {
      if (busy) return; busy = true;
      const toSsj = !btn.classList.contains('is-ssj');
      img.src = (toSsj ? VEG.up : VEG.down) + '?t=' + Date.now();   // ?t= чтобы гифка проигралась с начала
      setTimeout(() => {
        img.src = toSsj ? VEG.ssj : VEG.base;
        btn.classList.toggle('is-ssj', toSsj);
        btn.setAttribute('aria-label', toSsj ? 'Turn Vegeta back to normal' : 'Turn Vegeta Super Saiyan');
        busy = false;
      }, toSsj ? UP_MS : DOWN_MS);
    });
  });

  // ---- пара в углу: по клику «chu~» и сердечки на щеке ----
  const kiss = document.querySelector('.kiss');
  if (kiss) {
    const HEART = '<svg viewBox="0 0 7 6" shape-rendering="crispEdges"><path fill="#7A1E33" d="M1 0h2v1h1V0h2v1h1v3H6v1H5v1H2V5H1V4H0V1h1z"/><path fill="#FF6B7A" d="M1 1h2v1h1V1h2v2H5v1H4v1H3V4H2V3H1z"/><path fill="#FFD0D6" d="M1 1h1v1H1z"/></svg>';
    let t, busy = false;
    const img = kiss.querySelector('img'), IDLE = img.getAttribute('src'), KISS = kiss.dataset.kiss;
    new Image().src = KISS;                                              // заранее загрузить
    kiss.addEventListener('click', () => {
      if (busy) return; busy = true;
      img.src = KISS + '&t=' + Date.now();                                // наклон, поцелуй и обратно (~2.4 c)
      setTimeout(() => { img.src = IDLE; busy = false; }, 2380);
      setTimeout(() => { kiss.classList.add('is-on'); clearTimeout(t); t = setTimeout(() => kiss.classList.remove('is-on'), 1500); }, 520);
      const k = img.clientHeight / +kiss.dataset.h, cx = +kiss.dataset.cx, cy = +kiss.dataset.cy;   // щека Бульмы в координатах гифки
      for (let i = 0; i < 6; i++) {
        const h = document.createElement('span'); h.className = 'kiss__heart'; h.innerHTML = HEART;
        h.style.left = (cx * k - 7 + (i % 3 - 1) * 6) + 'px'; h.style.top = (cy * k - 6) + 'px';
        h.style.setProperty('--hx', ((i % 2 ? 1 : -1) * (4 + i * 3)) + 'px'); h.style.animationDelay = (520 + i * 90) + 'ms';
        kiss.appendChild(h); setTimeout(() => h.remove(), 1950 + i * 90);
      }
    });
  }

  // ---- искры по клику ----
  const colors = ['#e08d7c', '#f2e2b6', '#bfe6cb', '#FBFDFF'];
  document.addEventListener('click', (e) => {
    if (reduce) return;
    for (let i = 0; i < 8; i++) {
      const s = span('pop');
      s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; s.style.background = colors[i % 4];
      const ang = Math.random() * Math.PI * 2, d = 24 + Math.random() * 46;
      s.style.setProperty('--dx', Math.round(Math.cos(ang) * d) + 'px');
      s.style.setProperty('--dy', Math.round(Math.sin(ang) * d) + 'px');
      document.body.appendChild(s); setTimeout(() => s.remove(), 700);
    }
  });
})();
