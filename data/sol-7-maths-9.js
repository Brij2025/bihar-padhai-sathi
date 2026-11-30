// Class 7 Maths (Ganita Prakash Part 2) Ch 1 Geometric Twins (congruence): "Figure it Out" solutions
// Picture-only questions (identify congruent shapes, big angle-chase figure) are left for the book.
(function(){
const CG=['सर्वांगसम आकृतियाँ: एक को दूसरी पर रखने पर पूरी ढक जाए (आकार और माप दोनों समान)। त्रिभुजों की सर्वांगसमता की कसौटियाँ: SSS (तीनों भुजाएँ), SAS (दो भुजाएँ और उनके बीच का कोण), ASA (दो कोण और उनके बीच की भुजा), AAS (दो कोण और कोई संगत भुजा), RHS (समकोण, कर्ण और एक भुजा)।','Congruent figures: one exactly covers the other (same shape and size). Congruence criteria for triangles: SSS (three sides), SAS (two sides and the included angle), ASA (two angles and the included side), AAS (two angles and a corresponding side), RHS (right angle, hypotenuse and one side).'];
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});
const WC=['ΔABC ≅ ΔDEF लिखते समय शीर्षों का क्रम संगत होना चाहिए (A↔D, B↔E, C↔F)।','When writing ΔABC ≅ ΔDEF, the vertex order must match (A↔D, B↔E, C↔F).'];

SX('7-maths-9',T('A','पृष्ठ 3','Page 3'),[
{n:'3',q:['(a) किसी वृत्त के सर्वांगसम वृत्त बनाने के लिए कौन-सा माप चाहिए? (b) आयत के लिए? दो वृत्त/आयत सर्वांगसम हैं, यह कैसे जाँचेंगे?','(a) What measurement do you need to make a circle congruent to a given circle? (b) For a rectangle? How do you check that two circles/rectangles are congruent?'],
 c:CG,
 p:[P('(a)',['वृत्त','Circle'],[['सिर्फ त्रिज्या (या व्यास)','Only the radius (or diameter)']],['त्रिज्या बराबर ⇒ वृत्त सर्वांगसम','Equal radii ⇒ congruent circles']),P('(b)',['आयत','Rectangle'],[['लंबाई और चौड़ाई','Length and breadth']],['लंबाई और चौड़ाई दोनों बराबर ⇒ आयत सर्वांगसम','Equal length and breadth ⇒ congruent rectangles'])],
 a:['वृत्त: त्रिज्या; आयत: लंबाई और चौड़ाई','Circle: radius; rectangle: length and breadth'],
 w:['आयत में सिर्फ लंबाई बराबर होना काफ़ी नहीं; चौड़ाई भी बराबर होनी चाहिए।','For a rectangle equal length alone is not enough; the breadth must match too.']}
]);

SX('7-maths-9',T('B','पृष्ठ 8','Page 8'),[
{n:'1',q:['ΔHEN ≅ ΔBIG है। इसे और किन-किन तरीकों से सही लिख सकते हैं?','ΔHEN ≅ ΔBIG. In what other ways can this be correctly written?'],
 c:CG,
 s:['H ↔ B,  E ↔ I,  N ↔ G',['दोनों ओर अक्षरों का क्रम एक साथ बदलें','Change the order on both sides together'],'HEN ≅ BIG,  HNE ≅ BGI,  EHN ≅ IBG,  ENH ≅ IGB,  NEH ≅ GIB,  NHE ≅ GBI'],
 a:['6 तरीके (ऊपर)','6 ways (above)'],
 w:WC},
{n:'2',q:['ΔRED में RE = 3.5 cm, RD = 6 cm, ED = 5 cm; ΔJMA में JM = 6 cm, MA = 5 cm, JA = 3.5 cm। क्या ये सर्वांगसम हैं? संगति लिखिए।','In ΔRED, RE = 3.5 cm, RD = 6 cm, ED = 5 cm; in ΔJMA, JM = 6 cm, MA = 5 cm, JA = 3.5 cm. Are they congruent? Write the correspondence.'],
 c:CG,
 s:['RE = JA = 3.5,  RD = JM = 6,  ED = MA = 5',['R दोनों में 3.5 और 6 वाली भुजाओं के बीच ⇒ R ↔ J','R lies between the 3.5 and 6 sides ⇒ R ↔ J'],'E ↔ A,  D ↔ M'],
 a:['हाँ, SSS से ΔRED ≅ ΔJAM','Yes, by SSS: ΔRED ≅ ΔJAM'],
 w:WC},
{n:'3',q:['चतुर्भुज ABCD में AB = AD और CB = CD है। क्या ΔABC ≅ ΔADC? क्या AC, ∠BAD और ∠BCD को आधा बाँटती है?','In quadrilateral ABCD, AB = AD and CB = CD. Is ΔABC ≅ ΔADC? Does AC bisect ∠BAD and ∠BCD?'],
 c:CG,
 f:FIG(220,140,[['P',[10,70,80,10,210,70,80,130]],['L',10,70,210,70,'r'],['T',2,75,'A','e'],['T',80,4,'B','m'],['T',218,75,'C','s'],['T',80,146,'D','m'],['K',10,70,80,10,1],['K',10,70,80,130,1],['K',210,70,80,10,2],['K',210,70,80,130,2]]),
 s:['AB = AD,  CB = CD',['AC दोनों में साझा','AC is common'],['SSS ⇒ ΔABC ≅ ΔADC','SSS'],['∠BAC = ∠DAC,  ∠BCA = ∠DCA','सर्वांगसम त्रिभुजों के संगत भाग','Corresponding parts of congruent triangles']],
 a:['हाँ (SSS); AC दोनों कोणों ∠BAD और ∠BCD को आधा बाँटती है','Yes (SSS); AC bisects both ∠BAD and ∠BCD']},
{n:'4',q:['DF = DG और FE = GE है। क्या ΔDFE ≅ ΔDGE?','DF = DG and FE = GE. Is ΔDFE ≅ ΔDGE?'],
 c:CG,
 f:FIG(200,130,[['P',[10,65,110,10,190,65,110,120]],['L',10,65,190,65,'r'],['T',2,70,'D','e'],['T',110,4,'F','m'],['T',198,70,'E','s'],['T',110,136,'G','m'],['K',10,65,110,10,1],['K',10,65,110,120,1],['K',190,65,110,10,2],['K',190,65,110,120,2]]),
 s:['DF = DG,  FE = GE',['DE साझा','DE is common'],['SSS','SSS']],
 a:['हाँ, ΔDFE ≅ ΔDGE (D ↔ D, F ↔ G, E ↔ E)','Yes, ΔDFE ≅ ΔDGE (D ↔ D, F ↔ G, E ↔ E)']}
]);

SX('7-maths-9',T('C','पृष्ठ 13','Page 13'),[
{n:'1',q:['AB = XZ = 7 cm, BC = YZ = 5 cm, ∠B = ∠Z = 47°। क्या त्रिभुज सर्वांगसम हैं?','AB = XZ = 7 cm, BC = YZ = 5 cm, ∠B = ∠Z = 47°. Are the triangles congruent?'],
 c:CG,
 s:[['∠B भुजाओं AB और BC के बीच; ∠Z भुजाओं XZ और YZ के बीच','∠B lies between AB and BC; ∠Z between XZ and YZ'],'A ↔ X,  B ↔ Z,  C ↔ Y'],
 a:['हाँ, SAS से ΔABC ≅ ΔXZY','Yes, by SAS: ΔABC ≅ ΔXZY'],
 w:WC},
{n:'2',q:['AB ∥ CD और AB = CD; AD और BC बिंदु O पर मिलते हैं। और कौन-से भाग बराबर हैं? क्या त्रिभुज सर्वांगसम हैं?','AB ∥ CD and AB = CD; AD and BC meet at O. Which other parts are equal? Are the triangles congruent?'],
 c:CG,
 f:FIG(200,140,[['L',20,20,180,20],['L',20,120,180,120],['L',20,20,180,120],['L',180,20,20,120],['T',12,18,'A','e'],['T',188,18,'B','s'],['T',12,128,'D','e'],['T',188,128,'C','s'],['T',100,62,'O','m']]),
 s:[['∠OAB = ∠ODC,  ∠OBA = ∠OCD','AB ∥ CD, एकांतर कोण','AB ∥ CD, alternate angles'],['AB = DC','दिया है','Given'],['ΔOAB ≅ ΔODC (ASA)','A ↔ D, B ↔ C, O ↔ O','A ↔ D, B ↔ C, O ↔ O'],['OA = OD,  OB = OC','संगत भाग','Corresponding parts']],
 a:['हाँ, ASA से ΔOAB ≅ ΔODC; O दोनों रेखाखंडों AD और BC का मध्य बिंदु है','Yes, by ASA ΔOAB ≅ ΔODC; O is the midpoint of both AD and BC']},
{n:'3',q:['∠ABC = ∠DBC और ∠ACB = ∠DCB है। दिखाइए कि ∠BAC = ∠BDC। क्या त्रिभुज सर्वांगसम हैं?','∠ABC = ∠DBC and ∠ACB = ∠DCB. Show that ∠BAC = ∠BDC. Are the triangles congruent?'],
 c:CG,
 s:[['∠ABC = ∠DBC,  ∠ACB = ∠DCB','दिया है','Given'],['BC साझा','BC is common'],['ΔABC ≅ ΔDBC (ASA)','ASA'],['∠BAC = ∠BDC','संगत भाग','Corresponding parts']],
 a:['हाँ, ΔABC ≅ ΔDBC (ASA), इसलिए ∠BAC = ∠BDC','Yes, ΔABC ≅ ΔDBC (ASA), so ∠BAC = ∠BDC']},
{n:'4',q:['∠ABD = ∠DCA और ∠ACB = ∠DBC है। कौन-से भाग बराबर हैं?','∠ABD = ∠DCA and ∠ACB = ∠DBC. Which parts are equal?'],
 c:CG,
 s:['∠ABC = ∠ABD + ∠DBC,  ∠DCB = ∠DCA + ∠ACB',['दोनों योग बराबर ⇒ ∠ABC = ∠DCB','Equal sums ⇒ ∠ABC = ∠DCB'],['∠ACB = ∠DBC, BC साझा ⇒ ΔABC ≅ ΔDCB (ASA)','∠ACB = ∠DBC, BC common ⇒ ΔABC ≅ ΔDCB (ASA)']],
 a:'AB = DC,  AC = DB,  ∠BAC = ∠CDB'}
]);

SX('7-maths-9',T('D','पृष्ठ 20','Page 20'),[
{n:'1',q:['ΔAIR ≅ ΔFLY है। सभी बराबर भाग लिखिए।','ΔAIR ≅ ΔFLY. Write all the equal parts.'],
 c:CG,
 s:['A ↔ F,  I ↔ L,  R ↔ Y'],
 a:'AI = FL, IR = LY, AR = FY;  ∠A = ∠F, ∠I = ∠L, ∠R = ∠Y',
 w:WC},
{n:'2',q:['ΔABC और ΔDEF के लिए बताइए कि सर्वांगसम हैं या नहीं: (a) AB = DE, BC = EF, CA = FD (b) AB = EF, ∠A = ∠E, AC = ED (c) AB = DF, ∠B = ∠D = 90°, AC = FE (d) ∠A = ∠D, ∠B = ∠E, AC = DF (e) AB = DF, ∠B = ∠F, AC = DE','For ΔABC and ΔDEF, say whether they are congruent: (a) AB = DE, BC = EF, CA = FD (b) AB = EF, ∠A = ∠E, AC = ED (c) AB = DF, ∠B = ∠D = 90°, AC = FE (d) ∠A = ∠D, ∠B = ∠E, AC = DF (e) AB = DF, ∠B = ∠F, AC = DE'],
 c:CG,
 p:[P('(a)','SSS',['AB = DE, BC = EF, CA = FD'],['हाँ, ΔABC ≅ ΔDEF (SSS)','Yes, ΔABC ≅ ΔDEF (SSS)']),
  P('(b)',['दो भुजा + बीच का कोण?','Two sides + included angle?'],[['∠A, AB और AC के बीच; ∠E, EF और ED के बीच','∠A is between AB and AC; ∠E between EF and ED']],['हाँ, ΔABC ≅ ΔEFD (SAS)','Yes, ΔABC ≅ ΔEFD (SAS)']),
  P('(c)','RHS',[['समकोण B और D पर; कर्ण AC = FE; भुजा AB = DF','Right angles at B and D; hypotenuse AC = FE; side AB = DF']],['हाँ, ΔABC ≅ ΔFDE (RHS)','Yes, ΔABC ≅ ΔFDE (RHS)']),
  P('(d)','AAS',[['AC, ∠B के सामने; DF, ∠E के सामने','AC is opposite ∠B; DF is opposite ∠E']],['हाँ, ΔABC ≅ ΔDEF (AAS)','Yes, ΔABC ≅ ΔDEF (AAS)']),
  P('(e)',['दो भुजा + एक कोण','Two sides + an angle'],[['∠B बराबर भुजाओं AB, AC के बीच नहीं है (SSA)','∠B is not between the equal sides AB, AC (SSA)']],['कह नहीं सकते (कोई कसौटी नहीं)','Cannot say (no criterion applies)'])],
 a:['(a) हाँ SSS (b) हाँ SAS (c) हाँ RHS (d) हाँ AAS (e) नहीं कह सकते','(a) Yes SSS (b) Yes SAS (c) Yes RHS (d) Yes AAS (e) Cannot say'],
 w:['SSA (कोण बराबर भुजाओं के बीच न हो) कोई कसौटी नहीं है।','SSA (angle not between the equal sides) is not a criterion.']},
{n:'3',q:['OB = OC और OA = OD (AD और BC बिंदु O पर कटते हैं)। दिखाइए कि AB ∥ CD।','OB = OC and OA = OD (AD and BC cross at O). Show that AB ∥ CD.'],
 c:CG,
 f:FIG(200,140,[['L',20,20,180,120],['L',20,120,180,20],['L',20,20,20,120,'r'],['L',180,20,180,120,'r'],['T',12,18,'A','e'],['T',12,128,'B','e'],['T',188,18,'C','s'],['T',188,128,'D','s'],['T',100,58,'O','m']]),
 s:['OA = OD,  OB = OC',['∠AOB = ∠DOC','शीर्षाभिमुख कोण','Vertically opposite angles'],['ΔAOB ≅ ΔDOC (SAS)','SAS'],['∠OAB = ∠ODC','संगत भाग','Corresponding parts'],[['ये AD पर एकांतर कोण हैं ⇒ AB ∥ CD','These are alternate angles on AD ⇒ AB ∥ CD'],'एकांतर कोण बराबर','Equal alternate angles']],
 a:'AB ∥ CD'},
{n:'4',q:['ABCD एक वर्ग है। दिखाइए कि ΔABC ≅ ΔADC। क्या ΔABC ≅ ΔCDA भी है?','ABCD is a square. Show ΔABC ≅ ΔADC. Is ΔABC ≅ ΔCDA too?'],
 c:CG,
 s:[['AB = AD, BC = DC (वर्ग की भुजाएँ), AC साझा','AB = AD, BC = DC (sides of a square), AC common'],'ΔABC ≅ ΔADC (SSS)',['AB = CD, BC = DA, AC = CA','AB = CD, BC = DA, AC = CA'],'ΔABC ≅ ΔCDA (SSS)'],
 a:['दोनों सही (SSS); वर्ग में सभी भुजाएँ बराबर, इसलिए दोनों संगतियाँ ठीक हैं','Both are true (SSS); all sides of a square are equal, so both correspondences work']},
{n:'5',q:['A वृत्त का केंद्र है; B और C वृत्त पर हैं; ∠BAC = 120°। ∠B और ∠C निकालिए।','A is the centre of a circle; B and C are on the circle; ∠BAC = 120°. Find ∠B and ∠C.'],
 c:['त्रिज्याएँ बराबर ⇒ समद्विबाहु त्रिभुज ⇒ आधार कोण बराबर। कोणों का योग 180°।','Equal radii ⇒ isosceles triangle ⇒ equal base angles. Angle sum 180°.'],
 f:FIG(180,150,[['C',90,75,65,'d'],['D',90,75],['L',90,75,33.7,107.5],['L',90,75,146.3,107.5],['L',33.7,107.5,146.3,107.5,'r'],['A',90,75,16,33.7,107.5,146.3,107.5],['T',90,67,'A','m'],['T',90,100,'120°','m',13],['T',26,118,'B','e'],['T',154,118,'C','s']]),
 s:['AB = AC',['∠B = ∠C = x','Base angles'],'2x + 120 = 180 ⇒ x = 30'],
 a:'∠B = ∠C = 30°'}
]);
})();
