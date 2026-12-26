#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
scripts/scan_part1_diseases.py — 第一部（Eldoria 大本营篇）专属去古风、隐性传染毒源与叙事病灶雷达

设计目标：
1. 融合第二部 scan_viridia_diseases.py + scan_classical_inversions.py + audit_gufeng_xiaosheng.py + audit_subtle_chinese.py
   的全部去古风/中式度量衡/器物/话本/人设防线；
2. 剔除第一部合法系统字段误报（爱意值、隐秘事件、背德事件、战术隐蔽、自由探索）；
3. 合并旧 scripts/scan_narrative_diseases.py 的第一部专属病灶检查（打卡清单、干瘪NPC短对白、器官回避词）；
4. 重点强化【红楼/旧白话隐性传染毒源】与【引号内古风台词】两级预警，防止酒馆跑文时被单点古风词带偏文风。
"""

import os
import sys
import glob
import re
import argparse
from collections import Counter

PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS_DIR = os.path.join(PROJECT_DIR, 'docs')
STORY_DIR = os.path.join(DOCS_DIR, 'story')
SCRIPTS2_DIR = os.path.join(PROJECT_DIR, 'scripts2')

sys.path.insert(0, SCRIPTS2_DIR)
import scan_viridia_diseases as svd
import audit_gufeng_xiaosheng as agx

# 第一部合法元数据/系统词（不按第二部跨体系污染误报）
PART1_LEGIT_META = {'战术隐蔽', '爱意值', '隐秘事件', '背德事件'}

# 第一部重点拦截：容易在酒馆里触发“一词染全篇”的红楼/旧白话/古偶隐性毒源词
# 说明：部分已在 svd 中覆盖的词汇不重复计数，这里补全 svd 未覆盖的高危隐性种子词
HIDDEN_CONTAGION_PATTERNS = [
    ('由着', re.compile(r'由着')),
    ('独立许是', re.compile(r'(?<![或也默允特准应赞])许是')),
    ('红楼口语毒源(若还/怕是/分明/里头/当真/何曾/这般/倒是…得很)', re.compile(r'(?:若还|怕是|分明|里头|当真|何曾|这般|何必|颇为|颇有|退居次位|正席|次席|下流胚子|剑气|(?<!绳)结印|应诺|登临|轻舟|泛舟|丝帕|兵牌|薄衫|下值|一息|打量|沉沉(?!睡)|差事|一刻钟|欲根|分内之责|宽衣|娇啼|芳心|(?:言|吻|说|语|笑|饮|战|洗|擦)毕|温驯|窗格|木格|倒也|那日|往昔|归家|脆生生|熨帖|劲儿|味儿|这会儿|等会儿|这儿|哪儿|那儿|一点儿|一块儿|半点儿|玩意儿|没事儿|有事儿|瞅见|跑火车|正合我意|话音刚落|话音没落|神色一凝|纷纷侧目|晴天霹雳|细若蚊蚋|青筋虬结|生理性|大开大合|道了句|娇嗔道|恰在此时|恰在这时|收进袖口|直取|瞳孔骤缩|指节泛白|倒是[^\n，。！？]{1,8}得很)')),
    ('古偶艳情与半文言新沉淀毒源', re.compile(r'(?:云收雨歇|冰肌玉肤|笑靥|粉霞|粉面|艳若朝霞|雪颈|香汗|软媚|泛媚|羞赧|娇吟|娇呼|浪啼|浪语|啼吟|啼鸣|轻泣|轻吟|轻倚|欢好|绝顶|极乐|情焰|春意|金芒|微芒|蓝芒|碎金|袅袅|双龙交合|心绪|褪裙|粉舌|里衣|内衫|抹胸|禁制|天雷(?!恩)|货栈|嗔怪|剑路|剑势|雕虫小技|风寒|高足|他娘的|哪里哪里|生理(?!性)|神经|宕机|石楠花|烧短路|卡壳|告辞|(?<!警)告退|(?<!神)情动|惊愕|错愕|羞红了脸|惊慌失措|落荒而逃|恋恋不舍|径直|折返|赶赴|拉链|王立学院|联军|白板|电话|免提|斐波那契|电磁噪音|(?<!1)2月30日|随即|神色|面色|猛然|顿时|秘径|肉物|肉刃|先走汁|先走液|先导液|蜜壶|白浆|浓浆|长吟|浪吟|高吟|媚光|媚意|柔媚|美态|泄身|尖啼|泣音|水光潋滟|波光潋滟|水汽氤氲|月光如水|月华|莹白|花壁|花液|花肉|花唇|花户|花核|花穴|花褶|穴心|肉核|小核|蕊核|幽径|狭道|桃源|兽刃|宝刃|肉柱|涎水|津液|濡湿|熟软|翕动|麝香|唇瓣|启唇|双唇微启|微启|齿关|齿缝|喉底|狼眸|紫眸|金眸|眸色|侧眸|眸中|眉梢|长睫|半阖|凝注|腰肢|腰际|耳畔|泥腻|湿泞|水泽声|微曳|亦无|亦未|亦在|皆未|尽皆|除却|殆尽|卸尽|极尽|犹带|愈发|宛若|倏地|猝然|徐缓|素来|定定|寂然|傲岸|兴味|空茫|伫立|驻足|俯首|溯河|应允|唤至|轻唤|坦诚以告|在此候命|擅动分毫|敛去|揩净|贯入|抽拔|压伏|撑拓|驰骋|寸寸|迫其|送至|逸出|跪伏|膝行|摩挲|粗粝|沉雄|寝居|卧房|布巾|衣袍|景致|便笺|短笺|清俊|只余下|万籁俱寂|相濡以沫|暮色四合|骤雨歇止|合门落锁|反弓如月|柔弱无骨|楚楚动人|滚烫如焚)')),
    ('破壁元叙事(上一章/下一章/衔接下)', re.compile(r'(?:下一章|上一章|前章|后章|本章节|衔接下|承接上|后续章节|前文章节|递进线|推进线|感情线|成长弧|隐藏事件|纯情感事件|专属事件|(?:序章|试探和暧昧|挑逗和接受|渐进接触|跨线|享受和掌控|放纵|终局|后日谈)阶段|(?:试探和暧昧|挑逗和接受|渐进接触|跨线|享受和掌控|放纵)前夜|阶段[一二三四五六七八九十\d]|第[一二三四五六七八九十\d]+步[：:]|深夜留白|(?i:NSFW|SFW))')),
    ('偏生', re.compile(r'偏生')),
    ('怪道', re.compile(r'怪道')),
    ('敢情', re.compile(r'敢情')),
    ('好生', re.compile(r'好生(?!活|长|气)')),
    ('兀自', re.compile(r'兀自')),
    ('径自', re.compile(r'径自')),
    ('怎的', re.compile(r'怎的')),
    ('怎生', re.compile(r'怎生')),
    ('莫不是', re.compile(r'莫不是')),
    ('若是', re.compile(r'若是')),
    ('若非', re.compile(r'若非')),
    ('罢了', re.compile(r'罢了')),
    ('作罢', re.compile(r'作罢')),
    ('作甚', re.compile(r'作甚')),
    ('何须', re.compile(r'何须')),
    ('岂敢', re.compile(r'岂敢')),
    ('岂非', re.compile(r'岂非')),
    ('岂不', re.compile(r'岂不')),
    ('说不得', re.compile(r'说不得')),
    ('少不得', re.compile(r'少不得')),
    ('着恼', re.compile(r'着恼')),
    ('羞臊', re.compile(r'羞臊')),
    ('瞧见', re.compile(r'瞧见')),
    ('瞧着', re.compile(r'瞧着')),
    ('心下', re.compile(r'心下')),
    ('衣衫', re.compile(r'衣衫')),
    ('被褥', re.compile(r'被褥')),
    ('俏脸/香肩/玉颈/粉颈/秀眉/莲足/朱唇/青丝', re.compile(r'(?:香肩|玉颈|粉颈|秀眉|柳眉|莲足|朱唇|眼波|垂眸|抬眸|闭眸|眸子)')),
    ('古风半文言虚词(已然/未曾/唯有/唯余/方才/悄然/不曾/皆是/便是/却是/竟是/尽是/陡然)', re.compile(r'(?:已然|未曾|唯有|唯余|(?<![地对东西南北上下前后远侧各双])方才|悄然|不曾|皆是|便是|却是|竟是|尽是|陡然|多时)')),
    ('评书量词(一记/两记/三记)', re.compile(r'[一二两三]记')),
    ('说书引语(XX道：)', re.compile(r'(?:低声|轻声|柔声|沉声|冷声|打趣|调侃|嘟囔|补充|肯定|微|轻|低|冷|苦|笑|问|答|应|叹|哼|唤|喊|说|追问|回|哄|劝|催|接|骂)道(?=[：:"“])')),
    ('片刻', re.compile(r'片刻')),
    ('承欢/交欢/云雨/春潮/旖旎', re.compile(r'(?:承欢|交欢|云雨|春潮|旖旎)')),
]

# 引号内古风台词专项正则（权重最高：大纲台词带古风，酒馆输出 100% 变古风）
QUOTE_RE = re.compile(r'[“「"]([^”」"\n]+)[”」"]')
DIALOGUE_GUFENG_RE = re.compile(
    r'(?:由着|(?<![或也默允特准应赞])许是|此等|这等|休想|休要|休得|莫要|岂敢|岂料|岂不|何须|且慢|赐教|失礼|多有得罪|承让|敢问|在下|老夫|本座|尔等|汝等|姑娘|小女子|奴家|侍奉|服侍|伺候|饶命|讨饶|实不相瞒|所言极是|大恩|求之不得|言重了|无妨|无碍|罢了|甚好|尚可|未曾|已然|(?<![地对东西南北上下前后远侧各双])方才|此刻|片刻|良久|莫非|若是|若非|纵使|何如|安好|无恙|相赠|此番|些许|颇为|甚是|莫不是|偏生|怎的|说不得|少不得|自个儿|便是|却是|竟是|固然|未免|排解|复盘|交申请|生理|神经)'
)

# 第一部专属：性器官回避词（仅检测作为名词回避时明显违规的词）
EVASIVE_ORGAN_RE = re.compile(r'(?:私处|幽秘|尖核|后庭|顶端(?:正|已经)?渗出|吮吸顶端|从根部到顶端|溢出(?:清液|前液)的顶端|(?:肉棒|肉茎|鸡巴)(?:顶端|前端)|(?:滚烫|粗大|粗硬|粗壮|粗长|坚硬|硬挺|发烫)的前端)')

# 第一部专属：旧 scan_narrative_diseases 规则
META_CHECKLIST_RE = re.compile(r'先是(?:足|脚|手|胸|口|嘴|阴|穴|舌).*?然后')
TASK_CL_RE = re.compile(r'(?:轮换上场|轮番服务|前置步骤|差嘴|差口)')

# 第一部专属：女性喉结生理硬伤防线
FEMALE_NAMES = ('菲娜', '艾玛', '劳拉', '亚莉莎', '菲', '玲', '亚尔缇娜', '爱丽榭', '奥蕾莉亚', '米莉亚姆', '克蕾雅', '莎拉', '杜芭莉')
MALE_NAMES = ('黎恩', '乔治', '凯尔', '雷恩', '艾德里安', '法林', '多尔金', '哈根', '加尔', '罗恩', '卡兹尔', '莫尔茨', '卢卡斯', '朱利安', '克罗', '马奇亚斯', '尤西斯', '盖乌斯', '库尔特', '阿修', '他')


def audit_part1_file(filepath):
    rel = os.path.relpath(filepath, PROJECT_DIR)
    with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
        lines = f.readlines()

    findings = []
    seen = set()

    def add(cat, desc):
        key = (cat, desc)
        if key not in seen:
            seen.add(key)
            findings.append((cat, desc))

    # 1. 复用第二部 svd 审计（过滤第一部合法元数据与锁定头部7字段误报）
    _, svd_issues = svd.audit_file(filepath)
    for itype, idesc in svd_issues:
        m = re.search(r"'([^']+)'", idesc)
        w = m.group(1) if m else ''
        if itype == '【第一部字段/内容污染】' and w in PART1_LEGIT_META:
            continue
        if any(hdr in idesc for hdr in ('名称:', '第三者:', '黎恩知情:', '阶段:', 'ID:')):
            continue
        if w == '一两':
            ml = re.search(r'行 (\d+):', idesc)
            raw_line = lines[int(ml.group(1)) - 1] if ml and int(ml.group(1)) <= len(lines) else idesc
            if re.search(r'一两[个扇条只位次天步句声阵张件处座棵把颗口片群碗杯瓶根回眼秒分下滴缕团圈点分钟小时]', raw_line):
                continue
        if w == '小的':
            ml = re.search(r'行 (\d+):', idesc)
            raw_line = lines[int(ml.group(1)) - 1] if ml and int(ml.group(1)) <= len(lines) else idesc
            if re.search(r'(?:极小|更小|变小|越小|较小|稍小|太小|很小|微弱小|最小|缩小|偏小|短小|娇小|小小|大小|挺小|好小|这么小|那么小|比[我你他她它]小)的', raw_line) and not re.search(r'(?:做小的|当小的|小的给|小的不|小的知道|小的明白|小的这就|小的不敢)', raw_line):
                continue
        if w == '水上漂':
            ml = re.search(r'行 (\d+):', idesc)
            raw_line = lines[int(ml.group(1)) - 1] if ml and int(ml.group(1)) <= len(lines) else idesc
            if re.search(r'水上漂[着浮过来去起]', raw_line):
                continue
        if w == '方几':
            ml = re.search(r'行 (\d+):', idesc)
            raw_line = lines[int(ml.group(1)) - 1] if ml and int(ml.group(1)) <= len(lines) else idesc
            if re.search(r'[前后左右上下东西南北]方几[米步尺丈个张条处间排层秒分天]', raw_line):
                continue
        add(itype, idesc)

    # 2. 补充第一部专属：隐性红楼/旧白话毒源 + 引号内古风台词 + 打卡/回避词
    in_zhanyouyu = False
    for idx, line in enumerate(lines, 1):
        stripped = line.strip()
        if not stripped:
            in_zhanyouyu = False
            continue
        if in_zhanyouyu and line.startswith((' ', '\t', '-')):
            add('【元数据残留】', f'行 {idx}: 占有欲确认字段应保持清空 -> {stripped[:60]}')
            continue
        else:
            in_zhanyouyu = False
        if stripped.startswith(('ID:', '名称:', 'NSFW:', '阶段:', '第三者:', '黎恩知情:', '解锁:', '依赖:', '前置:', '分支:', '触发:', '主要人物:', '涉及地点:', '性行为等级:', '自由探索:', '爱意值:', '占有欲确认:')):
            if stripped.startswith('占有欲确认:'):
                if len(stripped.split(':', 1)[1].strip()) > 0:
                    add('【元数据残留】', f'行 {idx}: 占有欲确认字段应保持清空 -> {stripped[:60]}')
                else:
                    in_zhanyouyu = True
            continue

        # 2.1 隐性传染毒源
        for label, pat in HIDDEN_CONTAGION_PATTERNS:
            for m in pat.finditer(line):
                word = m.group(0)
                if word == '一记' and '记' not in word:
                    continue
                add('【红楼/旧白话隐性毒源】', f"行 {idx}: 发现 '{word}' ({label}) -> {stripped[:60]}")

        # 2.2 古风小生专项（放行合理现代词如“请教”）
        for raw_pat, pat in agx.compiled_patterns:
            m = pat.search(line)
            if m:
                matched = m.group(0)
                if matched in ('请教', '借过', '打扰各位', '讨教'):
                    continue
                if matched == '小生' and '小生命' in line:
                    continue
                if matched == '烦劳' and '麻烦劳' in line:
                    continue
                add('【古风小生嫌疑】', f"行 {idx}: 发现 '{matched}' -> {stripped[:60]}")

        # 2.3 引号内古风台词（最高优先级！）
        for qm in QUOTE_RE.finditer(line):
            q = qm.group(1)
            for dm in DIALOGUE_GUFENG_RE.finditer(q):
                w = dm.group(0)
                if w == '在下' and re.search(r'在下(?:面|方|午|一|次|城|层|雨|雪|边|头)', q):
                    continue
                add('【高危·台词古风传染源】', f"行 {idx}: 台词含 '{w}' -> “{q[:55]}”")

        # 2.4 第一部专属叙事/器官回避检查
        m_ev = EVASIVE_ORGAN_RE.search(line)
        if m_ev:
            add('【器官回避违规】', f"行 {idx}: 发现回避词 '{m_ev.group(0)}' -> {stripped[:60]}")
        m_mc = META_CHECKLIST_RE.search(line)
        if m_mc:
            add('【元叙事打卡清单】', f"行 {idx}: {m_mc.group(0)[:40]}")
        m_tc = TASK_CL_RE.search(line)
        if m_tc:
            add('【机械打卡词】', f"行 {idx}: 发现 '{m_tc.group(0)}' -> {stripped[:60]}")

        # 2.5 女性喉结生理硬伤检查（女性角色无喉结，严禁写成女性喉结滑动/滚动）
        if '喉结' in line:
            for seg in re.split(r'[。！？；\n]', line):
                if '喉结' in seg and any(f in seg for f in FEMALE_NAMES) and not any(m in seg for m in MALE_NAMES):
                    add('【生理硬伤·女性喉结】', f"行 {idx}: 女性角色误用 '喉结' -> {seg.strip()[:60]}")

        # 2.6 亚尔缇娜代号滥用与矮人称谓防线（除“代号黑兔”外严禁用“黑兔”；矮人三兄弟严禁称“大叔”）
        if re.search(r'(?<!代号)黑兔', line):
            add('【称谓违规·亚尔缇娜代号滥用】', f"行 {idx}: 旁白/同伴严禁使用代号 '黑兔'，应改为本名亚尔缇娜/亚尔 -> {stripped[:60]}")
        if re.search(r'(?:多尔金|哈根|法林)(?:大叔|先生)', line):
            add('【称谓违规·矮人称谓层级】', f"行 {idx}: 成年组称矮人三兄弟应为多尔金大哥/哈根二哥/本名，晚辈少女称叔叔，严禁称'大叔/先生' -> {stripped[:60]}")
        if re.search(r'艾玛[^\n，。！？]{0,12}短靴', line):
            add('【角色装束常识违规】', f"行 {idx}: 21岁艾玛设定为白色过膝高跟靴，严禁写成'短靴' -> {stripped[:60]}")
        if '眼镜' in line and '艾玛' in line:
            for seg in re.split(r'[。！？；\n]', line):
                if '艾玛' in seg and '眼镜' in seg and '凯尔' not in seg and re.search(r'艾玛[^。\n]{0,20}(?:扶了扶|推了推|扶扶|推推|扶|推|戴着|戴上|摘下)(?:圆框|细框)?眼镜', seg):
                    add('【角色装束常识违规】', f"行 {idx}: 第一部21岁艾玛档案不戴眼镜，思考习惯为轻碰辫梢 -> {seg.strip()[:60]}")
        if re.search(r'菲(?!娜)[^\n，。！？]{0,6}(?:带弓|(?<!后)背弓|拉弓|搭箭|张弓)', line):
            add('【角色武器常识违规】', f"行 {idx}: 菲武器为双枪剑，严禁写成用弓猎手 -> {stripped[:60]}")
        if re.search(r'枪剑[^\n，。！？]{0,6}(?:开鞘|出鞘|入鞘|刀鞘|剑鞘)', line):
            add('【角色武器常识违规】', f"行 {idx}: 双枪剑无刀鞘/剑鞘/开鞘，应改为拔出枪套/上膛声 -> {stripped[:60]}")
        if re.search(r'菲娜[^。\n艾玛罗恩]{0,20}(?:法杖|魔杖|短杖)', line):
            add('【角色武器常识违规】', f"行 {idx}: 菲娜双手祈祷释放圣光，无任何法杖装备 -> {stripped[:60]}")
        if ('docs\\story\\' in rel or 'docs/story/' in rel) and re.search(r'[A-Za-z]罩杯', line):
            add('【正文照搬罩杯字母】', f"行 {idx}: 严禁将档案罩杯字母照搬进章节正文 -> {stripped[:60]}")
        if ('docs\\story\\' in rel or 'docs/story/' in rel) and re.search(r'(?:\d+(?:\.\d+)?\s*cm[^\n，。！？]{0,6}(?:肉棒|肉茎|鸡巴)|(?:肉棒|肉茎|鸡巴)[^\n，。！？]{0,6}\d+(?:\.\d+)?\s*cm)', line, re.IGNORECASE):
            add('【正文照搬器官厘米尺寸】', f"行 {idx}: 严禁将档案精确cm器官尺寸照搬进章节正文 -> {stripped[:60]}")

    return rel, findings


def main():
    parser = argparse.ArgumentParser(description='第一部专属去古风与隐性毒源扫描雷达')
    parser.add_argument('--file', type=str, help='扫描单个文件')
    parser.add_argument('--include-docs', action='store_true', help='同时扫描 docs/ 下非 story 设定卡')
    parser.add_argument('--summary', action='store_true', help='仅输出汇总统计与Top重灾区（不打印全部明细）')
    parser.add_argument('--dialogue-only', action='store_true', help='仅输出高危台词古风传染源明细')
    parser.add_argument('--range', type=str, help='按章节号范围过滤，例如 1-460 或 461-937')
    args = parser.parse_args()

    if args.file:
        rel, issues = audit_part1_file(os.path.abspath(args.file))
        if issues:
            print(f'文件 {rel} 发现 {len(issues)} 处问题：')
            for cat, desc in issues:
                print(f'  - {cat} {desc}')
            sys.exit(1)
        else:
            print(f'文件 {rel} 纯度 100%，无违规项。')
            sys.exit(0)

    if args.include_docs:
        all_files = sorted(glob.glob(os.path.join(DOCS_DIR, '**', '*.TXT'), recursive=True))
    else:
        all_files = sorted(glob.glob(os.path.join(STORY_DIR, '**', '*.TXT'), recursive=True))

    target_files = [f for f in all_files if not os.path.basename(f).startswith('_')]

    if args.range:
        lo, hi = map(int, args.range.split('-'))
        filtered = []
        for f in target_files:
            m = re.match(r'^(\d+)[：:_]', os.path.basename(f))
            if m and lo <= int(m.group(1)) <= hi:
                filtered.append(f)
        target_files = filtered

    by_cat = Counter()
    by_word = Counter()
    hit_files = []
    dialogue_list = []

    for fp in target_files:
        rel, issues = audit_part1_file(fp)
        if args.dialogue_only:
            issues = [x for x in issues if x[0] == '【高危·台词古风传染源】']
        if issues:
            hit_files.append((len(issues), rel, issues))
            for cat, desc in issues:
                by_cat[cat] += 1
                m = re.search(r"'([^']+)'", desc)
                w = m.group(1) if m else cat
                by_word[(cat, w)] += 1
                if cat == '【高危·台词古风传染源】':
                    dialogue_list.append((rel, desc))

    total_issues = sum(by_cat.values())
    print('=' * 70)
    print(' 第一部（Eldoria 大本营篇）专属去古风与隐性毒源透视雷达')
    print(f' 扫描文件: {len(target_files)} 篇 | 命中文件: {len(hit_files)} 篇 | 异常总计: {total_issues} 处')
    print('=' * 70)

    print('\n--- 按违规大类分布 ---')
    for cat, cnt in by_cat.most_common():
        print(f'  {cnt:5d} | {cat}')

    if args.dialogue_only:
        print(f'\n--- 高危台词古风传染源明细 ({len(dialogue_list)} 处) ---')
        for rel, desc in dialogue_list:
            print(f'  [{rel}] {desc}')
    elif args.summary:
        print('\n--- Top 35 高频剩余词 ---')
        for (cat, w), cnt in by_word.most_common(35):
            print(f'  {cnt:4d} | {cat} | {w}')
        print('\n--- Top 15 重灾区文件 ---')
        for cnt, rel, _ in sorted(hit_files, reverse=True)[:15]:
            print(f'  {cnt:3d} 处 | {rel}')
    else:
        for cnt, rel, issues in hit_files:
            print(f'\n文件: {rel} ({cnt} 处)')
            for cat, desc in issues:
                print(f'  - {cat} {desc}')

    sys.exit(1 if total_issues > 0 else 0)


if __name__ == '__main__':
    main()
