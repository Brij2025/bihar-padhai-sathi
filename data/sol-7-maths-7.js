// Class 7 Maths (Ganita Prakash Part 1) Ch 7 A Tale of Three Intersecting Lines: "Figure it Out" solutions
(function(){
const TI=['त्रिभुज असमिका: त्रिभुज बनने के लिए सबसे बड़ी भुजा < बाकी दो भुजाओं का योग। यदि सबसे बड़ी भुजा ≥ बाकी दोनों का योग, तो त्रिभुज नहीं बनता।','Triangle inequality: a triangle exists only if the longest side < sum of the other two. If the longest side ≥ the sum of the other two, no triangle.'];
const AS=['त्रिभुज के तीनों कोणों का योग = 180°। इसलिए तीसरा कोण = 180° − (बाकी दो कोणों का योग)।','The three angles of a triangle add up to 180°. So the third angle = 180° − (sum of the other two).'];
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});
const WT=['सबसे बड़ी भुजा को बाकी दो के योग से ही मिलाएँ; बराबर होने पर भी त्रिभुज नहीं बनता (सब एक सीधी रेखा में)।','Compare the longest side with the sum of the other two; if equal, there is still no triangle (all on one straight line).'];
const yes=['बनता है ✓','Possible ✓'],no=['नहीं बनता ✗','Not possible ✗'];

SX('7-maths-7',T('A','पृष्ठ 150','Page 150'),[
{n:'1',q:['वृत्त पर कुछ बिंदु और उसका केंद्र O दिया है। इनसे समद्विबाहु त्रिभुज बनाइए।','Some points on a circle and its centre O are given. Use them to form isosceles triangles.'],
 c:['समद्विबाहु त्रिभुज = दो भुजाएँ बराबर। वृत्त की सभी त्रिज्याएँ बराबर होती हैं।','Isosceles triangle = two equal sides. All radii of a circle are equal.'],
 f:FIG(160,160,[['C',80,80,70],['D',80,80],['L',80,80,10,80],['L',80,80,115,19.4],['L',10,80,115,19.4,'r'],['T',80,98,'O','m'],['T',-2,85,'P','m'],['T',122,14,'Q','m']]),
 s:[['O को वृत्त के दो बिंदुओं P और Q से मिलाएँ','Join O to two points P and Q on the circle'],['OP = OQ = त्रिज्या','OP = OQ = radius'],[['इसलिए ΔOPQ समद्विबाहु है','So ΔOPQ is isosceles'],'दो बराबर भुजाएँ','Two equal sides']],
 a:['ΔOPQ (O + वृत्त के कोई दो बिंदु) हमेशा समद्विबाहु','ΔOPQ (O + any two points on the circle) is always isosceles'],
 w:['वृत्त के तीन बिंदु (बिना O) से बना त्रिभुज ज़रूरी नहीं कि समद्विबाहु हो।','A triangle from three points on the circle (without O) need not be isosceles.']},
{n:'2',q:['समान माप के दो वृत्त, केंद्र A और B, हर एक दूसरे के केंद्र से होकर जाता है; वे P और Q पर मिलते हैं। कौन-से त्रिभुज समद्विबाहु/समबाहु हैं?','Two equal circles with centres A and B each pass through the other centre and meet at P and Q. Which triangles are isosceles/equilateral?'],
 c:['सभी त्रिज्याएँ बराबर: AB = AP = AQ = BP = BQ = r।','All radii equal: AB = AP = AQ = BP = BQ = r.'],
 f:FIG(220,170,[['C',80,85,60],['C',140,85,60],['P',[80,85,140,85,110,33]],['L',80,85,110,137],['L',140,85,110,137],['L',110,33,110,137,'d'],['T',72,90,'A','e'],['T',148,90,'B','s'],['T',110,26,'P','m'],['T',110,153,'Q','m']]),
 s:[['AB = AP = BP = r','ΔABP की तीनों भुजाएँ','All sides of ΔABP'],['AB = AQ = BQ = r','ΔABQ','ΔABQ'],['AP = AQ','ΔAPQ','ΔAPQ'],['BP = BQ','ΔBPQ','ΔBPQ']],
 a:['समबाहु: ΔABP, ΔABQ;  समद्विबाहु: ΔAPQ, ΔBPQ','Equilateral: ΔABP, ΔABQ;  isosceles: ΔAPQ, ΔBPQ']}
]);

SX('7-maths-7',T('B','पृष्ठ 154–159','Pages 154–159'),[
{n:'1',q:['बिना बनाए बताइए कि क्या ये त्रिभुज बन सकते हैं: (i) 3 cm, 4 cm, 8 cm (ii) 2 cm, 3 cm, 6 cm','Without constructing, check whether these form triangles: (i) 3 cm, 4 cm, 8 cm (ii) 2 cm, 3 cm, 6 cm'],
 c:TI,
 p:[P('(i)','3, 4, 8',['3 + 4 = 7 < 8'],no),P('(ii)','2, 3, 6',['2 + 3 = 5 < 6'],no)],
 a:['दोनों से त्रिभुज नहीं बनता','Neither forms a triangle'],
 w:WT},
{n:'2',q:['क्या त्रिभुज बन सकता है? (a) 10 km, 10 km, 25 km (b) 5 mm, 10 mm, 20 mm (c) 12 cm, 20 cm, 40 cm','Can a triangle be formed? (a) 10 km, 10 km, 25 km (b) 5 mm, 10 mm, 20 mm (c) 12 cm, 20 cm, 40 cm'],
 c:TI,
 p:[P('(a)','10, 10, 25',['10 + 10 = 20 < 25'],no),P('(b)','5, 10, 20',['5 + 10 = 15 < 20'],no),P('(c)','12, 20, 40',['12 + 20 = 32 < 40'],no)],
 a:['तीनों में नहीं','None of the three'],
 w:WT},
{n:'3',q:['भुजाएँ a ≤ b ≤ c हों तो त्रिभुज की जाँच के लिए कौन-सी तुलना काफ़ी है?','If the sides are a ≤ b ≤ c, which comparison is enough to check for a triangle?'],
 c:TI,
 s:[['a < b + c और b < a + c हमेशा सत्य (c सबसे बड़ा है)','a < b + c and b < a + c are always true (c is the largest)'],['सिर्फ c < a + b जाँचें','Only check c < a + b'],['उदाहरण: 10, 15, 30 → 10 + 15 = 25 < 30 ✗','Example: 10, 15, 30 → 10 + 15 = 25 < 30 ✗']],
 a:['सिर्फ सबसे बड़ी भुजा < बाकी दोनों का योग','Only: longest side < sum of the other two']},
{n:'4',q:['किनसे त्रिभुज बनेगा? (a) 2, 3, 5 (b) 3, 4, 6 (c) 2, 4, 8 (d) 5, 5, 8 (e) 10, 20, 25 (f) 10, 20, 35 (g) 24, 26, 28','Which lengths form a triangle? (a) 2, 3, 5 (b) 3, 4, 6 (c) 2, 4, 8 (d) 5, 5, 8 (e) 10, 20, 25 (f) 10, 20, 35 (g) 24, 26, 28'],
 c:TI,
 p:[P('(a)','2, 3, 5',['2 + 3 = 5 = 5'],no),P('(b)','3, 4, 6',['3 + 4 = 7 > 6'],yes),P('(c)','2, 4, 8',['2 + 4 = 6 < 8'],no),P('(d)','5, 5, 8',['5 + 5 = 10 > 8'],yes),P('(e)','10, 20, 25',['10 + 20 = 30 > 25'],yes),P('(f)','10, 20, 35',['10 + 20 = 30 < 35'],no),P('(g)','24, 26, 28',['24 + 26 = 50 > 28'],yes)],
 a:['बनते हैं: (b), (d), (e), (g);  नहीं: (a), (c), (f)','Possible: (b), (d), (e), (g);  not possible: (a), (c), (f)'],
 w:WT},
{n:'5',q:['क्या त्रिभुज है? (a) 1, 100, 100 (b) 3, 6, 9 (c) 1, 1, 5 (d) 5, 10, 12','Does a triangle exist? (a) 1, 100, 100 (b) 3, 6, 9 (c) 1, 1, 5 (d) 5, 10, 12'],
 c:TI,
 p:[P('(a)','1, 100, 100',['1 + 100 = 101 > 100'],yes),P('(b)','3, 6, 9',['3 + 6 = 9 = 9'],no),P('(c)','1, 1, 5',['1 + 1 = 2 < 5'],no),P('(d)','5, 10, 12',['5 + 10 = 15 > 12'],yes)],
 a:['(a) हाँ (b) नहीं (c) नहीं (d) हाँ','(a) Yes (b) No (c) No (d) Yes']},
{n:'6',q:['क्या 50, 50, 50 भुजाओं वाला त्रिभुज बनता है? क्या हर लंबाई का समबाहु त्रिभुज बनता है?','Does a triangle with sides 50, 50, 50 exist? Does an equilateral triangle exist for every side length?'],
 c:TI,
 s:['50 + 50 = 100 > 50',['भुजा a हो: a + a = 2a > a (a > 0)','For side a: a + a = 2a > a (a > 0)']],
 a:['हाँ; हर धनात्मक लंबाई का समबाहु त्रिभुज बनता है','Yes; an equilateral triangle exists for every positive length']},
{n:'7',q:['दो भुजाएँ दी हैं; तीसरी भुजा की 5 संभव लंबाइयाँ बताइए: (a) 1, 100 (b) 5, 5 (c) 3, 7','Two sides are given; give 5 possible lengths of the third side: (a) 1, 100 (b) 5, 5 (c) 3, 7'],
 c:['तीसरी भुजा x: (बड़ी − छोटी) < x < (बड़ी + छोटी)।','Third side x: (bigger − smaller) < x < (bigger + smaller).'],
 p:[P('(a)','1, 100',['99 < x < 101'],'99.5, 99.8, 100, 100.2, 100.7'),P('(b)','5, 5',['0 < x < 10'],'2, 4, 6, 8, 9'),P('(c)','3, 7',['4 < x < 10'],'5, 6, 7, 8, 9')],
 a:['ऊपर (और भी संभव)','Above (others possible)'],
 w:['सीमा के मान (जैसे 4 या 10) नहीं ले सकते।','The boundary values (like 4 or 10) are not allowed.']}
]);

const CS=['रचना: पहले आधार रेखा खींचें, फिर चाँदे (protractor) से कोण बनाएँ, परकार/पैमाने से लंबाई नापें।','Construction: draw the base first, make the angle with a protractor, measure lengths with a ruler/compass.'];
SX('7-maths-7',T('C','पृष्ठ 161–162','Pages 161–162'),[
{n:'1',q:['त्रिभुज बनाइए (दो भुजाएँ और बीच का कोण): (a) AB = 7 cm, AC = 3 cm, ∠A = 75° (b) PQ = 6 cm, PR = 3 cm, ∠P = 25° (c) XY = 8 cm, XZ = 3 cm, ∠X = 120°','Construct triangles (two sides and the included angle): (a) AB = 7 cm, AC = 3 cm, ∠A = 75° (b) PQ = 6 cm, PR = 3 cm, ∠P = 25° (c) XY = 8 cm, XZ = 3 cm, ∠X = 120°'],
 c:CS,
 s:[['AB = 7 cm की रेखा खींचें','Draw AB = 7 cm'],['A पर चाँदे से 75° का कोण बनाकर किरण खींचें','At A, make a 75° angle with a protractor and draw a ray'],['किरण पर A से 3 cm पर C लगाएँ','Mark C on the ray, 3 cm from A'],['B और C को मिलाएँ','Join B and C'],['(b), (c) भी इसी तरह (P पर 25°, X पर 120°)','(b), (c) the same way (25° at P, 120° at X)']],
 a:['ΔABC, ΔPQR, ΔXYZ ऊपर के चरणों से','ΔABC, ΔPQR, ΔXYZ by the steps above'],
 w:['कोण दोनों दी गई भुजाओं के बीच (A पर) बनाना है।','The angle must be made between the two given sides (at A).']},
{n:'2',q:['त्रिभुज बनाइए (एक भुजा और दोनों सिरों के कोण): (a) AB = 5 cm, ∠A = ∠B = 75° (b) PQ = 3 cm, ∠P = 25°, ∠Q = 60° (c) XY = 6 cm, ∠X = 120°, ∠Y = 30°','Construct triangles (one side and the two angles on it): (a) AB = 5 cm, ∠A = ∠B = 75° (b) PQ = 3 cm, ∠P = 25°, ∠Q = 60° (c) XY = 6 cm, ∠X = 120°, ∠Y = 30°'],
 c:CS,
 s:[['AB = 5 cm खींचें','Draw AB = 5 cm'],['A और B दोनों पर 75° की किरणें खींचें','Draw 75° rays at both A and B'],['जहाँ किरणें मिलें वह C है','Where the rays meet is C'],['तीसरा कोण: (a) 180 − 150 = 30°, (b) 180 − 85 = 95°, (c) 180 − 150 = 30°','Third angle: (a) 180 − 150 = 30°, (b) 180 − 85 = 95°, (c) 180 − 150 = 30°']],
 a:['(a) समद्विबाहु (CA = CB)  (b) ∠R = 95°  (c) ∠Z = 30°, XZ = XY = 6 cm','(a) isosceles (CA = CB)  (b) ∠R = 95°  (c) ∠Z = 30°, XZ = XY = 6 cm']}
]);

SX('7-maths-7',T('D','पृष्ठ 163–165','Pages 163–165'),[
{n:'1',q:['हर कोण के लिए दो और कोण बताइए जिनसे त्रिभुज बने, और दो जिनसे न बने: (a) 30° (b) 70° (c) 54° (d) 144°','For each angle, give two more angles that make a triangle and two that do not: (a) 30° (b) 70° (c) 54° (d) 144°'],
 c:AS,
 p:[P('(a)','30°',['Possible: 60° + 90° (30 + 60 + 90 = 180)','Not: 150° + 50° (sum > 180)'],'60°, 90° ✓;  150°, 50° ✗'),
  P('(b)','70°',['Possible: 50° + 60°','Not: 110° + 20°'],'50°, 60° ✓;  110°, 20° ✗'),
  P('(c)','54°',['Possible: 60° + 66°','Not: 126° + 10°'],'60°, 66° ✓;  126°, 10° ✗'),
  P('(d)','144°',['Possible: 20° + 16°','Not: 36° + 10°'],'20°, 16° ✓;  36°, 10° ✗')],
 a:['ऊपर उदाहरण (बाकी दो कोणों का योग = 180° − दिया कोण)','Examples above (the other two must add to 180° − given angle)'],
 w:['तीनों का योग ठीक 180° होना चाहिए, कम या ज़्यादा नहीं।','The three must add to exactly 180°, not less or more.']},
{n:'2',q:['क्या ये दो कोण किसी त्रिभुज के हो सकते हैं? (a) 35°, 150° (b) 70°, 30° (c) 90°, 85° (d) 50°, 150°','Can these two angles belong to a triangle? (a) 35°, 150° (b) 70°, 30° (c) 90°, 85° (d) 50°, 150°'],
 c:AS,
 p:[P('(a)','35°, 150°',['35 + 150 = 185 > 180'],['नहीं','No']),P('(b)','70°, 30°',['70 + 30 = 100 < 180'],['हाँ','Yes']),P('(c)','90°, 85°',['90 + 85 = 175 < 180'],['हाँ','Yes']),P('(d)','50°, 150°',['50 + 150 = 200 > 180'],['नहीं','No'])],
 a:['(a) नहीं (b) हाँ (c) हाँ (d) नहीं','(a) No (b) Yes (c) Yes (d) No']},
{n:'3',q:['तीसरा कोण निकालिए: (a) 36°, 72° (b) 150°, 15° (c) 90°, 30° (d) 75°, 45°','Find the third angle: (a) 36°, 72° (b) 150°, 15° (c) 90°, 30° (d) 75°, 45°'],
 c:AS,
 p:[P('(a)','36°, 72°',['180 − 108'],'72°'),P('(b)','150°, 15°',['180 − 165'],'15°'),P('(c)','90°, 30°',['180 − 120'],'60°'),P('(d)','75°, 45°',['180 − 120'],'60°')],
 a:'72°, 15°, 60°, 60°'},
{n:'4',q:['त्रिभुज के दो कोण 70° हों तो तीसरा? क्या तीनों 70° हो सकते हैं? तीनों बराबर हों तो हर कोण?','If two angles are 70°, what is the third? Can all three be 70°? If all three are equal, what is each?'],
 c:AS,
 s:['180 − 140 = 40°','70 × 3 = 210 ≠ 180','3x = 180 ⇒ x = 60°'],
 a:['40°; नहीं; 60° (समबाहु त्रिभुज)','40°; no; 60° (equilateral triangle)']},
{n:'5',q:['ΔABC में ∠A = 50° और ∠B = ∠C है। ∠B और ∠C निकालिए।','In ΔABC, ∠A = 50° and ∠B = ∠C. Find ∠B and ∠C.'],
 c:AS,
 f:FIG(160,150,[['P',[80,5,10,140,150,140]],['A',80,5,22,10,140,150,140],['T',80,42,'50°','m',13],['T',80,0,'A','m'],['T',0,145,'B','m'],['T',160,145,'C','m']]),
 s:['∠B + ∠C = 180 − 50 = 130°','2∠B = 130° ⇒ ∠B = 65°'],
 a:'∠B = ∠C = 65°'}
]);

SX('7-maths-7',T('E','पृष्ठ 170','Page 170'),[
{n:'1',q:['ΔABC बनाइए: BC = 5 cm, AB = 6 cm, CA = 5 cm। A से BC पर ऊँचाई (शीर्षलंब) खींचिए।','Construct ΔABC with BC = 5 cm, AB = 6 cm, CA = 5 cm. Draw the altitude from A to BC.'],
 c:['शीर्षलंब = शीर्ष से सामने की भुजा पर लंब।','Altitude = perpendicular from a vertex to the opposite side.'],
 s:[['BC = 5 cm खींचें','Draw BC = 5 cm'],['B से 6 cm और C से 5 cm के चाप; मिलन बिंदु A','Arcs of 6 cm from B and 5 cm from C; they meet at A'],['A से BC पर सेट-स्क्वेयर से लंब AD खींचें','Draw AD ⊥ BC from A using a set-square']],
 a:['AD शीर्षलंब है (D, BC पर)','AD is the altitude (D on BC)']},
{n:'2',q:['ΔTRY बनाइए: RY = 4 cm, TR = 7 cm, ∠R = 140°। T से RY पर शीर्षलंब खींचिए।','Construct ΔTRY with RY = 4 cm, TR = 7 cm, ∠R = 140°. Draw the altitude from T to RY.'],
 c:['अधिक कोण (90° से बड़ा) वाले त्रिभुज में शीर्षलंब का पाद भुजा को बढ़ाने पर मिलता है।','In an obtuse triangle the foot of the altitude lies on the extended side.'],
 s:[['RY = 4 cm, R पर 140°, उस किरण पर TR = 7 cm','RY = 4 cm, 140° at R, TR = 7 cm on that ray'],['YR को R से आगे बढ़ाएँ','Extend YR beyond R'],['T से बढ़ी हुई रेखा पर लंब खींचें','Draw the perpendicular from T to the extended line']],
 a:['शीर्षलंब का पाद YR के बढ़े हुए भाग पर (R के बाहर) आता है','The foot of the altitude lies on YR extended (outside R)']},
{n:'3',q:['ΔABC में ∠B = 90° और कर्ण AC = 5 cm। ऐसे कितने त्रिभुज बन सकते हैं?','In ΔABC, ∠B = 90° and hypotenuse AC = 5 cm. How many such triangles are possible?'],
 c:['सिर्फ कर्ण और समकोण दिए हों तो बाकी दो भुजाएँ कई तरह बदल सकती हैं।','With only the hypotenuse and right angle given, the other two sides can vary in many ways.'],
 s:['AB = 3, BC = 4;  AB = 4, BC = 3;  AB = 1, BC = √24 ...'],
 a:['अनंत (बहुत सारे) त्रिभुज','Infinitely many triangles']},
{n:'4',q:['क्या संभव है: (i) समबाहु और समकोण (ii) समबाहु और अधिक कोण (iii) समद्विबाहु और समकोण (iv) समद्विबाहु और अधिक कोण?','Is it possible: (i) equilateral and right-angled (ii) equilateral and obtuse-angled (iii) isosceles and right-angled (iv) isosceles and obtuse-angled?'],
 c:AS,
 p:[P('(i)',['समबाहु + समकोण','equilateral + right'],[['समबाहु के सभी कोण 60°','All angles of an equilateral triangle are 60°']],['संभव नहीं','Not possible']),P('(ii)',['समबाहु + अधिक कोण','equilateral + obtuse'],[['सभी कोण 60°','All angles 60°']],['संभव नहीं','Not possible']),P('(iii)',['समद्विबाहु + समकोण','isosceles + right'],['45°, 45°, 90°'],['संभव','Possible']),P('(iv)',['समद्विबाहु + अधिक कोण','isosceles + obtuse'],['40°, 40°, 100°'],['संभव','Possible'])],
 a:['(i) नहीं (ii) नहीं (iii) हाँ (iv) हाँ','(i) No (ii) No (iii) Yes (iv) Yes']}
]);
})();
