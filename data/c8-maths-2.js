// Class 8 Maths (NCERT Ganita Prakash Part II): site chapters 8-14.
(function(){const L=(k,n,e,y,t,q)=>{CH[k]={notes:n,ex:e,key:y,terms:t,quiz:q}};
const Y=(a,b)=>[a,b];
const S=(...p)=>[p,p];
const M=(...p)=>[p.map(x=>x[0]),p.map(x=>x[1])];

L('8-maths-8',[
 Y('प्रतिशत "छिपा हुआ भिन्न" है: % का मतलब "प्रति सौ"। 25% = 25/100 = 1/4 = 0.25। भिन्न को प्रतिशत बनाने के लिए 100 से गुणा करो: 3/5 = 3/5 × 100% = 60%।','Percentage is a "fraction in disguise": % means "per hundred". 25% = 25/100 = 1/4 = 0.25. To change a fraction to a percent, multiply by 100: 3/5 = 3/5 × 100% = 60%.'),
 Y('किसी संख्या का प्रतिशत: 500 का 12% = 12/100 × 500 = 60। याद रखें: 50% = आधा, 25% = चौथाई, 10% = दसवाँ भाग, 1% = सौवाँ भाग।','Percent of a number: 12% of 500 = 12/100 × 500 = 60. Remember: 50% = half, 25% = quarter, 10% = one-tenth, 1% = one-hundredth.'),
 Y('प्रतिशत वृद्धि/कमी = (बदलाव ÷ मूल मान) × 100। मूल मान हमेशा पुराना मान होता है।','Percentage increase/decrease = (change ÷ original value) × 100. The original value is always the old value.'),
 Y('लाभ = विक्रय मूल्य − क्रय मूल्य; हानि = क्रय मूल्य − विक्रय मूल्य। लाभ% = लाभ/क्रय मूल्य × 100। छूट अंकित मूल्य पर दी जाती है: विक्रय मूल्य = अंकित मूल्य − छूट।','Profit = selling price − cost price; loss = cost price − selling price. Profit% = profit/cost price × 100. Discount is given on the marked price: selling price = marked price − discount.'),
 Y('साधारण ब्याज = (मूलधन × दर × समय) ÷ 100। मिश्रधन = मूलधन + ब्याज। बैंक में पैसे रखने और कर्ज़ लेने में यही हिसाब लगता है।','Simple interest = (principal × rate × time) ÷ 100. Amount = principal + interest. This is used when saving money in a bank or taking a loan.')
],[
 Y('उदाहरण: एक कक्षा के 40 बच्चों में 30 पास हुए। पास प्रतिशत = 30/40 × 100 = 75%।','Example: 30 out of 40 students passed. Pass percentage = 30/40 × 100 = 75%.'),
 Y('उदाहरण: साइकिल का दाम ₹ 4000 से ₹ 5000 हुआ। वृद्धि = 1000; वृद्धि% = 1000/4000 × 100 = 25%।','Example: a bicycle\'s price rose from ₹4000 to ₹5000. Increase = 1000; increase% = 1000/4000 × 100 = 25%.'),
 Y('उदाहरण: अंकित मूल्य ₹ 800 पर 15% छूट। छूट = 120; विक्रय मूल्य = ₹ 680।','Example: 15% discount on a marked price of ₹800. Discount = 120; selling price = ₹680.'),
 Y('उदाहरण: ₹ 2000 पर 5% वार्षिक दर से 3 साल का ब्याज = 2000 × 5 × 3 ÷ 100 = ₹ 300; मिश्रधन ₹ 2300।','Example: interest on ₹2000 at 5% per year for 3 years = 2000 × 5 × 3 ÷ 100 = ₹300; amount ₹2300.')
],
 Y('% = /100। x का p% = p/100 × x। बदलाव% = बदलाव/मूल × 100। लाभ% क्रय मूल्य पर; छूट अंकित मूल्य पर। SI = P×R×T/100।','% = /100. p% of x = p/100 × x. Change% = change/original × 100. Profit% on CP; discount on MP. SI = P×R×T/100.'),
 [Y('प्रतिशत: प्रति सौ।','Percent: per hundred.'),Y('क्रय मूल्य: जिस दाम पर खरीदा।','Cost price: price at which bought.'),Y('विक्रय मूल्य: जिस दाम पर बेचा।','Selling price: price at which sold.'),Y('अंकित मूल्य: सामान पर लिखा दाम।','Marked price: price written on the item.'),Y('छूट: अंकित मूल्य में दी गई कमी।','Discount: reduction on the marked price.'),Y('साधारण ब्याज: मूलधन पर हर साल समान ब्याज।','Simple interest: equal interest each year on the principal.')],
 [Q(Y('3/4 = ?%','3/4 = ?%'),S('75%','34%','25%','70%'),0,Y('3/4 × 100।','3/4 × 100.')),
  Q(Y('600 का 15% =','15% of 600 ='),S('90','150','60','40'),0,Y('15 × 6।','15 × 6.')),
  Q(Y('0.4 = ?%','0.4 = ?%'),S('40%','4%','0.4%','400%'),0,Y('× 100।','× 100.')),
  Q(Y('₹ 200 से ₹ 250, वृद्धि%','₹200 to ₹250, increase%'),S('25%','50%','20%','30%'),0,Y('50/200 × 100।','50/200 × 100.')),
  Q(Y('क्रय ₹ 500, विक्रय ₹ 600, लाभ%','CP ₹500, SP ₹600, profit%'),S('20%','100%','16.7%','10%'),0,Y('100/500 × 100।','100/500 × 100.')),
  Q(Y('अंकित ₹ 1000, 10% छूट, विक्रय मूल्य:','MP ₹1000, 10% discount, SP:'),S('₹900','₹990','₹1100','₹100'),0,Y('1000 − 100।','1000 − 100.')),
  Q(Y('₹ 1000 पर 10% दर, 2 साल का साधारण ब्याज:','SI on ₹1000 at 10% for 2 years:'),S('₹200','₹100','₹1200','₹20'),0,Y('1000×10×2/100।','1000×10×2/100.')),
  Q(Y('50% =','50% ='),M(['आधा','half'],['चौथाई','quarter'],['दोगुना','double'],['दसवाँ','tenth']),0,Y('1/2।','1/2.')),
  Q(Y('80 में से 60 अंक = ?%','60 out of 80 marks = ?%'),S('75%','60%','80%','70%'),0,Y('60/80 × 100।','60/80 × 100.')),
  Q(Y('लाभ% किस पर निकालते हैं?','Profit% is calculated on:'),M(['क्रय मूल्य','cost price'],['विक्रय मूल्य','selling price'],['अंकित मूल्य','marked price'],['छूट','discount']),0,Y('क्रय मूल्य पर।','On CP.')),
  Q(Y('₹ 400 से ₹ 300, कमी%','₹400 to ₹300, decrease%'),S('25%','33%','100%','30%'),0,Y('100/400 × 100।','100/400 × 100.'))]);

L('8-maths-9',[
 Y('समकोण त्रिभुज में 90° कोण के सामने वाली सबसे लंबी भुजा कर्ण कहलाती है। बौधायन-पाइथागोरस प्रमेय: (कर्ण)² = (आधार)² + (लंब)², यानी c² = a² + b²।','In a right triangle the longest side, opposite the 90° angle, is the hypotenuse. Baudhayana-Pythagoras theorem: (hypotenuse)² = (base)² + (height)², i.e. c² = a² + b².'),
 Y('भारत के बौधायन ने लगभग 800 ई.पू. "शुल्ब सूत्र" में यज्ञ-वेदी बनाने के लिए यह नियम बताया: आयत के विकर्ण पर बना वर्ग दोनों भुजाओं पर बने वर्गों के योग के बराबर होता है। बाद में यूनान के पाइथागोरस के नाम से भी यह प्रसिद्ध हुआ।','India\'s Baudhayana stated this rule around 800 BCE in the "Sulba Sutra" for building fire altars: the square on the diagonal of a rectangle equals the sum of the squares on its two sides. It later also became famous by the name of Pythagoras of Greece.'),
 Y('पाइथागोरस त्रिक: तीन पूर्ण संख्याएँ जो a² + b² = c² मानें: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25)। किसी त्रिक को किसी संख्या से गुणा करो तो नया त्रिक: (6, 8, 10)।','Pythagorean triples: three whole numbers satisfying a² + b² = c²: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25). Multiplying a triple by a number gives a new one: (6, 8, 10).'),
 Y('उल्टा नियम: अगर किसी त्रिभुज में c² = a² + b² हो, तो वह समकोण त्रिभुज है। मिस्त्री 3-4-5 की रस्सी से दीवार का कोना सीधा (90°) जाँचते हैं।','Converse: if c² = a² + b² in a triangle, it is a right triangle. Masons check a 90° wall corner with a 3-4-5 rope.'),
 Y('उपयोग: सीढ़ी की लंबाई, आयत का विकर्ण, दो जगहों के बीच की सीधी दूरी निकालना।','Uses: finding the length of a ladder, the diagonal of a rectangle, the straight distance between two places.')
],[
 Y('उदाहरण: आधार 6 cm, लंब 8 cm। कर्ण² = 36 + 64 = 100, कर्ण = 10 cm।','Example: base 6 cm, height 8 cm. Hypotenuse² = 36 + 64 = 100, hypotenuse = 10 cm.'),
 Y('उदाहरण: 13 m की सीढ़ी दीवार से टिकी है, नीचे का सिरा दीवार से 5 m दूर। ऊँचाई² = 169 − 25 = 144, ऊँचाई = 12 m।','Example: a 13 m ladder leans on a wall with its foot 5 m from the wall. Height² = 169 − 25 = 144, height = 12 m.'),
 Y('उदाहरण: क्या 9, 12, 15 समकोण त्रिभुज की भुजाएँ हैं? 81 + 144 = 225 = 15² ✓, हाँ।','Example: are 9, 12, 15 sides of a right triangle? 81 + 144 = 225 = 15² ✓, yes.')
],
 Y('c² = a² + b² (c = कर्ण, 90° के सामने)। बौधायन, शुल्ब सूत्र। त्रिक: 3-4-5, 5-12-13, 8-15-17, 7-24-25। उल्टा नियम से समकोण की जाँच।','c² = a² + b² (c = hypotenuse, opposite 90°). Baudhayana, Sulba Sutra. Triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25. Converse checks a right angle.'),
 [Y('कर्ण: समकोण त्रिभुज की सबसे लंबी भुजा।','Hypotenuse: the longest side of a right triangle.'),Y('समकोण त्रिभुज: एक कोण 90° वाला त्रिभुज।','Right triangle: a triangle with one 90° angle.'),Y('पाइथागोरस त्रिक: a² + b² = c² मानने वाली तीन पूर्ण संख्याएँ।','Pythagorean triple: three whole numbers with a² + b² = c².'),Y('शुल्ब सूत्र: वेदी-निर्माण की ज्यामिति वाले प्राचीन भारतीय ग्रंथ।','Sulba Sutras: ancient Indian texts on altar geometry.'),Y('विलोम: प्रमेय का उल्टा कथन।','Converse: the reverse statement of a theorem.')],
 [Q(Y('3, 4 भुजाओं वाले समकोण त्रिभुज का कर्ण:','Hypotenuse with legs 3, 4:'),S('5','7','6','12'),0,Y('9 + 16 = 25।','9 + 16 = 25.')),
  Q(Y('कर्ण 10, एक भुजा 6; दूसरी:','Hypotenuse 10, one leg 6; other:'),S('8','4','16','7'),0,Y('100 − 36 = 64।','100 − 36 = 64.')),
  Q(Y('पाइथागोरस त्रिक है:','A Pythagorean triple:'),S('5, 12, 13','4, 5, 6','2, 3, 4','6, 7, 8'),0,Y('25 + 144 = 169।','25 + 144 = 169.')),
  Q(Y('शुल्ब सूत्र में यह नियम किसने दिया?','Who gave this rule in the Sulba Sutra?'),M(['बौधायन','Baudhayana'],['आर्यभट','Aryabhata'],['भास्कर','Bhaskara'],['रामानुजन','Ramanujan']),0,Y('बौधायन।','Baudhayana.')),
  Q(Y('कर्ण किस कोण के सामने होता है?','Hypotenuse is opposite which angle?'),S('90°','60°','45°','30°'),0,Y('समकोण।','Right angle.')),
  Q(Y('आयत 5 × 12 का विकर्ण:','Diagonal of a 5 × 12 rectangle:'),S('13','17','7','60'),0,Y('25 + 144 = 169।','25 + 144 = 169.')),
  Q(Y('क्या 7, 8, 9 समकोण त्रिभुज?','Is 7, 8, 9 a right triangle?'),M(['नहीं','no'],['हाँ','yes'],['कभी-कभी','sometimes'],['कहा नहीं जा सकता','cannot say']),0,Y('49 + 64 = 113 ≠ 81।','49 + 64 = 113 ≠ 81.')),
  Q(Y('(3, 4, 5) × 3 =','(3, 4, 5) × 3 ='),S('(9, 12, 15)','(6, 7, 8)','(3, 12, 15)','(9, 16, 25)'),0,Y('हर संख्या × 3।','Each × 3.')),
  Q(Y('13 m सीढ़ी, नीचे 5 m दूर; ऊँचाई:','13 m ladder, foot 5 m away; height:'),S('12 m','8 m','18 m','10 m'),0,Y('169 − 25 = 144।','169 − 25 = 144.')),
  Q(Y('8, 15, ? त्रिक पूरा करें:','Complete triple 8, 15, ?:'),S('17','16','23','20'),0,Y('64 + 225 = 289।','64 + 225 = 289.')),
  Q(Y('भुजा 1 वाले वर्ग का विकर्ण:','Diagonal of a square of side 1:'),S('√2','2','1','√3'),0,Y('1 + 1 = 2।','1 + 1 = 2.'))]);

L('8-maths-10',[
 Y('व्युत्क्रम (उल्टा) अनुपात: एक राशि बढ़े तो दूसरी उसी अनुपात में घटे। इनका गुणनफल स्थिर रहता है: x × y = k। जैसे ज़्यादा मज़दूर = कम दिन।','Inverse proportion: when one quantity increases, the other decreases in the same ratio. Their product stays constant: x × y = k. E.g. more workers = fewer days.'),
 Y('प्रत्यक्ष अनुपात में भाग स्थिर: y/x = k (ज़्यादा पेट्रोल = ज़्यादा दूरी)। पहचानो: एक बढ़ने पर दूसरा बढ़ता है या घटता है?','In direct proportion the quotient is constant: y/x = k (more petrol = more distance). Decide: when one goes up, does the other go up or down?'),
 Y('तीन राशियों का अनुपात: a : b : c। दो अनुपात जोड़ना: a : b = 2 : 3 और b : c = 4 : 5 हो तो b बराबर करो: 8 : 12 और 12 : 15 → a : b : c = 8 : 12 : 15।','Ratio of three quantities: a : b : c. Combining two ratios: if a : b = 2 : 3 and b : c = 4 : 5, make b equal: 8 : 12 and 12 : 15 → a : b : c = 8 : 12 : 15.'),
 Y('चाल, दूरी, समय: दूरी = चाल × समय। दूरी तय हो तो चाल और समय व्युत्क्रम अनुपात में।','Speed, distance, time: distance = speed × time. For a fixed distance, speed and time are in inverse proportion.'),
 Y('दर (rate) एक तरह का अनुपात है: किमी प्रति घंटा, रुपये प्रति किलो। तुलना के लिए दर एक इकाई पर लाओ (कौन-सा पैक सस्ता है?)।','A rate is a kind of ratio: km per hour, rupees per kg. To compare, bring rates to one unit (which pack is cheaper?).')
],[
 Y('उदाहरण: 6 मज़दूर एक दीवार 10 दिन में बनाते हैं। 15 मज़दूर कितने दिन में? 6 × 10 = 60 मज़दूर-दिन; 60 ÷ 15 = 4 दिन।','Example: 6 workers build a wall in 10 days. How many days for 15 workers? 6 × 10 = 60 worker-days; 60 ÷ 15 = 4 days.'),
 Y('उदाहरण: पटना से 120 km। 40 km/h से 3 घंटे; 60 km/h से 2 घंटे। चाल 1.5 गुना, समय 1.5 गुना कम।','Example: 120 km from Patna. At 40 km/h it takes 3 hours; at 60 km/h, 2 hours. Speed ×1.5, time ÷1.5.'),
 Y('उदाहरण: 500 g बिस्कुट ₹ 60, 200 g ₹ 30। प्रति 100 g: ₹ 12 बनाम ₹ 15, इसलिए 500 g वाला सस्ता।','Example: 500 g biscuits ₹60, 200 g ₹30. Per 100 g: ₹12 vs ₹15, so the 500 g pack is cheaper.')
],
 Y('प्रत्यक्ष: y/x स्थिर; व्युत्क्रम: x × y स्थिर। तीन अनुपात जोड़ने के लिए बीच वाला बराबर करो। दूरी = चाल × समय। दर को एक इकाई पर लाकर तुलना।','Direct: y/x constant; inverse: x × y constant. To combine ratios, equalise the middle term. Distance = speed × time. Compare rates per unit.'),
 [Y('व्युत्क्रम अनुपात: एक बढ़े तो दूसरा उसी अनुपात में घटे।','Inverse proportion: one increases as the other decreases in the same ratio.'),Y('स्थिरांक: जो मान नहीं बदलता।','Constant: a value that does not change.'),Y('दर: एक इकाई के हिसाब से तुलना।','Rate: a comparison per one unit.'),Y('चाल: इकाई समय में तय की गई दूरी।','Speed: distance covered in unit time.'),Y('मज़दूर-दिन: मज़दूरों की संख्या × दिन, कुल काम का माप।','Worker-days: workers × days, a measure of total work.')],
 [Q(Y('व्युत्क्रम अनुपात का उदाहरण:','Example of inverse proportion:'),M(['मज़दूर और दिन','workers and days'],['सामान और दाम','items and cost'],['पेट्रोल और दूरी','petrol and distance'],['समय और मज़दूरी','time and wages']),0,Y('ज़्यादा मज़दूर, कम दिन।','More workers, fewer days.')),
  Q(Y('8 मज़दूर 12 दिन; 16 मज़दूर:','8 workers 12 days; 16 workers:'),S('6 दिन / days','24 दिन / days','12 दिन / days','8 दिन / days'),0,Y('96 ÷ 16।','96 ÷ 16.')),
  Q(Y('व्युत्क्रम में क्या स्थिर रहता है?','In inverse proportion what is constant?'),M(['x × y','x × y'],['x + y','x + y'],['x/y','x/y'],['x − y','x − y']),0,Y('गुणनफल।','The product.')),
  Q(Y('a : b = 1 : 2, b : c = 3 : 4; a : b : c =','a : b = 1 : 2, b : c = 3 : 4; a : b : c ='),S('3 : 6 : 8','1 : 2 : 4','1 : 3 : 4','3 : 2 : 4'),0,Y('b = 6 बनाओ।','Make b = 6.')),
  Q(Y('180 km, 60 km/h; समय:','180 km at 60 km/h; time:'),S('3 घंटे / h','2 घंटे / h','4 घंटे / h','120 घंटे / h'),0,Y('180 ÷ 60।','180 ÷ 60.')),
  Q(Y('चाल दोगुनी, उतनी दूरी का समय:','Speed doubled, time for same distance:'),M(['आधा','half'],['दोगुना','double'],['वही','same'],['चार गुना','four times']),0,Y('व्युत्क्रम।','Inverse.')),
  Q(Y('1 kg ₹ 40 या 250 g ₹ 12, सस्ता:','1 kg ₹40 or 250 g ₹12, cheaper:'),M(['1 kg वाला','1 kg pack'],['250 g वाला','250 g pack'],['बराबर','same'],['कहा नहीं जा सकता','cannot say']),0,Y('250 g ₹ 10 बनाम ₹ 12।','₹10 vs ₹12 per 250 g.')),
  Q(Y('5 नल टंकी 6 घंटे में भरते हैं; 3 नल:','5 taps fill a tank in 6 h; 3 taps:'),S('10 घंटे / h','4 घंटे / h','8 घंटे / h','18 घंटे / h'),0,Y('30 ÷ 3।','30 ÷ 3.')),
  Q(Y('प्रत्यक्ष अनुपात में:','In direct proportion:'),M(['दोनों साथ बढ़ते हैं','both increase together'],['एक घटता है','one decreases'],['गुणनफल स्थिर','product constant'],['कुछ नहीं बदलता','nothing changes']),0,Y('y/x स्थिर।','y/x constant.')),
  Q(Y('दूरी =','Distance ='),M(['चाल × समय','speed × time'],['चाल ÷ समय','speed ÷ time'],['समय ÷ चाल','time ÷ speed'],['चाल + समय','speed + time']),0,Y('सूत्र।','Formula.')),
  Q(Y('4 बच्चों में मिठाई 15-15; 6 बच्चों में:','Sweets: 15 each for 4 children; for 6:'),S('10','20','9','12'),0,Y('60 ÷ 6।','60 ÷ 6.'))]);

L('8-maths-11',[
 Y('ठोस आकृतियाँ (3D): घन, घनाभ, बेलन, शंकु, गोला, पिरामिड, प्रिज़्म। इनके फलक (सपाट सतह), किनारे (दो फलक जहाँ मिलें) और शीर्ष (कोने) होते हैं।','Solid shapes (3D): cube, cuboid, cylinder, cone, sphere, pyramid, prism. They have faces (flat surfaces), edges (where two faces meet) and vertices (corners).'),
 Y('ऑयलर का सूत्र (बहुफलकों के लिए): फलक + शीर्ष − किनारे = 2, यानी F + V − E = 2। घन: 6 + 8 − 12 = 2।','Euler\'s formula (for polyhedra): faces + vertices − edges = 2, i.e. F + V − E = 2. Cube: 6 + 8 − 12 = 2.'),
 Y('जाल (net): ठोस को खोलकर समतल पर फैलाने से बनी आकृति। घन के जाल में 6 वर्ग होते हैं; हर 6 वर्गों वाली आकृति घन का जाल नहीं होती।','Net: the flat shape made by unfolding a solid. A cube\'s net has 6 squares; not every arrangement of 6 squares is a cube net.'),
 Y('दृश्य: एक ठोस को सामने, बगल और ऊपर से देखने पर अलग आकृतियाँ दिखती हैं। बेलन ऊपर से वृत्त, सामने से आयत दिखता है।','Views: a solid looks different from the front, side and top. A cylinder looks like a circle from the top and a rectangle from the front.'),
 Y('सममिति और पैटर्न: रेखीय सममिति (दर्पण रेखा) और घूर्णन सममिति (घुमाने पर वही दिखे)। वर्ग में 4 सममिति रेखाएँ और घूर्णन सममिति का क्रम 4। रंगोली, टाइल, मधुबनी कला में ऐसे पैटर्न दिखते हैं।','Symmetry and patterns: line symmetry (mirror line) and rotational symmetry (looks the same after turning). A square has 4 lines of symmetry and rotational symmetry of order 4. Such patterns appear in rangoli, tiles and Madhubani art.')
],[
 Y('उदाहरण: त्रिकोणीय पिरामिड (चतुष्फलक): F = 4, V = 4, E = 6 → 4 + 4 − 6 = 2 ✓।','Example: triangular pyramid (tetrahedron): F = 4, V = 4, E = 6 → 4 + 4 − 6 = 2 ✓.'),
 Y('उदाहरण: एक बहुफलक के 12 किनारे और 6 शीर्ष हैं। फलक = 2 + 12 − 6 = 8।','Example: a polyhedron has 12 edges and 6 vertices. Faces = 2 + 12 − 6 = 8.'),
 Y('उदाहरण: माचिस की डिब्बी (घनाभ) को खोलो: 6 आयत मिलते हैं, आमने-सामने वाले बराबर।','Example: open a matchbox (cuboid): you get 6 rectangles, opposite ones equal.')
],
 Y('फलक, किनारे, शीर्ष; F + V − E = 2; घन 6-8-12; जाल; सामने/बगल/ऊपर का दृश्य; रेखीय और घूर्णन सममिति।','Faces, edges, vertices; F + V − E = 2; cube 6-8-12; nets; front/side/top views; line and rotational symmetry.'),
 [Y('फलक: ठोस की सपाट सतह।','Face: a flat surface of a solid.'),Y('किनारा: दो फलकों के मिलने की रेखा।','Edge: line where two faces meet.'),Y('शीर्ष: कोना जहाँ किनारे मिलें।','Vertex: corner where edges meet.'),Y('जाल: ठोस को खोलने पर बनी समतल आकृति।','Net: flat shape of an unfolded solid.'),Y('बहुफलक: सपाट बहुभुज फलकों वाला ठोस।','Polyhedron: a solid with flat polygon faces.'),Y('घूर्णन सममिति: घुमाने पर वैसा ही दिखना।','Rotational symmetry: looking the same after a turn.')],
 [Q(Y('घन के किनारे:','Edges of a cube:'),S('12','8','6','10'),0,Y('12।','12.')),
  Q(Y('घन के शीर्ष:','Vertices of a cube:'),S('8','6','12','4'),0,Y('8।','8.')),
  Q(Y('ऑयलर सूत्र:','Euler\'s formula:'),M(['F + V − E = 2','F + V − E = 2'],['F + E − V = 2','F + E − V = 2'],['F + V + E = 2','F + V + E = 2'],['F − V = E','F − V = E']),0,Y('बहुफलकों के लिए।','For polyhedra.')),
  Q(Y('F = 5, V = 6, E = ?','F = 5, V = 6, E = ?'),S('9','11','8','7'),0,Y('5 + 6 − 2।','5 + 6 − 2.')),
  Q(Y('बेलन ऊपर से कैसा दिखता है?','A cylinder from the top looks like:'),M(['वृत्त','circle'],['आयत','rectangle'],['त्रिभुज','triangle'],['वर्ग','square']),0,Y('वृत्त।','Circle.')),
  Q(Y('घन के जाल में कितने वर्ग?','Squares in a cube net:'),S('6','4','8','12'),0,Y('6 फलक।','6 faces.')),
  Q(Y('वर्ग की सममिति रेखाएँ:','Lines of symmetry of a square:'),S('4','2','1','8'),0,Y('2 विकर्ण + 2 मध्य रेखाएँ।','2 diagonals + 2 midlines.')),
  Q(Y('बहुफलक नहीं है:','Not a polyhedron:'),M(['गोला','sphere'],['घन','cube'],['पिरामिड','pyramid'],['प्रिज़्म','prism']),0,Y('गोले में सपाट फलक नहीं।','Sphere has no flat faces.')),
  Q(Y('चतुष्फलक के फलक:','Faces of a tetrahedron:'),S('4','3','6','5'),0,Y('4 त्रिभुज।','4 triangles.')),
  Q(Y('समबाहु त्रिभुज की घूर्णन सममिति का क्रम:','Order of rotational symmetry of an equilateral triangle:'),S('3','1','2','6'),0,Y('120° पर।','Every 120°.')),
  Q(Y('घनाभ के फलक:','Faces of a cuboid:'),S('6','4','8','12'),0,Y('6 आयत।','6 rectangles.'))]);

L('8-maths-12',[
 Y('आँकड़ों को चित्र से दिखाने के तरीके: बिंदु आलेख (dot plot), दंड आलेख, रेखा आलेख। बिंदुओं और रेखाओं से "कहानी" साफ़ दिखती है।','Ways to show data as pictures: dot plot, bar graph, line graph. Dots and lines make the "story" clear.'),
 Y('रेखा आलेख: समय के साथ बदलाव दिखाता है (जैसे हर घंटे का तापमान)। क्षैतिज अक्ष (x) पर समय, ऊर्ध्वाधर अक्ष (y) पर मान। बिंदुओं को रेखाखंडों से जोड़ते हैं।','Line graph: shows change over time (e.g. temperature each hour). Time on the horizontal (x) axis, values on the vertical (y) axis. Points are joined by line segments.'),
 Y('निर्देशांक: किसी बिंदु की जगह (x, y) से बताते हैं; पहले x (दाएँ), फिर y (ऊपर)। मूल बिंदु (0, 0)। (3, 5) और (5, 3) अलग बिंदु हैं।','Coordinates: a point\'s place is given by (x, y); x first (right), then y (up). Origin (0, 0). (3, 5) and (5, 3) are different points.'),
 Y('रैखिक आलेख: जब एक राशि दूसरी के प्रत्यक्ष अनुपात में हो (जैसे दूरी = 40 × समय), बिंदु एक सीधी रेखा में आते हैं।','Linear graph: when one quantity is in direct proportion to another (e.g. distance = 40 × time), the points lie on a straight line.'),
 Y('आलेख पढ़ना: सबसे ऊँचा/नीचा बिंदु, कब बढ़ा, कब घटा, रेखा कितनी तीखी (तेज़ बदलाव)। पैमाना ध्यान से पढ़ें; गलत पैमाना धोखा दे सकता है।','Reading graphs: highest/lowest point, when it rose or fell, how steep the line is (fast change). Read the scale carefully; a misleading scale can trick you.')
],[
 Y('उदाहरण: एक दिन का तापमान: 6 बजे 20°C, 9 बजे 25°C, 12 बजे 32°C, 3 बजे 34°C, 6 बजे 28°C। रेखा आलेख में 3 बजे सबसे ऊँचा बिंदु।','Example: one day\'s temperature: 6 am 20°C, 9 am 25°C, 12 noon 32°C, 3 pm 34°C, 6 pm 28°C. In the line graph, 3 pm is the highest point.'),
 Y('उदाहरण: बस 40 km/h से चलती है। (1, 40), (2, 80), (3, 120) बिंदु एक सीधी रेखा पर हैं, जो (0, 0) से शुरू होती है।','Example: a bus moves at 40 km/h. Points (1, 40), (2, 80), (3, 120) lie on a straight line starting from (0, 0).'),
 Y('उदाहरण: बिंदु (4, 0) x-अक्ष पर है और (0, 4) y-अक्ष पर।','Example: point (4, 0) lies on the x-axis and (0, 4) on the y-axis.')
],
 Y('बिंदु आलेख, दंड आलेख, रेखा आलेख। (x, y): पहले x। मूल बिंदु (0, 0)। प्रत्यक्ष अनुपात = सीधी रेखा। पैमाना ध्यान से पढ़ें।','Dot plot, bar graph, line graph. (x, y): x first. Origin (0, 0). Direct proportion = straight line. Read the scale carefully.'),
 [Y('अक्ष: आलेख की संदर्भ रेखा (x क्षैतिज, y ऊर्ध्वाधर)।','Axis: reference line of a graph (x horizontal, y vertical).'),Y('निर्देशांक: बिंदु की स्थिति बताने वाला (x, y) जोड़ा।','Coordinates: the (x, y) pair giving a point\'s position.'),Y('मूल बिंदु: (0, 0), जहाँ दोनों अक्ष मिलते हैं।','Origin: (0, 0), where the axes meet.'),Y('रेखा आलेख: समय के साथ बदलाव दिखाने वाला आलेख।','Line graph: graph showing change over time.'),Y('पैमाना: आलेख पर एक खाने का मान।','Scale: value of one division on a graph.')],
 [Q(Y('समय के साथ बदलाव दिखाने के लिए सबसे अच्छा:','Best for change over time:'),M(['रेखा आलेख','line graph'],['पाई चार्ट','pie chart'],['तालिका ही','only table'],['नक्शा','map']),0,Y('रेखा आलेख।','Line graph.')),
  Q(Y('(3, 7) में x =','In (3, 7), x ='),S('3','7','10','4'),0,Y('पहला।','First.')),
  Q(Y('मूल बिंदु:','The origin:'),S('(0, 0)','(1, 1)','(0, 1)','(1, 0)'),0,Y('(0, 0)।','(0, 0).')),
  Q(Y('(0, 5) कहाँ है?','Where is (0, 5)?'),M(['y-अक्ष पर','on y-axis'],['x-अक्ष पर','on x-axis'],['मूल बिंदु पर','at origin'],['कहीं नहीं','nowhere']),0,Y('x = 0।','x = 0.')),
  Q(Y('(6, 0) कहाँ है?','Where is (6, 0)?'),M(['x-अक्ष पर','on x-axis'],['y-अक्ष पर','on y-axis'],['मूल बिंदु पर','at origin'],['कहीं नहीं','nowhere']),0,Y('y = 0।','y = 0.')),
  Q(Y('प्रत्यक्ष अनुपात का आलेख:','Graph of direct proportion:'),M(['मूल बिंदु से सीधी रेखा','straight line through origin'],['वृत्त','circle'],['टेढ़ी रेखा','curve'],['बिखरे बिंदु','scattered points']),0,Y('रैखिक।','Linear.')),
  Q(Y('40 km/h पर 3 घंटे का बिंदु:','Point for 3 h at 40 km/h:'),S('(3, 120)','(120, 3)','(3, 40)','(40, 3)'),0,Y('(समय, दूरी)।','(time, distance).')),
  Q(Y('रेखा जितनी तीखी, बदलाव उतना:','The steeper the line, the change is:'),M(['तेज़','faster'],['धीमा','slower'],['शून्य','zero'],['उल्टा','reverse']),0,Y('तेज़।','Faster.')),
  Q(Y('(2, 5) और (5, 2):','(2, 5) and (5, 2):'),M(['अलग बिंदु','different points'],['एक ही बिंदु','same point'],['दोनों मूल बिंदु','both origin'],['अक्ष पर','on axes']),0,Y('क्रम मायने रखता है।','Order matters.')),
  Q(Y('ऊर्ध्वाधर अक्ष:','Vertical axis:'),M(['y-अक्ष','y-axis'],['x-अक्ष','x-axis'],['z-अक्ष','z-axis'],['मूल','origin']),0,Y('y।','y.')),
  Q(Y('दिन का सबसे गर्म समय आलेख में:','Hottest time of day on the graph:'),M(['सबसे ऊँचा बिंदु','highest point'],['सबसे नीचा बिंदु','lowest point'],['पहला बिंदु','first point'],['अंतिम बिंदु','last point']),0,Y('सबसे ऊँचा।','Highest.'))]);

L('8-maths-13',[
 Y('बीजगणित में अक्षर (x, y, n) अज्ञात संख्याओं की जगह आते हैं। इससे पैटर्न और पहेलियाँ एक साथ सबके लिए सिद्ध हो जाती हैं।','In algebra letters (x, y, n) stand for unknown numbers. This lets us prove patterns and puzzles for all numbers at once.'),
 Y('रैखिक समीकरण: जैसे 3x + 5 = 20। हल करने का नियम: दोनों ओर एक ही काम करो (जोड़ो, घटाओ, गुणा, भाग)। 3x = 15 → x = 5। जाँच: 3×5 + 5 = 20 ✓।','Linear equation: e.g. 3x + 5 = 20. Rule: do the same thing on both sides (add, subtract, multiply, divide). 3x = 15 → x = 5. Check: 3×5 + 5 = 20 ✓.'),
 Y('पक्षांतरण: एक ओर से दूसरी ओर ले जाने पर चिह्न बदलता है: + बन जाता है −, × बन जाता है ÷।','Transposing: moving a term to the other side changes its sign: + becomes −, × becomes ÷.'),
 Y('शब्द-समस्या को समीकरण में बदलो: अज्ञात को x मानो, वाक्य को समीकरण में लिखो, हल करो, जाँचो।','Turn word problems into equations: let the unknown be x, write the sentence as an equation, solve, check.'),
 Y('संख्या की जादूगरी: "कोई संख्या सोचो, 2 से गुणा करो, 10 जोड़ो, 2 से भाग दो, सोची संख्या घटाओ; उत्तर हमेशा 5!" बीजगणित से: (2n + 10)/2 − n = 5।','Number magic: "Think of a number, multiply by 2, add 10, divide by 2, subtract your number; the answer is always 5!" By algebra: (2n + 10)/2 − n = 5.')
],[
 Y('उदाहरण: दो लगातार संख्याओं का योग 41। x + (x + 1) = 41 → 2x = 40 → x = 20; संख्याएँ 20 और 21।','Example: sum of two consecutive numbers is 41. x + (x + 1) = 41 → 2x = 40 → x = 20; numbers 20 and 21.'),
 Y('उदाहरण: माँ की उम्र बेटी की 3 गुना है; दोनों का योग 48। x + 3x = 48 → x = 12; बेटी 12, माँ 36।','Example: mother is 3 times her daughter\'s age; total 48. x + 3x = 48 → x = 12; daughter 12, mother 36.'),
 Y('उदाहरण: 5(x − 2) = 3x + 4 → 5x − 10 = 3x + 4 → 2x = 14 → x = 7।','Example: 5(x − 2) = 3x + 4 → 5x − 10 = 3x + 4 → 2x = 14 → x = 7.')
],
 Y('अक्षर = अज्ञात संख्या। दोनों ओर समान काम; पक्षांतरण में चिह्न बदलो; हमेशा जाँचो। शब्द-समस्या → x मानो → समीकरण।','Letter = unknown number. Same operation on both sides; change sign on transposing; always check. Word problem → let x → equation.'),
 [Y('चर: अज्ञात मान वाला अक्षर।','Variable: a letter for an unknown value.'),Y('समीकरण: बराबर (=) चिह्न वाला कथन।','Equation: a statement with an equals (=) sign.'),Y('रैखिक समीकरण: जिसमें चर की घात 1 हो।','Linear equation: one where the variable has power 1.'),Y('हल: वह मान जो समीकरण को सही बनाए।','Solution: the value that makes the equation true.'),Y('पक्षांतरण: पद को दूसरी ओर ले जाना (चिह्न बदलकर)।','Transposing: moving a term to the other side (changing sign).')],
 [Q(Y('2x + 3 = 11, x =','2x + 3 = 11, x ='),S('4','7','5','3'),0,Y('2x = 8।','2x = 8.')),
  Q(Y('x/3 = 6, x =','x/3 = 6, x ='),S('18','2','9','3'),0,Y('6 × 3।','6 × 3.')),
  Q(Y('5x − 4 = 3x + 6, x =','5x − 4 = 3x + 6, x ='),S('5','1','2','10'),0,Y('2x = 10।','2x = 10.')),
  Q(Y('दो लगातार संख्याओं का योग 25; छोटी:','Two consecutive numbers sum to 25; smaller:'),S('12','13','11','10'),0,Y('2x + 1 = 25।','2x + 1 = 25.')),
  Q(Y('पक्षांतरण में +7 बन जाता है:','On transposing, +7 becomes:'),S('−7','+7','×7','÷7'),0,Y('चिह्न बदलता है।','Sign changes.')),
  Q(Y('3(x + 2) = 21, x =','3(x + 2) = 21, x ='),S('5','7','9','3'),0,Y('x + 2 = 7।','x + 2 = 7.')),
  Q(Y('किसी संख्या का दोगुना और 5 का योग 17; संख्या:','Twice a number plus 5 is 17; number:'),S('6','11','8','12'),0,Y('2x = 12।','2x = 12.')),
  Q(Y('(2n + 10)/2 − n =','(2n + 10)/2 − n ='),S('5','10','n','2n'),0,Y('n + 5 − n।','n + 5 − n.')),
  Q(Y('रैखिक समीकरण है:','A linear equation:'),M(['4x − 1 = 7','4x − 1 = 7'],['x² = 9','x² = 9'],['x³ + 1 = 0','x³ + 1 = 0'],['1/x² = 4','1/x² = 4']),0,Y('घात 1।','Power 1.')),
  Q(Y('आयत की लंबाई चौड़ाई से 3 अधिक, परिमाप 26; चौड़ाई:','Length is 3 more than breadth, perimeter 26; breadth:'),S('5','8','10','13'),0,Y('2(x + x + 3) = 26।','2(x + x + 3) = 26.')),
  Q(Y('x − 9 = −4, x =','x − 9 = −4, x ='),S('5','−13','13','−5'),0,Y('−4 + 9।','−4 + 9.'))]);

L('8-maths-14',[
 Y('क्षेत्रफल = किसी समतल आकृति द्वारा घेरी गई जगह, वर्ग इकाइयों (cm², m²) में। आयत = l × b; वर्ग = a²; त्रिभुज = ½ × आधार × ऊँचाई।','Area = space enclosed by a flat shape, in square units (cm², m²). Rectangle = l × b; square = a²; triangle = ½ × base × height.'),
 Y('समांतर चतुर्भुज = आधार × ऊँचाई (एक त्रिभुज काटकर दूसरी ओर लगाओ तो आयत बनता है)। समचतुर्भुज = ½ × d₁ × d₂ (दोनों विकर्णों का गुणनफल का आधा)।','Parallelogram = base × height (cut a triangle and move it to the other side to get a rectangle). Rhombus = ½ × d₁ × d₂ (half the product of the diagonals).'),
 Y('समलंब (ट्रेपेज़ियम) = ½ × (समांतर भुजाओं का योग) × उनके बीच की दूरी = ½ (a + b) h।','Trapezium = ½ × (sum of parallel sides) × distance between them = ½ (a + b) h.'),
 Y('वृत्त: परिधि = 2πr, क्षेत्रफल = πr² (π ≈ 22/7 या 3.14)। किसी भी बहुभुज का क्षेत्रफल उसे त्रिभुजों/आयतों में बाँटकर जोड़कर निकाल सकते हैं।','Circle: circumference = 2πr, area = πr² (π ≈ 22/7 or 3.14). The area of any polygon can be found by splitting it into triangles/rectangles and adding.'),
 Y('इकाइयाँ: 1 m² = 10,000 cm²; 1 हेक्टेयर = 10,000 m²। बिहार में खेत की नाप बीघा, कट्ठा, डिसमिल में भी होती है (स्थानीय इकाइयाँ; जगह के हिसाब से थोड़ी अलग)।','Units: 1 m² = 10,000 cm²; 1 hectare = 10,000 m². In Bihar, farmland is also measured in bigha, kattha, decimal (local units; they vary a little by place).')
],[
 Y('उदाहरण: समलंब की समांतर भुजाएँ 10 m और 6 m, बीच की दूरी 4 m। क्षेत्रफल = ½ × 16 × 4 = 32 m²।','Example: trapezium with parallel sides 10 m and 6 m, distance 4 m. Area = ½ × 16 × 4 = 32 m².'),
 Y('उदाहरण: समचतुर्भुज के विकर्ण 12 cm और 8 cm। क्षेत्रफल = ½ × 12 × 8 = 48 cm²।','Example: rhombus with diagonals 12 cm and 8 cm. Area = ½ × 12 × 8 = 48 cm².'),
 Y('उदाहरण: त्रिज्या 7 cm के वृत्त का क्षेत्रफल = 22/7 × 7 × 7 = 154 cm²; परिधि = 2 × 22/7 × 7 = 44 cm।','Example: circle of radius 7 cm: area = 22/7 × 7 × 7 = 154 cm²; circumference = 2 × 22/7 × 7 = 44 cm.')
],
 Y('आयत lb, वर्ग a², त्रिभुज ½bh, समांतर चतुर्भुज bh, समचतुर्भुज ½d₁d₂, समलंब ½(a+b)h, वृत्त πr², परिधि 2πr। 1 m² = 10,000 cm²।','Rectangle lb, square a², triangle ½bh, parallelogram bh, rhombus ½d₁d₂, trapezium ½(a+b)h, circle πr², circumference 2πr. 1 m² = 10,000 cm².'),
 [Y('क्षेत्रफल: आकृति द्वारा घेरी गई समतल जगह।','Area: the flat space enclosed by a shape.'),Y('परिमाप: आकृति की सीमा की कुल लंबाई।','Perimeter: total length of the boundary.'),Y('ऊँचाई: आधार से सामने के शीर्ष/भुजा तक लंब दूरी।','Height: perpendicular distance from the base to the opposite vertex/side.'),Y('विकर्ण: सामने के शीर्षों को जोड़ने वाली रेखा।','Diagonal: line joining opposite vertices.'),Y('त्रिज्या: वृत्त के केंद्र से परिधि तक की दूरी।','Radius: distance from the centre to the circle.'),Y('हेक्टेयर: 10,000 m² के बराबर भूमि की इकाई।','Hectare: land unit equal to 10,000 m².')],
 [Q(Y('त्रिभुज का क्षेत्रफल (आधार 10, ऊँचाई 6):','Triangle area (base 10, height 6):'),S('30','60','16','36'),0,Y('½ × 10 × 6।','½ × 10 × 6.')),
  Q(Y('समांतर चतुर्भुज (आधार 8, ऊँचाई 5):','Parallelogram (base 8, height 5):'),S('40','20','13','26'),0,Y('8 × 5।','8 × 5.')),
  Q(Y('समचतुर्भुज के विकर्ण 10, 6; क्षेत्रफल:','Rhombus diagonals 10, 6; area:'),S('30','60','16','32'),0,Y('½ × 10 × 6।','½ × 10 × 6.')),
  Q(Y('समलंब: समांतर भुजाएँ 7, 5; ऊँचाई 4:','Trapezium: parallel sides 7, 5; height 4:'),S('24','48','35','16'),0,Y('½ × 12 × 4।','½ × 12 × 4.')),
  Q(Y('त्रिज्या 7 cm, वृत्त का क्षेत्रफल:','Circle of radius 7 cm, area:'),S('154 cm²','44 cm²','49 cm²','22 cm²'),0,Y('22/7 × 49।','22/7 × 49.')),
  Q(Y('त्रिज्या 7 cm, परिधि:','Radius 7 cm, circumference:'),S('44 cm','154 cm','22 cm','14 cm'),0,Y('2 × 22/7 × 7।','2 × 22/7 × 7.')),
  Q(Y('1 m² =','1 m² ='),S('10,000 cm²','100 cm²','1000 cm²','1,00,000 cm²'),0,Y('100 × 100।','100 × 100.')),
  Q(Y('1 हेक्टेयर =','1 hectare ='),S('10,000 m²','1000 m²','100 m²','1,00,000 m²'),0,Y('10,000 m²।','10,000 m².')),
  Q(Y('वर्ग की भुजा 9 cm, क्षेत्रफल:','Square of side 9 cm, area:'),S('81 cm²','36 cm²','18 cm²','72 cm²'),0,Y('9²।','9².')),
  Q(Y('समलंब का सूत्र:','Trapezium formula:'),M(['½ (a + b) h','½ (a + b) h'],['a × b × h','a × b × h'],['½ a h','½ a h'],['(a + b) h','(a + b) h']),0,Y('½ × समांतर भुजाओं का योग × दूरी।','½ × sum of parallel sides × distance.')),
  Q(Y('आयत 12 m × 5 m, क्षेत्रफल:','Rectangle 12 m × 5 m, area:'),S('60 m²','34 m²','17 m²','120 m²'),0,Y('12 × 5।','12 × 5.'))]);
})();
