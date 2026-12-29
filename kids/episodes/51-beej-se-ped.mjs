import { icon, pop, sk, O, dot } from '../lib/kit.mjs';
const soil = sk('soil', 540, 760, 900, { idle: false, z: -1 });
export default {
  title: 'Beej se Ped', bpm: 92,
  youtubeTitle: 'Beej se Ped Kaise Banta Hai? | Seed to Tree Story for Kids in Hindi | Paudha Lagao #shorts',
  theme: { frame: '#7f5539', accent: '#2d6a4f' },
  sketches: {
    soil: [{ d: 'M10 400C110 385 200 410 300 398C400 386 500 412 590 400L590 560L10 560Z', fill: '#a47148' }, dot(90, 470, 9, '#7f5539'), dot(200, 520, 9, '#7f5539'), dot(430, 480, 9, '#7f5539'), dot(520, 525, 9, '#7f5539')],
    beej: [{ d: O(300, 310, 150, 190), fill: '#bc6c25' }, { d: 'M210 230C225 180 255 155 285 145', c: '#ffffff', w: 14 }, { d: O(250, 300, 22), fill: '#ffffff', w: 7 }, { d: O(350, 300, 22), fill: '#ffffff', w: 7 }, dot(254, 302, 11), dot(346, 302, 11), { d: 'M260 365C275 395 325 395 340 365', w: 11 }],
    ankur: [{ d: 'M300 590C300 480 290 420 300 330', c: '#52b788', w: 26 }, { d: 'M300 350C220 340 180 280 185 230C260 235 300 280 300 350Z', fill: '#80ed99' }, { d: 'M300 350C380 340 420 280 415 230C340 235 300 280 300 350Z', fill: '#80ed99' }],
    paudha: [{ d: 'M300 595C300 420 310 250 300 90', c: '#52b788', w: 28 }, ...[[470, -1], [470, 1], [330, -1], [330, 1], [190, -1], [190, 1]].map(([y, k]) => ({ d: `M300 ${y}C${300 + k * 60} ${y - 10} ${300 + k * 140} ${y - 60} ${300 + k * 150} ${y - 120}C${300 + k * 70} ${y - 120} ${300 + k * 10} ${y - 60} 300 ${y}Z`, fill: '#52b788' }))],
  },
  beats: [
    { say: 'मैं हूँ बीजू! एक छोटा सा बीज! पर मेरे अंदर है, एक बड़ा सा राज़!', cap: 'Main hoon *Beeju!* Ek chhota sa beej! Par mere andar hai, ek *bada* sa raaz!', voice: 'kid', els: [sk('beej', 540, 720, 560, { id: 'B', dur: 2.2 })], act: [{ id: 'B', do: 'jump', at: 3, dur: 1.6, h: 40 }] },
    { clear: true, say: 'हमने बीजू को मिट्टी में सुला दिया। शुभ रात्रि बीजू!', cap: 'Humne Beeju ko *mitti* mein sula diya. Shubh raatri Beeju!', gap: 0.6, els: [soil, sk('beej', 540, 600, 190, { id: 'B', anim: 'pop', at: 0.5 })], act: [{ id: 'B', do: 'move', y: 1020, w: 0.4, dur: 1.2 }] },
    { say: 'फिर दिया पानी। टप टप टप!', cap: 'Phir diya *paani.* Tap tap tap!', gap: 0.6, els: [pop('droplet', 380, 520, 120, { id: 'p', w: 0.3 }), pop('droplet', 540, 460, 140, { id: 'p', w: 0.45 }), pop('droplet', 700, 520, 120, { id: 'p', w: 0.6 })], act: [{ id: 'p', do: 'move', y: 860, w: 0.9, dur: 0.8, sfx: 'splash' }, { id: 'p', do: 'hide', w: 1.3 }] },
    { say: 'और दी धूप! सूरज दादा, चमको चमको!', cap: 'Aur di *dhoop!* Sooraj dada, chamko chamko!', els: [icon('sun-with-face', 850, 440, 260, { id: 's', dur: 1.4 })], act: [{ id: 's', do: 'pulse', at: 1.8 }] },
    { say: 'कुछ दिन बाद बताओ, मिट्टी से क्या निकलेगा?', cap: 'Kuchh din baad batao, mitti se *kya* niklega?', think: 3, mood: 'think', gap: 0.1 },
    { say: 'फट! नन्हा सा अंकुर! हैलो दुनिया!', cap: '*Phat!* Nanha sa *ankur!* Hello duniya!', voice: 'kid', mood: 'wow', gap: 0.8, sfx: 'ding', els: [sk('ankur', 540, 790, 300, { id: 'a', dur: 1.8 })] },
    { say: 'रोज़ पानी, रोज़ धूप! अंकुर बना पौधा! पत्ते आए, एक, दो, तीन!', cap: 'Roz paani, roz dhoop! Ankur bana *paudha!* Patte aaye!', gap: 0.6, act: [{ id: 'a', do: 'hide', w: 0.35 }], els: [sk('paudha', 540, 690, 480, { id: 'pd', w: 0.33, dur: 2.4 })] },
    { clear: true, say: 'और कई साल बाद, बीजू बन गया एक बड़ा सा पेड़!', cap: 'Aur kai *saal* baad, Beeju ban gaya ek bada sa *ped!*', mood: 'wow', gap: 0.5, els: [soil, pop('sun-with-face', 890, 420, 190), icon('deciduous-tree', 500, 700, 680, { id: 'T', w: 0.3, dur: 2.4 })] },
    { say: 'अब मैं देता हूँ फल, छाँव, और साफ़ हवा! और चिड़िया का घर भी!', cap: 'Beeju: Ab main deta hoon *phal, chhaanv,* aur saaf *hawa!*', voice: 'kid', confetti: true, sfx: 'tada', els: [pop('red-apple', 400, 620, 90, { w: 0.25 }), pop('red-apple', 590, 560, 90, { w: 0.3 }), pop('red-apple', 520, 720, 90, { w: 0.35 }), pop('bird', 820, 860, 190, { w: 0.8 })] },
    { say: 'तो बीज को क्या क्या चाहिए? मिट्टी, पानी, और धूप!', cap: 'To beej ko kya chahiye? *Mitti, paani,* aur *dhoop!*', sfx: 'ding' },
    { say: 'चलो, आज एक बीज लगाते हैं! टाटा!', cap: 'Chalo, aaj ek *beej* lagate hain! Tata!', gap: 1, mood: 'wow' },
  ],
};
