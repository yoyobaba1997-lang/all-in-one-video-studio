import { icon, pop, riddle } from '../lib/kit.mjs';
const F = [
  ['watermelon', 'Tarbooz', 'बाहर से हरा, अंदर से लाल! काले काले बीज मेरे कमाल!', 'Bahar se *hara,* andar se *laal!* Kaale kaale beej mere kamaal!', 'तरबूज़! वॉटरमेलन!', '*Tarbooz!* Watermelon!'],
  ['banana', 'Kela', 'पीला कोट मैं पहने आता, बंदर मुझको झट से खाता!', '*Peela* coat main pehne aata, *bandar* mujhko jhat se khata!', 'केला! बनाना!', '*Kela!* Banana!'],
  ['grapes', 'Angoor', 'गुच्छे में हम रहते सारे, छोटे छोटे, गोल और प्यारे!', '*Guchchhe* mein hum rehte saare, chhote chhote, gol aur pyaare!', 'अंगूर! ग्रेप्स!', '*Angoor!* Grapes!'],
  ['pineapple', 'Ananas', 'सिर पर मेरे पत्तों का ताज, काँटों वाला मैं महाराज!', 'Sir par mere patton ka *taaj,* *kaanton* wala main maharaj!', 'अनानास! पाइनएप्पल!', '*Ananas!* Pineapple!'],
  ['strawberry', 'Strawberry', 'लाल लाल हूँ दिल के जैसी, बाहर बीज, बताओ कैसी?', '*Laal* laal hoon *dil* ke jaisi, bahar beej, batao kaisi?', 'स्ट्रॉबेरी! खट्टी मीठी!', '*Strawberry!* Khatti meethi!'],
  ['tangerine', 'Santra', 'छिलका खोलो, फाँकें पाओ, नारंगी हूँ, मिलकर खाओ!', 'Chhilka kholo, *phaanken* paao, *naarangi* hoon, milkar khao!', 'संतरा! ऑरेंज!', '*Santra!* Orange!'],
];
export default {
  title: 'Main Kaun sa Phal?', bpm: 114,
  youtubeTitle: 'Main Kaun sa Phal? | Phalon ki Paheliyan | Fruit Riddles for Kids in Hindi #shorts',
  theme: { frame: '#ff595e', accent: '#1a936f' },
  beats: [
    { say: 'टोकरी में छुपे हैं छह फल! पहेली सुनो, और फल का नाम बोलो!', cap: 'Tokri mein chhupe hain *6* phal! *Paheli* suno, aur phal ka naam bolo!', mood: 'wow', els: [icon('basket', 540, 720, 580, { id: 'b', dur: 2.4 })], act: [{ id: 'b', do: 'shake', at: 3, dur: 1.2 }] },
    ...F.flatMap((f, i) => riddle(f, i, '#e36414')),
    { clear: true, say: 'सारे फल मिल गए! इनमें से तुम्हारा सबसे प्यारा फल कौन सा है?', cap: 'Saare phal mil gaye! Tumhara *sabse pyaara* phal kaun sa hai?', confetti: true, sfx: 'tada', mood: 'wow', els: F.map(([n], i) => pop(n, 230 + (i % 3) * 310, 560 + Math.floor(i / 3) * 380, 280, { at: i * 0.2 })) },
    { say: 'रोज़ एक फल खाना, और ताकतवर बन जाना! टाटा!', cap: 'Roz ek phal khana, aur *taakatvar* ban jaana! Tata!', gap: 1 },
  ],
};
