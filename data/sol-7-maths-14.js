// Class 7 Maths (Ganita Prakash Part 2) Ch 6 Constructions and Tilings: "Figure it Out" solutions
// Free-drawing design questions (copy a design, petal figures) are left for practice with the book.
(function(){
const PB=['लंब समद्विभाजक: रेखाखंड XY के दोनों सिरों से बराबर दूरी वाला हर बिंदु XY के लंब समद्विभाजक पर होता है। ऐसे दो बिंदु मिल जाएँ तो उन्हें मिलाकर लंब समद्विभाजक बनता है।','Perpendicular bisector: every point equidistant from both ends of XY lies on its perpendicular bisector. Two such points joined give the perpendicular bisector.'];
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];

SX('7-maths-14',T('A','पृष्ठ 140','Page 140'),[
{n:'1',q:['लंब समद्विभाजक बनाते समय क्या XY के ऊपर और नीचे के चाप एक ही त्रिज्या के होने चाहिए? बनाकर जाँचिए और कारण दीजिए।','When constructing the perpendicular bisector, must the arcs above and below XY have the same radius? Construct and justify.'],
 c:PB,
 f:FIG(200,200,[['L',40,75,160,75],['D',40,75],['D',160,75],['T',30,80,'X','e'],['T',170,80,'Y','s'],['L',40,75,100,8,'d'],['L',160,75,100,8,'d'],['L',40,75,100,179,'d'],['L',160,75,100,179,'d'],['L',100,0,100,190,'r'],['D',100,8],['D',100,179],['T',110,12,'A','s'],['T',110,190,'B','s'],['T',58,36,'3 cm','e',13],['T',58,135,'4 cm','e',13]]),
 s:[['XY = 4 cm लें। X और Y से 3 cm के चाप ऊपर, मिलन बिंदु A','Take XY = 4 cm. Arcs of 3 cm from X and Y above meet at A'],['X और Y से 4 cm के चाप नीचे, मिलन बिंदु B','Arcs of 4 cm from X and Y below meet at B'],['AX = AY और BX = BY','A और B दोनों X, Y से समान दूरी पर','A and B are both equidistant from X and Y'],[['इसलिए A और B लंब समद्विभाजक पर; AB ही लंब समद्विभाजक','So A and B lie on the perpendicular bisector; AB is it'],'दो बिंदु से एक रेखा','Two points fix a line']],
 a:['नहीं, ऊपर और नीचे की त्रिज्याएँ अलग हो सकती हैं; एक ही जोड़े के दोनों चाप बराबर होने चाहिए','No, the radii above and below can differ; only the two arcs of one pair must be equal'],
 w:['त्रिज्या XY की आधी लंबाई से अधिक हो, वरना चाप नहीं मिलेंगे।','The radius must be more than half of XY, or the arcs will not meet.']},
{n:'2',q:['क्या चापों के दोनों जोड़े XY के एक ही ओर बना सकते हैं?','Can both pairs of arcs be drawn on the same side of XY?'],
 c:PB,
 s:[['XY के नीचे 3 cm वाले चाप: मिलन बिंदु A','Arcs of 3 cm below XY: they meet at A'],['XY के नीचे ही 4 cm वाले चाप: मिलन बिंदु B','Arcs of 4 cm also below XY: they meet at B'],['AX = AY, BX = BY','दोनों लंब समद्विभाजक पर','Both on the perpendicular bisector'],[['AB को मिलाकर आगे बढ़ाएँ','Join AB and extend it'],'वही रेखा','Same line']],
 a:['हाँ; बस दोनों जोड़ों की त्रिज्या अलग हो ताकि दो अलग बिंदु मिलें','Yes; just use different radii for the two pairs so that two different points are obtained']},
{n:'3',q:['एक जोड़े के दोनों चापों (X से और Y से) की त्रिज्या क्या बराबर होनी चाहिए?','Must the two arcs of one pair (from X and from Y) have the same radius?'],
 c:PB,
 s:[['X से r₁ और Y से r₂ के चाप R पर मिलें, तो RX = r₁, RY = r₂','If arcs of r₁ from X and r₂ from Y meet at R, then RX = r₁, RY = r₂'],['r₁ ≠ r₂ ⇒ RX ≠ RY ⇒ R लंब समद्विभाजक पर नहीं','r₁ ≠ r₂ ⇒ RX ≠ RY ⇒ R is not on the perpendicular bisector']],
 a:['हाँ, एक जोड़े के दोनों चाप बराबर त्रिज्या के होने चाहिए','Yes, the two arcs of a pair must have equal radii']}
]);

SX('7-maths-14',T('B','पृष्ठ 142','Page 142'),[
{n:'1',q:['रस्सी मोड़कर बनाई रेखा AB, XY का लंब समद्विभाजक क्यों है?','Why is AB (made by folding a rope) the perpendicular bisector of XY?'],
 c:PB,
 s:[['रस्सी को आधा मोड़ने पर दोनों भाग बराबर; बीच का बिंदु A तक खींचने पर AX = AY','Folding the rope in half makes both parts equal; pulling the middle to A gives AX = AY'],['इसी तरह B तक खींचने पर BX = BY','Similarly pulling to B gives BX = BY'],['A, B दोनों X और Y से समान दूरी पर','A, B are both equidistant from X and Y']],
 a:['A और B दोनों लंब समद्विभाजक पर हैं, इसलिए AB लंब समद्विभाजक है','A and B both lie on the perpendicular bisector, so AB is it']}
]);

const AB=['कोण समद्विभाजक: O केंद्र से चाप खींचकर भुजाओं पर A, B लें (OA = OB)। A और B से बराबर त्रिज्या के चाप C पर मिलें, तो OC कोण को आधा बाँटती है।','Angle bisector: with centre O mark A, B on the arms (OA = OB). Equal arcs from A and B meet at C; OC halves the angle.'];
SX('7-maths-14',T('C','पृष्ठ 144','Page 144'),[
{n:'3',q:['कोण समद्विभाजन के दूसरे चरण में A और B से चाप दूसरी ओर (O की तरफ़) बनाएँ तो क्या OC फिर भी कोण को समद्विभाजित करेगी?','In step 2 of angle bisection, if the equal arcs from A and B are drawn on the other side (towards O), will OC still bisect the angle?'],
 c:AB,
 s:[['CA = CB और OA = OB','CA = CB and OA = OB'],['O और C दोनों AB के लंब समद्विभाजक पर','O and C both lie on the perpendicular bisector of AB'],['समद्विबाहु ΔOAB में आधार AB का लंब समद्विभाजक शीर्ष कोण को आधा बाँटता है','In isosceles ΔOAB, the perpendicular bisector of base AB halves the apex angle']],
 a:['हाँ, रेखा OC वही समद्विभाजक है (C कोण के अंदर की ओर हो तो किरण OC सीधे कोण को आधा करती है)','Yes, line OC is the same bisector (if C is inside the angle, ray OC bisects it directly)']},
{n:'4',q:['समद्विभाजन से और कौन-से कोण बन सकते हैं? क्या 65.5° बन सकता है?','What other angles can be made using bisection? Can 65.5° be constructed?'],
 c:['60° (समबाहु त्रिभुज) और 90° (लंब) बना सकते हैं। आधा करने और जोड़ने-घटाने से और कोण बनते हैं।','60° (equilateral triangle) and 90° (perpendicular) can be made. Halving and adding/subtracting give more angles.'],
 s:['90 → 45 → 22.5 → 11.25','60 → 30 → 15 → 7.5 → 3.75','60 + 15 = 75,  90 + 45 = 135,  90 + 30 = 120 ...',['ऐसे सभी कोण 3.75° के गुणज होते हैं','All such angles are multiples of 3.75°'],['65.5 ÷ 3.75 ≈ 17.47, पूर्ण संख्या नहीं','65.5 ÷ 3.75 ≈ 17.47, not a whole number']],
 a:['15° के सभी गुणज, 7.5°, 3.75° आदि बनते हैं; 65.5° (इन तरीकों से) नहीं बन सकता','All multiples of 15°, also 7.5°, 3.75° etc.; 65.5° cannot be made this way']},
{n:'5',q:['रस्सी से कोण समद्विभाजक बनाने का तरीका बताइए।','Give a method to construct an angle bisector using a rope.'],
 c:AB,
 s:[['रस्सी की एक निश्चित लंबाई से O से दोनों भुजाओं पर A और B लगाएँ (OA = OB)','With a fixed rope length, mark A and B on the arms from O (OA = OB)'],['रस्सी को आधा मोड़कर A और B पर सिरे रखें, बीच वाले हिस्से को खींचकर C लगाएँ (CA = CB)','Fold the rope, hold its ends at A and B and pull the middle out to mark C (CA = CB)'],['O और C को मिलाएँ','Join O and C']],
 a:['OC कोण समद्विभाजक है, क्योंकि O और C दोनों AB के लंब समद्विभाजक पर हैं','OC is the angle bisector, since O and C both lie on the perpendicular bisector of AB']}
]);
})();
