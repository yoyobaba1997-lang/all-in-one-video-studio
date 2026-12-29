import { icon, pop } from '../lib/kit.mjs';
const A = [
  ['dog', 'dog', 'Pilla', 'भौं भौं! कुत्ते के बच्चे को क्या कहते हैं?', 'Bhau bhau! *Kutte* ke bachche ko kya kehte hain?', 'पिल्ला! नन्हा मुन्ना पिल्ला!', '*Pilla!* Nanha munna pilla!'],
  ['chicken', 'baby-chick', 'Chooza', 'कुक कुक! मुर्गी के बच्चे को क्या कहते हैं?', 'Kuk kuk! *Murgi* ke bachche ko kya kehte hain?', 'चूज़ा! पीला पीला चूज़ा!', '*Chooza!* Peela peela chooza!'],
  ['cow', 'cow', 'Bachhda', 'माँ! गाय के बच्चे को क्या कहते हैं?', 'Maaan! *Gaay* ke bachche ko kya kehte hain?', 'बछड़ा! उछल कूद बछड़ा!', '*Bachhda!* Uchhal kood bachhda!'],
  ['cat', 'cat', 'Bilauta', 'म्याऊँ! बिल्ली के बच्चे को क्या कहते हैं?', 'Meow! *Billi* ke bachche ko kya kehte hain?', 'बिलौटा! नटखट बिलौटा!', '*Bilauta!* Natkhat bilauta!'],
  ['tiger', 'tiger', 'Shaavak', 'गुर्रर्र! बाघ के बच्चे को क्या कहते हैं?', 'Gurrr! *Baagh* ke bachche ko kya kehte hain?', 'शावक! धारियों वाला शावक!', '*Shaavak!* Dhaariyon wala shaavak!'],
];
export default {
  title: 'Ye Kiska Bachcha?', bpm: 104,
  youtubeTitle: 'Ye Kiska Bachcha? | Animals and their Babies in Hindi | Pilla, Chooza, Bachhda | Kids Quiz #shorts',
  theme: { frame: '#ffb703', accent: '#9b2226' },
  beats: [
    { say: 'जैसे तुम मम्मी के बच्चे हो, वैसे ही जानवरों के भी बच्चे होते हैं! चलो मिलते हैं!', cap: 'Jaanwaron ke bhi pyaare *bachche* hote hain! Chalo *milte* hain!', mood: 'wow', els: [icon('nest-with-eggs', 540, 720, 580, { id: 'n', dur: 2.4 })], act: [{ id: 'n', do: 'shake', at: 3, dur: 1.2 }] },
    ...A.flatMap(([m, b, name, q, qc, a, ac]) => [
      { clear: true, say: q, cap: qc, think: 2, mood: 'think', gap: 0.1, els: [icon(m, 370, 700, 520, { id: 'm', dur: 2 })] },
      { say: a, cap: ac, mood: 'wow', gap: 0.7, sfx: 'ding', els: [pop(b, 830, 850, 230, { id: 'b' }), { t: 'text', v: name, y: 1130, size: 130, color: '#0077b6', at: 0.4 }], act: [{ id: 'b', do: 'jump', at: 0.6, dur: 1.8, n: 4, h: 55 }, { id: 'm', do: 'pulse', at: 1.6 }] },
    ]),
    { clear: true, say: 'सब मम्मियाँ अपने बच्चों को बहुत प्यार करती हैं!', cap: 'Sab *mummiyan* apne bachchon ko bahut *pyaar* karti hain!', confetti: true, sfx: 'tada', mood: 'wow', els: [pop('cat', 400, 720, 440), pop('cat', 780, 870, 210), pop('heart-suit', 740, 520, 200, { at: 0.8 })] },
    { say: 'आज मम्मी को गले लगाकर बोलो, आई लव यू! टाटा!', cap: 'Aaj Mummy ko gale lagakar bolo, *I love you!* Tata!', gap: 1 },
  ],
};
