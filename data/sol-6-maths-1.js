// Class 6 Maths (Ganita Prakash) Ch 1 Patterns in Mathematics: "Figure it Out" solutions
// 1.3 Q1 (copy the Table 2 pictures) is drawing-only and skipped; the rest are covered.
(function(){
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});
// dot helpers
const sq=(x0,y0,n,st)=>{const r=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)r.push(['D',x0+j*st,y0+i*st]);return r};
const tri=(x0,y0,n,st)=>{const r=[];for(let i=0;i<n;i++)for(let j=0;j<=i;j++)r.push(['D',x0+j*st,y0+i*st]);return r};
const SEQ=['अनुक्रम (sequence) = एक नियम से एक के बाद एक आने वाली संख्याएँ। पैटर्न पहचानने के लिए देखें: अगला पद पिछले से कितना बढ़ रहा है (+, ×) या पद किस आकार (त्रिभुज, वर्ग, घन) से बनता है।','A sequence is a list of numbers that follow a rule. To spot the pattern, check how each term grows from the previous one (+ or ×), or what shape (triangle, square, cube) the term makes.'];

SX('6-maths-1',T('1.1','पृष्ठ 2','Page 2'),[
{n:'1',q:['ऐसे और उदाहरण सोचिए जहाँ गणित हमारे रोज़ के जीवन में मदद करता है।','Can you think of other examples where mathematics helps us in our everyday lives?'],
 c:['गणित का मतलब सिर्फ़ जोड़-घटाना नहीं, हर जगह गिनती, माप, अनुमान और पैटर्न है।','Mathematics is not just sums; it is counting, measuring, estimating and spotting patterns everywhere.'],
 s:[['पैसे का हिसाब: दुकान में कुल दाम और बचे पैसे निकालना।','Money: finding the total bill and the change at a shop.'],['खाना बनाना: 4 लोगों की जगह 8 लोगों के लिए सामग्री दुगुनी करना।','Cooking: doubling ingredients when cooking for 8 instead of 4 people.'],['यात्रा: दूरी, समय और किराया निकालना।','Travel: working out distance, time and fare.'],['खेती: खेत का क्षेत्रफल, बीज और खाद की मात्रा।','Farming: area of a field, amount of seed and fertiliser.'],['समय सारणी, कैलेंडर, मोबाइल रिचार्ज की वैधता गिनना।','Timetables, calendars, counting the validity days of a mobile recharge.']],
 a:['पैसा, खाना, यात्रा, खेती, समय: हर जगह गणित','Money, cooking, travel, farming, time: maths is everywhere'],
 w:['यह खुला प्रश्न है; अपने घर-गाँव से उदाहरण लिखें, रटे हुए नहीं।','This is an open question; give examples from your own home and village.']},
{n:'2',q:['गणित ने मानवता को आगे बढ़ाने में कैसे मदद की है? (वैज्ञानिक प्रयोग, अर्थव्यवस्था, इमारतें, उपकरण, कैलेंडर आदि सोचिए)','How has mathematics helped propel humanity forward? (Think of scientific experiments, the economy, buildings, devices, calendars etc.)'],
 c:['बड़ी खोजों के पीछे सही गणना और माप होता है।','Behind every big achievement there is careful calculation and measurement.'],
 s:[['विज्ञान: प्रयोगों के परिणाम संख्याओं और सूत्रों से समझे जाते हैं, जैसे मौसम का पूर्वानुमान।','Science: results of experiments are understood using numbers and formulas, e.g. weather forecasting.'],['अर्थव्यवस्था: बैंक, ब्याज, बजट, व्यापार का हिसाब।','Economy: banks, interest, budgets and trade accounts.'],['इमारतें और पुल: लंबाई, कोण और भार की गणना से मज़बूत बनते हैं।','Buildings and bridges: lengths, angles and loads are calculated so they stand strong.'],['उपकरण: मोबाइल, कंप्यूटर, उपग्रह सब गणित के नियमों पर चलते हैं।','Devices: phones, computers and satellites all run on mathematical rules.'],['कैलेंडर: सूर्य और चंद्रमा की गति गिनकर महीने, वर्ष और त्योहार तय होते हैं।','Calendars: months, years and festival dates come from counting the motion of the Sun and Moon.']],
 a:['विज्ञान, व्यापार, निर्माण, तकनीक और कैलेंडर: सबका आधार गणित','Science, trade, construction, technology and calendars all rest on maths'],
 w:['सिर्फ़ एक-दो शब्द न लिखें; हर उदाहरण में गणित कैसे काम आया, यह बताएँ।','Do not just list words; say how maths is used in each example.']}
]);

SX('6-maths-1',T('1.2','पृष्ठ 3','Page 3'),[
{n:'1',q:['क्या आप तालिका 1 के हर अनुक्रम का पैटर्न पहचान सकते हैं?','Can you recognise the pattern in each of the sequences in Table 1?'],
 c:SEQ,
 s:[['1, 1, 1, 1 …: हर पद 1 ही रहता है।','1, 1, 1, 1 …: every term stays 1.'],['1, 2, 3, 4 … (गिनती संख्याएँ): हर बार +1।','1, 2, 3, 4 … (counting numbers): +1 each time.'],['1, 3, 5, 7 … (विषम): हर बार +2।','1, 3, 5, 7 … (odd numbers): +2 each time.'],['2, 4, 6, 8 … (सम): हर बार +2।','2, 4, 6, 8 … (even numbers): +2 each time.'],['1, 3, 6, 10 … (त्रिकोणीय): +2, +3, +4 … जोड़ते हैं।','1, 3, 6, 10 … (triangular): add +2, +3, +4 …'],['1, 4, 9, 16 … (वर्ग): 1×1, 2×2, 3×3 …','1, 4, 9, 16 … (squares): 1×1, 2×2, 3×3 …'],['1, 8, 27, 64 … (घन): 1×1×1, 2×2×2 …','1, 8, 27, 64 … (cubes): 1×1×1, 2×2×2 …'],['1, 2, 3, 5, 8 … (विरहांक): पिछले दो पदों का योग।','1, 2, 3, 5, 8 … (Virahanka): sum of the previous two terms.'],['1, 2, 4, 8 … (2 की घातें): हर बार ×2।','1, 2, 4, 8 … (powers of 2): ×2 each time.'],['1, 3, 9, 27 … (3 की घातें): हर बार ×3।','1, 3, 9, 27 … (powers of 3): ×3 each time.']],
 a:['हाँ, हर अनुक्रम एक निश्चित नियम से बढ़ता है','Yes, each sequence grows by a fixed rule'],
 w:['त्रिकोणीय संख्याओं में हर बार एक जैसा नहीं जुड़ता; जोड़ी जाने वाली संख्या 1-1 बढ़ती है।','In triangular numbers the amount added is not fixed; it grows by 1 each time.']},
{n:'2',q:['तालिका 1 के हर अनुक्रम को अगले 3 पदों के साथ लिखिए और उसका नियम अपने शब्दों में बताइए।','Rewrite each sequence of Table 1 with the next three numbers, and write the rule in your own words.'],
 c:SEQ,
 p:[P('(a)',['सभी 1: 1, 1, 1, 1, 1, 1, 1','All 1s: 1, 1, 1, 1, 1, 1, 1'],[['1, 1, 1','हर पद 1 ही है','Every term is 1']],'1, 1, 1'),
  P('(b)',['गिनती संख्याएँ: 1, 2, 3, 4, 5, 6, 7','Counting numbers: 1, 2, 3, 4, 5, 6, 7'],[['7 + 1 = 8,  8 + 1 = 9,  9 + 1 = 10','हर बार 1 जोड़ें','Add 1 each time']],'8, 9, 10'),
  P('(c)',['विषम संख्याएँ: 1, 3, 5, 7, 9, 11, 13','Odd numbers: 1, 3, 5, 7, 9, 11, 13'],[['13 + 2 = 15,  15 + 2 = 17,  17 + 2 = 19','हर बार 2 जोड़ें','Add 2 each time']],'15, 17, 19'),
  P('(d)',['सम संख्याएँ: 2, 4, 6, 8, 10, 12, 14','Even numbers: 2, 4, 6, 8, 10, 12, 14'],[['14 + 2 = 16,  16 + 2 = 18,  18 + 2 = 20','हर बार 2 जोड़ें','Add 2 each time']],'16, 18, 20'),
  P('(e)',['त्रिकोणीय संख्याएँ: 1, 3, 6, 10, 15, 21, 28','Triangular numbers: 1, 3, 6, 10, 15, 21, 28'],[['+2, +3, +4, +5, +6, +7','अंतर हर बार 1 बढ़ता है','The difference grows by 1 each time'],['28 + 8 = 36,  36 + 9 = 45,  45 + 10 = 55','अगले अंतर 8, 9, 10','Next differences are 8, 9, 10']],'36, 45, 55'),
  P('(f)',['वर्ग संख्याएँ: 1, 4, 9, 16, 25, 36, 49','Squares: 1, 4, 9, 16, 25, 36, 49'],[['8 × 8 = 64,  9 × 9 = 81,  10 × 10 = 100','n-वाँ पद = n × n','n-th term = n × n']],'64, 81, 100'),
  P('(g)',['घन संख्याएँ: 1, 8, 27, 64, 125, 216','Cubes: 1, 8, 27, 64, 125, 216'],[['7×7×7 = 343,  8×8×8 = 512,  9×9×9 = 729','n-वाँ पद = n × n × n','n-th term = n × n × n']],'343, 512, 729'),
  P('(h)',['विरहांक संख्याएँ: 1, 2, 3, 5, 8, 13, 21','Virahanka numbers: 1, 2, 3, 5, 8, 13, 21'],[['13 + 21 = 34,  21 + 34 = 55,  34 + 55 = 89','पिछले दो पदों को जोड़ें','Add the previous two terms']],'34, 55, 89'),
  P('(i)',['2 की घातें: 1, 2, 4, 8, 16, 32, 64','Powers of 2: 1, 2, 4, 8, 16, 32, 64'],[['64 × 2 = 128,  128 × 2 = 256,  256 × 2 = 512','हर बार 2 से गुणा','Multiply by 2 each time']],'128, 256, 512'),
  P('(j)',['3 की घातें: 1, 3, 9, 27, 81, 243, 729','Powers of 3: 1, 3, 9, 27, 81, 243, 729'],[['729 × 3 = 2187,  2187 × 3 = 6561,  6561 × 3 = 19683','हर बार 3 से गुणा','Multiply by 3 each time']],'2187, 6561, 19683')],
 a:['ऊपर हर भाग का उत्तर देखें','See the answer of each part above'],
 w:['विरहांक में 21 + 13 के बाद अगला पद 21 + 34 है, 34 + 34 नहीं।','In Virahanka numbers the term after 34 is 21 + 34, not 34 + 34.']}
]);

SX('6-maths-1',T('1.3','पृष्ठ 5–6','Pages 5–6'),[
{n:'2',q:['1, 3, 6, 10, 15 … को त्रिकोणीय, 1, 4, 9, 16, 25 … को वर्ग और 1, 8, 27, 64, 125 … को घन संख्याएँ क्यों कहते हैं?','Why are 1, 3, 6, 10, 15 … called triangular numbers? Why are 1, 4, 9, 16, 25 … called square numbers? Why are 1, 8, 27, 64, 125 … called cubes?'],
 c:['संख्या जितने बिंदुओं/ब्लॉकों से कोई आकार पूरा बनता है, उसी आकार के नाम पर संख्या का नाम पड़ता है।','A number gets its name from the shape that exactly that many dots or blocks make.'],
 s:[['1, 3, 6, 10 बिंदुओं को पंक्तियों 1, 2, 3, 4 में रखें तो त्रिभुज बनता है।','1, 3, 6, 10 dots arranged in rows of 1, 2, 3, 4 make a triangle.'],['1, 4, 9, 16 बिंदु 1×1, 2×2, 3×3, 4×4 की बराबर पंक्ति-स्तंभ में वर्ग बनाते हैं।','1, 4, 9, 16 dots in 1×1, 2×2, 3×3, 4×4 rows and columns make a square.'],['1, 8, 27, 64 छोटे घन जोड़कर 1×1×1, 2×2×2, 3×3×3 का बड़ा घन बनता है।','1, 8, 27, 64 small cubes build a big 1×1×1, 2×2×2, 3×3×3 cube.']],
 a:['त्रिभुज, वर्ग और घन आकार बनते हैं, इसलिए ये नाम','They form triangles, squares and cubes, hence the names'],
 fs:FIG(300,110,[...tri(15,20,4,18),['T',42,105,'10 (त्रिभुज)','m'],...sq(130,20,4,18),['T',157,105,'16 (वर्ग)','m'],['P',[230,40,270,40,270,80,230,80]],['P',[230,40,245,28,285,28,270,40]],['P',[270,40,285,28,285,68,270,80]],['T',257,105,'घन','m']]),
 w:['घन संख्या 3 बार गुणा से बनती है (2×2×2 = 8), 2×3 = 6 नहीं।','A cube is a number times itself three times (2×2×2 = 8), not 2×3 = 6.']},
{n:'3',q:['36 त्रिकोणीय संख्या भी है और वर्ग संख्या भी। 36 के दोनों चित्र बनाइए। कुछ और संख्याओं को अलग-अलग तरह से दिखाइए।','36 is both a triangular number and a square number. Draw both pictures for 36. Show some other numbers in different ways too.'],
 c:['त्रिकोणीय: 1 + 2 + 3 + … ; वर्ग: n × n।','Triangular: 1 + 2 + 3 + … ; square: n × n.'],
 s:[['1+2+3+4+5+6+7+8 = 36','8 पंक्तियों (1 से 8 बिंदु) का त्रिभुज','A triangle with 8 rows (1 to 8 dots)'],['6 × 6 = 36','6 पंक्ति × 6 स्तंभ का वर्ग','A square of 6 rows × 6 columns'],['10 = 1+2+3+4 = 2 × 5','10 त्रिभुज भी बनाता है और 2 × 5 का आयत भी','10 makes a triangle and also a 2 × 5 rectangle'],['12 = 3 × 4 = 2 × 6','12 के दो अलग आयत','12 makes two different rectangles']],
 a:['36 = 1+2+…+8 (त्रिभुज) = 6 × 6 (वर्ग)','36 = 1+2+…+8 (triangle) = 6 × 6 (square)'],
 fs:FIG(300,175,[...tri(12,14,8,17),['T',72,172,'1+2+…+8','m'],...sq(175,14,6,20),['T',225,172,'6 × 6','m']]),
 w:['त्रिभुज में हर पंक्ति में एक बिंदु बढ़ाना है; पंक्तियाँ बराबर नहीं होतीं।','In the triangle each row has one dot more; the rows are not equal.']},
{n:'4',q:['चित्र में दिखाए अनुक्रम (1, 7, 19, 37 … षट्भुज आकार में बिंदु) का नाम क्या है? अगली संख्या क्या होगी?','What would you call the sequence in the picture (dots in hexagon shapes: 1, 7, 19, 37 …)? What is the next number?'],
 c:['हर नई षट्भुज परत पिछली से 6 बिंदु ज़्यादा लेती है: 6, 12, 18, 24 …','Each new hexagonal ring has 6 more dots than the previous ring: 6, 12, 18, 24 …'],
 s:[['1 + 6 = 7','पहली परत: 6 बिंदु','First ring: 6 dots'],['7 + 12 = 19','दूसरी परत: 12 बिंदु','Second ring: 12 dots'],['19 + 18 = 37','तीसरी परत: 18 बिंदु','Third ring: 18 dots'],['37 + 24 = 61','चौथी परत: 24 बिंदु','Fourth ring: 24 dots']],
 a:['षट्कोणीय (hexagonal) संख्याएँ; अगली संख्या 61','Hexagonal numbers; the next number is 61'],
 f:FIG(200,120,[['D',100,60],...[0,60,120,180,240,300].map(d=>['D',100+22*Math.sin(d*Math.PI/180),60-22*Math.cos(d*Math.PI/180)]),['P',[100,38,119,49,119,71,100,82,81,71,81,49],'d'],['T',100,118,'1 + 6 = 7','m']]),
 w:['परत में हर बार 6 ही नहीं जुड़ता; 6, फिर 12, फिर 18 जुड़ता है।','You do not add 6 every time; you add 6, then 12, then 18.']},
{n:'5',q:['2 की घातों और 3 की घातों को चित्र से कैसे दिखा सकते हैं?','Can you think of pictorial ways to visualise the powers of 2 and the powers of 3?'],
 c:['2 की घात: हर कदम पर हर चीज़ दो हो जाती है (×2)। 3 की घात: हर चीज़ तीन हो जाती है (×3)।','Powers of 2: at each step everything doubles (×2). Powers of 3: everything triples (×3).'],
 s:[['1 → 2 → 4 → 8','पेड़ की तरह: हर शाखा से 2 नई शाखाएँ निकलें','Like a tree: every branch splits into 2 new branches'],['1 → 3 → 9 → 27','हर शाखा से 3 नई शाखाएँ, या हर त्रिभुज को 3 छोटे त्रिभुजों में बाँटें','Every branch splits into 3, or each triangle is split into 3 smaller triangles'],['1, 2, 4, 8 = 1×1, 1×2, 2×2, 2×4','आयत को बार-बार आधा-आधा मोड़ने से 2, 4, 8 खाने बनते हैं','Folding a paper in half again and again gives 2, 4, 8 boxes']],
 a:['2 की घात: दो-दो में बँटता पेड़; 3 की घात: तीन-तीन में बँटता पेड़','Powers of 2: a tree splitting in two; powers of 3: a tree splitting in three'],
 fs:FIG(300,120,[['D',70,10],['L',70,10,35,50],['L',70,10,105,50],['D',35,50],['D',105,50],['L',35,50,18,95],['L',35,50,52,95],['L',105,50,88,95],['L',105,50,122,95],['D',18,95],['D',52,95],['D',88,95],['D',122,95],['T',70,115,'1, 2, 4','m'],['D',225,10],['L',225,10,185,60],['L',225,10,225,60],['L',225,10,265,60],['D',185,60],['D',225,60],['D',265,60],['T',225,90,'1, 3, 9 …','m']]),
 w:['पेड़ में हर स्तर पर बिंदु गिनें, कुल बिंदु नहीं।','Count the dots on each level, not all the dots together.']}
]);

SX('6-maths-1',T('1.4','पृष्ठ 8–9','Pages 8–9'),[
{n:'1',q:['चित्र से समझाइए कि गिनती संख्याओं को ऊपर-नीचे जोड़ने (1, 1+2+1, 1+2+3+2+1, …) पर वर्ग संख्याएँ क्यों मिलती हैं।','Can you find a pictorial explanation of why adding counting numbers up and down (1, 1+2+1, 1+2+3+2+1, …) gives square numbers?'],
 c:['वर्ग बिंदु-जाल को तिरछी (विकर्ण) रेखाओं में गिनें।','Count the dots of a square grid along slanting (diagonal) lines.'],
 s:[['4 × 4','4 × 4 बिंदुओं का वर्ग लें','Take a 4 × 4 square of dots'],['1, 2, 3, 4, 3, 2, 1','कोने से तिरछी पट्टियों में बिंदु गिनें','Count dots in slanting strips from one corner'],['1+2+3+4+3+2+1 = 16 = 4 × 4','पट्टियाँ मिलकर पूरा वर्ग बनाती हैं','The strips together make the whole square']],
 a:['1+2+…+n+…+2+1 = n × n','1+2+…+n+…+2+1 = n × n'],
 f:FIG(170,150,[...sq(25,25,4,30),['L',10,40,40,10,'d'],['L',10,70,70,10,'d'],['L',10,100,100,10,'d'],['L',10,130,130,10,'dr'],['L',40,130,130,40,'d'],['L',70,130,130,70,'d'],['L',100,130,130,100,'d'],['T',150,148,'1,2,3,4,3,2,1','e']]),
 w:['सीधी पंक्तियों में गिनने से 4+4+4+4 मिलेगा; ऊपर-नीचे का पैटर्न तिरछी पट्टियों में दिखता है।','Counting straight rows gives 4+4+4+4; the up-down pattern appears only in slanting strips.']},
{n:'2',q:['1 + 2 + 3 + … + 99 + 100 + 99 + … + 3 + 2 + 1 का मान क्या है?','What is 1 + 2 + 3 + … + 99 + 100 + 99 + … + 3 + 2 + 1?'],
 c:['ऊपर-नीचे का योग = सबसे बड़ी संख्या का वर्ग।','The up-and-down sum = the square of the middle (largest) number.'],
 s:[['1 = 1×1,  1+2+1 = 4 = 2×2,  1+2+3+2+1 = 9 = 3×3','छोटे उदाहरणों से पैटर्न पक्का करें','Confirm the pattern with small cases'],['100 × 100 = 10000','बीच की संख्या 100 है','The middle number is 100']],
 a:'10000',
 w:['100 दो बार न जोड़ें; बीच की संख्या सिर्फ़ एक बार आती है।','Do not count 100 twice; the middle number appears once.']},
{n:'3',q:['सभी 1 वाले अनुक्रम को (a) ऊपर की ओर जोड़ने पर, (b) ऊपर-नीचे जोड़ने पर कौन-सा अनुक्रम मिलता है?','Which sequence do you get when you start to add the All 1s sequence (a) up, (b) up and down?'],
 c:['"ऊपर जोड़ना": 1, 1+1, 1+1+1, … ; "ऊपर-नीचे": बीच तक बढ़ाओ, फिर उतने ही घटते पद।','"Adding up": 1, 1+1, 1+1+1, … ; "up and down": go up to the middle, then come back down.'],
 p:[P('(a)',['ऊपर की ओर','Adding up'],[['1, 1+1 = 2, 1+1+1 = 3, 1+1+1+1 = 4','हर बार एक 1 और जुड़ता है','One more 1 is added each time']],['गिनती संख्याएँ 1, 2, 3, 4 …','Counting numbers 1, 2, 3, 4 …']),
  P('(b)',['ऊपर-नीचे','Up and down'],[['1,  1+1+1 = 3,  1+1+1+1+1 = 5,  7 …','हर बार दो 1 और (एक ऊपर, एक नीचे) जुड़ते हैं','Two more 1s (one up, one down) are added each time']],['विषम संख्याएँ 1, 3, 5, 7 …','Odd numbers 1, 3, 5, 7 …'])],
 a:['(a) गिनती संख्याएँ  (b) विषम संख्याएँ','(a) Counting numbers  (b) Odd numbers'],
 w:['ऊपर-नीचे में हर कदम पर 2 बढ़ता है, 1 नहीं।','Up and down grows by 2 at each step, not 1.']},
{n:'4',q:['गिनती संख्याओं को ऊपर की ओर जोड़ने (1, 1+2, 1+2+3, …) पर कौन-सा अनुक्रम मिलता है?','Which sequence do you get when you start to add the counting numbers up (1, 1+2, 1+2+3, …)?'],
 c:['त्रिकोणीय संख्या = 1 से n तक की गिनती संख्याओं का योग।','A triangular number = sum of counting numbers from 1 to n.'],
 s:[['1,  1+2 = 3,  1+2+3 = 6,  1+2+3+4 = 10,  15 …','हर पंक्ति में एक बिंदु बढ़ाकर त्रिभुज बनता है','Adding one more dot per row builds a triangle']],
 a:['त्रिकोणीय संख्याएँ 1, 3, 6, 10, 15 …','Triangular numbers 1, 3, 6, 10, 15 …'],
 f:FIG(150,90,[...tri(50,12,4,20),['T',75,88,'1+2+3+4 = 10','m']]),
 w:['योग लिखते समय पिछला योग दोबारा न लिखें; बस अगली संख्या जोड़ें: 6 + 4 = 10।','Just add the next number to the previous total: 6 + 4 = 10.']},
{n:'5',q:['लगातार त्रिकोणीय संख्याओं के जोड़े जोड़िए: 1+3, 3+6, 6+10, 10+15, … कौन-सा अनुक्रम मिलता है? क्यों?','Add up pairs of consecutive triangular numbers: 1+3, 3+6, 6+10, 10+15, … Which sequence do you get? Why?'],
 c:['दो लगातार त्रिकोणीय सीढ़ियाँ उल्टी करके मिलाएँ तो वर्ग बनता है।','Two consecutive triangular staircases, one flipped, fit together into a square.'],
 s:[['1+3 = 4,  3+6 = 9,  6+10 = 16,  10+15 = 25','योग निकालें','Find the sums'],['4 = 2×2,  9 = 3×3,  16 = 4×4,  25 = 5×5','सब वर्ग संख्याएँ हैं','All are squares'],['6 + 10 = 4 × 4','चित्र: 4×4 वर्ग को तिरछा काटने पर एक ओर 10 और दूसरी ओर 6 बिंदु','Picture: cut a 4×4 square along a staircase; one side has 10 dots, the other 6']],
 a:['वर्ग संख्याएँ 4, 9, 16, 25 …','Square numbers 4, 9, 16, 25 …'],
 fs:FIG(150,140,[...sq(30,20,4,28),['O',[44,6,44,34,72,34,72,62,100,62,100,90,128,90],'r'],['T',140,14,'6','m'],['T',14,128,'10','m']]),
 w:['1+3 से शुरू करें; 1 के साथ अकेले 1 को न जोड़ें।','Start with 1+3; do not pair 1 with itself.']},
{n:'6',q:['2 की घातों को 1 से शुरू करके जोड़िए (1, 1+2, 1+2+4, …)। क्या मिलता है? अब हर योग में 1 जोड़िए। क्या मिलता है? क्यों?','Add up the powers of 2 starting with 1 (1, 1+2, 1+2+4, …). What do you get? Now add 1 to each number. What do you get? Why?'],
 c:['2 की घात दुगुनी होती है; पहले की सब घातों का योग अगली घात से ठीक 1 कम होता है।','Each power of 2 doubles; the sum of all earlier powers is exactly 1 less than the next power.'],
 s:[['1,  1+2 = 3,  1+2+4 = 7,  1+2+4+8 = 15,  31 …','योग निकालें','Find the sums'],['1+1 = 2,  3+1 = 4,  7+1 = 8,  15+1 = 16','हर योग में 1 जोड़ें','Add 1 to each sum'],['1 + 1 = 2,  2 + 2 = 4,  4 + 4 = 8 …','क्यों: 1 जोड़ने पर हर बार बराबर की जोड़ी बनकर दुगुनी होती जाती है','Why: adding 1 makes equal pairs that keep doubling']],
 a:['योग: 1, 3, 7, 15, 31 …; 1 जोड़ने पर 2, 4, 8, 16, 32 … (फिर से 2 की घातें)','Sums: 1, 3, 7, 15, 31 …; adding 1 gives 2, 4, 8, 16, 32 … (powers of 2 again)'],
 w:['3 + 1 = 4 के बाद 7 + 1 = 8 लिखें, 4 + 4 नहीं; प्रश्न योग में 1 जोड़ने को कहता है।','After 3 + 1 = 4 write 7 + 1 = 8; the question asks to add 1 to each sum.']},
{n:'7',q:['त्रिकोणीय संख्याओं को 6 से गुणा करके 1 जोड़िए। कौन-सा अनुक्रम मिलता है?','Multiply the triangular numbers by 6 and add 1. Which sequence do you get?'],
 c:['षट्भुज आकार को केंद्र के 1 बिंदु और 6 बराबर त्रिकोणीय भागों में बाँट सकते हैं।','A hexagon shape can be split into the centre dot plus 6 equal triangular parts.'],
 s:[['6 × 1 + 1 = 7,  6 × 3 + 1 = 19,  6 × 6 + 1 = 37,  6 × 10 + 1 = 61','गणना करें','Calculate'],['1 + 6 × T','बीच का 1 बिंदु + 6 त्रिकोणीय टुकड़े','Centre dot + 6 triangular pieces']],
 a:['षट्कोणीय संख्याएँ 7, 19, 37, 61 …','Hexagonal numbers 7, 19, 37, 61 …'],
 w:['पहले 6 से गुणा, फिर 1 जोड़ें: 6 × 3 + 1 = 19, 6 × 4 = 24 नहीं।','Multiply first, then add 1: 6 × 3 + 1 = 19.']},
{n:'8',q:['षट्कोणीय संख्याओं को जोड़िए: 1, 1+7, 1+7+19, 1+7+19+37, … कौन-सा अनुक्रम मिलता है?','Add up the hexagonal numbers: 1, 1+7, 1+7+19, 1+7+19+37, … Which sequence do you get?'],
 c:['घन को कोने से देखें तो हर नई परत एक षट्भुज जैसी दिखती है।','Looking at a cube from a corner, each new layer looks like a hexagon.'],
 s:[['1,  1+7 = 8,  8+19 = 27,  27+37 = 64,  64+61 = 125','योग निकालें','Find the sums'],['1 = 1×1×1,  8 = 2×2×2,  27 = 3×3×3,  64 = 4×4×4','सब घन संख्याएँ हैं','All are cubes']],
 a:['घन संख्याएँ 1, 8, 27, 64, 125 …','Cubes 1, 8, 27, 64, 125 …'],
 w:['षट्कोणीय संख्याएँ 1, 7, 19, 37 हैं, 1, 6, 12 नहीं।','The hexagonal numbers are 1, 7, 19, 37, not 1, 6, 12.']},
{n:'9',q:['तालिका 1 के अनुक्रमों में अपने खुद के कुछ पैटर्न/संबंध खोजिए।','Find your own patterns or relations among the sequences in Table 1.'],
 c:['संबंध = एक अनुक्रम पर जोड़/गुणा करने से दूसरा अनुक्रम मिलना।','A relation means one sequence turns into another by adding or multiplying.'],
 s:[['1+3 = 4,  1+3+5 = 9,  1+3+5+7 = 16','विषम संख्याओं को जोड़ने पर वर्ग','Adding odd numbers gives squares'],['1 = 1,  1+8 = 9 = 3×3,  1+8+27 = 36 = 6×6,  1+8+27+64 = 100 = 10×10','घनों का योग = त्रिकोणीय संख्या का वर्ग (1, 3, 6, 10)','Sum of cubes = square of a triangular number (1, 3, 6, 10)'],['2 × (1, 2, 3, 4) = 2, 4, 6, 8','गिनती संख्याओं को 2 से गुणा करने पर सम संख्याएँ','Doubling counting numbers gives even numbers'],['1+2 = 3,  2+3 = 5,  3+5 = 8','विरहांक संख्याओं में पिछले दो का योग अगला पद','In Virahanka numbers the sum of two terms is the next one']],
 a:['उदाहरण: विषम संख्याओं का योग = वर्ग; घनों का योग = त्रिकोणीय संख्या का वर्ग','Examples: sum of odd numbers = square; sum of cubes = square of a triangular number'],
 w:['हर संबंध को कम से कम 3 उदाहरणों से जाँचें।','Check every relation with at least 3 examples.']}
]);

SX('6-maths-1',T('1.5','पृष्ठ 11','Page 11'),[
{n:'1',q:['तालिका 3 के हर अनुक्रम (सम बहुभुज, पूर्ण ग्राफ़, खड़े वर्ग, खड़े त्रिभुज, कोख स्नोफ्लेक) का पैटर्न पहचानिए।','Can you recognise the pattern in each sequence in Table 3 (regular polygons, complete graphs, stacked squares, stacked triangles, Koch snowflake)?'],
 c:['आकृतियों के अनुक्रम में हर अगली आकृति एक नियम से बदलती है।','In a sequence of shapes, each next shape changes by a fixed rule.'],
 s:[['3, 4, 5, 6 …','सम बहुभुज: हर बार 1 भुजा बढ़ती है (त्रिभुज, वर्ग, पंचभुज …)','Regular polygons: one more side each time (triangle, square, pentagon …)'],['1, 3, 6, 10 …','पूर्ण ग्राफ़: हर बिंदु बाकी सब बिंदुओं से जुड़ता है; हर बार एक बिंदु बढ़ता है','Complete graphs: every point joins every other point; one more point each time'],['1×1, 2×2, 3×3 …','खड़े वर्ग: वर्ग की भुजा 1-1 छोटे वर्ग से बढ़ती है','Stacked squares: the side grows by one small square each time'],['1, 4, 9, 16 …','खड़े त्रिभुज: हर बार नीचे एक नई पंक्ति जुड़ती है','Stacked triangles: a new row is added at the bottom each time'],['× 4','कोख स्नोफ्लेक: हर रेखा के बीच के तिहाई हिस्से पर छोटा त्रिभुज उठता है; रेखाएँ 4 गुना','Koch snowflake: a small triangle is raised on the middle third of every segment; segments become 4 times']],
 a:['हर अनुक्रम एक निश्चित नियम से बढ़ता है (ऊपर देखें)','Each sequence grows by a fixed rule (see above)'],
 f:FIG(300,90,[['P',[20,75,60,75,40,40]],['P',[85,75,125,75,125,35,85,35]],['D',160,35],['D',200,35],['D',160,75],['D',200,75],['L',160,35,200,35],['L',200,35,200,75],['L',200,75,160,75],['L',160,75,160,35],['L',160,35,200,75],['L',200,35,160,75],['P',[230,80,290,80,260,28]],['L',245,54,275,54],['L',245,54,260,80],['L',275,54,260,80]]),
 w:['4 बिंदुओं का पूर्ण ग्राफ़ सिर्फ़ वर्ग नहीं है; उसमें दोनों विकर्ण भी हैं (कुल 6 रेखाएँ)।','The complete graph on 4 points is not just a square; it has both diagonals too (6 lines in all).']},
{n:'2',q:['तालिका 3 के हर अनुक्रम का अगला आकार बनाइए और नियम लिखिए।','Draw the next shape in each sequence of Table 3 and write the rule.'],
 c:['नियम पहचानकर उसे एक कदम आगे लागू करें।','Find the rule and apply it one more step.'],
 s:[['षट्भुज के बाद सप्तभुज (7 भुजाएँ), फिर अष्टभुज (8)।','After a hexagon comes a heptagon (7 sides), then an octagon (8).'],['6 बिंदुओं के बाद 7 बिंदु, हर बिंदु बाकी 6 से जुड़े: 21 रेखाएँ।','After 6 points take 7 points, each joined to the other 6: 21 lines.'],['4×4 के बाद 5×5 = 25 छोटे वर्ग।','After 4×4 comes 5×5 = 25 small squares.'],['4 पंक्तियों के बाद 5 पंक्तियाँ = 25 छोटे त्रिभुज।','After 4 rows comes 5 rows = 25 small triangles.'],['कोख स्नोफ्लेक का अगला चरण बनाना कठिन है क्योंकि रेखाएँ बहुत छोटी (पिछली का 1/3) हो जाती हैं।','The next Koch snowflake is hard to draw because each segment becomes very small (1/3 of before).']],
 a:['सप्तभुज, 7 बिंदु वाला पूर्ण ग्राफ़, 5×5 वर्ग, 5 पंक्तियों का त्रिभुज, अगला स्नोफ्लेक','Heptagon, complete graph on 7 points, 5×5 square, 5-row triangle, next snowflake'],
 w:['पूर्ण ग्राफ़ में कोई जोड़ी न छूटे; हर बिंदु से बाकी सभी बिंदुओं तक रेखा खींचें।','In a complete graph do not miss a pair; join every point to all the others.']}
]);

SX('6-maths-1',T('1.6','पृष्ठ 11–12','Pages 11–12'),[
{n:'1',q:['तालिका 3 के हर सम बहुभुज की भुजाएँ और कोने गिनिए। कौन-सा अनुक्रम मिलता है? क्यों?','Count the sides and corners of each regular polygon in Table 3. Which sequence do you get? Why?'],
 c:['बहुभुज में जितनी भुजाएँ, उतने ही कोने (हर दो भुजाएँ एक कोने पर मिलती हैं)।','A polygon has as many corners as sides (every two sides meet at a corner).'],
 s:[['3, 4, 5, 6, 7, 8, 9, 10','त्रिभुज से दशभुज तक भुजाएँ','Sides from triangle to decagon'],['3, 4, 5, 6, 7, 8, 9, 10','कोने भी उतने ही','Corners are the same']],
 a:['दोनों के लिए गिनती संख्याएँ 3, 4, 5, … (3 से शुरू)','Counting numbers 3, 4, 5, … for both (starting at 3)'],
 w:['बहुभुज कम से कम 3 भुजाओं से बनता है; 1 या 2 से शुरू न करें।','A polygon needs at least 3 sides; do not start from 1 or 2.']},
{n:'2',q:['हर पूर्ण ग्राफ़ में रेखाएँ गिनिए। कौन-सा अनुक्रम मिलता है? क्यों?','Count the number of lines in each complete graph. Which sequence do you get? Why?'],
 c:['नया बिंदु जोड़ने पर वह पुराने सभी बिंदुओं से जुड़ता है।','A new point is joined to every old point.'],
 s:[['2 → 1,  3 → 3,  4 → 6,  5 → 10,  6 → 15','बिंदु → रेखाएँ','Points → lines'],['1, 1+2, 1+2+3, 1+2+3+4 …','नया बिंदु पुराने सभी बिंदुओं से जुड़ता है, इसलिए हर बार 2, 3, 4, 5 रेखाएँ बढ़ती हैं','Each new point joins all the old ones, so 2, 3, 4, 5 new lines are added']],
 a:['त्रिकोणीय संख्याएँ 1, 3, 6, 10, 15 …','Triangular numbers 1, 3, 6, 10, 15 …'],
 f:FIG(140,135,[['D',70,10],['D',130,55],['D',107,110],['D',33,110],['D',10,55],['P',[70,10,130,55,107,110,33,110,10,55]],['L',70,10,107,110],['L',70,10,33,110],['L',130,55,33,110],['L',130,55,10,55],['L',107,110,10,55],['T',70,128,'5 बिंदु → 10 रेखाएँ','m']]),
 w:['एक ही रेखा को दोनों सिरों से दो बार न गिनें।','Do not count the same line twice from both ends.']},
{n:'3',q:['खड़े वर्गों के हर आकार में छोटे वर्ग कितने हैं? कौन-सा अनुक्रम? क्यों?','How many little squares are there in each shape of stacked squares? Which sequence? Why?'],
 c:['n पंक्ति × n स्तंभ = n × n छोटे वर्ग।','n rows × n columns = n × n little squares.'],
 s:[['1×1 = 1,  2×2 = 4,  3×3 = 9,  4×4 = 16','हर आकार पूरा वर्ग है','Each shape is a full square']],
 a:['वर्ग संख्याएँ 1, 4, 9, 16 …','Square numbers 1, 4, 9, 16 …'],
 w:['सिर्फ़ किनारे के वर्ग न गिनें; अंदर के भी गिनें।','Count the inside squares too, not just the edge ones.']},
{n:'4',q:['खड़े त्रिभुजों के हर आकार में छोटे त्रिभुज कितने हैं? कौन-सा अनुक्रम? क्यों? (संकेत: हर पंक्ति में गिनिए)','How many little triangles are there in each shape of stacked triangles? Which sequence? Why? (Hint: count row by row)'],
 c:['हर पंक्ति में सीधे और उल्टे दोनों छोटे त्रिभुज होते हैं: 1, 3, 5, 7 …','Each row has both upright and upside-down little triangles: 1, 3, 5, 7 …'],
 s:[['1,  1+3 = 4,  1+3+5 = 9,  1+3+5+7 = 16','पंक्तियों में 1, 3, 5, 7 छोटे त्रिभुज','Rows have 1, 3, 5, 7 little triangles'],['1 = 1×1,  4 = 2×2,  9 = 3×3,  16 = 4×4','विषम संख्याओं का योग = वर्ग','Sum of odd numbers = square']],
 a:['वर्ग संख्याएँ 1, 4, 9, 16 …','Square numbers 1, 4, 9, 16 …'],
 f:FIG(130,110,[['P',[5,105,125,105,65,5]],['L',35,55,95,55],['L',35,55,65,105],['L',95,55,65,105],['T',115,40,'4','m']]),
 w:['उल्टे (नीचे की ओर नोक वाले) त्रिभुज भी गिनें; सिर्फ़ सीधे गिनने से 1, 3, 6 आएगा जो गलत है।','Also count the upside-down triangles; counting only upright ones gives 1, 3, 6, which is wrong.']},
{n:'5',q:['कोख स्नोफ्लेक के हर आकार में कुल रेखाखंड गिनिए। कौन-सा अनुक्रम? (उत्तर 3, 12, 48, … है, यानी 4 की घातों का 3 गुना)','Count the total number of line segments in each shape of the Koch snowflake. Which sequence? (The answer is 3, 12, 48, …, that is 3 times the powers of 4)'],
 c:['हर रेखाखंड अगले चरण में 4 छोटे रेखाखंड बन जाता है।','Every segment becomes 4 smaller segments in the next step.'],
 s:[['3','पहला आकार: त्रिभुज, 3 रेखाखंड','First shape: a triangle, 3 segments'],['3 × 4 = 12','हर भुजा 4 टुकड़ों में','Each side becomes 4 pieces'],['12 × 4 = 48,  48 × 4 = 192','फिर से हर टुकड़ा ×4','Again every piece ×4'],['3 × 1, 3 × 4, 3 × 16, 3 × 64','यानी 3 × (4 की घातें)','That is 3 × (powers of 4)']],
 a:'3, 12, 48, 192, …',
 fs:FIG(200,80,[['O',[10,70,63,70,90,24,117,70,170,70]],['L',63,70,117,70,'d'],['T',40,62,'1','m'],['T',72,42,'2','m'],['T',109,42,'3','m'],['T',145,62,'4','m']]),
 w:['×4 करना है, +4 नहीं: 12 के बाद 48 आता है, 16 नहीं।','Multiply by 4, do not add 4: after 12 comes 48, not 16.']}
]);
})();
