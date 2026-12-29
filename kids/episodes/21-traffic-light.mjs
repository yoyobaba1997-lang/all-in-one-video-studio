import { O, box, dot } from '../lib/letters.mjs';
const lamp = (y, on, col, kind) => [{ d: O(300, y, 68), fill: on ? col : '#6c757d' }, ...(on ? [dot(277, y - 10, 9), dot(323, y - 10, 9), { d: kind === 'r' ? `M280 ${y + 28}C290 ${y + 14} 310 ${y + 14} 320 ${y + 28}` : `M276 ${y + 16}C288 ${y + 36} 312 ${y + 36} 324 ${y + 16}`, w: 8 }] : [])];
const light = (k) => [{ d: box(275, 520, 50, 70), fill: '#495057' }, { d: 'M225 25L375 25C400 25 405 35 405 55L405 500C405 520 395 530 375 530L225 530C205 530 195 520 195 500L195 55C195 35 200 25 225 25Z', fill: '#343a40' }, ...lamp(115, k === 'r', '#ef233c', 'r'), ...lamp(277, k === 'y', '#ffd60a'), ...lamp(440, k === 'g', '#2dc653')];
const show = (k, anim) => ({ t: 'sketch', n: k, id: 'L', x: 290, y: 760, s: 760, ...(anim ? { dur: 3 } : { anim: 'pop', sfx: 'pop' }), idle: false });
export default {
  title: 'Laal, Peela, Hara!', bpm: 112,
  youtubeTitle: 'Traffic Light for Kids | Laal Peela Hara | Road Safety in Hindi #shorts',
  theme: { frame: '#ef233c', accent: '#2b9348' },
  sketches: { off: light(''), r: light('r'), y: light('y'), g: light('g') },
  beats: [
    { say: 'पीं पीं! सड़क पर कौन खड़ा है? मैं हूँ बत्ती राजा!', cap: 'Peen peen! Sadak par kaun khada hai? Main hoon *Batti* *Raja!*', mood: 'wow', els: [show('off', 1), { t: 'icon', n: 'automobile', id: 'c', x: 800, y: 900, s: 380, at: 3, dur: 1.4 }] },
    { say: 'लाल बत्ती बोली, रुको रुको रुको!', cap: '*Laal* batti boli, *Ruko* ruko ruko!', gap: 0.6, mood: 'wow', act: [{ id: 'L', do: 'hide', at: 0.2 }, { id: 'c', do: 'shake', at: 1.6, dur: 0.8 }], els: [{ ...show('r'), id: 'R', at: 0.2 }, { t: 'text', v: 'RUKO', x: 800, y: 560, size: 140, color: '#ef233c', at: 1 }] },
    { clear: true, say: 'पीली बत्ती बोली, ज़रा ठहरो, तैयार हो जाओ!', cap: '*Peeli* batti boli, zara thehro, *taiyaar* ho jao!', gap: 0.6, els: [{ ...show('y'), id: 'Y' }, { t: 'icon', n: 'automobile', id: 'c', x: 800, y: 900, s: 380, anim: 'pop' }, { t: 'text', v: 'TAIYAAR', x: 790, y: 560, size: 108, color: '#ffb703', at: 1 }], act: [{ id: 'c', do: 'shake', at: 1.6, dur: 1.2 }] },
    { clear: true, say: 'हरी बत्ती बोली, चलो चलो चलो!', cap: '*Hari* batti boli, *Chalo* chalo chalo!', gap: 0.8, mood: 'wow', els: [{ ...show('g'), id: 'G' }, { t: 'icon', n: 'automobile', id: 'c', x: 800, y: 900, s: 380, anim: 'pop', flip: false }, { t: 'text', v: 'CHALO', x: 800, y: 560, size: 130, color: '#2dc653', at: 0.8 }], act: [{ id: 'c', do: 'move', x: -300, y: 900, w: 0.6, dur: 1.5, sfx: 'wipe' }] },
    { clear: true, say: 'चलो अब खेल खेलें! हरा बोलूँ तो कूदो, लाल बोलूँ तो रुक जाओ!', cap: 'Chalo ab *khel* khelen! *Hara* bolun to koodo, *laal* bolun to ruk jao!', mood: 'wow', els: [{ t: 'icon', n: 'green-circle', x: 320, y: 720, s: 330, anim: 'pop', w: 0.3 }, { t: 'icon', n: 'red-circle', x: 760, y: 720, s: 330, anim: 'pop', w: 0.65 }] },
    ...[['हरा! कूदो कूदो कूदो!', '*Hara!* Koodo koodo koodo!', 'g', 2.5], ['लाल! रुक जाओ! हिलना मत!', '*Laal!* Ruk jao! Hilna mat!', 'r', 2.5], ['हरा! नाचो नाचो नाचो!', '*Hara!* Naacho naacho naacho!', 'g', 2.5], ['लाल! स्टैच्यू!', '*Laal!* Statue!', 'r', 2.2]].map(([s, c, k, gap], i) => ({ clear: true, say: s, cap: c, gap, mood: 'wow', sfx: k === 'g' ? 'ding' : 'boing', els: [{ ...show(k), id: 'X' + i, x: 540 }], act: k === 'g' ? [{ id: 'X' + i, do: 'jump', at: 0.8, dur: 3, n: 7, h: 45 }] : [] })),
    { clear: true, say: 'और याद रखना, सड़क हमेशा बड़ों का हाथ पकड़ कर पार करना!', cap: 'Aur yaad rakhna, sadak hamesha *badon* ka *haath* pakad kar paar karna!', gap: 0.5, els: [{ t: 'icon', n: 'handshake', y: 720, s: 560 }] },
    { say: 'शाबाश! तुम हो सड़क के सुपर हीरो! टाटा!', cap: 'Shabash! Tum ho sadak ke *superhero!* Tata!', confetti: true, sfx: 'tada', mood: 'wow', gap: 1 },
  ],
};
