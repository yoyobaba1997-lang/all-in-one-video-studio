import { icon, pop, sk, O, dot } from '../lib/kit.mjs';
const cap = (c) => [{ d: 'M130 400C120 170 480 170 470 400Z', fill: c }, { d: 'M100 390L500 390L500 450L100 450Z', fill: c }, { d: 'M300 225L300 390', c: '#ffffff', w: 14 }];
const skin = '#e0a875', stack = ['#ef233c', '#ffd60a', '#4361ee'];
const man = (caps) => [{ d: 'M165 590C165 375 435 375 435 590Z', fill: '#ffffff' }, { d: O(300, 330, 95, 100), fill: skin }, dot(265, 325, 10), dot(335, 325, 10), { d: 'M250 368C275 350 290 365 300 368C310 365 325 350 350 368C335 388 310 382 300 374C290 382 265 388 250 368Z', fill: '#2b2d42', w: 5 }, { d: 'M280 395C290 406 310 406 320 395', w: 7 },
  ...(caps ? stack.slice(0, caps).map((c, i) => ({ d: `M205 ${255 - i * 62}C205 ${165 - i * 62} 395 ${165 - i * 62} 395 ${255 - i * 62}Z`, fill: c })) : [{ d: 'M206 300C200 210 400 210 394 300C360 260 240 260 206 300Z', fill: '#2b2d42' }])];
const spots = [[430, 530], [660, 450], [470, 750], [760, 710]], cols = ['#ef233c', '#ffd60a', '#4361ee', '#2dc653'];
const monkeys = (more = {}) => spots.map(([x, y], i) => pop('monkey', x, y, 210, { id: 'm', at: i * 0.2, ...more }));
const caps = (more) => spots.map(([x, y], i) => ({ t: 'sketch', n: 'c' + i, id: 'c' + i, x: x - 35, y: y - 105, s: 150, z: 4, anim: 'pop', idle: false, ...more(i) }));
const tree = { ...pop('deciduous-tree', 570, 700, 980, { z: -1, idle: false }) };
export default {
  title: 'Topiwala aur Bandar', bpm: 106,
  youtubeTitle: 'Topiwala aur Nakalchi Bandar | Cap Seller and Monkeys | Kids Story in Hindi',
  theme: { frame: '#f3722c', accent: '#386641' },
  sketches: { man: man(3), man1: man(1), man0: man(0), ...Object.fromEntries(cols.map((c, i) => ['c' + i, cap(c)])) },
  beats: [
    { say: 'टोपी ले लो, टोपी! लाल, पीली, नीली टोपी!', cap: 'Topiwala: *Topi* le lo, topi! Laal, peeli, neeli topi!', voice: 'bhaiya', mood: 'wow', els: [sk('man', 540, 720, 820, { dur: 3 })] },
    { say: 'ये था टोपीवाला। चलते चलते थक गया, और पेड़ के नीचे सो गया।', cap: 'Ye tha *Topiwala.* Chalte chalte thak gaya, aur ped ke neeche *so* gaya.', els: [{ t: 'text', v: 'Zzz', x: 830, y: 520, size: 130, color: '#118ab2', w: 0.75 }] },
    { clear: true, say: 'पेड़ पर थे चार शरारती बंदर! खी खी खी!', cap: 'Ped par the *4* sharaarti *bandar!* Khee khee khee!', mood: 'wow', els: [tree, ...monkeys({ w: 0.3 })], act: [{ id: 'm', do: 'jump', w: 0.8, dur: 1.2, h: 25 }] },
    { say: 'बंदर नीचे आए, और सारी टोपियाँ उठा कर पहन लीं!', cap: 'Bandar neeche aaye, aur saari *topiyan* utha kar *pehen* li!', gap: 0.6, els: caps((i) => ({ w: 0.45 + i * 0.12, sfx: 'pop' })) },
    { say: 'अरे! मेरी टोपियाँ! वापस दो!', cap: 'Topiwala: Arre! Meri topiyan! *Waapas* do!', voice: 'bhaiya', els: [{ t: 'sketch', n: 'man1', id: 'M', x: 190, y: 1060, s: 300, anim: 'pop', z: 6, idle: false }], act: [{ id: 'M', do: 'shake', at: 0.6, dur: 1.2 }] },
    { say: 'वो कूदा, बंदर भी कूदे! जैसा वो करे, वैसा बंदर करे!', cap: 'Wo *kooda,* bandar bhi *koode!* Jaisa wo kare, *waisa* bandar kare!', mood: 'wow', act: [{ id: 'M', do: 'jump', dur: 1.4, h: 40 }, { id: 'M', do: 'jump', w: 0.55, dur: 1.2, h: 50 }, { id: '*', do: 'jump', w: 0.75, dur: 1.2, h: 30 }] },
    { say: 'टोपीवाले ने सोचा, ये तो मेरी नकल करते हैं! अब वो क्या करेगा?', cap: 'Ye to meri *nakal* karte hain! Ab Topiwala kya karega?', think: 3, mood: 'think', gap: 0.1 },
    { say: 'उसने अपनी टोपी उतारी, और ज़मीन पर फेंक दी!', cap: 'Usne apni topi utaari, aur *zameen* par *phenk* di!', gap: 0.4, els: [{ t: 'sketch', n: 'c0', id: 'x', x: 190, y: 960, s: 150, z: 7, anim: 'pop', w: 0.35, idle: false }, { t: 'sketch', n: 'man0', id: 'N', x: 190, y: 1060, s: 300, anim: 'pop', z: 6, w: 0.33, idle: false }], act: [{ id: 'M', do: 'hide', w: 0.36 }, { id: 'x', do: 'move', x: 400, y: 1160, w: 0.6, dur: 0.6, sfx: 'boing' }] },
    { say: 'और बंदरों ने भी? फेंक दी! टप, टप, टप, टप!', cap: 'Aur bandaron ne bhi? *Phenk* di! *Tap tap tap tap!*', mood: 'wow', gap: 0.7, act: spots.map((_, i) => ({ id: 'c' + i, do: 'move', x: 530 + i * 125, y: 1160, w: 0.4 + i * 0.13, dur: 0.6, sfx: 'pop' })) },
    { say: 'टोपीवाले ने सारी टोपियाँ उठाईं, और हँसते हँसते चल दिया!', cap: 'Topiwale ne saari topiyan uthayi, aur *hanste hanste* chal diya!', confetti: true, sfx: 'tada', mood: 'wow', els: [{ t: 'sketch', n: 'man', id: 'Z', x: 190, y: 1060, s: 300, anim: 'pop', z: 6, w: 0.4, idle: false }], act: [...['x', 'c0', 'c1', 'c2', 'c3'].map((id, i) => ({ id, do: 'hide', w: 0.2 + i * 0.05, sfx: 'pop' })), { id: 'N', do: 'hide', w: 0.4 }, { id: 'Z', do: 'move', x: 840, w: 0.6, dur: 1.8 }, { id: 'Z', do: 'jump', w: 0.6, dur: 1.8, n: 5, h: 30 }] },
    { say: 'तो सीखा क्या? गुस्सा नहीं, दिमाग लगाओ!', cap: 'Seekha kya? *Gussa* nahi, *dimaag* lagao!', sfx: 'ding' },
    { say: 'अब मेरी नकल करो! ताली बजाओ! कूदो! टाटा करो! टाटा!', cap: 'Ab meri *nakal* karo! Taali bajao! Koodo! *Tata* karo! Tata!', gap: 1, mood: 'wow' },
  ],
};
