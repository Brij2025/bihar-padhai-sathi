// Class 9 Maths (NCERT rationalised book used in Bihar Board schools): chapters 1-6.
(function(){const L=(k,n,e,y,t,q)=>{CH[k]={notes:n,ex:e,key:y,terms:t,quiz:q}};
const Y=(a,b)=>[a,b];
const S=(...p)=>[p,p];
const M=(...p)=>[p.map(x=>x[0]),p.map(x=>x[1])];

L('9-maths-1',[
 Y('प्राकृत संख्याएँ N = 1, 2, 3…; पूर्ण संख्याएँ W = 0, 1, 2…; पूर्णांक Z = …, −2, −1, 0, 1, 2…।','Natural numbers N = 1, 2, 3…; whole numbers W = 0, 1, 2…; integers Z = …, −2, −1, 0, 1, 2….'),
 Y('परिमेय संख्या: जिसे p/q के रूप में लिख सकें, जहाँ p, q पूर्णांक हों और q ≠ 0, जैसे 3/4, −5, 0। दो परिमेय संख्याओं के बीच अनगिनत परिमेय संख्याएँ होती हैं।','Rational number: can be written as p/q, with p, q integers and q ≠ 0, e.g. 3/4, −5, 0. Between any two rationals there are infinitely many rationals.'),
 Y('अपरिमेय संख्या: जिसे p/q के रूप में नहीं लिख सकते, जैसे √2, √3, π। परिमेय और अपरिमेय मिलकर वास्तविक संख्याएँ बनाती हैं।','Irrational number: cannot be written as p/q, e.g. √2, √3, π. Rationals and irrationals together are the real numbers.'),
 Y('दशमलव प्रसार: परिमेय का प्रसार सांत (1/4 = 0.25) या अनवसानी आवर्ती (1/3 = 0.333…) होता है। अपरिमेय का प्रसार अनवसानी अनावर्ती होता है (√2 = 1.41421…)।','Decimal expansion: a rational is terminating (1/4 = 0.25) or non-terminating repeating (1/3 = 0.333…). An irrational is non-terminating non-repeating (√2 = 1.41421…).'),
 Y('हर का परिमेयकरण: 1/√2 = √2/2 (ऊपर-नीचे √2 से गुणा)। 1/(√a + b) में ऊपर-नीचे (√a − b) से गुणा करें।','Rationalising the denominator: 1/√2 = √2/2 (multiply top and bottom by √2). For 1/(√a + b) multiply by (√a − b).'),
 Y('घातांक के नियम: aᵐ·aⁿ = aᵐ⁺ⁿ; (aᵐ)ⁿ = aᵐⁿ; aᵐ/aⁿ = aᵐ⁻ⁿ; aᵐbᵐ = (ab)ᵐ; a⁰ = 1; a^(1/n) = ⁿ√a।','Laws of exponents: aᵐ·aⁿ = aᵐ⁺ⁿ; (aᵐ)ⁿ = aᵐⁿ; aᵐ/aⁿ = aᵐ⁻ⁿ; aᵐbᵐ = (ab)ᵐ; a⁰ = 1; a^(1/n) = ⁿ√a.')
],[
 Y('उदाहरण: 0.666… को p/q में लिखें। x = 0.666…, 10x = 6.666…। घटाने पर 9x = 6, x = 6/9 = 2/3।','Example: write 0.666… as p/q. x = 0.666…, 10x = 6.666…. Subtract: 9x = 6, x = 2/3.'),
 Y('उदाहरण: 1/(√7 − 2) का हर परिमेय करें। ऊपर-नीचे (√7 + 2) से गुणा: (√7 + 2)/(7 − 4) = (√7 + 2)/3।','Example: rationalise 1/(√7 − 2). Multiply by (√7 + 2): (√7 + 2)/(7 − 4) = (√7 + 2)/3.'),
 Y('उदाहरण: 64^(1/2) = 8; 32^(2/5) = (⁵√32)² = 2² = 4; 125^(1/3) = 5।','Example: 64^(1/2) = 8; 32^(2/5) = (⁵√32)² = 2² = 4; 125^(1/3) = 5.')
],
 Y('हर पूर्णांक परिमेय है; √2, π अपरिमेय; परिमेय का दशमलव सांत या आवर्ती; हर परिमेयकरण; घातांक के नियम।','Every integer is rational; √2, π irrational; rational decimals terminate or repeat; rationalising; exponent laws.'),
 [Y('परिमेय संख्या: p/q, जहाँ q ≠ 0।','Rational number: p/q with q ≠ 0.'),Y('अपरिमेय संख्या: जो p/q में न लिखी जा सके।','Irrational number: cannot be written as p/q.'),Y('वास्तविक संख्या: परिमेय और अपरिमेय दोनों का समूह।','Real number: the set of all rationals and irrationals.'),Y('सांत दशमलव: जो कुछ अंकों के बाद खत्म हो जाए (0.375)।','Terminating decimal: ends after some digits (0.375).'),Y('आवर्ती दशमलव: जिसमें अंक बार-बार दोहराएँ (0.142857142857…)।','Repeating decimal: a block of digits repeats (0.142857…).'),Y('परिमेयकरण: हर से वर्गमूल हटाना।','Rationalising: removing the root from the denominator.')],
 [Q(Y('इनमें से अपरिमेय संख्या कौन सी है?','Which is irrational?'),S('√4','√9','√5','0.25'),2,Y('√5 पूर्ण वर्ग नहीं है।','5 is not a perfect square.')),
  Q(Y('0 कैसी संख्या है?','0 is a?'),M(['परिमेय','rational'],['अपरिमेय','irrational'],['प्राकृत','natural'],['कोई नहीं','none']),0,Y('0 = 0/1।','0 = 0/1.')),
  Q(Y('1/8 का दशमलव प्रसार?','Decimal of 1/8?'),S('0.125','0.18','0.8','0.0125'),0,Y('1 ÷ 8 = 0.125 (सांत)।','1 ÷ 8 = 0.125 (terminating).')),
  Q(Y('0.333… = ?','0.333… = ?'),S('3/10','1/3','33/100','3/100'),1,Y('x = 0.333…, 10x − x = 3, x = 1/3।','10x − x = 3, x = 1/3.')),
  Q(Y('1/√3 का परिमेयकरण?','Rationalise 1/√3.'),S('√3','√3/3','3/√3','1/3'),1,Y('ऊपर-नीचे √3 से गुणा।','Multiply by √3/√3.')),
  Q(Y('2³ × 2² = ?','2³ × 2² = ?'),S('2⁶','2⁵','4⁵','2¹'),1,Y('घात जुड़ते हैं: 3 + 2 = 5।','Add powers: 5.')),
  Q(Y('81^(1/2) = ?','81^(1/2) = ?'),S('9','3','40.5','27'),0,Y('√81 = 9।','√81 = 9.')),
  Q(Y('(√3 + √2)(√3 − √2) = ?','(√3 + √2)(√3 − √2) = ?'),S('1','5','√6','6'),0,Y('a² − b² = 3 − 2 = 1।','a² − b² = 3 − 2 = 1.')),
  Q(Y('π कैसी संख्या है?','π is?'),M(['परिमेय','rational'],['अपरिमेय','irrational'],['पूर्णांक','integer'],['प्राकृत','natural']),1,Y('22/7 केवल लगभग मान है।','22/7 is only an approximation.')),
  Q(Y('हर प्राकृत संख्या एक … है।','Every natural number is a …'),M(['पूर्ण संख्या','whole number'],['अपरिमेय','irrational'],['ऋणात्मक','negative'],['भिन्न नहीं','not real']),0,Y('N, W में शामिल है।','N is inside W.')),
  Q(Y('7⁰ = ?','7⁰ = ?'),S('0','7','1','70'),2,Y('किसी भी शून्येतर संख्या की घात 0 = 1।','Any non-zero number to power 0 is 1.')),
  Q(Y('√2 का दशमलव प्रसार कैसा है?','Decimal of √2 is?'),M(['सांत','terminating'],['आवर्ती','repeating'],['अनवसानी अनावर्ती','non-terminating non-repeating'],['पूर्णांक','integer']),2,Y('अपरिमेय होने के कारण।','Because it is irrational.'))]);

L('9-maths-2',[
 Y('बहुपद: चर की केवल पूर्ण-संख्या घातों वाला व्यंजक, जैसे 2x² + 3x − 5। √x या 1/x वाला व्यंजक बहुपद नहीं है।','Polynomial: an expression with only whole-number powers of the variable, e.g. 2x² + 3x − 5. Expressions with √x or 1/x are not polynomials.'),
 Y('घात: चर की सबसे बड़ी घात। रैखिक (घात 1), द्विघात (घात 2), त्रिघात (घात 3)। पदों के आधार पर: एकपदी, द्विपद, त्रिपद।','Degree: highest power of the variable. Linear (1), quadratic (2), cubic (3). By terms: monomial, binomial, trinomial.'),
 Y('शून्यक: x का वह मान जिस पर p(x) = 0 हो। p(x) = x − 3 का शून्यक 3 है। रैखिक बहुपद ax + b का शून्यक −b/a।','Zero: the value of x where p(x) = 0. Zero of x − 3 is 3. Zero of ax + b is −b/a.'),
 Y('गुणनखंड प्रमेय: यदि p(a) = 0, तो (x − a), p(x) का गुणनखंड है; और उल्टा भी।','Factor theorem: if p(a) = 0, then (x − a) is a factor of p(x), and conversely.'),
 Y('बीजीय सर्वसमिकाएँ: (x + y)² = x² + 2xy + y²; (x − y)² = x² − 2xy + y²; x² − y² = (x + y)(x − y); (x + y)³ = x³ + y³ + 3xy(x + y); x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx)।','Identities: (x + y)² = x² + 2xy + y²; (x − y)² = x² − 2xy + y²; x² − y² = (x + y)(x − y); (x + y)³ = x³ + y³ + 3xy(x + y); x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx).'),
 Y('मध्य पद तोड़कर गुणनखंड: ax² + bx + c में ऐसे दो अंक ढूँढें जिनका जोड़ b और गुणा ac हो।','Splitting the middle term: for ax² + bx + c find two numbers with sum b and product ac.')
],[
 Y('उदाहरण: x² + 5x + 6 के गुणनखंड। जोड़ 5, गुणा 6: 2 और 3। x² + 2x + 3x + 6 = (x + 2)(x + 3)।','Example: factorise x² + 5x + 6. Sum 5, product 6: 2 and 3. = (x + 2)(x + 3).'),
 Y('उदाहरण: क्या (x − 1), x³ − 1 का गुणनखंड है? p(1) = 1 − 1 = 0, इसलिए हाँ।','Example: is (x − 1) a factor of x³ − 1? p(1) = 0, so yes.'),
 Y('उदाहरण: 104² = (100 + 4)² = 10000 + 800 + 16 = 10816।','Example: 104² = (100 + 4)² = 10000 + 800 + 16 = 10816.')
],
 Y('घात, शून्यक, गुणनखंड प्रमेय (p(a) = 0 ⇒ x − a गुणनखंड), मध्य पद तोड़ना, सर्वसमिकाएँ।','Degree, zeroes, factor theorem, splitting the middle term, identities.'),
 [Y('बहुपद: चर की पूर्ण-संख्या घातों वाला व्यंजक।','Polynomial: expression with whole-number powers of the variable.'),Y('घात: चर की सबसे बड़ी घात।','Degree: highest power.'),Y('गुणांक: पद में चर के साथ लगी संख्या (3x² में 3)।','Coefficient: the number with the variable (3 in 3x²).'),Y('शून्यक: x का मान जहाँ p(x) = 0।','Zero: value of x where p(x) = 0.'),Y('शून्य बहुपद: 0; इसकी घात परिभाषित नहीं।','Zero polynomial: 0; its degree is not defined.'),Y('सर्वसमिका: समीकरण जो चर के हर मान पर सही हो।','Identity: an equation true for every value of the variable.')],
 [Q(Y('4x³ − 2x + 1 की घात?','Degree of 4x³ − 2x + 1?'),S('1','2','3','4'),2,Y('सबसे बड़ी घात 3।','Highest power 3.')),
  Q(Y('इनमें से बहुपद कौन है?','Which is a polynomial?'),S('x + 1/x','√x + 2','x² − 3x + 1','1/x²'),2,Y('बाकी में ऋण या भिन्न घात है।','Others have negative or fractional powers.')),
  Q(Y('2x + 6 का शून्यक?','Zero of 2x + 6?'),S('3','−3','6','−6'),1,Y('2x + 6 = 0, x = −3।','x = −3.')),
  Q(Y('p(x) = x² − 4, तो p(2) = ?','p(x) = x² − 4, p(2) = ?'),S('0','4','−4','8'),0,Y('4 − 4 = 0।','4 − 4 = 0.')),
  Q(Y('x² − 9 = ?','x² − 9 = ?'),S('(x − 3)²','(x + 3)(x − 3)','(x + 9)(x − 1)','(x − 9)(x + 1)'),1,Y('a² − b²।','a² − b².')),
  Q(Y('(x + 2)² = ?','(x + 2)² = ?'),S('x² + 4','x² + 2x + 4','x² + 4x + 4','x² + 4x + 2'),2,Y('x² + 2·x·2 + 4।','x² + 2·x·2 + 4.')),
  Q(Y('x² + 7x + 12 के गुणनखंड?','Factorise x² + 7x + 12.'),S('(x + 3)(x + 4)','(x + 2)(x + 6)','(x + 1)(x + 12)','(x − 3)(x − 4)'),0,Y('3 + 4 = 7, 3 × 4 = 12।','3 + 4 = 7, 3 × 4 = 12.')),
  Q(Y('किस बहुपद की घात 2 होती है?','A polynomial of degree 2 is?'),M(['रैखिक','linear'],['द्विघात','quadratic'],['त्रिघात','cubic'],['अचर','constant']),1,Y('द्विघात।','Quadratic.')),
  Q(Y('यदि p(−1) = 0, तो कौन सा गुणनखंड है?','If p(−1) = 0, which is a factor?'),S('x − 1','x + 1','x','x² + 1'),1,Y('x − (−1) = x + 1।','x − (−1) = x + 1.')),
  Q(Y('अचर बहुपद 7 की घात?','Degree of constant polynomial 7?'),S('0','1','7','परिभाषित नहीं / undefined'),0,Y('7 = 7x⁰।','7 = 7x⁰.')),
  Q(Y('99² = ?','99² = ?'),S('9801','9810','9081','9999'),0,Y('(100 − 1)² = 10000 − 200 + 1।','10000 − 200 + 1.')),
  Q(Y('यदि x + y + z = 0, तो x³ + y³ + z³ = ?','If x + y + z = 0, x³ + y³ + z³ = ?'),S('0','xyz','3xyz','x + y + z'),2,Y('सर्वसमिका से दायाँ पक्ष 0, इसलिए 3xyz।','The identity gives 3xyz.'))]);

L('9-maths-3',[
 Y('कार्तीय तल: दो लंबवत रेखाएँ, क्षैतिज x-अक्ष और ऊर्ध्वाधर y-अक्ष। ये मूल बिंदु O (0, 0) पर काटती हैं। यह पद्धति रेने देकार्त के नाम पर है।','Cartesian plane: two perpendicular lines, the horizontal x-axis and vertical y-axis, meeting at origin O (0, 0). Named after René Descartes.'),
 Y('बिंदु (x, y): x = भुज (y-अक्ष से दूरी), y = कोटि (x-अक्ष से दूरी)। क्रम मायने रखता है: (2, 3) और (3, 2) अलग बिंदु हैं।','Point (x, y): x = abscissa (distance from y-axis), y = ordinate (distance from x-axis). Order matters: (2, 3) ≠ (3, 2).'),
 Y('चार चतुर्थांश: I (+, +), II (−, +), III (−, −), IV (+, −)। घड़ी की उल्टी दिशा में गिनते हैं।','Four quadrants: I (+, +), II (−, +), III (−, −), IV (+, −), counted anticlockwise.'),
 Y('x-अक्ष पर हर बिंदु (x, 0) होता है; y-अक्ष पर हर बिंदु (0, y)।','Every point on the x-axis is (x, 0); on the y-axis (0, y).')
],[
 Y('उदाहरण: (−4, 5) किस चतुर्थांश में? x ऋण, y धन, इसलिए II।','Example: (−4, 5)? x negative, y positive, so quadrant II.'),
 Y('उदाहरण: (3, −2) अंकित करें: मूल से 3 इकाई दाएँ, फिर 2 इकाई नीचे। यह IV चतुर्थांश में है।','Example: plot (3, −2): 3 units right, then 2 down. It lies in quadrant IV.')
],
 Y('(भुज, कोटि); I(+,+), II(−,+), III(−,−), IV(+,−); मूल बिंदु (0, 0)।','(abscissa, ordinate); I(+,+), II(−,+), III(−,−), IV(+,−); origin (0, 0).'),
 [Y('भुज: बिंदु का x-निर्देशांक।','Abscissa: the x-coordinate.'),Y('कोटि: बिंदु का y-निर्देशांक।','Ordinate: the y-coordinate.'),Y('मूल बिंदु: अक्षों का कटान बिंदु (0, 0)।','Origin: where the axes meet (0, 0).'),Y('चतुर्थांश: अक्षों से बने चार भाग।','Quadrant: one of the four parts made by the axes.'),Y('निर्देशांक: बिंदु की स्थिति बताने वाली संख्याओं का जोड़ा।','Coordinates: the pair of numbers giving a point\'s position.')],
 [Q(Y('मूल बिंदु के निर्देशांक?','Coordinates of origin?'),S('(1, 1)','(0, 0)','(0, 1)','(1, 0)'),1,Y('(0, 0)।','(0, 0).')),
  Q(Y('(−3, −7) किस चतुर्थांश में?','(−3, −7) lies in?'),S('I','II','III','IV'),2,Y('दोनों ऋण।','Both negative.')),
  Q(Y('(5, 0) कहाँ है?','Where is (5, 0)?'),M(['x-अक्ष पर','on x-axis'],['y-अक्ष पर','on y-axis'],['I चतुर्थांश','quadrant I'],['मूल बिंदु','origin']),0,Y('y = 0।','y = 0.')),
  Q(Y('बिंदु (4, −6) की कोटि?','Ordinate of (4, −6)?'),S('4','−6','6','−4'),1,Y('दूसरी संख्या कोटि है।','Second number.')),
  Q(Y('बिंदु (−2, 9) का भुज?','Abscissa of (−2, 9)?'),S('9','−2','2','7'),1,Y('पहली संख्या भुज है।','First number.')),
  Q(Y('IV चतुर्थांश में चिह्न?','Signs in quadrant IV?'),S('(+, +)','(−, +)','(−, −)','(+, −)'),3,Y('(+, −)।','(+, −).')),
  Q(Y('y-अक्ष पर हर बिंदु का x-निर्देशांक?','x-coordinate of every point on y-axis?'),S('0','1','y','−1'),0,Y('y-अक्ष पर x = 0।','x = 0.')),
  Q(Y('कार्तीय पद्धति किसने दी?','Who gave the Cartesian system?'),M(['न्यूटन','Newton'],['रेने देकार्त','René Descartes'],['यूक्लिड','Euclid'],['आर्यभट','Aryabhata']),1,Y('देकार्त।','Descartes.')),
  Q(Y('(2, 3) और (3, 2) के बारे में सही?','About (2, 3) and (3, 2)?'),M(['एक ही बिंदु','same point'],['अलग बिंदु','different points'],['दोनों अक्ष पर','both on axes'],['दोनों मूल बिंदु','both origin']),1,Y('क्रम बदलने से बिंदु बदलता है।','Order matters.')),
  Q(Y('बिंदु (−1, 0) कहाँ है?','Where is (−1, 0)?'),M(['ऋण x-अक्ष पर','negative x-axis'],['धन y-अक्ष पर','positive y-axis'],['III चतुर्थांश','quadrant III'],['II चतुर्थांश','quadrant II']),0,Y('y = 0, x ऋण।','y = 0, x negative.'))]);

L('9-maths-4',[
 Y('दो चरों वाला रैखिक समीकरण: ax + by + c = 0, जहाँ a, b, c वास्तविक संख्याएँ हों और a, b दोनों शून्य न हों। जैसे 2x + 3y = 12।','Linear equation in two variables: ax + by + c = 0, a, b, c real, a and b not both zero. E.g. 2x + 3y = 12.'),
 Y('हल: (x, y) का वह जोड़ा जो समीकरण को सही करे। ऐसे समीकरण के अनगिनत हल होते हैं।','Solution: a pair (x, y) that satisfies the equation. Such an equation has infinitely many solutions.'),
 Y('हल निकालने का तरीका: x का कोई मान रखें, फिर y निकालें। जैसे x + 2y = 6 में x = 0 तो y = 3; x = 2 तो y = 2।','Finding solutions: choose a value of x, then find y. In x + 2y = 6, x = 0 gives y = 3; x = 2 gives y = 2.'),
 Y('रोज़ की बातों को समीकरण में लिखना: "एक पेन का दाम एक नोटबुक के दाम का दोगुना है" → x = 2y, यानी x − 2y = 0।','Writing daily situations as equations: "a pen costs twice a notebook" → x = 2y, i.e. x − 2y = 0.')
],[
 Y('उदाहरण: 2x + 3y = 12 के दो हल। x = 0 → y = 4, हल (0, 4)। y = 0 → x = 6, हल (6, 0)।','Example: two solutions of 2x + 3y = 12: (0, 4) and (6, 0).'),
 Y('उदाहरण: क्या (1, 1), 3x − 2y = 1 का हल है? 3 − 2 = 1, हाँ।','Example: is (1, 1) a solution of 3x − 2y = 1? 3 − 2 = 1, yes.'),
 Y('उदाहरण: x = 3 को ax + by + c = 0 रूप में: 1·x + 0·y − 3 = 0, यानी a = 1, b = 0, c = −3।','Example: x = 3 in standard form: 1·x + 0·y − 3 = 0, so a = 1, b = 0, c = −3.')
],
 Y('ax + by + c = 0; अनगिनत हल; एक चर का मान रखकर दूसरा निकालें।','ax + by + c = 0; infinitely many solutions; fix one variable, find the other.'),
 [Y('रैखिक समीकरण: जिसमें चरों की घात 1 हो।','Linear equation: variables have power 1.'),Y('चर: अज्ञात मान वाली राशि (x, y)।','Variable: an unknown quantity (x, y).'),Y('हल: वह मान जो समीकरण को सही बनाए।','Solution: value(s) that make the equation true.'),Y('मानक रूप: ax + by + c = 0।','Standard form: ax + by + c = 0.')],
 [Q(Y('दो चरों वाले रैखिक समीकरण के कितने हल?','How many solutions does a linear equation in two variables have?'),M(['एक','one'],['दो','two'],['अनगिनत','infinitely many'],['कोई नहीं','none']),2,Y('अनगिनत।','Infinitely many.')),
  Q(Y('x + y = 5 का एक हल?','A solution of x + y = 5?'),S('(2, 2)','(3, 2)','(5, 5)','(1, 3)'),1,Y('3 + 2 = 5।','3 + 2 = 5.')),
  Q(Y('2x + y = 7 में x = 2 हो तो y = ?','In 2x + y = 7, if x = 2, y = ?'),S('3','2','5','7'),0,Y('4 + y = 7।','4 + y = 7.')),
  Q(Y('3x + 2y = 6 में a, b, c?','a, b, c in 3x + 2y = 6?'),S('3, 2, 6','3, 2, −6','3, −2, 6','2, 3, −6'),1,Y('3x + 2y − 6 = 0।','3x + 2y − 6 = 0.')),
  Q(Y('y = 3x का एक हल?','A solution of y = 3x?'),S('(1, 3)','(3, 1)','(0, 3)','(2, 5)'),0,Y('3 × 1 = 3।','3 × 1 = 3.')),
  Q(Y('(0, 0) किसका हल है?','(0, 0) solves?'),S('x + y = 1','2x − 3y = 0','x = 4','y = 2'),1,Y('0 − 0 = 0।','0 − 0 = 0.')),
  Q(Y('x = −5 को मानक रूप में?','x = −5 in standard form?'),S('x + 0y + 5 = 0','x − 5 = 0','0x + y + 5 = 0','x + y = −5'),0,Y('x + 5 = 0।','x + 5 = 0.')),
  Q(Y('"दो संख्याओं का जोड़ 10 है" समीकरण?','"Sum of two numbers is 10" equation?'),S('x − y = 10','xy = 10','x + y = 10','x = 10y'),2,Y('x + y = 10।','x + y = 10.')),
  Q(Y('x − 2y = 4 में y = 0 तो x = ?','In x − 2y = 4, y = 0 gives x = ?'),S('2','4','−4','0'),1,Y('x = 4।','x = 4.')),
  Q(Y('इनमें से रैखिक समीकरण कौन है?','Which is linear?'),S('x² + y = 3','xy = 4','2x + 5y = 1','x³ = y'),2,Y('दोनों चरों की घात 1।','Both powers are 1.'))]);

L('9-maths-5',[
 Y('यूक्लिड (लगभग 300 ई.पू., मिस्र के अलेक्ज़ेंड्रिया) ने अपनी पुस्तक "एलीमेंट्स" (13 भाग) में ज्यामिति को परिभाषाओं, अभिगृहीतों और अभिधारणाओं से व्यवस्थित किया।','Euclid (about 300 BC, Alexandria, Egypt) organised geometry in his book "Elements" (13 parts) using definitions, axioms and postulates.'),
 Y('बिंदु, रेखा, तल को अपरिभाषित पद माना जाता है। यूक्लिड: "बिंदु वह है जिसका कोई भाग नहीं", "रेखा चौड़ाई रहित लंबाई है"।','Point, line and plane are taken as undefined terms. Euclid: "a point is that which has no part", "a line is breadthless length".'),
 Y('अभिगृहीत (सभी विषयों के लिए): बराबर वस्तुओं के बराबर वस्तुएँ आपस में बराबर होती हैं; बराबर में बराबर जोड़ें तो बराबर; पूर्ण अपने भाग से बड़ा होता है।','Axioms (common to all of maths): things equal to the same thing are equal; equals added to equals are equal; the whole is greater than the part.'),
 Y('अभिधारणाएँ (केवल ज्यामिति): एक बिंदु से दूसरे तक एक सीधी रेखा खींची जा सकती है; किसी भी केंद्र और त्रिज्या से वृत्त खींचा जा सकता है; सभी समकोण बराबर होते हैं। पाँचवीं अभिधारणा समांतर रेखाओं से जुड़ी है।','Postulates (geometry only): a straight line can be drawn from any point to any point; a circle can be drawn with any centre and radius; all right angles are equal. The fifth postulate is about parallel lines.'),
 Y('प्रमेय: वह कथन जिसे अभिगृहीतों और पहले से सिद्ध बातों से सिद्ध किया जाए। जैसे: दो अलग रेखाओं में अधिक से अधिक एक बिंदु उभयनिष्ठ होता है।','Theorem: a statement proved using axioms and earlier results. E.g. two distinct lines can have at most one point in common.')
],[
 Y('उदाहरण: यदि AC = BD और AC = AB + BC, BD = BC + CD, तो AB + BC = BC + CD। दोनों से BC घटाएँ: AB = CD (बराबर में से बराबर घटाने पर बराबर)।','Example: if AC = BD, AC = AB + BC and BD = BC + CD, then AB + BC = BC + CD. Subtract BC: AB = CD (equals subtracted from equals are equal).'),
 Y('उदाहरण: दो बिंदुओं से होकर कितनी रेखाएँ? केवल एक (एक बिंदु से अनगिनत)।','Example: how many lines through two points? Only one (through one point, infinitely many).')
],
 Y('यूक्लिड "एलीमेंट्स"; अभिगृहीत (सामान्य) बनाम अभिधारणा (ज्यामिति); पूर्ण > भाग; दो बिंदुओं से एक ही रेखा।','Euclid\'s Elements; axioms (general) vs postulates (geometry); whole > part; one line through two points.'),
 [Y('अभिगृहीत: बिना प्रमाण के माना गया सामान्य सत्य।','Axiom: a general truth accepted without proof.'),Y('अभिधारणा: ज्यामिति के लिए बिना प्रमाण माना गया सत्य।','Postulate: a truth accepted without proof, specific to geometry.'),Y('प्रमेय: सिद्ध किया गया कथन।','Theorem: a proved statement.'),Y('अपरिभाषित पद: बिंदु, रेखा, तल।','Undefined terms: point, line, plane.'),Y('रेखाखंड: दो अंत बिंदुओं वाली रेखा का भाग।','Line segment: part of a line with two end points.')],
 [Q(Y('यूक्लिड की पुस्तक का नाम?','Name of Euclid\'s book?'),M(['एलीमेंट्स','Elements'],['प्रिंसिपिया','Principia'],['आर्यभटीय','Aryabhatiya'],['लीलावती','Lilavati']),0,Y('एलीमेंट्स।','Elements.')),
  Q(Y('एलीमेंट्स में कितने भाग (अध्याय) हैं?','How many books in Elements?'),S('10','12','13','15'),2,Y('13।','13.')),
  Q(Y('"पूर्ण अपने भाग से बड़ा होता है" क्या है?','"Whole is greater than part" is a?'),M(['अभिगृहीत','axiom'],['प्रमेय','theorem'],['परिभाषा','definition'],['अभिधारणा','postulate']),0,Y('यूक्लिड का अभिगृहीत।','Euclid\'s axiom.')),
  Q(Y('दो अलग बिंदुओं से कितनी रेखाएँ?','Lines through two distinct points?'),M(['एक','one'],['दो','two'],['अनगिनत','infinitely many'],['कोई नहीं','none']),0,Y('केवल एक।','Exactly one.')),
  Q(Y('एक बिंदु से कितनी रेखाएँ?','Lines through one point?'),M(['एक','one'],['दो','two'],['अनगिनत','infinitely many'],['कोई नहीं','none']),2,Y('अनगिनत।','Infinitely many.')),
  Q(Y('दो अलग रेखाओं में अधिकतम उभयनिष्ठ बिंदु?','Max common points of two distinct lines?'),S('0','1','2','अनगिनत / infinite'),1,Y('एक।','One.')),
  Q(Y('यदि a = b और b = c, तो?','If a = b and b = c, then?'),S('a > c','a = c','a < c','कुछ नहीं / nothing'),1,Y('बराबर के बराबर आपस में बराबर।','Things equal to the same thing are equal.')),
  Q(Y('"सभी समकोण बराबर होते हैं" किसमें है?','"All right angles are equal" is a?'),M(['अभिधारणा','postulate'],['प्रमेय','theorem'],['परिभाषा','definition'],['उदाहरण','example']),0,Y('चौथी अभिधारणा।','Fourth postulate.')),
  Q(Y('यूक्लिड कहाँ के थे?','Where was Euclid?'),M(['अलेक्ज़ेंड्रिया, मिस्र','Alexandria, Egypt'],['रोम','Rome'],['पाटलिपुत्र','Pataliputra'],['एथेंस','Athens']),0,Y('अलेक्ज़ेंड्रिया।','Alexandria.')),
  Q(Y('प्रमेय क्या है?','What is a theorem?'),M(['बिना प्रमाण माना गया','accepted without proof'],['सिद्ध किया गया कथन','a proved statement'],['अपरिभाषित पद','undefined term'],['चित्र','a figure']),1,Y('प्रमाण से सिद्ध।','Proved.'))]);

L('9-maths-6',[
 Y('कोण के प्रकार: न्यून (< 90°), समकोण (= 90°), अधिक (90° और 180° के बीच), ऋजु (= 180°), प्रतिवर्ती (180° और 360° के बीच)।','Types of angles: acute (< 90°), right (= 90°), obtuse (between 90° and 180°), straight (= 180°), reflex (between 180° and 360°).'),
 Y('पूरक कोण: जोड़ 90°। संपूरक कोण: जोड़ 180°। आसन्न कोण: एक शीर्ष और एक भुजा साझा।','Complementary: sum 90°. Supplementary: sum 180°. Adjacent angles share a vertex and an arm.'),
 Y('रैखिक युग्म: एक किरण रेखा पर खड़ी हो तो बने दो आसन्न कोणों का जोड़ 180° होता है। शीर्षाभिमुख कोण: दो रेखाएँ काटें तो आमने-सामने के कोण बराबर होते हैं।','Linear pair: a ray standing on a line makes two adjacent angles summing to 180°. Vertically opposite angles: when two lines cross, opposite angles are equal.'),
 Y('समांतर रेखाएँ और तिर्यक रेखा: संगत कोण बराबर, एकांतर अंतः कोण बराबर, तिर्यक रेखा के एक ही ओर के अंतः कोणों का जोड़ 180°। एक ही रेखा के समांतर रेखाएँ आपस में समांतर होती हैं।','Parallel lines and a transversal: corresponding angles equal, alternate interior angles equal, co-interior angles (same side) sum to 180°. Lines parallel to the same line are parallel to each other.'),
 Y('त्रिभुज के तीनों कोणों का जोड़ 180°। बहिष्कोण = दोनों अंतराभिमुख कोणों का जोड़।','Sum of angles of a triangle = 180°. Exterior angle = sum of the two interior opposite angles.')
],[
 Y('उदाहरण: रैखिक युग्म का एक कोण 65° है, दूसरा = 180° − 65° = 115°।','Example: one angle of a linear pair is 65°, the other = 115°.'),
 Y('उदाहरण: दो रेखाएँ काटती हैं और एक कोण 40° है। शीर्षाभिमुख कोण 40°, बाकी दोनों 140°।','Example: two lines cross, one angle is 40°. Opposite angle 40°, the other two 140° each.'),
 Y('उदाहरण: त्रिभुज के दो कोण 50° और 60°। तीसरा = 180° − 110° = 70°। बहिष्कोण (70° वाले शीर्ष पर) = 50° + 60° = 110°।','Example: two angles of a triangle are 50° and 60°. Third = 70°. Exterior angle at that vertex = 50° + 60° = 110°.')
],
 Y('रैखिक युग्म 180°; शीर्षाभिमुख कोण बराबर; समांतर रेखाओं में संगत व एकांतर कोण बराबर; त्रिभुज कोण योग 180°; बहिष्कोण = दो अंतराभिमुख कोण।','Linear pair 180°; vertically opposite equal; corresponding and alternate equal for parallels; triangle sum 180°; exterior = two opposite interior.'),
 [Y('रैखिक युग्म: रेखा पर बने दो आसन्न कोण जिनका जोड़ 180° हो।','Linear pair: two adjacent angles on a line summing to 180°.'),Y('शीर्षाभिमुख कोण: दो रेखाओं के कटने पर आमने-सामने के कोण।','Vertically opposite angles: opposite angles when two lines cross.'),Y('तिर्यक रेखा: दो या अधिक रेखाओं को अलग बिंदुओं पर काटने वाली रेखा।','Transversal: a line cutting two or more lines at different points.'),Y('संगत कोण: तिर्यक रेखा के एक ओर, एक जैसी स्थिति के कोण।','Corresponding angles: angles in matching positions on the same side of the transversal.'),Y('एकांतर कोण: तिर्यक रेखा के विपरीत ओर, दोनों रेखाओं के बीच के कोण।','Alternate angles: on opposite sides of the transversal, between the two lines.'),Y('बहिष्कोण: त्रिभुज की भुजा बढ़ाने से बना बाहरी कोण।','Exterior angle: the outside angle made by extending a side of a triangle.')],
 [Q(Y('35° का पूरक कोण?','Complement of 35°?'),S('55°','145°','65°','35°'),0,Y('90 − 35 = 55।','90 − 35 = 55.')),
  Q(Y('110° का संपूरक कोण?','Supplement of 110°?'),S('70°','80°','250°','20°'),0,Y('180 − 110 = 70।','180 − 110 = 70.')),
  Q(Y('शीर्षाभिमुख कोण होते हैं:','Vertically opposite angles are:'),M(['बराबर','equal'],['पूरक','complementary'],['संपूरक','supplementary'],['हमेशा 90°','always 90°']),0,Y('बराबर।','Equal.')),
  Q(Y('रैखिक युग्म के कोणों का जोड़?','Sum of linear pair angles?'),S('90°','180°','270°','360°'),1,Y('180°।','180°.')),
  Q(Y('समांतर रेखाओं में एकांतर अंतः कोण:','Alternate interior angles with parallel lines:'),M(['बराबर','equal'],['जोड़ 90°','sum 90°'],['जोड़ 180°','sum 180°'],['कोई संबंध नहीं','no relation']),0,Y('बराबर।','Equal.')),
  Q(Y('तिर्यक रेखा के एक ओर के अंतः कोणों का जोड़ (समांतर रेखाएँ)?','Co-interior angles sum (parallel lines)?'),S('90°','180°','360°','0°'),1,Y('180°।','180°.')),
  Q(Y('त्रिभुज के दो कोण 45° और 75°, तीसरा?','Two angles 45° and 75°, third?'),S('50°','60°','70°','80°'),1,Y('180 − 120 = 60।','180 − 120 = 60.')),
  Q(Y('त्रिभुज के अंतराभिमुख कोण 40° और 70°, बहिष्कोण?','Interior opposite angles 40° and 70°, exterior?'),S('70°','110°','30°','140°'),1,Y('40 + 70 = 110।','40 + 70 = 110.')),
  Q(Y('200° का कोण कैसा है?','A 200° angle is?'),M(['अधिक','obtuse'],['ऋजु','straight'],['प्रतिवर्ती','reflex'],['न्यून','acute']),2,Y('180° से 360° के बीच।','Between 180° and 360°.')),
  Q(Y('रैखिक युग्म में एक कोण दूसरे का दोगुना है। छोटा कोण?','In a linear pair one angle is twice the other. Smaller?'),S('45°','60°','90°','120°'),1,Y('x + 2x = 180, x = 60।','x + 2x = 180, x = 60.')),
  Q(Y('एक ही रेखा के समांतर दो रेखाएँ आपस में:','Two lines parallel to the same line are:'),M(['समांतर','parallel'],['लंबवत','perpendicular'],['काटती हैं','intersecting'],['कुछ नहीं कह सकते','cannot say']),0,Y('समांतर।','Parallel.')),
  Q(Y('समकोण त्रिभुज के बाकी दो कोणों का जोड़?','Sum of the other two angles of a right triangle?'),S('45°','90°','180°','60°'),1,Y('180 − 90 = 90।','180 − 90 = 90.'))]);
})();
