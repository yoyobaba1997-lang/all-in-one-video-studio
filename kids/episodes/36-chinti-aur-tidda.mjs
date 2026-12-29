import { icon, pop } from '../lib/kit.mjs';
const flakes = [[180, 430], [420, 400], [690, 440], [900, 400], [300, 560], [820, 570]].map(([x, y], i) => pop('snowflake', x, y, 110, { at: 0.3 + i * 0.25 }));
export default {
  title: 'Chinti aur Tidda', bpm: 102,
  youtubeTitle: 'Chinti aur Tidda ki Kahani | Ant and Grasshopper | Moral Story for Kids in Hindi',
  theme: { frame: '#f9c74f', accent: '#bc3908' },
  beats: [
    { say: 'गर्मी के दिन थे। एक थी चिंटी रानी, और एक था टिड्डा, गाने का शौकीन!', cap: 'Garmi ke din the. Ek thi *Chinti* *Rani,* aur ek tha *Tidda,* gaane ka shaukeen!', els: [icon('sun', 860, 440, 240, { dur: 1.2 }), icon('ant', 290, 860, 340, { id: 'c', flip: true, w: 0.3, dur: 1.8 }), icon('cricket', 780, 850, 400, { id: 't', w: 0.6, dur: 1.8 })] },
    { say: 'चिंटी दाना उठाती, घर ले जाती। एक दाना, दो दाना, तीन दाना!', cap: 'Chinti *daana* uthati, ghar le jaati. Ek daana, do daana, *teen* daana!', els: [pop('bread', 170, 560, 150, { w: 0.5, id: 'f' }), pop('ear-of-corn', 330, 540, 160, { w: 0.68, id: 'f' }), pop('grapes', 490, 560, 150, { w: 0.86, id: 'f' })], act: [{ id: 'c', do: 'jump', dur: 3, n: 5, h: 22 }] },
    { say: 'ला ला ला! चिंटी, काम छोड़ो! आओ, नाचो गाओ!', cap: 'Tidda: *La la la!* Chinti, kaam chhodo! Aao, naacho gaao!', voice: 'bhaiya', mood: 'wow', act: [{ id: 't', do: 'jump', dur: 2.6, n: 5, h: 50 }] },
    { say: 'नहीं भैया! सर्दी आएगी, तब खाना नहीं मिलेगा। तुम भी जमा कर लो!', cap: 'Chinti: Nahi bhaiya! *Sardi* aayegi, tab khana nahi milega. Tum bhi *jama* kar lo!', voice: 'kid', act: [{ id: 'c', do: 'shake', dur: 0.8 }] },
    { say: 'अरे, सर्दी तो बहुत दूर है! ला ला ला!', cap: 'Tidda: Arre, sardi to bahut *door* hai! La la la!', voice: 'bhaiya', act: [{ id: 't', do: 'jump', dur: 2, n: 4, h: 50 }] },
    { clear: true, say: 'और फिर, आ गई सर्दी! ब्रर्र्र! चारों तरफ़ बर्फ़ ही बर्फ़!', cap: 'Aur phir, aa gayi *sardi!* Brrr! Chaaron taraf *barf* hi barf!', mood: 'wow', els: [...flakes, icon('snowman', 540, 860, 420, { w: 0.4, dur: 1.8 })] },
    { clear: true, say: 'टिड्डा काँप रहा था। पेट भी खाली, घर भी खाली!', cap: 'Tidda *kaanp* raha tha. Pet bhi khaali, ghar bhi khaali!', els: [pop('cricket', 780, 850, 400, { id: 't' }), ...flakes], act: [{ id: 't', do: 'shake', at: 0.6, dur: 2.4 }] },
    { say: 'वो गया चिंटी के घर। खट खट खट! चिंटी बहन, मुझे बहुत भूख लगी है!', cap: 'Khat khat! *Chinti* behen, mujhe bahut *bhookh* lagi hai!', voice: 'bhaiya', els: [pop('hut', 270, 820, 420, { id: 'h' })], act: [{ id: 't', do: 'move', x: 760, y: 900, dur: 1 }] },
    { say: 'बताओ बच्चों, चिंटी क्या करेगी?', cap: 'Batao bachchon, *Chinti* kya karegi?', think: 3, mood: 'think', gap: 0.1 },
    { clear: true, say: 'आओ भैया, अंदर आओ! मिलकर खाते हैं!', cap: 'Chinti: Aao bhaiya, andar aao! *Milkar* khate hain!', voice: 'kid', sfx: 'ding', els: [pop('ant', 270, 880, 330, { id: 'c', flip: true }), pop('cricket', 810, 870, 380, { id: 't', at: 0.2 }), pop('bread', 390, 560, 170, { at: 0.7 }), pop('ear-of-corn', 540, 540, 180, { at: 0.9 }), pop('grapes', 690, 560, 170, { at: 1.1 })] },
    { say: 'थैंक यू बहन! अब मैं पहले काम करूँगा, फिर गाना गाऊँगा!', cap: 'Tidda: Thank you! Ab main *pehle kaam* karunga, *phir gaana* gaunga!', voice: 'bhaiya', confetti: true, sfx: 'tada', act: [{ id: '*', do: 'jump', dur: 2, n: 4, h: 35 }] },
    { say: 'तो सीखा क्या? पहले काम, फिर आराम! टाटा!', cap: 'To seekha kya? *Pehle kaam,* phir *aaraam!* Tata!', gap: 1, mood: 'wow' },
  ],
};
