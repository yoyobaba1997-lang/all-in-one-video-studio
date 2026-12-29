#!/usr/bin/env python3
"""Unified CLI for All-in-One Video Studio.

Examples:
  ./studio status
  ./studio list
  ./studio skills
  ./studio short --text "Three tips to save 90% of tokens when generating Reels." --title "Save Tokens"
  ./studio clip --input my_video.mp4 --start 10 --duration 25 --mode blur --headline "Watch This"
  ./studio setup MoneyPrinterTurbo
  ./studio serve --port 8765
"""

from __future__ import annotations

import argparse
import json
import shutil
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
OUTPUTS_DIR = BASE_DIR / "outputs"
if str(BASE_DIR) not in sys.path:
    sys.path.insert(0, str(BASE_DIR))

from engine.catalog import build_index, get_repo, load_registry, setup_repo_env
from engine.clipper import clip_to_vertical
from engine.short_generator import DEFAULT_VOICES, THEMES, generate_short, has_ffmpeg, make_output_path


def cmd_status(_args: argparse.Namespace) -> None:
    reg = load_registry()
    deps = {
        "ffmpeg": has_ffmpeg(),
        "node": shutil.which("node") is not None,
        "python3": shutil.which("python3") is not None,
        "docker": shutil.which("docker") is not None,
        "rustc": shutil.which("rustc") is not None,
        "go": shutil.which("go") is not None,
        "yt-dlp": (BASE_DIR / ".venv" / "bin" / "yt-dlp").exists() or shutil.which("yt-dlp") is not None,
    }
    print("=== All-in-One Video Studio Status ===")
    print(f"Forked repos indexed : {reg['total_repos']}")
    print(f"Agent skills indexed : {reg['total_skills']}")
    print(f"Generated outputs    : {len(list(OUTPUTS_DIR.glob('*.mp4'))) if OUTPUTS_DIR.exists() else 0}")
    print("Core toolchain       : " + ", ".join(f"{k}={'OK' if v else 'MISSING'}" for k, v in deps.items()))
    print(f"Zero-token voices    : {len(DEFAULT_VOICES)} edge-tts neural voices")
    print(f"Visual themes        : {', '.join(THEMES.keys())}")


def cmd_list(args: argparse.Namespace) -> None:
    reg = load_registry()
    repos = reg["repos"]
    if args.category:
        repos = [r for r in repos if r["category"] == args.category]
    cur_cat = None
    for r in repos:
        if r["category"] != cur_cat:
            cur_cat = r["category"]
            meta = reg["categories"].get(cur_cat, {})
            print(f"\n[{meta.get('label', cur_cat)}] ({meta.get('token_profile', '')})")
        badge = "READY" if r["env_ready"] else "CLONED"
        sk = f" | {r['skills_count']} skills" if r["skills_count"] else ""
        print(f"  - {r['name']:<32} [{badge}] {','.join(r['stack'])}{sk}  ({r['size_mb']} MB)")
        if r["description"]:
            print(f"      {r['description']}")


def cmd_skills(args: argparse.Namespace) -> None:
    reg = load_registry()
    items = reg["skills"]
    if args.search:
        q = args.search.lower()
        items = [s for s in items if q in s["name"].lower() or q in s["description"].lower() or q in s["repo"].lower()]
    print(f"Showing {len(items)} indexed skills in {BASE_DIR / 'skills_hub'}:")
    for s in items[: args.limit]:
        print(f"  - {s['repo']} / {s['name']}: {s['description'][:110]}")


def cmd_index(_args: argparse.Namespace) -> None:
    data = build_index(symlink_skills=True)
    print(f"Re-indexed {data['total_repos']} repositories and {data['total_skills']} SKILL.md skills.")


def cmd_info(args: argparse.Namespace) -> None:
    repo = get_repo(args.repo)
    if not repo:
        print(f"Error: repository '{args.repo}' not found.", file=sys.stderr)
        sys.exit(1)
    print(json.dumps(repo, indent=2))


def cmd_setup(args: argparse.Namespace) -> None:
    res = setup_repo_env(args.repo)
    print(f"Setup complete for {res['repo']}:")
    if res["log"]:
        print(res["log"])


def cmd_bootstrap(args: argparse.Namespace) -> None:
    import subprocess

    manifest_path = BASE_DIR / "repos.manifest.json"
    if not manifest_path.exists():
        print("Error: repos.manifest.json not found.", file=sys.stderr)
        sys.exit(1)
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    for entry in manifest["repos"]:
        if args.category and entry["category"] != args.category:
            continue
        dest = BASE_DIR / "repos" / entry["category"] / entry["name"]
        if (dest / ".git").exists():
            print(f"SKIP: {entry['category']}/{entry['name']}")
            continue
        dest.parent.mkdir(parents=True, exist_ok=True)
        print(f"CLONE: {entry['category']}/{entry['name']} ...")
        proc = subprocess.run(
            ["git", "clone", "--depth", "1", "--single-branch", f"{entry['url']}.git", str(dest)],
            capture_output=True,
            text=True,
        )
        if proc.returncode == 0:
            print(f"  OK: {entry['name']}")
        else:
            print(f"  FAIL: {entry['name']} -> {proc.stderr.strip()[-300:]}")
    data = build_index(symlink_skills=True)
    print(f"Indexed {data['total_repos']} repositories and {data['total_skills']} SKILL.md skills.")


def cmd_short(args: argparse.Namespace) -> None:
    out = Path(args.out) if args.out else make_output_path(OUTPUTS_DIR, "short")
    result = generate_short(
        text=args.text,
        out_path=out,
        title=args.title,
        badge=args.badge,
        voice=args.voice,
        rate=args.rate,
        theme=args.theme,
        bg_path=args.bg,
    )
    print(json.dumps(result, indent=2))


def cmd_clip(args: argparse.Namespace) -> None:
    out = Path(args.out) if args.out else make_output_path(OUTPUTS_DIR, "clip")
    result = clip_to_vertical(
        source=args.input,
        out_path=out,
        start=args.start,
        duration=args.duration,
        mode=args.mode,
        headline=args.headline,
        auto_captions=args.captions,
    )
    print(json.dumps(result, indent=2))


def cmd_kids(args: argparse.Namespace) -> None:
    import subprocess

    cmd = [sys.executable, str(BASE_DIR / "kids" / "make.py"), *args.ids, "--jobs", str(args.jobs)]
    cmd += ["--silent"] if args.silent else []
    cmd += ["--sheet"] if args.sheet else []
    sys.exit(subprocess.run(cmd).returncode)


def cmd_serve(args: argparse.Namespace) -> None:
    import uvicorn

    uvicorn.run("server:app", host=args.host, port=args.port, reload=False, app_dir=str(BASE_DIR))


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(prog="studio", description="All-in-One Video Studio CLI")
    sub = p.add_subparsers(dest="command", required=True)

    sub.add_parser("status", help="Show system status and indexed repo counts").set_defaults(func=cmd_status)

    pl = sub.add_parser("list", help="List all forked video repositories")
    pl.add_argument("--category", choices=["programmatic", "skills", "faceless", "clippers", "support"])
    pl.set_defaults(func=cmd_list)

    psk = sub.add_parser("skills", help="Browse aggregated SKILL.md agent skills")
    psk.add_argument("--search", default="")
    psk.add_argument("--limit", type=int, default=60)
    psk.set_defaults(func=cmd_skills)

    sub.add_parser("index", help="Rescan repos/ and rebuild registry.json + skills_hub/").set_defaults(func=cmd_index)

    pi = sub.add_parser("info", help="Show JSON metadata for a specific repo")
    pi.add_argument("repo")
    pi.set_defaults(func=cmd_info)

    ps = sub.add_parser("setup", help="Install a forked repo's isolated venv or node_modules")
    ps.add_argument("repo")
    ps.set_defaults(func=cmd_setup)

    pb = sub.add_parser("bootstrap", help="Shallow-clone all forks listed in repos.manifest.json and index them")
    pb.add_argument("--category", choices=["programmatic", "skills", "faceless", "clippers", "support"])
    pb.set_defaults(func=cmd_bootstrap)

    psh = sub.add_parser("short", help="Generate a zero-token 9:16 Short/Reel MP4")
    psh.add_argument("--text", required=True, help="Spoken script for the video")
    psh.add_argument("--title", default="", help="Optional headline overlay")
    psh.add_argument("--badge", default="AI SHORT • ZERO TOKENS")
    psh.add_argument("--voice", default="en-US-ChristopherNeural")
    psh.add_argument("--rate", default="+5%")
    psh.add_argument("--theme", choices=list(THEMES.keys()), default="midnight")
    psh.add_argument("--bg", default=None, help="Optional background image or video path")
    psh.add_argument("--out", default=None, help="Output MP4 path")
    psh.set_defaults(func=cmd_short)

    pc = sub.add_parser("clip", help="Clip & reframe any video or URL to 9:16 vertical MP4")
    pc.add_argument("--input", required=True, help="Local video path or URL")
    pc.add_argument("--start", type=float, default=0.0)
    pc.add_argument("--duration", type=float, default=30.0)
    pc.add_argument("--mode", choices=["blur", "crop"], default="blur")
    pc.add_argument("--headline", default="")
    pc.add_argument("--captions", action="store_true", help="Auto-caption locally if faster-whisper is installed")
    pc.add_argument("--out", default=None)
    pc.set_defaults(func=cmd_clip)

    pk = sub.add_parser("kids", help="Build the kids whiteboard shorts (kids/episodes)")
    pk.add_argument("ids", nargs="*", default=["all"], help="Episode numbers, or 'all'")
    pk.add_argument("--silent", action="store_true", help="Preview without voice")
    pk.add_argument("--sheet", action="store_true", help="Contact-sheet PNG instead of a video")
    pk.add_argument("--jobs", type=int, default=3)
    pk.set_defaults(func=cmd_kids)

    pserv = sub.add_parser("serve", help="Start the unified web dashboard")
    pserv.add_argument("--host", default="0.0.0.0")
    pserv.add_argument("--port", type=int, default=8765)
    pserv.set_defaults(func=cmd_serve)

    return p


def main() -> None:
    parser = build_parser()
    args = parser.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
