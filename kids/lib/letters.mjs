// "Letter se Drawing" series: 20 original drawings that each grow out of a capital letter (600x600 grid).
export const R = '#e63946', K = '#2b2d42';
export const O = (x, y, r, ry = r) => `M${x - r} ${y}a${r} ${ry} 0 1 0 ${2 * r} 0a${r} ${ry} 0 1 0 ${-2 * r} 0Z`;
export const dot = (x, y, r, f = K) => ({ d: O(x, y, r), fill: f, line: false });
export const box = (x, y, w, h) => `M${x} ${y}L${x + w} ${y}L${x + w} ${y + h}L${x} ${y + h}Z`;
const S = 'M420 150C400 70 190 70 190 190C190 300 420 290 420 410C420 530 200 540 170 450';

const L = {
  A: ['M300 90L150 520M300 90L450 520M200 370L400 370', 'Tent', [
    { d: 'M300 90L560 470L450 520Z', fill: '#ffd166' }, { d: 'M300 90L150 520L450 520Z', fill: '#fb8500', w: 6 }, { d: 'M300 378L245 520L355 520Z', fill: '#7f5539' },
    { d: 'M300 90L300 25L365 50L300 75', fill: '#06d6a0', w: 8 }, { d: 'M60 535C100 515 130 550 170 535C300 520 400 550 570 530', c: '#52b788', w: 13 }, { d: O(90, 110, 38), fill: '#ffe066' }],
    'ए! दो तिरछी लाइन, बीच में एक डंडा।', '*A!* Do tirchhi line, beech mein ek danda.', 'दरवाज़ा बनाओ, झंडी लगाओ। चलो कैंपिंग! ये है टेंट!', 'Darwaza banao, jhandi lagao. Chalo camping! Ye hai *Tent!*'],
  B: ['M300 90L300 520M300 90C510 80 510 290 300 295C550 295 550 520 300 520', 'Bee', [
    { d: 'M300 90C510 80 510 290 300 295Z', fill: '#caf0f8', w: 5 }, { d: 'M300 295C550 295 550 520 300 520Z', fill: '#caf0f8', w: 5 }, { d: 'M300 90C90 80 90 290 300 295Z', fill: '#caf0f8' }, { d: 'M300 295C50 295 50 520 300 520Z', fill: '#caf0f8' },
    { d: O(300, 320, 62, 215), fill: '#ffd60a' }, { d: 'M246 230L354 230M240 310L360 310M243 390L357 390M255 465L345 465', w: 26 },
    dot(278, 160, 11), dot(322, 160, 11), { d: 'M280 112C265 60 230 45 205 55M320 112C335 60 370 45 395 55', w: 9 }],
    'बी! एक डंडा, दो गोल पेट।', '*B!* Ek danda, do gol pet.', 'दूसरी तरफ़ पंख, पीली काली धारी। भिन भिन भिन! ये है बी, मधुमक्खी!', 'Doosri taraf pankh, peeli kaali dhaari. Bhin bhin! Ye hai *Bee,* madhumakkhi!'],
  C: ['M420 130C300 60 140 150 140 305C140 460 300 550 420 480', 'Chaand', [
    { d: 'M420 130C300 60 140 150 140 305C140 460 300 550 420 480C300 470 250 390 250 305C250 220 300 140 420 130Z', fill: '#ffe066', w: 7 },
    dot(192, 270, 13), { d: 'M175 345C190 375 215 380 235 368', w: 9 }, dot(172, 312, 12, '#ff8fa3'),
    ...[[430, 250, 1], [520, 150, 0.7], [500, 390, 0.8]].map(([x, y, k]) => ({ d: `M${x} ${y - 45 * k}L${x + 13 * k} ${y - 14 * k}L${x + 45 * k} ${y - 12 * k}L${x + 20 * k} ${y + 10 * k}L${x + 28 * k} ${y + 42 * k}L${x} ${y + 24 * k}L${x - 28 * k} ${y + 42 * k}L${x - 20 * k} ${y + 10 * k}L${x - 45 * k} ${y - 12 * k}L${x - 13 * k} ${y - 14 * k}Z`, fill: '#ffd166' }))],
    'सी! जैसे कोई रोटी आधी खा गया!', '*C!* Jaise koi roti aadhi kha gaya!', 'आँख बनाओ, मुस्कान बनाओ, तारे चमकाओ। ये है चाँद!', 'Aankh banao, muskaan banao, taare chamkao. Ye hai *Chaand!*'],
  D: ['M210 110L210 500M210 110C520 110 520 500 210 500', 'Machhli', [
    { d: 'M215 305L85 190L115 305L85 420Z', fill: '#ff9f1c' }, { d: 'M270 118C300 50 380 60 390 150Z', fill: '#ff9f1c' }, { d: 'M210 110C520 110 520 500 210 500Z', fill: '#4cc9f0', w: 6 },
    { d: O(355, 245, 26), fill: '#ffffff' }, dot(361, 247, 12), { d: 'M430 345C410 365 385 365 372 350', w: 9 }, { d: 'M250 220C285 240 285 270 250 290M250 320C285 340 285 370 250 390', c: '#0077b6', w: 8 },
    { d: O(490, 210, 17), fill: '#ffffff' }, { d: O(525, 150, 24), fill: '#ffffff' }, { d: O(500, 80, 14), fill: '#ffffff' }],
    'डी! एक सीधी लाइन, एक मोटा पेट।', '*D!* Ek seedhi line, ek mota pet.', 'पीछे पूँछ, आगे आँख, ऊपर बुलबुले। छप छप, मछली!', 'Peechhe poonchh, aage aankh, upar bulbule. Chhap chhap *Machhli!*'],
  E: ['M200 90L200 520M200 90L430 90M200 305L400 305M200 520L430 520', 'Kanghi', [
    { d: 'M130 65L215 65L215 545L130 545C105 545 95 520 95 495L95 115C95 90 105 65 130 65Z', fill: '#ff70a6' }, { d: 'M215 145L405 145M215 200L405 200M215 252L405 252M215 360L405 360M215 412L405 412M215 466L405 466', c: '#ff70a6', w: 17 },
    { d: O(152, 200, 17), fill: '#ffffff' }, { d: O(152, 305, 17), fill: '#ffffff' }, { d: O(152, 410, 17), fill: '#ffffff' }],
    'ई! एक खड़ी लाइन, तीन लेटी लाइन।', '*E!* Ek khadi line, teen leti line.', 'और दाँत बनाओ, रंग भरो। बाल सँवारो! ये है कंघी!', 'Aur daant banao, rang bharo. Baal sanwaaro! Ye hai *Kanghi!*'],
  F: ['M200 80L200 540M200 90L450 90M200 290L420 290', 'Flag', [
    { d: 'M200 90L480 90L425 190L480 290L200 290Z', fill: '#ff70a6', w: 7 }, { d: 'M310 130L325 172L368 174L334 200L346 242L310 217L274 242L286 200L252 174L295 172Z', fill: '#ffd60a' },
    { d: O(200, 65, 22), fill: '#ffd166' }, { d: 'M90 555C120 500 280 500 310 555Z', fill: '#52b788' }],
    'एफ़! एक खंभा, दो डंडे।', '*F!* Ek khambha, do dande.', 'डंडों को जोड़ो, एक सितारा बनाओ। फर फर लहराया, फ़्लैग, यानी झंडा!', 'Dandon ko jodo, ek sitara banao. Far far lehraya *Flag,* yaani jhanda!'],
  G: ['M413 192A160 160 0 1 0 460 305L300 305', 'Ghadi', [
    { d: O(195, 120, 55), fill: '#ffd166' }, { d: O(405, 120, 55), fill: '#ffd166' }, { d: 'M200 430L160 510M400 430L440 510', w: 20 }, { d: O(300, 305, 160), fill: '#ffffff', w: 7 },
    { d: 'M300 165L300 190M300 420L300 445M160 305L185 305', w: 12 }, { d: 'M300 305L300 205', c: '#118ab2', w: 18 }, dot(300, 305, 17), dot(245, 350, 10, '#ff8fa3'), dot(355, 350, 10, '#ff8fa3'), { d: 'M265 360C285 385 315 385 335 360', w: 8 }],
    'जी! गोल घूमो, और अंदर मुड़ जाओ।', '*G!* Gol ghoomo, aur andar mud jao.', 'गोला पूरा करो, एक सुई, दो घंटी। टिक टिक टिक! घड़ी!', 'Gola poora karo, ek sui, do ghanti. Tik tik tik! *Ghadi!*'],
  H: ['M170 210L170 520M430 210L430 520M170 385L430 385', 'House', [
    { d: 'M385 75L430 75L430 190L385 150Z', fill: '#bc6c25' }, { d: box(170, 215, 260, 305), fill: '#ffe8d6', w: 6 }, { d: 'M115 225L300 60L485 225Z', fill: '#ef476f' },
    { d: box(200, 265, 75, 75), fill: '#90e0ef' }, { d: box(325, 265, 75, 75), fill: '#90e0ef' }, { d: box(262, 405, 76, 115), fill: '#8338ec' }, dot(320, 465, 7, '#ffd60a'), { d: 'M60 535L540 535', c: '#52b788', w: 15 }],
    'एच! दो खंभे, बीच में एक पुल।', '*H!* Do khambhe, beech mein ek pul.', 'ऊपर छत, दो खिड़की, एक दरवाज़ा। हाउस, यानी घर!', 'Upar chhat, do khidki, ek darwaza. *House,* yaani ghar!'],
  I: ['M225 170L375 170M300 170L300 520M225 520L375 520', 'Mombatti', [
    { d: 'M250 170L350 170L350 520L250 520Z', fill: '#ffc8dd' }, { d: 'M300 165L300 135', w: 9 }, { d: 'M300 140C245 110 285 60 300 25C315 60 355 110 300 140Z', fill: '#ff9f1c' }, { d: 'M300 130C280 115 292 90 300 75C308 90 320 115 300 130Z', fill: '#ffe066', line: false },
    { d: 'M180 520L420 520L385 565L215 565Z', fill: '#4cc9f0' }, { d: 'M210 95L180 80M390 95L420 80M215 40L195 15M385 40L405 15', c: '#ffb703', w: 11 }],
    'आई! सीधा खड़ा, जैसे सिपाही!', '*I!* Seedha khada, jaise sipahi!', 'ऊपर लौ, नीचे थाली। जगमग जगमग, मोमबत्ती!', 'Upar lau, neeche thaali. Jagmag jagmag *Mombatti!*'],
  J: ['M300 130L300 440C300 540 180 540 180 440', 'Chhatri', [
    { d: 'M85 265C100 50 500 50 515 265C475 230 415 230 372 265C345 230 255 230 228 265C185 230 125 230 85 265Z', fill: '#9b5de5' }, { d: 'M300 90C235 130 228 200 228 265M300 90C365 130 372 200 372 265', w: 8 }, { d: 'M300 95L300 60', w: 12 },
    ...[[110, 360], [420, 340], [500, 420], [400, 480], [80, 470]].map(([x, y]) => ({ d: `M${x} ${y - 28}C${x - 25} ${y + 5} ${x - 14} ${y + 24} ${x} ${y + 24}C${x + 14} ${y + 24} ${x + 25} ${y + 5} ${x} ${y - 28}Z`, fill: '#4cc9f0', w: 7 }))],
    'जे! ऊपर से आओ, नीचे हुक बनाओ।', '*J!* Upar se aao, neeche hook banao.', 'ऊपर गोल छत, टप टप बूँदें। बारिश आई, छतरी खोलो!', 'Upar gol chhat, tap tap boonden. Baarish aayi, *Chhatri* kholo!'],
  K: ['M270 170L270 530M450 190L270 350L450 530', 'Naachta dost', [
    { d: O(270, 100, 66), fill: '#ffd6a5' }, { d: 'M205 90C205 10 335 10 335 90C300 60 250 60 205 90Z', fill: '#7f5539' }, { d: 'M222 180L318 180L330 365L210 365Z', fill: '#4cc9f0' }, { d: 'M225 225L110 165', w: 18 }, dot(247, 100, 8), dot(293, 100, 8), { d: 'M250 122C260 140 280 140 290 122', w: 8 },
    { d: O(98, 160, 19), fill: '#ffd6a5' }, { d: O(463, 180, 19), fill: '#ffd6a5' }, { d: O(255, 540, 38, 18), fill: '#ef476f' }, { d: O(470, 540, 38, 18), fill: '#ef476f' }, { d: 'M510 300L510 240L550 230L550 290', w: 8 }, dot(500, 302, 13), dot(540, 292, 13)],
    'के! एक डंडा, दो तिरछी टाँगें।', '*K!* Ek danda, do tirchhi taangen.', 'गोल सिर, नीली कमीज़, लाल जूते। ता ता थैया! नाचता दोस्त!', 'Gol sir, neeli kameez, laal joote. Ta ta thaiya! *Naachta* *dost!*'],
  L: ['M210 90L210 500L460 500', 'Joota', [
    { d: 'M210 90L345 90L345 320C440 335 480 400 460 500L210 500Z', fill: '#f4a261', w: 7 }, { d: box(192, 60, 170, 60), fill: '#ffffff' }, { d: 'M195 500L480 500L480 545L195 545Z', fill: '#264653' }, { d: 'M290 180L345 160M290 230L345 210M290 280L345 260', c: '#ffffff', w: 13 }, { d: 'M400 500C390 460 420 430 462 440', w: 9 }],
    'एल! नीचे जाओ, फिर सीधे चलो।', '*L!* Neeche jao, phir seedhe chalo.', 'ऊपर मोज़ा, आगे गोल, बीच में फीते। टप टप टप, जूता!', 'Upar moza, aage gol, beech mein feete. Tap tap tap *Joota!*'],
  M: ['M100 500L210 160L300 380L400 130L510 500', 'Pahad', [
    { d: O(300, 150, 62), fill: '#ffd60a' }, { d: 'M100 500L210 160L300 380L400 130L510 500Z', fill: '#84a98c', w: 6 }, { d: 'M210 160L176 265L205 245L225 270L252 262Z', fill: '#ffffff' }, { d: 'M400 130L357 237L390 220L415 250L433 240Z', fill: '#ffffff' },
    { d: 'M150 505L180 430L210 505Z', fill: '#2d6a4f' }, { d: 'M420 505L450 430L480 505Z', fill: '#2d6a4f' }, { d: 'M50 515L560 515', c: '#52b788', w: 15 }],
    'एम! ऊपर नीचे, ऊपर नीचे!', '*M!* Upar neeche, upar neeche!', 'बीच में सूरज, ऊपर बर्फ़, नीचे पेड़। माउंटेन, यानी पहाड़!', 'Beech mein sooraj, upar barf, neeche ped. Mountain, yaani *Pahad!*'],
  N: ['M150 520L150 190L450 520L450 190', 'Tohfa', [
    { d: box(150, 190, 300, 330), fill: '#06d6a0', w: 7 }, { d: 'M450 190L150 520', c: '#ffd60a', w: 20 }, { d: box(125, 165, 350, 60), fill: '#ffd60a' }, { d: 'M300 165C200 40 130 90 170 145C200 170 260 165 300 165Z', fill: '#ef476f' }, { d: 'M300 165C400 40 470 90 430 145C400 170 340 165 300 165Z', fill: '#ef476f' }, { d: O(300, 160, 26), fill: '#ef476f' }],
    'एन! ऊपर, तिरछा नीचे, फिर ऊपर!', '*N!* Upar, tirchha neeche, phir upar!', 'डिब्बा पूरा करो, रिबन बाँधो। इसमें क्या है? ये है तोहफ़ा!', 'Dibba poora karo, ribbon baandho. Isme kya hai? Ye hai *Tohfa!*'],
  O: [O(300, 320, 175), 'Panda', [
    { d: O(160, 165, 62), fill: '#343a40' }, { d: O(440, 165, 62), fill: '#343a40' }, { d: O(300, 320, 175), fill: '#ffffff', w: 6 }, { d: O(225, 295, 44, 55), fill: '#343a40', line: false }, { d: O(375, 295, 44, 55), fill: '#343a40', line: false },
    dot(232, 290, 19, '#ffffff'), dot(368, 290, 19, '#ffffff'), dot(236, 292, 10), dot(364, 292, 10), { d: O(300, 365, 23, 16), fill: K, line: false }, { d: 'M300 380C290 415 255 410 250 395M300 380C310 415 345 410 350 395', w: 9 }, dot(180, 375, 20, '#ffafcc'), dot(420, 375, 20, '#ffafcc')],
    'ओ! गोल गोल, जैसे लड्डू!', '*O!* Gol gol, jaise laddoo!', 'दो कान, काली काली आँखें, छोटी सी नाक। गोलू मोलू पांडा!', 'Do kaan, kaali kaali aankhen, chhoti si naak. Golu molu *Panda!*'],
  P: ['M210 90L210 530M210 90C440 80 440 300 210 300', 'Parrot', [
    { d: 'M210 450L160 572L245 572L265 480Z', fill: '#118ab2' }, { d: 'M210 300L300 296C420 350 390 500 210 530Z', fill: '#80ed99' }, { d: 'M210 90C440 80 440 300 210 300Z', fill: '#38b000', w: 6 }, { d: 'M382 150C465 160 460 240 402 262C405 230 390 220 372 225Z', fill: '#ef233c' },
    { d: O(310, 165, 27), fill: '#ffffff' }, dot(317, 167, 12), { d: 'M215 330C330 330 330 450 225 490Z', fill: '#38b000' }, { d: 'M100 548L540 548', c: '#7f5539', w: 20 }, { d: 'M265 520L265 545M310 505L310 545', c: '#fb8500', w: 12 }],
    'पी! एक डंडा, ऊपर एक पेट।', '*P!* Ek danda, upar ek pet.', 'लाल चोंच, हरे पंख, लंबी पूँछ। मिट्ठू मिट्ठू! पैरट, यानी तोता!', 'Laal chonch, hare pankh, lambi poonchh. Mitthu! *Parrot,* yaani tota!'],
  Q: [O(290, 310, 160) + 'M370 410L470 520', 'Chuha', [
    { d: O(160, 160, 72), fill: '#ced4da' }, { d: O(420, 160, 72), fill: '#ced4da' }, dot(160, 165, 42, '#ffafcc'), dot(420, 165, 42, '#ffafcc'), { d: 'M470 520C530 575 575 500 530 450', c: '#ff8fa3', w: 16 }, { d: O(290, 310, 160), fill: '#ced4da', w: 6 },
    dot(235, 280, 17), dot(345, 280, 17), { d: O(290, 345, 20, 15), fill: '#ff5d8f' }, { d: 'M290 362C285 390 255 390 250 375M290 362C295 390 325 390 330 375', w: 8 }, { d: 'M190 335L95 315M190 360L95 370M390 335L485 315M390 360L485 370', w: 7 }],
    'क्यू! गोल गोल, और एक छोटी पूँछ।', '*Q!* Gol gol, aur ek chhoti poonchh.', 'दो बड़े कान, लंबी मूँछें। चूँ चूँ चूँ, चूहा!', 'Do bade kaan, lambi moonchhen. Choon choon *Chuha!*'],
  R: ['M210 110L210 530M210 110C430 100 430 320 210 320M250 320L440 530', 'Rani', [
    { d: 'M175 130C80 220 110 400 130 430L250 340L370 400C430 330 440 200 360 130Z', fill: '#6f4518' }, { d: 'M210 320L265 320L440 530L85 530Z', fill: '#c77dff', w: 7 }, { d: 'M210 110C430 100 430 320 210 320C150 310 150 130 210 110Z', fill: '#ffd6a5', w: 5 },
    { d: 'M170 125L160 30L220 78L268 15L318 78L385 35L372 130C310 100 230 100 170 125Z', fill: '#ffd60a' }, dot(268, 65, 11, '#ef476f'), dot(240, 210, 12), dot(320, 210, 12), { d: 'M250 255C265 280 298 280 312 255', w: 9 }, dot(215, 245, 13, '#ff8fa3'), dot(345, 245, 13, '#ff8fa3'), dot(180, 480, 12, '#ffffff'), dot(260, 430, 12, '#ffffff'), dot(330, 490, 12, '#ffffff')],
    'आर! पी जैसा, पर एक टाँग आगे।', '*R!* P jaisa, par ek taang aage.', 'सुंदर फ्रॉक, प्यारी मुस्कान, सिर पर ताज। ये है रानी!', 'Sundar frock, pyaari muskaan, sir par taaj. Ye hai *Rani!*'],
  S: [S, 'Snake', [
    { d: S, c: K, w: 104 }, { d: S, c: '#70e000', w: 84 }, { d: O(425, 150, 58, 50), fill: '#70e000' }, dot(405, 132, 13), dot(450, 132, 13), { d: 'M430 200L430 240L412 262M430 240L448 262', c: '#ef233c', w: 9 }],
    'एस! टेढ़ा मेढ़ा, टेढ़ा मेढ़ा।', '*S!* Tedha medha, tedha medha.', 'मोटा करो, आँखें बनाओ, जीभ निकालो। सिस्स्स! स्नेक, यानी साँप!', 'Mota karo, aankhen banao, jeebh nikalo. Hisss! *Snake,* yaani saanp!'],
  T: ['M110 290L490 290M300 290L300 530', 'Table', [
    { d: 'M90 290L510 290L490 330L110 330Z', fill: '#bc6c25', w: 7 }, { d: 'M210 530L390 530', w: 20 }, { d: box(200, 180, 200, 100), fill: '#ffafcc' }, { d: 'M200 215C225 245 245 245 267 215C290 245 312 245 333 215C355 245 380 245 400 215L400 170L200 170Z', fill: '#ffffff' }, { d: box(287, 95, 26, 75), fill: '#4cc9f0' }, { d: 'M300 90C275 70 293 45 300 28C307 45 325 70 300 90Z', fill: '#ff9f1c' }, dot(235, 262, 9, '#ef476f'), dot(300, 262, 9, '#ffd60a'), dot(365, 262, 9, '#06d6a0')],
    'टी! ऊपर छत, नीचे एक टाँग।', '*T!* Upar chhat, neeche ek taang.', 'ये बन गई टेबल! ऊपर रखा केक, और मोमबत्ती। फू!', 'Ye ban gayi *Table!* Upar rakha cake, aur mombatti. Phoo!'],
};

export function lettersEpisode(chars, part, theme) {
  const list = [...chars], names = list.map((c) => L[c][1]);
  return {
    title: `${list[0]} se ${list.at(-1)} Drawing!`, theme: { accent: R, ...theme },
    youtubeTitle: `Letter se Drawing Part ${part} | ${list.join(' ')} | Easy Drawing for Kids #shorts`,
    sketches: Object.fromEntries(list.flatMap((c) => [['L' + c, [{ d: L[c][0], c: R, w: 22 }]], ['P' + c, L[c][2]]])),
    beats: [
      { say: ['पिंकू पेंसिल का जादू देखोगे? लेटर बनेगा ड्रॉइंग!', 'अरे वाह! फिर से जादू का टाइम! लेटर बनेगा ड्रॉइंग!', 'तैयार हो छोटे कलाकार? आज फिर लेटर बनेगा ड्रॉइंग!', 'जल्दी आओ, जल्दी आओ! लेटर बनेगा ड्रॉइंग!'][part - 1], cap: ['Pinku Pencil ka *jaadu* dekhoge? *Letter* banega *drawing!*', 'Arre waah! Phir se *jaadu* ka time! *Letter* banega *drawing!*', 'Taiyaar ho chhote *kalakar?* Letter banega *drawing!*', 'Jaldi aao, jaldi aao! *Letter* banega *drawing!*'][part - 1], mood: 'wow', els: [{ t: 'text', v: list.join(' '), y: 700, size: 190, color: '#118ab2' }] },
      ...list.flatMap((c) => [
        { clear: true, say: L[c][3], cap: L[c][4], els: [{ t: 'sketch', n: 'L' + c, z: 5, y: 720, s: 800, dur: 1.6, penColor: R, idle: false }] },
        { say: L[c][5], cap: L[c][6], gap: 0.5, els: [{ t: 'sketch', n: 'P' + c, id: 'p', y: 720, s: 800, dur: 4.6, idle: false }, { t: 'text', v: L[c][1], y: 1165, size: 105, at: 4.4, color: '#06d6a0' }], act: [{ id: 'p', do: 'pulse', at: 4.7, k: 0.06, sfx: 'ding' }] },
      ]),
      { clear: true, say: 'पाँच लेटर, पाँच ड्रॉइंग! तुमने कौन सी बनाई?', cap: '5 letter, 5 *drawing!* Tumne kaun si banayi?', mood: 'wow', confetti: true, sfx: 'tada', els: list.flatMap((c, i) => ['P' + c, 'L' + c].map((n) => ({ t: 'sketch', n, x: [230, 540, 850, 380, 700][i], y: i < 3 ? 540 : 920, s: 320, anim: 'pop', idle: false, at: i * 0.35 }))) },
      { say: part < 4 ? 'अगली बार, और लेटर, और जादू! टाटा!' : 'अपने नाम का पहला लेटर बनाओ, और उससे ड्रॉइंग! टाटा!', cap: part < 4 ? 'Agli baar, aur letter, aur *jaadu!* Tata!' : 'Apne *naam* ka pehla letter banao, aur usse *drawing!* Tata!', mood: 'wow', gap: 1 },
    ],
  };
}
