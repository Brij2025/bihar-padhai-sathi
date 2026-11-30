// Class 8 Maths (Ganita Prakash Part 2) Ch 6 Algebra Play (site chapter 13): "Figure it Out" solutions
(function(){
const PY=['संख्या-पिरामिड: हर खाने की संख्या = उसके ठीक नीचे के दो खानों का योग।','Number pyramid: each box = the sum of the two boxes just below it.'];
const AL=['अक्षर (चर) से सामान्य संख्या दिखाते हैं; फिर व्यंजक बनाकर सरल करते हैं — यह हर संख्या के लिए सिद्ध करता है।','A letter (variable) stands for any number; form an expression and simplify — this proves it for every number.'];
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});
// pyramid drawing: rows from bottom, each array of labels
const pyr=rows=>{const w=44,h=28,it=[],n=rows[0].length,W=n*w+20,H=rows.length*h+16;rows.forEach((r,i)=>r.forEach((v,j)=>{const x=10+i*w/2+j*w,y=H-8-(i+1)*h;it.push(['P',[x,y,x+w,y,x+w,y+h,x,y+h],i===rows.length-1?'f':''],['T',x+w/2,y+19,String(v),'m',13])}));return FIG(W,H,it)};

SX('8-maths-13',T(1,'संख्या पिरामिड','Number Pyramids'),[
{n:'1',q:['तीन पंक्तियों वाले पिरामिड की निचली पंक्ति a, b, c हो तो शिखर a + 2b + c होता है। शिखर ज्ञात कीजिए: (i) 4, 13, 8 (ii) 7, 11, 3 (iii) 10, 14, 25','In a 3-row pyramid with bottom a, b, c the top is a + 2b + c. Find the top for: (i) 4, 13, 8 (ii) 7, 11, 3 (iii) 10, 14, 25'],
 c:PY,f:pyr([['a','b','c'],['a+b','b+c'],['a+2b+c']]),
 p:[P('(i)','4, 13, 8',['4 + 2 × 13 + 8 = 38'],'38'),P('(ii)','7, 11, 3',['7 + 22 + 3 = 32'],'32'),P('(iii)','10, 14, 25',['10 + 28 + 25 = 63'],'63')],
 a:'38,  32,  63'},
{n:'2',q:['चार पंक्तियों वाले पिरामिड की निचली पंक्ति a, b, c, d हो तो शिखर का व्यंजक?','For a 4-row pyramid with bottom a, b, c, d, find the expression for the top.'],
 c:PY,fs:pyr([['a','b','c','d'],['a+b','b+c','c+d'],['a+2b+c','b+2c+d'],['a+3b+3c+d']]),
 s:['a + b,   b + c,   c + d','(a + b) + (b + c) = a + 2b + c,   b + 2c + d','(a + 2b + c) + (b + 2c + d) = a + 3b + 3c + d'],
 a:'a + 3b + 3c + d'},
{n:'3',q:['चार पंक्तियों वाले पिरामिड का शिखर: (i) 8, 19, 21, 13 (ii) 7, 18, 19, 6 (iii) 9, 7, 5, 11','Top of a 4-row pyramid: (i) 8, 19, 21, 13 (ii) 7, 18, 19, 6 (iii) 9, 7, 5, 11'],
 c:PY,
 p:[P('(i)','8, 19, 21, 13',['8 + 57 + 63 + 13 = 141'],'141'),P('(ii)','7, 18, 19, 6',['7 + 54 + 57 + 6 = 124'],'124'),P('(iii)','9, 7, 5, 11',['9 + 21 + 15 + 11 = 56'],'56')],
 a:'141,  124,  56'},
{n:'4',q:['तीन पंक्तियों वाले पिरामिड की निचली पंक्ति 1, 2, 3 लें। सभी संख्याएँ भरिए। आप क्या देखते हैं?','Take a 3-row pyramid with bottom 1, 2, 3. Fill all numbers. What do you notice?'],
 c:PY,fs:pyr([[1,2,3],[3,5],[8]]),
 s:['1 + 2 = 3,   2 + 3 = 5','3 + 5 = 8'],
 a:['1, 2, 3, 5, 8 — सभी विरहांक-फ़िबोनाची संख्याएँ हैं; शिखर 8।','1, 2, 3, 5, 8 — all Virahanka-Fibonacci numbers; top is 8.']},
{n:'5',q:['(i) चार पंक्तियों वाला पिरामिड, निचली पंक्ति 1, 2, 3, 5 — शिखर? (ii) 29 पंक्तियों वाला पिरामिड जिसकी निचली पंक्ति पहली 29 विरहांक संख्याएँ हों — शिखर?','(i) 4-row pyramid with bottom 1, 2, 3, 5 — top? (ii) 29-row pyramid with the first 29 Virahanka numbers at the bottom — top?'],
 c:['विरहांक-फ़िबोनाची क्रम: 1, 2, 3, 5, 8, 13, 21, … (हर संख्या = पिछली दो का योग)।','Virahanka-Fibonacci sequence: 1, 2, 3, 5, 8, 13, 21, … (each = sum of previous two).'],
 p:[{n:'(i)',q:'1, 2, 3, 5',fs:pyr([[1,2,3,5],[3,5,8],[8,13],[21]]),s:['3, 5, 8','8, 13','21'],a:['21 (7वीं संख्या)','21 (the 7th number)']},
  P('(ii)',['29 पंक्तियाँ','29 rows'],[['n पंक्तियों में शिखर = (2n − 1)वीं विरहांक संख्या','With n rows the top = the (2n − 1)th Virahanka number'],'2 × 29 − 1 = 57'],['57वीं संख्या = 591286729879','57th number = 591286729879'])],
 a:'21;   591286729879'},
{n:'6',q:['n पंक्तियों वाले पिरामिड की निचली पंक्ति पहली n विरहांक संख्याएँ हों, तो क्या दिखता है?','If an n-row pyramid has the first n Virahanka numbers at the bottom, what do you see?'],
 c:PY,s:[['दो क्रमागत विरहांक संख्याओं का योग अगली संख्या है, इसलिए हर पंक्ति भी विरहांक संख्याओं से बनती है।','The sum of two consecutive Virahanka numbers is the next one, so every row is also made of Virahanka numbers.'],['हर पंक्ति ऊपर जाने पर क्रम में 2 स्थान आगे बढ़ता है।','Each row up moves 2 places along the sequence.']],
 a:['सभी संख्याएँ विरहांक संख्याएँ; शिखर (2n − 1)वीं संख्या।','All numbers are Virahanka numbers; the top is the (2n − 1)th.']}
]);

SX('8-maths-13',T(2,'सबसे बड़ा गुणनफल','Largest Product'),[
{n:'1',q:['अंक 1, 3, 7 को □□ × □ में रखिए कि गुणनफल सबसे बड़ा हो।','Place the digits 1, 3, 7 in □□ × □ to get the largest product.'],
 c:['सभी क्रम आज़माकर गुणनफल की तुलना करें; अकेले गुणक में बड़ा अंक रखना अक्सर फ़ायदेमंद होता है।','Try every arrangement and compare; putting a big digit as the single multiplier usually helps.'],
 s:['31 × 7 = 217','13 × 7 = 91','71 × 3 = 213','73 × 1 = 73'],a:'31 × 7 = 217',
 w:['71 × 3 (213) लगभग बराबर है, पर 31 × 7 बड़ा है।','71 × 3 (213) is close, but 31 × 7 is larger.']},
{n:'2',q:['अंक 3, 5, 9 से □□ × □ का सबसे बड़ा गुणनफल?','Largest product □□ × □ with digits 3, 5, 9?'],
 c:['सब संभावनाएँ जाँचें।','Check all options.'],s:['53 × 9 = 477','35 × 9 = 315','93 × 5 = 465','95 × 3 = 285'],a:'53 × 9 = 477'}
]);

SX('8-maths-13',T(3,'अध्याय के अंत में','End of Chapter'),[
{n:'1',q:['दो-अंकीय संख्या और उसके उल्टे का अंतर 9 से भाग देने पर भागफल क्या आता है? क्यों?','Divide the difference between a 2-digit number and its reverse by 9. What is the quotient? Why?'],
 c:AL,s:[['संख्या = 10a + b, उल्टी = 10b + a','Number = 10a + b, reverse = 10b + a'],'(10a + b) − (10b + a) = 9a − 9b = 9(a − b)','9(a − b) ÷ 9 = a − b'],
 a:['भागफल = दोनों अंकों का अंतर (a − b)','Quotient = difference of the digits (a − b)']},
{n:'2',q:['दो-अंकीय संख्या और उसके उल्टे का योग किससे हमेशा विभाज्य है?','The sum of a 2-digit number and its reverse is always divisible by what?'],
 c:AL,s:['(10a + b) + (10b + a) = 11a + 11b = 11(a + b)'],a:['11 से (भागफल = अंकों का योग)','By 11 (quotient = sum of the digits)']},
{n:'3',q:['abc, bca और cab का योग किससे विभाज्य है?','The sum of abc, bca and cab is divisible by what?'],
 c:AL,s:['(100a + 10b + c) + (100b + 10c + a) + (100c + 10a + b)','= 111a + 111b + 111c = 111(a + b + c) = 3 × 37 × (a + b + c)',['उदाहरण: 123 + 231 + 312 = 666 = 111 × 6','Example: 123 + 231 + 312 = 666 = 111 × 6']],
 a:['111, 37 और 3 से (और a + b + c से)','By 111, 37 and 3 (and by a + b + c)']},
{n:'4',q:['तीन-अंकीय संख्या abc को दो बार लिखकर abcabc बनाइए। इसे 7, 11 और 13 से भाग दें। क्या मिलता है?','Write a 3-digit number abc twice to get abcabc. Divide it by 7, then 11, then 13. What do you get?'],
 c:AL,s:['abcabc = abc × 1000 + abc = abc × 1001','1001 = 7 × 11 × 13',['उदाहरण: 123123 ÷ 7 = 17589, ÷ 11 = 1599, ÷ 13 = 123','Example: 123123 ÷ 7 = 17589, ÷ 11 = 1599, ÷ 13 = 123']],
 a:['मूल संख्या abc वापस मिलती है।','You get back abc.']},
{n:'6',q:['एक बाड़े में घोड़े और मुर्गियाँ हैं: 55 सिर और 150 पैर। कितने घोड़े और कितनी मुर्गियाँ?','A pen has horses and hens: 55 heads and 150 legs. How many of each?'],
 c:AL,
 s:[['घोड़े = h, मुर्गियाँ = 55 − h','Horses = h, hens = 55 − h'],'4h + 2(55 − h) = 150','2h + 110 = 150 ⇒ h = 20',['मुर्गियाँ = 55 − 20 = 35','Hens = 55 − 20 = 35']],
 a:['20 घोड़े, 35 मुर्गियाँ','20 horses, 35 hens'],
 m:[{t:['बिना बीजगणित','Without algebra'],s:[['सभी को मुर्गी मानें: 55 × 2 = 110 पैर','Treat all as hens: 55 × 2 = 110 legs'],['बचे 40 पैर; हर घोड़ा 2 अतिरिक्त पैर देता है ⇒ 40 ÷ 2 = 20 घोड़े','40 legs left; each horse adds 2 ⇒ 40 ÷ 2 = 20 horses']],a:['20 घोड़े, 35 मुर्गियाँ','20 horses, 35 hens']}],
 w:['जाँच: 20 × 4 + 35 × 2 = 80 + 70 = 150 ✓','Check: 20 × 4 + 35 × 2 = 80 + 70 = 150 ✓']},
{n:'7',q:['माँ की उम्र बेटी की 5 गुना है। 6 वर्ष बाद माँ की उम्र बेटी की 3 गुना होगी। बेटी की उम्र?','A mother is 5 times as old as her daughter. In 6 years she will be 3 times as old. Find the daughter\'s age.'],
 c:AL,s:[['बेटी = d, माँ = 5d','Daughter = d, mother = 5d'],'5d + 6 = 3(d + 6)','5d + 6 = 3d + 18 ⇒ 2d = 12 ⇒ d = 6',['जाँच: 30 + 6 = 36 = 3 × 12 ✓','Check: 30 + 6 = 36 = 3 × 12 ✓']],
 a:['बेटी 6 वर्ष (माँ 30 वर्ष)','Daughter 6 years (mother 30)']},
{n:'10',q:['{1|3} = {1 + 3|5 + 7} = {1 + 3 + 5|7 + 9 + 11} = … क्यों? सामान्य रूप लिखिए।','{1|3} = {1 + 3|5 + 7} = {1 + 3 + 5|7 + 9 + 11} = … Why? Write the general form.'],
 c:['पहली n विषम संख्याओं का योग = n²।','The sum of the first n odd numbers is n².'],
 s:[['ऊपर: पहली n विषम संख्याएँ ⇒ n²','Top: first n odd numbers ⇒ n²'],['ऊपर + नीचे = पहली 2n विषम संख्याएँ ⇒ (2n)² = 4n²','Top + bottom = first 2n odd numbers ⇒ (2n)² = 4n²'],['नीचे = 4n² − n² = 3n²','Bottom = 4n² − n² = 3n²'],'{n²|3n²} = {1|3}'],
 a:'{n²|3n²} = {1|3}'},
{n:'11',q:['करीम के पास कुछ सिक्के हैं। जिन्न हर बार उसके सिक्के दोगुने करता है और बदले में 8 सिक्के लेता है। 3 बार बाद करीम के पास 0 सिक्के बचे। शुरू में कितने थे?','Karim has some coins. Each round a genie doubles them and takes 8 coins as fee. After 3 rounds Karim has 0. How many did he start with?'],
 c:AL,s:[['शुरू = x','Start = x'],'2x − 8,   2(2x − 8) − 8 = 4x − 24,   2(4x − 24) − 8 = 8x − 56','8x − 56 = 0 ⇒ x = 7',['जाँच: 7 → 6 → 4 → 0 ✓','Check: 7 → 6 → 4 → 0 ✓']],
 a:['7 सिक्के','7 coins'],
 m:[{t:['उल्टा चलकर','Working backwards'],s:[['अंत में 0 ⇒ फ़ीस से पहले 8 ⇒ दोगुना होने से पहले 4','End 0 ⇒ before fee 8 ⇒ before doubling 4'],['4 ⇒ 12 ⇒ 6;   6 ⇒ 14 ⇒ 7','4 ⇒ 12 ⇒ 6;   6 ⇒ 14 ⇒ 7']],a:['7 सिक्के','7 coins']}]}
]);
})();
