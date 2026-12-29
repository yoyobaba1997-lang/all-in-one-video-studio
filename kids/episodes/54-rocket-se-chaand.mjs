import { icon, pop } from '../lib/kit.mjs';
const stars = [[180, 430], [420, 380], [900, 420], [160, 900], [920, 980]].map(([x, y], i) => pop('star', x, y, 75, { at: 0.1 + i * 0.12, z: -1 }));
export default {
  title: 'Rocket se Chaand Par', bpm: 116,
  youtubeTitle: 'Rocket se Chaand Par! | Space Trip for Kids in Hindi | Ulti Ginti 10 se 1 | Moon, Planets #shorts',
  theme: { bg: '#f1efff', dots: '#d8d3f5', frame: '#3a0ca3', accent: '#f72585' },
  beats: [
    { say: 'हेलमेट पहनो, सीट बेल्ट बाँधो! आज हम जा रहे हैं, चाँद पर!', cap: '*Helmet* pehno, seat belt baandho! Aaj hum jaa rahe hain, *chaand* par!', mood: 'wow', els: [icon('astronaut', 540, 720, 580, { id: 'a', dur: 2.4 })], act: [{ id: 'a', do: 'jump', at: 3, dur: 1.4, h: 40 }] },
    { clear: true, say: 'ये है हमारा रॉकेट! मेरे साथ उल्टी गिनती गिनो!', cap: 'Ye hai hamara *rocket!* Mere saath *ulti ginti* gino!', els: [icon('rocket', 540, 800, 560, { id: 'R', dur: 2.2, rot: -0.78 })] },
    { say: 'दस, नौ, आठ, सात, छह, पाँच, चार, तीन, दो, एक!', cap: '*10 9 8 7 6 5 4 3 2 1!*', capSize: 76, mood: 'wow', gap: 0.1, act: [{ id: 'R', do: 'shake', w: 0.6, dur: 2 }] },
    { say: 'ज़ूऊऊम! उड़ गया रॉकेट!', cap: '*Zoooom!* Udd gaya rocket!', mood: 'wow', gap: 0.6, act: [{ id: 'R', do: 'move', y: -400, at: 0.2, dur: 1.5, sfx: 'wipe' }] },
    { clear: true, say: 'खिड़की से देखो! नीचे हमारी धरती! नीली नीली, गोल गोल!', cap: 'Khidki se dekho! Neeche hamari *dharti!* Neeli neeli, gol gol!', els: [...stars, icon('globe-showing-asia-australia', 540, 730, 540, { id: 'e', dur: 2.2 })], act: [{ id: 'e', do: 'pulse', at: 2.8 }] },
    { clear: true, say: 'ये है शनि ग्रह! इसने तो छल्ला पहना है! अँगूठी जैसा!', cap: 'Ye hai *Shani* grah! Isne to *chhalla* pehna hai! Angoothi jaisa!', els: [...stars, icon('ringed-planet', 540, 730, 580, { id: 's', dur: 2.2 })], act: [{ id: 's', do: 'shake', at: 2.8, dur: 1.2 }] },
    { clear: true, say: 'सर्र्र! ये गया धूमकेतु! पूँछ वाला तारा!', cap: 'Sarrr! Ye gaya *dhoomketu!* *Poonchh* wala taara!', mood: 'wow', gap: 0.5, els: [...stars, pop('comet', 900, 500, 400, { id: 'c' })], act: [{ id: 'c', do: 'move', x: 250, y: 1000, at: 0.6, dur: 1.8, sfx: 'wipe' }] },
    { clear: true, say: 'और ये आ गया, चाँद! धीरे से उतरो। धप्प!', cap: 'Aur ye aa gaya, *Chaand!* Dheere se utro. *Dhapp!*', gap: 0.6, els: [...stars, icon('full-moon-face', 540, 860, 620, { id: 'm', dur: 2 }), pop('rocket', 800, 400, 210, { id: 'r', at: 1.6, rot: -0.78, z: 4 })], act: [{ id: 'r', do: 'move', x: 720, y: 560, w: 0.7, dur: 1, sfx: 'boing' }] },
    { say: 'चाँद पर सब हल्के हो जाते हैं! चलो, ऊँचा ऊँचा कूदो! बोइंग, बोइंग!', cap: 'Chaand par sab *halke* ho jaate hain! Chalo, *ooncha* koodo! Boing boing!', mood: 'wow', gap: 0.8, els: [pop('astronaut', 380, 510, 240, { id: 'a', z: 5 })], act: [{ id: 'a', do: 'jump', w: 0.4, dur: 3.6, n: 3, h: 130, sfx: 'boing' }] },
    { say: 'बताओ, छल्ले वाला ग्रह कौन सा था?', cap: 'Batao, *chhalle* wala grah kaun sa tha?', think: 3, mood: 'think', gap: 0.1 },
    { say: 'शनि! शाबाश छोटे अंतरिक्ष यात्री!', cap: '*Shani!* Shabash chhote *antariksh yaatri!*', confetti: true, sfx: 'tada', mood: 'wow', act: [{ id: 'a', do: 'jump', dur: 1.6, h: 90 }] },
    { say: 'आज रात चाँद को टाटा करना! टाटा!', cap: 'Aaj raat *chaand* ko tata karna! Tata!', gap: 1 },
  ],
};
