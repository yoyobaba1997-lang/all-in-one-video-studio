const S = [
  ['droplet', 'Paani', 'पहले पानी, छप छप छप!', '1. Pehle *paani,* chhap chhap chhap!', 'splash'],
  ['soap', 'Sabun', 'फिर साबुन, मल मल मल!', '2. Phir *sabun,* mal mal mal!', 'pop'],
  ['bubbles', 'Jhaag', 'झाग बनाओ, गोल गोल! आगे, पीछे, उँगलियों के बीच!', '3. *Jhaag* banao gol gol! Aage, peechhe, *ungliyon* ke beech!', 'pop'],
  ['sweat-droplets', 'Dho lo', 'अब धो डालो, सर सर सर!', '4. Ab *dho* *daalo,* sar sar sar!', 'splash'],
  ['clapping-hands', 'Pochho', 'तौलिये से पोंछो, हो गए चमचम!', '5. Tauliye se *pochho,* ho gaye *chamcham!*', 'ding'],
];
const K = [['अरे! मुझे गुदगुदी हो रही है!', 'Keetu: Arre! Mujhe *gudgudi* ho rahi hai!'], ['नहीं नहीं! साबुन नहीं!', 'Keetu: Nahi nahi! *Sabun* nahi!'], ['मैं फिसल रहा हूँ!', 'Keetu: Main *phisal* raha hoon!'], ['मैं छोटा होता जा रहा हूँ!', 'Keetu: Main *chhota* hota ja raha hoon!']];
export default {
  title: 'Haath Dho Lo!', bpm: 118,
  youtubeTitle: 'Haath Dho Lo Song | 5 Steps Hand Wash for Kids | Good Habits in Hindi #shorts',
  theme: { frame: '#00b4d8', accent: '#0077b6' },
  sketches: { face: [{ d: 'M190 250a38 45 0 1 0 76 0a38 45 0 1 0 -76 0ZM290 250a38 45 0 1 0 76 0a38 45 0 1 0 -76 0Z', fill: '#ffffff' }, { d: 'M218 258a17 17 0 1 0 34 0a17 17 0 1 0 -34 0ZM306 258a17 17 0 1 0 34 0a17 17 0 1 0 -34 0Z', fill: '#2b2d42', line: false }, { d: 'M215 330C245 390 320 390 345 330Z', fill: '#d90429' }] },
  beats: [
    { say: 'ही ही ही! मैं हूँ कीटू कीटाणु! मैं गंदे हाथों में रहता हूँ!', cap: 'Hee hee hee! Main hoon *Keetu* *Keetanu!* Main *gande* haathon mein rehta hoon!', voice: 'kid', els: [{ t: 'icon', n: 'microbe', id: 'g', y: 700, s: 560, dur: 1.8 }, { t: 'sketch', n: 'face', id: 'g', y: 720, s: 520, at: 1.6, dur: 0.8 }], act: [{ id: 'g', do: 'shake', at: 2.3, dur: 1.5, sfx: 'boing' }] },
    { say: 'अरे नहीं! बच्चों, इसे भगाना है! चलो हाथ धोते हैं!', cap: 'Arre nahi! Bachchon, ise *bhagana* hai! Chalo *haath* *dhote* hain!', mood: 'wow' },
    ...S.flatMap(([n, name, s, c, fx], i) => [{ clear: true, say: s, cap: c, gap: 0.7, mood: 'wow', sfx: fx, els: [{ t: 'text', v: i + 1, x: 190, y: 430, size: 220, color: '#ffd166', dur: 0.4 }, { t: 'icon', n, id: 's', x: 540, y: 700, s: 540, dur: 1.8 }, { t: 'text', v: name, y: 1090, size: 130, color: '#0096c7', at: 1.6 }, { t: 'icon', n: 'microbe', id: 'g', x: 890, y: 440, s: 240 - i * 42, anim: 'pop', at: 0.2 }], act: [{ id: 's', do: 'jump', at: 2, dur: 1, h: 45, sfx: fx }, { id: 'g', do: 'shake', at: 1, dur: 1.5 }] }, ...(K[i] ? [{ say: K[i][0], cap: K[i][1], voice: 'kid', act: [{ id: 'g', do: 'shake', dur: 1.6, sfx: 'boing' }] }] : [])]),
    { clear: true, say: 'आह! साफ़ हाथ! मैं तो भाग रहा हूँ! बचाओ!', cap: 'Aah! *Saaf* haath! Main to *bhaag* raha hoon! Bachao!', voice: 'kid', gap: 0.6, els: [{ t: 'icon', n: 'microbe', id: 'g', x: 540, y: 700, s: 330, anim: 'pop' }, { t: 'sketch', n: 'face', id: 'g', x: 540, y: 712, s: 306, anim: 'pop' }], act: [{ id: 'g', do: 'move', x: 1300, y: 420, w: 0.45, dur: 1.2, sfx: 'boing' }, { id: 'g', do: 'spin', w: 0.45, dur: 1.2 }] },
    { clear: true, say: 'कब कब धोने हैं? खाने से पहले, खेलने के बाद, और टॉयलेट के बाद!', cap: 'Kab kab? *Khane* se pehle, *khelne* ke baad, aur *toilet* ke baad!', gap: 0.5, els: [['fork-and-knife-with-plate', 300, 0.18], ['soccer-ball', 700, 0.45], ['toilet', 1080, 0.72]].map(([n, , w], i) => ({ t: 'icon', n, x: [270, 810, 540][i], y: [560, 560, 980][i], s: 360, w, dur: 1.2 })) },
    { clear: true, say: 'साफ़ हाथ, अच्छी बात! ताली बजाओ!', cap: '*Saaf* haath, *achhi* baat! Taali bajao!', confetti: true, sfx: 'tada', mood: 'wow', els: [{ t: 'icon', n: 'clapping-hands', id: 'c', y: 700, s: 580, anim: 'pop' }], act: [{ id: 'c', do: 'jump', at: 0.6, dur: 2, n: 5, h: 40 }] },
    { say: 'आज हाथ धोए ना? शाबाश! टाटा!', cap: 'Aaj haath dhoye na? *Shabash!* Tata!', gap: 1 },
  ],
};
