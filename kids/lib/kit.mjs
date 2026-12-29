// Small helpers shared by the newer episodes.
import { O, dot, box, R, K } from './letters.mjs';
export { O, dot, box, R, K };
export const icon = (n, x, y, s, more = {}) => ({ t: 'icon', n, x, y, s, ...more });
export const pop = (n, x, y, s, more = {}) => ({ t: 'icon', n, x, y, s, anim: 'pop', ...more });
export const sk = (n, x, y, s, more = {}) => ({ t: 'sketch', n, id: n, x, y, s, idle: false, ...more });
export const label = (v, color, more = {}) => ({ t: 'text', v, y: 1130, size: 130, color, ...more });

// "One shape becomes five drawings": items = [name, strokes, say1, cap1, say2, cap2]
export function shapeEpisode({ title, youtubeTitle, theme, base, intro, items, end }) {
  return {
    title, youtubeTitle, theme: { accent: R, ...theme },
    sketches: { base: [{ d: base, c: R, w: 22 }], ...Object.fromEntries(items.map((it, i) => ['p' + i, it[1]])) },
    beats: [
      { say: intro[0], cap: intro[1], mood: 'wow', els: [{ t: 'sketch', n: 'base', y: 720, s: 640, dur: 1.8, at: 0.6, penColor: R }] },
      ...items.flatMap(([name, , s1, c1, s2, c2], i) => [
        { clear: true, say: s1, cap: c1, els: [{ t: 'sketch', n: 'base', z: 5, y: 720, s: 800, dur: 1.4, penColor: R, idle: false }] },
        { say: s2, cap: c2, gap: 0.5, els: [{ t: 'sketch', n: 'p' + i, id: 'p', y: 720, s: 800, dur: 4.4, idle: false }, { t: 'text', v: name, y: 1165, size: 105, at: 4.2, color: '#118ab2' }], act: [{ id: 'p', do: 'pulse', at: 4.5, k: 0.06, sfx: 'ding' }] },
      ]),
      { clear: true, say: end[0], cap: end[1], mood: 'wow', confetti: true, sfx: 'tada', els: items.flatMap((_, i) => ['p' + i, 'base'].map((n) => ({ t: 'sketch', n, x: [230, 540, 850, 380, 700][i], y: i < 3 ? 540 : 920, s: 320, anim: 'pop', idle: false, at: i * 0.35 }))) },
      { say: end[2], cap: end[3], mood: 'wow', gap: 1 },
    ],
  };
}

// Riddle rounds: the picture is drawn while the question is asked, the name lands with the answer.
export const riddle = ([n, name, q, qc, a, ac], i, color, voice) => [
  { clear: true, say: q, cap: qc, gap: 0.2, mood: 'think', els: [icon(n, 540, 690, 600, { id: 'v', dur: 3 })] },
  { say: a, cap: ac, voice, mood: 'wow', gap: 0.6, sfx: 'ding', els: [label(name, color)], act: [{ id: 'v', do: ['jump', 'pulse', 'shake'][i % 3], at: 0.5, dur: 1.4, h: 45, n: 3 }] },
];
