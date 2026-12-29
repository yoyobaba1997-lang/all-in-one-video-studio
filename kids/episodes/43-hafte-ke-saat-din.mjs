import { icon, pop } from '../lib/kit.mjs';
const D = [
  ['Somvaar', 'Monday', 'school', 'सोमवार को गोलू गया स्कूल!', '*Somvaar* ko Golu gaya school!'],
  ['Mangalvaar', 'Tuesday', 'artist-palette', 'मंगलवार को बनाई रंग बिरंगी ड्रॉइंग!', '*Mangalvaar* ko banayi rang birangi drawing!'],
  ['Budhvaar', 'Wednesday', 'soccer-ball', 'बुधवार को खेला फुटबॉल! गोल!', '*Budhvaar* ko khela football! Gol!'],
  ['Guruvaar', 'Thursday', 'books', 'गुरुवार को पढ़ी मज़ेदार कहानी!', '*Guruvaar* ko padhi mazedaar kahani!'],
  ['Shukravaar', 'Friday', 'drum', 'शुक्रवार को बजाया ढोल! ढम ढम ढम!', '*Shukravaar* ko bajaya dhol! Dham dham!'],
  ['Shanivaar', 'Saturday', 'seedling', 'शनिवार को लगाया एक छोटा सा पौधा!', '*Shanivaar* ko lagaya ek chhota sa paudha!'],
  ['Ravivaar', 'Sunday', 'ice-cream', 'रविवार को छुट्टी! आइसक्रीम पार्टी!', '*Ravivaar* ko chhutti! Ice cream party!'],
];
const col = ['#ef476f', '#f78c6b', '#e09f3e', '#06a77d', '#118ab2', '#7b2cbf', '#d00070'];
export default {
  title: 'Hafte ke 7 Din', bpm: 116,
  youtubeTitle: 'Hafte ke 7 Din | Days of the Week for Kids in Hindi | Somvaar se Ravivaar #shorts',
  theme: { frame: '#118ab2', accent: '#d00070' },
  beats: [
    { say: 'ये है गोलू हाथी! देखो, वो हफ्ते के सात दिन क्या क्या करता है!', cap: 'Ye hai *Golu* haathi! Dekho, wo hafte ke *7 din* kya kya karta hai!', mood: 'wow', els: [icon('elephant', 540, 720, 620, { id: 'g', dur: 2.6 })], act: [{ id: 'g', do: 'jump', at: 3, dur: 1.4, h: 40 }] },
    ...D.map(([name, en, n, s, c], i) => ({ clear: true, say: s, cap: c, gap: 0.9, mood: i % 2 ? 'happy' : 'wow', els: [pop('elephant', 250, 830, 330, { id: 'g', flip: true }), icon(n, 740, 740, 460, { id: 'x', at: 0.4, dur: 1.8 }), { t: 'text', v: `${i + 1}. ${name}`, y: 430, size: 115, color: col[i], at: 0.2 }, { t: 'text', v: en, y: 1130, size: 90, color: '#577590', at: 2 }], act: [{ id: 'g', do: 'jump', at: 1.8, dur: 1.4, n: 3, h: 40 }, { id: 'x', do: 'pulse', at: 2.3, sfx: 'ding' }] })),
    { clear: true, say: 'अब मेरे साथ बोलो! सोमवार, मंगलवार, बुधवार, गुरुवार, शुक्रवार, शनिवार, रविवार!', cap: 'Ab mere saath *bolo!* Saaton din!', capSize: 60, gap: 0.6, mood: 'wow', els: D.map(([name], i) => ({ t: 'text', v: name, x: 540, y: 380 + i * 125, size: 92, color: col[i], w: 0.2 + i * 0.112, dur: 0.4 })) },
    { say: 'बताओ, छुट्टी किस दिन होती है?', cap: 'Batao, *chhutti* kis din hoti hai?', think: 3, mood: 'think', gap: 0.1 },
    { say: 'रविवार! हुर्रे! आज कौन सा दिन है? मम्मी से पूछो! टाटा!', cap: '*Ravivaar!* Aaj kaun sa din hai? Mummy se poochho! Tata!', confetti: true, sfx: 'tada', mood: 'wow', gap: 1 },
  ],
};
