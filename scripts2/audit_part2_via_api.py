#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
scripts2/audit_part2_via_api.py — 第二部（维里迪亚王国篇）酒馆 Custom API 串行深度审查与精修辅助工具

复用本机 SillyTavern 的 OpenAI 兼容 Custom API 配置（0 消耗 Antigravity 子 Agent 额度）：
1. 密钥仅运行期从本机 SillyTavern settings.json / secrets.json 内存读取，绝不打印、绝不落盘或入库。
2. 严格单线程串行调用，内置请求间隔冷却（--delay，默认 4 秒）与 429/5xx 指数退避重试。
3. 永久内置用户主动设计保护清单（严禁删除或误报）：
   - 游戏分支标签：`（选项分支：……）`、`（默认……）`、`（如果黎恩没……）`
   - 留白机制：`午后留白`、`傍晚留白`、`深夜留白`、`清晨留白` 及前置 `……`
   - 二次元表现符号：`（！）`、`♡`、`3P`、`♪~`
4. 支持 `--mode audit`（按批或按文件深度通读审查并输出结构化问题清单到指定 md 文件）。
"""

import os
import sys
import glob
import json
import time
import argparse

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
sys.path.insert(0, os.path.join(PROJECT_DIR, "scripts"))
import polish_part1_via_api as p1api

STAGES_ROOT = os.path.join(PROJECT_DIR, "方案", "第二部", "主线与世界扩充方案", "分阶段详规")

AUDIT_SYSTEM_PROMPT = """你是第二部（维里迪亚王国篇）的资深深度主编，负责以零盲区视角逐字审查分阶段详规、幕大纲与时空汇总表。

### 一、严禁误报的合法边界与【用户主动设计保护项】（绝对不可挑刺或建议删除！）
1. **用户主动设计保护项（100% 保留，严禁列为问题）**：
   - 游戏交互分支标签：`（选项分支：……）`、`（默认……）`、`（如果黎恩……）`
   - 留白机制标题与格式：`午后留白`、`傍晚留白`、`深夜留白`、`清晨留白` 及相关 `……` 留白行
   - 二次元趣味符号与缩写：`（！）`、`♡`、`3P`、`♪~`
2. **第二部合法设定边界（严禁误报）**：
   - 圣光历每月固定 30 天（`2月30日` 完全合法）；
   - 第二部 24 岁艾玛常戴圆框眼镜（完全合法）；
   - `商业公署`、`典狱长公署` 属已建档合法西幻实体名（勿当错误）；
   - 严禁建议扩写、脑补新台词、用设定卡静态常服强覆合理场景衣着或展开服饰报菜名！

### 二、六大核心深审维度（只抓真实、可落地的硬伤与病灶）
1. **硬设定 / 跨章时空 / 逻辑矛盾**：
   - 人物外貌发色瞳色/武装能力边界（凯尔零魔法细框眼镜、乔治日常无眼镜且清爽无满脸胡茬、菲双枪剑、爱丽榭无法杖、菲娜粉发双手祈祷无剑无杖、玲紫长发非马尾、劳拉双手大剑、艾德里安刺剑、雷恩旧长剑生铁重盾、朱利安深棕发深绿瞳、多尔金沉稳寡言三股棕须辫、哈根大嗓门方胡子、亚尔缇娜绝不叫黑兔、狼人为直立智慧亚人且年幼称“年幼狼人”禁“幼狼”）；
   - 170km 地理位移耗时、人物分身/瞬移、道具与证物链路、伤病与重铸进度自洽、地点物理结构自洽；
   - 晨光教廷 vs 圣殿骑士团严格隔离，圣殿与教会绝对禁用涉“军”字眼，全书“要塞”唯一指代圣殿大要塞，权威地名（如维里迪亚大门非晨光大门、晨光修道院非晨曦修道院、值守暗室非值更暗室、货仓非货栈）。
2. **NSFW 五大硬红线与物理几何穿帮**：
   - **男主绝不间接吞精**：菲娜为第三者口交/唇口接触/颜射后，在未明确含水漱净/擦净前，绝不与黎恩深吻/舌吻（含滞留数小时才漱洗的物理穿帮）；
   - **禁隔布抚弄与用布接射**：亲密抚弄直接接触肌肤与性器（丝袜互动除外），严禁隔裤/隔衣/隔毛巾揉蹭，严禁手帕/布巾接射或射在衣物布料（裙摆/围裙等）上；
   - **禁不良气味**：严禁体臭、骚味、体味、汗味、膻味（女性足部气味例外）；
   - **禁魔法灯光秀**：亲密互动与日常场景中严禁皮肤发光、光晕包裹、符文亮起、以太微光流转等浮夸光效；
   - **直接器官词 + 物理逻辑**：禁回避/古偶代称（私处/幽秘/蜜壶/花穴/白浆/先走液），查体位/脱衣遮挡穿帮、同刻不同地点两场成人向冲突、莫尔茨要塞线严禁写成苦情委曲求全（纯为冒险与情趣）。
3. **古风 / 红楼腔 / 中医武侠 / 现代工业学术伪写实 / 说书引语 / 僵硬台词**：
   - 抓 `货栈/寝居/卧房/短笺/怕是/失礼/木格/姑娘/神经/生理/金芒/微芒/却是/便是/竟是/罢了/片刻/分明/布巾/瞧见/在下/交欢/袅袅/内衫/复盘/被褥/油纸/护住心脉/生肌/调理/年轻少爷/打手/身形/随即/不是…而是…/竟然/居然/一丝/一抹/几分/本大爷/寒酸小子/衣裳/炭盆/值更/巡更/演武/御玺/起获/笑道/喊道/高碳钢/合金钢/碱性中和/模数` 及隐蔽古装宅斗/官场腔、土匪腔、现代网络词（破防/代购等）。
4. **正文纯净度与指代规范**：
   - 查正文/台词泄漏后台代码（`EVD-XX`、`LOC_D2_XX`）、修订痕迹、旁白感叹号、超长段（>320字）、明显小说慢镜头或服饰报菜名；
   - 查旁白引号外用模糊 `他` 代指黎恩（严格禁令！）或多人同框 `他/她` 指代混淆处。
5. **人物声线与人设 OOC**：
   - 黎恩活泼话多幽默不木头、菲娜温柔娇羞有底气不苦情、莫尔茨冷硬傲慢叼烟斗不土匪、多尔金寡言不串戏成哈根。
6. **幕大纲与时空汇总表对账**：
   - 核查 `00_第X幕大纲与接口.md` 和 `汇总表.md` 是否存在阶段编号偏移、剧情点数目不符、人物/地点/证物脱节。

### 三、输出格式铁律
只输出**真实、可落地修改的高价值问题清单**（严禁写夸奖、严禁列出无问题章节的正面评价、严禁把保护项列为问题！）。
按章节顺序列出，每条严格单行格式：
`- 相对路径 | 小节与行号 | 问题类别 | 具体原文问题与精炼原位修改建议`
末尾可附简短 `【新发现可入雷达零误报词建议】`（若有）。
"""


def collect_act_files(act_prefixes):
    files = []
    for pref in act_prefixes:
        dirs = sorted(glob.glob(os.path.join(STAGES_ROOT, f"{pref}_*")))
        for d in dirs:
            if not os.path.isdir(d):
                continue
            # Put stages in numeric order, then 00_大纲, then 汇总表
            mds = sorted(glob.glob(os.path.join(d, "*.md")))
            stages = [p for p in mds if os.path.basename(p).startswith("阶段")]
            others = [p for p in mds if not os.path.basename(p).startswith("阶段")]
            # Sort stages by Chinese number using sync_stages_to_story helper
            sys.path.insert(0, SCRIPT_DIR)
            import sync_stages_to_story as sss
            import re
            def stage_key(p):
                m = re.match(r"阶段([一二三四五六七八九十\d]+)_", os.path.basename(p))
                return sss.parse_cn_num(m.group(1)) if m else 999
            stages.sort(key=stage_key)
            files.extend(stages + others)
    return files


def with_line_numbers(text):
    return "\n".join(f"L{i}: {ln}" for i, ln in enumerate(text.splitlines(), 1))


def main():
    parser = argparse.ArgumentParser(description="第二部酒馆 Custom API 串行深度审查工具")
    parser.add_argument("--acts", nargs="+", required=True, help="幕号前缀列表，如 08 09")
    parser.add_argument("--batch-chars", type=int, default=16000, help="每批合批字符上限（默认 16000）")
    parser.add_argument("--model", type=str, default="假流式-pg-gemini-4-neon", help="酒馆 Custom API 模型名")
    parser.add_argument("--reasoning-effort", type=str, default="high", help="reasoning_effort 参数")
    parser.add_argument("--delay", type=float, default=4.0, help="请求间冷却秒数")
    parser.add_argument("--timeout", type=int, default=300, help="单次请求超时秒数")
    parser.add_argument("--out", type=str, required=True, help="输出审查报告路径")
    parser.add_argument("--probe-file", type=str, default="", help="可选：附加探针线索文件")
    args = parser.parse_args()

    endpoint, model, api_key = p1api.load_st_api_config(model_override=args.model)
    client = p1api.SerialAPIClient(
        endpoint=endpoint,
        model=model,
        api_key=api_key,
        delay=args.delay,
        timeout=args.timeout,
        use_stream=True,
        reasoning_effort=args.reasoning_effort,
    )

    files = collect_act_files(args.acts)
    if not files:
        print(f"[ERROR] 未找到幕号 {args.acts} 对应的文件")
        sys.exit(1)

    # Group files into balanced batches
    batches = []
    cur_batch = []
    cur_len = 0
    for fp in files:
        txt = open(fp, "r", encoding="utf-8").read()
        flen = len(txt)
        if cur_batch and cur_len + flen > args.batch_chars:
            batches.append(cur_batch)
            cur_batch = []
            cur_len = 0
        cur_batch.append((fp, txt))
        cur_len += flen
    if cur_batch:
        batches.append(cur_batch)

    probe_hint = ""
    if args.probe_file and os.path.exists(args.probe_file):
        probe_hint = open(args.probe_file, "r", encoding="utf-8").read()[:12000]

    print(f"[INFO] 准备通过酒馆 API ({model}, effort={args.reasoning_effort}) 审查 {len(files)} 个文件，共分 {len(batches)} 批")
    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)

    all_outputs = [f"# 第二部第 {', '.join(args.acts)} 幕深度审查报告（via {model}）\n"]
    for idx, batch in enumerate(batches, 1):
        names = [os.path.basename(fp) for fp, _ in batch]
        print(f"  -> Batch {idx}/{len(batches)} ({len(batch)} files, {sum(len(t) for _, t in batch):,} chars): {names}", flush=True)
        parts = []
        for fp, txt in batch:
            rel = os.path.relpath(fp, PROJECT_DIR).replace("\\", "/")
            parts.append(f"=== FILE: {rel} ===\n{with_line_numbers(txt)}\n")
        user_prompt = (
            f"请对以下 {len(batch)} 个第二部文件逐行深度审查，严格遵守系统提示中的【用户主动设计保护项】与【第二部合法边界】，"
            f"重点排查硬设定矛盾、时空分身/同刻冲突、NSFW 五大红线（含男主绝不间接吞精、隔布/射衣、不良气味、魔法灯光秀、直接器官词）、"
            f"锻造/炼金伪写实术语、古风红楼词、旁白模糊`他`指代黎恩、幕大纲与汇总表编号偏移。\n\n"
            + "\n".join(parts)
        )
        t0 = time.time()
        res = client.chat(AUDIT_SYSTEM_PROMPT, user_prompt, temperature=0.2)
        dt = time.time() - t0
        print(f"     [OK] Batch {idx} done in {dt:.1f}s, output {len(res):,} chars", flush=True)
        all_outputs.append(f"\n## Batch {idx}: {', '.join(names)}\n\n{res.strip()}\n")
        # Incremental save after every batch
        with open(args.out, "w", encoding="utf-8", newline="\n") as f:
            f.write("\n".join(all_outputs))

    print(f"[DONE] 全部 {len(batches)} 批审查完成，已写入: {args.out}")


if __name__ == "__main__":
    main()
