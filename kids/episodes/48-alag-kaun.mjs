import { pop } from '../lib/kit.mjs';
const P = [[310, 540], [770, 540], [310, 930], [770, 930]];
const Q = [
  [['red-apple', 'banana', 'soccer-ball', 'grapes'], 2, 'सेब, केला, गेंद, अंगूर! इनमें अलग कौन है?', 'Seb, kela, gend, angoor! *Alag* kaun hai?', 'गेंद! बाकी सब तो फल हैं! गेंद मत खाना!', '*Gend!* Baaki sab *phal* hain! Gend mat khana!'],
  [['fish', 'whale', 'octopus', 'elephant'], 3, 'मछली, व्हेल, ऑक्टोपस, हाथी! अलग कौन है?', 'Machhli, whale, octopus, haathi! *Alag* kaun hai?', 'हाथी! बाकी सब समुद्र में रहते हैं!', '*Haathi!* Baaki sab *samundar* mein rehte hain!'],
  [['bus', 'cat', 'bicycle', 'automobile'], 1, 'बस, बिल्ली, साइकिल, कार! अलग कौन है?', 'Bus, billi, cycle, car! *Alag* kaun hai?', 'बिल्ली! बाकी सब गाड़ियाँ हैं! म्याऊँ!', '*Billi!* Baaki sab *gaadiyan* hain! Meow!'],
  [['parrot', 'owl', 'duck', 'frog'], 3, 'तोता, उल्लू, बत्तख, मेंढक! ये थोड़ा मुश्किल है!', 'Tota, ullu, batakh, mendhak! Ye thoda *mushkil* hai!', 'मेंढक! बाकी सबके पंख हैं! टर्र टर्र!', '*Mendhak!* Baaki sabke *pankh* hain! Tarr tarr!'],
  [['sun', 'fire', 'soft-ice-cream', 'candle'], 2, 'सूरज, आग, आइसक्रीम, मोमबत्ती! अलग कौन है?', 'Sooraj, aag, ice cream, mombatti! *Alag* kaun hai?', 'आइसक्रीम! बाकी सब गरम हैं, ये ठंडी ठंडी!', '*Ice cream!* Baaki sab *garam* hain, ye thandi!'],
];
export default {
  title: 'Alag Kaun?', bpm: 114,
  youtubeTitle: 'Alag Kaun? | Odd One Out Quiz for Kids in Hindi | Brain Game | Dimaagi Khel #shorts',
  theme: { frame: '#8338ec', accent: '#fb5607' },
  beats: [
    { say: 'चार दोस्त, पर एक सबसे अलग! ढूँढ पाओगे? खेल शुरू!', cap: 'Chaar dost, par *ek* sabse *alag!* Dhoondh paoge?', mood: 'wow', els: ['blue-circle', 'blue-circle', 'red-circle', 'blue-circle'].map((n, i) => pop(n, ...P[i], 280, { id: 'c' + i, at: i * 0.25 })), act: [{ id: 'c2', do: 'jump', at: 2, dur: 1.4, sfx: 'boing' }] },
    ...Q.flatMap(([set, k, q, qc, a, ac]) => [
      { clear: true, say: q, cap: qc, think: 3, mood: 'think', gap: 0.1, els: set.map((n, i) => pop(n, ...P[i], 310, { id: 'c' + i, w: 0.05 + i * 0.18 })) },
      { say: a, cap: ac, mood: 'wow', gap: 0.5, sfx: 'ding', els: [{ t: 'shape', kind: 'circle', r: 185, lw: 14, x: P[k][0], y: P[k][1], color: '#ef233c', at: 0.1, dur: 0.6 }], act: [{ id: 'c' + k, do: 'jump', at: 0.6, dur: 1.4, h: 35 }] },
    ]),
    { clear: true, say: 'कितने सही हुए? पाँच में से पाँच? तुम तो दिमाग के बादशाह हो!', cap: '5 mein se *kitne* sahi hue? Tum to dimaag ke *baadshah* ho!', confetti: true, sfx: 'tada', mood: 'wow', els: [pop('trophy', 540, 720, 560, { id: 't' })], act: [{ id: 't', do: 'jump', at: 0.8, dur: 1.6, h: 40 }] },
    { say: 'अब तुम अपने दोस्त से पूछो, अलग कौन? टाटा!', cap: 'Ab tum apne dost se poochho, *alag kaun?* Tata!', gap: 1 },
  ],
};
