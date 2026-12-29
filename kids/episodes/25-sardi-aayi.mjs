const W = [
  ['coat', 'Coat', 'पहले पहनो गरम कोट! बटन लगाओ, टप टप!', 'Pehle pehno garam *coat!* Button lagao, tap tap!', 1],
  ['scarf', 'Muffler', 'गले में मफ़लर, गोल गोल लपेटो!', 'Gale mein *muffler,* gol gol lapeto!', 1],
  ['gloves', 'Dastaane', 'हाथों में दस्ताने, दस उँगलियाँ अंदर!', 'Haathon mein *dastaane,* das ungliyan andar!', 1],
  ['socks', 'Moze', 'पैरों में मोज़े, एक इधर, एक उधर!', 'Pairon mein *moze,* ek idhar, ek udhar!', 1],
];
export default {
  title: 'Sardi Aayi, Brrr!', bpm: 112,
  youtubeTitle: 'Sardi Aayi Brrr! | Winter Clothes for Kids in Hindi | Coat, Muffler, Moze #shorts',
  theme: { frame: '#90e0ef', accent: '#0077b6' },
  beats: [
    { say: 'ब्रर्र्र! कितनी ठंड है! भालू भाई काँप रहा है!', cap: '*Brrrr!* Kitni *thand* hai! Bhaalu bhai *kaanp* raha hai!', mood: 'wow', els: [{ t: 'icon', n: 'teddy-bear', id: 'b', y: 760, s: 560, dur: 2.2 }, { t: 'icon', n: 'snowflake', x: 210, y: 440, s: 180, anim: 'pop', at: 1 }, { t: 'icon', n: 'snowflake', x: 880, y: 480, s: 200, anim: 'pop', at: 1.4 }], act: [{ id: 'b', do: 'shake', at: 2.4, dur: 2 }] },
    { say: 'मुझे बहुत ठंड लग रही है! मैं क्या पहनूँ?', cap: 'Bhaalu: Mujhe bahut *thand* lag rahi hai! Main kya *pehnun?*', voice: 'kid', act: [{ id: 'b', do: 'shake', dur: 1.8 }] },
    ...W.flatMap(([n, name, s, c], i) => [
      { clear: true, say: s, cap: c, gap: 1, els: [{ t: 'icon', n: 'teddy-bear', id: 'b', x: 270, y: 860, s: 370, anim: 'pop' }, { t: 'icon', n, id: 'w', x: 740, y: 680, s: 480, at: 0.3, dur: 2 }, { t: 'text', v: name, y: 1160, size: 110, color: '#f3722c', at: 2.2 }], act: [{ id: 'w', do: 'pulse', at: 2.5, sfx: 'ding' }] },
      { say: ['अब थोड़ा अच्छा लगा!', 'गुदगुदी हो रही है! ही ही!', 'देखो, मेरे हाथ गरम हो गए!', 'अब ठंड भागी!'][i], cap: ['Bhaalu: Ab *thoda* achha laga!', 'Bhaalu: *Gudgudi* ho rahi hai! Hee hee!', 'Bhaalu: Dekho, mere haath *garam* ho gaye!', 'Bhaalu: Ab thand *bhaagi!*'][i], voice: 'kid', mood: 'wow', act: [{ id: 'b', do: 'jump', dur: 1.2, n: 3, h: 45 }] },
    ]),
    { clear: true, say: 'और पीने के लिए, गरम गरम सूप! फू फू करके पीना!', cap: 'Aur peene ke liye, garam garam *soup!* Phoo phoo karke peena!', gap: 0.5, els: [{ t: 'icon', n: 'bowl-with-spoon', y: 720, s: 560 }] },
    { clear: true, say: 'बताओ, सर्दी में क्या पहनेंगे? मोज़े, या चश्मा?', cap: 'Batao, sardi mein kya pehnenge? *Moze,* ya *chashma?*', think: 2, mood: 'think', gap: 0.1, els: [{ t: 'icon', n: 'socks', id: 'm', x: 300, y: 720, s: 380, anim: 'pop', w: 0.55 }, { t: 'icon', n: 'sunglasses', x: 790, y: 720, s: 380, anim: 'pop', w: 0.8 }] },
    { say: 'मोज़े! बिल्कुल सही!', cap: '*Moze!* Bilkul sahi!', confetti: true, sfx: 'tada', mood: 'wow', act: [{ id: 'm', do: 'jump', dur: 1.2, h: 60 }] },
    { say: 'गरम कपड़े पहनो, मस्त रहो! टाटा!', cap: '*Garam* kapde pehno, mast raho! Tata!', gap: 1 },
  ],
};
