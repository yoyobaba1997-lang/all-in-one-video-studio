import { O, dot } from '../lib/letters.mjs';
const put = (n, dur = 1.5, at = 0) => ({ t: 'sketch', n, id: n, y: 740, s: 900, dur, at, idle: false });
const skin = '#ffd6a5';
export default {
  title: 'Mera Shareer', bpm: 114,
  youtubeTitle: 'Mera Shareer | Body Parts for Kids in Hindi | Aankh Naak Kaan | Drawing #shorts',
  theme: { frame: '#ffafcc', accent: '#7209b7' },
  sketches: {
    head: [{ d: O(300, 175, 125, 120), fill: skin }], hair: [{ d: 'M175 165C160 20 440 20 425 165C390 95 330 85 290 110C250 85 205 100 175 165Z', fill: '#6f4518' }],
    eyes: [{ d: O(252, 170, 23, 27), fill: '#ffffff', w: 7 }, { d: O(348, 170, 23, 27), fill: '#ffffff', w: 7 }, dot(255, 174, 12), dot(351, 174, 12)], nose: [{ d: 'M300 185C285 210 290 220 308 217', w: 9 }],
    mouth: [{ d: 'M258 238C275 278 325 278 342 238Z', fill: '#ef476f', w: 8 }], ears: [{ d: 'M178 150C135 140 135 215 180 205Z', fill: skin }, { d: 'M422 150C465 140 465 215 420 205Z', fill: skin }],
    body: [{ d: 'M225 305L375 305L390 440L210 440Z', fill: '#4cc9f0' }], arms: [{ d: 'M225 312L120 400L142 428L222 365Z', fill: '#4cc9f0' }, { d: 'M375 312L480 400L458 428L378 365Z', fill: '#4cc9f0' }, { d: O(118, 425, 27), fill: skin }, { d: O(482, 425, 27), fill: skin }],
    legs: [{ d: 'M218 440L295 440L288 540L228 540Z', fill: '#3a0ca3' }, { d: 'M305 440L382 440L372 540L312 540Z', fill: '#3a0ca3' }, { d: O(248, 555, 42, 20), fill: '#ef476f' }, { d: O(352, 555, 42, 20), fill: '#ef476f' }],
  },
  beats: [
    { say: 'आज बनाएँगे एक दोस्त! जो पार्ट मैं बोलूँ, उसे छू कर दिखाना!', cap: 'Aaj banayenge ek *dost!* Jo part main bolun, use *chhoo* kar dikhana!', mood: 'wow', els: [put('head', 1.8, 0.8), put('hair', 1.4, 2.8)] },
    { say: 'ये हैं आँखें! आँखों से हम देखते हैं। टिमटिम टिमटिम!', cap: 'Ye hain *aankhen!* Aankhon se hum *dekhte* hain. Tim tim!', gap: 0.5, els: [put('eyes')], act: [{ id: 'eyes', do: 'pulse', at: 2.4, k: 0.12, sfx: 'pop' }] },
    { say: 'ये है नाक! नाक से हम सूँघते हैं। आहा, खुशबू!', cap: 'Ye hai *naak!* Naak se hum *soonghte* hain. Aaha, khushboo!', gap: 0.5, els: [put('nose', 1)] },
    { say: 'ये हैं कान! कानों से हम सुनते हैं। श्श्श, सुनो!', cap: 'Ye hain *kaan!* Kaanon se hum *sunte* hain. Shhh, suno!', gap: 0.5, els: [put('ears')] },
    { say: 'ये है मुँह! मुँह से हम खाते हैं, और गाते हैं। ला ला ला!', cap: 'Ye hai *munh!* Munh se hum *khate* hain aur *gaate* hain. La la la!', gap: 0.5, els: [put('mouth')] },
    { say: 'ये है पेट! इसमें जाता है सारा खाना!', cap: 'Ye hai *pet!* Isme jaata hai saara *khana!*', gap: 0.4, els: [put('body')] },
    { say: 'ये हैं हाथ! हाथों से ताली बजाओ! एक, दो, तीन!', cap: 'Ye hain *haath!* Haathon se *taali* bajao! Ek, do, teen!', mood: 'wow', gap: 0.5, els: [put('arms')], act: [{ id: 'arms', do: 'jump', at: 2.4, dur: 1.5, n: 3, h: 22, sfx: 'pop' }] },
    { say: 'और ये हैं पैर! पैरों से कूदो! धम धम धम!', cap: 'Aur ye hain *pair!* Pairon se *koodo!* Dham dham dham!', mood: 'wow', gap: 0.6, els: [put('legs')], act: [{ id: '*', do: 'jump', at: 2.3, dur: 1.5, n: 3, h: 60, sfx: 'boing' }] },
    { say: 'अब फटाफट! नाक छुओ! कान पकड़ो! ताली बजाओ! कूदो!', cap: 'Ab fatafat! *Naak* chhuo! *Kaan* pakdo! *Taali* bajao! *Koodo!*', mood: 'wow', gap: 0.8, act: [{ id: 'nose', do: 'pulse', w: 0.22, k: 0.2 }, { id: 'ears', do: 'pulse', w: 0.42, k: 0.15 }, { id: 'arms', do: 'jump', w: 0.62, h: 25 }, { id: '*', do: 'jump', w: 0.84, dur: 1.2, h: 60 }] },
    { say: 'वाह! तुम तो बहुत होशियार हो!', cap: 'Waah! Tum to bahut *hoshiyaar* ho!', confetti: true, sfx: 'tada', mood: 'wow' },
    { say: 'अपने शरीर का ध्यान रखना! टाटा!', cap: 'Apne *shareer* ka dhyan rakhna! Tata!', gap: 1 },
  ],
};
