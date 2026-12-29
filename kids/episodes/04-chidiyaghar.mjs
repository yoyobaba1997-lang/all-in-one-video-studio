const A = [
  ['elephant', 'Hathi', 'सूप जैसे कान, लंबी सी सूँड। कौन है ये?', 'Soop jaise kaan, lambi si soond. *Kaun* *hai* *ye?*', 'हाथी! हाथी बोला, पूँऊँऊँ!', '*Hathi!* Hathi bola, Poooon!', 'jump'],
  ['lion', 'Sher', 'जंगल का राजा, बड़े बड़े बाल। कौन है ये?', 'Jungle ka raja, bade bade baal. *Kaun* *hai* *ye?*', 'शेर! शेर बोला, गुर्रर्र!', '*Sher!* Sher bola, Gurrrr!', 'shake'],
  ['monkey', 'Bandar', 'पेड़ पर कूदे, केला खाए। कौन है ये?', 'Ped par koode, kela khaye. *Kaun* *hai* *ye?*', 'बंदर! बंदर बोला, खी खी खी!', '*Bandar!* Bandar bola, Khee khee khee!', 'jump'],
  ['parrot', 'Tota', 'रंग बिरंगे पंख, टेढ़ी सी चोंच। कौन है ये?', 'Rang birange pankh, tedhi si chonch. *Kaun* *hai* *ye?*', 'तोता! तोता बोला, मिट्ठू मिट्ठू!', '*Tota!* Tota bola, Mitthu mitthu!', 'shake'],
  ['frog', 'Mendhak', 'पानी में छप छप, उछले टप टप। कौन है ये?', 'Paani mein chhap chhap, uchhle tap tap. *Kaun* *hai* *ye?*', 'मेंढक! मेंढक बोला, टर्र टर्र टर्र!', '*Mendhak!* Mendhak bola, Tarr tarr tarr!', 'jump'],
  ['peacock', 'Mor', 'बारिश में नाचे, पंख फैलाए। कौन है ये?', 'Baarish mein naache, pankh phailaye. *Kaun* *hai* *ye?*', 'मोर! हमारा राष्ट्रीय पक्षी। मोर बोला, प्याऊँ प्याऊँ!', '*Mor!* Hamara rashtriya pakshi. Mor bola, Piyaun piyaun!', 'pulse'],
  ['snake', 'Saanp', 'लंबा लंबा, पैर नहीं। कौन है ये?', 'Lamba lamba, pair nahi. *Kaun* *hai* *ye?*', 'साँप! साँप बोला, सिस्स्स!', '*Saanp!* Saanp bola, Hissss!', 'shake'],
  ['giraffe', 'Jiraf', 'सबसे लंबी गर्दन, ऊँचे पत्ते खाए। कौन है ये?', 'Sabse lambi gardan, oonche patte khaye. *Kaun* *hai* *ye?*', 'जिराफ़! जिराफ़ बहुत धीरे से बोला, हम्म्म!', '*Jiraf!* Jiraf bahut dheere se bola, Hmmm!', 'pulse'],
];
export default {
  title: 'Chalo Chidiyaghar!',
  youtubeTitle: 'Chalo Chidiyaghar! | Zoo Animals aur unki Awaaz | Animal Sounds for Kids in Hindi',
  theme: { frame: '#43aa8b', accent: '#bc4749' },
  beats: [
    { say: 'पों पों! बस आ गई! चलो बच्चों, चिड़ियाघर चलें!', cap: 'Pon pon! Bus aa gayi! Chalo bachchon, *chidiyaghar* chalen!', mood: 'wow', els: [{ t: 'icon', n: 'bus', id: 'bus', y: 740, s: 620 }], act: [{ id: 'bus', do: 'shake', at: 2.2, dur: 1.2 }] },
    ...A.flatMap(([n, name, q, qc, a, ac, d]) => [
      { clear: true, say: q, cap: qc, gap: 0.1, mood: 'think', els: [{ t: 'icon', n, id: 'a', y: 690, s: 640, dur: 3.6 }] },
      { say: a, cap: ac, mood: 'wow', gap: 0.45, sfx: 'ding', els: [{ t: 'text', v: name, y: 1130, size: 140, color: '#f77f00' }], act: [{ id: 'a', do: d, at: 0.9, dur: 1.4, h: 60, n: 3 }] },
    ]),
    { clear: true, say: 'वाह! आज हम आठ जानवरों से मिले!', cap: 'Waah! Aaj hum *aath* jaanwaron se mile!', mood: 'wow', confetti: true, sfx: 'tada', els: A.map(([n], i) => ({ t: 'icon', n, x: 230 + (i % 3) * 310, y: 450 + Math.floor(i / 3) * 310, s: 260, anim: 'pop', at: i * 0.2 })) },
    { say: 'तुम्हारा सबसे प्यारा जानवर कौन सा है? उसकी आवाज़ निकालो!', cap: 'Tumhara sabse pyara jaanwar kaun sa hai? Uski *awaaz* nikalo!', act: [{ id: '*', do: 'jump', w: 0.6 }].filter(() => false), gap: 1.6 },
    { say: 'टाटा, बाय बाय!', cap: 'Tata, bye bye!', mood: 'wow', gap: 0.8 },
  ],
};
