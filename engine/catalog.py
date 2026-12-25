"""Repository catalog and unified Agent Skills Hub indexer.

Brings all forked GitHub repositories under repos/<category>/<name> into a single
searchable registry, detects stacks and setup state, and aggregates all discovered
SKILL.md definitions into skills_hub/.
"""

from __future__ import annotations

import json
import os
import re
import subprocess
from pathlib import Path
from typing import Any


BASE_DIR = Path(__file__).resolve().parent.parent
REPOS_DIR = BASE_DIR / "repos"
SKILLS_HUB_DIR = BASE_DIR / "skills_hub"
REGISTRY_PATH = BASE_DIR / "registry.json"

CATEGORY_META: dict[str, dict[str, str]] = {
    "programmatic": {
        "label": "Programmatic / Code-to-Video",
        "token_profile": "Zero / Minimal Tokens",
        "summary": "Render MP4s directly from HTML, CSS, React, TypeScript, or native code.",
    },
    "skills": {
        "label": "Agent Skills & Toolkits",
        "token_profile": "Low Tokens (Compact Prompts)",
        "summary": "Reusable coding-agent skills, recipes, and templates for Reels, Shorts & promos.",
    },
    "faceless": {
        "label": "Automated Faceless Shorts",
        "token_profile": "Low / Zero Tokens (Script + Free TTS)",
        "summary": "Turn short scripts or topics into narrated vertical videos using TTS + FFmpeg/MoviePy.",
    },
    "clippers": {
        "label": "Long-Form to Shorts Clippers",
        "token_profile": "Low Tokens (Local Whisper + FFmpeg)",
        "summary": "Extract viral vertical 9:16 Reels/Shorts from long-form videos or podcasts.",
    },
    "support": {
        "label": "Support & SDK Skills",
        "token_profile": "Reference / Optional",
        "summary": "Pre-existing helper skills fork from your GitHub account.",
    },
}

REPO_NOTES: dict[str, dict[str, str]] = {
    "remotion": {"desc": "React programmatic video rendering framework", "quickstart": "npm install && npx remotion studio"},
    "openmotion": {"desc": "Open-source CapCut & motion graphics editor with MP4 export", "quickstart": "npm install && npm run dev"},
    "fframes": {"desc": "Fast programmatic video rendering framework", "quickstart": "Check README for Rust/Node workspace commands"},
    "html-video": {"desc": "HTML, CSS & data to MP4 for coding agents (21 templates)", "quickstart": "npm install"},
    "kinetograph": {"desc": "Blazingly fast programmatic video engine for agents", "quickstart": "Check README for build command"},
    "zerochrome": {"desc": "Zero-browser ultra-light programmatic video engine", "quickstart": "Check README for build command"},
    "motionscript": {"desc": "Zero-dependency CLI rendering JS/TS/JSX/TSX to video", "quickstart": "Check README for mos CLI install"},
    "hyperframes": {"desc": "Open-source AI video editor: write HTML, render MP4 (HeyGen)", "quickstart": "npm install"},
    "OpenMontage": {"desc": "Open-source AI agent video production system", "quickstart": "Check README for agent/CLI setup"},
    "video-shotcraft": {"desc": "Remotion video skill: 124 shot recipes & 150 motion previews", "quickstart": "Copy skills into your coding agent"},
    "brag": {"desc": "One-command short launch video generator from any repo", "quickstart": "Check README for CLI command"},
    "stickman-video-director": {"desc": "Turn any script into animated stickman Shorts/TikToks", "quickstart": "Invoke SKILL.md from your coding agent"},
    "awesome-claude-video-skills": {"desc": "Curated index of 180 coding-agent video repos", "quickstart": "Browse README.md catalog"},
    "claude-animation-skills": {"desc": "16 skills for generating Reel animations without footage", "quickstart": "Invoke SKILL.md from your coding agent"},
    "herk-edit-kit": {"desc": "15 skills for transcript-driven Reels & Shorts editing", "quickstart": "Invoke SKILL.md from your coding agent"},
    "MoneyPrinterTurbo": {"desc": "One-click HD short video generator from topic/keyword", "quickstart": "pip install -r requirements.txt && python webui.py"},
    "MoneyPrinterV2": {"desc": "Automated YouTube Shorts & online content workflows", "quickstart": "pip install -r requirements.txt && python src/main.py"},
    "MoneyPrinter": {"desc": "Automated YouTube Shorts creator using MoviePy", "quickstart": "pip install -r requirements.txt"},
    "ShortGPT": {"desc": "Framework for YouTube Shorts / TikTok channel automation", "quickstart": "pip install -r requirements.txt"},
    "purffle-shorts": {"desc": "Python faceless Shorts maker (Ollama/any LLM + free TTS)", "quickstart": "pip install -r requirements.txt"},
    "VUZA-Free-AI-Video-Creator-and-Pinterest-Video-Scraper": {"desc": "Free voiceover/subtitles + Pinterest/Pexels/Pixabay scraper", "quickstart": "pip install -r requirements.txt"},
    "yt-automation": {"desc": "100% free Shorts pipeline (Groq + Kokoro TTS + FFmpeg)", "quickstart": "pip install -r requirements.txt"},
    "autoclip": {"desc": "Local-first OpusClip alternative & MCP server", "quickstart": "Check README / docker-compose.yml"},
    "AI-Youtube-Shorts-Generator": {"desc": "Whisper + LLM highlight detection to vertical 9:16 shorts", "quickstart": "pip install -r requirements.txt"},
    "gemini-skills": {"desc": "Skills for Gemini API, SDK & agent interactions (pre-existing)", "quickstart": "Browse skills/ folder"},
}


def _detect_stack(repo_path: Path) -> list[str]:
    stack: list[str] = []
    if (repo_path / "package.json").exists():
        stack.append("Node/TS")
    if (repo_path / "requirements.txt").exists() or (repo_path / "pyproject.toml").exists():
        stack.append("Python")
    if (repo_path / "Cargo.toml").exists():
        stack.append("Rust")
    if (repo_path / "go.mod").exists():
        stack.append("Go")
    if (repo_path / "Dockerfile").exists() or (repo_path / "docker-compose.yml").exists() or (repo_path / "compose.yaml").exists():
        stack.append("Docker")
    if list(repo_path.glob("**/SKILL.md")) or (repo_path / "skills").is_dir():
        stack.append("Skills")
    return stack or ["Docs/Scripts"]


def _read_readme_excerpt(repo_path: Path) -> str:
    for fname in ("README.md", "readme.md", "README.en.md", "Readme.md"):
        p = repo_path / fname
        if p.exists():
            try:
                text = p.read_text(encoding="utf-8", errors="ignore")[:3000]
                # Return non-empty plain lines skipping badge spam
                lines = []
                for raw in text.splitlines():
                    s = raw.strip()
                    if not s or s.startswith("![") or s.startswith("[![") or s.startswith("<p ") or s.startswith("<div"):
                        continue
                    lines.append(re.sub(r"<[^>]+>", "", s))
                    if len(lines) >= 12:
                        break
                return "\n".join(lines)[:900]
            except OSError:
                pass
    return ""


def _dir_size_mb(path: Path) -> float:
    total = 0
    for root, dirs, files in os.walk(path):
        # Skip .git pack overhead scan if huge? Keep accurate but fast
        for fn in files:
            try:
                total += (Path(root) / fn).stat().st_size
            except OSError:
                pass
    return round(total / (1024 * 1024), 1)


def _is_env_ready(repo_path: Path) -> bool:
    return (repo_path / ".venv").is_dir() or (repo_path / "node_modules").is_dir()


def _truncate_words(text: str, limit: int = 180) -> str:
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= limit:
        return text
    cut = text[:limit].rsplit(" ", 1)[0].rstrip(".,;:-")
    return (cut or text[:limit]) + "…"


def _parse_skill_frontmatter(skill_md: Path) -> tuple[str, str]:
    try:
        raw = skill_md.read_text(encoding="utf-8", errors="ignore")[:3000]
    except OSError:
        return skill_md.parent.name, ""
    name = skill_md.parent.name
    desc = ""
    if raw.startswith("---"):
        parts = raw.split("---", 2)
        if len(parts) >= 3:
            fm = parts[1]
            m_name = re.search(r"^name:\s*(.+)$", fm, re.MULTILINE)
            if m_name:
                name = m_name.group(1).strip().strip("\"'")
            lines = fm.splitlines()
            for idx, line in enumerate(lines):
                m_desc = re.match(r"^description:\s*(.*)$", line)
                if m_desc:
                    val = m_desc.group(1).strip().strip("\"'")
                    if val in {"|", ">", "|-", ">-", "|+", ">+"} or not val:
                        collected: list[str] = []
                        for nxt in lines[idx + 1 :]:
                            if nxt and (nxt[0].isspace()):
                                collected.append(nxt.strip())
                            elif not nxt.strip():
                                continue
                            else:
                                break
                        desc = " ".join(collected)
                    else:
                        desc = val
                    break
    if not desc or desc in {"|", ">", "|-", ">-"}:
        body = raw.split("---", 2)[2] if raw.startswith("---") and raw.count("---") >= 2 else raw
        for line in body.splitlines():
            s = line.strip()
            if s and not s.startswith(("#", "---", "name:", "description:", "```")):
                desc = s
                break
    return name, _truncate_words(desc, 180)


def build_index(symlink_skills: bool = True) -> dict[str, Any]:
    """Scan all cloned repositories, index skills into skills_hub/, and save registry.json."""
    repos: list[dict[str, Any]] = []
    skills: list[dict[str, Any]] = []

    if symlink_skills:
        SKILLS_HUB_DIR.mkdir(parents=True, exist_ok=True)
        # Clean stale symlinks only
        for item in SKILLS_HUB_DIR.iterdir():
            if item.is_symlink():
                item.unlink()

    if REPOS_DIR.exists():
        for cat_dir in sorted(REPOS_DIR.iterdir()):
            if not cat_dir.is_dir():
                continue
            cat = cat_dir.name
            for repo_dir in sorted(cat_dir.iterdir()):
                if not repo_dir.is_dir() or not (repo_dir / ".git").exists():
                    continue
                name = repo_dir.name
                notes = REPO_NOTES.get(name, {})
                stack = _detect_stack(repo_dir)
                readme_excerpt = _read_readme_excerpt(repo_dir)

                # Discover SKILL.md files (limit depth to avoid noise in node_modules)
                repo_skills: list[str] = []
                for root, dirs, files in os.walk(repo_dir):
                    dirs[:] = [d for d in dirs if d not in {".git", "node_modules", ".venv", "__pycache__", "dist", "build"}]
                    rel_depth = len(Path(root).relative_to(repo_dir).parts)
                    if rel_depth > 4:
                        dirs[:] = []
                        continue
                    if "SKILL.md" in files:
                        sm = Path(root) / "SKILL.md"
                        s_name, s_desc = _parse_skill_frontmatter(sm)
                        slug = re.sub(r"[^a-zA-Z0-9_-]+", "-", f"{name}__{s_name}").strip("-")[:80]
                        if symlink_skills:
                            link_path = SKILLS_HUB_DIR / slug
                            try:
                                if not link_path.exists():
                                    link_path.symlink_to(sm.parent)
                            except OSError:
                                pass
                        skills.append(
                            {
                                "slug": slug,
                                "name": s_name,
                                "repo": name,
                                "category": cat,
                                "description": s_desc,
                                "path": str(sm),
                                "dir": str(sm.parent),
                            }
                        )
                        repo_skills.append(s_name)

                repos.append(
                    {
                        "name": name,
                        "fork": f"yoyobaba1997-lang/{name}",
                        "url": f"https://github.com/yoyobaba1997-lang/{name}",
                        "category": cat,
                        "category_label": CATEGORY_META.get(cat, {}).get("label", cat),
                        "token_profile": CATEGORY_META.get(cat, {}).get("token_profile", "Low Tokens"),
                        "description": notes.get("desc", ""),
                        "quickstart": notes.get("quickstart", "Check README.md"),
                        "stack": stack,
                        "path": str(repo_dir),
                        "size_mb": _dir_size_mb(repo_dir),
                        "env_ready": _is_env_ready(repo_dir),
                        "skills_count": len(repo_skills),
                        "readme_excerpt": readme_excerpt,
                    }
                )

    data = {
        "total_repos": len(repos),
        "total_skills": len(skills),
        "categories": CATEGORY_META,
        "repos": repos,
        "skills": skills,
    }
    REGISTRY_PATH.write_text(json.dumps(data, indent=2), encoding="utf-8")
    return data


def load_registry() -> dict[str, Any]:
    if REGISTRY_PATH.exists():
        return json.loads(REGISTRY_PATH.read_text(encoding="utf-8"))
    return build_index(symlink_skills=True)


def get_repo(name: str) -> dict[str, Any] | None:
    reg = load_registry()
    low = name.lower()
    for r in reg["repos"]:
        if r["name"].lower() == low:
            return r
    return None


def setup_repo_env(name: str) -> dict[str, Any]:
    """Install a forked repo's own isolated Python venv or node_modules on demand."""
    repo = get_repo(name)
    if not repo:
        raise FileNotFoundError(f"Repository '{name}' not found in catalog.")
    rpath = Path(repo["path"])
    logs: list[str] = []
    did_any = False

    req = rpath / "requirements.txt"
    if req.exists():
        venv_dir = rpath / ".venv"
        if not venv_dir.exists():
            subprocess.run(["python3", "-m", "venv", str(venv_dir)], check=True)
            logs.append(f"Created isolated venv at {venv_dir}")
        proc = subprocess.run(
            [str(venv_dir / "bin" / "pip"), "install", "-r", str(req)],
            capture_output=True,
            text=True,
        )
        logs.append(proc.stdout[-800:] + ("\n" + proc.stderr[-800:] if proc.stderr else ""))
        if proc.returncode != 0:
            raise RuntimeError(f"pip install failed for {name}:\n{proc.stderr[-1000:]}")
        did_any = True

    pkg = rpath / "package.json"
    if pkg.exists() and not did_any:
        proc = subprocess.run(["npm", "install", "--no-audit", "--no-fund"], cwd=str(rpath), capture_output=True, text=True)
        logs.append(proc.stdout[-800:] + ("\n" + proc.stderr[-800:] if proc.stderr else ""))
        if proc.returncode != 0:
            raise RuntimeError(f"npm install failed for {name}:\n{proc.stderr[-1000:]}")
        did_any = True

    if not did_any:
        logs.append("No requirements.txt or package.json found at repo root — ready to browse or invoke skills directly.")

    build_index(symlink_skills=True)
    return {"repo": repo["name"], "status": "ok", "did_install": did_any, "log": "\n".join(logs).strip()}
