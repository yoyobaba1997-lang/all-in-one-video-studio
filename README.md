# All-in-One Video Studio

Unified local hub combining **all 25 forked repositories** from `yoyobaba1997-lang` into a single, zero/minimal-token video generation project — with a working CLI (`./studio`), a web dashboard, an aggregated Agent Skills Hub (`skills_hub/`), and built-in **0-token** vertical Reels/Shorts generators powered by `ffmpeg` + `edge-tts`.

## Directory Layout

```text
all-in-one-video-studio/
├── studio                  # Executable CLI wrapper (uses .venv)
├── studio.py               # Unified CLI entrypoint
├── server.py               # FastAPI web dashboard server
├── registry.json           # Auto-generated index of all 25 repos + SKILL.md skills
├── engine/
│   ├── catalog.py          # Repo scanner, skill hub indexer & isolated per-repo setup
│   ├── short_generator.py  # Zero-token 9:16 Short/Reel generator (edge-tts + ASS + ffmpeg)
│   └── clipper.py          # Local-first 9:16 vertical clipper (blur-fill/crop + optional Whisper)
├── web/index.html          # Zero-build-step studio dashboard UI
├── skills_hub/             # Symlinked index of every SKILL.md discovered across all forks
├── outputs/                # Generated 1080x1920 MP4 files
└── repos/
    ├── programmatic/       # remotion, openmotion, fframes, html-video, kinetograph, zerochrome, motionscript, hyperframes
    ├── skills/             # OpenMontage, video-shotcraft, brag, stickman-video-director, awesome-claude-video-skills, claude-animation-skills, herk-edit-kit
    ├── faceless/           # MoneyPrinterTurbo, MoneyPrinterV2, MoneyPrinter, ShortGPT, purffle-shorts, VUZA-..., yt-automation
    ├── clippers/           # autoclip, AI-Youtube-Shorts-Generator
    └── support/            # gemini-skills
```

## Quick Start

### On a fresh machine
```bash
git clone https://github.com/yoyobaba1997-lang/all-in-one-video-studio.git
cd all-in-one-video-studio
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
sudo apt-get install -y ffmpeg fonts-dejavu-core fonts-liberation   # or brew install ffmpeg
./studio bootstrap   # shallow-clones all 25 forked repos from repos.manifest.json & indexes all skills
```

### Usage
```bash
cd /home/antigravity/all-in-one-video-studio

# Check system health, repo counts & skill counts
./studio status

# List all 25 forked engines grouped by category
./studio list

# Search aggregated SKILL.md agent skills
./studio skills --search reel

# Generate a zero-token 9:16 Short / Reel MP4
./studio short \
  --text "Here are three ways to make Reels without burning API tokens." \
  --title "Save Tokens" \
  --theme midnight

# Clip & reframe any video (or URL) into a 9:16 Reel
./studio clip --input my_video.mp4 --start 5 --duration 25 --mode blur --headline "Watch This"

# Install an individual fork's isolated venv or node_modules on demand
./studio setup MoneyPrinterTurbo

# Launch the web studio dashboard (port 8765)
./studio serve --port 8765
```
