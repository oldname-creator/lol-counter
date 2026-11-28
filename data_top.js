/**
 * BANPICK - LoL 16.23 패치 탑 라인 통합 데이터 (data_top.js v2.4.1-20261128)
 * - 총 65종 탑 챔피언 + 목록 외 조커 픽(1종) 안전 매핑
 * - 스키마 v2.4.1-20261128: Riot API KR 에메랄드+ 60:30:10 수집 + 불변 기준표 기반 대칭 베이지안 승격·강등
 */

window.BANPICK_DATA = window.BANPICK_DATA || {};

window.BANPICK_DATA.top = {
  meta: {
  "schemaVersion": "2.3.4",
  "lane": "top",
  "patch": "16.23",
  "tierScope": "EMERALD_PLUS",
  "tierAvgWinRate": 50.03,
  "isCollecting": false,
  "updatedAt": "2026-11-28",
  "rosterCutline": {
    "mainMinPickRate": 0.5,
    "jokerMinPickRate": 0.15,
    "newOrReworkMinPickRate": 1.0,
    "bayesianPriorGames": 200
  },
  "dataVersion": "2.4.1-20261128",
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
  "totalPatchMatches": 12732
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
      "wr": 50.45,
      "pr": 2.65,
      "br": 0.89,
      "games": 337
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "베인",
      "퀸",
      "제이스",
      "트린다미어",
      "모데카이저",
      "카밀"
    ],
    "counter": [
      "세트",
      "티모",
      "요릭",
      "다리우스"
    ],
    "matchupStats": {
      "카밀": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 3,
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
        "patches": 3,
        "tip": "6렙 이후 모데 궁극기 안에서는 정면 맞다이가 밀리므로 짧은 Q-E 후 W로 빠지세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "잭스": {
        "wr": 57.4,
        "delta2": 6.74,
        "gd15": null,
        "games": 54,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 6.67,
        "soloKill": 30.67,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 56.0,
        "delta2": 5.05,
        "gd15": null,
        "games": 25,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.68,
        "soloKill": 0.72,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 62.5,
        "delta2": 10.89,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 5.44,
        "soloKill": 2.44,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 크산테·잭스·피오라 후픽 카운터로 가치가 높음",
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
      "wr": 53.5,
      "pr": 5.05,
      "br": 25.27,
      "games": 643
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 탑 1위(OP)",
      "resetHistory": false
    },
    "hard": [
      "블라디미르"
    ],
    "counter": [
      "제이스",
      "라이즈",
      "사이온",
      "그웬",
      "요릭",
      "럼블"
    ],
    "matchupStats": {
      "사이온": {
        "wr": 44.6,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "사이온 Q 차징을 화약통이나 패시브 이속으로 피하고, 귤(W)은 궁극기 에어본 해제에 아끼세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "이렐리아": {
        "wr": 58.3,
        "delta2": 7.35,
        "gd15": null,
        "games": 36,
        "patches": 1,
        "tip": "이렐리아 Q로 화약통을 지우기 쉬우므로 발밑에 통을 미리 깔아두고 4스택 타이밍을 피하세요.",
        "firstTower": null,
        "plates": -18.0,
        "soloKill": -32.0,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "아트록스": {
        "wr": 45.5,
        "delta2": -6.25,
        "gd15": null,
        "games": 33,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.88,
        "soloKill": -0.55,
        "csAdv": null,
        "archetype": null
      },
      "제이스": {
        "wr": 35.7,
        "delta2": -16.88,
        "gd15": null,
        "games": 42,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.71,
        "soloKill": -0.76,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 61.9,
        "delta2": 9.42,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.76,
        "soloKill": -0.9,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 42.9,
        "delta2": -10.23,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.43,
        "soloKill": -1.57,
        "csAdv": null,
        "archetype": null
      },
      "모데카이저": {
        "wr": 52.6,
        "delta2": 1.36,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 5.0,
        "soloKill": -44.0,
        "csAdv": null,
        "archetype": null
      },
      "트린다미어": {
        "wr": 43.8,
        "delta2": -5.19,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -6.56,
        "soloKill": -1.62,
        "csAdv": null,
        "archetype": null
      },
      "올라프": {
        "wr": 60.0,
        "delta2": 9.45,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.6,
        "soloKill": -1.4,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 49.1,
        "delta2": -3.08,
        "gd15": null,
        "games": 16,
        "patches": 3,
        "tip": null,
        "firstTower": null,
        "plates": -1.05,
        "soloKill": -0.24,
        "csAdv": null,
        "archetype": null
      },
      "카밀": {
        "wr": 50.0,
        "delta2": -0.66,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.81,
        "soloKill": -0.81,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 탑 1위(OP). 지표상 사이온(55.4%)·이렐리아(52.5%) 승률 우위. 반면 제이스·아트록스·잭스 상대로는 갱플 지표 우세",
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
      "wr": 52.54,
      "pr": 2.63,
      "br": 0.26,
      "games": 335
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
      "아트록스",
      "크산테"
    ],
    "matchupStats": {
      "요릭": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 3,
        "tip": "요릭 구울에 배치기(E)가 막히므로 벽(W)에 갇혔을 때만 탈출용으로 아끼세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "잭스": {
        "wr": 55.0,
        "delta2": 3.3,
        "gd15": null,
        "games": 40,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -9.0,
        "soloKill": -3.0,
        "csAdv": null,
        "archetype": null
      },
      "제이스": {
        "wr": 51.5,
        "delta2": -0.61,
        "gd15": null,
        "games": 33,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.21,
        "soloKill": -0.12,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 26.7,
        "delta2": -25.95,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.0,
        "soloKill": 2.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "선픽 안정성이 높아 하드 카운터가 적은 편",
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
      "wr": 49.38,
      "pr": 2.53,
      "br": 0.76,
      "games": 322
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "워윅",
      "아칼리",
      "올라프",
      "트린다미어",
      "제이스"
    ],
    "counter": [
      "우르곳",
      "잭스"
    ],
    "matchupStats": {
      "크산테": {
        "wr": 61.1,
        "delta2": 10.68,
        "gd15": null,
        "games": 18,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.06,
        "soloKill": -0.83,
        "csAdv": null,
        "archetype": null
      },
      "사이온": {
        "wr": 33.3,
        "delta2": -14.81,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 20.0,
        "soloKill": 0.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 탑 4~5티어권. 탱커 후픽 전용",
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
      "wr": 51.08,
      "pr": 5.09,
      "br": 2.89,
      "games": 648
    },
    "patchFlag": {
      "status": "buff",
      "label": "26.23 Q 계수 버프",
      "resetHistory": false
    },
    "hard": [
      "암베사"
    ],
    "counter": [
      "이렐리아",
      "야스오",
      "아칼리",
      "블라디미르",
      "말파이트",
      "올라프"
    ],
    "matchupStats": {
      "암베사": {
        "wr": 42.1,
        "delta2": -8.94,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": "미니 나르 상태에서 암베사 연속 돌진에 취약하므로 E(폴짝)를 아끼고 분노를 관리하세요.",
        "firstTower": null,
        "plates": -0.74,
        "soloKill": -0.95,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "제이스": {
        "wr": 53.8,
        "delta2": 2.42,
        "gd15": null,
        "games": 39,
        "patches": 1,
        "tip": "제이스 해머 Q 진입 타이밍에 E로 거리를 벌리고 메가 나르 타이밍에 반격하세요.",
        "firstTower": null,
        "plates": -17.0,
        "soloKill": -58.0,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "크산테": {
        "wr": 54.8,
        "delta2": 3.53,
        "gd15": null,
        "games": 62,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.16,
        "soloKill": -0.56,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 56.0,
        "delta2": 4.08,
        "gd15": null,
        "games": 25,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.24,
        "soloKill": 0.08,
        "csAdv": null,
        "archetype": null
      },
      "레넥톤": {
        "wr": 39.1,
        "delta2": -13.34,
        "gd15": null,
        "games": 23,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.74,
        "soloKill": 0.04,
        "csAdv": null,
        "archetype": null
      },
      "사일러스": {
        "wr": 52.2,
        "delta2": -0.1,
        "gd15": null,
        "games": 23,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 15.0,
        "soloKill": -31.0,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 45.3,
        "delta2": -5.68,
        "gd15": null,
        "games": 19,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -4.28,
        "soloKill": 0.44,
        "csAdv": null,
        "archetype": null
      },
      "이렐리아": {
        "wr": 27.3,
        "delta2": -22.43,
        "gd15": null,
        "games": 22,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -11.0,
        "soloKill": -41.0,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 52.4,
        "delta2": 1.86,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.19,
        "soloKill": -0.33,
        "csAdv": null,
        "archetype": null
      },
      "카밀": {
        "wr": 28.6,
        "delta2": -20.85,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.05,
        "soloKill": -0.48,
        "csAdv": null,
        "archetype": null
      },
      "신지드": {
        "wr": 40.0,
        "delta2": -8.99,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 7.67,
        "soloKill": 1.87,
        "csAdv": null,
        "archetype": null
      },
      "말파이트": {
        "wr": 56.2,
        "delta2": 6.46,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.5,
        "soloKill": -4.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 Q 버프. 지표상 암베사(62.5%)·제이스(55.2%)가 최강 카운터",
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
      "wr": 47.06,
      "pr": 2.4,
      "br": 2.51,
      "games": 306
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "올라프",
      "럼블",
      "크산테"
    ],
    "counter": [
      "일라오이",
      "가렌",
      "아트록스"
    ],
    "matchupStats": {
      "말파이트": {
        "wr": 46.3,
        "delta2": -1.43,
        "gd15": null,
        "games": 18,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -10.0,
        "soloKill": 14.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "초반 라인 프리징·다이브 압박이 강한 픽에 취약",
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
      "wr": 50.96,
      "pr": 4.5,
      "br": 6.83,
      "games": 573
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
      "제이스",
      "세트",
      "요릭",
      "럼블"
    ],
    "matchupStats": {
      "베인": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 3,
        "tip": "부쉬를 활용해 선고(E) 각을 보고, 유체화 없이는 무리한 추격을 피하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "크산테": {
        "wr": 52.4,
        "delta2": 1.19,
        "gd15": null,
        "games": 42,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -17.0,
        "soloKill": -3.0,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 66.7,
        "delta2": 15.79,
        "gd15": null,
        "games": 24,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 7.0,
        "soloKill": 2.0,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 47.6,
        "delta2": -2.88,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.48,
        "soloKill": 0.52,
        "csAdv": null,
        "archetype": null
      },
      "암베사": {
        "wr": 63.6,
        "delta2": 12.62,
        "gd15": null,
        "games": 22,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.45,
        "soloKill": 0.95,
        "csAdv": null,
        "archetype": null
      },
      "레넥톤": {
        "wr": 65.0,
        "delta2": 12.61,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.45,
        "soloKill": 1.0,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 52.6,
        "delta2": 0.74,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 7.0,
        "soloKill": -1.0,
        "csAdv": null,
        "archetype": null
      },
      "올라프": {
        "wr": 33.3,
        "delta2": -15.99,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.19,
        "soloKill": 0.52,
        "csAdv": null,
        "archetype": null
      },
      "세트": {
        "wr": 43.8,
        "delta2": -5.95,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -15.0,
        "soloKill": 2.0,
        "csAdv": null,
        "archetype": null
      },
      "피오라": {
        "wr": 50.0,
        "delta2": 0.73,
        "gd15": null,
        "games": 18,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 7.0,
        "soloKill": 8.0,
        "csAdv": null,
        "archetype": null
      },
      "카밀": {
        "wr": 43.9,
        "delta2": -5.49,
        "gd15": null,
        "games": 15,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": null
      },
      "자헨": {
        "wr": 62.5,
        "delta2": 11.93,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 16.0,
        "soloKill": 3.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 상위권(5위). 최근 Q 쿨타임 버프 여파로 근접 브루저 대다수 압도",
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
      "wr": 48.18,
      "pr": 0.86,
      "br": 0.53,
      "games": 110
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
      "요릭",
      "야스오"
    ],
    "matchupStats": {},
    "note": "사거리 내 순간 돌진·지속 추격형 브루저에 취약",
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
      "wr": 44.72,
      "pr": 2.83,
      "br": 1.91,
      "games": 360
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [],
    "counter": [
      "요네",
      "요릭",
      "라이즈",
      "아트록스",
      "제이스"
    ],
    "matchupStats": {
      "제이스": {
        "wr": 62.5,
        "delta2": 14.3,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": "포킹을 W 보호막으로 막고 열 관리 50 이상에서 E 둔화 후 진입하세요.",
        "firstTower": null,
        "plates": -6.0,
        "soloKill": 16.0,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "요네": {
        "wr": 34.6,
        "delta2": -14.14,
        "gd15": null,
        "games": 26,
        "patches": 1,
        "tip": "요네 E 영혼 해방 진입 때 화염방사기(Q)를 켜고 과열 평타로 맞딜하세요.",
        "firstTower": null,
        "plates": -5.5,
        "soloKill": -1.5,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "아트록스": {
        "wr": 47.1,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "아트록스 Q1~2 끝자락을 피하면서 근접 과열 딜교를 노리세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "이렐리아": {
        "wr": null,
        "delta2": null,
        "gd15": -1642,
        "games": null,
        "patches": 1,
        "tip": "라인을 밀면 이렐리아 추격에 죽으므로 포탑 앞 프리징을 유지하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_trap"
      },
      "크산테": {
        "wr": 57.1,
        "delta2": 9.02,
        "gd15": null,
        "games": 28,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.0,
        "soloKill": -0.64,
        "csAdv": null,
        "archetype": null
      },
      "말파이트": {
        "wr": 40.0,
        "delta2": -6.56,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -10.0,
        "soloKill": 9.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "라인전 순수 7:3은 적으나 26.23 지표상 제이스(56.9%), 요네(53.1%), 아트록스(52.9%) 우위. 15분 골드는 이렐리아(+1,642G)·암베사·다리우스 강세",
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
      "wr": 46.19,
      "pr": 6.09,
      "br": 4.75,
      "games": 775
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 12계단 급상승",
      "resetHistory": false
    },
    "hard": [
      "오로라",
      "바루스",
      "럼블",
      "제이스"
    ],
    "counter": [
      "케넨",
      "베인",
      "나서스",
      "일라오이"
    ],
    "matchupStats": {
      "요네": {
        "wr": 53.3,
        "delta2": 3.82,
        "gd15": null,
        "games": 60,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.73,
        "soloKill": 0.38,
        "csAdv": null,
        "archetype": null
      },
      "암베사": {
        "wr": 47.1,
        "delta2": -1.49,
        "gd15": null,
        "games": 70,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -8.0,
        "soloKill": 75.0,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 46.9,
        "delta2": -1.92,
        "gd15": null,
        "games": 32,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.28,
        "soloKill": -0.03,
        "csAdv": null,
        "archetype": null
      },
      "카밀": {
        "wr": 52.8,
        "delta2": 5.79,
        "gd15": null,
        "games": 36,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.75,
        "soloKill": 0.67,
        "csAdv": null,
        "archetype": null
      },
      "이렐리아": {
        "wr": 52.9,
        "delta2": 5.61,
        "gd15": null,
        "games": 34,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 12.67,
        "soloKill": -0.33,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 40.3,
        "delta2": -7.8,
        "gd15": null,
        "games": 33,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -0.88,
        "soloKill": 0.06,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 45.8,
        "delta2": -2.73,
        "gd15": null,
        "games": 24,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.17,
        "soloKill": -0.38,
        "csAdv": null,
        "archetype": null
      },
      "나르": {
        "wr": 60.9,
        "delta2": 13.34,
        "gd15": null,
        "games": 23,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.74,
        "soloKill": -0.04,
        "csAdv": null,
        "archetype": null
      },
      "피오라": {
        "wr": 50.7,
        "delta2": 3.82,
        "gd15": null,
        "games": 21,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 7.0,
        "soloKill": -3.0,
        "csAdv": null,
        "archetype": null
      },
      "자헨": {
        "wr": 47.8,
        "delta2": -0.39,
        "gd15": null,
        "games": 23,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -4.04,
        "soloKill": 0.09,
        "csAdv": null,
        "archetype": null
      },
      "제이스": {
        "wr": 54.5,
        "delta2": 5.57,
        "gd15": null,
        "games": 22,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.32,
        "soloKill": -1.18,
        "csAdv": null,
        "archetype": null
      },
      "모데카이저": {
        "wr": 36.8,
        "delta2": -10.79,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.0,
        "soloKill": -6.0,
        "csAdv": null,
        "archetype": null
      },
      "다리우스": {
        "wr": 35.0,
        "delta2": -12.61,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.45,
        "soloKill": -1.0,
        "csAdv": null,
        "archetype": null
      },
      "말파이트": {
        "wr": 50.0,
        "delta2": 2.71,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 4.44,
        "soloKill": 0.69,
        "csAdv": null,
        "archetype": null
      },
      "세트": {
        "wr": 37.5,
        "delta2": -9.86,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.81,
        "soloKill": 0.69,
        "csAdv": null,
        "archetype": null
      },
      "아칼리": {
        "wr": 62.5,
        "delta2": 15.05,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.44,
        "soloKill": 1.19,
        "csAdv": null,
        "archetype": null
      },
      "판테온": {
        "wr": 31.2,
        "delta2": -16.84,
        "gd15": null,
        "games": 15,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 2.38,
        "soloKill": 0.38,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 12계단 급상승(10위). 브루저·탱커 메타 수혜",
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
      "wr": 53.62,
      "pr": 0.54,
      "br": 2.13,
      "games": 69
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "워윅",
      "트런들",
      "다리우스"
    ],
    "counter": [
      "뽀삐"
    ],
    "matchupStats": {},
    "note": "부쉬 장악을 정면 맞다이·이동 차단으로 깨는 픽에 극약",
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
      "wr": 51.05,
      "pr": 1.49,
      "br": 0.14,
      "games": 190
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "볼리베어",
      "뽀삐",
      "퀸",
      "케넨",
      "레넥톤"
    ],
    "counter": [
      "나서스",
      "우르곳",
      "트린다미어",
      "제이스",
      "가렌"
    ],
    "matchupStats": {
      "뽀삐": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 3,
        "tip": "뽀삐 W(굳건한 태세)가 빠지기 전에는 Q3타·E 진입을 자제하고 벽각을 피하세요.",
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
        "patches": 3,
        "tip": "분노 50 이상 레넥톤의 강화 W는 리븐 E 보호막을 부수므로 1~2렙 외엔 짧은 딜교만 하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "잭스": {
        "wr": 56.2,
        "delta2": 5.24,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.06,
        "soloKill": 1.62,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "뽀삐(W 돌진 차단)·레넥톤·볼리베어 상대로 주도권 상실",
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
      "wr": 42.86,
      "pr": 0.77,
      "br": 2.14,
      "games": 98
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 고승률 조커픽",
      "resetHistory": false
    },
    "hard": [
      "세트",
      "아칼리",
      "볼리베어"
    ],
    "counter": [
      "올라프",
      "케일",
      "그웬"
    ],
    "matchupStats": {},
    "note": "26.23 고승률 조커픽(20위). 유지력·강제 진입 브루저나 후반 스케일링 픽에 취약",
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
      "wr": 47.47,
      "pr": 0.78,
      "br": 0.18,
      "games": 99
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "피오라",
      "럼블",
      "일라오이",
      "그웬"
    ],
    "counter": [
      "모데카이저",
      "레넥톤"
    ],
    "matchupStats": {},
    "note": "체력 비례 피해·고정 피해 브루저 상대로 라인전 붕괴",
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
      "wr": 51.6,
      "pr": 6.15,
      "br": 11.45,
      "games": 783
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 3위 꿀챔",
      "resetHistory": false
    },
    "hard": [
      "사일러스",
      "그라가스",
      "문도 박사",
      "모데카이저",
      "사이온",
      "럼블"
    ],
    "counter": [
      "요네",
      "그웬",
      "나서스"
    ],
    "matchupStats": {
      "사일러스": {
        "wr": 34.3,
        "delta2": -18.26,
        "gd15": null,
        "games": 35,
        "patches": 1,
        "tip": "사일러스가 말파 궁을 뺏으면 한타 가치가 역전되므로 선픽 금지, 밴 필수 상성입니다.",
        "firstTower": null,
        "plates": -0.06,
        "soloKill": -2.0,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "제이스": {
        "wr": 54.2,
        "delta2": 2.57,
        "gd15": null,
        "games": 101,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -11.0,
        "soloKill": 56.0,
        "csAdv": null,
        "archetype": null
      },
      "이렐리아": {
        "wr": 52.9,
        "delta2": 2.9,
        "gd15": null,
        "games": 34,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -4.59,
        "soloKill": -0.91,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 35.5,
        "delta2": -16.68,
        "gd15": null,
        "games": 31,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 4.5,
        "soloKill": -11.5,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 54.5,
        "delta2": 3.27,
        "gd15": null,
        "games": 22,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.36,
        "soloKill": -1.23,
        "csAdv": null,
        "archetype": null
      },
      "피오라": {
        "wr": 50.0,
        "delta2": 0.41,
        "gd15": null,
        "games": 30,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.0,
        "soloKill": 7.0,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 60.0,
        "delta2": 8.47,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -7.0,
        "soloKill": -24.0,
        "csAdv": null,
        "archetype": null
      },
      "암베사": {
        "wr": 57.1,
        "delta2": 5.8,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 10.0,
        "soloKill": -12.0,
        "csAdv": null,
        "archetype": null
      },
      "케넨": {
        "wr": 71.4,
        "delta2": 19.84,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 10.0,
        "soloKill": 12.0,
        "csAdv": null,
        "archetype": null
      },
      "레넥톤": {
        "wr": 50.0,
        "delta2": -2.71,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -4.44,
        "soloKill": -0.69,
        "csAdv": null,
        "archetype": null
      },
      "나서스": {
        "wr": 53.7,
        "delta2": 1.43,
        "gd15": null,
        "games": 18,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 10.0,
        "soloKill": -14.0,
        "csAdv": null,
        "archetype": null
      },
      "판테온": {
        "wr": 58.8,
        "delta2": 8.05,
        "gd15": null,
        "games": 17,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 10.0,
        "soloKill": 12.0,
        "csAdv": null,
        "archetype": null
      },
      "트린다미어": {
        "wr": 47.1,
        "delta2": -0.94,
        "gd15": null,
        "games": 17,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -7.06,
        "soloKill": -0.35,
        "csAdv": null,
        "archetype": null
      },
      "사이온": {
        "wr": 49.0,
        "delta2": -0.22,
        "gd15": null,
        "games": 15,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -3.09,
        "soloKill": -0.27,
        "csAdv": null,
        "archetype": null
      },
      "문도 박사": {
        "wr": 44.4,
        "delta2": -7.73,
        "gd15": null,
        "games": 18,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -4.72,
        "soloKill": 1.28,
        "csAdv": null,
        "archetype": null
      },
      "아칼리": {
        "wr": 40.0,
        "delta2": -10.16,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.73,
        "soloKill": -0.8,
        "csAdv": null,
        "archetype": null
      },
      "럼블": {
        "wr": 60.0,
        "delta2": 6.56,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 10.0,
        "soloKill": -9.0,
        "csAdv": null,
        "archetype": null
      },
      "나르": {
        "wr": 43.8,
        "delta2": -6.46,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.5,
        "soloKill": 4.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 3위 꿀챔. AP 지속딜·체급 탱커 후픽에 극도로 취약",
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
      "wr": 51.02,
      "pr": 3.09,
      "br": 1.37,
      "games": 394
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 21계단 급상승",
      "resetHistory": false
    },
    "hard": [
      "올라프",
      "피오라",
      "아칼리",
      "워윅",
      "트린다미어"
    ],
    "counter": [
      "볼리베어",
      "크산테",
      "갱플랭크",
      "제이스"
    ],
    "matchupStats": {
      "아칼리": {
        "wr": 36.1,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "아칼리 장막(W)이 깔리면 궁극기를 써도 안에서 시간을 끌리므로 W가 빠진 뒤 R을 쓰세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "갱플랭크": {
        "wr": 47.4,
        "delta2": -1.36,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": "갱플 귤(W)이 모데 궁을 바로 해제하므로 귤이 빠진 걸 확인하거나 1:1 킬각을 무리하지 마세요.",
        "firstTower": null,
        "plates": -5.0,
        "soloKill": 44.0,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "올라프": {
        "wr": 41.1,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "올라프 R은 모데 궁극기를 무효화합니다. 존야나 파수꾼의 갑옷으로 6렙 이후를 버티세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "잭스": {
        "wr": 40.0,
        "delta2": -10.95,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.27,
        "soloKill": 1.07,
        "csAdv": null,
        "archetype": null
      },
      "레넥톤": {
        "wr": 63.2,
        "delta2": 10.79,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.0,
        "soloKill": 6.0,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 47.1,
        "delta2": -4.14,
        "gd15": null,
        "games": 17,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.29,
        "soloKill": -0.06,
        "csAdv": null,
        "archetype": null
      },
      "제이스": {
        "wr": 68.8,
        "delta2": 17.45,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.31,
        "soloKill": 2.0,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 37.5,
        "delta2": -13.01,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 8.0,
        "soloKill": 9.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 21계단 급상승(13위). 지표상 아칼리(63.9%), 갱플랭크(59.1%), 올라프(58.9%) 및 하이머딩거 라인전 강세",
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
      "wr": 47.34,
      "pr": 2.65,
      "br": 0.45,
      "games": 338
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "피오라",
      "요릭",
      "아트록스",
      "그웬"
    ],
    "counter": [
      "크산테",
      "이렐리아",
      "일라오이",
      "올라프",
      "요네"
    ],
    "matchupStats": {
      "크산테": {
        "wr": 42.5,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "패시브 CC 면역이 빠진 상태에서 크산테 W-R 벽 넘김 각을 주지 마세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "잭스": {
        "wr": 24.0,
        "delta2": -25.11,
        "gd15": null,
        "games": 25,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.0,
        "soloKill": -8.0,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 50.0,
        "delta2": -0.05,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.35,
        "soloKill": -1.2,
        "csAdv": null,
        "archetype": null
      },
      "제이스": {
        "wr": 83.3,
        "delta2": 33.79,
        "gd15": null,
        "games": 18,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 9.56,
        "soloKill": 1.22,
        "csAdv": null,
        "archetype": null
      },
      "말파이트": {
        "wr": 55.6,
        "delta2": 7.73,
        "gd15": null,
        "games": 18,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 4.72,
        "soloKill": -1.28,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 지표상 크산테(57.5%) 상대로도 고전",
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
      "wr": 34.52,
      "pr": 0.66,
      "br": 0.9,
      "games": 84
    },
    "patchFlag": {
      "status": "nerf",
      "label": "최근 W 너프 여파",
      "resetHistory": false
    },
    "hard": [
      "야스오",
      "올라프",
      "잭스"
    ],
    "counter": [
      "이렐리아"
    ],
    "matchupStats": {},
    "note": "최근 W 너프 여파로 탱커 분쇄력 하락. 돌진·저지불가에 취약",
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
      "wr": 48.99,
      "pr": 1.94,
      "br": 2.21,
      "games": 247
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "티모",
      "말파이트"
    ],
    "counter": [
      "블라디미르",
      "나서스"
    ],
    "matchupStats": {
      "말파이트": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 3,
        "tip": "말파이트 Q 견제와 6렙 궁 킬각에 극약. 마법 저항력과 흡혈 낫을 빠르게 섞어야 버팁니다.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "크산테": {
        "wr": 49.3,
        "delta2": -0.92,
        "gd15": null,
        "games": 37,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 9.0,
        "soloKill": -6.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "타겟팅·실명·공속 감소 스킬에 무력화",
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
      "wr": 53.23,
      "pr": 3.16,
      "br": 1.07,
      "games": 402
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "제이스",
      "잭스"
    ],
    "counter": [
      "나르",
      "아칼리",
      "케넨",
      "티모"
    ],
    "matchupStats": {
      "잭스": {
        "wr": 57.9,
        "delta2": 5.85,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": "잭스 반격(E)에 볼베 Q 스턴과 W가 모두 막힙니다. E가 빠진 뒤에 Q로 추격하세요.",
        "firstTower": null,
        "plates": 0.63,
        "soloKill": -0.58,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "이렐리아": {
        "wr": 38.9,
        "delta2": -11.91,
        "gd15": null,
        "games": 18,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 10.0,
        "soloKill": -3.0,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 58.8,
        "delta2": 6.46,
        "gd15": null,
        "games": 17,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 20.0,
        "soloKill": 10.0,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 55.6,
        "delta2": 2.61,
        "gd15": null,
        "games": 18,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.56,
        "soloKill": 1.5,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 66.7,
        "delta2": 15.09,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 7.0,
        "soloKill": 0.5,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "평타 차단(잭스 E)·거리 유지형 원거리 포킹에 약함",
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
      "wr": 39.85,
      "pr": 1.04,
      "br": 0.34,
      "games": 133
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "럼블",
      "요릭"
    ],
    "counter": [
      "이렐리아",
      "라이즈",
      "암베사",
      "나서스"
    ],
    "matchupStats": {},
    "note": "초반 웨이브 장악력·강한 돌진기 보유 픽에 압박받음",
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
      "wr": 51.98,
      "pr": 1.39,
      "br": 9.87,
      "games": 177
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 9위(승률 53.7%)",
      "resetHistory": false
    },
    "hard": [
      "워윅",
      "갱플랭크",
      "올라프",
      "럼블"
    ],
    "counter": [
      "케넨",
      "가렌",
      "블라디미르",
      "다리우스"
    ],
    "matchupStats": {},
    "note": "26.23 9위(승률 53.7%). 돌진기 카운터 후픽으로 최상급",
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
      "wr": 53.16,
      "pr": 3.97,
      "br": 0.63,
      "games": 506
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
      "초가스",
      "자헨",
      "아트록스",
      "그웬"
    ],
    "matchupStats": {
      "제이스": {
        "wr": 52.2,
        "delta2": -0.21,
        "gd15": null,
        "games": 33,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -8.0,
        "soloKill": -18.0,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 64.4,
        "delta2": 11.44,
        "gd15": null,
        "games": 37,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -0.53,
        "soloKill": -0.58,
        "csAdv": null,
        "archetype": null
      },
      "올라프": {
        "wr": 42.1,
        "delta2": -8.28,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 7.0,
        "soloKill": -19.0,
        "csAdv": null,
        "archetype": null
      },
      "암베사": {
        "wr": 42.1,
        "delta2": -9.98,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.63,
        "soloKill": -1.0,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 55.0,
        "delta2": 2.7,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.0,
        "soloKill": -14.0,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 63.2,
        "delta2": 11.62,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 4.0,
        "soloKill": -20.0,
        "csAdv": null,
        "archetype": null
      },
      "그웬": {
        "wr": 66.7,
        "delta2": 14.81,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -20.0,
        "soloKill": 0.0,
        "csAdv": null,
        "archetype": null
      },
      "말파이트": {
        "wr": 51.0,
        "delta2": 0.22,
        "gd15": null,
        "games": 15,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 3.09,
        "soloKill": 0.27,
        "csAdv": null,
        "archetype": null
      },
      "판테온": {
        "wr": 45.0,
        "delta2": -6.52,
        "gd15": null,
        "games": 16,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -2.0,
        "soloKill": 1.67,
        "csAdv": null,
        "archetype": null
      },
      "자헨": {
        "wr": 46.7,
        "delta2": -4.97,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 6.0,
        "soloKill": -3.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 11위 꿀챔. 체급·궁 버프와 벼락폭풍검 너프 수혜. Q 차징을 끊거나 체력 비례 딜러에게 약함",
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
      "wr": 46.48,
      "pr": 1.67,
      "br": 24.07,
      "games": 213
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
      "뽀삐",
      "판테온",
      "제이스"
    ],
    "matchupStats": {
      "말파이트": {
        "wr": 65.7,
        "delta2": 18.26,
        "gd15": null,
        "games": 35,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.06,
        "soloKill": 2.0,
        "csAdv": null,
        "archetype": null
      },
      "나르": {
        "wr": 47.8,
        "delta2": 0.1,
        "gd15": null,
        "games": 23,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -15.0,
        "soloKill": 31.0,
        "csAdv": null,
        "archetype": null
      }
    },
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
      "wr": 51.47,
      "pr": 2.93,
      "br": 0.57,
      "games": 373
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "볼리베어",
      "판테온",
      "레넥톤"
    ],
    "counter": [
      "아트록스",
      "모데카이저",
      "티모",
      "베인",
      "제이스"
    ],
    "matchupStats": {
      "판테온": {
        "wr": 37.4,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "판테온 E가 세트 W 강펀치를 통째로 막으므로, E가 빠진 걸 확인한 뒤 W를 쓰세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "다리우스": {
        "wr": 56.2,
        "delta2": 5.95,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 15.0,
        "soloKill": -2.0,
        "csAdv": null,
        "archetype": null
      },
      "이렐리아": {
        "wr": 41.7,
        "delta2": -8.23,
        "gd15": null,
        "games": 24,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 4.0,
        "soloKill": -9.0,
        "csAdv": null,
        "archetype": null
      },
      "레넥톤": {
        "wr": 62.5,
        "delta2": 9.86,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.81,
        "soloKill": -0.69,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 82.4,
        "delta2": 30.29,
        "gd15": null,
        "games": 17,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 5.29,
        "soloKill": 1.53,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 43.8,
        "delta2": -6.94,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.81,
        "soloKill": -1.19,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 지표상 판테온(62.6%)도 W 보호막·스턴 교전 구도로 매우 강력",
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
      "wr": 48.21,
      "pr": 1.76,
      "br": 0.22,
      "games": 224
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "모데카이저",
      "요릭",
      "나르"
    ],
    "counter": [
      "제이스",
      "라이즈",
      "아트록스",
      "가렌",
      "럼블",
      "다리우스"
    ],
    "matchupStats": {
      "요릭": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 3,
        "tip": "궁극기 로밍 한 번에 1~2차 포탑이 통째로 날아가므로 웨이브를 끝까지 민 뒤에만 합류하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "궁극기 로밍 시 포탑 채굴 속도가 압도적인 픽(요릭 등)에 치명적",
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
      "wr": 56.0,
      "pr": 0.2,
      "br": 0.16,
      "games": 25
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
    "counter": [
      "그웬",
      "일라오이",
      "피오라"
    ],
    "matchupStats": {},
    "note": "정통 안티탱커 3종으로 보완",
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
      "wr": 52.17,
      "pr": 0.36,
      "br": 0.86,
      "games": 46
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "잭스",
      "세트",
      "볼리베어"
    ],
    "counter": [
      "워윅"
    ],
    "matchupStats": {},
    "note": "탑 채용 시 순수 맞다이 체급이 더 높은 브루저에 밀림",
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
      "wr": 53.1,
      "pr": 2.28,
      "br": 0.71,
      "games": 290
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 잭스 카운터 부상",
      "resetHistory": false
    },
    "hard": [
      "갱플랭크",
      "베인",
      "다리우스",
      "럼블"
    ],
    "counter": [
      "라이즈",
      "케넨",
      "제이스"
    ],
    "matchupStats": {
      "나르": {
        "wr": 60.0,
        "delta2": 8.99,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -7.67,
        "soloKill": -1.87,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 잭스 하드 카운터(66.7%)로 지표 상승. 원거리 카이팅·둔화 픽에 취약",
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
      "wr": 51.29,
      "pr": 3.64,
      "br": 19.39,
      "games": 464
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
      "레넥톤",
      "사이온",
      "가렌",
      "럼블",
      "클레드"
    ],
    "matchupStats": {
      "요네": {
        "wr": 64.1,
        "delta2": 12.07,
        "gd15": null,
        "games": 39,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.0,
        "soloKill": 99.0,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 44.1,
        "delta2": -6.98,
        "gd15": null,
        "games": 27,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -2.7,
        "soloKill": 1.74,
        "csAdv": null,
        "archetype": null
      },
      "올라프": {
        "wr": 58.8,
        "delta2": 9.35,
        "gd15": null,
        "games": 17,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.41,
        "soloKill": 0.41,
        "csAdv": null,
        "archetype": null
      },
      "제이스": {
        "wr": 47.4,
        "delta2": -4.08,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.16,
        "soloKill": 0.26,
        "csAdv": null,
        "archetype": null
      },
      "이렐리아": {
        "wr": 65.0,
        "delta2": 15.16,
        "gd15": null,
        "games": 15,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": null
      },
      "레넥톤": {
        "wr": 37.5,
        "delta2": -15.05,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.44,
        "soloKill": -1.19,
        "csAdv": null,
        "archetype": null
      },
      "말파이트": {
        "wr": 60.0,
        "delta2": 10.16,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.73,
        "soloKill": 0.8,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 40.0,
        "delta2": -11.37,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.87,
        "soloKill": -0.67,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "장막(W) 내 확정 CC·광역기 보유 및 체급 탱커에 까다로움",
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
      "wr": 50.0,
      "pr": 5.81,
      "br": 2.9,
      "games": 740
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
      "카밀",
      "그웬"
    ],
    "matchupStats": {
      "갱플랭크": {
        "wr": 54.5,
        "delta2": 6.25,
        "gd15": null,
        "games": 33,
        "patches": 1,
        "tip": "갱플 귤(W)이 아트록스 W 사슬을 끊으므로 W 대신 Q1-E 포킹으로 피를 깎으세요.",
        "firstTower": null,
        "plates": 1.88,
        "soloKill": 0.55,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "레넥톤": {
        "wr": 59.7,
        "delta2": 7.8,
        "gd15": null,
        "games": 33,
        "patches": 2,
        "tip": "레넥톤 E 진입 시 Q1을 미리 깔고 뒤로 E를 써서 Q2 끝자락을 맞추는 거리 조절이 핵심입니다.",
        "firstTower": null,
        "plates": 0.88,
        "soloKill": -0.06,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "카밀": {
        "wr": 35.0,
        "delta2": -13.91,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": "카밀 궁극기가 아트록스 Q3타를 씹으므로 6렙 이후 맞딜은 쿨을 보고 들어가세요.",
        "firstTower": null,
        "plates": -1.4,
        "soloKill": -0.5,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "하이머딩거": {
        "wr": null,
        "delta2": null,
        "gd15": -1004,
        "games": null,
        "patches": 1,
        "tip": "포탑을 Q로 지우며 6렙 전까지 무리하지 말고 1코어 타이밍을 노리세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_trap"
      },
      "제이스": {
        "wr": 52.3,
        "delta2": 1.46,
        "gd15": null,
        "games": 44,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.0,
        "soloKill": 16.0,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 66.0,
        "delta2": 14.62,
        "gd15": null,
        "games": 36,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 2.67,
        "soloKill": -9.33,
        "csAdv": null,
        "archetype": null
      },
      "피오라": {
        "wr": 48.6,
        "delta2": -0.18,
        "gd15": null,
        "games": 35,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -5.0,
        "soloKill": 1.0,
        "csAdv": null,
        "archetype": null
      },
      "암베사": {
        "wr": 61.8,
        "delta2": 11.3,
        "gd15": null,
        "games": 24,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 2.29,
        "soloKill": 0.51,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 45.0,
        "delta2": -5.43,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.65,
        "soloKill": -0.45,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 44.8,
        "delta2": -5.93,
        "gd15": null,
        "games": 29,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -5.0,
        "soloKill": -2.5,
        "csAdv": null,
        "archetype": null
      },
      "자헨": {
        "wr": 50.0,
        "delta2": -0.09,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -8.0,
        "soloKill": -21.0,
        "csAdv": null,
        "archetype": null
      },
      "다리우스": {
        "wr": 52.4,
        "delta2": 2.88,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.48,
        "soloKill": -0.52,
        "csAdv": null,
        "archetype": null
      },
      "이렐리아": {
        "wr": 37.0,
        "delta2": -12.2,
        "gd15": null,
        "games": 27,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -16.0,
        "soloKill": -8.5,
        "csAdv": null,
        "archetype": null
      },
      "나르": {
        "wr": 47.6,
        "delta2": -1.86,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.19,
        "soloKill": 0.33,
        "csAdv": null,
        "archetype": null
      },
      "사이온": {
        "wr": 36.8,
        "delta2": -11.62,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -4.0,
        "soloKill": 20.0,
        "csAdv": null,
        "archetype": null
      },
      "판테온": {
        "wr": 37.5,
        "delta2": -12.45,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.06,
        "soloKill": -0.31,
        "csAdv": null,
        "archetype": null
      },
      "모데카이저": {
        "wr": 62.5,
        "delta2": 13.01,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -8.0,
        "soloKill": -9.0,
        "csAdv": null,
        "archetype": null
      },
      "세트": {
        "wr": 56.2,
        "delta2": 6.94,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.81,
        "soloKill": 1.19,
        "csAdv": null,
        "archetype": null
      },
      "볼리베어": {
        "wr": 33.3,
        "delta2": -15.09,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -7.0,
        "soloKill": -0.5,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 지표상 갱플랭크(60.5%), 레넥톤(58.3%), 카밀(56.6%), 하이머딩거(15분 +1,004G)가 매우 강력",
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
      "wr": 49.0,
      "pr": 6.3,
      "br": 3.24,
      "games": 802
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "카시오페아",
      "제이스"
    ],
    "counter": [
      "아트록스",
      "요릭",
      "이렐리아",
      "워윅",
      "자헨"
    ],
    "matchupStats": {
      "아트록스": {
        "wr": 38.2,
        "delta2": -11.3,
        "gd15": null,
        "games": 24,
        "patches": 2,
        "tip": "스킬 후 돌진으로 아트록스 Q 끝자락 안쪽으로 파고들면 딜교 이득을 볼 수 있습니다.",
        "firstTower": null,
        "plates": -2.29,
        "soloKill": -0.51,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "레넥톤": {
        "wr": 52.9,
        "delta2": 1.49,
        "gd15": null,
        "games": 70,
        "patches": 1,
        "tip": "강화 W로 보호막(W)이 깨지므로 레넥톤 분노 50 미만일 때만 짧게 딜교하세요.",
        "firstTower": null,
        "plates": 8.0,
        "soloKill": -75.0,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "자헨": {
        "wr": 55.7,
        "delta2": 6.11,
        "gd15": null,
        "games": 22,
        "patches": 2,
        "tip": "장기전으로 가면 밀리므로 스킬 사이클을 돌린 뒤 빠르게 빠져나오세요.",
        "firstTower": null,
        "plates": 0.76,
        "soloKill": 0.33,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "이렐리아": {
        "wr": 52.0,
        "delta2": 3.3,
        "gd15": -1324,
        "games": 25,
        "patches": 1,
        "tip": "이렐리아 4스택 타이밍에는 맞딜을 피하고 W 보호막으로 핵심 딜만 받아내세요.",
        "firstTower": null,
        "plates": -5.36,
        "soloKill": -0.76,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "크산테": {
        "wr": 48.8,
        "delta2": -1.43,
        "gd15": null,
        "games": 43,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.95,
        "soloKill": -0.47,
        "csAdv": null,
        "archetype": null
      },
      "제이스": {
        "wr": 42.5,
        "delta2": -7.84,
        "gd15": null,
        "games": 40,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.0,
        "soloKill": -39.0,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 46.3,
        "delta2": -4.58,
        "gd15": null,
        "games": 41,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.22,
        "soloKill": 0.73,
        "csAdv": null,
        "archetype": null
      },
      "카밀": {
        "wr": 52.4,
        "delta2": 3.99,
        "gd15": null,
        "games": 42,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.6,
        "soloKill": -0.24,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 55.2,
        "delta2": 5.27,
        "gd15": null,
        "games": 29,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.62,
        "soloKill": 0.83,
        "csAdv": null,
        "archetype": null
      },
      "피오라": {
        "wr": 50.0,
        "delta2": 1.71,
        "gd15": null,
        "games": 24,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -5.5,
        "soloKill": 0.5,
        "csAdv": null,
        "archetype": null
      },
      "말파이트": {
        "wr": 42.9,
        "delta2": -5.8,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -10.0,
        "soloKill": 12.0,
        "csAdv": null,
        "archetype": null
      },
      "다리우스": {
        "wr": 36.4,
        "delta2": -12.62,
        "gd15": null,
        "games": 22,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.45,
        "soloKill": -0.95,
        "csAdv": null,
        "archetype": null
      },
      "사이온": {
        "wr": 57.9,
        "delta2": 9.98,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.63,
        "soloKill": 1.0,
        "csAdv": null,
        "archetype": null
      },
      "트린다미어": {
        "wr": 56.2,
        "delta2": 9.46,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.06,
        "soloKill": 0.19,
        "csAdv": null,
        "archetype": null
      },
      "나르": {
        "wr": 57.9,
        "delta2": 8.94,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.74,
        "soloKill": 0.95,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 지표 최강 카운터는 아트록스(58.8%)·레넥톤(58.7%)·자헨(57.6%), 라인전은 이렐리아(+1,324G)",
    "laneExtra": {},
    "rosterType": "main"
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
      "wr": 49.54,
      "pr": 2.54,
      "br": 19.64,
      "games": 323
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "레넥톤",
      "잭스"
    ],
    "counter": [
      "볼리베어",
      "쉔"
    ],
    "matchupStats": {
      "제이스": {
        "wr": 55.6,
        "delta2": 5.0,
        "gd15": null,
        "games": 18,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.61,
        "soloKill": 0.89,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 48.3,
        "delta2": -2.85,
        "gd15": null,
        "games": 22,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -12.0,
        "soloKill": 10.0,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 50.0,
        "delta2": -0.2,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.8,
        "soloKill": -1.25,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "근접 확정 CC 및 평타 무효화 픽에 취약",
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
      "wr": 51.02,
      "pr": 1.15,
      "br": 2.37,
      "games": 147
    },
    "patchFlag": {
      "status": null,
      "label": "조커픽",
      "resetHistory": false
    },
    "hard": [
      "클레드",
      "암베사",
      "요릭"
    ],
    "counter": [
      "카밀",
      "아트록스",
      "피오라",
      "아칼리"
    ],
    "matchupStats": {},
    "note": "26.23 고승률 조커픽(36위). 벽 넘기·궁 끊기·기동성이 뛰어난 브루저에 취약",
    "laneExtra": {},
    "rosterType": "joker"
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
      "wr": 54.86,
      "pr": 1.13,
      "br": 4.16,
      "games": 144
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
      "말파이트",
      "볼리베어",
      "잭스",
      "일라오이",
      "럼블"
    ],
    "matchupStats": {},
    "note": "AP 브루저(모데·럼블) 및 맞다이 우위 픽에 약함",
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
      "wr": 51.96,
      "pr": 0.8,
      "br": 0.57,
      "games": 102
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "카르마",
      "케넨",
      "이렐리아"
    ],
    "counter": [
      "아칼리",
      "요네",
      "제이스"
    ],
    "matchupStats": {},
    "note": "26.23 지표상 돌진·라인전 우위 픽(이렐리아 등)과 더 긴 견제 사거리에 취약",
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
      "wr": 51.5,
      "pr": 2.36,
      "br": 0.14,
      "games": 301
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 24계단 급상승",
      "resetHistory": false
    },
    "hard": [
      "요네",
      "일라오이",
      "워윅",
      "피오라"
    ],
    "counter": [
      "올라프",
      "뽀삐",
      "다리우스",
      "이렐리아"
    ],
    "matchupStats": {
      "요네": {
        "wr": 39.6,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "요네 Q3타 에어본을 오른 W(저지불가)로 씹어야 반격 각이 나옵니다.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "올라프": {
        "wr": 40.2,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "올라프 R에 모든 CC가 무력화되므로 6렙 이후엔 타워 앞 파밍 위주로 운영하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "제이스": {
        "wr": 66.7,
        "delta2": 15.12,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.67,
        "soloKill": 0.6,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 46.7,
        "delta2": -4.77,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.27,
        "soloKill": -1.13,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 24계단 급상승(18위). 지표상 요네(60.4%), 올라프(59.8%)가 매우 강력",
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
      "wr": 52.39,
      "pr": 5.41,
      "br": 8.09,
      "games": 689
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
      "트린다미어",
      "피오라",
      "일라오이"
    ],
    "matchupStats": {
      "아칼리": {
        "wr": 41.2,
        "delta2": -9.35,
        "gd15": null,
        "games": 17,
        "patches": 1,
        "tip": "장막(W)이 켜지면 궁극기 지속 시간이 끊기므로 장막이 빠진 뒤 궁+유체화를 켜세요.",
        "firstTower": null,
        "plates": -1.41,
        "soloKill": -0.41,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "제이스": {
        "wr": 56.8,
        "delta2": 4.77,
        "gd15": null,
        "games": 56,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 5.0,
        "soloKill": 31.0,
        "csAdv": null,
        "archetype": null
      },
      "카밀": {
        "wr": 47.5,
        "delta2": -2.61,
        "gd15": null,
        "games": 40,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 4.0,
        "soloKill": 15.0,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 58.7,
        "delta2": 7.07,
        "gd15": null,
        "games": 46,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -7.0,
        "soloKill": 5.0,
        "csAdv": null,
        "archetype": null
      },
      "사이온": {
        "wr": 57.9,
        "delta2": 8.28,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -7.0,
        "soloKill": 19.0,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 57.9,
        "delta2": 5.32,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.84,
        "soloKill": 1.32,
        "csAdv": null,
        "archetype": null
      },
      "티모": {
        "wr": 57.1,
        "delta2": 6.24,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.43,
        "soloKill": 1.48,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 40.9,
        "delta2": -11.02,
        "gd15": null,
        "games": 22,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.14,
        "soloKill": 0.32,
        "csAdv": null,
        "archetype": null
      },
      "다리우스": {
        "wr": 66.7,
        "delta2": 15.99,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.19,
        "soloKill": -0.52,
        "csAdv": null,
        "archetype": null
      },
      "갱플랭크": {
        "wr": 40.0,
        "delta2": -9.45,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.6,
        "soloKill": 1.4,
        "csAdv": null,
        "archetype": null
      },
      "클레드": {
        "wr": 50.0,
        "delta2": -0.08,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.81,
        "soloKill": -1.0,
        "csAdv": null,
        "archetype": null
      },
      "자헨": {
        "wr": 64.7,
        "delta2": 13.42,
        "gd15": null,
        "games": 17,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.88,
        "soloKill": 0.71,
        "csAdv": null,
        "archetype": null
      },
      "트런들": {
        "wr": 43.8,
        "delta2": -6.59,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -5.12,
        "soloKill": 0.81,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 상위권(6위). 궁극기 지속 시간을 장막(아칼리)·회피/이동기로 흘리는 픽에 약함",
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
      "wr": 47.24,
      "pr": 8.55,
      "br": 13.53,
      "games": 1088
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "아칼리",
      "제이스"
    ],
    "counter": [
      "세트",
      "아트록스",
      "레넥톤",
      "피오라",
      "사이온",
      "다리우스",
      "판테온"
    ],
    "matchupStats": {
      "잭스": {
        "wr": 52.1,
        "delta2": 3.05,
        "gd15": null,
        "games": 71,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -14.67,
        "soloKill": -38.0,
        "csAdv": null,
        "archetype": null
      },
      "제이스": {
        "wr": 40.1,
        "delta2": -9.36,
        "gd15": null,
        "games": 63,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -2.57,
        "soloKill": -0.6,
        "csAdv": null,
        "archetype": null
      },
      "레넥톤": {
        "wr": 46.7,
        "delta2": -3.82,
        "gd15": null,
        "games": 60,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.73,
        "soloKill": -0.38,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 53.6,
        "delta2": 4.25,
        "gd15": null,
        "games": 49,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 1.15,
        "soloKill": -0.37,
        "csAdv": null,
        "archetype": null
      },
      "아칼리": {
        "wr": 35.9,
        "delta2": -12.08,
        "gd15": null,
        "games": 39,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.0,
        "soloKill": -99.0,
        "csAdv": null,
        "archetype": null
      },
      "암베사": {
        "wr": 53.7,
        "delta2": 4.58,
        "gd15": null,
        "games": 41,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.22,
        "soloKill": -0.73,
        "csAdv": null,
        "archetype": null
      },
      "이렐리아": {
        "wr": 57.1,
        "delta2": 9.29,
        "gd15": null,
        "games": 39,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -17.0,
        "soloKill": -65.0,
        "csAdv": null,
        "archetype": null
      },
      "나르": {
        "wr": 44.0,
        "delta2": -4.08,
        "gd15": null,
        "games": 25,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.24,
        "soloKill": -0.08,
        "csAdv": null,
        "archetype": null
      },
      "사이온": {
        "wr": 35.6,
        "delta2": -11.44,
        "gd15": null,
        "games": 37,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 0.53,
        "soloKill": 0.58,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 34.0,
        "delta2": -14.62,
        "gd15": null,
        "games": 36,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -2.67,
        "soloKill": 9.33,
        "csAdv": null,
        "archetype": null
      },
      "피오라": {
        "wr": 38.9,
        "delta2": -8.51,
        "gd15": null,
        "games": 36,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -5.39,
        "soloKill": -0.83,
        "csAdv": null,
        "archetype": null
      },
      "말파이트": {
        "wr": 64.5,
        "delta2": 16.68,
        "gd15": null,
        "games": 31,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -4.5,
        "soloKill": 11.5,
        "csAdv": null,
        "archetype": null
      },
      "럼블": {
        "wr": 65.4,
        "delta2": 14.14,
        "gd15": null,
        "games": 26,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 5.5,
        "soloKill": 1.5,
        "csAdv": null,
        "archetype": null
      },
      "카밀": {
        "wr": 50.0,
        "delta2": 2.47,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.45,
        "soloKill": -0.1,
        "csAdv": null,
        "archetype": null
      },
      "올라프": {
        "wr": 42.1,
        "delta2": -5.32,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.84,
        "soloKill": -1.32,
        "csAdv": null,
        "archetype": null
      },
      "야스오": {
        "wr": 51.7,
        "delta2": 2.85,
        "gd15": null,
        "games": 22,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 12.0,
        "soloKill": -10.0,
        "csAdv": null,
        "archetype": null
      },
      "갱플랭크": {
        "wr": 57.1,
        "delta2": 10.23,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.43,
        "soloKill": 1.57,
        "csAdv": null,
        "archetype": null
      },
      "자헨": {
        "wr": 52.6,
        "delta2": 3.89,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.89,
        "soloKill": -0.47,
        "csAdv": null,
        "archetype": null
      },
      "문도 박사": {
        "wr": 50.0,
        "delta2": 0.05,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.35,
        "soloKill": 1.2,
        "csAdv": null,
        "archetype": null
      },
      "판테온": {
        "wr": 50.0,
        "delta2": 1.43,
        "gd15": null,
        "games": 22,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.68,
        "soloKill": -0.36,
        "csAdv": null,
        "archetype": null
      },
      "다리우스": {
        "wr": 47.4,
        "delta2": -0.74,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -7.0,
        "soloKill": 1.0,
        "csAdv": null,
        "archetype": null
      },
      "볼리베어": {
        "wr": 44.4,
        "delta2": -2.61,
        "gd15": null,
        "games": 18,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.56,
        "soloKill": -1.5,
        "csAdv": null,
        "archetype": null
      },
      "케넨": {
        "wr": 62.5,
        "delta2": 13.12,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 5.0,
        "soloKill": -0.38,
        "csAdv": null,
        "archetype": null
      },
      "가렌": {
        "wr": 37.5,
        "delta2": -10.89,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -5.44,
        "soloKill": -2.44,
        "csAdv": null,
        "archetype": null
      },
      "티모": {
        "wr": 20.0,
        "delta2": -28.29,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -5.13,
        "soloKill": -0.27,
        "csAdv": null,
        "archetype": null
      },
      "세트": {
        "wr": 17.6,
        "delta2": -30.29,
        "gd15": null,
        "games": 17,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -5.29,
        "soloKill": -1.53,
        "csAdv": null,
        "archetype": null
      },
      "그라가스": {
        "wr": 73.3,
        "delta2": 25.95,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.0,
        "soloKill": -2.0,
        "csAdv": null,
        "archetype": null
      }
    },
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
      "wr": 45.08,
      "pr": 2.32,
      "br": 3.45,
      "games": 295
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
      "잭스",
      "모데카이저"
    ],
    "matchupStats": {
      "모데카이저": {
        "wr": 40.7,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "모데 궁극기에 끌려가면 마녀와 분리되므로, W(벽)를 아꼈다가 궁 안에서 시간 끄는 용도로 쓰세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "이렐리아": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 3,
        "tip": "구울이 이렐리아 Q 스택 먹이가 되므로 6렙 전 무리한 E 소환을 자제하고 덤불 조끼를 고려하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "제이스": {
        "wr": 36.4,
        "delta2": -11.98,
        "gd15": null,
        "games": 33,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -7.0,
        "soloKill": -6.0,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 56.2,
        "delta2": 7.94,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 4.69,
        "soloKill": -0.75,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 46.7,
        "delta2": -1.27,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.2,
        "soloKill": -1.2,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 지표상 모데카이저(59.3%)도 궁극기로 안개 마녀를 분리해 강력한 카운터로 작용",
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
      "wr": 43.08,
      "pr": 0.51,
      "br": 0.16,
      "games": 65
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
      "그웬",
      "나르",
      "다리우스"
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
      "wr": 55.0,
      "pr": 1.26,
      "br": 0.13,
      "games": 160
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
    "note": "26.23 잭스 카운터(64.3%)로 부각. 궁(R) 처형을 저지불가로 씹는 올라프에 취약",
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
      "wr": 48.62,
      "pr": 1.42,
      "br": 0.42,
      "games": 181
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "베인",
      "케넨"
    ],
    "counter": [
      "잭스",
      "바루스",
      "볼리베어"
    ],
    "matchupStats": {},
    "note": "원거리 카이팅·치감 및 근접 맞다이 최상위권(볼베·잭스)에 약함",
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
      "wr": 51.61,
      "pr": 6.35,
      "br": 24.99,
      "games": 808
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 2위 꿀챔",
      "resetHistory": false
    },
    "hard": [
      "잭스",
      "트린다미어",
      "자헨",
      "워윅",
      "세트",
      "볼리베어"
    ],
    "counter": [
      "레넥톤",
      "말파이트",
      "트런들"
    ],
    "matchupStats": {
      "자헨": {
        "wr": 47.8,
        "delta2": -3.1,
        "gd15": null,
        "games": 23,
        "patches": 1,
        "tip": "초반 정면 맞다이가 밀리므로 4스택과 몰왕 타이밍을 맞춰 교전하세요.",
        "firstTower": null,
        "plates": 1.74,
        "soloKill": 0.7,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "볼리베어": {
        "wr": 61.1,
        "delta2": 11.91,
        "gd15": null,
        "games": 18,
        "patches": 1,
        "tip": "볼베 W 표식이 찍히면 절대 장기전을 하지 말고 미니언 Q로 빠져나오세요.",
        "firstTower": null,
        "plates": -10.0,
        "soloKill": 3.0,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "레넥톤": {
        "wr": 47.1,
        "delta2": -5.61,
        "gd15": null,
        "games": 34,
        "patches": 1,
        "tip": "레넥톤 강화 W 스턴을 이렐리아 W(피해 감소)로 받아내는 타이밍이 핵심입니다.",
        "firstTower": null,
        "plates": -12.67,
        "soloKill": 0.33,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "제이스": {
        "wr": 54.9,
        "delta2": 3.26,
        "gd15": null,
        "games": 51,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.67,
        "soloKill": 27.33,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 42.9,
        "delta2": -9.29,
        "gd15": null,
        "games": 39,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 17.0,
        "soloKill": 65.0,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 41.2,
        "delta2": -10.04,
        "gd15": null,
        "games": 34,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.0,
        "soloKill": -53.0,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 59.0,
        "delta2": 7.47,
        "gd15": null,
        "games": 39,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 7.0,
        "soloKill": -15.0,
        "csAdv": null,
        "archetype": null
      },
      "말파이트": {
        "wr": 47.1,
        "delta2": -2.9,
        "gd15": null,
        "games": 34,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 4.59,
        "soloKill": 0.91,
        "csAdv": null,
        "archetype": null
      },
      "갱플랭크": {
        "wr": 41.7,
        "delta2": -7.35,
        "gd15": null,
        "games": 36,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 18.0,
        "soloKill": 32.0,
        "csAdv": null,
        "archetype": null
      },
      "암베사": {
        "wr": 48.0,
        "delta2": -3.3,
        "gd15": null,
        "games": 25,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 5.36,
        "soloKill": 0.76,
        "csAdv": null,
        "archetype": null
      },
      "피오라": {
        "wr": 50.0,
        "delta2": 0.41,
        "gd15": null,
        "games": 32,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.19,
        "soloKill": 0.34,
        "csAdv": null,
        "archetype": null
      },
      "나르": {
        "wr": 72.7,
        "delta2": 22.44,
        "gd15": null,
        "games": 22,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 11.0,
        "soloKill": 41.0,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 63.0,
        "delta2": 12.2,
        "gd15": null,
        "games": 27,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 16.0,
        "soloKill": 8.5,
        "csAdv": null,
        "archetype": null
      },
      "세트": {
        "wr": 58.3,
        "delta2": 8.23,
        "gd15": null,
        "games": 24,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -4.0,
        "soloKill": 9.0,
        "csAdv": null,
        "archetype": null
      },
      "카밀": {
        "wr": 30.0,
        "delta2": -19.71,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 5.4,
        "soloKill": -0.7,
        "csAdv": null,
        "archetype": null
      },
      "아칼리": {
        "wr": 35.0,
        "delta2": -15.16,
        "gd15": null,
        "games": 15,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": null
      },
      "케넨": {
        "wr": 33.3,
        "delta2": -18.27,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 6.0,
        "soloKill": 13.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 2위 꿀챔. 지표상 자헨(60.5%), 볼리베어(59.6%), 레넥톤(55.3%)이 최상위 카운터",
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
      "wr": 55.8,
      "pr": 1.76,
      "br": 1.23,
      "games": 224
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "케넨",
      "카시오페아",
      "요릭"
    ],
    "counter": [
      "라이즈",
      "베인",
      "티모",
      "제이스"
    ],
    "matchupStats": {
      "요릭": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 3,
        "tip": "요릭 구울이 일라오이 E(영혼의 시험)를 막아주므로 구울이 없을 때만 E를 던지세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "잭스": {
        "wr": 68.8,
        "delta2": 15.46,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.94,
        "soloKill": 0.81,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 73.3,
        "delta2": 19.67,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 8.0,
        "soloKill": 21.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "E(영혼의 시험)를 소환수로 막는 요릭과 원거리 지속딜 픽에 무력",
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
      "wr": 55.84,
      "pr": 0.6,
      "br": 0.67,
      "games": 77
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "볼리베어",
      "모데카이저",
      "일라오이"
    ],
    "counter": [
      "다리우스",
      "베인",
      "크산테",
      "럼블"
    ],
    "matchupStats": {},
    "note": "젤리 회수 방해·지속전 체급 우위 픽에 취약",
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
      "wr": 49.82,
      "pr": 4.26,
      "br": 0.53,
      "games": 542
    },
    "patchFlag": {
      "status": "meta_up",
      "label": "26.23 14위 꿀챔(벼폭검 너프 수혜)",
      "resetHistory": false
    },
    "hard": [
      "잭스",
      "베인",
      "볼리베어",
      "티모"
    ],
    "counter": [
      "올라프",
      "말파이트",
      "워윅",
      "제이스"
    ],
    "matchupStats": {
      "티모": {
        "wr": 34.1,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "실명(Q)에 딜이 끊기므로 선 2렙이나 정글 갱킹 없이는 무리한 진입을 피하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "크산테": {
        "wr": 53.8,
        "delta2": 3.16,
        "gd15": null,
        "games": 26,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.69,
        "soloKill": -0.15,
        "csAdv": null,
        "archetype": null
      },
      "이렐리아": {
        "wr": 52.2,
        "delta2": 3.1,
        "gd15": null,
        "games": 23,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.74,
        "soloKill": -0.7,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 37.5,
        "delta2": -12.84,
        "gd15": null,
        "games": 24,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.29,
        "soloKill": -0.92,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 50.0,
        "delta2": 0.09,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 8.0,
        "soloKill": 21.0,
        "csAdv": null,
        "archetype": null
      },
      "피오라": {
        "wr": 40.0,
        "delta2": -8.7,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -6.45,
        "soloKill": -1.6,
        "csAdv": null,
        "archetype": null
      },
      "암베사": {
        "wr": 44.3,
        "delta2": -6.11,
        "gd15": null,
        "games": 22,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -0.76,
        "soloKill": -0.33,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 47.4,
        "delta2": -3.89,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.89,
        "soloKill": 0.47,
        "csAdv": null,
        "archetype": null
      },
      "레넥톤": {
        "wr": 52.2,
        "delta2": 0.39,
        "gd15": null,
        "games": 23,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 4.04,
        "soloKill": -0.09,
        "csAdv": null,
        "archetype": null
      },
      "올라프": {
        "wr": 35.3,
        "delta2": -13.42,
        "gd15": null,
        "games": 17,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.88,
        "soloKill": -0.71,
        "csAdv": null,
        "archetype": null
      },
      "카밀": {
        "wr": 50.0,
        "delta2": 1.18,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -15.0,
        "soloKill": -10.0,
        "csAdv": null,
        "archetype": null
      },
      "다리우스": {
        "wr": 37.5,
        "delta2": -11.93,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -16.0,
        "soloKill": -3.0,
        "csAdv": null,
        "archetype": null
      },
      "제이스": {
        "wr": 60.0,
        "delta2": 9.25,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.87,
        "soloKill": 0.33,
        "csAdv": null,
        "archetype": null
      },
      "사이온": {
        "wr": 53.3,
        "delta2": 4.97,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -6.0,
        "soloKill": 3.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 14위 꿀챔(26.22 Q 버프+벼폭검 너프 수혜). 지표상 티모(65.9%) 압도적 하드카운터. 팔이 길거나 평타 차단 픽에 약함",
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
      "wr": 49.13,
      "pr": 8.99,
      "br": 16.53,
      "games": 1144
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "일라오이",
      "신지드",
      "우르곳",
      "가렌",
      "크산테",
      "뽀삐",
      "갱플랭크"
    ],
    "counter": [
      "블라디미르",
      "피오라",
      "올라프",
      "말파이트",
      "판테온",
      "아칼리"
    ],
    "matchupStats": {
      "신지드": {
        "wr": 33.3,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "접착제(W) 위에서 Q 도약이 막히므로 신지드 뒤를 쫓지 말고 라인 파밍에 집중하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "우르곳": {
        "wr": 35.7,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "반격(E) 타이밍에 우르곳 E(경멸)로 넘겨지지 않게 거리 조절을 유지하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "갱플랭크": {
        "wr": 50.9,
        "delta2": 3.08,
        "gd15": null,
        "games": 16,
        "patches": 3,
        "tip": "반격(E)으로 갱플 Q를 막을 수 있지만 화약통은 못 막으니 통을 먼저 지우세요.",
        "firstTower": null,
        "plates": 1.05,
        "soloKill": 0.24,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "가렌": {
        "wr": 42.6,
        "delta2": -6.74,
        "gd15": null,
        "games": 54,
        "patches": 1,
        "tip": "반격(E)으로 가렌 Q는 막지만 심판(E)은 못 막습니다. 가렌 E가 돌 때는 Q로 빠져나오세요.",
        "firstTower": null,
        "plates": -6.67,
        "soloKill": -30.67,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "말파이트": {
        "wr": 45.5,
        "delta2": -3.27,
        "gd15": null,
        "games": 22,
        "patches": 1,
        "tip": "말파이트 E 공속 감소가 치명적이므로 착취·짧은 W 딜교 위주로 버티세요.",
        "firstTower": null,
        "plates": 2.36,
        "soloKill": 1.23,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "하이머딩거": {
        "wr": null,
        "delta2": null,
        "gd15": -1907,
        "games": null,
        "patches": 1,
        "tip": "초반 포탑 압박이 극심하므로 도란 방패+재바 세팅으로 CS 손실만 최소화하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_trap"
      },
      "요네": {
        "wr": 47.9,
        "delta2": -3.05,
        "gd15": null,
        "games": 71,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 14.67,
        "soloKill": 38.0,
        "csAdv": null,
        "archetype": null
      },
      "그라가스": {
        "wr": 45.0,
        "delta2": -3.3,
        "gd15": null,
        "games": 40,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 9.0,
        "soloKill": 3.0,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 40.4,
        "delta2": -9.89,
        "gd15": null,
        "games": 52,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.0,
        "soloKill": -1.02,
        "csAdv": null,
        "archetype": null
      },
      "카밀": {
        "wr": 59.8,
        "delta2": 11.32,
        "gd15": null,
        "games": 53,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 6.36,
        "soloKill": 1.13,
        "csAdv": null,
        "archetype": null
      },
      "제이스": {
        "wr": 54.4,
        "delta2": 4.0,
        "gd15": null,
        "games": 57,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 8.0,
        "soloKill": 23.0,
        "csAdv": null,
        "archetype": null
      },
      "올라프": {
        "wr": 41.3,
        "delta2": -7.07,
        "gd15": null,
        "games": 46,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 7.0,
        "soloKill": -5.0,
        "csAdv": null,
        "archetype": null
      },
      "피오라": {
        "wr": 40.0,
        "delta2": -8.35,
        "gd15": null,
        "games": 40,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -14.0,
        "soloKill": -9.0,
        "csAdv": null,
        "archetype": null
      },
      "이렐리아": {
        "wr": 58.8,
        "delta2": 10.04,
        "gd15": null,
        "games": 34,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.0,
        "soloKill": 53.0,
        "csAdv": null,
        "archetype": null
      },
      "판테온": {
        "wr": 51.9,
        "delta2": 2.39,
        "gd15": null,
        "games": 27,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.22,
        "soloKill": -0.7,
        "csAdv": null,
        "archetype": null
      },
      "케넨": {
        "wr": 62.2,
        "delta2": 11.88,
        "gd15": null,
        "games": 37,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 4.24,
        "soloKill": -0.81,
        "csAdv": null,
        "archetype": null
      },
      "암베사": {
        "wr": 44.8,
        "delta2": -5.27,
        "gd15": null,
        "games": 29,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.62,
        "soloKill": -0.83,
        "csAdv": null,
        "archetype": null
      },
      "레넥톤": {
        "wr": 54.2,
        "delta2": 2.73,
        "gd15": null,
        "games": 24,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.17,
        "soloKill": 0.38,
        "csAdv": null,
        "archetype": null
      },
      "다리우스": {
        "wr": 33.3,
        "delta2": -15.79,
        "gd15": null,
        "games": 24,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -7.0,
        "soloKill": -2.0,
        "csAdv": null,
        "archetype": null
      },
      "자헨": {
        "wr": 62.5,
        "delta2": 12.84,
        "gd15": null,
        "games": 24,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.29,
        "soloKill": 0.92,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 55.0,
        "delta2": 5.43,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.65,
        "soloKill": 0.45,
        "csAdv": null,
        "archetype": null
      },
      "아칼리": {
        "wr": 55.9,
        "delta2": 6.98,
        "gd15": null,
        "games": 27,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 2.7,
        "soloKill": -1.74,
        "csAdv": null,
        "archetype": null
      },
      "나르": {
        "wr": 54.7,
        "delta2": 5.68,
        "gd15": null,
        "games": 19,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 4.28,
        "soloKill": -0.44,
        "csAdv": null,
        "archetype": null
      },
      "트린다미어": {
        "wr": 38.1,
        "delta2": -8.7,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -4.19,
        "soloKill": -1.19,
        "csAdv": null,
        "archetype": null
      },
      "문도 박사": {
        "wr": 76.0,
        "delta2": 25.11,
        "gd15": null,
        "games": 25,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.0,
        "soloKill": 8.0,
        "csAdv": null,
        "archetype": null
      },
      "볼리베어": {
        "wr": 42.1,
        "delta2": -5.85,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.63,
        "soloKill": 0.58,
        "csAdv": null,
        "archetype": null
      },
      "모데카이저": {
        "wr": 60.0,
        "delta2": 10.95,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.27,
        "soloKill": -1.07,
        "csAdv": null,
        "archetype": null
      },
      "야스오": {
        "wr": 50.0,
        "delta2": 0.2,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.8,
        "soloKill": 1.25,
        "csAdv": null,
        "archetype": null
      },
      "일라오이": {
        "wr": 31.2,
        "delta2": -15.47,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.94,
        "soloKill": -0.81,
        "csAdv": null,
        "archetype": null
      },
      "리븐": {
        "wr": 43.8,
        "delta2": -5.24,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.06,
        "soloKill": -1.62,
        "csAdv": null,
        "archetype": null
      },
      "요릭": {
        "wr": 53.3,
        "delta2": 1.27,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.2,
        "soloKill": 1.2,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 상위권(4위). 지표상 신지드(66.7%), 우르곳(64.3%), 갱플랭크(63.0%), 가렌(58.1%), 말파이트(54.5%), 하이머딩거(15분 +1,907G) 강세",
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
      "wr": 44.68,
      "pr": 0.74,
      "br": 22.3,
      "games": 94
    },
    "patchFlag": {
      "status": "nerf",
      "label": "26.23 벼락폭풍검 너프 직격탄",
      "resetHistory": false
    },
    "hard": [
      "가렌",
      "초가스",
      "말파이트"
    ],
    "counter": [
      "이렐리아",
      "아칼리",
      "리산드라",
      "레넥톤"
    ],
    "matchupStats": {},
    "note": "26.23 벼락폭풍검 너프 직격탄(39위). 방어력 탱커·체급 브루저 상대로 킬각 차단",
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
      "wr": 48.33,
      "pr": 10.34,
      "br": 23.92,
      "games": 1316
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [],
    "counter": [
      "이렐리아",
      "크산테",
      "올라프",
      "말파이트"
    ],
    "matchupStats": {
      "카밀": {
        "wr": 52.3,
        "delta2": 4.22,
        "gd15": null,
        "games": 44,
        "patches": 1,
        "tip": "카밀 E(갈고리) 돌진을 해머 E(천둥 강타)로 밀쳐내는 반응 속도가 생명입니다.",
        "firstTower": null,
        "plates": 4.0,
        "soloKill": 7.0,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "갱플랭크": {
        "wr": 64.3,
        "delta2": 16.88,
        "gd15": null,
        "games": 42,
        "patches": 1,
        "tip": "초반 평타 사거리로 화약통을 먼저 깨면서 주도권을 잡아야 합니다.",
        "firstTower": null,
        "plates": 3.71,
        "soloKill": 0.76,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "사이온": {
        "wr": 47.8,
        "delta2": 0.21,
        "gd15": null,
        "games": 33,
        "patches": 2,
        "tip": "초반 킬각을 못 내면 방어력 1코어 이후 뚫기 어려워지므로 초반 압박이 필수입니다.",
        "firstTower": null,
        "plates": 8.0,
        "soloKill": 18.0,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "말파이트": {
        "wr": 45.8,
        "delta2": -2.57,
        "gd15": null,
        "games": 101,
        "patches": 2,
        "tip": "6렙 전까지 말파이트 패시브 보호막을 계속 깨두고 6렙 궁 킬각을 조심하세요.",
        "firstTower": null,
        "plates": 11.0,
        "soloKill": -56.0,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "이렐리아": {
        "wr": 45.1,
        "delta2": -3.26,
        "gd15": -830,
        "games": 51,
        "patches": 1,
        "tip": "라인을 밀면 쫓겨 죽으므로 웨이브를 당겨서 포탑 앞을 유지하세요.",
        "firstTower": null,
        "plates": 0.67,
        "soloKill": -27.33,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "요네": {
        "wr": 59.9,
        "delta2": 9.36,
        "gd15": null,
        "games": 63,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 2.57,
        "soloKill": 0.6,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 43.8,
        "delta2": -6.09,
        "gd15": null,
        "games": 73,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -5.0,
        "soloKill": -52.0,
        "csAdv": null,
        "archetype": null
      },
      "올라프": {
        "wr": 43.2,
        "delta2": -4.77,
        "gd15": null,
        "games": 56,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -5.0,
        "soloKill": -31.0,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 45.6,
        "delta2": -4.0,
        "gd15": null,
        "games": 57,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -8.0,
        "soloKill": -23.0,
        "csAdv": null,
        "archetype": null
      },
      "암베사": {
        "wr": 57.5,
        "delta2": 7.84,
        "gd15": null,
        "games": 40,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.0,
        "soloKill": 39.0,
        "csAdv": null,
        "archetype": null
      },
      "피오라": {
        "wr": 44.2,
        "delta2": -3.75,
        "gd15": null,
        "games": 43,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -12.0,
        "soloKill": 4.0,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 47.7,
        "delta2": -1.46,
        "gd15": null,
        "games": 44,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.0,
        "soloKill": -16.0,
        "csAdv": null,
        "archetype": null
      },
      "나르": {
        "wr": 46.2,
        "delta2": -2.42,
        "gd15": null,
        "games": 39,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 17.0,
        "soloKill": 58.0,
        "csAdv": null,
        "archetype": null
      },
      "요릭": {
        "wr": 63.6,
        "delta2": 11.98,
        "gd15": null,
        "games": 33,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 7.0,
        "soloKill": 6.0,
        "csAdv": null,
        "archetype": null
      },
      "그라가스": {
        "wr": 48.5,
        "delta2": 0.61,
        "gd15": null,
        "games": 33,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.21,
        "soloKill": 0.12,
        "csAdv": null,
        "archetype": null
      },
      "판테온": {
        "wr": 45.5,
        "delta2": -3.61,
        "gd15": null,
        "games": 28,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 1.64,
        "soloKill": -0.71,
        "csAdv": null,
        "archetype": null
      },
      "야스오": {
        "wr": 44.4,
        "delta2": -5.0,
        "gd15": null,
        "games": 18,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.61,
        "soloKill": -0.89,
        "csAdv": null,
        "archetype": null
      },
      "레넥톤": {
        "wr": 45.5,
        "delta2": -5.57,
        "gd15": null,
        "games": 22,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.32,
        "soloKill": 1.18,
        "csAdv": null,
        "archetype": null
      },
      "트린다미어": {
        "wr": 35.0,
        "delta2": -11.4,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -6.15,
        "soloKill": -1.45,
        "csAdv": null,
        "archetype": null
      },
      "아칼리": {
        "wr": 52.6,
        "delta2": 4.08,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.16,
        "soloKill": -0.26,
        "csAdv": null,
        "archetype": null
      },
      "문도 박사": {
        "wr": 16.7,
        "delta2": -33.79,
        "gd15": null,
        "games": 18,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -9.56,
        "soloKill": -1.22,
        "csAdv": null,
        "archetype": null
      },
      "럼블": {
        "wr": 37.5,
        "delta2": -14.3,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 6.0,
        "soloKill": -16.0,
        "csAdv": null,
        "archetype": null
      },
      "모데카이저": {
        "wr": 31.2,
        "delta2": -17.45,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.31,
        "soloKill": -2.0,
        "csAdv": null,
        "archetype": null
      },
      "오른": {
        "wr": 33.3,
        "delta2": -15.12,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.67,
        "soloKill": -0.6,
        "csAdv": null,
        "archetype": null
      },
      "자헨": {
        "wr": 40.0,
        "delta2": -9.25,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.87,
        "soloKill": -0.33,
        "csAdv": null,
        "archetype": null
      },
      "티모": {
        "wr": 43.8,
        "delta2": -5.03,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.0,
        "soloKill": 5.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 지표상 카밀(63.6%), 갱플랭크(60.3%), 사이온(58.8%), 말파이트(56.0%)가 매우 강하며 15분 골드는 이렐리아(+830G) 최강",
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
      "wr": 50.7,
      "pr": 1.12,
      "br": 0.83,
      "games": 142
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "베인",
      "모데카이저",
      "올라프"
    ],
    "counter": [
      "그웬",
      "피오라",
      "아트록스"
    ],
    "matchupStats": {},
    "note": "체력 비례 피해 브루저에 취약",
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
      "wr": 52.18,
      "pr": 5.4,
      "br": 1.23,
      "games": 688
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "잭스",
      "모데카이저",
      "볼리베어",
      "레넥톤",
      "티모"
    ],
    "counter": [
      "워윅",
      "다리우스"
    ],
    "matchupStats": {
      "잭스": {
        "wr": 40.2,
        "delta2": -11.32,
        "gd15": null,
        "games": 53,
        "patches": 2,
        "tip": "카밀 Q2타 고정 피해가 잭스 반격(E)에 막힙니다. 잭스 E가 돌 때 E(갈고리)로 빠지세요.",
        "firstTower": null,
        "plates": -6.36,
        "soloKill": -1.13,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "올라프": {
        "wr": 52.5,
        "delta2": 2.61,
        "gd15": null,
        "games": 40,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -4.0,
        "soloKill": -15.0,
        "csAdv": null,
        "archetype": null
      },
      "레넥톤": {
        "wr": 47.2,
        "delta2": -5.79,
        "gd15": null,
        "games": 36,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.75,
        "soloKill": -0.67,
        "csAdv": null,
        "archetype": null
      },
      "제이스": {
        "wr": 47.7,
        "delta2": -4.22,
        "gd15": null,
        "games": 44,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -4.0,
        "soloKill": -7.0,
        "csAdv": null,
        "archetype": null
      },
      "암베사": {
        "wr": 47.6,
        "delta2": -3.99,
        "gd15": null,
        "games": 42,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.6,
        "soloKill": 0.24,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 51.4,
        "delta2": -0.42,
        "gd15": null,
        "games": 26,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -5.0,
        "soloKill": -4.0,
        "csAdv": null,
        "archetype": null
      },
      "피오라": {
        "wr": 60.1,
        "delta2": 10.23,
        "gd15": null,
        "games": 18,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -4.41,
        "soloKill": 0.06,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 50.0,
        "delta2": -2.47,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.45,
        "soloKill": 0.1,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 65.0,
        "delta2": 13.91,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.4,
        "soloKill": 0.5,
        "csAdv": null,
        "archetype": null
      },
      "이렐리아": {
        "wr": 70.0,
        "delta2": 19.71,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -5.4,
        "soloKill": 0.7,
        "csAdv": null,
        "archetype": null
      },
      "나르": {
        "wr": 71.4,
        "delta2": 20.85,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.05,
        "soloKill": 0.48,
        "csAdv": null,
        "archetype": null
      },
      "자헨": {
        "wr": 50.0,
        "delta2": -1.18,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 15.0,
        "soloKill": 10.0,
        "csAdv": null,
        "archetype": null
      },
      "갱플랭크": {
        "wr": 50.0,
        "delta2": 0.66,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.81,
        "soloKill": 0.81,
        "csAdv": null,
        "archetype": null
      },
      "다리우스": {
        "wr": 56.1,
        "delta2": 5.49,
        "gd15": null,
        "games": 15,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 상위권(7위). 평타 차단(잭스·티모)과 초반 정면 맞다이 강자에 약함",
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
      "wr": 51.9,
      "pr": 0.62,
      "br": 2.1,
      "games": 79
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "올라프"
    ],
    "counter": [
      "이렐리아",
      "제이스",
      "요릭"
    ],
    "matchupStats": {},
    "note": "독 장판(W) 위에서도 CC 면제로 돌진하는 올라프가 천적",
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
      "wr": 48.48,
      "pr": 3.37,
      "br": 3.05,
      "games": 429
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "제이스",
      "요릭",
      "나서스"
    ],
    "counter": [
      "잭스",
      "이렐리아"
    ],
    "matchupStats": {
      "피오라": {
        "wr": 55.0,
        "delta2": 6.98,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.15,
        "soloKill": 1.45,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 37.8,
        "delta2": -11.88,
        "gd15": null,
        "games": 37,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -4.24,
        "soloKill": 0.81,
        "csAdv": null,
        "archetype": null
      },
      "말파이트": {
        "wr": 28.6,
        "delta2": -19.84,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -10.0,
        "soloKill": -12.0,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 37.5,
        "delta2": -13.12,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -5.0,
        "soloKill": 0.38,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 33.3,
        "delta2": -16.67,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.67,
        "soloKill": 0.2,
        "csAdv": null,
        "archetype": null
      },
      "이렐리아": {
        "wr": 66.7,
        "delta2": 18.27,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -6.0,
        "soloKill": -13.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 천상계 피오라 카운터로 자주 기용. 유지력·라인 푸시 압박(요릭·나서스)과 맞포킹(제이스)에 약함",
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
      "wr": 50.39,
      "pr": 1.0,
      "br": 0.21,
      "games": 127
    },
    "patchFlag": {
      "status": "buff",
      "label": "최근 Q·R 쿨 버프",
      "resetHistory": false
    },
    "hard": [
      "나서스",
      "럼블",
      "티모",
      "이렐리아",
      "잭스",
      "제이스"
    ],
    "counter": [
      "라이즈"
    ],
    "matchupStats": {
      "크산테": {
        "wr": 62.5,
        "delta2": 11.58,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 13.0,
        "soloKill": 21.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "최근 Q·R 쿨타임 버프 후 후반 승률 최상위권. 초반 다이브·추격형 픽에 취약",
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
      "wr": 51.43,
      "pr": 0.82,
      "br": 0.38,
      "games": 105
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "말파이트",
      "이렐리아",
      "럼블"
    ],
    "counter": [
      "요릭",
      "사이온",
      "다리우스",
      "티모"
    ],
    "matchupStats": {
      "이렐리아": {
        "wr": 32.3,
        "delta2": null,
        "gd15": -1932,
        "games": null,
        "patches": 1,
        "tip": "퀸 E(공중제비)를 써도 이렐리아 Q로 바로 따라붙습니다. 6렙 전 타워 앞 파밍 후 로밍으로 푸세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "티모": {
        "wr": 36.7,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "실명(Q)이 빠지기 전엔 정면 평타 딜교를 피하고 시야 확보 후 로밍을 노리세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "다리우스": {
        "wr": 41.0,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "다리우스 E(선고)로 퀸 E가 끊기면 즉사합니다. E를 선진입용으로 절대 쓰지 마세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      }
    },
    "note": "26.23 지표상 이렐리아(67.7%, 15분 +1,932G), 티모(63.3%), 다리우스(59.0%)가 최강 카운터",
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
      "wr": 48.55,
      "pr": 8.69,
      "br": 5.53,
      "games": 1106
    },
    "patchFlag": {
      "status": "buff",
      "label": "26.23 W 버프",
      "resetHistory": false
    },
    "hard": [
      "가렌"
    ],
    "counter": [
      "일라오이",
      "그웬",
      "럼블",
      "갱플랭크",
      "요릭",
      "피오라",
      "이렐리아",
      "나르"
    ],
    "matchupStats": {
      "암베사": {
        "wr": 51.2,
        "delta2": 1.43,
        "gd15": null,
        "games": 43,
        "patches": 1,
        "tip": "암베사의 기동성 때문에 Q3·W 적중이 어렵습니다. 포탑 쪽 벽각을 노려 반격하세요.",
        "firstTower": null,
        "plates": -0.95,
        "soloKill": 0.47,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "가렌": {
        "wr": 44.0,
        "delta2": -5.05,
        "gd15": null,
        "games": 25,
        "patches": 1,
        "tip": "가렌 침묵(Q)과 궁극기 고정 피해에 총공세(R) 상태가 매우 취약합니다. 반피 이하로 R을 쓰지 마세요.",
        "firstTower": null,
        "plates": -3.68,
        "soloKill": -0.72,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "갱플랭크": {
        "wr": 38.1,
        "delta2": -9.42,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": "갱플 귤(W)이 크산테 R을 풀 수 있으므로 귤이 빠진 타이밍을 노리세요.",
        "firstTower": null,
        "plates": 0.76,
        "soloKill": 0.9,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "럼블": {
        "wr": 42.9,
        "delta2": -9.02,
        "gd15": null,
        "games": 28,
        "patches": 1,
        "tip": "초반 마방 1코어(케이닉 루컨 등) 전까지 과열 딜교를 피하세요.",
        "firstTower": null,
        "plates": 1.0,
        "soloKill": 0.64,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "나르": {
        "wr": 45.2,
        "delta2": -3.53,
        "gd15": -563,
        "games": 62,
        "patches": 1,
        "tip": "도란 방패+재바로 버티며 6렙 이후 벽각을 노리세요.",
        "firstTower": null,
        "plates": -0.16,
        "soloKill": 0.56,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "제이스": {
        "wr": 56.2,
        "delta2": 6.09,
        "gd15": null,
        "games": 73,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 5.0,
        "soloKill": 52.0,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 59.6,
        "delta2": 9.89,
        "gd15": null,
        "games": 52,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.0,
        "soloKill": 1.02,
        "csAdv": null,
        "archetype": null
      },
      "레넥톤": {
        "wr": 53.1,
        "delta2": 1.92,
        "gd15": null,
        "games": 32,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -0.28,
        "soloKill": 0.03,
        "csAdv": null,
        "archetype": null
      },
      "다리우스": {
        "wr": 47.6,
        "delta2": -1.19,
        "gd15": null,
        "games": 42,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 17.0,
        "soloKill": 3.0,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 46.4,
        "delta2": -4.25,
        "gd15": null,
        "games": 49,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -1.15,
        "soloKill": 0.37,
        "csAdv": null,
        "archetype": null
      },
      "베인": {
        "wr": 50.7,
        "delta2": 0.92,
        "gd15": null,
        "games": 37,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -9.0,
        "soloKill": 6.0,
        "csAdv": null,
        "archetype": null
      },
      "자헨": {
        "wr": 46.2,
        "delta2": -3.16,
        "gd15": null,
        "games": 26,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.69,
        "soloKill": 0.15,
        "csAdv": null,
        "archetype": null
      },
      "이렐리아": {
        "wr": 41.0,
        "delta2": -7.47,
        "gd15": null,
        "games": 39,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -7.0,
        "soloKill": 15.0,
        "csAdv": null,
        "archetype": null
      },
      "피오라": {
        "wr": 38.9,
        "delta2": -9.16,
        "gd15": null,
        "games": 36,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -8.42,
        "soloKill": -2.06,
        "csAdv": null,
        "archetype": null
      },
      "카밀": {
        "wr": 48.6,
        "delta2": 0.42,
        "gd15": null,
        "games": 26,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 5.0,
        "soloKill": 4.0,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 55.2,
        "delta2": 5.93,
        "gd15": null,
        "games": 29,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 5.0,
        "soloKill": 2.5,
        "csAdv": null,
        "archetype": null
      },
      "말파이트": {
        "wr": 40.0,
        "delta2": -8.47,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 7.0,
        "soloKill": 24.0,
        "csAdv": null,
        "archetype": null
      },
      "그웬": {
        "wr": 38.9,
        "delta2": -10.68,
        "gd15": null,
        "games": 18,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.06,
        "soloKill": 0.83,
        "csAdv": null,
        "archetype": null
      },
      "올라프": {
        "wr": 59.1,
        "delta2": 11.02,
        "gd15": null,
        "games": 22,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.14,
        "soloKill": -0.32,
        "csAdv": null,
        "archetype": null
      },
      "판테온": {
        "wr": 47.4,
        "delta2": -1.82,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.32,
        "soloKill": 0.47,
        "csAdv": null,
        "archetype": null
      },
      "케일": {
        "wr": 37.5,
        "delta2": -11.58,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -13.0,
        "soloKill": -21.0,
        "csAdv": null,
        "archetype": null
      },
      "사이온": {
        "wr": 45.0,
        "delta2": -2.7,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.0,
        "soloKill": 14.0,
        "csAdv": null,
        "archetype": null
      },
      "볼리베어": {
        "wr": 41.2,
        "delta2": -6.46,
        "gd15": null,
        "games": 17,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -20.0,
        "soloKill": -10.0,
        "csAdv": null,
        "archetype": null
      },
      "모데카이저": {
        "wr": 52.9,
        "delta2": 4.14,
        "gd15": null,
        "games": 17,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 1.29,
        "soloKill": 0.06,
        "csAdv": null,
        "archetype": null
      },
      "케넨": {
        "wr": 66.7,
        "delta2": 16.67,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.67,
        "soloKill": -0.2,
        "csAdv": null,
        "archetype": null
      },
      "아칼리": {
        "wr": 60.0,
        "delta2": 11.37,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.87,
        "soloKill": 0.67,
        "csAdv": null,
        "archetype": null
      },
      "요릭": {
        "wr": 43.8,
        "delta2": -7.94,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -4.69,
        "soloKill": 0.75,
        "csAdv": null,
        "archetype": null
      },
      "오른": {
        "wr": 53.3,
        "delta2": 4.77,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 3.27,
        "soloKill": 1.13,
        "csAdv": null,
        "archetype": null
      },
      "일라오이": {
        "wr": 26.7,
        "delta2": -19.68,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -8.0,
        "soloKill": -21.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 W 버프. 지표상 암베사(61.9%), 가렌(61.8%), 갱플랭크(58.9%), 럼블(54.9%) 및 나르(15분 +563G)가 매우 강함",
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
      "wr": 52.23,
      "pr": 1.76,
      "br": 0.75,
      "games": 224
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "바루스",
      "피오라"
    ],
    "counter": [
      "케넨",
      "가렌",
      "뽀삐",
      "볼리베어",
      "말파이트",
      "잭스"
    ],
    "matchupStats": {
      "피오라": {
        "wr": null,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 3,
        "tip": "클레드 Q 밧줄 당겨지는 타이밍이 피오라 응수(W) 확정 기절 각이므로 선픽을 피하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "올라프": {
        "wr": 50.0,
        "delta2": 0.08,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.81,
        "soloKill": 1.0,
        "csAdv": null,
        "archetype": null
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
      "wr": 45.78,
      "pr": 0.65,
      "br": 0.33,
      "games": 83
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
    "note": "소환수로 Q(혀 채찍) 각을 원천 차단하는 요릭이 극상성",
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
      "wr": 51.61,
      "pr": 0.73,
      "br": 0.13,
      "games": 93
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "잭스",
      "볼리베어",
      "나르"
    ],
    "counter": [
      "아칼리"
    ],
    "matchupStats": {
      "올라프": {
        "wr": 56.2,
        "delta2": 6.59,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 5.12,
        "soloKill": -0.81,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 피오라 라인전 카운터(+1,197G). 평타 차단(잭스)과 카이팅(나르)에 취약",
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
      "wr": 55.52,
      "pr": 2.49,
      "br": 1.15,
      "games": 317
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "볼리베어",
      "퀸",
      "베인",
      "티모"
    ],
    "counter": [
      "크산테",
      "워윅",
      "말파이트"
    ],
    "matchupStats": {
      "티모": {
        "wr": 37.1,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "티모 실명(Q) 지속 시간 동안 딜이 0이 되므로 Q가 빠진 걸 확인하고 E+유체화로 진입하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "잭스": {
        "wr": 61.9,
        "delta2": 8.7,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 4.19,
        "soloKill": 1.19,
        "csAdv": null,
        "archetype": null
      },
      "제이스": {
        "wr": 65.0,
        "delta2": 11.4,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 6.15,
        "soloKill": 1.45,
        "csAdv": null,
        "archetype": null
      },
      "말파이트": {
        "wr": 52.9,
        "delta2": 0.94,
        "gd15": null,
        "games": 17,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 7.06,
        "soloKill": 0.35,
        "csAdv": null,
        "archetype": null
      },
      "암베사": {
        "wr": 43.8,
        "delta2": -9.46,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 2.06,
        "soloKill": -0.19,
        "csAdv": null,
        "archetype": null
      },
      "갱플랭크": {
        "wr": 56.2,
        "delta2": 5.19,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 6.56,
        "soloKill": 1.62,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 지표상 티모(62.9%)도 실명으로 트린다미어 상대로 압도적 우위",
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
      "wr": 50.67,
      "pr": 2.95,
      "br": 4.85,
      "games": 375
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "올라프",
      "카시오페아",
      "라이즈"
    ],
    "counter": [
      "말파이트",
      "나서스",
      "모데카이저",
      "사이온"
    ],
    "matchupStats": {
      "모데카이저": {
        "wr": 40.5,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "6렙 이후 모데 궁극기 안에서는 버섯이 지워지므로 E 끌림 각을 절대 주지 마세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "사이온": {
        "wr": 43.0,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "사이온 E 둔화 후 Q 차징에 맞으면 킬각이 나오므로 W 이속으로 옆으로 피하세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "말파이트": {
        "wr": 45.3,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "말파이트 Q 포킹과 6렙 원콤을 버티기 위해 초반 마방·체력 아이템을 섞으세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "이렐리아": {
        "wr": null,
        "delta2": null,
        "gd15": -954,
        "games": null,
        "patches": 1,
        "tip": "실명(Q)을 이렐리아가 Q로 붙은 직후에 아껴 써야 맞딜을 버팁니다.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_trap"
      },
      "올라프": {
        "wr": 42.9,
        "delta2": -6.24,
        "gd15": null,
        "games": 21,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.43,
        "soloKill": -1.48,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 80.0,
        "delta2": 28.29,
        "gd15": null,
        "games": 15,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 5.13,
        "soloKill": 0.27,
        "csAdv": null,
        "archetype": null
      },
      "제이스": {
        "wr": 56.2,
        "delta2": 5.03,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.0,
        "soloKill": -5.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 지표상 모데카이저(59.5%), 사이온(57.0%), 말파이트(54.7%), 이렐리아(15분 +954G)가 강세",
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
      "wr": 50.11,
      "pr": 3.65,
      "br": 4.85,
      "games": 465
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "올라프",
      "말파이트"
    ],
    "counter": [
      "피오라",
      "요릭",
      "크산테"
    ],
    "matchupStats": {
      "피오라": {
        "wr": 40.6,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "판테온 W 스턴이 피오라 응수(W)에 막히면 역기절 당하므로 Q 포킹 위주로 깎아두세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "late_turnaround"
      },
      "잭스": {
        "wr": 48.1,
        "delta2": -2.39,
        "gd15": null,
        "games": 27,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -2.22,
        "soloKill": 0.7,
        "csAdv": null,
        "archetype": null
      },
      "제이스": {
        "wr": 54.5,
        "delta2": 3.61,
        "gd15": null,
        "games": 28,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -1.64,
        "soloKill": 0.71,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 50.0,
        "delta2": -1.43,
        "gd15": null,
        "games": 22,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.68,
        "soloKill": 0.36,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 52.6,
        "delta2": 1.82,
        "gd15": null,
        "games": 19,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -3.32,
        "soloKill": -0.47,
        "csAdv": null,
        "archetype": null
      },
      "말파이트": {
        "wr": 41.2,
        "delta2": -8.05,
        "gd15": null,
        "games": 17,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -10.0,
        "soloKill": -12.0,
        "csAdv": null,
        "archetype": null
      },
      "레넥톤": {
        "wr": 68.7,
        "delta2": 16.74,
        "gd15": null,
        "games": 15,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": -2.38,
        "soloKill": -0.38,
        "csAdv": null,
        "archetype": null
      },
      "아트록스": {
        "wr": 62.5,
        "delta2": 12.45,
        "gd15": null,
        "games": 16,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -1.06,
        "soloKill": 0.31,
        "csAdv": null,
        "archetype": null
      },
      "사이온": {
        "wr": 55.0,
        "delta2": 6.52,
        "gd15": null,
        "games": 16,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 2.0,
        "soloKill": -1.67,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 상위권(12위). 지표상 피오라(59.4%)도 W 응수 구도로 판테온에게 강함",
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
      "wr": 52.43,
      "pr": 5.65,
      "br": 5.86,
      "games": 719
    },
    "patchFlag": {
      "status": null,
      "label": null,
      "resetHistory": false
    },
    "hard": [
      "베인",
      "퀸",
      "바루스"
    ],
    "counter": [
      "케넨",
      "레넥톤",
      "가렌",
      "세트"
    ],
    "matchupStats": {
      "아트록스": {
        "wr": 51.4,
        "delta2": 0.18,
        "gd15": null,
        "games": 35,
        "patches": 1,
        "tip": "아트록스 Q3타나 W 사슬 끊김 타이밍에 응수(W)를 맞추는 심리전이 핵심입니다.",
        "firstTower": null,
        "plates": 5.0,
        "soloKill": -1.0,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "가렌": {
        "wr": 43.6,
        "delta2": null,
        "gd15": null,
        "games": null,
        "patches": 1,
        "tip": "가렌 Q 침묵 모션을 응수(W)로 막으면 딜교가 크게 유리해집니다.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "레넥톤": {
        "wr": 49.3,
        "delta2": -3.82,
        "gd15": null,
        "games": 21,
        "patches": 2,
        "tip": "레넥톤 강화 W 스턴을 응수(W)로 반사하는 타이밍 싸움입니다.",
        "firstTower": null,
        "plates": -7.0,
        "soloKill": 3.0,
        "csAdv": null,
        "archetype": "lane_dominate"
      },
      "트런들": {
        "wr": null,
        "delta2": null,
        "gd15": -1197,
        "games": null,
        "patches": 1,
        "tip": "초반 정면 맞다이는 밀리므로 Q 급소 견제로 치고 빠지며 1코어 이후를 보세요.",
        "firstTower": null,
        "plates": null,
        "soloKill": null,
        "csAdv": null,
        "archetype": "lane_trap"
      },
      "제이스": {
        "wr": 55.8,
        "delta2": 3.75,
        "gd15": null,
        "games": 43,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 12.0,
        "soloKill": -4.0,
        "csAdv": null,
        "archetype": null
      },
      "잭스": {
        "wr": 60.0,
        "delta2": 8.35,
        "gd15": null,
        "games": 40,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 14.0,
        "soloKill": 9.0,
        "csAdv": null,
        "archetype": null
      },
      "크산테": {
        "wr": 61.1,
        "delta2": 9.16,
        "gd15": null,
        "games": 36,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 8.42,
        "soloKill": 2.06,
        "csAdv": null,
        "archetype": null
      },
      "요네": {
        "wr": 61.1,
        "delta2": 8.51,
        "gd15": null,
        "games": 36,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 5.39,
        "soloKill": 0.83,
        "csAdv": null,
        "archetype": null
      },
      "케넨": {
        "wr": 45.0,
        "delta2": -6.98,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.15,
        "soloKill": -1.45,
        "csAdv": null,
        "archetype": null
      },
      "이렐리아": {
        "wr": 50.0,
        "delta2": -0.41,
        "gd15": null,
        "games": 32,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.19,
        "soloKill": -0.34,
        "csAdv": null,
        "archetype": null
      },
      "말파이트": {
        "wr": 50.0,
        "delta2": -0.41,
        "gd15": null,
        "games": 30,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 0.0,
        "soloKill": -7.0,
        "csAdv": null,
        "archetype": null
      },
      "카밀": {
        "wr": 39.9,
        "delta2": -10.23,
        "gd15": null,
        "games": 18,
        "patches": 2,
        "tip": null,
        "firstTower": null,
        "plates": 4.41,
        "soloKill": -0.06,
        "csAdv": null,
        "archetype": null
      },
      "자헨": {
        "wr": 60.0,
        "delta2": 8.7,
        "gd15": null,
        "games": 20,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 6.45,
        "soloKill": 1.6,
        "csAdv": null,
        "archetype": null
      },
      "암베사": {
        "wr": 50.0,
        "delta2": -1.71,
        "gd15": null,
        "games": 24,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": 5.5,
        "soloKill": -0.5,
        "csAdv": null,
        "archetype": null
      },
      "다리우스": {
        "wr": 50.0,
        "delta2": -0.73,
        "gd15": null,
        "games": 18,
        "patches": 1,
        "tip": null,
        "firstTower": null,
        "plates": -7.0,
        "soloKill": -8.0,
        "csAdv": null,
        "archetype": null
      }
    },
    "note": "26.23 상위권(8위). 지표상 아트록스(57.0%), 가렌(56.4%), 레넥톤(53.3%), 트런들(15분 +1,197G) 및 천상계 케넨이 강세",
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
      "wr": 47.26,
      "pr": 1.15,
      "br": 1.98,
      "games": 146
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
    "note": "포탑을 장막·스택·원거리 스킬로 손쉽게 지우는 픽에 약함",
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
