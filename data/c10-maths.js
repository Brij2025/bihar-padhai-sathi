// Class 10 maths: notes + MCQ. Key = "class-subject-chapterNo".
CH['10-maths-1']={v:'Class 10 Real Numbers Hindi',
  notes:[
   ['अंकगणित की आधारभूत प्रमेय: हर भाज्य संख्या को अभाज्य संख्याओं के गुणनफल के रूप में एक ही तरह से लिखा जा सकता है।','Fundamental Theorem of Arithmetic: every composite number can be written as a product of primes in exactly one way.'],
   ['उदाहरण: 60 = 2 × 2 × 3 × 5 = 2² × 3 × 5।','Example: 60 = 2 × 2 × 3 × 5 = 2² × 3 × 5.'],
   ['दो संख्याओं के लिए: HCF × LCM = दोनों संख्याओं का गुणनफल।','For two numbers: HCF × LCM = product of the two numbers.'],
   ['√2, √3, √5 अपरिमेय संख्याएँ हैं; इन्हें p/q के रूप में नहीं लिखा जा सकता।','√2, √3, √5 are irrational; they cannot be written as p/q.']],
  key:['HCF = सबसे छोटी घात वाले साझा अभाज्य; LCM = सबसे बड़ी घात वाले सभी अभाज्य।','HCF = common primes with smallest power; LCM = all primes with greatest power.'],
  quiz:[
   Q(['12 और 18 का HCF क्या है?','What is the HCF of 12 and 18?'],[['2','3','6','36'],['2','3','6','36']],2,['12 = 2²×3, 18 = 2×3²। साझा: 2×3 = 6।','12 = 2²×3, 18 = 2×3². Common: 2×3 = 6.']),
   Q(['अगर HCF(a,b)=4 और a×b=96, तो LCM क्या होगा?','If HCF(a,b)=4 and a×b=96, what is the LCM?'],[['24','12','48','92'],['24','12','48','92']],0,['LCM = (a×b) ÷ HCF = 96 ÷ 4 = 24।','LCM = (a×b) ÷ HCF = 96 ÷ 4 = 24.']),
   Q(['इनमें से कौन अपरिमेय संख्या है?','Which of these is irrational?'],[['√4','√9','√5','0.25'],['√4','√9','√5','0.25']],2,['√4=2 और √9=3 परिमेय हैं; √5 पूर्ण वर्ग नहीं है, इसलिए अपरिमेय है।','√4=2 and √9=3 are rational; 5 is not a perfect square, so √5 is irrational.']),
   Q(['140 का अभाज्य गुणनखंड क्या है?','What is the prime factorisation of 140?'],[['2×70','2²×5×7','4×5×7','2×5×14'],['2×70','2²×5×7','4×5×7','2×5×14']],1,['140 = 2×2×5×7 = 2²×5×7। बाकी में 70, 4, 14 अभाज्य नहीं हैं।','140 = 2×2×5×7 = 2²×5×7. In others, 70, 4, 14 are not prime.'])]};
CH['10-maths-2']={
  notes:[
   ['बहुपद की घात = चर की सबसे बड़ी घात। घात 1 रैखिक, 2 द्विघात, 3 त्रिघात।','Degree of a polynomial = highest power of the variable. Degree 1 linear, 2 quadratic, 3 cubic.'],
   ['शून्यक वह मान है जिस पर बहुपद का मान 0 हो जाता है। ग्राफ़ पर यह x-अक्ष को काटने वाला बिंदु है।','A zero is the value where the polynomial becomes 0. On a graph it is where the curve cuts the x-axis.'],
   ['द्विघात बहुपद के अधिकतम 2 शून्यक, त्रिघात के अधिकतम 3 शून्यक होते हैं।','A quadratic polynomial has at most 2 zeroes, a cubic at most 3.'],
   ['ax² + bx + c के लिए: शून्यकों का योग α + β = −b/a, गुणनफल αβ = c/a।','For ax² + bx + c: sum of zeroes α + β = −b/a, product αβ = c/a.']],
  key:['योग S और गुणनफल P दिया हो तो द्विघात बहुपद: x² − Sx + P।','Given sum S and product P, the quadratic is: x² − Sx + P.'],
  quiz:[
   Q(['3x² + 2x + 1 की घात क्या है?','What is the degree of 3x² + 2x + 1?'],[['1','2','3','0'],['1','2','3','0']],1,['x की सबसे बड़ी घात 2 है।','The highest power of x is 2.']),
   Q(['x² − 5x + 6 के शून्यकों का योग?','Sum of zeroes of x² − 5x + 6?'],[['−5','5','6','−6'],['−5','5','6','−6']],1,['योग = −b/a = −(−5)/1 = 5। (शून्यक 2 और 3 हैं।)','Sum = −b/a = −(−5)/1 = 5. (The zeroes are 2 and 3.)']),
   Q(['x² − 5x + 6 के शून्यकों का गुणनफल?','Product of zeroes of x² − 5x + 6?'],[['5','−6','6','1'],['5','−6','6','1']],2,['गुणनफल = c/a = 6/1 = 6। जाँच: 2 × 3 = 6।','Product = c/a = 6/1 = 6. Check: 2 × 3 = 6.']),
   Q(['वह द्विघात बहुपद जिसके शून्यकों का योग 3 और गुणनफल 2 हो?','The quadratic whose zeroes have sum 3 and product 2?'],[['x² + 3x + 2','x² − 3x + 2','x² − 2x + 3','x² + 2x − 3'],['x² + 3x + 2','x² − 3x + 2','x² − 2x + 3','x² + 2x − 3']],1,['x² − (योग)x + गुणनफल = x² − 3x + 2।','x² − (sum)x + product = x² − 3x + 2.']),
   Q(['त्रिघात बहुपद के अधिकतम कितने शून्यक हो सकते हैं?','At most how many zeroes can a cubic polynomial have?'],[['1','2','3','4'],['1','2','3','4']],2,['घात जितनी, उतने अधिकतम शून्यक।','At most as many zeroes as the degree.'])]};
CH['10-maths-3']={
  notes:[
   ['दो चर वाले रैखिक समीकरण युग्म: a₁x + b₁y + c₁ = 0 और a₂x + b₂y + c₂ = 0। ग्राफ़ पर ये दो सीधी रेखाएँ हैं।','A pair of linear equations: a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0. On a graph they are two straight lines.'],
   ['a₁/a₂ ≠ b₁/b₂ → रेखाएँ काटती हैं, एक हल (संगत)।','a₁/a₂ ≠ b₁/b₂ → lines intersect, one solution (consistent).'],
   ['a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → समांतर रेखाएँ, कोई हल नहीं (असंगत)।','a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → parallel lines, no solution (inconsistent).'],
   ['a₁/a₂ = b₁/b₂ = c₁/c₂ → संपाती रेखाएँ, अनंत हल। हल करने की विधियाँ: प्रतिस्थापन और विलोपन।','a₁/a₂ = b₁/b₂ = c₁/c₂ → coincident lines, infinitely many solutions. Methods: substitution and elimination.']],
  key:['विलोपन विधि: दोनों समीकरण जोड़ो या घटाओ ताकि एक चर हट जाए।','Elimination: add or subtract the equations so one variable disappears.'],
  quiz:[
   Q(['x + y = 5 और x − y = 1 का हल?','Solve x + y = 5 and x − y = 1.'],[['x=2, y=3','x=3, y=2','x=4, y=1','x=1, y=4'],['x=2, y=3','x=3, y=2','x=4, y=1','x=1, y=4']],1,['जोड़ने पर 2x = 6, x = 3; फिर y = 5 − 3 = 2।','Adding gives 2x = 6, x = 3; then y = 5 − 3 = 2.']),
   Q(['समांतर रेखाओं वाले समीकरण युग्म के कितने हल होते हैं?','How many solutions does a pair of parallel lines have?'],[['एक','दो','कोई नहीं','अनंत'],['One','Two','None','Infinitely many']],2,['समांतर रेखाएँ कभी नहीं मिलतीं, इसलिए कोई हल नहीं।','Parallel lines never meet, so no solution.']),
   Q(['2x + 3y = 5 और 4x + 6y = 10 के कितने हल हैं?','How many solutions do 2x + 3y = 5 and 4x + 6y = 10 have?'],[['एक','कोई नहीं','अनंत','दो'],['One','None','Infinitely many','Two']],2,['2/4 = 3/6 = 5/10 = 1/2, रेखाएँ संपाती हैं।','2/4 = 3/6 = 5/10 = 1/2, the lines coincide.']),
   Q(['x + 2y = 4 और 2x + 4y = 12 कैसा युग्म है?','What kind of pair is x + 2y = 4 and 2x + 4y = 12?'],[['एक हल','कोई हल नहीं','अनंत हल','दो हल'],['One solution','No solution','Infinitely many','Two solutions']],1,['1/2 = 2/4, पर 4/12 = 1/3 ≠ 1/2, इसलिए रेखाएँ समांतर हैं।','1/2 = 2/4, but 4/12 = 1/3 ≠ 1/2, so the lines are parallel.'])]};
CH['10-maths-4']={
  notes:[
   ['द्विघात समीकरण: ax² + bx + c = 0, जहाँ a ≠ 0।','Quadratic equation: ax² + bx + c = 0, where a ≠ 0.'],
   ['हल करने की विधि 1: गुणनखंड। जैसे x² − 5x + 6 = (x − 2)(x − 3) = 0 → x = 2, 3।','Method 1: factorisation. E.g. x² − 5x + 6 = (x − 2)(x − 3) = 0 → x = 2, 3.'],
   ['विधि 2: द्विघाती सूत्र x = [−b ± √(b² − 4ac)] / 2a।','Method 2: quadratic formula x = [−b ± √(b² − 4ac)] / 2a.'],
   ['विविक्तकर D = b² − 4ac: D > 0 दो अलग वास्तविक मूल, D = 0 दो बराबर मूल, D < 0 कोई वास्तविक मूल नहीं।','Discriminant D = b² − 4ac: D > 0 two distinct real roots, D = 0 two equal roots, D < 0 no real roots.']],
  key:['परीक्षा में अक्सर पूछते हैं: "k का मान ज्ञात करें जिससे मूल बराबर हों" → D = 0 रखो।','Often asked: "find k so the roots are equal" → put D = 0.'],
  quiz:[
   Q(['x² − 5x + 6 = 0 के मूल?','Roots of x² − 5x + 6 = 0?'],[['1, 6','2, 3','−2, −3','5, 6'],['1, 6','2, 3','−2, −3','5, 6']],1,['(x − 2)(x − 3) = 0 → x = 2 या 3।','(x − 2)(x − 3) = 0 → x = 2 or 3.']),
   Q(['x² + 4x + 4 = 0 के मूल कैसे हैं?','What kind of roots does x² + 4x + 4 = 0 have?'],[['दो अलग वास्तविक','दो बराबर वास्तविक','कोई वास्तविक नहीं','तीन मूल'],['Two distinct real','Two equal real','No real roots','Three roots']],1,['D = 16 − 16 = 0, इसलिए दोनों मूल बराबर (x = −2)।','D = 16 − 16 = 0, so both roots are equal (x = −2).']),
   Q(['2x² − 4x + 3 = 0 का विविक्तकर?','Discriminant of 2x² − 4x + 3 = 0?'],[['8','−8','16','0'],['8','−8','16','0']],1,['D = (−4)² − 4×2×3 = 16 − 24 = −8 < 0, कोई वास्तविक मूल नहीं।','D = (−4)² − 4×2×3 = 16 − 24 = −8 < 0, no real roots.']),
   Q(['इनमें से द्विघात समीकरण कौन है?','Which of these is a quadratic equation?'],[['x + 1 = 0','x³ + x = 0','x² − 3x = 0','1/x = 2'],['x + 1 = 0','x³ + x = 0','x² − 3x = 0','1/x = 2']],2,['x की सबसे बड़ी घात 2 होनी चाहिए।','The highest power of x must be 2.'])]};
CH['10-maths-5']={
  notes:[
   ['समांतर श्रेढ़ी (AP): हर पद पिछले पद में एक निश्चित संख्या d (सार्व अंतर) जोड़कर बनता है। जैसे 2, 5, 8, 11… (d = 3)।','Arithmetic Progression (AP): each term is made by adding a fixed number d (common difference). E.g. 2, 5, 8, 11… (d = 3).'],
   ['n-वाँ पद: aₙ = a + (n − 1)d, जहाँ a पहला पद है।','nth term: aₙ = a + (n − 1)d, where a is the first term.'],
   ['पहले n पदों का योग: Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l), l = अंतिम पद।','Sum of first n terms: Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l), l = last term.'],
   ['पहली n प्राकृत संख्याओं का योग n(n + 1)/2; पहली n विषम संख्याओं का योग n²।','Sum of first n natural numbers is n(n + 1)/2; sum of first n odd numbers is n².']],
  key:['d = दूसरा पद − पहला पद। d ऋणात्मक या शून्य भी हो सकता है।','d = second term − first term. d can also be negative or zero.'],
  quiz:[
   Q(['3, 7, 11, 15 … का सार्व अंतर?','Common difference of 3, 7, 11, 15 …?'],[['3','4','7','−4'],['3','4','7','−4']],1,['7 − 3 = 4।','7 − 3 = 4.']),
   Q(['2, 5, 8 … का 10वाँ पद?','10th term of 2, 5, 8 …?'],[['27','29','30','32'],['27','29','30','32']],1,['a₁₀ = 2 + 9 × 3 = 29।','a₁₀ = 2 + 9 × 3 = 29.']),
   Q(['पहली 10 प्राकृत संख्याओं का योग?','Sum of the first 10 natural numbers?'],[['45','50','55','100'],['45','50','55','100']],2,['10 × 11 / 2 = 55।','10 × 11 / 2 = 55.']),
   Q(['3, 8, 13 … का कौन सा पद 78 है?','Which term of 3, 8, 13 … is 78?'],[['15वाँ','16वाँ','17वाँ','20वाँ'],['15th','16th','17th','20th']],1,['3 + (n − 1)5 = 78 → n − 1 = 15 → n = 16।','3 + (n − 1)5 = 78 → n − 1 = 15 → n = 16.']),
   Q(['1, 3, 5, … के पहले 20 पदों का योग?','Sum of the first 20 terms of 1, 3, 5, …?'],[['200','400','210','380'],['200','400','210','380']],1,['पहली n विषम संख्याओं का योग n² = 20² = 400।','Sum of the first n odd numbers is n² = 20² = 400.'])]};
CH['10-maths-6']={
  notes:[
   ['समरूप आकृतियों का आकार एक जैसा, पर माप अलग हो सकता है। सभी वृत्त और सभी वर्ग समरूप होते हैं।','Similar figures have the same shape but may differ in size. All circles and all squares are similar.'],
   ['दो त्रिभुज समरूप हैं अगर संगत कोण बराबर और संगत भुजाएँ एक ही अनुपात में हों।','Two triangles are similar if corresponding angles are equal and corresponding sides are in the same ratio.'],
   ['आधारभूत समानुपातिकता प्रमेय (थेल्स/BPT): त्रिभुज की एक भुजा के समांतर रेखा बाकी दो भुजाओं को एक ही अनुपात में बाँटती है।','Basic Proportionality Theorem (Thales/BPT): a line parallel to one side of a triangle divides the other two sides in the same ratio.'],
   ['समरूपता की कसौटियाँ: AAA (कोण-कोण-कोण), SSS (भुजा-भुजा-भुजा), SAS (भुजा-कोण-भुजा)।','Similarity criteria: AAA (angle-angle-angle), SSS (side-side-side), SAS (side-angle-side).']],
  key:['BPT: अगर DE ∥ BC, तो AD/DB = AE/EC।','BPT: if DE ∥ BC, then AD/DB = AE/EC.'],
  quiz:[
   Q(['त्रिभुज ABC में DE ∥ BC, AD = 2, DB = 3, AE = 4, तो EC = ?','In △ABC, DE ∥ BC, AD = 2, DB = 3, AE = 4. Find EC.'],[['5','6','8','3'],['5','6','8','3']],1,['AD/DB = AE/EC → 2/3 = 4/EC → EC = 6।','AD/DB = AE/EC → 2/3 = 4/EC → EC = 6.']),
   Q(['इनमें से कौन हमेशा समरूप होते हैं?','Which of these are always similar?'],[['दो त्रिभुज','दो आयत','दो वर्ग','दो समचतुर्भुज'],['Two triangles','Two rectangles','Two squares','Two rhombuses']],2,['वर्ग के सभी कोण 90° और सभी भुजाएँ बराबर होती हैं, इसलिए दो वर्ग हमेशा समरूप।','All angles of a square are 90° and sides equal, so two squares are always similar.']),
   Q(['जिन दो त्रिभुजों के तीनों कोण बराबर हों, वे किस कसौटी से समरूप हैं?','Two triangles with all three angles equal are similar by which criterion?'],[['SSS','SAS','AAA','RHS'],['SSS','SAS','AAA','RHS']],2,['AAA: संगत कोण बराबर हों तो त्रिभुज समरूप।','AAA: if corresponding angles are equal, the triangles are similar.']),
   Q(['दो समरूप त्रिभुजों की भुजाओं का अनुपात 1 : 2 है। छोटे की भुजा 3 cm हो तो बड़े की संगत भुजा?','Two similar triangles have sides in ratio 1 : 2. If the small one\'s side is 3 cm, the larger\'s corresponding side is?'],[['1.5 cm','5 cm','6 cm','9 cm'],['1.5 cm','5 cm','6 cm','9 cm']],2,['3 × 2 = 6 cm।','3 × 2 = 6 cm.'])]};
CH['10-maths-7']={
  notes:[
   ['बिंदु (x, y): x = भुज (y-अक्ष से दूरी), y = कोटि (x-अक्ष से दूरी)। x-अक्ष पर हर बिंदु का y = 0।','Point (x, y): x = abscissa (distance from y-axis), y = ordinate (distance from x-axis). Every point on the x-axis has y = 0.'],
   ['दूरी सूत्र: दो बिंदुओं (x₁, y₁) और (x₂, y₂) के बीच दूरी = √[(x₂ − x₁)² + (y₂ − y₁)²]।','Distance formula: distance between (x₁, y₁) and (x₂, y₂) = √[(x₂ − x₁)² + (y₂ − y₁)²].'],
   ['विभाजन सूत्र (m₁ : m₂ में): ((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂))।','Section formula (ratio m₁ : m₂): ((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂)).'],
   ['मध्य बिंदु = ((x₁ + x₂)/2, (y₁ + y₂)/2)।','Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2).']],
  key:['मूल बिंदु (0, 0) से (x, y) की दूरी = √(x² + y²)।','Distance of (x, y) from the origin (0, 0) = √(x² + y²).'],
  quiz:[
   Q(['(0, 0) और (3, 4) के बीच दूरी?','Distance between (0, 0) and (3, 4)?'],[['5','7','25','1'],['5','7','25','1']],0,['√(9 + 16) = √25 = 5।','√(9 + 16) = √25 = 5.']),
   Q(['(2, 4) और (6, 8) का मध्य बिंदु?','Midpoint of (2, 4) and (6, 8)?'],[['(4, 6)','(8, 12)','(3, 5)','(2, 2)'],['(4, 6)','(8, 12)','(3, 5)','(2, 2)']],0,['((2 + 6)/2, (4 + 8)/2) = (4, 6)।','((2 + 6)/2, (4 + 8)/2) = (4, 6).']),
   Q(['(1, 2) और (4, 6) के बीच दूरी?','Distance between (1, 2) and (4, 6)?'],[['3','4','5','7'],['3','4','5','7']],2,['√(3² + 4²) = √25 = 5।','√(3² + 4²) = √25 = 5.']),
   Q(['(0, 0) और (6, 0) को 1 : 2 में बाँटने वाला बिंदु?','Point dividing (0, 0) and (6, 0) in ratio 1 : 2?'],[['(3, 0)','(2, 0)','(4, 0)','(0, 2)'],['(3, 0)','(2, 0)','(4, 0)','(0, 2)']],1,['x = (1×6 + 2×0)/3 = 2, y = 0।','x = (1×6 + 2×0)/3 = 2, y = 0.'])]};
CH['10-maths-8']={
  notes:[
   ['समकोण त्रिभुज में: sin = लंब/कर्ण, cos = आधार/कर्ण, tan = लंब/आधार।','In a right triangle: sin = perpendicular/hypotenuse, cos = base/hypotenuse, tan = perpendicular/base.'],
   ['cosec = 1/sin, sec = 1/cos, cot = 1/tan, और tan = sin/cos।','cosec = 1/sin, sec = 1/cos, cot = 1/tan, and tan = sin/cos.'],
   ['याद रखें: sin 0° = 0, sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2, sin 90° = 1। cos के मान उल्टे क्रम में।','Remember: sin 0° = 0, sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2, sin 90° = 1. cos values go in reverse order.'],
   ['सर्वसमिकाएँ: sin²A + cos²A = 1, 1 + tan²A = sec²A, 1 + cot²A = cosec²A।','Identities: sin²A + cos²A = 1, 1 + tan²A = sec²A, 1 + cot²A = cosec²A.']],
  key:['tan 45° = 1, tan 30° = 1/√3, tan 60° = √3।','tan 45° = 1, tan 30° = 1/√3, tan 60° = √3.'],
  quiz:[
   Q(['sin 30° का मान?','Value of sin 30°?'],[['1','1/2','√3/2','0'],['1','1/2','√3/2','0']],1,['sin 30° = 1/2।','sin 30° = 1/2.']),
   Q(['sin²A + cos²A = ?','sin²A + cos²A = ?'],[['0','1','2','tan A'],['0','1','2','tan A']],1,['यह सबसे ज़रूरी सर्वसमिका है, किसी भी कोण A के लिए।','This is the most important identity, for any angle A.']),
   Q(['tan 45° का मान?','Value of tan 45°?'],[['0','1','√3','1/√3'],['0','1','√3','1/√3']],1,['45° पर लंब और आधार बराबर होते हैं, इसलिए tan = 1।','At 45° the perpendicular and base are equal, so tan = 1.']),
   Q(['अगर sin A = 3/5, तो cos A = ?','If sin A = 3/5, then cos A = ?'],[['4/5','3/4','5/3','5/4'],['4/5','3/4','5/3','5/4']],0,['लंब 3, कर्ण 5 → आधार 4 (3-4-5 त्रिभुज)। cos = 4/5।','Perpendicular 3, hypotenuse 5 → base 4 (3-4-5 triangle). cos = 4/5.']),
   Q(['sin 60° × cos 30° = ?','sin 60° × cos 30° = ?'],[['1/2','3/4','√3','1'],['1/2','3/4','√3','1']],1,['(√3/2) × (√3/2) = 3/4।','(√3/2) × (√3/2) = 3/4.'])]};
CH['10-maths-9']={
  notes:[
   ['उन्नयन कोण: नीचे से ऊपर किसी चीज़ (जैसे पेड़ की चोटी) को देखने पर बना कोण।','Angle of elevation: the angle formed when looking up at something (like a treetop).'],
   ['अवनमन कोण: ऊपर से नीचे किसी चीज़ को देखने पर बना कोण।','Angle of depression: the angle formed when looking down at something.'],
   ['ज़्यादातर सवाल tan θ = ऊँचाई / दूरी से हल होते हैं।','Most questions are solved with tan θ = height / distance.'],
   ['हमेशा पहले चित्र बनाओ, समकोण पहचानो, फिर सही त्रिकोणमितीय अनुपात लगाओ।','Always draw a figure first, find the right angle, then use the correct ratio.']],
  key:['जब छाया की लंबाई = ऊँचाई, तब सूर्य का उन्नयन कोण 45° होता है।','When shadow length = height, the sun\'s angle of elevation is 45°.'],
  quiz:[
   Q(['मीनार से 20 m दूर से उसकी चोटी का उन्नयन कोण 45° है। मीनार की ऊँचाई?','From 20 m away, the angle of elevation of a tower top is 45°. Height?'],[['10 m','20 m','20√3 m','40 m'],['10 m','20 m','20√3 m','40 m']],1,['tan 45° = h/20 = 1 → h = 20 m।','tan 45° = h/20 = 1 → h = 20 m.']),
   Q(['खंभे से 10 m दूर उन्नयन कोण 60° है। खंभे की ऊँचाई?','At 10 m from a pole, the angle of elevation is 60°. Height of pole?'],[['10 m','10√3 m','10/√3 m','20 m'],['10 m','10√3 m','10/√3 m','20 m']],1,['tan 60° = √3 = h/10 → h = 10√3 m।','tan 60° = √3 = h/10 → h = 10√3 m.']),
   Q(['ऊपर से नीचे देखने पर बना कोण क्या कहलाता है?','The angle formed when looking down is called?'],[['उन्नयन कोण','अवनमन कोण','समकोण','अधिक कोण'],['Angle of elevation','Angle of depression','Right angle','Obtuse angle']],1,['नीचे देखना = अवनमन; ऊपर देखना = उन्नयन।','Looking down = depression; looking up = elevation.']),
   Q(['खंभे की छाया उसकी ऊँचाई के बराबर है। सूर्य का उन्नयन कोण?','A pole\'s shadow equals its height. Sun\'s angle of elevation?'],[['30°','45°','60°','90°'],['30°','45°','60°','90°']],1,['tan θ = h/h = 1 → θ = 45°।','tan θ = h/h = 1 → θ = 45°.'])]};
CH['10-maths-10']={
  notes:[
   ['स्पर्श रेखा वृत्त को सिर्फ एक बिंदु पर छूती है; छेदक रेखा दो बिंदुओं पर काटती है।','A tangent touches a circle at only one point; a secant cuts it at two points.'],
   ['स्पर्श बिंदु पर स्पर्श रेखा, त्रिज्या पर लंब (90°) होती है।','At the point of contact, the tangent is perpendicular (90°) to the radius.'],
   ['वृत्त के अंदर के बिंदु से कोई स्पर्श रेखा नहीं, वृत्त पर के बिंदु से एक, बाहर के बिंदु से ठीक दो।','From a point inside a circle: no tangent; on the circle: one; outside: exactly two.'],
   ['बाहरी बिंदु से खींची गई दोनों स्पर्श रेखाओं की लंबाई बराबर होती है।','The two tangents drawn from an external point are equal in length.']],
  key:['स्पर्श रेखा की लंबाई = √(OP² − r²), जहाँ O केंद्र और P बाहरी बिंदु।','Tangent length = √(OP² − r²), where O is the centre and P the external point.'],
  quiz:[
   Q(['स्पर्श बिंदु पर त्रिज्या और स्पर्श रेखा के बीच कोण?','Angle between radius and tangent at the point of contact?'],[['45°','60°','90°','180°'],['45°','60°','90°','180°']],2,['यह प्रमेय है: स्पर्श रेखा त्रिज्या पर लंब होती है।','This is a theorem: the tangent is perpendicular to the radius.']),
   Q(['बाहरी बिंदु से वृत्त पर कितनी स्पर्श रेखाएँ खींची जा सकती हैं?','How many tangents can be drawn to a circle from an external point?'],[['1','2','3','अनंत'],['1','2','3','Infinitely many']],1,['ठीक दो, और दोनों की लंबाई बराबर।','Exactly two, both of equal length.']),
   Q(['केंद्र से 5 cm दूर बिंदु से 3 cm त्रिज्या वाले वृत्त पर स्पर्श रेखा की लंबाई?','Tangent length from a point 5 cm from the centre of a circle of radius 3 cm?'],[['2 cm','4 cm','8 cm','√34 cm'],['2 cm','4 cm','8 cm','√34 cm']],1,['√(5² − 3²) = √16 = 4 cm।','√(5² − 3²) = √16 = 4 cm.']),
   Q(['वृत्त के अंदर के बिंदु से कितनी स्पर्श रेखाएँ?','How many tangents from a point inside the circle?'],[['0','1','2','अनंत'],['0','1','2','Infinitely many']],0,['अंदर से खींची हर रेखा वृत्त को दो जगह काटेगी, इसलिए कोई स्पर्श रेखा नहीं।','Every line from inside cuts the circle twice, so no tangent.'])]};
CH['10-maths-11']={
  notes:[
   ['वृत्त की परिधि = 2πr, क्षेत्रफल = πr²। (π ≈ 22/7 या 3.14)','Circumference = 2πr, area = πr². (π ≈ 22/7 or 3.14)'],
   ['त्रिज्यखंड (sector) का क्षेत्रफल = (θ/360°) × πr²।','Area of a sector = (θ/360°) × πr².'],
   ['चाप की लंबाई = (θ/360°) × 2πr।','Length of an arc = (θ/360°) × 2πr.'],
   ['वृत्तखंड (segment) का क्षेत्रफल = त्रिज्यखंड का क्षेत्रफल − त्रिभुज का क्षेत्रफल।','Area of a segment = area of sector − area of triangle.']],
  key:['r = 7 cm हो तो π = 22/7 लो, हिसाब आसान हो जाता है: परिधि 44 cm, क्षेत्रफल 154 cm²।','If r = 7 cm, use π = 22/7 to make it easy: circumference 44 cm, area 154 cm².'],
  quiz:[
   Q(['7 cm त्रिज्या वाले वृत्त का क्षेत्रफल?','Area of a circle of radius 7 cm?'],[['44 cm²','154 cm²','49 cm²','22 cm²'],['44 cm²','154 cm²','49 cm²','22 cm²']],1,['(22/7) × 7 × 7 = 154 cm²।','(22/7) × 7 × 7 = 154 cm².']),
   Q(['7 cm त्रिज्या वाले वृत्त की परिधि?','Circumference of a circle of radius 7 cm?'],[['22 cm','44 cm','154 cm','14 cm'],['22 cm','44 cm','154 cm','14 cm']],1,['2 × (22/7) × 7 = 44 cm।','2 × (22/7) × 7 = 44 cm.']),
   Q(['14 cm त्रिज्या, 90° कोण वाले त्रिज्यखंड का क्षेत्रफल?','Area of a 90° sector of radius 14 cm?'],[['154 cm²','616 cm²','308 cm²','44 cm²'],['154 cm²','616 cm²','308 cm²','44 cm²']],0,['(90/360) × (22/7) × 14 × 14 = (1/4) × 616 = 154 cm²।','(90/360) × (22/7) × 14 × 14 = (1/4) × 616 = 154 cm².']),
   Q(['21 cm त्रिज्या, 60° कोण वाले चाप की लंबाई?','Length of a 60° arc of radius 21 cm?'],[['11 cm','22 cm','44 cm','66 cm'],['11 cm','22 cm','44 cm','66 cm']],1,['(60/360) × 2 × (22/7) × 21 = (1/6) × 132 = 22 cm।','(60/360) × 2 × (22/7) × 21 = (1/6) × 132 = 22 cm.'])]};
CH['10-maths-12']={
  notes:[
   ['घन: आयतन a³, कुल पृष्ठ 6a²। घनाभ: आयतन l×b×h, कुल पृष्ठ 2(lb + bh + hl)।','Cube: volume a³, total surface 6a². Cuboid: volume l×b×h, total surface 2(lb + bh + hl).'],
   ['बेलन: आयतन πr²h, वक्र पृष्ठ 2πrh, कुल पृष्ठ 2πr(r + h)।','Cylinder: volume πr²h, curved surface 2πrh, total surface 2πr(r + h).'],
   ['शंकु: आयतन (1/3)πr²h, वक्र पृष्ठ πrl, जहाँ l = √(r² + h²)।','Cone: volume (1/3)πr²h, curved surface πrl, where l = √(r² + h²).'],
   ['गोला: आयतन (4/3)πr³, पृष्ठ 4πr²। अर्धगोला: आयतन (2/3)πr³, कुल पृष्ठ 3πr²। मिली-जुली आकृति में अलग-अलग भाग जोड़ो।','Sphere: volume (4/3)πr³, surface 4πr². Hemisphere: volume (2/3)πr³, total surface 3πr². For combined solids, add the parts.']],
  key:['एक ही आधार और ऊँचाई वाले शंकु का आयतन बेलन का 1/3 होता है।','A cone has 1/3 the volume of a cylinder with the same base and height.'],
  quiz:[
   Q(['3 cm भुजा वाले घन का आयतन?','Volume of a cube of side 3 cm?'],[['9 cm³','27 cm³','54 cm³','18 cm³'],['9 cm³','27 cm³','54 cm³','18 cm³']],1,['3³ = 27 cm³।','3³ = 27 cm³.']),
   Q(['गोले का पृष्ठीय क्षेत्रफल?','Surface area of a sphere?'],[['2πr²','3πr²','4πr²','(4/3)πr³'],['2πr²','3πr²','4πr²','(4/3)πr³']],2,['गोले का पृष्ठ 4πr²; (4/3)πr³ उसका आयतन है।','Sphere surface is 4πr²; (4/3)πr³ is its volume.']),
   Q(['7 cm त्रिज्या और 10 cm ऊँचाई वाले बेलन का आयतन?','Volume of a cylinder with radius 7 cm and height 10 cm?'],[['440 cm³','1540 cm³','154 cm³','770 cm³'],['440 cm³','1540 cm³','154 cm³','770 cm³']],1,['(22/7) × 49 × 10 = 1540 cm³।','(22/7) × 49 × 10 = 1540 cm³.']),
   Q(['समान आधार और ऊँचाई वाले शंकु का आयतन बेलन का कितना होता है?','A cone\'s volume is what part of a cylinder with the same base and height?'],[['1/2','1/3','2/3','बराबर'],['1/2','1/3','2/3','Equal']],1,['शंकु = (1/3)πr²h, बेलन = πr²h।','Cone = (1/3)πr²h, cylinder = πr²h.'])]};
CH['10-maths-13']={
  notes:[
   ['माध्य (औसत) = Σfx / Σf। बड़े आँकड़ों के लिए कल्पित माध्य या पद-विचलन विधि आसान है।','Mean (average) = Σfx / Σf. For big data the assumed-mean or step-deviation method is easier.'],
   ['बहुलक (mode) = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h, जहाँ बहुलक वर्ग वह है जिसकी बारंबारता सबसे ज़्यादा है।','Mode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h, where the modal class has the highest frequency.'],
   ['माध्यक (median) = l + [(n/2 − cf) / f] × h। पहले संचयी बारंबारता (cf) निकालो।','Median = l + [(n/2 − cf) / f] × h. First find the cumulative frequency (cf).'],
   ['आनुभविक संबंध: 3 माध्यक = बहुलक + 2 माध्य।','Empirical relation: 3 median = mode + 2 mean.']],
  key:['अवर्गीकृत आँकड़ों का माध्यक: पहले संख्याओं को क्रम में लगाओ, फिर बीच वाली लो।','Median of ungrouped data: first arrange in order, then take the middle one.'],
  quiz:[
   Q(['2, 4, 6, 8, 10 का माध्य?','Mean of 2, 4, 6, 8, 10?'],[['5','6','8','30'],['5','6','8','30']],1,['योग 30 ÷ 5 = 6।','Sum 30 ÷ 5 = 6.']),
   Q(['3, 1, 5, 7, 9 का माध्यक?','Median of 3, 1, 5, 7, 9?'],[['5','3','7','1'],['5','3','7','1']],0,['क्रम में: 1, 3, 5, 7, 9 → बीच में 5।','In order: 1, 3, 5, 7, 9 → middle is 5.']),
   Q(['माध्य, माध्यक, बहुलक का सही संबंध?','Correct relation between mean, median and mode?'],[['3 माध्यक = बहुलक + 2 माध्य','2 माध्यक = बहुलक + 3 माध्य','बहुलक = माध्य + माध्यक','माध्य = माध्यक'],['3 median = mode + 2 mean','2 median = mode + 3 mean','mode = mean + median','mean = median']],0,['यह आनुभविक संबंध है, सवालों में बहुत पूछा जाता है।','This empirical relation is asked very often.']),
   Q(['बहुलक वर्ग कौन सा होता है?','Which is the modal class?'],[['पहला वर्ग','सबसे ज़्यादा बारंबारता वाला वर्ग','अंतिम वर्ग','बीच का वर्ग'],['The first class','The class with highest frequency','The last class','The middle class']],1,['बहुलक = सबसे ज़्यादा बार आने वाला मान।','Mode = the most frequent value.'])]};
CH['10-maths-14']={
  notes:[
   ['प्रायिकता P(E) = अनुकूल परिणामों की संख्या / कुल संभव परिणामों की संख्या।','Probability P(E) = number of favourable outcomes / total number of possible outcomes.'],
   ['प्रायिकता हमेशा 0 और 1 के बीच होती है: 0 ≤ P(E) ≤ 1।','Probability is always between 0 and 1: 0 ≤ P(E) ≤ 1.'],
   ['निश्चित घटना की प्रायिकता 1, असंभव घटना की 0।','A sure event has probability 1, an impossible event 0.'],
   ['P(E) + P(E नहीं) = 1। ताश की गड्डी में 52 पत्ते, 4 रंग, हर रंग के 13 पत्ते।','P(E) + P(not E) = 1. A deck has 52 cards, 4 suits, 13 cards each.']],
  key:['पासे पर 6 परिणाम (1-6), सिक्के पर 2 (चित/पट)।','A die has 6 outcomes (1-6), a coin has 2 (head/tail).'],
  quiz:[
   Q(['सिक्का उछालने पर चित आने की प्रायिकता?','Probability of getting a head when tossing a coin?'],[['0','1/2','1','1/4'],['0','1/2','1','1/4']],1,['2 परिणामों में 1 अनुकूल → 1/2।','1 favourable out of 2 → 1/2.']),
   Q(['पासा फेंकने पर सम संख्या आने की प्रायिकता?','Probability of an even number on a die?'],[['1/6','1/3','1/2','2/3'],['1/6','1/3','1/2','2/3']],2,['सम: 2, 4, 6 → 3/6 = 1/2।','Even: 2, 4, 6 → 3/6 = 1/2.']),
   Q(['अगर P(E) = 0.3, तो P(E नहीं) = ?','If P(E) = 0.3, then P(not E) = ?'],[['0.3','0.7','1.3','0'],['0.3','0.7','1.3','0']],1,['1 − 0.3 = 0.7।','1 − 0.3 = 0.7.']),
   Q(['52 पत्तों की गड्डी से बादशाह (King) निकलने की प्रायिकता?','Probability of drawing a king from a 52-card deck?'],[['1/52','1/13','1/4','4/13'],['1/52','1/13','1/4','4/13']],1,['4 बादशाह / 52 = 1/13।','4 kings / 52 = 1/13.']),
   Q(['पासे पर 7 आने की प्रायिकता?','Probability of getting 7 on a die?'],[['1/6','1/7','0','1'],['1/6','1/7','0','1']],2,['पासे पर 7 होता ही नहीं, यह असंभव घटना है।','A die has no 7, so it is an impossible event.'])]};
