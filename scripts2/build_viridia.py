# -*- coding: utf-8 -*-
"""
build_viridia.py — 第二部（维里迪亚王国篇）世界书 JSON 构建脚本
================================================================
权威数据源：docs2/ 子目录全部 TXT 文件（chapter/ magic/ world/ character/ location/ creature/ npc/ story/）
派生产物：output/Viridia_V*.json（本脚本输出，不可手动编辑）

工作流：
    1. 修改分阶段详规后运行 python scripts2/sync_stages_to_story.py 同步 docs2/story/
    2. 运行 python scripts2/build_viridia.py 产出 output/Viridia_V*.json

用法：
    python scripts2/build_viridia.py              # 构建并写入 JSON（自动备份）
    python scripts2/build_viridia.py --dry-run    # 仅验证，不写入文件
    python scripts2/build_viridia.py --validate   # 验证现有输出 JSON
"""

import glob
import json
import os
import re
import shutil
import sys
from collections import OrderedDict
from datetime import datetime

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
BACKUP_DIR = os.path.join(PROJECT_DIR, "backup")
OUTPUT_DIR = os.path.join(PROJECT_DIR, "output")
DOCS2_DIR = os.path.join(PROJECT_DIR, "docs2")
STORY2_DIR = os.path.join(DOCS2_DIR, "story")

VERSION = "V1.0.0"
VERSION_TAG = f"Viridia_{VERSION}"
JSON_PATH = os.path.join(OUTPUT_DIR, f"{VERSION_TAG}.json")

SPEC = "chara_card_v3"
SPEC_VERSION = "2.0"


def make_entry(uid, keys, comment, content, order,
               constant=False, keysecondary=None, selective=True,
               position=1, group="", depth=4,
               excludeRecursion=True, preventRecursion=True):
    """标准 13 字段世界书条目，严格禁止 extensions/originalData 等膨胀字段。"""
    return OrderedDict([
        ("uid", uid),
        ("key", keys),
        ("keysecondary", keysecondary if keysecondary is not None else []),
        ("comment", comment),
        ("content", content),
        ("constant", constant),
        ("selective", selective),
        ("order", order),
        ("position", position),
        ("depth", depth),
        ("group", group),
        ("excludeRecursion", excludeRecursion),
        ("preventRecursion", preventRecursion),
    ])


def _parse_reference_txt(filepath):
    """解析非章节参考 TXT（key: value 格式）。"""
    with open(filepath, "r", encoding="utf-8") as f:
        lines = f.readlines()

    data = {}
    current_key = None
    current_value = []

    for line in lines:
        if not line.strip():
            if current_key == "内容":
                current_value.append("")
            continue
        if line.strip().startswith("#") and current_key != "内容":
            continue
        m = re.match(r"^([^：:\s][^：:]*?)[：:]\s*(.*)", line)
        if m and not line.lstrip().startswith(("-", "•", ">", "·")) and current_key != "内容":
            if current_key:
                data[current_key] = "\n".join(current_value).strip()
            current_key = m.group(1).strip()
            val = m.group(2).strip()
            current_value = [val] if val else []
        else:
            current_value.append(line.rstrip("\n"))

    if current_key:
        data[current_key] = "\n".join(current_value).strip()
    return data


def _parse_story_txt(filepath):
    """解析章节 TXT：仅提取 ID、名称、故事大纲正文。"""
    with open(filepath, "r", encoding="utf-8") as f:
        lines = f.readlines()

    data = {}
    in_body = False
    body_lines = []

    for line in lines:
        if in_body:
            body_lines.append(line.rstrip("\n"))
            continue
        stripped = line.strip()
        if not stripped:
            continue
        if stripped.startswith("故事大纲:") or stripped.startswith("故事大纲："):
            in_body = True
            rest = stripped.split(":", 1)[1] if ":" in stripped else stripped.split("：", 1)[1]
            if rest.strip():
                body_lines.append(rest.strip())
            continue
        m = re.match(r"^([^：:\s][^：:]*?)[：:]\s*(.*)", line)
        if m:
            data[m.group(1).strip()] = m.group(2).strip()

    data["故事大纲"] = "\n".join(body_lines).strip()
    return data


def _make_ref_entry(data, order_start, uid=None, position=1, depth=None, header_prefix=None):
    name = data.get("名称", "Unknown")
    keywords_str = data.get("触发关键词", "")
    always_on = data.get("始终触发", "否").strip() == "是"
    if depth is None:
        depth = int(data.get("注入深度", "3"))
    if "顺序" in data:
        order_start = int(data["顺序"])
    content = data.get("内容", "")
    content = re.sub(r"^[ \t]*-[ \t]", "", content, flags=re.MULTILINE)

    if header_prefix and not always_on:
        content = f"# {header_prefix}：{name}\n\n{content}"
    elif header_prefix and always_on and not content.lstrip().startswith("#"):
        content = f"# {header_prefix}：{name}\n\n{content}"

    if keywords_str.strip():
        keys = [k.strip() for k in re.split(r"[,，]", keywords_str) if k.strip()]
    else:
        keys = []

    if "不可递归" in data:
        _exclude_rec = data["不可递归"].strip() == "是"
    elif always_on:
        _exclude_rec = False
    else:
        _exclude_rec = True

    if "防止进一步递归" in data:
        _prevent_rec = data["防止进一步递归"].strip() == "是"
    elif name == "章节引信与状态锚点":
        _prevent_rec = False
    else:
        _prevent_rec = True

    return make_entry(
        uid=uid,
        keys=keys,
        keysecondary=[],
        comment=name,
        content=content,
        order=order_start,
        constant=always_on,
        selective=True,
        depth=depth,
        position=position,
        excludeRecursion=_exclude_rec,
        preventRecursion=_prevent_rec,
    )


def load_reference_entries():
    """加载 docs2/ 下所有系统词条与设定实体卡（严格物理隔离于 docs/）。"""
    entries = []

    SYSTEM_INSTRUCTIONS = {
        "章节引信与状态锚点": {"order": 1000},
        "章节追踪指令": {"order": 999},
        "游戏状态界面": {"order": 998},
        "世界时间并行和隐奸": {"order": 997},
        "写作与视角指令": {"order": 100},
        "背德与越界心理": {"order": 200},
        "自由探索": {"order": 100},
    }

    HEADER_PREFIX = {
        "character": "角色卡",
        "npc": "人物卡",
        "location": "地点资料",
        "creature": "生物资料",
        "magic": "魔法资料",
        "world": "世界资料",
    }

    ref_dirs = [
        "chapter",
        "magic",
        "world",
        "character",
        "location",
        "creature",
        "npc",
    ]

    for subdir_name in ref_dirs:
        dir_path = os.path.join(DOCS2_DIR, subdir_name)
        if not os.path.isdir(dir_path):
            continue

        txt_files = [
            f for f in os.listdir(dir_path)
            if f.upper().endswith(".TXT") and not f.startswith("_TEMPLATE")
        ]
        txt_files.sort(key=lambda f: (not f.startswith("_"), f))

        for fname in txt_files:
            fp = os.path.join(dir_path, fname)
            data = _parse_reference_txt(fp)
            if "名称" not in data:
                print(f"  [warn] 跳过（无名称字段）: {subdir_name}/{fname}")
                continue

            always_on = data.get("始终触发", "否").strip() == "是"
            name = data.get("名称", "Unknown")
            hpfx = HEADER_PREFIX.get(subdir_name)

            if name in SYSTEM_INSTRUCTIONS:
                si = SYSTEM_INSTRUCTIONS[name]
                entry = _make_ref_entry(data, si["order"], position=4, depth=None, header_prefix=hpfx)
            elif always_on:
                entry = _make_ref_entry(data, 100, position=0, depth=4, header_prefix=hpfx)
            else:
                entry = _make_ref_entry(data, 100, position=1, depth=4, header_prefix=hpfx)

            entries.append(entry)

    return entries


def load_story_entries():
    """加载 docs2/story/{幕次目录}/*.TXT 生成第 1~77 章条目。
    正文仅含章节大标题 + 情境推进正文，触发键为 ['当前主线章节：第N章', '下一章：第N章']，
    避免聊天正文或思维链中偶发提及「第N章」导致误触发或多章并存。
    """
    raw_items = []
    for act_dir in sorted(os.listdir(STORY2_DIR)):
        act_path = os.path.join(STORY2_DIR, act_dir)
        if not os.path.isdir(act_path):
            continue
        for fp in glob.glob(os.path.join(act_path, "*.TXT")):
            data = _parse_story_txt(fp)
            eid = data.get("ID", "").strip()
            if not eid or not eid.isdigit():
                continue
            chap_n = int(eid)
            title = data.get("名称", "").strip()
            body = data.get("故事大纲", "").strip()
            ch_label = f"第{chap_n}章"
            content = f"<章节剧情>\n# {ch_label} {title}\n\n{body}\n</章节剧情>"
            raw_items.append((chap_n, ch_label, title, content))

    raw_items.sort(key=lambda x: x[0])

    entries = []
    for chap_n, ch_label, title, content in raw_items:
        entries.append(make_entry(
            uid=None,
            keys=[f"当前主线章节：{ch_label}", f"下一章：{ch_label}"],
            comment=f"{ch_label} {title}",
            order=600,
            content=content,
            constant=False,
            selective=True,
            position=4,
            depth=2,
            excludeRecursion=False,
            preventRecursion=False,
        ))
    return entries


def validate_entries(entries):
    errors = []
    seen_uids = set()
    required_fields = [
        "uid", "key", "keysecondary", "content", "comment", "constant",
        "selective", "order", "position", "depth", "group",
        "excludeRecursion", "preventRecursion",
    ]
    for e in entries:
        euid = e.get("uid")
        if euid in seen_uids:
            errors.append(f"uid {euid} 重复")
        seen_uids.add(euid)

        for field in required_fields:
            if field not in e:
                errors.append(f"uid {euid} ({e.get('comment')}) 缺少字段: {field}")

        if len(e.keys()) != 13:
            errors.append(f"uid {euid} ({e.get('comment')}) 字段数不为 13: {len(e.keys())}")

        content = e.get("content", "")
        if not content or not content.strip():
            errors.append(f"uid {euid} ({e.get('comment')}) content 为空")

        if not e.get("constant") and not e.get("key"):
            errors.append(f"uid {euid} ({e.get('comment')}) 非始终触发条目 key 为空")

    sorted_uids = sorted(seen_uids)
    expected = list(range(len(sorted_uids)))
    if sorted_uids != expected:
        errors.append("uid 序列不连续")
    return errors


def assemble_json(entries):
    entries_obj = OrderedDict()
    for e in entries:
        entries_obj[str(e["uid"])] = e

    return OrderedDict([
        ("entries", entries_obj),
        ("_meta", OrderedDict([
            ("version", VERSION_TAG),
            ("version_short", VERSION),
            ("spec", SPEC),
            ("spec_version", SPEC_VERSION),
            ("entry_count", len(entries)),
            ("uid_range", f"0-{len(entries) - 1}"),
            ("build_time", datetime.now().strftime("%Y-%m-%d %H:%M:%S")),
            ("authority_source", "docs2/子目录TXT文件 + scripts2/build_viridia.py (全TXT驱动)"),
            ("note", "JSON是派生产物，请勿手动编辑。修改请通过TXT文件+构建脚本完成。"),
        ])),
    ])


def backup_existing():
    if not os.path.exists(JSON_PATH):
        return None
    os.makedirs(BACKUP_DIR, exist_ok=True)
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    bp = os.path.join(BACKUP_DIR, f"old_{VERSION_TAG}_{ts}.json")
    shutil.copy2(JSON_PATH, bp)
    print(f"[backup] 已备份旧版 → backup/{os.path.basename(bp)}")
    return bp


def build(dry_run=False):
    print("=" * 60)
    print(f"  Viridia (Part 2) Worldbook Builder  [{VERSION_TAG}]")
    print("=" * 60)

    ref_entries = load_reference_entries()
    ref_const = sum(1 for e in ref_entries if e.get("constant"))
    print(f"[step 1] Reference 条目 (docs2/设定与系统TXT): {len(ref_entries)} 条 ({ref_const} 始终触发)")

    story_entries = load_story_entries()
    print(f"[step 2] Story 章节条目 (docs2/story/): {len(story_entries)} 章")

    all_entries = list(ref_entries) + list(story_entries)
    for i, e in enumerate(all_entries):
        e["uid"] = i
    print(f"[step 3] 合并后总计: {len(all_entries)} 条")

    errors = validate_entries(all_entries)
    if errors:
        print(f"\n[validation] 发现 {len(errors)} 个问题:")
        for err in errors:
            print(f"  - {err}")
        return False
    print(f"[step 4] 验证通过: {len(all_entries)} 条条目全部合法（13字段精简格式）")

    data = assemble_json(all_entries)
    json_str = json.dumps(data, ensure_ascii=False, indent=2)
    print(f"[step 5] JSON 组装完成: {len(json_str):,} 字符")

    if dry_run:
        print("\n[dry-run] 验证通过，未写入文件")
        return True

    os.makedirs(OUTPUT_DIR, exist_ok=True)
    backup_existing()
    with open(JSON_PATH, "w", encoding="utf-8", newline="\n") as f:
        f.write(json_str)
        f.write("\n")

    print(f"[step 6] 主输出文件: output/{os.path.basename(JSON_PATH)}")
    print("=" * 60)
    return True


def validate_existing():
    if not os.path.exists(JSON_PATH):
        print(f"[error] {JSON_PATH} 不存在")
        return False
    with open(JSON_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)
    raw = data.get("entries", {})
    if not isinstance(raw, dict):
        print("[error] entries 不是 Object 格式!")
        return False
    entries = list(raw.values())
    errors = validate_entries(entries)
    if errors:
        for err in errors:
            print(f"  - {err}")
        return False
    print(f"[OK] 验证通过: {len(entries)} 条条目全部合法 (Object 13字段)")
    return True


if __name__ == "__main__":
    if "--dry-run" in sys.argv:
        ok = build(dry_run=True)
    elif "--validate" in sys.argv:
        ok = validate_existing()
    else:
        ok = build(dry_run=False)
    sys.exit(0 if ok else 1)
