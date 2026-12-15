import requests
import time
import json
import sys
from datetime import datetime, timezone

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

# Категории, которые обязаны присутствовать в итоговых данных.
# Если хотя бы одна не загрузилась — snapshot не публикуется.
EXPECTED_CATS = ["any", "dlc_any", "restricted", "rope", "nomes", "hundred", "il", "dlc_il"]

# Защита от частично загруженных данных: ниже этого числа игроков — ошибка.
MIN_WORLD_PLAYERS = 100

sess = requests.Session()
sess.headers.update({"User-Agent": "LN1HUB-leaderboard-updater (https://github.com/BGSW-dev/LN1HUB)"})

def fetch_api(endpoint):
    """Загружает endpoint. При любой ошибке после ретраев — RuntimeError.

    Пустой список возвращается только при честном пустом ответе API,
    поэтому сбой сети/API больше не может тихо превратиться в пустую категорию.
    """
    url = f"{API_URL}/{endpoint}"
    backoff = 3
    last_error = "unknown"
    for attempt in range(5):
        try:
            time.sleep(1.2)
            r = sess.get(url, timeout=15)
            if r.status_code == 200:
                return r.json().get("data", [])
            elif r.status_code in (420, 429):
                print(f"  [!] Лимит запросов. Ждем {backoff} сек...")
                last_error = f"rate limit ({r.status_code})"
                time.sleep(backoff)
                backoff *= 2
                continue
            else:
                # Включая 404: для наших фиксированных ID это сломанный конфиг.
                raise RuntimeError(f"speedrun.com API вернул {r.status_code} для {endpoint}")
        except (requests.exceptions.ReadTimeout, requests.exceptions.ConnectionError) as e:
            print(f"  [!] Таймаут/сеть. Ждем {backoff} сек...")
            last_error = str(e)
            time.sleep(backoff)
            backoff *= 2
    raise RuntimeError(f"Не удалось загрузить {endpoint}: {last_error}")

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
        pts = base * 0.5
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

def fetch_examiner_counts():
    """Сколько забегов игры проверил каждый модератор (для достижения «Судья»).

    В объекте run speedrun.com не отдаёт поле examiner, поэтому считаем через
    фильтр runs?examiner=<user>&game=<game>&status=verified. Список кандидатов
    берём из moderators игры — проверять забеги может только модерация.
    Ошибки не роняют снапшот: статистика достижений просто останется нулевой.
    """
    try:
        game = fetch_api(f"games/{GAME_ID}")
        moderators = list((game or {}).get("moderators", {}).keys())
    except RuntimeError as e:
        print(f"  [!] Модераторы не загрузились: {e}")
        return {}

    counts = {}
    for uid in moderators:
        total = 0
        offset = 0
        try:
            for _ in range(50):
                data = fetch_api(f"runs?game={GAME_ID}&examiner={uid}&status=verified&max=200&offset={offset}")
                total += len(data)
                if len(data) < 200:
                    break
                offset += 200
        except RuntimeError as e:
            print(f"  [!] Проверки модератора {uid} не загрузились: {e}")
            continue
        counts[uid] = total
    return counts

def rank_best(best):
    """best: key -> (t, avatar, extra).

    Возвращает [(key, place, t, avatar, extra)] по возрастанию времени.
    Равные времена получают одинаковое место (competition ranking: 1, 2, 2, 4).
    """
    order = sorted(best.items(), key=lambda kv: kv[1][0])
    out = []
    prev_t = None
    place = 0
    for i, (key, val) in enumerate(order, 1):
        if prev_t is None or val[0] != prev_t:
            place = i
        prev_t = val[0]
        out.append((key, place, val[0], val[1], val[2]))
    return out

CAT_KEYS = {"all_nomes": "nomes", "hundred": "hundred"}

def add_points(players, key, name, avatar, pts, category, place=None, label=None, extra=None):
    if not key: return
    if key not in players:
        players[key] = {"sid": key, "name": name, "points": 0.0, "avatar": avatar, "cats": {}}
    d = players[key]
    d["name"] = name
    d["points"] += pts
    ckey = CAT_KEYS.get(category, category)
    d["cats"][ckey] = d["cats"].get(ckey, 0.0) + pts
    det = {"p": place, "pts": round(pts, 1)}
    if label: det["l"] = label
    if extra: det.update(extra)
    d.setdefault("det", {}).setdefault(ckey, []).append(det)
    if not d["avatar"] and avatar:
        d["avatar"] = avatar

import bisect
from datetime import datetime, timezone, timedelta

def build_wr_stats(wr_runs):
    now = datetime.now(timezone.utc)
    cutoff_3y = (now - timedelta(days=3 * 365.25)).isoformat().replace("+00:00", "Z")
    duels = {}
    mario = set()
    ex_wr = set()
    current_wr = {}
    wr_3y = set()

    for entries in wr_runs.values():
        entries.sort(key=lambda e: e[0])
        holder = None
        holder_ts = None
        wr_t = float("inf")
        for ts, t, sid in entries:
            if t < wr_t - 1e-6:
                if holder is not None and sid != holder:
                    d = duels.setdefault(sid, {})
                    d[holder] = d.get(holder, 0) + 1
                    if 0 < wr_t - t <= 0.0101:
                        mario.add(sid)
                    ex_wr.add(holder)
                holder = sid
                holder_ts = ts
                wr_t = t
        if holder is not None:
            current_wr[holder] = current_wr.get(holder, 0) + 1
            if holder_ts and holder_ts < cutoff_3y:
                wr_3y.add(holder)

    return duels, mario, ex_wr, current_wr, wr_3y

def build_history(raw, wr_runs):
    wr_timeline = {}
    for hkey, entries in wr_runs.items():
        entries.sort(key=lambda e: e[0])
        ts_list = []
        best_list = []
        cur = float("inf")
        for ts, t, _sid in entries:
            if t < cur: cur = t
            ts_list.append(ts)
            best_list.append(cur)
        wr_timeline[hkey] = (ts_list, best_list)

    out = {}
    for sid, cats in raw.items():
        player_h = {}
        for hkey, entries in cats.items():
            entries.sort(key=lambda e: e[0])
            best_t = float("inf")
            chain = []
            ts_list, best_list = wr_timeline.get(hkey, ([], []))
            for ts, t, rid in entries:
                if t < best_t:
                    best_t = t
                    pt = {"d": ts[:10], "t": round(t, 3)}
                    if rid: pt["r"] = rid
                    idx = bisect.bisect_right(ts_list, ts) - 1
                    if idx >= 0 and t <= best_list[idx] + 1e-6:
                        pt["wr"] = 1
                    chain.append(pt)
            if chain:
                player_h[hkey] = chain
        if player_h:
            out[sid] = player_h
    return out

def process_runs(runs, category, players, cplayers, label=None, history=None, wr_runs=None, counts=None, seen=None, extra_stats=None):
    _process(runs, category, players, False, label, history, wr_runs, counts, seen, extra_stats)
    _process(runs, category, cplayers, True, label)

def _process(runs, category, target, console, label=None, history=None, wr_runs=None, counts=None, seen=None, extra_stats=None):
    best = {}
    names = {}
    ckey = CAT_KEYS.get(category, category)
    hkey = f"{ckey}:{label}" if label else ckey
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

        # Идентификатор игрока — стабильный speedrun.com user id,
        # ник (он может меняться) используется только для отображения.
        key = p.get("id") or name.lower()
        names[key] = name

        avatar = p.get("assets", {}).get("image", {}).get("uri", "")
        t = run["times"]["primary_t"]

        # Статистика профиля: сколько забегов игрока приходится на каждую
        # категорию. Считаем именно забеги (не PB), с теми же фильтрами, что и
        # остальная статистика (verified + нужная платформа). Повторы одного и
        # того же забега (пагинация, пересечения выборок) отбрасываем по run id.
        if counts is not None:
            rid = run.get("id")
            dedupe = (key, rid) if rid else (
                key, run.get("weblink") or "", run.get("submitted") or run.get("date") or "", round(float(t), 3))
            if dedupe not in seen:
                seen.add(dedupe)
                cat_counts = counts.setdefault(key, {})
                cat_counts[hkey] = cat_counts.get(hkey, 0) + 1
                if extra_stats is not None:
                    day = run.get("date")
                    if day:
                        days = extra_stats["day_counts"].setdefault(key, {})
                        days[day] = days.get(day, 0) + 1
                    if hkey == "il:The Kitchen" and float(t) < 420:
                        extra_stats["kitchen7"][key] = extra_stats["kitchen7"].get(key, 0) + 1

        links = (run.get("videos") or {}).get("links") or []
        video = (links[0].get("uri") if links and isinstance(links[0], dict) else "") or ""
        extra = {"t": t}
        if video: extra["v"] = video
        if run.get("weblink"): extra["w"] = run["weblink"]
        if key not in best or t < best[key][0]:
            best[key] = (t, avatar, extra)
        if history is not None:
            ts = run.get("submitted") or run.get("date")
            if ts:
                sort_ts = ts if "T" in ts else ts + "T00:00:00Z"
                history.setdefault(key, {}).setdefault(hkey, []).append((sort_ts, float(t), run.get("id") or ""))
                if wr_runs is not None:
                    wr_runs.setdefault(hkey, []).append((sort_ts, float(t), key))

    for key, place, t, avatar, extra in rank_best(best):
        pts = calc_pts(place, category)
        add_points(target, key, names[key], avatar, pts, category, place, label, extra)

def pack(d):
    out = {"name": d["name"], "points": round(d["points"], 1), "avatar": d["avatar"],
           "cats": {k: round(v, 1) for k, v in d["cats"].items()},
           "det": d.get("det", {})}
    if d.get("sid"):
        out["sid"] = d["sid"]
    return out

def write_js(path, assignments):
    with open(path, "w", encoding="utf-8") as f:
        for var, value in assignments:
            f.write(f"window.{var} = ")
            json.dump(value, f, ensure_ascii=False, indent=2)
            f.write(";\n")

def main():
    print("Загрузка данных с speedrun.com...")
    players = {}
    cplayers = {}
    raw_history = {}
    raw_wr_runs = {}
    raw_counts = {}
    raw_extra = {"day_counts": {}, "kitchen7": {}}
    seen_runs = set()

    def process_pc(runs, category, label=None):
        process_runs(runs, category, players, cplayers, label,
                     raw_history, raw_wr_runs, raw_counts, seen_runs, raw_extra)

    print("\n--- Сбор данных ---")
    print("Main Any%...")
    runs = fetch_all_runs(cat_id=MAIN_ANY_CAT)
    process_pc(runs, 'any')

    print("DLC Any%...")
    runs = fetch_all_runs(cat_id=DLC_ANY_CAT)
    process_pc(runs, 'dlc_any')

    print("Restricted...")
    runs = fetch_all_runs(cat_id=RESTRICTED_CAT)
    process_pc(runs, 'restricted')

    print("Rope%...")
    runs = fetch_all_runs(cat_id=ROPE_CAT)
    process_pc(runs, 'rope')

    print("All Nomes/Statues...")
    runs = fetch_all_runs(cat_id=ALL_NOMES_CAT)
    process_pc(runs, 'all_nomes')

    print("100%...")
    runs = fetch_all_runs(cat_id=HUNDRED_CAT)
    process_pc(runs, 'hundred')

    for lvl in MAIN_LEVELS:
        print(f"Main IL: {lvl['name']}...")
        runs = fetch_all_runs(level_id=lvl['id'])
        process_pc(runs, 'il', lvl['name'])

    for lvl in DLC_LEVELS:
        print(f"DLC IL: {lvl['name']}...")
        runs = fetch_all_runs(level_id=lvl['id'])
        process_pc(runs, 'dlc_il', lvl['name'])

    result_world = [pack(d) for d in players.values() if d["points"] > 0]
    result_world.sort(key=lambda x: x["points"], reverse=True)

    result_ru = [pack(d) for d in players.values() if d["name"].lower() in TARGET_PLAYERS]
    result_ru.sort(key=lambda x: x["points"], reverse=True)

    result_console = [pack(d) for d in cplayers.values() if d["points"] > 0]
    result_console.sort(key=lambda x: x["points"], reverse=True)

    # Валидация: лучше упасть и оставить старый snapshot, чем опубликовать битый.
    present = set()
    for d in players.values():
        present.update(d["cats"].keys())
    missing = [c for c in EXPECTED_CATS if c not in present]
    if missing:
        raise RuntimeError(f"В данных нет категорий: {', '.join(missing)} — snapshot не опубликован")
    if len(result_world) < MIN_WORLD_PLAYERS:
        raise RuntimeError(f"Подозрительно мало игроков ({len(result_world)} < {MIN_WORLD_PLAYERS}) — snapshot не опубликован")

    duels, mario, ex_wr, current_wr, wr_3y = build_wr_stats(raw_wr_runs)
    verifier = fetch_examiner_counts()
    all_sids = set(players.keys()) | set(current_wr.keys()) | set(raw_counts.keys()) | set(verifier.keys())
    history_stats = {}
    for sid in all_sids:
        history_stats[sid] = {
            "day5": max(raw_extra["day_counts"].get(sid, {}).values(), default=0),
            "kitchen7": raw_extra["kitchen7"].get(sid, 0),
            "era": current_wr.get(sid, 0),
            "duels": max(duels.get(sid, {}).values(), default=0),
            "mario": sid in mario,
            "exwr": sid in ex_wr,
            "wr3y": sid in wr_3y,
            "verifier": verifier.get(sid, 0),
        }

    meta = {"updated": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")}

    write_js("world_data.js", [("LB_META", meta), ("WORLD_DATA", result_world)])
    write_js("ru_data.js", [("RU_DATA", result_ru)])
    write_js("console_data.js", [("CONSOLE_DATA", result_console)])
    with open("history_data.js", "w", encoding="utf-8") as f:
        f.write("window.HISTORY_DATA = ")
        json.dump(build_history(raw_history, raw_wr_runs), f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\nwindow.HISTORY_COUNTS = ")
        json.dump(raw_counts, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\nwindow.HISTORY_STATS = ")
        json.dump(history_stats, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")

    total_runs = sum(sum(c.values()) for c in raw_counts.values())
    print(f"Забегов в статистике профилей: {total_runs} у {len(raw_counts)} игроков")
    print(f"Достижения: экс-рекордсменов {sum(1 for s in history_stats.values() if s['exwr'])}, "
          f"с 10+ WR одновременно {sum(1 for s in history_stats.values() if s['era'] >= 10)}, "
          f"судей (20+ проверок) {sum(1 for s in history_stats.values() if s['verifier'] >= 20)}")

    print(f"Консольных игроков: {len(result_console)}")
    print(f"\n✅ Готово! Мировых игроков: {len(result_world)}. Русских игроков: {len(result_ru)}")

if __name__ == "__main__":
    try:
        main()
    except RuntimeError as e:
        print(f"\n❌ Ошибка обновления: {e}")
        sys.exit(1)
