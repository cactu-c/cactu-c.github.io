// ============================================================
//  live.js: движение на странице. Комната (снег, окна, гирлянда), холмы в шапке, прогулка Брэта
// ============================================================
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (t, c) => { const e = document.createElement(t); e.className = c; return e; };
  // считаем кадры, только пока блок виден на экране
  const loop = (box, ms, fn) => { let on = false; new IntersectionObserver((e) => { on = e[0].isIntersecting; }).observe(box); setInterval(() => { if (on && !document.hidden) fn(); }, ms); };

  // ---------- холмы сдвигаются за мышкой ----------
  const hello = document.querySelector('.hello');
  if (hello && !calm && matchMedia('(hover: hover)').matches) {
    const back = hello.querySelector('.nk--back'), front = hello.querySelector('.nk--front');
    hello.addEventListener('pointermove', (e) => {
      const x = e.clientX / innerWidth - .5;
      back.style.setProperty('--px', Math.round(x * -3) * 4 + 'px'); front.style.setProperty('--px', Math.round(x * -8) * 4 + 'px');
    });
  }

  // ---------- комната: всё в пикселях рисунка 264×116 ----------
  const room = document.getElementById('roomBox'), bg = room && room.querySelector('.room__bg');
  if (bg) {
    const cv = el('canvas', 'room__live'); cv.width = 264; cv.height = 116; bg.after(cv);
    const c = cv.getContext('2d'), dot = (x, y, col, w = 1, h = 1) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    const start = () => {
      const t = document.createElement('canvas'); t.width = 264; t.height = 116; const q = t.getContext('2d', { willReadFrequently: true }); q.imageSmoothingEnabled = false; q.drawImage(bg, 0, 0, 264, 116);
      const D = q.getImageData(0, 0, 264, 116).data, at = (x, y) => { const i = (y * 264 + x) * 4; return [D[i], D[i + 1], D[i + 2]]; };
      const is = (p, r, g, b) => Math.abs(p[0] - r) + Math.abs(p[1] - g) + Math.abs(p[2] - b) < 40;
      // гирлянда: находим лампочки на рисунке
      const bulbs = [];
      for (let x = 0; x < 264; x++) for (let y = 4; y < 10; y++) {
        const p = at(x, y); if (!(is(p, 242, 226, 182) || is(p, 217, 138, 123) || is(p, 191, 227, 200))) continue;
        let b = bulbs.find((z) => x - z.x1 <= 1 && Math.abs(y - z.y) < 4); if (!b) bulbs.push(b = { y, x1: x, p, px: [] });
        b.x1 = Math.max(b.x1, x); b.px.push([x, y]);
      }
      const lamps = bulbs.filter((b) => b.px.length > 3);
      // окна домов: светлые точки ниже неба
      const lights = [];
      for (let x = 103; x < 147; x++) for (let y = 38; y < 54; y++) if (is(at(x, y), 242, 226, 182)) lights.push({ x, y, on: true });
      const free = (x, y) => x >= 103 && x < 147 && y >= 16 && y < 56 && !(x >= 124 && x < 126) && !(y >= 35 && y < 37);
      const snow = Array.from({ length: 34 }, () => ({ x: 103 + Math.random() * 44, y: 16 + Math.random() * 40, v: .25 + Math.random() * .35, s: Math.random() * 6 }));
      let n = 0;
      const draw = () => {
        n++; c.clearRect(0, 0, 264, 116);
        if (n % 14 === 0 && lights.length) { const l = lights[Math.floor(Math.random() * lights.length)]; l.on = !l.on; }
        lights.forEach((l) => { if (!l.on) dot(l.x, l.y, '#2c463f'); });
        snow.forEach((f) => { f.y += f.v; if (f.y > 56) { f.y = 16; f.x = 103 + Math.random() * 44; } const x = Math.round(f.x + Math.sin(n / 14 + f.s) * 1.4), y = Math.round(f.y); if (free(x, y)) dot(x, y, f.v > .42 ? '#f4f8f2' : '#b9cbd0'); });
        dot(103, 55, '#e6eee8', 21); dot(126, 55, '#e6eee8', 21); dot(107, 54, '#e6eee8', 9); dot(131, 54, '#e6eee8', 12);
        const music = room.classList.contains('is-music'), step = Math.floor(n / (music ? 4 : 10));
        lamps.forEach((b, i) => {
          const on = music ? (i + step) % 2 === 0 : (i + step) % 4 !== 0, [r, g, u] = b.p;
          if (on) { c.fillStyle = `rgba(${r},${g},${u},.2)`; const x = b.px[0][0], y = b.y; c.fillRect(x - 2, y - 1, 7, 5); c.fillRect(x - 1, y - 2, 5, 7); }
          b.px.forEach(([x, y]) => dot(x, y, on ? `rgb(${Math.min(255, r + 14)},${Math.min(255, g + 14)},${Math.min(255, u + 14)})` : `rgb(${r * .55 | 0},${g * .6 | 0},${u * .6 | 0})`));
        });
      };
      draw(); if (!calm) loop(cv, 110, draw);
    };
    if (bg.complete && bg.naturalWidth) start(); else bg.addEventListener('load', start, { once: true });
  }

  // ---------- Брэт гуляет по траве, срывает клубнику и уходит ----------
  const db = document.getElementById('db');
  if (db && !calm) {
    const box = el('div', 'walk'), b = el('button', 'walk__b'), s = el('img', 'walk__s'); b.type = 'button'; b.setAttribute('aria-label', 'Bret the raccoon'); s.src = 'assets/decor/i-berry.png'; s.alt = '';
    box.append(s, b); db.appendChild(box);
    const N = [8, 14, 8]; let st = 'wait', f = 0, wait = 18, x = 0, goal = 0, dir = 1, joy = 0;
    const show = (row, k) => { b.style.backgroundPosition = `${-96 * (k % N[row])}px ${-96 * row}px`; b.style.transform = `translateX(${x}px) scaleX(${dir})`; };
    b.addEventListener('click', () => { if (!joy && st !== 'pick') joy = 14; });
    loop(box, 105, () => {
      const W = box.clientWidth;
      if (st === 'wait') {
        if (--wait > 0) return;
        dir = Math.random() < .5 ? 1 : -1; x = dir > 0 ? -96 : W; goal = Math.round(W * (.3 + Math.random() * .4)) - 48; f = 0; st = 'walk'; window.bretWalks = true;
        s.style.left = goal + (dir > 0 ? 82 : -16) + 'px'; s.style.visibility = b.style.visibility = 'visible';
      }
      f++;
      if (joy) { joy--; return show(st === 'carry' ? 1 : 0, st === 'carry' ? 9 + joy % 3 : (joy >> 1) % 2 ? 2 : 0); }
      if (st === 'walk') { x += 6 * dir; if ((goal - x) * dir <= 0) { x = goal; st = 'pick'; f = 0; } return show(0, f); }
      if (st === 'pick') { const k = f >> 1; if (k >= 6) s.style.visibility = 'hidden'; if (k >= 14) { st = 'carry'; f = 0; return show(2, 0); } return show(1, k); }
      x += 6 * dir; show(2, f);
      if (x > W || x < -96) { st = 'wait'; wait = 180 + Math.random() * 160; b.style.visibility = 'hidden'; window.bretWalks = false; }
    });
  }
})();
