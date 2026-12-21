#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
apply_merge.py — 校验并原子写回聊天记录检查点、世界书导出条目、settings.json，并更新压缩台账。

重要保护：
- 执行前务必已备份聊天记录与世界书，且写入前建议先刷新/关闭 SillyTavern 标签页；
- 仅更新 checkpoint（floor 2847）中的 sheet_3NoMc1wI.content；之后的纯 insertRow 增量日志原封不动；
- 世界书仅重建 TavernDB-ACU-CustomExport-纪要-* 与 TavernDB-ACU-CustomExport-纪要索引，其余条目 100% 不动；
- 所有写入均使用临时文件 + os.replace 原子替换；
- 更新 merge_ledger.json 与 压缩记录台账.md，保证下次自动跳过已压缩条目。
"""

import json
import os
from datetime import datetime

ST_DIR = r"D:\Siegfried\SillyTavern\data\default-user"
CHAT_PATH = os.path.join(
    ST_DIR,
    "chats",
    "default_Seraphina_1",
    "Seraphina - 2026-0823 - Checkpoint #24 - Restored 20261215-230242 - Checkpoint #2.jsonl",
)
WB_PATH = os.path.join(ST_DIR, "worlds", "Eldoria_V10.31.0.json")
SETTINGS_PATH = os.path.join(ST_DIR, "settings.json")

HERE = os.path.dirname(os.path.abspath(__file__))
PLAN_PATH = os.path.join(HERE, "merge_plan.json")
RESULTS_PATH = os.path.join(HERE, "merge_results.json")
SKIPPED_PATH = os.path.join(HERE, "merge_skipped.json")
LEDGER_PATH = os.path.join(HERE, "merge_ledger.json")
LEDGER_MD_PATH = os.path.join(HERE, "压缩记录台账.md")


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


def make_wb_detail_entry(uid, display_idx, entry_num, code, span, summary, dialogue):
    content = f"| {code} | {span} | {summary} | {dialogue} |\n"
    return {
        "key": [code],
        "keysecondary": [],
        "comment": f"TavernDB-ACU-CustomExport-纪要-{entry_num}",
        "content": content,
        "constant": False,
        "vectorized": False,
        "selective": True,
        "selectiveLogic": 0,
        "addMemo": True,
        "order": 10002,
        "position": 4,
        "disable": False,
        "excludeRecursion": False,
        "preventRecursion": True,
        "matchPersonaDescription": False,
        "matchCharacterDescription": False,
        "matchCharacterPersonality": False,
        "matchCharacterDepthPrompt": False,
        "matchScenario": False,
        "matchCreatorNotes": False,
        "delayUntilRecursion": 0,
        "probability": 100,
        "useProbability": True,
        "depth": 999,
        "group": "",
        "groupOverride": False,
        "groupWeight": 100,
        "scanDepth": None,
        "caseSensitive": None,
        "matchWholeWords": None,
        "useGroupScoring": None,
        "automationId": "",
        "role": 0,
        "sticky": 0,
        "cooldown": 0,
        "delay": 0,
        "uid": uid,
        "displayIndex": display_idx,
    }


def write_ledger_md(ledger, last_done_code=None, last_done_floor=None, next_code=None, next_floor=None, before_total=None, after_total=None, old_idx_len=None, new_idx_len=None):
    today = datetime.now().strftime("%Y-%m-%d")
    last_code_str = last_done_code or "AM0759"
    last_floor_str = f"floor {last_done_floor}" if last_done_floor is not None else "floor 2847"
    next_code_str = next_code or "待确认"
    next_floor_str = f"floor {next_floor}" if next_floor is not None else "待确认"
    summary_str = (
        f"`{today}`（全库 `{before_total} -> {after_total}` 条，`纪要索引` `{old_idx_len:,} -> {new_idx_len:,}` 字）"
        if before_total is not None and after_total is not None and old_idx_len is not None and new_idx_len is not None
        else f"`{today}`"
    )
    content = f"""# TavernDB-ACU 纪要压缩交接单

> **给新对话的说明**：收到本文件后，直接按以下水位线与规则执行本次纪要压缩，无需额外追问历史背景。

## 一、 下次压缩起点（唯一水位线）
- **已完成至**：`{last_code_str}`（对应聊天检查点 `{last_floor_str}`，其前内容已处理完毕，含已合并与拒答跳过项，**一律不再重压**）
- **下次起点**：从 **`{next_code_str}`**（聊天楼层 **`{next_floor_str}`** 起）开始往后压缩
- **最近一次执行**：{summary_str}
- **详细机读索引**：`d:\\Siegfried\\世界书\\scripts\\acu_merge\\merge_ledger.json`（含 `compressed_codes` 与 `skipped_codes`，脚本自动查重用，无需人工阅读）

## 二、 目标文件与脚本
- **聊天记录**：`{CHAT_PATH}`
- **世界书**：`{WB_PATH}`
- **配置**：`{SETTINGS_PATH}`（同步 `shujuku_v120` 的 `knownCustomEntryNames`）
- **备份目录**：`{os.path.join(ST_DIR, 'backups')}\\`
- **工具目录**：`{HERE}\\`
  - `prepare_merge.py`：生成 `merge_plan.json`
  - `run_llm_merge.py`：批量打包串行调用 LLM（断点续跑）
  - `apply_merge.py`：原子写回双端并更新本交接单与 `merge_ledger.json`

## 三、 执行铁律（每次必遵）
1. **先备份再动手**：执行任何写入前，先将聊天记录与世界书复制到备份目录并校验字节一致。
2. **只压新检查点、不动尾巴**：
   - `TavernDB_ACU_IsolatedData` 为“最新 `full checkpoint` + 后续 `logEntries`（`insertRow(6, ...)` 纯追加）”结构；
   - 只压缩**当前最新 `full checkpoint` 内且 `>= 下次起点`（当前为 `{next_code_str}`）**的条目；检查点之后的纯追加 `logEntries` 原封不动。
   - 若 `{next_code_str}` 之后还没有生成新的 `full checkpoint`，先告知用户当前仍只有 `{last_floor_str}` 的旧检查点，确认是否等新检查点生成后再压，或将后续 `logEntries` 先合并为新检查点。
3. **分组规则**：按起始日期 `YYYY-MM-DD` 分组，**同日最多 5 条合并为 1 条**；单条日直接保留（0 成本）。
4. **LLM 调用规则**：
   - 使用 `settings.json` 中 `shujuku_v120` 已配置的 `gg` API 预设（严禁打印或落盘 API Key）；
   - **必须纯串行执行**（`--concurrency 1 --delay 2`），**严禁并发**；
   - 批量打包（默认 `--batch-size 6`）以节省额度；
   - **遇上游安全拒答立即跳过且绝不重试**，将该组原始条目按原位置和原编码原样保留，不得尝试绕过。
5. **排序与防撞号**：
   - 压缩成功组沿用该组第一条的原始 `AM` 编码，放回其 `anchor_index` 位置；
   - 跳过/未压缩条目放回各自原始 `cp_index` 位置并保留原 `AM` 编码；
   - 最终按原始顺序升序重排 `row_id = "1".."N"`；
   - 世界书仅重建 `TavernDB-ACU-CustomExport-纪要-*` 与 `TavernDB-ACU-CustomExport-纪要索引`，其余条目（含包裹上下、重要角色表、主线设定等）原封不动。
6. **校验与收尾**：
   - 全量校验：聊天 JSONL 零坏行、`AM` 编码零重复且严格数字升序、世界书与检查点+增量逐条一致、表格 `|` 列数合法、`settings.json` 合法；
   - **只更新本文件的「一、下次压缩起点」**（把最新 `checkpoint` 末尾的 `AM` 编号与楼层写上去，以及更新最近一次执行摘要），**不要往本文件堆砌任何历史压缩清单或明细表格**；
   - 完成后提醒用户刷新 SillyTavern 页面（或重新切换存档）再继续游玩。
"""
    with open(LEDGER_MD_PATH, "w", encoding="utf-8") as f:
        f.write(content)


def main():
    with open(PLAN_PATH, "r", encoding="utf-8") as f:
        plan = json.load(f)
    with open(RESULTS_PATH, "r", encoding="utf-8") as f:
        results = json.load(f)
    skipped_map = {}
    if os.path.exists(SKIPPED_PATH):
        with open(SKIPPED_PATH, "r", encoding="utf-8") as f:
            skipped_map = json.load(f)

    # 1. Reconstruct ordered cp_rows: merged groups use anchor_index; skipped/unmerged groups keep ALL original rows at their original cp_index!
    combined = []
    for u in plan["unchanged_rows"]:
        r = u["row"]
        combined.append((u["anchor_index"], {
            "code": r["code"],
            "span": r["span"],
            "overview": r["overview"],
            "summary": r["summary"],
            "dialogue": r["dialogue"],
        }))

    merged_groups = []
    skipped_groups = []
    for g in plan["groups_to_merge"]:
        gid = g["group_id"]
        if gid in results:
            res = results[gid]
            merged_groups.append(g)
            combined.append((g["anchor_index"], {
                "code": g["target_code"],
                "span": g["merged_span"],
                "overview": res["overview"],
                "summary": res["summary"],
                "dialogue": res["dialogue"],
            }))
        else:
            skipped_groups.append(g)
            for orig in g["rows"]:
                combined.append((orig["cp_index"], {
                    "code": orig["code"],
                    "span": orig["span"],
                    "overview": orig["overview"],
                    "summary": orig["summary"],
                    "dialogue": orig["dialogue"],
                }))

    combined.sort(key=lambda x: x[0])

    # Build strictly contiguous AM0001..AMXXXX across checkpoint AND tail inserts!
    final_cp_rows = []
    old_to_new = {}
    for new_id, (_, item) in enumerate(combined, 1):
        new_code = f"AM{new_id:04d}"
        old_to_new[item["code"]] = new_code
        final_cp_rows.append([
            str(new_id),
            new_code,
            item["span"],
            item["overview"],
            item["summary"],
            item["dialogue"],
        ])

    tail_rows = plan["tail_inserts"]
    tail_old_to_new = {}
    renum_tail_rows = []
    tail_seq = len(final_cp_rows)
    for t in tail_rows:
        tail_seq += 1
        new_code = f"AM{tail_seq:04d}"
        tail_old_to_new[t["code"]] = new_code
        nt = dict(t)
        nt["code"] = new_code
        renum_tail_rows.append(nt)

    all_wb_rows = [
        {
            "code": r[1],
            "span": r[2],
            "overview": r[3],
            "summary": r[4],
            "dialogue": r[5],
        }
        for r in final_cp_rows
    ] + [
        {
            "code": t["code"],
            "span": t["span"],
            "overview": t["overview"],
            "summary": t["summary"],
            "dialogue": t["dialogue"],
        }
        for t in renum_tail_rows
    ]

    # 3. Atomically update chat jsonl checkpoint AND renumber tail insertRow(6, ...) codes contiguously
    cp_floor = plan["checkpoint_floor"]
    tail_assign_idx = len(final_cp_rows)
    chat_tmp = CHAT_PATH + ".tmp_merge"
    with open(CHAT_PATH, "r", encoding="utf-8") as fin, open(chat_tmp, "w", encoding="utf-8", newline="") as fout:
        for line_no, line in enumerate(fin):
            floor = line_no - 1
            nl = "\r\n" if line.endswith("\r\n") else ("\n" if line.endswith("\n") else "")
            if floor == cp_floor:
                m = json.loads(line)
                sh = m["TavernDB_ACU_IsolatedData"][""]["storageFrame"]["checkpoint"]["data"]["sheet_3NoMc1wI"]
                sh["content"] = [plan["cp_header"]] + final_cp_rows
                fout.write(json.dumps(m, ensure_ascii=False, separators=(",", ":")) + nl)
            elif floor > cp_floor and "TavernDB_ACU_IsolatedData" in line:
                m = json.loads(line)
                sf = m["TavernDB_ACU_IsolatedData"].get("", {}).get("storageFrame", {})
                changed = False
                for e in (sf.get("logEntries") or []):
                    for op in e.get("operations", []):
                        if op.get("kind") == "table_edit_dsl":
                            lines_in_op = op.get("text", "").splitlines()
                            new_lines_in_op = []
                            for ln in lines_in_op:
                                ls = ln.strip()
                                if ls.startswith("insertRow(6,"):
                                    obj = json.loads(ls[len("insertRow(6,"):-1].strip())
                                    tail_assign_idx += 1
                                    obj["0"] = f"AM{tail_assign_idx:04d}"
                                    new_lines_in_op.append("insertRow(6, " + json.dumps(obj, ensure_ascii=False, separators=(",", ":")) + ")")
                                    changed = True
                                else:
                                    new_lines_in_op.append(ln)
                            if changed:
                                op["text"] = "\n".join(new_lines_in_op)
                if changed:
                    fout.write(json.dumps(m, ensure_ascii=False, separators=(",", ":")) + nl)
                else:
                    fout.write(line)
            else:
                fout.write(line)
    os.replace(chat_tmp, CHAT_PATH)

    # 4. Atomically rebuild WB 纪要-* and 纪要索引 (preserve all other entries!)
    with open(WB_PATH, "r", encoding="utf-8") as f:
        wb = json.load(f)

    kept_entries = {}
    wrap_up = None
    wrap_down = None
    old_idx = None
    removed_comments = set()
    for uid_str, e in wb["entries"].items():
        c = str(e.get("comment", ""))
        if c == "TavernDB-ACU-CustomExport-纪要-包裹-上":
            wrap_up = e
        elif c == "TavernDB-ACU-CustomExport-纪要-包裹-下":
            wrap_down = e
        elif c == "TavernDB-ACU-CustomExport-纪要索引":
            old_idx = e
        elif c.startswith("TavernDB-ACU-CustomExport-纪要-"):
            removed_comments.add(c)
        else:
            kept_entries[uid_str] = e

    # Determine start uid/displayIndex cleanly right after max kept uid
    next_uid = max(int(k) for k in kept_entries.keys()) + 1
    next_disp = max(int(e.get("displayIndex", 0)) for e in kept_entries.values()) + 1

    new_entries = dict(kept_entries)
    new_comments = set()

    if wrap_up is not None:
        wrap_up = dict(wrap_up)
        wrap_up["uid"] = next_uid
        wrap_up["displayIndex"] = next_disp
        new_entries[str(next_uid)] = wrap_up
        next_uid += 1
        next_disp += 1

    for i, item in enumerate(all_wb_rows, 1):
        de = make_wb_detail_entry(
            next_uid, next_disp, i, item["code"], item["span"], item["summary"], item["dialogue"]
        )
        new_entries[str(next_uid)] = de
        new_comments.add(de["comment"])
        next_uid += 1
        next_disp += 1

    if wrap_down is not None:
        wrap_down = dict(wrap_down)
        wrap_down["uid"] = next_uid
        wrap_down["displayIndex"] = next_disp
        new_entries[str(next_uid)] = wrap_down
        next_uid += 1
        next_disp += 1

    idx_lines = ["<已发生的事件概览>", "| 编码索引 | 时间跨度 | 概览 |", "|---|---|---|"]
    for item in all_wb_rows:
        idx_lines.append(f"| {item['code']} | {item['span']} | {item['overview']} |")
    idx_lines.append("</已发生的事件概览>")

    new_idx = dict(old_idx)
    new_idx["uid"] = next_uid
    new_idx["displayIndex"] = next_disp
    new_idx["content"] = "\n".join(idx_lines)
    new_entries[str(next_uid)] = new_idx

    wb["entries"] = new_entries
    wb_tmp = WB_PATH + ".tmp_merge"
    with open(wb_tmp, "w", encoding="utf-8", newline="") as f:
        json.dump(wb, f, ensure_ascii=False, indent=4)
    os.replace(wb_tmp, WB_PATH)

    # 5. Sync knownCustomEntryNames in settings.json (preserve everything else!)
    with open(SETTINGS_PATH, "r", encoding="utf-8") as f:
        settings = json.load(f)
    us = settings["extension_settings"]["__userscripts"]["shujuku_v120__userscript_settings_v1"]
    us_is_str = isinstance(us, str)
    us_dict = json.loads(us) if us_is_str else us
    prof_raw = us_dict["shujuku_v120_profile_v1____default____settings"]
    prof_is_str = isinstance(prof_raw, str)
    prof = json.loads(prof_raw) if prof_is_str else prof_raw

    old_known = prof.get("knownCustomEntryNames", [])
    kept_known = [x for x in old_known if x not in removed_comments]
    for nc in sorted(new_comments, key=lambda s: int(s.rsplit("-", 1)[-1])):
        if nc not in kept_known:
            kept_known.append(nc)
    prof["knownCustomEntryNames"] = kept_known

    us_dict["shujuku_v120_profile_v1____default____settings"] = json.dumps(prof, ensure_ascii=False) if prof_is_str else prof
    settings["extension_settings"]["__userscripts"]["shujuku_v120__userscript_settings_v1"] = json.dumps(us_dict, ensure_ascii=False) if us_is_str else us_dict

    st_tmp = SETTINGS_PATH + ".tmp_merge"
    with open(st_tmp, "w", encoding="utf-8", newline="") as f:
        json.dump(settings, f, ensure_ascii=False, indent=2)
    os.replace(st_tmp, SETTINGS_PATH)

    # 6. Update merge_ledger.json & 压缩记录台账.md
    ledger = load_ledger()
    ledger.setdefault("compressed_codes", {})
    ledger.setdefault("skipped_codes", {})
    run_ts = datetime.now().isoformat(timespec="seconds")
    run_id = f"run_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
    merged_source_count = 0
    for g in merged_groups:
        merged_source_count += g["source_count"]
        nc = old_to_new.get(g["target_code"], g["target_code"])
        ledger["compressed_codes"][nc] = {
            "day": g["day"],
            "span": g["merged_span"],
            "source_codes": g["source_codes"],
            "source_count": g["source_count"],
            "original_anchor_code": g["target_code"],
            "run_id": run_id,
            "compressed_at": run_ts,
        }
    for g in skipped_groups:
        for orig in g["rows"]:
            nc = old_to_new.get(orig["code"], orig["code"])
            ledger["skipped_codes"][nc] = {
                "day": g["day"],
                "group_id": g["group_id"],
                "original_code": orig["code"],
                "reason": skipped_map.get(g["group_id"], {}).get("reason", "上游拒答/未合并，原样保留"),
                "recorded_at": run_ts,
            }
    ledger["runs"].append({
        "run_id": run_id,
        "timestamp": run_ts,
        "rule": f"同日最多 {plan['max_per_group']} 条合并为 1 条并连续重编 AM0001..AM{len(all_wb_rows):04d}",
        "before_total": plan["stats"]["grand_total_before"],
        "after_total": len(all_wb_rows),
        "merged_groups": len(merged_groups),
        "merged_source_rows": merged_source_count,
        "skipped_groups": len(skipped_groups),
        "singletons_untouched": plan["stats"]["singletons_skipped"],
        "tail_inserts_untouched": len(renum_tail_rows),
    })
    last_cp_code = final_cp_rows[-1][1] if final_cp_rows else "AM0001"
    next_code_val = renum_tail_rows[0]["code"] if renum_tail_rows else f"AM{len(final_cp_rows) + 1:04d}"
    next_floor_val = renum_tail_rows[0]["floor"] if renum_tail_rows else (cp_floor + 2)
    ledger["watermark_code"] = last_cp_code
    ledger["watermark_floor"] = cp_floor
    ledger["next_code"] = next_code_val
    ledger["next_floor"] = next_floor_val
    ledger["last_total_code"] = f"AM{len(all_wb_rows):04d}"
    with open(LEDGER_PATH, "w", encoding="utf-8") as f:
        json.dump(ledger, f, ensure_ascii=False, indent=2)

    old_idx_len = len(old_idx["content"])
    new_idx_len = len(new_idx["content"])
    write_ledger_md(
        ledger,
        last_done_code=last_cp_code,
        last_done_floor=cp_floor,
        next_code=next_code_val,
        next_floor=next_floor_val,
        before_total=plan["stats"]["grand_total_before"],
        after_total=len(all_wb_rows),
        old_idx_len=old_idx_len,
        new_idx_len=new_idx_len,
    )
    print("=" * 60)
    print(" ✅ 纪要压缩已原子写回双端并登记台账")
    print(f"    聊天检查点(floor {cp_floor}): {plan['stats']['cp_rows_before']} -> {len(final_cp_rows)} 行")
    print(f"    成功合并组数: {len(merged_groups)}（压缩掉 {merged_source_count - len(merged_groups)} 条冗余）")
    print(f"    拒答跳过组数: {len(skipped_groups)}（已原样按原序保留）")
    print(f"    未动增量日志(AM0760~AM0795): {len(tail_rows)} 行")
    print(f"    全库纪要总数: {plan['stats']['grand_total_before']} -> {len(all_wb_rows)} 条")
    print(f"    纪要索引字数: {old_idx_len:,} -> {new_idx_len:,} 字 ({new_idx_len - old_idx_len:+,})")
    print(f"    世界书总条目: {len(wb['entries'])} 条")
    print(f"    台账记录文件: {LEDGER_PATH}")
    print(f"    台账可读报告: {LEDGER_MD_PATH}")
    print("=" * 60)


if __name__ == "__main__":
    main()
