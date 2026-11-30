// Class 6 Maths (Ganita Prakash) Ch 2 Lines and Angles: "Figure it Out" solutions
// Questions that need the book's picture to measure/identify (protractor readings, grid drawings) are skipped.
(function(){
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});
const AR=(x,y)=>['O',[x-9,y-6,x,y,x-9,y+6]];
const BAS=['बिंदु = एक स्थान। रेखाखंड AB = A से B तक सीधा रास्ता (दो सिरे)। रेखा = दोनों ओर अनंत तक। किरण = एक सिरा (आरंभ बिंदु), दूसरी ओर अनंत तक; नाम में आरंभ बिंदु पहले लिखते हैं।','Point = a location. Line segment AB = straight path from A to B (two end points). Line = goes on forever both ways. Ray = one starting point, goes on forever one way; its name starts with the starting point.'];
const ANG=['कोण = एक ही बिंदु (शीर्ष) से निकलने वाली दो किरणें (भुजाएँ)। नाम में शीर्ष बीच में लिखते हैं: ∠ABC का शीर्ष B है।','An angle = two rays (arms) from one point (the vertex). The vertex is written in the middle: ∠ABC has vertex B.'];
const TYP=['न्यून < 90°, समकोण = 90°, अधिक कोण 90° से 180° के बीच, सरल कोण = 180°, प्रतिवर्ती कोण 180° से 360° के बीच। पूरा घुमाव = 360°।','Acute < 90°, right = 90°, obtuse between 90° and 180°, straight = 180°, reflex between 180° and 360°. A full turn = 360°.'];

SX('6-maths-2',T('2.1–2.4','पृष्ठ 15–17','Pages 15–17'),[
{n:'1',q:['रिहान ने एक बिंदु अंकित किया, शीतल ने दो बिंदु। (a) रिहान उस बिंदु से कितनी रेखाएँ खींच सकता है? (b) शीतल दोनों बिंदुओं से होकर कितनी रेखाएँ खींच सकती है?','Rihan marked one point, Sheetal marked two points. (a) How many lines can Rihan draw through his point? (b) How many lines can Sheetal draw through both her points?'],
 c:BAS,
 s:[['एक बिंदु से हर दिशा में रेखा खींच सकते हैं, दिशाएँ अनगिनत हैं।','Through one point you can draw a line in every direction, and there are endless directions.'],['दो बिंदुओं से होकर सिर्फ़ एक सीधी रेखा जाती है।','Only one straight line passes through two given points.']],
 a:['(a) अनगिनत रेखाएँ  (b) केवल एक रेखा','(a) Infinitely many lines  (b) Only one line'],
 f:FIG(260,90,[['D',60,45],['L',10,45,110,45],['L',25,10,95,80],['L',95,10,25,80],['L',60,5,60,85],['T',60,62,'P','s'],['D',160,60],['D',230,30],['L',140,68.6,255,19.3],['T',160,80,'A','m'],['T',232,52,'B','m']]),
 w:['दो बिंदुओं से "अनगिनत" रेखाएँ लिखना गलत है; सीधी रेखा एक ही होती है।','Writing "infinitely many" for two points is wrong; only one straight line fits.']},
{n:'6',q:['किरण OA, O से शुरू होकर A से होती हुई बिंदु B से भी गुज़रती है। (a) क्या इसे OB भी कह सकते हैं? क्यों? (b) क्या OA को AO लिख सकते हैं? क्यों या क्यों नहीं?','Ray OA starts at O, passes through A and also through B. (a) Can it also be named OB? Why? (b) Can OA be written as AO? Why or why not?'],
 c:BAS,
 s:[['O → A → B','O आरंभ बिंदु है, A और B उसी किरण पर हैं','O is the start; A and B lie on the same ray'],['OA = OB','किरण का नाम = आरंभ बिंदु + उस पर कोई और बिंदु','Ray name = starting point + any other point on it'],['AO ≠ OA','AO लिखने का मतलब A से शुरू होकर O की ओर जाने वाली किरण, जो अलग है','AO would mean a ray starting at A going towards O, a different ray']],
 a:['(a) हाँ, OB भी सही नाम है  (b) नहीं, AO अलग किरण है','(a) Yes, OB is also a correct name  (b) No, AO is a different ray'],
 f:FIG(260,60,[['L',20,30,240,30],AR(245,30),['D',20,30],['D',110,30],['D',190,30],['T',20,52,'O','m'],['T',110,52,'A','m'],['T',190,52,'B','m']]),
 w:['किरण के नाम में आरंभ बिंदु हमेशा पहले आता है; अक्षर उलटने से किरण बदल जाती है।','The starting point always comes first in a ray’s name; swapping letters changes the ray.']}
]);

SX('6-maths-2',T('2.5','पृष्ठ 19–21','Pages 19–21'),[
{n:'2',q:['भुजाएँ ST और SR वाला कोण बनाइए और उसका नाम लिखिए।','Draw and label an angle with arms ST and SR.'],
 c:ANG,
 s:[['S','दोनों भुजाएँ S से शुरू होती हैं, इसलिए S शीर्ष है','Both arms start at S, so S is the vertex'],['∠TSR = ∠RST','शीर्ष S को बीच में लिखें','Write the vertex S in the middle']],
 a:'∠TSR (= ∠RST)',
 f:FIG(180,110,[['L',20,90,170,90],['L',20,90,140,15],['D',20,90],['A',20,90,25,170,90,140,15],['T',14,104,'S','m'],['T',168,106,'R','m'],['T',148,14,'T','m']]),
 w:['∠STR लिखना गलत है; उसमें शीर्ष T बन जाता है।','∠STR is wrong; it would make T the vertex.']},
{n:'3',q:['समझाइए कि ∠APC को सिर्फ़ ∠P क्यों नहीं लिख सकते (P से तीन किरणें PA, PB, PC निकलती हैं)।','Explain why ∠APC cannot be labelled as ∠P (three rays PA, PB, PC start at P).'],
 c:ANG,
 s:[['∠APB, ∠BPC, ∠APC','P पर तीन अलग कोण बनते हैं','Three different angles are formed at P'],['∠P = ?','सिर्फ़ ∠P लिखने से पता नहीं चलेगा कि कौन-सा कोण','Writing only ∠P does not tell which angle is meant']],
 a:['P पर एक से ज़्यादा कोण हैं, इसलिए तीनों अक्षर लिखने ज़रूरी हैं','There is more than one angle at P, so all three letters are needed'],
 f:FIG(180,120,[['L',20,100,170,100],['L',20,100,150,40],['L',20,100,70,10],['D',20,100],['T',14,114,'P','m'],['T',170,116,'A','m'],['T',158,38,'B','m'],['T',78,10,'C','m']]),
 w:['शीर्ष पर सिर्फ़ एक कोण हो तभी एक अक्षर (∠P) से नाम लिख सकते हैं।','A single letter (∠P) is allowed only when there is just one angle at that vertex.']},
{n:'5',q:['तीन बिंदु A, B, C ऐसे लें कि वे एक रेखा पर न हों। हर दो बिंदुओं से रेखा खींचिए। कितनी रेखाएँ बनीं? A, B, C से कितने कोण नाम दे सकते हैं?','Mark three points A, B, C not on one line. Draw all lines through pairs of points. How many lines? How many angles can you name using A, B, C?'],
 c:ANG,
 s:[['AB, BC, CA','तीन जोड़े, इसलिए 3 रेखाएँ','Three pairs, so 3 lines'],['∠ABC, ∠BCA, ∠CAB','हर बिंदु पर एक कोण','One angle at each point']],
 a:['3 रेखाएँ, 3 कोण','3 lines, 3 angles'],
 f:FIG(180,120,[['L',30,100,160,100],['L',30,100,80,15],['L',80,15,160,100],['T',20,112,'A','m'],['T',170,112,'B','m'],['T',80,10,'C','m']]),
 w:['AB और BA एक ही रेखा है; दोबारा न गिनें।','AB and BA are the same line; do not count it twice.']},
{n:'6',q:['चार बिंदु A, B, C, D ऐसे लें कि कोई तीन एक रेखा पर न हों। कितनी रेखाएँ बनती हैं और कितने कोण? सबके नाम लिखिए।','Mark four points A, B, C, D, no three on one line. How many lines and how many angles can you name? Write them all.'],
 c:ANG,
 s:[['AB, AC, AD, BC, BD, CD','हर बिंदु बाकी 3 से जुड़ता है: (4 × 3) ÷ 2 = 6 रेखाएँ','Each point joins the other 3: (4 × 3) ÷ 2 = 6 lines'],['A: ∠BAC, ∠CAD, ∠BAD','हर बिंदु पर 3 रेखाएँ मिलती हैं, उनसे 3 कोण','At each point 3 lines meet, giving 3 angles'],['B: ∠ABC, ∠ABD, ∠CBD','',''],['C: ∠ACB, ∠ACD, ∠BCD','',''],['D: ∠ADB, ∠ADC, ∠BDC','',''],['4 × 3 = 12','कुल कोण','Total angles']],
 a:['6 रेखाएँ, 12 कोण','6 lines, 12 angles'],
 f:FIG(180,130,[['D',30,110],['D',160,110],['D',140,20],['D',40,25],['P',[30,110,160,110,140,20,40,25]],['L',30,110,140,20],['L',160,110,40,25],['T',22,124,'A','m'],['T',168,124,'B','m'],['T',150,16,'C','m'],['T',32,18,'D','m']]),
 w:['सिर्फ़ चतुर्भुज के 4 कोने न गिनें; विकर्णों से भी कोण बनते हैं।','Do not count only the 4 corners; the diagonals make angles too.']}
]);

SX('6-maths-2',T('2.7–2.8','पृष्ठ 29–32','Pages 29–32'),[
{n:'4 (p.31)',q:['एक कागज़ पर तिरछी तह (crease) बनाइए, फिर उस पर लंब तह बनाइए। (a) कितने समकोण बने? ये ठीक समकोण क्यों हैं? (b) किसी और को तह बनाने की विधि समझाइए।','Make a slanting crease on a paper, then a crease perpendicular to it. (a) How many right angles are formed? Why are they exactly right angles? (b) Describe how someone else can make it.'],
 c:['दो रेखाएँ समकोण पर काटें तो चारों कोण 90° होते हैं। सरल कोण (180°) को बराबर आधा करने से 90° मिलता है।','When two lines cross at a right angle, all four angles are 90°. Halving a straight angle (180°) equally gives 90°.'],
 s:[['कागज़ मोड़कर पहली तिरछी तह बनाएँ और खोलें।','Fold the paper to make a slanting crease and open it.'],['अब कागज़ ऐसे मोड़ें कि तह की रेखा अपने ही ऊपर आ जाए (तह के दोनों हिस्से एक-दूसरे पर पड़ें)।','Now fold so that the crease line falls exactly on itself (its two parts lie on each other).'],['180° ÷ 2 = 90°','नई तह सरल कोण को दो बराबर भागों में बाँटती है','The new crease splits the straight angle into two equal parts'],['90° × 4 = 360°','क्रॉस पर चार कोण बनते हैं, सब 90°','Four angles form at the crossing, all 90°']],
 a:['4 समकोण; सरल कोण को ठीक आधा करने से हर कोण 90° है','4 right angles; each is 90° because the straight angle is halved exactly'],
 f:FIG(160,130,[['P',[10,10,150,10,150,120,10,120]],['L',20,115,140,15,'d'],['L',30,23,130,107,'d'],['R',80,65,140,15,130,107]]),
 w:['दूसरी तह मनमर्ज़ी से न बनाएँ; पहली तह को अपने ऊपर मोड़ना ज़रूरी है।','Do not make the second fold anywhere; the first crease must fold onto itself.']},
{n:'3 (p.32)',q:['Acute (न्यून) का अर्थ है "नुकीला" और Obtuse (अधिक) का अर्थ "भोथरा"। इन कोणों के ये नाम क्यों रखे गए?','Acute means sharp and obtuse means blunt. Why were these words chosen for these angles?'],
 c:TYP,
 s:[['< 90°','छोटा कोण नुकीली नोक बनाता है, जैसे पेंसिल की नोक','A small angle makes a sharp tip, like a pencil point'],['> 90°','बड़ा कोण खुली, भोथरी नोक बनाता है','A large angle makes an open, blunt tip']],
 a:['न्यून कोण नुकीला दिखता है, अधिक कोण भोथरा','An acute angle looks sharp; an obtuse angle looks blunt'],
 f:FIG(240,80,[['L',10,70,110,70],['L',10,70,100,40],['T',60,22,'नुकीला 30°','m'],['L',130,70,230,70],['L',130,70,90,15],['T',190,40,'भोथरा 125°','m']]),
 w:['90° से ठीक बराबर कोण न न्यून है न अधिक; वह समकोण है।','An angle of exactly 90° is neither acute nor obtuse; it is a right angle.']}
]);

SX('6-maths-2',T('2.9','पृष्ठ 40–46','Pages 40–46'),[
{n:'4 (p.43)',q:['चित्र में दिखाए प्रतिवर्ती (reflex) कोण का माप कैसे निकालेंगे?','How would you find the degree measure of the reflex angle shown?'],
 c:TYP,
 s:[['चाँदा (protractor) से अंदर वाला छोटा कोण ∠AOB नापें।','Measure the smaller angle ∠AOB with a protractor.'],['Reflex = 360° − ∠AOB','दोनों मिलकर पूरा घुमाव 360° बनाते हैं','Together they make a full turn of 360°'],['360° − 60° = 300°','उदाहरण: छोटा कोण 60° हो तो','Example: if the smaller angle is 60°']],
 a:['प्रतिवर्ती कोण = 360° − छोटा कोण','Reflex angle = 360° − smaller angle'],
 f:FIG(160,120,[['L',60,70,150,70],['L',60,70,105,8],['D',60,70],['A',60,70,22,150,70,105,8],['C',60,70,34,'d'],['T',100,62,'60°','m'],['T',30,118,'300°','m'],['T',54,86,'O','m']]),
 w:['चाँदे पर 180° से ज़्यादा सीधे नहीं पढ़ सकते; 360° से घटाना ज़रूरी है।','A protractor cannot read beyond 180° directly; subtract from 360°.']},
{n:'9 (p.43)',q:['अलग-अलग त्रिभुजों के तीनों कोण नापकर जोड़िए। आप क्या अनुमान (conjecture) लगाते हैं?','Measure the three angles of different triangles and add them. What conjecture can you make?'],
 c:['चाँदे से कोण नापकर जोड़ना; हर त्रिभुज में योग एक जैसा आता है।','Measure the angles with a protractor and add; the total comes out the same for every triangle.'],
 s:[['60° + 60° + 60° = 180°','समबाहु त्रिभुज का उदाहरण','Example: equilateral triangle'],['90° + 45° + 45° = 180°','समकोण त्रिभुज का उदाहरण','Example: right triangle'],['30° + 30° + 120° = 180°','एक और उदाहरण','Another example'],['कागज़ के त्रिभुज के तीनों कोने फाड़कर एक बिंदु पर मिलाएँ: वे सीधी रेखा (सरल कोण) बनाते हैं।','Tear off the three corners of a paper triangle and put them together: they make a straight line (straight angle).']],
 a:['किसी भी त्रिभुज के तीनों कोणों का योग 180° होता है','The three angles of any triangle add up to 180°'],
 w:['नापने में 1–2° का फ़र्क आ सकता है (जैसे 179° या 181°); इसका अर्थ फिर भी 180° है।','Measuring may give 179° or 181°; it still means 180°.']},
{n:'1 (p.45)',q:['घड़ी: (a) 1 बजे सुइयों के बीच का कोण 30° क्यों है? (b) 2, 4 और 6 बजे कोण क्या है? (c) और समयों के कोण खोजिए।','Clock: (a) Why is the angle between the hands 30° at 1 o’clock? (b) What is the angle at 2, 4 and 6 o’clock? (c) Explore other times.'],
 c:['घड़ी का पूरा चक्कर 360° है और उस पर 12 बराबर भाग (घंटे) हैं।','A full turn of the clock is 360°, split into 12 equal parts (hours).'],
 s:[['360° ÷ 12 = 30°','दो पास के अंकों के बीच का कोण','Angle between two neighbouring numbers'],['1 बजे: मिनट सुई 12 पर, घंटे की सुई 1 पर, बीच में 1 भाग = 30°',"At 1 o’clock: minute hand at 12, hour hand at 1, one part apart = 30°"],['2 × 30° = 60°,  4 × 30° = 120°,  6 × 30° = 180°','2, 4, 6 भाग','2, 4, 6 parts'],['3 → 90°,  5 → 150°','3 बजे और 5 बजे','At 3 and 5 o’clock'],['7 × 30° = 210°,  360° − 210° = 150°','7 बजे: 6 के बाद छोटा कोण दूसरी ओर से गिनें',"At 7 o’clock: after 6, count the smaller angle the other way round"]],
 a:['(a) 360° ÷ 12 = 30°  (b) 60°, 120°, 180°  (c) 3 बजे 90°, 5 बजे 150°','(a) 360° ÷ 12 = 30°  (b) 60°, 120°, 180°  (c) 90° at 3, 150° at 5'],
 f:FIG(140,140,[['C',70,70,60],...[...Array(12)].map((_,i)=>['D',70+52*Math.sin(i*Math.PI/6),70-52*Math.cos(i*Math.PI/6)]),['L',70,70,70,22],['L',70,70,92,32],['A',70,70,24,70,22,92,32],['T',70,16,'12','m',12],['T',100,24,'1','m',12],['T',78,52,'30°','s',12]]),
 w:['घंटों को 360 से घटाना नहीं, भाग करना है: 360° ÷ 12।','Divide, not subtract: 360° ÷ 12.']},
{n:'2 (p.45)',q:['क्या दरवाज़े के खुलने को कोण से बता सकते हैं? शीर्ष और भुजाएँ क्या हैं?','Can the opening of a door be described by an angle? What are the vertex and the arms?'],
 c:ANG,
 s:[['कब्ज़ा (hinge) वह बिंदु है जिसके चारों ओर दरवाज़ा घूमता है = शीर्ष।','The hinge is the point the door turns around = the vertex.'],['बंद दरवाज़े की स्थिति (दीवार/चौखट की रेखा) = एक भुजा, खुले दरवाज़े का किनारा = दूसरी भुजा।','The closed position (along the wall/frame) = one arm; the open door edge = the other arm.']],
 a:['हाँ; कब्ज़ा शीर्ष है, बंद और खुली स्थितियाँ भुजाएँ','Yes; the hinge is the vertex, the closed and open positions are the arms'],
 w:['दरवाज़े का हैंडल शीर्ष नहीं है; घूमने का केंद्र कब्ज़ा है।','The handle is not the vertex; the turning point is the hinge.']}
]);

SX('6-maths-2',T('2.10–2.11','पृष्ठ 49–54','Pages 49–54'),[
{n:'2 (p.50)',q:['चाँदे से कोण बनाइए: (a) 110° (b) 40° (c) 75° (d) 112° (e) 134°','Use a protractor to draw angles of (a) 110° (b) 40° (c) 75° (d) 112° (e) 134°'],
 c:['चाँदे का केंद्र शीर्ष पर और 0° की रेखा एक भुजा पर रखते हैं; जिस ओर 0 से गिनती शुरू है, उसी पैमाने से पढ़ें।','Put the protractor’s centre on the vertex and its 0° line on one arm; read the scale that starts at 0 on that arm.'],
 s:[['किरण AB खींचें।','Draw a ray AB.'],['चाँदे का केंद्र A पर, 0° वाली रेखा AB पर रखें।','Place the protractor’s centre at A and its 0° line along AB.'],['AB वाले 0 से गिनते हुए 110° पर बिंदु C लगाएँ।','Counting from the 0 on AB, mark point C at 110°.'],['A और C को मिलाएँ: ∠CAB = 110°','Join A and C: ∠CAB = 110°'],['इसी तरह 40°, 75°, 112°, 134° बनाएँ। 40° और 75° न्यून, बाकी अधिक कोण होंगे।','Draw 40°, 75°, 112°, 134° the same way. 40° and 75° are acute, the rest obtuse.']],
 a:['विधि ऊपर; 40°, 75° न्यून; 110°, 112°, 134° अधिक कोण','Method above; 40°, 75° acute; 110°, 112°, 134° obtuse'],
 f:FIG(200,110,[['L',100,95,195,95],['L',100,95,66,2],['O',[25,95,30,60,48,32,75,15,100,10,125,15,152,32,170,60,175,95],'d'],['D',100,95],['T',100,108,'A','m'],['T',192,108,'B','m'],['T',60,12,'C','m'],['T',118,82,'110°','s']]),
 w:['गलत पैमाना (बाहरी/भीतरी) पढ़ने से 110° की जगह 70° बन जाता है।','Reading the wrong (inner/outer) scale gives 70° instead of 110°.']},
{n:'Chakra (p.52)',q:['अशोक चक्र में 24 तीलियाँ (spokes) बराबर दूरी पर हैं। (a) पास की दो तीलियों के बीच कोण? (b) दो तीलियों के बीच सबसे बड़ा न्यून कोण?','The Ashoka Chakra has 24 equally spaced spokes. (a) What is the angle between two adjacent spokes? (b) What is the largest acute angle between two spokes?'],
 c:TYP,
 s:[['360° ÷ 24 = 15°','पूरा घुमाव 24 बराबर भाग','A full turn in 24 equal parts'],['15°, 30°, 45°, 60°, 75°, 90° …','k तीलियाँ दूर हों तो कोण 15° × k','Spokes k apart make 15° × k'],['15° × 5 = 75° < 90°,  15° × 6 = 90°','90° न्यून नहीं है','90° is not acute']],
 a:['(a) 15°  (b) 75°','(a) 15°  (b) 75°'],
 f:FIG(150,150,[['C',75,75,65],...[...Array(24)].map((_,i)=>['L',75,75,75+65*Math.sin(i*Math.PI/12),75-65*Math.cos(i*Math.PI/12)]),['A',75,75,30,75,10,75+65*Math.sin(5*Math.PI/12),75-65*Math.cos(5*Math.PI/12)],['T',96,46,'75°','m',12]]),
 w:['पास वाला कोण (15°) सबसे बड़ा न्यून कोण नहीं है; 90° से ठीक कम वाला 75° है।','The adjacent angle (15°) is not the largest acute angle; the largest below 90° is 75°.']},
{n:'2(d) (p.52)',q:['∠PTW = 104° है। प्रतिवर्ती ∠WTP (दूसरी ओर वाला) कितना है? इसका प्रकार बताइए।','∠PTW = 104°. What is the reflex angle ∠WTP (the other side)? Classify it.'],
 c:TYP,
 s:[['360° − 104° = 256°','पूरा घुमाव में से छोटा कोण घटाएँ','Subtract the smaller angle from a full turn'],['180° < 256° < 360°','इसलिए प्रतिवर्ती','So it is reflex']],
 a:['256°, प्रतिवर्ती कोण','256°, a reflex angle'],
 w:['180° − 104° = 76° निकालना गलत है; प्रतिवर्ती के लिए 360° से घटाएँ।','180° − 104° = 76° is wrong; subtract from 360° for the reflex angle.']},
{n:'Puzzle (p.54)',q:['पहेली: x एक न्यून कोण है। x को दुगुना, तिगुना, चौगुना करने पर भी न्यून कोण मिलता है, पर 5 गुना करने पर अधिक कोण मिलता है। x के पूर्ण संख्या वाले संभव मान बताइए।','Puzzle: x is an acute angle. Doubling, tripling and quadrupling x still give acute angles, but 5 times x is obtuse. What whole-number values can x have?'],
 c:TYP,
 s:[['4x < 90°  ⇒  x < 22.5°','चौगुना भी न्यून है','Four times is still acute'],['5x > 90°  ⇒  x > 18°','5 गुना अधिक कोण है','Five times is obtuse'],['18° < x < 22.5°','दोनों शर्तें एक साथ','Both conditions together'],['19°, 20°, 21°, 22°','पूर्ण संख्याएँ','Whole numbers']],
 a:'x = 19°, 20°, 21°, 22°',
 m:[{t:['जाँच करके','By checking'],s:[['x = 22°: 4 × 22 = 88° (न्यून), 5 × 22 = 110° (अधिक) ✓','x = 22°: 4 × 22 = 88° (acute), 5 × 22 = 110° (obtuse) ✓'],['x = 18°: 5 × 18 = 90°, अधिक नहीं ✗','x = 18°: 5 × 18 = 90°, not obtuse ✗'],['x = 23°: 4 × 23 = 92°, न्यून नहीं ✗','x = 23°: 4 × 23 = 92°, not acute ✗']],a:'19°, 20°, 21°, 22°'}],
 w:['x = 18° न लें: 5 × 18 = 90° समकोण है, अधिक कोण नहीं।','Do not take x = 18°: 5 × 18 = 90° is a right angle, not obtuse.']}
]);
})();
