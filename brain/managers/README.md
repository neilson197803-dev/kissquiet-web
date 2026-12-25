# 公司 Agent 經理建制與任務分排手冊

> **組織原則**：每位 Agent 經理各司其職，所有對外或變更檔案之動作，**一律先報請老闆核准後再執行**；完成後透過 GitHub PR 與 `brain/daily/` 交接。

---

## 一、五位經理職責矩陣

| 經理職稱 | 核心任務範圍 | 主要依賴技能 / 工具 / MCP | 驗收與交付責任 |
| :--- | :--- | :--- | :--- |
| **1. 幕僚長 / Dreaming Brain 經理** | 彙整每日 `brain/daily/` 日誌、撰寫決策留檔（`brain/decisions/`）、把關所有動作送老闆審批、協調分派任務、推動完工存 `SKILL.md` | `post-completion-skill-capture`、GitHub PR | 確保跨對話、跨 Agent 無縫接力，無未經核准的擅自行動。 |
| **2. 品牌與視覺設計經理** | 執行 `Taste.md` 五大廠美學（Apple / ROG / Philips / Dyson / Roborock），負責頁面留白、字階、深色光影、手機端響應式排版 | `commercial-taste-standard`、Figma Remote MCP | 確保視覺質感與手機端無溢出／無重疊／無空容器。 |
| **3. 全球多語系與文案經理** | 統籌全站 **7 語系**（`zh` / `en` / `ja` / `de` / `fr` / `es` / `it`）文案、型號／瓦數／保固條款單一事實來源與語感校對 | `commercial-taste-standard`、`venom-copy-critic`、Google Docs / Sheets | 消除半中半外拼接、語系串味、靜默回退英文與日文漏行。 |
| **4. 網站工程與部署經理** | 負責靜態網站架構、i18n 字典引擎重構、P0 Bug 修復、GitHub 版本控制與 Cloudflare Pages 自動化發布 | `github` CLI、Cloudflare API MCP | 清除競品名外洩、腳本殘碼、`/null` 死鏈、空圖 `src=""` 與切換 Bug。 |
| **5. 品保驗收經理（QA / 毒舌分身）** | 執行自動抓錯程式 `ai_taste_lint.py` 與瀏覽器 7 語系實測，對照 `Taste.md` 進行無情挑刺與把關 | `venom-copy-critic`、Browser Subagent | 必須達成 **評分 ≥ 90 且 0 個 P0** 才准予簽發 `PASS` 上線。 |

---

## 二、目前待分派任務總覽（等待老闆決定源碼匯入與策略後啟動）

| 批次 | 負責經理 | 任務內容 | 目前狀態 |
| :---: | :--- | :--- | :---: |
| **Batch 0** | 幕僚長 / 工程經理 | 匯入 `kissquiet.com.tw` 現有網站原始碼至本倉庫（已完成 70 個靜態頁面與 139 項 CSS/JS/圖片資產匯入，總計 15MB） | ✅ 已合併 |
| **Batch 1** | 工程經理 + 多語系經理 + QA | **P0 急修 + `/contact` 全 5 分頁**：清除 `Cooler Master 版`、修補 `param($m)` 亂碼、修復 `/about` 與 `/psu` 義大利文外洩、補回 `JA` 遺漏的 7 行規格、修 `/news` 6 個 `/null` 死鏈；徹底補齊 `/contact?tab=warranty`（含保固彈窗、除外條款、RMA 規範）及分頁 ①②③⑤ 之 7 語系 | ✅ 已完成（PR #3 待合併） |
| **Batch 2** | 多語系經理 + 設計經理 + QA | **新聞中心 + 指南 + 通路 + 首頁**：補齊首頁新聞區、`/where-to-buy`（含台灣通路卡片與 `#country-tw` 同步）、`/led-guide-2027`（16 條 FAQ）、`/psu-guide-2027`（DE/FR/ES/IT 含 21 條 FAQ）、`/2027-psu-under-2000` & `3000`、`/news` 外部評測卡片、修復行動版頂部 `☰` 按鈕微幅裁切 | ⏳ 待老闆核准啟動 |
| **Batch 3** | 設計經理 + 工程經理 + QA | **全站統一與上線**：動態 `<title>` 多語系、修復 Edition 切換鈕與頁尾連結、將 45 個舊版靜態 `/products/*.html` 統一跳轉／整併至 `rog-product` 動態詳情頁（已獲老闆核准方向），通過毒舌分身全檢後部署 Cloudflare Pages | ⏳ 待 Batch 2 完成 |
