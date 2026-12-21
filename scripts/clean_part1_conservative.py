#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
scripts/clean_part1_conservative.py — 第一部大纲极度保守去古风预清洗脚本

原则：
1. 仅替换 100% 上下文无歧义、语义等价、替换后自然通顺的高频古风/假文雅/艳情雅化词。
2. 凡涉及语境判断、角色声线、句式重构或台词腔调的词（如：由着、身子、下身、微凉、片刻、
   侍奉/服侍、罢了、一记、皮肉、沉腰、残影、硬生生、赫然等），一律不盲替，留给精修环节处理。
3. 默认仅作用于 docs/story/ 下的章节大纲 .TXT（自动跳过 _ 开头模板/规则文件）。
4. 支持 --dry-run 预览统计与抽样，--apply 才真正写回文件。
"""

import os
import re
import glob
import argparse
from collections import Counter

PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STORY_DIR = os.path.join(PROJECT_DIR, 'docs', 'story')

# 规则格式: (规则名, 正则模式, 替换函数或字符串, 排除条件函数(line, rel_path)->bool)
def _not_building_yongdao(line, rel_path):
    return '349：' in rel_path or any(k in line for k in ['微风拂过甬道', '石砌甬道', '地下甬道', '穿过甬道'])

def _not_zhan_yi_angyang(line, rel_path):
    return any(k in line for k in ['战意昂扬', '斗志昂扬', '气势昂扬', '意气昂扬'])

def _not_same_line_tunbu(line, rel_path):
    return '臀部' in line

def _not_same_line_rufang(line, rel_path):
    return '乳房' in line

RULES = [
    # 1. 五官与古偶假文雅（100% 无歧义）
    ('眼眸→眼睛', re.compile(r'眼眸'), '眼睛', None),
    ('双眸→双眼', re.compile(r'双眸'), '双眼', None),
    ('眸光→目光', re.compile(r'眸光'), '目光', None),
    ('眸子→眼睛', re.compile(r'眸子'), '眼睛', None),
    ('贝齿→牙齿', re.compile(r'贝齿'), '牙齿', None),
    ('樱唇→嘴唇', re.compile(r'樱唇'), '嘴唇', None),
    ('俏脸→脸蛋', re.compile(r'俏脸'), '脸蛋', None),
    ('娇躯→身体', re.compile(r'娇躯'), '身体', None),
    ('微微颔首→轻轻点头', re.compile(r'微微颔首'), '轻轻点头', None),
    ('轻轻颔首→轻轻点头', re.compile(r'轻轻颔首'), '轻轻点头', None),
    ('颔首→点头', re.compile(r'颔首'), '点头', None),
    ('微蹙→微皱', re.compile(r'微蹙'), '微皱', None),
    ('紧蹙→紧皱', re.compile(r'紧蹙'), '紧皱', None),
    ('蹙眉→皱眉', re.compile(r'蹙眉'), '皱眉', None),
    ('双乳→乳房', re.compile(r'双乳'), '乳房', _not_same_line_rufang),
    ('臀肉→臀部', re.compile(r'臀肉'), '臀部', _not_same_line_tunbu),
    ('臀肉(同句有臀部)→屁股', re.compile(r'臀肉'), '屁股', lambda l, r: '臀部' not in l),

    # 2. 艳情雅化器官词（严格对齐 lexicon.md）
    ('花心最深处→阴道最深处', re.compile(r'花心最深处'), '阴道最深处', None),
    ('敏感花心→敏感深处', re.compile(r'敏感花心'), '敏感深处', None),
    ('花心软肉→深处软肉', re.compile(r'花心软肉'), '深处软肉', None),
    ('花心→阴道深处', re.compile(r'花心'), '阴道深处', None),
    ('花径→阴道', re.compile(r'花径'), '阴道', None),
    ('甬道(性语境)→阴道', re.compile(r'甬道'), '阴道', _not_building_yongdao),
    ('蜜道→阴道', re.compile(r'蜜道'), '阴道', None),
    ('粗壮昂扬→粗壮挺立', re.compile(r'粗壮昂扬'), '粗壮挺立', _not_zhan_yi_angyang),
    ('昂扬的肉棒→挺立的肉棒', re.compile(r'昂扬的肉棒'), '挺立的肉棒', None),

    # 3. 中式古典家具（严格对齐 lexicon.md）
    ('床榻上→床上', re.compile(r'床榻上'), '床上', None),
    ('床榻→木床', re.compile(r'床榻'), '木床', None),
    ('木榻→木床', re.compile(r'木榻'), '木床', None),
    ('软榻→软床', re.compile(r'软榻'), '软床', None),
    ('桌案→木桌', re.compile(r'桌案'), '木桌', None),
    ('长案→长木桌', re.compile(r'长案'), '长木桌', None),
    ('书案→书桌', re.compile(r'书案'), '书桌', None),

    # 4. 高频半文言副词/连词/时间词（精准短语优先）
    ('骤然→突然', re.compile(r'骤然'), '突然', None),
    ('陡然→突然', re.compile(r'陡然'), '突然', None),
    ('悄然地→悄悄地', re.compile(r'悄然地'), '悄悄地', None),
    ('悄然→悄悄', re.compile(r'悄然'), '悄悄', None),
    ('尽数→全都', re.compile(r'尽数'), '全都', None),
    ('全数→全都', re.compile(r'全数'), '全都', None),
    ('已然→已经', re.compile(r'已然'), '已经', None),
    ('从未曾→从来没有', re.compile(r'从未曾'), '从来没有', None),
    ('未曾→没有', re.compile(r'未曾'), '没有', None),
    ('方才→刚才', re.compile(r'方才'), '刚才', None),
    ('在此刻→在这时', re.compile(r'在此刻'), '在这时', None),
    ('此刻→现在', re.compile(r'此刻'), '现在', None),
    ('垂眸→垂眼', re.compile(r'垂眸'), '垂眼', None),
    ('抬眸→抬眼', re.compile(r'抬眸'), '抬眼', None),
    ('闭眸→闭眼', re.compile(r'闭眸'), '闭眼', None),
    ('阖眸→闭眼', re.compile(r'阖眸'), '闭眼', None),
    ('过了足足半晌→过了好半天', re.compile(r'过了足足半晌'), '过了好半天', None),
    ('了半晌→了好半天', re.compile(r'了半晌'), '了好半天', None),
    ('半晌→好半天', re.compile(r'半晌'), '好半天', None),
    ('沉默良久→沉默了很久', re.compile(r'沉默良久'), '沉默了很久', None),
    ('站了良久→站了很久', re.compile(r'站了良久'), '站了很久', None),
    ('凝视了良久→凝视了很久', re.compile(r'凝视了良久'), '凝视了很久', None),
    ('过了良久→过了很久', re.compile(r'过了良久'), '过了很久', None),
    ('良久，→过了好一会儿，', re.compile(r'良久，'), '过了好一会儿，', None),
    ('良久→很久', re.compile(r'良久'), '很久', None),
    ('些许→一点', re.compile(r'些许'), '一点', None),
    ('旋即→紧接着', re.compile(r'旋即'), '紧接着', None),
    ('徐徐→缓缓', re.compile(r'徐徐'), '缓缓', None),
    ('瞧见→看见', re.compile(r'瞧见'), '看见', None),
    ('自个儿→自己', re.compile(r'自个儿'), '自己', None),
    ('不由得→忍不住', re.compile(r'不由得'), '忍不住', None),
    ('话音未落→话还没说完', re.compile(r'话音未落'), '话还没说完', None),
    ('果不其然→果然', re.compile(r'果不其然'), '果然', None),
    ('独立许是→大概是', re.compile(r'(?<![或也默允特准应赞])许是'), '大概是', None),

    # 5. 说书腔引语动词（仅精确命中带冒号/引号的引语结构）
    ('低声道：→低声说：', re.compile(r'低声道(?=[：:"“])'), '低声说', None),
    ('轻声道：→轻声说：', re.compile(r'轻声道(?=[：:"“])'), '轻声说', None),
    ('答道：→回答：', re.compile(r'答道(?=[：:"“])'), '回答', None),
    ('笑道：→笑着说：', re.compile(r'(?<![低轻微笑冷苦嘲嗤奸坏])笑道(?=[：:"“])'), '笑着说', None),
    ('轻笑道：→轻笑着说：', re.compile(r'轻笑道(?=[：:"“])'), '轻笑着说', None),
    ('低笑道：→低笑着说：', re.compile(r'低笑道(?=[：:"“])'), '低笑着说', None),
    ('微笑道：→微笑着说：', re.compile(r'微笑道(?=[：:"“])'), '微笑着说', None),
    ('冷笑道：→冷笑着说：', re.compile(r'冷笑道(?=[：:"“])'), '冷笑着说', None),
    ('问道：→问：', re.compile(r'(?<![反追急轻低笑怒质盘询])问道(?=[：:"“])'), '问', None),
    ('追问道：→追问：', re.compile(r'追问道(?=[：:"“])'), '追问', None),
    ('轻声问道：→轻声问：', re.compile(r'轻声问道(?=[：:"“])'), '轻声问', None),
    ('低声问道：→低声问：', re.compile(r'低声问道(?=[：:"“])'), '低声问', None),
    ('叹道：→叹了口气说：', re.compile(r'(?<![轻长低微感])叹道(?=[：:"“])'), '叹了口气说', None),
    ('轻叹道：→轻叹一声说：', re.compile(r'轻叹道(?=[：:"“])'), '轻叹一声说', None),
    ('娇嗔道：→娇嗔着说：', re.compile(r'娇嗔道(?=[：:"“])'), '娇嗔着说', None),

    # 6. 第二/三批沉淀的无歧义古风/古偶/艳情/儿化音词（100% 语境安全）
    ('卧房→卧室', re.compile(r'卧房'), '卧室', None),
    ('布巾→毛巾', re.compile(r'布巾'), '毛巾', None),
    ('唇瓣→嘴唇', re.compile(r'唇瓣'), '嘴唇', lambda l, r: any(k in l for k in ['底裆', '内裤', '腿间', '掰开', '拨开', '花唇', '阴唇'])),
    ('双唇微启→嘴唇微张', re.compile(r'双唇微启'), '嘴唇微张', None),
    ('腰肢→腰部', re.compile(r'腰肢'), '腰部', None),
    ('腰际→腰上', re.compile(r'腰际'), '腰上', None),
    ('耳畔→耳边', re.compile(r'耳畔'), '耳边', None),
    ('眸色→眼色', re.compile(r'眸色'), '眼色', None),
    ('眸中→眼里', re.compile(r'眸中'), '眼里', None),
    ('侧眸→侧眼', re.compile(r'侧眸'), '侧眼', None),
    ('愈发→越发', re.compile(r'愈发'), '越发', None),
    ('宛若→仿佛', re.compile(r'宛若'), '仿佛', None),
    ('倏地→猛地', re.compile(r'倏地'), '猛地', None),
    ('猝然→突然', re.compile(r'猝然'), '突然', None),
    ('尽皆→全都', re.compile(r'尽皆'), '全都', None),
    ('除却→除了', re.compile(r'除却'), '除了', None),
    ('只余下→只剩下', re.compile(r'只余下'), '只剩下', None),
    ('那日→那天', re.compile(r'那日'), '那天', None),
    ('话音刚落→话刚说完', re.compile(r'话音刚落'), '话刚说完', None),
    ('恰在此时→刚好这时', re.compile(r'恰在此时'), '刚好这时', None),
    ('恰在这时→刚好这时', re.compile(r'恰在这时'), '刚好这时', None),
    ('道了句→说了句', re.compile(r'道了句'), '说了句', None),
    ('这会儿→现在', re.compile(r'这会儿'), '现在', None),
    ('这儿→这里', re.compile(r'这儿'), '这里', None),
    ('水汽氤氲→水汽弥漫', re.compile(r'水汽氤氲'), '水汽弥漫', None),
    ('青筋虬结→青筋暴起', re.compile(r'青筋虬结'), '青筋暴起', None),
    ('生理性的→本能的', re.compile(r'生理性的'), '本能的', None),
    ('生理性→本能', re.compile(r'生理性'), '本能', None),
    ('花穴→小穴', re.compile(r'花穴'), '小穴', None),
    ('花唇→阴唇', re.compile(r'花唇'), '阴唇', None),
    ('花核→阴蒂', re.compile(r'花核'), '阴蒂', None),
    ('蕊核→阴蒂', re.compile(r'蕊核'), '阴蒂', None),
    ('花壁→阴道内壁', re.compile(r'花壁'), '阴道内壁', None),
    ('花液→爱液', re.compile(r'花液'), '爱液', None),
    ('欲根→肉棒', re.compile(r'欲根'), '肉棒', None),
    ('肉柱→肉棒', re.compile(r'肉柱'), '肉棒', None),
    ('幽径→阴道', re.compile(r'幽径'), '阴道', None),
    ('狭道(性语境)→阴道', re.compile(r'狭道'), '阴道', lambda l, r: not any(k in l for k in ['穴', '肉棒', '龟头', '抽', '插', '湿', '紧', '顶', '射'])),
]

def process_file(filepath, apply=False):
    rel = os.path.relpath(filepath, STORY_DIR)
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    new_lines = []
    file_changes = Counter()
    samples = []

    for idx, line in enumerate(lines, 1):
        # 跳过纯元数据键值行（保护 ID/名称/阶段/依赖/前置/解锁等，核心与情境行正常清理）
        if line.startswith(('ID:', '名称:', '阶段:', '解锁:', '依赖:', '前置:', '分支:', '触发:', '主要人物:', '涉及地点:', '性行为等级:', '自由探索:', '爱意值:', '占有欲确认:')):
            new_lines.append(line)
            continue

        cur = line
        for rule_name, pat, repl, skip_fn in RULES:
            if skip_fn is not None and skip_fn(cur, rel):
                continue
            cur_after, n = pat.subn(repl, cur)
            if n > 0:
                file_changes[rule_name] += n
                if len(samples) < 3:
                    samples.append((rule_name, idx, cur.strip()[:90], cur_after.strip()[:90]))
                cur = cur_after
        new_lines.append(cur)

    if file_changes and apply:
        with open(filepath, 'w', encoding='utf-8', newline='') as f:
            f.writelines(new_lines)

    return file_changes, samples

def main():
    parser = argparse.ArgumentParser(description='第一部大纲极度保守去古风预清洗脚本')
    parser.add_argument('--apply', action='store_true', help='真正写回文件（默认仅 dry-run 预览）')
    args = parser.parse_args()

    files = sorted(glob.glob(os.path.join(STORY_DIR, '**', '*.TXT'), recursive=True))
    chapter_files = [f for f in files if not os.path.basename(f).startswith('_')]

    total_changes = Counter()
    touched_files = 0
    all_samples = {}

    for fp in chapter_files:
        fc, samples = process_file(fp, apply=args.apply)
        if fc:
            touched_files += 1
            total_changes.update(fc)
            for rname, lnum, before, after in samples:
                if rname not in all_samples:
                    all_samples[rname] = (os.path.relpath(fp, STORY_DIR), lnum, before, after)

    mode = 'APPLY (已写回)' if args.apply else 'DRY-RUN (仅预览)'
    print('=' * 70)
    print(f' 第一部大纲保守去古风预清洗 [{mode}]')
    print(f' 扫描章节: {len(chapter_files)} 篇 | 命中需改: {touched_files} 篇 | 总替换: {sum(total_changes.values())} 处')
    print('=' * 70)
    for rname, cnt in total_changes.most_common():
        print(f'  {cnt:4d} | {rname}')
    print('\n--- 各规则首条抽样对比 ---')
    for rname, cnt in total_changes.most_common(25):
        if rname in all_samples:
            rel, lnum, before, after = all_samples[rname]
            print(f'  [{rname}] {rel}:{lnum}')
            print(f'    前: {before}')
            print(f'    后: {after}')

if __name__ == '__main__':
    main()
