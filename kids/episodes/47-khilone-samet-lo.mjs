import { pop, icon } from '../lib/kit.mjs';
const T = [['teddy-bear', 200, 480, 'टेडी', 'Teddy'], ['soccer-ball', 560, 460, 'गेंद', 'Gend'], ['racing-car', 860, 560, 'गाड़ी', 'Gaadi'], ['drum', 230, 800, 'ढोल', 'Dhol'], ['yo-yo', 860, 860, 'यो यो', 'Yo-yo']];
export default {
  title: 'Khilone Samet Lo', bpm: 118,
  youtubeTitle: 'Khilone Samet Lo! | Clean Up Time for Kids in Hindi | Good Habits | Ginti 1 se 5 #shorts',
  theme: { frame: '#4cc9f0', accent: '#f72585' },
  beats: [
    { say: 'अरे बाप रे! कमरे में तो खिलौने ही खिलौने! कोई फिसल गया तो?', cap: 'Arre baap re! Kamre mein *khilone* hi khilone! Koi *phisal* gaya to?', mood: 'wow', els: T.map(([n, x, y], i) => pop(n, x, y, 240, { id: 't' + i, at: 0.4 + i * 0.3, z: 4 })) },
    { say: 'हम सब फ़र्श पर पड़े हैं। हमें घर जाना है!', cap: 'Khilone: Hum sab *farsh* par pade hain. Hamein *ghar* jaana hai!', voice: 'kid', act: T.map((_, i) => ({ id: 't' + i, do: 'shake', at: 0.4, dur: 1.6 })) },
    { say: 'खिलौनों का घर है, ये टोकरी! चलो, गिनते गिनते समेटते हैं!', cap: 'Khilonon ka ghar hai, ye *tokri!* Chalo, *gin gin* kar sametate hain!', els: [pop('basket', 540, 1010, 430, { id: 'b', w: 0.4, z: 5 })], act: [{ id: 'b', do: 'jump', w: 0.75, dur: 1 }] },
    ...T.map(([, , , s, c], i) => ({ say: `${['एक', 'दो', 'तीन', 'चार', 'पाँच'][i]}! ${s} टोकरी में! ${['धप्प!', 'टप्पा!', 'ज़ूम!', 'ढम!', 'घर्र!'][i]}`, cap: `*${i + 1}!* ${c} tokri mein! ${['Dhapp!', 'Tappa!', 'Zoom!', 'Dham!', 'Gharr!'][i]}`, mood: 'wow', gap: 0.7, els: [{ t: 'text', v: String(i + 1), x: 540, y: 680, size: 230, color: '#f72585', at: 0.1, hold: 1.7 }], act: [{ id: 't' + i, do: 'move', x: 540, y: 760, at: 0.5, dur: 0.6 }, { id: 't' + i, do: 'move', x: 540, y: 1000, at: 1.1, dur: 0.4, sfx: 'pop' }, { id: 't' + i, do: 'hide', at: 1.5 }, { id: 'b', do: 'jump', at: 1.5, dur: 0.6, h: 25 }] })),
    { say: 'वाह! कमरा हो गया साफ़! पूरे पाँच खिलौने, अपने घर में!', cap: 'Waah! Kamra ho gaya *saaf!* Poore *5* khilone, apne ghar mein!', confetti: true, sfx: 'tada', mood: 'wow', els: [pop('sparkles', 230, 560, 220, { at: 0.4 }), pop('sparkles', 850, 520, 240, { at: 0.7 })] },
    { say: 'अब कल खेलना हो, तो टेडी कहाँ मिलेगा?', cap: 'Ab kal khelna ho, to *teddy* kahan milega?', think: 2, mood: 'think', gap: 0.1 },
    { say: 'टोकरी में! सही जवाब! ढूँढना नहीं पड़ेगा!', cap: '*Tokri* mein! Sahi jawab! Dhoondhna nahi padega!', sfx: 'ding', act: [{ id: 'b', do: 'jump', dur: 1.2 }] },
    { say: 'खेलो, खेलो, फिर समेट लो! आज से पक्का? टाटा!', cap: 'Khelo, khelo, phir *samet lo!* Aaj se *pakka?* Tata!', gap: 1, mood: 'wow' },
  ],
};
