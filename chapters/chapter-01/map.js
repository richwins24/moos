window.ADVENTURE_CHAPTERS = window.ADVENTURE_CHAPTERS || {};
window.ADVENTURE_CHAPTERS["chapter-01"] = {
  "id": "chapter-01",
  "title": "森之封印",
  "biome": "苔影森林",
  "world": {
    "width": 140,
    "depth": 116
  },
  "spawn": {
    "x": -44,
    "z": 0
  },
  "portal": {
    "x": 52,
    "z": 0
  },
  "paths": [
    {
      "x": -5,
      "z": 0,
      "length": 103,
      "width": 7,
      "branch": false
    },
    {
      "x": -21,
      "z": -7,
      "length": 28,
      "width": 5,
      "branch": true
    },
    {
      "x": -7,
      "z": 5,
      "length": 30,
      "width": 5,
      "branch": true
    },
    {
      "x": 14,
      "z": 6,
      "length": 29,
      "width": 5,
      "branch": true
    },
    {
      "x": -29,
      "z": -6,
      "length": 14,
      "width": 5,
      "branch": true
    },
    {
      "x": -10,
      "z": 8,
      "length": 15,
      "width": 5,
      "branch": true
    },
    {
      "x": 16,
      "z": -7,
      "length": 14,
      "width": 5,
      "branch": true
    },
    {
      "x": 31,
      "z": 7,
      "length": 13,
      "width": 5,
      "branch": true
    },
    {
      "x": -45,
      "z": 0,
      "length": 14,
      "width": 5,
      "branch": true
    }
  ],
  "clearZones": [
    {
      "type": "horizontal",
      "z": 0,
      "halfWidth": 4.2,
      "minX": -54,
      "maxX": 44
    },
    {
      "type": "vertical",
      "x": -21,
      "halfWidth": 3,
      "minZ": -17,
      "maxZ": 17
    },
    {
      "type": "vertical",
      "x": -7,
      "halfWidth": 3,
      "minZ": -18,
      "maxZ": 18
    },
    {
      "type": "vertical",
      "x": 14,
      "halfWidth": 3,
      "minZ": -17,
      "maxZ": 17
    },
    {
      "type": "poi",
      "x": -30,
      "z": -12,
      "radius": 6
    },
    {
      "type": "poi",
      "x": -10,
      "z": 14,
      "radius": 6
    },
    {
      "type": "poi",
      "x": 16,
      "z": -13,
      "radius": 6
    },
    {
      "type": "poi",
      "x": 31,
      "z": 13,
      "radius": 6
    },
    {
      "type": "poi",
      "x": -44,
      "z": 0,
      "radius": 6
    },
    {
      "type": "poi",
      "x": 39,
      "z": 0,
      "radius": 6
    }
  ],
  "enemies": [
    [
      "slime",
      "荊棘史萊姆",
      -32,
      0,
      38,
      7,
      18,
      8
    ],
    [
      "mushroom",
      "苔甲菇妖",
      -18,
      7,
      48,
      9,
      25,
      13
    ],
    [
      "wolf",
      "森林狼",
      -4,
      0,
      58,
      11,
      30,
      16
    ],
    [
      "bat",
      "夜翅蝙蝠",
      7,
      0,
      34,
      8,
      20,
      9
    ],
    [
      "wisp",
      "森林光靈",
      0,
      -12,
      42,
      9,
      26,
      12
    ],
    [
      "beetle",
      "鐵甲甲蟲",
      23,
      0,
      64,
      12,
      34,
      18
    ],
    [
      "guardian",
      "古樹守衛",
      40,
      0,
      250,
      16,
      150,
      90,
      true
    ]
  ],
  "chests": [
    [
      -29,
      -12,
      "healing"
    ],
    [
      -10,
      14,
      "armor"
    ],
    [
      16,
      -13,
      "weapon"
    ],
    [
      31,
      13,
      "rare"
    ]
  ],
  "shrines": [
    [
      -21,
      13
    ],
    [
      -7,
      -15
    ],
    [
      15,
      13
    ]
  ],
  "vegetation": {
    "trees": 275,
    "bushes": 82,
    "rocks": 32,
    "bounds": {
      "xMin": -57,
      "xMax": 57,
      "zMin": -48,
      "zMax": 48
    },
    "bushBounds": {
      "xMin": -53,
      "xMax": 53,
      "zMin": -44,
      "zMax": 44
    },
    "rockBounds": {
      "xMin": -52,
      "xMax": 50,
      "zMin": -42,
      "zMax": 42
    }
  },
  "ambient": {
    "count": 20,
    "bounds": {
      "xMin": -49,
      "xMax": 49,
      "zMin": -43,
      "zMax": 43,
      "yMin": 1,
      "yMax": 6
    }
  }
};
