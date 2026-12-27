#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""
scripts2/build_viridia_card.py — 生成并部署第二部（维里迪亚王国篇）SillyTavern 角色卡

生成目标：
1. output/Viridia.png
2. D:\Siegfried\SillyTavern\data\default-user\characters\Viridia_Seraphina.png

内嵌资产：
- 绑定世界书：Viridia_V1.0.0（对应 worlds/Viridia_V1.0.0.json）
- 酒馆助手状态机脚本：output/酒馆助手脚本-Viridia_StateMachine_v1.2.0.json（80章圣光历时间轴 + v6.0.0 玩法池）
- 卡内正则：折叠状态栏、折叠章节信息、Eldoria_MVU_Stripper、Viridia_ChapterInfo_Prompt_Hide
- 第二部专属开场白（圣光历3476年 5月12日 14:30，无缝对接第1章 5月13日 06:30）
"""

import base64
import copy
import json
import os
import shutil
import struct
import zlib

PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE_PNG = r"D:\Siegfried\SillyTavern\data\default-user\characters\default_Seraphina_1.png"
FALLBACK_PNG = os.path.join(PROJECT_DIR, "output", "Eldoria.png")
STATE_MACHINE_JSON = os.path.join(PROJECT_DIR, "output", "酒馆助手脚本-Viridia_StateMachine_v1.2.0.json")
REGEX_HIDE_JSON = os.path.join(PROJECT_DIR, "output", "regex-viridia_chapter_info_prompt_hide.json")

OUT_LOCAL_PNG = os.path.join(PROJECT_DIR, "output", "Viridia.png")
OUT_ST_PNG = r"D:\Siegfried\SillyTavern\data\default-user\characters\Viridia_Seraphina.png"

CARD_NAME = "Seraphina - 维里迪亚王国篇"
WORLD_NAME = "Viridia_V1.0.0"

PART2_FIRST_MES = """午后的阳光斜斜洒进林间空地，驱散了盘踞两百年的暗紫雾气。

古老橡树下，木屋门廊的炭炉正冒着淡淡的果木香。空气里不再有腐化藤蔓的苦涩味，只剩下青草、松脂，以及不远处大食堂飘来的烤黄油松饼甜香。心木决战落幕后，Eldoria森林终于迎来了真正安稳的晴天——南侧的银色雾帷正在一天天变薄，北边通往埃雷波尼亚帝国的时空裂隙也稳定下来，营地里处处都是各族同伴忙碌又热闹的动静。

木屋不远处的向阳高台边，哈根和多尔金正叮叮当当地修整新砌好的青石矮墙，准备过两天给两百年前留下的心木种子筑起新坛；空地一角，爱丽榭正端着刚出炉的温热燕麦饼分给巡逻回来的同伴，乔治和亚尔缇娜在导力工房门口比画着中继天线的角度。

门廊的木椅边，Seraphina（菲娜）正仔细擦拭一只巴掌大的密封银盒——里面安放着沉睡两百年的心木种子。听见熟悉的脚步声走近，她抬起头，淡粉色长发在微风里轻轻一晃，琥珀色的眼睛弯了起来。

“忙完上午的巡防了吗，黎恩？”她笑着收好银盒，顺手把桌上刚沏好的温热花茶往这边推了推，“雷恩和菲刚才传信回来，说东部泥沼那片还剩最后几十头没了头领的影牙兽在乱窜，打算明天一早过去清干净。趁今天下午难得清闲，要不要先坐下来歇口气，再去大食堂蹭几块爱丽榭刚烤好的松饼？”

她微微歪头，眼底带着藏不住的温软笑意，手背上淡淡的守护者刻印在阳光下泛起一抹极浅的暖光。南方的天际线外，雾帷消散后的维里迪亚王国正静静展露在视野尽头，全新的长途冒险，正从这个安稳的午后悄然拉开序幕。

<overall>
<chapter_information>
当前章节|第1章 战后新生与心木再生
当前时间|圣光历3476年 5月12日 14:30
在场人物|黎恩,Seraphina
</chapter_information>
```json:mvu
{
  "chapter": 1,
  "time": "3476-05-12 14:30",
  "is_free_explore": false,
  "is_fina_alone": false,
  "intimacy_events": []
}
```
<StatusBlock>
```
# Seraphina 年龄: 320岁
╒═════
👚 服装: 黑色及膝太阳裙，肩上随意搭着一件轻薄的浅米色针织披肩
💭 情绪: 轻松惬意，眼底满是劫后重生的安宁与对黎恩的温柔依恋
💑 行为: 收好装着心木种子的密封银盒，将温热花茶推到黎恩手边，笑着歪头看过来
🤔 心理/想法: 漫长的腐化总算结束了……明天清完东部泥沼的残兽，过两天就能和黎恩一起亲手种下新的心木种子了
🙀 Tips: 距离第1章首个剧情点（5月13日 06:30 南部沼泽清剿残兽）还有半天清闲时光，适合自由闲逛营地或与同伴互动
╘═════
```
</StatusBlock>
</overall>"""


def build_card():
    src_png = BASE_PNG if os.path.exists(BASE_PNG) else FALLBACK_PNG
    if not os.path.exists(src_png):
        raise FileNotFoundError(f"找不到底图角色卡: {src_png}")

    with open(STATE_MACHINE_JSON, "r", encoding="utf-8") as f:
        sm_script = json.load(f)
    with open(REGEX_HIDE_JSON, "r", encoding="utf-8") as f:
        hide_regex = json.load(f)

    with open(src_png, "rb") as f:
        sig = f.read(8)
        assert sig == b"\x89PNG\r\n\x1a\n", "Invalid PNG signature"
        chunks = []
        while True:
            len_bytes = f.read(4)
            if not len_bytes:
                break
            length = struct.unpack(">I", len_bytes)[0]
            ctype = f.read(4)
            data = f.read(length)
            _crc = f.read(4)
            chunks.append((ctype, data))
            if ctype == b"IEND":
                break

    new_chunks = []
    modified_chunks = []

    for ctype, data in chunks:
        if ctype == b"tEXt":
            key, val = data.split(b"\x00", 1)
            if key in (b"chara", b"ccv3"):
                obj = json.loads(base64.b64decode(val).decode("utf-8"))
                # 更新顶层字段（CCv2 兼容字段）
                obj["name"] = CARD_NAME
                obj["first_mes"] = PART2_FIRST_MES
                if "avatar" in obj:
                    obj["avatar"] = "none"

                d = obj.get("data", obj)
                d["name"] = CARD_NAME
                d["first_mes"] = PART2_FIRST_MES
                d["character_version"] = "Viridia_V1.0.0"

                ext = d.setdefault("extensions", {})
                ext["world"] = WORLD_NAME

                # 嵌入第二部酒馆助手状态机 v1.2.0
                th = ext.setdefault("tavern_helper", {})
                th["scripts"] = [copy.deepcopy(sm_script)]
                th["variables"] = {}

                # 配置正则：保留原有基础折叠与 MVU 清理，追加第二部章节信息提示词隐藏正则
                regs = [
                    r for r in ext.get("regex_scripts", [])
                    if r.get("scriptName") != hide_regex.get("scriptName")
                ]
                regs.append(copy.deepcopy(hide_regex))
                ext["regex_scripts"] = regs

                new_b64 = base64.b64encode(json.dumps(obj, ensure_ascii=False).encode("utf-8"))
                new_chunks.append((ctype, key + b"\x00" + new_b64))
                modified_chunks.append(key.decode())
                continue
        new_chunks.append((ctype, data))

    os.makedirs(os.path.dirname(OUT_LOCAL_PNG), exist_ok=True)
    tmp_path = OUT_LOCAL_PNG + ".tmp"
    with open(tmp_path, "wb") as f:
        f.write(sig)
        for ctype, data in new_chunks:
            f.write(struct.pack(">I", len(data)))
            f.write(ctype)
            f.write(data)
            crc = zlib.crc32(ctype + data) & 0xFFFFFFFF
            f.write(struct.pack(">I", crc))

    # 严格校验 CRC 与 JSON 可解析性
    with open(tmp_path, "rb") as f:
        assert f.read(8) == b"\x89PNG\r\n\x1a\n"
        verified_chunks = []
        while True:
            lb = f.read(4)
            if not lb:
                break
            l = struct.unpack(">I", lb)[0]
            ct = f.read(4)
            dt = f.read(l)
            c = struct.unpack(">I", f.read(4))[0]
            assert c == (zlib.crc32(ct + dt) & 0xFFFFFFFF), f"CRC 校验失败: {ct}"
            if ct == b"tEXt":
                k, v = dt.split(b"\x00", 1)
                if k in (b"chara", b"ccv3"):
                    parsed = json.loads(base64.b64decode(v).decode("utf-8"))
                    pd = parsed.get("data", parsed)
                    assert pd["extensions"]["world"] == WORLD_NAME
                    assert pd["extensions"]["tavern_helper"]["scripts"][0]["name"] == sm_script["name"]
                    verified_chunks.append(k.decode())
            if ct == b"IEND":
                break

    shutil.move(tmp_path, OUT_LOCAL_PNG)
    print(f"[OK] 已生成本地第二部角色卡: {OUT_LOCAL_PNG} (chunks={verified_chunks})")

    if os.path.isdir(os.path.dirname(OUT_ST_PNG)):
        shutil.copy2(OUT_LOCAL_PNG, OUT_ST_PNG)
        print(f"[OK] 已安装第二部角色卡至酒馆: {OUT_ST_PNG}")
    else:
        print(f"[WARN] 未找到酒馆角色目录: {os.path.dirname(OUT_ST_PNG)}")


if __name__ == "__main__":
    build_card()
