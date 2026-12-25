"""Local-first 9:16 vertical video clipper for Reels / Shorts / TikTok.

Supports:
- Local video files or remote URLs (downloaded via yt-dlp)
- Blur-fill vertical framing (default) or center crop to 1080x1920
- Optional top headline banner burned directly via ASS
- Optional local Whisper transcription via faster-whisper when installed
"""

from __future__ import annotations

import subprocess
import tempfile
import uuid
from pathlib import Path
from typing import Optional

from .short_generator import _escape_ffmpeg_filter_path, _fmt_ass_time, _probe_duration


def _write_clip_ass(ass_path: Path, headline: str, duration: float, cues: list[tuple[float, float, str]]) -> None:
    lines = [
        "[Script Info]",
        "ScriptType: v4.00+",
        "PlayResX: 1080",
        "PlayResY: 1920",
        "WrapStyle: 0",
        "",
        "[V4+ Styles]",
        "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, "
        "Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, "
        "Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
        "Style: Headline,DejaVu Sans,60,&H00FFFFFF&,&H0000FFFF&,&H00000000&,&HC0000000&,"
        "-1,0,0,0,100,100,1,0,3,18,0,8,70,70,180,1",
        "Style: Sub,DejaVu Sans,64,&H00FFFFFF&,&H0000FFFF&,&H00000000&,&H80000000&,"
        "-1,0,0,0,100,100,1,0,1,6,2,2,80,80,290,1",
        "",
        "[Events]",
        "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    ]
    if headline.strip():
        safe = headline.strip().replace("{", "(").replace("}", ")")
        lines.append(f"Dialogue: 1,0:00:00.00,{_fmt_ass_time(duration)},Headline,,0,0,0,,{safe}")
    for start, end, text in cues:
        safe = text.strip().replace("{", "(").replace("}", ")").replace("\n", " ")
        lines.append(f"Dialogue: 0,{_fmt_ass_time(start)},{_fmt_ass_time(end)},Sub,,0,0,0,,{safe}")
    ass_path.write_text("\n".join(lines), encoding="utf-8")


def _try_transcribe_whisper(media_path: Path) -> list[tuple[float, float, str]]:
    try:
        from faster_whisper import WhisperModel  # type: ignore
    except ImportError:
        return []
    model = WhisperModel("tiny", device="cpu", compute_type="int8")
    segments, _ = model.transcribe(str(media_path), vad_filter=True)
    return [(seg.start, seg.end, seg.text.strip()) for seg in segments if seg.text.strip()]


def clip_to_vertical(
    source: str | Path,
    out_path: str | Path,
    *,
    start: float = 0.0,
    duration: float = 30.0,
    mode: str = "blur",
    headline: str = "",
    auto_captions: bool = False,
) -> dict:
    """Trim and reframe any video (file path or URL) into a 1080x1920 vertical clip."""
    out_file = Path(out_path).expanduser().resolve()
    out_file.parent.mkdir(parents=True, exist_ok=True)
    src_str = str(source).strip()

    with tempfile.TemporaryDirectory(prefix="studio_clip_") as tmp:
        tmp_dir = Path(tmp)
        if src_str.startswith(("http://", "https://")):
            dl_target = tmp_dir / "source.mp4"
            dl = subprocess.run(
                [
                    "yt-dlp",
                    "-f",
                    "bestvideo[ext=mp4][height<=1080]+bestaudio[ext=m4a]/best[ext=mp4]/best",
                    "--merge-output-format",
                    "mp4",
                    "-o",
                    str(dl_target),
                    src_str,
                ],
                capture_output=True,
                text=True,
            )
            if dl.returncode != 0 or not dl_target.exists():
                raise RuntimeError(f"yt-dlp download failed:\n{dl.stderr[-1000:]}")
            in_file = dl_target
        else:
            in_file = Path(src_str).expanduser().resolve()
            if not in_file.exists():
                raise FileNotFoundError(f"Input video not found: {in_file}")

        total_len = _probe_duration(in_file)
        actual_start = max(0.0, min(start, max(0.0, total_len - 0.5)))
        actual_dur = max(0.5, min(duration, total_len - actual_start))

        # Optionally generate local captions
        cues: list[tuple[float, float, str]] = []
        trimmed_tmp: Optional[Path] = None
        if auto_captions:
            trimmed_tmp = tmp_dir / "trimmed.wav"
            subprocess.run(
                [
                    "ffmpeg",
                    "-y",
                    "-ss",
                    f"{actual_start:.3f}",
                    "-t",
                    f"{actual_dur:.3f}",
                    "-i",
                    str(in_file),
                    "-vn",
                    "-ac",
                    "1",
                    "-ar",
                    "16000",
                    str(trimmed_tmp),
                ],
                capture_output=True,
                check=False,
            )
            if trimmed_tmp.exists():
                cues = _try_transcribe_whisper(trimmed_tmp)

        ass_filter = ""
        if headline.strip() or cues:
            ass_path = tmp_dir / "clip.ass"
            _write_clip_ass(ass_path, headline=headline, duration=actual_dur, cues=cues)
            ass_filter = f",ass='{_escape_ffmpeg_filter_path(ass_path)}'"

        if mode == "crop":
            filter_complex = (
                f"[0:v]scale=1080:1920:force_original_aspect_ratio=increase,"
                f"crop=1080:1920{ass_filter}[v]"
            )
        else:
            # Blur-fill vertical framing preserves the full horizontal scene cleanly
            filter_complex = (
                "[0:v]split=2[bg][fg];"
                "[bg]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=28:12[bg_blur];"
                "[fg]scale=1080:1920:force_original_aspect_ratio=decrease[fg_fit];"
                f"[bg_blur][fg_fit]overlay=(W-w)/2:(H-h)/2{ass_filter}[v]"
            )

        cmd = [
            "ffmpeg",
            "-y",
            "-ss",
            f"{actual_start:.3f}",
            "-t",
            f"{actual_dur:.3f}",
            "-i",
            str(in_file),
            "-filter_complex",
            filter_complex,
            "-map",
            "[v]",
            "-map",
            "0:a?",
            "-c:v",
            "libx264",
            "-preset",
            "veryfast",
            "-crf",
            "23",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-movflags",
            "+faststart",
            str(out_file),
        ]
        proc = subprocess.run(cmd, capture_output=True, text=True)
        if proc.returncode != 0:
            raise RuntimeError(f"ffmpeg clip failed:\n{proc.stderr[-1200:]}")

    return {
        "id": uuid.uuid4().hex[:8],
        "file": str(out_file),
        "filename": out_file.name,
        "start": round(actual_start, 2),
        "duration": round(actual_dur, 2),
        "size_mb": round(out_file.stat().st_size / (1024 * 1024), 2),
        "resolution": "1080x1920",
        "mode": mode,
        "captions_count": len(cues),
        "tokens_used": 0,
    }
