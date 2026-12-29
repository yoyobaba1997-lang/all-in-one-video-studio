const star = (x, y, s, at) => ({ t: 'icon', n: 'star', x, y, s, anim: 'pop', at, sfx: 'ding' });
const nap = (n, name, s, c, i) => ({ clear: true, say: s, cap: c, gap: 1, els: [{ t: 'icon', n: 'crescent-moon', x: 860, y: 440, s: 210, anim: 'pop', sfx: 'wipe' }, { t: 'icon', n, id: 'a', x: 480, y: 800, s: 540, at: 0.3, dur: 2.8 }, { t: 'text', v: 'Zzz', x: 830, y: 660, size: 120, color: '#7b9acc', at: 3 }] });
export default {
  title: 'So Ja Chanda', bpm: 66,
  youtubeTitle: 'So Ja Chanda Lori | Bedtime for Kids in Hindi | Good Night',
  theme: { bg: '#eef2ff', dots: '#d6ddf5', frame: '#7b9acc', accent: '#5a4fcf' },
  beats: [
    { say: 'श्श्श। रात हो गई। चंदा मामा आ गए।', cap: 'Shhh. *Raat* ho gayi. *Chanda* mama aa gaye.', gap: 1, els: [{ t: 'icon', n: 'crescent-moon', id: 'm', y: 680, s: 520, dur: 3.4 }] },
    { say: 'एक तारा, दो तारे, आसमान में ढेर सारे।', cap: 'Ek *taara,* do *taare,* aasmaan mein dher saare.', gap: 1, els: [star(220, 460, 130, 0.4), star(870, 520, 150, 1.4), star(250, 980, 120, 2.6), star(850, 960, 130, 3.2), star(540, 1090, 110, 3.8)] },
    nap('chicken', 'Murgi', 'मुर्गी सोई, चूज़े सोए, पंखों में छुपकर सब खोए।', '*Murgi* soyi, chooze soye, pankhon mein chhupkar sab khoye.'),
    nap('cat', 'Billi', 'बिल्ली सोई, म्याऊँ भी चुप। रसोई में अब सब गुपचुप।', '*Billi* soyi, meow bhi chup. Rasoi mein ab sab gupchup.'),
    nap('elephant', 'Hathi', 'हाथी सोया, सूँड समेटी। चादर जैसी रात लपेटी।', '*Hathi* soya, soond sameti. Chaadar jaisi raat lapeti.'),
    nap('rabbit', 'Khargosh', 'खरगोश सोया, कान झुकाकर। मीठे मीठे सपने पाकर।', '*Khargosh* soya, kaan jhukakar. Meethe meethe sapne paakar.'),
    { clear: true, say: 'अब बारी है तुम्हारी। लंबी साँस अंदर... और धीरे से बाहर...', cap: 'Ab baari hai *tumhari.* Lambi *saans* andar... aur dheere se *baahar...*', gap: 1.6, els: [{ t: 'icon', n: 'cloud', id: 'c', y: 720, s: 520, dur: 2.4 }], act: [{ id: 'c', do: 'pulse', w: 0.4, dur: 3, k: 0.25 }] },
    { say: 'एक बार और। साँस अंदर... साँस बाहर...', cap: 'Ek baar aur. Saans *andar...* saans *baahar...*', gap: 1.6, act: [{ id: 'c', do: 'pulse', w: 0.25, dur: 3, k: 0.25 }] },
    { clear: true, say: 'सो जा मेरे प्यारे तारे। कल फिर खेलेंगे हम सारे।', cap: 'So ja mere *pyaare* taare. Kal phir *khelenge* hum saare.', gap: 1.2, els: [{ t: 'icon', n: 'bed', y: 820, s: 560, dur: 2.4 }, { t: 'icon', n: 'crescent-moon', x: 850, y: 440, s: 230, anim: 'pop', sfx: 'ding' }, star(230, 470, 140, 1), star(480, 400, 110, 1.6)] },
    { say: 'शुभ रात्रि। गुड नाइट।', cap: 'Shubh raatri. *Good night.*', gap: 2.2 },
  ],
};
