import { O, dot } from '../lib/letters.mjs';
const T = 'M300 130C370 70 510 90 510 230C510 330 455 380 440 500C432 560 375 560 365 490C355 420 340 390 300 390C260 390 245 420 235 490C225 560 168 560 160 500C145 380 90 330 90 230C90 90 230 70 300 130Z';
const face = [{ d: O(230, 240, 25, 31), fill: '#ffffff', w: 8 }, { d: O(370, 240, 25, 31), fill: '#ffffff', w: 8 }, dot(235, 244, 13), dot(375, 244, 13)];
const steps = [
  ['ऊपर ऊपर, ब्रश चलाओ! शुक शुक शुक!', '*Upar* upar, brush chalao! Shuk shuk shuk!', 420], ['नीचे नीचे, ब्रश चलाओ! शुक शुक शुक!', '*Neeche* neeche, brush chalao! Shuk shuk shuk!', 900],
  ['दाएँ बाएँ, गोल घुमाओ! शुक शुक शुक!', 'Daayen baayen, *gol* ghumao! Shuk shuk shuk!', 640], ['जीभ को भी साफ़ करो! ऐसे ऐसे!', '*Jeebh* ko bhi saaf karo! Aise aise!', 760],
];
export default {
  title: 'Chamak Chamak Daant', bpm: 120,
  youtubeTitle: 'Brush Karo, Chamak Chamak! | Brushing for Kids | Good Habits in Hindi #shorts',
  theme: { frame: '#48cae4', accent: '#0077b6' },
  sketches: {
    sad: [{ d: T, fill: '#ffe8a3' }, ...face, { d: 'M255 325C275 295 325 295 345 325', w: 11 }, dot(170, 200, 20, '#a47148'), dot(420, 330, 17, '#a47148'), dot(190, 330, 14, '#a47148')],
    happy: [{ d: T, fill: '#ffffff' }, ...face, { d: 'M245 300C265 365 335 365 355 300Z', fill: '#ef476f', w: 9 }, dot(180, 290, 17, '#ffafcc'), dot(420, 290, 17, '#ffafcc')],
  },
  beats: [
    { say: 'ऊँ ऊँ ऊँ! मैं हूँ दंतू दाँत। देखो मैं कितना गंदा हो गया!', cap: 'Oon oon! Main hoon *Dantu* *Daant.* Dekho main kitna *ganda* ho gaya!', voice: 'kid', els: [{ t: 'sketch', n: 'sad', id: 'd', y: 710, s: 720, dur: 2.6 }] },
    { say: 'रो मत दंतू! बच्चों, चलो इसे चमकाते हैं! ब्रश कहाँ है?', cap: 'Ro mat Dantu! Bachchon, chalo ise *chamkate* hain! *Brush* kahan hai?', mood: 'wow' },
    { say: 'मटर जितना पेस्ट लगाओ, बस ज़रा सा!', cap: '*Matar* jitna paste lagao, bas zara sa!', els: [{ t: 'icon', n: 'toothbrush', id: 'b', x: 830, y: 480, s: 380, dur: 1.4 }], act: [{ id: 'b', do: 'pulse', at: 1.6 }] },
    ...steps.map(([s, c, y], i) => ({ say: s, cap: c, mood: i % 2 ? 'happy' : 'wow', gap: 1.1, sfx: 'scribble', act: [{ id: 'b', do: 'move', x: 700, y, dur: 0.3 }, ...[0.4, 0.9, 1.4, 1.9, 2.4].map((at, k) => ({ id: 'b', do: 'move', x: k % 2 ? 720 : 520, y, at, dur: 0.4 }))], els: [{ t: 'icon', n: 'bubbles', x: [240, 300, 860, 230][i], y: [430, 980, 960, 700][i], s: 200, anim: 'pop', at: 1 }] })),
    { say: 'अब कुल्ला करो! गुड़ गुड़ गुड़, थू!', cap: 'Ab *kulla* karo! Gud gud gud, thoo!', sfx: 'splash', gap: 0.5, act: [{ id: 'd', do: 'shake', dur: 1.8 }] },
    { clear: true, say: 'वाह! मैं तो चमक गया! थैंक यू दोस्तों!', cap: 'Dantu: Waah! Main to *chamak* gaya! Thank you doston!', voice: 'kid', mood: 'wow', confetti: true, sfx: 'tada', els: [{ t: 'sketch', n: 'happy', id: 'h', y: 710, s: 720, anim: 'pop' }, { t: 'icon', n: 'sparkles', x: 880, y: 440, s: 220, anim: 'pop', at: 0.6 }, { t: 'icon', n: 'sparkles', x: 200, y: 980, s: 180, anim: 'pop', at: 0.9 }], act: [{ id: 'h', do: 'jump', at: 0.6, dur: 1.4, h: 60 }] },
    { clear: true, say: 'कब कब करना है? सुबह उठकर, और रात को सोने से पहले!', cap: 'Kab kab karna hai? *Subah* uthkar, aur *raat* ko sone se pehle!', gap: 0.5, els: [{ t: 'icon', n: 'sun-with-face', x: 300, y: 660, s: 400, w: 0.3, dur: 1.3 }, { t: 'icon', n: 'crescent-moon', x: 790, y: 800, s: 360, w: 0.62, dur: 1.3 }] },
    { say: 'आज रात ब्रश करोगे ना? पक्का? टाटा!', cap: 'Aaj raat *brush* karoge na? *Pakka?* Tata!', gap: 1 },
  ],
};
