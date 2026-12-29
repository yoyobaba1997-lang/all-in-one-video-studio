#!/usr/bin/env python3
"""Build kids whiteboard shorts.   python kids/make.py [ids or 'all'] [--silent] [--sheet] [--jobs 3]"""
import argparse, json, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import voice  # noqa: E402

OUT = HERE.parent / "outputs" / "kids"


def build(ep: Path, silent: bool, sheet: bool) -> str:
    js = f"import e from {json.dumps(ep.as_uri())};console.log(JSON.stringify({{beats:e.beats.map(b=>({{say:b.say,voice:b.voice}})),bpm:e.bpm||104}}))"
    meta = json.loads(subprocess.run(["node", "--input-type=module", "-e", js], capture_output=True, text=True, check=True).stdout)
    clips, vmeta = voice.make_voices(meta["beats"], silent)
    OUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        td = Path(td); vj = td / "v.json"; vj.write_text(json.dumps(vmeta))
        if sheet:
            png = OUT / f"{ep.stem}.sheet.png"
            r = subprocess.run(["node", str(HERE / "render.mjs"), str(ep), str(vj), str(png), "-", "--still", "auto"], capture_output=True, text=True)
            return f"{ep.stem}: {r.stdout.strip() or r.stderr[-900:]}"
        vid, ev, wav = td / "v.mp4", td / "e.json", td / "a.wav"
        r = subprocess.run(["node", str(HERE / "render.mjs"), str(ep), str(vj), str(vid), str(ev)], capture_output=True, text=True)
        if r.returncode: return f"{ep.stem}: FAILED {r.stderr[-900:]}"
        num = int(ep.stem.split("-")[0])
        voice.mix(clips, json.loads(ev.read_text()), wav, seed=num, bpm=meta["bpm"])
        final = OUT / f"{ep.stem}{'.silent' if silent else ''}.mp4"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(vid), "-i", str(wav), "-c:v", "copy", "-af", "loudnorm=I=-15:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "2", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", str(final)], check=True)
    return f"{ep.stem}: {r.stdout.strip()} -> {final}"


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("ids", nargs="*", default=["all"]); p.add_argument("--silent", action="store_true", help="no TTS, estimated timing (preview)")
    p.add_argument("--sheet", action="store_true", help="contact-sheet PNG instead of a video"); p.add_argument("--jobs", type=int, default=3)
    a = p.parse_args()
    eps = [e for e in sorted((HERE / "episodes").glob("[0-9]*.mjs")) if "all" in a.ids or any(e.stem.startswith(i) for i in a.ids)]
    with ThreadPoolExecutor(a.jobs) as ex:
        lines = []
        for line in ex.map(lambda e: build(e, a.silent, a.sheet), eps): print(line, flush=True); lines.append(line)
    sys.exit(1 if any("FAILED" in x or "Error" in x for x in lines) else 0)
