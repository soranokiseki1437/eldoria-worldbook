# -*- coding: utf-8 -*-
"""
pack_state_machine.py — 将 nsfw_play_pool.json 与 forest_danger_pool.json 同步嵌入 eldoria_state_machine.js
并打包生成酒馆助手可导入脚本 JSON (output/酒馆助手脚本-Eldoria_StateMachine_v1.9.0.json)

用法：
    python scripts/pack_state_machine.py
"""

import json
import os
import re

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
POOL_PATH = os.path.join(SCRIPT_DIR, "nsfw_play_pool.json")
DANGER_POOL_PATH = os.path.join(SCRIPT_DIR, "forest_danger_pool.json")
JS_PATH = os.path.join(SCRIPT_DIR, "eldoria_state_machine.js")
VERSION = "v1.9.0"
OUT_JSON_PATH = os.path.join(PROJECT_DIR, "output", f"酒馆助手脚本-Eldoria_StateMachine_{VERSION}.json")

START_MARKER = "// <<<ELDORIA_NSFW_POOL_START>>>"
END_MARKER = "// <<<ELDORIA_NSFW_POOL_END>>>"
DANGER_START_MARKER = "// <<<ELDORIA_DANGER_POOL_START>>>"
DANGER_END_MARKER = "// <<<ELDORIA_DANGER_POOL_END>>>"

SCRIPT_SHELL_TEMPLATE = {
    "type": "script",
    "enabled": True,
    "name": f"Eldoria_StateMachine_{VERSION}",
    "id": "0f84f0f1-34ba-4e37-9e16-54cbab048582",
    "content": "",
    "info": "",
    "button": {
        "enabled": True,
        "buttons": [
            {"name": "自由探索", "visible": True},
            {"name": "状态查询", "visible": True},
            {"name": "加载变量", "visible": True},
            {"name": "进入下一章", "visible": True},
        ],
    },
    "data": {
        "chapter": 59,
        "step": 0,
        "max_step": 0,
        "is_sandbox_chapter": False,
        "is_free_explore": False,
        "in_afterglow": False,
        "is_fina_alone": False,
        "free_explore_status": "关闭 (is_free_explore == false)",
        "fina_alone_status": "非独处 (is_fina_alone == false)",
        "eldoria_explore_mode": "auto",
        "next_chapter_anchor": "第60章",
        "intimacy_global_recent": [],
        "intimacy_ledger": "",
        "nsfw_play_hint": "",
        "forest_danger_hint": "",
    },
    "export_with": {
        "data": True,
        "button": True,
    },
}


def replace_block(js_code: str, start_marker: str, end_marker: str, const_name: str, data_obj: dict) -> str:
    pattern = re.compile(
        re.escape(start_marker) + r"[\s\S]*?" + re.escape(end_marker),
        re.MULTILINE,
    )
    if not pattern.search(js_code):
        raise RuntimeError(f"未在 eldoria_state_machine.js 中找到 {const_name} 占位标记")
    json_str = json.dumps(data_obj, ensure_ascii=False, indent=2)
    replacement = f"{start_marker}\nconst {const_name} = {json_str};\n{end_marker}"
    return pattern.sub(lambda _: replacement, js_code, count=1)


def main():
    with open(POOL_PATH, "r", encoding="utf-8") as f:
        pool = json.load(f)
    with open(DANGER_POOL_PATH, "r", encoding="utf-8") as f:
        danger_pool = json.load(f)

    with open(JS_PATH, "r", encoding="utf-8") as f:
        js_code = f.read()

    new_js_code = replace_block(js_code, START_MARKER, END_MARKER, "ELDORIA_NSFW_POOL", pool)
    new_js_code = replace_block(new_js_code, DANGER_START_MARKER, DANGER_END_MARKER, "ELDORIA_DANGER_POOL", danger_pool)

    with open(JS_PATH, "w", encoding="utf-8", newline="\n") as f:
        f.write(new_js_code)

    shell = json.loads(json.dumps(SCRIPT_SHELL_TEMPLATE, ensure_ascii=False))
    shell["name"] = f"Eldoria_StateMachine_{VERSION}"
    shell["content"] = new_js_code

    with open(OUT_JSON_PATH, "w", encoding="utf-8", newline="\n") as f:
        json.dump(shell, f, ensure_ascii=False, indent=2)

    print(f"[OK] 已同步写入 {os.path.basename(POOL_PATH)} (v{pool.get('version')}) 与 {os.path.basename(DANGER_POOL_PATH)} (v{danger_pool.get('version')})")
    print(f"[OK] 已打包输出: {OUT_JSON_PATH} ({len(new_js_code)} chars)")


if __name__ == "__main__":
    main()
