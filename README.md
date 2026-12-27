# 🌵 cactu_c — сайт кактуса

## Как менять
Всё, что нужно, в **`config.js`**: тексты, ссылки, гифки, канал Telegram.

- **Аватар**: положи фото в `assets/photos/` и впиши путь в `avatar`.
- **Музыка**: ссылки на песни или плейлист YouTube, блок `music` в `config.js`. Свои mp3 клади в `assets/music/`.
- **Статус Discord**: ID в `discordProfile.id`, плюс надо оставаться на сервере https://discord.gg/UrXF2cfJ7F
- **Гифки**: положи файлы в `assets/gifs/` и добавь строки в `gifs: [...]`.
- **Лента постов**: впиши имя публичного Telegram-канала в `telegramChannel` (без @).
  GitHub сам обновляет посты каждые 3 часа (файл `.github/workflows/telegram.yml`).

## Посмотреть у себя
Открой `index.html` в браузере. YouTube при таком открытии может не играть, на самом сайте играет.

## Выложить
GitHub → новый репозиторий `<твой-ник>.github.io` → загрузить все файлы →
Settings → Pages → Branch: `main` → Save. Через минуту сайт работает.
