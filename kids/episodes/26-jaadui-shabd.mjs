const Q = [
  ['cookie', 'तुम्हें मम्मी से बिस्किट चाहिए। क्या बोलोगे?', 'Tumhe Mummy se *biscuit* chahiye. Kya bologe?', 'Please', 'प्लीज़! मम्मी, प्लीज़ बिस्किट दो ना!', '*Please!* Mummy, please biscuit do na!', '#f72585'],
  ['wrapped-gift', 'दादी ने तुम्हें तोहफ़ा दिया। क्या बोलोगे?', 'Dadi ne tumhe *tohfa* diya. Kya bologe?', 'Thank You', 'थैंक यू! थैंक यू दादी!', '*Thank you!* Thank you Dadi!', '#4361ee'],
  ['face-with-head-bandage', 'गलती से दोस्त को धक्का लग गया। क्या बोलोगे?', 'Galti se dost ko *dhakka* lag gaya. Kya bologe?', 'Sorry', 'सॉरी! सॉरी दोस्त, चोट तो नहीं लगी?', '*Sorry!* Sorry dost, chot to nahi lagi?', '#fb5607'],
  ['speech-balloon', 'दो बड़े बात कर रहे हैं, तुम्हें कुछ कहना है। क्या बोलोगे?', 'Do bade baat kar rahe hain, tumhe kuchh *kehna* hai. Kya bologe?', 'Excuse Me', 'एक्सक्यूज़ मी! क्या मैं कुछ बोलूँ?', '*Excuse me!* Kya main kuchh bolun?', '#2a9d8f'],
  ['folded-hands', 'घर पर मेहमान आए। क्या बोलोगे?', 'Ghar par *mehmaan* aaye. Kya bologe?', 'Namaste', 'नमस्ते! आइए, बैठिए!', '*Namaste!* Aaiye, baithiye!', '#e85d04'],
];
export default {
  title: 'Jaadui Shabd', bpm: 108,
  youtubeTitle: 'Jaadui Shabd | Please, Sorry, Thank You | Good Manners for Kids in Hindi #shorts',
  theme: { frame: '#c77dff', accent: '#7b2cbf' },
  beats: [
    { say: 'आबरा का डाबरा! पिंकू के पास हैं, पाँच जादुई शब्द!', cap: 'Abra ka dabra! Pinku ke paas hain, *5* *jaadui* shabd!', mood: 'wow', els: [{ t: 'icon', n: 'magic-wand', id: 'w', y: 720, s: 580 }], act: [{ id: 'w', do: 'shake', at: 2, dur: 1.4, sfx: 'ding' }] },
    ...Q.flatMap(([n, q, qc, w, a, ac, col]) => [
      { clear: true, say: q, cap: qc, gap: 0.1, think: 2, mood: 'think', els: [{ t: 'icon', n, id: 'q', y: 640, s: 500, dur: 2 }] },
      { say: a, cap: ac, voice: 'kid', mood: 'wow', gap: 0.5, sfx: 'ding', els: [{ t: 'text', v: w, y: 1070, size: 160, color: col, dur: 0.6 }, { t: 'icon', n: 'sparkles', x: 890, y: 460, s: 200, anim: 'pop', at: 0.5 }], act: [{ id: 'q', do: 'jump', at: 0.5, dur: 1.2, h: 45 }] },
    ]),
    { clear: true, say: 'इन शब्दों का जादू क्या है? सब खुश हो जाते हैं!', cap: 'In shabdon ka jaadu kya hai? Sab *khush* ho jaate hain!', confetti: true, sfx: 'tada', mood: 'wow', els: [{ t: 'icon', n: 'smiling-face-with-hearts', id: 's', y: 720, s: 520, anim: 'pop' }], act: [{ id: 's', do: 'jump', at: 0.8, dur: 1.4, h: 50 }] },
    { say: 'आज तुम कौन सा जादुई शब्द बोलोगे? टाटा!', cap: 'Aaj tum kaun sa *jaadui* shabd bologe? Tata!', gap: 1 },
  ],
};
