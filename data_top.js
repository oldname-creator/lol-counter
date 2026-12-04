/**
 * BANPICK - LoL 16.23 패치 탑 라인 통합 데이터 (data_top.js v2.5.1-20261204-0831)
 * - 총 65종 탑 챔피언 + 목록 외 조커 픽(1종) 안전 매핑
 * - 스키마 v2.5.1-20261204-0831: Riot API KR 에메랄드+ 60:30:10 전체 티어표 자동 갱신 + 검증 카운터 기준표 100% 고정 (방식 A)
 */

window.BANPICK_DATA = window.BANPICK_DATA || {};

window.BANPICK_DATA.top = {
  meta: {
  "schemaVersion": "2.3.4",
  "lane": "top",
  "patch": "16.23",
  "tierScope": "EMERALD_PLUS",
  "tierAvgWinRate": 50.02,
  "isCollecting": false,
  "updatedAt": "2026-12-04",
  "rosterCutline": {
    "mainMinPickRate": 0.5,
    "jokerMinPickRate": 0.15,
    "newOrReworkMinPickRate": 1.0,
    "bayesianPriorGames": 200
  },
  "dataVersion": "2.5.1-20261204-0831",
  "counterModel": {
    "type": "two_axis_separated",
    "aggregation": "sample_adaptive_3patch",
    "patchWindow": [
      "16.23",
      "16.22",
      "16.21"
    ],
    "defaultPatchWeights": [
      0.55,
      0.3,
      0.15
    ],
    "highSampleThreshold": 1000,
    "highSampleCurrentWeight": 0.8,
    "laningMetrics": [
      "firstTower",
      "plates",
      "soloKill",
      "csAdv",
      "gd15"
    ],
    "archetypes": {
      "lane_dominate": "🔥 라인전 압도",
      "late_turnaround": "⏳ 중후반 역전",
      "lane_trap": "⚠ 초반 압박 주의"
    }
  },
  "totalPatchMatches": 20023
},
  externalChampions: {
  "카르마": {
    "id": "Karma",
    "aliases": [
      "카르마"
    ],
    "damageType": "AP",
    "rangeType": "원거리",
    "roleTags": [
      "메이지",
      "서포터"
    ],
    "difficulty": "쉬움",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#한타"
    ],
    "isExternal": true,
    "rosterType": "joker"
  }
},
  champions: {
  "가렌": {
    "id": "Garen",
    "aliases": [
      "가렌",
      "ㄱㄹ",
      "가붕이"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저",
      "탱커"
    ],
    "difficulty": "쉬움",
    "timing": "중반",
    "playstyleTags": [
      "#사이드",
      "#유동적"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 52.25,
      "pr": 2.77,
      "br": 0.95,
      "games": 555
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "트린다미어",
      "카밀",
      "모데카이저",
      "퀸",
      "제이스",
      "베인"
    ],
    "counter": [
      "다리우스",
      "요릭",
      "세트",
      "티모"
    ],
    "matchupStats": {
      "카밀": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "카밀 패시브 보호막이 빠진 뒤 Q-E로 딜교하고, E(갈고리) 각을 주지 마세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "모데카이저": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "6렙 이후 모데 궁극기 안에서는 정면 맞다이가 밀리므로 짧은 Q-E 후 W로 빠지세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "뚜벅이 근접 브루저 구조상 거리 유지형 원거리 견제와 맞다이 체급이 더 높은 챔프에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "갱플랭크": {
    "id": "Gangplank",
    "aliases": [
      "갱플",
      "GP",
      "선장"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "스커미셔",
      "딜러"
    ],
    "difficulty": "어려움",
    "timing": "후반",
    "playstyleTags": [
      "#한타",
      "#사이드"
    ],
    "tier": "OP",
    "stats": {
      "wr": 54.15,
      "pr": 5.36,
      "br": 25.48,
      "games": 1073
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 탑 1위(OP)",
      "resetHistory": false
    },
    "hard": [
      "크산테",
      "요릭",
      "럼블",
      "블라디미르"
    ],
    "counter": [
      "이렐리아",
      "그웬",
      "제이스",
      "라이즈"
    ],
    "matchupStats": {
      "이렐리아": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "이렐리아 Q로 화약통을 지우기 쉬우므로 발밑에 통을 미리 깔아두고 4스택 타이밍을 피하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "화약통(E) 선점 싸움이 핵심이며, 사거리 압박·라인 푸시·돌진으로 통 설치를 방해하는 픽에 약함",
    "laneExtra": {},
    "rosterType": "main"
  },
  "그라가스": {
    "id": "Gragas",
    "aliases": [
      "그라",
      "술통",
      "돼지"
    ],
    "damageType": "AP",
    "rangeType": "근접",
    "roleTags": [
      "탱커",
      "메이지"
    ],
    "difficulty": "보통",
    "timing": "중반",
    "playstyleTags": [
      "#한타",
      "#유동적"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 50.83,
      "pr": 2.69,
      "br": 0.28,
      "games": 539
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "요릭"
    ],
    "counter": [
      "크산테",
      "아트록스"
    ],
    "matchupStats": {
      "요릭": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "요릭 구울에 배치기(E)가 막히므로 벽(W)에 갇혔을 때만 탈출용으로 아끼세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "패시브 유지력과 E(몸통 박치기)로 선픽 안정성이 높으나 소환수로 돌진을 막는 요릭에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "그웬": {
    "id": "Gwen",
    "aliases": [
      "그웬",
      "가위"
    ],
    "damageType": "AP",
    "rangeType": "근접",
    "roleTags": [
      "스커미셔",
      "브루저"
    ],
    "difficulty": "보통",
    "timing": "후반",
    "playstyleTags": [
      "#사이드",
      "#한타"
    ],
    "tier": "4티어",
    "stats": {
      "wr": 48.15,
      "pr": 2.71,
      "br": 0.64,
      "games": 542
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "트린다미어",
      "워윅",
      "올라프",
      "아칼리",
      "제이스"
    ],
    "counter": [
      "잭스",
      "우르곳"
    ],
    "matchupStats": {},
    "note": "탱커 상대로 강력한 안티탱커이나 초반 맞다이 체급이 강한 브루저와 원거리 견제에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "나르": {
    "id": "Gnar",
    "aliases": [
      "나르",
      "메가나르"
    ],
    "damageType": "AD",
    "rangeType": "원거리",
    "roleTags": [
      "브루저",
      "탱커"
    ],
    "difficulty": "어려움",
    "timing": "중반",
    "playstyleTags": [
      "#한타",
      "#사이드"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 50.44,
      "pr": 5.13,
      "br": 3.0,
      "games": 1027
    },
    "patchFlag": {
      "status": "buff",
      "label": "26.23 Q 계수 버프",
      "resetHistory": false
    },
    "hard": [
      "제이스"
    ],
    "counter": [
      "이렐리아",
      "올라프",
      "말파이트",
      "야스오",
      "아칼리",
      "블라디미르"
    ],
    "matchupStats": {
      "제이스": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "제이스 해머 Q 진입 타이밍에 E로 거리를 벌리고 메가 나르 타이밍에 반격하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "미니 나르 상태의 낮은 체급을 파고드는 즉발 돌진·포킹 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "나서스": {
    "id": "Nasus",
    "aliases": [
      "나서스",
      "개",
      "스택"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저",
      "탱커"
    ],
    "difficulty": "쉬움",
    "timing": "후반",
    "playstyleTags": [
      "#사이드"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 47.79,
      "pr": 2.37,
      "br": 2.67,
      "games": 475
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "크산테",
      "럼블",
      "올라프"
    ],
    "counter": [
      "일라오이",
      "가렌",
      "아트록스"
    ],
    "matchupStats": {},
    "note": "초반 라인 프리징과 다이브 압박이 강한 픽 상대로 스택 수급이 막힘",
    "laneExtra": {},
    "rosterType": "main"
  },
  "다리우스": {
    "id": "Darius",
    "aliases": [
      "다리",
      "다리우스"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "보통",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#유동적"
    ],
    "tier": "1티어",
    "stats": {
      "wr": 50.86,
      "pr": 4.62,
      "br": 7.14,
      "games": 926
    },
    "patchFlag": {
      "status": "buff",
      "label": "최근 Q 쿨 버프 여파",
      "resetHistory": false
    },
    "hard": [
      "케넨",
      "베인"
    ],
    "counter": [
      "요릭",
      "럼블",
      "제이스"
    ],
    "matchupStats": {
      "베인": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "부쉬를 활용해 포획(E) 각을 보고, 벽각에서 베인 선고(E)를 맞지 않도록 유체화 없이는 무리한 추격을 피하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "근접 맞다이 최상위권이나 포획(E) 사거리 밖에서 카이팅하는 원거리 견제 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "라이즈": {
    "id": "Ryze",
    "aliases": [
      "라이즈",
      "빡빡이"
    ],
    "damageType": "AP",
    "rangeType": "원거리",
    "roleTags": [
      "메이지"
    ],
    "difficulty": "보통",
    "timing": "후반",
    "playstyleTags": [
      "#사이드",
      "#로밍"
    ],
    "tier": "4티어",
    "stats": {
      "wr": 48.92,
      "pr": 0.93,
      "br": 0.46,
      "games": 186
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "이렐리아"
    ],
    "counter": [
      "야스오",
      "요릭"
    ],
    "matchupStats": {},
    "note": "사거리 안으로 순간 돌진해 지속 추격하는 브루저에 취약",
    "laneExtra": {},
    "rosterType": "joker"
  },
  "럼블": {
    "id": "Rumble",
    "aliases": [
      "럼블",
      "고철"
    ],
    "damageType": "AP",
    "rangeType": "근접",
    "roleTags": [
      "메이지",
      "브루저"
    ],
    "difficulty": "보통",
    "timing": "중반",
    "playstyleTags": [
      "#라인전",
      "#한타"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 47.83,
      "pr": 2.76,
      "br": 1.92,
      "games": 552
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [],
    "counter": [
      "요릭",
      "요네",
      "라이즈"
    ],
    "matchupStats": {
      "요네": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "요네 E 영혼 해방 진입 때 화염방사기(Q)를 켜고 과열 평타로 맞딜하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      }
    },
    "note": "초반 라인전 주도권이 강하지만 돌진·사이드 압박이 뛰어난 브루저와 메이지에 까다로움",
    "laneExtra": {},
    "rosterType": "main"
  },
  "레넥톤": {
    "id": "Renekton",
    "aliases": [
      "레넥",
      "악어"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "쉬움",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#유동적"
    ],
    "tier": "1티어",
    "stats": {
      "wr": 46.8,
      "pr": 6.47,
      "br": 4.61,
      "games": 1295
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 12계단 급상승",
      "resetHistory": false
    },
    "hard": [
      "럼블",
      "제이스",
      "바루스",
      "오로라"
    ],
    "counter": [
      "일라오이",
      "나서스",
      "케넨",
      "베인"
    ],
    "matchupStats": {},
    "note": "초반 근접 교전은 강하나 사거리 밖 일방 견제·포킹 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "렝가": {
    "id": "Rengar",
    "aliases": [
      "렝가",
      "고양이"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "암살자",
      "브루저"
    ],
    "difficulty": "어려움",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#사이드"
    ],
    "tier": "4티어",
    "stats": {
      "wr": 56.69,
      "pr": 0.63,
      "br": 1.87,
      "games": 127
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "다리우스",
      "워윅",
      "트런들"
    ],
    "counter": [
      "뽀삐"
    ],
    "matchupStats": {},
    "note": "부쉬 장악을 정면 맞다이 체급과 이동 차단으로 깨는 픽에 극약",
    "laneExtra": {},
    "rosterType": "joker"
  },
  "리븐": {
    "id": "Riven",
    "aliases": [
      "리븐"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "스커미셔",
      "브루저"
    ],
    "difficulty": "어려움",
    "timing": "중반",
    "playstyleTags": [
      "#유동적",
      "#사이드"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 51.69,
      "pr": 1.62,
      "br": 0.14,
      "games": 325
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "레넥톤",
      "뽀삐",
      "볼리베어",
      "케넨",
      "퀸"
    ],
    "counter": [
      "트린다미어",
      "가렌",
      "나서스",
      "우르곳",
      "제이스"
    ],
    "matchupStats": {
      "뽀삐": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "뽀삐 W(굳건한 태세)가 빠지기 전에는 모든 Q·E 돌진 진입을 자제하고 벽각을 피하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "레넥톤": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "분노 50 이상 레넥톤의 강화 W는 리븐 E 보호막을 부수므로 1~2렙 외엔 짧은 딜교만 하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "돌진기를 원천 차단하는 뽀삐(W)와 초반 맞다이·원거리 견제 강자에 주도권 상실",
    "laneExtra": {},
    "rosterType": "main"
  },
  "리산드라": {
    "id": "Lissandra",
    "aliases": [
      "리산",
      "얼음마녀"
    ],
    "damageType": "AP",
    "rangeType": "원거리",
    "roleTags": [
      "메이지"
    ],
    "difficulty": "보통",
    "timing": "중반",
    "playstyleTags": [
      "#한타",
      "#로밍"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 47.62,
      "pr": 0.73,
      "br": 2.12,
      "games": 147
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 고승률 조커픽",
      "resetHistory": false
    },
    "hard": [
      "볼리베어",
      "아칼리",
      "세트"
    ],
    "counter": [
      "그웬",
      "케일",
      "올라프"
    ],
    "matchupStats": {},
    "note": "유지력·강제 진입 브루저나 후반 스케일링이 뛰어난 사이드 픽에 취약",
    "laneExtra": {},
    "rosterType": "joker"
  },
  "마오카이": {
    "id": "Maokai",
    "aliases": [
      "마오",
      "나무"
    ],
    "damageType": "AP",
    "rangeType": "근접",
    "roleTags": [
      "탱커"
    ],
    "difficulty": "쉬움",
    "timing": "중반",
    "playstyleTags": [
      "#한타"
    ],
    "tier": "4티어",
    "stats": {
      "wr": 49.01,
      "pr": 0.75,
      "br": 0.17,
      "games": 151
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "그웬",
      "럼블",
      "일라오이",
      "피오라"
    ],
    "counter": [
      "레넥톤",
      "모데카이저"
    ],
    "matchupStats": {},
    "note": "체력 비례 피해와 고정 피해를 보유한 안티탱커·지속딜 브루저에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "말파이트": {
    "id": "Malphite",
    "aliases": [
      "말파",
      "돌덩이"
    ],
    "damageType": "AP",
    "rangeType": "근접",
    "roleTags": [
      "탱커"
    ],
    "difficulty": "쉬움",
    "timing": "중반",
    "playstyleTags": [
      "#한타"
    ],
    "tier": "1티어",
    "stats": {
      "wr": 51.82,
      "pr": 6.19,
      "br": 12.69,
      "games": 1239
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 3위 꿀챔",
      "resetHistory": false
    },
    "hard": [
      "사일러스",
      "사이온",
      "모데카이저",
      "럼블",
      "그라가스",
      "문도 박사"
    ],
    "counter": [
      "그웬",
      "나서스"
    ],
    "matchupStats": {
      "사일러스": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "사일러스가 말파 궁을 뺏으면 한타 가치가 역전되므로 선픽 금지, 밴 필수 상성입니다.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "AD 평타 기반 챔프의 대표 카운터이나 AP 지속딜과 체급 탱커 후픽에 극도로 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "모데카이저": {
    "id": "Mordekaiser",
    "aliases": [
      "모데",
      "깡통"
    ],
    "damageType": "AP",
    "rangeType": "근접",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "쉬움",
    "timing": "중반",
    "playstyleTags": [
      "#라인전",
      "#유동적"
    ],
    "tier": "1티어",
    "stats": {
      "wr": 52.32,
      "pr": 3.23,
      "br": 1.42,
      "games": 646
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 21계단 급상승",
      "resetHistory": false
    },
    "hard": [
      "올라프",
      "워윅",
      "트린다미어",
      "피오라"
    ],
    "counter": [
      "크산테",
      "볼리베어",
      "제이스"
    ],
    "matchupStats": {
      "올라프": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "올라프가 R을 미리 켜면 모데 궁이 막히고, 끌고 가도 맞다이가 밀리므로 방어구·존야로 버티며 올라프 R이 빠진 뒤 교전하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "정면 맞다이 체급이 더 높거나 군중 제어 면역·기동성으로 스킬을 흘리는 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "문도 박사": {
    "id": "DrMundo",
    "aliases": [
      "문도",
      "문도박사"
    ],
    "damageType": "혼합",
    "rangeType": "근접",
    "roleTags": [
      "탱커",
      "브루저"
    ],
    "difficulty": "쉬움",
    "timing": "후반",
    "playstyleTags": [
      "#사이드",
      "#한타"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 48.58,
      "pr": 2.82,
      "br": 0.41,
      "games": 564
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "아트록스",
      "그웬",
      "피오라",
      "요릭"
    ],
    "counter": [
      "요네",
      "이렐리아",
      "올라프",
      "일라오이"
    ],
    "matchupStats": {},
    "note": "체력 비례 피해·치유 감소 효율이 높은 브루저와 사이드 압박 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "바루스": {
    "id": "Varus",
    "aliases": [
      "바루스",
      "탑바루스"
    ],
    "damageType": "혼합",
    "rangeType": "원거리",
    "roleTags": [
      "원딜"
    ],
    "difficulty": "보통",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#한타"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 35.53,
      "pr": 0.76,
      "br": 0.88,
      "games": 152
    },
    "patchFlag": {
      "status": "nerf",
      "label": "최근 W 너프 여파",
      "resetHistory": false
    },
    "hard": [
      "잭스",
      "올라프",
      "야스오"
    ],
    "counter": [
      "이렐리아"
    ],
    "matchupStats": {},
    "note": "도주기가 없어 순간 돌진과 군중 제어 면역(저지불가)으로 붙는 근접 픽에 취약",
    "laneExtra": {},
    "rosterType": "joker"
  },
  "베인": {
    "id": "Vayne",
    "aliases": [
      "베인",
      "탑베인"
    ],
    "damageType": "AD",
    "rangeType": "원거리",
    "roleTags": [
      "원딜",
      "스커미셔"
    ],
    "difficulty": "어려움",
    "timing": "후반",
    "playstyleTags": [
      "#라인전",
      "#사이드"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 46.55,
      "pr": 1.95,
      "br": 2.31,
      "games": 391
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "말파이트",
      "티모"
    ],
    "counter": [
      "나서스",
      "블라디미르"
    ],
    "matchupStats": {
      "말파이트": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "말파이트 Q 견제와 6렙 궁 킬각에 극약. 마법 저항력과 흡혈 낫을 빠르게 섞어야 버팁니다.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      }
    },
    "note": "타겟팅 견제·실명·공속 감소 스킬로 평타 카이팅을 봉쇄하는 픽에 무력",
    "laneExtra": {},
    "rosterType": "main"
  },
  "볼리베어": {
    "id": "Volibear",
    "aliases": [
      "볼베",
      "곰"
    ],
    "damageType": "혼합",
    "rangeType": "근접",
    "roleTags": [
      "브루저",
      "탱커"
    ],
    "difficulty": "쉬움",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#유동적"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 53.25,
      "pr": 3.23,
      "br": 1.13,
      "games": 646
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "잭스",
      "제이스"
    ],
    "counter": [
      "아칼리",
      "케넨",
      "나르",
      "티모"
    ],
    "matchupStats": {
      "잭스": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "잭스 반격(E)에 볼베 Q 스턴과 W가 모두 막힙니다. E가 빠진 뒤에 Q로 추격하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      }
    },
    "note": "평타·Q·W를 차단하는 잭스(E)와 거리 유지형 원거리 포킹에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "블라디미르": {
    "id": "Vladimir",
    "aliases": [
      "블라디",
      "모기"
    ],
    "damageType": "AP",
    "rangeType": "원거리",
    "roleTags": [
      "메이지"
    ],
    "difficulty": "보통",
    "timing": "후반",
    "playstyleTags": [
      "#한타",
      "#사이드"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 43.22,
      "pr": 1.18,
      "br": 0.42,
      "games": 236
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "요릭",
      "럼블"
    ],
    "counter": [
      "이렐리아",
      "나서스",
      "암베사",
      "라이즈"
    ],
    "matchupStats": {},
    "note": "초반 웨이브 장악력이 강하고 웅덩이(W) 공백을 파고드는 돌진 픽에 압박받음",
    "laneExtra": {},
    "rosterType": "main"
  },
  "뽀삐": {
    "id": "Poppy",
    "aliases": [
      "뽀삐"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "탱커"
    ],
    "difficulty": "보통",
    "timing": "중반",
    "playstyleTags": [
      "#한타",
      "#유동적"
    ],
    "tier": "1티어",
    "stats": {
      "wr": 53.41,
      "pr": 1.32,
      "br": 9.57,
      "games": 264
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 9위(승률 53.7%)",
      "resetHistory": false
    },
    "hard": [
      "갱플랭크",
      "럼블",
      "워윅",
      "올라프"
    ],
    "counter": [
      "다리우스",
      "가렌",
      "케넨",
      "블라디미르"
    ],
    "matchupStats": {},
    "note": "돌진기 차단 후픽으로 강력하나 화약통·AP 지속딜·정면 맞다이 강자에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "사이온": {
    "id": "Sion",
    "aliases": [
      "사이온"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "탱커"
    ],
    "difficulty": "보통",
    "timing": "후반",
    "playstyleTags": [
      "#한타",
      "#사이드"
    ],
    "tier": "1티어",
    "stats": {
      "wr": 52.48,
      "pr": 3.93,
      "br": 0.65,
      "games": 787
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 11위 꿀챔",
      "resetHistory": false
    },
    "hard": [
      "야스오"
    ],
    "counter": [
      "일라오이",
      "그웬",
      "초가스",
      "자헨",
      "요네",
      "아트록스"
    ],
    "matchupStats": {},
    "note": "Q(대량 학살 강타) 차징을 끊거나 체력 비례 피해를 넣는 지속딜러에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "사일러스": {
    "id": "Sylas",
    "aliases": [
      "사일",
      "사일러스"
    ],
    "damageType": "AP",
    "rangeType": "근접",
    "roleTags": [
      "브루저",
      "암살자"
    ],
    "difficulty": "어려움",
    "timing": "중반",
    "playstyleTags": [
      "#한타",
      "#유동적"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 45.65,
      "pr": 1.61,
      "br": 24.65,
      "games": 322
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "다리우스",
      "워윅",
      "볼리베어"
    ],
    "counter": [
      "일라오이",
      "세트",
      "판테온",
      "뽀삐",
      "제이스"
    ],
    "matchupStats": {},
    "note": "초반 1:1 체급이 강한 정통 탑 브루저 상대로 라인전 열세",
    "laneExtra": {},
    "rosterType": "main"
  },
  "세트": {
    "id": "Sett",
    "aliases": [
      "세트",
      "주먹"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "쉬움",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#한타"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 50.7,
      "pr": 3.23,
      "br": 0.59,
      "games": 647
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "볼리베어",
      "레넥톤"
    ],
    "counter": [
      "모데카이저",
      "아트록스",
      "제이스",
      "티모",
      "베인"
    ],
    "matchupStats": {},
    "note": "초반 정면 맞다이 체급이 밀리지 않는 브루저와 거리 유지형 원거리 견제에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "쉔": {
    "id": "Shen",
    "aliases": [
      "쉔"
    ],
    "damageType": "혼합",
    "rangeType": "근접",
    "roleTags": [
      "탱커"
    ],
    "difficulty": "보통",
    "timing": "초반",
    "playstyleTags": [
      "#로밍",
      "#한타"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 49.01,
      "pr": 1.76,
      "br": 0.21,
      "games": 353
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "요릭",
      "모데카이저",
      "나르"
    ],
    "counter": [
      "아트록스",
      "가렌",
      "다리우스",
      "럼블",
      "제이스",
      "라이즈"
    ],
    "matchupStats": {
      "요릭": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "궁극기 로밍 한 번에 1~2차 포탑이 통째로 날아가므로 웨이브를 끝까지 민 뒤에만 합류하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "궁극기 로밍 시 포탑 채굴 속도가 압도적인 사이드 픽(요릭 등)에 치명적",
    "laneExtra": {},
    "rosterType": "main"
  },
  "스카너": {
    "id": "Skarner",
    "aliases": [
      "스카너",
      "전갈"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "탱커"
    ],
    "difficulty": "보통",
    "timing": "중반",
    "playstyleTags": [
      "#한타"
    ],
    "tier": "4티어",
    "stats": {
      "wr": 53.06,
      "pr": 0.24,
      "br": 0.16,
      "games": 49
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "모데카이저",
      "럼블"
    ],
    "counter": [],
    "matchupStats": {},
    "note": "AP 지속딜 브루저와 고정·체력 비례 피해 기반 안티탱커에 취약",
    "laneExtra": {},
    "rosterType": "joker"
  },
  "신 짜오": {
    "id": "XinZhao",
    "aliases": [
      "신짜오",
      "짜오"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "쉬움",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#유동적"
    ],
    "tier": "4티어",
    "stats": {
      "wr": 49.38,
      "pr": 0.4,
      "br": 0.87,
      "games": 81
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "볼리베어",
      "잭스",
      "세트"
    ],
    "counter": [
      "워윅"
    ],
    "matchupStats": {},
    "note": "탑 채용 시 순수 맞다이 체급이 더 높은 정통 브루저에 밀림",
    "laneExtra": {},
    "rosterType": "joker"
  },
  "신지드": {
    "id": "Singed",
    "aliases": [
      "신지드",
      "방귀"
    ],
    "damageType": "AP",
    "rangeType": "근접",
    "roleTags": [
      "브루저",
      "탱커"
    ],
    "difficulty": "보통",
    "timing": "중반",
    "playstyleTags": [
      "#한타",
      "#로밍"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 54.28,
      "pr": 2.39,
      "br": 0.74,
      "games": 479
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 잭스 카운터 부상",
      "resetHistory": false
    },
    "hard": [
      "다리우스",
      "럼블",
      "갱플랭크",
      "베인"
    ],
    "counter": [
      "제이스",
      "케넨",
      "라이즈"
    ],
    "matchupStats": {},
    "note": "원거리 카이팅·둔화 픽과 초반 웨이브 주도권이 강한 브루저에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "아칼리": {
    "id": "Akali",
    "aliases": [
      "아칼리"
    ],
    "damageType": "AP",
    "rangeType": "근접",
    "roleTags": [
      "암살자"
    ],
    "difficulty": "어려움",
    "timing": "중반",
    "playstyleTags": [
      "#유동적",
      "#사이드"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 48.02,
      "pr": 3.65,
      "br": 19.86,
      "games": 731
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "판테온"
    ],
    "counter": [
      "사이온"
    ],
    "matchupStats": {},
    "note": "장막(W) 안에서도 위협적인 확정 CC·광역기 보유 픽과 체급 탱커에 까다로움",
    "laneExtra": {},
    "rosterType": "main"
  },
  "아트록스": {
    "id": "Aatrox",
    "aliases": [
      "아트",
      "아트록스"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "보통",
    "timing": "중반",
    "playstyleTags": [
      "#한타",
      "#유동적"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 48.62,
      "pr": 6.15,
      "br": 2.73,
      "games": 1232
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "요릭"
    ],
    "counter": [
      "이렐리아",
      "그웬",
      "제이스"
    ],
    "matchupStats": {},
    "note": "Q 끝자락 거리 조절을 무너뜨리는 기동성 브루저와 소환수 압박(요릭)에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "암베사": {
    "id": "Ambessa",
    "aliases": [
      "암베사"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저",
      "스커미셔"
    ],
    "difficulty": "어려움",
    "timing": "중반",
    "playstyleTags": [
      "#사이드",
      "#한타"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 48.78,
      "pr": 6.36,
      "br": 2.98,
      "games": 1273
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "레넥톤",
      "카시오페아"
    ],
    "counter": [
      "이렐리아",
      "요릭",
      "워윅",
      "제이스"
    ],
    "matchupStats": {
      "레넥톤": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "강화 W로 보호막(W)이 깨지므로 레넥톤 분노 50 미만일 때만 짧게 딜교하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "이렐리아": {
        "wr": null,
        "delta2": null,
        "gd15": -1324,
        "games": null,
        "patches": null,
        "tip": "이렐리아 4스택 타이밍에는 맞딜을 피하고 W 보호막으로 핵심 딜만 받아내세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "이동기를 묶거나 짧은 순간 폭딜·보호막 파괴로 맞딜을 끊는 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "애니비아": {
    "id": "Anivia",
    "aliases": [
      "애니비아",
      "빙닭"
    ],
    "damageType": "AP",
    "rangeType": "원거리",
    "roleTags": [
      "메이지"
    ],
    "difficulty": "보통",
    "timing": "중반",
    "playstyleTags": [
      "#한타"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 51.87,
      "pr": 1.07,
      "br": 2.39,
      "games": 214
    },
    "patchFlag": {
      "status": null,
      "label": "조커픽",
      "resetHistory": false
    },
    "hard": [
      "클레드",
      "요릭",
      "암베사"
    ],
    "counter": [
      "아트록스",
      "아칼리",
      "카밀",
      "피오라"
    ],
    "matchupStats": {},
    "note": "벽 넘기·궁극기 차단·기동성이 뛰어난 브루저에 취약",
    "laneExtra": {},
    "rosterType": "joker"
  },
  "야스오": {
    "id": "Yasuo",
    "aliases": [
      "야스오",
      "야소",
      "과학"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "스커미셔"
    ],
    "difficulty": "어려움",
    "timing": "중반",
    "playstyleTags": [
      "#사이드",
      "#유동적"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 50.79,
      "pr": 2.52,
      "br": 19.5,
      "games": 504
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "잭스",
      "레넥톤"
    ],
    "counter": [
      "볼리베어",
      "쉔"
    ],
    "matchupStats": {},
    "note": "근접 확정 CC와 평타 무효화(잭스 E) 보유 브루저에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "오공": {
    "id": "MonkeyKing",
    "aliases": [
      "오공",
      "원숭이",
      "wukong",
      "우콩"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "보통",
    "timing": "중반",
    "playstyleTags": [
      "#한타",
      "#유동적"
    ],
    "tier": "4티어",
    "stats": {
      "wr": 51.71,
      "pr": 1.02,
      "br": 4.73,
      "games": 205
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "모데카이저"
    ],
    "counter": [
      "볼리베어",
      "잭스",
      "말파이트",
      "럼블",
      "일라오이"
    ],
    "matchupStats": {},
    "note": "방어력 효율이 떨어지는 AP 브루저(모데카이저·럼블)와 맞다이 우위 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "오로라": {
    "id": "Aurora",
    "aliases": [
      "오로라",
      "토끼"
    ],
    "damageType": "AP",
    "rangeType": "원거리",
    "roleTags": [
      "메이지",
      "암살자"
    ],
    "difficulty": "보통",
    "timing": "중반",
    "playstyleTags": [
      "#한타",
      "#라인전"
    ],
    "tier": "4티어",
    "stats": {
      "wr": 51.7,
      "pr": 0.73,
      "br": 0.54,
      "games": 147
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "이렐리아",
      "케넨",
      "카르마"
    ],
    "counter": [
      "제이스",
      "아칼리",
      "요네"
    ],
    "matchupStats": {},
    "note": "순간 돌진 브루저와 더 긴 사거리의 원거리 견제 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "오른": {
    "id": "Ornn",
    "aliases": [
      "오른",
      "대장장이"
    ],
    "damageType": "혼합",
    "rangeType": "근접",
    "roleTags": [
      "탱커"
    ],
    "difficulty": "보통",
    "timing": "후반",
    "playstyleTags": [
      "#한타"
    ],
    "tier": "1티어",
    "stats": {
      "wr": 53.52,
      "pr": 2.48,
      "br": 0.12,
      "games": 497
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 24계단 급상승",
      "resetHistory": false
    },
    "hard": [
      "일라오이",
      "워윅",
      "피오라"
    ],
    "counter": [
      "다리우스",
      "뽀삐",
      "이렐리아",
      "요네"
    ],
    "matchupStats": {
      "요네": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "요네 Q3타 에어본을 오른 W(저지불가)로 씹어야 반격 각이 나옵니다.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      }
    },
    "note": "체력 비례 피해·유지력 브루저와 고정 피해 스커미셔에 라인전 열세",
    "laneExtra": {},
    "rosterType": "main"
  },
  "올라프": {
    "id": "Olaf",
    "aliases": [
      "올라프"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "쉬움",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#사이드"
    ],
    "tier": "1티어",
    "stats": {
      "wr": 52.02,
      "pr": 5.57,
      "br": 7.51,
      "games": 1115
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "아칼리"
    ],
    "counter": [
      "크산테",
      "잭스",
      "피오라"
    ],
    "matchupStats": {
      "아칼리": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "장막(W)이 켜지면 궁극기 지속 시간이 끊기므로 장막이 빠진 뒤 궁+유체화를 켜세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "궁극기 지속 시간을 장막(아칼리)·회피/이동기로 흘리는 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "요네": {
    "id": "Yone",
    "aliases": [
      "요네"
    ],
    "damageType": "혼합",
    "rangeType": "근접",
    "roleTags": [
      "스커미셔"
    ],
    "difficulty": "보통",
    "timing": "후반",
    "playstyleTags": [
      "#사이드",
      "#한타"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 47.38,
      "pr": 8.86,
      "br": 13.43,
      "games": 1775
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "이렐리아",
      "잭스",
      "아칼리"
    ],
    "counter": [
      "레넥톤"
    ],
    "matchupStats": {},
    "note": "초반 라인전 압박이 극심한 돌진형 브루저·암살자에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "요릭": {
    "id": "Yorick",
    "aliases": [
      "요릭",
      "삽"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "쉬움",
    "timing": "중반",
    "playstyleTags": [
      "#사이드"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 46.39,
      "pr": 2.42,
      "br": 3.84,
      "games": 485
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "이렐리아",
      "요네"
    ],
    "counter": [
      "그웬",
      "잭스"
    ],
    "matchupStats": {
      "이렐리아": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "구울이 이렐리아 Q 스택 먹이가 되므로 6렙 전 무리한 E 소환을 자제하고 덤불 조끼를 고려하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "구울을 스택·이동기 발판으로 활용하는 이렐리아와 기동성·지속딜 스커미셔에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "우디르": {
    "id": "Udyr",
    "aliases": [
      "우디르",
      "우딜"
    ],
    "damageType": "혼합",
    "rangeType": "근접",
    "roleTags": [
      "탱커",
      "브루저"
    ],
    "difficulty": "보통",
    "timing": "중반",
    "playstyleTags": [
      "#유동적",
      "#사이드"
    ],
    "tier": "4티어",
    "stats": {
      "wr": 49.51,
      "pr": 0.51,
      "br": 0.14,
      "games": 103
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "제이스",
      "바루스"
    ],
    "counter": [
      "다리우스",
      "그웬",
      "나르"
    ],
    "matchupStats": {},
    "note": "뚜벅이 특성상 거리 조절·카이팅이 뛰어난 원거리 픽에 극약",
    "laneExtra": {},
    "rosterType": "joker"
  },
  "우르곳": {
    "id": "Urgot",
    "aliases": [
      "우르곳",
      "게",
      "우가"
    ],
    "damageType": "AD",
    "rangeType": "원거리",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "쉬움",
    "timing": "중반",
    "playstyleTags": [
      "#유동적",
      "#사이드"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 55.24,
      "pr": 1.24,
      "br": 0.14,
      "games": 248
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 잭스 카운터 부각",
      "resetHistory": false
    },
    "hard": [
      "올라프"
    ],
    "counter": [
      "요릭",
      "이렐리아"
    ],
    "matchupStats": {},
    "note": "궁극기(R) 처형을 저지불가로 씹는 올라프와 소환수·기동성 브루저에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "워윅": {
    "id": "Warwick",
    "aliases": [
      "워윅",
      "늑대"
    ],
    "damageType": "혼합",
    "rangeType": "근접",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "쉬움",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#사이드"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 51.59,
      "pr": 1.57,
      "br": 0.47,
      "games": 314
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "케넨",
      "베인"
    ],
    "counter": [
      "볼리베어",
      "잭스",
      "바루스"
    ],
    "matchupStats": {},
    "note": "원거리 카이팅·치유 감소와 근접 맞다이 최상위권(볼리베어·잭스)에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "이렐리아": {
    "id": "Irelia",
    "aliases": [
      "이렐",
      "이렐리아"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저",
      "스커미셔"
    ],
    "difficulty": "어려움",
    "timing": "중반",
    "playstyleTags": [
      "#라인전",
      "#사이드"
    ],
    "tier": "1티어",
    "stats": {
      "wr": 50.73,
      "pr": 6.52,
      "br": 25.2,
      "games": 1305
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 2위 꿀챔",
      "resetHistory": false
    },
    "hard": [
      "볼리베어",
      "잭스",
      "워윅",
      "세트",
      "트린다미어"
    ],
    "counter": [
      "레넥톤",
      "말파이트"
    ],
    "matchupStats": {
      "볼리베어": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "볼베 W 표식이 찍히면 절대 장기전을 하지 말고 미니언 Q로 빠져나오세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "레넥톤": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "레넥톤 강화 W 스턴을 이렐리아 W(피해 감소)로 받아내는 타이밍이 핵심입니다.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "4스택 맞다이에서도 밀리지 않는 초반 최상위 체급 브루저와 평타 차단 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "일라오이": {
    "id": "Illaoi",
    "aliases": [
      "일라",
      "문어",
      "촉수"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "쉬움",
    "timing": "중반",
    "playstyleTags": [
      "#라인전",
      "#사이드"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 56.2,
      "pr": 1.81,
      "br": 1.3,
      "games": 363
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "요릭",
      "케넨",
      "카시오페아"
    ],
    "counter": [
      "제이스",
      "티모",
      "라이즈",
      "베인"
    ],
    "matchupStats": {
      "요릭": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "요릭 구울이 일라오이 E(영혼의 시험)를 막아주므로 구울이 없을 때만 E를 던지세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "E(영혼의 시험)를 소환수로 막는 요릭과 사거리 밖 원거리 지속딜 픽에 무력",
    "laneExtra": {},
    "rosterType": "main"
  },
  "자크": {
    "id": "Zac",
    "aliases": [
      "자크",
      "젤리"
    ],
    "damageType": "AP",
    "rangeType": "근접",
    "roleTags": [
      "탱커"
    ],
    "difficulty": "보통",
    "timing": "중반",
    "playstyleTags": [
      "#한타"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 53.28,
      "pr": 0.61,
      "br": 0.64,
      "games": 122
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "모데카이저",
      "볼리베어",
      "일라오이"
    ],
    "counter": [
      "다리우스",
      "럼블",
      "크산테",
      "베인"
    ],
    "matchupStats": {},
    "note": "젤리 회수를 방해하거나 지속전 체급이 압도적인 브루저에 취약",
    "laneExtra": {},
    "rosterType": "joker"
  },
  "자헨": {
    "id": "Zaahen",
    "aliases": [
      "자헨"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "보통",
    "timing": "중반",
    "playstyleTags": [
      "#유동적",
      "#라인전"
    ],
    "tier": "1티어",
    "stats": {
      "wr": 49.42,
      "pr": 4.33,
      "br": 0.74,
      "games": 866
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 14위 꿀챔(벼폭검 너프 수혜)",
      "resetHistory": false
    },
    "hard": [
      "잭스",
      "볼리베어",
      "티모",
      "베인"
    ],
    "counter": [
      "말파이트",
      "워윅",
      "올라프",
      "제이스"
    ],
    "matchupStats": {
      "티모": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "실명(Q)에 딜이 끊기므로 선 2렙이나 정글 갱킹 없이는 무리한 진입을 피하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "평타 차단·실명 픽과 사거리 밖에서 카이팅하는 원거리 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "잭스": {
    "id": "Jax",
    "aliases": [
      "잭스"
    ],
    "damageType": "혼합",
    "rangeType": "근접",
    "roleTags": [
      "스커미셔",
      "브루저"
    ],
    "difficulty": "보통",
    "timing": "후반",
    "playstyleTags": [
      "#사이드",
      "#유동적"
    ],
    "tier": "1티어",
    "stats": {
      "wr": 49.3,
      "pr": 9.21,
      "br": 16.01,
      "games": 1844
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "가렌",
      "뽀삐",
      "일라오이",
      "케넨"
    ],
    "counter": [
      "말파이트",
      "판테온",
      "아칼리",
      "제이스",
      "블라디미르"
    ],
    "matchupStats": {
      "가렌": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "반격(E)으로 가렌 Q는 막지만 심판(E)은 못 막습니다. 가렌 E가 돌 때는 Q로 빠져나오세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "말파이트": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "말파이트 E 공속 감소가 치명적이므로 착취·짧은 W 딜교 위주로 버티세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      }
    },
    "note": "반격(E)에 막히지 않는 스킬 딜 브루저와 도약(Q)을 끊는 뽀삐·원거리 견제에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "제드": {
    "id": "Zed",
    "aliases": [
      "제드",
      "탑제드"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "암살자"
    ],
    "difficulty": "어려움",
    "timing": "중반",
    "playstyleTags": [
      "#사이드",
      "#유동적"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 47.18,
      "pr": 0.71,
      "br": 23.32,
      "games": 142
    },
    "patchFlag": {
      "status": "nerf",
      "label": "26.23 벼락폭풍검 너프 직격탄",
      "resetHistory": false
    },
    "hard": [
      "말파이트",
      "가렌",
      "초가스"
    ],
    "counter": [
      "이렐리아",
      "리산드라",
      "아칼리",
      "레넥톤"
    ],
    "matchupStats": {},
    "note": "방어력 탱커와 초반 체급이 높은 브루저 상대로 킬각이 차단됨",
    "laneExtra": {},
    "rosterType": "joker"
  },
  "제이스": {
    "id": "Jayce",
    "aliases": [
      "제이스"
    ],
    "damageType": "AD",
    "rangeType": "원거리",
    "roleTags": [
      "브루저",
      "딜러"
    ],
    "difficulty": "어려움",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#사이드"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 47.74,
      "pr": 10.37,
      "br": 23.43,
      "games": 2076
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "요릭",
      "이렐리아"
    ],
    "counter": [],
    "matchupStats": {
      "이렐리아": {
        "wr": null,
        "delta2": null,
        "gd15": -830,
        "games": null,
        "patches": null,
        "tip": "라인을 밀면 쫓겨 죽으므로 웨이브를 당겨서 포탑 앞을 유지하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "해머 E 밀치기 이후에도 재진입이 가능한 돌진 브루저(이렐리아)와 소환수 압박(요릭)에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "초가스": {
    "id": "Chogath",
    "aliases": [
      "초가스",
      "초가"
    ],
    "damageType": "AP",
    "rangeType": "근접",
    "roleTags": [
      "탱커"
    ],
    "difficulty": "쉬움",
    "timing": "후반",
    "playstyleTags": [
      "#한타"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 50.46,
      "pr": 1.08,
      "br": 0.84,
      "games": 216
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "모데카이저",
      "올라프",
      "베인"
    ],
    "counter": [],
    "matchupStats": {},
    "note": "체력 비례 피해와 지속전 체급이 강한 브루저·원거리 카이팅에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "카밀": {
    "id": "Camille",
    "aliases": [
      "카밀"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "스커미셔",
      "브루저"
    ],
    "difficulty": "어려움",
    "timing": "후반",
    "playstyleTags": [
      "#사이드",
      "#유동적"
    ],
    "tier": "1티어",
    "stats": {
      "wr": 51.26,
      "pr": 5.76,
      "br": 1.25,
      "games": 1153
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "모데카이저",
      "잭스",
      "레넥톤",
      "볼리베어",
      "티모"
    ],
    "counter": [
      "다리우스",
      "워윅",
      "제이스"
    ],
    "matchupStats": {
      "잭스": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "카밀 Q2타 고정 피해가 잭스 반격(E)에 막힙니다. 잭스 E가 돌 때 E(갈고리)로 빠지세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      }
    },
    "note": "평타 차단(잭스·티모)과 초반 정면 맞다이 체급이 강한 브루저에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "카시오페아": {
    "id": "Cassiopeia",
    "aliases": [
      "카시",
      "뱀"
    ],
    "damageType": "AP",
    "rangeType": "원거리",
    "roleTags": [
      "메이지"
    ],
    "difficulty": "어려움",
    "timing": "후반",
    "playstyleTags": [
      "#한타",
      "#라인전"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 50.0,
      "pr": 0.58,
      "br": 2.04,
      "games": 116
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "올라프"
    ],
    "counter": [],
    "matchupStats": {},
    "note": "독 장판(W) 위에서도 군중 제어 면역으로 돌진하는 올라프가 천적",
    "laneExtra": {},
    "rosterType": "joker"
  },
  "케넨": {
    "id": "Kennen",
    "aliases": [
      "케넨",
      "피카츄"
    ],
    "damageType": "AP",
    "rangeType": "원거리",
    "roleTags": [
      "메이지"
    ],
    "difficulty": "보통",
    "timing": "중반",
    "playstyleTags": [
      "#한타",
      "#라인전"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 49.12,
      "pr": 3.4,
      "br": 2.85,
      "games": 680
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "나서스",
      "요릭",
      "제이스"
    ],
    "counter": [
      "이렐리아"
    ],
    "matchupStats": {},
    "note": "유지력·라인 푸시 압박(요릭·나서스)과 맞포킹(제이스)에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "케일": {
    "id": "Kayle",
    "aliases": [
      "케일",
      "천사"
    ],
    "damageType": "혼합",
    "rangeType": "원거리",
    "roleTags": [
      "스커미셔",
      "딜러"
    ],
    "difficulty": "보통",
    "timing": "후반",
    "playstyleTags": [
      "#한타",
      "#사이드"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 49.36,
      "pr": 1.16,
      "br": 0.25,
      "games": 233
    },
    "patchFlag": {
      "status": "buff",
      "label": "최근 Q·R 쿨 버프",
      "resetHistory": false
    },
    "hard": [
      "이렐리아",
      "잭스",
      "나서스",
      "럼블",
      "제이스",
      "티모"
    ],
    "counter": [
      "라이즈"
    ],
    "matchupStats": {},
    "note": "초반 약한 체급을 다이브·강한 추격으로 응징하는 돌진·견제 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "퀸": {
    "id": "Quinn",
    "aliases": [
      "퀸",
      "새"
    ],
    "damageType": "AD",
    "rangeType": "원거리",
    "roleTags": [
      "원딜",
      "암살자"
    ],
    "difficulty": "보통",
    "timing": "초반",
    "playstyleTags": [
      "#로밍",
      "#라인전"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 53.33,
      "pr": 0.75,
      "br": 0.45,
      "games": 150
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "말파이트",
      "럼블",
      "이렐리아"
    ],
    "counter": [
      "요릭",
      "사이온",
      "티모"
    ],
    "matchupStats": {
      "이렐리아": {
        "wr": null,
        "delta2": null,
        "gd15": -1932,
        "games": null,
        "patches": null,
        "tip": "퀸 E(공중제비)를 써도 이렐리아 Q로 바로 따라붙습니다. 6렙 전 타워 앞 파밍 후 로밍으로 푸세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "티모": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "실명(Q)이 빠지기 전엔 정면 평타 딜교를 피하고 시야 확보 후 로밍을 노리세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "돌진·로밍을 따라잡는 이렐리아와 방어력 탱커(말파이트)·지속딜 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "크산테": {
    "id": "KSante",
    "aliases": [
      "크산",
      "산테"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "탱커",
      "브루저"
    ],
    "difficulty": "어려움",
    "timing": "중반",
    "playstyleTags": [
      "#한타",
      "#유동적"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 48.72,
      "pr": 8.57,
      "br": 5.27,
      "games": 1716
    },
    "patchFlag": {
      "status": "buff",
      "label": "26.23 W 버프",
      "resetHistory": false
    },
    "hard": [],
    "counter": [
      "뽀삐",
      "일라오이",
      "요릭",
      "나르",
      "베인"
    ],
    "matchupStats": {
      "나르": {
        "wr": null,
        "delta2": null,
        "gd15": -563,
        "games": null,
        "patches": null,
        "tip": "도란 방패+재바로 버티며 6렙 이후 벽각을 노리세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "돌진 차단(뽀삐)과 체력 비례·원거리 카이팅·소환수 압박 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "클레드": {
    "id": "Kled",
    "aliases": [
      "클레드",
      "스칼"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "보통",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#로밍"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 53.08,
      "pr": 1.95,
      "br": 0.7,
      "games": 390
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "피오라",
      "바루스"
    ],
    "counter": [
      "볼리베어",
      "잭스",
      "말파이트",
      "뽀삐",
      "가렌",
      "케넨"
    ],
    "matchupStats": {
      "피오라": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "클레드 Q 밧줄 당겨지는 타이밍이 피오라 응수(W) 확정 기절 각이므로 선픽을 피하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "Q 밧줄 응수(피오라) 및 재탑승 차단·처형 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "탐 켄치": {
    "id": "TahmKench",
    "aliases": [
      "탐켄치",
      "켄치",
      "메기"
    ],
    "damageType": "AP",
    "rangeType": "근접",
    "roleTags": [
      "탱커"
    ],
    "difficulty": "쉬움",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#한타"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 51.85,
      "pr": 0.81,
      "br": 0.31,
      "games": 162
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "요릭"
    ],
    "counter": [
      "일라오이",
      "베인"
    ],
    "matchupStats": {},
    "note": "소환수로 Q(혀 채찍) 각을 원천 차단하는 요릭과 원거리·체력 비례 딜러에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "트런들": {
    "id": "Trundle",
    "aliases": [
      "트런들",
      "트롤"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저"
    ],
    "difficulty": "쉬움",
    "timing": "초반",
    "playstyleTags": [
      "#사이드",
      "#라인전"
    ],
    "tier": "3티어",
    "stats": {
      "wr": 45.45,
      "pr": 0.82,
      "br": 0.12,
      "games": 165
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "볼리베어",
      "잭스",
      "나르"
    ],
    "counter": [
      "아칼리"
    ],
    "matchupStats": {},
    "note": "평타 차단(잭스)·초반 맞다이 강자(볼리베어)와 원거리 카이팅(나르)에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "트린다미어": {
    "id": "Tryndamere",
    "aliases": [
      "트린",
      "트린다"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "스커미셔"
    ],
    "difficulty": "쉬움",
    "timing": "중반",
    "playstyleTags": [
      "#사이드"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 53.63,
      "pr": 2.48,
      "br": 1.16,
      "games": 496
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "볼리베어",
      "퀸",
      "베인"
    ],
    "counter": [
      "말파이트",
      "크산테",
      "워윅"
    ],
    "matchupStats": {},
    "note": "실명·원거리 카이팅과 초반 맞다이 강자(볼리베어)·방어력 탱커에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "티모": {
    "id": "Teemo",
    "aliases": [
      "티모",
      "버섯"
    ],
    "damageType": "AP",
    "rangeType": "원거리",
    "roleTags": [
      "원딜",
      "메이지"
    ],
    "difficulty": "쉬움",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#사이드"
    ],
    "tier": "2티어",
    "stats": {
      "wr": 50.79,
      "pr": 2.86,
      "br": 4.97,
      "games": 573
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "올라프",
      "라이즈",
      "카시오페아"
    ],
    "counter": [
      "사이온",
      "나서스"
    ],
    "matchupStats": {
      "사이온": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": null,
        "tip": "사이온 E 둔화 후 Q 차징에 맞으면 킬각이 나오므로 W 이속으로 옆으로 피하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      }
    },
    "note": "군중 제어 면역 돌진(올라프)과 사거리·스킬 딜 위주 메이지에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "판테온": {
    "id": "Pantheon",
    "aliases": [
      "판테",
      "빵테"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "브루저",
      "암살자"
    ],
    "difficulty": "쉬움",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#로밍"
    ],
    "tier": "1티어",
    "stats": {
      "wr": 50.84,
      "pr": 3.56,
      "br": 4.83,
      "games": 712
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "말파이트",
      "올라프"
    ],
    "counter": [
      "크산테",
      "요릭"
    ],
    "matchupStats": {},
    "note": "방어력 탱커(말파이트)와 W 기절을 무시하는 저지불가 브루저(올라프)에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "피오라": {
    "id": "Fiora",
    "aliases": [
      "피오라"
    ],
    "damageType": "AD",
    "rangeType": "근접",
    "roleTags": [
      "스커미셔"
    ],
    "difficulty": "어려움",
    "timing": "후반",
    "playstyleTags": [
      "#사이드"
    ],
    "tier": "1티어",
    "stats": {
      "wr": 51.36,
      "pr": 5.7,
      "br": 5.82,
      "games": 1141
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "퀸",
      "베인",
      "바루스"
    ],
    "counter": [
      "말파이트",
      "세트",
      "제이스"
    ],
    "matchupStats": {},
    "note": "응수(W) 심리전을 피하며 사거리 밖에서 일방 견제하는 원거리 픽에 취약",
    "laneExtra": {},
    "rosterType": "main"
  },
  "하이머딩거": {
    "id": "Heimerdinger",
    "aliases": [
      "딩거",
      "하딩",
      "하이머"
    ],
    "damageType": "AP",
    "rangeType": "원거리",
    "roleTags": [
      "메이지"
    ],
    "difficulty": "보통",
    "timing": "초반",
    "playstyleTags": [
      "#라인전",
      "#사이드"
    ],
    "tier": "4티어",
    "stats": {
      "wr": 47.23,
      "pr": 1.17,
      "br": 1.97,
      "games": 235
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "야스오"
    ],
    "counter": [
      "갱플랭크",
      "나서스",
      "라이즈"
    ],
    "matchupStats": {},
    "note": "포탑을 장막·스택·원거리 스킬로 손쉽게 지우는 픽에 취약",
    "laneExtra": {},
    "rosterType": "joker"
  }
}
};

(function bindAndValidateTopData() {
  const topBundle = window.BANPICK_DATA.top;
  const rawChampions = topBundle.champions;
  const externalMap = topBundle.externalChampions || {};

  window.PATCH_VERSION_TOP = topBundle.meta.patch;
  window.DATA_TOP_VERSION = topBundle.meta.dataVersion || topBundle.meta.schemaVersion;

  const idMap = {};
  Object.keys(rawChampions).forEach((name) => {
    idMap[name] = rawChampions[name].id;
  });
  Object.keys(externalMap).forEach((name) => {
    idMap[name] = externalMap[name].id;
  });
  window.CHAMPION_ID_MAP_TOP = idMap;

  const normalizedObj = {};
  const normalizedArr = [];
  const warnings = [];

  Object.keys(rawChampions).forEach((name) => {
    const c = rawChampions[name];

    ["hard", "counter"].forEach((key) => {
      (c[key] || []).forEach((target) => {
        if (!rawChampions[target] && !externalMap[target]) {
          warnings.push(`[data_top.js] "${name}"의 ${key} 항목에 미등록 챔피언 "${target}" 발견`);
        }
      });
    });

    const entry = {
      name: name,
      id: c.id,
      en: c.id,
      rosterType: c.rosterType || "main",
      aliases: c.aliases || [],
      damageType: c.damageType,
      rangeType: c.rangeType,
      roleTags: c.roleTags || [],
      difficulty: c.difficulty,
      timing: c.timing,
      playstyleTags: c.playstyleTags || [],
      tier: c.tier,
      stats: c.stats || { wr: null, pr: null, br: null, games: null },
      patchFlag: c.patchFlag || { status: null, label: null, resetHistory: false },
      hard: c.hard || [],
      soft: c.counter || [],
      counter: c.counter || [],
      counters: c.counter || [],
      matchupStats: c.matchupStats || {},
      note: c.note || "",
      memo: c.note || "",
      laneExtra: c.laneExtra || {}
    };

    normalizedObj[name] = entry;
    normalizedArr.push(entry);
  });

  if (warnings.length > 0 && typeof console !== "undefined") {
    console.warn("BANPICK 데이터 검증 경고:", warnings);
  }

  window.DATA_TOP = normalizedObj;
  window.TOP_DATA = normalizedObj;
  window.LOL_TOP_DATA = normalizedObj;
  window.TOP_CHAMPIONS = normalizedArr;
})();
