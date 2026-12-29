import { pop, sk, O, dot } from '../lib/kit.mjs';
const bin = (sad) => [{ d: 'M170 210L430 210L400 560L200 560Z', fill: '#2dc653' }, { d: 'M145 165L455 165L455 212L145 212Z', fill: '#208b3a' }, { d: 'M250 165L250 130L350 130L350 165', w: 14 }, { d: O(250, 320, 36), fill: '#ffffff', w: 8 }, { d: O(350, 320, 36), fill: '#ffffff', w: 8 }, dot(254, 324, 15), dot(346, 324, 15),
  sad ? { d: 'M250 450C270 420 330 420 350 450', w: 12 } : { d: 'M235 400C250 490 350 490 365 400Z', fill: '#ef476f', w: 9 }];
const bad = [['chhilka', 'केले का छिलका', 'Kele ka chhilka'], ['candy', 'टॉफ़ी का रैपर', 'Toffee ka wrapper'], ['package', 'खाली डिब्बा', 'Khaali dibba']];
const B = (n) => sk(n, 330, 830, 560, { id: 'B', anim: 'pop' });
export default {
  title: 'Bhookha Dustbin', bpm: 112,
  youtubeTitle: 'Bhookha Dustbin! | Kachra Kahan Daalen? | Cleanliness for Kids in Hindi | Swachhta #shorts',
  theme: { frame: '#2dc653', accent: '#d62828' },
  sketches: { sad: bin(true), happy: bin(false),
    chhilka: [{ d: 'M300 170C270 260 170 300 70 440C180 450 270 420 300 380C330 420 420 450 530 440C430 300 330 260 300 170Z', fill: '#ffd60a' }, { d: 'M265 270C240 360 250 440 290 540C350 450 360 360 335 270Z', fill: '#ffe97f' }, { d: 'M285 175L290 130L312 130L315 175Z', fill: '#7f5539' }] },
  beats: [
    { say: 'गुड़ गुड़ गुड़! मेरे पेट में चूहे कूद रहे हैं! मैं हूँ डब्बू डस्टबिन, और मुझे भूख लगी है!', cap: 'Main hoon *Dabbu Dustbin,* aur mujhe *bhookh* lagi hai!', voice: 'bhaiya', mood: 'wow', els: [sk('sad', 540, 760, 760, { id: 'B', dur: 2.8 })], act: [{ id: 'B', do: 'shake', at: 3.2, dur: 1.4 }] },
    { say: 'डब्बू क्या खाता है? कचरा! चलो, इसे खिलाते हैं!', cap: 'Dabbu kya khata hai? *Kachra!* Chalo, ise khilate hain!' },
    ...bad.map(([n, s, c]) => ({ clear: true, say: `${s}! कहाँ डालें? डब्बू के मुँह में! गप्प!`, cap: `*${c}!* Kahan daalen? Dabbu ke munh mein! *Gapp!*`, mood: 'wow', gap: 0.8, els: [B('happy'), { ...pop(n, 820, 520, 280, { id: 'k', at: 0.3, z: 4 }), t: n === 'chhilka' ? 'sketch' : 'icon' }], act: [{ id: 'k', do: 'move', x: 340, y: 480, w: 0.6, dur: 0.6, sfx: 'wipe' }, { id: 'k', do: 'move', x: 330, y: 760, w: 0.78, dur: 0.4 }, { id: 'k', do: 'hide', w: 0.9, sfx: 'pop' }, { id: 'B', do: 'jump', w: 0.95, dur: 1, h: 35 }] })),
    { clear: true, say: 'और ये टेडी? ये भी डब्बू को दे दें?', cap: 'Aur ye *teddy?* Ye bhi Dabbu ko de den?', think: 3, mood: 'think', gap: 0.1, els: [B('happy'), pop('teddy-bear', 810, 760, 360, { id: 't', at: 0.4 })] },
    { say: 'नहीं नहीं नहीं! टेडी तो खिलौना है! उसे प्यार से रखो!', cap: '*Nahi nahi!* Teddy to *khilona* hai! Use pyaar se rakho!', sfx: 'boing', mood: 'wow', act: [{ id: 't', do: 'shake', dur: 1.4 }] },
    { clear: true, say: 'आहा! पेट भर गया! और देखो, सड़क भी चमक गई!', cap: 'Dabbu: Aaha! *Pet* bhar gaya! Aur dekho, *sadak* bhi chamak gayi!', voice: 'bhaiya', confetti: true, sfx: 'tada', els: [sk('happy', 540, 760, 700, { id: 'B', anim: 'pop' }), pop('sparkles', 880, 460, 200, { at: 0.8 }), pop('sparkles', 190, 560, 170, { at: 1.1 })], act: [{ id: 'B', do: 'jump', at: 0.6, dur: 1.8, n: 4, h: 40 }] },
    { say: 'याद रखना! कचरा सड़क पर नहीं, हमेशा डस्टबिन में! और फिर हाथ धोना!', cap: 'Kachra sadak par nahi, hamesha *dustbin* mein! Aur phir *haath dhona!*', sfx: 'ding' },
    { say: 'आज तुम अपने डब्बू को क्या खिलाओगे? टाटा!', cap: 'Aaj tum apne *Dabbu* ko kya khilaoge? Tata!', gap: 1 },
  ],
};
