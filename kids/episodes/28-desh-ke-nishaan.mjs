const S = [
  ['peacock', 'Mor', 'पंख फैलाकर बारिश में नाचे!', 'Pankh phailakar *baarish* mein naache!', 'मोर! हमारा राष्ट्रीय पक्षी!', '*Mor!* Hamara rashtriya *pakshi!*'],
  ['tiger', 'Baagh', 'पीली खाल, काली धारी, ज़ोर से दहाड़े!', 'Peeli khaal, kaali *dhaari,* zor se dahaade!', 'बाघ! हमारा राष्ट्रीय पशु!', '*Baagh!* Hamara rashtriya *pashu!*'],
  ['lotus', 'Kamal', 'कीचड़ में खिले, फिर भी साफ़ और सुंदर!', '*Keechad* mein khile, phir bhi saaf aur sundar!', 'कमल! हमारा राष्ट्रीय फूल!', '*Kamal!* Hamara rashtriya *phool!*'],
  ['mango', 'Aam', 'पीला पीला, रसीला, फलों का राजा!', 'Peela peela, raseela, *phalon* ka raja!', 'आम! हमारा राष्ट्रीय फल!', '*Aam!* Hamara rashtriya *phal!*'],
  ['deciduous-tree', 'Bargad', 'बहुत बड़ा, बहुत पुराना, ठंडी छाँव देता!', 'Bahut bada, bahut *purana,* thandi chhaanv deta!', 'बरगद! हमारा राष्ट्रीय पेड़!', '*Bargad!* Hamara rashtriya *ped!*'],
];
export default {
  title: 'Desh ke Nishaan', bpm: 106,
  youtubeTitle: 'Bharat ke Rashtriya Chinh | National Symbols of India for Kids | Mor, Baagh, Kamal #shorts',
  theme: { frame: '#138808', accent: '#e36414' },
  beats: [
    { say: 'आज मिलेंगे, भारत के पाँच खास निशानों से!', cap: 'Aaj milenge, *Bharat* ke *5* khaas nishaanon se!', mood: 'wow', els: [{ t: 'icon', n: 'globe-showing-asia-australia', id: 'g', y: 720, s: 560 }], act: [{ id: 'g', do: 'pulse', at: 2.4, sfx: 'ding' }] },
    ...S.flatMap(([n, name, q, qc, a, ac]) => [
      { clear: true, say: q + ' कौन है ये?', cap: qc + ' *Kaun* hai ye?', gap: 0.2, mood: 'think', els: [{ t: 'icon', n, id: 'a', y: 690, s: 620, dur: 3.2 }] },
      { say: a, cap: ac, mood: 'wow', gap: 0.6, sfx: 'ding', els: [{ t: 'text', v: name, y: 1130, size: 140, color: '#f77f00' }], act: [{ id: 'a', do: 'jump', at: 0.4, dur: 1.2, h: 45 }] },
    ]),
    { clear: true, say: 'अब जल्दी बताओ! हमारा राष्ट्रीय पक्षी कौन है?', cap: 'Ab jaldi batao! Hamara rashtriya *pakshi* kaun hai?', think: 3, mood: 'think', gap: 0.1, els: S.map(([n], i) => ({ t: 'icon', n, id: n, x: [250, 540, 830, 390, 700][i], y: i < 3 ? 560 : 920, s: 290, anim: 'pop', at: i * 0.25 })) },
    { say: 'मोर! शाबाश मेरे भारत के सितारे!', cap: '*Mor!* Shabash mere Bharat ke *sitaare!*', confetti: true, sfx: 'tada', mood: 'wow', act: [{ id: 'peacock', do: 'jump', dur: 1.4, h: 70 }] },
    { say: 'जय हिंद! टाटा!', cap: '*Jai Hind!* Tata!', gap: 1.2, mood: 'wow' },
  ],
};
