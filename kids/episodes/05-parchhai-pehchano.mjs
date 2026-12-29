const Q = [
  ['cat', 'Billi', 'म्याऊँ म्याऊँ करती है।', '*Meow* *meow* karti hai.', 'बिल्ली! म्याऊँ!', 'Ye hai *Billi!* Meow!'],
  ['elephant', 'Hathi', 'बड़ा सा शरीर, लंबी सूँड।', 'Bada sa shareer, lambi *soond.*', 'हाथी! बिल्कुल सही!', 'Ye hai *Hathi!* Bilkul sahi!'],
  ['rabbit', 'Khargosh', 'लंबे लंबे कान, गाजर का दीवाना।', 'Lambe lambe *kaan,* gaajar ka deewana.', 'खरगोश! फुदक फुदक!', 'Ye hai *Khargosh!* Phudak phudak!'],
  ['turtle', 'Kachhua', 'धीरे धीरे चलता है, घर पीठ पर रखता है।', 'Dheere dheere chalta hai, *ghar* peeth par rakhta hai.', 'कछुआ! वाह भई वाह!', 'Ye hai *Kachhua!* Waah bhai waah!'],
  ['two-hump-camel', 'Oont', 'पीठ पर पहाड़, रेगिस्तान में रहता है।', 'Peeth par *pahad,* registan mein rehta hai.', 'ऊँट! ये वाला थोड़ा मुश्किल था ना?', 'Ye hai *Oont!* Ye wala thoda mushkil tha na?'],
];
export default {
  title: 'Parchhai Pehchano!', bpm: 100,
  youtubeTitle: 'Parchhai Pehchano! | Guess the Animal Shadow | Kids Quiz in Hindi #shorts',
  theme: { frame: '#9b5de5', accent: '#7b2cbf' },
  beats: [
    { say: 'श्श्श! अँधेरे में कोई छुपा है! परछाई देखो, नाम बताओ!', cap: 'Shhh! Andhere mein koi chhupa hai! *Parchhai* dekho, naam batao!', mood: 'think', els: [{ t: 'icon', n: 'magnifying-glass-tilted-left', y: 720, s: 560 }] },
    ...Q.flatMap(([n, name, q, qc, a, ac], i) => [
      { clear: true, say: q, cap: qc, gap: 0.1, think: 3, mood: 'think', els: [{ t: 'text', v: `${i + 1}`, x: 180, y: 400, size: 130, color: '#ffd166' }, { t: 'icon', n, id: 's', y: 720, s: 640, shadow: true, dur: 0.8, sfx: 'pop' }] },
      { say: a, cap: ac, mood: 'wow', gap: 0.5, sfx: 'tada', act: [{ id: 's', do: 'reveal', dur: 0.6 }, { id: 's', do: 'jump', at: 0.7, dur: 1, h: 50 }], els: [{ t: 'text', v: name, y: 1150, size: 130, color: '#f72585', at: 0.2 }] },
    ]),
    { clear: true, say: 'पाँचों सही? तुम तो बड़े जासूस निकले!', cap: 'Paanchon sahi? Tum to bade *jasoos* nikle!', confetti: true, mood: 'wow', sfx: 'tada', els: [{ t: 'icon', n: 'detective', y: 700, s: 560, anim: 'pop' }].map((e) => ({ ...e, n: 'trophy' })) },
    { say: 'अगली बार और मुश्किल पहेली! टाटा!', cap: 'Agli baar aur mushkil *paheli!* Tata!', gap: 1 },
  ],
};
