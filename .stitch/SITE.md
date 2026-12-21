# SITE.md — 愛知味自助式吃到飽燒烤店 官方網站

## 1. Core Identity
- **Project Name**: 愛知味自助式吃到飽燒烤店（Aizhiwei All-You-Can-Eat BBQ）
- **Stitch Project ID**: `15797619027499400816`
- **Mission**: 以高質感編輯雜誌風精簡形象官網，呈現宜蘭在地老店「無煙燒烤 × 火鍋 × 熟食自助百匯」火烤三吃吃到飽魅力，並提供直覺的電話訂位與 Google 地圖導航。
- **Target Audience**: 宜蘭在地家庭聚餐、朋友慶生、開車旅遊族群與深夜覓食聚會客群。
- **Voice**: 溫潤克制、自信俐落、親切接地氣但不流俗（禁用浮誇口號與 AI 套話）。

## 2. Visual Language
- **Vibe**: Editorial Warmth（編輯雜誌溫潤感）、Charcoal Contrast（炭火高對比）、Tactile Hairline（紙本細線結構）。

## 3. Architecture & File Structure
- **Root**: `C:\Users\Jun\.gemini\antigravity\scratch\aizhiwei-bbq-official`
- **Frontend Stack**: React + Vite + TypeScript + Tailwind CSS
- **Data Decoupling**: `src/data/siteData.ts`（集中管理文案、價目、營業時間、圖片路徑）
- **Asset Flow**: Stitch MCP 設計稿 → `.stitch/designs/` → 轉換為 `src/components/` → 搭配 `public/images/` 攝影圖 → `npm run build` → GitHub Pages（`/aizhiwei-bbq-official/`）
- **Navigation Strategy**: 單頁精簡形象官網，頂部黏性導覽列搭配平滑錨點捲動（`#top`、`#story`、`#menu`、`#pricing`、`#visit`）與直接撥號／Google 地圖行動呼籲。

## 4. Live Sitemap
- [x] `index.html`（單頁精簡形象官網 — 含 7 大區段：Utility Strip、Header、Hero、品牌故事、必吃清單、消費方式與須知、門市交通與頁尾）

## 5. The Roadmap (Backlog)
- **High Priority**:
  - [x] 建立 Stitch 專案並上傳 `.stitch/DESIGN.md` 設計系統
  - [x] 生成桌面版與行動版首頁設計稿並視覺審查
  - [x] 產出 7 張統一調性 AI 燒烤與空間攝影圖
  - [x] 建置模組化 React + Vite 元件與響應式樣式
  - [ ] 建立公開 GitHub Repo 與 GitHub Pages 自動部署
- **Medium Priority**:
  - [ ] 提供一鍵複製門市電話／地址回饋互動與 4 題用餐須知手風琴
  - [ ] 完成桌機與行動版正式上線網址瀏覽器驗收
- **Low Priority**:
  - [ ] 未來可於 `src/data/siteData.ts` 直接填入最新精確價位、社群連結並替換實拍照片

## 6. Creative Freedom Guidelines
- 保留 1px 細線、錯落式雙欄卡片與滿版赤陶紅頁尾等辨識度最高之設計語彙。
- 所有數字與時間資訊皆須來自真實門市資料，不捏造未確認價位或虛構評價數據。
