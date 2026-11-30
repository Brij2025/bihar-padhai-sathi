// Class 6 Maths (NCERT Ganita Prakash, 2024): 10 chapters. Notes, worked examples, terms, 10 MCQ each.
(function(){const L=(k,n,e,y,t,q)=>{CH[k]={notes:n,ex:e,key:y,terms:t,quiz:q}};
const Y=(a,b)=>[a,b];
const S=(...p)=>[p,p];
const M=(...p)=>[p.map(x=>x[0]),p.map(x=>x[1])];

L('6-maths-1',[
 Y('गणित को "पैटर्न का अध्ययन" कहा जाता है। संख्याओं और आकृतियों में दोहराने वाले नियम को पैटर्न कहते हैं।','Mathematics is called "the study of patterns". A rule that repeats in numbers or shapes is a pattern.'),
 Y('प्रसिद्ध संख्या-अनुक्रम: गिनती 1, 2, 3...; विषम 1, 3, 5, 7...; सम 2, 4, 6...; त्रिभुजीय 1, 3, 6, 10, 15...; वर्ग 1, 4, 9, 16, 25...; घन 1, 8, 27, 64...; 2 की घातें 1, 2, 4, 8, 16...','Famous sequences: counting 1, 2, 3...; odd 1, 3, 5, 7...; even 2, 4, 6...; triangular 1, 3, 6, 10, 15...; squares 1, 4, 9, 16, 25...; cubes 1, 8, 27, 64...; powers of 2: 1, 2, 4, 8, 16...'),
 Y('विरहांक संख्याएँ: 1, 2, 3, 5, 8, 13, 21... हर अगली संख्या पिछली दो का योग है। (भारतीय विद्वान विरहांक ने इन्हें कविता की लय गिनते हुए खोजा।)','Virahanka numbers: 1, 2, 3, 5, 8, 13, 21... each number is the sum of the previous two. (The Indian scholar Virahanka found them while counting poetic rhythms.)'),
 Y('सुंदर संबंध: पहले n विषम संख्याओं का योग = n × n। जैसे 1+3+5 = 9 = 3×3। लगातार दो त्रिभुजीय संख्याओं का योग वर्ग संख्या होता है: 1+3 = 4, 3+6 = 9।','Beautiful relation: the sum of the first n odd numbers = n × n. E.g. 1+3+5 = 9 = 3×3. Two consecutive triangular numbers add up to a square: 1+3 = 4, 3+6 = 9.'),
 Y('आकृतियों में भी पैटर्न होते हैं: नियमित बहुभुज (त्रिभुज, वर्ग, पंचभुज), रंगोली, कोलम, मधुबनी चित्रकला के डिज़ाइन।','Shapes have patterns too: regular polygons (triangle, square, pentagon), rangoli, kolam and Madhubani designs.')
],[
 Y('हल किया उदाहरण: 1+3+5+7+9+11+13 = ? यहाँ 7 विषम संख्याएँ हैं, तो योग = 7×7 = 49।','Worked example: 1+3+5+7+9+11+13 = ? There are 7 odd numbers, so the sum = 7×7 = 49.'),
 Y('हल किया उदाहरण: विरहांक अनुक्रम 1, 2, 3, 5, 8, 13 के बाद अगली दो संख्याएँ: 8+13 = 21, 13+21 = 34।','Worked example: after 1, 2, 3, 5, 8, 13 the next two Virahanka numbers are 8+13 = 21 and 13+21 = 34.')
],
 Y('पैटर्न = दोहराता नियम; त्रिभुजीय 1,3,6,10; वर्ग 1,4,9,16; घन 1,8,27; विरहांक 1,2,3,5,8,13; पहले n विषम का योग = n²।','Pattern = repeating rule; triangular 1,3,6,10; squares 1,4,9,16; cubes 1,8,27; Virahanka 1,2,3,5,8,13; sum of first n odd numbers = n².'),
 [Y('अनुक्रम: एक नियम से बनी संख्याओं की सूची।','Sequence: list of numbers following a rule.'),Y('त्रिभुजीय संख्या: जिसे बिंदुओं से त्रिभुज में सजा सकें।','Triangular number: can be arranged as a triangle of dots.'),Y('वर्ग संख्या: n × n।','Square number: n × n.'),Y('घन संख्या: n × n × n।','Cube number: n × n × n.'),Y('विरहांक संख्याएँ: हर संख्या पिछली दो का योग।','Virahanka numbers: each is the sum of the previous two.')],
 [Q(Y('1, 4, 9, 16, ... अगली संख्या:','1, 4, 9, 16, ... next:'),S('25','20','24','36'),0,Y('5×5 = 25।','5×5 = 25.')),
  Q(Y('1, 3, 6, 10, ... अगली संख्या:','1, 3, 6, 10, ... next:'),S('15','14','16','12'),0,Y('+2, +3, +4, +5।','+2, +3, +4, +5.')),
  Q(Y('1, 8, 27, 64, ... अगली संख्या:','1, 8, 27, 64, ... next:'),S('125','100','81','216'),0,Y('5×5×5 = 125।','5×5×5 = 125.')),
  Q(Y('विरहांक अनुक्रम 1, 2, 3, 5, 8, ... अगली:','Virahanka 1, 2, 3, 5, 8, ... next:'),S('13','11','12','10'),0,Y('5 + 8 = 13।','5 + 8 = 13.')),
  Q(Y('पहली 10 विषम संख्याओं का योग:','Sum of the first 10 odd numbers:'),S('100','50','55','90'),0,Y('10 × 10।','10 × 10.')),
  Q(Y('1, 2, 4, 8, 16, ... अगली:','1, 2, 4, 8, 16, ... next:'),S('32','24','30','20'),0,Y('हर बार दोगुना।','Doubles each time.')),
  Q(Y('लगातार दो त्रिभुजीय संख्याओं 6 और 10 का योग:','Sum of consecutive triangular numbers 6 and 10:'),S('16 (वर्ग संख्या)','15','14','18'),0,Y('16 = 4×4।','16 = 4×4.')),
  Q(Y('1+3+5+7 = ?','1+3+5+7 = ?'),S('16','15','14','12'),0,Y('4 विषम → 4×4।','4 odd numbers → 4×4.')),
  Q(Y('गणित को कहा गया है:','Mathematics is called:'),M(['पैटर्न का अध्ययन','the study of patterns'],['केवल गिनती','only counting'],['कहानी','a story'],['खेल','a game']),0,Y('अध्याय का मूल विचार।','Core idea of the chapter.')),
  Q(Y('विरहांक संख्याओं में अगली संख्या बनती है:','In Virahanka numbers the next number is:'),M(['पिछली दो के योग से','sum of previous two'],['दोगुना करके','doubling'],['1 जोड़कर','adding 1'],['वर्ग करके','squaring']),0,Y('जैसे 3+5 = 8।','E.g. 3+5 = 8.'))]);

L('6-maths-2',[
 Y('बिंदु: एक सटीक स्थान, जैसे पेंसिल की नोक का निशान। इसे बड़े अक्षर (A, B) से लिखते हैं।','Point: an exact location, like a pencil-tip dot. Named by a capital letter (A, B).'),
 Y('रेखाखंड AB: दो बिंदुओं के बीच का सबसे छोटा रास्ता, इसकी लंबाई मापी जा सकती है। रेखा: दोनों ओर अनंत तक बढ़ती है। किरण: एक बिंदु से शुरू होकर एक ओर अनंत तक जाती है (जैसे टॉर्च की रोशनी)।','Line segment AB: shortest path between two points; its length can be measured. Line: extends endlessly both ways. Ray: starts at one point and goes endlessly one way (like torch light).'),
 Y('कोण: एक ही बिंदु से निकलने वाली दो किरणों से बनता है। उस बिंदु को शीर्ष और किरणों को भुजाएँ कहते हैं। कोण का नाम ∠ABC (बीच में शीर्ष B)।','Angle: formed by two rays from the same point. The point is the vertex and the rays are the arms. Named ∠ABC (vertex B in the middle).'),
 Y('कोण को चाँदा (प्रोट्रैक्टर) से डिग्री (°) में मापते हैं। पूरा चक्कर = 360°, आधा चक्कर (सरल कोण) = 180°, चौथाई चक्कर (समकोण) = 90°।','Angles are measured in degrees (°) with a protractor. A full turn = 360°, half turn (straight angle) = 180°, quarter turn (right angle) = 90°.'),
 Y('कोण के प्रकार: न्यून कोण (0° से 90° के बीच), समकोण (90°), अधिक कोण (90° से 180° के बीच), सरल कोण (180°), प्रतिवर्ती कोण (180° से 360° के बीच)।','Types: acute (between 0° and 90°), right (90°), obtuse (between 90° and 180°), straight (180°), reflex (between 180° and 360°).')
],[
 Y('हल किया उदाहरण: घड़ी में 3 बजे दोनों सुइयों के बीच कोण = 90° (समकोण), 6 बजे = 180° (सरल कोण)। हर घंटे का अंतर = 360° ÷ 12 = 30°, तो 2 बजे = 60° (न्यून)।','Worked example: at 3 o\'clock the clock hands make 90° (right angle), at 6 o\'clock 180° (straight). Each hour = 360° ÷ 12 = 30°, so at 2 o\'clock = 60° (acute).'),
 Y('चाँदे से मापना: केंद्र को शीर्ष पर रखें, 0 वाली रेखा एक भुजा पर, फिर दूसरी भुजा जहाँ पड़े वह संख्या पढ़ें (सही स्केल, अंदर या बाहर वाला, चुनें)।','Using a protractor: put its centre on the vertex, the 0 line on one arm, then read where the other arm falls (choose the correct inner or outer scale).')
],
 Y('बिंदु, रेखाखंड, रेखा, किरण; कोण = शीर्ष + दो भुजाएँ; पूरा 360°, सरल 180°, समकोण 90°; न्यून < 90° < अधिक < 180° < प्रतिवर्ती।','Point, segment, line, ray; angle = vertex + two arms; full 360°, straight 180°, right 90°; acute < 90° < obtuse < 180° < reflex.'),
 [Y('रेखाखंड: दो अंत-बिंदुओं वाला सीधा भाग।','Line segment: straight part with two endpoints.'),Y('किरण: एक अंत-बिंदु, एक ओर अनंत।','Ray: one endpoint, endless in one direction.'),Y('शीर्ष: जहाँ कोण की भुजाएँ मिलती हैं।','Vertex: where the arms of an angle meet.'),Y('समकोण: 90° का कोण।','Right angle: an angle of 90°.'),Y('चाँदा: कोण मापने का यंत्र।','Protractor: instrument to measure angles.')],
 [Q(Y('समकोण कितने डिग्री का?','A right angle measures:'),S('90°','180°','45°','360°'),0,Y('चौथाई चक्कर।','Quarter turn.')),
  Q(Y('सरल कोण:','A straight angle:'),S('180°','90°','360°','100°'),0,Y('आधा चक्कर।','Half turn.')),
  Q(Y('पूरा चक्कर:','A full turn:'),S('360°','180°','90°','270°'),0,Y('पूर्ण कोण।','Complete angle.')),
  Q(Y('60° का कोण है:','An angle of 60° is:'),M(['न्यून','acute'],['अधिक','obtuse'],['समकोण','right'],['प्रतिवर्ती','reflex']),0,Y('90° से कम।','Less than 90°.')),
  Q(Y('120° का कोण है:','An angle of 120° is:'),M(['अधिक','obtuse'],['न्यून','acute'],['सरल','straight'],['समकोण','right']),0,Y('90° और 180° के बीच।','Between 90° and 180°.')),
  Q(Y('250° का कोण है:','An angle of 250° is:'),M(['प्रतिवर्ती','reflex'],['अधिक','obtuse'],['न्यून','acute'],['सरल','straight']),0,Y('180° से अधिक।','More than 180°.')),
  Q(Y('एक ओर अनंत तक जाने वाली, एक अंत-बिंदु वाली:','One endpoint, goes endlessly one way:'),M(['किरण','ray'],['रेखा','line'],['रेखाखंड','line segment'],['बिंदु','point']),0,Y('टॉर्च की रोशनी।','Torch light.')),
  Q(Y('जिसकी लंबाई मापी जा सकती है:','Whose length can be measured:'),M(['रेखाखंड','line segment'],['रेखा','line'],['किरण','ray'],['कोई नहीं','none']),0,Y('दोनों सिरे तय।','Both ends fixed.')),
  Q(Y('∠PQR में शीर्ष:','In ∠PQR the vertex is:'),S('Q','P','R','PR'),0,Y('बीच वाला अक्षर।','The middle letter.')),
  Q(Y('घड़ी में 2 बजे सुइयों के बीच कोण:','Angle between clock hands at 2 o\'clock:'),S('60°','30°','90°','120°'),0,Y('2 × 30° = 60°।','2 × 30° = 60°.'))]);

L('6-maths-3',[
 Y('संख्याओं के साथ खेल से सोचने की शक्ति बढ़ती है। इस अध्याय में बच्चे लंबाई के अनुसार खड़े होकर बताते हैं कि उनके दोनों ओर कितने बच्चे उनसे लंबे हैं।','Playing with numbers builds thinking. In this chapter children stand in a line and say how many neighbours are taller than them.'),
 Y('सुपरसेल: तालिका की वह संख्या जो अपने सभी पड़ोसियों (बाएँ-दाएँ) से बड़ी हो।','Supercell: a number in a table that is bigger than all its neighbours (left-right).'),
 Y('पैलिंड्रोम: जो संख्या आगे-पीछे से एक जैसी पढ़ी जाए, जैसे 121, 1331, 45654।','Palindrome: a number that reads the same forwards and backwards, like 121, 1331, 45654.'),
 Y('कापरेकर स्थिरांक 6174: चार अलग अंकों वाली संख्या लें। अंकों को घटते और बढ़ते क्रम में लगाकर बड़ी से छोटी घटाएँ। बार-बार करने पर अंत में 6174 आता है। (द.रा. कापरेकर, भारतीय गणितज्ञ)।','Kaprekar constant 6174: take a 4-digit number with different digits. Arrange digits in descending and ascending order and subtract smaller from larger. Repeating leads to 6174. (D.R. Kaprekar, Indian mathematician.)'),
 Y('अनुमान लगाना (आकलन) भी गणित है: जैसे एक दिन में कितनी बार साँस लेते हैं? अंकों का योग, सम-विषम के नियम: सम + सम = सम, विषम + विषम = सम, सम + विषम = विषम।','Estimation is also maths: e.g. how many breaths in a day? Digit sums and parity: even + even = even, odd + odd = even, even + odd = odd.')
],[
 Y('हल किया उदाहरण (कापरेकर): 3524 → 5432 - 2345 = 3087 → 8730 - 0378 = 8352 → 8532 - 2358 = 6174। फिर 7641 - 1467 = 6174 (रुक गया)।','Worked example (Kaprekar): 3524 → 5432 - 2345 = 3087 → 8730 - 0378 = 8352 → 8532 - 2358 = 6174. Then 7641 - 1467 = 6174 (it stays).'),
 Y('हल किया उदाहरण: 47 + 74 = 121 (पैलिंड्रोम)। "उलटकर जोड़ो" से अक्सर पैलिंड्रोम मिल जाता है।','Worked example: 47 + 74 = 121 (palindrome). "Reverse and add" often gives a palindrome.')
],
 Y('सुपरसेल; पैलिंड्रोम (121); कापरेकर स्थिरांक 6174; आकलन; सम+सम = सम, विषम+विषम = सम, सम+विषम = विषम।','Supercell; palindrome (121); Kaprekar constant 6174; estimation; even+even = even, odd+odd = even, even+odd = odd.'),
 [Y('पैलिंड्रोम: आगे-पीछे एक जैसी संख्या।','Palindrome: reads the same both ways.'),Y('सुपरसेल: पड़ोसियों से बड़ी संख्या।','Supercell: number bigger than its neighbours.'),Y('कापरेकर स्थिरांक: 6174।','Kaprekar constant: 6174.'),Y('आकलन: लगभग सही अनुमान।','Estimation: a close guess.'),Y('अंकों का योग: संख्या के सभी अंकों का जोड़।','Digit sum: sum of all digits of a number.')],
 [Q(Y('पैलिंड्रोम संख्या:','A palindrome:'),S('4554','4545','4455','5445 नहीं','5454'),0,Y('4554 उलटने पर 4554।','4554 reversed is 4554.')),
  Q(Y('कापरेकर स्थिरांक:','Kaprekar constant:'),S('6174','1729','4321','1000'),0,Y('द.रा. कापरेकर।','D.R. Kaprekar.')),
  Q(Y('विषम + विषम =','Odd + odd ='),M(['सम','even'],['विषम','odd'],['कभी सम कभी विषम','sometimes either'],['शून्य','zero']),0,Y('3+5 = 8।','3+5 = 8.')),
  Q(Y('सम + विषम =','Even + odd ='),M(['विषम','odd'],['सम','even'],['शून्य','zero'],['पैलिंड्रोम','palindrome']),0,Y('4+3 = 7।','4+3 = 7.')),
  Q(Y('5432 - 2345 = ?','5432 - 2345 = ?'),S('3087','3187','3097','2087'),0,Y('घटाकर देखें।','Subtract.')),
  Q(Y('37 + 73 = ?','37 + 73 = ?'),S('110','100','111','120'),0,Y('110।','110.')),
  Q(Y('3, 8, 5 में सुपरसेल (पड़ोसियों से बड़ी):','Supercell among 3, 8, 5:'),S('8','3','5','कोई नहीं'),0,Y('8 > 3 और 8 > 5।','8 > 3 and 8 > 5.')),
  Q(Y('4729 के अंकों का योग:','Digit sum of 4729:'),S('22','21','20','23'),0,Y('4+7+2+9 = 22।','4+7+2+9 = 22.')),
  Q(Y('तीन विषम संख्याओं का योग:','Sum of three odd numbers:'),M(['विषम','odd'],['सम','even'],['शून्य','zero'],['हमेशा 9','always 9']),0,Y('1+3+5 = 9।','1+3+5 = 9.')),
  Q(Y('"लगभग सही अनुमान" को कहते हैं:','A "close guess" is called:'),M(['आकलन','estimation'],['पैलिंड्रोम','palindrome'],['गुणनखंड','factor'],['सुपरसेल','supercell']),0,Y('जैसे गाँव की जनसंख्या का अनुमान।','E.g. guessing a village population.'))]);

L('6-maths-4',[
 Y('आँकड़े (डेटा): किसी उद्देश्य से इकट्ठी की गई जानकारी, जैसे कक्षा के बच्चों का पसंदीदा फल।','Data: information collected for a purpose, like the favourite fruit of children in a class.'),
 Y('मिलान चिह्न (टैली): गिनती आसान करने के लिए खड़ी रेखाएँ; पाँचवीं रेखा चार को काटती है (||||/ = 5)।','Tally marks: vertical strokes to make counting easy; the fifth stroke crosses the four (5 = a bundle).'),
 Y('चित्रालेख (पिक्टोग्राफ): चित्रों से आँकड़े दिखाना। एक कुंजी (Key) बताती है कि एक चित्र कितनी संख्या दर्शाता है, जैसे 1 चित्र = 10 बच्चे।','Pictograph: showing data with pictures. A key tells how much one picture stands for, e.g. 1 picture = 10 children.'),
 Y('दंड आलेख (बार ग्राफ़): बराबर चौड़ाई के दंड, जिनकी ऊँचाई/लंबाई संख्या दिखाती है। एक अक्ष पर नाम, दूसरे पर संख्या; सही पैमाना चुनें (जैसे 1 cm = 5 बच्चे)।','Bar graph: bars of equal width whose heights show values. Names on one axis, numbers on the other; choose a suitable scale (e.g. 1 cm = 5 children).'),
 Y('आँकड़ों को व्यवस्थित (क्रम में) करने से तुलना, सबसे ज़्यादा/कम और निष्कर्ष निकालना आसान होता है।','Organising data in order makes it easy to compare, find highest/lowest and draw conclusions.')
],[
 Y('हल किया उदाहरण: पसंदीदा फल: आम 12, केला 8, लीची 15 (मुज़फ़्फ़रपुर की प्रसिद्ध!)। सबसे पसंदीदा = लीची; कुल बच्चे = 12+8+15 = 35।','Worked example: favourite fruit: mango 12, banana 8, litchi 15 (famous in Muzaffarpur!). Most liked = litchi; total children = 12+8+15 = 35.'),
 Y('हल किया उदाहरण: चित्रालेख में 1 चित्र = 10 पेड़। एक गाँव के आगे 4½ चित्र हैं, तो पेड़ = 4.5 × 10 = 45।','Worked example: in a pictograph 1 picture = 10 trees. A village has 4½ pictures, so trees = 4.5 × 10 = 45.')
],
 Y('आँकड़े; मिलान चिह्न (5 का गट्ठर); चित्रालेख + कुंजी; दंड आलेख + पैमाना; व्यवस्थित करके तुलना।','Data; tally marks (bundle of 5); pictograph + key; bar graph + scale; organise to compare.'),
 [Y('आँकड़े: इकट्ठी की गई जानकारी।','Data: collected information.'),Y('मिलान चिह्न: गिनती की रेखाएँ।','Tally marks: counting strokes.'),Y('चित्रालेख: चित्रों से आँकड़े।','Pictograph: data with pictures.'),Y('दंड आलेख: दंडों से आँकड़े।','Bar graph: data with bars.'),Y('पैमाना: एक इकाई कितनी संख्या दर्शाए।','Scale: how much one unit stands for.')],
 [Q(Y('||||/ (पाँचवीं काटती रेखा) = ?','Tally bundle (4 + 1 cross) = ?'),S('5','4','6','10'),0,Y('5 का गट्ठर।','A bundle of 5.')),
  Q(Y('चित्रालेख में 1 चित्र = 5, तो 6 चित्र =','Pictograph 1 picture = 5, so 6 pictures ='),S('30','11','25','35'),0,Y('6 × 5।','6 × 5.')),
  Q(Y('1 चित्र = 10, आधा चित्र =','1 picture = 10, half picture ='),S('5','10','2','20'),0,Y('10 ÷ 2।','10 ÷ 2.')),
  Q(Y('दंड आलेख में दंडों की चौड़ाई:','Width of bars in a bar graph:'),M(['बराबर','equal'],['अलग-अलग','different'],['संख्या जितनी','equal to value'],['कोई नियम नहीं','no rule']),0,Y('ऊँचाई ही संख्या दिखाती है।','Only height shows value.')),
  Q(Y('पैमाना 1 cm = 10 बच्चे। 45 बच्चों के लिए दंड:','Scale 1 cm = 10 children. Bar for 45 children:'),S('4.5 cm','45 cm','5 cm','4 cm'),0,Y('45 ÷ 10।','45 ÷ 10.')),
  Q(Y('आम 12, केला 8, लीची 15: कुल','Mango 12, banana 8, litchi 15: total'),S('35','30','25','40'),0,Y('12+8+15।','12+8+15.')),
  Q(Y('ऊपर के आँकड़ों में सबसे कम पसंद:','Least liked above:'),M(['केला','banana'],['आम','mango'],['लीची','litchi'],['बराबर','equal']),0,Y('8 सबसे कम।','8 is least.')),
  Q(Y('चित्रालेख में कुंजी बताती है:','A key in a pictograph tells:'),M(['एक चित्र की कीमत','value of one picture'],['रंग','colour'],['शीर्षक','title'],['तारीख','date']),0,Y('जैसे 1 चित्र = 10।','E.g. 1 picture = 10.')),
  Q(Y('मिलान चिह्न 3 गट्ठर और 2 रेखाएँ =','Tally: 3 bundles and 2 strokes ='),S('17','15','32','12'),0,Y('3×5 + 2।','3×5 + 2.')),
  Q(Y('आँकड़ों को व्यवस्थित करने का लाभ:','Benefit of organising data:'),M(['तुलना आसान','easy comparison'],['समय बर्बाद','waste of time'],['गलती बढ़ना','more errors'],['कुछ नहीं','none']),0,Y('जल्दी निष्कर्ष।','Quick conclusions.'))]);

L('6-maths-5',[
 Y('गुणनखंड: वह संख्या जो किसी संख्या को पूरा-पूरा भाग दे। 12 के गुणनखंड: 1, 2, 3, 4, 6, 12। गुणज: संख्या की तालिका, 4 के गुणज 4, 8, 12, 16...','Factor: a number that divides another exactly. Factors of 12: 1, 2, 3, 4, 6, 12. Multiple: the times-table, multiples of 4: 4, 8, 12, 16...'),
 Y('अभाज्य संख्या: जिसके केवल दो गुणनखंड हों, 1 और वह स्वयं (2, 3, 5, 7, 11, 13...)। भाज्य संख्या: जिसके दो से अधिक गुणनखंड हों (4, 6, 8, 9)। 1 न अभाज्य है, न भाज्य। 2 एकमात्र सम अभाज्य है।','Prime: has exactly two factors, 1 and itself (2, 3, 5, 7, 11, 13...). Composite: more than two factors (4, 6, 8, 9). 1 is neither. 2 is the only even prime.'),
 Y('इरेटोस्थनीज़ की छलनी: 1 से 100 तक लिखकर 2, 3, 5, 7 के गुणज काटते जाएँ; बची संख्याएँ अभाज्य हैं। 1 से 100 में 25 अभाज्य संख्याएँ हैं।','Sieve of Eratosthenes: write 1 to 100 and strike out multiples of 2, 3, 5, 7; the remaining numbers are primes. There are 25 primes from 1 to 100.'),
 Y('सह-अभाज्य: जिनका केवल 1 उभयनिष्ठ गुणनखंड हो, जैसे 8 और 15। अभाज्य गुणनखंडन: 60 = 2 × 2 × 3 × 5।','Co-prime: only common factor is 1, e.g. 8 and 15. Prime factorisation: 60 = 2 × 2 × 3 × 5.'),
 Y('विभाज्यता नियम: 2 से (इकाई अंक सम), 5 से (इकाई 0 या 5), 10 से (इकाई 0), 4 से (अंतिम दो अंक 4 से भाज्य), 8 से (अंतिम तीन अंक 8 से भाज्य), 3 से (अंकों का योग 3 से भाज्य)।','Divisibility: by 2 (last digit even), 5 (last digit 0 or 5), 10 (last digit 0), 4 (last two digits divisible by 4), 8 (last three digits divisible by 8), 3 (digit sum divisible by 3).')
],[
 Y('हल किया उदाहरण: 84 का अभाज्य गुणनखंडन: 84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7।','Worked example: prime factorisation of 84: 84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7.'),
 Y('हल किया उदाहरण (इडली-वड़ा खेल): 3 और 5 दोनों के उभयनिष्ठ गुणज: 15, 30, 45... सबसे छोटा 15।','Worked example (idli-vada game): common multiples of 3 and 5: 15, 30, 45... the smallest is 15.')
],
 Y('गुणनखंड और गुणज; अभाज्य (2 गुणनखंड), भाज्य, 1 दोनों नहीं; 2 एकमात्र सम अभाज्य; छलनी; सह-अभाज्य; अभाज्य गुणनखंडन; विभाज्यता नियम।','Factors and multiples; prime (2 factors), composite, 1 neither; 2 only even prime; sieve; co-prime; prime factorisation; divisibility rules.'),
 [Y('गुणनखंड: पूरा भाग देने वाली संख्या।','Factor: divides exactly.'),Y('गुणज: किसी संख्या की तालिका की संख्या।','Multiple: a number in the times-table.'),Y('अभाज्य संख्या: केवल 1 और स्वयं से भाज्य।','Prime: divisible only by 1 and itself.'),Y('भाज्य संख्या: दो से अधिक गुणनखंड।','Composite: more than two factors.'),Y('सह-अभाज्य: उभयनिष्ठ गुणनखंड केवल 1।','Co-prime: only common factor 1.')],
 [Q(Y('अभाज्य संख्या:','A prime number:'),S('13','15','21','27'),0,Y('13 के गुणनखंड 1, 13।','Factors of 13: 1, 13.')),
  Q(Y('एकमात्र सम अभाज्य:','The only even prime:'),S('2','4','0','6'),0,Y('बाकी सम 2 से भाज्य।','Other evens divide by 2.')),
  Q(Y('1 है:','1 is:'),M(['न अभाज्य न भाज्य','neither prime nor composite'],['अभाज्य','prime'],['भाज्य','composite'],['सम अभाज्य','even prime']),0,Y('केवल एक गुणनखंड।','Only one factor.')),
  Q(Y('12 के गुणनखंडों की संख्या:','Number of factors of 12:'),S('6','4','5','12'),0,Y('1, 2, 3, 4, 6, 12।','1, 2, 3, 4, 6, 12.')),
  Q(Y('1 से 100 तक अभाज्य संख्याएँ:','Primes from 1 to 100:'),S('25','20','30','50'),0,Y('छलनी से गिनें।','Count with the sieve.')),
  Q(Y('सह-अभाज्य जोड़ा:','A co-prime pair:'),S('8 और 15','6 और 9','4 और 10','12 और 18'),0,Y('8 = 2³, 15 = 3×5।','8 = 2³, 15 = 3×5.')),
  Q(Y('60 का अभाज्य गुणनखंडन:','Prime factorisation of 60:'),S('2 × 2 × 3 × 5','2 × 3 × 10','4 × 15','6 × 10'),0,Y('सभी अभाज्य।','All primes.')),
  Q(Y('5 से भाज्य:','Divisible by 5:'),S('2345','2342','2343','2349'),0,Y('इकाई अंक 5।','Last digit 5.')),
  Q(Y('4 से भाज्य:','Divisible by 4:'),S('3716','3714','3718','3710'),0,Y('16 ÷ 4 = 4।','16 ÷ 4 = 4.')),
  Q(Y('3 और 5 का सबसे छोटा उभयनिष्ठ गुणज:','Smallest common multiple of 3 and 5:'),S('15','8','30','5'),0,Y('3 × 5।','3 × 5.'))]);

L('6-maths-6',[
 Y('परिमाप: किसी बंद आकृति की सीमा की कुल लंबाई। सभी भुजाओं का योग।','Perimeter: total length of the boundary of a closed shape. Sum of all sides.'),
 Y('आयत का परिमाप = 2 × (लंबाई + चौड़ाई)। वर्ग का परिमाप = 4 × भुजा। समबाहु त्रिभुज का परिमाप = 3 × भुजा।','Perimeter of rectangle = 2 × (length + breadth). Square = 4 × side. Equilateral triangle = 3 × side.'),
 Y('क्षेत्रफल: आकृति द्वारा घेरी गई सतह (जगह)। मात्रक: वर्ग cm (cm²), वर्ग m (m²)। ग्रिड पर वर्ग गिनकर भी निकाल सकते हैं।','Area: surface covered by a shape. Units: square cm (cm²), square m (m²). Can be found by counting squares on a grid.'),
 Y('आयत का क्षेत्रफल = लंबाई × चौड़ाई। वर्ग का क्षेत्रफल = भुजा × भुजा। आयत का विकर्ण उसे दो बराबर त्रिभुजों में बाँटता है, तो एक त्रिभुज = आयत का आधा।','Area of rectangle = length × breadth. Square = side × side. A diagonal splits a rectangle into two equal triangles, so one triangle = half the rectangle.'),
 Y('एक ही परिमाप वाली आकृतियों के क्षेत्रफल अलग हो सकते हैं, और एक ही क्षेत्रफल वाली आकृतियों के परिमाप अलग।','Shapes with the same perimeter can have different areas, and shapes with the same area can have different perimeters.')
],[
 Y('हल किया उदाहरण: खेत 40 m लंबा, 25 m चौड़ा। बाड़ (परिमाप) = 2 × (40 + 25) = 130 m। क्षेत्रफल = 40 × 25 = 1000 m²।','Worked example: a field is 40 m long and 25 m wide. Fence (perimeter) = 2 × (40 + 25) = 130 m. Area = 40 × 25 = 1000 m².'),
 Y('हल किया उदाहरण: वर्गाकार कमरे की भुजा 5 m। फ़र्श का क्षेत्रफल = 25 m²। यदि 1 m² टाइल ₹200 की, तो खर्च = 25 × 200 = ₹5000।','Worked example: a square room has side 5 m. Floor area = 25 m². If tiles cost ₹200 per m², cost = 25 × 200 = ₹5000.')
],
 Y('परिमाप = सीमा की लंबाई: आयत 2(l+b), वर्ग 4a; क्षेत्रफल = घेरी सतह: आयत l×b, वर्ग a×a, त्रिभुज = आयत का आधा।','Perimeter = boundary length: rectangle 2(l+b), square 4a; area = surface: rectangle l×b, square a×a, triangle = half the rectangle.'),
 [Y('परिमाप: सीमा की कुल लंबाई।','Perimeter: total boundary length.'),Y('क्षेत्रफल: घेरी गई सतह।','Area: surface enclosed.'),Y('वर्ग cm: 1 cm भुजा वाले वर्ग का क्षेत्रफल।','Square cm: area of a square of side 1 cm.'),Y('विकर्ण: आमने-सामने के कोनों को जोड़ने वाली रेखा।','Diagonal: line joining opposite corners.'),Y('आयत: आमने-सामने की भुजाएँ बराबर, सब कोण 90°।','Rectangle: opposite sides equal, all angles 90°.')],
 [Q(Y('आयत 8 cm × 5 cm का परिमाप:','Perimeter of 8 cm × 5 cm rectangle:'),S('26 cm','40 cm','13 cm','30 cm'),0,Y('2 × 13।','2 × 13.')),
  Q(Y('उसी आयत का क्षेत्रफल:','Area of the same rectangle:'),S('40 cm²','26 cm²','13 cm²','80 cm²'),0,Y('8 × 5।','8 × 5.')),
  Q(Y('भुजा 6 cm वाले वर्ग का परिमाप:','Perimeter of a square of side 6 cm:'),S('24 cm','36 cm','12 cm','18 cm'),0,Y('4 × 6।','4 × 6.')),
  Q(Y('भुजा 6 cm वाले वर्ग का क्षेत्रफल:','Area of a square of side 6 cm:'),S('36 cm²','24 cm²','12 cm²','30 cm²'),0,Y('6 × 6।','6 × 6.')),
  Q(Y('समबाहु त्रिभुज भुजा 7 cm, परिमाप:','Equilateral triangle side 7 cm, perimeter:'),S('21 cm','14 cm','49 cm','28 cm'),0,Y('3 × 7।','3 × 7.')),
  Q(Y('10 cm × 6 cm आयत को विकर्ण से बाँटने पर एक त्रिभुज का क्षेत्रफल:','A diagonal splits a 10 cm × 6 cm rectangle; area of one triangle:'),S('30 cm²','60 cm²','16 cm²','32 cm²'),0,Y('60 का आधा।','Half of 60.')),
  Q(Y('क्षेत्रफल का मात्रक:','Unit of area:'),S('cm²','cm','kg','°'),0,Y('वर्ग इकाई।','Square unit.')),
  Q(Y('वर्ग का परिमाप 32 m, भुजा:','A square\'s perimeter is 32 m; its side is:'),S('8 m','16 m','4 m','32 m'),0,Y('32 ÷ 4।','32 ÷ 4.')),
  Q(Y('खेत के चारों ओर बाड़ लगाने के लिए चाहिए:','To fence a field we need its:'),M(['परिमाप','perimeter'],['क्षेत्रफल','area'],['आयतन','volume'],['भार','weight']),0,Y('सीमा की लंबाई।','Boundary length.')),
  Q(Y('फ़र्श पर टाइल लगाने के लिए चाहिए:','To tile a floor we need its:'),M(['क्षेत्रफल','area'],['परिमाप','perimeter'],['ऊँचाई','height'],['कोण','angle']),0,Y('सतह।','Surface.'))]);

L('6-maths-7',[
 Y('भिन्न किसी पूरी चीज़ के बराबर हिस्सों को दिखाती है। 3/4 में 3 अंश (लिए गए भाग) और 4 हर (कुल बराबर भाग) है।','A fraction shows equal parts of a whole. In 3/4, 3 is the numerator (parts taken) and 4 the denominator (total equal parts).'),
 Y('भिन्नात्मक इकाई: 1/2, 1/3, 1/4... हर जितना बड़ा, हिस्सा उतना छोटा: 1/8 < 1/4 < 1/2।','Fractional unit: 1/2, 1/3, 1/4... the bigger the denominator, the smaller the piece: 1/8 < 1/4 < 1/2.'),
 Y('भिन्नों को संख्या रेखा पर दिखा सकते हैं। मिश्र भिन्न: 7/4 = 1 3/4 (एक पूरा और तीन चौथाई)।','Fractions can be shown on a number line. Mixed fraction: 7/4 = 1 3/4 (one whole and three quarters).'),
 Y('तुल्य भिन्न: 1/2 = 2/4 = 3/6 (अंश-हर को एक ही संख्या से गुणा)। न्यूनतम रूप: अंश-हर को उभयनिष्ठ गुणनखंड से भाग, जैसे 6/8 = 3/4।','Equivalent fractions: 1/2 = 2/4 = 3/6 (multiply top and bottom by the same number). Lowest terms: divide by a common factor, e.g. 6/8 = 3/4.'),
 Y('समान हर वाली भिन्नों का योग: 2/7 + 3/7 = 5/7। अलग हर हो तो पहले समान हर बनाएँ: 1/2 + 1/3 = 3/6 + 2/6 = 5/6। भारतीय गणितज्ञ ब्रह्मगुप्त (7वीं सदी) ने भिन्नों के जोड़ के नियम लिखे।','Adding like fractions: 2/7 + 3/7 = 5/7. For unlike denominators make them equal first: 1/2 + 1/3 = 3/6 + 2/6 = 5/6. Indian mathematician Brahmagupta (7th century) wrote rules for adding fractions.')
],[
 Y('हल किया उदाहरण: 3 रोटियाँ 4 बच्चों में बराबर बाँटें। हर बच्चे को 3/4 रोटी मिलेगी।','Worked example: share 3 rotis equally among 4 children. Each child gets 3/4 roti.'),
 Y('हल किया उदाहरण: 2/3 और 3/5 में बड़ी? समान हर 15: 10/15 और 9/15, तो 2/3 बड़ी।','Worked example: which is bigger, 2/3 or 3/5? Common denominator 15: 10/15 and 9/15, so 2/3 is bigger.')
],
 Y('भिन्न = अंश/हर; बड़ा हर → छोटी इकाई; मिश्र भिन्न; तुल्य भिन्न; न्यूनतम रूप; जोड़ने से पहले समान हर; ब्रह्मगुप्त।','Fraction = numerator/denominator; bigger denominator → smaller unit; mixed fractions; equivalent fractions; lowest terms; common denominator before adding; Brahmagupta.'),
 [Y('अंश: भिन्न की ऊपर वाली संख्या।','Numerator: top number of a fraction.'),Y('हर: भिन्न की नीचे वाली संख्या।','Denominator: bottom number.'),Y('तुल्य भिन्न: एक ही मान की भिन्नें।','Equivalent fractions: same value.'),Y('मिश्र भिन्न: पूर्ण संख्या + भिन्न।','Mixed fraction: whole number + fraction.'),Y('न्यूनतम रूप: अंश-हर में 1 के अलावा कोई उभयनिष्ठ गुणनखंड नहीं।','Lowest terms: no common factor other than 1.')],
 [Q(Y('3/8 में हर:','Denominator in 3/8:'),S('8','3','11','5'),0,Y('नीचे वाली संख्या।','Bottom number.')),
  Q(Y('सबसे बड़ी:','The largest:'),S('1/2','1/3','1/5','1/8'),0,Y('छोटा हर, बड़ा हिस्सा।','Smaller denominator, bigger piece.')),
  Q(Y('1/2 के तुल्य:','Equivalent to 1/2:'),S('4/8','2/3','3/4','1/4'),0,Y('4/8 = 1/2।','4/8 = 1/2.')),
  Q(Y('6/8 का न्यूनतम रूप:','6/8 in lowest terms:'),S('3/4','2/3','6/8','1/2'),0,Y('2 से भाग।','Divide by 2.')),
  Q(Y('7/4 मिश्र भिन्न में:','7/4 as a mixed fraction:'),S('1 3/4','1 1/4','7 1/4','2 3/4'),0,Y('7 = 4 + 3।','7 = 4 + 3.')),
  Q(Y('2/7 + 3/7 =','2/7 + 3/7 ='),S('5/7','5/14','6/7','1/7'),0,Y('समान हर, अंश जोड़ें।','Like denominators, add numerators.')),
  Q(Y('1/2 + 1/3 =','1/2 + 1/3 ='),S('5/6','2/5','1/6','2/6'),0,Y('3/6 + 2/6।','3/6 + 2/6.')),
  Q(Y('3 रोटियाँ 4 बच्चों में बराबर: हर बच्चे को','3 rotis shared by 4 children: each gets'),S('3/4','4/3','1/4','1/3'),0,Y('3 ÷ 4।','3 ÷ 4.')),
  Q(Y('2/3 और 3/5 में बड़ी:','Larger of 2/3 and 3/5:'),S('2/3','3/5','दोनों बराबर','पता नहीं'),0,Y('10/15 > 9/15।','10/15 > 9/15.')),
  Q(Y('भिन्नों के जोड़ के नियम लिखने वाले भारतीय गणितज्ञ:','Indian mathematician who gave rules for adding fractions:'),M(['ब्रह्मगुप्त','Brahmagupta'],['न्यूटन','Newton'],['पाइथागोरस','Pythagoras'],['यूक्लिड','Euclid']),0,Y('7वीं सदी।','7th century.'))]);

L('6-maths-8',[
 Y('रचना: परकार (कम्पास) और पटरी (रूलर) से सटीक आकृतियाँ बनाना।','Construction: drawing exact shapes with a compass and ruler.'),
 Y('वृत्त: एक बिंदु (केंद्र) से बराबर दूरी पर सभी बिंदुओं का समूह। केंद्र से वृत्त तक की दूरी त्रिज्या; व्यास = 2 × त्रिज्या।','Circle: all points at the same distance from one point (centre). Distance from centre to the circle is the radius; diameter = 2 × radius.'),
 Y('परकार से वृत्त: परकार की नोक केंद्र पर, पेंसिल को त्रिज्या जितना खोलें, घुमाएँ। परकार से रेखाखंड की लंबाई भी नापकर दूसरी जगह उतार सकते हैं।','Circle with a compass: needle on the centre, open the pencil to the radius, rotate. A compass can also copy a segment\'s length to another place.'),
 Y('आयत की रचना: आमने-सामने की भुजाएँ बराबर, हर कोना 90°। आयत के दोनों विकर्ण बराबर होते हैं और एक-दूसरे को समद्विभाजित करते हैं। वर्ग में सब भुजाएँ बराबर।','Constructing a rectangle: opposite sides equal, every corner 90°. Both diagonals of a rectangle are equal and bisect each other. In a square all sides are equal.'),
 Y('आकृतियों से कला: वृत्तों और चापों से फूल, लहरें और डिज़ाइन बनते हैं, जैसे रंगोली।','Art from shapes: circles and arcs make flowers, waves and designs, like rangoli.')
],[
 Y('हल किया उदाहरण: त्रिज्या 3.5 cm वाले वृत्त का व्यास = 2 × 3.5 = 7 cm।','Worked example: a circle of radius 3.5 cm has diameter 2 × 3.5 = 7 cm.'),
 Y('रचना चरण (आयत 6 cm × 4 cm): AB = 6 cm खींचें; A और B पर 90° बनाएँ; दोनों पर 4 cm काटें (C, D); CD मिलाएँ। जाँच: AC = BD (विकर्ण बराबर)।','Construction (rectangle 6 cm × 4 cm): draw AB = 6 cm; make 90° at A and B; mark 4 cm on both (D, C); join DC. Check: AC = BD (diagonals equal).')
],
 Y('परकार + पटरी; वृत्त: केंद्र, त्रिज्या, व्यास = 2 × त्रिज्या; आयत: आमने-सामने भुजाएँ बराबर, कोण 90°, विकर्ण बराबर; वर्ग: सब भुजाएँ बराबर।','Compass + ruler; circle: centre, radius, diameter = 2 × radius; rectangle: opposite sides equal, 90° angles, equal diagonals; square: all sides equal.'),
 [Y('परकार: वृत्त बनाने का यंत्र।','Compass: instrument to draw circles.'),Y('केंद्र: वृत्त का बीच का बिंदु।','Centre: middle point of a circle.'),Y('त्रिज्या: केंद्र से वृत्त तक दूरी।','Radius: distance from centre to circle.'),Y('व्यास: केंद्र से होकर जाने वाली जीवा, 2 × त्रिज्या।','Diameter: chord through the centre, 2 × radius.'),Y('चाप: वृत्त का एक भाग।','Arc: part of a circle.')],
 [Q(Y('वृत्त बनाने का यंत्र:','Instrument to draw a circle:'),M(['परकार','compass'],['चाँदा','protractor'],['थर्मामीटर','thermometer'],['तराज़ू','balance']),0,Y('परकार।','Compass.')),
  Q(Y('त्रिज्या 5 cm, व्यास:','Radius 5 cm, diameter:'),S('10 cm','5 cm','2.5 cm','25 cm'),0,Y('2 × 5।','2 × 5.')),
  Q(Y('व्यास 12 cm, त्रिज्या:','Diameter 12 cm, radius:'),S('6 cm','24 cm','12 cm','3 cm'),0,Y('12 ÷ 2।','12 ÷ 2.')),
  Q(Y('आयत का हर कोण:','Each angle of a rectangle:'),S('90°','60°','45°','180°'),0,Y('समकोण।','Right angle.')),
  Q(Y('आयत के दोनों विकर्ण:','The two diagonals of a rectangle are:'),M(['बराबर','equal'],['अलग','unequal'],['समानांतर','parallel'],['शून्य','zero']),0,Y('और एक-दूसरे को आधा करते हैं।','And bisect each other.')),
  Q(Y('वर्ग की भुजाएँ:','Sides of a square are:'),M(['सभी बराबर','all equal'],['दो-दो बराबर','equal in pairs only'],['सभी अलग','all different'],['कोई नियम नहीं','no rule']),0,Y('चारों बराबर।','All four equal.')),
  Q(Y('वृत्त के सभी बिंदु केंद्र से:','All points of a circle are, from the centre:'),M(['बराबर दूरी पर','at equal distance'],['अलग दूरी पर','at different distances'],['दूर-पास','near and far'],['सटे','touching']),0,Y('यही वृत्त की परिभाषा।','That defines a circle.')),
  Q(Y('वृत्त का एक भाग:','A part of a circle:'),M(['चाप','arc'],['किरण','ray'],['कोण','angle'],['शीर्ष','vertex']),0,Y('चाप।','Arc.')),
  Q(Y('परकार से रेखाखंड की लंबाई:','With a compass a segment\'s length can be:'),M(['दूसरी जगह उतारी जा सकती है','copied elsewhere'],['नहीं मापी जा सकती','never measured'],['दोगुनी हो जाती है','doubled automatically'],['मिट जाती है','erased']),0,Y('परकार खोलकर।','By opening the compass.')),
  Q(Y('त्रिज्या 3.5 cm वृत्त का व्यास:','Diameter of a circle with radius 3.5 cm:'),S('7 cm','3.5 cm','1.75 cm','10.5 cm'),0,Y('2 × 3.5।','2 × 3.5.'))]);

L('6-maths-9',[
 Y('सममिति: जब किसी आकृति को एक रेखा से मोड़ने पर दोनों आधे भाग पूरी तरह एक-दूसरे पर बैठ जाएँ। उस रेखा को सममिति रेखा (सममिति अक्ष) कहते हैं।','Symmetry: when a shape is folded along a line and both halves match exactly. That line is the line of symmetry (axis of symmetry).'),
 Y('सममिति रेखाओं की संख्या: समबाहु त्रिभुज 3, वर्ग 4, आयत 2, वृत्त अनगिनत (अनंत)। अक्षर A, M, T में 1 खड़ी रेखा; H, O में 2।','Lines of symmetry: equilateral triangle 3, square 4, rectangle 2, circle infinitely many. Letters A, M, T have 1 vertical line; H and O have 2.'),
 Y('घूर्णन सममिति: आकृति को उसके केंद्र पर घुमाने पर पूरे चक्कर से पहले ही वह पहले जैसी दिखे। जैसे पंखे की पंखुड़ियाँ।','Rotational symmetry: when a shape turned about its centre looks the same before a full turn. Like fan blades.'),
 Y('सममिति कोण: सबसे छोटा कोण जिस पर घुमाने से आकृति वैसी ही दिखे। वर्ग: 90°, समबाहु त्रिभुज: 120°। सममिति का क्रम = 360° ÷ सममिति कोण (वर्ग 4, त्रिभुज 3)।','Angle of symmetry: smallest turn after which the shape looks the same. Square: 90°, equilateral triangle: 120°. Order = 360° ÷ angle (square 4, triangle 3).'),
 Y('सममिति प्रकृति और कला में: तितली, पत्तियाँ, ताजमहल, रंगोली, मधुबनी चित्र। अशोक चक्र (24 तीलियाँ) में घूर्णन सममिति है।','Symmetry in nature and art: butterflies, leaves, the Taj Mahal, rangoli, Madhubani paintings. The Ashoka Chakra (24 spokes) has rotational symmetry.')
],[
 Y('हल किया उदाहरण: नियमित षट्भुज का सममिति कोण = 360° ÷ 6 = 60°, क्रम = 6।','Worked example: a regular hexagon\'s angle of symmetry = 360° ÷ 6 = 60°, order = 6.'),
 Y('गतिविधि: कागज़ को आधा मोड़कर स्याही की बूँद डालें और दबाएँ। खोलने पर बनी आकृति में मोड़ वाली रेखा सममिति रेखा है।','Activity: fold paper in half, put an ink drop and press. On opening, the fold is the line of symmetry of the blot.')
],
 Y('सममिति रेखा; वर्ग 4, आयत 2, समबाहु त्रिभुज 3, वृत्त अनंत; घूर्णन सममिति; सममिति कोण (वर्ग 90°, त्रिभुज 120°); क्रम = 360° ÷ कोण।','Line of symmetry; square 4, rectangle 2, equilateral triangle 3, circle infinite; rotational symmetry; angle (square 90°, triangle 120°); order = 360° ÷ angle.'),
 [Y('सममिति: दोनों भाग एक जैसे।','Symmetry: both parts alike.'),Y('सममिति रेखा: मोड़ने वाली रेखा जिस पर भाग मिलें।','Line of symmetry: fold line where halves match.'),Y('घूर्णन सममिति: घुमाने पर वैसा ही दिखना।','Rotational symmetry: looks the same when turned.'),Y('सममिति कोण: सबसे छोटा ऐसा घुमाव।','Angle of symmetry: smallest such turn.'),Y('सममिति का क्रम: पूरे चक्कर में कितनी बार वैसा दिखे।','Order of symmetry: how many times it looks the same in a full turn.')],
 [Q(Y('वर्ग में सममिति रेखाएँ:','Lines of symmetry in a square:'),S('4','2','1','0'),0,Y('2 मध्य + 2 विकर्ण।','2 middle + 2 diagonals.')),
  Q(Y('आयत (वर्ग नहीं) में सममिति रेखाएँ:','Lines of symmetry in a rectangle (not square):'),S('2','4','1','0'),0,Y('विकर्ण सममिति रेखा नहीं।','Diagonals are not lines of symmetry.')),
  Q(Y('समबाहु त्रिभुज में सममिति रेखाएँ:','Lines of symmetry in an equilateral triangle:'),S('3','1','2','6'),0,Y('हर शीर्ष से।','From each vertex.')),
  Q(Y('वृत्त में सममिति रेखाएँ:','Lines of symmetry in a circle:'),M(['अनगिनत','infinitely many'],['1','1'],['2','2'],['4','4']),0,Y('हर व्यास।','Every diameter.')),
  Q(Y('वर्ग का सममिति कोण:','Angle of symmetry of a square:'),S('90°','45°','180°','120°'),0,Y('360° ÷ 4।','360° ÷ 4.')),
  Q(Y('समबाहु त्रिभुज का सममिति कोण:','Angle of symmetry of an equilateral triangle:'),S('120°','60°','90°','180°'),0,Y('360° ÷ 3।','360° ÷ 3.')),
  Q(Y('नियमित षट्भुज का सममिति क्रम:','Order of symmetry of a regular hexagon:'),S('6','3','4','12'),0,Y('360° ÷ 60°।','360° ÷ 60°.')),
  Q(Y('किस अक्षर में खड़ी सममिति रेखा है?','Which letter has a vertical line of symmetry?'),S('A','F','G','J'),0,Y('A को बीच से मोड़ें।','Fold A down the middle.')),
  Q(Y('सममिति का क्रम =','Order of symmetry ='),M(['360° ÷ सममिति कोण','360° ÷ angle of symmetry'],['180° × कोण','180° × angle'],['कोण + 90°','angle + 90°'],['भुजाएँ × 2','sides × 2']),0,Y('सूत्र।','Formula.')),
  Q(Y('घूर्णन सममिति का उदाहरण:','Example of rotational symmetry:'),M(['पंखे की पंखुड़ियाँ','fan blades'],['अक्षर J','letter J'],['टेढ़ी लकीर','a scribble'],['जूता','a shoe']),0,Y('घुमाने पर वैसा ही।','Looks same when turned.'))]);

L('6-maths-10',[
 Y('शून्य से छोटी संख्याएँ ऋणात्मक संख्याएँ हैं: -1, -2, -3... धनात्मक, ऋणात्मक संख्याएँ और 0 मिलकर पूर्णांक कहलाते हैं: ..., -3, -2, -1, 0, 1, 2, 3, ...','Numbers less than zero are negative numbers: -1, -2, -3... Positive numbers, negative numbers and 0 together are integers: ..., -3, -2, -1, 0, 1, 2, 3, ...'),
 Y('जीवन में ऋणात्मक: भूतल (ग्राउंड फ़्लोर) 0, ऊपर की मंज़िलें +1, +2, नीचे बेसमेंट -1, -2। बहुत ठंडी जगह का ताप -5°C। समुद्र तल से नीचे की गहराई।','Negatives in life: ground floor 0, upper floors +1, +2, basements -1, -2. A very cold place at -5°C. Depth below sea level.'),
 Y('संख्या रेखा पर 0 के दाईं ओर धनात्मक, बाईं ओर ऋणात्मक। दाईं ओर वाली संख्या हमेशा बड़ी: -2 > -5, 0 > -1।','On the number line positives are to the right of 0, negatives to the left. The number further right is always bigger: -2 > -5, 0 > -1.'),
 Y('जोड़: धनात्मक जोड़ने पर दाईं ओर, ऋणात्मक जोड़ने पर बाईं ओर चलें। (+3) + (-5) = -2। किसी संख्या और उसके विपरीत का योग 0: 4 + (-4) = 0।','Adding: move right to add a positive, left to add a negative. (+3) + (-5) = -2. A number plus its opposite is 0: 4 + (-4) = 0.'),
 Y('घटाना = विपरीत को जोड़ना: 5 - (-2) = 5 + 2 = 7। टोकन मॉडल: धन (+) और ऋण (-) टोकन का जोड़ा मिलकर शून्य बनाता है। ब्रह्मगुप्त ने लगभग 628 ई. में शून्य और ऋणात्मक संख्याओं के नियम लिखे (धन = लाभ, ऋण = कर्ज़)।','Subtracting = adding the opposite: 5 - (-2) = 5 + 2 = 7. Token model: a (+) and a (-) token pair makes zero. Brahmagupta (about 628 CE) wrote rules for zero and negatives (positive = fortune, negative = debt).')
],[
 Y('हल किया उदाहरण (लिफ़्ट): आप मंज़िल +3 पर हैं, 5 मंज़िल नीचे जाते हैं: 3 + (-5) = -2, यानी बेसमेंट 2।','Worked example (lift): you are on floor +3 and go down 5 floors: 3 + (-5) = -2, i.e. basement 2.'),
 Y('हल किया उदाहरण (ताप): सुबह -4°C, दोपहर तक 9°C बढ़ा: -4 + 9 = 5°C।','Worked example (temperature): morning -4°C, rises 9°C by noon: -4 + 9 = 5°C.')
],
 Y('पूर्णांक = ऋणात्मक + 0 + धनात्मक; संख्या रेखा पर दाईं ओर बड़ी; a + (-a) = 0; घटाना = विपरीत जोड़ना; ब्रह्मगुप्त के नियम।','Integers = negatives + 0 + positives; right is bigger on number line; a + (-a) = 0; subtract = add opposite; Brahmagupta\'s rules.'),
 [Y('पूर्णांक: ..., -2, -1, 0, 1, 2, ...','Integers: ..., -2, -1, 0, 1, 2, ...'),Y('ऋणात्मक संख्या: 0 से छोटी।','Negative number: less than 0.'),Y('विपरीत संख्या: जिसके जोड़ से 0 बने (5 और -5)।','Additive inverse: adds to 0 (5 and -5).'),Y('संख्या रेखा: संख्याएँ क्रम से दिखाने वाली रेखा।','Number line: line showing numbers in order.'),Y('शून्य जोड़ा: एक + और एक - टोकन।','Zero pair: one + and one - token.')],
 [Q(Y('-3 और -7 में बड़ी:','Larger of -3 and -7:'),S('-3','-7','दोनों बराबर','पता नहीं'),0,Y('-3 दाईं ओर।','-3 is to the right.')),
  Q(Y('(+3) + (-5) =','(+3) + (-5) ='),S('-2','2','8','-8'),0,Y('बाईं ओर 5 कदम।','5 steps left.')),
  Q(Y('5 - (-2) =','5 - (-2) ='),S('7','3','-7','-3'),0,Y('5 + 2।','5 + 2.')),
  Q(Y('(-4) + (-6) =','(-4) + (-6) ='),S('-10','10','2','-2'),0,Y('दोनों ऋण, जोड़ें।','Both negative, add.')),
  Q(Y('8 का विपरीत:','Opposite of 8:'),S('-8','8','0','1/8'),0,Y('8 + (-8) = 0।','8 + (-8) = 0.')),
  Q(Y('भूतल 0 है, बेसमेंट 2 =','Ground floor is 0; basement 2 ='),S('-2','+2','0','20'),0,Y('नीचे = ऋणात्मक।','Below = negative.')),
  Q(Y('ताप -4°C से 9°C बढ़ा:','Temperature -4°C rises by 9°C:'),S('5°C','13°C','-13°C','-5°C'),0,Y('-4 + 9।','-4 + 9.')),
  Q(Y('शून्य और ऋणात्मक संख्याओं के नियम लिखने वाले:','Who wrote rules for zero and negative numbers?'),M(['ब्रह्मगुप्त','Brahmagupta'],['आर्यभट','Aryabhata'],['भास्कर','Bhaskara'],['रामानुजन','Ramanujan']),0,Y('लगभग 628 ई.।','About 628 CE.')),
  Q(Y('0 है:','0 is:'),M(['न धनात्मक न ऋणात्मक','neither positive nor negative'],['धनात्मक','positive'],['ऋणात्मक','negative'],['भिन्न','a fraction']),0,Y('बीच का पूर्णांक।','The middle integer.')),
  Q(Y('(-2) - 3 =','(-2) - 3 ='),S('-5','1','5','-1'),0,Y('बाईं ओर 3 और।','3 more to the left.'))]);
})();
