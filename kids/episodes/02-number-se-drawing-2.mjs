const R = '#e63946', K = '#2b2d42';
const O = (x, y, r, ry = r) => `M${x - r} ${y}a${r} ${ry} 0 1 0 ${2 * r} 0a${r} ${ry} 0 1 0 ${-2 * r} 0Z`;
const leaf = (dx, dy, b) => `M430 130Q${430 + dx * 0.5 + b} ${130 + dy * 0.5 - 60} ${430 + dx} ${130 + dy}Q${430 + dx * 0.5 - b * 0.3} ${130 + dy * 0.5 + 25} 430 130Z`;
export default {
  title: 'Number se Drawing 2',
  youtubeTitle: 'Number se Drawing Part 2 | 6 7 8 9 10 | Easy Drawing for Kids #shorts',
  theme: { frame: '#06d6a0', accent: R },
  sketches: {
    six: [{ d: 'M390 90C270 150 185 270 185 400C185 470 240 520 300 520C365 520 412 470 412 405C412 340 360 292 300 292C240 292 190 335 186 395', c: R, w: 22 }],
    cherry: [
      { d: 'M390 90C430 160 470 240 478 330', c: '#588157', w: 13 },
      { d: O(480, 425, 92), fill: '#ff4d6d' }, { d: O(299, 406, 113), fill: '#ff4d6d', w: 6 },
      { d: 'M390 90C430 20 530 20 560 75C510 130 430 130 390 90Z', fill: '#52b788' },
      { d: O(262, 372, 20, 28), fill: '#ffffff', line: false }, { d: O(450, 398, 15, 22), fill: '#ffffff', line: false },
    ],
    seven: [{ d: 'M190 130L430 130L270 545', c: R, w: 22 }],
    palm: [
      { d: 'M90 560C150 500 400 500 470 560Z', fill: '#ffe08a' },
      { d: leaf(-250, 10, -10), fill: '#40916c' }, { d: leaf(-190, -90, -20), fill: '#52b788' }, { d: leaf(-10, -110, 40), fill: '#40916c' },
      { d: leaf(130, -50, 30), fill: '#52b788' }, { d: leaf(120, 110, 60), fill: '#40916c' }, { d: leaf(-170, 140, -40), fill: '#52b788' },
      { d: O(400, 170, 24), fill: '#9c6644' }, { d: O(450, 175, 24), fill: '#9c6644' },
    ],
    eight: [{ d: 'M300 300C215 270 190 225 190 180C190 110 240 75 300 75C360 75 410 110 410 180C410 225 385 270 300 300C200 330 160 380 160 430C160 510 220 545 300 545C380 545 440 510 440 430C440 380 400 330 300 300', c: R, w: 22 }],
    snowman: [
      { d: 'M300 300C215 270 190 225 190 180C190 110 240 75 300 75C360 75 410 110 410 180C410 225 385 270 300 300Z', fill: '#e8f7ff', w: 5 },
      { d: 'M300 300C200 330 160 380 160 430C160 510 220 545 300 545C380 545 440 510 440 430C440 380 400 330 300 300Z', fill: '#e8f7ff', w: 5 },
      { d: 'M215 95L230 5L370 5L385 95Z', fill: '#4361ee' }, { d: 'M175 82L425 82L425 106L175 106Z', fill: '#3a0ca3' },
      { d: 'M162 420L60 350M85 368L62 392M438 420L540 350M515 368L538 392', c: '#7f5539', w: 13 },
      { d: O(258, 165, 13), fill: K, line: false }, { d: O(342, 165, 13), fill: K, line: false },
      { d: 'M292 190L292 214L385 212Z', fill: '#fb8500', w: 7 }, { d: 'M255 235C280 258 320 258 345 235', w: 9 },
      { d: O(300, 380, 14), fill: '#ef476f' }, { d: O(300, 435, 14), fill: '#ffd166' }, { d: O(300, 490, 14), fill: '#06d6a0' },
    ],
    nine: [{ d: 'M412 195C412 120 360 75 300 75C235 75 188 125 188 192C188 258 235 308 300 308C362 308 412 262 412 195C412 330 385 455 300 565', c: R, w: 22 }],
    balloon: [
      { d: 'M300 75C375 75 412 125 412 195C412 262 362 308 300 308C235 308 188 258 188 192C188 125 235 75 300 75Z', fill: '#4cc9f0', w: 5 },
      { d: O(238, 145, 18, 30), fill: '#ffffff', line: false }, { d: O(272, 185, 11), fill: K, line: false }, { d: O(335, 185, 11), fill: K, line: false },
      { d: 'M268 225C285 255 322 255 340 225', w: 9 },
      { d: 'M110 330C70 330 70 390 115 390L215 390C255 390 250 335 210 335C205 290 125 285 110 330Z', fill: '#ffffff' },
      { d: 'M455 420C420 420 420 475 460 475L545 475C580 475 575 425 540 425C535 385 470 380 455 420Z', fill: '#ffffff' },
    ],
    ten: [{ d: 'M175 110L175 500', c: R, w: 22 }, { d: O(415, 340, 112), c: R, w: 22 }],
    cricket: [
      { d: 'M155 40L195 40L195 190L155 190Z', fill: '#4361ee' }, { d: 'M155 190C120 205 112 220 112 250L112 510C112 545 238 545 238 510L238 250C238 220 230 205 195 190Z', fill: '#f4c37d' },
      { d: O(415, 340, 112), fill: '#ff6b6b', w: 5 }, { d: 'M355 250C400 300 400 380 355 430M475 250C430 300 430 380 475 430', c: '#ffffff', w: 12 },
      { d: 'M300 530L540 530M330 560L500 560', c: '#52b788', w: 12 },
    ],
  },
  beats: [
    { say: 'हेलो बच्चों! पिंकू पेंसिल फिर आ गया!', cap: 'Hello bachchon! *Pinku* *Pencil* phir aa gaya!', mood: 'wow', els: [{ t: 'text', v: '6 7 8 9 10', y: 700, size: 180, color: '#118ab2' }] },
    { say: 'आज बनाएँगे छह से दस तक! पेंसिल पकड़ो, चलो शुरू!', cap: 'Aaj banayenge *6 se 10* tak! Pencil pakdo, chalo shuru!' },
    ...[
      ['six', 'cherry', 'Cherry', 'छह! ऊपर से आओ, नीचे गोल घुमाओ।', '*Chhah!* Upar se aao, neeche gol ghumao.', 'एक और गोला, एक हरी पत्ती। खट्टी मीठी, चेरी!', 'Ek aur gola, ek hari patti. Khatti meethi *Cherry!*'],
      ['seven', 'palm', 'Nariyal ka ped', 'सात! ये तो तिरछा खड़ा है।', '*Saat!* Ye to tirchha khada hai.', 'ऊपर लंबे लंबे पत्ते, नीचे रेत। ये है नारियल का पेड़!', 'Upar lambe patte, neeche ret. Ye hai *Nariyal* *ka* *ped!*'],
      ['eight', 'snowman', 'Snowman', 'आठ! एक गोला ऊपर, एक गोला नीचे।', '*Aath!* Ek gola upar, ek gola neeche.', 'टोपी पहनाओ, गाजर की नाक लगाओ। ब्रर्र! ठंडा ठंडा स्नोमैन!', 'Topi pehnao, gaajar ki naak lagao. Thanda thanda *Snowman!*'],
      ['nine', 'balloon', 'Gubbara', 'नौ! ऊपर गोल, नीचे लंबी डोरी।', '*Nau!* Upar gol, neeche lambi dori.', 'आँखें बनाओ, बादल बनाओ। उड़ गया गुब्बारा!', 'Aankhen banao, baadal banao. Udd gaya *Gubbara!*'],
      ['ten', 'cricket', 'Bat aur Ball', 'दस! एक और ज़ीरो, दोनों दोस्त।', '*Dus!* Ek aur zero, dono dost.', 'एक बन गया बैट, ज़ीरो बन गया बॉल। चौका!', 'Ek ban gaya *Bat,* zero ban gaya *Ball.* Chauka!'],
    ].flatMap(([d, pic, name, s1, c1, s2, c2]) => [
      { clear: true, say: s1, cap: c1, els: [{ t: 'sketch', n: d, id: d, z: 5, y: 720, s: 800, dur: 1.5, penColor: R, idle: false }] },
      { say: s2, cap: c2, gap: 0.5, els: [{ t: 'sketch', n: pic, id: pic, y: 720, s: 800, dur: 4.2, idle: false }, { t: 'text', v: name, y: 1165, size: 95, at: 4, color: '#06d6a0' }], act: [{ id: pic, do: 'pulse', at: 4.3, k: 0.06, sfx: 'ding' }] },
    ]),
    { clear: true, say: 'शाबाश! तुम तो बड़े कलाकार हो!', cap: 'Shabash! Tum to bade *kalakar* ho!', mood: 'wow', confetti: true, sfx: 'tada', els: [['cherry', 250, 520], ['palm', 540, 520], ['snowman', 830, 520], ['balloon', 390, 890], ['cricket', 700, 890]].flatMap(([n, x, y], i) => [n, ['six', 'seven', 'eight', 'nine', 'ten'][i]].map((k) => ({ t: 'sketch', n: k, x, y, s: 330, anim: 'pop', idle: false, at: i * 0.35 }))) },
    { say: 'अपनी ड्रॉइंग मम्मी पापा को दिखाना। टाटा!', cap: 'Apni drawing *Mummy* *Papa* ko dikhana. Tata!', mood: 'wow', gap: 1 },
  ],
};
