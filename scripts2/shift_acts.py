#!/usr/bin/env python3
"""Mechanical Holy Light Calendar shifter and timeline verifier for Acts 1..14."""

from __future__ import annotations

import argparse
import os
import re
import sys
from typing import Dict, List, Optional, Tuple

DEFAULT_BASE = os.path.join("方案", "第二部", "主线与世界扩充方案", "分阶段详规")

# Explicit Chinese ordinals 1..99 so stage sorting never depends on Unicode order.
CN_DIGITS = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"]


def int_to_cn(n: int) -> str:
    """Convert 1..99 to standard Chinese ordinal text (一 .. 六十八)."""
    if not 1 <= n <= 99:
        raise ValueError(f"Unsupported ordinal: {n}")
    if n < 10:
        return CN_DIGITS[n]
    tens, ones = divmod(n, 10)
    prefix = "" if tens == 1 else CN_DIGITS[tens]
    return f"{prefix}十{CN_DIGITS[ones]}"


STAGE_ORDER: Dict[str, int] = {f"阶段{int_to_cn(i)}": i for i in range(1, 80)}

TAG_DATE_PREFIX_RE = re.compile(r"【圣光历(\d{4})年\s+(\d{1,2})月(\d{1,2})日")
FULL_TAG_RE = re.compile(
    r"【圣光历(\d{4})年\s+(\d{1,2})月(\d{1,2})日\s+[^｜\n]+?(\d{1,2}):(\d{2})\s*｜[^】\n]+】"
)
PROSE_DATE_RE = re.compile(r"(?:\d{4}年\s*)?\d{1,2}月\d{1,2}日")
PROSE_YEAR_RE = re.compile(r"347\d年")
PROSE_SEASON_RE = re.compile(r"萌芽季|繁荫季|金叶季|沉眠季")


def to_day_index(year: int, month: int, day: int) -> int:
    """Convert Holy Light Calendar Y/M/D (30 days/month, 360 days/year) to day index."""
    if not (1 <= month <= 12 and 1 <= day <= 30):
        raise ValueError(f"Invalid Holy Light date: {year}年{month}月{day}日")
    return (year * 12 + (month - 1)) * 30 + (day - 1)


def from_day_index(idx: int) -> Tuple[int, int, int]:
    """Convert 0-based Holy Light day index back to (year, month, day)."""
    year = idx // 360
    rem = idx % 360
    month = rem // 30 + 1
    day = rem % 30 + 1
    return year, month, day


def shift_ymd(year: int, month: int, day: int, delta_days: int) -> Tuple[int, int, int]:
    """Shift a Holy Light date by delta_days using 30 days/month and 360 days/year."""
    return from_day_index(to_day_index(year, month, day) + delta_days)


def fmt_ymd(ymd: Tuple[int, int, int]) -> str:
    return f"{ymd[0]}/{ymd[1]:02d}/{ymd[2]:02d}"


def extract_stage_num(filename: str) -> int:
    """Return numeric stage ordinal from '阶段X_...md', or 9999 if unmatched."""
    for cn_prefix, num in sorted(STAGE_ORDER.items(), key=lambda kv: -len(kv[0])):
        if filename.startswith(cn_prefix + "_") or filename.startswith(cn_prefix + "."):
            return num
    return 9999


def find_act_dirs(base_dir: str) -> Dict[int, str]:
    """Map act number 1..14 to its directory path."""
    acts: Dict[int, str] = {}
    if not os.path.isdir(base_dir):
        raise FileNotFoundError(f"Base directory not found: {base_dir}")
    for entry in sorted(os.listdir(base_dir)):
        full = os.path.join(base_dir, entry)
        m = re.match(r"^(\d{2})_", entry)
        if os.path.isdir(full) and m:
            acts[int(m.group(1))] = full
    return acts


def list_act_files(act_dir: str) -> Tuple[List[str], Optional[str], Optional[str]]:
    """Return (sorted stage paths, outline path, summary path) for an act directory."""
    stages: List[Tuple[int, str]] = []
    outline: Optional[str] = None
    summary: Optional[str] = None
    for name in os.listdir(act_dir):
        if not name.endswith(".md"):
            continue
        full = os.path.join(act_dir, name)
        if name.startswith("00_"):
            outline = full
        elif "汇总表" in name:
            summary = full
        elif name.startswith("阶段"):
            stages.append((extract_stage_num(name), full))
    stages.sort(key=lambda pair: pair[0])
    return [p for _, p in stages], outline, summary


def parse_full_tags(text: str) -> List[Tuple[str, Tuple[int, int, int, int, int]]]:
    """Extract all complete Holy Light timestamps with numeric tuple (y, m, d, hh, mm)."""
    results: List[Tuple[str, Tuple[int, int, int, int, int]]] = []
    for m in FULL_TAG_RE.finditer(text):
        y, mo, d, hh, mm = (int(m.group(i)) for i in range(1, 6))
        results.append((m.group(0), (y, mo, d, hh, mm)))
    return results


def shift_date_tags(text: str, delta_days: int) -> Tuple[str, int, List[Tuple[int, int, int]]]:
    """Replace only YYYY年 M月D日 inside 【圣光历YYYY年 M月D日 prefixes."""
    count = 0
    new_dates: List[Tuple[int, int, int]] = []

    def _repl(match: re.Match[str]) -> str:
        nonlocal count
        y, mo, d = int(match.group(1)), int(match.group(2)), int(match.group(3))
        ny, nmo, nd = shift_ymd(y, mo, d, delta_days)
        count += 1
        new_dates.append((ny, nmo, nd))
        return f"【圣光历{ny}年 {nmo}月{nd}日"

    updated = TAG_DATE_PREFIX_RE.sub(_repl, text)
    return updated, count, new_dates


def scan_non_tag_references(text: str) -> List[Tuple[int, str, str]]:
    """Find hardcoded dates, years, or seasons outside 【圣光历...】 tags."""
    hits: List[Tuple[int, str, str]] = []
    for lineno, line in enumerate(text.splitlines(), start=1):
        masked = FULL_TAG_RE.sub("", line)
        masked = TAG_DATE_PREFIX_RE.sub("", masked)
        tokens: List[str] = []
        tokens.extend(PROSE_DATE_RE.findall(masked))
        tokens.extend(PROSE_YEAR_RE.findall(masked))
        tokens.extend(PROSE_SEASON_RE.findall(masked))
        if tokens:
            hits.append((lineno, ", ".join(dict.fromkeys(tokens)), line.strip()))
    return hits


def run_self_test() -> int:
    """Verify Holy Light Calendar arithmetic and boundary rollovers."""
    cases = [
        ((3477, 11, 28, 3), (3477, 12, 1)),
        ((3477, 12, 18, 15), (3478, 1, 3)),
        ((3478, 1, 2, -5), (3477, 12, 27)),
        ((3476, 12, 30, 1), (3477, 1, 1)),
        ((3477, 1, 1, -1), (3476, 12, 30)),
    ]
    for args, expected in cases:
        got = shift_ymd(*args)
        assert got == expected, f"shift_ymd{args} -> {got}, expected {expected}"
    print("[SELF-TEST OK] 5/5 calendar rollover assertions passed.")
    return 0


def run_shift(base_dir: str, from_act: int, to_act: int, delta: int, dry_run: bool) -> int:
    """Mechanically shift Holy Light date tags in stage and summary files across acts."""
    acts = find_act_dirs(base_dir)
    mode = "DRY-RUN" if dry_run else "APPLY"
    print(f"[{mode}] Shifting Acts {from_act}..{to_act} by {delta:+d} days (30d/month, 360d/year)")

    total_files_changed = 0
    total_tags_shifted = 0
    audit_report: List[Tuple[str, List[Tuple[int, str, str]]]] = []

    for act_num in range(from_act, to_act + 1):
        if act_num not in acts:
            print(f"  [ERROR] Act {act_num} directory missing under {base_dir}")
            return 1
        act_dir = acts[act_num]
        stage_files, outline_file, summary_file = list_act_files(act_dir)
        target_files = list(stage_files) + ([summary_file] if summary_file else [])

        before_dates: List[Tuple[int, int, int]] = []
        after_dates: List[Tuple[int, int, int]] = []
        act_tag_count = 0

        for fpath in target_files:
            with open(fpath, "r", encoding="utf-8") as fh:
                content = fh.read()
            for m in TAG_DATE_PREFIX_RE.finditer(content):
                before_dates.append((int(m.group(1)), int(m.group(2)), int(m.group(3))))
            new_content, cnt, shifted_list = shift_date_tags(content, delta)
            act_tag_count += cnt
            after_dates.extend(shifted_list)
            if cnt > 0 and new_content != content:
                total_files_changed += 1
                if not dry_run:
                    with open(fpath, "w", encoding="utf-8") as fh:
                        fh.write(new_content)
            hits = scan_non_tag_references(new_content)
            if hits:
                audit_report.append((os.path.relpath(fpath, base_dir), hits))

        if outline_file:
            with open(outline_file, "r", encoding="utf-8") as fh:
                ocontent = fh.read()
            hits = scan_non_tag_references(ocontent)
            if hits:
                audit_report.append((os.path.relpath(outline_file, base_dir), hits))

        total_tags_shifted += act_tag_count
        span_before = f"{fmt_ymd(before_dates[0])}..{fmt_ymd(before_dates[-1])}" if before_dates else "none"
        span_after = f"{fmt_ymd(after_dates[0])}..{fmt_ymd(after_dates[-1])}" if after_dates else "none"
        print(f"  Act {act_num:02d}: {act_tag_count:3d} tags | {span_before} -> {span_after}")

    print(
        f"[{mode} SUMMARY] target_files_touched={total_files_changed}, total_tags_shifted={total_tags_shifted}"
    )
    if audit_report:
        print("\n[MANUAL SYNC AUDIT] Hardcoded date/year/season tokens outside 【圣光历...】 tags:")
        for rel_path, hits in audit_report:
            print(f"  - {rel_path} ({len(hits)} lines)")
            for lineno, tokens, snippet in hits[:8]:
                short = snippet[:90] + ("..." if len(snippet) > 90 else "")
                print(f"      L{lineno} [{tokens}]: {short}")
            if len(hits) > 8:
                print(f"      ... ({len(hits) - 8} more lines)")
    return 0


def extract_summary_sections(summary_text: str) -> Tuple[str, Optional[str]]:
    """Split summary table into section 1 (table) and optional section 2 (list), handling Act 11."""
    if "## 二、" in summary_text:
        sec1_raw, sec2_raw = summary_text.split("## 二、", 1)
        sec1 = sec1_raw.split("## 一、", 1)[1] if "## 一、" in sec1_raw else sec1_raw
        # Stop section 2 only at the next H2 heading (e.g., ## 三、), preserving stage '---' dividers.
        sec2 = re.split(r"\n##\s+", sec2_raw, maxsplit=1)[0]
        return sec1, sec2
    sec1 = summary_text.split("## 一、", 1)[1] if "## 一、" in summary_text else summary_text
    return sec1, None


def run_verify(base_dir: str) -> int:
    """Verify all 14 acts: valid Holy Light timestamps, stage monotonicity, and summary sync."""
    acts = find_act_dirs(base_dir)
    if len(acts) != 14:
        print(f"[VERIFY FAIL] Expected 14 act directories, found {len(acts)}")
        return 1

    total_stages = 0
    total_tags = 0
    errors: List[str] = []
    act_endpoints: Dict[int, Tuple[Tuple[int, int, int, int, int], Tuple[int, int, int, int, int]]] = {}

    for act_num in range(1, 15):
        act_dir = acts[act_num]
        stage_files, _, summary_file = list_act_files(act_dir)
        act_tags: List[Tuple[str, Tuple[int, int, int, int, int], str]] = []

        for sf in stage_files:
            total_stages += 1
            rel = os.path.basename(sf)
            with open(sf, "r", encoding="utf-8") as fh:
                stext = fh.read()
            prefix_cnt = len(TAG_DATE_PREFIX_RE.findall(stext))
            parsed = parse_full_tags(stext)
            if prefix_cnt != len(parsed):
                errors.append(
                    f"Act {act_num:02d} {rel}: {prefix_cnt} 【圣光历 prefixes vs {len(parsed)} valid full tags"
                )
            prev_min: Optional[int] = None
            prev_tag = ""
            for raw, (y, mo, d, hh, mm) in parsed:
                if not (1 <= mo <= 12 and 1 <= d <= 30 and 0 <= hh <= 23 and 0 <= mm <= 59):
                    errors.append(f"Act {act_num:02d} {rel}: invalid timestamp {raw}")
                    continue
                cur_min = to_day_index(y, mo, d) * 1440 + hh * 60 + mm
                if prev_min is not None and cur_min < prev_min:
                    errors.append(f"Act {act_num:02d} {rel}: backward jump {prev_tag} -> {raw}")
                prev_min = cur_min
                prev_tag = raw
                act_tags.append((raw, (y, mo, d, hh, mm), rel))

        total_tags += len(act_tags)
        if act_tags:
            act_endpoints[act_num] = (act_tags[0][1], act_tags[-1][1])

        if not summary_file:
            errors.append(f"Act {act_num:02d}: missing summary table")
            continue
        with open(summary_file, "r", encoding="utf-8") as fh:
            sum_text = fh.read()
        sec1, sec2 = extract_summary_sections(sum_text)
        stage_raws = [raw for raw, _, _ in act_tags]
        sec1_raws = [raw for raw, _ in parse_full_tags(sec1)]
        if sec1_raws != stage_raws:
            errors.append(
                f"Act {act_num:02d} summary sec1 mismatch: {len(sec1_raws)} vs {len(stage_raws)} stage tags"
            )
        if sec2 is not None:
            sec2_raws = [raw for raw, _ in parse_full_tags(sec2)]
            if sec2_raws != stage_raws:
                errors.append(
                    f"Act {act_num:02d} summary sec2 mismatch: {len(sec2_raws)} vs {len(stage_raws)} stage tags"
                )

        span = (
            f"{fmt_ymd(act_tags[0][1][:3])}..{fmt_ymd(act_tags[-1][1][:3])}" if act_tags else "none"
        )
        print(f"  Act {act_num:02d}: {len(stage_files):2d} stages | {len(act_tags):3d} tags | {span}")

    print("\n[CROSS-ACT SEAMS]")
    for act_num in range(1, 14):
        if act_num not in act_endpoints or (act_num + 1) not in act_endpoints:
            continue
        _, end_ts = act_endpoints[act_num]
        start_ts, _ = act_endpoints[act_num + 1]
        ey, em, ed, ehh, emm = end_ts
        sy, sm, sd, shh, smm = start_ts
        end_min = to_day_index(ey, em, ed) * 1440 + ehh * 60 + emm
        start_min = to_day_index(sy, sm, sd) * 1440 + shh * 60 + smm
        diff_min = start_min - end_min
        day_gap = to_day_index(sy, sm, sd) - to_day_index(ey, em, ed)
        if diff_min < 0:
            status = f"OVERLAP ({diff_min / 60:+.1f}h)"
        elif day_gap == 0:
            status = f"SAME-DAY (+{diff_min / 60:.1f}h)"
        else:
            status = f"OK (+{day_gap}d / +{diff_min / 60:.1f}h)"
        print(
            f"  Act {act_num:02d} -> Act {act_num + 1:02d}: "
            f"{fmt_ymd((ey, em, ed))} {ehh:02d}:{emm:02d} -> "
            f"{fmt_ymd((sy, sm, sd))} {shh:02d}:{smm:02d} | {status}"
        )

    if errors:
        print(f"\n[VERIFY FAIL] {len(errors)} error(s):")
        for err in errors:
            print(f"  - {err}")
        return 1

    print(
        f"\n[VERIFY OK] 14/14 acts | {total_stages} stages | {total_tags} tags | 0 calendar/monotonic/summary errors."
    )
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Holy Light Calendar shifter & verifier.")
    parser.add_argument("--base", default=DEFAULT_BASE, help="Base folder for 分阶段详规")
    parser.add_argument("--from-act", type=int, help="Start act number (1..14) to shift")
    parser.add_argument("--to-act", type=int, default=14, help="End act number (default 14)")
    parser.add_argument("--delta", type=int, help="Day delta to shift (+/- integer)")
    parser.add_argument("--dry-run", action="store_true", help="Preview shift without writing files")
    parser.add_argument("--verify", action="store_true", help="Verify all 14 acts and summary tables")
    parser.add_argument("--self-test", action="store_true", help="Run calendar rollover unit tests")
    args = parser.parse_args()

    rc = 0
    if args.self_test:
        rc |= run_self_test()
    if args.from_act is not None or args.delta is not None:
        if args.from_act is None or args.delta is None:
            parser.error("--from-act and --delta must be specified together")
        if not (1 <= args.from_act <= args.to_act <= 14):
            parser.error("Require 1 <= --from-act <= --to-act <= 14")
        rc |= run_shift(args.base, args.from_act, args.to_act, args.delta, args.dry_run)
    if args.verify:
        rc |= run_verify(args.base)
    if not (args.self_test or args.from_act is not None or args.verify):
        parser.print_help()
        return 1
    return 0 if rc == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
