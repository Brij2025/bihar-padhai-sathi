// Class 9 Maths Ch 1 Number Systems: NCERT exercise solutions (rationalised book)
(function(){
const RAT=['परिमेय संख्या = जिसे {p|q} के रूप में लिखा जा सके, जहाँ p, q पूर्णांक हों और q ≠ 0।','Rational number = a number that can be written as {p|q}, where p, q are integers and q ≠ 0.'];
const IRR=['परिमेय संख्या का दशमलव रूप या तो सांत (खत्म होने वाला) होता है या असांत आवर्ती (बार-बार दोहराने वाला)। अपरिमेय संख्या का दशमलव रूप असांत अनावर्ती होता है (न खत्म, न दोहराव)।','A rational number has a terminating or non-terminating repeating decimal. An irrational number has a non-terminating non-repeating decimal.'];
const EXP=['घातांक के नियम: a^{m}·a^{n} = a^{m+n}, (a^{m})^{n} = a^{mn}, a^{m}÷a^{n} = a^{m−n}, a^{m}·b^{m} = (ab)^{m}, a^{−n} = {1|a^{n}}। और a^{1|n} = a का n-वाँ मूल।','Laws of exponents: a^{m}·a^{n} = a^{m+n}, (a^{m})^{n} = a^{mn}, a^{m}÷a^{n} = a^{m−n}, a^{m}·b^{m} = (ab)^{m}, a^{−n} = {1|a^{n}}. Also a^{1|n} = n-th root of a.'];
const RT=['परिमेयीकरण: हर में √ हो तो ऊपर-नीचे ऐसी संख्या से गुणा करें कि हर से √ हट जाए। (√a − √b)(√a + √b) = a − b','Rationalising: if the denominator has √, multiply top and bottom by a number that removes the √. (√a − √b)(√a + √b) = a − b'];

SX('9-maths-1','1.1',[
{n:'1',q:['क्या शून्य एक परिमेय संख्या है? क्या इसे आप {p|q} के रूप में लिख सकते हैं, जहाँ p और q पूर्णांक हैं और q ≠ 0 है?','Is zero a rational number? Can you write it in the form {p|q}, where p and q are integers and q ≠ 0?'],
 c:RAT,
 s:[['0 = {0|1}','0 को 1 से भाग दें तो 0 ही आता है','0 divided by 1 is 0'],
  ['0 = {0|2} = {0|−3} = {0|7}','हर (q) कोई भी शून्येतर पूर्णांक हो सकता है','the denominator q can be any non-zero integer'],
  ['यहाँ p = 0 और q = 1 दोनों पूर्णांक हैं, q ≠ 0','Here p = 0 and q = 1 are integers and q ≠ 0']],
 a:['हाँ, शून्य परिमेय संख्या है। 0 = {0|1} (या {0|2}, {0|−5} आदि)','Yes, zero is a rational number. 0 = {0|1} (or {0|2}, {0|−5} etc.)'],
 w:['{1|0} नहीं लिखना है। हर (q) कभी 0 नहीं हो सकता, अंश (p) 0 हो सकता है।','Do not write {1|0}. The denominator q can never be 0; the numerator p can be 0.']},
{n:'2',q:['3 और 4 के बीच में छः परिमेय संख्याएँ ज्ञात कीजिए।','Find six rational numbers between 3 and 4.'],
 c:['दो संख्याओं के बीच बहुत सारी परिमेय संख्याएँ होती हैं। हर बड़ा कर दो तो बीच में जगह बन जाती है।','There are infinitely many rational numbers between two numbers. Make the denominators bigger to create room in between.'],
 m:[{t:['हर (6+1) = 7 बनाकर','Making the denominator 6+1 = 7'],s:[
  ['हमें 6 संख्याएँ चाहिए, इसलिए 6 + 1 = 7 से ऊपर-नीचे गुणा करेंगे','We need 6 numbers, so multiply top and bottom by 6 + 1 = 7'],
  ['3 = {3×7|7} = {21|7},  4 = {4×7|7} = {28|7}','',''],
  ['{21|7} और {28|7} के बीच: {22|7}, {23|7}, {24|7}, {25|7}, {26|7}, {27|7}','Between {21|7} and {28|7}: {22|7}, {23|7}, {24|7}, {25|7}, {26|7}, {27|7}']],
  a:'{22|7}, {23|7}, {24|7}, {25|7}, {26|7}, {27|7}'},
 {t:['दशमलव से','Using decimals'],s:[
  ['3 और 4 के बीच दशमलव संख्याएँ लिखें','Write decimal numbers between 3 and 4'],
  ['3.1, 3.2, 3.3, 3.4, 3.5, 3.6','हर संख्या सांत दशमलव है, इसलिए परिमेय है','each is a terminating decimal, so rational'],
  ['3.1 = {31|10}, 3.2 = {32|10} … आदि','3.1 = {31|10}, 3.2 = {32|10} … etc.']],
  a:'3.1, 3.2, 3.3, 3.4, 3.5, 3.6'},
 {t:['औसत (बीच की संख्या) निकालकर','By taking averages (middle numbers)'],s:[
  ['{3+4|2} = {7|2} = 3.5','दो संख्याओं का औसत हमेशा उनके बीच होता है','the average of two numbers always lies between them'],
  ['{3+3.5|2} = 3.25,  {3.5+4|2} = 3.75','',''],
  ['{3+3.25|2} = 3.125,  {3.25+3.5|2} = 3.375,  {3.75+4|2} = 3.875','','']],
  a:'3.125, 3.25, 3.375, 3.5, 3.75, 3.875'}],
 w:['3 और 4 खुद नहीं गिनने हैं, सिर्फ बीच वाली संख्याएँ। उत्तर अलग-अलग सही हो सकते हैं।','Do not count 3 and 4 themselves, only numbers in between. Many different answers are correct.']},
{n:'3',q:['{3|5} और {4|5} के बीच पाँच परिमेय संख्याएँ ज्ञात कीजिए।','Find five rational numbers between {3|5} and {4|5}.'],
 c:['हर को बड़ा करने के लिए अंश और हर दोनों को (5+1) = 6 से गुणा करें।','To enlarge the denominator, multiply numerator and denominator by 5+1 = 6.'],
 s:[['{3|5} = {3×6|5×6} = {18|30}','',''],
  ['{4|5} = {4×6|5×6} = {24|30}','',''],
  ['{18|30} और {24|30} के बीच: {19|30}, {20|30}, {21|30}, {22|30}, {23|30}','Between {18|30} and {24|30}: {19|30}, {20|30}, {21|30}, {22|30}, {23|30}'],
  ['सरल रूप: {20|30} = {2|3}, {21|30} = {7|10}','Simplest form: {20|30} = {2|3}, {21|30} = {7|10}']],
 a:'{19|30}, {2|3}, {7|10}, {11|15}, {23|30}',
 w:['सिर्फ हर बदलना गलत है। अंश और हर दोनों को एक ही संख्या से गुणा करें।','Changing only the denominator is wrong. Multiply both numerator and denominator by the same number.']},
{n:'4',q:['बताइए कि नीचे दिए कथन सत्य हैं या असत्य। कारण के साथ अपने उत्तर दीजिए।','State whether the following statements are true or false. Give reasons for your answers.'],
 c:['प्राकृत संख्याएँ N = 1, 2, 3, …; पूर्ण संख्याएँ W = 0, 1, 2, 3, …; पूर्णांक Z = …, −2, −1, 0, 1, 2, …','Natural numbers N = 1, 2, 3, …; whole numbers W = 0, 1, 2, 3, …; integers Z = …, −2, −1, 0, 1, 2, …'],
 p:[
 {n:'(i)',q:['प्रत्येक प्राकृत संख्या एक पूर्ण संख्या होती है।','Every natural number is a whole number.'],s:[['पूर्ण संख्याएँ = 0 और सभी प्राकृत संख्याएँ। इसलिए हर प्राकृत संख्या पूर्ण संख्याओं में शामिल है।','Whole numbers = 0 and all natural numbers. So every natural number is included in the whole numbers.']],a:['सत्य','True']},
 {n:'(ii)',q:['प्रत्येक पूर्णांक एक पूर्ण संख्या होती है।','Every integer is a whole number.'],s:[['−1, −2, −5 पूर्णांक हैं, पर पूर्ण संख्या नहीं (पूर्ण संख्या ऋणात्मक नहीं होती)।','−1, −2, −5 are integers but not whole numbers (whole numbers are never negative).']],a:['असत्य','False']},
 {n:'(iii)',q:['प्रत्येक परिमेय संख्या एक पूर्ण संख्या होती है।','Every rational number is a whole number.'],s:[['{1|2} परिमेय संख्या है, पर पूर्ण संख्या नहीं।','{1|2} is a rational number but not a whole number.']],a:['असत्य','False']}]}
]);

SX('9-maths-1','1.2',[
{n:'1',q:['बताइए नीचे दिए गए कथन सत्य हैं या असत्य हैं। अपने उत्तरों के औचित्य भी दीजिए।','State whether the following statements are true or false. Justify your answers.'],
 c:['वास्तविक संख्याएँ = सभी परिमेय + सभी अपरिमेय संख्याएँ। संख्या रेखा का हर बिंदु एक वास्तविक संख्या है।','Real numbers = all rational + all irrational numbers. Every point on the number line is a real number.'],
 p:[
 {n:'(i)',q:['प्रत्येक अपरिमेय संख्या एक वास्तविक संख्या होती है।','Every irrational number is a real number.'],s:[['वास्तविक संख्याओं में परिमेय और अपरिमेय दोनों आती हैं।','Real numbers include both rational and irrational numbers.']],a:['सत्य','True']},
 {n:'(ii)',q:['संख्या रेखा का प्रत्येक बिंदु √m के रूप का होता है, जहाँ m एक प्राकृत संख्या है।','Every point on the number line is of the form √m, where m is a natural number.'],s:[['√m कभी ऋणात्मक नहीं होता। पर संख्या रेखा पर −1, −2 जैसे ऋणात्मक बिंदु भी हैं।','√m is never negative, but the number line also has negative points like −1, −2.']],a:['असत्य','False']},
 {n:'(iii)',q:['प्रत्येक वास्तविक संख्या एक अपरिमेय संख्या होती है।','Every real number is an irrational number.'],s:[['2 वास्तविक संख्या है, पर परिमेय है (2 = {2|1}), अपरिमेय नहीं।','2 is a real number but it is rational (2 = {2|1}), not irrational.']],a:['असत्य','False']}]},
{n:'2',q:['क्या सभी धनात्मक पूर्णांकों के वर्गमूल अपरिमेय होते हैं? यदि नहीं, तो एक ऐसी संख्या के वर्गमूल का उदाहरण दीजिए जो एक परिमेय संख्या है।','Are the square roots of all positive integers irrational? If not, give an example of the square root of a number that is a rational number.'],
 c:['पूर्ण वर्ग संख्याओं (1, 4, 9, 16, …) का वर्गमूल पूर्ण संख्या होता है, इसलिए परिमेय।','Perfect squares (1, 4, 9, 16, …) have whole-number square roots, so they are rational.'],
 s:[['√4 = 2 = {2|1}','2 परिमेय संख्या है','2 is a rational number'],
  ['√9 = 3, √16 = 4','ये भी परिमेय हैं','these are also rational']],
 a:['नहीं। उदाहरण: √4 = 2 (परिमेय)','No. Example: √4 = 2 (rational)']},
{n:'3',q:['दिखाइए कि संख्या रेखा पर √5 को किस प्रकार निरूपित किया जा सकता है।','Show how √5 can be represented on the number line.'],
 c:['पाइथागोरस प्रमेय: समकोण त्रिभुज में कर्ण² = आधार² + लंब²। 5 = 2² + 1², इसलिए आधार 2 और लंब 1 लेने पर कर्ण = √5।','Pythagoras theorem: in a right triangle, hypotenuse² = base² + perpendicular². 5 = 2² + 1², so with base 2 and perpendicular 1, hypotenuse = √5.'],
 s:[['संख्या रेखा पर O को 0 मानें और A को 2 पर लें, यानी OA = 2 इकाई।','Take O at 0 on the number line and A at 2, so OA = 2 units.'],
  ['A पर संख्या रेखा के लंबवत AB = 1 इकाई खींचें।','At A draw AB = 1 unit perpendicular to the number line.'],
  ['OB² = OA² + AB² = 2² + 1² = 4 + 1 = 5','पाइथागोरस से','by Pythagoras'],
  ['OB = √5','',''],
  ['O को केंद्र मानकर OB त्रिज्या का चाप खींचें, जो संख्या रेखा को P पर काटे।','With centre O and radius OB, draw an arc that cuts the number line at P.'],
  ['OP = OB = √5','एक ही चाप की त्रिज्या','same arc radius']],
 a:['बिंदु P संख्या रेखा पर √5 को दर्शाता है।','Point P represents √5 on the number line.'],
 w:['लंब (AB) ठीक A पर और संख्या रेखा से 90° पर ही खींचें, वरना लंबाई गलत आएगी।','Draw AB exactly at A and at 90° to the number line, otherwise the length will be wrong.']}
]);

SX('9-maths-1','1.3',[
{n:'1',q:['निम्नलिखित भिन्नों को दशमलव रूप में लिखिए और बताइए कि प्रत्येक का दशमलव प्रसार किस प्रकार का है।','Write the following in decimal form and say what kind of decimal expansion each has.'],
 c:IRR,
 p:[
 {n:'(i)',q:'{36|100}',s:[['{36|100} = 0.36','100 से भाग देने पर दशमलव दो स्थान बाईं ओर','dividing by 100 moves the decimal two places left']],a:['0.36, सांत','0.36, terminating']},
 {n:'(ii)',q:'{1|11}',s:[['1 ÷ 11 = 0.090909…','भाग में शेषफल 1, 10, 1, 10 बार-बार आते हैं','in the division the remainders 1, 10 keep repeating'],['0.090909… = 0.~{09}','09 बार-बार दोहराता है','09 repeats']],a:['0.~{09}, असांत आवर्ती','0.~{09}, non-terminating repeating']},
 {n:'(iii)',q:'4{1|8}',s:[['4{1|8} = {4×8+1|8} = {33|8}','मिश्र भिन्न को विषम भिन्न बनाया','mixed fraction made improper'],['33 ÷ 8 = 4.125','','']],a:['4.125, सांत','4.125, terminating']},
 {n:'(iv)',q:'{3|13}',s:[['3 ÷ 13 = 0.230769230769…','',''],['= 0.~{230769}','230769 दोहराता है','230769 repeats']],a:['0.~{230769}, असांत आवर्ती','0.~{230769}, non-terminating repeating']},
 {n:'(v)',q:'{2|11}',s:[['2 ÷ 11 = 0.181818…','',''],['= 0.~{18}','','']],a:['0.~{18}, असांत आवर्ती','0.~{18}, non-terminating repeating']},
 {n:'(vi)',q:'{329|400}',s:[['400 = 2^{4} × 5^{2}','हर में सिर्फ 2 और 5 हैं, इसलिए सांत होगा','denominator has only 2s and 5s, so it terminates'],['{329|400} = {329×25|400×25} = {8225|10000}','',''],['= 0.8225','','']],a:['0.8225, सांत','0.8225, terminating']}]},
{n:'2',q:['आप जानते हैं कि {1|7} = 0.~{142857} है। वास्तव में लंबा भाग किए बिना क्या आप बता सकते हैं कि {2|7}, {3|7}, {4|7}, {5|7}, {6|7} के दशमलव प्रसार क्या हैं? यदि हाँ, तो कैसे?','You know that {1|7} = 0.~{142857}. Can you predict what the decimal expansions of {2|7}, {3|7}, {4|7}, {5|7}, {6|7} are, without actually doing the long division? If so, how?'],
 c:['{2|7} = 2 × {1|7}। इसलिए 0.142857142857… को 2 से गुणा करो। इन सबमें वही 6 अंक 1, 4, 2, 8, 5, 7 इसी चक्र में घूमते हैं।','{2|7} = 2 × {1|7}. So multiply 0.142857142857… by 2. All of them use the same 6 digits 1, 4, 2, 8, 5, 7 in the same cycle.'],
 s:[['{2|7} = 2 × 0.142857142857… = 0.285714285714… = 0.~{285714}','',''],
  ['{3|7} = 3 × 0.142857… = 0.428571… = 0.~{428571}','',''],
  ['{4|7} = 4 × 0.142857… = 0.571428… = 0.~{571428}','',''],
  ['{5|7} = 5 × 0.142857… = 0.714285… = 0.~{714285}','',''],
  ['{6|7} = 6 × 0.142857… = 0.857142… = 0.~{857142}','','']],
 a:['हाँ। {2|7} = 0.~{285714}, {3|7} = 0.~{428571}, {4|7} = 0.~{571428}, {5|7} = 0.~{714285}, {6|7} = 0.~{857142}','Yes. {2|7} = 0.~{285714}, {3|7} = 0.~{428571}, {4|7} = 0.~{571428}, {5|7} = 0.~{714285}, {6|7} = 0.~{857142}']},
{n:'3',q:['निम्नलिखित को {p|q} के रूप में व्यक्त कीजिए, जहाँ p और q पूर्णांक हैं तथा q ≠ 0 है।','Express the following in the form {p|q}, where p and q are integers and q ≠ 0.'],
 c:['आवर्ती दशमलव को x मानें। जितने अंक दोहराते हैं, उतनी बार 10 से गुणा करके (10, 100, 1000) घटाएँ, तो दोहराने वाला भाग कट जाता है।','Let the repeating decimal be x. Multiply by 10, 100 or 1000 (as many zeros as repeating digits) and subtract, so the repeating part cancels.'],
 p:[
 {n:'(i)',q:'0.~{6}',s:[['मान लीजिए x = 0.666…   …(1)','',''],['10x = 6.666…   …(2)','एक अंक दोहराता है, इसलिए 10 से गुणा','one digit repeats, so multiply by 10'],['(2) − (1): 10x − x = 6.666… − 0.666…','',''],['9x = 6','',''],['x = {6|9} = {2|3}','','']],a:'{2|3}'},
 {n:'(ii)',q:'0.4~{7}',s:[['मान लीजिए x = 0.4777…','',''],['10x = 4.777…   …(1)','पहले 4 को दशमलव के बाईं ओर लाए','first bring 4 to the left of the decimal'],['100x = 47.777…   …(2)','',''],['(2) − (1): 90x = 47 − 4 = 43','',''],['x = {43|90}','','']],a:'{43|90}',
  w:['0.4~{7} में सिर्फ 7 दोहराता है, 4 नहीं। इसे {47|99} लिखना गलत है।','In 0.4~{7} only 7 repeats, not 4. Writing it as {47|99} is wrong.']},
 {n:'(iii)',q:'0.~{001}',s:[['मान लीजिए x = 0.001001001…   …(1)','',''],['1000x = 1.001001…   …(2)','तीन अंक (001) दोहराते हैं, इसलिए 1000 से गुणा','three digits (001) repeat, so multiply by 1000'],['(2) − (1): 999x = 1','',''],['x = {1|999}','','']],a:'{1|999}'}]},
{n:'4',q:['0.99999… को {p|q} के रूप में व्यक्त कीजिए। क्या आप अपने उत्तर से आश्चर्यचकित हैं? अपने अध्यापक और कक्षा के सहयोगियों के साथ उत्तर की सार्थकता पर चर्चा कीजिए।','Express 0.99999… in the form {p|q}. Are you surprised by your answer? With your teacher and classmates discuss why the answer makes sense.'],
 c:['आवर्ती दशमलव को x मानकर 10 से गुणा करके घटाएँ।','Let the repeating decimal be x, multiply by 10 and subtract.'],
 s:[['मान लीजिए x = 0.999…   …(1)','',''],['10x = 9.999…   …(2)','',''],['(2) − (1): 9x = 9','',''],['x = 1 = {1|1}','',''],
  ['1 − 0.999… = 0.000…, यानी अंतर इतना छोटा है कि कोई भी संख्या उससे बड़ी है। इसलिए अंतर शून्य है और 0.999… = 1।','1 − 0.999… = 0.000…, the difference is smaller than any number you can name. So the difference is zero and 0.999… = 1.']],
 a:'0.999… = 1 = {1|1}'},
{n:'5',q:['{1|17} के दशमलव प्रसार में अंकों के पुनरावृत्ति खंड में अंकों की अधिकतम संख्या क्या हो सकती है? अपने उत्तर की जाँच करने के लिए विभाजन क्रिया कीजिए।','What can the maximum number of digits be in the repeating block of digits in the decimal expansion of {1|17}? Perform the division to check your answer.'],
 c:['17 से भाग देने पर शेषफल 1 से 16 तक ही हो सकते हैं (0 आया तो भाग खत्म)। इसलिए 16 कदम के अंदर कोई शेषफल दोबारा आएगा और अंक दोहराने लगेंगे।','When dividing by 17 the remainder can only be 1 to 16 (0 would end the division). So within 16 steps a remainder repeats and the digits start repeating.'],
 s:[[['अधिकतम अंक ≤ 17 − 1 = 16','Maximum digits ≤ 17 − 1 = 16'],'',''],
  ['1 ÷ 17 = 0.0588235294117647 0588…','लंबा भाग करने पर','by long division'],
  [['पुनरावृत्ति खंड = 0588235294117647','Repeating block = 0588235294117647'],'इसमें 16 अंक हैं','it has 16 digits']],
 a:['अधिकतम 16 अंक। {1|17} = 0.~{0588235294117647}','At most 16 digits. {1|17} = 0.~{0588235294117647}']},
{n:'6',q:['{p|q} (q ≠ 0) के रूप की परिमेय संख्याओं के अनेक उदाहरण लीजिए, जहाँ p और q पूर्णांक हैं, जिनका 1 के अतिरिक्त अन्य कोई उभयनिष्ठ गुणनखंड नहीं है और जिसका सांत दशमलव निरूपण है। क्या आप यह अनुमान लगा सकते हैं कि q को कौन-सा गुण अवश्य संतुष्ट करना चाहिए?','Look at several examples of rational numbers in the form {p|q} (q ≠ 0), where p and q are integers with no common factors other than 1 and having terminating decimal representations. Can you guess what property q must satisfy?'],
 c:['दशमलव 10, 100, 1000 वाले हर से बनता है, और 10 = 2 × 5। इसलिए हर में सिर्फ 2 और 5 हों तो उसे 10 की घात बनाया जा सकता है।','Decimals come from denominators 10, 100, 1000, and 10 = 2 × 5. So if the denominator has only 2s and 5s, it can be turned into a power of 10.'],
 s:[[['{1|2} = 0.5, हर 2 = 2','{1|2} = 0.5, denominator 2 = 2'],'',''],[['{3|4} = 0.75, हर 4 = 2^{2}','{3|4} = 0.75, denominator 4 = 2^{2}'],'',''],[['{1|5} = 0.2, हर 5 = 5','{1|5} = 0.2, denominator 5 = 5'],'',''],[['{7|8} = 0.875, हर 8 = 2^{3}','{7|8} = 0.875, denominator 8 = 2^{3}'],'',''],[['{3|20} = 0.15, हर 20 = 2^{2} × 5','{3|20} = 0.15, denominator 20 = 2^{2} × 5'],'',''],
  ['पर {1|3} = 0.333…, {1|7} = 0.~{142857} सांत नहीं हैं (हर में 3, 7 है)','But {1|3} = 0.333…, {1|7} = 0.~{142857} do not terminate (denominator has 3, 7)']],
 a:['q के अभाज्य गुणनखंड में सिर्फ 2 या 5 या दोनों होने चाहिए, यानी q = 2^{m} × 5^{n} (m, n ≥ 0)।','The prime factorisation of q must have only 2s and/or 5s, i.e. q = 2^{m} × 5^{n} (m, n ≥ 0).']},
{n:'7',q:['ऐसी तीन संख्याएँ लिखिए जिनके दशमलव प्रसार असांत अनावर्ती हों।','Write three numbers whose decimal expansions are non-terminating non-recurring.'],
 c:IRR,
 s:[['ऐसा पैटर्न बनाएँ जो कभी खत्म न हो और कोई खंड बार-बार न दोहराए','Make a pattern that never ends and has no block that repeats'],
  ['0.10100100010000…','हर बार एक शून्य बढ़ता है','one more zero each time'],
  ['0.505005000500005…','',''],
  ['0.7207200720007200007…','',''],
  ['√2 = 1.41421…, √3 = 1.73205…, π = 3.14159… भी ऐसे ही हैं','√2 = 1.41421…, √3 = 1.73205…, π = 3.14159… are also like this']],
 a:'0.10100100010000…, 0.505005000500005…, √2 = 1.4142…'},
{n:'8',q:['परिमेय संख्याओं {5|7} और {9|11} के बीच की तीन अलग-अलग अपरिमेय संख्याएँ ज्ञात कीजिए।','Find three different irrational numbers between the rational numbers {5|7} and {9|11}.'],
 c:['पहले दोनों को दशमलव में बदलें, फिर बीच में असांत अनावर्ती दशमलव लिखें।','First convert both to decimals, then write non-terminating non-repeating decimals in between.'],
 s:[['{5|7} = 0.714285714285… = 0.~{714285}','',''],
  ['{9|11} = 0.818181… = 0.~{81}','',''],
  ['0.7142… और 0.8181… के बीच कोई भी असांत अनावर्ती दशमलव लें','Take any non-terminating non-repeating decimal between 0.7142… and 0.8181…'],
  ['0.75075007500075000075…','',''],
  ['0.767076700767000767…','',''],
  ['0.808008000800008…','','']],
 a:'0.75075007500075…, 0.767076700767…, 0.808008000800008…'},
{n:'9',q:['बताइए कि निम्नलिखित संख्याओं में कौन-कौन संख्याएँ परिमेय और कौन-कौन संख्याएँ अपरिमेय हैं:','Classify the following numbers as rational or irrational:'],
 c:IRR,
 p:[
 {n:'(i)',q:'√23',s:[['23 पूर्ण वर्ग नहीं है (4² = 16, 5² = 25)','23 is not a perfect square (4² = 16, 5² = 25)']],a:['अपरिमेय','Irrational']},
 {n:'(ii)',q:'√225',s:[['√225 = 15 = {15|1}','15 × 15 = 225','15 × 15 = 225']],a:['परिमेय','Rational']},
 {n:'(iii)',q:'0.3796',s:[['0.3796 सांत दशमलव है = {3796|10000}','0.3796 is a terminating decimal = {3796|10000}']],a:['परिमेय','Rational']},
 {n:'(iv)',q:'7.478478…',s:[['7.478478… = 7.~{478}','478 बार-बार दोहराता है','478 keeps repeating']],a:['परिमेय (असांत आवर्ती)','Rational (non-terminating repeating)']},
 {n:'(v)',q:'1.101001000100001…',s:[['शून्यों की संख्या हर बार बढ़ती है, कोई खंड दोहराता नहीं','The number of zeros increases each time; no block repeats']],a:['अपरिमेय','Irrational']}]}
]);

SX('9-maths-1','1.4',[
{n:'1',q:['बताइए नीचे दी गई संख्याओं में कौन-कौन परिमेय हैं और कौन-कौन अपरिमेय हैं:','Classify the following numbers as rational or irrational:'],
 c:['परिमेय + अपरिमेय = अपरिमेय; शून्येतर परिमेय × अपरिमेय = अपरिमेय। पहले सरल करें, फिर देखें।','Rational + irrational = irrational; non-zero rational × irrational = irrational. Simplify first, then decide.'],
 p:[
 {n:'(i)',q:'2 − √5',s:[['2 परिमेय है, √5 अपरिमेय है','2 is rational, √5 is irrational'],['परिमेय − अपरिमेय = अपरिमेय','rational − irrational = irrational']],a:['अपरिमेय','Irrational']},
 {n:'(ii)',q:'(3 + √23) − √23',s:[['= 3 + √23 − √23 = 3','√23 कट गया','√23 cancels'],['3 = {3|1}','','']],a:['परिमेय','Rational']},
 {n:'(iii)',q:'{2√7|7√7}',s:[['= {2|7}','ऊपर-नीचे √7 कट गया','√7 cancels from top and bottom']],a:['परिमेय','Rational']},
 {n:'(iv)',q:'{1|√2}',s:[['{1|√2} = {√2|2}','ऊपर-नीचे √2 से गुणा','multiply top and bottom by √2'],['= {1|2} × √2','परिमेय × अपरिमेय','rational × irrational']],a:['अपरिमेय','Irrational']},
 {n:'(v)',q:'2π',s:[['π अपरिमेय है, 2 परिमेय (शून्येतर)','π is irrational, 2 is rational (non-zero)'],['परिमेय × अपरिमेय = अपरिमेय','rational × irrational = irrational']],a:['अपरिमेय','Irrational']}]},
{n:'2',q:['निम्नलिखित व्यंजकों में से प्रत्येक व्यंजक को सरल कीजिए:','Simplify each of the following expressions:'],
 c:['सर्वसमिकाएँ: (a + b)² = a² + 2ab + b², (a + b)(a − b) = a² − b², और √a × √b = √(ab), (√a)² = a।','Identities: (a + b)² = a² + 2ab + b², (a + b)(a − b) = a² − b², and √a × √b = √(ab), (√a)² = a.'],
 p:[
 {n:'(i)',q:'(3 + √3)(2 + √2)',s:[['= 3(2 + √2) + √3(2 + √2)','हर पद से गुणा','multiply each term'],['= 6 + 3√2 + 2√3 + √3·√2','',''],['= 6 + 3√2 + 2√3 + √6','','']],a:'6 + 3√2 + 2√3 + √6'},
 {n:'(ii)',q:'(3 + √3)(3 − √3)',s:[['= 3² − (√3)²','(a + b)(a − b) = a² − b²',''],['= 9 − 3 = 6','','']],a:'6'},
 {n:'(iii)',q:'(√5 + √2)²',s:[['= (√5)² + 2·√5·√2 + (√2)²','(a + b)² = a² + 2ab + b²',''],['= 5 + 2√10 + 2','',''],['= 7 + 2√10','','']],a:'7 + 2√10',w:['(√5 + √2)² = 5 + 2 = 7 लिखना गलत है। बीच वाला पद 2ab भूलना नहीं।','Writing (√5 + √2)² = 5 + 2 = 7 is wrong. Do not forget the middle term 2ab.']},
 {n:'(iv)',q:'(√5 − √2)(√5 + √2)',s:[['= (√5)² − (√2)²','(a − b)(a + b) = a² − b²',''],['= 5 − 2 = 3','','']],a:'3'}]},
{n:'3',q:['आपको याद होगा कि π को एक वृत्त की परिधि (मान लीजिए c) और उसके व्यास (मान लीजिए d) के अनुपात से परिभाषित किया जाता है, अर्थात् π = {c|d} है। यह इस तथ्य का अंतर्विरोध करता हुआ प्रतीत होता है कि π अपरिमेय है। इस अंतर्विरोध का निराकरण आप किस प्रकार करेंगे?','Recall, π is defined as the ratio of the circumference (say c) of a circle to its diameter (say d). That is, π = {c|d}. This seems to contradict the fact that π is irrational. How will you resolve this contradiction?'],
 c:['परिमेय होने के लिए {p|q} में p और q दोनों पूर्णांक होने चाहिए।','To be rational, both p and q in {p|q} must be integers.'],
 s:[['π = {c|d} में c और d दोनों एक साथ पूर्णांक नहीं हो सकते। यदि d पूर्णांक है तो c अपरिमेय होगा।','In π = {c|d}, c and d cannot both be integers. If d is an integer then c is irrational.'],
  ['जब हम धागे या पैमाने से c और d मापते हैं, तो माप हमेशा अनुमानित (लगभग) होता है, बिल्कुल सही नहीं।','When we measure c and d with a thread or ruler, the measurement is always approximate, never exact.'],
  ['इसलिए {22|7} या 3.14 सिर्फ π का लगभग मान है, असली π नहीं।','So {22|7} or 3.14 is only an approximate value of π, not π itself.']],
 a:['कोई अंतर्विरोध नहीं: c और d दोनों पूर्णांक नहीं होते, और मापे गए मान लगभग होते हैं। इसलिए π अपरिमेय ही है।','No contradiction: c and d are never both integers, and measured values are approximate. So π is still irrational.']},
{n:'4',q:['संख्या रेखा पर √9.3 को निरूपित कीजिए।','Represent √9.3 on the number line.'],
 c:['√x खींचने की विधि: AB = x और BC = 1 लें, AC के मध्य-बिंदु O से अर्धवृत्त बनाएँ। B पर लंब, अर्धवृत्त से जहाँ मिले वहाँ तक की लंबाई = √x।','Method for √x: take AB = x and BC = 1, draw a semicircle with centre at the midpoint O of AC. The perpendicular at B up to the semicircle has length √x.'],
 s:[['एक रेखा पर AB = 9.3 इकाई और BC = 1 इकाई लें।','On a line take AB = 9.3 units and BC = 1 unit.'],
  ['AC = 9.3 + 1 = 10.3','',''],
  [['AC का मध्य-बिंदु O: OA = OC = {10.3|2} = 5.15','Midpoint O of AC: OA = OC = {10.3|2} = 5.15'],'',''],
  ['O को केंद्र और 5.15 त्रिज्या लेकर अर्धवृत्त खींचें।','Draw a semicircle with centre O and radius 5.15.'],
  ['B पर AC के लंबवत रेखा खींचें, जो अर्धवृत्त को D पर काटे।','Draw a line perpendicular to AC at B, cutting the semicircle at D.'],
  ['OB = OC − BC = 5.15 − 1 = 4.15','',''],
  ['BD² = OD² − OB² = 5.15² − 4.15²','समकोण ΔOBD में, OD = त्रिज्या','in right ΔOBD, OD = radius'],
  ['= (5.15 + 4.15)(5.15 − 4.15) = 9.3 × 1 = 9.3','a² − b² = (a + b)(a − b)',''],
  ['BD = √9.3','',''],
  ['B को 0 मानकर संख्या रेखा BC के साथ लें। B केंद्र, BD त्रिज्या का चाप संख्या रेखा को E पर काटे।','Treat B as 0 with the number line along BC. An arc with centre B and radius BD cuts the number line at E.']],
 a:['BE = √9.3, इसलिए E संख्या रेखा पर √9.3 दर्शाता है।','BE = √9.3, so E represents √9.3 on the number line.']},
{n:'5',q:['निम्नलिखित के हरों का परिमेयीकरण कीजिए:','Rationalise the denominators of the following:'],
 c:RT,
 p:[
 {n:'(i)',q:'{1|√7}',s:[['= {1×√7|√7×√7}','ऊपर-नीचे √7 से गुणा','multiply top and bottom by √7'],['= {√7|7}','√7 × √7 = 7','']],a:'{√7|7}'},
 {n:'(ii)',q:'{1|√7 − √6}',s:[['= {1|√7 − √6} × {√7 + √6|√7 + √6}','उल्टे चिह्न वाले जोड़े से गुणा','multiply by the pair with the opposite sign'],['= {√7 + √6|(√7)² − (√6)²}','',''],['= {√7 + √6|7 − 6} = √7 + √6','','']],a:'√7 + √6'},
 {n:'(iii)',q:'{1|√5 + √2}',s:[['= {1|√5 + √2} × {√5 − √2|√5 − √2}','',''],['= {√5 − √2|5 − 2}','',''],['= {√5 − √2|3}','','']],a:'{√5 − √2|3}'},
 {n:'(iv)',q:'{1|√7 − 2}',s:[['= {1|√7 − 2} × {√7 + 2|√7 + 2}','',''],['= {√7 + 2|(√7)² − 2²}','',''],['= {√7 + 2|7 − 4} = {√7 + 2|3}','','']],a:'{√7 + 2|3}',w:['2² = 4 होता है, 2 नहीं। (√7)² − 2² = 7 − 4 = 3।','2² = 4, not 2. (√7)² − 2² = 7 − 4 = 3.']}]}
]);

SX('9-maths-1','1.5',[
{n:'1',q:['ज्ञात कीजिए:','Find:'],
 c:EXP,
 p:[
 {n:'(i)',q:'64^{1|2}',s:[['64 = 8^{2}','',''],['64^{1|2} = (8^{2})^{1|2} = 8^{2 × 1|2} = 8^{1}','(a^{m})^{n} = a^{mn}',''],['= 8','','']],a:'8'},
 {n:'(ii)',q:'32^{1|5}',s:[['32 = 2^{5}','2 × 2 × 2 × 2 × 2 = 32',''],['32^{1|5} = (2^{5})^{1|5} = 2^{1} = 2','','']],a:'2'},
 {n:'(iii)',q:'125^{1|3}',s:[['125 = 5^{3}','',''],['125^{1|3} = (5^{3})^{1|3} = 5','','']],a:'5'}]},
{n:'2',q:['ज्ञात कीजिए:','Find:'],
 c:EXP,
 p:[
 {n:'(i)',q:'9^{3|2}',s:[['9 = 3^{2}','',''],['9^{3|2} = (3^{2})^{3|2} = 3^{3}','2 × {3|2} = 3',''],['= 27','','']],a:'27'},
 {n:'(ii)',q:'32^{2|5}',s:[['32 = 2^{5}','',''],['32^{2|5} = (2^{5})^{2|5} = 2^{2}','5 × {2|5} = 2',''],['= 4','','']],a:'4'},
 {n:'(iii)',q:'16^{3|4}',s:[['16 = 2^{4}','',''],['16^{3|4} = (2^{4})^{3|4} = 2^{3}','',''],['= 8','','']],a:'8'},
 {n:'(iv)',q:'125^{−1|3}',s:[['125^{−1|3} = {1|125^{1|3}}','a^{−n} = {1|a^{n}}',''],['= {1|(5^{3})^{1|3}} = {1|5}','','']],a:'{1|5}',w:['ऋण घातांक से संख्या ऋणात्मक नहीं होती; वह उल्टी (व्युत्क्रम) हो जाती है। −5 लिखना गलत है।','A negative exponent does not make the number negative; it gives the reciprocal. Writing −5 is wrong.']}]},
{n:'3',q:['सरल कीजिए:','Simplify:'],
 c:EXP,
 p:[
 {n:'(i)',q:'2^{2|3} · 2^{1|5}',s:[['= 2^{2|3 + 1|5}','a^{m}·a^{n} = a^{m+n}',''],['{2|3} + {1|5} = {10 + 3|15} = {13|15}','',''],['= 2^{13|15}','','']],a:'2^{13|15}'},
 {n:'(ii)',q:'({1|3^{3}})^{7}',s:[['= (3^{−3})^{7}','{1|a^{n}} = a^{−n}',''],['= 3^{−21}','(a^{m})^{n} = a^{mn}',''],['= {1|3^{21}}','','']],a:'3^{−21} = {1|3^{21}}'},
 {n:'(iii)',q:'{11^{1|2}|11^{1|4}}',s:[['= 11^{1|2 − 1|4}','a^{m}÷a^{n} = a^{m−n}',''],['{1|2} − {1|4} = {2 − 1|4} = {1|4}','',''],['= 11^{1|4}','','']],a:'11^{1|4}'},
 {n:'(iv)',q:'7^{1|2} · 8^{1|2}',s:[['= (7 × 8)^{1|2}','a^{m}·b^{m} = (ab)^{m}',''],['= 56^{1|2}','','']],a:'56^{1|2}'}]}
]);
})();
