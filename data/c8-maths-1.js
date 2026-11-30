// Class 8 Maths (NCERT Ganita Prakash Part I): chapters 1-7.
(function(){const L=(k,n,e,y,t,q)=>{CH[k]={notes:n,ex:e,key:y,terms:t,quiz:q}};
const Y=(a,b)=>[a,b];
const S=(...p)=>[p,p];
const M=(...p)=>[p.map(x=>x[0]),p.map(x=>x[1])];

L('8-maths-1',[
 Y('किसी संख्या को उसी से गुणा करें तो वर्ग मिलता है: n² = n × n। जैसे 7² = 49। 1, 4, 9, 16, 25, … पूर्ण वर्ग हैं। इन्हें बिंदुओं से वर्गाकार में सजा सकते हैं।','Multiplying a number by itself gives its square: n² = n × n, e.g. 7² = 49. 1, 4, 9, 16, 25, … are perfect squares. They can be arranged as dots in a square.'),
 Y('पूर्ण वर्ग का इकाई अंक हमेशा 0, 1, 4, 5, 6 या 9 होता है। जिस संख्या का इकाई अंक 2, 3, 7 या 8 हो, वह पूर्ण वर्ग नहीं हो सकती। पहली n विषम संख्याओं का योग = n² (1+3+5+7 = 16 = 4²)।','The units digit of a perfect square is always 0, 1, 4, 5, 6 or 9. A number ending in 2, 3, 7 or 8 cannot be a perfect square. Sum of the first n odd numbers = n² (1+3+5+7 = 16 = 4²).'),
 Y('वर्गमूल (√): वह संख्या जिसका वर्ग दी गई संख्या हो। √144 = 12। अभाज्य गुणनखंड से: 144 = 2×2×2×2×3×3; जोड़े बनाओ, हर जोड़े से एक लो: 2×2×3 = 12।','Square root (√): the number whose square is the given number. √144 = 12. By prime factors: 144 = 2×2×2×2×3×3; make pairs, take one from each pair: 2×2×3 = 12.'),
 Y('घन: n³ = n × n × n। 1, 8, 27, 64, 125, 216, … पूर्ण घन हैं। घनमूल (∛): ∛216 = 6। अभाज्य गुणनखंड में तीन-तीन के समूह बनाओ: 216 = (2×2×2)×(3×3×3) → 2×3 = 6।','Cube: n³ = n × n × n. 1, 8, 27, 64, 125, 216, … are perfect cubes. Cube root (∛): ∛216 = 6. Group prime factors in threes: 216 = (2×2×2)×(3×3×3) → 2×3 = 6.'),
 Y('रोचक: 1729 = 1³ + 12³ = 9³ + 10³, दो अलग तरीकों से दो घनों का योग होने वाली सबसे छोटी संख्या (रामानुजन-हार्डी संख्या)। लगातार विषम संख्याओं का योग घन भी देता है: 3+5 = 8 = 2³, 7+9+11 = 27 = 3³।','Fun fact: 1729 = 1³ + 12³ = 9³ + 10³, the smallest number that is a sum of two cubes in two different ways (Ramanujan-Hardy number). Sums of consecutive odd numbers give cubes too: 3+5 = 8 = 2³, 7+9+11 = 27 = 3³.')
],[
 Y('उदाहरण: 324 का वर्गमूल। 324 = 2×2×3×3×3×3 = (2×2)(3×3)(3×3) → √324 = 2×3×3 = 18। जाँच: 18×18 = 324 ✓।','Example: square root of 324. 324 = 2×2×3×3×3×3 = (2×2)(3×3)(3×3) → √324 = 2×3×3 = 18. Check: 18×18 = 324 ✓.'),
 Y('उदाहरण: क्या 72 पूर्ण वर्ग है? 72 = 2×2×2×3×3; एक 2 अकेला बचा, इसलिए नहीं। 2 से गुणा करें: 144 = 12², पूर्ण वर्ग बन गया।','Example: is 72 a perfect square? 72 = 2×2×2×3×3; one 2 is left without a pair, so no. Multiply by 2: 144 = 12², now a perfect square.'),
 Y('उदाहरण (दोहराव से घटाना): √36: 36−1=35, −3=32, −5=27, −7=20, −9=11, −11=0। 6 बार घटाया, इसलिए √36 = 6।','Example (repeated subtraction): √36: 36−1=35, −3=32, −5=27, −7=20, −9=11, −11=0. Subtracted 6 times, so √36 = 6.'),
 Y('उदाहरण: 3375 का घनमूल। 3375 = 3×3×3×5×5×5 → ∛3375 = 3×5 = 15।','Example: cube root of 3375. 3375 = 3×3×3×5×5×5 → ∛3375 = 3×5 = 15.')
],
 Y('n², n³; वर्ग के इकाई अंक 0,1,4,5,6,9; पहली n विषम संख्याओं का योग n²; √ के लिए जोड़े, ∛ के लिए तिकड़ी; 1729।','n², n³; squares end in 0,1,4,5,6,9; sum of first n odd numbers is n²; pairs for √, triplets for ∛; 1729.'),
 [Y('पूर्ण वर्ग: किसी पूर्ण संख्या का वर्ग।','Perfect square: square of a whole number.'),Y('वर्गमूल: जिस संख्या का वर्ग दी गई संख्या हो।','Square root: the number whose square is given.'),Y('पूर्ण घन: किसी पूर्ण संख्या का घन।','Perfect cube: cube of a whole number.'),Y('घनमूल: जिस संख्या का घन दी गई संख्या हो।','Cube root: the number whose cube is given.'),Y('अभाज्य गुणनखंडन: संख्या को अभाज्य संख्याओं के गुणनफल में लिखना।','Prime factorisation: writing a number as a product of primes.')],
 [Q(Y('15² =','15² ='),S('225','215','150','125'),0,Y('15×15।','15×15.')),
  Q(Y('कौन पूर्ण वर्ग नहीं हो सकता?','Which cannot be a perfect square?'),S('1287','1296','1024','961'),0,Y('इकाई अंक 7।','Ends in 7.')),
  Q(Y('√196 =','√196 ='),S('14','16','13','18'),0,Y('14×14 = 196।','14×14 = 196.')),
  Q(Y('1+3+5+7+9 =','1+3+5+7+9 ='),S('25','20','30','16'),0,Y('5² = 25।','5² = 25.')),
  Q(Y('∛512 =','∛512 ='),S('8','6','9','7'),0,Y('8×8×8 = 512।','8×8×8 = 512.')),
  Q(Y('6³ =','6³ ='),S('216','36','18','196'),0,Y('6×6×6।','6×6×6.')),
  Q(Y('रामानुजन-हार्डी संख्या:','Ramanujan-Hardy number:'),S('1729','1728','1000','1331'),0,Y('1³+12³ = 9³+10³।','1³+12³ = 9³+10³.')),
  Q(Y('72 को पूर्ण वर्ग बनाने के लिए सबसे छोटी गुणा करने वाली संख्या:','Smallest number to multiply 72 to make a perfect square:'),S('2','3','4','6'),0,Y('72×2 = 144।','72×2 = 144.')),
  Q(Y('√ (एक पूर्ण वर्ग जिसका इकाई अंक 1 है) का इकाई अंक हो सकता है:','A square ending in 1 can have a root ending in:'),M(['1 या 9','1 or 9'],['3 या 7','3 or 7'],['5','5'],['2 या 8','2 or 8']),0,Y('1² = 1, 9² = 81।','1² = 1, 9² = 81.')),
  Q(Y('20² =','20² ='),S('400','40','200','4000'),0,Y('शून्य दोगुने।','Zeros double.')),
  Q(Y('∛3375 =','∛3375 ='),S('15','25','35','13'),0,Y('3×5 = 15।','3×5 = 15.')),
  Q(Y('7+9+11 =','7+9+11 ='),M(['3³','3³'],['2³','2³'],['4²','4²'],['5²','5²']),0,Y('27 = 3³।','27 = 3³.'))]);

L('8-maths-2',[
 Y('घात (exponent) बार-बार गुणा का छोटा रूप है: 2⁵ = 2×2×2×2×2 = 32। यहाँ 2 आधार, 5 घातांक।','A power (exponent) is short for repeated multiplication: 2⁵ = 2×2×2×2×2 = 32. Here 2 is the base, 5 the exponent.'),
 Y('घातांक के नियम: aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; (ab)ⁿ = aⁿbⁿ; a⁰ = 1 (a ≠ 0)।','Laws of exponents: aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; (ab)ⁿ = aⁿbⁿ; a⁰ = 1 (a ≠ 0).'),
 Y('ऋणात्मक घातांक: a⁻ⁿ = 1/aⁿ। जैसे 10⁻² = 1/100 = 0.01।','Negative exponents: a⁻ⁿ = 1/aⁿ, e.g. 10⁻² = 1/100 = 0.01.'),
 Y('दोगुना होने की ताकत: कागज़ को हर बार मोड़ने से मोटाई दोगुनी होती है; 10 बार में 2¹⁰ = 1024 गुना! घातांकीय वृद्धि बहुत तेज़ होती है।','Power of doubling: folding paper doubles its thickness each time; after 10 folds it is 2¹⁰ = 1024 times! Exponential growth is very fast.'),
 Y('बहुत बड़ी/छोटी संख्याएँ वैज्ञानिक संकेतन में: a × 10ⁿ, जहाँ 1 ≤ a < 10। जैसे पृथ्वी से सूर्य की दूरी ≈ 150,000,000 km = 1.5 × 10⁸ km।','Very large/small numbers in scientific notation: a × 10ⁿ, where 1 ≤ a < 10. E.g. Earth-Sun distance ≈ 150,000,000 km = 1.5 × 10⁸ km.')
],[
 Y('उदाहरण: 3⁴ × 3² ÷ 3³ = 3⁴⁺²⁻³ = 3³ = 27।','Example: 3⁴ × 3² ÷ 3³ = 3⁴⁺²⁻³ = 3³ = 27.'),
 Y('उदाहरण: (2³)² = 2⁶ = 64; (5×2)³ = 5³ × 2³ = 125 × 8 = 1000 = 10³।','Example: (2³)² = 2⁶ = 64; (5×2)³ = 5³ × 2³ = 125 × 8 = 1000 = 10³.'),
 Y('उदाहरण: 0.00045 को वैज्ञानिक संकेतन में: 4.5 × 10⁻⁴। और 7,20,00,000 = 7.2 × 10⁷।','Example: 0.00045 in scientific notation: 4.5 × 10⁻⁴. And 72,000,000 = 7.2 × 10⁷.')
],
 Y('aᵐ·aⁿ = aᵐ⁺ⁿ, aᵐ/aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1, a⁻ⁿ = 1/aⁿ; वैज्ञानिक संकेतन a × 10ⁿ (1 ≤ a < 10)।','aᵐ·aⁿ = aᵐ⁺ⁿ, aᵐ/aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1, a⁻ⁿ = 1/aⁿ; scientific notation a × 10ⁿ (1 ≤ a < 10).'),
 [Y('आधार: जिस संख्या को बार-बार गुणा करते हैं।','Base: the number multiplied repeatedly.'),Y('घातांक: कितनी बार गुणा करना है।','Exponent: how many times to multiply.'),Y('ऋणात्मक घातांक: व्युत्क्रम दिखाने वाला घातांक।','Negative exponent: shows a reciprocal.'),Y('वैज्ञानिक संकेतन: a × 10ⁿ के रूप में संख्या।','Scientific notation: a number written as a × 10ⁿ.'),Y('घातांकीय वृद्धि: हर कदम पर उसी गुना बढ़ना।','Exponential growth: growing by the same factor each step.')],
 [Q(Y('2⁵ =','2⁵ ='),S('32','10','25','64'),0,Y('2×2×2×2×2।','2×2×2×2×2.')),
  Q(Y('7⁰ =','7⁰ ='),S('1','0','7','70'),0,Y('a⁰ = 1।','a⁰ = 1.')),
  Q(Y('5³ × 5² =','5³ × 5² ='),S('5⁵','5⁶','25⁵','5¹'),0,Y('घात जोड़ें।','Add powers.')),
  Q(Y('(3²)³ =','(3²)³ ='),S('3⁶','3⁵','9⁵','3⁸'),0,Y('घात गुणा करें।','Multiply powers.')),
  Q(Y('10⁻³ =','10⁻³ ='),S('0.001','1000','−1000','0.01'),0,Y('1/1000।','1/1000.')),
  Q(Y('4,50,000 का वैज्ञानिक संकेतन:','Scientific notation of 450,000:'),S('4.5 × 10⁵','45 × 10⁴','4.5 × 10⁴','0.45 × 10⁶'),0,Y('1 ≤ a < 10।','1 ≤ a < 10.')),
  Q(Y('2¹⁰ =','2¹⁰ ='),S('1024','1000','512','2048'),0,Y('10 बार दोगुना।','Doubling 10 times.')),
  Q(Y('6⁸ ÷ 6⁵ =','6⁸ ÷ 6⁵ ='),S('6³','6¹³','1³','6⁴⁰'),0,Y('घात घटाएँ।','Subtract powers.')),
  Q(Y('2⁻³ =','2⁻³ ='),S('1/8','−8','−6','8'),0,Y('1/2³।','1/2³.')),
  Q(Y('(2×5)⁴ =','(2×5)⁴ ='),S('10000','1000','40','100'),0,Y('10⁴।','10⁴.')),
  Q(Y('3.2 × 10³ =','3.2 × 10³ ='),S('3200','320','32000','0.0032'),0,Y('दशमलव 3 स्थान दाएँ।','Move decimal 3 places right.'))]);

L('8-maths-3',[
 Y('गिनती की कहानी: पुराने लोग हड्डी पर निशान (टैली), पत्थर, गाँठ वाली रस्सी से गिनते थे। फिर संख्याओं के लिए चिह्न बने।','Story of counting: early people counted with tally marks on bones, pebbles and knotted ropes. Later symbols for numbers were made.'),
 Y('अलग-अलग सभ्यताओं की पद्धतियाँ: मिस्र (10, 100, 1000 के लिए अलग चित्र), रोमन (I, V, X, L, C, D, M; स्थान का मान नहीं), मेसोपोटामिया (आधार 60, आज भी 60 सेकंड = 1 मिनट), माया (आधार 20)।','Systems of different civilisations: Egyptian (separate pictures for 10, 100, 1000), Roman (I, V, X, L, C, D, M; no place value), Mesopotamian (base 60, still used: 60 seconds = 1 minute), Mayan (base 20).'),
 Y('भारत की देन: 10 अंकों (0-9) वाली स्थानीय मान पद्धति और शून्य एक संख्या के रूप में। ब्रह्मगुप्त (628 ई.) ने शून्य से जोड़-घटाने के नियम दिए। यही पद्धति अरबों के ज़रिए यूरोप पहुँची ("हिंदू-अरबी अंक")।','India\'s gift: the place-value system with 10 digits (0-9) and zero as a number. Brahmagupta (628 CE) gave rules for adding and subtracting with zero. This system reached Europe through the Arabs ("Hindu-Arabic numerals").'),
 Y('स्थानीय मान: अंक की कीमत उसकी जगह पर निर्भर: 555 में पहला 5 = 500, दूसरा = 50, तीसरा = 5। शून्य खाली जगह दिखाता है: 505 ≠ 55।','Place value: a digit\'s value depends on its place: in 555 the first 5 = 500, the second = 50, the third = 5. Zero shows an empty place: 505 ≠ 55.'),
 Y('दूसरे आधार: आधार 2 (द्विआधारी) में सिर्फ़ 0 और 1; कंप्यूटर इसी में काम करता है। जैसे (101)₂ = 1×4 + 0×2 + 1×1 = 5।','Other bases: base 2 (binary) uses only 0 and 1; computers work in it. E.g. (101)₂ = 1×4 + 0×2 + 1×1 = 5.')
],[
 Y('उदाहरण (रोमन): XIV = 10 + (5 − 1) = 14; XL = 50 − 10 = 40; MMXXVI = 2026।','Example (Roman): XIV = 10 + (5 − 1) = 14; XL = 50 − 10 = 40; MMXXVI = 2026.'),
 Y('उदाहरण (द्विआधारी): (1101)₂ = 8 + 4 + 0 + 1 = 13। और 6 = 4 + 2 = (110)₂।','Example (binary): (1101)₂ = 8 + 4 + 0 + 1 = 13. And 6 = 4 + 2 = (110)₂.'),
 Y('उदाहरण (आधार 60): 2 घंटे 15 मिनट = 2×60 + 15 = 135 मिनट।','Example (base 60): 2 hours 15 minutes = 2×60 + 15 = 135 minutes.')
],
 Y('टैली → चिह्न → स्थानीय मान। रोमन में स्थान मान नहीं; मेसोपोटामिया आधार 60; माया आधार 20; भारत: 0-9 और शून्य (ब्रह्मगुप्त); कंप्यूटर: आधार 2।','Tally → symbols → place value. Roman has no place value; Mesopotamia base 60; Maya base 20; India: 0-9 and zero (Brahmagupta); computers: base 2.'),
 [Y('संख्या पद्धति: संख्याएँ लिखने और पढ़ने का नियम।','Number system: rules for writing and reading numbers.'),Y('स्थानीय मान: अंक की स्थिति से उसका मान।','Place value: value of a digit by its position.'),Y('आधार: एक स्थान बदलने पर कितने गुना मान बढ़ता है (10, 2, 60…)।','Base: how many times value grows per place (10, 2, 60…).'),Y('द्विआधारी: केवल 0 और 1 वाली पद्धति।','Binary: system with only 0 and 1.'),Y('टैली चिह्न: गिनने के लिए खींची गई रेखाएँ।','Tally marks: lines drawn to count.')],
 [Q(Y('XIX =','XIX ='),S('19','21','9','11'),0,Y('10 + 9।','10 + 9.')),
  Q(Y('शून्य के नियम देने वाले गणितज्ञ:','Mathematician who gave rules for zero:'),M(['ब्रह्मगुप्त','Brahmagupta'],['यूक्लिड','Euclid'],['न्यूटन','Newton'],['पाइथागोरस','Pythagoras']),0,Y('628 ई.।','628 CE.')),
  Q(Y('रोमन पद्धति में क्या नहीं है?','What is missing in Roman numerals?'),M(['स्थानीय मान और शून्य','place value and zero'],['चिह्न','symbols'],['जोड़','addition'],['बड़ी संख्याएँ','large numbers']),0,Y('इसलिए बड़ी गणना कठिन।','So big calculations are hard.')),
  Q(Y('(111)₂ =','(111)₂ ='),S('7','3','111','6'),0,Y('4+2+1।','4+2+1.')),
  Q(Y('60 सेकंड = 1 मिनट किस सभ्यता से?','60 seconds = 1 minute comes from:'),M(['मेसोपोटामिया','Mesopotamia'],['रोम','Rome'],['माया','Maya'],['चीन','China']),0,Y('आधार 60।','Base 60.')),
  Q(Y('3707 में 7 का स्थानीय मान (बायाँ):','Place value of the left 7 in 3707:'),S('700','7','70','7000'),0,Y('सैकड़े का स्थान।','Hundreds place.')),
  Q(Y('कंप्यूटर किस आधार में काम करता है?','Computers work in base:'),S('2','10','60','20'),0,Y('0 और 1।','0 and 1.')),
  Q(Y('माया सभ्यता का आधार:','Mayan base:'),S('20','10','60','2'),0,Y('20।','20.')),
  Q(Y('XL =','XL ='),S('40','60','90','140'),0,Y('50 − 10।','50 − 10.')),
  Q(Y('10 को द्विआधारी में:','10 in binary:'),S('(1010)₂','(1100)₂','(1001)₂','(111)₂'),0,Y('8 + 2।','8 + 2.')),
  Q(Y('3 घंटे 20 मिनट = ? मिनट','3 h 20 min = ? minutes'),S('200','320','180','230'),0,Y('180 + 20।','180 + 20.'))]);

L('8-maths-4',[
 Y('चतुर्भुज: चार भुजाओं, चार कोणों और दो विकर्णों वाली बंद आकृति। किसी भी चतुर्भुज के चारों कोणों का योग 360° होता है (विकर्ण से दो त्रिभुज: 180° + 180°)।','Quadrilateral: a closed figure with four sides, four angles and two diagonals. The four angles of any quadrilateral add up to 360° (a diagonal makes two triangles: 180° + 180°).'),
 Y('समांतर चतुर्भुज: आमने-सामने की भुजाएँ समांतर और बराबर; सम्मुख कोण बराबर; पास के कोणों का योग 180°; विकर्ण एक-दूसरे को समद्विभाजित करते हैं।','Parallelogram: opposite sides parallel and equal; opposite angles equal; adjacent angles add to 180°; diagonals bisect each other.'),
 Y('आयत: सब कोण 90°, विकर्ण बराबर। समचतुर्भुज: चारों भुजाएँ बराबर, विकर्ण एक-दूसरे को 90° पर समद्विभाजित करते हैं। वर्ग: आयत + समचतुर्भुज दोनों के गुण (भुजाएँ बराबर, कोण 90°, विकर्ण बराबर और लंब)।','Rectangle: all angles 90°, diagonals equal. Rhombus: all four sides equal, diagonals bisect each other at 90°. Square: properties of both rectangle and rhombus (equal sides, 90° angles, equal and perpendicular diagonals).'),
 Y('समलंब (ट्रेपेज़ियम): सिर्फ़ एक जोड़ी भुजाएँ समांतर। पतंग (काइट): पास-पास की दो-दो भुजाएँ बराबर; विकर्ण लंब होते हैं।','Trapezium: only one pair of sides parallel. Kite: two pairs of adjacent sides equal; diagonals are perpendicular.'),
 Y('परिवार: हर वर्ग एक आयत भी है और समचतुर्भुज भी; हर आयत और समचतुर्भुज एक समांतर चतुर्भुज है। पर हर आयत वर्ग नहीं।','Family: every square is also a rectangle and a rhombus; every rectangle and rhombus is a parallelogram. But not every rectangle is a square.')
],[
 Y('उदाहरण: एक चतुर्भुज के तीन कोण 80°, 100°, 70° हैं। चौथा = 360 − (80+100+70) = 110°।','Example: three angles of a quadrilateral are 80°, 100°, 70°. Fourth = 360 − (80+100+70) = 110°.'),
 Y('उदाहरण: समांतर चतुर्भुज का एक कोण 65° है। सामने वाला = 65°, पास वाले = 180 − 65 = 115° और 115°।','Example: one angle of a parallelogram is 65°. Opposite = 65°, adjacent = 180 − 65 = 115° and 115°.'),
 Y('उदाहरण: आयत का विकर्ण AC = 10 cm, तो दूसरा विकर्ण BD भी 10 cm, और वे एक-दूसरे को 5 cm-5 cm पर काटते हैं।','Example: rectangle diagonal AC = 10 cm, so the other diagonal BD is also 10 cm, and they cut each other at 5 cm-5 cm.')
],
 Y('कोण योग 360°। समांतर चतुर्भुज: सम्मुख भुजाएँ-कोण बराबर, विकर्ण समद्विभाजित। आयत: 90°, विकर्ण बराबर। समचतुर्भुज: भुजाएँ बराबर, विकर्ण लंब। वर्ग: सब गुण। समलंब: एक जोड़ी समांतर।','Angle sum 360°. Parallelogram: opposite sides and angles equal, diagonals bisect. Rectangle: 90°, equal diagonals. Rhombus: equal sides, perpendicular diagonals. Square: all properties. Trapezium: one pair parallel.'),
 [Y('चतुर्भुज: चार भुजाओं वाली बंद आकृति।','Quadrilateral: a closed four-sided figure.'),Y('विकर्ण: सामने वाले शीर्षों को जोड़ने वाली रेखा।','Diagonal: line joining opposite vertices.'),Y('समद्विभाजन: बराबर दो भागों में काटना।','Bisect: cut into two equal parts.'),Y('समचतुर्भुज: चारों भुजाएँ बराबर वाला चतुर्भुज।','Rhombus: quadrilateral with all sides equal.'),Y('समलंब: एक जोड़ी समांतर भुजाओं वाला चतुर्भुज।','Trapezium: quadrilateral with one pair of parallel sides.'),Y('पतंग: पास-पास की दो-दो बराबर भुजाओं वाला चतुर्भुज।','Kite: quadrilateral with two pairs of equal adjacent sides.')],
 [Q(Y('चतुर्भुज के कोणों का योग:','Angle sum of a quadrilateral:'),S('360°','180°','540°','90°'),0,Y('दो त्रिभुज।','Two triangles.')),
  Q(Y('तीन कोण 90°, 90°, 100°; चौथा:','Three angles 90°, 90°, 100°; fourth:'),S('80°','90°','100°','70°'),0,Y('360 − 280।','360 − 280.')),
  Q(Y('विकर्ण बराबर होते हैं:','Diagonals are equal in a:'),M(['आयत','rectangle'],['समचतुर्भुज','rhombus'],['पतंग','kite'],['समलंब','trapezium']),0,Y('आयत (और वर्ग)।','Rectangle (and square).')),
  Q(Y('विकर्ण 90° पर समद्विभाजित:','Diagonals bisect at 90° in a:'),M(['समचतुर्भुज','rhombus'],['आयत','rectangle'],['समलंब','trapezium'],['कोई नहीं','none']),0,Y('समचतुर्भुज और वर्ग।','Rhombus and square.')),
  Q(Y('समांतर चतुर्भुज में पास के कोणों का योग:','Adjacent angles of a parallelogram add to:'),S('180°','90°','360°','270°'),0,Y('180°।','180°.')),
  Q(Y('सिर्फ़ एक जोड़ी समांतर भुजा:','Only one pair of parallel sides:'),M(['समलंब','trapezium'],['आयत','rectangle'],['वर्ग','square'],['समचतुर्भुज','rhombus']),0,Y('समलंब।','Trapezium.')),
  Q(Y('कौन सही है?','Which is true?'),M(['हर वर्ग आयत है','every square is a rectangle'],['हर आयत वर्ग है','every rectangle is a square'],['हर समलंब वर्ग है','every trapezium is a square'],['हर पतंग आयत है','every kite is a rectangle']),0,Y('वर्ग में आयत के सब गुण।','Square has all rectangle properties.')),
  Q(Y('समांतर चतुर्भुज का एक कोण 70°, सामने वाला:','Parallelogram angle 70°, opposite angle:'),S('70°','110°','90°','20°'),0,Y('सम्मुख कोण बराबर।','Opposite angles equal.')),
  Q(Y('समांतर चतुर्भुज का एक कोण 70°, पास वाला:','Parallelogram angle 70°, adjacent angle:'),S('110°','70°','90°','290°'),0,Y('180 − 70।','180 − 70.')),
  Q(Y('चतुर्भुज में कितने विकर्ण?','Diagonals in a quadrilateral:'),S('2','4','1','3'),0,Y('2।','2.')),
  Q(Y('आयत का एक विकर्ण 12 cm, दूसरा:','Rectangle diagonal 12 cm, the other:'),S('12 cm','6 cm','24 cm','कहा नहीं जा सकता / cannot say'),0,Y('बराबर।','Equal.'))]);

L('8-maths-5',[
 Y('संख्याओं के पैटर्न पहचानना "संख्या का खेल" है। सम + सम = सम, विषम + विषम = सम, सम + विषम = विषम। विषम × विषम = विषम; कोई भी संख्या × सम = सम।','Spotting patterns in numbers is "number play". Even + even = even, odd + odd = even, even + odd = odd. Odd × odd = odd; any number × even = even.'),
 Y('विभाज्यता के नियम: 2 (इकाई अंक सम), 3 (अंकों का योग 3 से विभाज्य), 4 (अंतिम दो अंक 4 से विभाज्य), 5 (इकाई 0 या 5), 6 (2 और 3 दोनों), 8 (अंतिम तीन अंक 8 से), 9 (अंकों का योग 9 से), 10 (इकाई 0)।','Divisibility rules: 2 (units digit even), 3 (digit sum divisible by 3), 4 (last two digits divisible by 4), 5 (ends in 0 or 5), 6 (both 2 and 3), 8 (last three digits by 8), 9 (digit sum by 9), 10 (ends in 0).'),
 Y('11 का नियम: एक छोड़कर अंकों का योग निकालो (विषम स्थानों का योग − सम स्थानों का योग); अंतर 0 या 11 का गुणज हो तो संख्या 11 से विभाज्य।','Rule for 11: find (sum of digits in odd places) − (sum of digits in even places); if the difference is 0 or a multiple of 11, the number is divisible by 11.'),
 Y('शेषफल का खेल: किसी संख्या को 9 से भाग देने पर शेष = उसके अंकों के योग को 9 से भाग देने पर शेष। इससे जोड़-गुणा की जाँच हो सकती है।','Remainder game: the remainder of a number divided by 9 = the remainder of its digit sum divided by 9. This can check additions and multiplications.'),
 Y('अंक पहेलियाँ: अक्षर किसी अंक की जगह (जैसे AB + BA)। 2-अंकीय संख्या 10a + b लिखो। AB + BA = 11(a + b), इसलिए हमेशा 11 से विभाज्य।','Digit puzzles: letters stand for digits (e.g. AB + BA). Write a 2-digit number as 10a + b. AB + BA = 11(a + b), so it is always divisible by 11.')
],[
 Y('उदाहरण: 4,572 क्या 3 और 9 से विभाज्य है? अंक योग = 4+5+7+2 = 18। 18, 3 और 9 दोनों से विभाज्य, इसलिए हाँ।','Example: is 4,572 divisible by 3 and 9? Digit sum = 4+5+7+2 = 18. 18 is divisible by both 3 and 9, so yes.'),
 Y('उदाहरण: 61,919 क्या 11 से विभाज्य? (9+9+6) − (1+1) = 24 − 2 = 22, जो 11 का गुणज है, इसलिए हाँ।','Example: is 61,919 divisible by 11? (9+9+6) − (1+1) = 24 − 2 = 22, a multiple of 11, so yes.'),
 Y('उदाहरण: 47 + 74 = 121 = 11 × 11, और 11(4+7) = 121 ✓।','Example: 47 + 74 = 121 = 11 × 11, and 11(4+7) = 121 ✓.')
],
 Y('सम/विषम नियम; विभाज्यता: 2, 3, 4, 5, 6, 8, 9, 10, 11; 9 से शेष = अंक योग से शेष; 2-अंकीय संख्या = 10a + b।','Even/odd rules; divisibility: 2, 3, 4, 5, 6, 8, 9, 10, 11; remainder by 9 = remainder of digit sum; 2-digit number = 10a + b.'),
 [Y('विभाज्य: पूरा-पूरा बँट जाना, शेष 0।','Divisible: divides exactly, remainder 0.'),Y('गुणज: किसी संख्या को पूर्णांक से गुणा करने पर मिली संख्या।','Multiple: result of multiplying a number by an integer.'),Y('गुणनखंड: जो संख्या दी गई संख्या को पूरा बाँटे।','Factor: a number that divides the given number exactly.'),Y('अंक योग: संख्या के सभी अंकों का योग।','Digit sum: the sum of all digits of a number.'),Y('समता (parity): संख्या सम है या विषम।','Parity: whether a number is even or odd.')],
 [Q(Y('विषम + विषम =','Odd + odd ='),M(['सम','even'],['विषम','odd'],['शून्य','zero'],['कहा नहीं जा सकता','cannot say']),0,Y('3+5 = 8।','3+5 = 8.')),
  Q(Y('3 से विभाज्य:','Divisible by 3:'),S('2,445','2,446','1,001','4,444'),0,Y('अंक योग 15।','Digit sum 15.')),
  Q(Y('4 से विभाज्य:','Divisible by 4:'),S('7,316','7,318','7,322','7,314'),0,Y('16 ÷ 4।','16 ÷ 4.')),
  Q(Y('9 से विभाज्य:','Divisible by 9:'),S('8,163','8,164','8,165','8,166'),0,Y('अंक योग 18।','Digit sum 18.')),
  Q(Y('11 से विभाज्य:','Divisible by 11:'),S('5,192','5,193','5,191','5,194'),0,Y('(2+1) − (9+5) = −11।','(2+1) − (9+5) = −11.')),
  Q(Y('6 से विभाज्य होने के लिए:','To be divisible by 6:'),M(['2 और 3 दोनों से','by both 2 and 3'],['सिर्फ़ 2','only 2'],['सिर्फ़ 3','only 3'],['5 से','by 5']),0,Y('2 × 3 = 6।','2 × 3 = 6.')),
  Q(Y('AB + BA हमेशा किससे विभाज्य?','AB + BA is always divisible by:'),S('11','9','10','7'),0,Y('11(a+b)।','11(a+b).')),
  Q(Y('5,678 को 9 से भाग देने पर शेष:','Remainder of 5,678 ÷ 9:'),S('8','7','0','5'),0,Y('5+6+7+8 = 26 → 26 ÷ 9 शेष 8।','26 → remainder 8.')),
  Q(Y('विषम × विषम =','Odd × odd ='),M(['विषम','odd'],['सम','even'],['शून्य','zero'],['कुछ भी','anything']),0,Y('3×5 = 15।','3×5 = 15.')),
  Q(Y('8 से विभाज्यता के लिए देखते हैं:','For divisibility by 8 check:'),M(['अंतिम तीन अंक','last three digits'],['पहला अंक','first digit'],['अंक योग','digit sum'],['इकाई अंक','units digit']),0,Y('अंतिम तीन अंक।','Last three digits.')),
  Q(Y('कोई भी संख्या × सम =','Any number × even ='),M(['सम','even'],['विषम','odd'],['शून्य','zero'],['कहा नहीं जा सकता','cannot say']),0,Y('2 का गुणनखंड आ जाता है।','A factor 2 comes in.'))]);

L('8-maths-6',[
 Y('बंटन (वितरण) नियम: a(b + c) = ab + ac। जैसे 7 × 23 = 7 × (20 + 3) = 140 + 21 = 161। मन में गुणा का यही राज़ है।','Distributive property: a(b + c) = ab + ac. E.g. 7 × 23 = 7 × (20 + 3) = 140 + 21 = 161. This is the secret of mental multiplication.'),
 Y('दो कोष्ठकों का गुणा: (a + b)(c + d) = ac + ad + bc + bd। हर पद को हर पद से गुणा करो। इसे आयत के क्षेत्रफल के चार टुकड़ों से समझ सकते हैं।','Multiplying two brackets: (a + b)(c + d) = ac + ad + bc + bd. Multiply every term by every term. It can be seen as four pieces of a rectangle\'s area.'),
 Y('सर्वसमिकाएँ (हमेशा सही): (a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²; (a + b)(a − b) = a² − b²।','Identities (always true): (a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²; (a + b)(a − b) = a² − b².'),
 Y('इनसे बड़े गुणा आसान: 102² = (100 + 2)² = 10000 + 400 + 4 = 10404; 98 × 102 = 100² − 2² = 9996।','They make big products easy: 102² = (100 + 2)² = 10000 + 400 + 4 = 10404; 98 × 102 = 100² − 2² = 9996.'),
 Y('बीजीय व्यंजक: पद (term), गुणांक (coefficient), समान पद (like terms)। समान पद ही जोड़े-घटाए जाते हैं: 3x + 5x = 8x, पर 3x + 5y वैसा ही रहता है।','Algebraic expressions: term, coefficient, like terms. Only like terms are added or subtracted: 3x + 5x = 8x, but 3x + 5y stays as it is.')
],[
 Y('उदाहरण: (x + 3)(x + 5) = x² + 5x + 3x + 15 = x² + 8x + 15।','Example: (x + 3)(x + 5) = x² + 5x + 3x + 15 = x² + 8x + 15.'),
 Y('उदाहरण: 49² = (50 − 1)² = 2500 − 100 + 1 = 2401।','Example: 49² = (50 − 1)² = 2500 − 100 + 1 = 2401.'),
 Y('उदाहरण: 53² − 47² = (53 + 47)(53 − 47) = 100 × 6 = 600।','Example: 53² − 47² = (53 + 47)(53 − 47) = 100 × 6 = 600.')
],
 Y('a(b+c) = ab+ac; (a+b)(c+d) = ac+ad+bc+bd; (a±b)² = a² ± 2ab + b²; (a+b)(a−b) = a² − b²।','a(b+c) = ab+ac; (a+b)(c+d) = ac+ad+bc+bd; (a±b)² = a² ± 2ab + b²; (a+b)(a−b) = a² − b².'),
 [Y('बंटन नियम: a(b+c) = ab + ac।','Distributive property: a(b+c) = ab + ac.'),Y('सर्वसमिका: चर के हर मान के लिए सही समीकरण।','Identity: an equation true for every value of the variable.'),Y('पद: व्यंजक का + या − से अलग भाग।','Term: a part of an expression separated by + or −.'),Y('गुणांक: चर के साथ लगी संख्या।','Coefficient: the number attached to a variable.'),Y('समान पद: एक ही चर और घात वाले पद।','Like terms: terms with the same variables and powers.')],
 [Q(Y('8 × 104 =','8 × 104 ='),S('832','812','804','842'),0,Y('800 + 32।','800 + 32.')),
  Q(Y('(a + b)² =','(a + b)² ='),M(['a² + 2ab + b²','a² + 2ab + b²'],['a² + b²','a² + b²'],['a² − 2ab + b²','a² − 2ab + b²'],['2a + 2b','2a + 2b']),0,Y('सर्वसमिका।','Identity.')),
  Q(Y('(x + 2)(x + 4) =','(x + 2)(x + 4) ='),S('x² + 6x + 8','x² + 8x + 6','x² + 8','x² + 6x + 6'),0,Y('x² + 4x + 2x + 8।','x² + 4x + 2x + 8.')),
  Q(Y('101² =','101² ='),S('10201','10101','10001','1021'),0,Y('10000 + 200 + 1।','10000 + 200 + 1.')),
  Q(Y('99 × 101 =','99 × 101 ='),S('9999','10000','9900','10099'),0,Y('100² − 1²।','100² − 1².')),
  Q(Y('(a − b)² =','(a − b)² ='),M(['a² − 2ab + b²','a² − 2ab + b²'],['a² − b²','a² − b²'],['a² + 2ab + b²','a² + 2ab + b²'],['a − b','a − b']),0,Y('सर्वसमिका।','Identity.')),
  Q(Y('55² − 45² =','55² − 45² ='),S('1000','100','10','900'),0,Y('100 × 10।','100 × 10.')),
  Q(Y('5x + 3x − 2x =','5x + 3x − 2x ='),S('6x','10x','6','8x'),0,Y('समान पद।','Like terms.')),
  Q(Y('7xy में गुणांक:','Coefficient in 7xy:'),S('7','x','y','xy'),0,Y('7।','7.')),
  Q(Y('3(2x + 5) =','3(2x + 5) ='),S('6x + 15','6x + 5','5x + 15','2x + 15'),0,Y('बंटन।','Distribute.')),
  Q(Y('48² =','48² ='),S('2304','2404','2204','2340'),0,Y('(50−2)² = 2500 − 200 + 4।','(50−2)² = 2500 − 200 + 4.'))]);

L('8-maths-7',[
 Y('अनुपात दो राशियों की तुलना भाग से करता है: a : b = a/b। दोनों को एक ही संख्या से गुणा/भाग करने पर अनुपात नहीं बदलता: 6 : 9 = 2 : 3।','A ratio compares two quantities by division: a : b = a/b. Multiplying or dividing both by the same number keeps the ratio: 6 : 9 = 2 : 3.'),
 Y('अनुपात में तुलना के लिए दोनों राशियाँ एक ही इकाई में होनी चाहिए: 50 पैसे : 2 रुपये = 50 : 200 = 1 : 4।','For a ratio, both quantities must be in the same unit: 50 paise : 2 rupees = 50 : 200 = 1 : 4.'),
 Y('समानुपात: दो अनुपात बराबर हों तो a : b :: c : d, यानी a × d = b × c (बाहरी पदों का गुणनफल = भीतरी पदों का गुणनफल)।','Proportion: when two ratios are equal, a : b :: c : d, i.e. a × d = b × c (product of extremes = product of means).'),
 Y('ऐकिक विधि: पहले एक इकाई का मान निकालो, फिर ज़रूरी इकाइयों का। प्रत्यक्ष अनुपात में एक बढ़े तो दूसरा भी उसी अनुपात में बढ़ता है (ज़्यादा सामान = ज़्यादा दाम)।','Unitary method: first find the value of one unit, then of the needed units. In direct proportion, when one increases, the other increases in the same ratio (more items = more cost).'),
 Y('किसी राशि को दिए अनुपात में बाँटना: ₹ 600 को 2 : 3 में: कुल भाग 5; पहला = 600 × 2/5 = 240, दूसरा = 360। नक्शे का पैमाना (1 cm = 10 km) और रेसिपी बढ़ाना भी अनुपात है।','Dividing an amount in a ratio: ₹600 in 2 : 3: total parts 5; first = 600 × 2/5 = 240, second = 360. Map scale (1 cm = 10 km) and scaling a recipe also use ratios.')
],[
 Y('उदाहरण: 5 कॉपियाँ ₹ 150 की। 1 कॉपी = 150 ÷ 5 = ₹ 30। 8 कॉपियाँ = 8 × 30 = ₹ 240।','Example: 5 notebooks cost ₹150. 1 notebook = 150 ÷ 5 = ₹30. 8 notebooks = 8 × 30 = ₹240.'),
 Y('उदाहरण: क्या 3 : 4 :: 12 : 16? 3 × 16 = 48, 4 × 12 = 48, बराबर, इसलिए हाँ।','Example: is 3 : 4 :: 12 : 16? 3 × 16 = 48, 4 × 12 = 48, equal, so yes.'),
 Y('उदाहरण: नक्शे पर 1 cm = 25 km। पटना से गया 4 cm दिखे तो असली दूरी ≈ 4 × 25 = 100 km।','Example: on a map 1 cm = 25 km. If Patna to Gaya is 4 cm, the real distance ≈ 4 × 25 = 100 km.')
],
 Y('अनुपात a : b (एक ही इकाई, सरलतम रूप)। समानुपात: a×d = b×c। ऐकिक विधि: पहले 1 का मान। अनुपात में बाँटना: कुल भाग से। पैमाना और रेसिपी।','Ratio a : b (same unit, simplest form). Proportion: a×d = b×c. Unitary method: value of 1 first. Dividing in a ratio: use total parts. Scale and recipes.'),
 [Y('अनुपात: भाग द्वारा दो राशियों की तुलना।','Ratio: comparing two quantities by division.'),Y('समानुपात: दो अनुपातों की समानता।','Proportion: equality of two ratios.'),Y('ऐकिक विधि: पहले एक इकाई का मान निकालने का तरीका।','Unitary method: finding the value of one unit first.'),Y('प्रत्यक्ष अनुपात: एक बढ़े तो दूसरा भी उसी अनुपात में बढ़े।','Direct proportion: both increase in the same ratio.'),Y('पैमाना: नक्शे और असली दूरी का अनुपात।','Scale: ratio of map distance to real distance.')],
 [Q(Y('12 : 18 का सरलतम रूप:','Simplest form of 12 : 18:'),S('2 : 3','3 : 2','4 : 6','6 : 9'),0,Y('6 से भाग।','Divide by 6.')),
  Q(Y('1 m : 25 cm =','1 m : 25 cm ='),S('4 : 1','1 : 25','25 : 1','1 : 4'),0,Y('100 : 25।','100 : 25.')),
  Q(Y('2 : 5 :: x : 20, x =','2 : 5 :: x : 20, x ='),S('8','10','4','50'),0,Y('5x = 40।','5x = 40.')),
  Q(Y('6 पेन ₹ 90, 10 पेन:','6 pens ₹90, 10 pens:'),S('₹150','₹160','₹140','₹100'),0,Y('1 = ₹15।','1 = ₹15.')),
  Q(Y('₹ 500 को 2 : 3 में, बड़ा भाग:','₹500 in 2 : 3, larger share:'),S('₹300','₹200','₹250','₹350'),0,Y('500 × 3/5।','500 × 3/5.')),
  Q(Y('क्या 4 : 6 :: 10 : 15?','Is 4 : 6 :: 10 : 15?'),M(['हाँ','yes'],['नहीं','no'],['कहा नहीं जा सकता','cannot say'],['कभी-कभी','sometimes']),0,Y('60 = 60।','60 = 60.')),
  Q(Y('1 cm = 50 km; 3 cm =','1 cm = 50 km; 3 cm ='),S('150 km','53 km','100 km','350 km'),0,Y('3 × 50।','3 × 50.')),
  Q(Y('4 लोगों के लिए 2 कप चावल; 10 लोगों के लिए:','2 cups rice for 4 people; for 10 people:'),S('5 कप / cups','4 कप / cups','8 कप / cups','20 कप / cups'),0,Y('1 व्यक्ति = 1/2 कप।','1 person = 1/2 cup.')),
  Q(Y('अनुपात के लिए राशियाँ होनी चाहिए:','For a ratio, quantities must be:'),M(['एक ही इकाई में','in the same unit'],['अलग इकाई में','in different units'],['सिर्फ़ पूर्ण','only whole'],['बराबर','equal']),0,Y('एक इकाई।','Same unit.')),
  Q(Y('3 kg आलू ₹ 75, 1 kg =','3 kg potatoes ₹75, 1 kg ='),S('₹25','₹30','₹20','₹225'),0,Y('75 ÷ 3।','75 ÷ 3.')),
  Q(Y('समानुपात a : b :: c : d में सही:','In a : b :: c : d, true:'),M(['a×d = b×c','a×d = b×c'],['a×b = c×d','a×b = c×d'],['a+d = b+c','a+d = b+c'],['a = d','a = d']),0,Y('बाहरी × बाहरी = भीतरी × भीतरी।','Extremes = means.'))]);
})();
