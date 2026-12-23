# -*- coding: utf-8 -*-
"""
pack_viridia_state_machine.py — 将 docs2/story/_chapter_timeline.json 与 scripts/nsfw_play_pool.json
同步嵌入 scripts2/viridia_state_machine.js，并打包为酒馆助手可导入 JSON：
output/酒馆助手脚本-Viridia_StateMachine_v1.0.0.json

用法：
    python scripts2/pack_viridia_state_machine.py
"""

import json
import os
import re

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)

TIMELINE_PATH = os.path.join(PROJECT_DIR, "docs2", "story", "_chapter_timeline.json")
POOL_PATH = os.path.join(PROJECT_DIR, "scripts", "nsfw_play_pool.json")
JS_PATH = os.path.join(SCRIPT_DIR, "viridia_state_machine.js")
VERSION = "v1.0.0"
OUT_JSON_PATH = os.path.join(PROJECT_DIR, "output", f"酒馆助手脚本-Viridia_StateMachine_{VERSION}.json")

SCRIPT_UUID = "9c4e7a21-6b18-4f53-a8d2-7e3104c5b829"

TL_START = "// <<<VIRIDIA_TIMELINE_START>>>"
TL_END = "// <<<VIRIDIA_TIMELINE_END>>>"
POOL_START = "// <<<VIRIDIA_NSFW_POOL_START>>>"
POOL_END = "// <<<VIRIDIA_NSFW_POOL_END>>>"


def replace_block(src: str, start_marker: str, end_marker: str, body: str) -> str:
    pattern = re.compile(re.escape(start_marker) + r"[\s\S]*?" + re.escape(end_marker), re.MULTILINE)
    if not pattern.search(src):
        raise RuntimeError(f"未在脚本中找到占位标记: {start_marker}")
    replacement = f"{start_marker}\n{body}\n{end_marker}"
    return pattern.sub(lambda _: replacement, src, count=1)


def main():
    with open(TIMELINE_PATH, "r", encoding="utf-8") as f:
        timeline = json.load(f)

    with open(POOL_PATH, "r", encoding="utf-8") as f:
        raw_pool = json.load(f)

    # 第二部仅需玩法池与洗牌规则，剥离第一部专属 partner_profiles
    pool = {
        "version": raw_pool.get("version", "5.3.0"),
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

    js_code = replace_block(js_code, TL_START, TL_END, f"const VIRIDIA_TIMELINE = {tl_str};")
    js_code = replace_block(js_code, POOL_START, POOL_END, f"const VIRIDIA_NSFW_POOL = {pool_str};")

    with open(JS_PATH, "w", encoding="utf-8", newline="\n") as f:
        f.write(js_code)

    shell = {
        "type": "script",
        "enabled": True,
        "name": f"Viridia_StateMachine_{VERSION}",
        "id": SCRIPT_UUID,
        "content": js_code,
        "info": "维里迪亚王国篇圣光历 12×30 时间驱动状态机：末剧情点首时间自动解锁下一章预告（两章并存）、越过本章结束时间自动单步切章、三态自由探索阀门、菲娜允许/不允许插入时间枚举锁、全局近期8次冷却随机玩法洗牌池、重生成/划卡/删楼精准回退。",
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
            "current_time_iso": "3476-05-12 14:30",
            "current_time": "圣光历3476年 5月12日 14:30",
            "is_free_explore": False,
            "free_explore_status": "关闭 (is_free_explore == false)",
            "is_fina_alone": False,
            "fina_alone_status": "非独处 (is_fina_alone == false)",
            "eldoria_explore_mode": "auto",
            "next_chapter_anchor": "未解锁",
            "intimacy_global_recent": [],
            "intimacy_ledger": "【菲娜插入许可】（其他女生自主判断是否愿意插入）\n- 菲娜允许插入：凯尔、乔治、雷恩、艾德里安、多尔金、哈根\n- 菲娜不允许插入：罗恩、科林、莫尔茨、卢卡斯、朱利安（及未列名男性）",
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

    print(f"[OK] 已嵌入 {timeline['total_chapters']} 章圣光历时间表 + v{pool['version']} NSFW 玩法池 -> scripts2/viridia_state_machine.js")
    print(f"[OK] 已打包酒馆助手脚本: output/{os.path.basename(OUT_JSON_PATH)} ({len(js_code):,} chars)")


if __name__ == "__main__":
    main()
