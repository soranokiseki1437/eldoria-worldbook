#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
prepare_merge.py — 读取 TavernDB-ACU 检查点与压缩台账，按“同日最多 5 条合一”生成合并计划。

特征：
1. 自动读取 merge_ledger.json，跳过历史上已压缩过的 AM 编码（保证绝不二次重复压缩）；
2. 仅处理最新 full checkpoint 内的纪要行（不动之后的纯 insertRow 增量日志，零冲突）；
3. 单条日（组内仅 1 条）自动跳过，0 LLM 成本；
4. 自动计算每组时间跨度（最早 start ~ 最晚 end），并校验输入完整性。
"""

import json
import os
import re
from collections import defaultdict
from datetime import datetime

ST_DIR = r"D:\Siegfried\SillyTavern\data\default-user"
CHAT_PATH = os.path.join(
    ST_DIR,
    "chats",
    "default_Seraphina_1",
    "Seraphina - 2026-0823 - Checkpoint #24 - Restored 20261215-230242 - Checkpoint #2.jsonl",
)
HERE = os.path.dirname(os.path.abspath(__file__))
LEDGER_PATH = os.path.join(HERE, "merge_ledger.json")
PLAN_PATH = os.path.join(HERE, "merge_plan.json")
MAX_PER_GROUP = 5

DATE_RE = re.compile(r"(\d{4}-\d{2}-\d{2})")
DT_RE = re.compile(r"(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2})")


def load_ledger():
    if os.path.exists(LEDGER_PATH):
        with open(LEDGER_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    return {
        "schema_version": 1,
        "description": "TavernDB-ACU 纪要按日压缩台账（已登记的 AM 编码在后续运行中自动跳过，不再重复压缩）",
        "compressed_codes": {},
        "runs": [],
    }


def extract_checkpoint_and_tail_inserts():
    cp_floor = None
    cp_created_at = 0
    cp_rows = None
    cp_header = None
    tail_inserts = []

    with open(CHAT_PATH, "r", encoding="utf-8") as f:
        for line_no, line in enumerate(f):
            if line_no == 0 or "TavernDB_ACU_IsolatedData" not in line:
                continue
            m = json.loads(line)
            sf = m["TavernDB_ACU_IsolatedData"].get("", {}).get("storageFrame", {})
            if sf.get("checkpoint"):
                cp_floor = line_no - 1
                cp_created_at = sf["checkpoint"].get("createdAt", 0)
                content = sf["checkpoint"]["data"]["sheet_3NoMc1wI"]["content"]
                cp_header = content[0]
                cp_rows = content[1:]
            for e in (sf.get("logEntries") or []):
                if cp_floor is not None and ((line_no - 1) > cp_floor or e.get("createdAt", 0) > cp_created_at):
                    for op in e.get("operations", []):
                        if op.get("kind") == "table_edit_dsl":
                            for ln in op.get("text", "").splitlines():
                                ls = ln.strip()
                                if ls.startswith("insertRow(6,"):
                                    json_part = ls[len("insertRow(6,"):-1].strip()
                                    row_obj = json.loads(json_part)
                                    tail_inserts.append({
                                        "floor": line_no - 1,
                                        "code": str(row_obj.get("0", "")).strip(),
                                        "span": str(row_obj.get("1", "")).strip(),
                                        "overview": str(row_obj.get("2", "")).strip(),
                                        "summary": str(row_obj.get("3", "")).strip(),
                                        "dialogue": str(row_obj.get("4", "")).strip(),
                                    })

    if cp_rows is None:
        raise RuntimeError("未找到 TavernDB_ACU checkpoint")
    return cp_floor, cp_header, cp_rows, tail_inserts


def compute_span(chunk):
    dts = []
    for r in chunk:
        dts.extend(DT_RE.findall(str(r[2])))
    if not dts:
        return str(chunk[0][2]).strip()
    start = min(dts)
    end = max(dts)
    return f"{start} ~ {end}"


def main():
    ledger = load_ledger()
    already_compressed = set(ledger.get("compressed_codes", {}).keys()) | set(ledger.get("skipped_codes", {}).keys())

    cp_floor, cp_header, cp_rows, tail_inserts = extract_checkpoint_and_tail_inserts()

    # Keep exact order of rows; group contiguous/same-day UNCOMPRESSED rows (max 5 per group)
    by_day = defaultdict(list)
    unchanged_rows = []
    row_order_meta = []

    watermark = ledger.get("watermark_code") or ""
    wm_num = int(watermark[2:]) if watermark.startswith("AM") and watermark[2:].isdigit() else -1

    for idx, r in enumerate(cp_rows):
        code = str(r[1]).strip()
        span = str(r[2]).strip()
        c_num = int(code[2:]) if code.startswith("AM") and code[2:].isdigit() else -1
        item = {
            "cp_index": idx,
            "row_id": str(r[0]),
            "code": code,
            "span": span,
            "overview": str(r[3]),
            "summary": str(r[4]),
            "dialogue": str(r[5]) if len(r) > 5 else "",
        }
        if code in already_compressed or (wm_num >= 0 and 0 <= c_num <= wm_num):
            unchanged_rows.append({"reason": "already_compressed", "anchor_index": idx, "row": item})
        else:
            m = DATE_RE.search(span)
            day = m.group(1) if m else "UNKNOWN"
            by_day[day].append(item)
            row_order_meta.append((day, idx))

    groups_to_merge = []
    singletons = []
    gid = 0
    for day in sorted(by_day.keys()):
        items = by_day[day]
        for i in range(0, len(items), MAX_PER_GROUP):
            chunk = items[i : i + MAX_PER_GROUP]
            first_idx = chunk[0]["cp_index"]
            target_code = chunk[0]["code"]
            if len(chunk) == 1:
                singletons.append({
                    "day": day,
                    "anchor_index": first_idx,
                    "row": chunk[0],
                })
                unchanged_rows.append({"reason": "singleton", "anchor_index": first_idx, "row": chunk[0]})
            else:
                gid += 1
                merged_span = compute_span([[x["row_id"], x["code"], x["span"]] for x in chunk])
                groups_to_merge.append({
                    "group_id": f"G{gid:03d}",
                    "day": day,
                    "anchor_index": first_idx,
                    "target_code": target_code,
                    "source_codes": [x["code"] for x in chunk],
                    "source_count": len(chunk),
                    "merged_span": merged_span,
                    "raw_chars": sum(len(x["overview"]) + len(x["summary"]) + len(x["dialogue"]) for x in chunk),
                    "rows": chunk,
                })

    plan = {
        "created_at": datetime.now().isoformat(timespec="seconds"),
        "chat_path": CHAT_PATH,
        "checkpoint_floor": cp_floor,
        "cp_header": cp_header,
        "max_per_group": MAX_PER_GROUP,
        "stats": {
            "cp_rows_before": len(cp_rows),
            "already_compressed_skipped": sum(1 for x in unchanged_rows if x["reason"] == "already_compressed"),
            "singletons_skipped": len(singletons),
            "groups_to_merge": len(groups_to_merge),
            "rows_to_merge": sum(g["source_count"] for g in groups_to_merge),
            "cp_rows_after": len(unchanged_rows) + len(groups_to_merge),
            "tail_inserts_untouched": len(tail_inserts),
            "grand_total_before": len(cp_rows) + len(tail_inserts),
            "grand_total_after": len(unchanged_rows) + len(groups_to_merge) + len(tail_inserts),
            "total_raw_chars": sum(g["raw_chars"] for g in groups_to_merge),
        },
        "groups_to_merge": groups_to_merge,
        "unchanged_rows": unchanged_rows,
        "tail_inserts": tail_inserts,
    }

    with open(PLAN_PATH, "w", encoding="utf-8") as f:
        json.dump(plan, f, ensure_ascii=False, indent=2)

    print("=" * 60)
    print(" 纪要压缩计划已生成:", PLAN_PATH)
    for k, v in plan["stats"].items():
        print(f"   {k}: {v}")
    print("=" * 60)


if __name__ == "__main__":
    main()
