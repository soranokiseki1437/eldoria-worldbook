#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
scripts3/check_luminas_consistency.py — 第三部（晨光大陆篇）全库一致性、触发覆盖与双轨状态机实机自检

检查范围（与第一部 scripts/ 及第二部 scripts2/ 物理隔离）：
1. docs3/ 全部 99 份卡片元数据规范、ID/名称唯一性、第四面墙元叙事零泄漏；
2. 54 章圣光历（12×30）时间单调性、截止时间合法性及《05_故事总纲》逐章舞台地点卡 100% 触发覆盖；
3. Node.js 实机加载 scripts3/luminas_state_machine.js 跑通双轨切章、自由探索锁、伙伴解锁与回退单元测试。
"""

import glob
import os
import re
import subprocess
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
sys.path.insert(0, SCRIPT_DIR)

import luminas_config as config


def parse_holy_iso(iso_str):
    m = re.match(r"^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})$", str(iso_str or ""))
    if not m:
        return None
    y, mo, d, h, mi = (int(x) for x in m.groups())
    if not (1 <= mo <= 12 and 1 <= d <= 30 and 0 <= h <= 23 and 0 <= mi <= 59):
        return None
    return (y, mo, d, h, mi)


def check_docs3_cards():
    print("\n--- [1/3] 检查 docs3/ 全部系统与实体卡片规范 ---")
    subdirs = ["chapter", "character", "creature", "location", "magic", "npc", "world"]
    id_map = {}
    name_map = {}
    location_triggers = []
    errors = []
    total_cards = 0

    meta_leak_re = re.compile(r"(docs2/|docs/|docs3/|第一部|第二部|第三部|主角团|JRPG|修真)")

    for sub in subdirs:
        dirpath = os.path.join(config.DOCS3_DIR, sub)
        if not os.path.isdir(dirpath):
            errors.append(f"缺失子目录: {dirpath}")
            continue

        for fpath in sorted(glob.glob(os.path.join(dirpath, "*.TXT"))):
            total_cards += 1
            rel = os.path.relpath(fpath, PROJECT_DIR)
            with open(fpath, "r", encoding="utf-8") as f:
                content = f.read()

            id_m = re.search(r"^ID:\s*(\S+)", content, re.M)
            name_m = re.search(r"^名称:\s*(.+)$", content, re.M)
            always_m = re.search(r"^始终触发:\s*(\S+)", content, re.M)
            depth_m = re.search(r"^注入深度:\s*(\d+)", content, re.M)
            trig_m = re.search(r"^触发关键词:[ \t]*(.*)$", content, re.M)

            if not id_m:
                errors.append(f"{rel}: 缺失 ID 字段")
                continue
            cid = id_m.group(1).strip()
            if cid in id_map:
                errors.append(f"重复 ID '{cid}': {rel} 与 {id_map[cid]}")
            else:
                id_map[cid] = rel

            if not name_m:
                errors.append(f"{rel}: 缺失 名称 字段")
                continue
            cname = name_m.group(1).strip()
            if cname in name_map:
                errors.append(f"重复 名称 '{cname}': {rel} 与 {name_map[cname]}")
            else:
                name_map[cname] = rel

            for req in ["触发关键词:", "始终触发:", "注入深度:", "内容:"]:
                if req not in content:
                    errors.append(f"{rel}: 缺少必填字段 '{req}'")

            is_always = always_m and always_m.group(1).strip() == "是"
            depth_val = int(depth_m.group(1)) if depth_m else -1
            raw_trigs = trig_m.group(1).strip() if trig_m else ""
            trigs = [k.strip() for k in re.split(r"[,，]", raw_trigs) if k.strip()]

            if not is_always:
                if not trigs:
                    errors.append(f"{rel}: 非常驻卡触发关键词为空")
                if depth_val != 3:
                    errors.append(f"{rel}: 非常驻卡注入深度应统一为 3，当前为 {depth_val}")
            elif sub != "chapter" and trigs:
                errors.append(f"{rel}: 常驻总览卡不应填写冗余触发关键词: {trigs}")

            if sub == "location" and not is_always:
                location_triggers.append((cname, rel, trigs))

            leak_m = meta_leak_re.search(content)
            if leak_m:
                errors.append(f"{rel}: 发现第四面墙/元叙事残留 '{leak_m.group(1)}'")

            # 要塞唯一专属地名检查
            for ym in re.finditer(r"要塞", content):
                ctx = content[max(0, ym.start() - 4):min(len(content), ym.end() + 4)]
                if "圣殿大要塞" not in ctx:
                    errors.append(f"{rel}: '要塞' 泛化违规（上下文: {ctx}）")

    print(f"已校验 docs3/ 档案: {total_cards} 份 ｜ 唯一ID: {len(id_map)} ｜ 唯一名称: {len(name_map)} ｜ 异常: {len(errors)}")
    for e in errors:
        print(f"  [ERROR] {e}")
    return len(errors) == 0, location_triggers


def check_timeline_and_outline(location_triggers):
    print("\n--- [2/3] 检查 54 章圣光历时间表与《05_故事总纲》舞台地点卡覆盖 ---")
    errors = []
    chapters = config.LUMINAS_CHAPTERS
    if len(chapters) != 54:
        errors.append(f"章节总数异常: {len(chapters)} != 54")

    prev_start = config.INITIAL_HOLY_TIME
    if not parse_holy_iso(prev_start):
        errors.append(f"INITIAL_HOLY_TIME 非法: {prev_start}")

    for idx, ch in enumerate(chapters):
        cnum = ch["chapter"]
        st = ch["start_time"]
        dl = ch["deadline_time"]
        if cnum != idx + 1:
            errors.append(f"章节序号断层: 期望 {idx + 1}, 实际 {cnum}")
        if not parse_holy_iso(st):
            errors.append(f"第 {cnum} 章 start_time 非法（超出 12×30 圣光历）: {st}")
        if st <= prev_start:
            errors.append(f"第 {cnum} 章 start_time ({st}) 未严格大于前序时间 ({prev_start})")
        if dl is not None:
            if not parse_holy_iso(dl):
                errors.append(f"第 {cnum} 章 deadline_time 非法: {dl}")
            elif dl <= st:
                errors.append(f"第 {cnum} 章 deadline_time ({dl}) <= start_time ({st})")
            elif idx + 1 < len(chapters) and dl > chapters[idx + 1]["start_time"]:
                errors.append(f"第 {cnum} 章 deadline_time ({dl}) 晚于下一章 start_time ({chapters[idx + 1]['start_time']})")
        prev_start = st

    # 解析 05_故事总纲 逐章舞台并校验地点卡触发命中率
    with open(config.OUTLINE3_MD_PATH, "r", encoding="utf-8") as f:
        outline_text = f.read()

    chap_blocks = re.findall(
        r"#### 第 (\d{2}) 章(?:（[^）]+）)?：([^\n]+)\n\* \*\*时间与舞台\*\*：[^\n｜|]+[｜|]\s*([^\n]+)",
        outline_text,
    )
    if len(chap_blocks) != 54:
        errors.append(f"《05_故事总纲》解析出章节数异常: {len(chap_blocks)} != 54")

    unmatched_stages = []
    for c_str, c_title, stage_str in chap_blocks:
        hit_cards = []
        for cname, rel, trigs in location_triggers:
            for t in trigs:
                if not t.startswith("/") and t in stage_str:
                    hit_cards.append(cname)
                    break
        if not hit_cards:
            unmatched_stages.append(f"第 {c_str} 章《{c_title}》舞台 '{stage_str}' 未命中任何 docs3/location/ 触发词！")

    errors.extend(unmatched_stages)
    print(f"已校验时间表章节: {len(chapters)} 章 ｜ 总纲舞台匹配: {len(chap_blocks) - len(unmatched_stages)}/{len(chap_blocks)} 章 ｜ 异常: {len(errors)}")
    for e in errors:
        print(f"  [ERROR] {e}")
    return len(errors) == 0


def check_state_machine_runtime():
    print("\n--- [3/3] 执行 Node.js 双轨切章状态机实机单元测试 ---")
    js_path = os.path.join(SCRIPT_DIR, "luminas_state_machine.js").replace("\\", "/")
    node_test = f"""
const assert = require('assert');
const sm = require('{js_path}');

// 1. 基础时间表与玩法池加载校验
assert.strictEqual(sm.LUMINAS_TIMELINE.total_chapters, 54, '应加载 54 章时间表');
assert.ok(sm.LUMINAS_NSFW_POOL.tier3_penetrative.length > 20, '应加载完整 NSFW 玩法池');

// 2. 轨道 1（无期限纪行章提前达成切章）：第 1 章 chapter_done=true -> 自动进入第 2 章
const r1 = sm.computePostFloorState(
  {{ chapter: 1, time: '3478-03-02 20:00', chapter_done: true, is_free_explore: false }},
  {{ exploreMode: 'auto' }}
);
assert.strictEqual(r1.eventType, 'chapter_completed');
assert.strictEqual(r1.vars.chapter, 2);
assert.strictEqual(r1.vars.chapter_done, false);
assert.strictEqual(r1.vars.current_time_iso, '3478-03-04 10:00');

// 3. 自由探索锁驻留校验：lock_free 模式下即便 chapter_done=true 也驻留当前章并解锁下一章预告
const r2 = sm.computePostFloorState(
  {{ chapter: 3, time: '3478-03-14 22:00', chapter_done: true, is_free_explore: false }},
  {{ exploreMode: 'lock_free' }}
);
assert.strictEqual(r2.vars.chapter, 3);
assert.strictEqual(r2.vars.chapter_done, true);
assert.strictEqual(r2.vars.is_free_explore, true);
assert.strictEqual(r2.vars.next_chapter_anchor, '第4章');

// 4. 轨道 2（期限兜底两步安全门锁）：第 38 章（截止 3478-12-30 22:00）
const r3a = sm.computePostFloorState(
  {{ chapter: 38, time: '3478-12-30 22:10', chapter_done: false, is_free_explore: false }},
  {{ exploreMode: 'auto', prevDeadlinePending: false }}
);
assert.strictEqual(r3a.eventType, 'deadline_reached');
assert.strictEqual(r3a.vars.chapter, 38);
assert.strictEqual(r3a.vars.deadline_pending, true);
assert.strictEqual(r3a.vars.next_chapter_anchor, '第39章');

const r3b = sm.computePostFloorState(
  {{ chapter: 38, time: '3478-12-30 22:45', chapter_done: false, is_free_explore: false }},
  {{ exploreMode: 'auto', prevDeadlinePending: r3a.vars.deadline_pending }}
);
assert.strictEqual(r3b.eventType, 'chapter_timeout_completed');
assert.strictEqual(r3b.vars.chapter, 39);
assert.strictEqual(r3b.vars.deadline_pending, false);

// 5. 大陆新角色按圣光历时刻动态解锁插入许可
const ledgerStart = sm.formatIntimacyLedger('3478-02-27 09:00');
assert.ok(ledgerStart.includes('菲娜不允许插入：巴斯蒂安、奥古斯特、拉希德、提奥'));
const ledgerLate = sm.formatIntimacyLedger('3478-10-15 12:00');
assert.ok(ledgerLate.includes('巴斯蒂安、奥古斯特、拉希德、提奥') && ledgerLate.includes('菲娜不允许插入：未列名男性'));

// 6. 历史楼层幂等重放与删楼/划卡回退校验
const mockChat = [
  {{ is_user: false, mes: '```json:mvu\\n{{"chapter":1,"time":"3478-03-01 12:00","chapter_done":false,"is_free_explore":false,"is_fina_alone":false,"intimacy_events":["正面火车便当"]}}\\n```' }},
  {{ is_user: true, mes: '出发去观测站' }},
  {{ is_user: false, mes: '```json:mvu\\n{{"chapter":1,"time":"3478-03-03 18:00","chapter_done":true,"is_free_explore":false,"is_fina_alone":true,"intimacy_events":[]}}\\n```' }}
];
const dFull = sm.deriveStateFromHistory(mockChat, 2, 'auto');
assert.strictEqual(dFull.result.vars.chapter, 2);
assert.strictEqual(dFull.result.vars.is_fina_alone, true);
const dRollback = sm.deriveStateFromHistory(mockChat, 0, 'auto');
assert.strictEqual(dRollback.result.vars.chapter, 1);
assert.strictEqual(dRollback.result.vars.current_time_iso, '3478-03-01 12:00');
assert.strictEqual(dRollback.globalHistory.length, 1);

const hint = sm.rollNsfwPlayHint(dRollback.globalHistory);
assert.ok(hint.includes('【随机玩法备用池】'));
console.log('[NODE-UNIT-TEST OK] 双轨切章、超时防锁、自由探索驻留、伙伴时间锁、玩法池洗牌与历史回退 7 项测试全部通过！');
"""
    res = subprocess.run(["node", "-e", node_test], capture_output=True, text=True, encoding="utf-8")
    if res.stdout.strip():
        print("  " + res.stdout.strip())
    if res.returncode != 0:
        print("  [ERROR] Node.js 状态机测试失败:\n" + res.stderr)
        return False
    return True


def main():
    print("=" * 68)
    print(" 第三部（晨光大陆篇）全库一致性、触发覆盖与双轨状态机实机校验")
    print("=" * 68)

    ok_cards, loc_trigs = check_docs3_cards()
    ok_tl = check_timeline_and_outline(loc_trigs)
    ok_sm = check_state_machine_runtime()

    if ok_cards and ok_tl and ok_sm:
        print("\n[ALL GREEN] 第三部设定档案库、54章时间轴与双轨切章状态机 100% 验证通过！")
        return 0
    print("\n[FAILED] 存在未通过校验项，请按上方提示修复。")
    return 1


if __name__ == "__main__":
    sys.exit(main())
