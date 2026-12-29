import { O, box, dot } from '../lib/letters.mjs';
const put = (n, dur = 1.8, at = 0) => ({ t: 'sketch', n, id: n, y: 740, s: 900, dur, at, idle: false });
export default {
  title: 'Shapes ka Ghar', bpm: 110,
  youtubeTitle: 'Shapes se Ghar Banao! | Gol, Chaukor, Tikon | Learn Shapes Drawing for Kids #shorts',
  theme: { frame: '#ff9f1c', accent: '#d62828' },
  sketches: {
    sq: [{ d: box(160, 290, 280, 240), fill: '#ffd6a5', w: 12 }], tri: [{ d: 'M130 290L300 110L470 290Z', fill: '#ef476f', w: 12 }], rect: [{ d: box(262, 400, 76, 130), fill: '#8338ec' }, dot(322, 468, 7, '#ffd60a')],
    win: [{ d: box(185, 330, 62, 58), fill: '#90e0ef' }, { d: box(353, 330, 62, 58), fill: '#90e0ef' }], sun: [{ d: O(510, 90, 52), fill: '#ffd60a', w: 12 }, { d: 'M510 20L510 2M440 90L422 90M460 40L447 27M560 140L573 153M460 140L447 153', c: '#ffb703', w: 11 }],
    oval: [{ d: O(80, 330, 58, 88), fill: '#52b788', w: 11 }, { d: 'M80 418L80 530', c: '#7f5539', w: 18 }], star: [{ d: 'M300 195L311 222L340 224L318 242L325 270L300 255L275 270L282 242L260 224L289 222Z', fill: '#ffd60a', w: 7 }], ground: [{ d: 'M20 535L580 535', c: '#52b788', w: 16 }],
  },
  beats: [
    { say: 'आज पिंकू बनाएगा घर! पर ईंट से नहीं, शेप्स से!', cap: 'Aaj Pinku banayega *ghar!* Par eent se nahi, *shapes* se!', mood: 'wow', els: [put('ground', 1.2, 1)] },
    { say: 'सबसे पहले चौकोर, यानी स्क्वेयर! चार बराबर कोने। ये बनी दीवार!', cap: 'Sabse pehle *chaukor,* yaani *square!* Chaar kone. Ye bani deewar!', gap: 0.5, els: [put('sq', 2.6)] },
    { say: 'अब तिकोन, यानी ट्रायंगल! एक, दो, तीन कोने। ये बनी छत!', cap: 'Ab *tikon,* yaani *triangle!* Ek, do, teen kone. Ye bani chhat!', gap: 0.5, els: [put('tri', 2.6)] },
    { say: 'लंबा वाला डिब्बा, रेक्टैंगल! ये बना दरवाज़ा। खट खट!', cap: 'Lamba wala dibba, *rectangle!* Ye bana darwaza. *Khat khat!*', gap: 0.5, els: [put('rect', 2.2)], act: [{ id: 'rect', do: 'shake', at: 3.4, dur: 0.6, sfx: 'pop' }] },
    { say: 'दो छोटे छोटे स्क्वेयर, ये बनीं खिड़कियाँ!', cap: 'Do chhote chhote *square,* ye bani *khidkiyan!*', gap: 0.4, els: [put('win', 2)] },
    { say: 'गोल गोल सर्कल, आसमान में सूरज!', cap: 'Gol gol *circle,* aasmaan mein *sooraj!*', gap: 0.4, els: [put('sun', 2)] },
    { say: 'अंडे जैसा ओवल, बन गया हरा हरा पेड़!', cap: 'Ande jaisa *oval,* ban gaya hara hara *ped!*', gap: 0.4, els: [put('oval', 2.2)] },
    { say: 'और छत पर एक चमकता स्टार! टिंग!', cap: 'Aur chhat par ek chamakta *star!* Ting!', gap: 0.4, sfx: 'ding', els: [put('star', 1.8)] },
    { say: 'बन गया हमारा घर! बताओ, तिकोन कहाँ है?', cap: 'Ban gaya hamara *ghar!* Batao, *tikon* kahan hai?', think: 2, mood: 'think', gap: 0.1 },
    { say: 'छत! सही जवाब! और गोल कहाँ है?', cap: '*Chhat!* Sahi jawab! Aur *gol* kahan hai?', think: 2, mood: 'think', gap: 0.1, act: [{ id: 'tri', do: 'jump', dur: 0.9, h: 40, sfx: 'ding' }] },
    { say: 'सूरज! शाबाश! तुम तो शेप्स के मास्टर हो!', cap: '*Sooraj!* Shabash! Tum to shapes ke *master* ho!', confetti: true, sfx: 'tada', mood: 'wow', act: [{ id: 'sun', do: 'jump', dur: 0.9, h: 40 }] },
    { say: 'अब अपने घर में ढूँढो, गोल क्या क्या है? टाटा!', cap: 'Ab apne ghar mein dhoondho, *gol* kya kya hai? Tata!', gap: 1 },
  ],
};
