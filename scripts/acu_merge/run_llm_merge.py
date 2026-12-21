#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
run_llm_merge.py — 批量打包调用 shujuku 已配置的轻量 API 合并纪要组（支持断点续跑）。

安全承诺：
- 仅在内存中读取 settings.json 中指定的 apiPreset（默认 gg），绝不打印或保存任何 API Key。
- 每次请求打包多个同日合并组（默认 6 组/次），大幅节省系统提示词开销与时间。
- 每完成 1 批立即写入 merge_results.json，可随时中断重跑。
"""

import argparse
import concurrent.futures
import json
import os
import re
import threading
import time
import urllib.error
import urllib.request

ST_DIR = r"D:\Siegfried\SillyTavern\data\default-user"
SETTINGS_PATH = os.path.join(ST_DIR, "settings.json")
HERE = os.path.dirname(os.path.abspath(__file__))
PLAN_PATH = os.path.join(HERE, "merge_plan.json")
RESULTS_PATH = os.path.join(HERE, "merge_results.json")
SKIPPED_PATH = os.path.join(HERE, "merge_skipped.json")

REFUSAL_MARKERS = (
    "我无法处理",
    "我不能生成",
    "我无法满足",
    "无法协助",
    "不能协助",
    "未成年人",
    "孩童化",
    "露骨的色情",
    "安全政策",
    "内容政策",
    "I cannot fulfill",
    "I can't fulfill",
    "I cannot process",
)


def is_refusal(text: str) -> bool:
    t = str(text or "")
    return any(m in t for m in REFUSAL_MARKERS)

SYSTEM_PROMPT = """你是一个极其严谨的长篇奇幻RPG剧情档案整理助手。
你的任务是把多条发生在同一天内的连续剧情纪要，合并精简为 1 条高密度的中文纪要记录。

铁律：
1. 100% 忠实于输入的事实、人物、时间、地点、道具、线索和关系变化，严禁编造、严禁改写事实、严禁遗漏关键转折或重要伏笔（包括亲密关系进展、关键承诺、新发现线索、伤势/状态变化、阵营/任务推进）。
2. 每组必须输出三个字段：
   - overview：一句话概括本组全部核心事件（30~55字，不要含竖线 | 和换行符）。
   - summary：连贯紧凑的第三方纪要叙述，保留时间推进和关键因果（不要含竖线 | 和换行符）。参考长度：2条组约160~260字，3条组约240~340字，4条组约300~420字，5条组约360~500字。
   - dialogue：从输入重要对话中精选2~4句最有辨识度、最能代表关系或转折的原话（每句格式：角色：原话，句子之间用 \\n 分隔，不要含竖线 |）。
3. 严禁输出任何多余说明、思考过程或 markdown 代码块围栏。只输出一个合法的 JSON 数组，数组每个元素格式严格为：
{"group_id": "G001", "overview": "...", "summary": "...", "dialogue": "..."}
输入里有多少个 group_id，输出数组就必须精确返回同样数量的对应元素。"""


def load_api_config(preset_name: str):
    with open(SETTINGS_PATH, "r", encoding="utf-8") as f:
        s = json.load(f)
    raw = s["extension_settings"]["__userscripts"]["shujuku_v120__userscript_settings_v1"]
    d = json.loads(raw) if isinstance(raw, str) else raw
    cfg_raw = d["shujuku_v120_profile_v1____default____settings"]
    cfg = json.loads(cfg_raw) if isinstance(cfg_raw, str) else cfg_raw

    for p in cfg.get("apiPresets", []):
        if p.get("name") == preset_name:
            ac = p.get("apiConfig", {})
            return ac["url"].rstrip("/"), ac["apiKey"], ac["model"]
    raise RuntimeError(f"找不到 shujuku API 预设: {preset_name}")


def call_chat_api(base_url, api_key, model, user_prompt, timeout=180):
    endpoint = base_url if base_url.endswith("/chat/completions") else (
        base_url + "/chat/completions" if base_url.endswith("/v1") else base_url + "/v1/chat/completions"
    )
    payload = {
        "model": model,
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt},
        ],
        "temperature": 0.3,
        "max_tokens": 16000,
        "stream": False,
    }
    data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        endpoint,
        data=data,
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
            "User-Agent": "Mozilla/5.0",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw_text = resp.read().decode("utf-8", errors="replace")
    obj = json.loads(raw_text)
    if "choices" in obj and obj["choices"]:
        content = obj["choices"][0]["message"]["content"]
        return content, obj.get("usage", {})
    raise RuntimeError(f"响应格式异常: {raw_text[:300]}")


def extract_json_array(text: str):
    t = text.strip()
    # Strip markdown code fences if present
    t = re.sub(r"^```(?:json)?\s*", "", t, flags=re.I)
    t = re.sub(r"\s*```$", "", t)
    # Strip potential <think>...</think>
    t = re.sub(r"<think>[\s\S]*?</think>", "", t, flags=re.I).strip()
    try:
        val = json.loads(t)
        if isinstance(val, list):
            return val
    except Exception:
        pass
    s = t.find("[")
    e = t.rfind("]")
    if s != -1 and e != -1 and e > s:
        val = json.loads(t[s : e + 1])
        if isinstance(val, list):
            return val
    raise ValueError(f"无法解析 JSON 数组，前200字: {t[:200]}")


def build_batch_prompt(batch_groups):
    parts = [f"请合并以下 {len(batch_groups)} 组同日纪要，并严格以 JSON 数组返回 {len(batch_groups)} 个对象：\n"]
    for g in batch_groups:
        parts.append(f"=== {g['group_id']} | 日期: {g['day']} | 合并跨度: {g['merged_span']} | 共 {g['source_count']} 条 ===")
        for r in g["rows"]:
            parts.append(
                f"[{r['code']}] {r['span']}\n"
                f"概览：{r['overview']}\n"
                f"纪要：{r['summary']}\n"
                f"重要对话：{r['dialogue'].replace(chr(10), ' / ')}"
            )
        parts.append("")
    return "\n".join(parts)


def sanitize_field(val: str, allow_newline: bool = False):
    s = str(val or "").strip().replace("|", "｜")
    if not allow_newline:
        s = re.sub(r"\s*\r?\n\s*", " ", s)
    else:
        s = re.sub(r"\r\n|\r", "\n", s)
        s = "\n".join(line.strip() for line in s.split("\n") if line.strip())
    return s


def process_batch(batch_idx, total_batches, batch_groups, api_info, max_retries=2):
    base_url, api_key, model = api_info
    expected_ids = [g["group_id"] for g in batch_groups]
    prompt = build_batch_prompt(batch_groups)
    last_err = None

    for attempt in range(max_retries + 1):
        t0 = time.time()
        try:
            content, usage = call_chat_api(base_url, api_key, model, prompt)
            if is_refusal(content):
                return batch_idx, None, usage, time.time() - t0, f"REFUSED: {content.strip()[:160]}"
            arr = extract_json_array(content)
            by_id = {}
            for item in arr:
                gid = str(item.get("group_id", "")).strip()
                ov = sanitize_field(item.get("overview", ""), allow_newline=False)
                sm = sanitize_field(item.get("summary", ""), allow_newline=False)
                dl = sanitize_field(item.get("dialogue", ""), allow_newline=True)
                if gid in expected_ids and ov and sm:
                    by_id[gid] = {
                        "group_id": gid,
                        "overview": ov,
                        "summary": sm,
                        "dialogue": dl,
                    }
            missing = [gid for gid in expected_ids if gid not in by_id]
            if missing:
                raise ValueError(f"缺少分组: {missing}")
            elapsed = time.time() - t0
            return batch_idx, by_id, usage, elapsed, None
        except Exception as e:
            last_err = str(e)
            if is_refusal(last_err):
                return batch_idx, None, {}, time.time() - t0, f"REFUSED: {last_err[:160]}"
            if attempt < max_retries:
                time.sleep(3 * (attempt + 1))

    return batch_idx, None, {}, 0.0, last_err


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--preset", default="gg", help="shujuku API preset name")
    parser.add_argument("--model", default="", help="override model name if needed")
    parser.add_argument("--batch-size", type=int, default=6, help="groups per LLM request")
    parser.add_argument("--concurrency", type=int, default=1, help="concurrent requests")
    parser.add_argument("--delay", type=float, default=2.0, help="seconds to sleep between serial batches")
    parser.add_argument("--limit-batches", type=int, default=0, help="0 = run all remaining batches")
    args = parser.parse_args()

    with open(PLAN_PATH, "r", encoding="utf-8") as f:
        plan = json.load(f)

    if os.path.exists(RESULTS_PATH):
        with open(RESULTS_PATH, "r", encoding="utf-8") as f:
            results = json.load(f)
    else:
        results = {}

    if os.path.exists(SKIPPED_PATH):
        with open(SKIPPED_PATH, "r", encoding="utf-8") as f:
            skipped = json.load(f)
    else:
        skipped = {}

    pending = [
        g for g in plan["groups_to_merge"]
        if g["group_id"] not in results and g["group_id"] not in skipped
    ]
    if not pending:
        print("所有分组均已处理完成（合并或跳过）。")
        return

    batches = [pending[i : i + args.batch_size] for i in range(0, len(pending), args.batch_size)]
    if args.limit_batches > 0:
        batches = batches[: args.limit_batches]

    base_url, api_key, model = load_api_config(args.preset)
    if args.model:
        model = args.model
    print(f"API preset={args.preset} | model={model} | done={len(results)} | skipped={len(skipped)} | pending_groups={len(pending)} | running_batches={len(batches)} | batch_size={args.batch_size} | concurrency={args.concurrency} | delay={args.delay}s", flush=True)

    lock = threading.Lock()
    done_batches = 0
    failed_batches = []
    skipped_batches = []
    t_start = time.time()

    def record_skipped(batch_groups, reason):
        for g in batch_groups:
            skipped[g["group_id"]] = {
                "group_id": g["group_id"],
                "day": g["day"],
                "source_codes": g["source_codes"],
                "reason": reason,
            }
        tmp = SKIPPED_PATH + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(skipped, f, ensure_ascii=False, indent=2)
        os.replace(tmp, SKIPPED_PATH)

    if args.concurrency <= 1:
        for idx, b in enumerate(batches):
            b_idx, by_id, usage, elapsed, err = process_batch(idx + 1, len(batches), b, (base_url, api_key, model))
            if err and err.startswith("REFUSED:"):
                skipped_batches.append((b_idx, [g["group_id"] for g in b]))
                record_skipped(b, err)
                print(f"  [SKIP] batch {b_idx}/{len(batches)} ({[g['group_id'] for g in b]}) {elapsed:.1f}s -> 上游拒答，原样保留 | total_done={len(results)} total_skip={len(skipped)}", flush=True)
            elif err:
                failed_batches.append((b_idx, err))
                print(f"  [FAIL] batch {b_idx}/{len(batches)}: {err}", flush=True)
            else:
                results.update(by_id)
                tmp = RESULTS_PATH + ".tmp"
                with open(tmp, "w", encoding="utf-8") as f:
                    json.dump(results, f, ensure_ascii=False, indent=2)
                os.replace(tmp, RESULTS_PATH)
                tk = f"in={usage.get('prompt_tokens','?')} out={usage.get('completion_tokens','?')}"
                print(f"  [OK]   batch {b_idx}/{len(batches)} (+{len(by_id)} groups, total_done={len(results)} total_skip={len(skipped)}/{len(plan['groups_to_merge'])}) {elapsed:.1f}s | {tk}", flush=True)
            if args.delay > 0 and idx + 1 < len(batches):
                time.sleep(args.delay)
    else:
        with concurrent.futures.ThreadPoolExecutor(max_workers=args.concurrency) as ex:
            futs = [
                ex.submit(process_batch, idx + 1, len(batches), b, (base_url, api_key, model))
                for idx, b in enumerate(batches)
            ]
            for fut in concurrent.futures.as_completed(futs):
                b_idx, by_id, usage, elapsed, err = fut.result()
                b = batches[b_idx - 1]
                with lock:
                    done_batches += 1
                    if err and err.startswith("REFUSED:"):
                        skipped_batches.append((b_idx, [g["group_id"] for g in b]))
                        record_skipped(b, err)
                        print(f"  [SKIP] batch {b_idx}/{len(batches)} ({[g['group_id'] for g in b]}) {elapsed:.1f}s -> 上游拒答，原样保留", flush=True)
                    elif err:
                        failed_batches.append((b_idx, err))
                        print(f"  [FAIL] batch {b_idx}/{len(batches)}: {err}", flush=True)
                    else:
                        results.update(by_id)
                        tmp = RESULTS_PATH + ".tmp"
                        with open(tmp, "w", encoding="utf-8") as f:
                            json.dump(results, f, ensure_ascii=False, indent=2)
                        os.replace(tmp, RESULTS_PATH)
                        tk = f"in={usage.get('prompt_tokens','?')} out={usage.get('completion_tokens','?')}"
                        print(f"  [OK]   batch {b_idx}/{len(batches)} (+{len(by_id)} groups, total_done={len(results)} total_skip={len(skipped)}/{len(plan['groups_to_merge'])}) {elapsed:.1f}s | {tk}", flush=True)

    total_time = time.time() - t_start
    print("=" * 60)
    print(f"本次运行结束: 耗时 {total_time:.1f}s | 已合并 {len(results)} | 拒答跳过 {len(skipped)} | 失败批次 {len(failed_batches)} | 总组数 {len(plan['groups_to_merge'])}")
    print("=" * 60)


if __name__ == "__main__":
    main()
