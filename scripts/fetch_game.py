"""Забирает картинки со страницы плейса в Roblox и пишет game.js + assets/game."""
import json, pathlib, re, sys, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT, PICS = ROOT / "game.js", ROOT / "assets" / "game"
LIMIT = 10


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read()


def short(n):
    return f"{n / 1000:.1f}".rstrip("0").rstrip(".") + "k" if n >= 1000 else str(n)


def main():
    place = re.search(r"roblox\.com/games/(\d+)", (ROOT / "config.js").read_text("utf-8")).group(1)
    uni = json.loads(get(f"https://apis.roblox.com/universes/v1/places/{place}/universe"))["universeId"]
    data = json.loads(get("https://thumbnails.roblox.com/v1/games/multiget/thumbnails"
                          f"?universeIds={uni}&countPerUniverse={LIMIT}&defaults=false&size=768x432&format=Jpeg"))
    thumbs = data["data"][0]["thumbnails"]
    if not thumbs or any(t["state"] != "Completed" for t in thumbs):
        print("картинки ещё не готовы, оставляю прежние")
        return
    PICS.mkdir(parents=True, exist_ok=True)
    names = []
    for t in thumbs:
        name = f"{int(t['targetId'])}.jpg"
        if not (PICS / name).exists():
            raw = get(t["imageUrl"])
            if raw[:3] != b"\xff\xd8\xff":
                raise ValueError(f"{name}: это не JPEG")
            (PICS / name).write_bytes(raw)
        names.append(name)
    for old in PICS.glob("*.jpg"):      # убрала картинку с плейса: исчезнет и с сайта
        if old.name not in names:
            old.unlink()
    info = json.loads(get(f"https://games.roblox.com/v1/games?universeIds={uni}"))["data"][0]
    facts = [f"{short(info['visits'])} visits", f"{short(info['favoritedCount'])} favourites",
             f"up to {info['maxPlayers']} players"]
    OUT.write_text("// собирается сам: scripts/fetch_game.py\nwindow.GAME_SHOTS = "
                   + json.dumps([f"assets/game/{n}" for n in names])
                   + ";\nwindow.GAME_FACTS = " + json.dumps(facts) + ";\n", "utf-8")
    print("картинок:", len(names))


if __name__ == "__main__":
    try:
        main()
    except Exception as e:      # Roblox не ответил: на сайте остаются прежние картинки
        print("не получилось:", e, file=sys.stderr)
