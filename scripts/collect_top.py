#!/usr/bin/env python3
"""
BANPICK - KR 솔랭 탑 라인 자동 수집 & 집계기 (scripts/collect_top.py v1.4.0)
- 불변 카운터 기준표(data/base_counters_top.json) + 누적 API 히스토리 대칭 베이지안 점진 승격·강등
- KR 솔랭 시드 비율 정상화: 에메랄드 60% : 다이아 30% : 마스터 10% + 유저당 최근 10판 제한(원챔 편향 차단)
- 티어표는 최신 패치 단독(표본 < 500판 시 직전 패치 30% 혼합), 카운터는 최근 3패치 표본 적응형(55/30/15, 1000판+ 시 80%)
- 기존 수동 팁(matchupStats[opp].tip) 및 data_top.js 하단 바인딩 코드(bindAndValidateTopData) 100% 보존
"""

import argparse
import collections
import datetime
import json
import os
import re
import sys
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

MIN_CHAMP_GAMES_FOR_STATS = 15        # 챔피언 승률/픽률/밴률 반영 최소 판수
MIN_MATCHUP_GAMES = 15                # matchupStats 참고 지표 기록 최소 판수

# v1.4.0 대칭 베이지안 점진 승격·강등 상수
BAYESIAN_MATCHUP_PRIOR_GAMES = 35     # 수동 기준표 사전 표본 가중치 (35판 상당)
PRIOR_ADV_HARD = 7.0                  # 기준표 하드카운터(7:3) 사전 우세도 (+7.0%p)
PRIOR_ADV_SOFT = 3.8                  # 기준표 일반카운터(6:4) 사전 우세도 (+3.8%p)
THRESHOLD_HARD_ADV = 5.5              # 하드카운터(7:3) 판정 하한선
THRESHOLD_SOFT_ADV = 2.5              # 일반카운터(6:4) 판정 하한선
MIN_UNSEEDED_GAMES_SOFT = 30          # 미등록 신규 구도가 일반(6:4) 승격되기 위한 최소 판수
MIN_UNSEEDED_GAMES_HARD = 45          # 미등록 신규 구도가 하드(7:3) 승격되기 위한 최소 판수
MAX_HARD_COUNTERS = 8                 # 챔피언당 하드카운터 최대 표시 수
MAX_SOFT_COUNTERS = 8                 # 챔피언당 일반카운터 최대 표시 수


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
        headers = {"User-Agent": "BANPICK-TopCollector/1.4.0"}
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

    # DDragon 예외 별칭 방어 (Fiddlesticks / MonkeyKing 등)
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
# 4. KR 솔랭 시드 유저(60:30:10 비율) & Top 맞대결 수집기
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
    - 마스터+ 과대표집(기존 33% → 10%) 및 천상계 원챔 장인 편향 차단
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


def fetch_seed_puuids(client: RiotAPIClient, target_puuids: int = 120):
    """
    KR 서버 에메랄드+ 현역 솔랭 유저 PUUID 수집 (에메 60% : 다이아 30% : 마스터 10%)
    - API 4회 호출만으로 에메랄드 중심의 실제 인구 분포에 가까운 현역 시드 풀 확보
    """
    day_seed = datetime.date.today().toordinal()
    divs = ["I", "II", "III", "IV"]
    em_div_a = divs[day_seed % len(divs)]
    em_div_b = divs[(day_seed + 2) % len(divs)]
    di_div = divs[(day_seed + 1) % len(divs)]
    page = (day_seed % 3) + 1

    em_target = max(20, int(round(target_puuids * 0.65)))
    di_target = max(12, int(round(target_puuids * 0.35)))
    ma_target = max(6, int(round(target_puuids * 0.15)))

    # 1) 에메랄드 현역 (60% 주력 구간 — 2개 디비전 분산 수집)
    em_a = client.get_json(
        f"{PLATFORM_HOST}/lol/league/v4/entries/RANKED_SOLO_5x5/EMERALD/{em_div_a}?page={page}",
        use_api_key=True,
    )
    em_b = client.get_json(
        f"{PLATFORM_HOST}/lol/league/v4/entries/RANKED_SOLO_5x5/EMERALD/{em_div_b}?page={page}",
        use_api_key=True,
    )
    em_pool = pick_active_puuids((em_a or []) + (em_b or []), em_target)

    # 2) 다이아몬드 현역 (30%)
    di_entries = client.get_json(
        f"{PLATFORM_HOST}/lol/league/v4/entries/RANKED_SOLO_5x5/DIAMOND/{di_div}?page={page}",
        use_api_key=True,
    )
    di_pool = pick_active_puuids(di_entries, di_target)

    # 3) 마스터 현역 (10% — 소수 원챔 편향 방지를 위해 비중 축소)
    ma_pool = []
    master_data = client.get_json(
        f"{PLATFORM_HOST}/lol/league/v4/masterleagues/by-queue/RANKED_SOLO_5x5",
        use_api_key=True,
    )
    if isinstance(master_data, dict):
        m_entries = master_data.get("entries", [])
        offset = (day_seed * 37) % max(1, len(m_entries))
        rotated_m = m_entries[offset:] + m_entries[:offset]
        ma_pool = pick_active_puuids(rotated_m[:250], ma_target)

    return mix_weighted_puuids(em_pool, di_pool, ma_pool, target_puuids)


def extract_top_match_record(match_json: dict, num_to_ko: dict, en_to_ko: dict):
    """
    Match-V5 응답에서 유효한 15분 이상 솔랭(420) 탑 1:1 맞대결 및 밴·라인전(솔킬·채굴) 데이터 추출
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
# 5. 히스토리 누적 & 대칭 베이지안 점진 승격·강등 통계 계산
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


def _extract_lane_diff(vs_rec: dict, sum_keys: tuple, count_keys: tuple):
    for sk, ck in zip(sum_keys, count_keys):
        if sk in vs_rec and vs_rec.get(ck, 0) > 0:
            return float(vs_rec[sk]), int(vs_rec[ck])
    return 0.0, 0


def compute_bayesian_counter_class(
    prior_adv: float,
    api_opp_adv,
    games: int,
    prior_games: int = BAYESIAN_MATCHUP_PRIOR_GAMES,
    min_unseeded_soft: int = MIN_UNSEEDED_GAMES_SOFT,
    min_unseeded_hard: int = MIN_UNSEEDED_GAMES_HARD,
):
    """
    대칭 베이지안 점진 승격·강등 판정기
    - prior_adv: +7.0(기준 하드), +3.8(기준 일반), 0.0(반반), -3.8/-7.0(역상성 보호)
    - api_opp_adv: API 실측 상대 우세도(-delta2). 없으면 None.
    - 소표본 보호: 30판 미만에서는 기준표의 등급을 임의로 승격·강등하지 않고 원형 보존(우연 3연승으로 진짜 천적 삭제 방지)
    - 반환: (blended_adv, tier_label)  where tier_label in ("hard", "soft", "neutral")
    """
    orig_cls = "hard" if prior_adv >= THRESHOLD_HARD_ADV else ("soft" if prior_adv >= THRESHOLD_SOFT_ADV else "neutral")

    if api_opp_adv is None or games <= 0:
        return round(float(prior_adv), 2), orig_cls

    # 소표본 극단치(예: 18판 6승 12패 -> ±16.7%p) 과도 쏠림 완화
    clamped_adv = max(-12.0, min(12.0, float(api_opp_adv)))
    blended = round((prior_games * float(prior_adv) + games * clamped_adv) / float(prior_games + games), 2)

    # 30판 미만 소표본 구간: 검증된 기준표의 등급 변동 및 미등록 신규 승격 모두 차단
    if games < min_unseeded_soft:
        return blended, orig_cls

    is_seeded = prior_adv > 0.0
    if blended >= THRESHOLD_HARD_ADV:
        if is_seeded or games >= min_unseeded_hard:
            return blended, "hard"
        return blended, "soft"

    if blended >= THRESHOLD_SOFT_ADV:
        return blended, "soft"

    return blended, "neutral"


def aggregate_and_merge(
    meta: dict,
    external_champions: dict,
    champions: dict,
    history: dict,
    current_patch: str,
    base_counters: dict = None,
    min_champ_games: int = MIN_CHAMP_GAMES_FOR_STATS,
    min_matchup_games: int = MIN_MATCHUP_GAMES,
    bayesian_prior_games: int = BAYESIAN_MATCHUP_PRIOR_GAMES,
    min_unseeded_soft: int = MIN_UNSEEDED_GAMES_SOFT,
    min_unseeded_hard: int = MIN_UNSEEDED_GAMES_HARD,
):
    """
    1) 티어표: 최신 패치 단독(표본 < 500판 시 직전 패치 30% 혼합)
    2) 매치업 통계: 최근 3패치 표본 적응형(55/30/15, 1000판+ 시 최신 80%)
    3) 카운터 목록(hard/counter): 불변 기준표(base_counters)에 API 실측(-delta2)을 대칭 베이지안 합산해 점진 승격·강등
    """
    patches = history.get("patches", {})
    if not patches:
        return meta, champions, {
            "activePatch": meta.get("patch", current_patch),
            "totalPatchMatches": 0,
            "updatedChamps": 0,
            "updatedMatchups": 0,
            "promotions": 0,
            "demotions": 0,
        }

    # 불변 기준표가 전달되지 않았으면 현재 champions의 목록을 폴백 기준으로 사용
    if base_counters is None:
        base_counters, _ = load_base_counters("", fallback_champions=champions)

    # 빠른 조회를 위한 기준표 Set
    base_hard_map = {k: set((v or {}).get("hard") or []) for k, v in base_counters.items()}
    base_soft_map = {k: set((v or {}).get("counter") or []) for k, v in base_counters.items()}

    sorted_patches = sorted(patches.keys(), key=patch_sort_key, reverse=True)
    active_patch = current_patch if current_patch in patches else sorted_patches[0]
    window_patches = sorted_patches[:3]

    # 1) 최신 패치 챔피언별 승률·픽률·밴률 계산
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

    # 1:1 탑 맞대결 구조상 전체 평균 승률은 항상 ~50.0%에 수렴 (소수 챔프만 15판 도달 시 왜곡 방지)
    avg_wr = round((all_wins_sum / all_games_sum) * 100.0, 2) if all_games_sum > 0 else 50.0

    # 2) 최근 3패치 표본 적응형 매치업 집계 + 대칭 베이지안 승격·강등
    c_model = meta.get("counterModel") or {}
    base_weights = c_model.get("defaultPatchWeights") or [0.55, 0.30, 0.15]
    high_sample_th = c_model.get("highSampleThreshold") or 1000
    high_sample_w0 = c_model.get("highSampleCurrentWeight") or 0.80

    updated_champs = len(champ_wr_map)
    updated_matchups = 0
    promotions = 0
    demotions = 0
    valid_targets = set(champions.keys()) | set(external_champions.keys())

    # 충돌 해소 시 점진 보정 점수를 참조하기 위한 맵
    blended_adv_map = {}

    for c_name, c_data in champions.items():
        reset_hist = bool((c_data.get("patchFlag") or {}).get("resetHistory"))
        target_patches = [active_patch] if reset_hist else window_patches

        # 기준표 후보 + API 출현 후보 합집합
        b_hard_list = list((base_counters.get(c_name) or {}).get("hard") or [])
        b_soft_list = list((base_counters.get(c_name) or {}).get("counter") or [])
        b_order = {name: idx for idx, name in enumerate(b_hard_list + b_soft_list)}

        opponents = set(b_hard_list) | set(b_soft_list)
        for p_ver in target_patches:
            vs_dict = ((patches.get(p_ver) or {}).get("champs") or {}).get(c_name, {}).get("vs", {})
            opponents.update(vs_dict.keys())

        existing_ms = c_data.get("matchupStats") or {}
        merged_ms = dict(existing_ms)

        next_hard = []
        next_soft = []

        for opp in opponents:
            if opp not in valid_targets or opp == c_name:
                continue

            # 대칭 사전 우세도 계산 (기준표 정방향 +, 기준표 역방향 -, 미등록 0)
            if opp in base_hard_map.get(c_name, set()):
                prior_adv = PRIOR_ADV_HARD
            elif opp in base_soft_map.get(c_name, set()):
                prior_adv = PRIOR_ADV_SOFT
            elif c_name in base_hard_map.get(opp, set()):
                prior_adv = -PRIOR_ADV_HARD
            elif c_name in base_soft_map.get(opp, set()):
                prior_adv = -PRIOR_ADV_SOFT
            else:
                prior_adv = 0.0

            # API 최근 3패치 표본 적응형 합산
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
            patches_used = 0
            sk_sum = 0.0
            sk_cnt = 0
            pl_sum = 0.0
            pl_cnt = 0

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
                patches_used += 1

                s_val, s_n = _extract_lane_diff(
                    vs_rec,
                    ("skDiffSum", "soloKillDiffSum", "soloKillsDiffSum"),
                    ("skGames", "soloKillGames", "laneGames"),
                )
                p_val, p_n = _extract_lane_diff(
                    vs_rec,
                    ("plDiffSum", "platesDiffSum", "turretPlatesDiffSum"),
                    ("plGames", "platesGames", "laneGames"),
                )
                sk_sum += s_val
                sk_cnt += s_n
                pl_sum += p_val
                pl_cnt += p_n

            api_opp_adv = None
            if raw_sum_games > 0 and w_games > 0:
                my_wr = round((w_wins / w_games) * 100.0, 1)
                my_base = champ_wr_map.get(c_name, avg_wr)
                opp_base = champ_wr_map.get(opp, avg_wr)
                delta2 = round((my_wr - 50.0) - (my_base - avg_wr) * 0.5 + (opp_base - avg_wr) * 0.5, 2)
                api_opp_adv = -delta2

                # 15판 이상 쌓인 매치업만 matchupStats 실측 필드에 기록 (기존 수동 tip/gd15/archetype 보존)
                if raw_sum_games >= min_matchup_games:
                    prev_entry = dict(existing_ms.get(opp) or {})
                    solo_kill_val = round(sk_sum / sk_cnt, 2) if sk_cnt > 0 else prev_entry.get("soloKill")
                    plates_val = round(pl_sum / pl_cnt, 2) if pl_cnt > 0 else prev_entry.get("plates")
                    prev_entry.update({
                        "wr": my_wr,
                        "delta2": delta2,
                        "gd15": prev_entry.get("gd15"),
                        "games": raw_sum_games,
                        "patches": patches_used,
                        "tip": prev_entry.get("tip"),
                        "firstTower": prev_entry.get("firstTower"),
                        "plates": plates_val,
                        "soloKill": solo_kill_val,
                        "csAdv": prev_entry.get("csAdv"),
                        "archetype": prev_entry.get("archetype"),
                    })
                    merged_ms[opp] = prev_entry
                    updated_matchups += 1

            blended_adv, tier_cls = compute_bayesian_counter_class(
                prior_adv=prior_adv,
                api_opp_adv=api_opp_adv,
                games=raw_sum_games,
                prior_games=bayesian_prior_games,
                min_unseeded_soft=min_unseeded_soft,
                min_unseeded_hard=min_unseeded_hard,
            )
            blended_adv_map[(c_name, opp)] = blended_adv

            # 승격/강등 카운트 추적
            orig_cls = "hard" if prior_adv == PRIOR_ADV_HARD else ("soft" if prior_adv == PRIOR_ADV_SOFT else "neutral")
            rank_order = {"neutral": 0, "soft": 1, "hard": 2}
            if rank_order[tier_cls] > rank_order[orig_cls]:
                promotions += 1
            elif rank_order[tier_cls] < rank_order[orig_cls]:
                demotions += 1

            # 동점 시 기준표의 원래 우선순위(b_order) 유지
            tie_break = -b_order.get(opp, 999)
            if tier_cls == "hard":
                next_hard.append((blended_adv, tie_break, opp))
            elif tier_cls == "soft":
                next_soft.append((blended_adv, tie_break, opp))

        next_hard.sort(reverse=True)
        next_soft.sort(reverse=True)
        c_data["matchupStats"] = merged_ms
        c_data["hard"] = [name for _, _, name in next_hard[:MAX_HARD_COUNTERS]]
        c_data["counter"] = [name for _, _, name in next_soft[:MAX_SOFT_COUNTERS]]

    # Bug 4 최종 방어: A↔B 상호 카운터 충돌 0건 보장
    champ_names_list = list(champions.keys())
    for i, a in enumerate(champ_names_list):
        ca = champions[a]
        for b in champ_names_list[i + 1:]:
            cb = champions[b]
            a_has_b = (b in ca.get("hard", [])) or (b in ca.get("counter", []))
            b_has_a = (a in cb.get("hard", [])) or (a in cb.get("counter", []))
            if not (a_has_b and b_has_a):
                continue
            adv_b_over_a = blended_adv_map.get((a, b), 0.0)
            adv_a_over_b = blended_adv_map.get((b, a), 0.0)
            if adv_b_over_a >= adv_a_over_b:
                cb["hard"] = [x for x in cb.get("hard", []) if x != a]
                cb["counter"] = [x for x in cb.get("counter", []) if x != a]
            else:
                ca["hard"] = [x for x in ca.get("hard", []) if x != b]
                ca["counter"] = [x for x in ca.get("counter", []) if x != b]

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
        "updatedChamps": updated_champs,
        "updatedMatchups": updated_matchups,
        "promotions": promotions,
        "demotions": demotions,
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
    ver = meta.get("dataVersion") or meta.get("schemaVersion") or "2.4.1"

    header = f"""/**
 * BANPICK - LoL {patch} 패치 탑 라인 통합 데이터 (data_top.js v{ver})
 * - 총 {len(champions)}종 탑 챔피언 + 목록 외 조커 픽({len(external_champions)}종) 안전 매핑
 * - 스키마 v{ver}: Riot API KR 에메랄드+ 60:30:10 수집 + 불변 기준표 기반 대칭 베이지안 승격·강등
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


# ==============================================================================
# 7. 내장 가상 QA 셀프 테스트 (API 키 없이 전체 파이프라인 무결성 검증)
# ==============================================================================
def run_self_test(data_js_path: str, base_counters_path: str = DEFAULT_BASE_COUNTERS_JSON):
    print("=== [Self-Test] BANPICK 수집기 v1.4.0 파이프라인 가상 QA 시작 ===")
    meta, ext, champs = load_existing_data_js(data_js_path)
    assert len(champs) == 65, f"기대 챔피언 수 65종 불일치: {len(champs)}"

    # 1) 패치 정렬 및 휴면 필터, 60:30:10 가중 혼합 검증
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

    # 2) 대칭 베이지안 승격·강등 단위 검증
    # 2a. 레넥톤 vs 암베사 (역상성 -7.0 출발, 18판 우연 +12%p 역전) -> 차단(neutral)
    b_val, b_cls = compute_bayesian_counter_class(-PRIOR_ADV_HARD, 12.0, 18)
    assert b_cls == "neutral", f"역상성 노이즈 차단 실패: {b_val}, {b_cls}"
    # 2b. 잭스 vs 올라프 (반반 0.0 출발, 23판 우연 +6%p) -> 차단(neutral)
    b_val, b_cls = compute_bayesian_counter_class(0.0, 6.0, 23)
    assert b_cls == "neutral", f"반반 노이즈 차단 실패: {b_val}, {b_cls}"
    # 2c. 미등록 신규 진짜 카운터 (40판 +7%p -> soft, 60판 +9%p -> hard)
    assert compute_bayesian_counter_class(0.0, 7.0, 40)[1] == "soft"
    assert compute_bayesian_counter_class(0.0, 9.0, 60)[1] == "hard"
    # 2d. 기존 하드 약화 (60판 +2%p -> soft) / 기존 일반 소멸 (50판 -1%p -> neutral)
    assert compute_bayesian_counter_class(PRIOR_ADV_HARD, 2.0, 60)[1] == "soft"
    assert compute_bayesian_counter_class(PRIOR_ADV_SOFT, -1.0, 50)[1] == "neutral"
    # 2e. 희귀 진짜 천적 보존 (하드 등록, 3판 0%p -> hard 유지)
    assert compute_bayesian_counter_class(PRIOR_ADV_HARD, 0.0, 3)[1] == "hard"

    # 3) 불변 기준표 + 가상 히스토리 통합 집계 검증 (오염된 data_top.js 자동 원복 포함)
    base_map, loaded_from_file = load_base_counters(base_counters_path, fallback_champions=champs)
    if loaded_from_file:
        assert len(base_map) == 65, f"base_counters_top.json 65종 불일치: {len(base_map)}"

    # 의도적으로 live data_top.js에 노이즈 카운터 주입 후, 불변 기준표로 복구되는지 확인
    if "레넥톤" in champs and "암베사" in champs:
        champs["레넥톤"]["hard"] = ["암베사"]
        champs["잭스"]["counter"] = ["올라프"]

    fake_history = {"schemaVersion": "1.0", "patches": {}}
    # 암베사가 레넥톤 상대 18판 중 12승(66.7%) 우연 연승 + 올라프가 잭스 상대 20판 중 12승(60%)
    # 동시에 가렌 > 잭스 60판(62%), 이렐 > 제이스 60판(62%)
    test_pairs = [
        ("암베사", "레넥톤", 12, 18),
        ("올라프", "잭스", 12, 20),
        ("가렌", "잭스", 38, 60),
        ("잭스", "이렐리아", 38, 60),
        ("이렐리아", "가렌", 38, 60),
    ]
    mid = 1
    for w_champ, l_champ, wins_n, total_n in test_pairs:
        for i in range(total_n):
            rec = {
                "matchId": f"KR_QA_{mid}",
                "patch": meta.get("patch", "26.23"),
                "blue": {"champ": w_champ, "win": i < wins_n, "soloKills": 2, "turretPlates": 3},
                "red": {"champ": l_champ, "win": i >= wins_n, "soloKills": 1, "turretPlates": 1},
                "bans": ["다리우스", "말파이트"],
            }
            assert ingest_match_into_history(fake_history, rec) is True
            assert ingest_match_into_history(fake_history, rec) is False
            mid += 1

    # 원본 수동 팁 보존 검증
    jax_ms = champs["잭스"].setdefault("matchupStats", {})
    orig_tip = (jax_ms.get("가렌") or {}).get("tip") or "QA_PRESERVE_TIP"
    jax_ms.setdefault("가렌", {})["tip"] = orig_tip

    new_meta, new_champs, summary = aggregate_and_merge(
        meta, ext, champs, fake_history, meta.get("patch", "26.23"),
        base_counters=base_map,
        min_champ_games=10,
        min_matchup_games=10,
    )
    assert summary["totalPatchMatches"] == 218
    assert new_meta["tierAvgWinRate"] == 50.0
    assert new_champs["잭스"]["matchupStats"]["가렌"]["tip"] == orig_tip, "수동 팁 유실!"
    if loaded_from_file:
        assert "암베사" not in new_champs["레넥톤"]["hard"] and "암베사" not in new_champs["레넥톤"]["counter"], "레넥톤-암베사 노이즈 복구 실패!"
        assert "올라프" not in new_champs["잭스"]["hard"] and "올라프" not in new_champs["잭스"]["counter"], "잭스-올라프 노이즈 복구 실패!"
        assert "가렌" in new_champs["잭스"]["hard"]

    # 전체 65종 상호 모순 0건 검증
    names_all = sorted(new_champs.keys())
    for i, a in enumerate(names_all):
        for b in names_all[i + 1:]:
            a_has_b = (b in new_champs[a]["hard"]) or (b in new_champs[a]["counter"])
            b_has_a = (a in new_champs[b]["hard"]) or (a in new_champs[b]["counter"])
            assert not (a_has_b and b_has_a), f"상호 모순 발견: {a} <-> {b}"

    print(
        f"  [PASS] v1.4.0 검증 완료 (60:30:10 혼합 · 대칭 베이지안 7종 시나리오 · "
        f"불변 기준표={'로드됨' if loaded_from_file else '폴백'} · 상호모순 0건): {summary}"
    )


# ==============================================================================
# 8. 메인 실행 엔트리포인트
# ==============================================================================
def main():
    parser = argparse.ArgumentParser(description="BANPICK KR 솔랭 탑 데이터 자동 수집기 v1.4.0")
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
    print(f"[기준표] 불변 카운터 기준표: {'로드 완료 (' + args.base_counters + ')' if loaded_base else '미발견 — 기존 data_top.js 폴백 사용'}")

    if args.recompute_only:
        today_tag = datetime.date.today().strftime("%Y%m%d")
        meta["dataVersion"] = f"2.4.1-{today_tag}"
        meta, champs, summary = aggregate_and_merge(
            meta, ext, champs, history, meta.get("patch", "26.23"), base_counters=base_map
        )
        write_updated_data_js(args.data_js, meta, ext, champs)
        sync_index_html_cache_tag(args.index_html, meta["dataVersion"])
        print(f"[재계산 완료] {summary}")
        return

    client = RiotAPIClient(api_key=args.api_key)

    # 1) 최신 DDragon 패치 버전 확인
    versions = client.get_json(DDRAGON_VERSIONS_URL, use_api_key=False)
    dd_full = versions[0] if (isinstance(versions, list) and versions) else "26.23.1"
    vp = dd_full.split(".")
    current_patch = f"{vp[0]}.{vp[1]}" if len(vp) >= 2 else meta.get("patch", "26.23")
    print(f"[1/4] 최신 패치 확인: {current_patch} (DDragon {dd_full})")

    num_to_ko, en_to_ko = build_champion_key_maps(champs, ext, dd_full, client)

    # 2) KR 에메랄드+ 현역 시드 유저 조회 (에메 60% : 다이아 30% : 마스터 10%)
    puuids = fetch_seed_puuids(client, target_puuids=args.seed_users)
    print(f"[2/4] KR 에메랄드+ 현역 시드 유저 {len(puuids)}명 확보 [60:30:10 비율] (API 호출 {client.total_requests}회)")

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
    today_tag = datetime.date.today().strftime("%Y%m%d")
    meta["dataVersion"] = f"2.4.1-{today_tag}"
    meta, champs, summary = aggregate_and_merge(
        meta, ext, champs, history, current_patch, base_counters=base_map
    )
    write_updated_data_js(args.data_js, meta, ext, champs)
    sync_index_html_cache_tag(args.index_html, meta["dataVersion"])

    print(
        f"[4/4] 완료! 패치={summary['activePatch']}, 누적판수={summary['totalPatchMatches']}, "
        f"통계갱신={summary['updatedChamps']}종, 매치업={summary['updatedMatchups']}건, "
        f"베이지안 승격={summary['promotions']}건 · 강등={summary['demotions']}건"
    )


if __name__ == "__main__":
    main()
