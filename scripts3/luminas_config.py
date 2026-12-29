# -*- coding: utf-8 -*-
"""
scripts3/luminas_config.py — 第三部（晨光大陆篇）专属系统元数据与五十四章双轨时间表

与第一部（scripts/）及第二部（scripts2/）完全物理隔离，互不干扰。
"""

import json
import os

PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS3_DIR = os.path.join(PROJECT_DIR, "docs3")
DOCS3_STORY_DIR = os.path.join(DOCS3_DIR, "story")
TIMELINE3_JSON_PATH = os.path.join(DOCS3_STORY_DIR, "_chapter_timeline.json")
SCHEME3_DIR = os.path.join(PROJECT_DIR, "方案", "第三部")
OUTLINE3_MD_PATH = os.path.join(SCHEME3_DIR, "05_第三部晨光大陆篇故事总纲草案.md")
OUTPUT_DIR = os.path.join(PROJECT_DIR, "output")

ACTS = [
    "第一幕", "第二幕", "第三幕", "第四幕",
    "第五幕", "第六幕", "第七幕", "第八幕",
]

INITIAL_HOLY_TIME = "3478-02-27 08:30"

# 八幕五十四章客观箱庭时间轴（严格遵循圣光历 12×30 日历）
# deadline_time 为 None 表示本章无硬性截止时间（由玩家达成目标置 chapter_done=true 切章）；
# deadline_time 非空表示本章带外部态势硬时限（到期触发【超时兜底】收束切章）。
LUMINAS_CHAPTERS = [
    # 第一幕：双界晴日与悠米尔归乡（第 01–06 章）
    {"chapter": 1,  "act": 1, "title": "黑晶余震与春行之议",                   "start_time": "3478-02-27 09:00", "deadline_time": None},
    {"chapter": 2,  "act": 1, "title": "边哨重逢与跨界考录",                   "start_time": "3478-03-04 10:00", "deadline_time": None},
    {"chapter": 3,  "act": 1, "title": "雪国悠米尔——露天汤池与舒华泽家宴",     "start_time": "3478-03-10 15:00", "deadline_time": None},
    {"chapter": 4,  "act": 1, "title": "托利斯塔重游与旧识试探",               "start_time": "3478-03-18 11:00", "deadline_time": None},
    {"chapter": 5,  "act": 1, "title": "海姆达尔图书馆——书签归处与双锚古籍",   "start_time": "3478-03-25 10:00", "deadline_time": None},
    {"chapter": 6,  "act": 1, "title": "帝都夜影与归林整备",                   "start_time": "3478-04-04 18:00", "deadline_time": None},

    # 第二幕：铁桥汽笛与内海扬帆（第 07–13 章）
    {"chapter": 7,  "act": 2, "title": "白金王宫新气象与银花传闻",             "start_time": "3478-04-16 10:00", "deadline_time": None},
    {"chapter": 8,  "act": 2, "title": "铁桥来客——巴斯蒂安与灰石蒸汽列车",     "start_time": "3478-04-23 09:00", "deadline_time": None},
    {"chapter": 9,  "act": 2, "title": "铁水河大峡谷——初入铁桥城",             "start_time": "3478-04-29 11:00", "deadline_time": None},
    {"chapter": 10, "act": 2, "title": "皇家机工院——反魔导狂人的秘密展厅",     "start_time": "3478-05-05 10:00", "deadline_time": None},
    {"chapter": 11, "act": 2, "title": "蒸汽沙龙夜宴——齿轮上院的骄傲与风月",   "start_time": "3478-05-11 19:00", "deadline_time": None},
    {"chapter": 12, "act": 2, "title": "试飞场斗技——自律偶崩裂与铁冠商约",     "start_time": "3478-05-17 10:00", "deadline_time": "3478-05-22 18:00"},
    {"chapter": 13, "act": 2, "title": "迷雾海港启航与珊瑚圣礁",               "start_time": "3478-05-28 08:30", "deadline_time": "3478-06-08 18:00"},

    # 第三幕：千灯维兰纳与中央圣都（第 14–20 章 · 盛夏环海纪行一）
    {"chapter": 14, "act": 3, "title": "海心明珠维兰纳——假面海灯节开幕",       "start_time": "3478-06-12 16:00", "deadline_time": None},
    {"chapter": 15, "act": 3, "title": "垂帘画舫与假面歌剧院",                 "start_time": "3478-06-18 19:30", "deadline_time": None},
    {"chapter": 16, "act": 3, "title": "水巷黑市与三方擦肩",                   "start_time": "3478-06-23 21:00", "deadline_time": None},
    {"chapter": 17, "act": 3, "title": "圣光大河麦浪与白石圣都",               "start_time": "3478-07-02 09:30", "deadline_time": None},
    {"chapter": 18, "act": 3, "title": "穹顶之下——灰袍大守卷长与同源异流",     "start_time": "3478-07-09 14:00", "deadline_time": None},
    {"chapter": 19, "act": 3, "title": "圣律回廊——守夜人瑟维尔正面摊牌",       "start_time": "3478-07-16 15:00", "deadline_time": "3478-07-21 20:00"},
    {"chapter": 20, "act": 3, "title": "圣光碎锁与夜逃西港",                   "start_time": "3478-07-22 20:30", "deadline_time": "3478-07-28 05:00"},

    # 第四幕：红岩烈风与赤砂群星（第 21–26 章 · 金秋环海纪行二）
    {"chapter": 21, "act": 4, "title": "红岩山脉烈风——翼人救援与白隼竞飞",     "start_time": "3478-08-05 10:00", "deadline_time": None},
    {"chapter": 22, "act": 4, "title": "云端崖城——极东银色花瓣的实证",         "start_time": "3478-08-13 11:00", "deadline_time": None},
    {"chapter": 23, "act": 4, "title": "金沙绿洲与萨尔玛白城——群星夜集",       "start_time": "3478-08-22 18:30", "deadline_time": None},
    {"chapter": 24, "act": 4, "title": "五彩琉璃大浴堂与星夜丝绸帐",           "start_time": "3478-09-02 16:00", "deadline_time": None},
    {"chapter": 25, "act": 4, "title": "沙行兽远征——红金沙海夜营",             "start_time": "3478-09-10 07:30", "deadline_time": "3478-09-16 06:00"},
    {"chapter": 26, "act": 4, "title": "沉沙古圣所——第一纪元双星壁画",         "start_time": "3478-09-18 10:00", "deadline_time": None},

    # 第五幕：翡翠高塔与东岸兽潮（第 27–33 章 · 初冬环海纪行三）
    {"chapter": 27, "act": 5, "title": "翡翠海峡与兽耳族自治林谷",             "start_time": "3478-10-02 09:30", "deadline_time": None},
    {"chapter": 28, "act": 5, "title": "翡翠瀑布高塔与厌魔少年提奥",           "start_time": "3478-10-09 10:00", "deadline_time": None},
    {"chapter": 29, "act": 5, "title": "龙血大贤者与极东秘辛",                 "start_time": "3478-10-15 14:00", "deadline_time": None},
    {"chapter": 30, "act": 5, "title": "铁桥奇才东来——双才爆笑合璧",           "start_time": "3478-10-21 10:30", "deadline_time": None},
    {"chapter": 31, "act": 5, "title": "悬浮魔光夜市与水帘观星台",             "start_time": "3478-10-28 19:00", "deadline_time": None},
    {"chapter": 32, "act": 5, "title": "古魔导浮石废墟——维拉的野望与逆流试阵", "start_time": "3478-11-03 09:00", "deadline_time": "3478-11-09 18:00"},
    {"chapter": 33, "act": 5, "title": "翡翠防线浴血——灰金破潮与南岸立信",     "start_time": "3478-11-10 06:30", "deadline_time": "3478-11-18 18:00"},

    # 第六幕：东岸破冰、深岩铁城与帝国风暴（第 34–41 章）
    {"chapter": 34, "act": 6, "title": "晨星圣堡——自由骑士雷恩的回归",         "start_time": "3478-11-22 11:00", "deadline_time": None},
    {"chapter": 35, "act": 6, "title": "花岗岩城墙之夜——千年联防破冰",         "start_time": "3478-11-29 21:00", "deadline_time": "3478-12-06 08:00"},
    {"chapter": 36, "act": 6, "title": "铁脊山道与七层深岩铁城",               "start_time": "3478-12-09 09:00", "deadline_time": None},
    {"chapter": 37, "act": 6, "title": "烈麦酒、岩甲飞龙与重铸旧杖",           "start_time": "3478-12-17 14:00", "deadline_time": None},
    {"chapter": 38, "act": 6, "title": "归林惊变——门扉明灭与七日拆门令",       "start_time": "3478-12-29 17:30", "deadline_time": "3478-12-30 22:00"},
    {"chapter": 39, "act": 6, "title": "帝都暗棋——罗刹立威与商政反击",         "start_time": "3478-12-30 23:00", "deadline_time": "3479-01-03 22:00"},
    {"chapter": 40, "act": 6, "title": "亚尔缇娜的决断与观测站夺还",           "start_time": "3479-01-04 07:30", "deadline_time": "3479-01-05 12:00"},
    {"chapter": 41, "act": 6, "title": "帝国奇遇巴斯蒂安与双界急报",           "start_time": "3479-01-06 10:00", "deadline_time": None},

    # 第七幕：破风雪壁与两个埃尔多利亚（第 42–47 章）
    {"chapter": 42, "act": 7, "title": "出征前夜——翡翠船坞与多路整备",         "start_time": "3479-01-25 14:00", "deadline_time": None},
    {"chapter": 43, "act": 7, "title": "破风天堑——雪壁冰峰与暗礁狂涛",             "start_time": "3479-02-08 07:00", "deadline_time": "3479-02-16 18:00"},
    {"chapter": 44, "act": 7, "title": "雪壁彼端——白银林道与久违的精灵语",     "start_time": "3479-02-18 10:30", "deadline_time": None},
    {"chapter": 45, "act": 7, "title": "长老圣庭——两百年的愧疚与银树夜巡",     "start_time": "3479-02-25 10:00", "deadline_time": None},
    {"chapter": 46, "act": 7, "title": "银辉圣泉——接住光的手与旧杖苏醒",       "start_time": "3479-03-06 09:30", "deadline_time": "3479-03-13 18:00"},
    {"chapter": 47, "act": 7, "title": "秘境告别与星花壮行",                   "start_time": "3479-03-15 09:00", "deadline_time": None},

    # 第八幕：双门归一与三年晴午（第 48–54 章）
    {"chapter": 48, "act": 8, "title": "裂谷前夜——破晓同盟与三方对峙",         "start_time": "3479-03-26 16:00", "deadline_time": None},
    {"chapter": 49, "act": 8, "title": "破阵与折冲——守夜人与逆流者的抉择",     "start_time": "3479-04-03 07:00", "deadline_time": "3479-04-07 20:00"},
    {"chapter": 50, "act": 8, "title": "噬界灰潮——海陆空全大陆开道",           "start_time": "3479-04-08 06:00", "deadline_time": "3479-04-11 22:00"},
    {"chapter": 51, "act": 8, "title": "裂界原点——斩碎蚀界王骸与双界同诵",     "start_time": "3479-04-12 08:00", "deadline_time": "3479-04-14 18:00"},
    {"chapter": 52, "act": 8, "title": "裂谷初绿与诸邦新章",                   "start_time": "3479-04-16 10:00", "deadline_time": None},
    {"chapter": 53, "act": 8, "title": "门扉定约与悠米尔回响",                 "start_time": "3479-04-27 09:30", "deadline_time": None},
    {"chapter": 54, "act": 8, "title": "双城归一与心木三年晴午",               "start_time": "3479-05-12 10:00", "deadline_time": None},
]


def build_timeline_payload():
    chapters_out = []
    total = len(LUMINAS_CHAPTERS)
    for idx, item in enumerate(LUMINAS_CHAPTERS):
        next_start = LUMINAS_CHAPTERS[idx + 1]["start_time"] if idx + 1 < total else None
        chapters_out.append({
            "chapter": item["chapter"],
            "act": item["act"],
            "title": item["title"],
            "start_time": item["start_time"],
            "deadline_time": item["deadline_time"],
            "next_start_time": next_start,
        })
    return {
        "version": "1.0.0",
        "initial_time": INITIAL_HOLY_TIME,
        "total_chapters": total,
        "chapters": chapters_out,
    }


def export_timeline_json():
    os.makedirs(DOCS3_STORY_DIR, exist_ok=True)
    payload = build_timeline_payload()
    with open(TIMELINE3_JSON_PATH, "w", encoding="utf-8", newline="\n") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
        f.write("\n")
    return payload


if __name__ == "__main__":
    p = export_timeline_json()
    print(f"[OK] 已生成 docs3/story/_chapter_timeline.json（共 {p['total_chapters']} 章）")
