"""Voice, music and mixing for the kids shorts. All music/effects are synthesised here, so nothing is copyrighted."""
from __future__ import annotations
import asyncio, hashlib, os, subprocess, wave
from pathlib import Path
import numpy as np

SR = 48000
HERE = Path(__file__).resolve().parent
CACHE = HERE / ".cache"
VOICES = {  # edge-tts neural voices, tuned for small children: slower and brighter
    "didi": ("hi-IN-SwaraNeural", "-3%", "+18Hz"),
    "kid": ("hi-IN-SwaraNeural", "+4%", "+60Hz"),
    "bhaiya": ("hi-IN-MadhurNeural", "-6%", "+10Hz"),
}


def decode(path: Path) -> np.ndarray:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def trim(a: np.ndarray, th=0.012) -> np.ndarray:
    idx = np.where(np.abs(a) > th)[0]
    return a[max(0, idx[0] - 1200): idx[-1] + 3600] if len(idx) else a


async def tts(text: str, who: str) -> np.ndarray:
    import edge_tts
    from edge_tts.communicate import SSL_CTX
    proxy = os.environ.get("HTTPS_PROXY")  # aiohttp does not pick this up for wss:// on its own
    if os.environ.get("SSL_CERT_FILE"): SSL_CTX.load_verify_locations(os.environ["SSL_CERT_FILE"])
    CACHE.mkdir(exist_ok=True)
    voice, rate, pitch = VOICES[who]
    f = CACHE / (hashlib.sha1(f"{text}|{voice}|{rate}|{pitch}".encode()).hexdigest() + ".mp3")
    if not f.exists() or f.stat().st_size < 500:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, proxy=proxy).save(str(f)); break
            except Exception:
                f.unlink(missing_ok=True)
                if attempt == 3: raise
                await asyncio.sleep(2 ** attempt)
    return trim(decode(f))


def make_voices(beats: list[dict], silent: bool):
    clips = []
    for b in beats:
        if not b.get("say"): clips.append(None); continue
        clips.append(np.zeros(int(SR * max(0.8, len(b["say"]) / 13.5)), np.float32) if silent else asyncio.run(tts(b["say"], b.get("voice", "didi"))))
    meta = []
    for c in clips:
        if c is None: meta.append({"dur": 0, "env": []}); continue
        hop = SR // 30
        env = np.array([np.sqrt(np.mean(c[i:i + hop] ** 2)) for i in range(0, len(c), hop)])
        env = np.clip(env / (np.percentile(env, 92) + 1e-6), 0, 1) if not silent else (np.sin(np.arange(len(env)) * 0.9) * .5 + .5)
        meta.append({"dur": len(c) / SR, "env": [round(float(x), 2) for x in env]})
    return clips, meta


# ---------- synthesis ----------
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
tt = lambda d: np.arange(int(SR * d)) / SR


def bell(m, d=0.9, v=0.3):
    t = tt(d); f = hz(m)
    return v * np.exp(-t * 6) * (np.sin(2 * np.pi * f * t) + .45 * np.exp(-t * 9) * np.sin(2 * np.pi * f * 3.0 * t) + .15 * np.exp(-t * 20) * np.sin(2 * np.pi * f * 5.4 * t))


def pluck(m, d=0.7, v=0.3, seed=0):  # soft ukulele-like tone
    t = tt(d); f = hz(m)
    return v * np.minimum(1, t * 300) * sum(np.exp(-t * (4 + k * 3.2)) * np.sin(2 * np.pi * f * k * t + k) / k ** 1.3 for k in range(1, 7))


def noise(d, seed=1): return np.random.default_rng(seed).uniform(-1, 1, int(SR * d))


def smooth(x, n):  # moving average via running sum: constant cost whatever the window
    c = np.cumsum(np.concatenate([np.zeros(n // 2 + 1), x, np.zeros(n - n // 2)]))
    return ((c[n:] - c[:-n]) / n)[:len(x)]


def sweep(f0, f1, d, v=.3):
    t = tt(d); return v * np.sin(2 * np.pi * (f0 * t + (f1 - f0) * t * t / (2 * d))) * np.exp(-t * 7 / d * .5)


def sfx(kind, dur=1.0, seed=0):
    if kind == "pop": return sweep(320, 1150, .11, .35)
    if kind == "tick": return pluck(84, .12, .22) + pluck(72, .12, .12)
    if kind == "ding": return np.concatenate([bell(84, .12, .22), bell(91, .9, .26)])
    if kind == "tada":
        out = np.zeros(int(SR * 1.8))
        for i, m in enumerate([72, 76, 79, 84, 88]): s = bell(m, 1.2, .2); o = int(SR * i * .09); out[o:o + len(s)] += s
        return out
    if kind == "wipe": n = smooth(noise(.42, 3), 14); return .5 * n * np.sin(np.linspace(0, np.pi, len(n)))
    if kind == "boing": t = tt(.45); return .3 * np.exp(-t * 6) * np.sin(2 * np.pi * (180 * t + 14 * np.sin(2 * np.pi * 9 * t)))
    if kind == "splash": n = smooth(noise(.5, 6), 6); return .35 * n * np.exp(-tt(.5) * 7)
    if kind == "scribble":
        n = noise(min(dur, 4), seed); n = n - smooth(n, 9); t = np.arange(len(n)) / SR
        return .045 * n * (.35 + .65 * np.abs(np.sin(2 * np.pi * 3.4 * t))) * np.minimum(1, np.minimum(t * 20, (t[-1] - t) * 20))
    raise KeyError(kind)


def music(total: float, seed: int, bpm: int) -> np.ndarray:
    r = np.random.default_rng(seed); beat = 60 / bpm; out = np.zeros(int(SR * (total + 3)))
    def put(s, t): o = int(SR * t); e = min(len(out), o + len(s)); out[o:e] += s[:e - o]
    progs = [[(60, 64, 67), (57, 60, 64), (65, 69, 72), (67, 71, 74)], [(60, 64, 67), (65, 69, 72), (60, 64, 67), (67, 71, 74)], [(60, 64, 67), (67, 71, 74), (57, 60, 64), (65, 69, 72)]]
    prog = progs[seed % 3]; penta = [72, 74, 76, 79, 81, 84]
    phrases = [[(b, int(r.integers(0, 6)), d) for b, d in pat] for pat in ([(0, 1), (1, .5), (1.5, .5), (2, 1)], [(0, .5), (.5, .5), (1, 1), (2, .5), (2.5, .5), (3, 1)], [(0, 1), (2, 1)], [(0, .5), (.5, .5), (1, .5), (2, 1)])]
    bar = 0
    while bar * 4 * beat < total:
        t0 = bar * 4 * beat; ch = prog[bar % 4]
        put(pluck(ch[0] - 24, .9, .34), t0); put(pluck(ch[2] - 24, .7, .24), t0 + 2 * beat)
        for off in (.5, 1, 1.5, 2.5, 3, 3.5):
            for i, m in enumerate(ch): put(pluck(m, .4, .075), t0 + off * beat + i * .012)
        if bar % 8 not in (3, 7):
            for b, deg, d in phrases[(bar // 1) % 4]:
                m = penta[deg] if b % 1 else min((c + o for c in ch for o in (0, 12, 24)), key=lambda q: abs(q - penta[deg]))
                put(bell(m, .7, .10), t0 + b * beat)
        for off in (1, 3): n = noise(.05, bar) ; put(.05 * (n - smooth(n, 7)) * np.exp(-tt(.05) * 60), t0 + off * beat)
        bar += 1
    a = out[:int(SR * total)]; f = int(SR * 1.2); a[-f:] *= np.linspace(1, 0, f)
    return a


def mix(clips, ev: dict, out_wav: Path, seed: int, bpm: int):
    n = int(SR * ev["total"]); vo = np.zeros(n + SR * 3); fx = np.zeros(n + SR * 3)
    for i, e in enumerate(ev["events"]):
        o = int(SR * e["t"])
        if "voice" in e:
            c = clips[e["voice"]]; pk = np.percentile(np.abs(c), 99.5) if len(c) else 0
            c = c * (.62 / pk) if pk > 1e-4 else c; vo[o:o + len(c)] += c
        else: s = sfx(e["sfx"], e.get("dur") or 1, i); fx[o:o + len(s)] += s
    lvl = np.zeros(n + SR * 3); hop = 1200
    for i in range(0, len(vo), hop): lvl[i:i + hop] = min(1, np.abs(vo[i:i + hop]).max() * 4)
    duck = 1 - .55 * smooth(lvl, 14400)
    out = vo[:n] + .75 * fx[:n] + .5 * music(ev["total"], seed, bpm)[:n] * duck[:n]
    out = np.tanh(out * 1.05)
    with wave.open(str(out_wav), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out / max(1, np.abs(out).max()) * 32000).astype("<i2").tobytes())
