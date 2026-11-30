// Class 7 Maths (Ganita Prakash Part 1) Ch 5 Parallel and Intersecting Lines: "Figure it Out" solutions
// Note: questions that need exact data from book figures (p123 Q1-3, Q5, Q6) are not included.
(function(){
const LP=['रैखिक युग्म (linear pair): एक रेखा पर बने दो सटे कोण, योग 180°। शीर्षाभिमुख कोण (vertically opposite): दो रेखाओं के कटने पर आमने-सामने के कोण, हमेशा बराबर।','Linear pair: two adjacent angles on a line, sum 180°. Vertically opposite angles: opposite angles when two lines cross, always equal.'];
const PL=['समांतर रेखाएँ कभी नहीं मिलतीं और उनकी दूरी हर जगह समान रहती है। तिर्यक रेखा (transversal) काटे तो संगत कोण बराबर, एकांतर कोण बराबर, और एक ही ओर के अंतः कोणों का योग 180°।','Parallel lines never meet and stay the same distance apart. With a transversal: corresponding angles are equal, alternate angles are equal, and interior angles on the same side add to 180°.'];
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];

SX('7-maths-5',T('A','पृष्ठ 108','Page 108'),[
{n:'1',q:['दो प्रतिच्छेदी रेखाओं से बने कोण a, b, c, d (क्रम से घूमते हुए) हैं। सभी रैखिक युग्म और शीर्षाभिमुख कोण लिखिए।','Two intersecting lines form angles a, b, c, d (in order around the point). List all linear pairs and vertically opposite angles.'],
 c:LP,
 f:FIG(200,140,[['L',10,120,190,20],['L',10,20,190,120],['T',140,75,'a','m'],['T',100,40,'b','m'],['T',60,75,'c','m'],['T',100,112,'d','m']]),
 s:[['पास-पास वाले कोण एक रेखा पर: a और b, b और c, c और d, d और a','Neighbouring angles lie on a line: a and b, b and c, c and d, d and a'],['आमने-सामने: a और c, b और d','Opposite: a and c, b and d']],
 a:['रैखिक युग्म: (a, b), (b, c), (c, d), (d, a);  शीर्षाभिमुख: (a, c), (b, d)','Linear pairs: (a, b), (b, c), (c, d), (d, a);  vertically opposite: (a, c), (b, d)'],
 w:['a और c पास-पास नहीं हैं, इसलिए रैखिक युग्म नहीं; वे बराबर हैं।','a and c are not adjacent, so not a linear pair; they are equal.']}
]);

SX('7-maths-5',T('B','पृष्ठ 113–115','Pages 113–115'),[
{n:'2',q:['बिंदु-कागज़ पर लंब और समांतर रेखाएँ पहचानिए। (a) लंब रेखाएँ कैसे पहचानीं? (b) समांतर रेखाएँ कैसे पहचानीं?','Identify perpendicular and parallel lines on dot paper. (a) How did you spot the perpendicular lines? (b) How did you spot the parallel lines?'],
 c:PL,
 s:[['(a) जो रेखाएँ 90° पर मिलें; बिंदु-कागज़ पर "3 दाएँ, 1 ऊपर" वाली रेखा "1 बाएँ, 3 ऊपर" वाली रेखा पर लंब होती है','(a) Lines meeting at 90°; on dot paper a line "3 right, 1 up" is perpendicular to "1 left, 3 up"'],['(b) जिन रेखाओं का झुकाव (दाएँ-ऊपर की गिनती) एक जैसा हो, वे समांतर','(b) Lines with the same slant (same right-up count) are parallel']],
 a:['लंब: समकोण पर मिलती हैं;  समांतर: एक-सा झुकाव, कभी नहीं मिलतीं','Perpendicular: meet at a right angle;  parallel: same slant, never meet']},
{n:'3–4',q:['बिंदु-कागज़ पर अलग-अलग लंबाई की समांतर रेखाएँ खींचिए, और दिए रेखाखंडों के समांतर रेखाएँ खींचिए। आपने कैसे किया?','On dot paper, draw parallel lines of different lengths, and lines parallel to the given segments. How did you do it?'],
 c:PL,
 f:FIG(180,110,[['G',0,0,9,5,20],['L',0,100,60,60,'r'],['L',60,100,120,60,'r'],['L',100,40,160,0,'r']]),
 s:[['दिए रेखाखंड के सिरों के बीच "कितने दाएँ, कितने ऊपर" गिनें (जैसे 3 दाएँ, 2 ऊपर)','Count "how many right, how many up" between the ends of the segment (e.g. 3 right, 2 up)'],['किसी दूसरे बिंदु से वही गिनती दोहराएँ','Repeat the same count from another dot'],['लंबाई बदलनी हो तो गिनती को दुगुना/तिगुना करें (6 दाएँ, 4 ऊपर)','To change length, double/triple the count (6 right, 4 up)']],
 a:['एक-सी "दाएँ-ऊपर" गिनती से खींची रेखाएँ समांतर होती हैं','Lines drawn with the same "right-up" count are parallel'],
 w:['सिर्फ आँख से अंदाज़ा लगाने पर झुकी रेखाएँ (जैसे 3 दाएँ, 2 ऊपर) अक्सर गलत बनती हैं।','Judging slanted lines (like 3 right, 2 up) by eye often goes wrong.']},
{n:'5',q:['रेखा l के समांतर रेखा बिंदु A से कैसे खींचेंगे? कौन-से उपकरण?','How can you draw a line parallel to l through point A? Which tools?'],
 c:PL,
 f:FIG(200,120,[['L',0,100,200,100],['L',0,30,200,30,'r'],['L',60,100,100,30,'d'],['D',100,30],['T',195,92,'l','m'],['T',104,22,'A','s'],['T',60,116,'B','m']]),
 s:[['तरीका 1: सेट-स्क्वेयर की एक भुजा l पर रखें, दूसरी भुजा से पैमाना सटाएँ, सेट-स्क्वेयर को पैमाने के साथ A तक खिसकाकर रेखा खींचें','Method 1: place one edge of the set-square on l, a ruler against another edge, slide the set-square along the ruler to A and draw'],['तरीका 2: A से l पर लंब खींचें; फिर A पर उस लंब का लंब खींचें — यही l के समांतर है','Method 2: draw a perpendicular from A to l; then draw a perpendicular to it at A — this is parallel to l'],['तरीका 3: A से l तक तिर्यक रेखा AB खींचें; B पर बना कोण A पर उसी स्थिति (संगत कोण) में बनाएँ','Method 3: draw a transversal AB to l; copy the angle at B to A in the corresponding position']],
 a:['हाँ, सेट-स्क्वेयर + पैमाना या परकार से (संगत कोण बराबर बनाकर)','Yes, with a set-square and ruler, or with a compass (making equal corresponding angles)']}
]);

SX('7-maths-5',T('C','पृष्ठ 123','Page 123'),[
{n:'4',q:['चित्र 5.33 में ∠ABC = 45° और ∠IKJ = 78° है। ∠GEH, ∠HEF और ∠FED निकालिए। (पुस्तक का चित्र देखें)','In Fig. 5.33, ∠ABC = 45° and ∠IKJ = 78°. Find ∠GEH, ∠HEF and ∠FED. (See the figure in the book)'],
 c:PL,
 s:[['∠BED = ∠ABC = 45°','संगत कोण','Corresponding angles'],['∠GEH = ∠BED = 45°','शीर्षाभिमुख कोण','Vertically opposite'],['∠EKB = ∠IKJ = 78°,  ∠EBK = 45°','शीर्षाभिमुख कोण','Vertically opposite'],['∠KEB = 180° − 78° − 45° = 57°','त्रिभुज के कोणों का योग','Angle sum of a triangle'],['∠HEF = ∠KEB = 57°','शीर्षाभिमुख कोण','Vertically opposite'],['∠FED = 78°','संगत/शीर्षाभिमुख','Corresponding/vertically opposite'],['जाँच: 45° + 57° + 78° = 180° ✓','Check: 45° + 57° + 78° = 180° ✓']],
 a:'∠GEH = 45°,  ∠HEF = 57°,  ∠FED = 78°',
 w:['हर कदम पर कारण (संगत/एकांतर/शीर्षाभिमुख) लिखें, सिर्फ उत्तर नहीं।','Write the reason (corresponding/alternate/vertically opposite) at each step, not just the answer.']}
]);
})();
