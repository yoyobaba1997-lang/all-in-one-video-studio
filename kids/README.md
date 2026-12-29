# Kids whiteboard shorts

Hand-drawn 1080x1920 shorts hosted by Pinku Pencil: Hindi narration, Roman-script (Hinglish) on-screen text.

```bash
cd kids && npm install && cd ..
./studio kids            # build every episode into outputs/kids/
./studio kids 01 09      # only these
./studio kids 01 --sheet --silent   # quick contact-sheet preview, no voice
```

- `episodes/NN-name.mjs`: one file per video. Each beat has `say` (Devanagari, for the voice), `cap` (Roman caption, `*word*` = highlight), `els` (things to draw) and `act` (jump, shake, move, reveal, hide).
- `lib/letters.mjs`: the 26 letter drawings (A to Z) shared by the five "Letter se Drawing" episodes.
- `lib/kit.mjs`: short helpers for newer episodes (icons, sketches, name labels, shape-to-drawing and riddle formats).
- `brand.json`: channel name and logo, stamped on every frame and shown large at the end. Rendering fails if the logo is missing.
- `render.mjs`, `art.mjs`: timeline, drawing and mascot. `voice.py`: edge-tts voices, plus music and effects synthesised in code.
- Artwork: Fluent Emoji (MIT, Microsoft) and original sketches. Fonts: Baloo 2, Gochi Hand (OFL).
- edge-tts needs network access to `speech.platform.bing.com`.
- See `PLAN.md` for the trend notes and the upload calendar.
