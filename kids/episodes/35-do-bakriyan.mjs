import { icon, pop, sk } from '../lib/kit.mjs';
export default {
  title: 'Do Bakriyan, Ek Pul', bpm: 98,
  youtubeTitle: 'Do Bakriyan aur Ek Pul | Two Goats Story | Moral Story for Kids in Hindi',
  theme: { frame: '#90be6d', accent: '#31572c' },
  sketches: {
    river: [{ d: 'M0 190L0 380L110 380L150 190ZM600 190L600 380L490 380L450 190Z', fill: '#90be6d' }, { d: 'M120 330C170 310 200 350 250 330C300 310 330 350 380 330C430 310 450 350 480 330L480 400L120 400Z', fill: '#4cc9f0' }],
    bridge: [{ d: 'M130 180L470 180L470 205L130 205Z', fill: '#bc8a5f' }, { d: 'M180 180L180 205M240 180L240 205M300 180L300 205M360 180L360 205M420 180L420 205', c: '#7f5539', w: 7 }],
  },
  beats: [
    { say: 'एक नदी थी। उस पर था एक पतला सा पुल। बहुत पतला!', cap: 'Ek nadi thi. Us par tha ek *patla* sa pul. Bahut patla!', els: [sk('river', 540, 960, 960, { dur: 2 }), sk('bridge', 540, 960, 960, { at: 2.2, dur: 1.4 })] },
    { say: 'इधर से आई भूरी बकरी। टक टक टक!', cap: 'Idhar se aayi *Bhoori* bakri. Tak tak tak!', els: [pop('goat', 160, 660, 260, { id: 'a', flip: true })], act: [{ id: 'a', do: 'move', x: 400, y: 640, w: 0.5, dur: 1.4 }] },
    { say: 'उधर से आई चंपा बकरी। टक टक टक!', cap: 'Udhar se aayi *Champa* bakri. Tak tak tak!', els: [pop('goat', 920, 660, 260, { id: 'b' })], act: [{ id: 'b', do: 'move', x: 680, y: 640, w: 0.5, dur: 1.4 }] },
    { say: 'हटो हटो! पहले मैं जाऊँगी!', cap: 'Bhoori: Hato hato! *Pehle main* jaungi!', voice: 'kid', act: [{ id: 'a', do: 'jump', dur: 1.3, h: 40 }] },
    { say: 'नहीं नहीं! पहले मैं! तुम पीछे हटो!', cap: 'Champa: Nahi nahi! *Pehle main!* Tum peechhe hato!', voice: 'kid', act: [{ id: 'b', do: 'jump', dur: 1.3, h: 40 }] },
    { say: 'धक्का मुक्की, सींग से सींग! और धड़ाम! दोनों पानी में! छपाक!', cap: 'Dhakka mukki, seeng se seeng! Aur dhadaam! Dono *paani* mein! *Chhapaak!*', mood: 'wow', gap: 0.7, act: [{ id: 'a', do: 'shake', dur: 1.2 }, { id: 'b', do: 'shake', dur: 1.2 }, { id: 'a', do: 'move', x: 420, y: 1010, w: 0.55, dur: 0.7, sfx: 'boing' }, { id: 'b', do: 'move', x: 660, y: 1010, w: 0.55, dur: 0.7 }, { id: 'a', do: 'spin', w: 0.55, dur: 0.7 }, { id: 'b', do: 'spin', w: 0.55, dur: 0.7, sfx: 'splash' }] },
    { say: 'भीग गईं बेचारी! बताओ बच्चों, उन्हें क्या करना चाहिए था?', cap: 'Bheeg gayi bechari! Batao, unhe *kya* karna chahiye tha?', think: 3, mood: 'think', gap: 0.1 },
    { clear: true, say: 'अगले दिन फिर वही पुल, वही दो बकरियाँ। पर इस बार...', cap: 'Agle din phir wahi pul, wahi do bakriyan. Par *is baar...*', els: [sk('river', 540, 960, 960, { anim: 'pop' }), sk('bridge', 540, 960, 960, { anim: 'pop' }), pop('goat', 400, 640, 260, { id: 'a', flip: true, at: 0.5 }), pop('goat', 680, 640, 260, { id: 'b', at: 0.7 })] },
    { say: 'पहले आप जाइए! मैं रुक जाती हूँ।', cap: 'Champa: *Pehle aap* jaiye! Main ruk jaati hoon.', voice: 'kid', sfx: 'ding', act: [{ id: 'b', do: 'move', x: 910, y: 660, w: 0.5, dur: 1.1 }] },
    { say: 'भूरी निकल गई। फिर चंपा भी निकल गई। कोई नहीं गिरा!', cap: 'Bhoori nikal gayi. Phir Champa bhi nikal gayi. *Koi nahi* gira!', gap: 0.5, act: [{ id: 'b', do: 'move', x: 930, y: 420, dur: 0.5 }, { id: 'a', do: 'move', x: 900, y: 660, at: 0.3, dur: 1.2 }, { id: 'b', do: 'move', x: 540, y: 640, w: 0.42, dur: 0.8 }, { id: 'b', do: 'move', x: 180, y: 660, w: 0.62, dur: 0.9 }] },
    { say: 'थैंक यू बहन! तुम बहुत अच्छी हो!', cap: 'Bhoori: *Thank you* behen! Tum bahut achhi ho!', voice: 'kid', confetti: true, sfx: 'tada', act: [{ id: 'a', do: 'jump', dur: 1.4, h: 50 }, { id: 'b', do: 'jump', dur: 1.4, h: 50 }] },
    { say: 'तो याद रखना! पहले आप बोलने से, झगड़ा भागे दूर!', cap: 'Yaad rakhna! *Pehle aap* bolne se, *jhagda* bhaage door!', sfx: 'ding' },
    { say: 'झूले पर तुम किसको बोलोगे, पहले आप? टाटा!', cap: 'Jhoole par tum kisko bologe, *pehle aap?* Tata!', gap: 1 },
  ],
};
