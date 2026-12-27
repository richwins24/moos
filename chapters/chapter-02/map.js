window.ADVENTURE_CHAPTERS = window.ADVENTURE_CHAPTERS || {};
window.ADVENTURE_CHAPTERS["chapter-02"] = {
  "id": "chapter-02",
  "chapterNumber": 2,
  "title": "霧湖回聲",
  "biome": "沉霧湖畔", 
  "bossName": "沉鐘守衛",
  "sigilName": "湖畔回聲印",
  "objective": "喚醒三座湖畔神龕，平息沉鐘守衛的回聲",
  "intro": "霧氣覆住沉湖，遠方的古鐘一再響起。沿著湖岸尋回三枚回聲印。",
  "ending": "沉鐘守衛倒下，湖面終於不再回盪那道困住亡魂的鐘聲。三座神龕的微光匯成一道暖色晨曦，霧氣也隨之散去。你帶著湖心留下的回聲，為這片湖岸找回了安寧。",
  "world": {
    "width": 140,
    "depth": 116
  },
  "spawn": {
    "x": -50, 
    "z": 0
  },
  "portal": {
    "x": 52,
    "z": 0
  },
  "paths": [
    {
      "x": -35,
      "z": 0,
      "length": 30,
      "width": 8,
      "branch": false
    },
    {
      "x": -20,
      "z": 9,
      "length": 18,
      "width": 6,
      "branch": true
    },
    {
      "x": 5,
      "z": 16,
      "length": 50,
      "width": 8,
      "branch": false
    },
    {
      "x": -20,
      "z": -9,
      "length": 18,
      "width": 6,
      "branch": true
    },
    {
      "x": 5,
      "z": -16,
      "length": 50,
      "width": 8,
      "branch": false
    },
    {
      "x": 32,
      "z": 9,
      "length": 18,
      "width": 6,
      "branch": true
    },
    {
      "x": 32,
      "z": -9,
      "length": 18,
      "width": 6,
      "branch": true
    },
    {
      "x": 42,
      "z": 0,
      "length": 21,
      "width": 8,
      "branch": false
    }
  ],
  "clearZones": [
    {
      "type": "horizontal",
      "z": 0,
      "halfWidth": 4.5,
      "minX": -55,
      "maxX": -18
    },
    {
      "type": "horizontal",
      "z": 0,
      "halfWidth": 4.5,
      "minX": 31,
      "maxX": 55
    },
    {
      "type": "vertical",
      "x": -20,
      "halfWidth": 3.5,
      "minZ": -20,
      "maxZ": 20
    },
    {
      "type": "vertical",
      "x": 32,
      "halfWidth": 3.5,
      "minZ": -20,
      "maxZ": 20
    },
    {
      "type": "horizontal",
      "z": 16,
      "halfWidth": 4.5,
      "minX": -22,
      "maxX": 32
    },
    {
      "type": "horizontal",
      "z": -16,
      "halfWidth": 4.5,
      "minX": -22,
      "maxX": 32
    },
    {
      "type": "poi",
      "x": -50,
      "z": 0,
      "radius": 7
    },
    {
      "type": "poi",
      "x": -24,
      "z": -16,
      "radius": 7
    },
    {
      "type": "poi",
      "x": 4,
      "z": 21,
      "radius": 7
    },
    {
      "type": "poi",
      "x": 24,
      "z": -16,
      "radius": 7
    },
    {
      "type": "poi",
      "x": 43,
      "z": 0,
      "radius": 7
    },
    {
      "type": "poi",
      "x": 52,
      "z": 0,
      "radius": 7
    }
  ],
  "enemies": [
    [
      "slime",
      "霧沼黏團",
      -39,
      -9,
      42,
      7,
      20,
      10
    ],
    [
      "bat",
      "湖霧蝠",
      -27,
      11,
      35,
      8,
      19,
      9
    ],
    [
      "mushroom",
      "鐘苔菇怪",
      -6,
      -25,
      54,
      10,
      28,
      15
    ],
    [
      "wisp",
      "回聲燐靈",
      9,
      26,
      48,
      10,
      30,
      16
    ],
    [
      "wolf",
      "霧岸獵狼",
      25,
      21,
      66,
      12,
      36,
      20
    ],
    [
      "beetle",
      "銅殼鐘甲蟲",
      28,
      -23,
      74,
      12,
      38,
      21
    ],
    [
      "guardian",
      "沉鐘守衛",
      43,
      0,
      310,
      17,
      180,
      100,
      true
    ]
  ],
  "chests": [
    [
      -42,
      12,
      "healing"
    ],
    [
      1,
      -25,
      "armor"
    ],
    [
      28,
      27,
      "rare"
    ]
  ],
  "shrines": [
    [
      -24,
      -16
    ],
    [
      4,
      21
    ],
    [
      24,
      -16
    ]
  ],
  "blockers": [
    {
      "type": "ellipse",
      "x": 2,
      "z": 0,
      "rx": 14,
      "rz": 11
    }
  ],
  "vegetation": {
    "trees": 120,
    "bushes": 28,
    "rocks": 44,
    "bounds": {
      "xMin": -55,
      "xMax": 55,
      "zMin": -45,
      "zMax": 45
    },
    "bushBounds": {
      "xMin": -52,
      "xMax": 52,
      "zMin": -43,
      "zMax": 43
    },
    "rockBounds": {
      "xMin": -54,
      "xMax": 54,
      "zMin": -44,
      "zMax": 44
    }
  },
  "ambient": {
    "count": 36,
    "bounds": {
      "xMin": -48,
      "xMax": 48,
      "zMin": -42,
      "zMax": 42,
      "yMin": 1,
      "yMax": 6
    }
  },
  "terrain": {
    "background": "#87979a",
    "skyColor": "#aab7b4",
    "fogColor": "#87979a",
    "fogDensity": 0.012,
    "groundTint": [
      0.15,
      0.2,
      0.19
    ],
    "portalColor": "#90d9dc",
    "sparkColor": "#bde8e5",
    "water": {
      "x": 2,
      "z": 0,
      "rx": 14,
      "rz": 11,
      "color": "#527d83",
      "emissive": "#31565a"
    }
  }
};
