const good = '#2a9d8f', some = '#f3722c';
const food = (icon, name, q, qc, a, ac, yes) => ({
  q: { clear: true, say: q, cap: qc, gap: 0.15, els: [{ t: 'icon', n: icon, id: 'f', y: 670, s: 560, dur: 1.8 }, { t: 'text', v: name, y: 1080, size: 130, at: 0.5, color: yes ? good : some }] },
  a: { say: a, cap: ac, voice: 'kid', mood: 'wow', gap: 0.4, sfx: yes ? 'ding' : 'boing', act: [{ id: 'f', do: yes ? 'jump' : 'shake', dur: 1.1 }], els: [{ t: 'icon', n: yes ? 'thumbs-up' : 'raised-hand', x: 880, y: 430, s: 220, anim: 'pop' }] },
});
const list = [
  food('red-apple', 'Seb', 'लाल लाल सेब, रोज़ रोज़ खाएँ?', 'Laal laal seb, *roz* *roz* khayen?', 'हाँ जी हाँ! रोज़ रोज़ खाएँ!', '*Haan* *ji* *haan!* Roz roz khayen!', 1),
  food('carrot', 'Gaajar', 'कुरकुरी गाजर, रोज़ रोज़ खाएँ?', 'Kurkuri gaajar, *roz* *roz* khayen?', 'हाँ जी हाँ! रोज़ रोज़ खाएँ!', '*Haan* *ji* *haan!* Roz roz khayen!', 1),
  food('candy', 'Toffee', 'मीठी मीठी टॉफ़ी, रोज़ रोज़ खाएँ?', 'Meethi meethi toffee, *roz* *roz* khayen?', 'ना जी ना! बस कभी कभी!', '*Na* *ji* *na!* Bas kabhi kabhi!', 0),
  food('banana', 'Kela', 'पीला पीला केला, रोज़ रोज़ खाएँ?', 'Peela peela kela, *roz* *roz* khayen?', 'हाँ जी हाँ! रोज़ रोज़ खाएँ!', '*Haan* *ji* *haan!* Roz roz khayen!', 1),
  food('french-fries', 'French Fries', 'गरम गरम फ्राइज़, रोज़ रोज़ खाएँ?', 'Garam garam fries, *roz* *roz* khayen?', 'ना जी ना! बस कभी कभी!', '*Na* *ji* *na!* Bas kabhi kabhi!', 0),
  food('broccoli', 'Broccoli', 'हरी हरी सब्ज़ी, रोज़ रोज़ खाएँ?', 'Hari hari sabzi, *roz* *roz* khayen?', 'हाँ जी हाँ! सुपर हीरो बन जाएँ!', '*Haan* *ji* *haan!* Superhero ban jayen!', 1),
  food('cup-with-straw', 'Cold Drink', 'ठंडी ठंडी कोल्ड ड्रिंक, रोज़ रोज़ पिएँ?', 'Thandi thandi cold drink, *roz* *roz* piyen?', 'ना जी ना! बस कभी कभी!', '*Na* *ji* *na!* Bas kabhi kabhi!', 0),
  food('glass-of-milk', 'Doodh', 'ठंडा ठंडा दूध, रोज़ रोज़ पिएँ?', 'Thanda thanda doodh, *roz* *roz* piyen?', 'हाँ जी हाँ! गट गट गट!', '*Haan* *ji* *haan!* Gat gat gat!', 1),
];
export default {
  title: 'Roz Khayen ya Kabhi Kabhi?', bpm: 116,
  youtubeTitle: 'Healthy Food Song for Kids | Roz khayen ya kabhi kabhi? | Haan ji haan, Na ji na! #shorts',
  theme: { frame: '#90be6d', accent: '#f94144' },
  beats: [
    { say: 'गुड़ गुड़ गुड़! किसके पेट में चूहे कूद रहे हैं?', cap: 'Gud gud gud! Kiske *pet* mein chuhe kood rahe hain?', mood: 'wow', els: [{ t: 'icon', n: 'fork-and-knife-with-plate', y: 720, s: 600 }] },
    { say: 'मेरे साथ बोलो, हाँ जी हाँ, या ना जी ना!', cap: 'Mere saath bolo, *Haan* *ji* *haan* ya *Na* *ji* *na!*' },
    ...list.flatMap((f) => [f.q, f.a]),
    { clear: true, say: 'फल, सब्ज़ी, दूध से, ताक़त आए खूब सारी!', cap: 'Phal, sabzi, doodh se, *taakat* aaye khoob saari!', mood: 'wow', sfx: 'tada', confetti: true, els: [['red-apple', 280, 530], ['carrot', 800, 530], ['banana', 280, 960], ['glass-of-milk', 800, 960]].map(([n, x, y], i) => ({ t: 'icon', n, x, y, s: 300, anim: 'pop', at: i * 0.3 })).concat([{ t: 'icon', n: 'flexed-biceps', y: 740, s: 330, anim: 'pop', at: 1.4 }]) },
    { say: 'तुमने आज कौन सा फल खाया? टाटा!', cap: 'Tumne aaj kaun sa *phal* khaya? Tata!', gap: 1 },
  ],
};
