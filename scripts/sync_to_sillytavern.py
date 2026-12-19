#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
scripts/sync_to_sillytavern.py — 安全无损热同步 Eldoria 世界书到 SillyTavern

核心保护机制：
1. 同步前自动备份酒馆目标世界书至 SillyTavern/data/default-user/backups/；
2. 仅原地更新 uid 0..N-1（与 output/Eldoria_V10.31.0.json 严格一一对应的基础世界书条目）的
   核心内容与触发字段，保留 SillyTavern 扩展字段；
3. 100% 原封不动保护 uid >= N 的 TavernDB-ACU 记忆数据库与用户自定义条目（同步后逐条校验零改动）。
"""

import os
import sys
import json
import shutil
from datetime import datetime

PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_JSON = os.path.join(PROJECT_DIR, "output", "Eldoria_V10.31.0.json")
ST_WORLDS_DIR = r"D:\Siegfried\SillyTavern\data\default-user\worlds"
ST_BACKUPS_DIR = r"D:\Siegfried\SillyTavern\data\default-user\backups"
DST_JSON = os.path.join(ST_WORLDS_DIR, "Eldoria_V10.31.0.json")

SYNC_FIELDS = [
    "comment", "content", "key", "keysecondary",
    "constant", "selective", "order", "position",
    "depth", "group", "excludeRecursion", "preventRecursion",
]


def sync():
    if not os.path.exists(SRC_JSON):
        print(f"❌ 找不到构建产物: {SRC_JSON}")
        sys.exit(1)
    if not os.path.exists(DST_JSON):
        print(f"❌ 找不到酒馆世界书: {DST_JSON}")
        sys.exit(1)

    with open(SRC_JSON, "r", encoding="utf-8") as f:
        src = json.load(f)
    with open(DST_JSON, "r", encoding="utf-8") as f:
        dst = json.load(f)

    src_entries = src["entries"]
    dst_entries = dst["entries"]
    base_count = len(src_entries)

    # 安全校验：确保 dst 中 0..base_count-1 全为非 ACU 条目，且 >= base_count 为保留区
    for uid_str in src_entries:
        if uid_str not in dst_entries:
            print(f"❌ 酒馆世界书缺少 uid={uid_str}，中止同步以防错位！")
            sys.exit(1)
        if str(dst_entries[uid_str].get("comment", "")).startswith("TavernDB-ACU"):
            print(f"❌ 检测到 uid={uid_str} 为 ACU 记忆条目，中止同步以防覆盖！")
            sys.exit(1)

    # 备份酒馆原文件
    os.makedirs(ST_BACKUPS_DIR, exist_ok=True)
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    bak_path = os.path.join(ST_BACKUPS_DIR, f"Eldoria_V10.31.0_before_sync_{ts}.json")
    shutil.copy2(DST_JSON, bak_path)

    # 记录保留区快照用于写后校验
    preserved_keys = [k for k in dst_entries if k not in src_entries]
    preserved_snapshot = {k: json.dumps(dst_entries[k], sort_keys=True, ensure_ascii=False) for k in preserved_keys}

    updated_entries = 0
    comment_changes = []
    for uid_str, s_entry in src_entries.items():
        d_entry = dst_entries[uid_str]
        changed = False
        old_comment = d_entry.get("comment")
        for field in SYNC_FIELDS:
            if field in s_entry and d_entry.get(field) != s_entry[field]:
                d_entry[field] = s_entry[field]
                changed = True
        if changed:
            updated_entries += 1
            if old_comment != d_entry.get("comment"):
                comment_changes.append((uid_str, old_comment, d_entry.get("comment")))

    # 二次校验保留区 100% 未动
    for k in preserved_keys:
        if json.dumps(dst_entries[k], sort_keys=True, ensure_ascii=False) != preserved_snapshot[k]:
            print(f"❌ 保留区 uid={k} 校验失败，放弃写入！")
            sys.exit(1)

    with open(DST_JSON, "w", encoding="utf-8", newline="") as f:
        json.dump(dst, f, ensure_ascii=False, indent=4)

    print("=" * 60)
    print(" ✅ SillyTavern 世界书无损热同步完成")
    print(f"    目标文件: {DST_JSON}")
    print(f"    自动备份: {bak_path}")
    print(f"    基础条目(uid 0..{base_count-1}): 共 {base_count} 条，本次更新 {updated_entries} 条")
    print(f"    保留条目(ACU记忆等): {len(preserved_keys)} 条（100% 零改动保护）")
    if comment_changes:
        print(f"    标题同步变更 ({len(comment_changes)} 条):")
        for u, oc, nc in comment_changes:
            print(f"      uid={u}: {oc} -> {nc}")
    print("=" * 60)


if __name__ == "__main__":
    sync()
