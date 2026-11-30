// Class 8 Maths (Ganita Prakash Part 2) Ch 3 Proportional Reasoning-2 (site chapter 10): "Figure it Out" solutions
(function(){
const SH=['अनुपात a : b : c में बाँटना: कुल भाग = a + b + c; 1 भाग = कुल ÷ कुल भाग; हर हिस्सा = उसके भाग × 1 भाग।','Sharing in a : b : c: total parts = a + b + c; 1 part = total ÷ total parts; each share = its parts × 1 part.'];
const PIE=['पाई चार्ट: पूरा वृत्त = 360°। किसी हिस्से का कोण = {हिस्सा|कुल} × 360°।','Pie chart: full circle = 360°. Angle of a part = {part|total} × 360°.'];
const INV=['व्युत्क्रम अनुपात: एक राशि बढ़े तो दूसरी उसी अनुपात में घटे; x × y = स्थिर। प्रत्यक्ष अनुपात: x ÷ y = स्थिर।','Inverse proportion: when one grows the other shrinks in the same ratio; x × y = constant. Direct proportion: x ÷ y = constant.'];
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});

SX('8-maths-10',T(1,'कई भागों में बाँटना','Sharing in Many Parts'),[
{n:'1',q:['150 मिनट के सत्र को 3 : 4 : 3 : 5 में बाँटिए।','Divide a 150-minute session in the ratio 3 : 4 : 3 : 5.'],
 c:SH,s:[['कुल भाग = 3 + 4 + 3 + 5 = 15','Total parts = 3 + 4 + 3 + 5 = 15'],['1 भाग = 150 ÷ 15 = 10 मिनट','1 part = 150 ÷ 15 = 10 min'],'3 × 10 = 30,  4 × 10 = 40,  3 × 10 = 30,  5 × 10 = 50'],
 a:['30, 40, 30, 50 मिनट','30, 40, 30, 50 minutes']},
{n:'2',q:['ओड़िया : हिंदी : अंग्रेज़ी किताबें = 3 : 2 : 1। ओड़िया किताबें 288 हैं। बाकी कितनी?','Odia : Hindi : English books = 3 : 2 : 1. There are 288 Odia books. How many of the others?'],
 c:SH,s:[['3 भाग = 288 ⇒ 1 भाग = 96','3 parts = 288 ⇒ 1 part = 96'],['हिंदी = 2 × 96 = 192,  अंग्रेज़ी = 96','Hindi = 2 × 96 = 192,  English = 96']],
 a:['हिंदी 192, अंग्रेज़ी 96','Hindi 192, English 96']},
{n:'3',q:['100 सिक्के ₹10 : ₹5 : ₹2 : ₹1 = 4 : 3 : 2 : 1 के अनुपात में हैं। हर प्रकार के कितने सिक्के और कुल राशि?','100 coins of ₹10 : ₹5 : ₹2 : ₹1 are in the ratio 4 : 3 : 2 : 1. How many of each, and the total value?'],
 c:SH,s:[['कुल भाग = 10 ⇒ 1 भाग = 10 सिक्के','Total parts = 10 ⇒ 1 part = 10 coins'],['सिक्के: 40, 30, 20, 10','Coins: 40, 30, 20, 10'],'40 × 10 + 30 × 5 + 20 × 2 + 10 × 1 = 400 + 150 + 40 + 10 = 600'],
 a:['₹10 के 40, ₹5 के 30, ₹2 के 20, ₹1 के 10; कुल ₹600','40 of ₹10, 30 of ₹5, 20 of ₹2, 10 of ₹1; total ₹600']},
{n:'4',q:['भुजाएँ 3 : 4 : 5 के अनुपात में हों तो क्या सभी ऐसे त्रिभुज सर्वांगसम होंगे? एक ऐसा त्रिभुज बनाइए।','If sides are in the ratio 3 : 4 : 5, are all such triangles congruent? Construct one.'],
 c:['सर्वांगसम = बिल्कुल एक जैसे नाप। एक ही अनुपात वाले त्रिभुज समरूप होते हैं, पर आकार अलग हो सकता है।','Congruent = exactly the same size. Triangles with the same ratio are similar but can differ in size.'],
 s:[['3, 4, 5 और 6, 8, 10 दोनों का अनुपात 3 : 4 : 5 है, पर आकार अलग।','3, 4, 5 and 6, 8, 10 both have ratio 3 : 4 : 5 but different sizes.'],['रचना: AB = 4 cm; A से 3 cm और B से 5 cm के चाप; मिलन बिंदु C।','Construction: AB = 4 cm; arcs of 3 cm from A and 5 cm from B; they meet at C.']],
 a:['नहीं, ज़रूरी नहीं; वे समरूप हैं, सर्वांगसम नहीं।','No, not necessarily; they are similar, not congruent.']},
{n:'5',q:['क्या 1 : 3 : 5 भुजाओं वाला त्रिभुज बन सकता है?','Can a triangle have sides in the ratio 1 : 3 : 5?'],
 c:['त्रिभुज असमिका: किन्हीं दो भुजाओं का योग तीसरी से बड़ा होना चाहिए।','Triangle inequality: the sum of any two sides must exceed the third.'],
 s:['k + 3k = 4k < 5k'],a:['नहीं, क्योंकि 1 + 3 < 5।','No, because 1 + 3 < 5.']}
]);

SX('8-maths-10',T(2,'पाई चार्ट','Pie Charts'),[
{n:'1',fs:FIG(200,170,[['W',100,85,75,0,90,0.15,'90°'],['W',100,85,75,90,210,0.35,'120°'],['W',100,85,75,210,360,0.05,'150°']]),
 q:['360 लोगों में पसंदीदा ऋतु: गर्मी 90, वर्षा 120, सर्दी 150। पाई चार्ट के कोण?','Favourite season of 360 people: summer 90, rainy 120, winter 150. Angles for a pie chart?'],
 c:PIE,s:[['कुल 360 ⇒ 1 व्यक्ति = 1°','Total 360 ⇒ 1 person = 1°']],a:['गर्मी 90°, वर्षा 120°, सर्दी 150°','Summer 90°, rainy 120°, winter 150°']},
{n:'2',fs:FIG(200,170,[['W',100,85,75,0,180,0.08,'180°'],['W',100,85,75,180,270,0.3,'90°'],['W',100,85,75,270,324,0.5,'54°'],['W',100,85,75,324,360,0.18,'36°']]),
 q:['टीवी कार्यक्रम: मनोरंजन 50%, खेल 25%, समाचार 15%, जानकारी 10%। कोण?','TV viewing: entertainment 50%, sports 25%, news 15%, information 10%. Angles?'],
 c:PIE,s:['50% × 360 = 180','25% × 360 = 90','15% × 360 = 54','10% × 360 = 36'],a:'180°,  90°,  54°,  36°'},
{n:'3',fs:FIG(220,190,[['W',110,95,85,0,72,0.1,'72°'],['W',110,95,85,72,108,0.35,'36°'],['W',110,95,85,108,126,0.6,'18°'],['W',110,95,85,126,162,0.2,'36°'],['W',110,95,85,162,216,0.45,'54°'],['W',110,95,85,216,306,0.05,'90°'],['W',110,95,85,306,360,0.28,'54°']]),
 q:['40 विद्यार्थियों का पसंदीदा विषय: भाषा 8, कला 4, व्यावसायिक 2, सामाजिक विज्ञान 4, शारीरिक शिक्षा 6, गणित 10, विज्ञान 6। पाई चार्ट के कोण?','Favourite subject of 40 students: Language 8, Arts 4, Vocational 2, Social Science 4, Physical Education 6, Maths 10, Science 6. Pie chart angles?'],
 c:PIE,s:[['1 विद्यार्थी = 360 ÷ 40 = 9°','1 student = 360 ÷ 40 = 9°'],'8 × 9 = 72,  4 × 9 = 36,  2 × 9 = 18,  4 × 9 = 36,  6 × 9 = 54,  10 × 9 = 90,  6 × 9 = 54',['जाँच: 72 + 36 + 18 + 36 + 54 + 90 + 54 = 360 ✓','Check: 72 + 36 + 18 + 36 + 54 + 90 + 54 = 360 ✓']],
 a:['भाषा 72°, कला 36°, व्यावसायिक 18°, सामाजिक विज्ञान 36°, शारीरिक शिक्षा 54°, गणित 90°, विज्ञान 54°','Language 72°, Arts 36°, Vocational 18°, Social Science 36°, PE 54°, Maths 90°, Science 54°']}
]);

SX('8-maths-10',T(3,'व्युत्क्रम अनुपात','Inverse Proportion'),[
{n:'1',q:['पुस्तक की तीन तालिकाओं में से कौन-सी x और y को व्युत्क्रम अनुपात में दिखाती हैं?','Which of the three tables in the book show x and y in inverse proportion?'],
 c:INV,s:[['हर जोड़ी का x × y निकालें।','Find x × y for each pair.'],['(i) सभी गुणनफल 800 ✓','(i) all products 800 ✓'],['(ii) 800, 800, 312.5, 128 — बराबर नहीं ✗','(ii) 800, 800, 312.5, 128 — not equal ✗'],['(iii) सभी गुणनफल 450 ✓','(iii) all products 450 ✓']],
 a:['(i) और (iii)','(i) and (iii)']},
{n:'2',q:['x और y व्युत्क्रम अनुपात में हैं; x = 16 पर y = 9। तालिका भरिए: x = 12, y = ?;  y = 48, x = ?;  x = 36, y = ?','x and y are inversely proportional; x = 16 gives y = 9. Fill: x = 12, y = ?;  y = 48, x = ?;  x = 36, y = ?'],
 c:INV,s:['x × y = 16 × 9 = 144','144 ÷ 12 = 12','144 ÷ 48 = 3','144 ÷ 36 = 4'],a:'y = 12,  x = 3,  y = 4'}
]);

SX('8-maths-10',T(4,'अध्याय के अंत में','End of Chapter'),[
{n:'1',q:['कौन-से व्युत्क्रम अनुपात में हैं? (i) नलों की संख्या और टंकी भरने का समय (ii) पेंटरों की संख्या और दिन (iii) दूरी और पेट्रोल (iv) चाल और समय (v) कपड़े की लंबाई और मूल्य (vi) पन्ने और पढ़ने का समय','Which are inversely proportional? (i) taps and time to fill (ii) painters and days (iii) distance and petrol (iv) speed and time (v) cloth length and price (vi) pages and reading time'],
 c:INV,s:[['अधिक नल ⇒ कम समय; अधिक पेंटर ⇒ कम दिन; अधिक चाल ⇒ कम समय','More taps ⇒ less time; more painters ⇒ fewer days; more speed ⇒ less time'],['दूरी-पेट्रोल, कपड़ा-मूल्य, पन्ने-समय: दोनों साथ बढ़ते हैं (प्रत्यक्ष)','Distance-petrol, cloth-price, pages-time: both grow together (direct)']],
 a:['व्युत्क्रम: (i), (ii), (iv);  प्रत्यक्ष: (iii), (v), (vi)','Inverse: (i), (ii), (iv);  direct: (iii), (v), (vi)']},
{n:'2',q:['24 पेंसिलें ₹120 की। 20 पेंसिलें?','24 pencils cost ₹120. Cost of 20?'],c:INV,s:[['1 पेंसिल = 120 ÷ 24 = ₹5','1 pencil = 120 ÷ 24 = ₹5'],'20 × 5 = 100'],a:'₹100'},
{n:'3',q:['टंकी का पानी 20 परिवारों के लिए 6 दिन चलता है। 30 परिवारों के लिए? क्या मान रहे हैं?','A tank lasts 20 families 6 days. How long for 30 families? What are you assuming?'],
 c:INV,s:['20 × 6 = 120','120 ÷ 30 = 4'],a:['4 दिन (मान्यता: हर परिवार बराबर पानी ले, नया पानी न आए, रिसाव न हो)','4 days (assuming equal use, no inflow, no leakage)'],
 w:['परिवार बढ़े तो दिन घटेंगे; 9 दिन (प्रत्यक्ष मानकर) गलत है।','More families ⇒ fewer days; 9 days (treating as direct) is wrong.']},
{n:'4',q:['पाई चार्ट (पूरा वृत्त = 24 घंटे) से जानवरों के सोने के घंटे पढ़िए।','Read the animals\' sleep hours from the pie charts (whole circle = 24 h).'],
 c:['पूरा वृत्त = 24 घंटे ⇒ 15° = 1 घंटा; आधा वृत्त = 12 घंटे।','Whole circle = 24 h ⇒ 15° = 1 hour; half circle = 12 h.'],
 s:[['जिराफ़ 2.5, हाथी 3.5, मनुष्य 8, कुत्ता 10.5 घंटे','Giraffe 2.5, elephant 3.5, human 8, dog 10.5 h'],['बिल्ली 13, गिलहरी 15, साँप 18, चमगादड़ 20 घंटे','Cat 13, squirrel 15, snake 18, bat 20 h']],
 a:['ऊपर के अनुसार (चित्र से मिलाएँ)','As above (match with the figure)']},
{n:'5',f:FIG(200,170,[['W',100,85,75,0,120,0.1,'120°'],['W',100,85,75,120,210,0.3,'90°'],['W',100,85,75,210,270,0.5,'60°'],['W',100,85,75,270,330,0.2,'60°'],['W',100,85,75,330,360,0.6,'?']]),
 q:['विद्यार्थियों के स्कूल आने के साधनों का पाई चार्ट (बस 120°, एक साधन 90°, साइकिल 60°, दोपहिया 60°, कार बाकी)। (i) सबसे आम साधन? (ii) कार का भाग? (iii) 18 कार से आएँ तो कुल? (iv) कौन-से दो बराबर?','Pie chart of how students come to school (bus 120°, one mode 90°, cycle 60°, two-wheeler 60°, car the rest). (i) Most common? (ii) Car\'s share? (iii) If 18 come by car, total? (iv) Which two are equal?'],
 c:PIE,
 p:[P('(i)',['सबसे बड़ा कोण','Largest angle'],['120°'],['बस','Bus']),
  P('(ii)',['कार','Car'],['360 − (120 + 90 + 60 + 60) = 30°','{30|360} = {1|12}'],'{1|12}'),
  P('(iii)','18',['{1|12} → 18 ⇒ 18 × 12 = 216'],['216 विद्यार्थी','216 students']),
  P('(iv)',['बराबर कोण','Equal angles'],['60° = 60°'],['साइकिल और दोपहिया','Cycle and two-wheeler'])],
 a:['बस;  {1|12};  216;  साइकिल = दोपहिया (चित्र के लेबल से मिलाएँ)','Bus;  {1|12};  216;  cycle = two-wheeler (match the labels in the figure)']},
{n:'6',q:['3 मज़दूर काम 4 दिन में करते हैं। एक और मज़दूर आए तो?','3 workers finish a job in 4 days. With one more worker?'],
 c:INV,s:['3 × 4 = 12','12 ÷ 4 = 3'],a:['3 दिन (मान्यता: सब बराबर गति से, शुरू से साथ काम करें)','3 days (assuming equal rates, all start together)']},
{n:'7',q:['2 टंकियाँ 6 घंटे में भरती हैं। 5 टंकियाँ?','2 tanks fill in 6 hours. How long for 5 tanks?'],
 c:['यह प्रत्यक्ष अनुपात है: अधिक टंकियाँ ⇒ अधिक समय।','This is direct proportion: more tanks ⇒ more time.'],s:[['1 टंकी = 3 घंटे','1 tank = 3 hours'],'5 × 3 = 15'],a:['15 घंटे','15 hours']},
{n:'8',q:['25 पंक्तियों में 12-12 कुर्सियाँ हैं। हर पंक्ति में 20 हों तो कितनी पंक्तियाँ?','25 rows of 12 chairs. With 20 per row, how many rows?'],c:INV,s:['25 × 12 = 300','300 ÷ 20 = 15'],a:['15 पंक्तियाँ','15 rows']},
{n:'9',q:['स्कूल में 45 मिनट के 8 पीरियड होते हैं। 9 पीरियड करने हों तो हर पीरियड कितना?','A school has 8 periods of 45 min. For 9 periods, how long is each?'],c:INV,s:['8 × 45 = 360','360 ÷ 9 = 40'],a:['40 मिनट','40 minutes']},
{n:'10',q:['छोटा पंप टंकी 3 घंटे में, बड़ा 2 घंटे में भरता है। दोनों साथ?','A small pump fills a tank in 3 h, a large one in 2 h. Together?'],
 c:['1 घंटे का काम जोड़ें: {1|3} + {1|2}।','Add the work done in 1 hour: {1|3} + {1|2}.'],s:['{1|3} + {1|2} = {5|6}',['पूरा काम = {6|5} घंटे','Whole job = {6|5} hours'],['{6|5} घंटे = 1 घंटा 12 मिनट','{6|5} h = 1 h 12 min']],
 a:['1 घंटा 12 मिनट','1 hour 12 minutes'],w:['(3 + 2) ÷ 2 = 2.5 घंटे (औसत) गलत है; साथ में समय दोनों से कम होगा।','(3 + 2) ÷ 2 = 2.5 h (average) is wrong; together it must be less than both.']},
{n:'11',q:['42 मशीनें काम 63 दिन में करती हैं। 54 दिन में करने के लिए कितनी मशीनें?','42 machines take 63 days. How many machines to finish in 54 days?'],c:INV,s:['42 × 63 = 2646','2646 ÷ 54 = 49'],a:['49 मशीनें','49 machines']},
{n:'12',q:['कार 60 km/h से 2 घंटे लेती है। 80 km/h से कितना समय?','A car at 60 km/h takes 2 hours. Time at 80 km/h?'],c:INV,s:[['दूरी = 60 × 2 = 120 km','Distance = 60 × 2 = 120 km'],'120 ÷ 80 = 1.5'],a:['1.5 घंटे = 1 घंटा 30 मिनट','1.5 h = 1 h 30 min']}
]);
})();
