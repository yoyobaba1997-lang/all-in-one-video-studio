const A = [
  ['cow', 'Gaay', 'मुझे दूध कौन देता है?', 'Mujhe *doodh* kaun deta hai?', 'गाय! गाय बोली, माँ... माँ!', '*Gaay!* Gaay boli, Maaan!', 'shake'],
  ['rooster', 'Murga', 'सुबह सुबह सबको कौन जगाता है?', 'Subah subah sabko kaun *jagata* hai?', 'मुर्गा! मुर्गा बोला, कुकड़ूँ कूँ!', '*Murga!* Murga bola, Kukdoo koo!', 'jump'],
  ['goat', 'Bakri', 'हरी हरी पत्ती कौन चबाता है?', 'Hari hari *patti* kaun chabata hai?', 'बकरी! बकरी बोली, में में में!', '*Bakri!* Bakri boli, Mein mein mein!', 'jump'],
  ['dog', 'Kutta', 'खेत की रखवाली कौन करता है?', 'Khet ki *rakhwali* kaun karta hai?', 'कुत्ता! कुत्ता बोला, भौं भौं!', '*Kutta!* Kutta bola, Bhau bhau!', 'shake'],
  ['duck', 'Batakh', 'तालाब में कौन तैरता है?', 'Taalaab mein kaun *tairta* hai?', 'बत्तख! बत्तख बोली, क्वैक क्वैक!', '*Batakh!* Batakh boli, Quack quack!', 'pulse'],
  ['horse', 'Ghoda', 'टप टप टप, तेज़ कौन दौड़ता है?', 'Tap tap tap, tez kaun *daudta* hai?', 'घोड़ा! घोड़ा बोला, हिन हिन हिन!', '*Ghoda!* Ghoda bola, Hin hin hin!', 'jump'],
];
export default {
  title: 'Khet ke Jaanwar', bpm: 112,
  youtubeTitle: 'Khet ke Jaanwar aur unki Awaaz | Farm Animals Sounds for Kids in Hindi #shorts',
  theme: { frame: '#a7c957', accent: '#bc4749' },
  beats: [
    { say: 'ठक ठक ठक! आओ बच्चों, दादाजी के खेत चलें!', cap: 'Aao bachchon, Dadaji ke *khet* chalen!', mood: 'wow', els: [{ t: 'icon', n: 'tractor', id: 't', y: 740, s: 600 }], act: [{ id: 't', do: 'shake', at: 2, dur: 1.4 }] },
    ...A.flatMap(([n, name, q, qc, a, ac, d]) => [
      { clear: true, say: q, cap: qc, gap: 0.2, mood: 'think', els: [{ t: 'icon', n, id: 'a', y: 690, s: 620, dur: 2.8 }] },
      { say: a, cap: ac, mood: 'wow', gap: 0.5, sfx: 'ding', els: [{ t: 'text', v: name, y: 1130, size: 135, color: '#f77f00' }], act: [{ id: 'a', do: d, at: 0.8, dur: 1.4, h: 60, n: 3 }] },
    ]),
    { clear: true, say: 'चलो, सबकी आवाज़ एक साथ! माँ, कुकड़ूँ कूँ, भौं भौं, क्वैक क्वैक!', cap: 'Chalo, sabki awaaz *ek saath!* Maaan, kukdoo koo, bhau bhau, quack quack!', confetti: true, sfx: 'tada', mood: 'wow', els: A.map(([n], i) => ({ t: 'icon', n, id: 'z', x: 230 + (i % 3) * 310, y: 560 + Math.floor(i / 3) * 380, s: 290, anim: 'pop', at: i * 0.25 })), act: [{ id: 'z', do: 'jump', at: 2, dur: 2.4, n: 5, h: 40 }] },
    { say: 'तुम्हें कौन सी आवाज़ सबसे मज़ेदार लगी? टाटा!', cap: 'Tumhe kaun si *awaaz* sabse mazedaar lagi? Tata!', gap: 1 },
  ],
};
