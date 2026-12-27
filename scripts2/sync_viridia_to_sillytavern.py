#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
scripts2/sync_viridia_to_sillytavern.py — 安全无损安装 / 热同步 Viridia（第二部）世界书到 SillyTavern

特性：
1. 若酒馆 worlds/ 尚无 Viridia_V1.0.0.json，则首次直接安装写入；
2. 若已存在，同步前自动备份至 SillyTavern/data/default-user/backups/，按 comment / 章节号前缀原地更新非 ACU 条目；
3. 100% 保护所有 TavernDB-ACU 记忆条目与用户自定义条目（写前/写后逐条校验零改动）。
"""

import os
import re
import sys
import copy
import json
import shutil
from datetime import datetime

PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_JSON = os.path.join(PROJECT_DIR, "output", "Viridia_V1.0.0.json")
ST_WORLDS_DIR = r"D:\Siegfried\SillyTavern\data\default-user\worlds"
ST_BACKUPS_DIR = r"D:\Siegfried\SillyTavern\data\default-user\backups"
DST_JSON = os.path.join(ST_WORLDS_DIR, "Viridia_V1.0.0.json")

SYNC_FIELDS = [
    "comment", "content", "key", "keysecondary",
    "constant", "selective", "order", "position",
    "depth", "group", "excludeRecursion", "preventRecursion",
]


def is_acu_entry(entry: dict) -> bool:
    return str(entry.get("comment", "")).startswith("TavernDB-ACU")


def sync():
    if not os.path.exists(SRC_JSON):
        print(f"[ERR] 找不到构建产物: {SRC_JSON}")
        sys.exit(1)
    if not os.path.isdir(ST_WORLDS_DIR):
        print(f"[ERR] 找不到酒馆世界书目录: {ST_WORLDS_DIR}")
        sys.exit(1)

    with open(SRC_JSON, "r", encoding="utf-8") as f:
        src = json.load(f)

    # 首次安装
    if not os.path.exists(DST_JSON):
        shutil.copy2(SRC_JSON, DST_JSON)
        print("=" * 60)
        print(" [OK] Viridia（第二部）世界书首次安装至 SillyTavern 完成")
        print(f"      源文件: {SRC_JSON}")
        print(f"      目标文件: {DST_JSON}")
        print(f"      条目总数: {len(src.get('entries', {}))} 条")
        print("=" * 60)
        return

    with open(DST_JSON, "r", encoding="utf-8") as f:
        dst = json.load(f)

    src_entries = src["entries"]
    dst_entries = dst["entries"]

    src_by_comment = {}
    for uid_str, entry in src_entries.items():
        comment = str(entry.get("comment", "")).strip()
        if not comment:
            print(f"[ERR] 本地基础条目 uid={uid_str} 缺少 comment，中止同步！")
            sys.exit(1)
        if comment in src_by_comment:
            print(f"[ERR] 本地基础条目存在重复标题 '{comment}'，中止同步！")
            sys.exit(1)
        src_by_comment[comment] = (uid_str, entry)

    dst_non_acu_by_comment = {}
    dst_non_acu_by_ch_num = {}
    acu_keys = []
    template_entry = None
    max_uid = -1

    for uid_str, entry in dst_entries.items():
        try:
            uid_int = int(uid_str)
            if uid_int > max_uid:
                max_uid = uid_int
        except ValueError:
            pass

        if is_acu_entry(entry):
            acu_keys.append(uid_str)
            continue

        if template_entry is None:
            template_entry = copy.deepcopy(entry)

        comment = str(entry.get("comment", "")).strip()
        if comment and comment not in dst_non_acu_by_comment:
            dst_non_acu_by_comment[comment] = uid_str
        m_ch = re.match(r"^第(\d+)章\s", comment)
        if m_ch and m_ch.group(1) not in dst_non_acu_by_ch_num:
            dst_non_acu_by_ch_num[m_ch.group(1)] = uid_str

    os.makedirs(ST_BACKUPS_DIR, exist_ok=True)
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    bak_path = os.path.join(ST_BACKUPS_DIR, f"Viridia_V1.0.0_before_sync_{ts}.json")
    shutil.copy2(DST_JSON, bak_path)

    matched_dst_uids = set()
    src_to_dst_uid = {}
    for comment in src_by_comment:
        if comment in dst_non_acu_by_comment:
            du = dst_non_acu_by_comment[comment]
            matched_dst_uids.add(du)
            src_to_dst_uid[comment] = du
        else:
            m_ch = re.match(r"^第(\d+)章\s", comment)
            if m_ch and m_ch.group(1) in dst_non_acu_by_ch_num:
                du = dst_non_acu_by_ch_num[m_ch.group(1)]
                matched_dst_uids.add(du)
                src_to_dst_uid[comment] = du

    preserved_keys = [k for k in dst_entries if k not in matched_dst_uids]
    for k in acu_keys:
        if k not in preserved_keys:
            print(f"[ERR] 保护校验异常：ACU 条目 uid={k} 不在保留区，中止同步！")
            sys.exit(1)

    preserved_snapshot = {
        k: json.dumps(dst_entries[k], sort_keys=True, ensure_ascii=False)
        for k in preserved_keys
    }

    updated_entries = []
    added_entries = []

    for uid_str, s_entry in src_entries.items():
        comment = str(s_entry.get("comment", "")).strip()
        if comment in src_to_dst_uid:
            dst_uid = src_to_dst_uid[comment]
            d_entry = dst_entries[dst_uid]
            if is_acu_entry(d_entry):
                print(f"[ERR] 严禁修改 ACU 条目 uid={dst_uid}，中止同步！")
                sys.exit(1)
            changed = False
            for field in SYNC_FIELDS:
                if field in s_entry and d_entry.get(field) != s_entry[field]:
                    d_entry[field] = copy.deepcopy(s_entry[field])
                    changed = True
            if changed:
                updated_entries.append((dst_uid, comment))
        else:
            max_uid += 1
            new_uid_str = str(max_uid)
            new_entry = copy.deepcopy(template_entry) if template_entry else {}
            for field, val in s_entry.items():
                new_entry[field] = copy.deepcopy(val)
            new_entry["uid"] = max_uid
            new_entry.setdefault("disable", False)
            dst_entries[new_uid_str] = new_entry
            added_entries.append((new_uid_str, comment))

    for k in preserved_keys:
        if json.dumps(dst_entries[k], sort_keys=True, ensure_ascii=False) != preserved_snapshot[k]:
            print(f"[ERR] 保留区 uid={k} 校验失败，放弃写入！")
            sys.exit(1)

    with open(DST_JSON, "w", encoding="utf-8", newline="\n") as f:
        json.dump(dst, f, ensure_ascii=False, indent=4)

    print("=" * 60)
    print(" [OK] Viridia（第二部）世界书无损热同步完成")
    print(f"      目标文件: {DST_JSON}")
    print(f"      自动备份: {bak_path}")
    print(f"      本地基础条目: {len(src_entries)} 条 | 原地更新: {len(updated_entries)} 条 | 新增: {len(added_entries)} 条")
    print(f"      保留条目（含 {len(acu_keys)} 条 ACU 记忆）: {len(preserved_keys)} 条（100% 零改动保护）")
    print("=" * 60)


if __name__ == "__main__":
    sync()
