const O = (x, y, r, ry = r) => `M${x - r} ${y}a${r} ${ry} 0 1 0 ${2 * r} 0a${r} ${ry} 0 1 0 ${-2 * r} 0Z`;
export default {
  title: 'Meri Patang!', bpm: 116,
  youtubeTitle: 'Makar Sankranti Special | Patang Drawing for Kids | Til Gud Ladoo | Kite Song #shorts',
  theme: { frame: '#ff9f1c', accent: '#d90429' },
  sketches: {
    ...Object.fromEntries(['#ef233c', '#ffd60a', '#1e90ff', '#2dc653'].map((f, i) => ['k' + i, [{ d: 'M300 40L480 230L300 440L120 230Z', fill: f, w: 14 }, { d: 'M300 40L300 440M120 230C200 150 400 150 480 230', w: 11 }, { d: 'M300 440C350 480 250 520 300 580', w: 12, c: f }]])),
    dia: [{ d: 'M300 40L480 230L300 440L120 230Z', fill: '#ff5d8f' }],
    cross: [{ d: 'M300 40L300 440', w: 9 }, { d: 'M120 230C200 150 400 150 480 230', w: 9 }],
    deco: [{ d: O(245, 235, 17), fill: '#2b2d42', line: false }, { d: O(355, 235, 17), fill: '#2b2d42', line: false }, { d: 'M250 290C275 335 325 335 350 290', w: 10 }, { d: 'M300 440L240 510L360 510Z', fill: '#ffd166' }, { d: 'M300 510C340 545 270 565 310 598', c: '#118ab2', w: 9 }],
    ladoo: [{ d: O(180, 400, 88), fill: '#e9b872' }, { d: O(420, 400, 88), fill: '#e9b872' }, { d: O(300, 250, 88), fill: '#e9b872' }, ...[[150, 370], [205, 420], [180, 450], [395, 380], [445, 410], [410, 450], [270, 225], [325, 260], [295, 300], [330, 210]].map(([x, y]) => ({ d: O(x, y, 9, 6), fill: '#6f4518', line: false })), { d: 'M60 470C120 570 480 570 540 470Z', fill: '#4cc9f0' }],
  },
  beats: [
    { say: 'वो काटा! बच्चों, मकर संक्रांति आ गई!', cap: 'Wo kaata! Bachchon, *Makar* *Sankranti* aa gayi!', mood: 'wow', els: [{ t: 'icon', n: 'kite', id: 'k', y: 700, s: 620 }], act: [{ id: 'k', do: 'shake', at: 2.2, dur: 1.4 }] },
    { say: 'चलो, अपनी पतंग बनाते हैं! मेरे साथ बनाओ!', cap: 'Chalo, apni *patang* banate hain! Mere saath banao!' },
    { clear: true, say: 'सबसे पहले, एक बड़ा सा हीरा। चार कोने वाला!', cap: 'Sabse pehle, ek bada sa *heera.* Chaar kone wala!', els: [{ t: 'sketch', n: 'dia', y: 740, s: 850, dur: 2.6, idle: false }] },
    { say: 'अब बीच में एक सीधी डंडी, और ऊपर एक टेढ़ी डंडी।', cap: 'Ab beech mein ek *seedhi* dandi, aur upar ek *tedhi* dandi.', els: [{ t: 'sketch', n: 'cross', y: 740, s: 850, dur: 2.6, idle: false }] },
    { say: 'दो आँखें, एक मुस्कान, और लहराती पूँछ!', cap: 'Do *aankhen,* ek *muskaan,* aur lehrati poonchh!', els: [{ t: 'sketch', n: 'deco', y: 740, s: 850, dur: 3, idle: false }] },
    { clear: true, say: 'उड़ी उड़ी मेरी पतंग! बादल से मिली, सूरज से मिली!', cap: 'Udi udi meri *patang!* Baadal se mili, sooraj se mili!', mood: 'wow', gap: 0.5, els: [{ t: 'icon', n: 'sun-with-face', x: 850, y: 430, s: 260, at: 0.2, dur: 1 }, { t: 'icon', n: 'cloud', x: 260, y: 470, s: 280, at: 0.8, dur: 0.9 }, ...['dia', 'cross', 'deco'].map((n) => ({ t: 'sketch', n, id: 'mk', x: 440, y: 980, s: 420, anim: 'pop', idle: false, sfx: 'wipe' }))], act: [{ id: 'mk', do: 'move', x: 560, y: 680, dur: 2.6, at: 0.5 }] },
    { clear: true, say: 'लाल पतंग, पीली पतंग, नीली पतंग, हरी पतंग! आसमान में रंग ही रंग!', cap: '*Laal* patang, *peeli* patang, *neeli* patang, *hari* patang! Aasmaan mein rang hi rang!', mood: 'wow', gap: 0.5, els: ['#ef233c', '#ffd60a', '#1e90ff', '#2dc653'].map((f, i) => ({ t: 'sketch', n: 'k' + i, id: 'kk', x: [290, 790, 290, 790][i], y: [520, 560, 950, 990][i], s: 400, w: i * 0.17, dur: 0.9, penColor: f })), act: [{ id: 'kk', do: 'shake', w: 0.75, dur: 1.4 }] },
    { say: 'मेरी पतंग, तेरी पतंग, सब मिलकर उड़ाएँ संग संग!', cap: 'Meri patang, teri patang, sab milkar udayen *sang* *sang!*', voice: 'kid', act: [{ id: 'kk', do: 'jump', at: 0.3, dur: 2, n: 3, h: 45 }] },
    { clear: true, say: 'अब खाएँगे तिल गुड़ के लड्डू! मीठा मीठा खाओ, मीठा मीठा बोलो!', cap: 'Ab khayenge *til* *gud* ke laddoo! Meetha khao, meetha bolo!', gap: 0.5, els: [{ t: 'sketch', n: 'ladoo', id: 'l', y: 720, s: 720, dur: 3 }], act: [{ id: 'l', do: 'jump', at: 3.6, dur: 1, h: 40, sfx: 'ding' }] },
    { clear: true, say: 'और याद रखना! पतंग हमेशा बड़ों के साथ उड़ाना, और चिड़ियों का ध्यान रखना!', cap: 'Yaad rakhna! Patang *badon* ke saath udana, aur *chidiyon* ka dhyan rakhna!', els: [{ t: 'icon', n: 'bird', x: 310, y: 700, s: 400, at: 2, dur: 1.6 }, { t: 'icon', n: 'heart-suit', x: 780, y: 700, s: 340, at: 3.8, dur: 1.2 }] },
    { say: 'हैप्पी मकर संक्रांति! टाटा!', cap: '*Happy* *Makar* *Sankranti!* Tata!', confetti: true, sfx: 'tada', mood: 'wow', gap: 1 },
  ],
};
