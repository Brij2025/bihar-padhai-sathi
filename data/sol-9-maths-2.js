// Class 9 Maths Ch 2 Polynomials: NCERT exercise solutions (rationalised book)
(function(){
const POLY=['बहुपद = ऐसा व्यंजक जिसमें चर (x) की घात सिर्फ पूर्ण संख्या (0, 1, 2, 3, …) हो। √x = x^{1|2} या {1|x} = x^{−1} हो तो बहुपद नहीं।','Polynomial = an expression in which every power of the variable is a whole number (0, 1, 2, 3, …). If it has √x = x^{1|2} or {1|x} = x^{−1}, it is not a polynomial.'];
const ZERO=['p(x) का शून्यक = x का वह मान जिस पर p(x) = 0 हो जाए।','Zero of p(x) = the value of x for which p(x) = 0.'];
const FT=['गुणनखंड प्रमेय: यदि p(a) = 0 है, तो (x − a), p(x) का गुणनखंड है। (x + 1) के लिए x = −1 रखें।','Factor theorem: if p(a) = 0, then (x − a) is a factor of p(x). For (x + 1) put x = −1.'];
const SPLIT=['मध्य पद तोड़ना: ax² + bx + c में ऐसी दो संख्याएँ खोजें जिनका योग b और गुणनफल a × c हो।','Splitting the middle term: for ax² + bx + c find two numbers whose sum is b and product is a × c.'];
const ID2=['सर्वसमिकाएँ: (x + a)(x + b) = x² + (a + b)x + ab;  (a + b)² = a² + 2ab + b²;  (a − b)² = a² − 2ab + b²;  (a + b)(a − b) = a² − b²','Identities: (x + a)(x + b) = x² + (a + b)x + ab;  (a + b)² = a² + 2ab + b²;  (a − b)² = a² − 2ab + b²;  (a + b)(a − b) = a² − b²'];
const ID3=['(x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx। ऋण वाले पद को उसके चिह्न समेत रखें।','(x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx. Keep each term with its sign.'];
const CUBE=['(x + y)³ = x³ + y³ + 3xy(x + y) = x³ + 3x²y + 3xy² + y³;  (x − y)³ = x³ − 3x²y + 3xy² − y³','(x + y)³ = x³ + y³ + 3xy(x + y) = x³ + 3x²y + 3xy² + y³;  (x − y)³ = x³ − 3x²y + 3xy² − y³'];
const XYZ=['x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx)। यदि x + y + z = 0, तो x³ + y³ + z³ = 3xyz।','x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx). If x + y + z = 0, then x³ + y³ + z³ = 3xyz.'];
const Y=['हाँ','Yes'],N=['नहीं','No'];

SX('9-maths-2','2.1',[
{n:'1',q:['निम्नलिखित व्यंजकों में कौन-कौन एक चर में बहुपद हैं और कौन-कौन नहीं हैं? कारण के साथ अपने उत्तर दीजिए।','Which of the following expressions are polynomials in one variable and which are not? State reasons for your answer.'],
 c:POLY,
 p:[
 {n:'(i)',q:'4x² − 3x + 7',s:[['घातें 2, 1, 0 सभी पूर्ण संख्याएँ; चर सिर्फ x','Powers 2, 1, 0 are all whole numbers; only one variable x']],a:['हाँ, एक चर x में बहुपद','Yes, polynomial in one variable x']},
 {n:'(ii)',q:'y² + √2',s:[['√2 सिर्फ एक संख्या (अचर) है; y की घात 2 पूर्ण संख्या','√2 is just a number (constant); power of y is 2, a whole number']],a:['हाँ, एक चर y में बहुपद','Yes, polynomial in one variable y']},
 {n:'(iii)',q:'3√t + t√2',s:[['3√t = 3t^{1|2}','t की घात {1|2} पूर्ण संख्या नहीं','power of t is {1|2}, not a whole number']],a:['नहीं, बहुपद नहीं','No, not a polynomial']},
 {n:'(iv)',q:'y + {2|y}',s:[['{2|y} = 2y^{−1}','घात −1 पूर्ण संख्या नहीं','power −1 is not a whole number']],a:['नहीं, बहुपद नहीं','No, not a polynomial']},
 {n:'(v)',q:'x^{10} + y³ + t^{50}',s:[['इसमें तीन चर x, y, t हैं','It has three variables x, y, t']],a:['एक चर में बहुपद नहीं (यह तीन चरों में बहुपद है)','Not a polynomial in one variable (it is a polynomial in three variables)']}]},
{n:'2',q:['निम्नलिखित में से प्रत्येक में x² का गुणांक लिखिए:','Write the coefficients of x² in each of the following:'],
 c:['गुणांक = पद में चर के साथ गुणा होने वाली संख्या (चिह्न समेत)।','Coefficient = the number multiplying the variable in a term (with its sign).'],
 p:[
 {n:'(i)',q:'2 + x² + x',s:['x² = 1·x²'],a:'1'},
 {n:'(ii)',q:'2 − x² + x³',s:[['−x² = (−1)·x²','चिह्न भी गिनें','count the sign too']],a:'−1'},
 {n:'(iii)',q:'{π|2}x² + x',s:[['x² के साथ {π|2} है','{π|2} multiplies x²']],a:'{π|2}'},
 {n:'(iv)',q:'√2x − 1',s:[['इसमें x² वाला पद है ही नहीं, यानी 0·x²','There is no x² term, i.e. 0·x²']],a:'0'}]},
{n:'3',q:['35 घात के द्विपद का और 100 घात के एकपदी का एक-एक उदाहरण दीजिए।','Give one example each of a binomial of degree 35, and of a monomial of degree 100.'],
 c:['एकपदी = 1 पद, द्विपद = 2 पद, त्रिपद = 3 पद। घात = चर की सबसे बड़ी घात।','Monomial = 1 term, binomial = 2 terms, trinomial = 3 terms. Degree = highest power of the variable.'],
 s:[['द्विपद (2 पद), सबसे बड़ी घात 35: x^{35} + 1','Binomial (2 terms), highest power 35: x^{35} + 1'],
  ['एकपदी (1 पद), घात 100: 5y^{100}','Monomial (1 term), degree 100: 5y^{100}']],
 a:['द्विपद: x^{35} + 1;  एकपदी: 5y^{100} (और भी उत्तर सही हो सकते हैं)','Binomial: x^{35} + 1;  monomial: 5y^{100} (other answers are also correct)']},
{n:'4',q:['निम्नलिखित बहुपदों में से प्रत्येक बहुपद की घात लिखिए:','Write the degree of each of the following polynomials:'],
 c:['घात = चर की सबसे बड़ी घात। अचर (जैसे 3) की घात 0 होती है।','Degree = highest power of the variable. A constant (like 3) has degree 0.'],
 p:[
 {n:'(i)',q:'5x³ + 4x² + 7x',s:[['घातें 3, 2, 1 में सबसे बड़ी 3','Largest of powers 3, 2, 1 is 3']],a:'3'},
 {n:'(ii)',q:'4 − y²',s:[['सबसे बड़ी घात 2','Highest power is 2']],a:'2'},
 {n:'(iii)',q:'5t − √7',s:[['t = t¹, √7 अचर है','t = t¹, √7 is a constant']],a:'1'},
 {n:'(iv)',q:'3',s:[['3 = 3x⁰','x⁰ = 1','']],a:'0'}]},
{n:'5',q:['बताइए कि निम्नलिखित बहुपदों में कौन-कौन बहुपद रैखिक हैं, कौन-कौन द्विघाती हैं और कौन-कौन त्रिघाती हैं:','Classify the following as linear, quadratic and cubic polynomials:'],
 c:['घात 1 = रैखिक, घात 2 = द्विघाती, घात 3 = त्रिघाती।','Degree 1 = linear, degree 2 = quadratic, degree 3 = cubic.'],
 p:[
 {n:'(i)',q:'x² + x',s:[['घात 2','Degree 2']],a:['द्विघाती','Quadratic']},
 {n:'(ii)',q:'x − x³',s:[['घात 3','Degree 3']],a:['त्रिघाती','Cubic']},
 {n:'(iii)',q:'y + y² + 4',s:[['घात 2','Degree 2']],a:['द्विघाती','Quadratic']},
 {n:'(iv)',q:'1 + x',s:[['घात 1','Degree 1']],a:['रैखिक','Linear']},
 {n:'(v)',q:'3t',s:[['घात 1','Degree 1']],a:['रैखिक','Linear']},
 {n:'(vi)',q:'r²',s:[['घात 2','Degree 2']],a:['द्विघाती','Quadratic']},
 {n:'(vii)',q:'7x³',s:[['घात 3','Degree 3']],a:['त्रिघाती','Cubic']}]}
]);

SX('9-maths-2','2.2',[
{n:'1',q:['निम्नलिखित पर बहुपद 5x − 4x² + 3 के मान ज्ञात कीजिए:','Find the value of the polynomial 5x − 4x² + 3 at'],
 c:['मान निकालना = x की जगह दी गई संख्या रखकर हल करना। ऋण संख्या कोष्ठक में रखें।','Finding the value = put the given number in place of x and simplify. Put negative numbers in brackets.'],
 p:[
 {n:'(i)',q:'x = 0',s:['5(0) − 4(0)² + 3','= 0 − 0 + 3 = 3'],a:'3'},
 {n:'(ii)',q:'x = −1',s:['5(−1) − 4(−1)² + 3',['= −5 − 4(1) + 3','(−1)² = 1',''],'= −5 − 4 + 3 = −6'],a:'−6',w:['(−1)² = +1 होता है, −1 नहीं।','(−1)² = +1, not −1.']},
 {n:'(iii)',q:'x = 2',s:['5(2) − 4(2)² + 3','= 10 − 16 + 3 = −3'],a:'−3'}]},
{n:'2',q:['निम्नलिखित बहुपदों में से प्रत्येक बहुपद के लिए p(0), p(1) और p(2) ज्ञात कीजिए:','Find p(0), p(1) and p(2) for each of the following polynomials:'],
 c:['p(1) का मतलब: x (या y, t) की जगह 1 रखें।','p(1) means: put 1 in place of x (or y, t).'],
 p:[
 {n:'(i)',q:'p(y) = y² − y + 1',s:['p(0) = 0 − 0 + 1 = 1','p(1) = 1 − 1 + 1 = 1','p(2) = 4 − 2 + 1 = 3'],a:'p(0) = 1, p(1) = 1, p(2) = 3'},
 {n:'(ii)',q:'p(t) = 2 + t + 2t² − t³',s:['p(0) = 2 + 0 + 0 − 0 = 2','p(1) = 2 + 1 + 2 − 1 = 4','p(2) = 2 + 2 + 2(4) − 8 = 2 + 2 + 8 − 8 = 4'],a:'p(0) = 2, p(1) = 4, p(2) = 4'},
 {n:'(iii)',q:'p(x) = x³',s:['p(0) = 0³ = 0','p(1) = 1³ = 1','p(2) = 2³ = 8'],a:'p(0) = 0, p(1) = 1, p(2) = 8'},
 {n:'(iv)',q:'p(x) = (x − 1)(x + 1)',s:['p(0) = (−1)(1) = −1','p(1) = (0)(2) = 0','p(2) = (1)(3) = 3'],a:'p(0) = −1, p(1) = 0, p(2) = 3'}]},
{n:'3',q:['सत्यापित कीजिए कि दिखाए गए मान निम्नलिखित स्थितियों में संगत बहुपद के शून्यक हैं:','Verify whether the following are zeroes of the polynomial, indicated against them.'],
 c:ZERO,
 p:[
 {n:'(i)',q:'p(x) = 3x + 1;  x = −{1|3}',s:['p(−{1|3}) = 3(−{1|3}) + 1 = −1 + 1 = 0'],a:['हाँ, −{1|3} शून्यक है','Yes, −{1|3} is a zero']},
 {n:'(ii)',q:'p(x) = 5x − π;  x = {4|5}',s:['p({4|5}) = 5({4|5}) − π = 4 − π',['4 − π ≠ 0','π ≈ 3.14, इसलिए 4 − π ≈ 0.86','π ≈ 3.14, so 4 − π ≈ 0.86']],a:['नहीं, {4|5} शून्यक नहीं है','No, {4|5} is not a zero']},
 {n:'(iii)',q:'p(x) = x² − 1;  x = 1, −1',s:['p(1) = 1² − 1 = 0','p(−1) = (−1)² − 1 = 1 − 1 = 0'],a:['हाँ, 1 और −1 दोनों शून्यक हैं','Yes, both 1 and −1 are zeroes']},
 {n:'(iv)',q:'p(x) = (x + 1)(x − 2);  x = −1, 2',s:['p(−1) = (0)(−3) = 0','p(2) = (3)(0) = 0'],a:['हाँ, दोनों शून्यक हैं','Yes, both are zeroes']},
 {n:'(v)',q:'p(x) = x²;  x = 0',s:['p(0) = 0² = 0'],a:['हाँ, 0 शून्यक है','Yes, 0 is a zero']},
 {n:'(vi)',q:'p(x) = lx + m;  x = −{m|l}',s:['p(−{m|l}) = l(−{m|l}) + m = −m + m = 0'],a:['हाँ, −{m|l} शून्यक है','Yes, −{m|l} is a zero']},
 {n:'(vii)',q:'p(x) = 3x² − 1;  x = −{1|√3}, {2|√3}',s:[['p(−{1|√3}) = 3 × {1|3} − 1 = 0','(−{1|√3})² = {1|3}',''],['p({2|√3}) = 3 × {4|3} − 1 = 4 − 1 = 3 ≠ 0','({2|√3})² = {4|3}','']],a:['−{1|√3} शून्यक है, पर {2|√3} शून्यक नहीं है','−{1|√3} is a zero, but {2|√3} is not a zero']},
 {n:'(viii)',q:'p(x) = 2x + 1;  x = {1|2}',s:['p({1|2}) = 2({1|2}) + 1 = 1 + 1 = 2 ≠ 0'],a:['नहीं, {1|2} शून्यक नहीं है (शून्यक −{1|2} है)','No, {1|2} is not a zero (the zero is −{1|2})']}]},
{n:'4',q:['निम्नलिखित स्थितियों में से प्रत्येक स्थिति में बहुपद का शून्यक ज्ञात कीजिए:','Find the zero of the polynomial in each of the following cases:'],
 c:['शून्यक के लिए बहुपद = 0 रखकर x निकालें।','For the zero, set the polynomial = 0 and solve for x.'],
 p:[
 {n:'(i)',q:'p(x) = x + 5',s:['x + 5 = 0','x = −5'],a:'−5'},
 {n:'(ii)',q:'p(x) = x − 5',s:['x − 5 = 0','x = 5'],a:'5'},
 {n:'(iii)',q:'p(x) = 2x + 5',s:['2x + 5 = 0','2x = −5','x = −{5|2}'],a:'−{5|2}'},
 {n:'(iv)',q:'p(x) = 3x − 2',s:['3x − 2 = 0','3x = 2','x = {2|3}'],a:'{2|3}'},
 {n:'(v)',q:'p(x) = 3x',s:['3x = 0','x = 0'],a:'0'},
 {n:'(vi)',q:'p(x) = ax, a ≠ 0',s:['ax = 0',['x = 0','a ≠ 0, इसलिए x = 0 ही होगा','a ≠ 0, so x must be 0']],a:'0'},
 {n:'(vii)',q:['p(x) = cx + d, c ≠ 0, c, d वास्तविक संख्याएँ','p(x) = cx + d, c ≠ 0, c, d are real numbers'],s:['cx + d = 0','cx = −d','x = −{d|c}'],a:'−{d|c}'}]}
]);

SX('9-maths-2','2.3',[
{n:'1',q:['बताइए कि निम्नलिखित बहुपदों में से किस बहुपद का एक गुणनखंड x + 1 है।','Determine which of the following polynomials has (x + 1) a factor:'],
 c:FT,
 p:[
 {n:'(i)',q:'x³ + x² + x + 1',s:['p(−1) = (−1)³ + (−1)² + (−1) + 1','= −1 + 1 − 1 + 1 = 0'],a:['हाँ, (x + 1) गुणनखंड है','Yes, (x + 1) is a factor']},
 {n:'(ii)',q:'x⁴ + x³ + x² + x + 1',s:['p(−1) = 1 − 1 + 1 − 1 + 1 = 1 ≠ 0'],a:['नहीं','No']},
 {n:'(iii)',q:'x⁴ + 3x³ + 3x² + x + 1',s:['p(−1) = 1 − 3 + 3 − 1 + 1 = 1 ≠ 0'],a:['नहीं','No']},
 {n:'(iv)',q:'x³ − x² − (2 + √2)x + √2',s:['p(−1) = −1 − 1 + (2 + √2) + √2','= −2 + 2 + 2√2 = 2√2 ≠ 0'],a:['नहीं','No']}],
 w:['सम घात पर (−1) धनात्मक और विषम घात पर ऋणात्मक होता है: (−1)⁴ = 1, (−1)³ = −1।','(−1) to an even power is positive and to an odd power is negative: (−1)⁴ = 1, (−1)³ = −1.']},
{n:'2',q:['गुणनखंड प्रमेय लागू करके बताइए कि निम्नलिखित स्थितियों में से प्रत्येक स्थिति में g(x), p(x) का एक गुणनखंड है या नहीं:','Use the Factor Theorem to determine whether g(x) is a factor of p(x) in each of the following cases:'],
 c:FT,
 p:[
 {n:'(i)',q:'p(x) = 2x³ + x² − 2x − 1,  g(x) = x + 1',s:[['x + 1 = 0 ⇒ x = −1','',''],'p(−1) = 2(−1) + 1 + 2 − 1 = 0'],a:['हाँ, g(x) गुणनखंड है','Yes, g(x) is a factor']},
 {n:'(ii)',q:'p(x) = x³ + 3x² + 3x + 1,  g(x) = x + 2',s:['x + 2 = 0 ⇒ x = −2','p(−2) = −8 + 12 − 6 + 1 = −1 ≠ 0'],a:['नहीं','No']},
 {n:'(iii)',q:'p(x) = x³ − 4x² + x + 6,  g(x) = x − 3',s:['x − 3 = 0 ⇒ x = 3','p(3) = 27 − 36 + 3 + 6 = 0'],a:['हाँ, g(x) गुणनखंड है','Yes, g(x) is a factor']}]},
{n:'3',q:['k का मान ज्ञात कीजिए जबकि निम्नलिखित स्थितियों में से प्रत्येक स्थिति में (x − 1), p(x) का एक गुणनखंड हो:','Find the value of k, if x − 1 is a factor of p(x) in each of the following cases:'],
 c:['(x − 1) गुणनखंड है, तो p(1) = 0 होगा। इस समीकरण से k निकालें।','If (x − 1) is a factor, then p(1) = 0. Solve this for k.'],
 p:[
 {n:'(i)',q:'p(x) = x² + x + k',s:['p(1) = 1 + 1 + k = 0','k = −2'],a:'k = −2'},
 {n:'(ii)',q:'p(x) = 2x² + kx + √2',s:['p(1) = 2 + k + √2 = 0','k = −(2 + √2)'],a:'k = −(2 + √2)'},
 {n:'(iii)',q:'p(x) = kx² − √2x + 1',s:['p(1) = k − √2 + 1 = 0','k = √2 − 1'],a:'k = √2 − 1'},
 {n:'(iv)',q:'p(x) = kx² − 3x + k',s:['p(1) = k − 3 + k = 0','2k = 3','k = {3|2}'],a:'k = {3|2}'}]},
{n:'4',q:['गुणनखंड ज्ञात कीजिए:','Factorise:'],
 c:SPLIT,
 p:[
 {n:'(i)',q:'12x² − 7x + 1',s:[['a × c = 12 × 1 = 12; योग −7: (−4) + (−3)','a × c = 12 × 1 = 12; sum −7: (−4) + (−3)'],'= 12x² − 4x − 3x + 1','= 4x(3x − 1) − 1(3x − 1)','= (3x − 1)(4x − 1)'],a:'(3x − 1)(4x − 1)'},
 {n:'(ii)',q:'2x² + 7x + 3',s:[['a × c = 6; योग 7: 6 + 1','a × c = 6; sum 7: 6 + 1'],'= 2x² + 6x + x + 3','= 2x(x + 3) + 1(x + 3)','= (x + 3)(2x + 1)'],a:'(x + 3)(2x + 1)'},
 {n:'(iii)',q:'6x² + 5x − 6',s:[['a × c = −36; योग 5: 9 + (−4)','a × c = −36; sum 5: 9 + (−4)'],'= 6x² + 9x − 4x − 6','= 3x(2x + 3) − 2(2x + 3)','= (2x + 3)(3x − 2)'],a:'(2x + 3)(3x − 2)'},
 {n:'(iv)',q:'3x² − x − 4',s:[['a × c = −12; योग −1: (−4) + 3','a × c = −12; sum −1: (−4) + 3'],'= 3x² − 4x + 3x − 4','= x(3x − 4) + 1(3x − 4)','= (3x − 4)(x + 1)'],a:'(3x − 4)(x + 1)'}],
 w:['अंत में उत्तर को गुणा करके जाँच लें कि मूल व्यंजक वापस आता है या नहीं।','At the end multiply your answer back to check that you get the original expression.']},
{n:'5',q:['गुणनखंड ज्ञात कीजिए:','Factorise:'],
 c:['त्रिघाती बहुपद: पहले 1, −1, 2, −2 … रखकर ऐसा a खोजें जिससे p(a) = 0 हो। तब (x − a) एक गुणनखंड है। फिर भाग देकर बचा द्विघाती बहुपद तोड़ें।','Cubic polynomial: try 1, −1, 2, −2 … to find a with p(a) = 0. Then (x − a) is a factor. Divide, then factorise the remaining quadratic.'],
 p:[
 {n:'(i)',q:'x³ − 2x² − x + 2',m:[
  {t:['गुणनखंड प्रमेय से','Using the factor theorem'],s:[['p(1) = 1 − 2 − 1 + 2 = 0','इसलिए (x − 1) गुणनखंड','so (x − 1) is a factor'],['x³ − 2x² − x + 2 = (x − 1)(x² − x − 2)','भाग देकर','by division'],['x² − x − 2 = x² − 2x + x − 2 = (x − 2)(x + 1)','मध्य पद तोड़कर','splitting the middle term'],'= (x − 1)(x + 1)(x − 2)'],a:'(x − 1)(x + 1)(x − 2)'},
  {t:['समूह बनाकर','By grouping'],s:['= x²(x − 2) − 1(x − 2)','= (x − 2)(x² − 1)',['= (x − 2)(x − 1)(x + 1)','x² − 1 = (x − 1)(x + 1)','']],a:'(x − 1)(x + 1)(x − 2)'}]},
 {n:'(ii)',q:'x³ − 3x² − 9x − 5',s:[['p(−1) = −1 − 3 + 9 − 5 = 0','इसलिए (x + 1) गुणनखंड','so (x + 1) is a factor'],['x³ − 3x² − 9x − 5 = (x + 1)(x² − 4x − 5)','भाग देकर','by division'],['x² − 4x − 5 = x² − 5x + x − 5 = (x − 5)(x + 1)','',''],'= (x + 1)(x + 1)(x − 5)'],a:'(x + 1)²(x − 5)'},
 {n:'(iii)',q:'x³ + 13x² + 32x + 20',s:[['p(−1) = −1 + 13 − 32 + 20 = 0','इसलिए (x + 1) गुणनखंड','so (x + 1) is a factor'],['= (x + 1)(x² + 12x + 20)','भाग देकर','by division'],['x² + 12x + 20 = x² + 10x + 2x + 20 = (x + 10)(x + 2)','',''],'= (x + 1)(x + 2)(x + 10)'],a:'(x + 1)(x + 2)(x + 10)'},
 {n:'(iv)',q:'2y³ + y² − 2y − 1',m:[
  {t:['गुणनखंड प्रमेय से','Using the factor theorem'],s:[['p(1) = 2 + 1 − 2 − 1 = 0','इसलिए (y − 1) गुणनखंड','so (y − 1) is a factor'],['= (y − 1)(2y² + 3y + 1)','भाग देकर','by division'],['2y² + 3y + 1 = 2y² + 2y + y + 1 = (y + 1)(2y + 1)','',''],'= (y − 1)(y + 1)(2y + 1)'],a:'(y − 1)(y + 1)(2y + 1)'},
  {t:['समूह बनाकर','By grouping'],s:['= y²(2y + 1) − 1(2y + 1)','= (2y + 1)(y² − 1)','= (2y + 1)(y − 1)(y + 1)'],a:'(y − 1)(y + 1)(2y + 1)'}]}]}
]);

SX('9-maths-2','2.4',[
{n:'1',q:['उपयुक्त सर्वसमिकाओं को प्रयोग करके निम्नलिखित गुणनफल ज्ञात कीजिए:','Use suitable identities to find the following products:'],
 c:ID2,
 p:[
 {n:'(i)',q:'(x + 4)(x + 10)',s:['= x² + (4 + 10)x + 4 × 10','= x² + 14x + 40'],a:'x² + 14x + 40'},
 {n:'(ii)',q:'(x + 8)(x − 10)',s:['= x² + (8 − 10)x + 8 × (−10)','= x² − 2x − 80'],a:'x² − 2x − 80'},
 {n:'(iii)',q:'(3x + 4)(3x − 5)',s:[['= (3x)² + (4 − 5)(3x) + 4 × (−5)','यहाँ x की जगह 3x','here 3x in place of x'],'= 9x² − 3x − 20'],a:'9x² − 3x − 20'},
 {n:'(iv)',q:'(y² + {3|2})(y² − {3|2})',s:[['= (y²)² − ({3|2})²','(a + b)(a − b) = a² − b²',''],'= y⁴ − {9|4}'],a:'y⁴ − {9|4}'},
 {n:'(v)',q:'(3 − 2x)(3 + 2x)',s:['= 3² − (2x)²','= 9 − 4x²'],a:'9 − 4x²'}]},
{n:'2',q:['सीधे गुणा किए बिना निम्नलिखित गुणनफलों के मान ज्ञात कीजिए:','Evaluate the following products without multiplying directly:'],
 c:['संख्या को 100 के पास वाले रूप (100 + a) में लिखें और सर्वसमिका लगाएँ।','Write each number near 100 as (100 + a) and use an identity.'],
 p:[
 {n:'(i)',q:'103 × 107',s:['= (100 + 3)(100 + 7)',['= 100² + (3 + 7) × 100 + 3 × 7','(x + a)(x + b) = x² + (a + b)x + ab',''],'= 10000 + 1000 + 21 = 11021'],a:'11021'},
 {n:'(ii)',q:'95 × 96',s:['= (100 − 5)(100 − 4)','= 100² + (−5 − 4) × 100 + (−5)(−4)','= 10000 − 900 + 20 = 9120'],a:'9120'},
 {n:'(iii)',q:'104 × 96',s:['= (100 + 4)(100 − 4)',['= 100² − 4²','(a + b)(a − b) = a² − b²',''],'= 10000 − 16 = 9984'],a:'9984'}]},
{n:'3',q:['उपयुक्त सर्वसमिकाएँ प्रयोग करके निम्नलिखित का गुणनखंडन कीजिए:','Factorise the following using appropriate identities:'],
 c:ID2,
 p:[
 {n:'(i)',q:'9x² + 6xy + y²',s:['= (3x)² + 2(3x)(y) + y²',['= (3x + y)²','a² + 2ab + b² = (a + b)²','']],a:'(3x + y)(3x + y)'},
 {n:'(ii)',q:'4y² − 4y + 1',s:['= (2y)² − 2(2y)(1) + 1²',['= (2y − 1)²','a² − 2ab + b² = (a − b)²','']],a:'(2y − 1)(2y − 1)'},
 {n:'(iii)',q:'x² − {y²|100}',s:['= x² − ({y|10})²',['= (x + {y|10})(x − {y|10})','a² − b² = (a + b)(a − b)','']],a:'(x + {y|10})(x − {y|10})'}]},
{n:'4',q:['उपयुक्त सर्वसमिकाओं को प्रयोग करके निम्नलिखित में से प्रत्येक का प्रसार कीजिए:','Expand each of the following, using suitable identities:'],
 c:ID3,
 p:[
 {n:'(i)',q:'(x + 2y + 4z)²',s:['= x² + (2y)² + (4z)² + 2(x)(2y) + 2(2y)(4z) + 2(4z)(x)','= x² + 4y² + 16z² + 4xy + 16yz + 8xz'],a:'x² + 4y² + 16z² + 4xy + 16yz + 8xz'},
 {n:'(ii)',q:'(2x − y + z)²',s:['= (2x)² + (−y)² + z² + 2(2x)(−y) + 2(−y)(z) + 2(z)(2x)','= 4x² + y² + z² − 4xy − 2yz + 4xz'],a:'4x² + y² + z² − 4xy − 2yz + 4xz'},
 {n:'(iii)',q:'(−2x + 3y + 2z)²',s:['= (−2x)² + (3y)² + (2z)² + 2(−2x)(3y) + 2(3y)(2z) + 2(2z)(−2x)','= 4x² + 9y² + 4z² − 12xy + 12yz − 8xz'],a:'4x² + 9y² + 4z² − 12xy + 12yz − 8xz'},
 {n:'(iv)',q:'(3a − 7b − c)²',s:['= (3a)² + (−7b)² + (−c)² + 2(3a)(−7b) + 2(−7b)(−c) + 2(−c)(3a)','= 9a² + 49b² + c² − 42ab + 14bc − 6ac'],a:'9a² + 49b² + c² − 42ab + 14bc − 6ac'},
 {n:'(v)',q:'(−2x + 5y − 3z)²',s:['= (−2x)² + (5y)² + (−3z)² + 2(−2x)(5y) + 2(5y)(−3z) + 2(−3z)(−2x)','= 4x² + 25y² + 9z² − 20xy − 30yz + 12xz'],a:'4x² + 25y² + 9z² − 20xy − 30yz + 12xz'},
 {n:'(vi)',q:'[{1|4}a − {1|2}b + 1]²',s:['= ({a|4})² + (−{b|2})² + 1² + 2({a|4})(−{b|2}) + 2(−{b|2})(1) + 2(1)({a|4})','= {a²|16} + {b²|4} + 1 − {ab|4} − b + {a|2}'],a:'{a²|16} + {b²|4} + 1 − {ab|4} − b + {a|2}'}],
 w:['(−y)² = +y² होता है, पर 2(2x)(−y) = −4xy। चिह्न ध्यान से लगाएँ।','(−y)² = +y², but 2(2x)(−y) = −4xy. Apply signs carefully.']},
{n:'5',q:['गुणनखंडन कीजिए:','Factorise:'],
 c:['(x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx को उल्टा पढ़ें। वर्ग वाले पदों से x, y, z पहचानें और 2xy वाले पदों के चिह्न से तय करें कि कौन-सा ऋण है।','Read (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx backwards. Find x, y, z from the square terms, and use the signs of the 2xy terms to decide which is negative.'],
 p:[
 {n:'(i)',q:'4x² + 9y² + 16z² + 12xy − 24yz − 16xz',s:[['= (2x)² + (3y)² + (−4z)² + 2(2x)(3y) + 2(3y)(−4z) + 2(−4z)(2x)','yz और xz वाले पद ऋण हैं, इसलिए z वाला पद ऋण लें','the yz and xz terms are negative, so take the z term negative'],'= (2x + 3y − 4z)²'],a:'(2x + 3y − 4z)(2x + 3y − 4z)'},
 {n:'(ii)',q:'2x² + y² + 8z² − 2√2xy + 4√2yz − 8xz',s:[['= (−√2x)² + y² + (2√2z)² + 2(−√2x)(y) + 2(y)(2√2z) + 2(2√2z)(−√2x)','xy और xz ऋण हैं, इसलिए x वाला पद ऋण लें','the xy and xz terms are negative, so take the x term negative'],'= (−√2x + y + 2√2z)²'],a:'(−√2x + y + 2√2z)(−√2x + y + 2√2z)'}]},
{n:'6',q:['निम्नलिखित घनों को प्रसारित रूप में लिखिए:','Write the following cubes in expanded form:'],
 c:CUBE,
 p:[
 {n:'(i)',q:'(2x + 1)³',s:['= (2x)³ + 3(2x)²(1) + 3(2x)(1)² + 1³','= 8x³ + 12x² + 6x + 1'],a:'8x³ + 12x² + 6x + 1'},
 {n:'(ii)',q:'(2a − 3b)³',s:['= (2a)³ − 3(2a)²(3b) + 3(2a)(3b)² − (3b)³','= 8a³ − 36a²b + 54ab² − 27b³'],a:'8a³ − 36a²b + 54ab² − 27b³'},
 {n:'(iii)',q:'[{3|2}x + 1]³',s:['= ({3x|2})³ + 3({3x|2})²(1) + 3({3x|2})(1)² + 1','= {27|8}x³ + {27|4}x² + {9|2}x + 1'],a:'{27|8}x³ + {27|4}x² + {9|2}x + 1'},
 {n:'(iv)',q:'[x − {2|3}y]³',s:['= x³ − 3x²({2y|3}) + 3x({2y|3})² − ({2y|3})³','= x³ − 2x²y + {4|3}xy² − {8|27}y³'],a:'x³ − 2x²y + {4|3}xy² − {8|27}y³'}]},
{n:'7',q:['उपयुक्त सर्वसमिकाएँ प्रयोग करके निम्नलिखित के मान ज्ञात कीजिए:','Evaluate the following using suitable identities:'],
 c:CUBE,
 p:[
 {n:'(i)',q:'(99)³',s:['= (100 − 1)³','= 100³ − 3(100)²(1) + 3(100)(1)² − 1³','= 1000000 − 30000 + 300 − 1','= 970299'],a:'970299'},
 {n:'(ii)',q:'(102)³',s:['= (100 + 2)³','= 100³ + 3(100)²(2) + 3(100)(2)² + 2³','= 1000000 + 60000 + 1200 + 8','= 1061208'],a:'1061208'},
 {n:'(iii)',q:'(998)³',s:['= (1000 − 2)³','= 1000³ − 3(1000)²(2) + 3(1000)(2)² − 2³','= 1000000000 − 6000000 + 12000 − 8','= 994011992'],a:'994011992'}]},
{n:'8',q:['निम्नलिखित में से प्रत्येक का गुणनखंडन कीजिए:','Factorise each of the following:'],
 c:['घन सर्वसमिका को उल्टा पढ़ें: a³ + 3a²b + 3ab² + b³ = (a + b)³ और a³ − 3a²b + 3ab² − b³ = (a − b)³।','Read the cube identity backwards: a³ + 3a²b + 3ab² + b³ = (a + b)³ and a³ − 3a²b + 3ab² − b³ = (a − b)³.'],
 p:[
 {n:'(i)',q:'8a³ + b³ + 12a²b + 6ab²',s:['= (2a)³ + 3(2a)²(b) + 3(2a)(b)² + b³','= (2a + b)³'],a:'(2a + b)³'},
 {n:'(ii)',q:'8a³ − b³ − 12a²b + 6ab²',s:['= (2a)³ − 3(2a)²(b) + 3(2a)(b)² − b³','= (2a − b)³'],a:'(2a − b)³'},
 {n:'(iii)',q:'27 − 125a³ − 135a + 225a²',s:['= 3³ − 3(3)²(5a) + 3(3)(5a)² − (5a)³','= (3 − 5a)³'],a:'(3 − 5a)³'},
 {n:'(iv)',q:'64a³ − 27b³ − 144a²b + 108ab²',s:['= (4a)³ − 3(4a)²(3b) + 3(4a)(3b)² − (3b)³','= (4a − 3b)³'],a:'(4a − 3b)³'},
 {n:'(v)',q:'27p³ − {1|216} − {9|2}p² + {1|4}p',s:['= (3p)³ − 3(3p)²({1|6}) + 3(3p)({1|6})² − ({1|6})³','= (3p − {1|6})³'],a:'(3p − {1|6})³'}]},
{n:'9',q:['सत्यापित कीजिए:','Verify:'],
 c:['दायाँ पक्ष गुणा करके खोलें और देखें कि बायाँ पक्ष आता है।','Multiply out the right side and see that it gives the left side.'],
 p:[
 {n:'(i)',q:'x³ + y³ = (x + y)(x² − xy + y²)',s:['दायाँ पक्ष = x(x² − xy + y²) + y(x² − xy + y²)','= x³ − x²y + xy² + x²y − xy² + y³',['= x³ + y³ = बायाँ पक्ष','x²y और xy² कट गए','x²y and xy² cancel']],a:['सत्यापित','Verified']},
 {n:'(ii)',q:'x³ − y³ = (x − y)(x² + xy + y²)',s:['दायाँ पक्ष = x(x² + xy + y²) − y(x² + xy + y²)','= x³ + x²y + xy² − x²y − xy² − y³','= x³ − y³ = बायाँ पक्ष'],a:['सत्यापित','Verified']}]},
{n:'10',q:['निम्नलिखित में से प्रत्येक का गुणनखंडन कीजिए:','Factorise each of the following:'],
 c:['x³ + y³ = (x + y)(x² − xy + y²);  x³ − y³ = (x − y)(x² + xy + y²)','x³ + y³ = (x + y)(x² − xy + y²);  x³ − y³ = (x − y)(x² + xy + y²)'],
 p:[
 {n:'(i)',q:'27y³ + 125z³',s:['= (3y)³ + (5z)³','= (3y + 5z)[(3y)² − (3y)(5z) + (5z)²]','= (3y + 5z)(9y² − 15yz + 25z²)'],a:'(3y + 5z)(9y² − 15yz + 25z²)'},
 {n:'(ii)',q:'64m³ − 343n³',s:['= (4m)³ − (7n)³','= (4m − 7n)[(4m)² + (4m)(7n) + (7n)²]','= (4m − 7n)(16m² + 28mn + 49n²)'],a:'(4m − 7n)(16m² + 28mn + 49n²)'}]},
{n:'11',q:['गुणनखंडन कीजिए: 27x³ + y³ + z³ − 9xyz','Factorise: 27x³ + y³ + z³ − 9xyz'],
 c:XYZ,
 s:[['= (3x)³ + y³ + z³ − 3(3x)(y)(z)','9xyz = 3 × 3x × y × z',''],
  '= (3x + y + z)[(3x)² + y² + z² − (3x)y − yz − z(3x)]',
  '= (3x + y + z)(9x² + y² + z² − 3xy − yz − 3xz)'],
 a:'(3x + y + z)(9x² + y² + z² − 3xy − yz − 3xz)'},
{n:'12',q:['सत्यापित कीजिए: x³ + y³ + z³ − 3xyz = {1|2}(x + y + z)[(x − y)² + (y − z)² + (z − x)²]','Verify that x³ + y³ + z³ − 3xyz = {1|2}(x + y + z)[(x − y)² + (y − z)² + (z − x)²]'],
 c:XYZ,
 s:[['(x − y)² + (y − z)² + (z − x)²','पहले कोष्ठक खोलें','open the bracket first'],
  '= (x² − 2xy + y²) + (y² − 2yz + z²) + (z² − 2zx + x²)',
  '= 2x² + 2y² + 2z² − 2xy − 2yz − 2zx',
  '= 2(x² + y² + z² − xy − yz − zx)',
  ['दायाँ पक्ष = {1|2}(x + y + z) × 2(x² + y² + z² − xy − yz − zx)','',''],
  '= (x + y + z)(x² + y² + z² − xy − yz − zx)',
  ['= x³ + y³ + z³ − 3xyz = बायाँ पक्ष','ऊपर वाली सर्वसमिका से','by the identity above']],
 a:['सत्यापित','Verified']},
{n:'13',q:['यदि x + y + z = 0 हो, तो दिखाइए कि x³ + y³ + z³ = 3xyz है।','If x + y + z = 0, show that x³ + y³ + z³ = 3xyz.'],
 c:XYZ,
 s:['x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx)',
  ['= 0 × (x² + y² + z² − xy − yz − zx) = 0','x + y + z = 0 रखा','put x + y + z = 0'],
  'x³ + y³ + z³ − 3xyz = 0','x³ + y³ + z³ = 3xyz'],
 a:['सिद्ध हुआ: x³ + y³ + z³ = 3xyz','Proved: x³ + y³ + z³ = 3xyz']},
{n:'14',q:['वास्तव में घनों का परिकलन किए बिना निम्नलिखित में से प्रत्येक का मान ज्ञात कीजिए:','Without actually calculating the cubes, find the value of each of the following:'],
 c:['पहले तीनों संख्याओं का योग देखें। योग 0 हो, तो x³ + y³ + z³ = 3xyz।','First add the three numbers. If the sum is 0, then x³ + y³ + z³ = 3xyz.'],
 p:[
 {n:'(i)',q:'(−12)³ + (7)³ + (5)³',s:[['−12 + 7 + 5 = 0','योग शून्य','sum is zero'],'= 3 × (−12) × 7 × 5','= −1260'],a:'−1260'},
 {n:'(ii)',q:'(28)³ + (−15)³ + (−13)³',s:[['28 − 15 − 13 = 0','योग शून्य','sum is zero'],'= 3 × 28 × (−15) × (−13)','= 3 × 28 × 195 = 16380'],a:'16380'}]},
{n:'15',q:['नीचे दिए गए आयतों, जिनमें उनके क्षेत्रफल दिए गए हैं, में से प्रत्येक की लंबाई और चौड़ाई के लिए संभव व्यंजक दीजिए:','Give possible expressions for the length and breadth of each of the following rectangles, in which their areas are given:'],
 c:['आयत का क्षेत्रफल = लंबाई × चौड़ाई। इसलिए क्षेत्रफल के दो गुणनखंड ही लंबाई और चौड़ाई हैं।','Area of rectangle = length × breadth. So the two factors of the area are the length and breadth.'],
 p:[
 {n:'(i)',q:['क्षेत्रफल: 25a² − 35a + 12','Area: 25a² − 35a + 12'],s:[['a × c = 300; योग −35: (−20) + (−15)','a × c = 300; sum −35: (−20) + (−15)'],'= 25a² − 20a − 15a + 12','= 5a(5a − 4) − 3(5a − 4)','= (5a − 4)(5a − 3)'],a:['लंबाई = 5a − 3, चौड़ाई = 5a − 4 (या उल्टा)','Length = 5a − 3, breadth = 5a − 4 (or the other way)']},
 {n:'(ii)',q:['क्षेत्रफल: 35y² + 13y − 12','Area: 35y² + 13y − 12'],s:[['a × c = −420; योग 13: 28 + (−15)','a × c = −420; sum 13: 28 + (−15)'],'= 35y² + 28y − 15y − 12','= 7y(5y + 4) − 3(5y + 4)','= (5y + 4)(7y − 3)'],a:['लंबाई = 5y + 4, चौड़ाई = 7y − 3 (या उल्टा)','Length = 5y + 4, breadth = 7y − 3 (or the other way)']}]},
{n:'16',q:['घनाभों (cuboids), जिनके आयतन नीचे दिए गए हैं, की विमाओं के लिए संभव व्यंजक क्या हैं?','What are the possible expressions for the dimensions of the cuboids whose volumes are given below?'],
 c:['घनाभ का आयतन = लंबाई × चौड़ाई × ऊँचाई। आयतन को तीन गुणनखंडों में तोड़ें।','Volume of cuboid = length × breadth × height. Break the volume into three factors.'],
 p:[
 {n:'(i)',q:['आयतन: 3x² − 12x','Volume: 3x² − 12x'],s:[['= 3x(x − 4) = 3 × x × (x − 4)','3x उभयनिष्ठ','3x is common']],a:['विमाएँ: 3, x और x − 4','Dimensions: 3, x and x − 4']},
 {n:'(ii)',q:['आयतन: 12ky² + 8ky − 20k','Volume: 12ky² + 8ky − 20k'],s:[['= 4k(3y² + 2y − 5)','4k उभयनिष्ठ','4k is common'],['3y² + 2y − 5 = 3y² + 5y − 3y − 5','a × c = −15; 5 + (−3) = 2',''],'= y(3y + 5) − 1(3y + 5) = (3y + 5)(y − 1)','= 4k(3y + 5)(y − 1)'],a:['विमाएँ: 4k, 3y + 5 और y − 1','Dimensions: 4k, 3y + 5 and y − 1']}]}
]);
})();
