import { O } from '../lib/letters.mjs';
const water = (y) => ({ d: `M${175 - (y - 300) * 0.05} ${y}L${425 + (y - 300) * 0.05} ${y}C470 400 440 530 380 545L220 545C160 530 130 400 ${175 - (y - 300) * 0.05} ${y}Z`, fill: '#4cc9f0', w: 7 });
const stones = (n) => [[240, 520], [300, 525], [360, 520], [270, 480], [335, 482], [300, 440], [245, 440], [355, 440]].slice(0, n).map(([x, y]) => ({ d: O(x, y, 31, 24), fill: '#adb5bd', w: 7 }));
const pot = (y, n) => [{ d: 'M210 130C215 200 120 230 110 370C105 500 180 560 220 560L380 560C420 560 495 500 490 370C480 230 385 200 390 130Z', fill: '#e29578' }, { d: 'M235 200C230 240 150 270 150 375C148 480 200 540 235 540L365 540C400 540 452 480 450 375C450 270 370 240 365 200Z', fill: '#ffddd2', w: 6 }, water(y), ...stones(n), { d: 'M190 95L410 95L400 140L200 140Z', fill: '#d6704f' }];
const P = (k, more) => ({ t: 'sketch', n: k, id: k, x: 640, y: 820, s: 720, idle: false, ...more });
export default {
  title: 'Pyaasa Kauwa', bpm: 94,
  youtubeTitle: 'Pyaasa Kauwa ki Kahani | The Thirsty Crow | Moral Story for Kids in Hindi',
  theme: { frame: '#f4a261', accent: '#bc4749' },
  sketches: { p0: pot(490, 0), p1: pot(420, 3), p2: pot(340, 6), p3: pot(255, 8) },
  beats: [
    { say: 'गर्मी के दिन थे। सूरज आग बरसा रहा था!', cap: '*Garmi* ke din the. Sooraj *aag* barsa raha tha!', els: [{ t: 'icon', n: 'sun-with-face', id: 's', x: 800, y: 480, s: 380, dur: 2 }] },
    { say: 'एक कौवा बहुत प्यासा था। पानी! पानी! काँव काँव!', cap: 'Ek *kauwa* bahut *pyaasa* tha. Paani! Paani! *Kaanv kaanv!*', els: [{ t: 'icon', n: 'blackbird', id: 'K', x: 330, y: 860, s: 400, dur: 2 }], act: [{ id: 'K', do: 'jump', w: 0.6, dur: 1.4, n: 3, h: 40 }] },
    { clear: true, say: 'उड़ते उड़ते, उसे दिखा एक घड़ा!', cap: 'Udte udte, use dikha ek *ghada!*', mood: 'wow', els: [P('p0', { dur: 2.6 }), { t: 'icon', n: 'blackbird', id: 'K', x: 200, y: 470, s: 270, anim: 'pop' }], act: [{ id: 'K', do: 'jump', at: 0.6, dur: 1.6, n: 3, h: 40 }] },
    { say: 'पर पानी तो बहुत नीचे था! चोंच पहुँची ही नहीं!', cap: 'Par paani to bahut *neeche* tha! Chonch pahunchi hi *nahi!*', act: [{ id: 'K', do: 'move', x: 440, y: 420, at: 0.4, dur: 0.8 }, { id: 'K', do: 'shake', w: 0.6, dur: 1.2, sfx: 'boing' }] },
    { say: 'अब कौवा क्या करेगा? तुम सोचो!', cap: 'Ab kauwa *kya* karega? Tum socho!', think: 3, mood: 'think', gap: 0.1, act: [{ id: 'K', do: 'move', x: 200, y: 470, dur: 0.8 }] },
    { say: 'आइडिया! कौवे ने देखे, छोटे छोटे पत्थर!', cap: '*Idea!* Kauwe ne dekhe, chhote chhote *patthar!*', mood: 'wow', sfx: 'ding', els: [[130, 1130], [215, 1160], [165, 1060]].map(([x, y], i) => ({ t: 'icon', n: 'rock', id: 'r', x, y, s: 125, anim: 'pop', w: 0.4 + i * 0.12 })) },
    { say: 'एक पत्थर डाला, छप! दूसरा डाला, छप! पानी थोड़ा ऊपर आया!', cap: 'Ek patthar daala, *chhap!* Doosra daala, *chhap!* Paani thoda *upar* aaya!', gap: 0.5, act: [{ id: 'K', do: 'move', x: 440, y: 420, dur: 0.6 }, { id: 'p0', do: 'hide', w: 0.6, sfx: 'splash' }], els: [P('p1', { anim: 'pop', w: 0.58, sfx: 'splash', z: -1 })] },
    { say: 'और डाला, छप छप छप! पानी और ऊपर आया!', cap: 'Aur daala, *chhap chhap chhap!* Paani aur *upar* aaya!', gap: 0.5, act: [{ id: 'p1', do: 'hide', w: 0.55, sfx: 'splash' }, { id: 'K', do: 'jump', dur: 1.6, n: 4, h: 30 }], els: [P('p2', { anim: 'pop', w: 0.53, sfx: 'splash', z: -2 })] },
    { say: 'और फिर, पानी बिल्कुल ऊपर आ गया!', cap: 'Aur phir, paani *bilkul* upar aa gaya!', mood: 'wow', gap: 0.5, act: [{ id: 'p2', do: 'hide', w: 0.5, sfx: 'splash' }, { id: 'r', do: 'hide', w: 0.5 }], els: [P('p3', { anim: 'pop', w: 0.48, sfx: 'splash', z: -3 })] },
    { say: 'गट गट गट! कौवे ने पेट भर पानी पिया। काँव काँव, मज़ा आ गया!', cap: '*Gat gat gat!* Kauwe ne pet bhar paani piya. Kaanv kaanv, *mazaa* aa gaya!', confetti: true, sfx: 'tada', mood: 'wow', act: [{ id: 'K', do: 'jump', dur: 2.4, n: 6, h: 25 }] },
    { say: 'तो सीखा क्या? दिमाग लगाओ, और कोशिश करो। रास्ता मिल ही जाता है!', cap: 'Seekha kya? *Dimaag* lagao aur *koshish* karo. Raasta mil hi jaata hai!', sfx: 'ding' },
    { say: 'और गर्मी में, चिड़ियों के लिए पानी ज़रूर रखना! टाटा!', cap: 'Aur garmi mein *chidiyon* ke liye paani zaroor rakhna! Tata!', gap: 1 },
  ],
};
