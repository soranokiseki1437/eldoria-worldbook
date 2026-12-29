# -*- coding: utf-8 -*-
"""
scripts3/build_luminas.py — 第三部（晨光大陆篇）世界书 JSON 构建脚本
====================================================================
权威数据源：docs3/ 子目录全部 TXT 文件（chapter/ magic/ world/ character/ location/ creature/ npc/ story/）
派生产物：output/Luminas_V*.json（本脚本自动生成，不可手动编辑）

用法：
    python scripts3/build_luminas.py              # 构建并写入 JSON
    python scripts3/build_luminas.py --dry-run    # 仅验证，不写入文件
"""

import glob
import json
import os
import re
import sys
from collections import OrderedDict

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
OUTPUT_DIR = os.path.join(PROJECT_DIR, "output")
DOCS3_DIR = os.path.join(PROJECT_DIR, "docs3")
STORY3_DIR = os.path.join(DOCS3_DIR, "story")

VERSION = "V1.0.0"
VERSION_TAG = f"Luminas_{VERSION}"
JSON_PATH = os.path.join(OUTPUT_DIR, f"{VERSION_TAG}.json")


def make_entry(uid, keys, comment, content, order,
               constant=False, keysecondary=None, selective=True,
               position=1, group="", depth=4,
               excludeRecursion=True, preventRecursion=True):
    """标准 13 字段世界书条目，严格禁止冗余膨胀字段。"""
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


def _parse_story3_txt(filepath):
    """解析第三部客观箱庭单章 TXT：提取 ID、名称、起始时间、截止时间及三段式正文。"""
    with open(filepath, "r", encoding="utf-8") as f:
        lines = f.readlines()

    data = {}
    in_body = False
    body_lines = []
    meta_keys = {"ID", "名称", "起始时间", "截止时间"}

    for line in lines:
        stripped = line.strip()
        if not in_body:
            if not stripped:
                continue
            if stripped.startswith("【") or stripped.startswith("故事大纲:") or stripped.startswith("故事大纲："):
                in_body = True
                if stripped.startswith("故事大纲:") or stripped.startswith("故事大纲："):
                    rest = stripped.split(":", 1)[1] if ":" in stripped else stripped.split("：", 1)[1]
                    if rest.strip():
                        body_lines.append(rest.strip())
                else:
                    body_lines.append(line.rstrip("\n"))
                continue
            m = re.match(r"^([^：:\s][^：:]*?)[：:]\s*(.*)", line)
            if m and m.group(1).strip() in meta_keys:
                data[m.group(1).strip()] = m.group(2).strip()
                continue
            in_body = True
            body_lines.append(line.rstrip("\n"))
        else:
            body_lines.append(line.rstrip("\n"))

    data["正文"] = "\n".join(body_lines).strip()
    return data


def _make_ref_entry(data, order_start, uid=None, position=1, depth=None, header_prefix=None):
    name = data.get("名称", "Unknown")
    keywords_str = data.get("触发关键词", "")
    always_on = data.get("始终触发", "否").strip() == "是"
    if depth is None:
        depth = int(data.get("注入深度", "4" if always_on else "3"))
    if "顺序" in data and str(data["顺序"]).strip().isdigit():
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
    elif always_on:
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
    """加载 docs3/ 下所有系统词条与独立实体卡（严格物理隔离于 docs/ 与 docs2/）。"""
    entries = []

    SYSTEM_INSTRUCTIONS = {
        "章节引信与状态锚点": {"order": 1000},
        "章节追踪指令": {"order": 999},
        "游戏状态界面": {"order": 998},
        "世界时间并行和隐奸": {"order": 997},
        "背德与越界心理": {"order": 200},
        "写作与视角指令": {"order": 100},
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
        dir_path = os.path.join(DOCS3_DIR, subdir_name)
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
                entry = _make_ref_entry(data, 100, position=0, depth=None, header_prefix=hpfx)
            else:
                # 严格尊重每张卡片自身的 注入深度（默认 3），不再硬编码覆盖
                entry = _make_ref_entry(data, 100, position=1, depth=None, header_prefix=hpfx)

            entries.append(entry)

    return entries


def load_story_entries():
    """加载 docs3/story/ 下所有单章 TXT（支持根目录或分幕子目录）。"""
    if not os.path.isdir(STORY3_DIR):
        return []

    raw_items = []
    txt_paths = glob.glob(os.path.join(STORY3_DIR, "*.TXT")) + glob.glob(os.path.join(STORY3_DIR, "*", "*.TXT"))
    for fp in sorted(set(txt_paths)):
        if os.path.basename(fp).startswith("_"):
            continue
        data = _parse_story3_txt(fp)
        eid = data.get("ID", "").strip()
        if not eid or not eid.isdigit():
            continue
        chap_n = int(eid)
        title = data.get("名称", "").strip()
        start_t = data.get("起始时间", "").strip()
        dead_t = data.get("截止时间", "无").strip() or "无"
        body = data.get("正文", "").strip()
        ch_label = f"第{chap_n}章"
        meta_line = f"起始时间：{start_t} ｜ 截止时间：{dead_t}\n\n" if start_t else ""
        content = f"<章节剧情>\n# {ch_label} {title}\n\n{meta_line}{body}\n</章节剧情>"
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
            excludeRecursion=True,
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
                errors.append(f"条目 '{e.get('comment')}' 缺失标准字段 {field}")
        if len(e) != 13:
            errors.append(f"条目 '{e.get('comment')}' 字段数异常: {len(e)} != 13")
        if not e.get("constant") and not e.get("key"):
            errors.append(f"非常驻条目 '{e.get('comment')}' 的触发 key 为空")
    return errors


def build_worldbook(dry_run=False):
    ref_entries = load_reference_entries()
    story_entries = load_story_entries()
    all_entries = ref_entries + story_entries

    entries_obj = OrderedDict()
    for idx, entry in enumerate(all_entries):
        entry["uid"] = idx
        entries_obj[str(idx)] = entry

    errors = validate_entries(all_entries)
    if errors:
        print("[FAILED] 构建校验失败：")
        for err in errors:
            print(f"  - {err}")
        return 1

    payload = OrderedDict([("entries", entries_obj)])

    if dry_run:
        print(f"[DRY-RUN OK] 共构建 {len(all_entries)} 条世界书词条（实体/系统卡 {len(ref_entries)} 条，单章 {len(story_entries)} 条），13字段与Object结构 100% 合规。")
        return 0

    os.makedirs(OUTPUT_DIR, exist_ok=True)
    with open(JSON_PATH, "w", encoding="utf-8", newline="\n") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
        f.write("\n")

    print(f"[OK] 已生成第三部世界书: {JSON_PATH}（共 {len(all_entries)} 条词条）")
    return 0


if __name__ == "__main__":
    dry = "--dry-run" in sys.argv
    sys.exit(build_worldbook(dry_run=dry))
