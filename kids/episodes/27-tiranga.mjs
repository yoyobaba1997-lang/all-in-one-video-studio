import { O, box } from '../lib/letters.mjs';
// flag proportions 3:2, three equal bands, 24-spoke navy chakra
const X = 120, Y = 60, FW = 450, B = 100, cx = X + FW / 2, cy = Y + B * 1.5;
const put = (n, dur, more) => ({ t: 'sketch', n, id: n, y: 760, s: 880, dur, idle: false, ...more });
export default {
  title: 'Mera Tiranga', bpm: 104,
  youtubeTitle: 'Tiranga Drawing for Kids | Republic Day Special 26 January | Mera Tiranga #shorts',
  theme: { frame: '#ff9933', accent: '#138808' },
  sketches: {
    pole: [{ d: box(98, 40, 20, 520), fill: '#bc8a5f', w: 8 }, { d: O(108, 28, 17), fill: '#ffd60a', w: 8 }, { d: 'M50 580L70 552L146 552L166 580Z', fill: '#adb5bd', w: 8 }],
    top: [{ d: box(X, Y, FW, B), fill: '#ff9933', w: 7 }], mid: [{ d: box(X, Y + B, FW, B), fill: '#ffffff', w: 7 }], low: [{ d: box(X, Y + 2 * B, FW, B), fill: '#138808', w: 7 }],
    chakra: [{ d: O(cx, cy, 42), c: '#000080', w: 7 }, { d: Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12; return `M${cx} ${cy}L${cx + Math.cos(a) * 41} ${cy + Math.sin(a) * 41}`; }).join(''), c: '#000080', w: 3 }],
  },
  beats: [
    { say: 'छब्बीस जनवरी आ रही है! गणतंत्र दिवस! चलो, तिरंगा बनाते हैं!', cap: '*26 January* aa rahi hai! Gantantra Diwas! Chalo, *Tiranga* banate hain!', mood: 'wow', els: [put('pole', 2.6, { at: 1 })] },
    { say: 'सबसे ऊपर केसरिया रंग! ये सिखाता है, हिम्मत!', cap: 'Sabse upar *kesariya* rang! Ye sikhata hai, *himmat!*', gap: 1, els: [put('top', 2.6, { penColor: '#ff9933' })] },
    { say: 'बीच में सफ़ेद रंग! ये सिखाता है, शांति और सच्चाई!', cap: 'Beech mein *safed* rang! Ye sikhata hai, *shanti* aur *sachchai!*', gap: 1, els: [put('mid', 2.4)] },
    { say: 'नीचे हरा रंग! ये है हमारी हरी भरी धरती!', cap: 'Neeche *hara* rang! Ye hai hamari hari bhari *dharti!*', gap: 1, els: [put('low', 2.4)] },
    { say: 'और बीच में नीला अशोक चक्र! इसमें हैं, पूरी चौबीस तीलियाँ!', cap: 'Aur beech mein neela *Ashok* *Chakra!* Isme hain poori *24* teeliyan!', gap: 0.6, sfx: 'ding', els: [put('chakra', 4)] },
    { say: 'बन गया हमारा प्यारा तिरंगा! सब मिलकर सलाम करो!', cap: 'Ban gaya hamara pyaara *Tiranga!* Sab milkar *salaam* karo!', mood: 'wow', confetti: true, sfx: 'tada', els: [{ t: 'icon', n: 'saluting-face', x: 760, y: 1070, s: 250, anim: 'pop', w: 0.6 }] },
    { say: 'बताओ, तिरंगे में कितने रंग की पट्टियाँ हैं?', cap: 'Batao, Tirange mein *kitne* rang ki pattiyan hain?', think: 3, mood: 'think', gap: 0.1 },
    { say: 'तीन! इसीलिए नाम है, तिरंगा!', cap: '*Teen!* Isiliye naam hai, *Tiranga!*', sfx: 'ding', mood: 'wow' },
    { say: 'और हाँ! झंडे को कभी ज़मीन पर मत गिराना। उसे प्यार और सम्मान से रखना।', cap: 'Jhande ko zameen par mat girana. *Pyaar* aur *samman* se rakhna.', gap: 1 },
    { say: 'जय हिंद! टाटा!', cap: '*Jai Hind!* Tata!', mood: 'wow', gap: 1.2 },
  ],
};
