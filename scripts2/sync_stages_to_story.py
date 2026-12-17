# -*- coding: utf-8 -*-
"""
sync_stages_to_story.py — 将第二部 14 幕 77 份分阶段详规无损提取为 docs2/story/ 章节 TXT
并生成 docs2/story/_chapter_timeline.json（圣光历 12 月 × 30 天制时间轴元数据）。

提取原则：
- 1 阶段 = 1 章（第 1 章 ~ 第 77 章）
- 仅提取章节大标题与《二、情境推进》正文（剔除顶部母案链接、一、本阶段设定表格、三、接口交接说明）
- 圣光历历法：一年 12 个月，每月固定 30 天（1~30 日均合法）

用法：
    python scripts2/sync_stages_to_story.py
"""

import glob
import json
import os
import re
import shutil

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
STAGES_ROOT = os.path.join(PROJECT_DIR, "方案", "第二部", "主线与世界扩充方案", "分阶段详规")
STORY_OUT_DIR = os.path.join(PROJECT_DIR, "docs2", "story")
TIMELINE_OUT = os.path.join(STORY_OUT_DIR, "_chapter_timeline.json")

CN_DIGITS = {"一": 1, "二": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9}


def parse_cn_num(s: str) -> int:
    s = s.strip()
    if s.isdigit():
        return int(s)
    if s == "十":
        return 10
    if s.startswith("十"):
        return 10 + CN_DIGITS.get(s[1:], 0)
    if s.endswith("十"):
        return CN_DIGITS.get(s[0], 0) * 10
    if "十" in s:
        a, b = s.split("十", 1)
        return CN_DIGITS.get(a, 0) * 10 + CN_DIGITS.get(b, 0)
    return CN_DIGITS.get(s, 0)


def validate_holy_cal(year: int, month: int, day: int, hour: int, minute: int) -> str:
    """校验圣光历日期时间并返回零填充标准串 YYYY-MM-DD HH:MM（字典序即时间序）。"""
    if not (1 <= month <= 12 and 1 <= day <= 30 and 0 <= hour <= 23 and 0 <= minute <= 59):
        raise ValueError(f"非法圣光历时间: {year}-{month:02d}-{day:02d} {hour:02d}:{minute:02d}")
    return f"{year:04d}-{month:02d}-{day:02d} {hour:02d}:{minute:02d}"


def extract_timestamps(text: str):
    """提取正文中所有【圣光历... ｜ 地点】时间戳，返回 ['YYYY-MM-DD HH:MM', ...]。"""
    pattern = re.compile(
        r"【([^】|｜]+)[|｜][^】]+】"
    )
    dt_re = re.compile(r"(\d{4})年\s*(\d{1,2})月(\d{1,2})日[^\d]*(\d{1,2})[:：](\d{2})")
    results = []
    for m in pattern.finditer(text):
        left = m.group(1).strip()
        dm = dt_re.search(left)
        if not dm:
            continue
        y, mo, d, h, mi = map(int, dm.groups())
        results.append(validate_holy_cal(y, mo, d, h, mi))
    return results


def sanitize_filename(name: str) -> str:
    return re.sub(r'[\\/:*?"<>|]', "", name).strip()


def extract_stage(filepath: str):
    bn = os.path.basename(filepath)
    act_dir = os.path.basename(os.path.dirname(filepath))
    m_num = re.match(r"阶段([一二三四五六七八九十\d]+)_", bn)
    if not m_num:
        raise ValueError(f"无法识别阶段编号: {filepath}")
    chap_id = parse_cn_num(m_num.group(1))

    with open(filepath, "r", encoding="utf-8") as f:
        raw = f.read().replace("\r\n", "\n")

    # 1. 提取 H1 大标题
    m_h1 = re.search(r"^#\s+(.+)$", raw, re.MULTILINE)
    if not m_h1:
        raise ValueError(f"缺少一级标题: {filepath}")
    h1_full = m_h1.group(1).strip()
    if "：" in h1_full:
        title = h1_full.split("：", 1)[1].strip()
    elif ":" in h1_full:
        title = h1_full.split(":", 1)[1].strip()
    else:
        title = h1_full
    title = re.sub(r"详规$", "", title).strip()

    # 2. 提取《二、...》情境推进正文，截断于《三、...》之前
    m_sec2 = re.search(r"^##\s+二[、.．\s][^\n]*\n", raw, re.MULTILINE)
    if not m_sec2:
        raise ValueError(f"缺少《二、》章节: {filepath}")
    after_sec2 = raw[m_sec2.end():]

    m_sec3 = re.search(r"^##\s+三[、.．\s]", after_sec2, re.MULTILINE)
    body = after_sec2[:m_sec3.start()] if m_sec3 else after_sec2

    # 清理末尾多余分隔线与空行
    body = body.strip()
    while body.endswith("---"):
        body = body[:-3].strip()

    # 3. 提取本段内所有时间戳，以及最后一个剧情点（最后一个 ### 小节）的首个时间戳
    ts_list = extract_timestamps(body)
    if not ts_list:
        raise ValueError(f"阶段 {chap_id} ({bn}) 情境推进正文未提取到圣光历时间戳")

    h3_matches = list(re.finditer(r"^###\s+.+$", body, re.MULTILINE))
    if not h3_matches:
        raise ValueError(f"阶段 {chap_id} ({bn}) 情境推进正文缺少 ### 剧情点标题")
    last_plot_body = body[h3_matches[-1].start():]
    last_plot_ts = extract_timestamps(last_plot_body)
    if not last_plot_ts:
        raise ValueError(f"阶段 {chap_id} ({bn}) 最后一个剧情点未提取到圣光历时间戳")

    start_time = ts_list[0]
    preview_time = last_plot_ts[0]
    end_time = ts_list[-1]
    if not (start_time <= preview_time <= end_time):
        raise ValueError(
            f"阶段 {chap_id} ({bn}) 章内时间异常: start={start_time}, preview={preview_time}, end={end_time}"
        )

    return {
        "chapter": chap_id,
        "title": title,
        "act_dir": act_dir,
        "start_time": start_time,
        "preview_time": preview_time,
        "end_time": end_time,
        "event_count": len(ts_list),
        "body": body,
        "source_file": os.path.relpath(filepath, PROJECT_DIR).replace("\\", "/"),
    }


def main():
    stage_files = sorted(glob.glob(os.path.join(STAGES_ROOT, "**", "阶段*_*.md"), recursive=True))
    if not stage_files:
        raise RuntimeError(f"未在 {STAGES_ROOT} 下找到阶段详规文件")

    chapters = [extract_stage(fp) for fp in stage_files]
    chapters.sort(key=lambda c: c["chapter"])

    # 校验连续编号 1..N
    expected_ids = list(range(1, len(chapters) + 1))
    actual_ids = [c["chapter"] for c in chapters]
    if actual_ids != expected_ids:
        raise RuntimeError(f"章节编号不连续! 期望 1..{len(chapters)}，实际: {actual_ids}")

    # 校验全局时间单调递增（零填充 YYYY-MM-DD HH:MM 字典序即时间序）
    for i in range(1, len(chapters)):
        prev_c = chapters[i - 1]
        cur_c = chapters[i]
        if cur_c["start_time"] < prev_c["end_time"]:
            raise RuntimeError(
                f"跨章时间倒流: 第{prev_c['chapter']}章末({prev_c['end_time']}) > "
                f"第{cur_c['chapter']}章首({cur_c['start_time']})"
            )

    # 清理旧的幕次子目录（保留 docs2/story/_character_attributes.txt 等根目录索引文件）
    os.makedirs(STORY_OUT_DIR, exist_ok=True)
    for entry in os.listdir(STORY_OUT_DIR):
        p = os.path.join(STORY_OUT_DIR, entry)
        if os.path.isdir(p) and re.match(r"^\d{2}_", entry):
            shutil.rmtree(p)

    # 写入各章 TXT
    timeline_records = []
    for i, c in enumerate(chapters):
        act_out_dir = os.path.join(STORY_OUT_DIR, c["act_dir"])
        os.makedirs(act_out_dir, exist_ok=True)

        safe_title = sanitize_filename(c["title"])
        out_fp = os.path.join(act_out_dir, f"{c['chapter']}：{safe_title}.TXT")
        txt_content = (
            f"ID: {c['chapter']}\n"
            f"名称: {c['title']}\n"
            f"起始时间: {c['start_time']}\n"
            f"预告时间: {c['preview_time']}\n"
            f"结束时间: {c['end_time']}\n"
            f"故事大纲:\n"
            f"{c['body']}\n"
        )
        with open(out_fp, "w", encoding="utf-8", newline="\n") as f:
            f.write(txt_content)

        next_c = chapters[i + 1] if i + 1 < len(chapters) else None
        timeline_records.append({
            "chapter": c["chapter"],
            "title": c["title"],
            "start_time": c["start_time"],
            "preview_time": c["preview_time"],
            "end_time": c["end_time"],
            "next_start_time": next_c["start_time"] if next_c else None,
            "event_count": c["event_count"],
        })

    timeline_payload = {
        "total_chapters": len(timeline_records),
        "chapters": timeline_records,
    }
    with open(TIMELINE_OUT, "w", encoding="utf-8", newline="\n") as f:
        json.dump(timeline_payload, f, ensure_ascii=False, indent=2)
        f.write("\n")

    print(f"[OK] 成功转换 {len(chapters)} 章至 {os.path.relpath(STORY_OUT_DIR, PROJECT_DIR)}")
    print(f"[OK] 已生成时间轴元数据: {os.path.relpath(TIMELINE_OUT, PROJECT_DIR)}")
    print(f"     首章: 第1章 {chapters[0]['title']} ({chapters[0]['start_time']} | 预告 {chapters[0]['preview_time']} | 结束 {chapters[0]['end_time']})")
    print(f"     终章: 第{chapters[-1]['chapter']}章 {chapters[-1]['title']} ({chapters[-1]['start_time']} | 预告 {chapters[-1]['preview_time']} | 结束 {chapters[-1]['end_time']})")


if __name__ == "__main__":
    main()
