const blob = 'M300 70C400 40 470 110 520 190C580 280 530 340 500 420C470 520 370 560 290 530C200 560 110 500 90 410C40 330 50 230 120 170C160 90 220 90 300 70Z';
const C = [
  ['Laal', 'लाल', '#ef233c', ['red-apple', 'strawberry', 'rose'], 'लाल सेब, लाल स्ट्रॉबेरी, लाल गुलाब!', 'Laal seb, laal strawberry, laal gulab!', 'RED'],
  ['Peela', 'पीला', '#ffd60a', ['banana', 'sun', 'lemon'], 'पीला केला, पीला सूरज, पीला नींबू!', 'Peela kela, peela sooraj, peela nimbu!', 'YELLOW'],
  ['Hara', 'हरा', '#2dc653', ['frog', 'herb', 'pea-pod'], 'हरा मेंढक, हरी पत्ती, हरे मटर!', 'Hara mendhak, hari patti, hare matar!', 'GREEN'],
  ['Neela', 'नीला', '#1e90ff', ['whale', 'droplet', 'blueberries'], 'नीली व्हेल, नीला पानी, नीली ब्लूबेरी!', 'Neeli whale, neela paani, neeli blueberry!', 'BLUE'],
  ['Narangi', 'नारंगी', '#ff8500', ['tangerine', 'carrot', 'basketball'], 'नारंगी संतरा, नारंगी गाजर, नारंगी बॉल!', 'Narangi santra, narangi gaajar, narangi ball!', 'ORANGE'],
  ['Gulabi', 'गुलाबी', '#ff70a6', ['pig-face', 'flamingo', 'cherry-blossom'], 'गुलाबी पिग, गुलाबी फ्लेमिंगो, गुलाबी फूल!', 'Gulabi pig, gulabi flamingo, gulabi phool!', 'PINK'],
];
export default {
  title: 'Ye Kaun sa Rang?', bpm: 108,
  youtubeTitle: 'Ye Kaun sa Rang Hai? | Learn Colours in Hindi & English | Kids Drawing #shorts',
  theme: { frame: '#ff70a6', accent: '#7209b7' },
  sketches: Object.fromEntries(C.map((c) => [c[0], [{ d: blob, fill: c[2] }, { d: 'M190 230a26 26 0 1 0 52 0a26 26 0 1 0 -52 0ZM355 230a26 26 0 1 0 52 0a26 26 0 1 0 -52 0Z', fill: '#2b2d42', line: false }, { d: 'M225 330C260 400 340 400 375 330', w: 14 }]])),
  beats: [
    { say: 'छपाक! मेरे रंग गिर गए! पहचानो कौन सा रंग है!', cap: 'Chhapaak! Mere *rang* gir gaye! Pehchano kaun sa rang hai!', sfx: 'splash', mood: 'wow', els: [{ t: 'icon', n: 'artist-palette', y: 720, s: 600 }] },
    ...C.flatMap(([n, hi, hex, ic, s, c, en], i) => [
      { clear: true, say: i % 2 ? 'बताओ बताओ, ये कौन सा रंग?' : 'ये कौन सा रंग है?', cap: i % 2 ? 'Batao batao, ye *kaun* *sa* rang?' : 'Ye *kaun* *sa* rang hai?', gap: 0, think: 2, mood: 'think', els: [{ t: 'sketch', n, id: 'b', y: 700, s: 560, dur: 1.3, penColor: hex }] },
      { say: `${hi}! ${s}`, cap: `*${n}!* ${c}`, mood: 'wow', gap: 0.45, sfx: 'ding', act: [{ id: 'b', do: 'move', y: 520, s: 0.6, dur: 0.4 }], els: [{ t: 'text', v: `${n} · ${en}`, y: 790, size: 110, color: hex, at: 0.3, dur: 0.6 }, ...ic.map((k, j) => ({ t: 'icon', n: k, x: 230 + j * 310, y: 1040, s: 260, at: 0.8 + j * 1.15, dur: 1 }))] },
    ]),
    { clear: true, say: 'सारे रंग मिले, तो बन गया इंद्रधनुष!', cap: 'Saare rang mile, to ban gaya *Indradhanush!*', confetti: true, sfx: 'tada', mood: 'wow', els: [{ t: 'icon', n: 'rainbow', y: 740, s: 660 }] },
    { say: 'तुम्हारा मनपसंद रंग कौन सा है? टाटा!', cap: 'Tumhara *manpasand* rang kaun sa hai? Tata!', gap: 1 },
  ],
};
