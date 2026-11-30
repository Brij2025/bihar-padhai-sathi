// Class 6 Maths (Ganita Prakash) Ch 9 Symmetry: "Figure it Out" solutions
// Paper-folding/grid-completion activities that depend on the book's pictures are skipped. Source errors corrected (9.1 Q9(b), 9.2 Q10, Q11).
(function(){
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});
const LS=['सममिति रेखा (line of symmetry): जिस रेखा पर मोड़ने से आकृति के दोनों हिस्से एक-दूसरे पर पूरी तरह आ जाएँ।','Line of symmetry: a line along which a figure folds so that the two halves match exactly.'];
const RS=['घूर्णन सममिति: आकृति को केंद्र के चारों ओर घुमाने पर पूरा चक्कर (360°) पूरा होने से पहले ही वह पहले जैसी दिखे। सबसे छोटा ऐसा कोण = सममिति कोण; बाकी सममिति कोण उसके गुणज होते हैं और 360 उसका गुणज होता है।','Rotational symmetry: the figure looks the same after turning it about its centre by less than a full turn (360°). The smallest such angle is the angle of symmetry; the others are its multiples, and 360 is a multiple of it.'];
const tri=(cx,cy,r)=>[0,120,240].flatMap(d=>[Math.round(cx+r*Math.sin(d*Math.PI/180)),Math.round(cy-r*Math.cos(d*Math.PI/180))]);

SX('6-maths-9',T('9.1','पृष्ठ 223–230','Pages 223–230'),[
{n:'6',q:['कितनी सममिति रेखाएँ हैं? (ii) बराबर भुजाओं और बराबर कोणों वाला त्रिभुज (iii) बराबर भुजाओं और बराबर कोणों वाला षट्भुज','How many lines of symmetry? (ii) a triangle with equal sides and equal angles (iii) a hexagon with equal sides and equal angles'],
 c:LS,
 s:[['(ii) हर शीर्ष से सामने वाली भुजा के मध्य-बिंदु तक: 3 रेखाएँ','(ii) From each vertex to the midpoint of the opposite side: 3 lines'],['(iii) आमने-सामने के 3 शीर्ष-जोड़े + आमने-सामने की 3 भुजा-जोड़ों के मध्य-बिंदु: 6 रेखाएँ','(iii) 3 lines through opposite vertices + 3 through midpoints of opposite sides: 6 lines']],
 a:['(ii) 3 (iii) 6','(ii) 3 (iii) 6'],
 f:FIG(260,120,[['P',tri(60,65,50)],['L',60,15,60,90,'d'],['L',103,90,38.5,52.5,'d'],['L',17,90,81.5,52.5,'d'],['P',[150,60,170,25,210,25,230,60,210,95,170,95]],['L',150,60,230,60,'d'],['L',170,25,210,95,'d'],['L',210,25,170,95,'d'],['L',190,20,190,100,'d'],['L',156,40,224,80,'d'],['L',156,80,224,40,'d']]),
 w:['सम n-भुज की सममिति रेखाएँ n होती हैं; षट्भुज में 3 नहीं, 6।','A regular n-gon has n lines of symmetry; a hexagon has 6, not 3.']},
{n:'9',q:['बनाइए: (a) ठीक एक सममिति रेखा वाला त्रिभुज (b) ठीक तीन सममिति रेखाओं वाला त्रिभुज (c) बिना सममिति रेखा वाला त्रिभुज। क्या ठीक दो सममिति रेखाओं वाला त्रिभुज बन सकता है?','Draw (a) a triangle with exactly one line of symmetry (b) exactly three lines (c) no line of symmetry. Is a triangle with exactly two lines of symmetry possible?'],
 c:LS,
 s:[['(a) समद्विबाहु त्रिभुज (दो भुजाएँ बराबर): 1 रेखा','(a) Isosceles triangle (two equal sides): 1 line'],['(b) समबाहु त्रिभुज: 3 रेखाएँ','(b) Equilateral triangle: 3 lines'],['(c) विषमबाहु त्रिभुज (सब भुजाएँ अलग): 0 रेखाएँ','(c) Scalene triangle (all sides different): 0 lines'],['दो रेखाएँ हों तो तीनों भुजाएँ बराबर हो जाती हैं, और फिर तीसरी रेखा भी बन जाती है।','If there are two lines, all three sides become equal, and then a third line appears too.']],
 a:['(a) समद्विबाहु (b) समबाहु (c) विषमबाहु; ठीक दो रेखाएँ संभव नहीं','(a) Isosceles (b) Equilateral (c) Scalene; exactly two lines is not possible'],
 f:FIG(280,100,[['P',[10,90,80,90,45,15]],['L',45,10,45,95,'d'],['P',tri(140,58,45)],['P',[200,90,275,90,215,30]],['T',45,108,'1','m'],['T',140,108,'3','m'],['T',237,108,'0','m']]),
 w:['समबाहु त्रिभुज की 1 नहीं, 3 सममिति रेखाएँ हैं।','An equilateral triangle has 3 lines of symmetry, not 1.']},
{n:'10',q:['घुमावदार सीमा वाली आकृतियाँ बनाइए जिनमें (a) ठीक एक (b) ठीक दो (c) ठीक चार सममिति रेखाएँ हों।','Draw figures with at least one curved boundary having (a) exactly one (b) exactly two (c) exactly four lines of symmetry.'],
 c:LS,
 s:[['(a) अर्धवृत्त या दिल का आकार: बीच की खड़ी रेखा','(a) A semicircle or heart shape: the middle vertical line'],['(b) अंडाकार (oval): खड़ी और पड़ी रेखा','(b) An oval: the vertical and horizontal lines'],['(c) वर्ग की हर भुजा पर बाहर की ओर अर्धवृत्त (चार पत्ती जैसा): 2 विकर्ण-दिशा + खड़ी + पड़ी','(c) A square with a semicircle outward on each side (four-leaf shape): 2 diagonal + vertical + horizontal']],
 a:['(a) अर्धवृत्त (b) अंडाकार (c) चार-पत्ती आकार','(a) Semicircle (b) Oval (c) Four-leaf shape'],
 f:FIG(300,110,[['O',[...Array(13)].flatMap((_,i)=>[Math.round(50-40*Math.cos(i*Math.PI/12)),Math.round(80-40*Math.sin(i*Math.PI/12))])],['L',10,80,90,80],['L',50,35,50,90,'d'],['O',[...Array(25)].flatMap((_,i)=>[Math.round(150+40*Math.cos(i*Math.PI/12)),Math.round(58+25*Math.sin(i*Math.PI/12))])],['L',105,58,195,58,'d'],['L',150,28,150,88,'d'],['C',245,40,13],['C',245,76,13],['C',227,58,13],['C',263,58,13],['P',[232,45,258,45,258,71,232,71],'w'],['L',245,20,245,96,'d'],['L',207,58,283,58,'d']]),
 w:['पूरा वृत्त न बनाएँ; उसकी अनगिनत सममिति रेखाएँ होती हैं।','Do not draw a full circle; it has infinitely many lines of symmetry.']}
]);

SX('6-maths-9',T('9.2','पृष्ठ 238','Page 238'),[
{n:'2',q:['वृत्त और वर्ग के अलावा दो ऐसी आकृतियाँ बनाइए जिनमें परावर्तन (रेखा) और घूर्णन दोनों सममिति हों।','Draw two figures other than a circle and a square that have both reflection and rotational symmetry.'],
 c:RS,
 s:[['समबाहु त्रिभुज: 3 रेखाएँ, सममिति कोण 120°','Equilateral triangle: 3 lines, angle of symmetry 120°'],['आयत (जो वर्ग न हो): 2 रेखाएँ, सममिति कोण 180°','Rectangle (not a square): 2 lines, angle of symmetry 180°'],['सम षट्भुज: 6 रेखाएँ, 60°','Regular hexagon: 6 lines, 60°']],
 a:['जैसे समबाहु त्रिभुज और आयत','E.g. an equilateral triangle and a rectangle'],
 w:['घूर्णन सममिति में 360° का पूरा चक्कर नहीं गिना जाता; उससे छोटा कोण चाहिए।','A full 360° turn does not count; a smaller angle is needed.']},
{n:'3',q:['जहाँ संभव हो बनाइए: (a) कम से कम 2 सममिति रेखाओं और 2 सममिति कोणों वाला त्रिभुज (b) ठीक 1 सममिति रेखा और बिना घूर्णन सममिति वाला त्रिभुज (c) घूर्णन सममिति वाला पर बिना परावर्तन सममिति वाला चतुर्भुज (d) परावर्तन सममिति वाला पर बिना घूर्णन सममिति वाला चतुर्भुज','Sketch where possible: (a) a triangle with at least two lines and at least two angles of symmetry (b) a triangle with exactly one line and no rotational symmetry (c) a quadrilateral with rotational symmetry but no reflection symmetry (d) a quadrilateral with reflection symmetry but no rotational symmetry'],
 c:RS,
 s:[['(a) समबाहु त्रिभुज: 3 रेखाएँ, कोण 120°, 240° (और 360°)','(a) Equilateral triangle: 3 lines, angles 120°, 240° (and 360°)'],['(b) समद्विबाहु त्रिभुज (जो समबाहु न हो)','(b) An isosceles triangle (not equilateral)'],['(c) समांतर चतुर्भुज (जो आयत/समचतुर्भुज न हो): 180° पर वैसा ही, पर कोई सममिति रेखा नहीं','(c) A parallelogram (not a rectangle or rhombus): same after 180°, but no line of symmetry'],['(d) समद्विबाहु समलंब (isosceles trapezium) या पतंग (kite): 1 रेखा, कोई घूर्णन नहीं','(d) An isosceles trapezium or a kite: 1 line, no rotation']],
 a:['चारों संभव: समबाहु त्रिभुज, समद्विबाहु त्रिभुज, समांतर चतुर्भुज, समद्विबाहु समलंब','All four are possible: equilateral triangle, isosceles triangle, parallelogram, isosceles trapezium'],
 f:FIG(300,95,[['P',[10,70,90,70,110,10,30,10]],['T',60,88,'(c)','m',12],['P',[170,70,270,70,240,10,200,10]],['L',220,4,220,76,'d'],['T',220,88,'(d)','m',12]]),
 w:['समांतर चतुर्भुज की सममिति रेखा नहीं होती (आयत/समचतुर्भुज को छोड़कर), भले ही वह संतुलित दिखे।','A parallelogram has no line of symmetry (unless it is a rectangle/rhombus), even if it looks balanced.']},
{n:'4',q:['किसी आकृति का सबसे छोटा सममिति कोण 60° है। उसके बाकी सममिति कोण क्या हैं?','In a figure, 60° is the smallest angle of symmetry. What are its other angles of symmetry?'],
 c:RS,s:['60° × 2 = 120°,  × 3 = 180°,  × 4 = 240°,  × 5 = 300°,  × 6 = 360°'],a:'120°, 180°, 240°, 300°, 360°',
 w:['360° भी एक सममिति कोण है (पूरा चक्कर), उसे सूची में लिखें।','360° is also an angle of symmetry; include it.']},
{n:'5',q:['एक आकृति में 60° सममिति कोण है और 60° से छोटे दो सममिति कोण और हैं। उसका सबसे छोटा सममिति कोण क्या है?','In a figure, 60° is an angle of symmetry, and it has two angles of symmetry less than 60°. What is its smallest angle of symmetry?'],
 c:RS,
 s:[['x, 2x, 3x = 60°','60° से नीचे दो गुणज x और 2x, तीसरा 3x = 60°','Below 60° are x and 2x; the third is 3x = 60°'],['x = 60 ÷ 3 = 20°','',''],['360 ÷ 20 = 18 ✓','पूरा बँटता है','Divides exactly']],
 a:'20°',
 w:['30° नहीं हो सकता: तब 60° से छोटा सिर्फ़ एक कोण (30°) होगा।','It cannot be 30°: then only one angle (30°) would be below 60°.']},
{n:'6',q:['क्या किसी आकृति का सबसे छोटा सममिति कोण (a) 45° (b) 17° हो सकता है?','Can a figure have its smallest angle of symmetry as (a) 45° (b) 17°?'],
 c:RS,s:[['(a) 360 ÷ 45 = 8','पूरा बँटता है: हाँ (जैसे सम अष्टभुज)','Divides exactly: yes (e.g. a regular octagon)'],['(b) 360 = 17 × 21 + 3','पूरा नहीं बँटता (शेष 3): नहीं','Does not divide exactly (remainder 3): no']],
 a:['(a) हाँ (b) नहीं','(a) Yes (b) No'],
 w:['सममिति कोण हमेशा 360 का पूरा भाजक होना चाहिए।','An angle of symmetry must divide 360 exactly.']},
{n:'8–9',q:['पाठ 1 की तालिका 3 के सम बहुभुजों (त्रिभुज, वर्ग, पंचभुज, …) में (8) कितनी सममिति रेखाएँ (9) कितने सममिति कोण हैं? कौन-सा संख्या अनुक्रम बनता है?','For the regular polygons of Table 3 in Chapter 1 (triangle, square, pentagon, …), how many (8) lines of symmetry (9) angles of symmetry are there? What sequence do you get?'],
 c:RS,
 s:[['3, 4, 5, 6, 7, …','सम n-भुज की n सममिति रेखाएँ','A regular n-gon has n lines'],['360° ÷ n','सबसे छोटा सममिति कोण; कुल n सममिति कोण (360° सहित)','Smallest angle of symmetry; n angles in all (including 360°)'],['120°, 90°, 72°, 60°, …','त्रिभुज, वर्ग, पंचभुज, षट्भुज','Triangle, square, pentagon, hexagon']],
 a:['दोनों के लिए 3, 4, 5, 6, 7, … (गिनती संख्याएँ, 3 से)','3, 4, 5, 6, 7, … for both (counting numbers from 3)'],
 w:['वर्ग की 2 नहीं, 4 सममिति रेखाएँ हैं (2 विकर्ण भी)।','A square has 4 lines, not 2 (the diagonals count too).']},
{n:'10',q:['पाठ 1 की तालिका 3 के कोख स्नोफ्लेक अनुक्रम के आकारों में कितनी सममिति रेखाएँ हैं और सबसे छोटा सममिति कोण क्या है?','How many lines of symmetry do the shapes in the Koch snowflake sequence (Chapter 1, Table 3) have? What is the smallest angle of symmetry?'],
 c:RS,
 s:[['पहला आकार समबाहु त्रिभुज: 3 रेखाएँ, 360° ÷ 3 = 120°','First shape, an equilateral triangle: 3 lines, 360° ÷ 3 = 120°'],['दूसरे आकार (छह नोक वाला तारा) से आगे: 6 रेखाएँ, 360° ÷ 6 = 60°','From the second shape (six-pointed star) on: 6 lines, 360° ÷ 6 = 60°']],
 a:['त्रिभुज: 3 रेखाएँ, 120°; बाकी आकार: 6 रेखाएँ, 60°','Triangle: 3 lines, 120°; the other shapes: 6 lines, 60°'],
 f:FIG(120,120,[['P',tri(60,62,50)],['P',tri(60,62,50).map((v,i)=>i%2?124-v:v),'d']]),
 w:['छह नोक वाले तारे की 12 नहीं, 6 सममिति रेखाएँ हैं।','A six-pointed star has 6 lines of symmetry, not 12.']},
{n:'11',q:['अशोक चक्र (24 बराबर दूरी वाली तीलियाँ) की कितनी सममिति रेखाएँ और कितने सममिति कोण हैं?','How many lines and angles of symmetry does the Ashoka Chakra (24 equally spaced spokes) have?'],
 c:RS,
 s:[['360° ÷ 24 = 15°','पास की तीलियों के बीच कोण = सबसे छोटा सममिति कोण','Angle between neighbouring spokes = smallest angle of symmetry'],['15°, 30°, 45°, …, 360°','कुल 24 सममिति कोण','24 angles of symmetry in all'],['24 ÷ 2 = 12','आमने-सामने की तीलियों से होकर 12 रेखाएँ','12 lines through opposite spokes'],['12 + 12 = 24','दो तीलियों के ठीक बीच से होकर 12 रेखाएँ और','12 more lines through the middle of the gaps']],
 a:['24 सममिति रेखाएँ; सबसे छोटा सममिति कोण 15°, कुल 24 सममिति कोण','24 lines of symmetry; smallest angle 15°, 24 angles of symmetry'],
 w:['360 ÷ 2 नहीं, 360 ÷ 24 करें; तीलियाँ 24 हैं।','Use 360 ÷ 24, not 360 ÷ 2; there are 24 spokes.']}
]);
})();
