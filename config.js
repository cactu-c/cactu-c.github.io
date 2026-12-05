// ============================================================
//  🌵 НАСТРОЙКИ САЙТА — меняй всё здесь, остальные файлы трогать не нужно
// ============================================================
window.SITE = {
  nick: "cactu_c",
  tagline: "// strawberries · games · cosy chaos",
  status: "almost married",
  classes: ["gamer", "infosec", "roblox dev"],
  about: "// strawberries, games & cosy chaos. invite me to co-op or leave an anonymous comment ↓",

  // Фото-аватар: положи файл в assets/photos/ и впиши имя. Пусто = рисованный кактус.
  avatar: "assets/photos/me.jpg",

  // Telegram-КАНАЛ для ленты постов (публичный, без @). Пусто = примеры.
  telegramChannel: "MartinsMommy",

  // Номера постов, фото из которых НЕ показывать на сайте (номер = конец ссылки t.me/канал/1069)
  tgHide: ["1069"],

  // Соцсети (иконки). Пустая ссылка = иконка не показывается.
  socials: {
    discord: "https://discord.gg/5zg8QHwAd6",
    telegram: "https://t.me/MartinsMommy",
    instagram: "https://www.instagram.com/cactu_cz/",
    tiktok: "https://www.tiktok.com/@cactu_c",
    twitch: "https://www.twitch.tv/cactu_c",
    steam: "https://s.team/p/jcbj-jggc/WCWTTJVV",
    youtube: "",   // впиши ссылку, и кнопка появится
    pinterest: "",
    roblox: "",    // ссылка на твой профиль в Roblox
    github: "",    // пригодится для учёбы/портфолио
  },

  // Твой Discord-сервер (значок берётся с серверов Discord)
  discord: {
    name: "Клубнички и Cосиски",
    meta: "discord server · 41 members",
    href: "https://discord.gg/5zg8QHwAd6",
    icon: "https://cdn.discordapp.com/icons/1330602465438994493/906fd21a939204dde5f02e47d31b7e1d.png?size=128",
  },

  // links.json
  cards: [
    { title: "AlmostMrs ~", note: "our story", href: "https://t.me/MartinsMommy", icon: "heart", hl: true },
    { title: "AFTER DARK RP server", note: "play on roblox", href: "https://www.roblox.com/games/127291730553878", icon: "roblox" },
    { title: "Add me on Steam", note: "co-op?", href: "https://s.team/p/jcbj-jggc/WCWTTJVV", icon: "steam" },
    { title: "Twitch", note: "live", href: "https://www.twitch.tv/cactu_c", icon: "twitch" },
  ],

  // projects/  — status: "live" | "wip" | "done" | "school". href пусто = без кнопки.
  projects: [
    {
      name: "AFTER DARK RP", slug: "after-dark", status: "live",
      desc: "roleplay town on roblox: a rainy-night bar, NPCs with their own daily routines, dialogues in 4 languages, shops, coins & a weather system.",
      tags: ["luau", "roblox studio", "npc ai"],
      href: "https://www.roblox.com/games/127291730553878",
    },
    {
      name: "backdoor hunt", slug: "backdoor-hunt", status: "done",
      desc: "found 24 hidden scripts in free-model assets that secretly loaded remote code into my game. traced the launcher chains and quarantined them.",
      tags: ["infosec", "code review", "roblox"],
      href: "",
    },
    {
      name: "kids vs online scams", slug: "scam-quiz", status: "school",
      desc: "uni group project: a presentation + quiz about how children run into scams online and how to spot them.",
      tags: ["cybersecurity", "teamwork", "quiz"],
      href: "",
    },
    {
      name: "this site", slug: "cactu-site", status: "live",
      desc: "a hand-made pixel code editor: anonymous guestbook on supabase, telegram feed that updates itself with github actions.",
      tags: ["html", "css", "js", "supabase"],
      href: "https://github.com/cactu-c/cactu-c.github.io",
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
    { src: "assets/gifs/bulma-vs-vegeta-px.gif", name: "bulma vs vegeta", px: true },
    { src: "assets/gifs/devil-may-cry-px.gif", name: "devil may cry", px: true },
    { src: "assets/gifs/graveyard-fight-px.gif", name: "chainsaw man", px: true },
    { src: "assets/gifs/night-scene-px.gif", name: "fallout", px: true },
  ],
};
