"""Берёт последние посты публичного Telegram-канала (t.me/s/<канал>) и пишет posts.js.
Фото из постов (и из альбомов) скачиваются в assets/tg/, чтобы не зависеть от ссылок Telegram,
которые со временем перестают работать. Для превью берётся первое фото поста, хранятся последние MAX_PHOTOS.
Запускается GitHub Action'ом по расписанию. Только стандартная библиотека Python."""
import html
import json
import pathlib
import re
import urllib.request
from datetime import datetime, timezone

MAX_POSTS = 20
MAX_PHOTOS = 10

ROOT = pathlib.Path(__file__).resolve().parent.parent
TG = ROOT / "assets" / "tg"
cfg = (ROOT / "config.js").read_text(encoding="utf-8")
m = re.search(r'telegramChannel:\s*"([A-Za-z0-9_]{0,64})"', cfg)
channel = m.group(1) if m else ""
if not channel:
    print("telegramChannel пустой в config.js — пропускаю")
    raise SystemExit(0)

UA = {"User-Agent": "Mozilla/5.0 (site-builder)"}
req = urllib.request.Request(f"https://t.me/s/{channel}", headers=UA)
page = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "replace")


def clean(fragment: str) -> str:
    fragment = re.sub(r"<br\s*/?>", "\n", fragment)
    fragment = re.sub(r"<[^>]+>", "", fragment)
    return html.unescape(fragment).strip()


def download(url: str, name: str) -> str:
    """Скачивает фото один раз; возвращает локальный путь (или исходную ссылку при ошибке)."""
    path = TG / name
    if not path.exists():
        try:
            data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read()
            if len(data) > 8 * 1024 * 1024:
                return url
            TG.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
        except Exception as e:  # noqa: BLE001
            print("не скачалось:", name, e)
            return url
    return f"assets/tg/{name}"


# число подписчиков канала, как его пишет сам Telegram ("6", "1.2K")
subs = re.search(r'counter_value">([^<]+)</span>\s*<span class="counter_type">subscribers?<', page)
subscribers = subs.group(1).strip() if subs else ""

posts = []
for block in re.split(r'(?=<div class="tgme_widget_message_wrap)', page)[1:]:
    post_id = re.search(r'data-post="([^"]+)"', block)
    if not post_id:
        continue
    text = re.search(r'<div class="tgme_widget_message_text[^"]*"[^>]*>(.*?)</div>', block, re.S)
    date = re.search(r'<time[^>]+datetime="([^"]+)"', block)
    photos = re.findall(r"tgme_widget_message_photo_wrap[^>]*background-image:url\('([^']+)'\)", block)
    item = {
        "id": post_id.group(1).split("/")[-1],
        "date": date.group(1) if date else "",
        "text": clean(text.group(1)) if text else "",
        "photos": photos,
        "url": f"https://t.me/{post_id.group(1)}",
    }
    if item["text"] or item["photos"]:
        posts.append(item)

posts = list(reversed(posts))[:MAX_POSTS]  # новые сверху

# скачать фото (самые новые первыми), не больше MAX_PHOTOS
keep, left = set(), MAX_PHOTOS
for p in posts:
    local = []
    for i, url in enumerate(p["photos"][:1]):  # для превью нужно только первое фото
        if left <= 0:
            break
        ext = ".jpg" if not re.search(r"\.(png|webp)(\?|$)", url) else "." + re.search(r"\.(png|webp)", url).group(1)
        name = f"{p['id']}-{i + 1}{ext}"
        local.append(download(url, name))
        keep.add(name)
        left -= 1
    p["photos"] = local
    p["photo"] = local[0] if local else ""   # для совместимости со старым кодом
    del p["id"]

# удалить старые фото, которых больше нет в ленте
if TG.exists():
    for f in TG.iterdir():
        if f.is_file() and f.name not in keep:
            f.unlink()

data = {"demo": False, "channel": channel, "subscribers": subscribers, "updated": datetime.now(timezone.utc).isoformat(), "posts": posts}
out = "// Обновляется автоматически. Не редактируй руками.\nwindow.POSTS = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"
(ROOT / "posts.js").write_text(out, encoding="utf-8")
print(f"сохранено постов: {len(posts)}, фото: {len(keep)}")
