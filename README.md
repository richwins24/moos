# 苔影傳說｜苔影森林冒險

以單頁 HTML、CSS、JavaScript 與內嵌 Three.js r160 製作的 3D 森林冒險遊戲。第一章可遊玩；第二、三章為預留資料夾與鎖定狀態。

## 開始遊戲

- 雙擊 `index.html` 可在支援 WebGL 的現代瀏覽器中遊玩。
- 建議以 VS Code Live Server 或其他靜態伺服器開啟，以便章節資料以獨立 JS 檔載入。
- `adventure-game.html` 是另行提供的完整單檔版本，第一章地圖資料已內嵌，無需外部檔案。

## 操作

| 操作 | 功能 |
|---|---|
| WASD／方向鍵 | 移動 |
| 空白鍵／滑鼠點擊 | 攻擊 |
| E | 開啟寶箱、啟動石碑或互動 |
| Q | 使用生命藥水 |
| 滑鼠滾輪或＋／－ | 調整視野 |
| Esc／大廳按鈕 | 返回章節大廳 |

## 第一章目標

探索苔影森林、收集三枚森之印並擊敗古樹守衛。走近寶箱、石碑或守衛後按 E 互動；走近掉落物即可拾取。

## 專案結構

```text
moos-shadow-legend/
├── index.html
├── README.md
├── chapters/
│   ├── chapter-01/map.js
│   ├── chapter-02/map.js
│   └── chapter-03/map.js
└── adventure-game.html  # 完整單檔遊玩版本
```

## 編輯章節地圖

`chapters/chapter-01/map.js` 會把資料註冊至 `window.ADVENTURE_CHAPTERS['chapter-01']`。可修改 `world`、`spawn`、`portal`、`paths`、`clearZones`、`enemies`、`chests`、`shrines`、`vegetation` 與 `ambient`。怪物資料每列依序為：`[type, name, x, z, hp, attack, xp, coins, boss?]`。

複製一個 `chapters/chapter-XX/` 資料夾並新增 `map.js` 即可存放下一章地圖。要將新章節接入大廳，還需更新 `index.html` 的章節卡片與章節啟動流程；目前第二、三章故意保持鎖定，並不會錯誤載入空白地圖。

## GitHub

將整個資料夾推送至 GitHub repository 即可；若啟用 GitHub Pages，從 repository 根目錄發佈即可。Three.js 引擎仍內嵌在 HTML，不需 npm 安裝或建置步驟。
