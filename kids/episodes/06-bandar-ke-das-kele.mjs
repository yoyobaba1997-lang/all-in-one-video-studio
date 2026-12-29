const N = [['एक', 'Ek'], ['दो', 'Do'], ['तीन', 'Teen'], ['चार', 'Chaar'], ['पाँच', 'Paanch'], ['छह', 'Chhah'], ['सात', 'Saat'], ['आठ', 'Aath'], ['नौ', 'Nau'], ['दस', 'Dus']];
const pos = (i) => ({ x: 190 + (i % 5) * 175, y: 900 + Math.floor(i / 5) * 200 });
const b = (i, at = 0) => ({ t: 'icon', n: 'banana', id: 'k' + i, ...pos(i), s: 165, anim: 'pop', at });
const pair = (i, s, c) => ({ say: s, cap: c, gap: 0.3, els: [b(i, 0.1), b(i + 1, SECOND[i / 2]), { t: 'text', v: i + 1, x: 850, y: 470, size: 250, anim: 'pop', at: 0.1, hold: SECOND[i / 2] - 0.5, color: '#118ab2' }, { t: 'text', v: i + 2, x: 850, y: 470, size: 250, anim: 'pop', at: SECOND[i / 2], hold: 2.2, color: '#ef476f' }], act: [{ id: 'm', do: 'jump', at: 0.1, dur: 2, n: 2, h: 55 }] });
// seconds at which each number is spoken (measured from the narration)
const UP = [0.02, 0.65, 1.39, 2.12, 2.92, 3.73, 4.3, 5.04, 5.76, 6.37], DOWN = [0.02, 1.71, 3.15, 4.75, 6.45, 7.88, 9.53, 11.08, 12.56, 14.01], SECOND = [1.48, 1.58, 1.66, 1.69, 1.46];
export default {
  title: 'Bandar ke 10 Kele', bpm: 112,
  youtubeTitle: 'Bandar ke 10 Kele | Ginti 1 se 10 | Counting Song for Kids in Hindi #shorts',
  theme: { frame: '#f9c74f', accent: '#f3722c' },
  beats: [
    { say: 'एक था बंदर, नाम था चीकू। चीकू को लगी थी, ज़ोर की भूख!', cap: 'Ek tha bandar, naam tha *Cheeku.* Cheeku ko lagi thi zor ki *bhookh!*', els: [{ t: 'icon', n: 'monkey', id: 'm', x: 400, y: 560, s: 460, dur: 2.4 }] },
    { say: 'चलो गिनें, कितने केले मिले! मेरे साथ बोलो!', cap: 'Chalo ginen, kitne *kele* mile! Mere saath bolo!', mood: 'wow' },
    pair(0, 'एक... दो! चीकू बोला, और दो!', '*Ek, Do!* Cheeku bola, aur do!'),
    pair(2, 'तीन... चार! मज़ा आया यार!', '*Teen, Chaar!* Maza aaya yaar!'),
    pair(4, 'पाँच... छह! चीकू नाचे ता ता थै!', '*Paanch, Chhah!* Cheeku naache ta ta thai!'),
    pair(6, 'सात... आठ! चीकू के हैं ठाठ!', '*Saat, Aath!* Cheeku ke hain thaath!'),
    pair(8, 'नौ... दस! अब हो गया बस!', '*Nau, Dus!* Ab ho gaya bas!'),
    { say: 'अब मेरे साथ तेज़ तेज़ गिनो!', cap: 'Ab mere saath *tez* *tez* gino!', mood: 'wow', gap: 0.2 },
    { say: N.map((n) => n[0]).join(', ') + '!', cap: N.map((n) => n[1]).join(' ') + '!', gap: 0.5, act: N.map((_, i) => ({ id: 'k' + i, do: 'jump', at: UP[i], n: 1, h: 60, dur: 0.5, sfx: 'pop' })) },
    { say: 'पर चीकू ने अकेले नहीं खाए। सब दोस्तों को बुलाया, मिल बाँट के खाया!', cap: 'Par Cheeku ne akele nahi khaye. Sab *doston* ko bulaya, *mil* *baant* ke khaya!', sfx: 'ding', els: [{ t: 'icon', n: 'elephant', x: 720, y: 420, s: 230, anim: 'pop', at: 2.6 }, { t: 'icon', n: 'rabbit', x: 910, y: 480, s: 200, anim: 'pop', at: 3 }, { t: 'icon', n: 'parrot', x: 780, y: 660, s: 190, anim: 'pop', at: 3.4 }], act: [{ id: 'm', do: 'jump', at: 3.5, dur: 1.4, h: 50 }] },
    { say: 'अब चीकू और दोस्त खाएँगे केले! चलो, उल्टी गिनती!', cap: 'Ab Cheeku aur *dost* khayenge kele! Chalo, *ulti* ginti!', mood: 'wow', gap: 0.2 },
    { say: N.map((n) => n[0]).reverse().join('... ') + '... ज़ीरो! सब खत्म!', cap: N.map((n) => n[1]).reverse().join(' ') + ' *Zero!* Sab khatam!', gap: 0.6, act: N.map((_, i) => ({ id: 'k' + (9 - i), do: 'hide', at: DOWN[i] + 0.35, sfx: 'pop' })).concat([{ id: 'm', do: 'jump', w: 0.85, dur: 1.2, h: 60 }]) },
    { say: 'शाबाश! गिनती आ गई! टाटा!', cap: 'Shabash! *Ginti* aa gayi! Tata!', confetti: true, sfx: 'tada', mood: 'wow', gap: 1 },
  ],
};
