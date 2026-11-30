// Class 8 Maths (Ganita Prakash Part 2) Ch 5 Tales by Dots and Lines (site chapter 12): "Figure it Out" solutions
(function(){
const MN=['माध्य (mean) = {सभी मानों का योग|मानों की संख्या}। माध्यिका (median) = मानों को क्रम में लगाने पर बीच वाला मान (सम संख्या हो तो बीच के दो का औसत)।','Mean = {sum of all values|number of values}. Median = the middle value after arranging in order (for an even count, the average of the middle two).'];
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});

SX('8-maths-12',T(1,'माध्य और माध्यिका','Mean and Median'),[
{n:'1',q:['माध्य ज्ञात कीजिए: (i) पहली 50 प्राकृत संख्याएँ (ii) पहली 50 विषम संख्याएँ (iii) 4 के पहले 50 गुणज। आप क्या देखते हैं?','Find the mean of: (i) the first 50 natural numbers (ii) the first 50 odd numbers (iii) the first 50 multiples of 4. What do you notice?'],
 c:MN,
 p:[P('(i)','1, 2, …, 50',['1 + 2 + … + 50 = {50 × 51|2} = 1275','{1275|50} = 25.5'],'25.5'),
  P('(ii)','1, 3, …, 99',[['पहली n विषम संख्याओं का योग = n²','Sum of first n odd numbers = n²'],'{2500|50} = 50'],'50'),
  P('(iii)','4, 8, …, 200',['4 × (1 + 2 + … + 50) = 4 × 1275 = 5100','{5100|50} = 102'],'102')],
 a:['25.5, 50, 102 — समान अंतर वाली सूची में माध्य = (पहला + अंतिम) ÷ 2; हर मान को 4 से गुणा करने पर माध्य भी 4 गुना।','25.5, 50, 102 — for equally spaced values, mean = (first + last) ÷ 2; multiplying every value by 4 multiplies the mean by 4.']},
{n:'2',q:['डॉट प्लॉट में मान 4, 7, 8, 8, 9, 9, 9, 9, 9, 11 हैं और एक डॉट छूट गया है। सभी 11 मानों का माध्य 9 है। छूटा मान?','A dot plot shows 4, 7, 8, 8, 9, 9, 9, 9, 9, 11 and one dot is missing. The mean of all 11 values is 9. Find the missing value.'],
 c:MN,
 f:FIG(300,70,[['L',10,50,290,50],...[4,5,6,7,8,9,10,11,12,13,14,15,16].map((v,i)=>['T',20+i*22,66,String(v),'m',12]),['D',20,42],['D',86,42],['D',108,42],['D',108,32],['D',130,42],['D',130,32],['D',130,22],['D',130,12],['D',130,2+0],['D',174,42],['T',250,20,'+ 1 dot = ?','m',13]]),
 s:[['कुल योग चाहिए = 11 × 9 = 99','Total needed = 11 × 9 = 99'],['दिए 10 मानों का योग = 4 + 7 + 16 + 45 + 11 = 83','Sum of the 10 values = 4 + 7 + 16 + 45 + 11 = 83'],'99 − 83 = 16'],
 a:'16'},
{n:'3',q:['कक्षा की औसत ऊँचाई 150.2 cm आई, पर सबने जूते पहने थे जिनसे ऊँचाई 1 cm बढ़ती है। (i) क्या फिर से नापना ज़रूरी है? (ii) सही औसत? (a) 174.2 (b) 126.2 (c) 150.2 (d) 149.2 (e) 151.2 (f) कोई नहीं (g) जानकारी कम','The class average height came to 150.2 cm, but everyone wore shoes adding 1 cm. (i) Must we re-measure? (ii) Correct average? (a) 174.2 (b) 126.2 (c) 150.2 (d) 149.2 (e) 151.2 (f) none (g) not enough information'],
 c:MN,s:[['हर मान 1 cm अधिक ⇒ योग n cm अधिक ⇒ माध्य ठीक 1 cm अधिक','Every value 1 cm more ⇒ sum n cm more ⇒ mean exactly 1 cm more'],'150.2 − 1 = 149.2'],
 a:['(i) नहीं, बस 1 घटाएँ  (ii) (d) 149.2 cm','(i) No, just subtract 1  (ii) (d) 149.2 cm']},
{n:'5',q:['8, 10, 19, 23, 26, 34, 40, 41, 41, 48, 51, 55, 70, 84, 91, 92 की माध्यिका? (i) एक मान जोड़ें (ii) दो मान जोड़ें (iii) एक मान हटाएँ — ताकि माध्यिका वही रहे।','Median of 8, 10, 19, 23, 26, 34, 40, 41, 41, 48, 51, 55, 70, 84, 91, 92? Keep the median the same by (i) adding one value (ii) adding two values (iii) removing one value.'],
 c:MN,
 s:[['16 मान ⇒ 8वें और 9वें का औसत = {41 + 41|2} = 41','16 values ⇒ average of 8th and 9th = {41 + 41|2} = 41'],
  ['(i) 41 जोड़ें ⇒ 17 मान, 9वाँ = 41','(i) Add 41 ⇒ 17 values, 9th = 41'],
  ['(ii) एक छोटा और एक बड़ा, जैसे 20 और 60 ⇒ 9वाँ, 10वाँ = 41, 41','(ii) One small and one large, e.g. 20 and 60 ⇒ 9th, 10th = 41, 41'],
  ['(iii) 8 हटाएँ ⇒ 15 मान, 8वाँ = 41','(iii) Remove 8 ⇒ 15 values, 8th = 41']],
 a:['माध्यिका 41;  (i) 41 जोड़ें (ii) 20 और 60 जोड़ें (iii) 8 हटाएँ (और उत्तर भी संभव)','Median 41;  (i) add 41 (ii) add 20 and 60 (iii) remove 8 (other answers possible)']},
{n:'6',q:['हमेशा, कभी-कभी या कभी नहीं: (i) माध्यिका से छोटा मान हटाने पर माध्यिका घटती है। (ii) माध्य से छोटा मान जोड़ने पर माध्य घटता है। (iii) कोई भी 4 मान जोड़ने पर माध्यिका बढ़ती है। (iv) माध्यिका से छोटे 4 मान जोड़ने पर माध्यिका बढ़ती है।','Always, sometimes or never: (i) removing a value below the median lowers the median. (ii) adding a value below the mean lowers the mean. (iii) adding any 4 values raises the median. (iv) adding 4 values below the median raises the median.'],
 c:MN,
 p:[P('(i)',['छोटा मान हटाना','Remove a small value'],[['2, 4, 6 → 4, 6: माध्यिका 4 → 5 (बढ़ी)','2, 4, 6 → 4, 6: median 4 → 5 (rises)']],['कभी नहीं (माध्यिका बढ़ती है या वही रहती है)','Never (it rises or stays the same)']),
  P('(ii)',['छोटा मान जोड़ना','Add a small value'],[['6, 10 (माध्य 8) + 5 ⇒ {21|3} = 7','6, 10 (mean 8) + 5 ⇒ {21|3} = 7']],['हमेशा','Always']),
  P('(iii)',['कोई 4 मान','Any 4 values'],['1, 2, 3 + 0, 1, 3, 4 ⇒ 2;   1, 2, 3 + 4, 5, 6, 7 ⇒ 4'],['कभी-कभी','Sometimes']),
  P('(iv)',['4 छोटे मान','4 small values'],['1, 5, 9 + 1, 2, 3, 4 ⇒ 3'],['कभी नहीं (माध्यिका घटती है)','Never (it falls)'])],
 a:['(i) कभी नहीं (ii) हमेशा (iii) कभी-कभी (iv) कभी नहीं','(i) Never (ii) Always (iii) Sometimes (iv) Never']},
{n:'8',q:['15 मानों का माध्य 134 है। उनका योग?','The mean of 15 values is 134. Find their sum.'],c:MN,s:['134 × 15 = 2010'],a:'2010'},
{n:'9',q:['12, 47, 8, 73, 18, 35, 39, 8, 29, 25, p की माध्यिका 29 है। p क्या हो सकता है? (i) 10 (ii) 25 (iii) 40 (iv) 100 (v) 29 (vi) 47 (vii) 30','The median of 12, 47, 8, 73, 18, 35, 39, 8, 29, 25, p is 29. What can p be? (i) 10 (ii) 25 (iii) 40 (iv) 100 (v) 29 (vi) 47 (vii) 30'],
 c:MN,s:[['p के बिना क्रम: 8, 8, 12, 18, 25, 29, 35, 39, 47, 73','Without p in order: 8, 8, 12, 18, 25, 29, 35, 39, 47, 73'],['11 मान ⇒ माध्यिका = 6वाँ मान','11 values ⇒ median = 6th value'],['p ≥ 29 हो तो 6वाँ = 29 ✓;  p < 29 हो तो 6वाँ 25 या p (< 29) ✗','If p ≥ 29, 6th = 29 ✓;  if p < 29, 6th is 25 or p (< 29) ✗']],
 a:['p ≥ 29: (iii) 40, (iv) 100, (v) 29, (vi) 47, (vii) 30','p ≥ 29: (iii) 40, (iv) 100, (v) 29, (vi) 47, (vii) 30']},
{n:'10',q:['42 विद्यार्थियों ने सप्ताह में कितनी बार साइकिल चलाई: 0 बार 3, 1 बार 1, 2 बार 4, 3 बार 7, 4 बार 7, 5 बार 5, 6 बार 4, 7 बार 6, 8 बार 3, 9 बार 0, 10 बार 2। (i) माध्य (ii) माध्यिका (iii) अगले सप्ताह हर कोई 1 बार अधिक चलाए तो?','42 students\' cycle rides in a week: 0 times 3, 1 time 1, 2 times 4, 3 times 7, 4 times 7, 5 times 5, 6 times 4, 7 times 6, 8 times 3, 9 times 0, 10 times 2. (i) Mean (ii) Median (iii) If next week everyone rides once more?'],
 c:MN,
 s:['0 + 1 + 8 + 21 + 28 + 25 + 24 + 42 + 24 + 0 + 20 = 193',['माध्य = {193|42} ≈ 4.60','Mean = {193|42} ≈ 4.60'],
  [['संचयी गिनती: 3, 4, 8, 15, 22, … ⇒ 21वाँ और 22वाँ = 4','Running count: 3, 4, 8, 15, 22, … ⇒ 21st and 22nd = 4'],'माध्यिका','Median'],
  [['हर मान +1 ⇒ माध्य {235|42} ≈ 5.60, माध्यिका 5','Each value +1 ⇒ mean {235|42} ≈ 5.60, median 5'],'सब 1 बढ़े','All up by 1']],
 a:['(i) ≈ 4.60 (ii) 4 (iii) माध्य ≈ 5.60, माध्यिका 5','(i) ≈ 4.60 (ii) 4 (iii) mean ≈ 5.60, median 5']},
{n:'11',q:['62 विद्यार्थियों के डार्ट स्कोर: 1 → 1, 4 → 1, 5 → 4, 6 → 9, 7 → 12, 8 → 15, 9 → 10, 10 → 10। न्यूनतम, अधिकतम, माध्य, माध्यिका?','Dart scores of 62 students: 1 → 1, 4 → 1, 5 → 4, 6 → 9, 7 → 12, 8 → 15, 9 → 10, 10 → 10. Minimum, maximum, mean, median?'],
 c:MN,s:['1 + 4 + 20 + 54 + 84 + 120 + 90 + 100 = 473',['माध्य = {473|62} ≈ 7.63','Mean = {473|62} ≈ 7.63'],['संचयी: 1, 2, 6, 15, 27, 42 ⇒ 31वाँ, 32वाँ = 8','Running count: 1, 2, 6, 15, 27, 42 ⇒ 31st, 32nd = 8']],
 a:['न्यूनतम 1, अधिकतम 10, माध्य ≈ 7.63, माध्यिका 8','Min 1, max 10, mean ≈ 7.63, median 8']}
]);

SX('8-maths-12',T(2,'रेखा ग्राफ़','Line Graphs'),[
{n:'1',q:['तालिका से दिन-वार दुकान पर आए और खरीदने वाले ग्राहकों का रेखा ग्राफ़ बनाइए।','Draw a line graph of customers visiting and purchasing, day by day, from the table.'],
 c:['रेखा ग्राफ़: क्षैतिज अक्ष पर समय (दिन), खड़े अक्ष पर संख्या; बिंदुओं को सीधी रेखाओं से जोड़ें। दो रेखाओं के लिए अलग निशान/रंग लें।','Line graph: time (days) on the horizontal axis, numbers on the vertical axis; join the points with straight lines. Use different marks for the two lines.'],
 s:[['पैमाना चुनें: 1 खाना = 5 ग्राहक।','Choose a scale: 1 division = 5 customers.'],['हर दिन के लिए दोनों संख्याओं के बिंदु लगाएँ और जोड़ें।','Plot both numbers for each day and join them.']],
 a:['पैमाना 1 खाना = 5 ग्राहक; दो रेखाएँ (आए / खरीदा)','Scale 1 division = 5 customers; two lines (visited / purchased)']},
{n:'3',q:['भारत में मासिक जन्मों के ग्राफ़ से: (i) सामान्य रुझान (ii) जुलाई 2017 में जन्म (iii) ग्राफ़ कितनी अवधि का है (iv) जनवरी 2018, 2019, 2020 (v) 2019 में कुल जन्म','From the graph of monthly births in India: (i) general trend (ii) births in July 2017 (iii) period covered (iv) January 2018, 2019, 2020 (v) total births in 2019'],
 c:['ग्राफ़ पढ़ना: बिंदु से खड़े अक्ष तक सीधी रेखा खींचकर मान पढ़ें।','Reading a graph: go straight across from the point to the vertical axis.'],
 s:[['(i) हर महीने 14 से 20 लाख; अगस्त-अक्टूबर में सबसे अधिक','(i) 1.4 to 2 million each month; highest in August-October'],['(ii) ≈ 18 लाख','(ii) ≈ 1.8 million'],['(iii) अप्रैल 2017 से मार्च 2020 = 3 वर्ष','(iii) April 2017 to March 2020 = 3 years'],['(iv) 17 लाख, 18 लाख, 18 लाख','(iv) 1.7, 1.8, 1.8 million'],
  '1.8 + 1.6 + 1.8 + 1.5 + 1.6 + 1.6 + 1.8 + 2.0 + 2.0 + 2.0 + 1.9 + 1.9 = 21.5'],
 a:['(v) ≈ 2.15 करोड़ (21.5 million) — ग्राफ़ से पढ़े मान अनुमानित हैं','(v) ≈ 21.5 million — values read from a graph are approximate']}
]);

SX('8-maths-12',T(3,'अध्याय के अंत में','End of Chapter'),[
{n:'1',q:['3 × 3 जाल में 9 अलग-अलग संख्याएँ भरिए कि हर पंक्ति, स्तंभ और विकर्ण का माध्य 10 हो।','Fill a 3 × 3 grid with 9 different numbers so that every row, column and diagonal has mean 10.'],
 c:MN,
 fs:FIG(160,160,[['G',20,20,3,3,40],['P',[20,20,140,20,140,140,20,140]],...[[13,6,11],[8,10,12],[9,14,7]].flatMap((r,i)=>r.map((v,j)=>['T',40+j*40,46+i*40,String(v),'m',16]))]),
 s:[['माध्य 10 ⇒ हर पंक्ति का योग 30','Mean 10 ⇒ every line sums to 30'],['बीच में 10 (माध्य) रखें; आमने-सामने के जोड़े 10 से बराबर दूर: (13, 7), (6, 14), (11, 9), (8, 12)','Put 10 in the centre; opposite pairs equally far from 10: (13, 7), (6, 14), (11, 9), (8, 12)'],
  '13 + 6 + 11 = 30,  8 + 10 + 12 = 30,  9 + 14 + 7 = 30','13 + 8 + 9 = 30,  6 + 10 + 14 = 30,  11 + 12 + 7 = 30,  13 + 10 + 7 = 30,  11 + 10 + 9 = 30'],
 a:['ऊपर का जाल (पहले और अंतिम स्तंभ बदलने पर भी सही रहता है)','The grid above (swapping the first and last columns also works)']},
{n:'2',q:['दो-दो उदाहरण दीजिए: (i) 3 संख्याएँ, माध्य 8 (ii) 4 संख्याएँ, माध्यिका 15.5 (iii) 5 संख्याएँ, माध्य 13.6 (iv) 6 संख्याएँ, माध्य = माध्यिका (v) 6 संख्याएँ, माध्य > माध्यिका','Give two examples each: (i) 3 numbers with mean 8 (ii) 4 numbers with median 15.5 (iii) 5 numbers with mean 13.6 (iv) 6 numbers with mean = median (v) 6 numbers with mean > median'],
 c:MN,
 p:[P('(i)',['योग 24','Sum 24'],['6 + 8 + 10 = 24,  4 + 8 + 12 = 24'],'6, 8, 10;   4, 8, 12'),P('(ii)',['बीच के दो का औसत 15.5','Middle two average 15.5'],['{15 + 16|2} = 15.5,  {14 + 17|2} = 15.5'],'12, 15, 16, 20;   10, 14, 17, 25'),
  P('(iii)',['योग 68','Sum 68'],['10 + 12 + 14 + 15 + 17 = 68,  8 + 11 + 13 + 16 + 20 = 68'],'10, 12, 14, 15, 17;   8, 11, 13, 16, 20'),P('(iv)',['समान दूरी','Equally spaced'],[['1 से 6: माध्य 3.5, माध्यिका 3.5','1 to 6: mean 3.5, median 3.5']],'1, 2, 3, 4, 5, 6;   2, 4, 6, 8, 10, 12'),
  P('(v)',['एक बहुत बड़ा मान','One very large value'],[['1, 2, 3, 4, 5, 15: माध्य 5 > माध्यिका 3.5','1, 2, 3, 4, 5, 15: mean 5 > median 3.5']],'1, 2, 3, 4, 5, 15;   2, 3, 4, 5, 6, 16')],
 a:['ऊपर दिए उदाहरण (और भी कई संभव)','Examples above (many others possible)']},
{n:'3',q:['5, 21, 14, ___, ___, ___ की माध्यिका 13 हो, ऐसे मान भरिए।','Fill the blanks so that 5, 21, 14, ___, ___, ___ has median 13.'],
 c:MN,s:[['6 मान ⇒ 3रे और 4थे का औसत 13','6 values ⇒ average of 3rd and 4th is 13'],['उदाहरण: 1, 12, 22 ⇒ क्रम 1, 5, 12, 14, 21, 22','Example: 1, 12, 22 ⇒ order 1, 5, 12, 14, 21, 22'],'{12 + 14|2} = 13'],
 a:['जैसे 1, 12, 22 (अनगिनत उत्तर संभव)','E.g. 1, 12, 22 (infinitely many answers)']},
{n:'4',q:['3, 11, ___, ___, 15, 6 का माध्य 6.5 हो, ऐसे मान भरिए।','Fill the blanks so that 3, 11, ___, ___, 15, 6 has mean 6.5.'],
 c:MN,s:[['कुल योग = 6 × 6.5 = 39','Total = 6 × 6.5 = 39'],['दिए मानों का योग = 35 ⇒ खाली मानों का योग = 4','Given sum = 35 ⇒ blanks add to 4']],a:['(1, 3), (2, 2), (3, 1) (या 0 और 4)','(1, 3), (2, 2), (3, 1) (or 0 and 4)']},
{n:'5',q:['सत्य या असत्य: (i) दो सम संख्याओं का औसत सम होता है। (ii) 5 के दो गुणजों का औसत 5 का गुणज है। (iii) 5 के पाँच गुणजों का औसत 5 का गुणज है।','True or false: (i) the average of two even numbers is even (ii) the average of two multiples of 5 is a multiple of 5 (iii) the average of five multiples of 5 is a multiple of 5'],
 c:MN,p:[P('(i)','2, 4',['{2 + 4|2} = 3'],['असत्य','False']),P('(ii)','5, 10',['{5 + 10|2} = 7.5'],['असत्य','False']),P('(iii)','5, 10, 15, 20, 30',['{80|5} = 16'],['असत्य','False'])],
 a:['तीनों असत्य (एक उल्टा उदाहरण काफ़ी है)','All three false (one counter-example is enough)']},
{n:'7',q:['25 डॉट वाले प्लॉट में: 14 पर 2, 15 पर 2, 16 पर 3, 17 पर 5, 18 पर 4, 19 पर 4, 20 पर 3, 21 पर 1, 23 पर 1। क्या माध्य 17 है?','A 25-dot plot: 14 → 2, 15 → 2, 16 → 3, 17 → 5, 18 → 4, 19 → 4, 20 → 3, 21 → 1, 23 → 1. Is the mean 17?'],
 c:MN,s:['28 + 30 + 48 + 85 + 72 + 76 + 60 + 21 + 23 = 443','{443|25} = 17.72'],a:['नहीं, माध्य 17.72 है।','No, the mean is 17.72.']},
{n:'8',q:['समूह का माध्य भार 65.3 kg, माध्यिका 67 kg। एक व्यक्ति 2 kg घटाता है और दो व्यक्ति 1-1 kg बढ़ाते हैं। माध्य और माध्यिका?','A group\'s mean weight is 65.3 kg, median 67 kg. One person loses 2 kg and two gain 1 kg each. Mean and median now?'],
 c:MN,s:[['कुल बदलाव = −2 + 1 + 1 = 0 ⇒ योग वही ⇒ माध्य वही','Total change = −2 + 1 + 1 = 0 ⇒ same sum ⇒ same mean'],['माध्यिका इस पर निर्भर है कि किसका भार बदला — बीच वाला बदला तो बदल सकती है।','The median depends on whose weight changed — it may change if the middle person changed.']],
 a:['माध्य 65.3 kg ही रहेगा; माध्यिका बदल सकती है।','Mean stays 65.3 kg; the median may change.']}
]);
})();
