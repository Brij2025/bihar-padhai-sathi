// Class 8 Maths (Ganita Prakash Part 1) Ch 3 A Story of Numbers: "Figure it Out" solutions
(function(){
const PV=['स्थानीय मान पद्धति (आधार b): हर स्थान का मान पिछले का b गुना होता है — 1, b, b², b³, …। हिंदू-अरबी अंक आधार 10 हैं।','Place value system (base b): each place is b times the previous one — 1, b, b², b³, … Hindu numerals are base 10.'];
const AD=['योगात्मक (additive) पद्धति: हर चिह्न का एक निश्चित मान है; संख्या = सभी चिह्नों के मानों का योग (जैसे मिस्री, रोमन)।','Additive system: each symbol has a fixed value; the number = sum of all symbol values (e.g. Egyptian, Roman).'];
const EG=['मिस्री चिह्न: 1 = डंडा, 10 = एड़ी की हड्डी (∩), 100 = रस्सी का कुंडल, 1000 = कमल, 10,000 = उँगली, 1,00,000 = मेंढक का बच्चा (टैडपोल)।','Egyptian symbols: 1 = stroke, 10 = heel bone (∩), 100 = coil of rope, 1000 = lotus, 10,000 = finger, 100,000 = tadpole.'];
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const OPEN=['यह खुला (open-ended) प्रश्न है; नीचे एक नमूना उत्तर है। आप अपना तरीका भी लिख सकते हैं।','This is an open-ended question; a sample answer is given below. You may write your own.'];

SX('8-maths-3',T(1,'अपनी गिनती पद्धति','Making Number Systems'),[
{n:'1',q:['तीली पद्धति (Method 1) में, बिना संख्या-नाम या हिंदू अंकों के, जोड़, घटाव, गुणा और भाग कैसे करेंगे?','In the stick system (Method 1), without number names or Hindu numerals, how do you add, subtract, multiply and divide?'],
 c:['तीली पद्धति में संख्या = उतनी तीलियाँ। गणित की क्रियाएँ तीलियाँ मिलाकर, हटाकर या समूह बनाकर होती हैं।','In the stick system a number = that many sticks. Operations are done by combining, removing or grouping sticks.'],
 s:[['जोड़: दोनों ढेरों की तीलियाँ एक साथ रखें। ||||  +  |||  =  |||||||','Add: put both heaps together. ||||  +  |||  =  |||||||'],
  ['घटाव: बड़े ढेर में से छोटे ढेर जितनी तीलियाँ हटाएँ। ||||||| − ||| = ||||','Subtract: remove as many sticks as the smaller heap. ||||||| − ||| = ||||'],
  ['गुणा: एक ढेर को उतनी बार दोहराएँ जितनी दूसरे में तीलियाँ हैं। ||| × ||| = |||  |||  |||','Multiply: repeat one heap as many times as there are sticks in the other. ||| × ||| = |||  |||  |||'],
  ['भाग: तीलियों को बराबर समूहों में बाँटें। |||||| ÷ || = |||  |||  (हर समूह में |||)','Divide: share the sticks into equal groups. |||||| ÷ || = |||  |||  (each group has |||)']],
 a:['जोड़ = मिलाना, घटाव = हटाना, गुणा = बार-बार ढेर रखना, भाग = बराबर बाँटना।','Add = combine, subtract = remove, multiply = repeat heaps, divide = share equally.']},
{n:'2',q:['Method 2 की अक्षर पद्धति (जैसे 27 के लिए "aa") को सभी संख्याओं तक बढ़ाइए।','Extend the letter system of Method 2 (e.g. "aa" for 27) to all numbers.'],
 c:['26 अक्षरों के बाद दो अक्षर, फिर तीन अक्षर — जैसे घड़ी के अंक आगे बढ़ते हैं।','After 26 letters use two letters, then three — like a counter rolling over.'],
 s:[['a = 1, b = 2, …, z = 26','a = 1, b = 2, …, z = 26'],
  ['aa = 27, ab = 28, …, az = 52, ba = 53, …, zz = 702','aa = 27, ab = 28, …, az = 52, ba = 53, …, zz = 702'],
  [['zz = 26 × 26 + 26 = 702, फिर aaa = 703','zz = 26 × 26 + 26 = 702, then aaa = 703'],'पहला अक्षर 26 गुना मान','First letter is worth 26 times']],
 a:['26 के बाद दो-अक्षर (aa = 27 … zz = 702), फिर तीन-अक्षर (aaa = 703 …) — इस तरह हर संख्या लिखी जा सकती है।','After 26 use two letters (aa = 27 … zz = 702), then three (aaa = 703 …) — so every number can be written.']},
{n:'3',q:['अपनी संख्या पद्धति बनाइए।','Make your own number system.'],
 c:OPEN,
 s:[['नमूना: आधार 5 पद्धति, चिह्न A = 0, B = 1, C = 2, D = 3, E = 4।','Sample: base 5 system with symbols A = 0, B = 1, C = 2, D = 3, E = 4.'],
  ['स्थानीय मान: 1, 5, 25, 125, …','Place values: 1, 5, 25, 125, …'],
  [['BD = 1 × 5 + 3 = 8,   CAB = 2 × 25 + 0 + 1 = 51','BD = 1 × 5 + 3 = 8,   CAB = 2 × 25 + 0 + 1 = 51'],'जाँच','Check']],
 a:['उदाहरण: A-E चिह्नों वाली आधार 5 पद्धति (BD = 8)।','Example: a base 5 system with symbols A-E (BD = 8).']}
]);

SX('8-maths-3',T(2,'रोमन अंक','Roman Numerals'),[
{n:'1',q:['रोमन अंकों में लिखिए: (i) 1222 (ii) 2999 (iii) 302 (iv) 715','Write in Roman numerals: (i) 1222 (ii) 2999 (iii) 302 (iv) 715'],
 c:['रोमन: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000। छोटा चिह्न बड़े से पहले हो तो घटाते हैं (IV = 4, IX = 9, XC = 90, CM = 900)।','Roman: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. A smaller symbol before a bigger one is subtracted (IV = 4, IX = 9, XC = 90, CM = 900).'],
 p:[
 {n:'(i)',q:'1222',s:['1000 + 200 + 20 + 2 = M + CC + XX + II'],a:'MCCXXII'},
 {n:'(ii)',q:'2999',s:['2000 + 900 + 90 + 9 = MM + CM + XC + IX'],a:'MMCMXCIX'},
 {n:'(iii)',q:'302',s:['300 + 2 = CCC + II'],a:'CCCII'},
 {n:'(iv)',q:'715',s:['500 + 200 + 10 + 5 = D + CC + X + V'],a:'DCCXV'}],
 a:'MCCXXII,  MMCMXCIX,  CCCII,  DCCXV',
 w:['999 को IM नहीं लिखते; हर स्थान अलग लिखें: CMXCIX।','999 is not IM; write each place separately: CMXCIX.']}
]);

SX('8-maths-3',T(3,'गिनती के अलग तरीके','Other Counting Systems'),[
{n:'1',q:['प्रशांत महासागर के एक द्वीप के मूल निवासी अलग-अलग वस्तुओं के लिए अलग संख्या-नाम क्यों प्रयोग करते हैं?','Why do indigenous people on a Pacific island use different number names for different objects?'],
 c:OPEN,
 s:[['उनके लिए गिनती वस्तुओं से जुड़ी थी — नारियल, मछली, नाव आदि की गिनती रोज़ के काम में अलग-अलग ढंग से होती थी।','For them counting was tied to the objects — coconuts, fish, boats etc. were counted differently in daily life.'],
  ['"संख्या" एक अलग, अमूर्त (abstract) विचार के रूप में तब विकसित नहीं हुई थी।','"Number" as a separate abstract idea had not yet developed.']],
 a:['क्योंकि उनकी गिनती वस्तु पर निर्भर थी; एक सामान्य, अमूर्त संख्या-पद्धति नहीं बनी थी।','Because their counting depended on the object; a general abstract number system had not formed.']},
{n:'2',q:['गुमुलगल पद्धति (urapon = 1, ukasar = 2, ukasar-urapon = 3, ukasar-ukasar = 4, …) को बढ़ाकर हल कीजिए: (i) (ukasar-ukasar-ukasar-ukasar-urapon) + (ukasar-ukasar-ukasar-urapon) (ii) (ukasar-ukasar-ukasar-ukasar-urapon) − (ukasar-ukasar-ukasar) (iii) (ukasar-ukasar-ukasar-ukasar-urapon) × (ukasar-ukasar) (iv) (8 बार ukasar) ÷ (ukasar-ukasar)','Extend the Gumulgal system (urapon = 1, ukasar = 2, ukasar-urapon = 3, ukasar-ukasar = 4, …) and evaluate: (i) (ukasar-ukasar-ukasar-ukasar-urapon) + (ukasar-ukasar-ukasar-urapon) (ii) (ukasar-ukasar-ukasar-ukasar-urapon) − (ukasar-ukasar-ukasar) (iii) (ukasar-ukasar-ukasar-ukasar-urapon) × (ukasar-ukasar) (iv) (ukasar 8 times) ÷ (ukasar-ukasar)'],
 c:['गुमुलगल 2-2 से गिनते हैं: हर ukasar = 2, urapon = 1। संख्या = ukasar की संख्या × 2 (+1 यदि urapon हो)।','Gumulgal count in twos: each ukasar = 2, urapon = 1. Number = (ukasars × 2) (+1 if urapon).'],
 p:[
 {n:'(i)',q:'9 + 7',s:['4 × 2 + 1 = 9,   3 × 2 + 1 = 7','9 + 7 = 16 = 8 × 2'],a:['16 = 8 बार ukasar','16 = ukasar 8 times']},
 {n:'(ii)',q:'9 − 6',s:['9 − 6 = 3 = 2 + 1'],a:'3 = ukasar-urapon'},
 {n:'(iii)',q:'9 × 4',s:['9 × 4 = 36 = 18 × 2'],a:['36 = 18 बार ukasar','36 = ukasar 18 times']},
 {n:'(iv)',q:'16 ÷ 4',s:['16 ÷ 4 = 4 = 2 × 2'],a:'4 = ukasar-ukasar'}],
 a:['(i) 16 (ii) 3 (iii) 36 (iv) 4','(i) 16 (ii) 3 (iii) 36 (iv) 4'],
 w:['बड़ी संख्याएँ इस पद्धति में बहुत लंबी हो जाती हैं — इसीलिए स्थानीय मान पद्धति बेहतर है।','Big numbers become very long in this system — that is why place value is better.']},
{n:'3',q:['हिंदू अंक पद्धति रोमन पद्धति से अधिक कुशल क्यों है?','Why are Hindu numerals more efficient than Roman numerals?'],
 c:PV,
 s:[['स्थानीय मान: एक ही अंक का मान उसके स्थान से बदलता है (222 में तीनों 2 अलग मान)।','Place value: a digit\'s value depends on its place (the three 2s in 222 differ).'],
  ['शून्य (0): खाली स्थान दिखाता है (205, 250)। रोमन में शून्य नहीं है।','Zero (0) shows an empty place (205, 250). Roman has no zero.'],
  ['सिर्फ 10 चिह्नों से कितनी भी बड़ी संख्या लिख सकते हैं; रोमन में बड़ी संख्याओं के लिए नए चिह्न चाहिए।','Only 10 symbols write any number; Roman needs new symbols for big numbers.'],
  ['जोड़, गुणा आदि स्तंभ विधि से आसानी से होते हैं; MMCMXCIX × XLVII करना बहुत कठिन है।','Adding and multiplying in columns is easy; MMCMXCIX × XLVII is very hard.']],
 a:['स्थानीय मान, शून्य, केवल 10 चिह्न और आसान गणना — इसलिए हिंदू अंक अधिक कुशल हैं।','Place value, zero, only 10 symbols and easy calculation make Hindu numerals more efficient.']},
{n:'4',q:['अपनी बनाई संख्या पद्धति को और बेहतर बनाइए।','Refine your own number system.'],
 c:OPEN,
 s:[['शून्य का चिह्न जोड़ें (जैसे A = 0) ताकि खाली स्थान दिखे।','Add a symbol for zero (e.g. A = 0) to show empty places.'],
  ['स्थानीय मान अपनाएँ: आधार 5 में स्थान 1, 5, 25, 125, …','Use place value: in base 5 the places are 1, 5, 25, 125, …']],
 a:['शून्य + स्थानीय मान जोड़ने से पद्धति छोटी और आसान बनती है।','Adding zero and place value makes the system short and easy.']}
]);

SX('8-maths-3',T(4,'मिस्री अंक','Egyptian Numerals'),[
{n:'1',q:['मिस्री पद्धति में लिखिए: 10458, 1023, 2660, 784, 1111, 70707','Represent in the Egyptian system: 10458, 1023, 2660, 784, 1111, 70707'],
 c:EG,
 s:[[['10458 = 1 उँगली + 4 कमल + 4 कुंडल + 5 एड़ी + 8 डंडे','10458 = 1 finger + 4 lotus + 4 coils + 5 heels + 8 strokes'],'10000 + 4000 + 400 + 50 + 8','10000 + 4000 + 400 + 50 + 8'],
  [['1023 = 1 कमल + 2 एड़ी + 3 डंडे','1023 = 1 lotus + 2 heels + 3 strokes'],'100 का कोई चिह्न नहीं','No symbol for 100s'],
  ['2660 = 2 कमल + 6 कुंडल + 6 एड़ी','2660 = 2 lotus + 6 coils + 6 heels'],
  ['784 = 7 कुंडल + 8 एड़ी + 4 डंडे','784 = 7 coils + 8 heels + 4 strokes'],
  ['1111 = 1 कमल + 1 कुंडल + 1 एड़ी + 1 डंडा','1111 = 1 lotus + 1 coil + 1 heel + 1 stroke'],
  ['70707 = 7 उँगली + 7 कुंडल + 7 डंडे','70707 = 7 fingers + 7 coils + 7 strokes']],
 a:['हर स्थान के अंक जितने बार उस स्थान का चिह्न बनाएँ (ऊपर की गिनती अनुसार)।','Draw each place\'s symbol as many times as its digit (counts above).'],
 w:['शून्य वाले स्थान के लिए कोई चिह्न नहीं बनता — खाली छोड़ना ही काफी है।','A zero place gets no symbol — just leave it out.']},
{n:'2',q:['पुस्तक में दिए मिस्री अंक कौन-सी संख्याएँ हैं?','What numbers do the given Egyptian numerals stand for?'],
 c:EG,
 s:[[['(i) 2 कुंडल, 7 एड़ी, 6 डंडे ⇒ 200 + 70 + 6','(i) 2 coils, 7 heels, 6 strokes ⇒ 200 + 70 + 6'],'चिह्न गिनें','Count symbols'],
  [['(ii) 4 कमल, 3 कुंडल, 2 एड़ी, 2 डंडे ⇒ 4000 + 300 + 20 + 2','(ii) 4 lotus, 3 coils, 2 heels, 2 strokes ⇒ 4000 + 300 + 20 + 2'],'चिह्न गिनें','Count symbols']],
 a:'(i) 276   (ii) 4322',
 w:['चिह्नों का क्रम मायने नहीं रखता; केवल गिनती मायने रखती है।','The order of symbols does not matter; only the count does.']}
]);

SX('8-maths-3',T(5,'आधार 5 पद्धति','Base-5 System'),[
{n:'1',q:['तालिका 2 की आधार-5 पद्धति में लिखिए: 15, 50, 137, 293, 651','Write 15, 50, 137, 293, 651 in the base-5 system of Table 2.'],
 c:['आधार 5 के "मुख्य अंक" (landmark): 1, 5, 25, 125, 625। हर चिह्न अधिकतम 4 बार आता है।','Base-5 landmark numbers: 1, 5, 25, 125, 625. Each symbol appears at most 4 times.'],
 s:[['15 = 3 × 5   ⇒ 3 बार "5" का चिह्न','15 = 3 × 5   ⇒ the "5" symbol 3 times'],
  ['50 = 2 × 25   ⇒ 2 बार "25"','50 = 2 × 25   ⇒ "25" twice'],
  ['137 = 1 × 125 + 2 × 5 + 2 × 1','137 = 1 × 125 + 2 × 5 + 2 × 1'],
  ['293 = 2 × 125 + 1 × 25 + 3 × 5 + 3 × 1','293 = 2 × 125 + 1 × 25 + 3 × 5 + 3 × 1'],
  ['651 = 1 × 625 + 1 × 25 + 1 × 1','651 = 1 × 625 + 1 × 25 + 1 × 1']],
 a:['अंकों में (आधार 5): 15 = 30, 50 = 200, 137 = 1022, 293 = 2133, 651 = 10101 — हर अंक जितनी बार उस मुख्य अंक का चिह्न बनाएँ।','As digits (base 5): 15 = 30, 50 = 200, 137 = 1022, 293 = 2133, 651 = 10101 — draw each landmark symbol as many times as its digit.'],
 w:['5 से बार-बार भाग देकर जाँचें: 137 ÷ 5 = 27 शेष 2, 27 ÷ 5 = 5 शेष 2, 5 ÷ 5 = 1 शेष 0, 1 ⇒ 1022।','Check by repeated division by 5: 137 ÷ 5 = 27 r 2, 27 ÷ 5 = 5 r 2, 5 ÷ 5 = 1 r 0, 1 ⇒ 1022.']},
{n:'2',q:['क्या कोई संख्या है जो आधार-5 पद्धति में नहीं लिखी जा सकती?','Is there a number that cannot be represented in the base-5 system?'],
 c:PV,
 s:[['मुख्य अंक 5 की घातें हैं: 1, 5, 25, 125, 625, 3125, … — इनका कोई अंत नहीं।','Landmarks are powers of 5: 1, 5, 25, 125, 625, 3125, … — they never end.'],
  ['हर संख्या को 5 से बार-बार भाग देकर लिखा जा सकता है।','Every number can be written by repeated division by 5.']],
 a:['नहीं, हर संख्या लिखी जा सकती है (ज़रूरत हो तो अगली घात का चिह्न बना लें)।','No, every number can be written (make a symbol for the next power when needed).']},
{n:'3',q:['आधार 7 के मुख्य अंक क्या होंगे? सामान्य रूप में आधार n के?','What are the landmark numbers of base 7? Of base n in general?'],
 c:PV,
 s:['7^{0} = 1,  7^{1} = 7,  7^{2} = 49,  7^{3} = 343,  7^{4} = 2401,  7^{5} = 16807','n^{0} = 1,  n,  n^{2},  n^{3},  …'],
 a:'1, 7, 49, 343, 2401, 16807, …;   1, n, n², n³, …'}
]);

SX('8-maths-3',T(6,'चिह्नों का जोड़','Adding Numerals'),[
{n:'1',q:['दिए गए मिस्री अंकों को जोड़िए। (पुस्तक की आकृति देखें)','Add the given Egyptian numerals. (See the figure in the book.)'],
 c:EG,
 s:[['हर संख्या के चिह्न गिनकर हिंदू अंकों में बदलें।','Count the symbols of each number and convert to Hindu numerals.'],
  ['एक जैसे चिह्न मिलाएँ: डंडे + डंडे, एड़ी + एड़ी, …','Combine like symbols: strokes + strokes, heels + heels, …'],
  ['यदि किसी चिह्न की गिनती 10 या अधिक हो जाए, तो 10 चिह्न हटाकर अगले बड़े चिह्न का 1 जोड़ें (10 डंडे = 1 एड़ी)।','If a symbol reaches 10 or more, replace 10 of them by 1 of the next symbol (10 strokes = 1 heel).']],
 a:['नियम: एक जैसे चिह्न जोड़ें, 10 होने पर अगले चिह्न में बदलें। पुस्तक की आकृति से गिनती करके उत्तर लिखें।','Rule: add like symbols, and turn every 10 into the next symbol. Count from the book\'s figure to write the answer.']},
{n:'2',q:['अध्याय में बनाई आधार-5 पद्धति के दिए अंकों को जोड़िए। (पुस्तक की आकृति देखें)','Add the given numerals of the base-5 system made in the chapter. (See the book figure.)'],
 c:['आधार 5 में किसी चिह्न की गिनती 5 होते ही उसे अगले बड़े चिह्न के 1 में बदलते हैं।','In base 5, as soon as a symbol count reaches 5, replace it with 1 of the next symbol.'],
 s:[['उदाहरण: 23 + 14 = (4 × 5 + 3) + (2 × 5 + 4)','Example: 23 + 14 = (4 × 5 + 3) + (2 × 5 + 4)'],
  ['इकाई: 3 + 4 = 7 = 1 × 5 + 2 ⇒ 2 रखें, 1 आगे','Units: 3 + 4 = 7 = 1 × 5 + 2 ⇒ keep 2, carry 1'],
  ['पाँच: 4 + 2 + 1 = 7 = 1 × 25 + 2 × 5 ⇒ 2 रखें, 1 आगे','Fives: 4 + 2 + 1 = 7 = 1 × 25 + 2 × 5 ⇒ keep 2, carry 1'],
  ['उत्तर: 1 × 25 + 2 × 5 + 2 = 37 = 23 + 14 ✓','Answer: 1 × 25 + 2 × 5 + 2 = 37 = 23 + 14 ✓']],
 a:['एक जैसे चिह्न जोड़ें; हर 5 को अगले चिह्न में बदलें। पुस्तक के अंकों पर यही विधि लगाएँ।','Add like symbols; turn every 5 into the next symbol. Apply this to the book\'s numerals.']}
]);

SX('8-maths-3',T(7,'स्थानीय मान की ओर','Towards Place Value'),[
{n:'1',q:['क्या मिस्री अंक में कोई चिह्न 10 या अधिक बार आ सकता है?','Can a symbol occur 10 or more times in an Egyptian numeral?'],
 c:EG,
 s:[['10 एक जैसे चिह्न = अगले बड़े चिह्न का 1 (10 डंडे = 1 एड़ी)।','10 identical symbols = 1 of the next symbol (10 strokes = 1 heel).']],
 a:['नहीं; हर चिह्न अधिकतम 9 बार आता है।','No; each symbol appears at most 9 times.']},
{n:'2',q:['आधार-4 पद्धति बनाइए और 1 से 16 तक लिखिए।','Create a base-4 system and write 1 to 16.'],
 c:PV,
 s:[['चिह्न: A = 0, B = 1, C = 2, D = 3; स्थान: 1, 4, 16','Symbols: A = 0, B = 1, C = 2, D = 3; places: 1, 4, 16'],
  '1 = B,  2 = C,  3 = D,  4 = BA,  5 = BB,  6 = BC,  7 = BD,  8 = CA',
  '9 = CB,  10 = CC,  11 = CD,  12 = DA,  13 = DB,  14 = DC,  15 = DD',
  ['16 = 1 × 16 + 0 × 4 + 0 = BAA','16 = 1 × 16 + 0 × 4 + 0 = BAA']],
 a:'B, C, D, BA, BB, BC, BD, CA, CB, CC, CD, DA, DB, DC, DD, BAA',
 w:['16 को ABA लिखना गलत है (ABA = 4); आगे वाला A शून्य है, उसका कोई अर्थ नहीं।','Writing 16 as ABA is wrong (ABA = 4); a leading A (zero) adds nothing.']},
{n:'3',q:['आधार-5 पद्धति में 5 से गुणा करने का आसान नियम बताइए।','Give a simple rule to multiply by 5 in the base-5 system.'],
 c:['जैसे आधार 10 में 10 से गुणा करने पर अंत में 0 लगता है, वैसे ही आधार 5 में 5 से गुणा पर अंत में शून्य-चिह्न लगता है।','Just as multiplying by 10 in base 10 adds a 0 at the end, multiplying by 5 in base 5 adds the zero symbol.'],
 s:[['उदाहरण (A = 0, B = 1, C = 2, …): BC = 1 × 5 + 2 = 7','Example (A = 0, B = 1, C = 2, …): BC = 1 × 5 + 2 = 7'],
  ['BCA = 1 × 25 + 2 × 5 + 0 = 35 = 7 × 5 ✓','BCA = 1 × 25 + 2 × 5 + 0 = 35 = 7 × 5 ✓']],
 a:['अंत में शून्य का चिह्न (A) जोड़ दें — हर अंक एक स्थान बाईं ओर खिसक जाता है।','Append the zero symbol (A) at the end — every digit shifts one place left.']}
]);

SX('8-maths-3',T(8,'मेसोपोटामिया अंक','Mesopotamian Numerals'),[
{n:'1',q:['मेसोपोटामिया पद्धति में लिखिए: (i) 63 (ii) 132 (iii) 200 (iv) 60 (v) 3605','Represent in the Mesopotamian system: (i) 63 (ii) 132 (iii) 200 (iv) 60 (v) 3605'],
 c:['मेसोपोटामिया पद्धति आधार 60 की है: स्थान 1, 60, 3600। हर स्थान का अंक (0-59) 1 के खूँटे (▼) और 10 के कोने (◀) से बनता है।','The Mesopotamian system is base 60: places 1, 60, 3600. Each place digit (0-59) is made of 1-wedges (▼) and 10-corners (◀).'],
 p:[
 {n:'(i)',q:'63',s:[['63 = 1 × 60 + 3','60 वाले स्थान में 1, इकाई में 3','1 in the 60s place, 3 in units']],a:'▼   ▼▼▼'},
 {n:'(ii)',q:'132',s:[['132 = 2 × 60 + 12','12 = 1 दस + 2 एक','12 = 1 ten + 2 ones']],a:'▼▼   ◀▼▼'},
 {n:'(iii)',q:'200',s:[['200 = 3 × 60 + 20','20 = 2 दस','20 = 2 tens']],a:'▼▼▼   ◀◀'},
 {n:'(iv)',q:'60',s:[['60 = 1 × 60 + 0','इकाई स्थान खाली','Units place empty']],a:['▼  _ (इकाई खाली)','▼  _ (units empty)']},
 {n:'(v)',q:'3605',s:[['3605 = 1 × 3600 + 0 × 60 + 5','60 वाला स्थान खाली','60s place empty']],a:['▼  _  ▼▼▼▼▼ (बीच खाली)','▼  _  ▼▼▼▼▼ (middle empty)']}],
 a:['(i) 1 | 3   (ii) 2 | 12   (iii) 3 | 20   (iv) 1 | 0   (v) 1 | 0 | 5  (आधार 60 के स्थान)','(i) 1 | 3   (ii) 2 | 12   (iii) 3 | 20   (iv) 1 | 0   (v) 1 | 0 | 5  (base-60 places)'],
 w:['शून्य का चिह्न न होने से 60 और 1 एक जैसे (▼) दिख सकते हैं — यही इस पद्धति की कमज़ोरी थी।','Without a zero symbol, 60 and 1 can both look like ▼ — that was the weakness of this system.']}
]);

SX('8-maths-3',T(9,'अध्याय के अंत में','End of Chapter'),[
{n:'1',q:['चीनी लोग ज़ोंग (Zong) और हेंग (Heng) चिह्न बारी-बारी से क्यों लिखते थे? यदि केवल ज़ोंग प्रयोग हों, तो 41 कैसे लिखेंगे? स्थानों के बीच जगह न हो तो क्या गलत पढ़ा जा सकता है?','Why did the Chinese alternate Zong and Heng symbols? Using only Zong, how would 41 be written? Could it be misread without spaces between places?'],
 c:PV,
 s:[['बारी-बारी से चिह्न बदलने पर पता चलता है कि एक स्थान कहाँ खत्म और अगला कहाँ शुरू हुआ।','Alternating symbols shows where one place ends and the next begins.'],
  ['केवल ज़ोंग: 41 = 4 दहाई + 1 इकाई ⇒  ||||  |','Only Zong: 41 = 4 tens + 1 unit ⇒  ||||  |'],
  ['बिना जगह: ||||| — इसे 5 पढ़ा जा सकता है!','Without space: ||||| — this could be read as 5!']],
 a:['स्थानों को अलग दिखाने के लिए; केवल ज़ोंग में 41 = |||| |, जो जगह न होने पर 5 (|||||) पढ़ा जा सकता है।','To separate the places; with only Zong 41 = |||| |, which without a gap could be read as 5 (|||||).']},
{n:'2',q:['ukasar = 0 और urapon = 1 लेकर आधार-2 पद्धति बनाइए और गुमुलगल पद्धति से तुलना कीजिए।','Form a base-2 system with ukasar = 0 and urapon = 1 and compare it with the Gumulgal system.'],
 c:PV,
 s:['1 = urapon,  2 = urapon ukasar,  3 = urapon urapon',
  '4 = urapon ukasar ukasar,  5 = urapon ukasar urapon',
  ['गुमुलगल योगात्मक है (ukasar = 2 जोड़ते जाते हैं); नई पद्धति स्थानीय मान वाली है (स्थान 1, 2, 4, 8, …)।','Gumulgal is additive (keep adding ukasar = 2); the new one is place value (places 1, 2, 4, 8, …).']],
 a:['आधार-2 में संख्याएँ बहुत छोटी लिखी जाती हैं; जैसे 16 = urapon ukasar ukasar ukasar ukasar, जबकि गुमुलगल में 8 बार ukasar।','Base 2 writes numbers much shorter; e.g. 16 = urapon ukasar ukasar ukasar ukasar, versus ukasar 8 times in Gumulgal.']},
{n:'3',q:['दैनिक जीवन और व्यवसायों में हिंदू अंक और 0 कहाँ ज़रूरी हैं? इनके बिना जीवन कैसा होता?','Where do Hindu numerals and 0 matter in daily life and professions? How would life differ without them?'],
 c:OPEN,
 s:[['बैंक, बिल, मोबाइल नंबर, तारीख, समय, दवा की मात्रा, कंप्यूटर (0 और 1)।','Banking, bills, phone numbers, dates, time, medicine doses, computers (0 and 1).'],
  ['बिना इनके बड़ी गणनाएँ बहुत धीमी और गलतियों से भरी होतीं; कंप्यूटर और विज्ञान इतना आगे न बढ़ते।','Without them big calculations would be slow and error-prone; computers and science would not have advanced so far.']],
 a:['लगभग हर काम में; इनके बिना गणना कठिन और धीमी होती।','In almost everything; without them calculation would be hard and slow.']},
{n:'4',q:['यदि मनुष्यों की 8 उँगलियाँ होतीं (आधार 8), तो 25 को आधार 8, आधार 5 और आधार 2 में लिखिए।','If humans had 8 fingers, write 25 in base 8, base 5 and base 2.'],
 c:PV,
 p:[
 {n:'(i)',q:['आधार 8','Base 8'],s:['25 = 3 × 8 + 1'],a:'31'},
 {n:'(ii)',q:['आधार 5','Base 5'],s:['25 = 1 × 25 + 0 × 5 + 0'],a:'100'},
 {n:'(iii)',q:['आधार 2','Base 2'],s:['25 = 16 + 8 + 1 = 1 × 16 + 1 × 8 + 0 × 4 + 0 × 2 + 1'],a:'11001'}],
 a:'31 (base 8),  100 (base 5),  11001 (base 2)',
 m:[{t:['तरीका 2: बार-बार भाग (आधार 2)','Method 2: repeated division (base 2)'],s:['25 ÷ 2 = 12 r 1,  12 ÷ 2 = 6 r 0,  6 ÷ 2 = 3 r 0,  3 ÷ 2 = 1 r 1,  1 ÷ 2 = 0 r 1',['शेषफल नीचे से ऊपर पढ़ें: 11001','Read remainders bottom to top: 11001']],a:'11001'}]}
]);
})();
