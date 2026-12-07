import requests
import time
import json

GAME_ID = "j1lewj6g"
API_URL = "https://www.speedrun.com/api/v1"

TARGET_PLAYERS = ["ghhhosto", "tots", "drdrpoma", "kubsgg", "alep"]

MAIN_ANY_CAT = "jdzpe4vk"
DLC_ANY_CAT = "ndx9v31d"
RESTRICTED_CAT = "9d8oe8l2"
ROPE_CAT = "q251qmgd"
ALL_NOMES_CAT = "mkez8yxk"
HUNDRED_CAT = "02q84592"

PLATFORM_VAR_ID = "kn0y77l3"
PLATFORM_VAL_ID = "21g90znq"

MAIN_LEVELS = [
    {"name": "The Prison", "id": "5d73j2e9"},
    {"name": "The Lair", "id": "kwjekv19"},
    {"name": "The Kitchen", "id": "owo2m33d"},
    {"name": "The Guest Hall", "id": "xd15z4yw"},
    {"name": "The Lady's Quarters", "id": "ewpq2849"},
]
DLC_LEVELS = [
    {"name": "The Depths", "id": "xd15k35w"},
    {"name": "The Hideaway", "id": "xd17ppqd"},
    {"name": "The Residence", "id": "69z22mx9"},
]

sess = requests.Session()
sess.headers.update({"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"})

def fetch_api(endpoint):
    url = f"{API_URL}/{endpoint}"
    backoff = 3
    for attempt in range(5):
        try:
            time.sleep(1.2)
            r = sess.get(url, timeout=15)
            
            if r.status_code == 200:
                return r.json().get("data", [])
            elif r.status_code in (420, 429):
                print(f"  [!] Лимит запросов. Ждем {backoff} сек...")
                time.sleep(backoff)
                backoff *= 2
                continue
            elif r.status_code == 404:
                return []
            else:
                print(f"⚠️ Ошибка API {r.status_code}: {endpoint}")
                return []
                
        except (requests.exceptions.ReadTimeout, requests.exceptions.ConnectionError):
            print(f"  [!] Таймаут. Ждем {backoff} сек...")
            time.sleep(backoff)
            backoff *= 2
    return []

def calc_pts(place, category):
    if place <= 10:
        base = 1000 - (place - 1) * 50
    elif place <= 20:
        base = 550 - (place - 10) * 15
    else:
        base = 400 - (place - 20) * 5
        if base < 0: base = 0
        
    if category == 'any':
        pts = base * 1.0
    elif category == 'restricted':
        pts = base * 0.7
    elif category == 'dlc_any':
        pts = base * (0.6 if place <= 3 else 0.1)
    elif category == 'il':
        pts = base * 0.2
    elif category == 'dlc_il':
        pts = base * (0.2 if place <= 3 else 0.05)
    elif category == 'rope':
        pts = base * (0.1 if place <= 10 else 0.01)
    elif category == 'all_nomes':
        pts = base * 0.45 
    elif category == 'hundred':
        pts = base * 0.45
    else:
        pts = 0
        
    return max(2.0, round(pts, 1))

def fetch_all_runs(cat_id=None, level_id=None):
    all_runs = []
    offset = 0
    
    if level_id:
        base_endpoint = f"runs?level={level_id}&status=verified&max=200&embed=players"
    else:
        base_endpoint = f"runs?category={cat_id}&status=verified&max=200&embed=players"
        
    while True:
        endpoint = f"{base_endpoint}&offset={offset}"
        data = fetch_api(endpoint)
        if not data: break
        
        all_runs.extend(data)
        if len(data) < 200: break
        offset += 200
    
    return all_runs

def main():
    print("Загрузка данных с speedrun.com...")
    players = {}
    cplayers = {}

    CAT_KEYS = {"all_nomes": "nomes", "hundred": "hundred"}

    def add_points(players, name, avatar, pts, category, place=None, label=None, extra=None):
        if not name: return
        if name not in players:
            players[name] = {"points": 0.0, "avatar": avatar, "cats": {}}
        players[name]["points"] += pts
        key = CAT_KEYS.get(category, category)
        players[name]["cats"][key] = players[name]["cats"].get(key, 0.0) + pts
        d = {"p": place, "pts": round(pts, 1)}
        if label: d["l"] = label
        if extra: d.update(extra)
        players[name].setdefault("det", {}).setdefault(key, []).append(d)
        if not players[name]["avatar"] and avatar:
            players[name]["avatar"] = avatar

    def process_runs(runs, category, label=None):
        _process(runs, category, players, False, label)
        _process(runs, category, cplayers, True, label)

    def _process(runs, category, target, console, label=None):
        best = {}
        for run in runs:
            platform = run.get("values", {}).get(PLATFORM_VAR_ID)
            if console:
                if platform is None or platform == PLATFORM_VAL_ID:
                    continue
            elif platform is not None and platform != PLATFORM_VAL_ID:
                continue

            players_field = run.get("players")
            if not players_field: continue
            players_list = players_field.get("data", []) if isinstance(players_field, dict) else players_field
            if len(players_list) != 1: continue
            
            p = players_list[0]
            if not isinstance(p, dict) or "names" not in p: continue
            name = p["names"].get("international")
            if not name: continue
            
            avatar = p.get("assets", {}).get("image", {}).get("uri", "")
            t = run["times"]["primary_t"]
            
            links = (run.get("videos") or {}).get("links") or []
            video = (links[0].get("uri") if links and isinstance(links[0], dict) else "") or ""
            extra = {"t": t}
            if video: extra["v"] = video
            if run.get("weblink"): extra["w"] = run["weblink"]
            if name not in best or t < best[name][0]:
                best[name] = (t, avatar, extra)
        
        sorted_runs = sorted(best.items(), key=lambda x: x[1][0])
        for place, (name, (t, avatar, extra)) in enumerate(sorted_runs, 1):
            pts = calc_pts(place, category)
            add_points(target, name, avatar, pts, category, place, label, extra)

    print("\n--- Сбор данных ---")
    print("Main Any%...")
    runs = fetch_all_runs(cat_id=MAIN_ANY_CAT)
    process_runs(runs, 'any')
        
    print("DLC Any%...")
    runs = fetch_all_runs(cat_id=DLC_ANY_CAT)
    process_runs(runs, 'dlc_any')
        
    print("Restricted...")
    runs = fetch_all_runs(cat_id=RESTRICTED_CAT)
    process_runs(runs, 'restricted')

    print("Rope%...")
    runs = fetch_all_runs(cat_id=ROPE_CAT)
    process_runs(runs, 'rope')

    print("All Nomes/Statues...")
    runs = fetch_all_runs(cat_id=ALL_NOMES_CAT)
    process_runs(runs, 'all_nomes')

    print("100%...")
    runs = fetch_all_runs(cat_id=HUNDRED_CAT)
    process_runs(runs, 'hundred')

    for lvl in MAIN_LEVELS:
        print(f"Main IL: {lvl['name']}...")
        runs = fetch_all_runs(level_id=lvl['id'])
        process_runs(runs, 'il', lvl['name'])

    for lvl in DLC_LEVELS:
        print(f"DLC IL: {lvl['name']}...")
        runs = fetch_all_runs(level_id=lvl['id'])
        process_runs(runs, 'dlc_il', lvl['name'])

    def pack(n, d):
        return {"name": n, "points": round(d["points"], 1), "avatar": d["avatar"],
                "cats": {k: round(v, 1) for k, v in d["cats"].items()},
                "det": d.get("det", {})}

    result_world = [pack(n, d) for n, d in players.items() if d["points"] > 0]
    result_world.sort(key=lambda x: x["points"], reverse=True)

    with open("world_data.js", "w", encoding="utf-8") as f:
        f.write("window.WORLD_DATA = ")
        json.dump(result_world, f, ensure_ascii=False, indent=2)
        f.write(";")

    result_ru = []
    for n, d in players.items():
        if n.lower() in TARGET_PLAYERS:
            result_ru.append(pack(n, d))
    result_ru.sort(key=lambda x: x["points"], reverse=True)

    with open("ru_data.js", "w", encoding="utf-8") as f:
        f.write("window.RU_DATA = ")
        json.dump(result_ru, f, ensure_ascii=False, indent=2)
        f.write(";")

    result_console = [pack(n, d) for n, d in cplayers.items() if d["points"] > 0]
    result_console.sort(key=lambda x: x["points"], reverse=True)
    with open("console_data.js", "w", encoding="utf-8") as f:
        f.write("window.CONSOLE_DATA = ")
        json.dump(result_console, f, ensure_ascii=False, indent=2)
        f.write(";")
    print(f"Консольных игроков: {len(result_console)}")

    print(f"\n✅ Готово! Мировых игроков: {len(result_world)}. Русских игроков: {len(result_ru)}")

if __name__ == "__main__":
    main()