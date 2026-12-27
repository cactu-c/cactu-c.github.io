// ============================================================
//  🐉 СЕКРЕТЫ САЙТА (5 штук). Найденные хранятся в localStorage посетителя.
//  vegeta    — клик по Веджите в углу (или набрать «vegeta») → он комментирует
//  kame      — клик по Kame House внизу (или набрать «kame») → kame-house.html
//  gravity   — 5 кликов по INSERT COIN (или Konami-код) → гравитационная камера
//  ssj       — кнопка темы в статус-баре → Super Saiyan тема со вспышкой
//  scouter   — клик по HI-SCORE → скаутер выдаёт смешные ошибки
// ============================================================
(() => {
  const $ = (id) => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KEY = 'cactuSecrets';
  const SECRETS = {
    vegeta: 'Vegeta Mode',
    kame: 'Kame House',
    gravity: 'Gravity Chamber',
    ssj: 'Saiyan Transformation',
    scouter: 'Scouter Error',
  };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} };
  let found = load();

  // ---- всплывающее уведомление ----
  let toastT;
  function toast(text) {
    let t = $('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = text; t.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2800);
  }
  function unlock(k) {
    if (found[k]) return;
    found[k] = Date.now(); save(found);
    toast(`★ secret found: ${SECRETS[k]}`);
    if (k === 'kame') showKameTab();
  }
  window.cactuUnlock = unlock;   // для kame-house.html

  // ---- набранные слова и Konami-код ----
  const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let typed = '', kon = [];
  document.addEventListener('keydown', (e) => {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    kon = kon.concat(e.key.length === 1 ? e.key.toLowerCase() : e.key).slice(-KONAMI.length);
    if (kon.join() === KONAMI.join()) { kon = []; gravity(); }
    if (e.key.length !== 1) return;
    typed = (typed + e.key.toLowerCase()).slice(-12);
    if (typed.endsWith('vegeta')) vegetaOn();
    if (typed.endsWith('kame')) location.href = 'kame-house.html';
    if (typed.endsWith('gravity')) gravity();
  });

  // ================= 1. VEGETA MODE =================
  const LINES = {
    start: 'hmph. you found me. now i am watching you.',
    projects: 'projects? not bad... for a cactus.',
    guestbook: 'write something worthy of a prince.',
    db: 'bulma in the interests. correct choice.',
    posts: 'reading her telegram? nosy earthling.',
    links: 'so many links. pick one already!',
    typing: 'type faster, earthling!',
    leave: 'leaving already? coward.',
    kiss: '...do not look at me like that.',
    idle: 'are you asleep? train harder!',
    bottom: 'you reached the end. decent stamina.',
    copy: 'copying? there are no shortcuts in training.',
    ssj: 'that golden glow suits you. almost.',
    gravity: 'only 100x? i train at 300x.',
    scouter: 'throw that scouter away. feel the ki!',
  };
  let vegeta = false, said = {}, lastSay = 0, bubbleT;
  const corner = document.querySelector('.corner');
  function say(key, force) {
    if (!vegeta || (said[key] && !force)) return;
    const now = Date.now(); if (now - lastSay < 4500 && !force) return;
    said[key] = true; lastSay = now;
    let b = $('vegSay');
    if (!b) { b = document.createElement('div'); b.id = 'vegSay'; b.className = 'vegsay'; b.setAttribute('aria-live', 'polite'); (corner || document.body).appendChild(b); }
    b.textContent = LINES[key]; b.classList.add('is-on');
    clearTimeout(bubbleT); bubbleT = setTimeout(() => b.classList.remove('is-on'), 4000);
  }
  function vegetaOn() {
    if (vegeta) return;
    vegeta = true; unlock('vegeta'); setTimeout(() => say('start', true), 1300);
  }
  if (corner) corner.querySelector('.veg').addEventListener('click', vegetaOn);
  // реакции
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) say(e.target.id); }), { threshold: 0.45 }) : null;
  ['projects', 'guestbook', 'db', 'posts', 'links'].forEach((id) => { const el = $(id); if (el && io) io.observe(el); });
  const gbBody = $('gbBody'); if (gbBody) gbBody.addEventListener('input', () => say('typing'));
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[target="_blank"]'); if (a) say('leave');
    if (e.target.closest && e.target.closest('.kiss')) say('kiss');
  });
  document.addEventListener('copy', () => say('copy'));
  addEventListener('scroll', () => { if (innerHeight + scrollY >= document.body.scrollHeight - 30) say('bottom'); }, { passive: true });
  let idleT; const idle = () => { clearTimeout(idleT); idleT = setTimeout(() => say('idle'), 25000); };
  ['mousemove', 'keydown', 'scroll', 'touchstart'].forEach((ev) => addEventListener(ev, idle, { passive: true })); idle();

  // ================= 2. KAME HOUSE =================
  const scene = document.querySelector('.scene');
  if (scene) {
    scene.removeAttribute('aria-hidden');
    scene.setAttribute('role', 'link'); scene.tabIndex = 0; scene.title = 'knock knock…'; scene.setAttribute('aria-label', 'Secret: Kame House');
    const go = () => { location.href = 'kame-house.html'; };
    scene.addEventListener('click', go);
    scene.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
  }
  function showKameTab() {
    const tabs = document.querySelector('.tabs'); if (!tabs || tabs.querySelector('.tab--kame')) return;
    const a = document.createElement('a'); a.className = 'tab tab--kame'; a.href = 'kame-house.html'; a.textContent = 'kame house';
    tabs.appendChild(a);
  }
  if (found.kame) showKameTab();

  // ================= 3. GRAVITY CHAMBER =================
  let inGravity = false, coins = 0, coinT;
  const coin = document.querySelector('.status .blink');
  if (coin) {
    coin.setAttribute('role', 'button'); coin.tabIndex = 0; coin.title = 'insert coin';
    const add = () => { coins++; clearTimeout(coinT); coinT = setTimeout(() => { coins = 0; }, 1500); if (coins >= 5) { coins = 0; gravity(); } };
    coin.addEventListener('click', add); coin.addEventListener('keydown', (e) => { if (e.key === 'Enter') add(); });
  }
  function gravity() {
    if (inGravity) return; inGravity = true; unlock('gravity');
    const hud = document.createElement('div'); hud.className = 'gravhud';
    hud.innerHTML = '<b>GRAVITY CHAMBER</b><span>×<i>1</i></span><small>press esc to leave</small>';
    document.body.appendChild(hud); document.body.classList.add('gravity');
    const n = hud.querySelector('i'); let g = 1;
    const up = setInterval(() => { g = Math.min(100, g + 3); n.textContent = g; if (g === 100) clearInterval(up); }, 60);
    const end = () => { clearInterval(up); document.body.classList.remove('gravity'); hud.remove(); inGravity = false; removeEventListener('keydown', esc); say('gravity'); };
    const esc = (e) => { if (e.key === 'Escape') end(); };
    addEventListener('keydown', esc); hud.addEventListener('click', end);
    setTimeout(() => { if (inGravity) end(); }, 8000);
  }

  // ================= 4. SAIYAN TRANSFORMATION (тема) =================
  const themeBtn = $('themeBtn');
  const setTheme = (ssj) => {
    document.body.classList.toggle('ssj', ssj);
    if (themeBtn) { themeBtn.textContent = ssj ? 'back to calm' : 'go super saiyan'; themeBtn.setAttribute('aria-pressed', ssj); }
  };
  setTheme(localStorage.getItem('cactuTheme') === 'ssj');
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const ssj = !document.body.classList.contains('ssj');
    if (!reduce) {
      const f = document.createElement('div'); f.className = 'flash' + (ssj ? '' : ' flash--down'); document.body.appendChild(f);
      setTimeout(() => f.remove(), 1000);
    }
    setTimeout(() => setTheme(ssj), reduce ? 0 : 280);
    try { localStorage.setItem('cactuTheme', ssj ? 'ssj' : 'base'); } catch (e) {}
    unlock('ssj'); if (ssj) say('ssj');
  });

  // ================= 5. SCOUTER ERROR =================
  const SCOUT = [
    'scanning… ERROR: too cute to measure',
    'power level: 3. it is… a cactus.',
    'scouter has stopped responding',
    'IT IS OVER 9000!! *crack*',
    'scanning… strawberries detected 🍓',
    'target is dodging. retrying…',
    'warning: chaos level critical',
    '404: power level not found',
    'reading… please stop wiggling',
    'low battery. lend me some ki?',
  ];
  let lastScout = -1;
  const power = $('power');
  if (power) {
    power.setAttribute('role', 'button'); power.tabIndex = 0; power.title = 'scan';
    const scan = () => {
      unlock('scouter');
      let i; do { i = Math.floor(Math.random() * SCOUT.length); } while (i === lastScout); lastScout = i;
      const old = $('scouter'); if (old) old.remove();
      const s = document.createElement('div'); s.id = 'scouter'; s.className = 'scouter' + (SCOUT[i].includes('crack') ? ' scouter--crack' : '');
      s.setAttribute('role', 'status');
      s.innerHTML = '<small>SCOUTER v0.9</small><p></p>'; s.querySelector('p').textContent = SCOUT[i];
      const r = power.getBoundingClientRect();
      s.style.left = Math.max(8, Math.min(innerWidth - 268, r.left - 40)) + 'px'; s.style.bottom = (innerHeight - r.top + 10) + 'px';
      document.body.appendChild(s); setTimeout(() => s.remove(), 3200);
      say('scouter');
    };
    power.addEventListener('click', scan); power.addEventListener('keydown', (e) => { if (e.key === 'Enter') scan(); });
  }

  // подсказка для любопытных в консоли
  console.log('%c🌵 psst… this site has a few secrets. try typing "vegeta".', 'color:#F5C451;font:12px monospace');
})();
