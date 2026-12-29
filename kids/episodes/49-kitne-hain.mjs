import { pop } from '../lib/kit.mjs';
const L = { 2: [[320, 720], [760, 720]], 3: [[540, 520], [290, 880], [790, 880]], 4: [[310, 540], [770, 540], [310, 920], [770, 920]], 5: [[230, 540], [540, 540], [850, 540], [380, 920], [700, 920]], 6: [[230, 560], [540, 560], [850, 560], [230, 930], [540, 930], [850, 930]] };
const H = { 2: 'दो', 3: 'तीन', 4: 'चार', 5: 'पाँच', 6: 'छह' };
const Q = [[3, 'butterfly', 'फुर्र फुर्र तितलियाँ! कितनी हैं?', 'Furr furr *titliyan!* Kitni hain?'], [2, 'owl', 'गोल गोल आँखों वाले उल्लू! कितने हैं?', 'Gol aankhon wale *ullu!* Kitne hain?'], [5, 'baby-chick', 'चूँ चूँ चूज़े! जल्दी गिनो, कितने हैं?', 'Choon choon *chooze!* Jaldi gino, kitne hain?'], [4, 'fish', 'छप छप मछलियाँ! कितनी हैं?', 'Chhap chhap *machhliyan!* Kitni hain?'], [6, 'balloon', 'उड़ते हुए गुब्बारे! बताओ, कितने हैं?', 'Udte hue *gubbare!* Batao, kitne hain?']];
const count = { 2: 'एक, दो', 3: 'एक, दो, तीन', 4: 'एक, दो, तीन, चार', 5: 'एक, दो, तीन, चार, पाँच', 6: 'एक, दो, तीन, चार, पाँच, छह' };
export default {
  title: 'Jaldi Gino, Kitne?', bpm: 116,
  youtubeTitle: 'Jaldi Gino, Kitne Hain? | Counting Quiz for Kids in Hindi | Ginti ka Khel #shorts',
  theme: { frame: '#00b4d8', accent: '#e85d04' },
  beats: [
    { say: 'आँखें खोलो, उँगली निकालो! गिनती का खेल शुरू!', cap: 'Aankhen kholo, *ungli* nikalo! *Ginti* ka khel shuru!', mood: 'wow', els: [{ t: 'text', v: '1 2 3', y: 700, size: 300, color: '#e85d04' }] },
    ...Q.flatMap(([n, ic, q, qc]) => [
      { clear: true, say: q, cap: qc, think: 3, mood: 'think', gap: 0.1, els: L[n].map(([x, y], i) => pop(ic, x, y, n > 4 ? 270 : 320, { id: 'q' + i, at: i * 0.15 })) },
      { say: `${count[n]}! पूरे ${H[n]}!`, cap: `*Poore ${n}!*`, capSize: 74, mood: 'wow', gap: 0.6, sfx: 'ding', els: [{ t: 'text', v: String(n), y: 1150, size: 200, color: '#d00000', w: 0.8, dur: 0.5 }], act: L[n].map((_, i) => ({ id: 'q' + i, do: 'pulse', w: (i / n) * 0.7, dur: 0.5, k: 0.2, sfx: 'pop' })) },
    ]),
    { clear: true, say: 'वाह गिनती मास्टर! ये मेडल तुम्हारे लिए!', cap: 'Waah *Ginti Master!* Ye medal tumhare liye!', confetti: true, sfx: 'tada', mood: 'wow', els: [pop('sports-medal', 540, 720, 560, { id: 'm' })], act: [{ id: 'm', do: 'jump', at: 0.7, dur: 1.5, h: 40 }] },
    { say: 'अब गिनो, तुम्हारे कमरे में कितनी खिड़कियाँ हैं? टाटा!', cap: 'Ab gino, tumhare kamre mein kitni *khidkiyan* hain? Tata!', gap: 1 },
  ],
};
