// ============================================================
//  🦝 bret.js: Брэт, маскот BerryBrat, выглядывает в случайных местах
//  Настройки: паузы между появлениями и фразы. На клик говорит и прячется.
// ============================================================
(() => {
  const FIRST = [5, 9], PAUSE = [14, 30], STAY = 6;          // секунды
  const SAY = ['you saw nothing!', 'strawberry tax, please', 'these berries? mine.', 'psst... join BerryBrat!', 'shhh, i\'m hiding', 'is that a cactus?? ouch', 'don\'t tell vegeta', 'hehe'];
  // где может вылезти: блок, отступ слева, край блока, из-за которого он выглядывает
  const SPOTS = [
    ['.hello', '70%', 'floor'], ['[aria-labelledby=f1]', '24%', 'floor'], ['#links', '10%', 'floor'], ['#links', '70%', 'floor'],
    ['#posts', '34%', 'floor'], ['.pj', '68%', 'top'], ['#music', '64%', 'top'],
  ];
  const rnd = (a, b) => a + Math.random() * (b - a), later = (f, s) => setTimeout(f, s * 1000);
  const box = document.createElement('button');
  box.type = 'button'; box.className = 'bret'; box.setAttribute('aria-label', 'Bret the raccoon');
  box.innerHTML = '<span class="bret__clip"><img src="assets/gifs/bret.gif" alt=""></span><span class="bret__say" role="status"></span>';
  const say = box.lastElementChild;
  let last = -1, line = -1, hideT, busy = false;

  function show() {
    if (document.hidden || window.bretWalks || document.body.classList.contains('is-booting')) return later(show, 4);
    // только то, что сейчас видно на экране, и не то же место подряд
    const ok = SPOTS.map((s, i) => [i, document.querySelector(s[0])]).filter(([i, el]) => {
      if (!el || i === last) return false;
      const r = el.getBoundingClientRect(), y = SPOTS[i][2] === 'top' ? r.top : r.bottom;
      return r.width && y > 190 && y < innerHeight - 8;
    });
    if (!ok.length) return later(show, 3);
    const [i, el] = ok[Math.floor(Math.random() * ok.length)];
    last = i; box.dataset.edge = SPOTS[i][2]; box.style.left = SPOTS[i][1];
    el.appendChild(box); say.classList.remove('is-on'); busy = false;
    void box.offsetWidth; box.classList.add('is-up');
    hideT = later(hide, STAY);
  }
  function hide() {
    box.classList.remove('is-up'); say.classList.remove('is-on');
    later(() => box.remove(), 0.6); later(show, rnd(...PAUSE));
  }
  box.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation(); if (busy || !box.classList.contains('is-up')) return; busy = true;
    let n; do { n = Math.floor(Math.random() * SAY.length); } while (n === line); line = n;
    say.textContent = SAY[n]; say.classList.add('is-on');
    clearTimeout(hideT); hideT = later(hide, 2.6);
  });
  // постоянный Брэт под формой комментариев
  const form = document.getElementById('gbForm');
  if (form) {
    const b = document.createElement('div'); b.className = 'gbbret'; b.setAttribute('aria-hidden', 'true');
    b.innerHTML = '<img src="assets/gifs/bret-note.gif" alt=""><span>say something nice!</span>';
    form.appendChild(b);
  }
  later(show, rnd(...FIRST));
})();
