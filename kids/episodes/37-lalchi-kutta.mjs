import { icon, pop, sk } from '../lib/kit.mjs';
export default {
  title: 'Laalchi Kutta', bpm: 96,
  youtubeTitle: 'Laalchi Kutta ki Kahani | The Greedy Dog | Moral Story for Kids in Hindi',
  theme: { frame: '#48bfe3', accent: '#7f4f24' },
  sketches: {
    pul: [{ d: 'M10 250L590 250L590 285L10 285Z', fill: '#bc8a5f' }, { d: 'M100 250L100 285M200 250L200 285M300 250L300 285M400 250L400 285M500 250L500 285', c: '#7f5539', w: 7 }],
    paani: [{ d: 'M10 330C60 310 100 350 150 330C200 310 240 350 290 330C340 310 380 350 430 330C480 310 530 350 590 330L590 560L10 560Z', fill: '#90e0ef' }],
    lehar: [{ d: 'M60 400C100 385 130 415 170 400M250 440C290 425 320 455 360 440M420 400C460 385 490 415 530 400M130 500C170 485 200 515 240 500M380 510C420 495 450 525 490 510', c: '#0096c7', w: 9 }],
  },
  beats: [
    { say: 'एक था कुत्ता, नाम था मोती। मोती को मिली, एक बड़ी सी हड्डी!', cap: 'Ek tha kutta, naam tha *Moti.* Moti ko mili, ek badi si *haddi!*', els: [icon('dog', 620, 800, 480, { dur: 2.2, id: 'd' }), icon('bone', 280, 860, 260, { w: 0.6, dur: 1, id: 'b' })] },
    { say: 'अहा! हड्डी! मज़ा आएगा! मैं इसे घर ले जाऊँगा।', cap: 'Moti: Aha! *Haddi!* Mazaa aayega! Main ise *ghar* le jaunga.', voice: 'kid', act: [{ id: 'd', do: 'jump', dur: 1.8, n: 4, h: 45 }] },
    { clear: true, say: 'रास्ते में आई एक नदी। मोती पुल पर चढ़ा। टप टप टप!', cap: 'Raste mein aayi ek *nadi.* Moti *pul* par chadha. Tap tap tap!', els: [sk('paani', 540, 760, 980, { dur: 1.4 }), sk('pul', 540, 760, 980, { dur: 1.2, at: 0.8 }), sk('lehar', 540, 760, 980, { dur: 1, at: 1.6 }), pop('dog', 900, 540, 300, { id: 'd', w: 0.45 }), pop('bone', 740, 525, 130, { id: 'b', w: 0.45, z: 3 })], act: [{ id: 'd', do: 'move', x: 600, w: 0.7, dur: 1.4 }, { id: 'b', do: 'move', x: 440, w: 0.7, dur: 1.4 }] },
    { say: 'उसने नीचे पानी में देखा। अरे! वहाँ एक और कुत्ता! उसके पास भी हड्डी!', cap: 'Neeche paani mein dekha. Arre! Wahan *ek aur* kutta! Uske paas bhi *haddi!*', mood: 'wow', els: [pop('dog', 600, 990, 290, { id: 'd2', rot: Math.PI, flip: true, w: 0.45, z: 1, idle: false }), pop('bone', 440, 1005, 125, { id: 'b2', rot: Math.PI, flip: true, w: 0.45, z: 2, idle: false })] },
    { say: 'बच्चों, वो दूसरा कुत्ता कौन था?', cap: 'Bachchon, wo *doosra* kutta *kaun* tha?', think: 3, mood: 'think', gap: 0.1 },
    { say: 'वो तो मोती की अपनी परछाईं थी! पर मोती को पता नहीं चला।', cap: 'Wo to Moti ki apni *parchhai* thi! Par Moti ko pata nahi chala.', sfx: 'ding' },
    { say: 'मुझे वो वाली हड्डी भी चाहिए! दोनों मेरी! भौं भौं!', cap: 'Moti: Mujhe *wo wali* bhi chahiye! *Dono* meri! Bhau bhau!', voice: 'kid', gap: 0.2, act: [{ id: 'd', do: 'shake', dur: 2 }] },
    { say: 'भौंकने के लिए मुँह खुला, और छपाक! हड्डी पानी में गिर गई!', cap: 'Munh khula, aur *chhapaak!* Haddi paani mein *gir* gayi!', mood: 'wow', gap: 0.7, act: [{ id: 'b', do: 'move', x: 420, y: 1010, w: 0.4, dur: 0.7 }, { id: 'b2', do: 'hide', w: 0.52, sfx: 'splash' }, { id: 'b', do: 'hide', w: 0.75 }] },
    { say: 'ओह हो! अब तो मेरे पास एक भी नहीं बची!', cap: 'Moti: Oh ho! Ab to mere paas *ek bhi nahi* bachi!', voice: 'kid', act: [{ id: 'd', do: 'shake', dur: 1.2 }] },
    { clear: true, say: 'तो सीखा क्या? लालच मत करो! जो अपने पास है, उसमें खुश रहो!', cap: 'Seekha kya? *Laalach* mat karo! Jo apne paas hai, usme *khush* raho!', confetti: true, sfx: 'tada', mood: 'wow', els: [pop('dog-face', 540, 720, 520, { id: 'f' })], act: [{ id: 'f', do: 'jump', at: 0.8, dur: 1.6, h: 40 }] },
    { say: 'तुम्हारे पास कौन सी चीज़ है, जिससे तुम खुश हो? टाटा!', cap: 'Tumhare paas kaun si cheez hai, jisse tum *khush* ho? Tata!', gap: 1 },
  ],
};
