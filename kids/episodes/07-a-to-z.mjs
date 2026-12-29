const L = `A एप्पल Apple red-apple ए|B बॉल Ball soccer-ball बी|C कैट Cat cat सी|D डॉग Dog dog डी|E एलिफैंट Elephant elephant ई|F फ़िश Fish tropical-fish एफ़|G ग्रेप्स Grapes grapes जी|H हाउस House house एच|I आइसक्रीम Ice-cream soft-ice-cream आई|J जग Jug teapot जे|K काइट Kite kite के|L लायन Lion lion एल|M मैंगो Mango mango एम|N नेस्ट Nest nest-with-eggs एन|O आउल Owl owl ओ|P पैरट Parrot parrot पी|Q क्वीन Queen crown क्यू|R रैबिट Rabbit rabbit आर|S सन Sun sun एस|T टाइगर Tiger tiger टी|U अम्ब्रेला Umbrella umbrella यू|V वैन Van minibus वी|W वॉच Watch watch डब्ल्यू|X ज़ाइलोफ़ोन Xylophone * एक्स|Y यो यो Yo-yo yo-yo वाय|Z ज़ेब्रा Zebra zebra ज़ेड`
  .replace('J जग Jug teapot जे', 'J जार Jar jar जे').replace('Q क्वीन Queen crown क्यू', 'Q क्वीन Queen princess क्यू').replace('Y यो यो Yo-yo', 'Y यो-यो Yo-yo').split('|').map((r) => r.split(' '));
const col = ['#ef476f', '#f78c6b', '#06d6a0', '#118ab2', '#9b5de5'];
const bars = ['#ef476f', '#f78c6b', '#ffd166', '#06d6a0', '#118ab2', '#9b5de5'];
export default {
  title: 'A se Z tak!', bpm: 120,
  youtubeTitle: 'A to Z for Kids | A for Apple, B for Ball | ABCD Whiteboard Drawing | Nursery LKG UKG',
  theme: { frame: '#4cc9f0', accent: '#4361ee' },
  sketches: { xylo: bars.map((f, i) => ({ d: `M${60 + i * 85} ${110 + i * 22}L${125 + i * 85} ${110 + i * 22}L${125 + i * 85} ${490 - i * 22}L${60 + i * 85} ${490 - i * 22}Z`, fill: f })).concat([{ d: 'M40 210L590 250M40 390L590 350', w: 8 }]) },
  beats: [
    { say: 'ए बी सी डी सीखेंगे! मेरे साथ ज़ोर से बोलो!', cap: '*A* *B* *C* *D* seekhenge! Mere saath zor se bolo!', mood: 'wow', els: [{ t: 'text', v: 'A B C D', y: 700, size: 220, color: '#ef476f' }] },
    ...L.map(([ch, hi, en, ic, hc], i) => ({
      clear: true, say: `${hc} फ़ॉर ${hi}!`, cap: `*${ch}* for ${en}`, capSize: 84, gap: 0.55, mood: i % 3 ? 'happy' : 'wow',
      els: [{ t: 'text', v: ch + ch.toLowerCase(), y: 460, size: 260, color: col[i % 5], dur: 0.5 }, ic === '*' ? { t: 'sketch', n: 'xylo', id: 'p', y: 890, s: 500, at: 0.4, dur: 1.5 } : { t: 'icon', n: ic, id: 'p', y: 890, s: 520, at: 0.4, dur: 1.5 }],
    })),
    { clear: true, say: 'वाह! ए से ज़ेड, पूरे छब्बीस अक्षर! तुम तो स्टार हो!', cap: 'Waah! A se Z, poore *26!* Tum to *star* ho!', confetti: true, sfx: 'tada', mood: 'wow', gap: 1, els: [{ t: 'icon', n: 'star', y: 720, s: 560, anim: 'pop' }] },
  ],
};
