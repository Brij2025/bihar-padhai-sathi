// Class 6 Maths (Ganita Prakash) Ch 6 Perimeter and Area: "Figure it Out" solutions
// Grid-counting, tangram and other picture-only questions are skipped; p.149 Q6 (border margins) is skipped as its data is incomplete.
(function(){
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});
const PM=['परिमाप = आकृति की सीमा की कुल लंबाई। आयत का परिमाप = 2 × (लंबाई + चौड़ाई); वर्ग = 4 × भुजा; त्रिभुज = तीनों भुजाओं का योग।','Perimeter = total length of the boundary. Rectangle = 2 × (length + breadth); square = 4 × side; triangle = sum of the three sides.'];
const AR=['क्षेत्रफल = आकृति द्वारा घेरी गई जगह। आयत = लंबाई × चौड़ाई; वर्ग = भुजा × भुजा। इकाई वर्ग में: वर्ग मीटर (sq m), वर्ग सेमी (sq cm)।','Area = space enclosed. Rectangle = length × breadth; square = side × side. Units are square units: sq m, sq cm.'];
const R=(w,h,lw,lh)=>FIG(240,120,[['P',[30,15,170,15,170,95,30,95]],['T',100,112,lw,'m'],['T',178,58,lh,'s']]);

SX('6-maths-6',T('6.1','पृष्ठ 132','Page 132'),[
{n:'1',q:['छूटे मान निकालिए: (a) आयत: परिमाप 14 cm, चौड़ाई 2 cm, लंबाई? (b) वर्ग: परिमाप 20 cm, भुजा? (c) आयत: परिमाप 12 m, लंबाई 3 m, चौड़ाई?','Find the missing terms: (a) rectangle: perimeter 14 cm, breadth 2 cm, length? (b) square: perimeter 20 cm, side? (c) rectangle: perimeter 12 m, length 3 m, breadth?'],
 c:PM,
 p:[P('(a)',['आयत, P = 14 cm, b = 2 cm','Rectangle, P = 14 cm, b = 2 cm'],['2 × (l + 2) = 14','l + 2 = 7','l = 5 cm'],'5 cm'),
  P('(b)',['वर्ग, P = 20 cm','Square, P = 20 cm'],['4 × s = 20','s = 20 ÷ 4 = 5 cm'],'5 cm'),
  P('(c)',['आयत, P = 12 m, l = 3 m','Rectangle, P = 12 m, l = 3 m'],['2 × (3 + b) = 12','3 + b = 6','b = 3 m'],'3 m')],
 a:['(a) 5 cm (b) 5 cm (c) 3 m','(a) 5 cm (b) 5 cm (c) 3 m'],
 w:['पहले 2 से भाग दें (लंबाई + चौड़ाई निकालें), फिर घटाएँ।','First divide by 2 to get length + breadth, then subtract.']},
{n:'2',q:['5 cm × 3 cm का आयत तार से बना है। उसी तार को मोड़कर वर्ग बनाया। वर्ग की भुजा?','A wire makes a rectangle of sides 5 cm and 3 cm. It is rebent into a square. What is the side of the square?'],
 c:PM,
 s:[['2 × (5 + 3) = 16 cm','तार की लंबाई = आयत का परिमाप','Wire length = perimeter of rectangle'],['16 ÷ 4 = 4 cm','वर्ग का परिमाप भी 16 cm','The square’s perimeter is also 16 cm']],
 a:'4 cm',
 w:['क्षेत्रफल (5 × 3) बराबर नहीं होता; तार की लंबाई (परिमाप) बराबर रहती है।','The area (5 × 3) is not kept; the wire length (perimeter) is.']},
{n:'3',q:['त्रिभुज का परिमाप 55 cm है, दो भुजाएँ 20 cm और 14 cm हैं। तीसरी भुजा?','A triangle has perimeter 55 cm and two sides 20 cm and 14 cm. Find the third side.'],
 c:PM,
 s:[['20 + 14 = 34 cm','',''],['55 − 34 = 21 cm','','']],
 a:'21 cm',
 f:FIG(200,120,[['P',[20,100,180,100,70,15]],['T',100,116,'20 cm','m'],['T',30,55,'14 cm','e'],['T',140,55,'?','s']]),
 w:['तीनों भुजाएँ जोड़कर परिमाप बनता है; 55 में से दोनों भुजाएँ घटाएँ।','Subtract both known sides from 55.']},
{n:'4',q:['150 m लंबे और 120 m चौड़े पार्क की बाड़ लगाने का ख़र्च ₹40 प्रति मीटर की दर से?','What is the cost of fencing a park 150 m long and 120 m wide at ₹40 per metre?'],
 c:PM,
 s:[['2 × (150 + 120) = 2 × 270 = 540 m','बाड़ = परिमाप','Fence = perimeter'],['540 × 40 = ₹21600','','']],
 a:'₹21,600',
 f:R(150,120,'150 m','120 m'),
 w:['150 × 120 (क्षेत्रफल) से गुणा न करें; बाड़ सीमा पर लगती है।','Do not use 150 × 120 (area); a fence goes around the boundary.']},
{n:'5',q:['36 cm लंबी डोरी से (a) वर्ग (b) समबाहु त्रिभुज (c) सम षट्भुज बनाया। हर एक की भुजा?','A 36 cm string is shaped into (a) a square (b) an equilateral triangle (c) a regular hexagon. Find the side of each.'],
 c:PM,
 s:[['(a) 36 ÷ 4 = 9 cm','',''],['(b) 36 ÷ 3 = 12 cm','',''],['(c) 36 ÷ 6 = 6 cm','','']],
 a:['(a) 9 cm (b) 12 cm (c) 6 cm','(a) 9 cm (b) 12 cm (c) 6 cm'],
 w:['भुजाओं की संख्या से भाग दें: वर्ग 4, त्रिभुज 3, षट्भुज 6।','Divide by the number of sides: square 4, triangle 3, hexagon 6.']},
{n:'6',q:['230 m लंबे और 160 m चौड़े खेत के चारों ओर रस्सी के 3 चक्कर लगाने हैं। कुल रस्सी?','A field 230 m long and 160 m wide is to be fenced with 3 rounds of rope. How much rope is needed?'],
 c:PM,
 s:[['2 × (230 + 160) = 780 m','एक चक्कर','One round'],['780 × 3 = 2340 m','तीन चक्कर','Three rounds']],
 a:'2340 m',
 w:['3 चक्कर से गुणा करना न भूलें।','Do not forget to multiply by 3 rounds.']}
]);

SX('6-maths-6',T('6.1','पृष्ठ 133–134','Pages 133–134'),[
{n:'1–2',q:['अक्षी 70 m × 40 m के ट्रैक पर 5 चक्कर, तोशी 60 m × 30 m के ट्रैक पर 7 चक्कर दौड़ी। हर एक ने कितनी दूरी तय की? किसने ज़्यादा दौड़ लगाई?','Akshi runs 5 rounds of a 70 m × 40 m track; Toshi runs 7 rounds of a 60 m × 30 m track. How far does each run? Who runs more?'],
 c:PM,
 s:[['2 × (70 + 40) = 220 m','अक्षी का एक चक्कर','Akshi’s one round'],['5 × 220 = 1100 m','',''],['2 × (60 + 30) = 180 m','तोशी का एक चक्कर','Toshi’s one round'],['7 × 180 = 1260 m','',''],['1260 − 1100 = 160 m','','']],
 a:['अक्षी 1100 m, तोशी 1260 m; तोशी 160 m ज़्यादा','Akshi 1100 m, Toshi 1260 m; Toshi runs 160 m more'],
 w:['बड़ा ट्रैक होने से ज़्यादा दूरी तय हो, ज़रूरी नहीं; चक्कर भी गिनें।','A bigger track does not mean a longer run; count the rounds too.']},
{n:'3',q:['प्रारंभ बिंदु से कितनी दूर रुकेंगी? अक्षी: (a) 250 m (b) 500 m (c) 1000 m के बाद। तोशी: (d) 250 m (e) 500 m (f) 1000 m के बाद।','How far past the start does each stop? Akshi after (a) 250 m (b) 500 m (c) 1000 m. Toshi after (d) 250 m (e) 500 m (f) 1000 m.'],
 c:['पूरे चक्कर घटाने के बाद बची दूरी = प्रारंभ से आगे की दूरी।','Take away the full rounds; what is left is the distance past the start.'],
 s:[['(a) 250 − 220 = 30 m','1 चक्कर + 30 m','1 round + 30 m'],['(b) 500 − 440 = 60 m','2 चक्कर + 60 m','2 rounds + 60 m'],['(c) 1000 − 880 = 120 m','4 चक्कर + 120 m','4 rounds + 120 m'],['(d) 250 − 180 = 70 m','1 चक्कर + 70 m','1 round + 70 m'],['(e) 500 − 360 = 140 m','2 चक्कर + 140 m','2 rounds + 140 m'],['(f) 1000 − 900 = 100 m','5 चक्कर + 100 m','5 rounds + 100 m']],
 a:['(a) 30 m (b) 60 m (c) 120 m (d) 70 m (e) 140 m (f) 100 m (प्रारंभ से आगे)','(a) 30 m (b) 60 m (c) 120 m (d) 70 m (e) 140 m (f) 100 m (past the start)'],
 w:['220 × 5 = 1100 > 1000 है; इसलिए अक्षी के 1000 m में पूरे 4 चक्कर ही हैं।','220 × 5 = 1100 > 1000, so Akshi completes only 4 full rounds in 1000 m.']}
]);

SX('6-maths-6',T('6.2','पृष्ठ 138','Page 138'),[
{n:'1',q:['आयताकार बगीचा 25 m लंबा है और क्षेत्रफल 300 वर्ग m है। चौड़ाई?','A rectangular garden is 25 m long and has area 300 sq m. Find its width.'],
 c:AR,
 s:[['25 × b = 300','',''],['b = 300 ÷ 25 = 12 m','','']],
 a:'12 m',
 w:['क्षेत्रफल से चौड़ाई के लिए लंबाई से भाग दें, घटाएँ नहीं।','Divide the area by the length; do not subtract.']},
{n:'2',q:['500 m × 200 m के प्लॉट पर ₹8 प्रति 100 वर्ग m की दर से टाइल लगाने का ख़र्च?','What is the cost of tiling a plot 500 m × 200 m at ₹8 per hundred sq m?'],
 c:AR,
 s:[['500 × 200 = 100000 sq m','क्षेत्रफल','Area'],['100000 ÷ 100 = 1000','100 वर्ग m के कितने हिस्से','How many hundreds of sq m'],['1000 × 8 = ₹8000','','']],
 a:'₹8,000',
 w:['₹8 हर 1 वर्ग m का नहीं, हर 100 वर्ग m का है।','₹8 is per 100 sq m, not per 1 sq m.']},
{n:'3',q:['100 m × 50 m के नारियल बाग़ में हर पेड़ को 25 वर्ग m चाहिए। अधिकतम कितने पेड़?','A coconut grove is 100 m × 50 m. Each tree needs 25 sq m. What is the maximum number of trees?'],
 c:AR,
 s:[['100 × 50 = 5000 sq m','',''],['5000 ÷ 25 = 200','','']],
 a:['200 पेड़','200 trees'],
 m:[{t:['पंक्तियों से','By rows'],s:[['25 = 5 × 5','हर पेड़ को 5 m × 5 m का वर्ग','Each tree gets a 5 m × 5 m square'],['100 ÷ 5 = 20,  50 ÷ 5 = 10','',''],['20 × 10 = 200','','']],a:'200'}],
 w:['परिमाप से भाग न दें; यहाँ जगह (क्षेत्रफल) बाँटनी है।','Do not use perimeter; we are sharing area.']}
]);

SX('6-maths-6',T('6.3','पृष्ठ 149','Page 149'),[
{n:'1',q:['ऐसे आयत की माप बताइए जिसका क्षेत्रफल 5 m × 10 m और 2 m × 7 m के आयतों के क्षेत्रफलों के योग के बराबर हो।','Give the dimensions of a rectangle whose area equals the sum of the areas of rectangles 5 m × 10 m and 2 m × 7 m.'],
 c:AR,
 s:[['5 × 10 + 2 × 7 = 50 + 14 = 64 sq m','',''],['64 = 8 × 8 = 16 × 4 = 32 × 2','',''] ],
 a:['जैसे 16 m × 4 m (या 8 m × 8 m, 32 m × 2 m)','E.g. 16 m × 4 m (or 8 m × 8 m, 32 m × 2 m)'],
 w:['लंबाइयाँ जोड़कर (5 + 2) × (10 + 7) न करें; क्षेत्रफल जोड़ें।','Do not do (5 + 2) × (10 + 7); add the areas.']},
{n:'2',q:['50 m लंबे आयताकार बगीचे का क्षेत्रफल 1000 वर्ग m है। चौड़ाई?','A rectangular garden 50 m long has area 1000 sq m. Find its width.'],
 c:AR,
 s:['1000 ÷ 50 = 20 m'],
 a:'20 m',
 w:['उत्तर m में होगा, वर्ग m में नहीं।','The answer is in m, not sq m.']},
{n:'3',q:['5 m लंबे और 4 m चौड़े कमरे में 3 m भुजा का वर्गाकार कालीन बिछा है। बिना कालीन वाला क्षेत्रफल?','A room floor is 5 m long and 4 m wide. A square carpet of side 3 m is laid. Find the area not covered.'],
 c:AR,
 s:[['5 × 4 = 20 sq m','फ़र्श','Floor'],['3 × 3 = 9 sq m','कालीन','Carpet'],['20 − 9 = 11 sq m','','']],
 a:'11 sq m',
 f:FIG(200,150,[['P',[20,15,180,15,180,143,20,143]],['P',[56,40,152,40,152,136,56,136],'f'],['T',100,10,'5 m','m'],['T',186,80,'4 m','s'],['T',104,92,'3 m × 3 m','m']]),
 w:['कालीन की भुजा 3 है, क्षेत्रफल 3 नहीं; 3 × 3 = 9।','The carpet’s side is 3, its area is 3 × 3 = 9.']},
{n:'4',q:['15 m × 12 m के बगीचे के चारों कोनों पर 2 m × 1 m की चार क्यारियाँ हैं। बाकी लॉन का क्षेत्रफल?','Four flower beds of 2 m × 1 m are at the corners of a 15 m × 12 m garden. Find the area of the remaining lawn.'],
 c:AR,
 s:[['15 × 12 = 180 sq m','',''],['4 × (2 × 1) = 8 sq m','',''],['180 − 8 = 172 sq m','','']],
 a:'172 sq m',
 f:FIG(220,170,[['P',[10,10,210,10,210,160,10,160]],['P',[10,10,37,10,37,23,10,23],'f'],['P',[183,10,210,10,210,23,183,23],'f'],['P',[10,147,37,147,37,160,10,160],'f'],['P',[183,147,210,147,210,160,183,160],'f'],['T',110,90,'15 m × 12 m','m']]),
 w:['चारों क्यारियाँ घटाएँ, सिर्फ़ एक नहीं।','Subtract all four beds, not just one.']},
{n:'5',q:['आकृति A (क्षेत्रफल 18 वर्ग इकाई) और आकृति B (क्षेत्रफल 20 वर्ग इकाई) ऐसे बनाइए कि A का परिमाप B से ज़्यादा हो।','Draw shape A with area 18 sq units and shape B with area 20 sq units such that A has the longer perimeter.'],
 c:['ज़्यादा क्षेत्रफल का मतलब ज़्यादा परिमाप नहीं। पतला-लंबा आयत, वर्ग जैसे आयत से ज़्यादा परिमाप रखता है।','More area does not mean more perimeter. A long thin rectangle has a bigger perimeter than a square-like one.'],
 s:[['A: 9 × 2 = 18,  2 × (9 + 2) = 22','',''] ,['B: 5 × 4 = 20,  2 × (5 + 4) = 18','',''],['22 > 18','','']],
 a:['A: 9 × 2 (परिमाप 22), B: 5 × 4 (परिमाप 18)','A: 9 × 2 (perimeter 22), B: 5 × 4 (perimeter 18)'],
 fs:FIG(260,90,[['G',10,10,9,2,15],['P',[10,10,145,10,145,40,10,40]],['T',78,58,'A','m'],['G',170,10,5,4,15],['P',[170,10,245,10,245,70,170,70]],['T',208,86,'B','m']]),
 w:['B को 20 × 1 जैसा पतला न बनाएँ; उसका परिमाप 42 हो जाएगा।','Do not make B thin like 20 × 1; its perimeter becomes 42.']},
{n:'7',q:['12 × 8 इकाई का आयत बनाइए। उसके अंदर ऐसा आयत बनाइए जो बाहरी आयत को न छुए और उसका क्षेत्रफल बाहरी का ठीक आधा हो।','Draw a 12 × 8 rectangle. Inside it draw a rectangle that does not touch the outer one and has exactly half its area.'],
 c:AR,
 s:[['12 × 8 = 96','',''],['96 ÷ 2 = 48','भीतरी आयत का क्षेत्रफल','Inner area'],['न छूने के लिए लंबाई 12 से कम और चौड़ाई 8 से कम हो।','To not touch, length < 12 and breadth < 8.'],['10 × 4.8 = 48','10 < 12, 4.8 < 8 ✓','10 < 12, 4.8 < 8 ✓']],
 a:['जैसे 10 × 4.8 का आयत (या 8 × 6), बीच में रखें','E.g. a 10 × 4.8 rectangle (or 8 × 6), placed in the middle'],
 f:FIG(220,150,[['P',[10,10,210,10,210,143,10,143]],['P',[43,50,177,50,177,103,43,103],'f'],['T',110,82,'48','m'],['T',110,138,'12 × 8 = 96','m']]),
 w:['6 × 8 नहीं चलेगा; उसकी चौड़ाई 8 है, ऊपर-नीचे से छू जाएगा।','6 × 8 does not work; breadth 8 touches top and bottom.']},
{n:'8',q:['एक वर्ग को आधा मोड़कर तह पर काटा, दो आयत बने। कौन-सा कथन हमेशा सत्य है? (a) हर आयत का क्षेत्रफल वर्ग से बड़ा (b) वर्ग का परिमाप दोनों आयतों के परिमापों के योग से बड़ा (c) दोनों आयतों के परिमापों का योग वर्ग के परिमाप का 1½ गुना (d) वर्ग का क्षेत्रफल दोनों आयतों के कुल क्षेत्रफल का तीन गुना','A square is folded in half and cut along the fold into two rectangles. Which is always true? (a) each rectangle’s area is larger than the square’s (b) the square’s perimeter is greater than both rectangles’ perimeters added (c) both rectangles’ perimeters added are 1½ times the square’s (d) the square’s area is three times both rectangles’ areas added'],
 c:PM,
 s:[['वर्ग की भुजा s: परिमाप 4s, क्षेत्रफल s × s','Square of side s: perimeter 4s, area s × s'],['2 × (s + s/2) = 3s','हर आयत s × s/2 का','Each rectangle is s by s/2'],['3s + 3s = 6s = 1½ × 4s','(c) सत्य','(c) true'],['(a) असत्य: हर आयत वर्ग का आधा है। (b) असत्य: 4s < 6s। (d) असत्य: दोनों मिलकर वर्ग के बराबर।','(a) false: each is half the square. (b) false: 4s < 6s. (d) false: together they equal the square.']],
 a:['(c)','(c)'],
 m:[{t:['संख्या लेकर','With numbers'],s:[['s = 4: वर्ग का परिमाप 16','s = 4: square perimeter 16'],['2 × (4 + 2) = 12,  12 + 12 = 24','आयत 4 × 2','Rectangle 4 × 2'],['24 = 1½ × 16 ✓','','']],a:'(c)'}],
 w:['काटने से नई सीमाएँ बनती हैं, इसलिए कुल परिमाप बढ़ता है पर क्षेत्रफल वही रहता है।','Cutting creates new edges, so total perimeter grows while area stays the same.']}
]);
})();
