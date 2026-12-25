#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
scripts/polish_part1_via_api.py — 调用本机 SillyTavern 配置的 OpenAI 兼容 API
严格串行执行第一部大纲【白话脱水去古风精修】与【独立挑刺+新禁词挖掘+定向返工】

安全与工程保障：
1. 密钥仅运行期从本机 SillyTavern settings.json / secrets.json 内存读取，绝不打印、绝不写日志或入库。
2. 严格单线程串行调用，请求间强制冷却（--delay，默认 5 秒），遇 429/5xx 自动退避重试。
3. 支持 SSE 假流式/流式解析（防长思考网关超时），自动兼容非流式 JSON 响应。
4. 写盘前执行代码级硬校验：头部 7 字段零改动、占有欲确认清空、总情境数与编号严格一致、
   保留首条时空标签、防截断检查、scan_part1_diseases.py 0 违规；不达标自动串行喂回重修，绝不写坏原文件。
"""

import os
import sys
import re
import glob
import json
import time
import tempfile
import argparse
import subprocess
import urllib.request
import urllib.error

PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS_DIR = os.path.join(PROJECT_DIR, "docs")
STORY_DIR = os.path.join(DOCS_DIR, "story")
ST_USER_DIR = r"D:\Siegfried\SillyTavern\data\default-user"

sys.path.insert(0, os.path.join(PROJECT_DIR, "scripts"))
import scan_part1_diseases as sp1

LOCKED_HEADERS = ("ID:", "名称:", "NSFW:", "性行为等级:", "阶段:", "第三者:", "黎恩知情:")


def load_st_api_config(model_override=None, url_override=None):
    """从本机 SillyTavern 配置安全加载 API 端点、模型与密钥（绝不输出密钥）"""
    s_path = os.path.join(ST_USER_DIR, "settings.json")
    sec_path = os.path.join(ST_USER_DIR, "secrets.json")
    with open(s_path, "r", encoding="utf-8") as f:
        settings = json.load(f)
    with open(sec_path, "r", encoding="utf-8") as f:
        secrets = json.load(f)

    oai = settings.get("oai_settings", {})
    raw_url = (url_override or oai.get("custom_url") or "").strip().rstrip("/")
    model = (model_override or oai.get("custom_model") or "").strip()

    keys = secrets.get("api_key_custom", [])
    if isinstance(keys, list) and keys:
        active = [x for x in keys if isinstance(x, dict) and x.get("active")]
        key_obj = active[0] if active else keys[-1]
        api_key = key_obj.get("value", "") if isinstance(key_obj, dict) else str(key_obj)
    elif isinstance(keys, str):
        api_key = keys
    else:
        api_key = ""

    if not raw_url or not model or not api_key:
        raise RuntimeError(f"SillyTavern Custom API 配置不完整: url={raw_url!r}, model={model!r}, has_key={bool(api_key)}")

    endpoint = raw_url + ("/chat/completions" if raw_url.endswith("/v1") else "/v1/chat/completions")
    return endpoint, model, api_key


class SerialAPIClient:
    """严格串行 OpenAI 兼容客户端，支持假流式 SSE 与退避重试"""

    def __init__(self, endpoint, model, api_key, delay=5.0, timeout=240, use_stream=True, reasoning_effort="high"):
        self.endpoint = endpoint
        self.model = model
        self.api_key = api_key
        self.delay = max(1.0, float(delay))
        self.timeout = int(timeout)
        self.use_stream = use_stream
        self.reasoning_effort = (reasoning_effort or "").strip() or None
        self._last_call_ts = 0.0
        self.total_calls = 0

    def _wait_cooldown(self):
        if self._last_call_ts > 0:
            elapsed = time.time() - self._last_call_ts
            if elapsed < self.delay:
                time.sleep(self.delay - elapsed)

    def chat(self, system_prompt, user_prompt, temperature=0.3, max_retries=3, model_override=None):
        use_model = model_override or self.model
        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ]
        body_dict = {
            "model": use_model,
            "messages": messages,
            "temperature": temperature,
            "stream": self.use_stream,
        }
        if self.reasoning_effort:
            body_dict["reasoning_effort"] = self.reasoning_effort
        payload = json.dumps(body_dict, ensure_ascii=False).encode("utf-8")

        for attempt in range(max_retries):
            self._wait_cooldown()
            req = urllib.request.Request(
                self.endpoint,
                data=payload,
                headers={
                    "Content-Type": "application/json",
                    "Authorization": f"Bearer {self.api_key}",
                    "User-Agent": "SillyTavern/1.12",
                    "Accept": "text/event-stream, application/json",
                },
                method="POST",
            )
            try:
                t0 = time.time()
                self.total_calls += 1
                with urllib.request.urlopen(req, timeout=self.timeout) as resp:
                    ctype = (resp.headers.get("Content-Type") or "").lower()
                    if self.use_stream and ("event-stream" in ctype or "text/plain" in ctype):
                        chunks = []
                        for raw_line in resp:
                            line = raw_line.decode("utf-8", errors="ignore").strip()
                            if not line or line.startswith(":"):
                                continue
                            if line.startswith("data:"):
                                data_str = line[5:].strip()
                                if data_str == "[DONE]":
                                    break
                                try:
                                    evt = json.loads(data_str)
                                    choices = evt.get("choices") or []
                                    if choices:
                                        delta = choices[0].get("delta") or {}
                                        piece = delta.get("content")
                                        if piece:
                                            chunks.append(piece)
                                        elif not delta and "message" in choices[0]:
                                            mc = choices[0]["message"].get("content")
                                            if mc:
                                                chunks.append(mc)
                                except json.JSONDecodeError:
                                    continue
                        text = "".join(chunks).strip()
                    else:
                        body = resp.read().decode("utf-8", errors="ignore")
                        if body.lstrip().startswith("data:"):
                            # 某些反代响应头不是 event-stream 但包体是 SSE
                            chunks = []
                            for line in body.splitlines():
                                line = line.strip()
                                if line.startswith("data:"):
                                    ds = line[5:].strip()
                                    if ds == "[DONE]":
                                        break
                                    try:
                                        evt = json.loads(ds)
                                        choices = evt.get("choices") or []
                                        if choices:
                                            piece = (choices[0].get("delta") or {}).get("content") or (choices[0].get("message") or {}).get("content")
                                            if piece:
                                                chunks.append(piece)
                                    except Exception:
                                        pass
                            text = "".join(chunks).strip()
                        else:
                            data = json.loads(body)
                            text = (data["choices"][0]["message"].get("content") or "").strip()

                self._last_call_ts = time.time()
                dt = self._last_call_ts - t0
                if not text:
                    raise RuntimeError("API 返回空内容")
                return text, dt

            except urllib.error.HTTPError as e:
                self._last_call_ts = time.time()
                err_body = e.read().decode("utf-8", errors="ignore")[:300]
                if e.code == 429 and ("usage limit" in err_body.lower() or "resets in" in err_body.lower()):
                    raise RuntimeError(f"QUOTA_EXHAUSTED (HTTP 429): {err_body}")
                if e.code == 503 and "浏览器执行器" in err_body:
                    if attempt == 0:
                        print(f"    [退避重试] HTTP 503 执行器重连中，等待 15s")
                        time.sleep(15)
                        continue
                    raise RuntimeError(f"EXECUTOR_DISCONNECTED (HTTP 503): {err_body}")
                if e.code in (429, 500, 502, 503, 504) and attempt < max_retries - 1:
                    wait_s = 15 * (attempt + 1)
                    print(f"    [退避重试] HTTP {e.code}，等待 {wait_s}s ({err_body[:100]})")
                    time.sleep(wait_s)
                    continue
                raise RuntimeError(f"HTTP {e.code}: {err_body}")
            except Exception as e:
                self._last_call_ts = time.time()
                if attempt < max_retries - 1:
                    wait_s = 15 * (attempt + 1)
                    print(f"    [退避重试] {type(e).__name__}: {e}，等待 {wait_s}s")
                    time.sleep(wait_s)
                    continue
                raise


def read_text(path, limit=None):
    if not os.path.exists(path):
        return ""
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        t = f.read()
    return t[:limit] if limit else t


def load_entity_cards():
    cards = {}
    for sub in ("character", "npc"):
        for fp in sorted(glob.glob(os.path.join(DOCS_DIR, sub, "*.TXT"))):
            name = os.path.splitext(os.path.basename(fp))[0]
            if name.startswith("_"):
                continue
            key = "菲娜" if name == "Seraphina" else name
            cards[key] = fp
    return cards


ENTITY_CARDS = load_entity_cards()
EXEMPLAR_031 = read_text(os.path.join(STORY_DIR, "0：序章", "031：黄昏的剑术交流——八叶与亚尔赛德.TXT"))
EXEMPLAR_257 = read_text(os.path.join(STORY_DIR, "3：渐进接触", "257：温泉的白雾——足尖的罗刹.TXT"))
LEXICON_CORE = read_text(os.path.join(PROJECT_DIR, ".agents", "rules", "lexicon.md"), limit=5500)


def build_entity_context(text):
    blocks = []
    for name, path in ENTITY_CARDS.items():
        if name in text:
            rel = os.path.relpath(path, PROJECT_DIR)
            blocks.append(f"### 档案：{name} ({rel})\n{read_text(path, limit=1100)}")
    return "\n\n".join(blocks)


SYSTEM_BASE = f"""你是奇幻 JRPG 故事大纲白话脱水与去古风校对专家。严格遵守以下全部标准：

【改写与审查统一标准】
1. 白话大纲骨架，严禁扩写成小说、严禁脑补新台词：
   - 去掉小说式慢镜头、环境氛围铺陈（月色/烛光/微风/窗帘）、纯空景抒情尾句、裸写肖像散文、逐项擦拭穿衣流程与厘米数值。
   - 完整保留既有剧情节点、因果逻辑、亲密/NSFW 的前置诱因与空间动线闭环（严禁脱水成无由发车）、简洁全角括号 `(……)` 标注的心理动因与视界差。
   - **绝对禁止凭空脑补原文没有的新台词、大笑打趣或多余动作**；改写后的总字数严禁高于原文字数（原紧凑短章必须保持简洁原味，不得注水变长）。
2. 活人台词双向校准：
   - 精彩台词直接保留直接引语，不强压成旁白；统一使用全角中文双引号 “”。
   - 同时清除两类问题：一是古风、红楼、旧白话、古偶艳情、说书腔（XX道：）、中式度量衡/家具/器皿与儿化音；二是早期草稿僵硬装酷、不说人话的碎片短句。统一改为自然流畅的现代日式轻小说口语。
   - 成人部位与动作直白写（肉棒/龟头/小穴/阴唇/阴蒂/阴道/菊穴/乳房/乳头/乳晕/屁股/臀部），严禁“私处/下身/顶端(代龟头)/硬块(代肉棒)/幽秘/花心/花径/甬道/花穴/花唇/花核/双乳/臀肉/欲根”等回避或艳情古词。
   - 严禁出现女性“喉结”等生理硬伤；除正式报号“代号黑兔”外，旁白与同伴严禁拿“黑兔”称呼亚尔缇娜。
3. 清除破壁元叙事：严禁出现“衔接下一章”“上一章”“前章”“本章节”等元叙事。
4. 严格保护结构与硬设定：
   - 严禁修改头部 7 字段（ID / 名称 / NSFW / 性行为等级 / 阶段 / 第三者 / 黎恩知情）的原值（一字不改）。
   - `占有欲确认:` 字段必须保持彻底清空（若原文该字段下有缩进子行，必须把其中独有的关键情节或对白融入正文情境后再清空该字段）。
   - `总情境数: N` 必须与正文 `  - 1.` ~ `  - N.` 实际编号条数严格一致（自由探索章节保持 `总情境数: 自由探索章节` 不变）。
   - `  - 1.` 开头必须原样保留原文的 `【...】` 时空标签。
   - 严格对齐注入的 `docs/character/` 与 `docs/npc/` 设定卡；旁白直呼角色本名，严禁把原文已经写清的本名改回“他/她”造成代词泛滥，严禁在互动中用模糊“他”指代黎恩；严禁把档案里的罩杯字母（如 C/D/G 罩杯）生硬照搬进正文。
   - 同步去古风化并精简末尾的 `核心:` 行。

【示范样本】
--- 常规大纲样本 (Ch031) ---
{EXEMPLAR_031}

--- 亲密大纲脱水样本 (Ch257) ---
{EXEMPLAR_257}

【词汇正向映射表摘录 (.agents/rules/lexicon.md)】
{LEXICON_CORE}
"""


def strip_code_fences(text):
    t = text.strip()
    m = re.match(r"^```(?:[a-zA-Z0-9_-]*)\n([\s\S]*?)\n```$", t)
    if m:
        return m.group(1).strip()
    # 兼容前后有少量寒暄但中间包着完整 ID: 块
    idx = t.find("ID:")
    if idx > 0 and idx < 200:
        t = t[idx:]
    if t.endswith("```"):
        t = t[:-3].rstrip()
    return t.strip()


def extract_headers(txt):
    out = {}
    for line in txt.splitlines():
        for k in LOCKED_HEADERS:
            if line.startswith(k):
                out[k] = line.strip()
    return out


def extract_first_tag(txt):
    m = re.search(r"^\s*-\s*(?:1\.\s*)?(【[^】]+】)", txt, re.M)
    return m.group(1) if m else None


def get_zhanyouyu_payload_len(txt):
    """估算原文占有欲确认字段内需要并入正文的实质文字长度（忽略无/否）"""
    total = 0
    in_z = False
    for line in txt.splitlines():
        if line.startswith("占有欲确认:"):
            v = line.split(":", 1)[1].strip()
            if v and v not in ("无", "否", "空"):
                total += len(v)
            in_z = True
        elif in_z:
            if line.startswith((" ", "\t", "-")):
                s = line.strip().lstrip("-").strip()
                if s and s not in ("无", "否", "空"):
                    total += len(s)
            else:
                in_z = False
    return total


def validate_candidate(orig_text, cand_text, orig_filepath, max_pronouns=-1):
    """代码级硬校验：全部通过返回 []，否则返回精确错误列表"""
    errors = []
    if not cand_text or len(cand_text) < 120:
        return ["输出内容过短或为空，疑似被截断或拒答"]

    # 1. 防异常截断（低于原文 30%）与防扩写字数天花板（严格禁止扩写成小说）
    if len(orig_text) > 500 and len(cand_text) < len(orig_text) * 0.30:
        errors.append(f"候选字数({len(cand_text)})低于原文({len(orig_text)})的 30%，疑似漏写或截断")

    quote_strip_re = re.compile(r'[\u201c\u300c"][^\u201d\u300d"\n]*[\u201d\u300d"]')
    p_orig = len(re.findall(r"[他她]", quote_strip_re.sub("", orig_text)))
    p_cand = len(re.findall(r"[他她]", quote_strip_re.sub("", cand_text)))
    pronoun_comp = max(0, p_orig - p_cand) * 3 if max_pronouns >= 0 else 0
    zyy_len = get_zhanyouyu_payload_len(orig_text)
    max_allowed = int((len(orig_text) + zyy_len) * 1.02) + 15 + pronoun_comp
    if len(cand_text) > max_allowed:
        errors.append(
            f"检测到扩写膨胀：候选字数({len(cand_text)})超过上限({max_allowed}，原文={len(orig_text)}，原占有欲={zyy_len})！请删去脑补的新台词和多余描写，严格保持紧凑白话大纲骨架。"
        )

    # 2. 头部 7 字段逐字锁死
    oh = extract_headers(orig_text)
    nh = extract_headers(cand_text)
    for k in LOCKED_HEADERS:
        if oh.get(k) != nh.get(k):
            errors.append(f"锁定头部字段 {k} 被改动：原='{oh.get(k)}' -> 现='{nh.get(k)}'，必须逐字恢复原值")

    # 3. 占有欲确认必须彻底清空
    lines = cand_text.splitlines()
    for i, line in enumerate(lines):
        if line.startswith("占有欲确认:"):
            if line.split(":", 1)[1].strip():
                errors.append("占有欲确认字段必须彻底清空（同一行不得残留内容）")
            if i + 1 < len(lines) and lines[i + 1].startswith((" ", "\t", "-")):
                errors.append("占有欲确认字段下方不得残留缩进子行（请将独有情节并入正文情境后清空）")
            break
    else:
        errors.append("缺少 `占有欲确认:` 字段行")

    # 4. 总情境数与编号条数严格一致
    m_cnt = re.search(r"^总情境数:\s*(.+)$", cand_text, re.M)
    if not m_cnt:
        errors.append("缺少 `总情境数:` 字段")
    else:
        cnt_val = m_cnt.group(1).strip()
        if cnt_val != "自由探索章节":
            if not cnt_val.isdigit():
                errors.append(f"总情境数格式非法: {cnt_val}")
            else:
                n = int(cnt_val)
                nums = [int(x) for x in re.findall(r"^\s*-\s*(\d+)\.\s+", cand_text, re.M)]
                expected = list(range(1, n + 1))
                if nums != expected:
                    errors.append(f"总情境数={n}，但正文实际编号为 {nums}，必须严格为 1..{n} 连续编号")

    # 5. 首条时空标签校验
    orig_tag = extract_first_tag(orig_text)
    cand_tag = extract_first_tag(cand_text)
    if orig_tag and orig_tag != cand_tag:
        errors.append(f"首条时空标签被改动：原='{orig_tag}' -> 现='{cand_tag}'，必须原样保留")

    # 6. 核心行存在性
    if not re.search(r"^核心:\s*\S+", cand_text, re.M):
        errors.append("缺少末尾 `核心:` 字段或为空")

    # 6.5 旁白代词回潮硬校验 + 严禁私自照搬设定卡罩杯字母
    if max_pronouns >= 0:
        if p_cand > max_pronouns:
            errors.append(
                f"旁白代词超标违规：当前引号外仍有 {p_cand} 处“他/她”（上限 {max_pronouns} 处）！旁白与核心行必须直呼角色本名，严禁使用模糊“他/她”。"
            )
    elif p_cand >= 4 and p_cand > p_orig + 2:
        errors.append(
            f"旁白代词回潮违规：原文引号外仅 {p_orig} 处“他/她”，改后暴增至 {p_cand} 处！旁白必须直呼角色本名（如黎恩/菲娜/奥蕾莉亚/艾玛等），严禁把本名改成“他/她”。"
        )
    if re.search(r"[A-H]罩杯", cand_text) and not re.search(r"[A-H]罩杯", orig_text):
        errors.append("严禁把角色档案中的罩杯字母（如 G罩杯/D罩杯）生硬照搬进正文，请改回“丰满/饱满”等自然描写。")

    # 7. scan_part1_diseases 0 违规门禁（写入同目录临时文件以精确触发 story 路径规则）
    tmp_dir = os.path.dirname(orig_filepath)
    tmp_path = None
    try:
        with tempfile.NamedTemporaryFile("w", encoding="utf-8", suffix=".TXT", prefix="_tmp_api_check_", dir=tmp_dir, delete=False, newline="") as tf:
            tf.write(cand_text + "\n")
            tmp_path = tf.name
        _, radar_issues = sp1.audit_part1_file(tmp_path)
        for cat, desc in radar_issues:
            errors.append(f"[雷达违规] {cat} {desc}")
    finally:
        if tmp_path and os.path.exists(tmp_path):
            os.remove(tmp_path)

    return errors


def polish_one_file(client, filepath, max_fix_rounds=2, dry_run=False, light_model=None, max_pronouns=-1):
    rel = os.path.relpath(filepath, PROJECT_DIR)
    orig_text = read_text(filepath)
    _, orig_issues = sp1.audit_part1_file(filepath)
    entity_ctx = build_entity_context(orig_text)

    # 双模式分流：紧凑低命中章走“原位微创”，重灾/膨胀章走“白话脱水”
    is_micro_patch = len(orig_issues) <= 3 and len(orig_text) <= 1300
    is_simple = bool(light_model) and len(orig_issues) <= 4 and len(orig_text) <= 2200
    first_model = light_model if is_simple else None

    radar_summary = "\n".join(f"  - {c} {d}" for c, d in orig_issues) if orig_issues else "  (无雷达报错，请重点做白话脱水与隐性古风排查)"

    if is_micro_patch:
        mode_instruction = (
            "【重要：本篇属于已成型的紧凑短章，强制采用原位微创模式】\n"
            "仅对下方雷达命中词、显隐古风词和纯空景抒情尾句做原位最小化修改；\n"
            "严禁重写原本已经自然紧凑的正常句子，严禁编造任何原文没有的新台词或新动作，改后字数不得高于原文。"
        )
    else:
        mode_instruction = (
            "【本篇采用白话脱水重构模式】\n"
            "去除古风、红楼、武侠与小说式慢镜头/纯空景抒情尾句，压紧大纲骨架；\n"
            "完整保留原有剧情节点、心理动因与精彩台词，但严禁凭空编造原文没有的新台词或扩写细节，改后字数必须小于等于原文。"
        )

    extra_pronoun_rule = (
        f"\n【专项本名正位硬要求】将正文旁白与核心行中引号外的模糊代词“他/她”全部还原为准确角色本名（全篇引号外“他/她”不得超过 {max_pronouns} 处），保留全部剧情与台词，并顺手清理任何残余隐性古风或生硬措辞。"
        if max_pronouns >= 0
        else ""
    )

    user_prompt = f"""请处理以下第一部大纲文件（仅输出完整的新 `.TXT` 文件纯文本内容，从 `ID:` 开始到 `核心:` 结束，不要输出任何解释、说明或 Markdown 代码块围栏）。

{mode_instruction}{extra_pronoun_rule}

【文件路径】{rel}

【本篇涉及的角色与NPC档案】
{entity_ctx or "(无特定档案)"}

【本篇当前雷达命中清单】
{radar_summary}

【待处理原文】
{orig_text}
"""
    tag = "微创" if is_micro_patch else "脱水"
    print(f"\n▶ [Polish·{tag}] {rel} (原 {len(orig_text)} 字 | 雷达命中 {len(orig_issues)} 处 | 模型={first_model or client.model})")

    cand = None
    last_errors = []
    for rnd in range(max_fix_rounds + 1):
        if rnd == 0:
            raw, dt = client.chat(SYSTEM_BASE, user_prompt, temperature=0.35, model_override=first_model)
        else:
            err_block = "\n".join(f"  {i+1}. {e}" for i, e in enumerate(last_errors))
            fix_prompt = f"""你刚才输出的改写版本未通过自动化硬校验，请精准修复以下全部问题，并重新输出完整的 `.TXT` 文件纯文本（从 `ID:` 到 `核心:`，不要输出任何额外说明或代码块围栏）：

【必须修复的校验报错】
{err_block}

【原文件锁定参考（头部7字段与首条时空标签必须逐字一致）】
{orig_text[:600]}

【你上一轮输出的待修正稿】
{cand}
"""
            # 少量报错（<=2条）二轮微修优先用轻量模型省额度
            fix_model = light_model if (light_model and len(last_errors) <= 2) else None
            raw, dt = client.chat(SYSTEM_BASE, fix_prompt, temperature=0.2, model_override=fix_model)

        cand = strip_code_fences(raw)
        last_errors = validate_candidate(orig_text, cand, filepath, max_pronouns=max_pronouns)
        print(f"    第 {rnd+1} 轮 ({dt:.1f}s): 候选 {len(cand)} 字 | 硬校验报错 {len(last_errors)} 条")
        if not last_errors:
            pct = (len(cand) - len(orig_text)) / len(orig_text) * 100 if orig_text else 0
            if not dry_run:
                with open(filepath, "w", encoding="utf-8", newline="") as f:
                    f.write(cand.rstrip() + "\n")
            print(f"    ✅ 通过全部硬校验{'(dry-run未写盘)' if dry_run else '并已落盘'} | 字数 {len(orig_text)} -> {len(cand)} ({pct:+.1f}%)")
            return True, []
        else:
            if len(cand) < 800 and "ID:" not in cand:
                print(f"       [候选原文预览]: {cand[:200]!r}")
            for e in last_errors[:5]:
                print(f"       ✗ {e[:110]}")
            # 快速识别安全拒答，避免白费后续重试调用
            if len(cand) < 800 and "ID:" not in cand and any(k in cand.lower() for k in ("抱歉", "无法", "不能", "安全", "拒绝", "政策", "准则", "sorry", "cannot", "unable", "policy", "inappropriate")):
                print("    ⏭️ 检测到模型安全拒答，快速跳过并保留原文件（不浪费重试次数）")
                return False, ["MODEL_REFUSED: " + cand[:120]]

    print(f"    ❌ 连续 {max_fix_rounds+1} 轮未通过硬校验，保留原文件未改动！")
    return False, last_errors


def is_high_risk_refusal(text):
    """识别易触发安全拒答的高敏章，合批时自动单独隔离跑，避免连累搭档章"""
    meta_lines = []
    for line in text.splitlines()[:18]:
        if line.startswith(("名称:", "NSFW:", "性行为等级:", "第三者:")):
            meta_lines.append(line)
    meta = "\n".join(meta_lines)
    if "性行为等级: 10" in meta:
        return True
    if "NSFW: 是" in meta and any(n in meta for n in ("玲", "亚尔缇娜", "爱丽榭")):
        return True
    return any(k in text for k in ("轮奸", "强迫口交", "强迫手交", "强奸"))


def build_single_mode_instruction(orig_text, orig_issues):
    beats = re.findall(r"^\s*-\s*\d+\.\s*(.+)$", orig_text, re.M)
    avg_beat = (sum(len(b) for b in beats) / len(beats)) if beats else len(orig_text)
    max_beat = max((len(b) for b in beats), default=0)
    is_micro_patch = (
        len(orig_issues) <= 3
        and len(orig_text) <= 1100
        and avg_beat <= 135
        and max_beat <= 185
    )
    if is_micro_patch:
        return True, (
            "【本篇采用原位微创模式】仅对雷达命中词、显隐古风词和纯空景抒情尾句做原位最小化修改；"
            "严禁重写已自然紧凑的正常句子，严禁编造原文没有的新台词或新动作，改后字数不得高于原文。"
        )
    return False, (
        "【本篇采用白话脱水重构模式】去除古风、红楼、武侠与小说式慢镜头/纯空景抒情尾句，压紧大纲骨架（单条情境尽量凝练，去掉冗余环境描写与旁白心理总结）；"
        "完整保留原有剧情节点、亲密诱因与精彩台词，严禁编造新台词或扩写细节，改后字数必须小于等于原文。"
    )


def polish_batch_files(client, fps, max_fix_rounds=2, dry_run=False, light_model=None, max_pronouns=-1):
    """单次 API 调用同时精修 2~3 篇（独立硬校验，谁过谁落盘，失败篇自动单篇补修/降级）"""
    n = len(fps)
    rels = [os.path.relpath(p, PROJECT_DIR) for p in fps]
    origs = [read_text(p) for p in fps]
    issues_list = [sp1.audit_part1_file(p)[1] for p in fps]

    modes = [build_single_mode_instruction(origs[i], issues_list[i]) for i in range(n)]
    entity_ctx = build_entity_context("\n".join(origs))
    use_model = light_model if light_model else None

    def fmt_radar(iss):
        return "\n".join(f"  - {c} {d}" for c, d in iss) if iss else "  (无雷达报错，重点做白话脱水与隐性古风排查)"

    tags = ["微创" if modes[i][0] else "脱水" for i in range(n)]
    summary_parts = " + ".join(f"({tags[i]} {len(origs[i])}字/{len(issues_list[i])}处)" for i in range(n))
    print(f"\n▶ [Polish·合批×{n}] {summary_parts} | 模型={use_model or client.model}")
    for i in range(n):
        print(f"   #{i+1} {rels[i]}")

    markers_block = "\n\n".join(
        f"<<<CHAPTER_{i+1}_START>>>\n（这里放第 {i+1} 篇完整新文本）\n<<<CHAPTER_{i+1}_END>>>"
        for i in range(n)
    )
    chapters_block = "\n\n".join(
        f"""==================== 第 {i+1} 篇 ====================
【文件路径】{rels[i]}
{modes[i][1]}
【第 {i+1} 篇雷达命中清单】
{fmt_radar(issues_list[i])}
【第 {i+1} 篇待处理原文】
{origs[i]}"""
        for i in range(n)
    )

    extra_pronoun_rule = (
        f"\n【专项本名正位硬要求】每篇正文旁白与核心行中引号外的模糊代词“他/她”均必须还原为准确角色本名（每篇引号外“他/她”不得超过 {max_pronouns} 处），完整保留原剧情与台词，同时顺手清理残余隐性古风与生硬短句。"
        if max_pronouns >= 0
        else ""
    )

    batch_prompt = f"""请一次处理以下 {n} 篇第一部大纲文件，严格按各自模式独立改写，严禁篇间串味、严禁对靠后的篇目偷懒过度缩略或遗漏台词。{extra_pronoun_rule}
【输出格式铁律】必须严格用下列标记包裹全部 {n} 篇完整的新 `.TXT` 纯文本内容（每篇均从 `ID:` 开始到 `核心:` 结束，不要输出任何额外解释或 Markdown 代码块围栏）：

{markers_block}

【本批涉及的角色与NPC档案（已合并去重）】
{entity_ctx or "(无特定档案)"}

{chapters_block}
"""

    raw, dt = client.chat(SYSTEM_BASE, batch_prompt, temperature=0.35, model_override=use_model)
    matches = [
        re.search(rf"<<<CHAPTER_{i+1}_START>>>([\s\S]*?)<<<CHAPTER_{i+1}_END>>>", raw)
        for i in range(n)
    ]

    if not any(matches):
        print(f"    ⚠️ 合批返回 ({dt:.1f}s, {len(raw)}字) 缺少定界标记，自动降级为单篇逐一处理")
        return [
            polish_one_file(client, p, max_fix_rounds=max_fix_rounds, dry_run=dry_run, light_model=light_model, max_pronouns=max_pronouns)
            for p in fps
        ]

    parsed_info = " | ".join(
        f"#{i+1}={len(strip_code_fences(matches[i].group(1)))}字" if matches[i] else f"#{i+1}=缺失"
        for i in range(n)
    )
    print(f"    合批首轮 ({dt:.1f}s): {parsed_info}")

    results = []
    for i in range(n):
        fp, rel, orig = fps[i], rels[i], origs[i]
        if not matches[i]:
            print(f"    ⚠️ [#{i+1}] 标记缺失，降级单篇重跑 ({os.path.basename(fp)[:24]})")
            results.append(polish_one_file(client, fp, max_fix_rounds=max_fix_rounds, dry_run=dry_run, light_model=light_model, max_pronouns=max_pronouns))
            continue

        cand = strip_code_fences(matches[i].group(1))
        errs = validate_candidate(orig, cand, fp, max_pronouns=max_pronouns)
        if not errs:
            pct = (len(cand) - len(orig)) / len(orig) * 100 if orig else 0
            if not dry_run:
                with open(fp, "w", encoding="utf-8", newline="") as f:
                    f.write(cand.rstrip() + "\n")
            print(f"    ✅ [#{i+1}] 通过全部硬校验{'(dry-run未写盘)' if dry_run else '并已落盘'} | {os.path.basename(fp)[:24]} | {len(orig)} -> {len(cand)} ({pct:+.1f}%)")
            results.append((True, []))
        else:
            print(f"    ⚠️ [#{i+1}] 硬校验报错 {len(errs)} 条，转单篇定向微修 ({os.path.basename(fp)[:24]})")
            for e in errs[:4]:
                print(f"       ✗ {e[:110]}")
            fixed_ok = False
            cur_cand, cur_errs = cand, errs
            for rnd in range(max_fix_rounds):
                err_block = "\n".join(f"  {k+1}. {e}" for k, e in enumerate(cur_errs))
                fix_prompt = f"""你刚才输出的改写版本未通过自动化硬校验，请精准修复以下全部问题，并重新输出完整的 `.TXT` 文件纯文本（从 `ID:` 到 `核心:`，不要输出任何额外说明或代码块围栏）：

【必须修复的校验报错】
{err_block}

【原文件锁定参考（头部7字段与首条时空标签必须逐字一致）】
{orig[:600]}

【待修正稿】
{cur_cand}
"""
                fix_model = light_model if (light_model and len(cur_errs) <= 2) else None
                f_raw, f_dt = client.chat(SYSTEM_BASE, fix_prompt, temperature=0.2, model_override=fix_model)
                cur_cand = strip_code_fences(f_raw)
                cur_errs = validate_candidate(orig, cur_cand, fp, max_pronouns=max_pronouns)
                print(f"       [#{i+1} 补修第 {rnd+1} 轮 {f_dt:.1f}s] 候选 {len(cur_cand)} 字 | 报错 {len(cur_errs)} 条")
                if not cur_errs:
                    pct = (len(cur_cand) - len(orig)) / len(orig) * 100 if orig else 0
                    if not dry_run:
                        with open(fp, "w", encoding="utf-8", newline="") as f:
                            f.write(cur_cand.rstrip() + "\n")
                    print(f"       ✅ [#{i+1}] 补修通过并已落盘 | {len(orig)} -> {len(cur_cand)} ({pct:+.1f}%)")
                    fixed_ok = True
                    break
                if len(cur_cand) < 800 and "ID:" not in cur_cand and any(k in cur_cand.lower() for k in ("抱歉", "无法", "不能", "安全", "拒绝", "政策", "sorry", "cannot")):
                    cur_errs = ["MODEL_REFUSED: " + cur_cand[:120]]
                    break
            results.append((fixed_ok, [] if fixed_ok else cur_errs))
    return results


def parse_json_from_text(text):
    t = text.strip()
    m = re.search(r"```(?:json)?\s*([\s\S]*?)```", t)
    if m:
        t = m.group(1).strip()
    start = t.find("{")
    end = t.rfind("}")
    if start != -1 and end != -1 and end > start:
        return json.loads(t[start : end + 1])
    return json.loads(t)


def review_one_file(client, filepath, auto_fix=True, dry_run=False, light_model=None):
    rel = os.path.relpath(filepath, PROJECT_DIR)
    cur_text = read_text(filepath)
    entity_ctx = build_entity_context(cur_text)
    try:
        head_text = subprocess.check_output(
            ["git", "show", f"HEAD:{rel.replace(os.sep, '/')}"],
            cwd=PROJECT_DIR,
        ).decode("utf-8", errors="ignore")
    except Exception:
        head_text = ""

    review_prompt = f"""你是零记忆污染的独立文本审查官，持有与精修者完全一致的评判标准。请审查以下第一部大纲当前版本（必要时对照改前基线核查是否漏损剧情/心理/精彩台词）。

严格检查 5 项（只报真实硬伤矛盾、语言毒源与僵硬台词，严禁要求扩写、加细节或按静态常服报菜名）：
1. 隐性古风/红楼/武侠/旧白话/儿化音残留（把值得永久加入禁词脚本的新词放入 new_gufeng_terms 数组），以及僵硬电报体、不说人话的台词；
2. 破壁元叙事（衔接下一章/上一章等）；
3. 小说化膨胀风险（未脱干净的环境氛围铺陈、纯空景抒情尾句、逐项穿脱/擦拭流程、厘米数值、服装报菜名）；
4. 剧情/心理/精彩活人台词漏损；
5. 真实硬设定冲突（瞳色/武器/体型/年龄/生理常识/物理不可能错误）与格式问题。注意：允许角色随场景更换合情合理的衣着（如训练衬衫、长裙、长袍、睡衣、湿衣等），严禁因为与设定卡常服不同就报错，也严禁要求把简写服装展开成设定卡全套服饰清单；若存在明显的逻辑断层或生硬发车，允许用半句到一句克制补齐氛围铺垫、前戏或必要脱衣衔接，但严禁长篇大论扩写或强塞穿脱/擦拭流程。

【文件路径】{rel}

【本篇涉及的角色与NPC档案】
{entity_ctx or "(无特定档案)"}

【改前基线参考（用于防剧情漏损核对）】
{head_text[:3000] if head_text else "(无)"}

【当前待审全文】
{cur_text}

请仅输出一个严格合法的 JSON 对象（不要输出其他文字）：
{{
  "passed": true或false,
  "issues": ["具体问题1（注明段落号与改法）", ...],
  "new_gufeng_terms": ["值得加入禁词表的新古风词1", ...],
  "comment": "一句话总评"
}}
"""
    print(f"\n🔍 [Review] {rel}")
    is_free_explore = "总情境数: 自由探索章节" in cur_text
    rev_model = light_model if (light_model and is_free_explore) else None
    raw, dt = client.chat(SYSTEM_BASE, review_prompt, temperature=0.2, model_override=rev_model)
    try:
        res = parse_json_from_text(raw)
    except Exception as e:
        print(f"    ⚠️ 审查 JSON 解析失败 ({dt:.1f}s): {e} | 原始前120字: {raw[:120]!r}")
        return False, [], []

    passed = bool(res.get("passed"))
    issues = [str(x).strip() for x in (res.get("issues") or []) if str(x).strip()]
    new_terms = [str(x).strip() for x in (res.get("new_gufeng_terms") or []) if str(x).strip()]
    print(f"    审查完成 ({dt:.1f}s): passed={passed} | 问题 {len(issues)} 条 | 新挖禁词 {new_terms} | {res.get('comment','')[:80]}")
    for it in issues:
        print(f"       • {it[:120]}")

    if (not passed or issues) and auto_fix:
        # 串行定向返工
        issue_lines = "\n".join(f"  {i+1}. {it}" for i, it in enumerate(issues))
        fix_prompt = f"""请严格针对独立审查官指出的以下问题，对这份第一部大纲做精准定向修改（不改动没问题的段落，严禁改头部 7 字段与首条时空标签），仅输出完整的新 `.TXT` 文件纯文本（从 `ID:` 到 `核心:`，不要输出额外说明或代码块围栏）：

【独立审查官指出的问题】
{issue_lines}

【当前原文】
{cur_text}
"""
        cand = cur_text
        last_errs = []
        for rnd in range(2):
            fix_model = light_model if (light_model and len(issues) <= 2) else None
            if rnd == 0:
                f_raw, f_dt = client.chat(SYSTEM_BASE, fix_prompt, temperature=0.25, model_override=fix_model)
            else:
                eb = "\n".join(f"  {i+1}. {e}" for i, e in enumerate(last_errs))
                f_raw, f_dt = client.chat(
                    SYSTEM_BASE,
                    f"上一轮定向返工未通过硬校验，请修复以下报错并重新输出完整 `.TXT`（不要代码块围栏）：\n{eb}\n\n【上一轮输出】\n{cand}",
                    temperature=0.15,
                    model_override=light_model if (light_model and len(last_errs) <= 2) else None,
                )
            cand = strip_code_fences(f_raw)
            last_errs = validate_candidate(cur_text, cand, filepath)
            print(f"    [返工第 {rnd+1} 轮 {f_dt:.1f}s] 硬校验报错 {len(last_errs)} 条")
            if not last_errs:
                if not dry_run:
                    with open(filepath, "w", encoding="utf-8", newline="") as f:
                        f.write(cand.rstrip() + "\n")
                print(f"    ✅ 定向返工通过硬校验{'(dry-run)' if dry_run else '并已落盘'}")
                return True, issues, new_terms
            for e in last_errs[:4]:
                print(f"       ✗ {e[:110]}")
        print("    ❌ 定向返工未通过硬校验，保留原文件")
        return False, issues, new_terms

    return True, issues, new_terms


def review_batch_files(client, fps, auto_fix=True, dry_run=False, light_model=None, max_pronouns=-1):
    """单次 API 调用独立挑刺 2~6 篇（仅输出紧凑 JSON，未通过篇目再合批定向返工，大幅省调用次数）"""
    n = len(fps)
    rels = [os.path.relpath(p, PROJECT_DIR) for p in fps]
    texts = [read_text(p) for p in fps]
    entity_ctx = build_entity_context("\n".join(texts))

    chapters_block = "\n\n".join(
        f"==================== 第 {i+1} 篇：{rels[i]} ====================\n{texts[i]}"
        for i in range(n)
    )

    review_prompt = f"""你是零记忆污染的独立文本审查官，持有与精修者完全一致的评判标准。请逐篇严格审查以下 {n} 篇第一部大纲（连贯章节请同时核查衔接一致性）。

每篇严格检查 6 项（只报真实硬伤矛盾、语言毒源或明显不说人话的僵硬台词，严禁吹毛求疵，严禁要求扩写/加细节/脑补，更不要写正面夸奖）：
1. 隐性古风/红楼/武侠/旧白话/说书腔（XX道：）/儿化音残留（把值得永久加入禁词脚本的新词统一汇总进顶层 new_gufeng_terms），以及早期草稿僵硬电报体、不说人话的台词；
2. 破壁元叙事（衔接下一章/上一章等）与残留字段；
3. 小说化膨胀风险（未脱干净的纯空景抒情尾句、逐项穿脱/擦拭流程、厘米数值、私自照搬档案罩杯字母、设定卡服装报菜名）；
4. 旁白引号外模糊代词“他/她”泛滥（正常应直呼角色本名，避免指代混乱）；
5. 真实硬设定冲突（瞳色/武器/体型/年龄/称谓层级/生理常识如女性绝无喉结、男主绝不间接吞精、菲娜无任何法杖、矮人三兄弟平辈称大哥二哥）。【服装豁免铁律】角色完全可以按场景穿合情合理的衣物（训练衬衫、连衣裙、长裙、长袍、睡袍、湿衣等），严禁只因与档案常服不同就报错，更严禁建议把简写衣着（如“黑紫哥德连衣裙”）展开成档案式全套服饰清单；
6. 相邻章节之间明显的剧情/时间线/状态硬矛盾、生硬断层或物理不可能穿帮。【大纲精炼补齐边界】允许针对真实逻辑断层或过于突兀的开场提出简短克制（半句到一句）的逻辑对齐、氛围铺垫、前戏或必要脱衣衔接建议，但严禁要求长篇大论扩写、脑补无关新剧情或逐项穿脱/擦拭流程。

【本批涉及的角色与NPC档案（已合并去重）】
{entity_ctx or "(无特定档案)"}

{chapters_block}

请仅输出一个严格合法的 JSON 对象（不要输出其他文字）：
{{
  "results": [
    {{"index": 1, "passed": true, "issues": []}},
    ...共 {n} 项，按 1..{n} 顺序对应全部 {n} 篇
  ],
  "new_gufeng_terms": ["值得永久加入禁词脚本的新古风/红楼/儿化音词（无则空数组）"]
}}
"""
    print(f"\n🔍 [Review·合批×{n}] " + " | ".join(os.path.basename(p)[:18] for p in fps))
    raw, dt = client.chat(SYSTEM_BASE, review_prompt, temperature=0.2, model_override=None)
    try:
        res = parse_json_from_text(raw)
    except Exception as e:
        print(f"    ⚠️ 合批审查 JSON 解析失败 ({dt:.1f}s): {e} | 降级单篇逐一审查")
        out = []
        for p in fps:
            out.append(review_one_file(client, p, auto_fix=auto_fix, dry_run=dry_run, light_model=light_model))
        return out

    new_terms = [str(x).strip() for x in (res.get("new_gufeng_terms") or []) if str(x).strip()]
    items_by_idx = {}
    for item in (res.get("results") or []):
        try:
            items_by_idx[int(item.get("index"))] = item
        except Exception:
            pass

    print(f"    合批审查完成 ({dt:.1f}s) | 新挖禁词: {new_terms}")
    per_file = []
    need_fix = []
    for i in range(n):
        it = items_by_idx.get(i + 1)
        if not it:
            print(f"    ⚠️ [#{i+1}] 缺少审查条目，降级单篇审查: {rels[i]}")
            per_file.append(review_one_file(client, fps[i], auto_fix=auto_fix, dry_run=dry_run, light_model=light_model))
            continue
        passed = bool(it.get("passed"))
        issues = [str(x).strip() for x in (it.get("issues") or []) if str(x).strip()]
        if passed and not issues:
            print(f"    ✅ [#{i+1}] 通过 | {os.path.basename(fps[i])[:26]}")
            per_file.append((True, [], new_terms if i == 0 else []))
        else:
            print(f"    ⚠️ [#{i+1}] 发现 {len(issues)} 处问题 | {os.path.basename(fps[i])[:26]}")
            for iss in (issues if not auto_fix else issues[:5]):
                print(f"       • {iss if not auto_fix else iss[:115]}")
            per_file.append(None)
            need_fix.append((i, issues))

    if need_fix and auto_fix:
        # 将未通过的篇目合批返工（每次最多 3 篇且合计 <= 4500 字）
        f_pos = 0
        while f_pos < len(need_fix):
            chunk = []
            acc = 0
            while f_pos < len(need_fix) and len(chunk) < 3:
                idx_i, iss_i = need_fix[f_pos]
                if chunk and acc + len(texts[idx_i]) > 4500:
                    break
                chunk.append((idx_i, iss_i))
                acc += len(texts[idx_i])
                f_pos += 1

            k = len(chunk)
            markers = "\n\n".join(
                f"<<<FIX_{j+1}_START>>>\n（第 {j+1} 篇完整修正后纯文本）\n<<<FIX_{j+1}_END>>>"
                for j in range(k)
            )
            blocks = "\n\n".join(
                f"==================== 待修第 {j+1} 篇：{rels[idx_i]} ====================\n"
                f"【必须精准修复的问题】\n" + "\n".join(f"  - {x}" for x in iss_i) +
                f"\n【当前原文】\n{texts[idx_i]}"
                for j, (idx_i, iss_i) in enumerate(chunk)
            )
            fix_prompt = f"""请严格针对独立审查官指出的真实硬伤、逻辑断层与不说人话问题，对以下 {k} 篇第一部大纲做克制精准的定向修改（不改动无问题的段落，严禁改头部 7 字段与首条时空标签，严禁把简写服装展开成设定卡全套清单或用静态常服强覆场景合情衣物；若需补齐逻辑通顺度、简短氛围铺垫、前戏或必要脱衣衔接，控制在半句到一句的精炼骨架内，严禁长篇大论扩写成小说；若某条意见属于强改场景衣着或过度加戏，直接忽略）。
必须用下列标记包裹每篇完整新 `.TXT` 纯文本（从 `ID:` 到 `核心:`，不要代码块围栏）：

{markers}

{blocks}
"""
            f_raw, f_dt = client.chat(SYSTEM_BASE, fix_prompt, temperature=0.22, model_override=light_model)
            print(f"    [合批定向返工×{k} ({f_dt:.1f}s | 模型={light_model or client.model})]")
            for j, (idx_i, iss_i) in enumerate(chunk):
                fp_i, orig_i = fps[idx_i], texts[idx_i]
                m = re.search(rf"<<<FIX_{j+1}_START>>>([\s\S]*?)<<<FIX_{j+1}_END>>>", f_raw)
                cand = strip_code_fences(m.group(1)) if m else ""
                errs = validate_candidate(orig_i, cand, fp_i, max_pronouns=max_pronouns) if cand else ["缺少定界标记"]
                if not errs:
                    if not dry_run:
                        with open(fp_i, "w", encoding="utf-8", newline="") as f:
                            f.write(cand.rstrip() + "\n")
                    print(f"       ✅ [#{idx_i+1}] 返工通过并落盘 | {os.path.basename(fp_i)[:24]} | {len(orig_i)} -> {len(cand)}")
                    per_file[idx_i] = (True, iss_i, new_terms if idx_i == 0 else [])
                else:
                    print(f"       ⚠️ [#{idx_i+1}] 返工报错 {len(errs)} 条，转单篇补修")
                    # 单篇再补 1 轮
                    eb = "\n".join(f"  {t+1}. {e}" for t, e in enumerate(errs))
                    r_raw, r_dt = client.chat(
                        SYSTEM_BASE,
                        f"请修复以下校验报错并输出完整 `.TXT`（从 `ID:` 到 `核心:`，不要代码块围栏）：\n{eb}\n\n【原锁定头参考】\n{orig_i[:500]}\n\n【待修稿】\n{cand or orig_i}",
                        temperature=0.18,
                        model_override=light_model,
                    )
                    cand2 = strip_code_fences(r_raw)
                    errs2 = validate_candidate(orig_i, cand2, fp_i, max_pronouns=max_pronouns)
                    if not errs2:
                        if not dry_run:
                            with open(fp_i, "w", encoding="utf-8", newline="") as f:
                                f.write(cand2.rstrip() + "\n")
                        print(f"       ✅ [#{idx_i+1}] 二轮补修通过 ({r_dt:.1f}s) | {len(orig_i)} -> {len(cand2)}")
                        per_file[idx_i] = (True, iss_i, new_terms if idx_i == 0 else [])
                    else:
                        print(f"       ❌ [#{idx_i+1}] 返工未过硬校验，保留原文件: {errs2[0][:90]}")
                        per_file[idx_i] = (False, iss_i, new_terms if idx_i == 0 else [])
    else:
        for idx_i, iss_i in need_fix:
            per_file[idx_i] = (False, iss_i, new_terms if idx_i == 0 else [])

    return per_file


def collect_targets(args, skip_set=None):
    skip_set = skip_set or set()
    if args.files or args.files_from:
        raw_list = list(args.files or [])
        if args.files_from:
            with open(args.files_from, "r", encoding="utf-8") as ff:
                for line in ff:
                    s = line.strip()
                    if s and not s.startswith("#"):
                        raw_list.append(s)
        out = []
        for f in raw_list:
            p = f if os.path.isabs(f) else os.path.join(PROJECT_DIR, f)
            if os.path.exists(p):
                rel = os.path.relpath(p, PROJECT_DIR)
                if args.files_from and rel in skip_set:
                    continue
                out.append(p)
            else:
                print(f"⚠️ 文件不存在已跳过: {f}")
        if args.limit and args.limit > 0:
            out = out[: args.limit]
        return out

    stages = args.stages or []
    files = []
    skipped_refused = 0
    for st in stages:
        for fp in sorted(glob.glob(os.path.join(STORY_DIR, st, "*.TXT"))):
            if os.path.basename(fp).startswith("_"):
                continue
            # 严格遵守《第一部大纲读者审读工作流与提示词.md》：自由探索章节直接跳过，绝不送进 AI 重写
            if "自由探索——" in os.path.basename(fp) or "总情境数: 自由探索章节" in read_text(fp, limit=400):
                continue
            rel = os.path.relpath(fp, PROJECT_DIR)
            if rel in skip_set:
                skipped_refused += 1
                continue
            if args.only_hits:
                _, iss = sp1.audit_part1_file(fp)
                if not iss:
                    continue
            files.append(fp)
    if skipped_refused:
        print(f"已从断点自动跳过此前拒答文件 {skipped_refused} 篇（传 --retry-refused 可重跑）")
    if args.limit and args.limit > 0:
        files = files[: args.limit]
    return files


def main():
    parser = argparse.ArgumentParser(description="调用酒馆 API 严格串行精修/挑刺第一部大纲")
    parser.add_argument("--mode", choices=["polish", "review", "both"], default="both", help="polish=精修 | review=独立挑刺+返工 | both=先精修再挑刺")
    parser.add_argument("--stages", nargs="+", help="按阶段目录筛选，例如 6：放纵 5：享受和掌控")
    parser.add_argument("--files", nargs="+", help="指定具体文件路径（相对项目根或绝对路径）")
    parser.add_argument("--files-from", type=str, default=None, help="从文本文件逐行读取待处理路径（支持断点跳过）")
    parser.add_argument("--only-hits", action="store_true", help="仅处理 scan_part1_diseases.py 命中的文件")
    parser.add_argument("--limit", type=int, default=0, help="最多处理前 N 篇（0=不限）")
    parser.add_argument("--batch-size", type=int, choices=[1, 2, 3], default=1, help="精修单次 API 调用处理篇数（1=单篇，2~3=智能合批提速）")
    parser.add_argument("--review-batch-size", type=int, choices=range(1, 13), default=1, help="独立挑刺单次 API 调用审查篇数（1=单篇，支持 2~12 阶梯实测）")
    parser.add_argument("--reasoning-effort", type=str, default="high", help="思考档位参数（默认 high；传空字符串则不发该字段）")
    parser.add_argument("--max-pronouns", type=int, default=-1, help="旁白引号外“他/她”硬上限（-1=仅拦截比原文增超2处；>=0=强制全篇<=N处）")
    parser.add_argument("--model", type=str, default=None, help="覆盖主力模型名（默认读取酒馆当前 custom_model）")
    parser.add_argument("--light-model", type=str, default="假流式-pg-gemini-helium", help="简单任务分流用的轻量模型名（设为空字符串禁用）")
    parser.add_argument("--delay", type=float, default=5.0, help="串行请求冷却秒数（默认 5.0）")
    parser.add_argument("--timeout", type=int, default=240, help="单次请求超时秒数（默认 240）")
    parser.add_argument("--no-stream", action="store_true", help="禁用 SSE 流式解析")
    parser.add_argument("--no-auto-fix", action="store_true", help="独立挑刺仅诊断不调模型自动返工（省去返工 API 额度）")
    parser.add_argument("--dry-run", action="store_true", help="试跑校验但不写回原文件")
    parser.add_argument("--state-file", type=str, default=None, help="断点续跑进度文件路径（自动跳过已成功篇目）")
    parser.add_argument("--retry-refused", action="store_true", help="强制重试此前记录为 MODEL_REFUSED 的文件（默认跳过）")
    parser.add_argument("--stop-file", type=str, default=None, help="优雅停止标志文件：若存在则在当前单篇完成后立即退出")
    parser.add_argument("--report-out", type=str, default=None, help="输出汇总 JSON 报告路径（含新挖禁词与失败列表）")
    args = parser.parse_args()

    endpoint, model, api_key = load_st_api_config(model_override=args.model)
    light_model = (args.light_model or "").strip() or None
    print("=" * 70)
    print(f" 第一部大纲酒馆 API 严格串行作业 | 模式={args.mode} | 合批={args.batch_size} | 思考档位={args.reasoning_effort or '默认'} | 冷却={args.delay}s")
    print(f" 端点={endpoint} | 主力={model} | 轻量={light_model or '关闭'} | 流式={'关' if args.no_stream else '开'}")
    print("=" * 70)

    state = {"polish_done": [], "review_done": [], "new_gufeng_terms": [], "failed": []}
    if args.state_file and os.path.exists(args.state_file):
        try:
            with open(args.state_file, "r", encoding="utf-8") as sf:
                state.update(json.load(sf))
        except Exception:
            pass

    def save_state():
        if not args.state_file:
            return
        os.makedirs(os.path.dirname(os.path.abspath(args.state_file)), exist_ok=True)
        with open(args.state_file, "w", encoding="utf-8") as sf:
            json.dump(state, sf, ensure_ascii=False, indent=2)

    refused_set = set()
    if not args.retry_refused:
        for item in state.get("failed", []):
            errs = item.get("errors") or []
            if any("MODEL_REFUSED" in str(e) for e in errs):
                refused_set.add(item.get("file"))
    if args.mode == "review" and not args.files:
        refused_set.update(state.get("review_done", []))
    elif args.mode == "polish" and not args.files:
        refused_set.update(state.get("polish_done", []))

    targets = collect_targets(args, skip_set=refused_set)
    print(f"锁定目标文件: {len(targets)} 篇 (已有断点记录: polish={len(state['polish_done'])}, review={len(state['review_done'])})")
    if not targets:
        return

    client = SerialAPIClient(endpoint, model, api_key, delay=args.delay, timeout=args.timeout, use_stream=not args.no_stream, reasoning_effort=args.reasoning_effort)

    ok_polish, fail_polish = [], []
    ok_review, fail_review = [], []
    all_new_terms = list(state.get("new_gufeng_terms", []))
    consecutive_empty = 0

    pos = 0
    total_n = len(targets)
    while pos < total_n:
        if args.stop_file and os.path.exists(args.stop_file):
            print(f"\n🛑 检测到优雅停止标志文件 {args.stop_file}，在发起新请求前安全退出。")
            break

        # 智能多篇合批模式（2~3篇，自动按字数上限与高敏隔离贪心成组）
        if args.mode == "polish" and args.batch_size >= 2:
            max_chars = 4200 if args.batch_size == 2 else 5400
            group_fps, group_rels = [], []
            acc_chars = 0
            k = pos
            while k < total_n and len(group_fps) < args.batch_size:
                cand_fp = targets[k]
                cand_rel = os.path.relpath(cand_fp, PROJECT_DIR)
                if cand_rel in state["polish_done"]:
                    break
                cand_txt = read_text(cand_fp)
                if is_high_risk_refusal(cand_txt):
                    break
                if group_fps and acc_chars + len(cand_txt) > max_chars:
                    break
                group_fps.append(cand_fp)
                group_rels.append(cand_rel)
                acc_chars += len(cand_txt)
                k += 1

            if len(group_fps) >= 2:
                print(f"\n[{pos+1}-{pos+len(group_fps)}/{total_n}] ─────────────────────────────────────────────")
                try:
                    batch_res = polish_batch_files(client, group_fps, max_fix_rounds=2, dry_run=args.dry_run, light_model=light_model, max_pronouns=args.max_pronouns)
                    consecutive_empty = 0
                except RuntimeError as e:
                    if "API 返回空内容" in str(e):
                        consecutive_empty += 1
                        print(f"    ⏭️ 合批连续返回空内容，跳过本组并保留原文件")
                        if consecutive_empty >= 2:
                            print("    🛑 连续 2 次返回空内容，疑似上游通道异常，安全中止批次！")
                            break
                        pos += len(group_fps)
                        continue
                    raise
                for rel_i, (ok_i, errs_i) in zip(group_rels, batch_res):
                    if ok_i:
                        ok_polish.append(rel_i)
                        state["polish_done"].append(rel_i)
                    else:
                        fail_polish.append({"file": rel_i, "errors": errs_i})
                        state["failed"].append({"mode": "polish", "file": rel_i, "errors": errs_i[:3]})
                save_state()
                pos += len(group_fps)
                continue

        # 智能多篇合批独立挑刺模式（仅在 review 模式且 review_batch_size >= 2 时启用）
        if args.mode == "review" and args.review_batch_size >= 2:
            max_rev_chars = max(7800, 1550 * args.review_batch_size)
            group_fps, group_rels = [], []
            acc_chars = 0
            k = pos
            while k < total_n and len(group_fps) < args.review_batch_size:
                cand_fp = targets[k]
                cand_rel = os.path.relpath(cand_fp, PROJECT_DIR)
                if cand_rel in state["review_done"]:
                    break
                cand_txt = read_text(cand_fp)
                if is_high_risk_refusal(cand_txt):
                    break
                if group_fps and acc_chars + len(cand_txt) > max_rev_chars:
                    break
                group_fps.append(cand_fp)
                group_rels.append(cand_rel)
                acc_chars += len(cand_txt)
                k += 1

            if len(group_fps) >= 2:
                print(f"\n[{pos+1}-{pos+len(group_fps)}/{total_n}] ─────────────────────────────────────────────")
                try:
                    rev_res = review_batch_files(client, group_fps, auto_fix=not args.no_auto_fix, dry_run=args.dry_run, light_model=light_model, max_pronouns=args.max_pronouns)
                    consecutive_empty = 0
                except RuntimeError as e:
                    if "API 返回空内容" in str(e):
                        consecutive_empty += 1
                        print("    ⏭️ 合批挑刺返回空内容，跳过本组")
                        if consecutive_empty >= 2:
                            print("    🛑 连续 2 次返回空内容，疑似上游通道异常，安全中止批次！")
                            break
                        pos += len(group_fps)
                        continue
                    raise
                for rel_i, (ok_i, issues_i, terms_i) in zip(group_rels, rev_res):
                    all_new_terms.extend(terms_i)
                    state["new_gufeng_terms"] = sorted(set(all_new_terms))
                    if ok_i:
                        ok_review.append(rel_i)
                        state["review_done"].append(rel_i)
                    else:
                        fail_review.append({"file": rel_i, "issues": issues_i})
                        if not args.no_auto_fix:
                            state["failed"].append({"mode": "review", "file": rel_i, "issues": issues_i[:3]})
                save_state()
                pos += len(group_fps)
                continue

        fp = targets[pos]
        idx = pos + 1
        pos += 1
        rel = os.path.relpath(fp, PROJECT_DIR)
        print(f"\n[{idx}/{total_n}] ─────────────────────────────────────────────")
        if args.mode in ("polish", "both"):
            if rel in state["polish_done"]:
                print(f"⏭️ [Polish] 已在断点记录中完成，跳过: {rel}")
                ok_polish.append(rel)
            else:
                try:
                    ok, errs = polish_one_file(client, fp, max_fix_rounds=2, dry_run=args.dry_run, light_model=light_model, max_pronouns=args.max_pronouns)
                    consecutive_empty = 0
                except RuntimeError as e:
                    msg = str(e)
                    if "API 返回空内容" in msg:
                        consecutive_empty += 1
                        print(f"    ⏭️ 单篇连续返回空内容（疑似静默拦截或通道波动），跳过并保留原文件: {rel}")
                        ok, errs = False, ["CHANNEL_EMPTY: API返回空内容"]
                        if consecutive_empty >= 2:
                            print("    🛑 连续 2 篇返回空内容，疑似上游通道异常，安全中止批次（不标记永久拒答）！")
                            fail_polish.append({"file": rel, "errors": errs})
                            save_state()
                            break
                    else:
                        raise
                if ok:
                    ok_polish.append(rel)
                    state["polish_done"].append(rel)
                    save_state()
                else:
                    fail_polish.append({"file": rel, "errors": errs})
                    state["failed"].append({"mode": "polish", "file": rel, "errors": errs[:3]})
                    save_state()
                    if args.mode == "both":
                        continue
        if args.mode in ("review", "both"):
            if rel in state["review_done"]:
                print(f"⏭️ [Review] 已在断点记录中完成，跳过: {rel}")
                ok_review.append(rel)
            else:
                try:
                    ok, issues, new_terms = review_one_file(client, fp, auto_fix=not args.no_auto_fix, dry_run=args.dry_run, light_model=light_model)
                    consecutive_empty = 0
                except RuntimeError as e:
                    if "API 返回空内容" in str(e):
                        consecutive_empty += 1
                        print(f"    ⏭️ 单篇挑刺连续返回空内容，跳过并保留原文件: {rel}")
                        fail_review.append({"file": rel, "issues": ["CHANNEL_EMPTY: API返回空内容"]})
                        if consecutive_empty >= 2:
                            print("    🛑 连续 2 篇返回空内容，疑似上游通道异常，安全中止批次！")
                            save_state()
                            break
                        continue
                    raise
                all_new_terms.extend(new_terms)
                state["new_gufeng_terms"] = sorted(set(all_new_terms))
                if ok:
                    ok_review.append(rel)
                    state["review_done"].append(rel)
                else:
                    fail_review.append({"file": rel, "issues": issues})
                    state["failed"].append({"mode": "review", "file": rel, "issues": issues[:3]})
                save_state()

    uniq_terms = sorted(set(t for t in all_new_terms if t))
    print("\n" + "=" * 70)
    print(f" 串行作业完成 | API 总调用: {client.total_calls} 次")
    if args.mode in ("polish", "both"):
        print(f"   精修: 成功 {len(ok_polish)} 篇 | 失败 {len(fail_polish)} 篇")
    if args.mode in ("review", "both"):
        print(f"   挑刺: 成功 {len(ok_review)} 篇 | 失败 {len(fail_review)} 篇")
        print(f"   新挖禁词 ({len(uniq_terms)} 个): {uniq_terms}")
    print("=" * 70)

    if args.report_out:
        os.makedirs(os.path.dirname(os.path.abspath(args.report_out)), exist_ok=True)
        with open(args.report_out, "w", encoding="utf-8") as f:
            json.dump(
                {
                    "model": model,
                    "total_calls": client.total_calls,
                    "ok_polish": ok_polish,
                    "fail_polish": fail_polish,
                    "ok_review": ok_review,
                    "fail_review": fail_review,
                    "new_gufeng_terms": uniq_terms,
                },
                f,
                ensure_ascii=False,
                indent=2,
            )


if __name__ == "__main__":
    main()
