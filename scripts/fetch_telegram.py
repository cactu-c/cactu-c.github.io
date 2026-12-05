"""Берёт последние посты публичного Telegram-канала (t.me/s/<канал>) и пишет posts.js.
Запускается GitHub Action'ом по расписанию. Только стандартная библиотека Python."""
import html
import json
import pathlib
import re
import urllib.request
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parent.parent
cfg = (ROOT / "config.js").read_text(encoding="utf-8")
m = re.search(r'telegramChannel:\s*"([A-Za-z0-9_]{0,64})"', cfg)
channel = m.group(1) if m else ""
if not channel:
    print("telegramChannel пустой в config.js — пропускаю")
    raise SystemExit(0)

req = urllib.request.Request(f"https://t.me/s/{channel}", headers={"User-Agent": "Mozilla/5.0 (site-builder)"})
page = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "replace")


def clean(fragment: str) -> str:
    fragment = re.sub(r"<br\s*/?>", "\n", fragment)
    fragment = re.sub(r"<[^>]+>", "", fragment)
    return html.unescape(fragment).strip()


posts = []
for block in re.split(r'(?=<div class="tgme_widget_message_wrap)', page)[1:]:
    post_id = re.search(r'data-post="([^"]+)"', block)
    if not post_id:
        continue
    text = re.search(r'<div class="tgme_widget_message_text[^"]*"[^>]*>(.*?)</div>', block, re.S)
    date = re.search(r'<time[^>]+datetime="([^"]+)"', block)
    photo = re.search(r"tgme_widget_message_photo_wrap[^>]*background-image:url\('([^']+)'\)", block)
    item = {
        "date": date.group(1) if date else "",
        "text": clean(text.group(1)) if text else "",
        "photo": photo.group(1) if photo else "",
        "url": f"https://t.me/{post_id.group(1)}",
    }
    if item["text"] or item["photo"]:
        posts.append(item)

posts = list(reversed(posts))[:10]  # новые сверху
data = {"demo": False, "channel": channel, "updated": datetime.now(timezone.utc).isoformat(), "posts": posts}
out = "// Обновляется автоматически. Не редактируй руками.\nwindow.POSTS = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"
(ROOT / "posts.js").write_text(out, encoding="utf-8")
print(f"сохранено постов: {len(posts)}")
