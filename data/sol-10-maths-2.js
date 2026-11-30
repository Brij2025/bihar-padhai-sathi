// Class 10 Maths Ch 2 Polynomials: NCERT exercise solutions
SX('10-maths-2','2.1',[
{n:'1',q:['किसी बहुपद p(x) के लिए y = p(x) का ग्राफ़ नीचे आकृति 2.10 में दिया है। प्रत्येक स्थिति में p(x) के शून्यकों की संख्या ज्ञात कीजिए।','The graphs of y = p(x) are given in Fig. 2.10 for some polynomials p(x). Find the number of zeroes of p(x) in each case.'],
 c:['बहुपद के शून्यक = वे x जहाँ ग्राफ़ x-अक्ष को काटता या छूता है। इसलिए गिनिए कि ग्राफ़ x-अक्ष से कितनी बार मिलता है। (ग्राफ़ y-अक्ष को कहाँ काटता है, उससे शून्यक नहीं गिने जाते।)','Zeroes of a polynomial = the x-values where the graph cuts or touches the x-axis. So count how many times the graph meets the x-axis. (Meeting the y-axis does not count.)'],
 w:['y-अक्ष पर मिलने वाले बिंदु को शून्यक न गिनें। सिर्फ x-अक्ष देखें।','Do not count a point on the y-axis as a zero. Look only at the x-axis.'],
 p:[
 {n:'(i)',q:['ग्राफ़ x-अक्ष के समानांतर है, उसे कहीं नहीं मिलता','graph is parallel to the x-axis, never meets it'],s:[['ग्राफ़ x-अक्ष को किसी भी बिंदु पर नहीं काटता','The graph does not meet the x-axis anywhere']],a:['शून्यकों की संख्या = 0','Number of zeroes = 0']},
 {n:'(ii)',q:['ग्राफ़ x-अक्ष को एक बिंदु पर काटता है','graph cuts the x-axis at one point'],s:[['ग्राफ़ x-अक्ष को केवल एक बिंदु पर काटता है','The graph meets the x-axis at exactly one point']],a:['शून्यकों की संख्या = 1','Number of zeroes = 1']},
 {n:'(iii)',q:['ग्राफ़ x-अक्ष को तीन बिंदुओं पर काटता है','graph cuts the x-axis at three points'],s:[['ग्राफ़ x-अक्ष को तीन बिंदुओं पर काटता है','The graph meets the x-axis at three points']],a:['शून्यकों की संख्या = 3','Number of zeroes = 3']},
 {n:'(iv)',q:['ग्राफ़ x-अक्ष को दो बिंदुओं पर काटता है','graph cuts the x-axis at two points'],s:[['ग्राफ़ x-अक्ष को दो बिंदुओं पर काटता है','The graph meets the x-axis at two points']],a:['शून्यकों की संख्या = 2','Number of zeroes = 2']},
 {n:'(v)',q:['ग्राफ़ x-अक्ष को चार बिंदुओं पर काटता है','graph cuts the x-axis at four points'],s:[['ग्राफ़ x-अक्ष को चार बिंदुओं पर काटता है','The graph meets the x-axis at four points']],a:['शून्यकों की संख्या = 4','Number of zeroes = 4']},
 {n:'(vi)',q:['ग्राफ़ x-अक्ष को तीन बिंदुओं पर मिलता है','graph meets the x-axis at three points'],s:[['ग्राफ़ x-अक्ष को तीन बिंदुओं पर काटता/छूता है','The graph cuts/touches the x-axis at three points']],a:['शून्यकों की संख्या = 3','Number of zeroes = 3']}]}
]);
SX('10-maths-2','2.2',[
{n:'1',q:['निम्न द्विघात बहुपदों के शून्यक ज्ञात कीजिए और शून्यकों तथा गुणांकों के बीच के संबंध की सत्यता की जाँच कीजिए:','Find the zeroes of the following quadratic polynomials and verify the relationship between the zeroes and the coefficients:'],
 c:['ax² + bx + c के शून्यक α, β हों तो: α + β = −{b|a} और αβ = {c|a}। शून्यक निकालने के लिए बीच वाले पद को तोड़ें (मध्य पद विभाजन): ऐसी दो संख्याएँ ढूँढें जिनका गुणनफल a × c और योग b हो।','If α, β are zeroes of ax² + bx + c: α + β = −b/a and αβ = c/a. To find zeroes, split the middle term: find two numbers whose product is a × c and sum is b.'],
 w:['योग में माइनस का चिह्न (−b/a) भूल जाना सबसे आम गलती है।','Forgetting the minus sign in the sum (−b/a) is the most common mistake.'],
 p:[
 {n:'(i)',q:'x² − 2x − 8',m:[
  {t:['मध्य पद विभाजन','Splitting the middle term'],s:[['a × c = 1 × (−8) = −8; −4 × 2 = −8 और −4 + 2 = −2','ऐसी दो संख्याएँ जिनका गुणनफल −8, योग −2','two numbers with product −8 and sum −2'],['x² − 4x + 2x − 8 = x(x − 4) + 2(x − 4) = (x − 4)(x + 2)','',''],['x − 4 = 0 ⇒ x = 4;  x + 2 = 0 ⇒ x = −2','हर गुणनखंड को शून्य रखा','set each factor = 0'],['शून्यकों का योग = 4 + (−2) = 2;  −{b|a} = −{−2|1} = 2 ✓','',''],['गुणनफल = 4 × (−2) = −8;  {c|a} = {−8|1} = −8 ✓','','']],a:['शून्यक 4 और −2; संबंध सत्य है।','Zeroes 4 and −2; relationship verified.']},
  {t:['द्विघात सूत्र','Quadratic formula'],s:[['x = {−b ± √(b² − 4ac)|2a} = {2 ± √(4 + 32)|2}','a = 1, b = −2, c = −8','a = 1, b = −2, c = −8'],['= {2 ± 6|2}','√36 = 6',''],['x = {8|2} = 4  या  x = {−4|2} = −2','','']],a:['शून्यक 4 और −2','Zeroes 4 and −2']}]},
 {n:'(ii)',q:'4s² − 4s + 1',s:[['4 × 1 = 4; (−2) × (−2) = 4 और −2 − 2 = −4','',''],['4s² − 2s − 2s + 1 = 2s(2s − 1) − 1(2s − 1) = (2s − 1)²','पूर्ण वर्ग बना','a perfect square'],['2s − 1 = 0 ⇒ s = {1|2}, {1|2}','दोनों शून्यक बराबर हैं','both zeroes are equal'],['योग = {1|2} + {1|2} = 1;  −{b|a} = −{−4|4} = 1 ✓','',''],['गुणनफल = {1|2} × {1|2} = {1|4};  {c|a} = {1|4} ✓','','']],a:['शून्यक {1|2} और {1|2}; संबंध सत्य है।','Zeroes 1/2 and 1/2; verified.']},
 {n:'(iii)',q:'6x² − 3 − 7x',m:[
  {t:['मध्य पद विभाजन','Splitting the middle term'],s:[['मानक रूप: 6x² − 7x − 3','पहले घात के क्रम में लिखें','first write in descending powers'],['6 × (−3) = −18; −9 × 2 = −18 और −9 + 2 = −7','',''],['6x² − 9x + 2x − 3 = 3x(2x − 3) + 1(2x − 3) = (2x − 3)(3x + 1)','',''],['x = {3|2}  और  x = −{1|3}','',''],['योग = {3|2} − {1|3} = {9 − 2|6} = {7|6};  −{b|a} = −{−7|6} = {7|6} ✓','',''],['गुणनफल = {3|2} × (−{1|3}) = −{1|2};  {c|a} = {−3|6} = −{1|2} ✓','','']],a:['शून्यक {3|2} और −{1|3}; संबंध सत्य है।','Zeroes 3/2 and −1/3; verified.']},
  {t:['द्विघात सूत्र','Quadratic formula'],s:[['a = 6, b = −7, c = −3;  b² − 4ac = 49 + 72 = 121','',''],['x = {7 ± 11|12}','√121 = 11',''],['x = {18|12} = {3|2}  या  x = {−4|12} = −{1|3}','','']],a:['शून्यक {3|2}, −{1|3}','Zeroes 3/2, −1/3']}],
  w:['पहले बहुपद को 6x² − 7x − 3 के क्रम में लिखें, वरना a, b, c गलत पढ़ लेंगे (c = −3, b = −7)।','First rewrite as 6x² − 7x − 3, else you will read a, b, c wrongly (c = −3, b = −7).']},
 {n:'(iv)',q:'4u² + 8u',s:[['4u² + 8u = 4u(u + 2)','4u साझा है','4u is common'],['4u = 0 ⇒ u = 0;  u + 2 = 0 ⇒ u = −2','',''],['यहाँ c = 0; योग = 0 + (−2) = −2;  −{b|a} = −{8|4} = −2 ✓','',''],['गुणनफल = 0 × (−2) = 0;  {c|a} = {0|4} = 0 ✓','','']],a:['शून्यक 0 और −2; संबंध सत्य है।','Zeroes 0 and −2; verified.']},
 {n:'(v)',q:'t² − 15',s:[['t² − 15 = t² − (√15)² = (t − √15)(t + √15)','a² − b² = (a − b)(a + b)',''],['t = √15  और  t = −√15','',''],['यहाँ b = 0; योग = √15 − √15 = 0;  −{b|a} = −{0|1} = 0 ✓','',''],['गुणनफल = √15 × (−√15) = −15;  {c|a} = {−15|1} = −15 ✓','','']],a:['शून्यक √15 और −√15; संबंध सत्य है।','Zeroes √15 and −√15; verified.']},
 {n:'(vi)',q:'3x² − x − 4',m:[
  {t:['मध्य पद विभाजन','Splitting the middle term'],s:[['3 × (−4) = −12; −4 × 3 = −12 और −4 + 3 = −1','',''],['3x² − 4x + 3x − 4 = x(3x − 4) + 1(3x − 4) = (3x − 4)(x + 1)','',''],['x = {4|3}  और  x = −1','',''],['योग = {4|3} − 1 = {1|3};  −{b|a} = −{−1|3} = {1|3} ✓','',''],['गुणनफल = {4|3} × (−1) = −{4|3};  {c|a} = −{4|3} ✓','','']],a:['शून्यक {4|3} और −1; संबंध सत्य है।','Zeroes 4/3 and −1; verified.']},
  {t:['द्विघात सूत्र','Quadratic formula'],s:[['a = 3, b = −1, c = −4;  b² − 4ac = 1 + 48 = 49','',''],['x = {1 ± 7|6}','',''],['x = {8|6} = {4|3}  या  x = {−6|6} = −1','','']],a:['शून्यक {4|3}, −1','Zeroes 4/3, −1']}]}]},
{n:'2',q:['एक द्विघात बहुपद ज्ञात कीजिए, जिसके शून्यकों के योग तथा गुणनफल क्रमशः दी गई संख्याएँ हैं:','Find a quadratic polynomial each with the given numbers as the sum and product of its zeroes respectively:'],
 c:['अगर शून्यकों का योग S और गुणनफल P हो, तो बहुपद = k[x² − Sx + P] (k कोई भी शून्येतर संख्या)। भिन्न हटाने के लिए k = हर (denominator) का LCM लेते हैं।','If the sum of zeroes is S and product is P, the polynomial is k[x² − Sx + P] (k any non-zero number). To remove fractions take k = LCM of denominators.'],
 w:['x² − Sx + P में S के आगे माइनस है। S ऋणात्मक हो (जैसे −1/4) तो −(−1/4)x = +{1|4}x बनता है।','There is a minus before S. If S is negative (like −1/4), −(−1/4)x becomes +x/4.'],
 p:[
 {n:'(i)',q:'{1|4}, −1',s:[['x² − {1|4}x + (−1) = x² − {1|4}x − 1','S = {1|4}, P = −1',''],['k = 4 से गुणा: 4x² − x − 4','भिन्न हटाने के लिए','to remove the fraction']],a:'4x² − x − 4'},
 {n:'(ii)',q:'√2, {1|3}',s:[['x² − √2x + {1|3}','S = √2, P = {1|3}',''],['k = 3 से गुणा: 3x² − 3√2x + 1','','']],a:'3x² − 3√2x + 1'},
 {n:'(iii)',q:'0, √5',s:[['x² − 0·x + √5','S = 0, P = √5','']],a:'x² + √5'},
 {n:'(iv)',q:'1, 1',s:[['x² − 1·x + 1','S = 1, P = 1','']],a:'x² − x + 1'},
 {n:'(v)',q:'−{1|4}, {1|4}',s:[['x² − (−{1|4})x + {1|4} = x² + {1|4}x + {1|4}','',''],['k = 4 से गुणा: 4x² + x + 1','','']],a:'4x² + x + 1'},
 {n:'(vi)',q:'4, 1',s:[['x² − 4x + 1','S = 4, P = 1','']],a:'x² − 4x + 1'}]}
]);
