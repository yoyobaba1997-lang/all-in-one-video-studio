import { icon, pop, label } from '../lib/kit.mjs';
const V = [
  ['potato', 'Aaloo', 'मैं हूँ आलू! सबका यार! हर सब्ज़ी में मैं तैयार!', 'Main hoon *Aaloo!* Sabka yaar! Har sabzi mein main taiyaar!', 'bhaiya'],
  ['tomato', 'Tamatar', 'मैं टमाटर, लाल लाल! चटनी मेरी करे कमाल!', 'Main *Tamatar,* laal laal! *Chutney* meri kare kamaal!', 'kid'],
  ['carrot', 'Gaajar', 'मैं हूँ गाजर, खाओ रोज़! हलवा खाकर करना मौज!', 'Main hoon *Gaajar,* khao roz! *Halwa* khakar karna mauj!', 'didi'],
  ['onion', 'Pyaaz', 'मैं हूँ प्याज़! जो मुझे काटे, वो रो जाए! हा हा हा!', 'Main hoon *Pyaaz!* Jo mujhe kaate, wo *ro* jaye! Ha ha ha!', 'bhaiya'],
  ['eggplant', 'Baingan', 'मैं हूँ बैंगन, सिर पर ताज! सब्ज़ियों का मैं महाराज!', 'Main hoon *Baingan,* sir par *taaj!* Sabziyon ka main maharaj!', 'kid'],
  ['ear-of-corn', 'Bhutta', 'मैं हूँ भुट्टा, पीला पीला! बारिश में मैं बड़ा रसीला!', 'Main hoon *Bhutta,* peela peela! *Baarish* mein main bada raseela!', 'didi'],
];
export default {
  title: 'Sabziyon ki Party', bpm: 118,
  youtubeTitle: 'Sabziyon ki Party! | Vegetables Names for Kids in Hindi | Aaloo Tamatar Gaajar #shorts',
  theme: { frame: '#6a994e', accent: '#bc4749' },
  beats: [
    { say: 'श्श्श! रात को रसोई में, सब्ज़ियाँ करती हैं पार्टी! चलो छुपकर देखें!', cap: 'Shhh! Raat ko rasoi mein, *sabziyan* karti hain *party!* Chalo chhupkar dekhen!', mood: 'wow', els: [icon('door', 540, 720, 560, { id: 'd', dur: 2.2 })], act: [{ id: 'd', do: 'shake', at: 3, dur: 1.2 }] },
    ...V.map(([n, name, s, c, voice], i) => ({ clear: true, say: s, cap: c, voice, mood: 'wow', gap: 0.8, els: [icon(n, 540, 690, 600, { id: 'v', dur: 1.8 }), label(name, '#7209b7', { at: 1.4 })], act: [{ id: 'v', do: i % 2 ? 'shake' : 'jump', at: 2, dur: 2.4, n: 5, h: 45, sfx: 'pop' }] })),
    { clear: true, say: 'सब मिलकर नाचो! धिन चक धिन चक! धिन चक धिन चक!', cap: 'Sab milkar *naacho!* Dhin chak dhin chak!', gap: 1, confetti: true, sfx: 'tada', mood: 'wow', els: V.map(([n], i) => pop(n, 230 + (i % 3) * 310, 560 + Math.floor(i / 3) * 380, 280, { id: 'z', at: i * 0.12 })), act: [{ id: 'z', do: 'jump', at: 1, dur: 3.4, n: 7, h: 45 }] },
    { say: 'बताओ, इनमें से बैंगनी रंग का कौन है?', cap: 'Batao, inme se *baingani* rang ka kaun hai?', think: 2, mood: 'think', gap: 0.1 },
    { say: 'बैंगन! सही जवाब! बैंगनी बैंगन!', cap: '*Baingan!* Sahi jawab! Baingani baingan!', sfx: 'ding', mood: 'wow' },
    { say: 'सब सब्ज़ी खाओ, सुपर हीरो बन जाओ! टाटा!', cap: 'Sab sabzi khao, *superhero* ban jao! Tata!', gap: 1 },
  ],
};
