// ============================================================
//  💬 discord.js — карточка профиля Discord с живым статусом (через Lanyard)
// ============================================================
(() => {
  const S = window.SITE || {}, P = S.discordProfile || {};
  const box = document.getElementById('dcard'); if (!box) return;
  const side = document.getElementById('sideStatus');
  const id = /^\d{17,20}$/.test(String(P.id || '')) ? String(P.id) : '';
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const LABEL = { online: 'Online', idle: 'Idle', dnd: 'Do not disturb', offline: 'Offline' };
  const VERB = ['Playing', 'Streaming', 'Listening to', 'Watching', '', 'Competing in'];
  const clock = (ms) => { const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, p = (x) => String(x).padStart(2, '0'); return (h ? h + ':' + p(m) : m) + ':' + p(s % 60); };
  let timer;

  const asset = (a) => {
    const k = a.assets && (a.assets.large_image || a.assets.small_image); if (!k) return '';
    if (k.startsWith('mp:')) return 'https://media.discordapp.net/' + k.slice(3);
    if (k.startsWith('spotify:')) return 'https://i.scdn.co/image/' + k.slice(8);
    return a.application_id && /^\d+$/.test(k) ? `https://cdn.discordapp.com/app-assets/${a.application_id}/${k}.png?size=160` : '';
  };

  function row(o) {
    const r = el('div', 'act');
    const pic = el('div', 'act__pic', (o.title || '?').slice(0, 1).toUpperCase());
    if (o.img) { const i = el('img'); i.alt = ''; i.onerror = () => i.remove(); i.src = o.img; pic.appendChild(i); }
    const t = el('div', 'act__txt');
    t.appendChild(el('small', null, o.kind)); t.appendChild(el('b', null, o.title));
    if (o.sub) t.appendChild(el('span', null, o.sub));
    r.append(pic, t);
    if (o.start && o.end) {
      const bar = el('div', 'act__bar'), f = el('i'); bar.appendChild(f); t.appendChild(bar);
      r.tick = () => { f.style.width = Math.min(100, Math.max(0, (Date.now() - o.start) / (o.end - o.start) * 100)) + '%'; };
    } else if (o.start) { const c = el('time', 'act__time'); r.appendChild(c); r.tick = () => { c.textContent = clock(Date.now() - o.start); }; }
    if (r.tick) r.tick();
    return r;
  }

  function render(d) {
    clearInterval(timer); box.textContent = '';
    const u = (d && d.discord_user) || {}, st = d ? (LABEL[d.discord_status] ? d.discord_status : 'offline') : '';
    const name = u.global_name || P.name || S.nick || 'cactu_c', user = u.username || S.nick || name;
    const head = el('div', 'dcard__head');
    const av = el('div', 'dcard__av'), img = el('img'); img.alt = '';
    img.src = u.avatar ? `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.${u.avatar.startsWith('a_') ? 'gif' : 'png'}?size=160` : (S.avatar || '');
    av.appendChild(img);
    img.onerror = () => { img.onerror = null; img.src = S.avatar || ''; };
    const deco = u.avatar_decoration_data && u.avatar_decoration_data.asset;       // рамка аватара из Discord
    if (deco) {
      const f = el('img', 'dcard__deco'); f.alt = ''; f.onerror = () => f.remove();
      f.src = `https://cdn.discordapp.com/avatar-decoration-presets/${deco}.png?size=240&passthrough=${!matchMedia('(prefers-reduced-motion: reduce)').matches}`;
      av.appendChild(f); av.classList.add('has-deco');
    }
    if (st) { const dot = el('i', 'dot dot--' + st); dot.title = LABEL[st]; av.appendChild(dot); }
    const who = el('div', 'dcard__who');
    who.appendChild(el('b', null, name));
    who.appendChild(el('span', null, '@' + user + (st ? ' · ' + LABEL[st] : '')));
    const acts = (d && d.activities) || [];
    const cs = acts.find((a) => a.type === 4);
    if (cs && (cs.state || cs.emoji)) {
      const p = el('p', 'dcard__cs');
      if (cs.emoji && cs.emoji.id) { const e = el('img'); e.src = `https://cdn.discordapp.com/emojis/${cs.emoji.id}.${cs.emoji.animated ? 'gif' : 'png'}?size=32`; e.alt = cs.emoji.name || ''; p.append(e, ' '); }
      else if (cs.emoji) p.append(cs.emoji.name + ' ');
      p.append(cs.state || ''); who.appendChild(p);
    }
    head.append(av, who);
    if (id) { const a = el('a', 'dcard__btn', 'add me'); a.href = 'https://discord.com/users/' + id; a.target = '_blank'; a.rel = 'noopener'; head.appendChild(a); }
    box.appendChild(head);

    const rows = [], sp = d && d.listening_to_spotify && d.spotify;
    if (sp) rows.push(row({ kind: 'Listening to Spotify', title: sp.song, sub: sp.artist, img: sp.album_art_url, start: sp.timestamps && sp.timestamps.start, end: sp.timestamps && sp.timestamps.end }));
    acts.filter((a) => a.type !== 4 && !(sp && a.name === 'Spotify')).slice(0, 3).forEach((a) => {
      const t = a.timestamps || {};
      rows.push(row({ kind: VERB[a.type] || 'Playing', title: a.name, sub: [a.details, a.state].filter(Boolean).join(' · '), img: asset(a), start: t.start, end: a.type === 2 ? t.end : 0 }));
    });
    if (rows.length) { const l = el('div', 'dcard__acts'); l.append(...rows); box.appendChild(l); }
    else if (d) box.appendChild(el('p', 'dcard__none', st === 'offline' ? 'zzz... offline' : 'chilling. no game running'));
    if (rows.some((r) => r.tick)) timer = setInterval(() => rows.forEach((r) => r.tick && r.tick()), 1000);

    if (side && st) { side.dataset.s = st; side.lastElementChild.textContent = LABEL[st].toUpperCase(); }
  }

  render(null);
  if (!id) return;

  // живое соединение: статус меняется на сайте сам, без перезагрузки
  let wait = 2000;
  (function connect() {
    let beat, ws;
    try { ws = new WebSocket('wss://api.lanyard.rest/socket'); } catch (e) { return; }
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.op === 1) {
        ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: id } }));
        beat = setInterval(() => ws.send(JSON.stringify({ op: 3 })), m.d.heartbeat_interval);
      } else if (m.op === 0 && m.d && m.d.discord_user) { wait = 2000; render(m.d); }
    };
    ws.onclose = () => { clearInterval(beat); setTimeout(connect, wait); wait = Math.min(wait * 2, 60000); };
  })();
})();
