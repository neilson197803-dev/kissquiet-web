#!/usr/bin/env python3
"""
AI Taste & Copy Auto-Linter (AI 自動抓錯程式)
依據 Kiss Quiet《Taste.md》世界級商業大廠標準（Apple / ASUS ROG / Philips / Dyson / Roborock），
自動掃描 HTML、JS、JSON、Markdown 與純文字檔案中的品牌外洩、腳本殘碼、死鏈空圖、多語系漏譯與台灣繁體用語錯誤。
"""

from __future__ import annotations

import argparse
import os
import re
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable, List, Optional


@dataclass
class Issue:
    severity: str  # P0, P1, P2
    rule: str
    file: str
    line: int
    snippet: str
    roast: str


COMPETITOR_BRANDS = [
    r"Cooler\s*Master",
    r"\bSeasonic\b",
    r"\bCorsair\b",
    r"\bThermaltake\b",
    r"\bEVGA\b",
    r"\bbe\s*quiet!",
]

SCRIPT_LEAKS = [
    (r"param\s*\(\s*\$[a-zA-Z_]", "PowerShell 腳本參數殘碼外洩"),
    (r"\$m\.Groups\[", "PowerShell 正則匹配殘碼外洩"),
    (r"\bundefined\b", "JavaScript undefined 外洩"),
    (r"\[object\s+Object\]", "JS 物件未序列化外洩"),
    (r"\{\{[^}]+\}\}", "未渲染的樣板佔位符 {{...}}"),
    (r"\bLorem\s+ipsum\b", "未替換的 Lorem ipsum 佔位文本"),
    (r"\b(?:TODO|FIXME|XXX)\b", "開發註解／待辦殘留"),
]

DEAD_LINKS_AND_ASSETS = [
    (r'href\s*=\s*["\'](?:/?null|/?undefined)["\']', "P0", "死鏈 href='/null' 或 undefined"),
    (r'src\s*=\s*["\'](?:\s*|null|undefined)["\']', "P0", "空白或無效圖片 src=''"),
    (r'href\s*=\s*["\']\s*["\']', "P1", "空連結 href=''"),
    (r'href\s*=\s*["\']#["\']', "P2", "空錨點 href='#'"),
]

# 台灣繁體中文應避免之簡體或中國大陸習慣用語
SIMPLIFIED_OR_MAINLAND_TERMS = [
    ("电源", "疑似簡體「电源」，台灣應使用「電源」"),
    ("保修", "台灣硬體術語應使用「保固」而非「保修」"),
    ("序列号", "台灣硬體術語應使用「序號」而非「序列號」"),
    ("全模组", "疑似簡體「全模组」，台灣應使用「全模組」"),
    ("固态电容", "疑似簡體，台灣應使用「固態電容」"),
    ("显卡", "台灣應使用「顯示卡」而非「顯卡」"),
    ("内存", "台灣應使用「記憶體」而非「內存」"),
    ("免费换新", "疑似簡體，台灣應使用「免費換新」"),
    ("官方网站", "疑似簡體，台灣應使用「官方網站」"),
    ("联系我们", "疑似簡體，台灣應使用「聯絡我們」"),
    ("简体", "請確認是否誤留簡體字"),
    ("产品", "疑似簡體「产品」，台灣應使用「產品」"),
    ("规格", "疑似簡體「规格」，台灣應使用「規格」"),
]

CJK_RE = re.compile(r"[\u4e00-\u9fff]")
WATTAGE_RE = re.compile(r"\b(\d{3,4})\s*W\b", re.IGNORECASE)
MIXED_STITCH_RE = re.compile(
    r"(?:[\u4e00-\u9fff]+(?:Full-Modular|Vollmodular|100%\s*Modulaire|Power\s*Supply|Netzteil|Alimentation|Alimentatore|Fuente\s*de\s*Poder|Year\s*Warranty|Jahre\s*Garantie|anni\s*di\s*garanzia))"
    r"|(?:(?:Full-Modular|Vollmodular|100%\s*Modulaire|Power\s*Supply|Netzteil|Alimentation|Alimentatore|Fuente\s*de\s*Poder)[\u4e00-\u9fff]+)",
    re.IGNORECASE,
)


def scan_lines(path: Path, lang: Optional[str]) -> List[Issue]:
    issues: List[Issue] = []
    try:
        text = path.read_text(encoding="utf-8", errors="replace")
    except OSError as exc:
        return [Issue("P0", "READ_ERROR", str(path), 0, "", f"無法讀取檔案：{exc}")]

    lines = text.splitlines()
    for idx, line in enumerate(lines, start=1):
        stripped = line.strip()
        if not stripped:
            continue

        for pattern in COMPETITOR_BRANDS:
            if re.search(pattern, line, re.IGNORECASE):
                issues.append(
                    Issue(
                        "P0",
                        "COMPETITOR_LEAK",
                        str(path),
                        idx,
                        stripped[:120],
                        "嚴重品牌事故：正文中竟然出現競品名稱，請立刻清除！",
                    )
                )

        for pattern, msg in SCRIPT_LEAKS:
            if re.search(pattern, line):
                issues.append(
                    Issue(
                        "P0",
                        "SCRIPT_LEAK",
                        str(path),
                        idx,
                        stripped[:120],
                        f"{msg}——這種開發殘碼直接上線會瞬間摧毀大廠信任感。",
                    )
                )

        for pattern, sev, msg in DEAD_LINKS_AND_ASSETS:
            if re.search(pattern, line, re.IGNORECASE):
                issues.append(
                    Issue(
                        sev,
                        "ASSET_OR_LINK",
                        str(path),
                        idx,
                        stripped[:120],
                        f"{msg}——Apple／ROG 頁面絕對不允許空圖或死鏈。",
                    )
                )

        if MIXED_STITCH_RE.search(line):
            issues.append(
                Issue(
                    "P0",
                    "MIXED_STITCHING",
                    str(path),
                    idx,
                    stripped[:120],
                    "半中半外拼接詞！嚴禁局部詞替換，必須整句完整在地化。",
                )
            )

        if lang and lang in {"en", "de", "fr", "es", "it"}:
            cleaned = re.sub(r"<!--.*?-->", "", line)
            if CJK_RE.search(cleaned) and not re.search(
                r"(?:CH\s*中文|繁體中文|日本語|langSelect|data-orig-zh)", cleaned
            ):
                issues.append(
                    Issue(
                        "P1",
                        "UNTRANSLATED_CJK",
                        str(path),
                        idx,
                        stripped[:120],
                        f"目標語系為 `{lang}`，這裡卻殘留中文，屬於漏譯。",
                    )
                )

        if lang in {None, "zh", "zh-tw", "zh-Hant"}:
            for term, advice in SIMPLIFIED_OR_MAINLAND_TERMS:
                if term in line:
                    issues.append(
                        Issue(
                            "P1",
                            "ZH_TW_TERMINOLOGY",
                            str(path),
                            idx,
                            stripped[:120],
                            f"偵測到「{term}」：{advice}。",
                        )
                    )

        if re.search(r"[!！]{2,}|[?？]{2,}", line):
            issues.append(
                Issue(
                    "P2",
                    "HYPE_PUNCTUATION",
                    str(path),
                    idx,
                    stripped[:120],
                    "連續驚嘆號／問號顯得很廉價，請保持 Apple／Dyson 式的克制語調。",
                )
            )

    figure_blocks = re.findall(r"<figure\b[^>]*>.*?</figure>", text, re.DOTALL | re.IGNORECASE)
    for block in figure_blocks:
        alt_m = re.search(r'alt\s*=\s*["\']([^"\']*)["\']', block, re.IGNORECASE)
        cap_m = re.search(r"<figcaption\b[^>]*>(.*?)</figcaption>", block, re.DOTALL | re.IGNORECASE)
        if alt_m and cap_m:
            alt_w = set(WATTAGE_RE.findall(alt_m.group(1)))
            cap_w = set(WATTAGE_RE.findall(cap_m.group(1)))
            if alt_w and cap_w and alt_w != cap_w:
                issues.append(
                    Issue(
                        "P0",
                        "SPEC_MISMATCH",
                        str(path),
                        1,
                        f"alt={alt_w} vs figcaption={cap_w}",
                        "規格自相矛盾！圖片 alt 與圖說寫的瓦數不一致，違反單一事實來源原則。",
                    )
                )

    return issues


def iter_files(target: Path) -> Iterable[Path]:
    exts = {".html", ".htm", ".md", ".txt", ".js", ".ts", ".json"}
    if target.is_file():
        yield target
        return
    for root, dirs, files in os.walk(target):
        dirs[:] = [d for d in dirs if d not in {".git", "node_modules", ".next", "dist"}]
        for name in sorted(files):
            p = Path(root) / name
            if p.suffix.lower() in exts:
                yield p


def main() -> int:
    parser = argparse.ArgumentParser(description="AI 自動抓錯與毒舌品控掃描器 (Taste.md)")
    parser.add_argument("target", nargs="?", help="要檢查的檔案或目錄路徑")
    parser.add_argument(
        "--lang",
        choices=["zh", "en", "ja", "de", "fr", "es", "it"],
        default=None,
        help="目標檔案語系（用於檢查漏譯或簡繁混用）",
    )
    parser.add_argument("--self-test", action="store_true", help="執行內建自檢測試")
    args = parser.parse_args()

    if args.self_test:
        import tempfile

        sample = (
            '<a href="/null">Bad</a>\n'
            '<img src="" alt="650W">\n'
            "<p>param($m) $m.Groups[1].Value.ToUpper() uilding a PC</p>\n"
            "<option>SILENT G3 Gold Full-Modular系列</option>\n"
            "<p>Cooler Master 版 | 免费换新!!</p>\n"
            '<figure><img src="a.jpg" alt="650W"><figcaption>850W 實拍</figcaption></figure>\n'
        )
        with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as f:
            f.write(sample)
            tmp_path = Path(f.name)
        try:
            found = scan_lines(tmp_path, "en")
            print(f"[SELF-TEST] 攔截到 {len(found)} 項問題：")
            for item in found:
                print(f"  - [{item.severity}] {item.rule} (L{item.line}): {item.roast}")
            assert len(found) >= 7, f"Expected >=7 issues, got {len(found)}"
            print("[SELF-TEST] PASSED")
            return 0
        finally:
            tmp_path.unlink(missing_ok=True)

    if not args.target:
        parser.error("請提供要檢查的檔案或目錄路徑，或使用 --self-test")

    target = Path(args.target)
    if not target.exists():
        print(f"找不到路徑: {target}", file=sys.stderr)
        return 2

    all_issues: List[Issue] = []
    file_count = 0
    for fpath in iter_files(target):
        file_count += 1
        all_issues.extend(scan_lines(fpath, args.lang))

    p0 = [i for i in all_issues if i.severity == "P0"]
    p1 = [i for i in all_issues if i.severity == "P1"]
    p2 = [i for i in all_issues if i.severity == "P2"]

    score = max(0, 100 - len(p0) * 20 - len(p1) * 5 - len(p2) * 2)
    verdict = "PASS" if (score >= 90 and not p0) else "REJECT"

    print("=" * 64)
    print(f"毒舌品控掃描報告 | 掃描檔案: {file_count} | 評分: {score}/100 | 結論: {verdict}")
    print(f"P0 致命傷: {len(p0)} | P1 掉價瑕疵: {len(p1)} | P2 語感建議: {len(p2)}")
    print("=" * 64)

    for issue in all_issues:
        print(f"\n[{issue.severity}] {issue.rule} — {issue.file}:{issue.line}")
        print(f"  原文: {issue.snippet}")
        print(f"  毒舌批注: {issue.roast}")

    return 0 if verdict == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
