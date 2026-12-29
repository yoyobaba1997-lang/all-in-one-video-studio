// node render.mjs <episode.mjs> <voices.json> <out.mp4> <events.json> [--still t1,t2,...]
import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas';
import { spawn } from 'child_process';
import { writeFileSync, readFileSync } from 'fs';
import { once } from 'events';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { iconSprite, sketchSprite, rng, INK, PAD } from './art.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
GlobalFonts.registerFromPath(path.join(HERE, 'assets/Baloo2.ttf'), 'Baloo');
GlobalFonts.registerFromPath(path.join(HERE, 'assets/GochiHand-Regular.ttf'), 'Gochi');
const brand = JSON.parse(readFileSync(path.join(HERE, 'brand.json'), 'utf8'));
const logo = await loadImage(path.join(HERE, brand.logo)); // a missing logo must stop the render
const W = 1080, H = 1920, FPS = 30;
const [, , epFile, voiceFile, outFile, eventsFile, flag, stills] = process.argv;
const ep = (await import(pathToFileURL(path.resolve(epFile)))).default;
const voices = JSON.parse(readFileSync(voiceFile, 'utf8'));
const theme = { bg: '#fffdf6', dots: '#e9e4d4', frame: '#ffb703', accent: '#e63946', ...ep.theme };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (t) => 1 - Math.pow(1 - clamp(t), 3);
const back = (t) => { t = clamp(t); const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

// ---------- timeline ----------
const events = []; // {t, sfx|voice}
const items = [];  // every drawn element with absolute start/end
const beats = [];
let T = 0.5;
ep.beats.forEach((b, bi) => {
  const v = voices[bi] || { dur: 0, env: [] };
  const start = T, lead = b.clear ? 0.45 : 0;
  if (b.clear) { for (const it of items) if (it.end === Infinity) it.end = start + 0.45; events.push({ t: start, sfx: 'wipe' }); }
  const vs = start + lead + (b.wait || 0), vd = v.dur;
  if (vd) events.push({ t: vs, voice: bi });
  let tail = 0;
  for (const e of b.els || []) {
    const at = vs + (e.at || 0) + (e.w != null ? e.w * vd : 0);
    const dur = e.dur ?? (e.t === 'text' ? clamp(String(e.v).length * 0.09, 0.35, 1.6) : e.anim === 'pop' ? 0.4 : e.t === 'sketch' ? 2 : 1.7);
    const it = { ...e, start: at, dur, end: e.hold ? at + dur + e.hold : Infinity, acts: [] };
    items.push(it); tail = Math.max(tail, at + dur - vs);
    events.push({ t: at, sfx: e.sfx || (e.anim === 'pop' ? 'pop' : 'scribble'), dur });
  }
  for (const a of b.act || []) {
    const at = vs + (a.at || 0) + (a.w != null ? a.w * vd : 0);
    const targets = items.filter((i) => i.end === Infinity && (a.id === '*' || i.id === a.id));
    if (!targets.length) throw new Error(`beat ${bi}: act on unknown id ${a.id}`);
    for (const i of targets) { if (a.do === 'hide') i.end = at + 0.3; else i.acts.push({ ...a, at, dur: a.dur || 0.7 }); }
    if (a.sfx) events.push({ t: at, sfx: a.sfx });
  }
  if (b.sfx) events.push({ t: vs, sfx: b.sfx });
  let end = vs + Math.max(vd, tail) + (b.gap ?? 0.35);
  let think = null;
  if (b.think) { think = [end, end + b.think]; for (let s = 0; s < b.think; s++) events.push({ t: end + s, sfx: 'tick' }); end += b.think; }
  beats.push({ ...b, start, vs, vd, end, think, env: v.env });
  T = end;
});
const TOTAL = T + 0.6;
const drawOrder = items.map((it, i) => [it.z || 0, i, it]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((a) => a[2]);

// ---------- sprites ----------
for (const it of items) {
  if (it.t === 'icon') it.sp = iconSprite(it.n, it.s || 420);
  if (it.t === 'sketch') it.sp = sketchSprite(it.n, ep.sketches?.[it.n] || it.strokes, it.s || 640);
}
const font = (sz, fam = 'Baloo') => (fam === 'Gochi' ? `${sz}px Gochi` : `800 ${sz}px Baloo`);

// ---------- background ----------
const bg = createCanvas(W, H);
{
  const c = bg.getContext('2d'), r = rng(11);
  c.fillStyle = theme.bg; c.fillRect(0, 0, W, H);
  c.fillStyle = theme.dots; for (let y = 60; y < H; y += 54) for (let x = 54; x < W; x += 54) { c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); }
  c.lineJoin = c.lineCap = 'round';
  for (const [col, w, o] of [[theme.frame, 18, 30], [INK, 4, 46]]) {
    c.strokeStyle = col; c.lineWidth = w; c.beginPath();
    const P = [[o, o], [W - o, o], [W - o, H - o], [o, H - o], [o, o]];
    c.moveTo(...P[0]);
    for (let i = 1; i < 5; i++) for (let k = 1; k <= 24; k++) { const t = k / 24; c.lineTo(P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t + (r() - 0.5) * 5, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t + (r() - 0.5) * 5); }
    c.stroke();
  }
}

// ---------- drawing helpers ----------
function outlined(c, txt, x, y, sz, color, fam, align = 'center') {
  c.font = font(sz, fam); c.textAlign = align; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (fam !== 'Gochi') { c.strokeStyle = INK; c.lineWidth = Math.max(6, sz * 0.09); c.strokeText(txt, x, y); }
  c.fillStyle = color; c.fillText(txt, x, y);
}
function marker(c, x, y, t, color) { // chunky crayon following the line
  c.save(); c.translate(x, y); c.rotate(0.62 + Math.sin(t * 17) * 0.05); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 6;
  c.fillStyle = 'rgba(0,0,0,.10)'; c.beginPath(); c.ellipse(26, -120, 34, 150, 0.12, 0, 7); c.fill();
  c.fillStyle = color; c.beginPath(); c.moveTo(0, 0); c.lineTo(-20, -52); c.lineTo(20, -52); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-31, -262, 62, 212, 12); c.fill(); c.stroke();
  c.fillStyle = '#fffdf6'; c.fillRect(-28, -215, 56, 118); c.strokeRect(-31, -215, 62, 118);
  c.strokeStyle = color; c.lineWidth = 7; c.beginPath(); c.moveTo(-16, -180); c.quadraticCurveTo(0, -205, 0, -175); c.quadraticCurveTo(0, -145, 16, -165); c.stroke();
  c.restore();
}
// Pinku Pencil, the recurring host. open: mouth 0..1, mood: happy|think|wow
function pinku(c, x, y, t, open, mood) {
  const bob = Math.sin(t * 3.2) * 7, tilt = Math.sin(t * 1.7) * 0.05, wave = Math.sin(t * 9) * 0.28;
  c.save(); c.translate(x, y + bob); c.scale(0.86, 0.86); c.rotate(tilt); c.lineJoin = c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 8;
  for (const s of [-1, 1]) { // legs
    c.beginPath(); c.moveTo(s * 30, 118); c.lineTo(s * 34, 168 - bob); c.stroke();
    c.fillStyle = '#3a86ff'; c.beginPath(); c.ellipse(s * 46, 176 - bob, 30, 17, 0, 0, 7); c.fill(); c.stroke();
  }
  const arm = (s, ang) => { c.beginPath(); c.moveTo(s * 72, 18); c.quadraticCurveTo(s * 118, 30 + ang * 20, s * 138, 14 - ang * 90); c.stroke(); c.fillStyle = '#ffd6a5'; c.beginPath(); c.arc(s * 140, 4 - ang * 90, 17, 0, 7); c.fill(); c.stroke(); };
  arm(-1, mood === 'wow' ? 0.9 + wave : 0.1); arm(1, mood === 'think' ? 0.55 : 0.7 + wave);
  c.fillStyle = '#ff5d8f'; c.beginPath(); c.roundRect(-75, -70, 150, 192, 22); c.fill(); c.stroke();           // body
  c.fillStyle = '#ff8fb1'; c.fillRect(-46, -66, 26, 182);
  c.fillStyle = '#ffe0b5'; c.beginPath(); c.moveTo(-75, -66); c.lineTo(0, -196); c.lineTo(75, -66); c.quadraticCurveTo(50, -46, 25, -66); c.quadraticCurveTo(0, -46, -25, -66); c.quadraticCurveTo(-50, -46, -75, -66); c.fill(); c.stroke();
  c.fillStyle = INK; c.beginPath(); c.moveTo(-19, -163); c.lineTo(0, -198); c.lineTo(19, -163); c.closePath(); c.fill();
  c.fillStyle = '#ffd166'; c.fillRect(-71, 84, 142, 18); c.lineWidth = 5; c.strokeRect(-75, 84, 150, 18);
  const blink = t % 3.4 < 0.13;
  for (const s of [-1, 1]) {
    if (blink) { c.lineWidth = 6; c.beginPath(); c.moveTo(s * 32 - 16, -16); c.lineTo(s * 32 + 16, -16); c.stroke(); continue; }
    c.fillStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.ellipse(s * 32, -18, 24, 29, 0, 0, 7); c.fill(); c.stroke();
    const lx = mood === 'think' ? 7 : Math.sin(t * 0.9) * 5, ly = mood === 'think' ? -12 : -2;
    c.fillStyle = INK; c.beginPath(); c.arc(s * 32 + lx, -16 + ly, 13, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(s * 32 + lx + 4, -21 + ly, 5, 0, 7); c.fill();
  }
  c.fillStyle = 'rgba(255,255,255,.4)'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * 54, 24, 13, 9, 0, 0, 7); c.fill(); }
  c.lineWidth = 6;
  if (open > 0.08) { c.fillStyle = '#7a1230'; c.beginPath(); c.ellipse(0, 40, 19 + open * 7, 7 + open * 23, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#ff8fa3'; c.beginPath(); c.ellipse(0, 46 + open * 11, 11, 3 + open * 8, 0, 0, 7); c.fill(); }
  else { c.beginPath(); c.arc(0, 28, 21, 0.25, Math.PI - 0.25); c.stroke(); }
  c.restore();
}
function caption(c, b, t) {
  if (!b?.cap || t < b.vs - 0.05) return;
  const words = b.cap.split(/\s+/), sz = b.capSize || 62; c.font = font(sz);
  const maxW = 860, lines = [[]]; let lw = 0; const sp = sz * 0.27;
  for (const raw of words) { const hi = raw.startsWith('*'), w = raw.replace(/\*/g, ''), ww = c.measureText(w).width; if (lw + ww > maxW) { lines.push([]); lw = 0; } lines.at(-1).push({ w, ww, hi }); lw += ww + sp; }
  const chars = words.join('').length; let done = 0; const prog = b.vd ? (t - b.vs) / b.vd : 1;
  const lh = sz * 1.12, y0 = 1345 - ((lines.length - 1) * lh) / 2;
  lines.forEach((ln, i) => {
    const tw = ln.reduce((s, a) => s + a.ww, 0) + sp * (ln.length - 1); let x = W / 2 - tw / 2;
    for (const a of ln) {
      const on = prog >= done / chars, now = on && prog < (done + a.w.length + 1) / chars; done += a.w.length;
      c.save(); c.translate(x + a.ww / 2, y0 + i * lh); if (now) c.scale(1.09, 1.09);
      c.globalAlpha = on ? 1 : 0.28; (c.font = font(sz), c.textAlign = 'center', c.textBaseline = 'middle', c.fillStyle = a.hi || now ? theme.accent : INK, c.fillText(a.w, 0, 0)); c.restore();
      x += a.ww + sp;
    }
  });
}
const textW = (it) => { mctx.font = font(it.size || 90, it.font); return mctx.measureText(String(it.v)).width; };
const mctx = createCanvas(10, 10).getContext('2d');

function drawItem(c, it, t) {
  if (t < it.start || t >= it.end) return null;
  const p = clamp((t - it.start) / it.dur); let x = it.x ?? W / 2, y = it.y ?? 760, rot = it.rot || 0, sc = 1, dy = 0, alpha = 1;
  const done = t - it.start - it.dur;
  if (done > 0 && it.idle !== false && it.t !== 'text' && it.t !== 'shape') { rot += Math.sin(done * 2.1 + x) * 0.022; dy += Math.sin(done * 2.6 + x) * 5; }
  if (it.anim === 'pop') sc *= back(p);
  if (it.end - t < 0.3 && it.end !== Infinity && it.hidden !== 1) alpha = clamp((it.end - t) / 0.3);
  let sil = it.shadow === true;
  for (const a of it.acts) {
    const q = clamp((t - a.at) / a.dur); if (t < a.at) continue;
    if (a.do === 'move') { const e = q < 0.5 ? 2 * q * q : 1 - 2 * (1 - q) ** 2; x += ((a.x ?? x) - x) * e; y += ((a.y ?? y) - y) * e; if (a.s) sc *= 1 + (a.s - 1) * e; }
    if (a.do === 'reveal') { sil = false; sc *= 1 + Math.sin(q * Math.PI) * 0.18; }
    if (q >= 1) continue;
    if (a.do === 'jump') dy -= Math.abs(Math.sin(q * Math.PI * (a.n || 2))) * (a.h || 80);
    if (a.do === 'shake') rot += Math.sin(q * 34) * 0.16 * (1 - q);
    if (a.do === 'pulse') sc *= 1 + Math.sin(q * Math.PI) * (a.k || 0.25);
    if (a.do === 'spin') rot += q * Math.PI * 2;
  }
  c.save(); c.globalAlpha = alpha; c.translate(x, y + dy); c.rotate(rot); c.scale(sc * (it.flip ? -1 : 1), sc);
  let tip = null;
  if (it.sp) {
    const s = it.sp.size; c.translate(-s / 2, -s / 2);
    if (sil) { c.globalAlpha *= clamp(p * 1.5); c.drawImage(it.sp.silhouette(), -PAD, -PAD); }
    else tip = it.sp.draw(c, it.anim === 'pop' ? 1 : p, Math.floor(t * 2.5) % 2);
    if (tip) tip = [x + (tip[0] - s / 2) * (it.flip ? -1 : 1), y + tip[1] - s / 2];
  } else if (it.t === 'text') {
    const sz = it.size || 90, w = textW(it);
    if (it.anim !== 'pop' && p < 1) { c.beginPath(); c.rect(-w / 2 - 20, -sz, (w + 40) * p, sz * 2); c.clip(); tip = [x - w / 2 + w * p, y + Math.sin(t * 38) * sz * 0.26]; }
    outlined(c, String(it.v), 0, 0, sz, it.color || theme.accent, it.font);
  } else if (it.t === 'shape') { // rounded card / circle / line behind things
    c.lineJoin = c.lineCap = 'round'; c.beginPath();
    if (it.kind === 'circle') c.arc(0, 0, it.r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 1.999 * p);
    else if (it.kind === 'line') { c.moveTo(-it.w2 / 2, 0); c.lineTo(-it.w2 / 2 + it.w2 * p, 0); }
    else c.roundRect((-it.bw / 2) * ease(p), (-it.bh / 2) * ease(p), it.bw * ease(p), it.bh * ease(p), 40);
    if (it.fill) { c.fillStyle = it.fill; c.fill(); } c.strokeStyle = it.color || INK; c.lineWidth = it.lw || 7; c.stroke();
  }
  c.restore();
  return tip && it.pen !== false ? { tip, color: it.penColor || (it.sp && p < 0.68 ? INK : it.color || theme.accent) } : null;
}
function badge(c, x, y, r) { // round channel logo
  c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); c.drawImage(logo, x - r, y - r, r * 2, r * 2); c.restore();
  c.strokeStyle = theme.frame; c.lineWidth = Math.max(5, r * 0.09); c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
}
function branding(c, t) {
  const r = 45, sz = 46, y = 104; c.font = font(sz); const w = c.measureText(brand.name).width, x = W / 2 - (r * 2 + 16 + w) / 2;
  badge(c, x + r, y, r); c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText(brand.name, x + r * 2 + 16, y + 4);
  const a = t - beats.at(-1).start; // big logo beside Pinku on the goodbye line
  if (a > 0) { const k = back(a / 0.5); c.save(); c.translate(690, 1580); c.scale(k, k); badge(c, 0, 0, 118); outlined(c, brand.name, 0, 172, 66, theme.accent); c.restore(); }
}
function confetti(c, t0, t) {
  const r = rng(77), a = t - t0; if (a < 0 || a > 2.6) return;
  for (let i = 0; i < 70; i++) {
    const vx = (r() - 0.5) * 900, vy = -500 - r() * 900, col = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#f78c6b'][i % 5], x = W / 2 + vx * a, y = 900 + vy * a + 900 * a * a;
    c.save(); c.globalAlpha = clamp(2.6 - a); c.translate(x, y); c.rotate(a * 6 * (r() - 0.5) * 3); c.fillStyle = col; c.fillRect(-11, -7, 22, 14); c.restore();
  }
}
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
function frame(t) {
  const c = ctx; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.drawImage(bg, 0, 0);
  const b = [...beats].reverse().find((q) => t >= q.start) || beats[0];
  // title strip
  const ts = 78; c.font = font(ts); const tw = c.measureText(ep.title).width, k = Math.min(1, 880 / tw), pop = back(clamp(t / 0.5));
  c.save(); c.translate(W / 2, 212); c.scale(k * pop, k * pop); outlined(c, ep.title, 0, 0, ts, theme.accent); c.restore();
  c.strokeStyle = theme.frame; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath();
  const half = (Math.min(880, tw) / 2) * clamp(t / 0.8); for (let i = -20; i <= 20; i++) { const x = W / 2 + (half * i) / 20, y = 270 + Math.sin(i * 1.1) * 4; i === -20 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
  let pen = null; for (const it of drawOrder) pen = drawItem(c, it, t) || pen;
  if (b.clear && t - b.start < 0.45) { // duster sweeps the board
    const q = (t - b.start) / 0.45, x = -150 + q * (W + 300); c.fillStyle = theme.bg; c.fillRect(58, 285, Math.max(0, Math.min(x, W - 58) - 58), 985);
    c.save(); c.translate(x, 780 + Math.sin(q * 18) * 60); c.rotate(0.15); c.fillStyle = '#8d5a3b'; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.roundRect(-70, -190, 140, 380, 24); c.fill(); c.stroke(); c.fillStyle = '#5c677d'; c.beginPath(); c.roundRect(30, -180, 46, 360, 14); c.fill(); c.stroke(); c.restore();
  }
  if (pen) marker(c, ...pen.tip, t, pen.color === '#ffffff' ? theme.accent : pen.color);
  const f = Math.floor((t - b.vs) * FPS), open = f >= 0 && b.env ? b.env[f] || 0 : 0, thinking = b.think && t >= b.think[0];
  pinku(c, 200, 1615, t, open, thinking ? 'think' : b.mood || 'happy');
  if (thinking) { // countdown ring
    const left = b.think[1] - t, tot = b.think[1] - b.think[0]; c.save(); c.translate(540, 1560); c.lineWidth = 20; c.strokeStyle = '#e9e4d4'; c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 92, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = theme.accent; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, 92, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * left) / tot); c.stroke(); outlined(c, String(Math.ceil(left)), 0, 8, 110, theme.accent); c.restore();
  }
  caption(c, b, t);
  branding(c, t);
  for (const q of beats) if (q.confetti) confetti(c, q.vs, t);
}

if (flag === '--still') {
  const ts = stills === 'auto' ? beats.map((b) => b.think ? b.think[0] + 0.5 : b.end - 0.12) : stills.split(',').map(Number);
  const cols = 5, tw = 324, th = 576, sheet = createCanvas(cols * tw, Math.ceil(ts.length / cols) * th), s = sheet.getContext('2d');
  ts.forEach((t, i) => { frame(t); s.drawImage(canvas, (i % cols) * tw, Math.floor(i / cols) * th, tw, th); });
  writeFileSync(outFile, sheet.toBuffer('image/png')); console.log(`total ${TOTAL.toFixed(1)}s`, ts.map((x) => x.toFixed(1)).join(' ')); process.exit(0);
}
writeFileSync(eventsFile, JSON.stringify({ total: TOTAL, events }));
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', FPS, '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-threads', '2', outFile], { stdio: ['pipe', 'inherit', 'inherit'] });
const N = Math.ceil(TOTAL * FPS);
for (let i = 0; i < N; i++) { frame(i / FPS); if (!ff.stdin.write(Buffer.from(canvas.data()))) await once(ff.stdin, 'drain'); }
ff.stdin.end(); const [code] = await once(ff, 'close'); if (code) process.exit(code);
console.log(`${path.basename(outFile)} ${TOTAL.toFixed(1)}s`);
