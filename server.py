"""FastAPI backend for the All-in-One Video Studio web dashboard."""

from __future__ import annotations

import shutil
import sys
import tempfile
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.responses import FileResponse, HTMLResponse
from fastapi.staticfiles import StaticFiles

BASE_DIR = Path(__file__).resolve().parent
OUTPUTS_DIR = BASE_DIR / "outputs"
WEB_DIR = BASE_DIR / "web"
OUTPUTS_DIR.mkdir(parents=True, exist_ok=True)

if str(BASE_DIR) not in sys.path:
    sys.path.insert(0, str(BASE_DIR))

from engine.catalog import build_index, get_repo, load_registry, setup_repo_env
from engine.clipper import clip_to_vertical
from engine.short_generator import (
    DEFAULT_VOICES,
    THEMES,
    generate_short,
    has_ffmpeg,
    make_output_path,
)

app = FastAPI(title="All-in-One Video Studio", version="1.0.0")
app.mount("/outputs", StaticFiles(directory=str(OUTPUTS_DIR)), name="outputs")


@app.get("/", response_class=HTMLResponse)
def index() -> HTMLResponse:
    html_path = WEB_DIR / "index.html"
    if not html_path.exists():
        raise HTTPException(status_code=404, detail="Dashboard UI missing.")
    return HTMLResponse(html_path.read_text(encoding="utf-8"))


@app.get("/api/status")
def api_status() -> dict:
    reg = load_registry()
    outputs = list(OUTPUTS_DIR.glob("*.mp4"))
    return {
        "total_repos": reg["total_repos"],
        "total_skills": reg["total_skills"],
        "total_outputs": len(outputs),
        "tools": {
            "ffmpeg": has_ffmpeg(),
            "node": shutil.which("node") is not None,
            "python3": shutil.which("python3") is not None,
            "docker": shutil.which("docker") is not None,
            "rustc": shutil.which("rustc") is not None,
            "go": shutil.which("go") is not None,
            "yt_dlp": (BASE_DIR / ".venv" / "bin" / "yt-dlp").exists() or shutil.which("yt-dlp") is not None,
        },
        "voices": DEFAULT_VOICES,
        "themes": list(THEMES.keys()),
    }


@app.get("/api/registry")
def api_registry() -> dict:
    return load_registry()


@app.post("/api/reindex")
def api_reindex() -> dict:
    data = build_index(symlink_skills=True)
    return {"total_repos": data["total_repos"], "total_skills": data["total_skills"]}


@app.post("/api/repos/{repo_name}/setup")
def api_setup_repo(repo_name: str) -> dict:
    try:
        return setup_repo_env(repo_name)
    except FileNotFoundError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc


@app.get("/api/skills/{slug}")
def api_get_skill(slug: str) -> dict:
    reg = load_registry()
    for s in reg["skills"]:
        if s["slug"] == slug:
            p = Path(s["path"])
            content = p.read_text(encoding="utf-8", errors="ignore") if p.exists() else ""
            return {**s, "content": content[:24000]}
    raise HTTPException(status_code=404, detail="Skill not found")


@app.post("/api/generate/short")
async def api_generate_short(
    text: str = Form(...),
    title: str = Form(""),
    badge: str = Form("AI SHORT • ZERO TOKENS"),
    voice: str = Form("en-US-ChristopherNeural"),
    rate: str = Form("+5%"),
    theme: str = Form("midnight"),
    bg_file: Optional[UploadFile] = File(None),
) -> dict:
    tmp_bg_dir: Optional[tempfile.TemporaryDirectory] = None
    bg_path: Optional[Path] = None
    try:
        if bg_file and bg_file.filename:
            tmp_bg_dir = tempfile.TemporaryDirectory(prefix="studio_bg_")
            ext = Path(bg_file.filename).suffix or ".png"
            bg_path = Path(tmp_bg_dir.name) / f"bg{ext}"
            bg_path.write_bytes(await bg_file.read())

        out_path = make_output_path(OUTPUTS_DIR, "short")
        result = generate_short(
            text=text,
            out_path=out_path,
            title=title,
            badge=badge,
            voice=voice,
            rate=rate,
            theme=theme,
            bg_path=bg_path,
        )
        result["url"] = f"/outputs/{result['filename']}"
        return result
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    finally:
        if tmp_bg_dir is not None:
            tmp_bg_dir.cleanup()


@app.post("/api/generate/clip")
async def api_generate_clip(
    source_url: str = Form(""),
    start: float = Form(0.0),
    duration: float = Form(25.0),
    mode: str = Form("blur"),
    headline: str = Form(""),
    auto_captions: bool = Form(False),
    video_file: Optional[UploadFile] = File(None),
) -> dict:
    tmp_in_dir: Optional[tempfile.TemporaryDirectory] = None
    try:
        if video_file and video_file.filename:
            tmp_in_dir = tempfile.TemporaryDirectory(prefix="studio_in_")
            ext = Path(video_file.filename).suffix or ".mp4"
            src = Path(tmp_in_dir.name) / f"input{ext}"
            src.write_bytes(await video_file.read())
            source: str | Path = src
        elif source_url.strip():
            source = source_url.strip()
        else:
            raise HTTPException(status_code=400, detail="Provide either a video file upload or a video URL/path.")

        out_path = make_output_path(OUTPUTS_DIR, "clip")
        result = clip_to_vertical(
            source=source,
            out_path=out_path,
            start=start,
            duration=duration,
            mode=mode,
            headline=headline,
            auto_captions=auto_captions,
        )
        result["url"] = f"/outputs/{result['filename']}"
        return result
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    finally:
        if tmp_in_dir is not None:
            tmp_in_dir.cleanup()


@app.get("/api/outputs")
def api_outputs() -> dict:
    items = []
    for p in sorted(OUTPUTS_DIR.glob("*.mp4"), key=lambda x: x.stat().st_mtime, reverse=True):
        st = p.stat()
        items.append(
            {
                "filename": p.name,
                "url": f"/outputs/{p.name}",
                "size_mb": round(st.st_size / (1024 * 1024), 2),
                "modified": int(st.st_mtime),
            }
        )
    return {"outputs": items}


@app.delete("/api/outputs/{filename}")
def api_delete_output(filename: str) -> dict:
    safe_name = Path(filename).name
    target = (OUTPUTS_DIR / safe_name).resolve()
    if target.parent != OUTPUTS_DIR.resolve() or not target.exists():
        raise HTTPException(status_code=404, detail="Output file not found.")
    target.unlink()
    return {"deleted": safe_name}
