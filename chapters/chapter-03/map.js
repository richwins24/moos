window.ADVENTURE_CHAPTERS = window.ADVENTURE_CHAPTERS || {};
window.ADVENTURE_CHAPTERS["chapter-03"] = {
  "id": "chapter-03",
  "chapterNumber": 3,
  "title": "赤岩之心",
  "biome": "赤岩裂谷",
  "bossName": "赤岩心核守衛",
  "sigilName": "地脈火印",
  "objective": "啟動三座地脈神龕，擊敗赤岩心核守衛",
  "intro": "大地在腳下震動，熔岩照亮裂谷。啟動三座地脈神龕，讓熔火之心再次安息。",
  "ending": "赤岩心核守衛倒下，熔岩的怒吼逐漸沉入大地深處，三座神龕重新亮起溫暖的光。你將破碎的核心安放回地脈，裂谷終於停止震動。苔影之地迎來黎明，而一路同行的勇氣與善意，才是重新連結森林、湖泊與赤岩的真正力量。",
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
      "x": 0,
      "z": 0,
      "length": 104,
      "width": 8,
      "branch": false
    },
    {
      "x": -20,
      "z": 6,
      "length": 12,
      "width": 6,
      "branch": true
    },
    {
      "x": 2,
      "z": -7,
      "length": 14,
      "width": 6,
      "branch": true
    },
    {
      "x": 25,
      "z": 6,
      "length": 12,
      "width": 6,
      "branch": true
    }
  ],
  "clearZones": [
    {
      "type": "horizontal",
      "z": 0,
      "halfWidth": 5,
      "minX": -55,
      "maxX": 55
    },
    {
      "type": "vertical",
      "x": -20,
      "halfWidth": 3.5,
      "minZ": -1,
      "maxZ": 14
    },
    {
      "type": "vertical",
      "x": 2,
      "halfWidth": 3.5,
      "minZ": -16,
      "maxZ": 1
    },
    {
      "type": "vertical",
      "x": 25,
      "halfWidth": 3.5,
      "minZ": -1,
      "maxZ": 14
    },
    {
      "type": "poi",
      "x": -50,
      "z": 0,
      "radius": 7
    },
    {
      "type": "poi",
      "x": -20,
      "z": 13,
      "radius": 7
    },
    {
      "type": "poi",
      "x": 2,
      "z": -15,
      "radius": 7
    },
    {
      "type": "poi",
      "x": 25,
      "z": 13,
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
      "熔渣黏怪",
      -40,
      -14,
      45,
      8,
      21,
      11
    ],
    [
      "bat",
      "裂谷蝠",
      -31,
      16,
      38,
      8,
      22,
      12
    ],
    [
      "beetle",
      "赤甲岩蟲",
      -10,
      -20,
      64,
      11,
      34,
      18
    ],
    [
      "mushroom",
      "灰燼傘菇",
      10,
      19,
      58,
      10,
      31,
      17
    ],
    [
      "wolf",
      "裂岩獵狼",
      29,
      -15,
      72,
      13,
      42,
      24
    ],
    [
      "wisp",
      "地脈火靈",
      34,
      17,
      62,
      12,
      40,
      23
    ],
    [
      "guardian",
      "赤岩心核守衛",
      43,
      0,
      360,
      19,
      220,
      130,
      true
    ]
  ],
  "chests": [
    [
      -35,
      -6,
      "healing"
    ],
    [
      4,
      25,
      "armor"
    ],
    [
      31,
      -7,
      "rare"
    ]
  ],
  "shrines": [
    [
      -20,
      13
    ],
    [
      2,
      -15
    ],
    [
      25,
      13
    ]
  ],
  "blockers": [
    {
      "type": "ellipse",
      "x": -35,
      "z": 19,
      "rx": 5,
      "rz": 3.5
    },
    {
      "type": "ellipse",
      "x": 5,
      "z": 25,
      "rx": 6,
      "rz": 4
    },
    {
      "type": "ellipse",
      "x": 29,
      "z": -20,
      "rx": 5,
      "rz": 3.5
    }
  ],
  "vegetation": {
    "trees": 0,
    "bushes": 10,
    "rocks": 76,
    "bounds": {
      "xMin": -55,
      "xMax": 55,
      "zMin": -45,
      "zMax": 45
    },
    "bushBounds": {
      "xMin": -53,
      "xMax": 53,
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
    "count": 42,
    "bounds": {
      "xMin": -48,
      "xMax": 48,
      "zMin": -42,
      "zMax": 42,
      "yMin": 1,
      "yMax": 5
    }
  },
  "terrain": {
    "background": "#62413b",
    "skyColor": "#492d2a",
    "fogColor": "#62413b",
    "fogDensity": 0.013,
    "groundTint": [
      0.24,
      0.11,
      0.075
    ],
    "portalColor": "#f08a54",
    "sparkColor": "#ff9954",
    "lavaPools": [
      {
        "x": -35,
        "z": 19,
        "rx": 5,
        "rz": 3.5
      },
      {
        "x": 5,
        "z": 25,
        "rx": 6,
        "rz": 4
      },
      {
        "x": 29,
        "z": -20,
        "rx": 5,
        "rz": 3.5
      }
    ]
  }
};
