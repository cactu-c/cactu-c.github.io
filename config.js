// ============================================================
//  🌵 НАСТРОЙКИ САЙТА — меняй всё здесь, остальные файлы трогать не нужно
// ============================================================
window.SITE = {
  nick: "cactu_c",
  tagline: "// strawberries · games · cosy chaos",
  status: "",   // пусто = строка status не показывается
  // строка под ником на первом экране
  role: ["infosec student @ NTNU", "roblox dev", "gamer"],
  now: "",   // напр. "building AFTER DARK RP" — пусто = не показывать
  classes: ["gamer", "infosec", "roblox dev"],
  about: "strawberries, games & cosy chaos. invite me to co-op or leave an anonymous comment ↓",

  // Фото-аватар: положи файл в assets/photos/ и впиши имя. Пусто = рисованный кактус.
  avatar: "assets/photos/me.jpg",
  // стопка полароидов в «about me»: картинка и подпись (коротко)
  photos: [
    { src: "assets/photos/me.jpg", text: "me ♥" },
    { src: "assets/game/76772179223280.jpg", text: "my game" },
    { src: "assets/gifs/vinyl-px.gif", text: "vinyl" },
  ],

  // Telegram-КАНАЛ для ленты постов (публичный, без @). Пусто = примеры.
  telegramChannel: "MartinsMommy",

  // Номера постов, фото из которых НЕ показывать на сайте (номер = конец ссылки t.me/канал/1062)
  tgHide: ["1062"],

  // ---------- DISCORD-ПРОФИЛЬ СО СТАТУСОМ ----------
  // 1) впиши свой ID (Discord → Настройки → Расширенные → Режим разработчика → клик по нику → Копировать ID)
  // 2) зайди на сервер https://discord.gg/UrXF2cfJ7F и не выходи: через него сайт видит твой статус
  // Аватар, рамка, ник и статус берутся из Discord и меняются на сайте сами.
  discordProfile: {
    id: "1041320182368436285",
    name: "cactu_c",
  },

  // ---------- МУЗЫКА ----------
  // Одна строка = одна песня, их может быть сколько угодно. Варианты:
  //   { url: "https://www.youtube.com/watch?v=..." }                              песня с YouTube
  //   { url: "https://www.youtube.com/playlist?list=..." }                        целый плейлист (открытый или по ссылке)
  //   { url: "assets/music/song.mp3", title: "...", artist: "...", cover: "assets/music/cover.jpg" }   свой файл
  music: {
    autoplay: true,   // включать после «PRESS START»
    volume: 12,       // громкость на старте, 0-100
    tracks: [
      { url: "https://www.youtube.com/watch?v=wCCu3FVIFz0", title: "The Art Of Driving", artist: "Black Box Recorder" },
    ],
  },

  // Соцсети (иконки). Пустая ссылка = иконка не показывается.
  socials: {
    discord: "",   // есть в links
    telegram: "",  // есть в links
    instagram: "https://www.instagram.com/cactu_cz/",
    tiktok: "https://www.tiktok.com/@cactu_c",
    twitch: "https://www.twitch.tv/cactu_c",
    steam: "https://s.team/p/jcbj-jggc/WCWTTJVV",
    youtube: "",   // впиши ссылку, и кнопка появится
    pinterest: "https://www.pinterest.com/cactu_c/",
    roblox: "",    // ссылка на твой профиль в Roblox
    github: "https://github.com/cactu-c",    // пригодится для учёбы/портфолио
  },

  // Твой Discord-сервер (имя, значок и число участников обновляются сами по ссылке href)
  discord: {
    name: "BerryBrat",
    meta: "discord server",
    href: "https://discord.gg/5zg8QHwAd6",
    icon: "https://cdn.discordapp.com/icons/1330602465438994493/906fd21a939204dde5f02e47d31b7e1d.png?size=128",
  },

  // links.json
  cards: [
    { title: "My Telegram", note: "channel", live: "telegram", href: "https://t.me/MartinsMommy", icon: "telegram" },
    { title: "AFTER DARK RP", note: "play on roblox", href: "https://www.roblox.com/games/127291730553878", icon: "roblox" },
  ],

  // projects/  — status: "live" | "wip" | "done" | "school". href пусто = без кнопки.
  projects: [
    {
      name: "AFTER DARK RP", slug: "after-dark", status: "live",
      desc: "roleplay town on roblox: a rainy-night bar, NPCs with their own daily routines, dialogues in 4 languages, shops, coins & a weather system.",
      shot: "assets/decor/bar.png?v=2",
      facts: ["3.4k visits", "113 favourites", "up to 25 players"],
      tags: ["luau", "roblox studio", "npc ai"],
      href: "https://www.roblox.com/games/127291730553878",
    },
  ],

  // Анонимные комментарии (гостевая книга) — база Supabase проекта cactu-guestbook.
  // Ключ publishable — публичный, так и задумано. Комментарии видны сразу;
  // скрыть один: approved = false в таблице comments (Supabase → Table Editor), или удалить строку.
  comments: {
    supabaseUrl: "https://muookiuzvfrxaovlqacq.supabase.co",
    supabaseKey: "sb_publishable_21WPaXUagMsySF0G5wOUHw_wS08PA9x",
  },

  // my_interests/  — свой файл: { src, name, px:true если уже пиксельная }, с GIPHY: { giphy: "ID", name }
  gifs: [
    { src: "assets/gifs/bulma-vs-vegeta-px.gif", name: "dragon ball", px: true },
    { src: "assets/gifs/city-hunter-px.gif?v=2", name: "city hunter", px: true },
    { src: "assets/gifs/vinyl-px.gif", name: "vinyl records", px: true },
    { src: "assets/gifs/super-sonico-px.gif", name: "super sonico", px: true },
    { src: "assets/gifs/look-back-px.gif", name: "look back", px: true },
    { src: "assets/gifs/devil-may-cry-px.gif", name: "devil may cry", px: true },
    { src: "assets/gifs/graveyard-fight-px.gif", name: "chainsaw man", px: true },
    { src: "assets/gifs/night-scene-px.gif", name: "fallout", px: true },
    { src: "assets/gifs/team-fortress-2-px.gif", name: "team fortress 2", px: true },
    { src: "assets/gifs/hellsing-px.gif", name: "hellsing", px: true },
    { src: "assets/gifs/metal-gear-px.gif", name: "metal gear", px: true },
    { src: "assets/gifs/resident-evil-px.gif", name: "resident evil", px: true },
    { src: "assets/gifs/veil-px.gif", name: "veil", px: true },
    { src: "assets/gifs/wolf-among-us-px.gif", name: "the wolf among us", px: true },
    { src: "assets/gifs/dandadan-px.gif", name: "dandadan", px: true },
    { src: "assets/gifs/evangelion-px.gif", name: "evangelion", px: true },
    { src: "assets/gifs/cowboy-bebop-px.gif", name: "cowboy bebop", px: true },
    { src: "assets/gifs/re-zero-px.gif", name: "re:zero", px: true },
    { src: "assets/gifs/maomao-px.gif", name: "apothecary diaries", px: true },
    { src: "assets/gifs/atomic-heart-px.gif", name: "atomic heart", px: true },
    { src: "assets/gifs/stardew-valley-px.gif", name: "stardew valley", px: true },
    { src: "assets/gifs/warhammer-px.gif", name: "warhammer 40k", px: true },
    { src: "assets/gifs/mouthwashing-px.gif?v=2", name: "mouthwashing", px: true },
  ],
};
