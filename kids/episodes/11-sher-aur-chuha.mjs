const net = []; for (let i = 0; i < 7; i++) net.push(`M${60 + i * 80} 80L${60 + i * 80} 560`, `M60 ${80 + i * 80}L540 ${80 + i * 80}`);
export default {
  title: 'Sher aur Chuha', bpm: 92,
  youtubeTitle: 'Sher aur Chuha ki Kahani | Lion and Mouse | Moral Story for Kids in Hindi',
  theme: { frame: '#e09f3e', accent: '#9e2a2b' },
  sketches: { net: [{ d: net.join(''), c: '#7f5539', w: 11 }], bits: [{ d: 'M80 480L160 520M220 500L280 540M330 490L400 530M450 500L520 470', c: '#7f5539', w: 11 }] },
  beats: [
    { say: 'एक घना जंगल था। वहाँ रहता था, एक बड़ा सा शेर।', cap: 'Ek ghana *jungle* tha. Wahan rehta tha ek bada sa *sher.*', els: [{ t: 'icon', n: 'deciduous-tree', x: 200, y: 520, s: 300, dur: 1.4 }, { t: 'icon', n: 'evergreen-tree', x: 890, y: 500, s: 300, at: 1.2, dur: 1.4 }, { t: 'icon', n: 'lion', id: 'L', x: 540, y: 880, s: 560, at: 2.6, dur: 2.4 }] },
    { say: 'एक दिन शेर सो रहा था। खर्र... खर्र...', cap: 'Ek din sher *so* raha tha. Kharrr... kharrr...', gap: 0.5, els: [{ t: 'text', v: 'Zzz', x: 830, y: 720, size: 130, color: '#118ab2', at: 1.6, hold: 2.4 }] },
    { say: 'तभी आया एक नन्हा सा चूहा। फुदक फुदक, शेर के ऊपर चढ़ गया!', cap: 'Tabhi aaya ek nanha sa *chuha.* Phudak phudak, sher ke *upar* chadh gaya!', mood: 'wow', els: [{ t: 'icon', n: 'mouse', id: 'M', x: 190, y: 1130, s: 230, dur: 1.4 }], act: [{ id: 'M', do: 'move', x: 540, y: 560, at: 2.6, dur: 1.4, sfx: 'boing' }, { id: 'M', do: 'jump', at: 4, dur: 1.2, h: 45, n: 3 }] },
    { say: 'शेर जाग गया! गुर्रर्र! किसने मेरी नींद तोड़ी?', cap: 'Sher jaag gaya! *Gurrrr!* Kisne meri neend todi?', voice: 'bhaiya', mood: 'wow', act: [{ id: 'L', do: 'shake', dur: 1.3, sfx: 'boing' }, { id: 'M', do: 'move', x: 230, y: 1130, at: 0.5, dur: 0.5 }] },
    { say: 'माफ़ कर दो शेर राजा! मुझे जाने दो। एक दिन मैं आपकी मदद करूँगा!', cap: '*Maaf* kar do Sher Raja! Mujhe jaane do. Ek din main aapki *madad* karunga!', voice: 'kid', act: [{ id: 'M', do: 'shake', dur: 1.4 }] },
    { say: 'हा हा हा! इतना छोटा चूहा, मेरी मदद? अच्छा जाओ, छोड़ दिया!', cap: 'Ha ha ha! Itna *chhota* chuha, meri madad? Achha jao, chhod diya!', voice: 'bhaiya', gap: 0.6, act: [{ id: 'L', do: 'jump', dur: 1.2, h: 30, n: 3 }, { id: 'M', do: 'move', x: -200, y: 1130, w: 0.7, dur: 1 }] },
    { clear: true, say: 'कुछ दिन बाद, शेर एक जाल में फँस गया! बेचारा शेर!', cap: 'Kuchh din baad, sher ek *jaal* mein phans gaya! Bechara sher!', els: [{ t: 'icon', n: 'lion', id: 'L2', x: 540, y: 800, s: 560, anim: 'pop' }, { t: 'sketch', n: 'net', id: 'N', x: 540, y: 790, s: 720, at: 1.2, dur: 2.2, idle: false }], act: [{ id: 'L2', do: 'shake', at: 3.4, dur: 1.4 }] },
    { say: 'बचाओ! बचाओ! कोई है?', cap: '*Bachao! Bachao!* Koi hai?', voice: 'bhaiya', act: [{ id: 'L2', do: 'shake', dur: 1.4 }] },
    { say: 'चूहे ने आवाज़ सुनी। दौड़ा दौड़ा आया!', cap: 'Chuhe ne awaaz suni. *Dauda* dauda aaya!', els: [{ t: 'icon', n: 'mouse', id: 'M2', x: -180, y: 1130, s: 230, anim: 'pop', sfx: 'wipe' }], act: [{ id: 'M2', do: 'move', x: 250, y: 1120, at: 1.2, dur: 1.2 }] },
    { say: 'कुट कुट कुट! अपने नन्हे दाँतों से, जाल काट दिया!', cap: '*Kut kut kut!* Apne nanhe daanton se, jaal *kaat* diya!', mood: 'wow', gap: 0.6, act: [{ id: 'M2', do: 'jump', dur: 2.2, n: 6, h: 25 }, { id: 'N', do: 'shake', dur: 2 }, { id: 'N', do: 'hide', w: 0.75, sfx: 'tada' }], els: [{ t: 'sketch', n: 'bits', x: 540, y: 900, s: 700, w: 0.78, anim: 'pop', idle: false, z: -1 }] },
    { say: 'थैंक यू छोटे दोस्त! तुम छोटे हो, पर तुम्हारा दिल बहुत बड़ा है!', cap: 'Thank you chhote *dost!* Tum chhote ho, par tumhara *dil* bahut bada hai!', voice: 'bhaiya', els: [{ t: 'icon', n: 'heart-suit', x: 540, y: 420, s: 220, anim: 'pop', w: 0.65 }], act: [{ id: 'L2', do: 'jump', at: 0.4, dur: 1.2, h: 35 }] },
    { clear: true, say: 'तो बच्चों, हमने क्या सीखा?', cap: 'To bachchon, humne kya *seekha?*', think: 2, mood: 'think', gap: 0.1, els: [{ t: 'icon', n: 'lion', x: 370, y: 720, s: 420, anim: 'pop' }, { t: 'icon', n: 'mouse', id: 'M3', x: 760, y: 820, s: 250, anim: 'pop', at: 0.3 }] },
    { say: 'कोई भी छोटा नहीं होता। और मदद करने वाला ही, सच्चा दोस्त होता है!', cap: 'Koi bhi *chhota* nahi hota. *Madad* karne wala hi *sachcha* *dost* hota hai!', confetti: true, sfx: 'tada', mood: 'wow' },
    { say: 'कल फिर मिलेंगे, नई कहानी के साथ। टाटा!', cap: 'Phir milenge, *nayi* *kahani* ke saath. Tata!', gap: 1 },
  ],
};
