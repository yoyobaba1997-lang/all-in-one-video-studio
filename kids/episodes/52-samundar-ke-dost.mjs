import { icon, riddle, pop } from '../lib/kit.mjs';
const S = [
  ['tropical-fish', 'Machhli', 'रंग बिरंगे मेरे पंख, तैरूँ मैं दिन रात!', 'Rang birange mere pankh, *tairun* main din raat!', 'मछली! ब्लब ब्लब ब्लब!', '*Machhli!* Blub blub blub!'],
  ['octopus', 'Octopus', 'आठ आठ हाथ मेरे, सबको एक साथ हैलो!', '*Aath* haath mere, sabko ek saath *hello!*', 'ऑक्टोपस! आठ हाथों वाला!', '*Octopus!* 8 haathon wala!'],
  ['spouting-whale', 'Whale', 'समुद्र में सबसे बड़ी मैं, फव्वारा छोड़ूँ फुर्र!', 'Samundar mein *sabse badi* main, fawwara chhodun!', 'व्हेल! सबसे बड़ी!', '*Whale!* Sabse badi!'],
  ['crab', 'Kekda', 'मैं चलता हूँ टेढ़ा टेढ़ा, कैंची जैसे हाथ!', 'Main chalta hoon *tedha* tedha, *kainchi* jaise haath!', 'केकड़ा! कट कट कट!', '*Kekda!* Kat kat kat!'],
  ['dolphin', 'Dolphin', 'पानी से ऊपर कूदूँ, सीटी जैसी बोली!', 'Paani se upar *koodun,* *seeti* jaisi boli!', 'डॉल्फ़िन! सबकी दोस्त!', '*Dolphin!* Sabki dost!'],
];
export default {
  title: 'Samundar ke Dost', bpm: 104,
  youtubeTitle: 'Samundar ke Dost | Sea Animals for Kids in Hindi | Whale, Octopus, Dolphin | Drawing #shorts',
  theme: { bg: '#f0fbff', dots: '#cdeefa', frame: '#0096c7', accent: '#03045e' },
  beats: [
    { say: 'गहरी साँस लो! एक, दो, तीन, छपाक! चलो समुद्र के नीचे!', cap: 'Gehri saans lo! 1, 2, 3, *chhapaak!* Chalo *samundar* ke neeche!', mood: 'wow', els: [icon('water-wave', 540, 720, 600, { id: 'w', dur: 2.2 })], act: [{ id: 'w', do: 'shake', at: 2.8, dur: 1.2, sfx: 'splash' }] },
    ...S.flatMap((f, i) => riddle([f[0], f[1], f[2] + ' मैं कौन?', f[3] + ' Main *kaun?*', f[4], f[5]], i, '#0077b6', i % 2 ? 'kid' : undefined)),
    { clear: true, say: 'बताओ, आठ हाथ किसके हैं?', cap: 'Batao, *aath* haath kiske hain?', think: 3, mood: 'think', gap: 0.1, els: S.map(([n], i) => pop(n, [230, 540, 850, 380, 700][i], i < 3 ? 560 : 920, 290, { id: n, at: i * 0.2 })) },
    { say: 'ऑक्टोपस! सही जवाब!', cap: '*Octopus!* Sahi jawab!', confetti: true, sfx: 'tada', mood: 'wow', act: [{ id: 'octopus', do: 'jump', dur: 1.6, n: 4, h: 50 }] },
    { say: 'समुद्र को साफ़ रखना, ये सब हमारे दोस्त हैं! टाटा!', cap: 'Samundar ko *saaf* rakhna, ye sab hamare *dost* hain! Tata!', gap: 1 },
  ],
};
