"""
scripts/run_part1_polish_workflow.py — 第一部大纲白话脱水与去古风四阶段满配并发工作流

调用方式（通过 run_workflow 工具的 ScriptPath + Args）：
  ScriptPath: d:\\Siegfried\\世界书\\scripts\\run_part1_polish_workflow.py
  Args:
    {
      "stages": ["5：享受和掌控"],          # 必填：待处理的阶段目录列表
      "patch_stages": [],                  # 可选：仅做新增禁词原位尾清的阶段目录
      "max_concurrency": 3,                # 可选：并发上限（建议 3，防 429 限流）
      "worker_chunk_size": 7,              # 可选：每路精修 Worker 处理篇数
      "review_chunk_size": 14              # 可选：每路独立挑刺官审查篇数
    }
"""

import os
import sys
import glob
import asyncio
import subprocess

REPO = r"d:\Siegfried\世界书"
sys.path.insert(0, os.path.join(REPO, "scripts"))
import scan_part1_diseases as sp1

DOCS_DIR = os.path.join(REPO, "docs")
STORY_DIR = os.path.join(DOCS_DIR, "story")

target_stages = args.get("stages", ["6：放纵", "7：终局", "8：后日谈"])
patch_stages = set(args.get("patch_stages", []))
review_only_stages = set(args.get("review_only_stages", []))
max_concurrency = int(args.get("max_concurrency", 3))
worker_chunk_size = int(args.get("worker_chunk_size", 7))
review_chunk_size = int(args.get("review_chunk_size", 14))

refactor_targets = []
patch_targets = []
review_only_targets = []
for st in target_stages:
    for fp in sorted(glob.glob(os.path.join(STORY_DIR, st, "*.TXT"))):
        if os.path.basename(fp).startswith("_"):
            continue
        rel, issues = sp1.audit_part1_file(fp)
        if st in review_only_stages:
            review_only_targets.append(rel)
        elif issues:
            if st in patch_stages:
                patch_targets.append(rel)
            else:
                refactor_targets.append(rel)

all_targets = patch_targets + refactor_targets
all_review_targets = list(dict.fromkeys(all_targets + review_only_targets))
log(f"动态扫描锁定({', '.join(target_stages)})：微调尾清 {len(patch_targets)} 篇 | 白话脱水重构 {len(refactor_targets)} 篇 | 补跑独立挑刺 {len(review_only_targets)} 篇 | 最大并发={max_concurrency}")

if not all_targets and not review_only_targets:
    log("目标阶段已全部 0 违规且无补审任务，无需运行。")

def chunk_list(lst, size):
    return [lst[i:i + size] for i in range(0, len(lst), size)]

ALL_ENTITY_CARDS = {}
for subdir in ["character", "npc"]:
    for cfp in sorted(glob.glob(os.path.join(DOCS_DIR, subdir, "*.TXT"))):
        cname = os.path.splitext(os.path.basename(cfp))[0]
        if cname.startswith("_"):
            continue
        key = "菲娜" if cname == "Seraphina" else cname
        ALL_ENTITY_CARDS[key] = os.path.relpath(cfp, REPO)

def read_text(rel_path, limit=None):
    p = os.path.join(REPO, rel_path)
    if not os.path.exists(p):
        return ""
    with open(p, "r", encoding="utf-8", errors="ignore") as f:
        t = f.read()
    return t[:limit] if limit else t

def build_entity_context(rel_paths):
    combined = "\n".join(read_text(rp) for rp in rel_paths)
    blocks = []
    for cname, cpath in ALL_ENTITY_CARDS.items():
        if cname in combined:
            txt = read_text(cpath, limit=1100)
            blocks.append(f"### 档案：{cname} ({cpath})\n{txt}")
    return "\n\n".join(blocks)

LOCKED_HEADERS = ("ID:", "名称:", "NSFW:", "性行为等级:", "阶段:", "第三者:", "黎恩知情:")

def check_locked_headers(rp):
    """比对 HEAD 与工作区，校验文件名存在性与头部 7 字段未被擅改"""
    abs_p = os.path.join(REPO, rp)
    if not os.path.exists(abs_p):
        return [f"文件缺失或被擅自重命名: {rp}"]
    try:
        old_txt = subprocess.check_output(["git", "show", f"HEAD:{rp.replace(os.sep, '/')}"], cwd=REPO).decode("utf-8", errors="ignore")
    except Exception:
        return []
    new_txt = read_text(rp)
    def extract_headers(txt):
        out = {}
        for line in txt.splitlines():
            for k in LOCKED_HEADERS:
                if line.startswith(k):
                    out[k] = line.strip()
        return out
    oh, nh = extract_headers(old_txt), extract_headers(new_txt)
    errs = []
    for k in LOCKED_HEADERS:
        if oh.get(k) != nh.get(k):
            errs.append(f"锁定头部字段 {k} 被擅改: 原='{oh.get(k)}' -> 现='{nh.get(k)}'，必须恢复原值")
    return errs

def build_radar_report(rel_paths):
    lines = []
    for rp in rel_paths:
        abs_p = os.path.join(REPO, rp)
        _, issues = sp1.audit_part1_file(abs_p)
        lines.append(f"#### {rp}（雷达命中 {len(issues)} 处）")
        for cat, desc in issues:
            lines.append(f"  - {cat} {desc}")
    return "\n".join(lines)

EXEMPLAR_031 = read_text(r"docs\story\0：序章\031：黄昏的剑术交流——八叶与亚尔赛德.TXT")
EXEMPLAR_257 = read_text(r"docs\story\3：渐进接触\257：温泉的白雾——足尖的罗刹.TXT")
LEXICON_CORE = read_text(r".agents\rules\lexicon.md", limit=5500)

UNIFIED_CONTEXT_PACK = f"""
【改写与审查统一标准（精修、审查、返工共同遵守）】
1. 白话大纲骨架，禁止扩写成小说：
   - 去掉小说式慢镜头、环境氛围铺陈、纯空景抒情尾句、裸写肖像散文、逐项擦拭穿衣流程与厘米数值。
   - 完整保留既有剧情节点、因果逻辑、简洁全角括号标注的心理动因与视界差。
2. 活人台词双向校准：
   - 精彩台词直接保留直接引语，不强压成旁白。
   - 同时清除两类问题：一是古风、红楼、旧白话、古偶艳情、说书腔、中式度量衡/家具/器皿与儿化音；二是僵硬装酷、不说人话的碎片短句。统一改为自然流畅的现代日式轻小说口语。
3. 清除破壁元叙事：禁止出现衔接下一章、上一章、前章、本章节等元叙事。
4. 保护结构与设定：
   - 不重命名文件，不修改头部 7 字段（ID / 名称 / NSFW / 性行为等级 / 阶段 / 第三者 / 黎恩知情）。
   - 占有欲确认字段彻底清空（原缩进子行中独有的情节或对白先并入正文再删除）。
   - 总情境数与实际编号条数严格一致，- 1. 保留原时空标签。
   - 严格对齐下方注入的 docs/character/ 与 docs/npc/ 设定卡；旁白直呼本名，不用身份标签作主语，不在互动中用模糊“他”指代黎恩。

【示范样本】
--- 常规大纲样本 (Ch031) ---
{EXEMPLAR_031}

--- 亲密大纲脱水样本 (Ch257) ---
{EXEMPLAR_257}

【词汇正向映射表摘录 (.agents/rules/lexicon.md)】
{LEXICON_CORE}
"""

sem = asyncio.Semaphore(max_concurrency)

async def run_throttled(coro_factory, label):
    async with sem:
        for attempt in range(3):
            try:
                return await coro_factory()
            except Exception as e:
                msg = str(e)
                if ("429" in msg or "RESOURCE_EXHAUSTED" in msg or "ResourceExhausted" in msg) and attempt < 2:
                    wait_s = 25 * (attempt + 1)
                    log(f"[限流退避] {label} 遇到 429，等待 {wait_s}s 后第 {attempt+2} 次重试...")
                    await asyncio.sleep(wait_s)
                    continue
                raise

if all_targets or review_only_targets:
    GROUPS = []
    if patch_targets:
        for idx, chunk in enumerate(chunk_list(patch_targets, 8)):
            GROUPS.append({"name": f"尾清组{idx+1}({len(chunk)}篇)", "files": chunk, "mode": "patch"})
    for idx, chunk in enumerate(chunk_list(refactor_targets, worker_chunk_size)):
        GROUPS.append({"name": f"校对组{idx+1}({len(chunk)}篇)", "files": chunk, "mode": "refactor"})

    if GROUPS:
        phase(f"Stage 1: 限流并发校对 {len(all_targets)} 篇 ({len(GROUPS)} 组, 并发上限={max_concurrency})")

    async def run_worker(group):
        files = group["files"]
        entity_ctx = build_entity_context(files)
        radar_ctx = build_radar_report(files)
        abs_list = "\n".join(f"- {os.path.join(REPO, f)}" for f in files)
        if group["mode"] == "patch":
            mode_note = "以下文件此前已完成白话脱水，本轮仅因禁词脚本新增词条检出零星残留。请以原位平实白话微调为主（顺带清净漏网古风、空景尾句或占有欲确认残留），严禁扩写或破坏原有结构。"
        else:
            mode_note = "请逐篇读取全文，严格对照【全链路统一最高标尺】与 2 篇黄金标杆，执行白话脱水、彻底去古风、活人台词保真、清空占有欲确认子行并严格核对角色档案硬设定。"

        prompt = f"""你是第一部故事大纲白话脱水与去古风精修专家。请处理以下 {len(files)} 个文件（严禁触碰列表外文件，严禁重命名文件）：
{abs_list}

【本组任务模式】
{mode_note}

{UNIFIED_CONTEXT_PACK}

【本组涉及的权威角色与NPC档案】
{entity_ctx}

【本组文件当前雷达扫描命中清单】
{radar_ctx}

【强制验收门禁】
改完所有文件后，必须用 `run_command` 逐篇运行：
`python d:\\Siegfried\\世界书\\scripts\\scan_part1_diseases.py --file "<绝对路径>"`
直到全部输出 `纯度 100%，无违规项`，再调用 finish 返回精简改动说明。
"""
        return await run_throttled(
            lambda: agent(
                prompt,
                schema={
                    "type": "object",
                    "properties": {
                        "group": {"type": "string"},
                        "files_done": {"type": "array", "items": {"type": "string"}},
                        "summary": {"type": "string"},
                    },
                    "required": ["group", "files_done", "summary"],
                },
                role=f"精修 {group['name']}",
                type_name="self",
                workspace="inherit",
                model="inherit",
            ),
            group["name"],
        )

    if GROUPS:
        worker_results = await parallel(GROUPS, run_worker)
        for wr in worker_results:
            log(f"[Stage1完成] {wr['group']}: {wr['summary'][:160]}")

    phase(f"Stage 2: 同标尺独立挑刺审查 + 新禁词挖掘 ({len(all_review_targets)} 篇)")

    radar_left = []
    for rp in all_review_targets:
        abs_p = os.path.join(REPO, rp)
        issues = []
        if os.path.exists(abs_p):
            _, issues = sp1.audit_part1_file(abs_p)
        hdr_errs = check_locked_headers(rp)
        for he in hdr_errs:
            issues.append(("【头部字段/文件名硬校验违规】", he))
        if issues:
            radar_left.append((rp, issues))
    log(f"Stage 1 后脚本雷达与头部硬校验：{len(all_review_targets)} 篇中剩余异常文件 {len(radar_left)} 篇")

    review_chunks = chunk_list(all_review_targets, review_chunk_size)

    async def run_reviewer(pair):
        idx, files = pair
        abs_list = "\n".join(f"- {os.path.join(REPO, f)}" for f in files)
        entity_ctx = build_entity_context(files)
        rprompt = f"""你是零记忆污染（未参与改写）的独立质量审查官，持有与精修者**完全一致的满配评判标尺**。请逐篇读取以下 {len(files)} 篇刚处理完的第一部故事大纲：
{abs_list}

{UNIFIED_CONTEXT_PACK}

【本组涉及的权威角色与NPC档案】
{entity_ctx}

【请严格对照上述统一标尺、黄金标杆与角色档案挑刺 5 项】
1. **隐性古风/红楼/武侠/旧白话/儿化音残留**（重点抓脚本尚未收录的新毒源词，并将值得永久加入禁词脚本的干净新词放入 `new_gufeng_terms`）；
2. **破壁元叙事**（如“衔接下一章”“上一章”“本章节”）；
3. **小说化膨胀风险**（对照 Ch031/Ch257 标杆，是否还留有未脱干净的小说慢镜头、环境铺陈、空景抒情尾句、逐项擦拭流程或厘米数值）；
4. **剧情/心理/精彩台词漏损或整篇漏改**（用 `git diff -- <file>` 核实是否被漏改、或误删关键剧情点/心理动因/精彩活人台词）；
5. **硬设定与工程格式保护**（对照上方角色/NPC档案核对外貌、着装、瞳色、武器、生理特征，核对头部 7 字段未动、`占有欲确认:` 彻底清空、`总情境数` 与实际条数严格一致、`- 1.` 保留时空标签）。

只报告真实值得修正的具体问题，精确到文件名、段落号和具体改法。
"""
        return await run_throttled(
            lambda: agent(
                rprompt,
                schema={
                    "type": "object",
                    "properties": {
                        "reviewer": {"type": "string"},
                        "passed": {"type": "boolean"},
                        "issues": {
                            "type": "array",
                            "items": {
                                "type": "object",
                                "properties": {
                                    "file": {"type": "string"},
                                    "detail": {"type": "string"},
                                },
                                "required": ["file", "detail"],
                            },
                        },
                        "new_gufeng_terms": {
                            "type": "array",
                            "items": {"type": "string"},
                        },
                        "overall_comment": {"type": "string"},
                    },
                    "required": ["reviewer", "passed", "issues", "new_gufeng_terms", "overall_comment"],
                },
                role=f"满配挑刺官{idx+1}({len(files)}篇)",
                type_name="self",
                workspace="inherit",
                model="inherit",
            ),
            f"挑刺官{idx+1}",
        )

    reviews = await parallel(list(enumerate(review_chunks)), run_reviewer)
    all_review_issues = []
    all_new_terms = []
    for rv in reviews:
        log(f"[{rv['reviewer']}] passed={rv['passed']}, 问题数={len(rv['issues'])}, 新挖禁词={rv['new_gufeng_terms']}")
        all_review_issues.extend(rv["issues"])
        all_new_terms.extend(rv["new_gufeng_terms"])

    unique_new_terms = sorted(set(t.strip() for t in all_new_terms if t.strip()))
    log(f"【本批新挖掘待沉淀禁词汇总】({len(unique_new_terms)}个): {unique_new_terms}")

    if all_review_issues or radar_left:
        phase("Stage 3: 满配标尺限流并发定向返工")
        by_file = {}
        for it in all_review_issues:
            by_file.setdefault(it["file"], []).append(it["detail"])
        for rp, iss in radar_left:
            for cat, desc in iss:
                by_file.setdefault(rp, []).append(f"[雷达] {cat} {desc}")

        file_items = list(by_file.items())
        fix_chunks = chunk_list(file_items, 8)

        async def run_fixer(chunk_pair):
            idx, pairs = chunk_pair
            rel_paths = [fp for fp, _ in pairs]
            entity_ctx = build_entity_context(rel_paths)
            body = "\n".join(
                f"### {fp}\n" + "\n".join(f"  - {d}" for d in details)
                for fp, details in pairs
            )
            fprompt = f"""请严格对照【全链路统一最高标尺】与角色档案，针对独立审查官与脚本雷达指出的以下问题做精准定向返工修改（仅改问题段落，严禁改文件名或头部 7 字段）：
{body}

{UNIFIED_CONTEXT_PACK}

【涉及的角色与NPC档案】
{entity_ctx}

改完后必须对涉及文件逐一运行 `python d:\\Siegfried\\世界书\\scripts\\scan_part1_diseases.py --file <绝对路径>` 确认全部 0 违规，再调用 finish 汇报返工结果。
"""
            return await run_throttled(
                lambda: agent(
                    fprompt,
                    schema={"type": "string"},
                    role=f"满配返工{idx+1}({len(pairs)}篇)",
                    type_name="self",
                    workspace="inherit",
                    model="inherit",
                ),
                f"定向返工{idx+1}",
            )

        fix_results = await parallel(list(enumerate(fix_chunks)), run_fixer)
        for fr in fix_results:
            log(f"[定向返工完成] {fr[:200]}")

    phase("Stage 4: 最终雷达与一致性验收")
    final_err = 0
    old_chars = 0
    new_chars = 0
    for rp in all_review_targets:
        abs_p = os.path.join(REPO, rp)
        if not os.path.exists(abs_p):
            log(f"  [缺失文件警告] {rp}")
            final_err += 1
            continue
        _, issues = sp1.audit_part1_file(abs_p)
        hdr_errs = check_locked_headers(rp)
        for he in hdr_errs:
            issues.append(("【头部字段/文件名硬校验违规】", he))
        final_err += len(issues)
        if issues:
            log(f"  [仍残留] {rp}: {len(issues)} 处 -> {issues[:2]}")
        old_c = len(subprocess.check_output(["git", "show", f"HEAD:{rp.replace(os.sep, '/')}"], cwd=REPO).decode("utf-8", errors="ignore"))
        new_c = len(read_text(rp))
        old_chars += old_c
        new_chars += new_c

    cons_out = subprocess.check_output(["python", os.path.join(REPO, "scripts", "check_consistency.py")], cwd=REPO, text=True, encoding="utf-8", errors="ignore")
    cons_ok = "全部检查通过" in cons_out
    pct = (new_chars - old_chars) / old_chars * 100 if old_chars else 0
    log(f"本批 {len(all_review_targets)} 篇总字数: {old_chars} -> {new_chars} ({pct:+.1f}%) | 最终雷达剩余: {final_err} 处 | 全库一致性: {'通过' if cons_ok else '异常'}")
