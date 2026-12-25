"""Zero-token 9:16 vertical Short / Reel generator.

Pipeline:
1. edge-tts synthesizes free neural voiceover MP3 + exact word/sentence timing cues.
2. Pillow renders a clean 1080x1920 themed background canvas (or uses a user image/video).
3. ffmpeg composites subtle zoom/drift motion, progress bar, title badge, styled ASS captions,
   and encodes an H.264/AAC MP4 ready for Instagram Reels, YouTube Shorts, and TikTok.
"""

from __future__ import annotations

import asyncio
import math
import os
import re
import shutil
import subprocess
import tempfile
import uuid
from dataclasses import dataclass
from pathlib import Path
from typing import Optional

import edge_tts
from PIL import Image, ImageDraw, ImageFont


THEMES: dict[str, dict[str, tuple[int, int, int]]] = {
    "midnight": {
        "top": (12, 16, 38),
        "bottom": (30, 18, 62),
        "accent": (99, 102, 241),
        "accent2": (56, 189, 248),
        "text": (248, 250, 252),
    },
    "sunset": {
        "top": (28, 12, 34),
        "bottom": (108, 36, 52),
        "accent": (251, 146, 60),
        "accent2": (244, 114, 182),
        "text": (255, 247, 237),
    },
    "emerald": {
        "top": (7, 25, 24),
        "bottom": (15, 58, 49),
        "accent": (52, 211, 153),
        "accent2": (45, 212, 191),
        "text": (240, 253, 250),
    },
    "cyber": {
        "top": (9, 9, 19),
        "bottom": (22, 12, 42),
        "accent": (236, 72, 153),
        "accent2": (34, 211, 238),
        "text": (250, 250, 255),
    },
    "minimal": {
        "top": (20, 20, 23),
        "bottom": (39, 39, 44),
        "accent": (250, 204, 21),
        "accent2": (228, 228, 231),
        "text": (250, 250, 250),
    },
}

DEFAULT_VOICES = [
    {"id": "en-US-ChristopherNeural", "label": "Christopher (English US, Male)"},
    {"id": "en-US-JennyNeural", "label": "Jenny (English US, Female)"},
    {"id": "en-US-AriaNeural", "label": "Aria (English US, Female)"},
    {"id": "en-IN-NeerjaNeural", "label": "Neerja (English India, Female)"},
    {"id": "en-IN-PrabhatNeural", "label": "Prabhat (English India, Male)"},
    {"id": "en-GB-RyanNeural", "label": "Ryan (English UK, Male)"},
    {"id": "hi-IN-SwaraNeural", "label": "Swara (Hindi, Female)"},
    {"id": "hi-IN-MadhurNeural", "label": "Madhur (Hindi, Male)"},
]


@dataclass
class CaptionCue:
    start: float
    end: float
    text: str


def _find_font(bold: bool = True) -> str:
    candidates = (
        [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        ]
        if bold
        else [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        ]
    )
    for path in candidates:
        if os.path.exists(path):
            return path
    return ""


def _fmt_ass_time(seconds: float) -> str:
    seconds = max(0.0, seconds)
    hours = int(seconds // 3600)
    minutes = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    centis = int(round((seconds - math.floor(seconds)) * 100))
    if centis >= 100:
        centis = 99
    return f"{hours}:{minutes:02d}:{secs:02d}.{centis:02d}"


def _probe_duration(path: Path) -> float:
    res = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    return max(0.5, float(res.stdout.strip()))


def _clean_text(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def _split_into_caption_chunks(text: str, total_duration: float, words_per_chunk: int = 5) -> list[CaptionCue]:
    words = _clean_text(text).split()
    if not words:
        return []
    chunks = [
        " ".join(words[i : i + words_per_chunk])
        for i in range(0, len(words), words_per_chunk)
    ]
    total_chars = sum(max(1, len(c)) for c in chunks)
    cues: list[CaptionCue] = []
    cursor = 0.0
    for chunk in chunks:
        weight = max(1, len(chunk)) / total_chars
        dur = max(0.6, total_duration * weight)
        cues.append(CaptionCue(start=cursor, end=cursor + dur, text=chunk))
        cursor += dur
    if cues:
        scale = total_duration / cursor if cursor > 0 else 1.0
        cur = 0.0
        for cue in cues:
            span = (cue.end - cue.start) * scale
            cue.start = cur
            cue.end = cur + span
            cur += span
    return cues


async def _synthesize_tts(text: str, voice: str, rate: str, audio_path: Path) -> list[CaptionCue]:
    communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate)
    word_events: list[CaptionCue] = []
    sentence_events: list[CaptionCue] = []

    with open(audio_path, "wb") as f:
        async for chunk in communicate.stream():
            ctype = chunk.get("type")
            if ctype == "audio":
                f.write(chunk["data"])
            elif ctype == "WordBoundary":
                start = chunk["offset"] / 10_000_000.0
                dur = chunk["duration"] / 10_000_000.0
                word_events.append(CaptionCue(start=start, end=start + dur, text=chunk["text"]))
            elif ctype == "SentenceBoundary":
                start = chunk["offset"] / 10_000_000.0
                dur = chunk["duration"] / 10_000_000.0
                sentence_events.append(CaptionCue(start=start, end=start + dur, text=chunk["text"]))

    if word_events:
        # Group into crisp 4-word Reels-style captions with exact speech timings
        grouped: list[CaptionCue] = []
        buf: list[CaptionCue] = []
        for ev in word_events:
            buf.append(ev)
            if len(buf) >= 4 or ev.text.endswith((".", "!", "?", ";")):
                grouped.append(
                    CaptionCue(
                        start=buf[0].start,
                        end=max(buf[-1].end, buf[0].start + 0.35),
                        text=" ".join(b.text for b in buf),
                    )
                )
                buf = []
        if buf:
            grouped.append(
                CaptionCue(
                    start=buf[0].start,
                    end=max(buf[-1].end, buf[0].start + 0.35),
                    text=" ".join(b.text for b in buf),
                )
            )
        return grouped

    if sentence_events:
        cues: list[CaptionCue] = []
        for ev in sentence_events:
            sub = _split_into_caption_chunks(ev.text, max(0.6, ev.end - ev.start), words_per_chunk=5)
            for s in sub:
                cues.append(CaptionCue(start=ev.start + s.start, end=ev.start + s.end, text=s.text))
        return cues

    return []


def _write_ass(cues: list[CaptionCue], ass_path: Path, title: str, accent_rgb: tuple[int, int, int]) -> None:
    r, g, b = accent_rgb
    # ASS uses &HAABBGGRR&
    accent_ass = f"&H00{b:02X}{g:02X}{r:02X}&"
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
        f"Style: Caption,DejaVu Sans,78,&H00FFFFFF&,{accent_ass},&H00000000&,&H80000000&,"
        "-1,0,0,0,100,100,1,0,1,6,3,5,90,90,260,1",
        f"Style: Title,DejaVu Sans,52,{accent_ass},&H00FFFFFF&,&H00000000&,&H60000000&,"
        "-1,0,0,0,100,100,2,0,1,4,2,8,80,80,220,1",
        "",
        "[Events]",
        "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    ]
    if title.strip():
        safe_title = title.replace("{", "(").replace("}", ")").upper()
        last_end = cues[-1].end + 0.5 if cues else 10.0
        lines.append(
            f"Dialogue: 1,0:00:00.00,{_fmt_ass_time(last_end)},Title,,0,0,0,,{safe_title}"
        )

    for cue in cues:
        safe = cue.text.replace("{", "(").replace("}", ")").replace("\n", " ")
        # Gentle pop-in transform
        anim = r"{\fscx88\fscy88\t(0,110,\fscx100\fscy100)}"
        lines.append(
            f"Dialogue: 0,{_fmt_ass_time(cue.start)},{_fmt_ass_time(cue.end)},Caption,,0,0,0,,{anim}{safe}"
        )

    ass_path.write_text("\n".join(lines), encoding="utf-8")


def _render_theme_background(out_png: Path, theme_name: str, badge: str = "") -> None:
    theme = THEMES.get(theme_name, THEMES["midnight"])
    w, h = 1080, 1920
    img = Image.new("RGB", (w, h), theme["top"])
    draw = ImageDraw.Draw(img, "RGBA")

    # Smooth vertical gradient
    t_r, t_g, t_b = theme["top"]
    b_r, b_g, b_b = theme["bottom"]
    for y in range(h):
        ratio = y / (h - 1)
        r = int(t_r + (b_r - t_r) * ratio)
        g = int(t_g + (b_g - t_g) * ratio)
        b = int(t_b + (b_b - t_b) * ratio)
        draw.line([(0, y), (w, y)], fill=(r, g, b, 255))

    # Subtle glowing orbs for modern Reels depth
    ac = theme["accent"]
    ac2 = theme["accent2"]
    for radius, alpha in [(460, 18), (330, 24), (210, 32)]:
        draw.ellipse((w - 220 - radius, 260 - radius, w - 220 + radius, 260 + radius), fill=(*ac, alpha))
        draw.ellipse((190 - radius, h - 380 - radius, 190 + radius, h - 380 + radius), fill=(*ac2, alpha))

    # Minimal grid lines
    for x in range(0, w, 120):
        draw.line([(x, 0), (x, h)], fill=(255, 255, 255, 10), width=1)
    for y in range(0, h, 120):
        draw.line([(0, y), (w, y)], fill=(255, 255, 255, 10), width=1)

    # Top accent pill if badge provided
    if badge.strip():
        font_path = _find_font(bold=True)
        font = ImageFont.truetype(font_path, 34) if font_path else ImageFont.load_default()
        label = badge.strip().upper()[:28]
        bbox = draw.textbbox((0, 0), label, font=font)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        px, py = 36, 18
        box = ((w - tw) // 2 - px, 130, (w + tw) // 2 + px, 130 + th + py * 2)
        draw.rounded_rectangle(box, radius=40, fill=(*ac, 55), outline=(*ac, 180), width=3)
        draw.text(((w - tw) // 2, 130 + py - 4), label, font=font, fill=(*theme["text"], 240))

    # Soft vignette border frame
    draw.rounded_rectangle((42, 42, w - 42, h - 42), radius=48, outline=(255, 255, 255, 28), width=3)
    img.save(out_png)


def _escape_ffmpeg_filter_path(path: Path) -> str:
    return str(path).replace("\\", "/").replace(":", "\\:").replace("'", "\\'")


def generate_short(
    text: str,
    out_path: str | Path,
    *,
    title: str = "",
    badge: str = "AI SHORT • ZERO TOKENS",
    voice: str = "en-US-ChristopherNeural",
    rate: str = "+5%",
    theme: str = "midnight",
    bg_path: Optional[str | Path] = None,
) -> dict:
    """Generate a vertical 1080x1920 MP4 Short/Reel with free TTS & burned captions."""
    script = _clean_text(text)
    if not script:
        raise ValueError("Script text cannot be empty.")

    out_file = Path(out_path).expanduser().resolve()
    out_file.parent.mkdir(parents=True, exist_ok=True)
    theme_data = THEMES.get(theme, THEMES["midnight"])

    with tempfile.TemporaryDirectory(prefix="studio_short_") as tmp:
        tmp_dir = Path(tmp)
        audio_path = tmp_dir / "voice.mp3"
        ass_path = tmp_dir / "captions.ass"
        bg_png = tmp_dir / "bg.png"

        # 1. Synthesize voiceover + timestamps via edge-tts
        cues = asyncio.run(_synthesize_tts(script, voice=voice, rate=rate, audio_path=audio_path))
        duration = _probe_duration(audio_path) + 0.45
        if not cues:
            cues = _split_into_caption_chunks(script, max(0.8, duration - 0.45), words_per_chunk=4)

        # 2. Build styled ASS captions
        _write_ass(cues, ass_path, title=title, accent_rgb=theme_data["accent"])
        ass_escaped = _escape_ffmpeg_filter_path(ass_path)

        # 3. Prepare background & composite with ffmpeg
        use_video_bg = False
        custom_bg: Optional[Path] = None
        if bg_path:
            p = Path(bg_path).expanduser().resolve()
            if p.exists():
                custom_bg = p
                if p.suffix.lower() in {".mp4", ".mov", ".mkv", ".webm", ".m4v"}:
                    use_video_bg = True

        if custom_bg and use_video_bg:
            vf = (
                "scale=1080:1920:force_original_aspect_ratio=increase,"
                "crop=1080:1920,"
                "eq=brightness=-0.12:saturation=0.95,"
                f"drawbox=x=0:y=1904:w='1080*(t/{duration:.3f})':h=16:color=0x{theme_data['accent'][0]:02x}{theme_data['accent'][1]:02x}{theme_data['accent'][2]:02x}@0.95:t=fill,"
                f"ass='{ass_escaped}'"
            )
            cmd = [
                "ffmpeg",
                "-y",
                "-stream_loop",
                "-1",
                "-i",
                str(custom_bg),
                "-i",
                str(audio_path),
                "-t",
                f"{duration:.3f}",
                "-vf",
                vf,
                "-map",
                "0:v:0",
                "-map",
                "1:a:0",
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
        else:
            if custom_bg:
                # Normalize custom image into 1080x1920 darkened background
                img = Image.open(custom_bg).convert("RGB")
                src_ratio = img.width / img.height
                dst_ratio = 1080 / 1920
                if src_ratio > dst_ratio:
                    new_w = int(img.height * dst_ratio)
                    left = (img.width - new_w) // 2
                    img = img.crop((left, 0, left + new_w, img.height))
                else:
                    new_h = int(img.width / dst_ratio)
                    top = (img.height - new_h) // 2
                    img = img.crop((0, top, img.width, top + new_h))
                img = img.resize((1080, 1920), Image.Resampling.LANCZOS)
                overlay = Image.new("RGBA", (1080, 1920), (8, 10, 18, 125))
                img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
                img.save(bg_png)
            else:
                _render_theme_background(bg_png, theme_name=theme, badge=badge)

            accent_hex = f"0x{theme_data['accent'][0]:02x}{theme_data['accent'][1]:02x}{theme_data['accent'][2]:02x}"
            # Subtle slow zoom motion + bottom progress bar + burned ASS captions
            frames = max(1, int(math.ceil(duration * 30)))
            vf = (
                f"zoompan=z='min(zoom+0.0005,1.08)':d={frames}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1080x1920:fps=30,"
                f"drawbox=x=0:y=1904:w='1080*(t/{duration:.3f})':h=16:color={accent_hex}@0.95:t=fill,"
                f"ass='{ass_escaped}'"
            )
            cmd = [
                "ffmpeg",
                "-y",
                "-i",
                str(bg_png),
                "-i",
                str(audio_path),
                "-t",
                f"{duration:.3f}",
                "-vf",
                vf,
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
            raise RuntimeError(f"ffmpeg failed:\n{proc.stderr[-1200:]}")

    size_bytes = out_file.stat().st_size
    return {
        "id": uuid.uuid4().hex[:8],
        "file": str(out_file),
        "filename": out_file.name,
        "duration": round(duration, 2),
        "size_mb": round(size_bytes / (1024 * 1024), 2),
        "resolution": "1080x1920",
        "voice": voice,
        "theme": theme,
        "tokens_used": 0,
        "cues": len(cues),
    }


def make_output_path(outputs_dir: Path, prefix: str = "short") -> Path:
    outputs_dir.mkdir(parents=True, exist_ok=True)
    return outputs_dir / f"{prefix}_{uuid.uuid4().hex[:8]}.mp4"


def has_ffmpeg() -> bool:
    return shutil.which("ffmpeg") is not None and shutil.which("ffprobe") is not None
