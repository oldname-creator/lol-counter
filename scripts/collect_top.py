#!/usr/bin/env python3
"""
BANPICK - KR 솔랭 탑 라인 자동 수집 & 집계기 (scripts/collect_top.py v1.5.1)
- 카운터 기준표 100% 고정: 매 실행마다 불변 기준표(data/base_counters_top.json)의 hard/counter를 그대로 직반영 (API 자동 승격·강등 완전 제거)
- 방식 A (소표본 1:1 오염 차단): Riot API는 65종 전체 티어표(승률·픽률·밴률·표본 판수) 갱신과 40판+ 이상 구도 운영자 로그([검수 참고]) 출력에만 사용
  · 기존 data_top.js에 오염된 API 1:1 소표본 수치(wr/delta2/games/patches/plates/soloKill) 자동 정화
  · 수동 1줄 팁·라인전 지표(tip/gd15/archetype/firstTower/csAdv) 및 data_top.js 하단 바인딩 코드(bindAndValidateTopData) 100% 보존
- KR 솔랭 시드 비율 정상화(에메랄드 60% : 다이아 30% : 마스터 10%) + 유저당 10판 제한 + UTC 시각 회전 시드(같은 날 수동 연속 실행 중복 방지)
"""

import argparse
import collections
import datetime
import json
import os
import re
import time
import urllib.error
import urllib.parse
import urllib.request


# ==============================================================================
# 1. 기본 설정 및 상수
# ==============================================================================
PLATFORM_HOST = "https://kr.api.riotgames.com"
REGIONAL_HOST = "https://asia.api.riotgames.com"
DDRAGON_VERSIONS_URL = "https://ddragon.leagueoflegends.com/api/versions.json"

DEFAULT_DATA_JS = "data_top.js"
DEFAULT_INDEX_HTML = "index.html"
DEFAULT_HISTORY_JSON = "data/raw_top_history.json"
DEFAULT_BASE_COUNTERS_JSON = "data/base_counters_top.json"

MAX_STORED_PATCHES = 4
MAX_SEEN_IDS_PER_PATCH = 40000

MIN_CHAMP_GAMES_FOR_STATS = 15        # 챔피언 전체 승률/픽률/밴률 반영 최소 판수

# v1.5.0 운영자 검수 참고 로그 전용 기준 (사이트 data_top.js에는 자동 반영하지 않음)
AUDIT_MIN_MATCHUP_GAMES = 40          # 40판 이상 누적된 1:1 매치업만 검수 참고 대상
AUDIT_REVERSAL_OPP_ADV = -4.0         # 기준표 카운터인데 상대 우세도(-delta2)가 -4.0%p 이하(역전 의심)
AUDIT_EMERGING_OPP_ADV = 6.0          # 미등록 구도인데 상대 우세도(-delta2)가 +6.0%p 이상(신규 후보 의심)
AUDIT_MAX_ALERTS = 15                 # Actions 로그 최대 출력 건수


# ==============================================================================
# 2. Riot API 클라이언트 (레이트 리밋 보호 · 429/5xx 재시도)
# ==============================================================================
class RiotAPIClient:
    def __init__(self, api_key: str = ""):
        self.api_key = (api_key or "").strip()
        self.req_1s = collections.deque()
        self.req_2m = collections.deque()
        self.total_requests = 0

    def _throttle(self):
        # Riot Personal / Development Key 보호: 1초 18회, 2분 95회 안전선
        while True:
            now = time.monotonic()
            while self.req_1s and (now - self.req_1s[0]) >= 1.05:
                self.req_1s.popleft()
            while self.req_2m and (now - self.req_2m[0]) >= 121.0:
                self.req_2m.popleft()

            wait_s = 0.0
            if len(self.req_1s) >= 18:
                wait_s = max(wait_s, 1.08 - (now - self.req_1s[0]))
            if len(self.req_2m) >= 95:
                wait_s = max(wait_s, 121.5 - (now - self.req_2m[0]))

            if wait_s <= 0:
                break

            if wait_s >= 5.0:
                print(f"[레이트 리밋 대기] 라이엇 2분 호출 한도 보호를 위해 약 {int(round(wait_s))}초 대기 중...", flush=True)
            time.sleep(min(wait_s, 5.0))

        ts = time.monotonic()
        self.req_1s.append(ts)
        self.req_2m.append(ts)

    def get_json(self, url: str, use_api_key: bool = True, max_retries: int = 3):
        headers = {"User-Agent": "BANPICK-TopCollector/1.5.1"}
        if use_api_key:
            if not self.api_key:
                raise RuntimeError("RIOT_API_KEY가 비어 있습니다. GitHub Secrets 또는 --api-key 인자를 확인하세요.")
            headers["X-Riot-Token"] = self.api_key

        for attempt in range(1, max_retries + 1):
            if use_api_key:
                self._throttle()
            self.total_requests += 1
            req = urllib.request.Request(url, headers=headers)
            try:
                with urllib.request.urlopen(req, timeout=15) as resp:
                    raw = resp.read().decode("utf-8")
                    return json.loads(raw)
            except urllib.error.HTTPError as e:
                code = e.code
                if code in (401, 403):
                    raise RuntimeError(
                        f"라이엇 API 인증 실패 (HTTP {code}). 24시간 Development Key가 만료되었거나 잘못된 키인지 확인해 주세요."
                    ) from e
                if code == 429:
                    retry_after = float(e.headers.get("Retry-After") or 5.0)
                    print(f"[HTTP 429] 속도 제한 도달 — {retry_after:.1f}초 후 재시도 ({attempt}/{max_retries})", flush=True)
                    time.sleep(retry_after + 0.5)
                    continue
                if code == 404:
                    return None
                if 500 <= code < 600 and attempt < max_retries:
                    time.sleep(2.0 * attempt)
                    continue
                print(f"[HTTP {code}] 요청 실패 ({url})", flush=True)
                return None
            except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as e:
                if attempt < max_retries:
                    time.sleep(2.0 * attempt)
                    continue
                print(f"[네트워크 오류] {e} ({url})", flush=True)
                return None
        return None


# ==============================================================================
# 3. data_top.js / base_counters_top.json 파싱 & 챔피언 키 매핑
# ==============================================================================
def load_existing_data_js(path: str):
    if not os.path.exists(path):
        raise FileNotFoundError(f"{path} 파일을 찾을 수 없습니다.")
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()

    m_meta = re.search(r"meta:\s*(\{.*?\}),\s*externalChampions:", content, re.S)
    m_ext = re.search(r"externalChampions:\s*(\{.*?\}),\s*champions:", content, re.S)
    m_champs = re.search(r"champions:\s*(\{.*\})\s*\n\};", content, re.S)
    if not (m_meta and m_ext and m_champs):
        raise ValueError(f"{path} 구조 파싱 실패: meta / externalChampions / champions 블록을 확인하세요.")

    meta = json.loads(m_meta.group(1))
    external_champions = json.loads(m_ext.group(1))
    champions = json.loads(m_champs.group(1))
    return meta, external_champions, champions


def load_base_counters(path: str, fallback_champions: dict = None):
    """
    불변 수동 기준표(data/base_counters_top.json) 로드.
    파일이 없으면 기존 champions의 hard/counter를 폴백으로 사용.
    """
    if path and os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            raw = json.load(f)
        champs_map = raw.get("champions") if isinstance(raw, dict) and "champions" in raw else raw
        if isinstance(champs_map, dict) and champs_map:
            cleaned = {}
            for k, v in champs_map.items():
                if isinstance(v, dict):
                    cleaned[k] = {
                        "hard": list(v.get("hard") or []),
                        "counter": list(v.get("counter") or []),
                    }
            return cleaned, True

    fallback = {}
    if isinstance(fallback_champions, dict):
        for k, v in fallback_champions.items():
            fallback[k] = {
                "hard": list(v.get("hard") or []),
                "counter": list(v.get("counter") or []),
            }
    return fallback, False


def build_champion_key_maps(champions: dict, external_champions: dict, ddragon_ver: str, client: RiotAPIClient):
    """DDragon champion.json을 활용해 숫자 키(championId) 및 영문 ID → 한글 챔피언명 매핑"""
    en_to_ko = {}
    for ko_name, c_data in champions.items():
        cid = str(c_data.get("id") or "").strip()
        if cid:
            en_to_ko[cid.lower()] = ko_name
    for ko_name, e_data in external_champions.items():
        cid = str(e_data.get("id") or "").strip()
        if cid:
            en_to_ko[cid.lower()] = ko_name

    # DDragon 예외 별칭 방어 (MonkeyKing 등)
    if "오공" in champions:
        en_to_ko["monkeyking"] = "오공"
        en_to_ko["wukong"] = "오공"

    num_to_ko = {}
    dd_url = f"https://ddragon.leagueoflegends.com/cdn/{ddragon_ver}/data/en_US/champion.json"
    dd_data = client.get_json(dd_url, use_api_key=False)
    if isinstance(dd_data, dict) and isinstance(dd_data.get("data"), dict):
        for champ_id_str, info in dd_data["data"].items():
            ko = en_to_ko.get(champ_id_str.lower())
            if ko and info.get("key") is not None:
                try:
                    num_to_ko[int(info["key"])] = ko
                except ValueError:
                    pass
    return num_to_ko, en_to_ko


# ==============================================================================
# 4. KR 솔랭 시드 유저(60:30:10 비율 · 시각 회전) & Top 맞대결 수집기
# ==============================================================================
def pick_active_puuids(entries, limit: int):
    """휴면(inactive) 계정을 제외하고 시즌 판수가 많은 현역 유저 순으로 PUUID 추출"""
    if not isinstance(entries, list):
        return []
    active = []
    for ent in entries:
        p = ent.get("puuid")
        if not p or ent.get("inactive"):
            continue
        total_games = int(ent.get("wins") or 0) + int(ent.get("losses") or 0)
        hot = 1 if ent.get("hotStreak") else 0
        active.append((hot, total_games, p))
    active.sort(reverse=True)
    return [p for _, _, p in active[:limit]]


def mix_weighted_puuids(em_list, di_list, ma_list, target_puuids: int):
    """
    에메랄드 60% : 다이아몬드 30% : 마스터 10% (6:3:1) 가중 라운드로빈 혼합
- 마스터+ 과대표집 및 천상계 원챔 장인 편향 차단
    """
    pattern = ("EM", "EM", "EM", "EM", "EM", "EM", "DI", "DI", "DI", "MA")
    pools = {
        "EM": collections.deque(em_list),
        "DI": collections.deque(di_list),
        "MA": collections.deque(ma_list),
    }
    puuids = []
    seen = set()

    while len(puuids) < target_puuids and any(pools.values()):
        progressed = False
        for tier_key in pattern:
            q = pools[tier_key]
            while q:
                p = q.popleft()
                if p not in seen:
                    seen.add(p)
                    puuids.append(p)
                    progressed = True
                    break
            if len(puuids) >= target_puuids:
                return puuids
        if not progressed:
            break
    return puuids


def compute_seed_params(run_seed: int = None):
    """
    UTC 분 단위 회전 시드로 디비전·페이지·마스터 오프셋 산출
- 같은 날 수동 연속 실행 시에도 매번 새로운 120명 구간을 조회
    """
    if run_seed is None:
        run_seed = int(time.time() // 60)
    divs = ("I", "II", "III", "IV")
    em_div_a = divs[run_seed % 4]
    em_div_b = divs[(run_seed + 2) % 4]
    di_div = divs[(run_seed + 1) % 4]
    em_page = ((run_seed // 4) % 5) + 1
    di_page = ((run_seed // 4) % 4) + 1
    return {
        "run_seed": run_seed,
        "em_div_a": em_div_a,
        "em_div_b": em_div_b,
        "di_div": di_div,
        "em_page": em_page,
        "di_page": di_page,
    }


def fetch_seed_puuids(client: RiotAPIClient, target_puuids: int = 120, run_seed: int = None):
    """
    KR 서버 에메랄드+ 현역 솔랭 유저 PUUID 수집 (에메 60% : 다이아 30% : 마스터 10%)
- 시각 회전 시드 적용 + 페이지 빈 응답 시 page=1 자동 폴백
    """
    sp = compute_seed_params(run_seed)
    em_div_a = sp["em_div_a"]
    em_div_b = sp["em_div_b"]
    di_div = sp["di_div"]
    em_page = sp["em_page"]
    di_page = sp["di_page"]

    em_target = max(20, int(round(target_puuids * 0.65)))
    di_target = max(12, int(round(target_puuids * 0.35)))
    ma_target = max(6, int(round(target_puuids * 0.15)))

    # 1) 에메랄드 현역 (60% 주력 구간 — 2개 디비전 분산 수집)
    em_a = client.get_json(
        f"{PLATFORM_HOST}/lol/league/v4/entries/RANKED_SOLO_5x5/EMERALD/{em_div_a}?page={em_page}",
        use_api_key=True,
    )
    if not em_a and em_page > 1:
        em_a = client.get_json(
            f"{PLATFORM_HOST}/lol/league/v4/entries/RANKED_SOLO_5x5/EMERALD/{em_div_a}?page=1",
            use_api_key=True,
        )
    em_b = client.get_json(
        f"{PLATFORM_HOST}/lol/league/v4/entries/RANKED_SOLO_5x5/EMERALD/{em_div_b}?page={em_page}",
        use_api_key=True,
    )
    if not em_b and em_page > 1:
        em_b = client.get_json(
            f"{PLATFORM_HOST}/lol/league/v4/entries/RANKED_SOLO_5x5/EMERALD/{em_div_b}?page=1",
            use_api_key=True,
        )
    em_pool = pick_active_puuids((em_a or []) + (em_b or []), em_target)

    # 2) 다이아몬드 현역 (30%)
    di_entries = client.get_json(
        f"{PLATFORM_HOST}/lol/league/v4/entries/RANKED_SOLO_5x5/DIAMOND/{di_div}?page={di_page}",
        use_api_key=True,
    )
    if not di_entries and di_page > 1:
        di_entries = client.get_json(
            f"{PLATFORM_HOST}/lol/league/v4/entries/RANKED_SOLO_5x5/DIAMOND/{di_div}?page=1",
            use_api_key=True,
        )
    di_pool = pick_active_puuids(di_entries, di_target)

    # 3) 마스터 현역 (10%)
    ma_pool = []
    master_data = client.get_json(
        f"{PLATFORM_HOST}/lol/league/v4/masterleagues/by-queue/RANKED_SOLO_5x5",
        use_api_key=True,
    )
    if isinstance(master_data, dict):
        m_entries = master_data.get("entries", [])
        offset = (sp["run_seed"] * 37) % max(1, len(m_entries))
        rotated_m = m_entries[offset:] + m_entries[:offset]
        ma_pool = pick_active_puuids(rotated_m[:250], ma_target)

    return mix_weighted_puuids(em_pool, di_pool, ma_pool, target_puuids), sp


def extract_top_match_record(match_json: dict, num_to_ko: dict, en_to_ko: dict):
    """
    Match-V5 응답에서 유효한 15분 이상 솔랭(420) 탑 1:1 맞대결 및 밴 데이터 추출
    (소환사명·PUUID 등 개인 식별자는 일절 저장하지 않음)
    """
    if not isinstance(match_json, dict):
        return None
    meta = match_json.get("metadata") or {}
    info = match_json.get("info") or {}

    match_id = meta.get("matchId")
    if not match_id or info.get("queueId") != 420:
        return None
    # 15분 미만 조기 항복/다시하기 제외
    if (info.get("gameDuration") or 0) < 900:
        return None

    gv = str(info.get("gameVersion") or "")
    parts = gv.split(".")
    patch = f"{parts[0]}.{parts[1]}" if len(parts) >= 2 else "unknown"

    top_by_team = {100: [], 200: []}
    for p in (info.get("participants") or []):
        pos = (p.get("teamPosition") or p.get("individualPosition") or "").upper()
        if pos != "TOP":
            continue
        team_id = p.get("teamId")
        if team_id not in top_by_team:
            continue
        c_name_en = str(p.get("championName") or "").lower()
        c_id_num = p.get("championId")
        ko_name = en_to_ko.get(c_name_en) or (num_to_ko.get(int(c_id_num)) if c_id_num is not None else None)
        if not ko_name:
            continue

        challenges = p.get("challenges") or {}
        top_by_team[team_id].append({
            "champ": ko_name,
            "win": bool(p.get("win")),
            "soloKills": challenges.get("soloKills"),
            "turretPlates": challenges.get("turretPlatesTaken"),
            "goldEarned": p.get("goldEarned"),
            "cs": (p.get("totalMinionsKilled") or 0) + (p.get("neutralMinionsKilled") or 0),
        })

    # 양 팀 모두 정확히 1명의 TOP 라이너가 매칭된 정상 경기만 채택
    if len(top_by_team[100]) != 1 or len(top_by_team[200]) != 1:
        return None

    banned_champs = []
    for team in (info.get("teams") or []):
        for b in (team.get("bans") or []):
            cid = b.get("championId")
            if cid and int(cid) > 0:
                b_ko = num_to_ko.get(int(cid))
                if b_ko:
                    banned_champs.append(b_ko)

    return {
        "matchId": match_id,
        "patch": patch,
        "blue": top_by_team[100][0],
        "red": top_by_team[200][0],
        "bans": banned_champs,
    }


# ==============================================================================
# 5. 히스토리 누적 & 방식 A 집계 (티어표 자동 갱신 + 카운터 기준표 100% 잠금)
# ==============================================================================
def patch_sort_key(patch_str: str):
    nums = [int(x) for x in re.findall(r"\d+", str(patch_str))]
    return tuple(nums) if nums else (0, 0)


def load_history(path: str):
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            data = json.load(f)
            if isinstance(data, dict) and "patches" in data:
                return data
    return {"schemaVersion": "1.0", "patches": {}}


def save_history(path: str, history: dict):
    patches = history.get("patches", {})
    sorted_p = sorted(patches.keys(), key=patch_sort_key, reverse=True)
    for old_p in sorted_p[MAX_STORED_PATCHES:]:
        del patches[old_p]

    for p_data in patches.values():
        seen = p_data.get("seenMatchIds", [])
        if len(seen) > MAX_SEEN_IDS_PER_PATCH:
            p_data["seenMatchIds"] = seen[-MAX_SEEN_IDS_PER_PATCH:]

    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(history, f, ensure_ascii=False, indent=2)


def ingest_match_into_history(history: dict, rec: dict):
    patch = rec["patch"]
    patches = history.setdefault("patches", {})
    p_bucket = patches.setdefault(patch, {
        "totalMatches": 0,
        "seenMatchIds": [],
        "champs": {}
    })

    seen_set = set(p_bucket["seenMatchIds"])
    if rec["matchId"] in seen_set:
        return False

    p_bucket["seenMatchIds"].append(rec["matchId"])
    p_bucket["totalMatches"] += 1

    champs_bucket = p_bucket["champs"]

    def ensure_champ(c_name):
        return champs_bucket.setdefault(c_name, {"games": 0, "wins": 0, "bans": 0, "vs": {}})

    for b_name in rec.get("bans", []):
        c_obj = ensure_champ(b_name)
        c_obj["bans"] += 1

    blue = rec["blue"]
    red = rec["red"]

    for me, opp in ((blue, red), (red, blue)):
        c_obj = ensure_champ(me["champ"])
        c_obj["games"] += 1
        if me["win"]:
            c_obj["wins"] += 1

        vs_obj = c_obj["vs"].setdefault(opp["champ"], {
            "games": 0,
            "wins": 0,
            "skDiffSum": 0.0,
            "skGames": 0,
            "plDiffSum": 0.0,
            "plGames": 0,
        })
        vs_obj["games"] += 1
        if me["win"]:
            vs_obj["wins"] += 1

        if me.get("soloKills") is not None and opp.get("soloKills") is not None:
            vs_obj["skDiffSum"] = float(vs_obj.get("skDiffSum", 0.0)) + (float(me["soloKills"]) - float(opp["soloKills"]))
            vs_obj["skGames"] = int(vs_obj.get("skGames", 0)) + 1
        if me.get("turretPlates") is not None and opp.get("turretPlates") is not None:
            vs_obj["plDiffSum"] = float(vs_obj.get("plDiffSum", 0.0)) + (float(me["turretPlates"]) - float(opp["turretPlates"]))
            vs_obj["plGames"] = int(vs_obj.get("plGames", 0)) + 1

    return True


def sanitize_matchup_stats_option_a(existing_ms: dict, locked_counter_set: set):
    """
    방식 A 1:1 매치업 정화기:
- 과거 수집기(v1.0~v1.4.1)가 써넣은 API 소표본 수치(games/patches/delta2/wr/plates/soloKill)를 제거
- 수동 필드(tip, gd15, archetype, firstTower, csAdv)가 전혀 없는 API 전용 항목은 완전 삭제
- 수동 필드가 있는 항목은 수동 값만 보존하되, 고정 카운터에 manual gd15만 남아 engine.js에서
      lane_trap(비공식 카운터)으로 오분류되는 함정을 원천 방지
    반환: (cleaned_dict, purged_api_entries_count)
    """
    cleaned = {}
    purged_count = 0
    manual_keys = ("tip", "gd15", "archetype", "firstTower", "csAdv")

    for opp, entry in (existing_ms or {}).items():
        if not isinstance(entry, dict):
            continue

        was_api_written = (
            entry.get("games") is not None
            or entry.get("patches") is not None
            or entry.get("delta2") is not None
        )

        if not was_api_written:
            # 순수 수동 항목은 원형 그대로 보존
            cleaned[opp] = dict(entry)
            continue

        purged_count += 1
        has_manual = any(entry.get(k) not in (None, "") for k in manual_keys)
        if not has_manual:
            # 순수 API 소표본 항목은 삭제
            continue

        new_entry = {
            "wr": None,
            "delta2": None,
            "gd15": entry.get("gd15"),
            "games": None,
            "patches": None,
            "tip": entry.get("tip"),
            "firstTower": entry.get("firstTower"),
            "plates": None,
            "soloKill": None,
            "csAdv": entry.get("csAdv"),
            "archetype": entry.get("archetype"),
        }

        # engine.js 2축 판정 보호: 공식 고정 카운터인데 wr가 None이고 gd15만 남으면 lane_trap으로 잘릴 수 있으므로 archetype 명시
        if opp in locked_counter_set and new_entry["gd15"] is not None:
            if not new_entry["archetype"] or new_entry["archetype"] == "lane_trap":
                new_entry["archetype"] = "lane_dominate" if float(new_entry["gd15"]) < 0 else "late_turnaround"

        cleaned[opp] = new_entry

    return cleaned, purged_count


def aggregate_and_merge(
    meta: dict,
    external_champions: dict,
    champions: dict,
    history: dict,
    current_patch: str,
    base_counters: dict = None,
    min_champ_games: int = MIN_CHAMP_GAMES_FOR_STATS,
    audit_min_games: int = AUDIT_MIN_MATCHUP_GAMES,
):
    """
    v1.5.0 방식 A 집계기:
    1) 전체 티어표(stats): 최신 패치 단독(표본 < 500판 시 직전 패치 30% 혼합)으로 65종 승률·픽률·밴률 자동 갱신
    2) 카운터 목록(hard/counter): 불변 기준표(base_counters_top.json) 100% 직반영 (자동 승격·강등 없음)
    3) 1:1 matchupStats: API 소표본 덮어쓰기 차단 및 기존 오염 수치 정화 (수동 팁·gd15 100% 보존)
    4) 운영자 검수 참고 로그: 40판 이상 누적됐으나 기준표와 반대로 흐르는 구도를 읽기 전용 리포트로 산출
    """
    if base_counters is None:
        base_counters, _ = load_base_counters("", fallback_champions=champions)

    valid_targets = set(champions.keys()) | set(external_champions.keys())

    # 0) 카운터 목록을 불변 기준표로 100% 고정 (히스토리가 비어 있어도 항상 기준표 정합성 보장)
    locked_hard_map = {}
    locked_soft_map = {}
    purged_api_matchups = 0

    for c_name, c_data in champions.items():
        base_entry = base_counters.get(c_name) or {}
        b_hard = []
        seen_c = {c_name}
        for opp in (base_entry.get("hard") or []):
            if opp in valid_targets and opp not in seen_c:
                b_hard.append(opp)
                seen_c.add(opp)
        b_soft = []
        for opp in (base_entry.get("counter") or []):
            if opp in valid_targets and opp not in seen_c:
                b_soft.append(opp)
                seen_c.add(opp)

        c_data["hard"] = b_hard
        c_data["counter"] = b_soft
        locked_hard_map[c_name] = set(b_hard)
        locked_soft_map[c_name] = set(b_soft)

    # 최종 방어: 폴백 모드나 기준표 오타로 A↔B 상호 모순이 섞였더라도 0건 보장
    champ_names_list = sorted(champions.keys())
    for i, a in enumerate(champ_names_list):
        ca = champions[a]
        for b in champ_names_list[i + 1:]:
            cb = champions[b]
            a_has_b = (b in locked_hard_map[a]) or (b in locked_soft_map[a])
            b_has_a = (a in locked_hard_map[b]) or (a in locked_soft_map[b])
            if not (a_has_b and b_has_a):
                continue
            prio_b_over_a = 2 if b in locked_hard_map[a] else 1
            prio_a_over_b = 2 if a in locked_hard_map[b] else 1
            if prio_b_over_a >= prio_a_over_b:
                cb["hard"] = [x for x in cb["hard"] if x != a]
                cb["counter"] = [x for x in cb["counter"] if x != a]
                locked_hard_map[b].discard(a)
                locked_soft_map[b].discard(a)
            else:
                ca["hard"] = [x for x in ca["hard"] if x != b]
                ca["counter"] = [x for x in ca["counter"] if x != b]
                locked_hard_map[a].discard(b)
                locked_soft_map[a].discard(b)

    for c_name, c_data in champions.items():
        cleaned_ms, p_cnt = sanitize_matchup_stats_option_a(
            c_data.get("matchupStats") or {},
            locked_hard_map[c_name] | locked_soft_map[c_name],
        )
        c_data["matchupStats"] = cleaned_ms
        purged_api_matchups += p_cnt

    patches = history.get("patches", {})
    if not patches:
        return meta, champions, {
            "activePatch": meta.get("patch", current_patch),
            "totalPatchMatches": 0,
            "updatedChamps": 0,
            "purgedApiMatchups": purged_api_matchups,
            "auditAlerts": [],
        }

    sorted_patches = sorted(patches.keys(), key=patch_sort_key, reverse=True)
    active_patch = current_patch if current_patch in patches else sorted_patches[0]
    window_patches = sorted_patches[:3]

    # 1) 최신 패치 65종 전체 승률·픽률·밴률 계산
    cur_bucket = patches[active_patch]
    cur_total_matches = max(1, cur_bucket.get("totalMatches", 0))
    cur_champs = cur_bucket.get("champs", {})

    prev_patch = window_patches[1] if len(window_patches) > 1 else None
    blend_prev = (cur_total_matches < 500) and (prev_patch is not None)
    prev_bucket = patches.get(prev_patch, {}) if blend_prev else {}
    prev_total_matches = max(1, prev_bucket.get("totalMatches", 0)) if blend_prev else 1
    prev_champs = prev_bucket.get("champs", {}) if blend_prev else {}

    champ_wr_map = {}
    all_games_sum = 0.0
    all_wins_sum = 0.0

    for c_name, c_data in champions.items():
        c_cur = cur_champs.get(c_name, {"games": 0, "wins": 0, "bans": 0})
        g_cur = c_cur.get("games", 0)
        w_cur = c_cur.get("wins", 0)
        b_cur = c_cur.get("bans", 0)

        if blend_prev and not (c_data.get("patchFlag") or {}).get("resetHistory"):
            c_prev = prev_champs.get(c_name, {"games": 0, "wins": 0, "bans": 0})
            eff_games = g_cur * 0.7 + c_prev.get("games", 0) * 0.3
            eff_wins = w_cur * 0.7 + c_prev.get("wins", 0) * 0.3
            eff_bans = b_cur * 0.7 + c_prev.get("bans", 0) * 0.3
            eff_matches = cur_total_matches * 0.7 + prev_total_matches * 0.3
        else:
            eff_games = float(g_cur)
            eff_wins = float(w_cur)
            eff_bans = float(b_cur)
            eff_matches = float(cur_total_matches)

        all_games_sum += eff_games
        all_wins_sum += eff_wins

        if eff_games >= min_champ_games:
            wr = round((eff_wins / eff_games) * 100.0, 2)
            pr = round((eff_games / max(1.0, eff_matches)) * 100.0, 2)
            br = round((eff_bans / max(1.0, eff_matches)) * 100.0, 2)
            c_data["stats"] = {
                "wr": wr,
                "pr": pr,
                "br": br,
                "games": int(round(eff_games)),
            }
            champ_wr_map[c_name] = wr

    avg_wr = round((all_wins_sum / all_games_sum) * 100.0, 2) if all_games_sum > 0 else 50.0

    # 2) 운영자 검수 참고용 40판+ 이상 징후 스캔 (읽기 전용 — data_top.js 일절 미변경)
    c_model = meta.get("counterModel") or {}
    base_weights = c_model.get("defaultPatchWeights") or [0.55, 0.30, 0.15]
    high_sample_th = c_model.get("highSampleThreshold") or 1000
    high_sample_w0 = c_model.get("highSampleCurrentWeight") or 0.80

    audit_alerts = []
    for c_name, c_data in champions.items():
        reset_hist = bool((c_data.get("patchFlag") or {}).get("resetHistory"))
        target_patches = [active_patch] if reset_hist else window_patches

        opponents = set()
        for p_ver in target_patches:
            vs_dict = ((patches.get(p_ver) or {}).get("champs") or {}).get(c_name, {}).get("vs", {})
            opponents.update(vs_dict.keys())

        for opp in opponents:
            if opp not in valid_targets or opp == c_name:
                continue

            cur_vs = ((patches.get(active_patch) or {}).get("champs") or {}).get(c_name, {}).get("vs", {}).get(opp, {})
            cur_g = cur_vs.get("games", 0)
            if len(target_patches) == 1:
                weights = [1.0]
            elif cur_g >= high_sample_th:
                rem = 1.0 - high_sample_w0
                weights = [high_sample_w0, rem * 0.67, rem * 0.33][:len(target_patches)]
            else:
                weights = base_weights[:len(target_patches)]

            w_games = 0.0
            w_wins = 0.0
            raw_sum_games = 0

            for idx, p_ver in enumerate(target_patches):
                vs_rec = ((patches.get(p_ver) or {}).get("champs") or {}).get(c_name, {}).get("vs", {}).get(opp)
                if not vs_rec or vs_rec.get("games", 0) <= 0:
                    continue
                g = vs_rec["games"]
                w = vs_rec["wins"]
                wt = weights[idx]
                w_games += g * wt
                w_wins += w * wt
                raw_sum_games += g

            if raw_sum_games < audit_min_games or w_games <= 0:
                continue

            my_wr = round((w_wins / w_games) * 100.0, 1)
            opp_wr = round(100.0 - my_wr, 1)
            my_base = champ_wr_map.get(c_name, avg_wr)
            opp_base = champ_wr_map.get(opp, avg_wr)
            delta2 = round((my_wr - 50.0) - (my_base - avg_wr) * 0.5 + (opp_base - avg_wr) * 0.5, 2)
            opp_adv = round(-delta2, 2)

            is_hard = opp in locked_hard_map.get(c_name, set())
            is_soft = opp in locked_soft_map.get(c_name, set())
            is_reverse = (c_name in locked_hard_map.get(opp, set())) or (c_name in locked_soft_map.get(opp, set()))

            if (is_hard or is_soft) and opp_adv <= AUDIT_REVERSAL_OPP_ADV:
                audit_alerts.append({
                    "type": "역전 의심",
                    "champ": c_name,
                    "opp": opp,
                    "base": "하드(7:3)" if is_hard else "일반(6:4)",
                    "oppWr": opp_wr,
                    "oppAdv": opp_adv,
                    "games": raw_sum_games,
                })
            elif not is_hard and not is_soft and not is_reverse and opp_adv >= AUDIT_EMERGING_OPP_ADV:
                audit_alerts.append({
                    "type": "신규 후보",
                    "champ": c_name,
                    "opp": opp,
                    "base": "미등록",
                    "oppWr": opp_wr,
                    "oppAdv": opp_adv,
                    "games": raw_sum_games,
                })

    audit_alerts.sort(key=lambda x: (-x["games"], -abs(x["oppAdv"])))

    # 메타 헤더 최신화
    today_str = datetime.date.today().isoformat()
    meta["patch"] = active_patch
    meta["tierAvgWinRate"] = avg_wr
    meta["totalPatchMatches"] = cur_total_matches
    meta["updatedAt"] = today_str
    meta["isCollecting"] = cur_total_matches < 500
    if "counterModel" in meta:
        meta["counterModel"]["patchWindow"] = window_patches

    return meta, champions, {
        "activePatch": active_patch,
        "totalPatchMatches": cur_total_matches,
        "updatedChamps": len(champ_wr_map),
        "purgedApiMatchups": purged_api_matchups,
        "auditAlerts": audit_alerts,
    }


# ==============================================================================
# 6. data_top.js 안전 재작성 & index.html 캐시 꼬리표 동기화
# ==============================================================================
def write_updated_data_js(path: str, meta: dict, external_champions: dict, champions: dict):
    with open(path, "r", encoding="utf-8") as f:
        orig = f.read()

    tail_marker = "\n(function bindAndValidateTopData()"
    idx = orig.find(tail_marker)
    if idx == -1:
        raise ValueError("data_top.js 하단 bindAndValidateTopData 블록을 찾을 수 없습니다.")
    tail_code = orig[idx:]

    patch = meta.get("patch", "26.23")
    ver = meta.get("dataVersion") or meta.get("schemaVersion") or "2.5.0"

    header = f"""/**
 * BANPICK - LoL {patch} 패치 탑 라인 통합 데이터 (data_top.js v{ver})
 * - 총 {len(champions)}종 탑 챔피언 + 목록 외 조커 픽({len(external_champions)}종) 안전 매핑
 * - 스키마 v{ver}: Riot API KR 에메랄드+ 60:30:10 전체 티어표 자동 갱신 + 검증 카운터 기준표 100% 고정 (방식 A)
 */

window.BANPICK_DATA = window.BANPICK_DATA || {{}};

window.BANPICK_DATA.top = {{
  meta: {json.dumps(meta, ensure_ascii=False, indent=2)},
  externalChampions: {json.dumps(external_champions, ensure_ascii=False, indent=2)},
  champions: {json.dumps(champions, ensure_ascii=False, indent=2)}
}};
"""
    with open(path, "w", encoding="utf-8") as f:
        f.write(header + tail_code)


def sync_index_html_cache_tag(index_path: str, data_version: str):
    if not os.path.exists(index_path):
        return
    with open(index_path, "r", encoding="utf-8") as f:
        html = f.read()
    new_html = re.sub(
        r'(<script src="data_top\.js\?v=)[^"]+(")',
        rf'\g<1>{data_version}\2',
        html,
        count=1,
    )
    if new_html != html:
        with open(index_path, "w", encoding="utf-8") as f:
            f.write(new_html)


def print_audit_alerts(alerts: list):
    if not alerts:
        print("[검수 참고] 40판 이상 누적 구도 중 기준표와 크게 어긋나는 이상 징후 없음.")
        return
    print(f"[검수 참고] 40판 이상 누적 이상 징후 {len(alerts)}건 (자동 반영 안 함 · 상위 {min(len(alerts), AUDIT_MAX_ALERTS)}건):")
    for a in alerts[:AUDIT_MAX_ALERTS]:
        print(
            f"  · [{a['type']}] {a['champ']} vs {a['opp']} "
            f"(기준표={a['base']} | 상대 실측승률={a['oppWr']}%, 우세도={a['oppAdv']:+.1f}%p, {a['games']}판)"
        )


# ==============================================================================
# 7. 내장 가상 QA 셀프 테스트 (API 키 없이 전체 파이프라인 무결성 검증)
# ==============================================================================
def run_self_test(data_js_path: str, base_counters_path: str = DEFAULT_BASE_COUNTERS_JSON):
    print("=== [Self-Test] BANPICK 수집기 v1.5.1 (방식 A · 카운터 100% 고정) 가상 QA 시작 ===")
    meta, ext, champs = load_existing_data_js(data_js_path)
    assert len(champs) == 65, f"기대 챔피언 수 65종 불일치: {len(champs)}"

    # 1) 패치 정렬 · 휴면 필터 · 60:30:10 혼합 · 시각 회전 시드 분산 검증
    assert patch_sort_key("26.24") > patch_sort_key("26.23") > patch_sort_key("26.9"), "patch_sort_key 오류"
    mock_entries = [
        {"puuid": "parked", "inactive": True, "wins": 200, "losses": 200},
        {"puuid": "low_act", "inactive": False, "wins": 10, "losses": 10},
        {"puuid": "high_act", "inactive": False, "wins": 120, "losses": 110},
    ]
    assert pick_active_puuids(mock_entries, 5) == ["high_act", "low_act"], "pick_active_puuids 오류"

    mixed = mix_weighted_puuids(
        [f"EM_{i}" for i in range(80)],
        [f"DI_{i}" for i in range(40)],
        [f"MA_{i}" for i in range(20)],
        100,
    )
    assert len(mixed) == 100
    assert sum(1 for x in mixed if x.startswith("EM_")) == 60
    assert sum(1 for x in mixed if x.startswith("DI_")) == 30
    assert sum(1 for x in mixed if x.startswith("MA_")) == 10

    sp1 = compute_seed_params(run_seed=100)
    sp2 = compute_seed_params(run_seed=101)
    assert sp1["em_div_a"] != sp2["em_div_a"] or sp1["di_div"] != sp2["di_div"], "연속 실행 시드 분산 실패"

    # 2) 실제 base_counters_top.json 정합성 검증 (특정 구도 하드코딩 없이 65종/유효참조/상호모순 0건만 검증)
    base_map, loaded_from_file = load_base_counters(base_counters_path, fallback_champions=champs)
    if loaded_from_file:
        assert len(base_map) == 65, f"base_counters_top.json 65종 불일치: {len(base_map)}"
        valid_names = set(champs.keys()) | set(ext.keys())
        for cname, entry in base_map.items():
            assert cname in champs, f"기준표에 미등록 챔피언 키 존재: {cname}"
            h_list = entry["hard"]
            s_list = entry["counter"]
            assert cname not in h_list and cname not in s_list, f"기준표 자기 참조 발견: {cname}"
            assert len(h_list) == len(set(h_list)) and len(s_list) == len(set(s_list)), f"기준표 중복 발견: {cname}"
            assert not (set(h_list) & set(s_list)), f"기준표 hard/counter 중복 발견: {cname}"
            for opp in h_list + s_list:
                assert opp in valid_names, f"기준표에 미등록 상대 존재: {cname} -> {opp}"

        # 실제 기준표를 빈 히스토리에 직반영했을 때 65종 상호 모순 0건 & 100% 일치 확인
        champs_live_check = json.loads(json.dumps(champs))
        _, live_champs, _ = aggregate_and_merge(
            dict(meta), ext, champs_live_check, {"schemaVersion": "1.0", "patches": {}},
            meta.get("patch", "26.23"), base_counters=base_map,
        )
        names_all = sorted(live_champs.keys())
        for i, a in enumerate(names_all):
            assert live_champs[a]["hard"] == base_map[a]["hard"], f"{a} 하드 기준표 반영 불일치!"
            assert live_champs[a]["counter"] == base_map[a]["counter"], f"{a} 일반 기준표 반영 불일치!"
            for b in names_all[i + 1:]:
                a_has_b = (b in live_champs[a]["hard"]) or (b in live_champs[a]["counter"])
                b_has_a = (a in live_champs[b]["hard"]) or (a in live_champs[b]["counter"])
                assert not (a_has_b and b_has_a), f"실제 기준표 상호 모순 발견: {a} <-> {b}"

    # 3) 독립된 테스트 전용 가상 기준표로 방식 A 정화 · 기준표 잠금 · 검수 알림 동작 검증
    #    (실제 base_counters_top.json의 개별 구도를 어떻게 수정하더라도 테스트가 거짓 실패하지 않도록 분리)
    test_base_map = {k: {"hard": [], "counter": []} for k in champs.keys()}
    test_base_map["크산테"] = {"hard": ["암베사"], "counter": ["가렌"]}
    test_base_map["레넥톤"] = {"hard": ["럼블"], "counter": ["일라오이"]}
    test_base_map["잭스"] = {"hard": ["가렌"], "counter": ["말파이트"]}

    champs_sim = json.loads(json.dumps(champs))
    champs_sim["레넥톤"]["hard"] = ["암베사"]
    champs_sim["크산테"]["hard"] = ["가렌"]
    champs_sim["크산테"]["counter"] = ["갱플랭크"]
    champs_sim["크산테"].setdefault("matchupStats", {})["암베사"] = {
        "wr": 58.0, "delta2": 8.0, "games": 25, "patches": 1, "plates": 0.5, "soloKill": 0.4,
        "tip": None, "gd15": None, "archetype": None, "firstTower": None, "csAdv": None,
    }
    champs_sim["잭스"].setdefault("matchupStats", {})["가렌"] = {
        "wr": 52.0, "delta2": 2.0, "games": 22, "patches": 1, "plates": -0.3, "soloKill": -0.2,
        "tip": "QA_KEEP_MANUAL_TIP", "gd15": -450, "archetype": None, "firstTower": None, "csAdv": None,
    }

    fake_history = {"schemaVersion": "1.0", "patches": {}}
    test_pairs = [
        ("크산테", "암베사", 34, 50),  # 가상 기준표 하드(암베사)인데 크산테 68% 승 -> 목록 불변 + 역전 의심 알림!
        ("크산테", "가렌", 16, 50),    # 크산테 전체 승률 50% 균형
        ("암베사", "잭스", 34, 50),    # 암베사 전체 승률 50% 균형 (미등록 구도 68% -> 신규 후보 알림!)
        ("가렌", "잭스", 25, 50),
        ("잭스", "이렐리아", 25, 50),
        ("이렐리아", "가렌", 25, 50),
    ]
    mid = 1
    for w_champ, l_champ, wins_n, total_n in test_pairs:
        for i in range(total_n):
            rec = {
                "matchId": f"KR_QA151_{mid}",
                "patch": meta.get("patch", "26.23"),
                "blue": {"champ": w_champ, "win": i < wins_n, "soloKills": 2, "turretPlates": 2},
                "red": {"champ": l_champ, "win": i >= wins_n, "soloKills": 1, "turretPlates": 1},
                "bans": ["다리우스", "말파이트"],
            }
            assert ingest_match_into_history(fake_history, rec) is True
            assert ingest_match_into_history(fake_history, rec) is False
            mid += 1

    new_meta, new_champs, summary = aggregate_and_merge(
        dict(meta), ext, champs_sim, fake_history, meta.get("patch", "26.23"),
        base_counters=test_base_map,
        min_champ_games=10,
        audit_min_games=40,
    )
    assert summary["totalPatchMatches"] == 300
    assert new_meta["tierAvgWinRate"] == 50.0
    assert summary["updatedChamps"] == 5, f"기대 통계 갱신 5종 불일치: {summary['updatedChamps']}"
    assert summary["purgedApiMatchups"] >= 2

    # 가상 기준표 100% 잠금 · 방식 A 정화 · 역전/신규 검수 알림 검증
    assert new_champs["크산테"]["hard"] == ["암베사"], "크산테 하드 기준표 잠금 실패!"
    assert new_champs["크산테"]["counter"] == ["가렌"], "크산테 일반 기준표 잠금 실패!"
    assert new_champs["레넥톤"]["hard"] == ["럼블"], "레넥톤 하드 기준표 잠금 실패!"
    assert "암베사" not in new_champs["크산테"]["matchupStats"], "순수 API 소표본 항목 삭제 실패!"
    jax_garen = new_champs["잭스"]["matchupStats"]["가렌"]
    assert jax_garen["tip"] == "QA_KEEP_MANUAL_TIP", "수동 팁 유실!"
    assert jax_garen["gd15"] == -450, "수동 gd15 유실!"
    assert jax_garen["wr"] is None and jax_garen["games"] is None and jax_garen["delta2"] is None, "API 소표본 정화 실패!"
    assert jax_garen["archetype"] == "lane_dominate", "공식 카운터 lane_trap 오분류 방지 가드 실패!"
    assert any(a["champ"] == "크산테" and a["opp"] == "암베사" and a["type"] == "역전 의심" for a in summary["auditAlerts"])
    assert any(a["champ"] == "잭스" and a["opp"] == "암베사" and a["type"] == "신규 후보" for a in summary["auditAlerts"])

    print(
        f"  [PASS] v1.5.1 검증 완료 (실제 기준표={'65종 모순 0건' if loaded_from_file else '폴백'} · "
        f"카운터 100% 잠금 · 방식 A 정화={summary['purgedApiMatchups']}건 · "
        f"검수알림={len(summary['auditAlerts'])}건 · 시드 분산 정상)"
    )


# ==============================================================================
# 8. 메인 실행 엔트리포인트
# ==============================================================================
def main():
    parser = argparse.ArgumentParser(description="BANPICK KR 솔랭 탑 데이터 자동 수집기 v1.5.1 (방식 A)")
    parser.add_argument("--api-key", default=os.environ.get("RIOT_API_KEY", ""), help="Riot API Key (기본: RIOT_API_KEY 환경변수)")
    parser.add_argument("--max-matches", type=int, default=int(os.environ.get("MAX_MATCHES", "120")), help="1회 실행당 최대 신규 수집 경기 수")
    parser.add_argument("--seed-users", type=int, default=120, help="현역 시드 PUUID 확보 인원 수 (60:30:10 비율)")
    parser.add_argument("--matches-per-user", type=int, default=10, help="시드 유저당 최근 경기 조회 수 (원챔 편향 차단)")
    parser.add_argument("--lookback-days", type=int, default=7, help="최근 N일 이내 경기만 조회 (구패치 휴면 경기 원천 차단)")
    parser.add_argument("--data-js", default=DEFAULT_DATA_JS, help="대상 data_top.js 경로")
    parser.add_argument("--index-html", default=DEFAULT_INDEX_HTML, help="캐시 태그 동기화할 index.html 경로")
    parser.add_argument("--history", default=DEFAULT_HISTORY_JSON, help="누적 히스토리 JSON 경로")
    parser.add_argument("--base-counters", default=DEFAULT_BASE_COUNTERS_JSON, help="불변 카운터 기준표 JSON 경로")
    parser.add_argument("--recompute-only", action="store_true", help="API 호출 없이 기존 히스토리+기준표로 data_top.js만 즉시 재계산")
    parser.add_argument("--self-test", action="store_true", help="API 호출 없이 가상 데이터로 파이프라인 검증")
    args = parser.parse_args()

    if args.self_test:
        run_self_test(args.data_js, args.base_counters)
        return

    meta, ext, champs = load_existing_data_js(args.data_js)
    history = load_history(args.history)
    base_map, loaded_base = load_base_counters(args.base_counters, fallback_champions=champs)
    print(f"[기준표] 불변 카운터 기준표 100% 고정 모드: {'로드 완료 (' + args.base_counters + ')' if loaded_base else '미발견 — 기존 data_top.js 폴백 사용'}")

    if args.recompute_only:
        now_tag = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d-%H%M")
        meta["dataVersion"] = f"2.5.1-{now_tag}"
        meta, champs, summary = aggregate_and_merge(
            meta, ext, champs, history, meta.get("patch", "26.23"), base_counters=base_map
        )
        write_updated_data_js(args.data_js, meta, ext, champs)
        sync_index_html_cache_tag(args.index_html, meta["dataVersion"])
        print_audit_alerts(summary["auditAlerts"])
        print(
            f"[재계산 완료] 패치={summary['activePatch']}, 누적판수={summary['totalPatchMatches']}, "
            f"티어통계={summary['updatedChamps']}종, API 1:1 정화={summary['purgedApiMatchups']}건"
        )
        return

    client = RiotAPIClient(api_key=args.api_key)

    # 1) 최신 DDragon 패치 버전 확인
    versions = client.get_json(DDRAGON_VERSIONS_URL, use_api_key=False)
    dd_full = versions[0] if (isinstance(versions, list) and versions) else "26.23.1"
    vp = dd_full.split(".")
    current_patch = f"{vp[0]}.{vp[1]}" if len(vp) >= 2 else meta.get("patch", "26.23")
    print(f"[1/4] 최신 패치 확인: {current_patch} (DDragon {dd_full})")

    num_to_ko, en_to_ko = build_champion_key_maps(champs, ext, dd_full, client)

    # 2) KR 에메랄드+ 현역 시드 유저 조회 (에메 60% : 다이아 30% : 마스터 10% · 시각 회전 시드)
    puuids, sp = fetch_seed_puuids(client, target_puuids=args.seed_users)
    print(
        f"[2/4] KR 에메랄드+ 현역 시드 유저 {len(puuids)}명 확보 "
        f"[60:30:10 · EM {sp['em_div_a']}/{sp['em_div_b']} p{sp['em_page']} · DI {sp['di_div']} p{sp['di_page']}] "
        f"(API 호출 {client.total_requests}회)"
    )

    # 3) 최근 lookback_days일 이내 신규 솔랭 경기 수집 (유저당 최대 matches_per_user건)
    already_seen = set()
    for p_data in history.get("patches", {}).values():
        already_seen.update(p_data.get("seenMatchIds", []))

    start_ts = int(time.time()) - max(1, args.lookback_days) * 86400
    target_candidates = int(args.max_matches * 1.45)
    per_user_cnt = max(5, min(20, int(args.matches_per_user)))
    candidate_ids = []
    seen_cand = set()
    checked_users = 0
    active_users = 0

    for puuid in puuids:
        if len(candidate_ids) >= target_candidates:
            break
        checked_users += 1
        ids_url = (
            f"{REGIONAL_HOST}/lol/match/v5/matches/by-puuid/{urllib.parse.quote(puuid)}/ids"
            f"?queue=420&type=ranked&startTime={start_ts}&count={per_user_cnt}"
        )
        m_ids = client.get_json(ids_url, use_api_key=True)
        if isinstance(m_ids, list) and m_ids:
            active_users += 1
            for mid in m_ids:
                if mid not in already_seen and mid not in seen_cand:
                    seen_cand.add(mid)
                    candidate_ids.append(mid)

    print(
        f"[3/4] 최근 {args.lookback_days}일 기준 현역 {active_users}/{checked_users}명(유저당 {per_user_cnt}판)에서 "
        f"신규 후보 {len(candidate_ids)}건 확보 → 최대 {args.max_matches}건 수집 시작..."
    )
    collected_valid = 0
    inspected = 0
    patch_counts = collections.Counter()

    for mid in candidate_ids:
        if collected_valid >= args.max_matches:
            break
        inspected += 1
        m_json = client.get_json(f"{REGIONAL_HOST}/lol/match/v5/matches/{urllib.parse.quote(mid)}", use_api_key=True)
        rec = extract_top_match_record(m_json, num_to_ko, en_to_ko)
        if rec and ingest_match_into_history(history, rec):
            collected_valid += 1
            patch_counts[rec["patch"]] += 1
            if collected_valid % 20 == 0:
                print(f"  · 진행률: 유효 탑 매치 {collected_valid}/{args.max_matches}판 수집 완료 (API 호출 {client.total_requests}회)")

    dist_str = ", ".join(f"{p}={cnt}판" for p, cnt in patch_counts.most_common()) or "없음"
    print(
        f"  · 수집 종료: 조회 {inspected}건 중 유효 탑 1:1 경기 {collected_valid}판 신규 반영 "
        f"(패치 분포: {dist_str} / 총 API 호출 {client.total_requests}회)"
    )

    # 4) 저장 및 data_top.js / index.html 갱신
    save_history(args.history, history)
    now_tag = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d-%H%M")
    meta["dataVersion"] = f"2.5.1-{now_tag}"
    meta, champs, summary = aggregate_and_merge(
        meta, ext, champs, history, current_patch, base_counters=base_map
    )
    write_updated_data_js(args.data_js, meta, ext, champs)
    sync_index_html_cache_tag(args.index_html, meta["dataVersion"])
    print_audit_alerts(summary["auditAlerts"])

    print(
        f"[4/4] 완료! 패치={summary['activePatch']}, 누적판수={summary['totalPatchMatches']}, "
        f"전체티어통계={summary['updatedChamps']}종, API 1:1 정화={summary['purgedApiMatchups']}건, "
        f"카운터=기준표 100% 고정"
    )


if __name__ == "__main__":
    main()
