# -*- coding: utf-8 -*-
"""
pack_state_machine.py — 将 nsfw_play_pool.json 同步嵌入 eldoria_state_machine.js
并打包生成酒馆助手可导入脚本 JSON (output/酒馆助手脚本-Eldoria_StateMachine_v1.7.1.json)

用法：
    python scripts/pack_state_machine.py
"""

import json
import os
import re

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
POOL_PATH = os.path.join(SCRIPT_DIR, "nsfw_play_pool.json")
JS_PATH = os.path.join(SCRIPT_DIR, "eldoria_state_machine.js")
TEMPLATE_JSON_PATH = os.path.join(PROJECT_DIR, "output", "酒馆助手脚本-Eldoria_StateMachine_v1.6.2.json")
VERSION = "v1.7.1"
OUT_JSON_PATH = os.path.join(PROJECT_DIR, "output", f"酒馆助手脚本-Eldoria_StateMachine_{VERSION}.json")

START_MARKER = "// <<<ELDORIA_NSFW_POOL_START>>>"
END_MARKER = "// <<<ELDORIA_NSFW_POOL_END>>>"


def main():
    with open(POOL_PATH, "r", encoding="utf-8") as f:
        pool = json.load(f)

    # 1. 将最新池子同步嵌入 eldoria_state_machine.js
    with open(JS_PATH, "r", encoding="utf-8") as f:
        js_code = f.read()

    pattern = re.compile(
        re.escape(START_MARKER) + r"[\s\S]*?" + re.escape(END_MARKER),
        re.MULTILINE,
    )
    if not pattern.search(js_code):
        raise RuntimeError("未在 eldoria_state_machine.js 中找到 ELDORIA_NSFW_POOL 占位标记")

    pool_json_str = json.dumps(pool, ensure_ascii=False, indent=2)
    replacement = f"{START_MARKER}\nconst ELDORIA_NSFW_POOL = {pool_json_str};\n{END_MARKER}"
    new_js_code = pattern.sub(lambda _: replacement, js_code, count=1)

    with open(JS_PATH, "w", encoding="utf-8", newline="\n") as f:
        f.write(new_js_code)

    # 2. 基于原版 JSON 壳打包 v1.7.0 酒馆助手脚本 JSON
    with open(TEMPLATE_JSON_PATH, "r", encoding="utf-8") as f:
        shell = json.load(f)

    shell["name"] = f"Eldoria_StateMachine_{VERSION}"
    shell["content"] = new_js_code
    shell.setdefault("data", {})
    init_chapter = int(shell["data"].get("chapter", 1) or 1)
    shell["data"].pop("intimacy_recent_map", None)
    shell["data"]["next_chapter_anchor"] = f"第{init_chapter + 1}章"
    shell["data"]["intimacy_global_recent"] = []
    shell["data"]["intimacy_ledger"] = ""
    shell["data"]["nsfw_play_hint"] = ""

    with open(OUT_JSON_PATH, "w", encoding="utf-8", newline="\n") as f:
        json.dump(shell, f, ensure_ascii=False, indent=2)

    print(f"[OK] 已将 {os.path.basename(POOL_PATH)} (v{pool.get('version')}) 同步写入 {os.path.basename(JS_PATH)}")
    print(f"[OK] 已打包输出: {OUT_JSON_PATH} ({len(new_js_code)} chars)")


if __name__ == "__main__":
    main()
