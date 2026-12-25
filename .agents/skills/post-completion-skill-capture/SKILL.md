---
name: post-completion-skill-capture
description: >-
  Review completed work after the user confirms a task is done, distill the
  verified workflow, Taste.md standards, MCP integrations, conventions, pitfalls,
  and validation steps into a clean SKILL.md (and mcp_config.json template when
  applicable), and persist it with save_skill or update_skill (plus
  .agents/skills/ in the repository when applicable). Activate whenever the
  user confirms a feature, fix, audit, deployment, or multi-step task is
  complete.
---

# 完工覆盤、SKILL.md 與 MCP 沉澱規範

每當老闆確認一項功能、修復、體檢、部署或工作流程已完成時，立即執行結構化覆盤並將可複用知識沉澱為 `SKILL.md`（如有使用 MCP 亦須一併附上無密鑰設定範本）。

## 執行步驟

1. **重新審視已完成的工作**
   - 核對所有需求是否達標，確認無遺漏、無回歸問題、無開發殘留物、無死鏈或漏譯。
   - 若屬商業產品／品牌頁面，確認已通過 `commercial-taste-standard`（`Taste.md`）與 `venom-copy-critic`（`ai_taste_lint.py` 評分 ≥ 90 且 0 個 P0）的交付前閘門。
   - 彙整根本原因、關鍵架構、使用到的指令／工具／MCP 伺服器與踩坑避險重點。
   - 先呼叫 `list_skills` 確認是否已有同領域技能，避免重複建立。

2. **提煉為精簡的 `SKILL.md` 與 MCP 範本**
   - 使用小寫連字號命名（例如 `kissquiet-site-i18n`）。
   - 撰寫精確的 `description`，明確說明用途與觸發時機。
   - 僅保留可複用的專案規範、架構入口、標準流程、相關 MCP 伺服器／工具名稱、無密鑰 `mcp_config.json` 範本、避坑守則與驗收清單。

3. **雙處保存與同步**
   - 呼叫 `save_skill` 或 `update_skill` 更新全域技能。
   - 在已連接的 Git 倉庫中，同步儲存一份至 `.agents/skills/<skill-name>/SKILL.md`，讓所有在此倉庫協作的 Agent 經理自動讀取。
   - 同步更新當日的 `brain/daily/YYYY-MM-DD.md` Dreaming Brain 日誌。

4. **以繁體中文簡潔回報**
   - 回報已儲存的技能名稱、核心規範重點、MCP 需求與驗證項目。
