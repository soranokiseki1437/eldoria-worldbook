#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
scripts2/fix_part2_via_api.py — 第二部（维里迪亚王国篇）酒馆 Custom API 串行精准精修执行器

核心保障：
1. 0 消耗 Antigravity 子 Agent 额度，运行期从本机 SillyTavern settings.json / secrets.json 内存读取 API 配置（绝不打印密钥）。
2. 用户主动设计绝对保护锁（写盘前代码级硬校验，一字不减）：
   - 选项分支 / 默认剧情 / 默认黎恩 / 如果黎恩 / 如果没人
   - 午后留白 / 傍晚留白 / 深夜留白 / 清晨留白
   - （！） / ♡ / 3P / ♪~
3. 防扩写、防截断、结构完整性与 sync_stages_to_story.py 时间戳合法性硬校验。
4. 严格串行冷却（--delay，默认 4 秒），断点续跑（--state-file），支持按章过滤（--ch-min / --ch-max / --only）。
"""

import os
import sys
import re
import json
import time
import shutil
import tempfile
import argparse

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
sys.path.insert(0, os.path.join(PROJECT_DIR, "scripts"))
sys.path.insert(0, SCRIPT_DIR)

import polish_part1_via_api as p1api
import sync_stages_to_story as sss
import scan_viridia_diseases as svd
import scan_character_ooc as sco


USER_PROTECTED_TOKENS = [
    "选项分支",
    "默认剧情",
    "默认黎恩",
    "如果黎恩",
    "如果没人",
    "午后留白",
    "傍晚留白",
    "深夜留白",
    "清晨留白",
    "体贴留白",
    "（！）",
    "♡",
    "3P",
    "♪~",
]

AWKWARD_ZHIJIE_RE = re.compile(r"直接(?:踩|贴|握|摸|探|揉|蹭|挺|插|顶|按|压|坐|含|舔|射|解|拉|褪|掀|拨|滑|夹)")


FIX_SYSTEM_PROMPT = """你是第二部《维里迪亚王国篇》精准外科精修主编。请严格对照【核准修改清单】，对给出的 Markdown 原文执行**最小原位精确精修**，直接输出修改后的**完整文件全文**（禁止输出任何解释、说明、总结或外层 ```markdown 围栏）。

### 一、最高优先级铁律（违者代码直接拒收！）
1. **100% 绝对保护作者主动设计（一字不得删改！）**：
   - 原文所有游戏交互分支标签（`选项分支`、`默认剧情`、`默认黎恩`、`如果黎恩`、`如果没人` 等括号段落）必须**原封不动保留**！
   - 原文所有留白标题与留白行（`午后留白`、`傍晚留白`、`深夜留白`、`清晨留白` 及 `……`）必须**原封不动保留**！
   - 原文所有二次元趣味符号与标记（`（！）`、`♡`、`3P`、`♪~`）必须**原封不动保留**！
2. **只做最小原位精确修改，严禁多余改写、扩写与“欲盖弥彰式”添字**：
   - 仅修改【核准修改清单】指出的真实问题，其余完好句子、台词、心理动因、感官细节与场景推进一字不动；
   - **去隔布/补解衣严禁欲盖弥彰地塞入“直接”二字**（严禁写出“直接踩/直接贴/直接握/直接揉/直接挺进/直接摸/直接插/直接探手”等僵硬词），且严禁删掉原本生动的动作感官细节！示范：
     - ❌ 错误改法：`肉棒隔着裤子顶在菲娜大腿内侧` → `整个人紧贴上来已经硬了` / `直接握住滚烫肉棒`
     - ✅ 正确改法：`肉棒顶在菲娜大腿内侧` / `菲娜伸手解开科林裤子，握住滚烫肉棒慢慢套弄。`
   - 旁白人称仅修正真正违规处（互动旁白用“他”指代**黎恩**，或多人同框真正产生歧义的“他/她”），严禁机械把两人清晰语境里所有“他/她”全换成人名造成生硬复读；
   - 严禁把大纲扩写成小说、严禁脑补多余桥段、严禁用设定卡静态常服覆写合理场景穿着或展开服饰报菜名；
   - 需补齐衔接逻辑（如漱口防线、脱衣防隔布、地理/位移说明、证物来源）时，只用最精炼的半句到一句话自然嵌入，绝不注水。
3. **第二部合法设定边界（严禁误改）**：
   - 圣光历每月固定 30 天（`2月30日` 合法，绝不改动）；
   - 第二部 24 岁艾玛常戴圆框眼镜（合法，绝不删除）；
   - `商业公署`、`典狱长公署` 属合法已建档西幻实体名（勿改）；
   - 保留完整 Markdown 层级（`# ` 一级标题、`> **所属母案**`、`## 一、`、`## 二、`、`### `、`## 三、`）及全部未要求调整的 `【圣光历... ｜ ...】` 时间戳原样。
4. **语言纯度硬约束（绝不引入新毒源）**：
   - 严禁引入或残留：`货栈/总栈/寝居/卧房/短笺/油纸/打手/生肌/调理/护住心脉/失礼/姑娘/姑娘家/木格/神经/生理/金芒/微芒/却是/便是/竟是/罢了/片刻/分明/布巾/被褥/炭盆/火盆/值更/巡更/起获/御玺/演武/衣裳/吃奶/本大爷/寒酸小子/晨光大门/晨曦修道院/复盘(除反复盘查)/身形/随即/猛然/顿时/神色/面色/竟然/居然/一丝/一抹/几分/不是…而是…/笑道/喊道/得意道/撒娇道/低声道/破防/代购/年轻少爷/下值/白鹿驿馆(改白鹿旅舍)/围炉守岁/输出(床戏改顶弄抽插)/推到(改推倒)/朝堂/黎民/愚民`；
   - 若某条留白标题里夹带了古风词（如`商行卧房——午后留白`、`东侧寝居——深夜留白`），仅替换古风词（`卧房→卧室`、`寝居→木屋`），必须100%完整保留`——午后留白`/`——深夜留白`字样及周围`……`留白行！
   - 互动旁白中严禁用模糊 `他` 指代黎恩，一律直呼 `黎恩`；多人同框易混淆的 `他/她` 改回本名；
   - NSFW 严守五大红线：男主绝不间接吞精（口交/颜射后与黎恩吻前必含水漱净）、禁隔布抚弄与用布/衣物接射（丝袜互动除外，严禁射在围裙/裙摆/衣物布料上）、禁不良气味（汗味/体味/臭味/膻味，女性足部例外）、禁魔法灯光秀（亲密与日常无体表发光/微光包裹）、直写器官词（禁私处/花穴/白浆/肉棒前端→龟头）。
   - 严禁在 `## 二、` 正文与台词里泄漏后台编号 `（EVD-XX）`、`（LOC_D2_XX）`（仅保留在 `## 一、` 设定表与 `## 三、` 接口中）。
5. **直接输出完整文件内容**，不要加 ``` 代码块围栏，不要附带任何前后说明。"""


def strip_fence(text: str) -> str:
    t = text.strip()
    if t.startswith("```"):
        lines = t.splitlines()
        if lines and lines[0].startswith("```"):
            lines = lines[1:]
        if lines and lines[-1].strip() == "```":
            lines = lines[:-1]
        t = "\n".join(lines).strip()
    return t


def validate_candidate(filepath: str, orig: str, cand: str, allow_len_delta: bool = False, allow_time_change: bool = False):
    errors = []
    # 1. 用户主动设计保护锁
    for tok in USER_PROTECTED_TOKENS:
        c_old = orig.count(tok)
        c_new = cand.count(tok)
        if c_new < c_old:
            errors.append(f"触犯用户主动设计保护锁：'{tok}' 原有 {c_old} 处，改后仅剩 {c_new} 处！必须 100% 保留！")

    # 1.5 严禁欲盖弥彰新增“直接+[动作]”
    z_old = len(AWKWARD_ZHIJIE_RE.findall(orig))
    z_new = len(AWKWARD_ZHIJIE_RE.findall(cand))
    if z_new > z_old:
        hits = AWKWARD_ZHIJIE_RE.findall(cand)
        errors.append(f"严禁欲盖弥彰地新增不自然的'直接+[动作]'（原 {z_old} 处 -> 现 {z_new} 处：{hits}），请删去多余的'直接'并保持自然极简动作描写！")

    # 2. 长度护栏（防扩写 / 防截断）
    lo, ln = len(orig), len(cand)
    ratio = (ln - lo) / max(1, lo)
    if not allow_len_delta:
        if ratio > 0.18:
            errors.append(f"疑似擅自扩写：字数 {lo} -> {ln} (+{ratio*100:.1f}%)")
        if ratio < -0.22:
            errors.append(f"疑似误删截断：字数 {lo} -> {ln} ({ratio*100:.1f}%)")

    bn = os.path.basename(filepath)
    is_stage = bn.startswith("阶段") and bn.endswith(".md")

    # 3. 检查 H3 小节数与时间戳
    orig_dir = os.path.dirname(filepath)
    if is_stage:
        if not re.search(r"^#\s+", cand, re.M):
            errors.append("缺少一级标题 #")
        if not re.search(r"^##\s+二[、.．\s]", cand, re.M):
            errors.append("缺少《## 二、》正文节")
        if not re.search(r"^##\s+三[、.．\s]", cand, re.M):
            errors.append("缺少《## 三、》接口节")

        tmp_fp = os.path.join(orig_dir, f"_tmp_fix_{bn}")
        try:
            with open(tmp_fp, "w", encoding="utf-8", newline="\n") as f:
                f.write(cand)
            # extract_stage 需要以 阶段*_ 开头且与 PROJECT_DIR 同盘符(D:)的临时路径
            tmp_dir = tempfile.mkdtemp(prefix="_tmp_p2fix_", dir=PROJECT_DIR)
            tmp_act = os.path.join(tmp_dir, os.path.basename(orig_dir))
            os.makedirs(tmp_act, exist_ok=True)
            tmp_stage_fp = os.path.join(tmp_act, bn)
            try:
                with open(tmp_stage_fp, "w", encoding="utf-8", newline="\n") as f:
                    f.write(cand)
                info = sss.extract_stage(tmp_stage_fp)
                ts = sss.extract_timestamps(info["body"])
                for i in range(1, len(ts)):
                    if ts[i] < ts[i - 1]:
                        errors.append(f"章内时间戳倒流: {ts[i-1]} -> {ts[i]}")
                        break
                if not allow_time_change:
                    orig_ts = sss.extract_timestamps(orig)
                    if len(ts) < len(orig_ts) - 2:
                        errors.append(f"时间戳数量异常减少: {len(orig_ts)} -> {len(ts)}")
            finally:
                shutil.rmtree(tmp_dir, ignore_errors=True)
            # 在同目录执行雷达检测，精确触发分阶段详规路径规则
            _, iss = svd.audit_file(tmp_fp)
            if iss:
                sample = "; ".join(f"{t}{d[:65]}" for t, d in iss[:6])
                errors.append(f"scan_viridia_diseases 命中 {len(iss)} 处: {sample}")
            ooc_iss = sco.scan_file(tmp_fp)
            if ooc_iss:
                errors.append(f"scan_character_ooc 命中 {len(ooc_iss)} 处: {'; '.join(x.strip() for x in ooc_iss[:4])}")
        except Exception as e:
            errors.append(f"extract_stage 校验失败: {e}")
        finally:
            if os.path.exists(tmp_fp):
                os.remove(tmp_fp)
    else:
        tmp_fp = os.path.join(orig_dir, f"_tmp_fix_{bn}")
        try:
            with open(tmp_fp, "w", encoding="utf-8", newline="\n") as f:
                f.write(cand)
            _, iss = svd.audit_file(tmp_fp)
            if iss:
                sample = "; ".join(f"{t}{d[:55]}" for t, d in iss[:5])
                errors.append(f"scan_viridia_diseases 命中 {len(iss)} 处: {sample}")
        finally:
            if os.path.exists(tmp_fp):
                os.remove(tmp_fp)

    return errors


def main():
    parser = argparse.ArgumentParser(description="第二部酒馆 Custom API 精准外科精修执行器")
    parser.add_argument("--plan", required=True, help="核准任务清单 JSON 路径")
    parser.add_argument("--state", required=True, help="断点续跑状态 JSON 路径")
    parser.add_argument("--ch-min", type=int, default=1)
    parser.add_argument("--ch-max", type=int, default=999)
    parser.add_argument("--no-overviews", action="store_true", help="跳过 00_第X幕大纲与接口.md")
    parser.add_argument("--only", type=str, default="", help="逗号分隔文件名过滤子串")
    parser.add_argument("--model", type=str, default="假流式-pg-gemini-4-neon")
    parser.add_argument("--helium-model", type=str, default="假流式-pg-gemini-helium")
    parser.add_argument("--auto-route", action="store_true", help="简单章节自动走 helium，复杂剧情/多问题章节走 neon")
    parser.add_argument("--reasoning-effort", type=str, default="medium")
    parser.add_argument("--delay", type=float, default=3.5)
    parser.add_argument("--timeout", type=int, default=300)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    tasks = json.load(open(args.plan, "r", encoding="utf-8"))
    state = {"done": [], "failed": {}}
    if os.path.exists(args.state):
        state = json.load(open(args.state, "r", encoding="utf-8"))
    done_set = set(state.get("done", []))

    only_keys = [k.strip() for k in args.only.split(",") if k.strip()]

    endpoint, model, api_key = p1api.load_st_api_config(model_override=args.model)
    neon_client = p1api.SerialAPIClient(
        endpoint=endpoint,
        model=model,
        api_key=api_key,
        delay=args.delay,
        timeout=args.timeout,
        use_stream=True,
        reasoning_effort=args.reasoning_effort,
    )
    helium_client = p1api.SerialAPIClient(
        endpoint=endpoint,
        model=args.helium_model,
        api_key=api_key,
        delay=max(2.0, args.delay - 1.0),
        timeout=args.timeout,
        use_stream=True,
        reasoning_effort=args.reasoning_effort,
    )
    HEAVY_PLOT_CHS = {15, 17, 18, 19, 21, 23, 25, 27, 28, 30, 32, 33, 35, 36, 37, 40, 41, 42, 44, 47, 48, 53, 55, 58, 62, 63, 64, 65, 67, 70, 71, 72, 73, 74, 75, 77}
    print(f"[API] neon={model} | helium={args.helium_model} | auto_route={args.auto_route} | effort={args.reasoning_effort} | range=Ch{args.ch_min}..Ch{args.ch_max}", flush=True)

    fixed = 0
    failed = 0
    for idx, task in enumerate(tasks, 1):
        rel = task["file"].replace("\\", "/")
        ch = task.get("chapter", 0)
        if ch == 0 and args.no_overviews:
            continue
        if ch and not (args.ch_min <= ch <= args.ch_max):
            continue
        if only_keys and not any(k in rel for k in only_keys):
            continue
        if rel in done_set:
            print(f"[SKIP] Ch{ch:02d} {os.path.basename(rel)} (done)", flush=True)
            continue

        fp = os.path.join(PROJECT_DIR, rel)
        if not os.path.exists(fp):
            print(f"[ERR] Missing file: {rel}", flush=True)
            failed += 1
            continue

        raw = open(fp, "r", encoding="utf-8").read()
        has_crlf = "\r\n" in raw
        orig = raw.replace("\r\n", "\n")
        issues = task.get("issues", [])
        if not issues:
            continue

        issues_block = "\n".join(f"{i+1}. {it}" for i, it in enumerate(issues))
        extra = task.get("extra_context", "")
        allow_len = bool(task.get("allow_len_delta", False))
        allow_time = bool(task.get("allow_time_change", False))

        use_helium = args.auto_route and (ch > 0) and (ch not in HEAVY_PLOT_CHS) and (len(issues) <= 10)
        client = helium_client if use_helium else neon_client
        tag_m = "helium" if use_helium else "neon"
        print(f"[FIX:{tag_m}] ({idx}/{len(tasks)}) Ch{ch:02d} {os.path.basename(rel)} | {len(issues)} items | {len(orig)} chars", flush=True)
        user_prompt = (
            f"【待精修文件】：{rel}\n\n"
            f"【核准修改清单（仅修下列实锤问题；严禁删除原文任何选项分支/默认/如果黎恩/午后傍晚深夜留白/（！）/♡/3P/♪~）】\n"
            f"{issues_block}\n\n"
            + (f"【跨章关联事实约束】\n{extra}\n\n" if extra else "")
            + f"【完整原文】\n{orig}"
        )

        ok = False
        last_errs = []
        for attempt in range(2):
            prompt = user_prompt
            if attempt > 0 and last_errs:
                prompt += (
                    "\n\n【上一轮输出未通过代码级硬校验，请严格修复以下拒收原因并重新输出完整文件】\n"
                    + "\n".join(f"- {e}" for e in last_errs)
                )
            try:
                resp, dt = client.chat(FIX_SYSTEM_PROMPT, prompt, temperature=0.2, max_retries=4)
                cand = strip_fence(resp).replace("\r\n", "\n").rstrip() + "\n"
                errs = validate_candidate(fp, orig, cand, allow_len_delta=allow_len, allow_time_change=allow_time)
                if not errs:
                    delta = len(cand) - len(orig)
                    if not args.dry_run:
                        out_str = cand.replace("\n", "\r\n") if has_crlf else cand
                        with open(fp, "w", encoding="utf-8", newline="") as f:
                            f.write(out_str)
                        done_set.add(rel)
                        state["done"] = sorted(done_set)
                        state.get("failed", {}).pop(rel, None)
                        os.makedirs(os.path.dirname(os.path.abspath(args.state)), exist_ok=True)
                        with open(args.state, "w", encoding="utf-8") as sf:
                            json.dump(state, sf, ensure_ascii=False, indent=2)
                    print(f"  -> [PASS] {dt:.1f}s | delta={delta:+d} chars", flush=True)
                    fixed += 1
                    ok = True
                    break
                else:
                    last_errs = errs
                    print(f"  -> [REJECT attempt {attempt+1}] {errs}", flush=True)
            except Exception as e:
                last_errs = [str(e)]
                print(f"  -> [ERR] {e}", flush=True)
                if "QUOTA_EXHAUSTED" in str(e):
                    raise

        if not ok:
            failed += 1
            state.setdefault("failed", {})[rel] = "; ".join(last_errs)
            if not args.dry_run:
                os.makedirs(os.path.dirname(os.path.abspath(args.state)), exist_ok=True)
                with open(args.state, "w", encoding="utf-8") as sf:
                    json.dump(state, sf, ensure_ascii=False, indent=2)
            print(f"  -> [FAIL] 保留原文件未改动: {os.path.basename(rel)}", flush=True)

    total_calls = neon_client.total_calls + helium_client.total_calls
    print(f"\n=== DONE: fixed={fixed} | failed={failed} | calls={total_calls} (neon={neon_client.total_calls}, helium={helium_client.total_calls}) ===", flush=True)
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
