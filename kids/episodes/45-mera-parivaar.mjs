import { pop, sk, label, O, dot } from '../lib/kit.mjs';
const skin = '#f1c27d', H = '#3d2b1f', G = '#ced4da';
const body = (c) => ({ d: 'M130 595C130 430 470 430 470 595Z', fill: c });
const face = [{ d: O(300, 300, 125, 130), fill: skin }, dot(255, 295, 12), dot(345, 295, 12), { d: 'M255 350C270 380 330 380 345 350', w: 10 }, dot(212, 335, 15, '#f4978e'), dot(388, 335, 15, '#f4978e')];
const specs = [{ d: O(255, 295, 36), w: 8 }, { d: O(345, 295, 36), w: 8 }, { d: 'M291 295L309 295', w: 8 }];
const top = (c) => ({ d: 'M172 300C140 110 460 110 428 300C400 215 330 205 300 210C260 200 195 215 172 300Z', fill: c });
const S = {
  dadi: [{ d: O(300, 125, 58), fill: G }, body('#ffafcc'), ...face, top(G), ...specs, dot(300, 238, 9, '#ef233c')],
  dada: [body('#ffffff'), ...face, { d: 'M176 310C140 250 160 200 200 190C190 230 185 270 176 310Z', fill: G }, { d: 'M424 310C460 250 440 200 400 190C410 230 415 270 424 310Z', fill: G }, ...specs, { d: 'M240 345C265 325 290 335 300 342C310 335 335 325 360 345C335 362 310 355 300 350C290 355 265 362 240 345Z', fill: '#ffffff', w: 7 }],
  papa: [body('#4361ee'), ...face, top(H), { d: 'M250 343C270 328 290 335 300 341C310 335 330 328 350 343C330 353 310 350 300 348C290 350 270 353 250 343Z', fill: H, w: 5 }],
  mummy: [{ d: 'M165 290C130 90 470 90 435 290L455 480L145 480Z', fill: H }, body('#ef476f'), ...face, { d: 'M176 285C190 170 280 175 300 178C320 175 410 170 424 285C390 235 330 215 300 200C270 215 210 235 176 285Z', fill: H }, dot(300, 240, 10, '#ef233c')],
  bhai: [body('#ffd60a'), ...face, { d: 'M174 290C150 120 230 140 250 110C270 140 320 90 340 125C420 110 450 190 426 290C400 220 340 230 300 215C260 230 200 215 174 290Z', fill: H }],
  main: [{ d: O(140, 300, 48, 72), fill: H }, { d: O(460, 300, 48, 72), fill: H }, body('#06d6a0'), ...face, top(H), { d: O(166, 240, 18), fill: '#ef476f', w: 7 }, { d: O(434, 240, 18), fill: '#ef476f', w: 7 }],
};
const F = [
  ['dadi', 'Dadi', '#c9184a', 'ये हैं दादी! जो सुनाती हैं प्यारी कहानी!', 'Ye hain *Dadi!* Jo sunati hain pyaari kahani!'],
  ['dada', 'Dadaji', '#577590', 'ये हैं दादाजी! जो ले जाते हैं पार्क घुमाने!', 'Ye hain *Dadaji!* Jo le jaate hain park ghumane!'],
  ['mummy', 'Mummy', '#ef476f', 'ये हैं मम्मी! जो देती हैं सबसे मीठी झप्पी!', 'Ye hain *Mummy!* Jo deti hain sabse meethi *jhappi!*'],
  ['papa', 'Papa', '#4361ee', 'ये हैं पापा! जो बनाते हैं गोल गोल रोटी!', 'Ye hain *Papa!* Jo banate hain gol gol *roti!*'],
  ['bhai', 'Bhaiya', '#e09f3e', 'ये हैं भैया! जो खेलते हैं छुपन छुपाई!', 'Ye hain *Bhaiya!* Jo khelte hain *chhupan chhupai!*'],
  ['main', 'Main!', '#06a77d', 'और ये हूँ मैं! सबकी प्यारी, सबकी लाडली!', 'Aur ye hoon *main!* Sabki pyaari, sabki *laadli!*'],
];
export default {
  title: 'Mera Parivaar', bpm: 100,
  youtubeTitle: 'Mera Parivaar | My Family for Kids in Hindi | Dadi Dada Mummy Papa | Drawing #shorts',
  theme: { frame: '#ffafcc', accent: '#c9184a' },
  sketches: S,
  beats: [
    { say: 'मेरे घर में कौन कौन रहता है? चलो, मेरे परिवार से मिलो!', cap: 'Mere ghar mein kaun kaun rehta hai? Chalo, mere *parivaar* se milo!', voice: 'kid', mood: 'wow', els: [{ t: 'icon', n: 'house', id: 'h', y: 720, s: 600, dur: 2.2 }] },
    ...F.map(([n, name, color, s, c]) => ({ clear: true, say: s, cap: c, voice: 'kid', gap: 0.9, els: [sk(n, 540, 660, 680, { dur: 2.6 }), label(name, color, { at: 2.2, y: 1140 })], act: [{ id: n, do: 'pulse', at: 2.9, sfx: 'ding' }] })),
    { clear: true, say: 'ये है मेरा पूरा परिवार! हम सब एक दूसरे से बहुत प्यार करते हैं!', cap: 'Ye hai mera *poora parivaar!* Hum sab bahut *pyaar* karte hain!', voice: 'kid', confetti: true, sfx: 'tada', mood: 'wow', els: [...F.map(([n], i) => sk(n, 230 + (i % 3) * 310, 540 + Math.floor(i / 3) * 370, 310, { anim: 'pop', at: i * 0.2 })), pop('heart-suit', 540, 730, 120, { at: 1.6, z: 5 })] },
    { say: 'अब बताओ! प्यारी कहानी कौन सुनाता है?', cap: 'Ab batao! Pyaari *kahani* kaun sunata hai?', voice: 'kid', think: 3, mood: 'think', gap: 0.1 },
    { say: 'दादी! सही जवाब!', cap: '*Dadi!* Sahi jawab!', voice: 'kid', sfx: 'ding', mood: 'wow', gap: 0.5, act: [{ id: 'dadi', do: 'jump', dur: 1.2, h: 40 }] },
    { say: 'परिवार बड़ा हो या छोटा, प्यार से बनता है!', cap: 'Parivaar *bada* ho ya *chhota,* pyaar se banta hai!', gap: 0.4 },
    { say: 'आज अपने घर में सबको एक झप्पी देना! टाटा!', cap: 'Aaj apne ghar mein sabko ek *jhappi* dena! Tata!', gap: 1, mood: 'wow' },
  ],
};
