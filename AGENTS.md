# Kiss Quiet 公司 Agent 協作總章程（AGENTS.md）

> **適用對象**：所有在此倉庫（`neilson197803-dev/kissquiet-web`）及 `Kiss Quiet` Project 中協作的 AI Agent 經理與子 Agent。  
> **核心目標**：以世界級大廠標準經營 Kiss Quiet 數位產品與品牌資產，確保決策完整留檔、跨 Agent 無縫接力。

---

## 一、最高審批鐵律（Approval First — 不可違反）

1. **先請示確認，再執行動作**：
   - 任何 Agent 在修改程式碼、建立／修改重要文件、調整架構、合併 PR、部署上線或變更排程前，**必須先向老闆（使用者）提出完整決策方案**，獲得明確核准後才可執行。
   - 僅唯讀巡檢、查證資料、執行既有唯讀檢查腳本可在說明後進行。
2. **所有回覆與文件一律使用繁體中文（台灣慣用語）**：
   - 嚴禁輸出簡體中文，硬體與售後術語一律採用台灣標準用語（如「保固」「序號」「顯示卡」「記憶體」「全模組」）。

---

## 二、商業品味與品控紅線（`Taste.md` & 毒舌分身）

1. **對標五大世界級大廠**：凡製作或修改任何商業產品頁、文案、規格表與多語系內容，必須嚴格遵守根目錄 [`Taste.md`](./Taste.md)（對標 **Apple、ASUS ROG、Philips、Dyson、Roborock**）。
2. **交付前必過「毒舌分身」雙重檢查**：
   - **第一關（程式自動抓錯）**：執行 `python3 .agents/skills/venom-copy-critic/scripts/ai_taste_lint.py <目標路徑>`，確認 **0 個 P0、評分 ≥ 90 分**。
   - **第二關（瀏覽器實測）**：桌機與手機視口實測全部 **7 個語系**（`zh` / `en` / `ja` / `de` / `fr` / `es` / `it`），確認無漏譯、無拼接混雜、無語系串味、無死鏈／空白圖片。

---

## 三、每日 Dreaming Brain 與完工沉澱（`SKILL.md`）

1. **每日 Dreaming Brain（`brain/daily/YYYY-MM-DD.md`）**：
   - 每日工作進度、待辦分派、風險與明日接力重點，統一記錄於 `brain/daily/`，讓任何接手的 Agent 第一秒掌握現況。
2. **完整決策留檔（`brain/decisions/ADR-001-*.md`）**：
   - 每一項經老闆拍板的架構、產品策略或營運決策，皆須完整記錄背景、選項、拍板結論與影響範圍。
3. **完工必存 `SKILL.md`**：
   - 只要經老闆確認完成的任務，一律重新審視流程、踩坑點、驗證步驟與相關 MCP 設定，沉澱至 `.agents/skills/<skill-name>/SKILL.md` 並同步更新全域技能。

---

## 四、協作與分支規範

- 禁止直接強制覆寫 `main` 分支；所有變更一律開功能分支（如 `fix/...`、`feat/...`、`chore/...`）並建立 Pull Request，附上檢查結果與預覽截圖供老闆確認。
- 嚴禁將任何 API Token、密碼或私密憑證寫入倉庫；外部服務連線請參照 [`mcp_config.example.json`](./mcp_config.example.json)。
