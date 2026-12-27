// ============================================================
//  🎵 music.js — плеер: песни и плейлисты YouTube, свои mp3. Список в config.js → music
// ============================================================
(() => {
  const M = (window.SITE || {}).music || {};
  const root = document.getElementById('music');
  const ytId = (u) => (/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/.exec(u) || [])[1];
  const listId = (u) => (/[?&]list=([\w-]+)/.exec(u) || [])[1];
  const parse = (t) => {
    const o = typeof t === 'string' ? { url: t } : t || {}, u = o.url || '';
    const yt = /youtu\.?be/.test(u), list = yt && listId(u), v = yt && ytId(u);
    if (list) return Object.assign({}, o, { list });
    if (v) return Object.assign({}, o, { yt: v });
    return !yt && u ? Object.assign({}, o, { src: u }) : null;
  };
  let tracks = (M.tracks || []).map(parse).filter(Boolean);
  if (!root || !tracks.length) return;
  root.hidden = false;

  const NEXT = 'M1 1h2v1h1v1h1v1h1v2H5v1H4v1H3v1H1zM7 1h2v8H7z', HORN = 'M1 4h2V3h1V2h1V1h1v8H5V8H4V7H3V6H1z';
  const IC = { play: 'M2 1h2v1h2v1h2v1h1v2H8v1H6v1H4v1H2z', pause: 'M2 1h3v8H2zM6 1h3v8H6z', next: NEXT, prev: NEXT, vol: HORN + 'M7 3h1v4H7zM9 2h1v6H9z', mute: HORN + 'M7 3h1v1H7zM9 3h1v1H9zM8 4h1v2H8zM7 6h1v1H7zM9 6h1v1H9z' };
  const icon = (n) => `<svg viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true"${n === 'prev' ? ' style="transform:scaleX(-1)"' : ''}><path d="${IC[n]}"/></svg>`;
  root.innerHTML = `
    <div class="music__cover"><div id="ytBox"></div><img alt="" hidden></div>
    <div class="music__body">
      <small class="music__now">PAUSED</small>
      <b class="music__t"></b>
      <span class="music__a"></span>
      <canvas class="eq" width="64" height="12" aria-hidden="true"></canvas>
      <div class="music__seek"><time>0:00</time><input type="range" min="0" max="1000" value="0" aria-label="Seek"><time>0:00</time></div>
      <div class="music__ctl">
        <button type="button" data-a="prev" aria-label="Previous track">${icon('prev')}</button>
        <button type="button" data-a="play" class="music__play" aria-label="Play">${icon('play')}</button>
        <button type="button" data-a="next" aria-label="Next track">${icon('next')}</button>
        <button type="button" data-a="mute" class="music__mute" aria-label="Mute">${icon('vol')}</button>
        <input type="range" class="music__vol" min="0" max="100" aria-label="Volume">
      </div>
    </div>
    <ol class="music__list"></ol>`;
  const $ = (s) => root.querySelector(s), btn = (a) => $(`[data-a="${a}"]`);
  const [tNow, tAll] = root.querySelectorAll('.music__seek time'), seek = $('.music__seek input'), vol = $('.music__vol'), list = $('.music__list'), cover = $('.music__cover img');
  const audio = new Audio(); audio.preload = 'metadata';
  let cur = 0, yt = null, ready = false, playing = false, want = false, muted = false, drag = false, fails = 0;
  vol.value = M.volume == null ? 35 : M.volume;
  const T = () => tracks[cur];
  const clock = (s) => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  // обложка: своя (cover в config.js) или картинка видео с YouTube
  function art(t) {
    const hq = t.yt && `https://i.ytimg.com/vi/${t.yt}/hqdefault.jpg`, url = t.cover || (t.yt && `https://i.ytimg.com/vi/${t.yt}/maxresdefault.jpg`) || '';
    if (cover.dataset.u === url) return;
    cover.dataset.u = url; cover.hidden = !url; cover.classList.remove('is-hq');
    cover.onerror = () => { if (hq && cover.src !== hq) { cover.classList.add('is-hq'); cover.src = hq; } else cover.hidden = true; };
    if (url) cover.src = url;
  }

  function paint() {
    const t = T();
    $('.music__t').textContent = t.title || (t.src ? decodeURIComponent(t.src.split('/').pop()) : t.list ? 'Playlist' : 'YouTube');
    $('.music__a').textContent = t.artist || '';
    btn('prev').disabled = btn('next').disabled = tracks.length < 2;
    root.classList.toggle('is-file', !!t.src);
    art(t);
    list.hidden = tracks.length < 2; list.textContent = '';
    tracks.forEach((x, i) => {
      const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button';
      if (i === cur) b.setAttribute('aria-current', 'true');
      const n = document.createElement('span'); n.textContent = i + 1;
      const s = document.createElement('b'); s.textContent = x.title || (x.src ? decodeURIComponent(x.src.split('/').pop()) : 'Track ' + (i + 1));
      const a = document.createElement('small'); a.textContent = x.artist || '';
      b.append(n, s, a); b.onclick = () => go(i, true); li.appendChild(b); list.appendChild(li);
    });
  }
  let artT;
  function state(on) {
    clearTimeout(artT); on ? artT = setTimeout(() => root.classList.add('is-video'), 4000) : root.classList.remove('is-video');
    playing = on; root.classList.toggle('is-playing', on); $('.music__now').textContent = on ? 'NOW PLAYING' : 'PAUSED';
    btn('play').innerHTML = icon(on ? 'pause' : 'play'); btn('play').setAttribute('aria-label', on ? 'Pause' : 'Play');
  }
  function volume() {
    const v = muted ? 0 : +vol.value; vol.style.setProperty('--p', v + '%'); audio.volume = v / 100;
    if (ready) { yt.setVolume(v); muted ? yt.mute() : yt.unMute(); }
    btn('mute').innerHTML = icon(v ? 'vol' : 'mute'); btn('mute').setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
  }

  // загрузить трек; play=true: сразу включить
  function go(i, play) {
    cur = (i + tracks.length) % tracks.length; want = play; paint();
    seek.value = 0; tNow.textContent = tAll.textContent = '0:00';
    const t = T();
    if (t.src) { if (ready) yt.stopVideo(); audio.src = t.src; if (play) audio.play().catch(() => state(false)); }
    else {
      audio.pause(); audio.removeAttribute('src');
      if (!ready) return api();
      if (t.list) yt.cuePlaylist({ list: t.list, listType: 'playlist' });
      else play ? yt.loadVideoById(t.yt) : yt.cueVideoById(t.yt);
    }
  }
  function toggle() {
    want = !playing;
    if (T().src) return playing ? audio.pause() : audio.play().catch(() => state(false));
    if (ready) playing ? yt.pauseVideo() : yt.playVideo();
  }
  function failed() {
    if (++fails >= tracks.length) { state(false); $('.music__a').textContent = 'This track can’t be played here'; return; }
    go(cur + 1, want);
  }

  // YouTube подключается, только если он нужен
  let asked = false;
  function api() {
    if (asked) return; asked = true;
    window.onYouTubeIframeAPIReady = () => {
      yt = new YT.Player('ytBox', {
        host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%',
        playerVars: { controls: 0, rel: 0, playsinline: 1, disablekb: 1 },
        events: {
          onReady: () => { ready = true; volume(); go(cur, want); },
          onError: () => { if (!T().src) failed(); },
          onStateChange: (e) => {
            if (T().src) return;
            if (e.data === YT.PlayerState.CUED && T().list) {          // плейлист раскрывается в обычные треки
              const ids = yt.getPlaylist() || []; if (!ids.length) return failed();
              tracks.splice(cur, 1, ...ids.map((v) => ({ yt: v }))); return go(cur, want);
            }
            if (e.data === YT.PlayerState.PLAYING) {
              fails = 0; state(true);
              const d = yt.getVideoData ? yt.getVideoData() : {}, t = T();
              if (d && d.video_id === t.yt && (!t.title || !t.artist)) { t.title = t.title || d.title; t.artist = t.artist || (d.author || '').replace(/ - Topic$/, ''); paint(); }
            }
            if (e.data === YT.PlayerState.PAUSED) state(false);
            if (e.data === YT.PlayerState.ENDED) { state(false); go(cur + 1, true); }
          },
        },
      });
    };
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { $('.music__a').textContent = 'YouTube is unavailable'; };
    document.head.appendChild(s);
  }

  audio.onplay = () => { fails = 0; state(true); }; audio.onpause = () => { if (T().src) state(false); };
  audio.onended = () => go(cur + 1, true); audio.onerror = () => { if (T().src) failed(); };
  btn('play').onclick = toggle; btn('prev').onclick = () => go(cur - 1, true); btn('next').onclick = () => go(cur + 1, true);
  btn('mute').onclick = () => { muted = !muted; volume(); }; vol.oninput = () => { muted = false; volume(); };
  const dur = () => (T().src ? audio.duration : ready && yt.getDuration ? yt.getDuration() : 0) || 0;
  const pos = () => (T().src ? audio.currentTime : ready && yt.getCurrentTime ? yt.getCurrentTime() : 0) || 0;
  seek.oninput = () => { drag = true; tNow.textContent = clock(dur() * seek.value / 1000); };
  seek.onchange = () => { const s = dur() * seek.value / 1000; T().src ? (audio.currentTime = s) : ready && yt.seekTo(s, true); drag = false; };
  setInterval(() => {
    const d = dur(); if (!d) return; tAll.textContent = clock(d);
    if (!drag) { seek.value = pos() / d * 1000; tNow.textContent = clock(pos()); }
    seek.style.setProperty('--p', seek.value / 10 + '%');
  }, 500);

  // пиксельный эквалайзер (декоративный: к звуку YouTube у сайта доступа нет)
  const eq = $('.eq'), ex = eq.getContext('2d'), bars = Array(16).fill(1), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const drawEq = () => {
    ex.clearRect(0, 0, 64, 12); const st = getComputedStyle(root), C = ['--g', '--y', '--m'].map((k) => st.getPropertyValue(k));
    bars.forEach((v, i) => {
      const goal = playing && !still ? 1 + Math.random() * 5 * (0.55 + 0.45 * Math.sin(i * 0.9 + Date.now() / 700)) : 1;
      bars[i] = v + (goal - v) * 0.55;
      for (let k = 0; k < Math.round(bars[i]); k++) { ex.fillStyle = C[k < 3 ? 0 : k < 5 ? 1 : 2]; ex.fillRect(i * 4, 11 - k * 2, 3, 1); }
    });
  };
  drawEq(); setInterval(() => { if (!document.hidden) drawEq(); }, 110);

  volume(); go(0, false);
  if (M.autoplay !== false) addEventListener('cactu:enter', () => {
    want = true;
    if (T().src) audio.play().catch(() => state(false)); else if (ready && !T().list) yt.playVideo();
  }, { once: true });
})();
