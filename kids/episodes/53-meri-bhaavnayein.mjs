import { icon, label } from '../lib/kit.mjs';
const E = [
  ['grinning-face', 'Khush', '#f77f00', 'जब मुझे आइसक्रीम मिलती है, मैं हो जाता हूँ खुश! हा हा हा!', 'Jab *ice cream* milti hai, main ho jaata hoon *khush!* Ha ha ha!', 'jump', 'खुशी आए, तो सबके साथ बाँटो!', 'Khushi aaye, to sabke saath *baanto!*'],
  ['crying-face', 'Udaas', '#0077b6', 'जब मेरा खिलौना टूट जाता है, मैं हो जाता हूँ उदास।', 'Jab *khilona* toot jaata hai, main ho jaata hoon *udaas.*', 'pulse', 'रोना आए, तो रो लो। कोई बात नहीं। फिर मम्मी से बात करो।', 'Rona aaye, to ro lo. Koi baat nahi. Phir Mummy se *baat* karo.'],
  ['pouting-face', 'Gussa', '#d00000', 'जब कोई मेरी चीज़ छीनता है, मुझे आता है गुस्सा! गर्र्र!', 'Jab koi meri cheez *chheenta* hai, mujhe aata hai *gussa!* Garrr!', 'shake', 'गुस्सा आए, तो लंबी साँस लो। अंदर... बाहर... अब ठीक है!', 'Gussa aaye, to lambi *saans* lo. Andar... baahar... Ab theek hai!'],
  ['fearful-face', 'Dar', '#7b2cbf', 'जब बादल गरजते हैं, मुझे लगता है डर! ऊई माँ!', 'Jab baadal *garajte* hain, mujhe lagta hai *dar!* Ooi maa!', 'shake', 'डर लगे, तो किसी बड़े का हाथ पकड़ लो!', 'Dar lage, to kisi bade ka *haath* pakad lo!'],
];
export default {
  title: 'Aaj Kaisa Lag Raha Hai?', bpm: 100,
  youtubeTitle: 'Khush, Udaas, Gussa, Dar | Feelings for Kids in Hindi | Emotions | Bachchon ki Bhaavnayein #shorts',
  theme: { frame: '#ffd60a', accent: '#d00070' },
  beats: [
    { say: 'आज तुम्हें कैसा लग रहा है? मेरे जैसा चेहरा बनाकर दिखाओ!', cap: 'Aaj tumhe *kaisa* lag raha hai? Mere jaisa *chehra* banakar dikhao!', mood: 'wow', els: [icon('hugging-face', 540, 720, 540, { id: 'h', dur: 2 })], act: [{ id: 'h', do: 'jump', at: 2.6, dur: 1.4, h: 40 }] },
    ...E.flatMap(([n, name, color, s, c, d, s2, c2]) => [
      { clear: true, say: s, cap: c, voice: 'kid', gap: 0.5, mood: 'wow', els: [icon(n, 540, 690, 560, { id: 'e', dur: 1.8 }), label(name, color, { w: 0.75 })], act: [{ id: 'e', do: d, w: 0.8, dur: 1.4, h: 45, n: 3, sfx: 'pop' }] },
      { say: s2, cap: c2, gap: 0.5, act: [{ id: 'e', do: 'pulse', w: 0.5, dur: 1.6, k: 0.1 }] },
    ]),
    { clear: true, say: 'अब जल्दी जल्दी चेहरे बनाओ! खुश! उदास! गुस्सा! डर!', cap: 'Ab jaldi *chehre* banao! *Khush! Udaas! Gussa! Dar!*', gap: 0.8, confetti: true, sfx: 'tada', mood: 'wow', els: E.map(([n], i) => icon(n, [310, 770][i % 2], i < 2 ? 550 : 930, 330, { anim: 'pop', w: 0.42 + i * 0.14 })) },
    { say: 'हर भावना ठीक है! बस, किसी को बताना मत भूलना। टाटा!', cap: 'Har *bhaavna* theek hai! Bas, kisi ko *batana* mat bhoolna. Tata!', gap: 1 },
  ],
};
