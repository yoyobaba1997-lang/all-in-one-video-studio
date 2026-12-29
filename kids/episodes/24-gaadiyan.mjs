const V = [
  ['bus', 'Bus', 'गोल गोल पहिये, स्कूल ले जाए। कौन?', 'Gol gol pahiye, *school* le jaye. Kaun?', 'बस! पों पों पों!', '*Bus!* Pon pon pon!'],
  ['locomotive', 'Train', 'पटरी पर दौड़े, लंबी लंबी। कौन?', '*Patri* par daude, lambi lambi. Kaun?', 'ट्रेन! छुक छुक छुक, कूऊऊ!', '*Train!* Chhuk chhuk chhuk, koooo!'],
  ['airplane', 'Hawai Jahaz', 'बादलों के ऊपर उड़ जाए। कौन?', '*Baadalon* ke upar udd jaye. Kaun?', 'हवाई जहाज़! ज़ूऊऊम!', '*Hawai Jahaz!* Zoooom!'],
  ['auto-rickshaw', 'Auto', 'तीन पहिये, गली गली घूमे। कौन?', '*Teen* pahiye, gali gali ghoome. Kaun?', 'ऑटो! टुक टुक टुक टुक!', '*Auto!* Tuk tuk tuk tuk!'],
  ['fire-engine', 'Fire Engine', 'लाल लाल गाड़ी, आग बुझाए। कौन?', 'Laal laal gaadi, *aag* bujhaye. Kaun?', 'फ़ायर इंजन! टन टन टन टन!', '*Fire Engine!* Tan tan tan tan!'],
  ['motor-boat', 'Boat', 'पानी के ऊपर तैर तैर जाए। कौन?', '*Paani* ke upar tair tair jaye. Kaun?', 'मोटर बोट! भुर्र भुर्र, छप छप!', '*Motor Boat!* Bhurr bhurr, chhap chhap!'],
  ['bicycle', 'Cycle', 'दो पहिये, पैडल मारो। कौन?', '*Do* pahiye, pedal maaro. Kaun?', 'साइकिल! ट्रिन ट्रिन!', '*Cycle!* Trin trin!'],
];
export default {
  title: 'Gaadi Aayi, Pon Pon!', bpm: 118,
  youtubeTitle: 'Gaadi Aayi Pon Pon! | Vehicles Names and Sounds for Kids in Hindi | Bus Train Plane #shorts',
  theme: { frame: '#ffbe0b', accent: '#3a86ff' },
  beats: [
    { say: 'हटो हटो हटो! पिंकू की गाड़ी आई! पहचानो कौन सी गाड़ी?', cap: 'Hato hato hato! Pinku ki *gaadi* aayi! Pehchano kaun si?', mood: 'wow', els: [{ t: 'icon', n: 'racing-car', id: 'r', y: 700, s: 720 }], act: [{ id: 'r', do: 'shake', at: 2, dur: 1.4 }] },
    ...V.flatMap(([n, name, q, qc, a, ac], i) => [
      { clear: true, say: q, cap: qc, gap: 0.2, mood: 'think', els: [{ t: 'icon', n, id: 'v', y: 690, s: 620, dur: 2.8 }] },
      { say: a, cap: ac, mood: 'wow', gap: 0.6, sfx: 'ding', els: [{ t: 'text', v: name, y: 1130, size: 125, color: '#fb5607' }], act: [{ id: 'v', do: i % 2 ? 'jump' : 'shake', at: 0.7, dur: 1.6, n: 5, h: 25 }] },
    ]),
    { clear: true, say: 'तुम किसमें बैठकर घूमने जाओगे?', cap: 'Tum *kisme* baithkar ghoomne jaoge?', mood: 'wow', confetti: true, sfx: 'tada', els: V.slice(0, 6).map(([n], i) => ({ t: 'icon', n, x: 230 + (i % 3) * 310, y: 560 + Math.floor(i / 3) * 380, s: 280, anim: 'pop', at: i * 0.2 })) },
    { say: 'गाड़ी में सीट बेल्ट ज़रूर लगाना! टाटा!', cap: 'Gaadi mein *seat belt* zaroor lagana! Tata!', gap: 1 },
  ],
};
