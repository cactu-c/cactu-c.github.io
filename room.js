// ============================================================
//  🏠 room.js: комната. Координаты в «пикселях» рисунка 264×116
// ============================================================
(() => {
  const S = window.SITE || {}, room = document.getElementById('roomBox');
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  if (!room) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = (id) => () => document.getElementById(id).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  const G = 'assets/gifs/', gif = (n) => G + n + '-px.gif';
  const place = (e, x, y, w, h) => { e.style.cssText += `left:${x / 2.64}%;top:${y / 1.16}%;width:${w / 2.64}%;height:${h / 1.16}%`; return e; };
  const pic = (c, src, ...b) => { const i = place(el('img', c), ...b); i.src = src; i.alt = ''; i.loading = 'lazy'; room.appendChild(i); return i; };

  const base = el('img', 'room__bg'); base.src = 'assets/decor/room.png?v=1'; base.alt = 'pixel art of my room: a desk, a record player, a TV, bookshelves and Bret the raccoon'; room.appendChild(base);
  pic('room__poster', gif('city-hunter'), 18, 11, 30, 18);
  pic('room__poster', gif('super-sonico'), 178, 14, 30, 18);
  const code = place(el('div', 'room__code'), 27, 39, 28, 15); for (let i = 0; i < 5; i++) code.appendChild(el('i')); room.appendChild(code);

  // телевизор: клик переключает канал
  const CH = [['dragon ball', 'bulma-vs-vegeta'], ['cowboy bebop', 'cowboy-bebop'], ['evangelion', 'evangelion'], ['hellsing', 'hellsing'], ['look back', 'look-back'], ['stardew valley', 'stardew-valley']];
  let ch = 0; const tv = pic('room__tv', gif(CH[0][1]), 179, 49, 28, 20);

  const notes = place(el('div', 'room__notes'), 112, 44, 30, 16); for (let i = 0; i < 3; i++) notes.appendChild(el('i')); room.appendChild(notes);
  const bret = pic('room__bret', G + 'bret.gif', 116, 77, 26, 29);
  const BR = ['welcome to our room!', 'wipe your paws, please', 'the strawberry chair is mine', 'who ate my berries?', 'pick a record, i will dance'];
  let b = -1;

  const spot = (label, box, act) => {
    const s = place(el('button', 'room__spot'), ...box); s.type = 'button';
    const t = el('span', 'room__tip', label); s.appendChild(t);
    if (box[1] < 26) s.classList.add('is-low');
    if (box[0] < 20) s.classList.add('is-l'); if (box[0] > 215) s.classList.add('is-r');
    s.addEventListener('click', () => act(t, s)); room.appendChild(s); return s;
  };
  spot('city hunter', [17, 10, 32, 20], go('db'));
  spot('my projects', [11, 35, 48, 27], go('projects'));
  spot('ouch! a cactus', [2, 79, 17, 31], (t) => { t.textContent = 'i said ouch!'; });
  const vinyl = spot('play music', [103, 58, 37, 14], () => { const p = document.querySelector('#music [data-a="play"]'); if (p) p.click(); });
  spot('my interests', [98, 73, 56, 18], go('db'));
  spot('super sonico', [177, 13, 32, 20], go('db'));
  spot('next channel', [176, 46, 38, 28], (t) => { ch = (ch + 1) % CH.length; tv.src = gif(CH[ch][1]); t.textContent = 'now on tv: ' + CH[ch][0]; });
  spot('read my telegram', [226, 20, 32, 72], go('posts'));
  spot('sit down & write a comment', [190, 92, 27, 21], go('guestbook'));
  spot('hi, i am Bret', [117, 77, 24, 30], (t) => { b = (b + 1) % BR.length; t.textContent = BR[b]; bret.classList.remove('is-hop'); void bret.offsetWidth; bret.classList.add('is-hop'); });

  // крутящаяся пластинка в плеере: клик включает и выключает музыку
  const mus = document.getElementById('music');
  if (mus) { const d = el('div', 'disc'); d.setAttribute('aria-hidden', 'true'); d.appendChild(el('i')); d.onclick = () => mus.querySelector('[data-a="play"]').click(); mus.appendChild(d); }
  // пластинка знает, играет ли музыка
  const m = document.getElementById('music');
  if (m) { const sync = () => { const on = m.classList.contains('is-playing'); room.classList.toggle('is-music', on); vinyl.firstChild.textContent = on ? 'pause music' : 'play music'; }; new MutationObserver(sync).observe(m, { attributes: true, attributeFilter: ['class'] }); sync(); }
  // на телефоне комната шире экрана: начинаем с середины
  const w = room.parentElement; w.scrollLeft = (w.scrollWidth - w.clientWidth) / 2;
})();
