import { icon, pop, label } from '../lib/kit.mjs';
const M = [
  ['Garmi', '#f77f00', 'sun-with-face', 'सूरज चमका, पसीना टपका! आ गई गर्मी!', 'Sooraj chamka, *paseena* tapka! Aa gayi *garmi!*', ['sunglasses', 'mango', 'glass-of-milk'], 'गर्मी में पियो ठंडी लस्सी, खाओ मीठे आम!', 'Garmi mein piyo thandi *lassi,* khao meethe *aam!*'],
  ['Baarish', '#0077b6', 'cloud-with-rain', 'काले बादल आए, टप टप बूँदें लाए! आ गई बारिश!', 'Kaale baadal aaye, *tap tap* boonden laaye! Aa gayi *baarish!*', ['umbrella', 'frog', 'rainbow'], 'छाता खोलो, मेंढक बोला टर्र टर्र! और देखो, इंद्रधनुष!', 'Chhaata kholo, mendhak bola *tarr tarr!* Aur dekho, *indradhanush!*'],
  ['Sardi', '#4361ee', 'snowflake', 'ठंडी हवा चली, दाँत बजे कट कट कट! आ गई सर्दी!', 'Thandi hawa chali, daant baje *kat kat!* Aa gayi *sardi!*', ['scarf', 'socks', 'bowl-with-spoon'], 'मफ़लर पहनो, मोज़े पहनो, और पियो गरम गरम सूप!', 'Muffler pehno, moze pehno, aur piyo garam garam *soup!*'],
  ['Basant', '#d00070', 'tulip', 'फूल खिले, तितली आई, भँवरे गुनगुनाए! आ गया बसंत!', 'Phool khile, *titli* aayi! Aa gaya *basant!*', ['sunflower', 'butterfly', 'honeybee'], 'पीले फूल, रंगीन तितली, और भिन भिन मधुमक्खी!', 'Peele phool, rangeen titli, aur *bhin bhin* madhumakkhi!'],
];
export default {
  title: 'Mausam Aaya!', bpm: 110,
  youtubeTitle: 'Mausam Aaya! | Garmi, Baarish, Sardi, Basant | Seasons for Kids in Hindi #shorts',
  theme: { frame: '#80ed99', accent: '#e85d04' },
  beats: [
    { say: 'आज बाहर कैसा मौसम है? खिड़की खोलो और देखो!', cap: 'Aaj bahar kaisa *mausam* hai? Khidki kholo aur dekho!', mood: 'wow', els: [icon('window', 540, 720, 580, { id: 'w', dur: 2.2 })], act: [{ id: 'w', do: 'pulse', at: 2.8, sfx: 'pop' }] },
    ...M.flatMap(([name, color, n, s, c, set, s2, c2], i) => [
      { clear: true, say: s, cap: c, gap: 0.4, mood: 'wow', els: [icon(n, 540, 700, 560, { id: 'v', dur: 2.2 }), label(name, color, { w: 0.75 })], act: [{ id: 'v', do: i % 2 ? 'shake' : 'pulse', w: 0.8, sfx: 'ding' }] },
      { clear: true, say: s2, cap: c2, gap: 0.5, els: set.map((k, j) => pop(k, [250, 540, 830][j], [600, 860, 600][j], 330, { id: 'k', w: 0.1 + j * 0.3 })), act: [{ id: 'k', do: 'jump', w: 0.95, dur: 1, h: 35 }] },
    ]),
    { clear: true, say: 'जल्दी बताओ! छाता किस मौसम में चाहिए?', cap: 'Jaldi batao! *Chhaata* kis mausam mein chahiye?', think: 3, mood: 'think', gap: 0.1, els: [pop('umbrella-with-rain-drops', 540, 720, 540, { id: 'u' })] },
    { say: 'बारिश में! वाह! तुम्हें कौन सा मौसम पसंद है? टाटा!', cap: '*Baarish* mein! Tumhe kaun sa mausam *pasand* hai? Tata!', confetti: true, sfx: 'tada', mood: 'wow', gap: 1 },
  ],
};
