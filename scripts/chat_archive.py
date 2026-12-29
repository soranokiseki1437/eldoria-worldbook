#!/usr/bin/env python3
"""
最新 SillyTavern 聊天记录加密压缩归档工具 (LZMA + AES-256-GCM)

用法:
  python scripts/chat_archive.py pack              # 加密压缩最新聊天记录到 chat_archive/latest_chat.xz.enc
  python scripts/chat_archive.py pack --stage      # 打包并 git add 归档文件（供 pre-commit 钩子调用）
  python scripts/chat_archive.py pack --force      # 即使源文件未变化也强制重新打包
  python scripts/chat_archive.py unpack            # 解密还原到 chat_archive/restored/
  python scripts/chat_archive.py unpack -o <dir>   # 解密还原到指定目录
  python scripts/chat_archive.py info              # 查看归档元信息（解密头部）
  python scripts/chat_archive.py push [msg]        # 一键打包最新聊天 + 提交全部改动 + git push
"""

from __future__ import annotations

import argparse
import hashlib
import json
import lzma
import os
import re
import secrets
import struct
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.scrypt import Scrypt

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_CHAT_DIR = Path(
    os.environ.get(
        "ST_CHAT_DIR",
        r"D:\Siegfried\SillyTavern\data\default-user\chats\default_Seraphina_1",
    )
)
ARCHIVE_DIR = REPO_ROOT / "chat_archive"
ARCHIVE_FILE = ARCHIVE_DIR / "latest_chat.xz.enc"
MANIFEST_FILE = ARCHIVE_DIR / "manifest.json"
README_FILE = REPO_ROOT / "README.md"

MAGIC = b"ELCA1"
SALT_LEN = 16
NONCE_LEN = 12
SCRYPT_N = 2**14
SCRYPT_R = 8
SCRYPT_P = 1


def resolve_password(cli_password: str | None) -> str:
    if cli_password:
        return cli_password
    env_pw = os.environ.get("CHAT_ARCHIVE_PASS")
    if env_pw:
        return env_pw
    if README_FILE.exists():
        text = README_FILE.read_text(encoding="utf-8")
        m = re.search(r"<sub>\s*ref:\s*([^\s<]+)\s*</sub>", text)
        if m:
            return m.group(1)
    raise RuntimeError("未找到加密口令，请通过 --password 或环境变量 CHAT_ARCHIVE_PASS 指定。")


def derive_key(password: str, salt: bytes) -> bytes:
    kdf = Scrypt(salt=salt, length=32, n=SCRYPT_N, r=SCRYPT_R, p=SCRYPT_P)
    return kdf.derive(password.encode("utf-8"))


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def find_latest_chat(source_dir: Path) -> Path | None:
    if not source_dir.is_dir():
        return None
    candidates = [p for p in source_dir.iterdir() if p.is_file() and p.suffix.lower() == ".jsonl"]
    if not candidates:
        return None
    return max(candidates, key=lambda p: p.stat().st_mtime)


def load_manifest() -> dict:
    if not MANIFEST_FILE.exists():
        return {}
    try:
        return json.loads(MANIFEST_FILE.read_text(encoding="utf-8"))
    except Exception:
        return {}


def cmd_pack(args: argparse.Namespace) -> int:
    source_dir = Path(args.source_dir)
    latest = find_latest_chat(source_dir)
    if latest is None:
        print(f"[chat_archive] 跳过：未在 {source_dir} 找到 .jsonl 聊天记录。")
        return 0

    src_hash = sha256_file(latest)
    manifest = load_manifest()
    if (
        not args.force
        and ARCHIVE_FILE.exists()
        and manifest.get("source_sha256") == src_hash
    ):
        print(f"[chat_archive] 最新聊天记录无变化（sha256={src_hash[:12]}），跳过重复加密。")
        if args.stage:
            subprocess.run(
                ["git", "add", str(ARCHIVE_FILE), str(MANIFEST_FILE)],
                cwd=REPO_ROOT,
                check=False,
            )
        return 0

    password = resolve_password(args.password)
    raw_bytes = latest.read_bytes()
    stat = latest.stat()
    header = json.dumps(
        {
            "filename": latest.name,
            "mtime": stat.st_mtime,
            "mtime_iso": datetime.fromtimestamp(stat.st_mtime).astimezone().isoformat(),
            "raw_size": len(raw_bytes),
            "sha256": src_hash,
        },
        ensure_ascii=False,
    ).encode("utf-8")

    plaintext = struct.pack(">I", len(header)) + header + raw_bytes
    compressed = lzma.compress(plaintext, format=lzma.FORMAT_XZ, preset=args.preset)

    salt = secrets.token_bytes(SALT_LEN)
    nonce = secrets.token_bytes(NONCE_LEN)
    key = derive_key(password, salt)
    ciphertext = AESGCM(key).encrypt(nonce, compressed, MAGIC)

    ARCHIVE_DIR.mkdir(parents=True, exist_ok=True)
    blob = MAGIC + salt + nonce + ciphertext
    ARCHIVE_FILE.write_bytes(blob)

    new_manifest = {
        "format": "ELCA1 (XZ + AES-256-GCM + Scrypt)",
        "source_sha256": src_hash,
        "raw_bytes": len(raw_bytes),
        "archive_bytes": len(blob),
        "updated_at": datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds"),
    }
    MANIFEST_FILE.write_text(
        json.dumps(new_manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    ratio = (len(blob) / len(raw_bytes) * 100) if raw_bytes else 0.0
    print(
        f"[chat_archive] 打包完成: {latest.name}\n"
        f"  原始体积: {len(raw_bytes) / 1024 / 1024:.2f} MB -> "
        f"加密压缩: {len(blob) / 1024 / 1024:.2f} MB ({ratio:.1f}%)\n"
        f"  输出文件: {ARCHIVE_FILE.relative_to(REPO_ROOT)}"
    )

    if args.stage:
        subprocess.run(
            ["git", "add", str(ARCHIVE_FILE), str(MANIFEST_FILE)],
            cwd=REPO_ROOT,
            check=True,
        )
    return 0


def decrypt_archive(archive_path: Path, password: str) -> tuple[dict, bytes]:
    blob = archive_path.read_bytes()
    min_len = len(MAGIC) + SALT_LEN + NONCE_LEN + 16
    if len(blob) < min_len or blob[: len(MAGIC)] != MAGIC:
        raise ValueError("归档文件格式无效或已损坏。")

    pos = len(MAGIC)
    salt = blob[pos : pos + SALT_LEN]
    pos += SALT_LEN
    nonce = blob[pos : pos + NONCE_LEN]
    pos += NONCE_LEN
    ciphertext = blob[pos:]

    key = derive_key(password, salt)
    compressed = AESGCM(key).decrypt(nonce, ciphertext, MAGIC)
    plaintext = lzma.decompress(compressed)

    header_len = struct.unpack(">I", plaintext[:4])[0]
    header = json.loads(plaintext[4 : 4 + header_len].decode("utf-8"))
    raw_bytes = plaintext[4 + header_len :]

    actual_hash = hashlib.sha256(raw_bytes).hexdigest()
    if header.get("sha256") and actual_hash != header["sha256"]:
        raise ValueError(f"SHA-256 校验失败: 期望 {header['sha256']}, 实际 {actual_hash}")
    return header, raw_bytes


def cmd_unpack(args: argparse.Namespace) -> int:
    archive_path = Path(args.archive)
    if not archive_path.exists():
        print(f"[chat_archive] 错误：找不到归档文件 {archive_path}", file=sys.stderr)
        return 1

    password = resolve_password(args.password)
    header, raw_bytes = decrypt_archive(archive_path, password)

    out_dir = Path(args.output)
    out_dir.mkdir(parents=True, exist_ok=True)
    out_file = out_dir / header["filename"]
    out_file.write_bytes(raw_bytes)
    print(
        f"[chat_archive] 解密还原成功: {out_file}\n"
        f"  原始时间: {header.get('mtime_iso')}\n"
        f"  文件大小: {len(raw_bytes) / 1024 / 1024:.2f} MB (SHA-256 校验通过)"
    )
    return 0


def cmd_info(args: argparse.Namespace) -> int:
    archive_path = Path(args.archive)
    if not archive_path.exists():
        print(f"[chat_archive] 错误：找不到归档文件 {archive_path}", file=sys.stderr)
        return 1
    password = resolve_password(args.password)
    header, _ = decrypt_archive(archive_path, password)
    print(json.dumps(header, ensure_ascii=False, indent=2))
    return 0


def cmd_push(args: argparse.Namespace) -> int:
    rc = cmd_pack(args)
    if rc != 0:
        return rc

    subprocess.run(["git", "add", "-A"], cwd=REPO_ROOT, check=True)
    status = subprocess.run(
        ["git", "status", "--porcelain"],
        cwd=REPO_ROOT,
        capture_output=True,
        text=True,
        check=True,
    )
    if status.stdout.strip():
        msg = args.message or f"chore: sync workspace & encrypted latest chat ({datetime.now().strftime('%Y-%m-%d %H:%M')})"
        subprocess.run(["git", "commit", "-m", msg], cwd=REPO_ROOT, check=True)
    else:
        print("[chat_archive] 工作区与聊天归档均无新增改动，直接检查推送状态。")
    subprocess.run(["git", "push", "origin", "master"], cwd=REPO_ROOT, check=True)
    return 0


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(description="SillyTavern 最新聊天记录加密压缩归档工具")
    p.add_argument("--password", "-p", default=None, help="加密/解密口令（默认从环境变量或 README 读取）")
    sub = p.add_subparsers(dest="command", required=True)

    sp_pack = sub.add_parser("pack", help="加密压缩最新聊天记录")
    sp_pack.add_argument("--source-dir", default=str(DEFAULT_CHAT_DIR), help="聊天记录目录")
    sp_pack.add_argument("--preset", type=int, default=6, help="LZMA 压缩级别 (0-9，默认 6)")
    sp_pack.add_argument("--force", action="store_true", help="强制重新加密打包")
    sp_pack.add_argument("--stage", action="store_true", help="打包后自动 git add 归档文件")
    sp_pack.set_defaults(func=cmd_pack)

    sp_unpack = sub.add_parser("unpack", help="解密还原聊天记录")
    sp_unpack.add_argument("--archive", "-a", default=str(ARCHIVE_FILE), help="加密归档路径")
    sp_unpack.add_argument("--output", "-o", default=str(ARCHIVE_DIR / "restored"), help="输出目录")
    sp_unpack.set_defaults(func=cmd_unpack)

    sp_info = sub.add_parser("info", help="查看归档内嵌元数据")
    sp_info.add_argument("--archive", "-a", default=str(ARCHIVE_FILE), help="加密归档路径")
    sp_info.set_defaults(func=cmd_info)

    sp_push = sub.add_parser("push", help="打包最新聊天 + 提交全部工作区改动 + git push")
    sp_push.add_argument("message", nargs="?", default=None, help="Git 提交说明")
    sp_push.add_argument("--source-dir", default=str(DEFAULT_CHAT_DIR), help="聊天记录目录")
    sp_push.add_argument("--preset", type=int, default=6, help="LZMA 压缩级别 (0-9，默认 6)")
    sp_push.add_argument("--force", action="store_true", help="强制重新加密打包")
    sp_push.add_argument("--stage", action="store_true", default=False, help=argparse.SUPPRESS)
    sp_push.set_defaults(func=cmd_push)

    return p


def main() -> int:
    parser = build_parser()
    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
