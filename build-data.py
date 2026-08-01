# -*- coding: utf-8 -*-
"""從通用型管線安裝檢查表.md 產生 equipment-data.js"""
from __future__ import annotations

import json
import re
import pathlib

SRC = (
    pathlib.Path(__file__).resolve().parent.parent.parent
    / "HVAC_L1-L3範本區"
    / "通用型管線安裝檢查表.md"
)
OUT = pathlib.Path(__file__).resolve().parent


def split_row(line: str):
    line = line.strip()
    if not line.startswith("|"):
        return None
    return [c.strip() for c in line.strip("|").split("|")]


def parse_tables_in(block: str):
    items = []
    lines = block.splitlines()
    i = 0
    current_sub = ""
    while i < len(lines):
        hm = re.match(r"^### (.+)", lines[i].strip())
        if hm:
            current_sub = hm.group(1).strip()
            i += 1
            continue
        cells = split_row(lines[i])
        if cells and ("檢查項目" in cells or "確認項目" in cells):
            headers = cells
            i += 1
            if i < len(lines):
                sep = split_row(lines[i])
                if sep and set(sep[0]) <= set("-:"):
                    i += 1
            while i < len(lines):
                row = split_row(lines[i])
                if not row:
                    break
                if set(row[0]) <= set("-:"):
                    i += 1
                    continue
                d = dict(zip(headers, row + [""] * (len(headers) - len(row))))
                idx = d.get("項次", "")
                check = d.get("檢查項目") or d.get("確認項目") or ""
                if not idx or not check or not re.match(r"^[A-Z]+-\d+", idx):
                    i += 1
                    continue
                items.append(
                    {
                        "index": idx,
                        "check": check,
                        "group": d.get("適用設備群組", ""),
                        "subsection": current_sub,
                        "standard": d.get("設計／規範要求", ""),
                        "note_hint": d.get("備註", ""),
                    }
                )
                i += 1
            continue
        i += 1
    return items


def extract_section(text: str, start_pat: str, end_pat: str) -> str:
    m = re.search(start_pat + r"([\s\S]*?)" + end_pat, text)
    return m.group(1) if m else ""


def extract_groups(block: str):
    groups = []
    for line in block.splitlines():
        m = re.match(r"^- \[ \] (.+)", line.strip())
        if m:
            g = m.group(1).strip()
            if g.startswith("其他"):
                continue
            groups.append(g)
    return groups


def assign_ids(sid: str, phase: str, items: list):
    for it in items:
        it["phase"] = phase
        it["kind"] = phase
        group = it.get("group") or ""
        it["id"] = f"{sid}|{phase}|{it['index']}|{group}|{it['check'][:40]}"
    return items


def build_system(text, sid, title, label, sec_num, next_num, source_note):
    block = extract_section(text, rf"## {sec_num}\. .+\n", rf"\n## {next_num}\.")
    groups = extract_groups(block)
    gen_m = re.search(
        r"(### \d+\.\d+ 一般[\s\S]*?)(?=### \d+\.\d+ 設備群組|$)", block
    )
    eq_m = re.search(r"(### \d+\.\d+ 設備群組差異項目[\s\S]*)", block)
    gen_items = assign_ids(
        sid, "general", parse_tables_in(gen_m.group(1) if gen_m else "")
    )
    eq_items = assign_ids(
        sid, "equipment", parse_tables_in(eq_m.group(1) if eq_m else "")
    )
    return {
        "id": sid,
        "title": title,
        "label": label,
        "meta": {
            "系統類型": title,
            "適用階段": "L2／FIV",
            "來源": source_note,
            "設備群組數": str(len(groups)),
        },
        "equipmentGroups": groups,
        "precheck": [],
        "general": gen_items,
        "equipment": eq_items,
        "counts": {
            "precheck": 0,
            "general": len(gen_items),
            "equipment": len(eq_items),
        },
    }


def main():
    text = SRC.read_text(encoding="utf-8")
    systems = []

    pre = extract_section(text, r"## 3\. 查驗前文件與條件確認\n", r"\n## 4\.")
    common = extract_section(text, r"## 4\. 共通安裝檢查\n", r"\n## 5\.")
    p_items = assign_ids(
        "Common", "precheck", parse_tables_in("### 查驗前文件\n" + pre)
    )
    c_items = assign_ids(
        "Common", "general", parse_tables_in("### 共通安裝\n" + common)
    )
    systems.append(
        {
            "id": "Common",
            "title": "共通安裝檢查",
            "label": "共通",
            "meta": {
                "系統類型": "共通安裝（全管線類別適用）",
                "適用階段": "L2／FIV 安裝完成與施工品質查驗",
                "來源": "通用型管線安裝檢查表 §3–§4",
                "說明": "風管／水管／電管／儀控共用之前置文件與共通安裝項",
            },
            "equipmentGroups": [],
            "precheck": p_items,
            "general": c_items,
            "equipment": [],
            "counts": {
                "precheck": len(p_items),
                "general": len(c_items),
                "equipment": 0,
            },
        }
    )

    systems.append(
        build_system(
            text, "Duct", "風管安裝檢查", "風管", 5, 6, "通用型管線安裝檢查表 §5"
        )
    )
    systems.append(
        build_system(
            text, "Water", "水管安裝檢查", "水管", 6, 7, "通用型管線安裝檢查表 §6"
        )
    )
    systems.append(
        build_system(
            text, "Conduit", "電管安裝檢查", "電管", 7, 8, "通用型管線安裝檢查表 §7"
        )
    )
    systems.append(
        build_system(
            text,
            "Instrumentation",
            "儀控管線安裝檢查",
            "儀控",
            8,
            9,
            "通用型管線安裝檢查表 §8",
        )
    )

    cover_fields = [
        "工程名稱",
        "表單編號",
        "棟別／區域／樓層",
        "查驗日期",
        "系統名稱／編號",
        "查驗階段",
        "設備名稱／編號",
        "管線編號／迴路編號",
        "管線類別",
        "設備群組",
        "施工圖號／版次",
        "規範／送審文件編號",
        "施工承包商",
        "分包商／施工班組",
        "檢查範圍說明",
        "天候／環境條件",
    ]
    conclusions = [
        "本次查驗合格，可進入後續測試或封閉工序。",
        "有條件合格；未完成／缺失項目不影響安全及後續測試，須依期限改善。",
        "不合格；完成改善及複驗前不得進入後續測試或封閉工序。",
    ]
    signoffs = [
        "施工承包商自檢",
        "專業分包商",
        "監造／顧問",
        "CxA／試運轉管理代表",
        "業主代表",
    ]

    payload = {
        "generated": "2026-08-01",
        "source": "QA與QC/HVAC_L1-L3範本區/通用型管線安裝檢查表.md",
        "stage": "L2／FIV",
        "coverFields": cover_fields,
        "conclusions": conclusions,
        "signoffs": signoffs,
        "equipments": systems,
    }

    for s in systems:
        print(s["id"], s["counts"], "groups", len(s["equipmentGroups"]))

    js = (
        "window.PIPE_DATA = "
        + json.dumps(payload, ensure_ascii=False, indent=2)
        + ";\n"
        "window.L2L3_DATA = { generated: window.PIPE_DATA.generated, "
        "equipments: window.PIPE_DATA.equipments, "
        "coverFields: window.PIPE_DATA.coverFields, "
        "conclusions: window.PIPE_DATA.conclusions, "
        "signoffs: window.PIPE_DATA.signoffs, "
        "source: window.PIPE_DATA.source, "
        "stage: window.PIPE_DATA.stage };\n"
    )
    out = OUT / "equipment-data.js"
    out.write_text(js, encoding="utf-8")
    print("Wrote", out, "bytes", out.stat().st_size)


if __name__ == "__main__":
    main()
