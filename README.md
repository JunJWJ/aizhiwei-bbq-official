# 愛知味自助式吃到飽燒烤店 — 官方形象網站

宜蘭在地無煙火烤三吃自助吃到飽「愛知味自助式吃到飽燒烤店」官方形象網站，採用 Google Stitch 設計系統與編輯雜誌風版面語彙，以 React + Vite + TypeScript + Tailwind CSS 建置，並透過 GitHub Actions 自動部署至 GitHub Pages。

- **線上官網**：https://junjwj.github.io/aizhiwei-bbq-official/
- **門市地址**：宜蘭縣宜蘭市環市東路二段 708 號（附設專屬免費大型停車場）
- **訂位專線**：(03) 937-3552

## 日後維護與替換指南

### 1. 修改價目、營業時間或社群連結
所有文字、價位說明、營業時間與外部連結皆集中於 `src/data/siteData.ts`，只需編輯該檔案並推送至 `main` 分支，GitHub Actions 即會自動重新建置並更新上線網站。

### 2. 替換門市實拍照片
網站圖片位於 `public/images/`，直接以同名檔案覆蓋即可自動套用：

| 檔名 | 對應區塊 | 建議比例 |
| :--- | :--- | :--- |
| `hero-grill.jpg` | 首頁主視覺橢圓烤網 | `1:1`（主體置中） |
| `story-feast.jpg` | 品牌故事左側直圖 | `3:4` |
| `menu-seafood.jpg` | 必吃清單 01（鮮烤生蠔） | `4:3` |
| `menu-meat.jpg` | 必吃清單 02（原塊牛豬） | `3:4` |
| `menu-buffet.jpg` | 必吃清單 03（熟食鍋物） | `3:4` |
| `menu-dessert.jpg` | 必吃清單 04（冰品飲品） | `4:3` |
| `store-dining.jpg` | 門市交通左側空間圖 | `3:4` |

## 本機開發與建置

```bash
npm install
npm run dev       # 啟動本機開發預覽
npm run typecheck # TypeScript 嚴格型別檢查
npm run build     # 建置正式環境靜態檔案至 dist/
```
