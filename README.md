<div align="center">

# 表参道駅 散步模擬器<br>Omote-sando Station

**東京の巨大な地下迷宮をお散歩。どこまでも続く連絡通路、頭上に並ぶ案内板、そして心地よい電車のメロディ。**

**地上とはまた違った、東京の「地下の日常」を一緒に歩いてみませんか？**

[![Deploy GitHub Pages](https://github.com/OxayuanxO/OmotesandoWalk/actions/workflows/deploy.yml/badge.svg)](https://github.com/OxayuanxO/OmotesandoWalk/actions/workflows/deploy.yml)

### 🚉 ▶ [線上遊玩 PLAY ONLINE](https://oxayuanxo.github.io/OmotesandoWalk/) ◀ 🚉

*電腦與手機皆可遊玩（自動切換操作模式）。需要支援 WebGL2 的瀏覽器（Chrome / Edge / Firefox / Safari）。首次載入需讀取約 120 MB 資源，請耐心等候。*

</div>

---

## 📸 實機截圖

*以下皆為遊戲內實際 WebGL 渲染畫面，以「極高」畫質預設（MSAA ×4、SSR、1.35× 超取樣）於 1920×1080 擷取；構內圖為 3000×1840 原生 UI。*

### 標題畫面

| ![標題畫面](docs/screenshots/01-title.webp) |
|:---:|
| *2026 年冬夜 20:12。地面暴雨淹水，所有出入口都架起止水板。朋友的電車還卡在半路——你有一整座車站可以慢慢走。* |

### B2 — 地下2階 改札・乘換通路

| ![改札大廳](docs/screenshots/02-b2-gates-concourse.webp) |
|:---:|
| *B2 改札大廳。發車資訊顯示器、站務員、青山學院口改札閘門。* |

| ![自動售票機](docs/screenshots/03-b2-ticket-machines.webp) | ![客服中心](docs/screenshots/04-b2-service-counter.webp) |
|:---:|:---:|
| *多語言自動售票機（日/英/中/韓）* | *客服中心與電梯* |

| ![商店與樓梯](docs/screenshots/05-b2-shops-stairs.webp) | ![連絡通道](docs/screenshots/06-b2-corridor.webp) |
|:---:|:---:|
| *echika 商店與通往 B1 的樓梯* | *通往 B5 出入口的連絡通道——地上淹水，封閉中* |

### B1 — 地下1階 銀座線・半藏門線ホーム

| ![月台](docs/screenshots/07-b1-platform.webp) |
|:---:|
| *B1 月台。島式 4 線：銀座線與半藏門線列車同時進站。* |

| ![列車進站](docs/screenshots/08-b1-trains-arrived.webp) | ![月台門](docs/screenshots/09-b1-platform-doors.webp) |
|:---:|:---:|
| *兩側列車停靠中* | *月台門與 1000 系* |

### B3 — 地下3階 千代田線ホーム

| ![千代田線月台](docs/screenshots/10-b3-chiyoda-platform.webp) | ![往北千住](docs/screenshots/11-b3-chiyoda-north.webp) |
|:---:|:---:|
| *B3 千代田線月台（16000 系）* | *20:14 急行 代々木上原／20:17 各停 北千住* |

### 駅構內圖

| ![構內圖](docs/screenshots/12-station-map.webp) |
|:---:|
| *按 <kbd>M</kbd> 開啟構內圖。B1F／B2F／B3F 完整導覽，紅點為目前所在位置。* |

---

## 🗺️ 車站導覽

| 樓層 | 分區 | 內容 |
|---|---|---|
| **B1** | 銀座線・半藏門線ホーム | 銀座線 1000 系／半藏門線 18000 系月台、發車旋律、echika 商店街（MARCHÉ DE METRO、咖啡廳、ATM） |
| **B2** | 改札・乘換通路 | IC 卡／紙票閘門、多語言售票機（JP/EN/ZH/KO）、置物櫃、證件照機、長椅、構內圖、被淹水封閉的地上出入口 |
| **B3** | 千代田線ホーム | 千代田線 16000 系月台、Romancecar 售票機、**1978 年舊「神宮前駅」的月台遺跡** |

## ✨ 遊戲特色

- 🚶 **散步模擬** —— 沒有目標、沒有時間限制，在擬真的東京地下車站裡自由行走
- 📓 **散步手帳（16 項）** —— 按下 <kbd>N</kbd> 記錄你的探索：買飲料、聽發車旋律、向站務員問路、找到舊月台遺跡……
- 🎵 **6 首原創發車旋律** —— 每條線、每個方向都有專屬的駅駅メロディ
- 🔊 **空間殘響** —— 以 6 組真實脈衝響應（大廳／連絡通道／月台／商店／車內…）進行空間卷積混響
- 🗣️ **語音與字幕** —— Kokoro-82M 日語語音 + 繁中／日文雙語字幕
- 🧍 **110 位 NPC** —— 通勤人流在閘機前排隊、搭車、低頭滑手機
- ⚙️ **豐富設定** —— 畫質（低／中／高／極高）、人群數量、視野角、鏡頭顆粒感、音量分項調整
- 📱 **電腦／手機自動切換** —— 依輸入裝置自動選擇操作模式：電腦進入滑鼠視角鎖定＋鍵盤行走；手機／平板自動顯示虛擬搖桿、拖曳視線與觸控按鈕列，無需任何設定

## 🎮 操作方式

### 💻 電腦（鍵盤＋滑鼠）

| 按鍵 | 動作 |
|---|---|
| <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> | 走動 |
| <kbd>Shift</kbd> | 快走 |
| 滑鼠移動 | 轉動視線 |
| <kbd>E</kbd> / 點擊 | 互動（售票機、置物櫃、商店…） |
| <kbd>F</kbd> | 喝飲料 |
| <kbd>N</kbd> | 散步手帳 |
| <kbd>M</kbd> | 駅構內圖 |
| <kbd>Esc</kbd> | 暫停與設定 |

### 📱 手機／平板（觸控）

| 操作 | 動作 |
|---|---|
| 左下虛擬搖桿 | 走動（推滿即快走） |
| 畫面滑動 | 轉動視線 |
| 點擊場景 | 互動（售票機、置物櫃、商店…） |
| 右下按鈕列 | 互動 / 喝 / 手帳 / 構內圖 / 全螢幕 / 暫停 |

> 🔄 **自動切換**：遊戲以 `(pointer:coarse)` 偵測輸入裝置——桌面瀏覽器自動進入鍵盤滑鼠模式（滑鼠鎖定視角），手機／平板自動顯示虛擬搖桿與觸控按鈕列（橫豎屏皆可，建議橫屏＋全螢幕）。兩種模式同時支援 `散步手帳`、`駅構內圖` 與全部互動。

## 💻 本機遊玩

純靜態網頁，不需建置、不需任何依賴，只要一個靜態伺服器：

```bash
git clone https://github.com/OxayuanxO/OmotesandoWalk.git
cd OmotesandoWalk

# 內建零依賴伺服器（Node.js 18+）
node serve.mjs          # → http://localhost:5180
node serve.mjs 8080     # 自訂埠

# Windows 使用者也可以直接雙擊
start.bat
```

或使用任何靜態伺服器指向 `game/` 目錄即可（例如 `npx serve game`）。

## 🚀 部署

本仓库以 GitHub Actions 自動部署至 GitHub Pages（[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)）：推送到 `main` 後，`game/` 目錄會被上傳並發佈到：

**https://oxayuanxo.github.io/OmotesandoWalk/**

## 📁 倉庫結構

```
├── game/                  # 遊戲本體（部署至 GitHub Pages 的完整靜態站）
│   ├── index.html         # 進入點（含 Open Graph 分享預覽）
│   ├── touchbar.js        # 手機觸控按鈕列（自動切換，桌面不載入 UI）
│   ├── assets/            # 遊戲主程式（Vite 打包的 ES module）
│   ├── fonts/             # 日文／繁中／韓文等字型
│   ├── npc/               # NPC 模型與材質
│   ├── snd/               # 音效、發車旋律、脈衝響應、語音資料
│   ├── tex/               # 材質圖集
│   └── *.bin / *.json     # 車站幾何、光照探針、導覽資料
├── docs/screenshots/      # README 實機截圖
├── serve.mjs              # 零依賴本機靜態伺服器
└── start.bat              # Windows 一鍵啟動
```

## 📄 素材與授權

本作品為**非官方的個人同人創作**，與東京地下鐵、東京METRO、JR 及任何現實組織皆無關連。

| 素材 | 來源 | 授權 |
|---|---|---|
| 人物角色模型 | Microsoft Rocketbox | MIT License |
| 日語語音合成 | Kokoro-82M | Apache-2.0 |
| 字型 | DotGothic16 / M PLUS 1p / Shippori Mincho / Istok Web / Jost / Parisienne / Playfair 等 | SIL OFL |
| 地理資料 | © OpenStreetMap contributors | ODbL |

遊戲內容（程式、音樂、美術、場景）© 作者所有。請勿未經許可轉載。
