// Class 8 Maths (Ganita Prakash Part 2) Ch 2 The Baudhayana-Pythagoras Theorem (site chapter 9): "Figure it Out" solutions
(function(){
const BP=['बौधायन-पाइथागोरस प्रमेय: समकोण त्रिभुज में कर्ण (समकोण के सामने की भुजा) c और बाकी भुजाएँ a, b हों तो c² = a² + b²। यानी कर्ण पर बना वर्ग = बाकी दो भुजाओं पर बने वर्गों का योग।','Baudhayana-Pythagoras theorem: in a right triangle with hypotenuse c (opposite the right angle) and legs a, b: c² = a² + b². The square on the hypotenuse = sum of the squares on the other two sides.'];
const TR=['बौधायन त्रिक (Pythagorean triple): पूर्ण संख्याएँ (a, b, c) जिनमें a² + b² = c²। यदि a, b, c का कोई साझा गुणनखंड न हो तो त्रिक "मूल" (primitive) है।','Baudhayana triple: whole numbers (a, b, c) with a² + b² = c². If a, b, c have no common factor, the triple is primitive.'];
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});

SX('8-maths-9',T(1,'वर्ग को दोगुना करना','Doubling a Square'),[
{n:'1',fs:FIG(330,150,[['P',[10,40,70,40,70,100,10,100]],['L',10,40,70,100,'d'],['P',[80,40,140,40,140,100,80,100]],['L',80,40,140,100,'d'],['T',75,125,'A + A'],['T',160,75,'→'],['P',[245,15,305,75,245,135,185,75],'f'],['L',185,75,305,75,'d'],['L',245,15,245,135,'d'],['R',245,75,305,75,245,15],['T',245,148,'2A']]),
 q:['दो एक जैसे वर्गों को टुकड़ों में काटकर क्या दोगुने क्षेत्रफल का एक वर्ग बना सकते हैं?','Can two identical squares be cut into pieces and rearranged into one square of double area?'],
 c:BP,
 s:[['हर वर्ग को एक विकर्ण से काटें ⇒ 4 समकोण समद्विबाहु त्रिभुज।','Cut each square along a diagonal ⇒ 4 isosceles right triangles.'],
  ['चारों के समकोण एक बिंदु पर मिलाएँ; कर्ण बाहर की ओर — ये नए वर्ग की भुजाएँ बनते हैं।','Put the four right angles together at one point, hypotenuses outward — they form the sides of a new square.'],
  ['नया क्षेत्रफल = 4 × {A|2} = 2A','New area = 4 × {A|2} = 2A']],
 a:['हाँ; नए वर्ग की भुजा = पुराने वर्ग का विकर्ण, क्षेत्रफल 2A।','Yes; the new side = the old diagonal, area 2A.']},
{n:'2',f:FIG(200,140,[['P',[30,120,150,120,30,20],'f'],['R',30,120,150,120,30,20],['K',30,120,150,120],['K',30,120,30,20],['T',90,136,'a'],['T',18,74,'a','e'],['T',98,62,'c = ?','s']]),
 q:['समद्विबाहु समकोण त्रिभुज की बराबर भुजाएँ a हों, तो कर्ण c और उसकी एक दशमलव तक सीमाएँ: (i) a = 3 (ii) a = 4 (iii) a = 6 (iv) a = 8 (v) a = 9','Isosceles right triangle with equal sides a: find hypotenuse c and bounds to one decimal: (i) a = 3 (ii) a = 4 (iii) a = 6 (iv) a = 8 (v) a = 9'],
 c:BP,
 p:[P('(i)','a = 3',['c² = 9 + 9 = 18','4.2² = 17.64 < 18 < 4.3² = 18.49'],'c = √18,  4.2 < c < 4.3'),
  P('(ii)','a = 4',['c² = 32','5.6² = 31.36 < 32 < 5.7² = 32.49'],'c = √32,  5.6 < c < 5.7'),
  P('(iii)','a = 6',['c² = 72','8.4² = 70.56 < 72 < 8.5² = 72.25'],'c = √72,  8.4 < c < 8.5'),
  P('(iv)','a = 8',['c² = 128','11.3² = 127.69 < 128 < 11.4² = 129.96'],'c = √128,  11.3 < c < 11.4'),
  P('(v)','a = 9',['c² = 162','12.7² = 161.29 < 162 < 12.8² = 163.84'],'c = √162,  12.7 < c < 12.8')],
 a:'√18, √32, √72, √128, √162',
 w:['c = a + a = 2a लिखना गलत है; c² = a² + a²।','c = a + a = 2a is wrong; c² = a² + a².']},
{n:'3',q:['समद्विबाहु समकोण त्रिभुज का कर्ण 10 है। बाकी भुजाएँ?','An isosceles right triangle has hypotenuse 10. Find the other sides.'],
 c:BP,s:['a² + a² = 100','2a² = 100 ⇒ a² = 50','a = √50 = 5√2 ≈ 7.07'],a:'√50 = 5√2 ≈ 7.07'}
]);

SX('8-maths-9',T(2,'प्रमेय का प्रयोग','Using the Theorem'),[
{n:'1',f:FIG(220,130,[['P',[30,110,190,110,30,40]],['R',30,110,190,110,30,40],['T',110,126,'12 cm'],['T',24,80,'5 cm','e'],['T',118,66,'?','s']]),
 q:['समकोण त्रिभुज की भुजाएँ 5 cm और 12 cm। कर्ण?','Right triangle legs 5 cm and 12 cm. Hypotenuse?'],c:BP,s:['c² = 25 + 144 = 169','c = 13'],a:'13 cm'},
{n:'2',f:FIG(220,130,[['P',[30,110,190,110,30,40]],['R',30,110,190,110,30,40],['T',110,126,'?'],['T',24,80,'8 cm','e'],['T',118,66,'17 cm','s']]),
 q:['छोटी भुजा 8 cm, कर्ण 17 cm। तीसरी भुजा?','Short side 8 cm, hypotenuse 17 cm. Third side?'],c:BP,s:['b² = 289 − 64 = 225','b = 15'],a:'15 cm',w:['17² + 8² जोड़ना गलत है; कर्ण दिया हो तो घटाएँ।','Adding 17² + 8² is wrong; subtract when the hypotenuse is given.']},
{n:'3',fs:FIG(330,150,[['P',[20,120,80,120,80,60,20,60]],['T',50,95,'a²'],['L',20,60,80,120,'r'],['T',58,82,'√2a','s',12],['P',[150,130,235,130,150,70]],['R',150,130,235,130,150,70],['T',192,145,'√2 a'],['T',144,104,'a','e'],['T',200,92,'√3 a','s'],['P',[250,130,320,130,250,95]],['R',250,130,320,130,250,95],['T',285,145,'2a'],['T',244,116,'a','e'],['T',290,104,'√5 a','s']]),
 q:['दिए वर्ग से 3 गुना और 5 गुना क्षेत्रफल वाले वर्ग बनाइए (शुल्ब सूत्र)।','Construct squares with 3 times and 5 times the area of a given square (Sulba-Sutra).'],
 c:BP,
 s:[['भुजा a। पहले a और a से समकोण त्रिभुज ⇒ कर्ण √2 a (क्षेत्रफल 2a²)।','Side a. Right triangle with legs a, a ⇒ hypotenuse √2 a (area 2a²).'],
  ['अब भुजाएँ √2 a और a से समकोण त्रिभुज ⇒ कर्ण² = 2a² + a² = 3a²','Now right triangle with legs √2 a and a ⇒ hypotenuse² = 2a² + a² = 3a²'],
  ['5 गुना: भुजाएँ 2a और a से समकोण त्रिभुज ⇒ कर्ण² = 4a² + a² = 5a²','5 times: legs 2a and a ⇒ hypotenuse² = 4a² + a² = 5a²'],
  ['इन कर्णों पर वर्ग बनाएँ।','Draw squares on these hypotenuses.']],
 a:['भुजा √3 a (क्षेत्रफल 3a²) और भुजा √5 a (क्षेत्रफल 5a²)','Side √3 a (area 3a²) and side √5 a (area 5a²)']},
{n:'4',q:['समकोण त्रिभुज (कर्ण c): (i) a = 5, b = 7 (ii) a = 8, b = 12 (iii) a = 9, c = 15 (iv) a = 7, b = 12 (v) a = 1.5, b = 3.5','Right triangle (hypotenuse c): (i) a = 5, b = 7 (ii) a = 8, b = 12 (iii) a = 9, c = 15 (iv) a = 7, b = 12 (v) a = 1.5, b = 3.5'],
 c:BP,
 p:[P('(i)','5, 7',['c² = 25 + 49 = 74'],'c = √74 ≈ 8.6'),P('(ii)','8, 12',['c² = 64 + 144 = 208'],'c = √208 = 4√13 ≈ 14.4'),
  P('(iii)','a = 9, c = 15',['b² = 225 − 81 = 144'],'b = 12'),P('(iv)','7, 12',['c² = 49 + 144 = 193'],'c = √193 ≈ 13.9'),
  P('(v)','1.5, 3.5',['c² = 2.25 + 12.25 = 14.5'],'c = √14.5 ≈ 3.8')],
 a:'√74,  √208,  12,  √193,  √14.5'}
]);

SX('8-maths-9',T(3,'बौधायन त्रिक','Baudhayana Triples'),[
{n:'1',q:['(n − 1)² + (2n − 1) = n² से पाँच और त्रिक बनाइए।','Use (n − 1)² + (2n − 1) = n² to find five more triples.'],
 c:TR,
 s:[[['2n − 1 एक वर्ग संख्या होनी चाहिए (विषम वर्ग: 49, 81, 121, 169, 225)','2n − 1 must be a square (odd squares: 49, 81, 121, 169, 225)'],'तब तीनों पूर्ण वर्ग','Then all three are squares'],
  '2n − 1 = 49 ⇒ n = 25 ⇒ 7² + 24² = 25²',
  '2n − 1 = 81 ⇒ n = 41 ⇒ 9² + 40² = 41²',
  '2n − 1 = 121 ⇒ n = 61 ⇒ 11² + 60² = 61²',
  '2n − 1 = 169 ⇒ n = 85 ⇒ 13² + 84² = 85²',
  '2n − 1 = 225 ⇒ n = 113 ⇒ 15² + 112² = 113²'],
 a:'(7, 24, 25), (9, 40, 41), (11, 60, 61), (13, 84, 85), (15, 112, 113)'},
{n:'2',q:['क्या इस विधि से कोई गैर-मूल (non-primitive) त्रिक मिल सकता है?','Can this method give a non-primitive triple?'],
 c:TR,s:[['त्रिक में n − 1 और n आते हैं — ये क्रमागत संख्याएँ हैं।','The triple contains n − 1 and n — consecutive numbers.'],['क्रमागत संख्याओं का HCF = 1, इसलिए तीनों का कोई साझा गुणनखंड नहीं।','Consecutive numbers have HCF 1, so the three share no factor.']],
 a:['नहीं, हर त्रिक मूल होगा।','No, every triple is primitive.']},
{n:'3',q:['क्या ऐसे मूल त्रिक हैं जो इस विधि से नहीं मिलते?','Are there primitive triples this method does not give?'],
 c:TR,s:[['इस विधि में c − b = 1 होता है।','This method always has c − b = 1.'],'8² + 15² = 64 + 225 = 289 = 17²  (17 − 15 = 2)','20² + 21² = 400 + 441 = 841 = 29²  (29 − 21 = 8)'],
 a:['हाँ, जैसे (8, 15, 17) और (20, 21, 29)।','Yes, e.g. (8, 15, 17) and (20, 21, 29).']}
]);

SX('8-maths-9',T(4,'अध्याय के अंत में','End of Chapter'),[
{n:'1',q:['5 cm भुजा वाले वर्ग का विकर्ण?','Diagonal of a square of side 5 cm?'],c:BP,s:['d² = 25 + 25 = 50','d = √50 = 5√2 ≈ 7.07'],a:'5√2 cm ≈ 7.07 cm'},
{n:'2',q:['चित्र के समकोण त्रिभुजों की अज्ञात भुजा: (i) भुजाएँ 7, 9 (ii) भुजाएँ 4, 10 (iii) कर्ण 41, भुजा 40 (iv) कर्ण √200, भुजा 10 (v) भुजाएँ 10, √150 (vi) कर्ण 45, भुजा 27','Missing sides in the figures: (i) legs 7, 9 (ii) legs 4, 10 (iii) hypotenuse 41, leg 40 (iv) hypotenuse √200, leg 10 (v) legs 10, √150 (vi) hypotenuse 45, leg 27'],
 c:BP,
 p:[P('(i)','7, 9',['49 + 81 = 130'],'√130'),P('(ii)','4, 10',['16 + 100 = 116'],'√116 = 2√29'),P('(iii)','41, 40',['1681 − 1600 = 81'],'9'),
  P('(iv)','√200, 10',['200 − 100 = 100'],'10'),P('(v)','10, √150',['100 + 150 = 250'],'√250 = 5√10'),P('(vi)','45, 27',['2025 − 729 = 1296'],'36')],
 a:'√130,  2√29,  9,  10,  5√10,  36'},
{n:'3',f:FIG(260,120,[['P',[20,60,130,20,240,60,130,100]],['L',20,60,240,60,'d'],['L',130,20,130,100,'d'],['R',130,60,240,60,130,20],['T',185,74,'35'],['T',138,44,'12','s'],['T',188,34,'?','s']]),
 q:['समचतुर्भुज के विकर्ण 24 और 70 हैं। भुजा?','A rhombus has diagonals 24 and 70. Find its side.'],
 c:['समचतुर्भुज के विकर्ण एक-दूसरे को समकोण पर समद्विभाजित करते हैं।','The diagonals of a rhombus bisect each other at right angles.'],
 s:[['आधे विकर्ण: 12 और 35','Half-diagonals: 12 and 35'],'s² = 144 + 1225 = 1369','s = 37'],a:'37',w:['24 और 70 सीधे लेना गलत है; आधे लें।','Using 24 and 70 directly is wrong; take halves.']},
{n:'4',q:['दिखाइए कि कर्ण समकोण त्रिभुज की सबसे लंबी भुजा है।','Show that the hypotenuse is the longest side of a right triangle.'],
 c:BP,s:['c² = a² + b²',['b² > 0 ⇒ c² > a² ⇒ c > a','b² > 0 ⇒ c² > a² ⇒ c > a'],['इसी तरह c > b','Similarly c > b']],a:['c, a और b दोनों से बड़ा है।','c is greater than both a and b.']},
{n:'5',q:['सत्य या असत्य: हर बौधायन त्रिक या तो मूल है या किसी मूल त्रिक का गुणज।','True or false: every Baudhayana triple is primitive or a multiple of a primitive one.'],
 c:TR,s:[['त्रिक को उसके HCF से भाग दें ⇒ मूल त्रिक मिलता है।','Divide a triple by its HCF ⇒ a primitive triple.'],'(6, 8, 10) = 2 × (3, 4, 5)'],a:['सत्य','True']},
{n:'6',q:['पूर्णांक भुजाओं और पूर्णांक विकर्ण वाले पाँच आयत बताइए।','Give five rectangles with whole-number sides and diagonal.'],
 c:TR,s:['3 × 4 → 5,   5 × 12 → 13,   6 × 8 → 10,   8 × 15 → 17,   7 × 24 → 25'],a:'(3, 4, 5), (5, 12, 13), (6, 8, 10), (8, 15, 17), (7, 24, 25)'},
{n:'7',q:['7² − 5² क्षेत्रफल वाला वर्ग बनाइए।','Construct a square of area 7² − 5².'],
 c:BP,
 s:['7² − 5² = 49 − 25 = 24',
  ['कर्ण 7 और एक भुजा 5 वाला समकोण त्रिभुज बनाएँ: 5 cm की रेखा, उसके सिरे पर समकोण, दूसरे सिरे से 7 cm का चाप।','Draw a right triangle with hypotenuse 7 and leg 5: 5 cm line, right angle at one end, 7 cm arc from the other end.'],
  ['तीसरी भुजा² = 49 − 25 = 24; इस भुजा पर वर्ग बनाएँ।','Third side² = 49 − 25 = 24; draw a square on it.']],
 a:['भुजा √24 ≈ 4.9 cm, क्षेत्रफल 24 वर्ग इकाई','Side √24 ≈ 4.9 cm, area 24 square units']},
{n:'8',fs:FIG(300,110,[['G',10,10,9,3,30],['P',[10,40,40,10,70,40,40,70],'f'],['T',40,100,'1² + 1² = 2'],['P',[130,70,190,40,160,-20+30,100,40],'f'],['T',160,100,'2² + 1² = 5']]),
 q:['बिंदु-ग्रिड पर कोनों को बिंदुओं पर रखते हुए (i) क्षेत्रफल 2, 3, 4, 5 वाले वर्ग बन सकते हैं? (ii) कौन-कौन से पूर्णांक क्षेत्रफल संभव हैं?','On a dot grid with corners on dots: (i) can you make squares of area 2, 3, 4, 5? (ii) which whole-number areas are possible?'],
 c:['तिरछे वर्ग की भुजा एक समकोण त्रिभुज का कर्ण है जिसकी भुजाएँ a, b ग्रिड-खाने हैं; क्षेत्रफल = a² + b²।','A tilted square\'s side is the hypotenuse of a right triangle with legs a, b grid units; area = a² + b².'],
 p:[P('(i)','2, 3, 4, 5',['2 = 1² + 1² ✓','3 ✗','4 = 2² + 0² ✓','5 = 2² + 1² ✓'],['2 हाँ, 3 नहीं, 4 हाँ, 5 हाँ','2 yes, 3 no, 4 yes, 5 yes']),
  P('(ii)',['संभव क्षेत्रफल','Possible areas'],[['जो दो पूर्ण वर्गों का योग हों','Those that are sums of two squares']],'1, 2, 4, 5, 8, 9, 10, 13, 16, 17, 18, 20, 25, …')],
 a:['3 छोड़कर बाकी; सामान्य: a² + b² वाले क्षेत्रफल (अनंत)।','All except 3; in general areas of the form a² + b² (infinitely many).']},
{n:'9',f:FIG(200,150,[['P',[30,130,170,130,100,8.8]],['L',100,8.8,100,130,'d'],['R',100,130,170,130,100,8.8],['T',65,146,'3'],['T',135,146,'3'],['T',142,66,'6','s'],['T',106,90,'h','s']]),
 q:['6 भुजा वाले समबाहु त्रिभुज की ऊँचाई और क्षेत्रफल?','Height and area of an equilateral triangle of side 6?'],
 c:BP,s:[['ऊँचाई आधार को 3-3 में बाँटती है','The height splits the base into 3 and 3'],'h² = 36 − 9 = 27 ⇒ h = 3√3 ≈ 5.2',['क्षेत्रफल = {1|2} × 6 × 3√3 = 9√3 ≈ 15.6','Area = {1|2} × 6 × 3√3 = 9√3 ≈ 15.6']],
 a:['ऊँचाई 3√3, क्षेत्रफल 9√3 वर्ग इकाई','Height 3√3, area 9√3 square units']}
]);
})();
