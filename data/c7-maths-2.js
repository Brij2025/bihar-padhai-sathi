// Class 7 Maths (NCERT Ganita Prakash Part II, 2025): chapters 9-15 (book chapters 1-7 of Part II).
(function(){const L=(k,n,e,y,t,q)=>{CH[k]={notes:n,ex:e,key:y,terms:t,quiz:q}};
const Y=(a,b)=>[a,b];
const S=(...p)=>[p,p];
const M=(...p)=>[p.map(x=>x[0]),p.map(x=>x[1])];

L('7-maths-9',[
 Y('सर्वांगसम (congruent) आकृतियाँ: जो आकार और माप दोनों में बिल्कुल एक जैसी हों; एक को दूसरे पर रखें तो पूरी ढक जाए। जैसे एक ही साँचे से बने दो बिस्कुट, एक जैसे दो सिक्के।','Congruent figures: exactly the same in shape and size; one covers the other fully when placed on it. Like two biscuits from the same mould, two identical coins.'),
 Y('दो त्रिभुज सर्वांगसम होने के लिए सभी 6 माप (3 भुजा, 3 कोण) जाँचने की ज़रूरत नहीं; कुछ शर्तें काफ़ी हैं।','To show two triangles congruent we need not check all 6 measures (3 sides, 3 angles); a few conditions are enough.'),
 Y('शर्तें: SSS (तीनों भुजाएँ बराबर); SAS (दो भुजाएँ और उनके बीच का कोण बराबर); ASA (दो कोण और उनके बीच की भुजा बराबर); RHS (समकोण त्रिभुज में कर्ण और एक भुजा बराबर)।','Conditions: SSS (all three sides equal); SAS (two sides and the angle between them equal); ASA (two angles and the side between them equal); RHS (in right triangles, hypotenuse and one side equal).'),
 Y('ध्यान: AAA (तीनों कोण बराबर) से सर्वांगसमता पक्की नहीं होती; त्रिभुज एक जैसे दिखेंगे पर छोटे-बड़े हो सकते हैं। SSA भी हमेशा काम नहीं करता।','Note: AAA (three angles equal) does not guarantee congruence; the triangles look alike but can be of different sizes. SSA also does not always work.'),
 Y('समद्विबाहु त्रिभुज में बराबर भुजाओं के सामने के कोण (आधार कोण) बराबर होते हैं। समबाहु त्रिभुज के तीनों कोण बराबर (60°) होते हैं।','In an isosceles triangle, the angles opposite the equal sides (base angles) are equal. In an equilateral triangle all three angles are equal (60°).')
],[
 Y('उदाहरण: △ABC में AB = 5 cm, BC = 6 cm, ∠B = 40°; △PQR में PQ = 5 cm, QR = 6 cm, ∠Q = 40°। दो भुजाएँ और बीच का कोण बराबर, इसलिए SAS से सर्वांगसम।','Example: in △ABC, AB = 5 cm, BC = 6 cm, ∠B = 40°; in △PQR, PQ = 5 cm, QR = 6 cm, ∠Q = 40°. Two sides and the included angle are equal, so congruent by SAS.'),
 Y('उदाहरण: समद्विबाहु त्रिभुज में शीर्ष कोण 40° है। आधार कोण = (180° − 40°) ÷ 2 = 70° प्रत्येक।','Example: in an isosceles triangle the top angle is 40°. Each base angle = (180° − 40°) ÷ 2 = 70°.')
],
 Y('सर्वांगसम = एक ही आकार और माप। शर्तें: SSS, SAS, ASA, RHS। AAA नहीं। समद्विबाहु: आधार कोण बराबर।','Congruent = same shape and size. Conditions: SSS, SAS, ASA, RHS. Not AAA. Isosceles: base angles equal.'),
 [Y('सर्वांगसम: आकार और माप दोनों में बराबर।','Congruent: equal in shape and size.'),Y('SSS: तीनों भुजाएँ बराबर।','SSS: all three sides equal.'),Y('SAS: दो भुजाएँ और बीच का कोण।','SAS: two sides and the included angle.'),Y('ASA: दो कोण और बीच की भुजा।','ASA: two angles and the included side.'),Y('कर्ण: समकोण त्रिभुज की सबसे लंबी भुजा।','Hypotenuse: longest side of a right triangle.')],
 [Q(Y('सर्वांगसम आकृतियाँ होती हैं:','Congruent figures are:'),M(['आकार और माप दोनों में बराबर','equal in shape and size'],['केवल आकार में बराबर','same shape only'],['केवल रंग में बराबर','same colour only'],['अलग-अलग','different']),0,Y('एक दूसरे को पूरा ढक लेती हैं।','One fully covers the other.')),
  Q(Y('तीनों भुजाएँ बराबर हों तो कौन-सी शर्त?','All three sides equal: which condition?'),S('SSS','SAS','ASA','RHS'),0,Y('S = side (भुजा)।','S = side.')),
  Q(Y('दो भुजाएँ और उनके बीच का कोण बराबर:','Two sides and the angle between them equal:'),S('SAS','SSS','ASA','AAA'),0,Y('A बीच में = बीच का कोण।','A in the middle = included angle.')),
  Q(Y('कौन-सी शर्त सर्वांगसमता पक्की नहीं करती?','Which does NOT guarantee congruence?'),S('AAA','SSS','SAS','ASA'),0,Y('कोण बराबर पर आकार छोटा-बड़ा हो सकता है।','Angles equal but sizes can differ.')),
  Q(Y('RHS शर्त किन त्रिभुजों के लिए है?','RHS is for which triangles?'),M(['समकोण त्रिभुज','right triangles'],['समबाहु','equilateral'],['सभी','all'],['अधिककोण','obtuse']),0,Y('R = right angle (समकोण)।','R = right angle.')),
  Q(Y('समद्विबाहु त्रिभुज में शीर्ष कोण 40° हो तो आधार कोण:','Isosceles triangle with top angle 40°: base angles:'),S('70° प्रत्येक / 70° each','40° each','60° each','140° each'),0,Y('(180 − 40) ÷ 2 = 70।','(180 − 40) ÷ 2 = 70.')),
  Q(Y('समद्विबाहु त्रिभुज के बराबर कोण किसके सामने होते हैं?','Equal angles of an isosceles triangle are opposite:'),M(['बराबर भुजाओं के','the equal sides'],['सबसे छोटी भुजा के','the shortest side'],['किसी के नहीं','nothing'],['शीर्ष के','the top']),0,Y('इन्हें आधार कोण कहते हैं।','They are called base angles.')),
  Q(Y('समबाहु त्रिभुज का हर कोण:','Each angle of an equilateral triangle:'),S('60°','90°','45°','120°'),0,Y('तीनों बराबर, योग 180।','All equal, sum 180.')),
  Q(Y('एक ही साँचे से बने दो बिस्कुट होते हैं:','Two biscuits from the same mould are:'),M(['सर्वांगसम','congruent'],['असमान','unequal'],['समांतर','parallel'],['लंब','perpendicular']),0,Y('आकार और माप एक जैसे।','Same shape and size.')),
  Q(Y('दो कोण और उनके बीच की भुजा बराबर:','Two angles and the side between them equal:'),S('ASA','SAS','SSS','RHS'),0,Y('S बीच में = बीच की भुजा।','S in the middle = included side.'))]);

L('7-maths-10',[
 Y('पूर्णांक: धनात्मक संख्याएँ (1, 2, 3...), शून्य और ऋणात्मक संख्याएँ (−1, −2, −3...)। जैसे तापमान −5°C, समुद्र तल से नीचे गहराई, उधार।','Integers: positive numbers (1, 2, 3...), zero and negative numbers (−1, −2, −3...). Like temperature −5°C, depth below sea level, debt.'),
 Y('जोड़-घटाव (याद करो): (+5) + (−3) = 2; (−4) + (−6) = −10; 3 − 7 = −4; किसी संख्या को घटाना = उसका उल्टा जोड़ना: 5 − (−2) = 5 + 2 = 7।','Addition-subtraction (recall): (+5) + (−3) = 2; (−4) + (−6) = −10; 3 − 7 = −4; subtracting a number = adding its opposite: 5 − (−2) = 5 + 2 = 7.'),
 Y('गुणा के चिह्न-नियम: (+) × (+) = +; (+) × (−) = −; (−) × (+) = −; (−) × (−) = +। जैसे (−3) × 4 = −12; (−3) × (−4) = 12।','Sign rules for multiplication: (+) × (+) = +; (+) × (−) = −; (−) × (+) = −; (−) × (−) = +. E.g. (−3) × 4 = −12; (−3) × (−4) = 12.'),
 Y('भाग के नियम भी वैसे ही: एक जैसे चिह्न → उत्तर +; अलग चिह्न → उत्तर −। (−20) ÷ 5 = −4; (−20) ÷ (−5) = 4। किसी संख्या को 0 से भाग नहीं दे सकते।','Division rules are the same: same signs → answer +; different signs → answer −. (−20) ÷ 5 = −4; (−20) ÷ (−5) = 4. No number can be divided by 0.'),
 Y('भारतीय गणितज्ञ ब्रह्मगुप्त (7वीं सदी) ने धन (लाभ), ऋण (कर्ज़) और शून्य के साथ गणना के नियम लिखे थे। उदाहरण: दो ऋणों का गुणनफल धन होता है।','Indian mathematician Brahmagupta (7th century) wrote rules for calculating with positive (fortune), negative (debt) and zero. Example: the product of two negatives is positive.')
],[
 Y('उदाहरण: (−5) × 3 + (−2) × (−4) = −15 + 8 = −7।','Example: (−5) × 3 + (−2) × (−4) = −15 + 8 = −7.'),
 Y('उदाहरण (तापमान): रात में तापमान हर घंटे 2°C गिरा। 5 घंटे में बदलाव = 5 × (−2) = −10°C। अगर शुरू में 4°C था, तो अब 4 + (−10) = −6°C।','Example (temperature): at night the temperature fell 2°C every hour. Change in 5 hours = 5 × (−2) = −10°C. If it was 4°C at first, now it is 4 + (−10) = −6°C.'),
 Y('उदाहरण: (−36) ÷ (−4) = 9 (दोनों ऋण → धन)।','Example: (−36) ÷ (−4) = 9 (both negative → positive).')
],
 Y('एक जैसे चिह्न → +, अलग चिह्न → − (गुणा और भाग दोनों में)। a − (−b) = a + b। 0 से भाग नहीं। ब्रह्मगुप्त के नियम।','Same signs → +, different signs → − (both multiply and divide). a − (−b) = a + b. No division by 0. Brahmagupta\'s rules.'),
 [Y('पूर्णांक: …, −2, −1, 0, 1, 2, …','Integers: …, −2, −1, 0, 1, 2, …'),Y('ऋणात्मक संख्या: शून्य से कम संख्या।','Negative number: less than zero.'),Y('योज्य प्रतिलोम: संख्या का उल्टा (5 का −5)।','Additive inverse: opposite of a number (−5 for 5).'),Y('चिह्न नियम: गुणा-भाग में + और − के नियम।','Sign rules: rules of + and − in multiply-divide.'),Y('संख्या रेखा: पूर्णांक दिखाने वाली रेखा।','Number line: a line showing integers.')],
 [Q(Y('(−3) × (−4) = ?','(−3) × (−4) = ?'),S('12','−12','7','−7'),0,Y('ऋण × ऋण = धन।','Negative × negative = positive.')),
  Q(Y('(−3) × 4 = ?','(−3) × 4 = ?'),S('−12','12','1','−7'),0,Y('अलग चिह्न → ऋण।','Different signs → negative.')),
  Q(Y('5 − (−2) = ?','5 − (−2) = ?'),S('7','3','−7','−3'),0,Y('5 + 2 = 7।','5 + 2 = 7.')),
  Q(Y('(−20) ÷ 5 = ?','(−20) ÷ 5 = ?'),S('−4','4','−15','25'),0,Y('अलग चिह्न → ऋण।','Different signs → negative.')),
  Q(Y('(−36) ÷ (−4) = ?','(−36) ÷ (−4) = ?'),S('9','−9','−40','32'),0,Y('एक जैसे चिह्न → धन।','Same signs → positive.')),
  Q(Y('(−4) + (−6) = ?','(−4) + (−6) = ?'),S('−10','10','2','−2'),0,Y('दोनों ऋण जोड़ो।','Add both negatives.')),
  Q(Y('(−5) × 3 + (−2) × (−4) = ?','(−5) × 3 + (−2) × (−4) = ?'),S('−7','7','−23','23'),0,Y('−15 + 8 = −7।','−15 + 8 = −7.')),
  Q(Y('4°C से 5 घंटे तक हर घंटे 2°C गिरा। अब:','From 4°C it fell 2°C each hour for 5 hours. Now:'),S('−6°C','6°C','−10°C','14°C'),0,Y('4 − 10 = −6।','4 − 10 = −6.')),
  Q(Y('ऋण संख्याओं के नियम लिखने वाले प्राचीन भारतीय गणितज्ञ:','Ancient Indian mathematician who wrote rules for negative numbers:'),M(['ब्रह्मगुप्त','Brahmagupta'],['तुलसीदास','Tulsidas'],['चाणक्य','Chanakya'],['कालिदास','Kalidasa']),0,Y('7वीं सदी में।','In the 7th century.')),
  Q(Y('(−1) × (−1) × (−1) = ?','(−1) × (−1) × (−1) = ?'),S('−1','1','3','−3'),0,Y('तीन ऋण → ऋण।','Three negatives → negative.')),
  Q(Y('7 का योज्य प्रतिलोम:','Additive inverse of 7:'),S('−7','7','1/7','0'),0,Y('7 + (−7) = 0।','7 + (−7) = 0.'))]);

L('7-maths-11',[
 Y('गुणनखंड: वे संख्याएँ जो किसी संख्या को पूरा बाँटें (12 के गुणनखंड: 1, 2, 3, 4, 6, 12)। गुणज: संख्या की पहाड़े वाली संख्याएँ (4 के गुणज: 4, 8, 12, 16...)।','Factors: numbers that divide a number exactly (factors of 12: 1, 2, 3, 4, 6, 12). Multiples: numbers in a number\'s table (multiples of 4: 4, 8, 12, 16...).'),
 Y('म.स. (HCF, महत्तम समापवर्तक): दो या अधिक संख्याओं का सबसे बड़ा साझा गुणनखंड। 12 और 18 का HCF = 6। इसे GCD भी कहते हैं।','HCF (highest common factor): the largest factor shared by two or more numbers. HCF of 12 and 18 = 6. Also called GCD.'),
 Y('ल.स. (LCM, लघुत्तम समापवर्त्य): सबसे छोटा साझा गुणज। 4 और 6 का LCM = 12।','LCM (least common multiple): the smallest shared multiple. LCM of 4 and 6 = 12.'),
 Y('अभाज्य गुणनखंडन: संख्या को अभाज्य संख्याओं के गुणा में लिखना: 72 = 2 × 2 × 2 × 3 × 3। HCF: साझा अभाज्य, सबसे कम घात के साथ। LCM: सभी अभाज्य, सबसे ज़्यादा घात के साथ।','Prime factorisation: writing a number as a product of primes: 72 = 2 × 2 × 2 × 3 × 3. HCF: shared primes with the lowest power. LCM: all primes with the highest power.'),
 Y('ज़रूरी गुण: दो संख्याओं a और b के लिए HCF × LCM = a × b। सवाल पहचानो: "बराबर समूह/सबसे बड़ा नाप" → HCF; "फिर से एक साथ कब" → LCM।','Important property: for two numbers a and b, HCF × LCM = a × b. Identify questions: "equal groups/largest measure" → HCF; "when together again" → LCM.')
],[
 Y('उदाहरण (HCF): 24 = 2×2×2×3, 180 = 2×2×3×3×5। साझा: 2×2×3 = 12। HCF = 12।','Example (HCF): 24 = 2×2×2×3, 180 = 2×2×3×3×5. Shared: 2×2×3 = 12. HCF = 12.'),
 Y('उदाहरण (LCM): दो घंटियाँ 6 मिनट और 8 मिनट पर बजती हैं। एक साथ बजने के बाद फिर कब साथ बजेंगी? LCM(6, 8) = 24 मिनट बाद।','Example (LCM): two bells ring every 6 and 8 minutes. After ringing together, when will they ring together again? LCM(6, 8) = after 24 minutes.'),
 Y('उदाहरण (गुण): 12 और 18: HCF = 6, LCM = 36। जाँच: 6 × 36 = 216 = 12 × 18। सही।','Example (property): 12 and 18: HCF = 6, LCM = 36. Check: 6 × 36 = 216 = 12 × 18. Correct.')
],
 Y('HCF = सबसे बड़ा साझा गुणनखंड; LCM = सबसे छोटा साझा गुणज। HCF × LCM = a × b। बराबर बाँटना → HCF; फिर साथ → LCM।','HCF = largest common factor; LCM = smallest common multiple. HCF × LCM = a × b. Equal sharing → HCF; together again → LCM.'),
 [Y('गुणनखंड: पूरी तरह बाँटने वाली संख्या।','Factor: a number that divides exactly.'),Y('गुणज: पहाड़े की संख्या।','Multiple: a number in the table.'),Y('HCF: महत्तम समापवर्तक।','HCF: highest common factor.'),Y('LCM: लघुत्तम समापवर्त्य।','LCM: least common multiple.'),Y('अभाज्य संख्या: जिसके केवल दो गुणनखंड (1 और खुद)।','Prime number: only two factors (1 and itself).')],
 [Q(Y('12 और 18 का HCF:','HCF of 12 and 18:'),S('6','36','3','2'),0,Y('साझा गुणनखंडों में सबसे बड़ा 6।','Largest common factor is 6.')),
  Q(Y('4 और 6 का LCM:','LCM of 4 and 6:'),S('12','24','2','10'),0,Y('4, 8, 12 / 6, 12 → 12।','4, 8, 12 / 6, 12 → 12.')),
  Q(Y('24 और 180 का HCF:','HCF of 24 and 180:'),S('12','6','24','360'),0,Y('2×2×3 = 12।','2×2×3 = 12.')),
  Q(Y('6 और 8 मिनट पर बजने वाली घंटियाँ फिर साथ बजेंगी:','Bells ringing every 6 and 8 minutes ring together again after:'),M(['24 मिनट','24 minutes'],['14 मिनट','14 minutes'],['48 मिनट','48 minutes'],['2 मिनट','2 minutes']),0,Y('LCM(6, 8) = 24।','LCM(6, 8) = 24.')),
  Q(Y('HCF × LCM = ?','HCF × LCM = ?'),M(['दोनों संख्याओं का गुणनफल','product of the two numbers'],['योग','their sum'],['अंतर','their difference'],['1','1']),0,Y('a × b।','a × b.')),
  Q(Y('72 का अभाज्य गुणनखंडन:','Prime factorisation of 72:'),S('2×2×2×3×3','2×36','8×9','2×3×12'),0,Y('केवल अभाज्य संख्याएँ।','Only primes.')),
  Q(Y('दो अलग अभाज्य संख्याओं 5 और 7 का LCM:','LCM of two different primes 5 and 7:'),S('35','1','12','5'),0,Y('साझा गुणनखंड नहीं, LCM = 5 × 7।','No common factor, LCM = 5 × 7.')),
  Q(Y('"बराबर समूहों में सबसे बड़ा समूह" वाले सवाल में चाहिए:','"Largest equal groups" questions need:'),S('HCF','LCM','योग / sum','अंतर / difference'),0,Y('साझा सबसे बड़ा गुणनखंड।','Largest common factor.')),
  Q(Y('5 और 7 का HCF:','HCF of 5 and 7:'),S('1','35','5','7'),0,Y('केवल 1 साझा है।','Only 1 is common.')),
  Q(Y('12 और 18 का LCM:','LCM of 12 and 18:'),S('36','6','216','72'),0,Y('216 ÷ 6 = 36।','216 ÷ 6 = 36.')),
  Q(Y('8 के गुणनखंड:','Factors of 8:'),S('1, 2, 4, 8','8, 16, 24','2, 4','1, 8'),0,Y('8 को पूरा बाँटने वाली संख्याएँ।','Numbers dividing 8 exactly.'))]);

L('7-maths-12',[
 Y('दशमलव का गुणा: पहले बिंदु हटाकर पूर्ण संख्याओं की तरह गुणा करो, फिर दोनों संख्याओं के दशमलव अंकों की गिनती जोड़कर उत्तर में उतने अंक बिंदु के बाद रखो। 1.2 × 0.3: 12 × 3 = 36, अंक 1 + 1 = 2 → 0.36।','Multiplying decimals: first multiply like whole numbers ignoring points, then count decimal places in both numbers and put that many places after the point. 1.2 × 0.3: 12 × 3 = 36, places 1 + 1 = 2 → 0.36.'),
 Y('10, 100, 1000 से गुणा: बिंदु 1, 2, 3 स्थान दाईं ओर। 3.456 × 100 = 345.6। 10, 100 से भाग: बिंदु बाईं ओर। 45.6 ÷ 10 = 4.56।','Multiplying by 10, 100, 1000: point moves 1, 2, 3 places right. 3.456 × 100 = 345.6. Dividing by 10, 100: point moves left. 45.6 ÷ 10 = 4.56.'),
 Y('क्या गुणनफल हमेशा बड़ा होता है? नहीं! 0 और 1 के बीच की संख्या से गुणा करने पर उत्तर छोटा: 8 × 0.5 = 4। 1 से गुणा → वही; 1 से बड़ी से गुणा → बड़ा।','Is the product always bigger? No! Multiplying by a number between 0 and 1 makes it smaller: 8 × 0.5 = 4. By 1 → same; by more than 1 → bigger.'),
 Y('दशमलव भाजक से भाग: भाज्य और भाजक दोनों को 10, 100... से गुणा करके भाजक को पूर्ण संख्या बनाओ। 4.8 ÷ 0.6 = 48 ÷ 6 = 8।','Dividing by a decimal: multiply both dividend and divisor by 10, 100... to make the divisor a whole number. 4.8 ÷ 0.6 = 48 ÷ 6 = 8.'),
 Y('जाँच: भाज्य = भाजक × भागफल + शेष। "देखकर कूदो": पहले अनुमान लगाओ कि उत्तर लगभग कितना होगा, फिर हल करो, ताकि बिंदु की गलती पकड़ी जा सके।','Check: dividend = divisor × quotient + remainder. "Look before you leap": first estimate roughly what the answer should be, then solve, so mistakes with the point can be caught.')
],[
 Y('उदाहरण: मीनू ने ₹15.50 की 4 कॉपियाँ और ₹2.75 के 3 रबर खरीदे। कुल = 4 × 15.50 + 3 × 2.75 = 62 + 8.25 = ₹70.25।','Example: Meenu buys 4 notebooks at ₹15.50 and 3 erasers at ₹2.75. Total = 4 × 15.50 + 3 × 2.75 = 62 + 8.25 = ₹70.25.'),
 Y('उदाहरण: 4 m लंबी लकड़ी को 5 बराबर टुकड़ों में काटा। हर टुकड़ा = 4 ÷ 5 = 0.8 m।','Example: a 4 m wooden block is cut into 5 equal pieces. Each piece = 4 ÷ 5 = 0.8 m.'),
 Y('उदाहरण: 2.5 kg चावल ₹42.40 प्रति kg। दाम = 2.5 × 42.40 = ₹106। (अनुमान: 2.5 × 40 = 100, उत्तर पास है।)','Example: 2.5 kg rice at ₹42.40 per kg. Cost = 2.5 × 42.40 = ₹106. (Estimate: 2.5 × 40 = 100, answer is close.)')
],
 Y('गुणा: बिंदु हटाओ, गुणा करो, कुल दशमलव अंक गिनकर बिंदु लगाओ। ×10 → बिंदु दाएँ; ÷10 → बाएँ। 0-1 के बीच से गुणा → छोटा। दशमलव भाजक को पूर्ण बनाओ।','Multiply: drop points, multiply, count total decimal places. ×10 → point right; ÷10 → left. Multiplying by 0-1 → smaller. Make a decimal divisor whole.'),
 [Y('दशमलव स्थान: बिंदु के बाद के अंक।','Decimal places: digits after the point.'),Y('भाज्य: जिसे बाँटा जाए।','Dividend: number being divided.'),Y('भाजक: जिससे बाँटा जाए।','Divisor: number dividing.'),Y('भागफल: भाग का उत्तर।','Quotient: answer of division.'),Y('शेष: बचा हुआ भाग।','Remainder: what is left over.')],
 [Q(Y('1.2 × 0.3 = ?','1.2 × 0.3 = ?'),S('0.36','3.6','0.036','36'),0,Y('12 × 3 = 36, दो दशमलव स्थान।','12 × 3 = 36, two places.')),
  Q(Y('3.456 × 100 = ?','3.456 × 100 = ?'),S('345.6','34.56','3456','0.03456'),0,Y('बिंदु 2 स्थान दाएँ।','Point 2 places right.')),
  Q(Y('45.6 ÷ 10 = ?','45.6 ÷ 10 = ?'),S('4.56','456','0.456','45.06'),0,Y('बिंदु 1 स्थान बाएँ।','Point 1 place left.')),
  Q(Y('8 × 0.5 = ?','8 × 0.5 = ?'),S('4','40','0.4','8.5'),0,Y('1 से छोटी संख्या से गुणा → छोटा।','Multiplying by < 1 → smaller.')),
  Q(Y('4.8 ÷ 0.6 = ?','4.8 ÷ 0.6 = ?'),S('8','0.8','80','2.88'),0,Y('48 ÷ 6 = 8।','48 ÷ 6 = 8.')),
  Q(Y('4 ÷ 5 = ?','4 ÷ 5 = ?'),S('0.8','1.25','0.08','8'),0,Y('4/5 = 8/10।','4/5 = 8/10.')),
  Q(Y('4 × 15.50 + 3 × 2.75 = ?','4 × 15.50 + 3 × 2.75 = ?'),S('70.25','62.75','68.25','70.50'),0,Y('62 + 8.25।','62 + 8.25.')),
  Q(Y('0.2 × 0.4 = ?','0.2 × 0.4 = ?'),S('0.08','0.8','8','0.008'),0,Y('2 × 4 = 8, दो दशमलव स्थान।','2 × 4 = 8, two places.')),
  Q(Y('किससे गुणा करने पर संख्या वही रहती है?','Multiplying by which keeps a number the same?'),S('1','0','0.1','10'),0,Y('1 तत्समक है।','1 is the identity.')),
  Q(Y('2.5 × 42.40 = ?','2.5 × 42.40 = ?'),S('106','10.6','1060','84.8'),0,Y('अनुमान 100 के पास।','Estimate near 100.')),
  Q(Y('भाग की जाँच का सूत्र:','Formula to check division:'),M(['भाज्य = भाजक × भागफल + शेष','dividend = divisor × quotient + remainder'],['भाजक = भाज्य + शेष','divisor = dividend + remainder'],['भागफल = भाज्य × भाजक','quotient = dividend × divisor'],['शेष = भाजक','remainder = divisor']),0,Y('इससे उत्तर पक्का होता है।','This confirms the answer.'))]);

L('7-maths-13',[
 Y('सांख्यिकीय प्रश्न: जिसका उत्तर अलग-अलग लोगों के लिए अलग हो और आँकड़े इकट्ठा करने पड़ें, जैसे "हमारी कक्षा के बच्चे रोज़ कितने घंटे सोते हैं?"। "भारत की राजधानी क्या है?" सांख्यिकीय प्रश्न नहीं।','Statistical question: one whose answers vary and need data collection, like "How many hours do children in our class sleep daily?". "What is the capital of India?" is not statistical.'),
 Y('माध्य (औसत) = सभी आँकड़ों का योग ÷ आँकड़ों की संख्या।','Mean (average) = sum of all data ÷ number of data values.'),
 Y('माध्यिका: आँकड़ों को छोटे से बड़े क्रम में लगाकर बीच वाला मान। संख्या सम हो तो बीच के दो मानों का औसत।','Median: the middle value after arranging data from smallest to largest. If the count is even, the average of the two middle values.'),
 Y('बाहरी मान (outlier): जो बाकी आँकड़ों से बहुत दूर हो। यह माध्य को बहुत खींचता है, माध्यिका को कम। इसलिए आमतौर पर माध्य लेते हैं, पर outlier हो तो माध्यिका बेहतर।','Outlier: a value far from the rest. It pulls the mean a lot but the median little. So we usually use the mean, but when there is an outlier the median is better.'),
 Y('बिंदु आलेख (dot plot): संख्या रेखा पर हर मान के लिए एक बिंदु। दंड आरेख में पैमाना (scale) ज़रूर देखो। परिवर्तनशीलता (variability) बताती है कि आँकड़े कितने फैले हैं।','Dot plot: one dot for each value on a number line. In a bar graph, always check the scale. Variability tells how spread out the data are.')
],[
 Y('उदाहरण: 8 बार गेंद उछाली, उछाल: 6, 2, 9, 5, 4, 6, 3, 5। योग = 40, माध्य = 40 ÷ 8 = 5।','Example: a ball bounced in 8 tries: 6, 2, 9, 5, 4, 6, 3, 5. Sum = 40, mean = 40 ÷ 8 = 5.'),
 Y('उदाहरण (माध्यिका): 7, 3, 9, 4, 6 → क्रम: 3, 4, 6, 7, 9 → माध्यिका 6। अगर 3, 4, 6, 8 हो तो माध्यिका = (4 + 6) ÷ 2 = 5।','Example (median): 7, 3, 9, 4, 6 → order: 3, 4, 6, 7, 9 → median 6. For 3, 4, 6, 8 the median = (4 + 6) ÷ 2 = 5.'),
 Y('उदाहरण (outlier): 5 मज़दूरों की दैनिक कमाई ₹400, 420, 410, 430 और मालिक की ₹5000। माध्य = ₹1332 (गुमराह करने वाला); माध्यिका = ₹420 (सही तस्वीर)।','Example (outlier): daily earnings of 5 people ₹400, 420, 410, 430 and the owner ₹5000. Mean = ₹1332 (misleading); median = ₹420 (true picture).')
],
 Y('माध्य = योग ÷ संख्या। माध्यिका = क्रम में बीच वाला। outlier हो तो माध्यिका। सांख्यिकीय प्रश्न के उत्तर बदलते हैं। ग्राफ़ में पैमाना देखो।','Mean = sum ÷ count. Median = middle in order. With an outlier use median. Statistical questions have varying answers. Check the scale in graphs.'),
 [Y('आँकड़े (data): इकट्ठी की गई जानकारी।','Data: collected information.'),Y('माध्य: औसत।','Mean: average.'),Y('माध्यिका: बीच का मान।','Median: middle value.'),Y('बाहरी मान: बहुत अलग मान।','Outlier: a very different value.'),Y('बिंदु आलेख: संख्या रेखा पर बिंदुओं से आँकड़े।','Dot plot: data shown as dots on a number line.')],
 [Q(Y('6, 2, 9, 5, 4, 6, 3, 5 का माध्य:','Mean of 6, 2, 9, 5, 4, 6, 3, 5:'),S('5','6','40','4'),0,Y('40 ÷ 8 = 5।','40 ÷ 8 = 5.')),
  Q(Y('7, 3, 9, 4, 6 की माध्यिका:','Median of 7, 3, 9, 4, 6:'),S('6','9','5.8','4'),0,Y('क्रम: 3, 4, 6, 7, 9।','Order: 3, 4, 6, 7, 9.')),
  Q(Y('3, 4, 6, 8 की माध्यिका:','Median of 3, 4, 6, 8:'),S('5','4','6','21'),0,Y('(4 + 6) ÷ 2 = 5।','(4 + 6) ÷ 2 = 5.')),
  Q(Y('इनमें सांख्यिकीय प्रश्न:','Which is a statistical question?'),M(['कक्षा के बच्चे रोज़ कितना सोते हैं?','How long do children in class sleep daily?'],['भारत की राजधानी क्या है?','What is the capital of India?'],['2 + 2 कितना?','What is 2 + 2?'],['आज कौन-सा दिन है?','What day is it today?']),0,Y('उत्तर अलग-अलग होंगे।','Answers will vary.')),
  Q(Y('outlier किसे ज़्यादा प्रभावित करता है?','An outlier affects more:'),M(['माध्य','mean'],['माध्यिका','median'],['दोनों बराबर','both equally'],['किसी को नहीं','neither']),0,Y('माध्य योग पर निर्भर है।','Mean depends on the sum.')),
  Q(Y('400, 410, 420, 430, 5000 में कौन-सा मान बेहतर तस्वीर देता है?','For 400, 410, 420, 430, 5000, which gives a better picture?'),M(['माध्यिका (420)','median (420)'],['माध्य (1332)','mean (1332)'],['सबसे बड़ा (5000)','largest (5000)'],['सबसे छोटा (400)','smallest (400)']),0,Y('5000 outlier है।','5000 is an outlier.')),
  Q(Y('माध्यिका निकालने से पहले ज़रूरी:','Before finding the median, we must:'),M(['आँकड़ों को क्रम में लगाना','arrange data in order'],['सबको जोड़ना','add all'],['सबसे बड़ा हटाना','remove the largest'],['गुणा करना','multiply']),0,Y('क्रम के बिना बीच का मान गलत।','Without ordering, the middle is wrong.')),
  Q(Y('10, 20, 30 का माध्य:','Mean of 10, 20, 30:'),S('20','60','30','15'),0,Y('60 ÷ 3 = 20।','60 ÷ 3 = 20.')),
  Q(Y('दंड आरेख पढ़ते समय सबसे पहले देखें:','While reading a bar graph, first check:'),M(['पैमाना (scale)','the scale'],['रंग','colours'],['शीर्षक का फ़ॉन्ट','title font'],['कागज़','paper']),0,Y('पैमाना गलत पढ़ा तो सब गलत।','Misreading the scale ruins everything.')),
  Q(Y('बहुत अलग मान कहलाता है:','A value far from the rest is called:'),M(['बाहरी मान (outlier)','outlier'],['माध्य','mean'],['माध्यिका','median'],['पैमाना','scale']),0,Y('यह औसत को बिगाड़ सकता है।','It can distort the average.'))]);

L('7-maths-14',[
 Y('रचना में केवल रूलर (बिना नाप) और परकार (कम्पास) का उपयोग होता है। परकार से बराबर दूरी के बिंदु और चाप बनते हैं।','Constructions use only a ruler (straightedge) and a compass. A compass draws arcs and points at equal distances.'),
 Y('लंब समद्विभाजक: रेखाखंड को बीच से 90° पर काटने वाली रेखा। इस रेखा का हर बिंदु रेखाखंड के दोनों सिरों से बराबर दूरी पर होता है। इससे 90° कोण भी बनता है।','Perpendicular bisector: a line that cuts a segment at its midpoint at 90°. Every point on it is equally far from both ends. It also gives a 90° angle.'),
 Y('कोण समद्विभाजक: कोण को दो बराबर भागों में बाँटने वाली रेखा। बार-बार आधा करने से: 60° → 30° → 15° → 7.5°; 90° → 45° → 22.5°। प्राचीन शुल्ब-सूत्रों में भी ऐसी रचनाएँ (वेदी बनाने के लिए) दी गई हैं।','Angle bisector: a line dividing an angle into two equal parts. Halving again and again: 60° → 30° → 15° → 7.5°; 90° → 45° → 22.5°. The ancient Sulba-Sutras also give such constructions (for building altars).'),
 Y('वृत्त की त्रिज्या को परकार में लेकर परिधि पर 6 बार निशान लगाने से नियमित षट्भुज बनता है; इससे 60° कोण और 6 कोनों वाला तारा भी बनता है।','Marking the radius of a circle 6 times around it with the compass makes a regular hexagon; this also gives a 60° angle and a 6-pointed star.'),
 Y('टाइलिंग (खपरैल/चौका बिछाना): आकृतियों को बिना खाली जगह और बिना एक-दूसरे पर चढ़े पूरे तल पर बिछाना। किसी बिंदु पर मिलने वाले कोणों का योग ठीक 360° होना चाहिए। वर्ग (4 × 90°), समबाहु त्रिभुज (6 × 60°), षट्भुज (3 × 120°) से टाइलिंग होती है। टैनग्राम 7 टुकड़ों की पहेली है।','Tiling: covering a surface with shapes with no gaps and no overlaps. The angles meeting at a point must add up to exactly 360°. Squares (4 × 90°), equilateral triangles (6 × 60°), hexagons (3 × 120°) tile. A tangram is a 7-piece puzzle.')
],[
 Y('उदाहरण: 7.5° का कोण कैसे बनाएँ? 60° बनाओ, उसे आधा करो (30°), फिर आधा (15°), फिर आधा (7.5°)।','Example: how to make a 7.5° angle? Make 60°, bisect it (30°), again (15°), again (7.5°).'),
 Y('उदाहरण: क्या नियमित पंचभुज (हर कोण 108°) से टाइलिंग होगी? 108 × 3 = 324, 108 × 4 = 432; 360 नहीं बनता, इसलिए नहीं।','Example: can regular pentagons (each angle 108°) tile? 108 × 3 = 324, 108 × 4 = 432; 360 is not made, so no.'),
 Y('जीवन में: घर के फ़र्श की चौकोर टाइलें, मधुमक्खी के छत्ते के षट्भुज, मंदिरों की जाली में ज्यामितीय डिज़ाइन।','In life: square floor tiles at home, hexagons in a honeycomb, geometric designs in temple screens.')
],
 Y('रचना = रूलर + परकार। लंब समद्विभाजक: बीच से 90°। कोण समद्विभाजक: कोण आधा। त्रिज्या 6 बार → षट्भुज, 60°। टाइलिंग: एक बिंदु पर कोण = 360°।','Construction = ruler + compass. Perpendicular bisector: 90° at the middle. Angle bisector: halves an angle. Radius 6 times → hexagon, 60°. Tiling: angles at a point = 360°.'),
 [Y('परकार: वृत्त/चाप बनाने का यंत्र।','Compass: tool to draw circles/arcs.'),Y('लंब समद्विभाजक: बीच से समकोण पर काटने वाली रेखा।','Perpendicular bisector: line cutting at the middle at a right angle.'),Y('कोण समद्विभाजक: कोण आधा करने वाली रेखा।','Angle bisector: line halving an angle.'),Y('टाइलिंग (टेसलेशन): बिना खाली जगह आकृतियाँ बिछाना।','Tiling (tessellation): covering with shapes with no gaps.'),Y('शुल्ब-सूत्र: वेदी बनाने की प्राचीन भारतीय ज्यामिति।','Sulba-Sutras: ancient Indian geometry for building altars.')],
 [Q(Y('रचना में किनका उपयोग होता है?','Constructions use:'),M(['रूलर और परकार','ruler and compass'],['केवल चाँदा','only protractor'],['कैंची','scissors'],['कैलकुलेटर','calculator']),0,Y('परंपरागत रचना इन्हीं से।','Traditional constructions use these.')),
  Q(Y('60° को दो बार आधा करने पर:','Halving 60° twice gives:'),S('15°','30°','20°','7.5°'),0,Y('60 → 30 → 15।','60 → 30 → 15.')),
  Q(Y('लंब समद्विभाजक का हर बिंदु:','Every point on a perpendicular bisector is:'),M(['दोनों सिरों से बराबर दूरी पर','equidistant from both ends'],['एक सिरे के पास','near one end'],['रेखाखंड पर','on the segment'],['बहुत दूर','far away']),0,Y('यही इसका खास गुण है।','This is its special property.')),
  Q(Y('त्रिज्या को परिधि पर 6 बार लगाने से बनता है:','Marking the radius 6 times on the circle makes a:'),M(['नियमित षट्भुज','regular hexagon'],['वर्ग','square'],['पंचभुज','pentagon'],['त्रिभुज','triangle']),0,Y('हर भुजा = त्रिज्या।','Each side = radius.')),
  Q(Y('टाइलिंग में एक बिंदु पर कोणों का योग:','In tiling, angles at a point sum to:'),S('360°','180°','90°','270°'),0,Y('पूरा घेरा = 360°।','Full turn = 360°.')),
  Q(Y('किससे टाइलिंग नहीं होगी?','Which cannot tile alone?'),M(['नियमित पंचभुज','regular pentagon'],['वर्ग','square'],['समबाहु त्रिभुज','equilateral triangle'],['नियमित षट्भुज','regular hexagon']),0,Y('108° से 360° नहीं बनता।','108° cannot make 360°.')),
  Q(Y('90° को आधा करने पर:','Halving 90° gives:'),S('45°','30°','60°','22.5°'),0,Y('90 ÷ 2 = 45।','90 ÷ 2 = 45.')),
  Q(Y('मधुमक्खी के छत्ते में कौन-सी आकृति?','Which shape is in a honeycomb?'),M(['षट्भुज','hexagon'],['वर्ग','square'],['वृत्त','circle'],['पंचभुज','pentagon']),0,Y('3 षट्भुज एक बिंदु पर: 3 × 120 = 360।','3 hexagons at a point: 3 × 120 = 360.')),
  Q(Y('टैनग्राम में कितने टुकड़े?','How many pieces in a tangram?'),S('7','5','4','9'),0,Y('7 टुकड़ों से कई आकृतियाँ।','7 pieces make many shapes.')),
  Q(Y('वेदी बनाने की प्राचीन भारतीय ज्यामिति:','Ancient Indian geometry for building altars:'),M(['शुल्ब-सूत्र','Sulba-Sutras'],['अर्थशास्त्र','Arthashastra'],['पंचतंत्र','Panchatantra'],['रामायण','Ramayana']),0,Y('इनमें रस्सी से रचना के तरीके हैं।','They give rope-based constructions.'))]);

L('7-maths-15',[
 Y('समीकरण: बराबर (=) चिह्न वाला कथन जिसमें एक अज्ञात संख्या (अक्षर) हो, जैसे x + 5 = 12। समीकरण तराज़ू जैसा है: दोनों पलड़े बराबर।','Equation: a statement with an equals (=) sign containing an unknown (letter), like x + 5 = 12. An equation is like a balance: both pans are equal.'),
 Y('हल करना: अज्ञात का वह मान ढूँढना जिससे दोनों ओर बराबर हो। नियम: दोनों ओर एक ही काम करो (एक ही संख्या जोड़ो, घटाओ, गुणा करो या भाग दो)।','Solving: finding the value of the unknown that makes both sides equal. Rule: do the same thing to both sides (add, subtract, multiply or divide by the same number).'),
 Y('x + 5 = 12 → दोनों ओर से 5 घटाओ → x = 7। 3x = 18 → दोनों ओर 3 से भाग → x = 6। x/4 = 5 → दोनों ओर 4 से गुणा → x = 20।','x + 5 = 12 → subtract 5 from both sides → x = 7. 3x = 18 → divide both sides by 3 → x = 6. x/4 = 5 → multiply both sides by 4 → x = 20.'),
 Y('दो कदम वाले समीकरण: 2x + 3 = 11 → 2x = 8 → x = 4। जाँच (substitution): 2 × 4 + 3 = 11। सही।','Two-step equations: 2x + 3 = 11 → 2x = 8 → x = 4. Check (substitution): 2 × 4 + 3 = 11. Correct.'),
 Y('शब्द-समस्या को समीकरण में बदलो: अज्ञात को x मानो, वाक्य को गणित में लिखो, हल करो, फिर जाँचो।','Turn word problems into equations: take the unknown as x, write the sentence in maths, solve, then check.')
],[
 Y('उदाहरण: "किसी संख्या का तिगुना और 4 मिलाकर 25 होता है।" 3x + 4 = 25 → 3x = 21 → x = 7।','Example: "Three times a number plus 4 is 25." 3x + 4 = 25 → 3x = 21 → x = 7.'),
 Y('उदाहरण: राजू की उम्र उसकी बहन से 3 साल ज़्यादा है। दोनों की उम्र का योग 27 है। बहन की उम्र x: x + (x + 3) = 27 → 2x = 24 → x = 12। बहन 12, राजू 15।','Example: Raju is 3 years older than his sister. The sum of their ages is 27. Sister\'s age x: x + (x + 3) = 27 → 2x = 24 → x = 12. Sister 12, Raju 15.'),
 Y('उदाहरण: एक पेन ₹p का; 5 पेन ₹60 के। 5p = 60 → p = 12। एक पेन ₹12 का।','Example: a pen costs ₹p; 5 pens cost ₹60. 5p = 60 → p = 12. One pen costs ₹12.')
],
 Y('समीकरण = तराज़ू। दोनों ओर एक ही काम। x + a = b → x = b − a; ax = b → x = b ÷ a। हल के बाद जाँचो।','Equation = balance. Same operation on both sides. x + a = b → x = b − a; ax = b → x = b ÷ a. Check after solving.'),
 [Y('समीकरण: = चिह्न वाला कथन जिसमें अज्ञात हो।','Equation: a statement with = and an unknown.'),Y('अज्ञात/चर: जिसका मान ढूँढना है।','Unknown/variable: the value to find.'),Y('हल: वह मान जो समीकरण को सही करे।','Solution: the value that makes the equation true.'),Y('पक्ष: = के बाएँ और दाएँ हिस्से।','Sides: left and right parts of =.'),Y('जाँच: हल को वापस रखकर देखना।','Check: putting the answer back in.')],
 [Q(Y('x + 5 = 12 हो तो x = ?','If x + 5 = 12, x = ?'),S('7','17','5','12'),0,Y('12 − 5 = 7।','12 − 5 = 7.')),
  Q(Y('3x = 18 हो तो x = ?','If 3x = 18, x = ?'),S('6','54','15','21'),0,Y('18 ÷ 3 = 6।','18 ÷ 3 = 6.')),
  Q(Y('x/4 = 5 हो तो x = ?','If x/4 = 5, x = ?'),S('20','9','1.25','1'),0,Y('5 × 4 = 20।','5 × 4 = 20.')),
  Q(Y('2x + 3 = 11 हो तो x = ?','If 2x + 3 = 11, x = ?'),S('4','7','5.5','8'),0,Y('2x = 8।','2x = 8.')),
  Q(Y('"संख्या का तिगुना और 4 = 25": संख्या?','"Three times a number plus 4 = 25": number?'),S('7','9','29','21'),0,Y('3x = 21।','3x = 21.')),
  Q(Y('5 पेन ₹60 के; एक पेन:','5 pens cost ₹60; one pen:'),S('₹12','₹55','₹300','₹65'),0,Y('5p = 60।','5p = 60.')),
  Q(Y('समीकरण हल करने का नियम:','Rule for solving equations:'),M(['दोनों ओर एक ही काम करो','do the same to both sides'],['केवल बाएँ बदलो','change only left'],['केवल दाएँ बदलो','change only right'],['अंदाज़ा लगाओ','just guess']),0,Y('तराज़ू संतुलित रहना चाहिए।','The balance must stay equal.')),
  Q(Y('x − 8 = 2 हो तो x = ?','If x − 8 = 2, x = ?'),S('10','6','−6','16'),0,Y('दोनों ओर 8 जोड़ो।','Add 8 to both sides.')),
  Q(Y('दो उम्रों का योग 27, एक दूसरी से 3 ज़्यादा। छोटी उम्र:','Two ages sum to 27, one is 3 more. Smaller age:'),S('12','15','13','24'),0,Y('2x + 3 = 27 → x = 12।','2x + 3 = 27 → x = 12.')),
  Q(Y('4x − 4 = 12 हो तो x = ?','If 4x − 4 = 12, x = ?'),S('4','2','3','16'),0,Y('4x = 16।','4x = 16.')),
  Q(Y('इनमें समीकरण कौन है?','Which is an equation?'),S('2x + 1 = 9','2x + 1','5 > 3','x'),0,Y('= चिह्न और अज्ञात दोनों हैं।','Has both = and an unknown.'))]);
})();
