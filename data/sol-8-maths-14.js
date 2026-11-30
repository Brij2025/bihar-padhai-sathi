// Class 8 Maths (Ganita Prakash Part 2) Ch 7 Area (site chapter 14): "Figure it Out" solutions
(function(){
const AR=['क्षेत्रफल: आयत = लंबाई × चौड़ाई; त्रिभुज = {1|2} × आधार × ऊँचाई; समांतर चतुर्भुज = आधार × ऊँचाई; समचतुर्भुज = {1|2} × d₁ × d₂; समलंब = {1|2} × (समांतर भुजाओं का योग) × ऊँचाई।','Area: rectangle = length × breadth; triangle = {1|2} × base × height; parallelogram = base × height; rhombus = {1|2} × d₁ × d₂; trapezium = {1|2} × (sum of parallel sides) × height.'];
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});

SX('8-maths-14',T(1,'आयत और रास्ते','Rectangles and Paths'),[
{n:'3',q:['14 m × 12 m के भूखंड में बीच से 1 m चौड़े दो रास्ते (एक लंबाई के साथ, एक चौड़ाई के साथ) एक-दूसरे को काटते हैं। रास्तों का क्षेत्रफल? रास्ते x m और y m चौड़े हों तो?','In a 14 m × 12 m plot, two 1 m wide paths cross through the middle (one along the length, one along the breadth). Area of the paths? What if they are x m and y m wide?'],
 c:AR,
 f:FIG(240,160,[['P',[20,10,216,10,216,178-30,20,148]],['P',[20,74,216,74,216,88,20,88],'f'],['P',[111,10,125,10,125,148,111,148],'f'],['T',118,160,'14 m'],['T',230,82,'12 m','m',12],['T',60,70,'1 m','m',12]]),
 s:[['लंबाई वाला रास्ता = 14 × 1 = 14 m²','Path along the length = 14 × 1 = 14 m²'],['चौड़ाई वाला रास्ता = 12 × 1 = 12 m²','Path along the breadth = 12 × 1 = 12 m²'],[['बीच का 1 × 1 वर्ग दो बार गिना ⇒ 14 + 12 − 1 = 25 m²','The 1 × 1 middle square is counted twice ⇒ 14 + 12 − 1 = 25 m²'],'घटाएँ','Subtract'],['सामान्य: 14x + 12y − xy','General: 14x + 12y − xy']],
 a:['25 m²;  सामान्य 14x + 12y − xy','25 m²;  in general 14x + 12y − xy'],
 w:['बीच के वर्ग को दो बार गिनना आम गलती है (उत्तर 26 नहीं)।','Counting the middle square twice is a common mistake (the answer is not 26).']},
{n:'5',q:['वर्ग की भुजा दोगुनी करने पर क्षेत्रफल कितना बढ़ता है?','If the side of a square is doubled, how does the area change?'],
 c:AR,fs:FIG(220,120,[['P',[20,60,70,60,70,110,20,110],'f'],['T',45,90,'a²'],['P',[110,10,210,10,210,110,110,110]],['P',[110,60,160,60,160,110,110,110],'f'],['L',160,10,160,110,'d'],['L',110,60,210,60,'d']]),
 s:['(2a)² = 4a²',['बढ़ोतरी = 4a² − a² = 3a²','Increase = 4a² − a² = 3a²']],
 a:['क्षेत्रफल 4 गुना हो जाता है (300% बढ़ता है)।','The area becomes 4 times (an increase of 300%).'],
 w:['भुजा दोगुनी ⇒ क्षेत्रफल दोगुना नहीं, चार गुना।','Doubling the side does not double the area; it makes it four times.']}
]);

SX('8-maths-14',T(2,'त्रिभुज का क्षेत्रफल','Area of Triangles'),[
{n:'1',q:['क्षेत्रफल ज्ञात कीजिए: (i) आधार BC = 4 cm, ऊँचाई AE = 3 cm (ii) आधार EF = 5 cm, ऊँचाई DN = 3.2 cm (iii) समकोण त्रिभुज, समकोण बनाने वाली भुजाएँ AT = 3 cm, AN = 4 cm','Find the area: (i) base BC = 4 cm, height AE = 3 cm (ii) base EF = 5 cm, height DN = 3.2 cm (iii) right triangle with legs AT = 3 cm, AN = 4 cm'],
 c:AR,
 f:FIG(330,110,[['P',[10,90,90,90,40,30]],['L',40,30,40,90,'d'],['R',40,90,90,90,40,30],['T',50,104,'BC = 4'],['T',44,64,'3','s'],['P',[120,90,220,90,240,26]],['L',240,26,240,90,'d'],['L',220,90,240,90,'d'],['T',170,104,'EF = 5'],['T',246,60,'3.2','s'],['P',[260,90,320,90,260,10]],['R',260,90,320,90,260,10],['T',290,104,'4'],['T',254,50,'3','e']]),
 p:[P('(i)','4, 3',['{1|2} × 4 × 3 = 6'],'6 cm²'),P('(ii)','5, 3.2',['{1|2} × 5 × 3.2 = 8'],'8 cm²'),P('(iii)','3, 4',['{1|2} × 3 × 4 = 6'],'6 cm²')],
 a:'6 cm²,  8 cm²,  6 cm²'},
{n:'2',q:['त्रिभुज का आधार 6 और ऊँचाई 4 है। दूसरी भुजा 8 को आधार मानें तो उस पर ऊँचाई BY?','A triangle has base 6 and height 4. Taking the side 8 as base, find the height BY on it.'],
 c:AR,s:[['क्षेत्रफल = {1|2} × 6 × 4 = 12','Area = {1|2} × 6 × 4 = 12'],'{1|2} × 8 × BY = 12','BY = 3'],a:'BY = 3',w:['क्षेत्रफल वही रहता है, आधार कोई भी चुनें।','The area stays the same whichever base you choose.']},
{n:'3',q:['समद्विबाहु त्रिभुज SUB में SE आधार पर लंब है और त्रिभुज SEB का क्षेत्रफल 24 है। SUB का क्षेत्रफल?','In isosceles triangle SUB, SE is perpendicular to the base and triangle SEB has area 24. Area of SUB?'],
 c:['समद्विबाहु त्रिभुज में शीर्ष से आधार पर लंब, उसे दो सर्वांगसम भागों में बाँटता है।','In an isosceles triangle the perpendicular from the apex splits it into two congruent halves.'],
 f:FIG(200,120,[['P',[20,100,180,100,100,15]],['L',100,15,100,100,'d'],['R',100,100,180,100,100,15],['K',20,100,100,15],['K',180,100,100,15],['T',100,12,'S'],['T',14,112,'U','e'],['T',186,112,'B','s'],['T',100,114,'E'],['T',130,80,'24']]),
 s:['SUE ≅ SEB','24 × 2 = 48'],a:'48'},
{n:'4',q:['एक आयत को उसी क्षेत्रफल के त्रिभुज में कैसे बदलें?','How can a rectangle be changed into a triangle of the same area?'],
 c:AR,fs:FIG(240,110,[['P',[20,90,120,90,120,30,20,30],'f'],['L',120,90,220,90,'d'],['L',20,30,220,90,'r'],['T',20,104,'A'],['T',120,104,'B'],['T',220,104,'E'],['T',14,28,'D','e']]),
 s:[['AB को E तक बढ़ाएँ ताकि BE = AB।','Extend AB to E so that BE = AB.'],['D को E से मिलाएँ। त्रिभुज ADE का आधार 2l और ऊँचाई b है।','Join D to E. Triangle ADE has base 2l and height b.'],'{1|2} × 2l × b = l × b'],
 a:['त्रिभुज ADE (आधार दोगुना, ऊँचाई वही)','Triangle ADE (double base, same height)']},
{n:'5',q:['त्रिभुज (आधार b, ऊँचाई h) को समान क्षेत्रफल के आयत में कैसे बदलें?','How can a triangle (base b, height h) be changed into a rectangle of equal area?'],
 c:AR,s:[['ऊँचाई के आधे पर आधार के समांतर काटें; ऊपर के दो छोटे त्रिभुज नीचे के खाली कोनों में घुमाकर रखें।','Cut parallel to the base at half the height; rotate the two small top triangles into the empty lower corners.'],'b × {h|2} = {1|2}bh'],
 a:['आयत: लंबाई b, चौड़ाई {h|2}','Rectangle: length b, breadth {h|2}']},
{n:'7',q:['M और N, XY और XZ के मध्य-बिंदु हैं। त्रिभुज XMN का क्षेत्रफल XYZ का कितना भाग है?','M and N are midpoints of XY and XZ. What fraction of XYZ is triangle XMN?'],
 c:AR,f:FIG(200,120,[['P',[20,105,180,105,70,10]],['L',45,57.5,125,57.5,'r'],['P',[70,10,45,57.5,125,57.5],'f'],['T',70,8,'X'],['T',14,116,'Y','e'],['T',186,116,'Z','s'],['T',38,57,'M','e'],['T',132,57,'N','s']]),
 s:[['MN || YZ और MN = {1|2} YZ (मध्य-बिंदु प्रमेय)','MN || YZ and MN = {1|2} YZ (midpoint theorem)'],['XMN की ऊँचाई भी XYZ की आधी','The height of XMN is also half'],'{1|2} × {1|2} = {1|4}',['जोड़ने वाली रेखाएँ XYZ को 4 सर्वांगसम त्रिभुजों में बाँटती हैं','Joining all midpoints splits XYZ into 4 congruent triangles']],
 a:'{1|4}'}
]);

SX('8-maths-14',T(3,'चतुर्भुजों का क्षेत्रफल','Area of Quadrilaterals'),[
{n:'1',q:['चतुर्भुज ABCD में विकर्ण AC = 22 cm, और B व D से AC पर लंब BM = DN = 3 cm। क्षेत्रफल?','In quadrilateral ABCD, diagonal AC = 22 cm, and perpendiculars from B and D to AC are BM = DN = 3 cm. Area?'],
 c:AR,f:FIG(260,120,[['P',[20,60,90,20,240,60,150,100]],['L',20,60,240,60,'d'],['L',90,20,90,60,'d'],['L',150,60,150,100,'d'],['T',12,64,'A','e'],['T',90,14,'B'],['T',248,64,'C','s'],['T',150,114,'D'],['T',96,44,'3','s'],['T',156,84,'3','s'],['T',200,54,'22','m',12]]),
 s:[['ABC = {1|2} × 22 × 3 = 33','ABC = {1|2} × 22 × 3 = 33'],['ADC = {1|2} × 22 × 3 = 33','ADC = {1|2} × 22 × 3 = 33'],'33 + 33 = 66'],a:'66 cm²'},
{n:'2',q:['18 cm × 10 cm के आयत ABCD में त्रिभुज AEF (AE = 10, AF = 6) और EBC (EB = 8, BC = 10) छायांकित नहीं हैं। छायांकित भाग का क्षेत्रफल?','In rectangle ABCD (18 cm × 10 cm), triangles AEF (AE = 10, AF = 6) and EBC (EB = 8, BC = 10) are unshaded. Find the shaded area.'],
 c:AR,f:FIG(240,150,[['P',[20,20,200,20,200,120,20,120],'f'],['P',[20,20,120,20,20,80],'w'],['P',[120,20,200,20,200,120],'w'],['T',14,18,'A','e'],['T',120,14,'E'],['T',206,18,'B','s'],['T',206,132,'C','s'],['T',14,132,'D','e'],['T',14,84,'F','e'],['T',70,14,'10','m',12],['T',160,14,'8','m',12],['T',214,74,'10','s',12],['T',12,52,'6','e',12]]),
 s:[['आयत = 18 × 10 = 180','Rectangle = 18 × 10 = 180'],['AEF = {1|2} × 10 × 6 = 30','AEF = {1|2} × 10 × 6 = 30'],['EBC = {1|2} × 8 × 10 = 40','EBC = {1|2} × 8 × 10 = 40'],'180 − 30 − 40 = 110'],a:'110 cm²'},
{n:'3',q:['समषट्भुज की भुजा a और केंद्र से भुजा तक की दूरी h है। क्षेत्रफल?','A regular hexagon has side a and centre-to-side distance h. Area?'],
 c:AR,f:FIG(200,170,[['P',[100,10,170,50,170,130,100,170-0,30,130,30,50]],['L',100,90,100,10,'d'],['L',100,90,170,50,'d'],['L',100,90,170,130,'d'],['L',100,90,100,170,'d'],['L',100,90,30,130,'d'],['L',100,90,30,50,'d'],['L',100,90,170,90,'r'],['T',140,104,'h','m',13],['T',182,94,'a','s']]),
 s:[['केंद्र से 6 त्रिभुज, हर एक का आधार a, ऊँचाई h','6 triangles from the centre, each base a, height h'],'6 × {1|2} × a × h = 3ah'],a:'3ah'}
]);

SX('8-maths-14',T(4,'समांतर चतुर्भुज','Parallelograms'),[
{n:'2',q:['समांतर चतुर्भुजों के क्षेत्रफल: (i) आधार 7, ऊँचाई 4 (ii) आधार 5, ऊँचाई 3 (iii) आधार 5, ऊँचाई 4.8 (iv) आधार 2, ऊँचाई 4.4 (सभी cm में)','Areas of parallelograms: (i) base 7, height 4 (ii) base 5, height 3 (iii) base 5, height 4.8 (iv) base 2, height 4.4 (all in cm)'],
 c:AR,f:FIG(200,100,[['P',[20,80,140,80,180,20,60,20],'f'],['L',60,20,60,80,'d'],['R',60,80,140,80,60,20],['T',80,95,'b'],['T',66,54,'h','s']]),
 p:[P('(i)','7 × 4',['7 × 4 = 28'],'28 cm²'),P('(ii)','5 × 3',['5 × 3 = 15'],'15 cm²'),P('(iii)','5 × 4.8',['5 × 4.8 = 24'],'24 cm²'),P('(iv)','2 × 4.4',['2 × 4.4 = 8.8'],'8.8 cm²')],
 a:'28,  15,  24,  8.8 cm²',w:['तिरछी भुजा को ऊँचाई न लें; ऊँचाई आधार पर लंब होती है।','Do not take the slanting side as the height; height is perpendicular to the base.']},
{n:'3',q:['समांतर चतुर्भुज PQRS में SR = 12 cm, उस पर ऊँचाई QM = 6 cm, और PS = 7.6 cm। क्षेत्रफल और PS पर ऊँचाई QN?','In parallelogram PQRS, SR = 12 cm with height QM = 6 cm, and PS = 7.6 cm. Find the area and the height QN on PS.'],
 c:AR,s:['12 × 6 = 72','7.6 × QN = 72','QN = {72|7.6} = {180|19} ≈ 9.47'],a:['72 cm²,  QN ≈ 9.47 cm','72 cm²,  QN ≈ 9.47 cm']},
{n:'7',q:['समद्विबाहु त्रिभुज (आधार b, ऊँचाई h) को समान क्षेत्रफल के आयत में बदलिए।','Change an isosceles triangle (base b, height h) into a rectangle of equal area.'],
 c:AR,s:[['ऊँचाई से काटकर एक आधे को उल्टा करके दूसरी ओर जोड़ें।','Cut along the height and flip one half to the other side.'],'{b|2} × h = {1|2}bh'],a:['आयत {b|2} × h','Rectangle {b|2} × h']},
{n:'8',q:['आयत (l × b) को समान क्षेत्रफल के समद्विबाहु त्रिभुज में बदलिए।','Change a rectangle (l × b) into an isosceles triangle of equal area.'],
 c:AR,s:['{1|2} × 2l × b = lb'],a:['आधार 2l, ऊँचाई b वाला समद्विबाहु त्रिभुज','Isosceles triangle with base 2l, height b']}
]);

SX('8-maths-14',T(5,'समचतुर्भुज और समलंब','Rhombus and Trapezium'),[
{n:'1',q:['समचतुर्भुज के विकर्ण 20 cm और 15 cm हैं। क्षेत्रफल?','A rhombus has diagonals 20 cm and 15 cm. Area?'],
 c:AR,f:FIG(220,120,[['P',[10,60,110,20,210,60,110,100],'f'],['L',10,60,210,60,'d'],['L',110,20,110,100,'d'],['R',110,60,210,60,110,20],['T',160,54,'20','m',12],['T',118,88,'15','s',12]]),
 s:['{1|2} × 20 × 15 = 150'],a:'150 cm²'},
{n:'3',q:['समलंबों के क्षेत्रफल: (i) 10 ft, 7 ft, ऊँचाई 16 ft (ii) 24 m, 36 m, ऊँचाई 14 m (iii) 14 in, 6 in, ऊँचाई 10 in (iv) 12 ft, 18 ft, ऊँचाई 8 ft','Areas of trapeziums: (i) 10 ft, 7 ft, height 16 ft (ii) 24 m, 36 m, height 14 m (iii) 14 in, 6 in, height 10 in (iv) 12 ft, 18 ft, height 8 ft'],
 c:AR,f:FIG(220,100,[['P',[20,85,200,85,150,20,60,20],'f'],['L',60,20,60,85,'d'],['R',60,85,200,85,60,20],['T',105,15,'a'],['T',110,98,'b'],['T',66,58,'h','s']]),
 p:[P('(i)','10, 7, 16',['{1|2} × (10 + 7) × 16 = 136'],'136 ft²'),P('(ii)','24, 36, 14',['{1|2} × 60 × 14 = 420'],'420 m²'),P('(iii)','14, 6, 10',['{1|2} × 20 × 10 = 100'],'100 in²'),P('(iv)','12, 18, 8',['{1|2} × 30 × 8 = 120'],'120 ft²')],
 a:'136 ft²,  420 m²,  100 in²,  120 ft²'},
{n:'6',q:['12 cm × 12 cm वर्ग जितने (144 cm²) क्षेत्रफल का एक समलंब बनाइए।','Make a trapezium with area 144 cm² (same as a 12 cm × 12 cm square).'],
 c:AR,s:[['ऊँचाई 12 रखें ⇒ समांतर भुजाओं का योग = {2 × 144|12} = 24','Keep height 12 ⇒ parallel sides add to {2 × 144|12} = 24'],['जैसे 8 cm और 16 cm','E.g. 8 cm and 16 cm'],'{1|2} × (8 + 16) × 12 = 144'],
 a:['समांतर भुजाएँ 8 cm और 16 cm, ऊँचाई 12 cm (और भी उत्तर संभव)','Parallel sides 8 cm and 16 cm, height 12 cm (other answers possible)']},
{n:'7',q:['समषट्भुज को एक समलंब, एक समबाहु त्रिभुज और एक समचतुर्भुज में बाँटा गया। इनके क्षेत्रफलों का अनुपात?','A regular hexagon is split into a trapezium, an equilateral triangle and a rhombus. Ratio of their areas?'],
 c:['समषट्भुज = 6 सर्वांगसम समबाहु त्रिभुज।','A regular hexagon = 6 congruent equilateral triangles.'],
 f:FIG(200,180,[['P',[60,15,140,15,180,90,140,165,60,165,20,90]],['P',[20,90,180,90,140,15,60,15],'f'],['L',20,90,180,90,'r'],['L',100,90,140,165,'r'],['T',100,58,'trapezium','m',12],['T',142,120,'△','m',13],['T',80,135,'rhombus','m',12]]),
 s:[['समलंब (आधा षट्भुज) = 3 त्रिभुज','Trapezium (half the hexagon) = 3 triangles'],['समबाहु त्रिभुज = 1 त्रिभुज','Equilateral triangle = 1 triangle'],['समचतुर्भुज = 2 त्रिभुज','Rhombus = 2 triangles']],
 a:'3 : 1 : 2'}
]);
})();
