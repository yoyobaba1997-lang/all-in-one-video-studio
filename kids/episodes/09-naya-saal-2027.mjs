const P = [
  ['toothbrush', 'Brush', 'पहला वादा! सुबह और रात, ब्रश करूँगा दिन रात!', '*Pehla* vaada! Subah aur raat, *brush* karunga din raat!'],
  ['broccoli', 'Hari sabzi', 'दूसरा वादा! हरी सब्ज़ी खाऊँगा, ताक़तवर बन जाऊँगा!', '*Doosra* vaada! Hari *sabzi* khaunga, taakatwar ban jaunga!'],
  ['teddy-bear', 'Khilone', 'तीसरा वादा! खेल के बाद खिलौने, रखूँगा अपने कोने!', '*Teesra* vaada! Khel ke baad *khilone,* rakhunga apne kone!'],
  ['seedling', 'Ped lagao', 'चौथा वादा! एक छोटा पौधा लगाऊँगा, रोज़ पानी पिलाऊँगा!', '*Chautha* vaada! Ek chhota *paudha* lagaunga, roz paani pilaunga!'],
  ['folded-hands', 'Please, Thank you', 'पाँचवाँ वादा! प्लीज़ और थैंक यू बोलूँगा, सबसे प्यार से मिलूँगा!', '*Paanchva* vaada! *Please* aur *Thank* *you* bolunga, sabse pyaar se milunga!'],
];
export default {
  title: 'Naya Saal, 5 Vaade!', bpm: 116,
  youtubeTitle: 'Happy New Year 2027 | Naya Saal, 5 Vaade | Good Habits for Kids #shorts',
  theme: { frame: '#f72585', accent: '#7209b7' },
  beats: [
    { say: 'दस, नौ, आठ, सात... अरे रुको रुको! नया साल आ रहा है!', cap: '10, 9, 8, 7... Arre ruko ruko! *Naya* *Saal* aa raha hai!', mood: 'wow', els: [{ t: 'icon', n: 'party-popper', id: 'p', y: 700, s: 560 }], act: [{ id: 'p', do: 'shake', at: 2.4, dur: 1.2 }] },
    { clear: true, say: 'दो हज़ार सत्ताईस! हैप्पी न्यू ईयर!', cap: '*Happy* *New* *Year* 2027!', confetti: true, sfx: 'tada', mood: 'wow', els: [{ t: 'text', v: '2027', y: 640, size: 340, color: '#f72585', dur: 1 }, { t: 'icon', n: 'fireworks', x: 540, y: 1000, s: 330, anim: 'pop', at: 1 }].slice(0, 1).concat([{ t: 'icon', n: 'balloon', x: 270, y: 1000, s: 280, anim: 'pop', at: 0.9 }, { t: 'icon', n: 'birthday-cake', x: 540, y: 1000, s: 280, anim: 'pop', at: 1.2 }, { t: 'icon', n: 'wrapped-gift', x: 810, y: 1000, s: 280, anim: 'pop', at: 1.5 }]) },
    { say: 'नए साल में पिंकू करेगा पाँच वादे। तुम भी करोगे?', cap: 'Naye saal mein Pinku karega *5* *vaade.* Tum bhi karoge?', gap: 0.5 },
    ...P.flatMap(([n, name, s, c], i) => [{ clear: true, say: s, cap: c, gap: 0.5, mood: i % 2 ? 'wow' : 'happy', els: [{ t: 'text', v: i + 1, x: 190, y: 430, size: 220, color: '#ffd166', dur: 0.4 }, { t: 'icon', n, id: 'v', x: 560, y: 690, s: 560, dur: 2.2, at: 0.3 }, { t: 'text', v: name, y: 1090, size: 120, color: '#06d6a0', at: 2.2 }], act: [{ id: 'v', do: 'jump', at: 3.2, dur: 0.9, h: 50, sfx: 'ding' }] }, { say: ['पक्का वादा? पक्का!', 'बनोगे ना? हाँ!', 'करोगे ना? हाँ हाँ!', 'पक्का वादा? पक्का!', 'सब बोलो, थैंक यू!'][i], cap: ['Pakka vaada? *Pakka!*', 'Banoge na? *Haan!*', 'Karoge na? *Haan* *haan!*', 'Pakka vaada? *Pakka!*', 'Sab bolo, *Thank* *you!*'][i], voice: 'kid', mood: 'wow', act: [{ id: 'v', do: 'jump', dur: 0.8, h: 45 }] }]),
    { clear: true, say: 'पाँच वादे, पक्के वाले! पिंकी प्रॉमिस!', cap: '5 vaade, *pakke* wale! Pinky promise!', confetti: true, sfx: 'tada', mood: 'wow', els: P.map(([n], i) => ({ t: 'icon', n, x: [250, 540, 830, 390, 700][i], y: i < 3 ? 520 : 890, s: 290, anim: 'pop', at: i * 0.25 })) },
    { say: 'सबको नया साल मुबारक! टाटा!', cap: 'Sabko *Naya* *Saal* Mubarak! Tata!', gap: 1, mood: 'wow' },
  ],
};
