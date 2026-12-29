import { icon, pop } from '../lib/kit.mjs';
const P = [
  ['हाथी है बड़ा! तो चूहा है?', 'Haathi hai *bada!* To chuha hai?', 'छोटा!', '*Chhota!*', ['elephant', 300, 720, 470, 'BADA'], ['mouse', 800, 860, 190, 'CHHOTA']],
  ['गाड़ी चले तेज़! तो घोंघा चले?', 'Gaadi chale *tez!* To ghongha chale?', 'धीरे!', '*Dheere!*', ['racing-car', 300, 760, 400, 'TEZ'], ['snail', 790, 760, 330, 'DHEERE']],
  ['आग है गरम! तो आइसक्रीम है?', 'Aag hai *garam!* To ice cream hai?', 'ठंडी!', '*Thandi!*', ['fire', 300, 740, 390, 'GARAM'], ['soft-ice-cream', 790, 740, 390, 'THANDI']],
  ['सूरज निकले, दिन! चाँद निकले तो?', 'Sooraj nikle, *din!* Chaand nikle to?', 'रात!', '*Raat!*', ['sun-with-face', 300, 740, 400, 'DIN'], ['full-moon-face', 790, 740, 370, 'RAAT']],
  ['ये है खुश! हा हा हा! और ये है?', 'Ye hai *khush!* Ha ha ha! Aur ye hai?', 'उदास!', '*Udaas!*', ['grinning-face', 300, 740, 390, 'KHUSH'], ['crying-face', 790, 740, 390, 'UDAAS']],
];
const T = (v, x, color, more) => ({ t: 'text', v, x, y: 1090, size: 92, color, ...more });
export default {
  title: 'Ulta Pulta!', bpm: 116,
  youtubeTitle: 'Ulta Pulta! | Opposites for Kids in Hindi | Bada Chhota, Tez Dheere, Garam Thanda #shorts',
  theme: { frame: '#ffbe0b', accent: '#8338ec' },
  beats: [
    { say: 'आज का खेल, उल्टा पुल्टा! मैं जो बोलूँ, तुम उसका उल्टा बोलो!', cap: 'Aaj ka khel, *Ulta Pulta!* Main jo bolun, tum uska *ulta* bolo!', mood: 'wow', els: [pop('monkey', 540, 720, 540, { id: 'm' })], act: [{ id: 'm', do: 'spin', at: 1.8, dur: 1, sfx: 'boing' }] },
    ...P.flatMap(([q, qc, a, ac, l, r]) => [
      { clear: true, say: q, cap: qc, think: 2, mood: 'think', gap: 0.1, els: [icon(l[0], l[1], l[2], l[3], { dur: 1.6 }), T(l[4], l[1], '#ef476f', { at: 0.8 }), icon(r[0], r[1], r[2], r[3], { id: 'r', w: 0.55, dur: 1.4 })] },
      { say: a + ' सही जवाब!', cap: ac + ' Sahi jawab!', mood: 'wow', gap: 0.5, sfx: 'ding', els: [T(r[4], r[1], '#118ab2')], act: [{ id: 'r', do: 'jump', dur: 1.2, h: 40 }] },
    ]),
    { clear: true, say: 'अब जल्दी जल्दी! ऊपर का उल्टा? नीचे! अंदर का उल्टा? बाहर!', cap: 'Ab jaldi jaldi! *Upar* ka ulta? *Neeche!* *Andar* ka ulta? *Bahar!*', mood: 'wow', els: [pop('balloon', 540, 700, 480, { id: 'b' })], act: [{ id: 'b', do: 'move', y: 480, w: 0.2, dur: 0.6 }, { id: 'b', do: 'move', y: 900, w: 0.42, dur: 0.6 }] },
    { say: 'वाह! तुम तो उल्टा पुल्टा के चैंपियन हो!', cap: 'Waah! Tum to Ulta Pulta ke *champion* ho!', confetti: true, sfx: 'tada', mood: 'wow' },
    { say: 'टाटा का उल्टा क्या है? हैलो! कल फिर हैलो बोलेंगे। टाटा!', cap: '*Tata* ka ulta kya hai? *Hello!* Phir hello bolenge. Tata!', gap: 1 },
  ],
};
