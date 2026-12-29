// Artwork: turns vector art into hand-drawn "marker line, then crayon colour" sprites.
import { createCanvas, Path2D } from '@napi-rs/canvas';
import { svgPathProperties } from 'svg-path-properties';
import svgpath from 'svgpath';
import { createRequire } from 'module';
const ICONS = createRequire(import.meta.url)('@iconify-json/fluent-emoji-flat/icons.json').icons;

export const INK = '#2b2d42';
const PAD = 40;

export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}
const hash = (str) => [...str].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7);

const ellipseD = (cx, cy, rx, ry) =>
  `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;

function iconShapes(name) {
  const icon = ICONS[name];
  if (!icon) throw new Error(`Unknown icon: ${name}`);
  if (/<(use|clipPath|mask|filter|linearGradient|radialGradient)|transform=/.test(icon.body))
    throw new Error(`Icon needs unsupported SVG features: ${name}`);
  const shapes = [];
  for (const [, tag, raw] of icon.body.matchAll(/<(path|circle|ellipse|rect)\s([^>]*?)\/?>/g)) {
    const a = Object.fromEntries([...raw.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
    const n = (k) => +(a[k] || 0);
    let d = a.d;
    if (tag === 'circle') d = ellipseD(n('cx'), n('cy'), n('r'), n('r'));
    if (tag === 'ellipse') d = ellipseD(n('cx'), n('cy'), n('rx'), n('ry'));
    if (tag === 'rect') d = `M${n('x')} ${n('y')}h${n('width')}v${n('height')}h${-n('width')}Z`;
    if (!a.fill || a.fill === 'none') continue;
    shapes.push({ d, fill: a.fill, alpha: +(a.opacity || a['fill-opacity'] || 1), rule: a['fill-rule'] || 'nonzero' });
  }
  return { shapes, box: icon.width || 32 };
}

// Sample a path into wobbly polylines, one per sub-path.
function wobble(d, scale, amp, rand) {
  const subs = svgpath(d).abs().toString().split(/(?=M)/).filter((s) => s.trim());
  return subs.map((sd) => {
    let p;
    try { p = new svgPathProperties(sd); } catch { return []; }
    const len = p.getTotalLength();
    if (!(len > 0)) return [];
    const step = Math.max(len / 400, 5 / scale);
    const f1 = rand() * 6, f2 = rand() * 6, k = 1.1 / Math.max(len * scale, 60) * Math.PI * 2;
    const pts = [];
    for (let s = 0; s <= len + step * 0.5; s += step) {
      const q = p.getPointAtLength(Math.min(s, len)), t = s * scale * k * 2;
      pts.push([q.x * scale + Math.sin(t + f1) * amp, q.y * scale + Math.cos(t * 1.3 + f2) * amp]);
    }
    return pts;
  }).filter((p) => p.length > 1);
}

export const polyLen = (pts) => {
  let l = 0;
  for (let i = 1; i < pts.length; i++) l += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return l;
};
function strokePart(ctx, pts, want) {
  ctx.beginPath(); ctx.moveTo(...pts[0]);
  let left = want, tip = pts[0];
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], l = Math.hypot(bx - ax, by - ay);
    if (l >= left) { const t = l ? left / l : 1; tip = [ax + (bx - ax) * t, ay + (by - ay) * t]; ctx.lineTo(...tip); break; }
    left -= l; tip = pts[i]; ctx.lineTo(...tip);
  }
  ctx.stroke();
  return tip;
}
const tracePts = (ctx, polys) => {
  ctx.beginPath();
  for (const pts of polys) { pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath(); }
};

function hatch(ctx, size, rand) { // crayon grain on top of the flat colour
  ctx.save(); ctx.lineCap = 'round';
  for (let x = -size; x < size * 1.1; x += 13) {
    ctx.strokeStyle = `rgba(255,255,255,${0.07 + rand() * 0.15})`; ctx.lineWidth = 2 + rand() * 5;
    ctx.beginPath(); ctx.moveTo(x + rand() * 8, size + PAD); ctx.lineTo(x + size + rand() * 8, 0); ctx.stroke();
  }
  ctx.restore();
}

// A sprite knows how to paint itself at drawing-progress p (0..1) and where the pen tip is.
export class Sprite {
  constructor({ layers, size, key }) {
    this.size = size; this.full = size + PAD * 2; this.layers = layers;
    const all = layers.flatMap((l) => (l.line ? l.polys[0].map((pts) => ({ l, pts, len: polyLen(pts) })) : []));
    this.lineTotal = all.reduce((s, a) => s + a.len, 0) || 1;
    this.key = key;
    this.hasColor = layers.some((l) => l.fill);
    this.final = [this.paint(0, true), this.paint(1, true)];
    this.lineArt = this.paint(0, false);
    this.scribble = this.makeScribble();
  }
  paint(v, color) {
    const c = createCanvas(this.full, this.full), ctx = c.getContext('2d'), rand = rng(hash(this.key) + 5);
    ctx.translate(PAD, PAD); ctx.lineJoin = ctx.lineCap = 'round';
    if (color) { // fills first on their own canvas so the crayon grain only touches colour
      const f = createCanvas(this.full, this.full), fx = f.getContext('2d'); fx.translate(PAD, PAD);
      for (const l of this.layers) this.paintLayer(fx, l, v, true, true);
      fx.globalCompositeOperation = 'source-atop'; hatch(fx, this.size, rand);
      ctx.drawImage(f, -PAD, -PAD);
      // re-stroke outlines with correct overlap
      const o = createCanvas(this.full, this.full), ox = o.getContext('2d');
      ox.translate(PAD, PAD); ox.lineJoin = ox.lineCap = 'round';
      for (const l of this.layers) {
        if (l.fill && l.alpha > 0.9) { ox.save(); ox.globalCompositeOperation = 'destination-out'; this.fillLayer(ox, l, v, '#000'); ox.restore(); }
        this.strokeLayer(ox, l, v);
      }
      ctx.drawImage(o, -PAD, -PAD);
    } else for (const l of this.layers) { this.paintLayer(ctx, l, v, false); this.strokeLayer(ctx, l, v); }
    return c;
  }
  fillLayer(ctx, l, v, color) { tracePts(ctx, l.polys[v]); ctx.fillStyle = color; ctx.fill(l.rule || 'nonzero'); }
  paintLayer(ctx, l, v, color) {
    if (!l.fill) return;
    ctx.save(); ctx.globalAlpha = color ? l.alpha : 1;
    if (color || l.line) this.fillLayer(ctx, l, v, color ? l.fill : '#fffefb');
    else if (l.tiny) this.fillLayer(ctx, l, v, l.fill);
    ctx.restore();
  }
  strokeLayer(ctx, l, v) {
    if (!l.line) return;
    ctx.strokeStyle = l.ink; ctx.lineWidth = l.w;
    for (const pts of l.polys[v]) strokePart(ctx, pts, Infinity);
  }
  makeScribble() {
    const pts = [], n = 11, s = this.size;
    for (let i = 0; i <= n; i++) { const t = i / n; pts.push(i % 2 ? [s * Math.min(1.05, t * 2.1), s * Math.max(-0.05, t * 2.1 - 1.05)] : [s * Math.max(-0.05, t * 2.1 - 1.05), s * Math.min(1.05, t * 2.1)]); }
    return pts;
  }
  // returns pen tip in sprite coordinates (or null once finished)
  draw(ctx, p, boil = 0) {
    if (p >= 1) { ctx.drawImage(this.final[boil], -PAD, -PAD); return null; }
    if (p <= 0) return null;
    const split = this.hasColor ? 0.68 : 1;
    if (p < split) {
      let want = (p / split) * this.lineTotal;
      ctx.save(); ctx.lineJoin = ctx.lineCap = 'round';
      for (const l of this.layers) {
        if (!l.line) { if (l.tiny) this.paintLayer(ctx, l, 0, false); continue; }
        const len = l.polys[0].reduce((s, q) => s + polyLen(q), 0);
        if (want >= len) { this.paintLayer(ctx, l, 0, false); this.strokeLayer(ctx, l, 0); want -= len; continue; }
        ctx.strokeStyle = l.ink; ctx.lineWidth = l.w;
        let tip = null;
        for (const pts of l.polys[0]) { const q = polyLen(pts); tip = strokePart(ctx, pts, Math.min(want, q)); want -= q; if (want <= 0) break; }
        ctx.restore(); return tip;
      }
      ctx.restore(); return null;
    }
    const q = (p - split) / (1 - split);
    ctx.drawImage(this.lineArt, -PAD, -PAD);
    const m = createCanvas(this.full, this.full), mx = m.getContext('2d');
    mx.translate(PAD, PAD); mx.lineJoin = mx.lineCap = 'round'; mx.lineWidth = this.size * 0.24;
    const tip = strokePart(mx, this.scribble, q * polyLen(this.scribble));
    mx.globalCompositeOperation = 'source-in'; mx.drawImage(this.final[0], -PAD, -PAD);
    ctx.drawImage(m, -PAD, -PAD);
    return [Math.max(0, Math.min(this.size, tip[0])), Math.max(0, Math.min(this.size, tip[1]))];
  }
  silhouette(color = '#3a3d5c') {
    if (!this.sil) {
      this.sil = createCanvas(this.full, this.full); const x = this.sil.getContext('2d');
      x.drawImage(this.final[0], 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, this.full, this.full);
    }
    return this.sil;
  }
}

const cache = new Map();
export function iconSprite(name, size) {
  const key = `${name}@${size}`;
  if (cache.has(key)) return cache.get(key);
  const { shapes, box } = iconShapes(name), k = size / box, rand = rng(hash(name));
  const layers = shapes.map((s) => {
    const [polys0, polys1] = [wobble(s.d, k, size * 0.004, rand), wobble(s.d, k, size * 0.004, rand)];
    const xs = polys0.flat().map((p) => p[0]), ys = polys0.flat().map((p) => p[1]);
    const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / size;
    const thin = Math.min(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / size;
    const line = span > 0.14 && thin > 0.05 && s.alpha > 0.5;
    return { polys: [polys0, polys1], fill: s.fill, alpha: s.alpha, rule: s.rule, ink: INK, line, tiny: !line, w: Math.max(2.5, size * (span > 0.45 ? 0.014 : 0.008)) };
  });
  const sp = new Sprite({ layers, size, key }); cache.set(key, sp); return sp;
}

// Hand-authored sketch: strokes on a 600x600 grid. {d, c: ink colour, w, fill}
export function sketchSprite(id, strokes, size) {
  const key = `sk:${id}@${size}`;
  if (cache.has(key)) return cache.get(key);
  const k = size / 600, rand = rng(hash(id));
  const layers = strokes.map((s) => ({
    polys: [wobble(s.d, k, 1.6, rand), wobble(s.d, k, 1.6, rand)],
    fill: s.fill, alpha: s.alpha ?? 1, rule: 'nonzero', ink: s.c || INK, line: s.line !== false, tiny: s.line === false, w: (s.w || 10) * k,
  }));
  const sp = new Sprite({ layers, size, key }); cache.set(key, sp); return sp;
}
export { PAD, Path2D, ellipseD };
