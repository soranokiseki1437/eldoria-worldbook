#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
scripts/update_character_cards.py — 将最新打包的第一部状态机 JSON 安全无损同步到第一部角色卡 PNG
（同时更新 chara 与 ccv3 块内的 script name / content / button / data，自动备份并校验 PNG CRC）。
"""

import base64
import copy
import json
import os
import shutil
import struct
import zlib
from datetime import datetime

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
STATE_MACHINE_JSON = os.path.join(PROJECT_DIR, "output", "酒馆助手脚本-Eldoria_StateMachine_v1.9.0.json")
ST_BACKUPS_DIR = r"D:\Siegfried\SillyTavern\data\default-user\backups"

TARGET_PNGS = [
    r"D:\Siegfried\SillyTavern\data\default-user\characters\default_Seraphina_1.png",
    os.path.join(PROJECT_DIR, "output", "Eldoria.png"),
]


def update_png(png_path: str, sm_script: dict) -> None:
    print(f"Processing {png_path}...")
    if not os.path.exists(png_path):
        print(f"  Skipped: {png_path} does not exist")
        return

    os.makedirs(ST_BACKUPS_DIR, exist_ok=True)
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    bak_name = f"{os.path.basename(png_path)}.before_sm_sync_{ts}"
    bak_path = os.path.join(ST_BACKUPS_DIR, bak_name)
    shutil.copy2(png_path, bak_path)
    print(f"  Backup created: {bak_path}")

    with open(png_path, "rb") as f:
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
    updated_chunks = []
    for ctype, data in chunks:
        if ctype == b"tEXt":
            key, val = data.split(b"\x00", 1)
            if key in (b"chara", b"ccv3"):
                decoded_str = base64.b64decode(val).decode("utf-8")
                card_json = json.loads(decoded_str)
                d = card_json.get("data", card_json)
                th = d.setdefault("extensions", {}).setdefault("tavern_helper", {})
                scripts = th.setdefault("scripts", [])
                script_found = False
                for idx, s in enumerate(scripts):
                    if "Eldoria" in str(s.get("name", "")):
                        preserved_id = s.get("id") or sm_script["id"]
                        preserved_enabled = s.get("enabled", True)
                        updated = copy.deepcopy(sm_script)
                        updated["id"] = preserved_id
                        updated["enabled"] = preserved_enabled
                        scripts[idx] = updated
                        script_found = True
                if not script_found:
                    scripts.append(copy.deepcopy(sm_script))
                updated_chunks.append(key.decode())
                new_json_str = json.dumps(card_json, ensure_ascii=False)
                new_b64 = base64.b64encode(new_json_str.encode("utf-8"))
                new_chunks.append((ctype, key + b"\x00" + new_b64))
                continue
        new_chunks.append((ctype, data))

    tmp_path = png_path + ".tmp"
    with open(tmp_path, "wb") as f:
        f.write(sig)
        for ctype, data in new_chunks:
            f.write(struct.pack(">I", len(data)))
            f.write(ctype)
            f.write(data)
            crc = zlib.crc32(ctype + data) & 0xFFFFFFFF
            f.write(struct.pack(">I", crc))

    # Verify CRC and JSON integrity before replacing target
    with open(tmp_path, "rb") as f:
        assert f.read(8) == b"\x89PNG\r\n\x1a\n"
        while True:
            len_b = f.read(4)
            if not len_b:
                break
            length = struct.unpack(">I", len_b)[0]
            ct = f.read(4)
            dt = f.read(length)
            crc_read = struct.unpack(">I", f.read(4))[0]
            assert crc_read == (zlib.crc32(ct + dt) & 0xFFFFFFFF), f"CRC check failed for {ct}"
            if ct == b"tEXt":
                k, v = dt.split(b"\x00", 1)
                if k in (b"chara", b"ccv3"):
                    test_obj = json.loads(base64.b64decode(v).decode("utf-8"))
                    td = test_obj.get("data", test_obj)
                    tscripts = td["extensions"]["tavern_helper"]["scripts"]
                    matched = [s for s in tscripts if s.get("name") == sm_script["name"]]
                    assert matched, f"Missing synced script in {k.decode()}"
                    assert [b["name"] for b in matched[0]["button"]["buttons"]] == [
                        b["name"] for b in sm_script["button"]["buttons"]
                    ]
            if ct == b"IEND":
                break

    shutil.move(tmp_path, png_path)
    print(f"  [OK] Updated {png_path} (chunks={updated_chunks})")


def main() -> None:
    with open(STATE_MACHINE_JSON, "r", encoding="utf-8") as f:
        sm_script = json.load(f)
    for path in TARGET_PNGS:
        update_png(path, sm_script)
    print("All target Part 1 PNGs synced successfully!")


if __name__ == "__main__":
    main()
