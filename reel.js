// reel.js: лента интересов листается стрелками, перетаскиванием мышкой и пальцем
(() => {
  const reel = document.getElementById('reel'), head = document.getElementById('f4'); if (!reel || !head) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.createElement('div'); nav.className = 'reelnav';
  const make = (dir, label) => {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', label);
    b.innerHTML = `<svg viewBox="0 0 7 9" shape-rendering="crispEdges" aria-hidden="true"${dir < 0 ? ' style="transform:scaleX(-1)"' : ''}><path fill="currentColor" d="M1 0h2v1h1v1h1v1h1v3H5v1H4v1H3v1H1V7h1V6h1V3H2V2H1z"/></svg>`;
    b.onclick = () => {
      const max = reel.scrollWidth - reel.clientWidth, x = reel.scrollLeft;
      // с конца в начало и наоборот
      const to = dir > 0 ? (x >= max - 4 ? 0 : x + reel.clientWidth * 0.8) : (x <= 4 ? max : x - reel.clientWidth * 0.8);
      reel.scrollTo({ left: to, behavior: calm ? 'auto' : 'smooth' });
    };
    nav.appendChild(b);
  };
  make(-1, 'Previous'); make(1, 'Next'); reel.after(nav);
  reel.tabIndex = 0; reel.setAttribute('role', 'group'); reel.setAttribute('aria-labelledby', 'f4');

  // полоска под лентой: видно, что она листается и где мы сейчас
  const line = document.createElement('div'), thumb = document.createElement('i'); line.className = 'reelbar'; line.setAttribute('aria-hidden', 'true'); line.appendChild(thumb); reel.after(line);
  const mark = () => { const w = reel.scrollWidth || 1; thumb.style.width = Math.min(100, reel.clientWidth / w * 100) + '%'; thumb.style.left = reel.scrollLeft / w * 100 + '%'; };
  reel.addEventListener('scroll', mark, { passive: true }); new ResizeObserver(mark).observe(reel); addEventListener('load', mark); mark();

  let down = null;
  reel.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && e.button === 0) down = { x: e.clientX, s: reel.scrollLeft }; });
  addEventListener('pointermove', (e) => { if (!down) return; const d = e.clientX - down.x; if (Math.abs(d) > 4) reel.classList.add('is-drag'); reel.scrollLeft = down.s - d; });
  const up = () => { down = null; reel.classList.remove('is-drag'); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  reel.addEventListener('dragstart', (e) => e.preventDefault());
})();
