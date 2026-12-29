# -*- coding: utf-8 -*-
"""
scripts3/pack_luminas_state_machine.py — 将 docs3/story/_chapter_timeline.json 与 scripts/nsfw_play_pool.json
同步嵌入 scripts3/luminas_state_machine.js，并打包为酒馆助手可导入 JSON：
output/酒馆助手脚本-Luminas_StateMachine_v1.0.0.json

用法：
    python scripts3/pack_luminas_state_machine.py
"""

import json
import os
import re
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
sys.path.insert(0, SCRIPT_DIR)

import luminas_config as config

POOL_PATH = os.path.join(PROJECT_DIR, "scripts", "nsfw_play_pool.json")
JS_PATH = os.path.join(SCRIPT_DIR, "luminas_state_machine.js")
VERSION = "v1.0.0"
OUT_JSON_PATH = os.path.join(PROJECT_DIR, "output", f"酒馆助手脚本-Luminas_StateMachine_{VERSION}.json")

SCRIPT_UUID = "3b8f6d14-92a7-4c31-b5e0-8a19d74f2c63"

TL_START = "// <<<LUMINAS_TIMELINE_START>>>"
TL_END = "// <<<LUMINAS_TIMELINE_END>>>"
POOL_START = "// <<<LUMINAS_NSFW_POOL_START>>>"
POOL_END = "// <<<LUMINAS_NSFW_POOL_END>>>"


def replace_block(src: str, start_marker: str, end_marker: str, body: str) -> str:
    pattern = re.compile(re.escape(start_marker) + r"[\s\S]*?" + re.escape(end_marker), re.MULTILINE)
    if not pattern.search(src):
        raise RuntimeError(f"未在脚本中找到占位标记: {start_marker}")
    replacement = f"{start_marker}\n{body}\n{end_marker}"
    return pattern.sub(lambda _: replacement, src, count=1)


def main():
    timeline = config.export_timeline_json()

    with open(POOL_PATH, "r", encoding="utf-8") as f:
        raw_pool = json.load(f)

    pool = {
        "version": raw_pool.get("version", "6.0.0"),
        "description": raw_pool.get("description", ""),
        "shuffle_rules": raw_pool.get("shuffle_rules", {}),
        "tier2_non_penetrative": raw_pool.get("tier2_non_penetrative", []),
        "tier3_penetrative": raw_pool.get("tier3_penetrative", []),
        "multi_overlay": raw_pool.get("multi_overlay", []),
    }

    with open(JS_PATH, "r", encoding="utf-8") as f:
        js_code = f.read()

    tl_str = json.dumps(timeline, ensure_ascii=False, indent=2)
    pool_str = json.dumps(pool, ensure_ascii=False, indent=2)

    js_code = replace_block(js_code, TL_START, TL_END, f"const LUMINAS_TIMELINE = {tl_str};")
    js_code = replace_block(js_code, POOL_START, POOL_END, f"const LUMINAS_NSFW_POOL = {pool_str};")

    with open(JS_PATH, "w", encoding="utf-8", newline="\n") as f:
        f.write(js_code)

    shell = {
        "type": "script",
        "enabled": True,
        "name": f"Luminas_StateMachine_{VERSION}",
        "id": SCRIPT_UUID,
        "content": js_code,
        "info": "第三部（晨光大陆篇）圣光历 12×30 双轨切章状态机：chapter_done 提前达成切章 + deadline_time 超时兜底两步防锁切章、三态自由探索阀门、菲娜允许/不允许插入时间枚举锁、全历史双层正交期望比调权随机玩法池、重生成/划卡/删楼精准回退。",
        "button": {
            "enabled": True,
            "buttons": [
                {"name": "🤖 AI主导·主线", "visible": True},
                {"name": "状态查询", "visible": True},
                {"name": "加载变量", "visible": True},
                {"name": "进入下一章", "visible": True},
            ],
        },
        "data": {
            "chapter": 1,
            "current_time_iso": "3478-02-27 08:30",
            "current_time": "圣光历3478年 2月27日 08:30",
            "chapter_done": False,
            "chapter_done_status": "进行中 (chapter_done == false ｜ 本章无截止时间)",
            "deadline_pending": False,
            "is_free_explore": False,
            "free_explore_status": "关闭 (is_free_explore == false)",
            "is_fina_alone": False,
            "fina_alone_status": "非独处 (is_fina_alone == false)",
            "eldoria_explore_mode": "auto",
            "next_chapter_anchor": "未解锁",
            "intimacy_ledger": "【菲娜插入许可】（其他女生自主判断是否愿意插入）\n- 菲娜允许插入：凯尔、乔治、雷恩、艾德里安、多尔金、哈根、罗恩、科林、莫尔茨、卢卡斯、朱利安\n- 菲娜不允许插入：巴斯蒂安、奥古斯特、拉希德、提奥（及未列名男性）",
            "nsfw_play_hint": "",
        },
        "export_with": {
            "data": True,
            "button": True,
        },
    }

    os.makedirs(os.path.dirname(OUT_JSON_PATH), exist_ok=True)
    with open(OUT_JSON_PATH, "w", encoding="utf-8", newline="\n") as f:
        json.dump(shell, f, ensure_ascii=False, indent=2)
        f.write("\n")

    print(f"[OK] 已嵌入 {timeline['total_chapters']} 章双轨圣光历时间表 + v{pool['version']} NSFW 玩法池 -> scripts3/luminas_state_machine.js")
    print(f"[OK] 已打包酒馆助手脚本: output/{os.path.basename(OUT_JSON_PATH)} ({len(js_code):,} chars)")


if __name__ == "__main__":
    main()
