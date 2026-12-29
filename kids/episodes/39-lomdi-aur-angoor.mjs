import { icon, pop } from '../lib/kit.mjs';
export default {
  title: 'Lomdi aur Angoor', bpm: 100,
  youtubeTitle: 'Angoor Khatte Hain! | Lomdi aur Angoor | Fox and Grapes | Kids Story in Hindi',
  theme: { frame: '#9b5de5', accent: '#e85d04' },
  beats: [
    { say: 'एक लोमड़ी थी, नाम था लाली। लाली को लगी थी, बहुत ज़ोर की भूख!', cap: 'Ek *lomdi* thi, naam tha *Laali.* Laali ko lagi thi, bahut zor ki *bhookh!*', els: [icon('fox', 400, 900, 420, { id: 'L', dur: 2.4 })] },
    { say: 'तभी उसे दिखे, ऊपर लटकते, मीठे मीठे अंगूर!', cap: 'Tabhi use dikhe, upar latakte, meethe meethe *angoor!*', mood: 'wow', els: [icon('grapes', 790, 470, 300, { id: 'G', w: 0.4, dur: 1.6 })] },
    { say: 'आहा! मुँह में पानी आ गया! मैं इन्हें खाऊँगी!', cap: 'Laali: Aaha! Munh mein *paani* aa gaya! Main inhe khaungi!', voice: 'kid', act: [{ id: 'L', do: 'pulse', at: 0.6 }] },
    { say: 'लाली कूदी, एक! हाथ नहीं आए!', cap: 'Laali koodi, *ek!* Haath *nahi* aaye!', gap: 0.5, act: [{ id: 'L', do: 'move', x: 640, y: 720, at: 0.7, dur: 0.4, sfx: 'boing' }, { id: 'L', do: 'move', x: 520, y: 920, at: 1.3, dur: 0.4 }] },
    { say: 'फिर कूदी, दो! और ऊँचा! फिर भी नहीं आए!', cap: 'Phir koodi, *do!* Aur ooncha! Phir bhi *nahi* aaye!', gap: 0.5, act: [{ id: 'L', do: 'move', x: 660, y: 690, at: 0.7, dur: 0.4, sfx: 'boing' }, { id: 'L', do: 'move', x: 500, y: 920, at: 1.4, dur: 0.4 }] },
    { say: 'फिर कूदी, तीन! और धम्म! गिर गई!', cap: 'Phir koodi, *teen!* Aur *dhamm!* Gir gayi!', mood: 'wow', gap: 0.6, act: [{ id: 'L', do: 'move', x: 680, y: 680, at: 0.6, dur: 0.4, sfx: 'boing' }, { id: 'L', do: 'move', x: 360, y: 980, at: 1.3, dur: 0.4 }, { id: 'L', do: 'spin', at: 1.3, dur: 0.5 }] },
    { say: 'हुँह! मुझे नहीं चाहिए! ये अंगूर तो खट्टे हैं!', cap: 'Laali: Hunh! Mujhe nahi chahiye! Ye angoor to *khatte* hain!', voice: 'kid', act: [{ id: 'L', do: 'shake', dur: 1.6 }] },
    { say: 'बच्चों, लाली ने अंगूर चखे ही नहीं! तो उसे कैसे पता, खट्टे हैं?', cap: 'Laali ne angoor *chakhe* hi nahi! To use *kaise* pata, khatte hain?', think: 3, mood: 'think', gap: 0.1 },
    { say: 'वो बस हार मान गई थी! तभी आया एक तोता।', cap: 'Wo bas *haar* maan gayi thi! Tabhi aaya ek *tota.*', els: [pop('parrot', 820, 860, 280, { id: 'P', w: 0.6 })] },
    { say: 'लाली दीदी! हार मत मानो! मदद माँग लो ना!', cap: 'Tota: Laali didi! Haar mat maano! *Madad* maang lo na!', voice: 'kid', act: [{ id: 'P', do: 'jump', dur: 1.4, h: 40 }] },
    { say: 'तोते ने अंगूर नीचे गिराए, और दोनों ने मिलकर खाए। अरे वाह, मीठे!', cap: 'Tote ne angoor *neeche* giraye, dono ne *milkar* khaye. Arre waah, *meethe!*', confetti: true, sfx: 'tada', mood: 'wow', act: [{ id: 'P', do: 'move', x: 830, y: 620, dur: 0.6 }, { id: 'G', do: 'move', x: 610, y: 1080, w: 0.25, dur: 0.6, sfx: 'pop' }, { id: 'P', do: 'move', x: 830, y: 880, w: 0.45, dur: 0.6 }, { id: 'L', do: 'jump', w: 0.65, dur: 1.4, h: 35 }] },
    { say: 'तो सीखा क्या? बहाना मत बनाओ। मदद माँगो, और फिर कोशिश करो!', cap: 'Seekha kya? *Bahana* mat banao. Madad maango, aur phir *koshish* karo!', sfx: 'ding' },
    { say: 'आज तुम किस काम में फिर से कोशिश करोगे? टाटा!', cap: 'Aaj tum kis kaam mein *phir se* koshish karoge? Tata!', gap: 1 },
  ],
};
