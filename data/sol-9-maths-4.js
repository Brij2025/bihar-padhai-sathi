// Class 9 Maths Ch 4 Linear Equations in Two Variables: NCERT exercise solutions (rationalised book)
(function(){
const STD=['दो चरों वाले रैखिक समीकरण का मानक रूप: ax + by + c = 0। सभी पद बाईं ओर लाएँ, दाईं ओर 0 रखें। जो चर न हो उसका गुणांक 0।','Standard form of a linear equation in two variables: ax + by + c = 0. Bring all terms to the left, keep 0 on the right. A missing variable has coefficient 0.'];
const SOLN=['हल = (x, y) का ऐसा जोड़ा जो समीकरण में रखने पर दोनों पक्ष बराबर कर दे। एक चर का कोई भी मान चुनें, दूसरा निकल आएगा।','Solution = a pair (x, y) that makes both sides equal when substituted. Choose any value for one variable and find the other.'];
SX('9-maths-4','4.1',[
{n:'1',q:['एक नोटबुक की कीमत एक कलम की कीमत से दो गुनी है। इस कथन को निरूपित करने के लिए दो चरों वाला एक रैखिक समीकरण लिखिए।','The cost of a notebook is twice the cost of a pen. Write a linear equation in two variables to represent this statement.'],
 c:['अज्ञात मात्राओं को x और y मानें, फिर शब्दों को समीकरण में बदलें।','Let the unknown quantities be x and y, then turn the words into an equation.'],
 s:[['मान लीजिए नोटबुक की कीमत = ₹ x और कलम की कीमत = ₹ y','Let the cost of a notebook = ₹ x and the cost of a pen = ₹ y'],
  ['x = 2y','नोटबुक = 2 × कलम','notebook = 2 × pen'],
  'x − 2y = 0'],
 a:'x − 2y = 0'},
{n:'2',q:['निम्नलिखित रैखिक समीकरणों को ax + by + c = 0 के रूप में व्यक्त कीजिए और प्रत्येक स्थिति में a, b और c के मान बताइए:','Express the following linear equations in the form ax + by + c = 0 and indicate the values of a, b and c in each case:'],
 c:STD,
 p:[
 {n:'(i)',q:'2x + 3y = 9.3~{5}',s:['2x + 3y − 9.3~{5} = 0'],a:'a = 2, b = 3, c = −9.3~{5}'},
 {n:'(ii)',q:'x − {y|5} − 10 = 0',s:['1·x + (−{1|5})y + (−10) = 0'],a:'a = 1, b = −{1|5}, c = −10'},
 {n:'(iii)',q:'−2x + 3y = 6',s:['−2x + 3y − 6 = 0'],a:'a = −2, b = 3, c = −6'},
 {n:'(iv)',q:'x = 3y',s:['x − 3y + 0 = 0'],a:'a = 1, b = −3, c = 0'},
 {n:'(v)',q:'2x = −5y',s:['2x + 5y + 0 = 0'],a:'a = 2, b = 5, c = 0'},
 {n:'(vi)',q:'3x + 2 = 0',s:[['3x + 0·y + 2 = 0','y नहीं है, इसलिए b = 0','no y, so b = 0']],a:'a = 3, b = 0, c = 2'},
 {n:'(vii)',q:'y − 2 = 0',s:[['0·x + 1·y − 2 = 0','x नहीं है, इसलिए a = 0','no x, so a = 0']],a:'a = 0, b = 1, c = −2'},
 {n:'(viii)',q:'5 = 2x',s:['5 − 2x = 0','−2x + 0·y + 5 = 0'],a:'a = −2, b = 0, c = 5'}],
 w:['पद को दूसरी ओर ले जाने पर चिह्न बदलता है: 2x + 3y = 9.3~{5} में c = −9.3~{5} होगा, +9.3~{5} नहीं।','A term changes sign when moved to the other side: in 2x + 3y = 9.3~{5}, c = −9.3~{5}, not +9.3~{5}.']}
]);
SX('9-maths-4','4.2',[
{n:'1',q:['निम्नलिखित विकल्पों में कौन-सा विकल्प सत्य है, और क्यों? y = 3x + 5 का (i) एक अद्वितीय हल है (ii) केवल दो हल हैं (iii) अपरिमित रूप से अनेक हल हैं।','Which one of the following options is true, and why? y = 3x + 5 has (i) a unique solution, (ii) only two solutions, (iii) infinitely many solutions.'],
 c:SOLN,
 s:[['x = 0 ⇒ y = 5;  x = 1 ⇒ y = 8;  x = 2 ⇒ y = 11 …','x के हर मान पर y का एक मान मिलता है','each value of x gives a value of y'],
  ['x के अनगिनत मान ले सकते हैं, इसलिए अनगिनत हल हैं।','x can take countless values, so there are countless solutions.']],
 a:['(iii) अपरिमित रूप से अनेक हल','(iii) infinitely many solutions']},
{n:'2',q:['निम्नलिखित समीकरणों में से प्रत्येक समीकरण के चार हल लिखिए:','Write four solutions for each of the following equations:'],
 c:SOLN,
 p:[
 {n:'(i)',q:'2x + y = 7',s:[['y = 7 − 2x','y को अलग किया','made y the subject'],'x = 0 ⇒ y = 7','x = 1 ⇒ y = 5','x = 2 ⇒ y = 3','x = 3 ⇒ y = 1'],a:'(0, 7), (1, 5), (2, 3), (3, 1)'},
 {n:'(ii)',q:'πx + y = 9',s:['y = 9 − πx','x = 0 ⇒ y = 9','x = 1 ⇒ y = 9 − π','x = 2 ⇒ y = 9 − 2π','x = −1 ⇒ y = 9 + π'],a:'(0, 9), (1, 9 − π), (2, 9 − 2π), (−1, 9 + π)'},
 {n:'(iii)',q:'x = 4y',s:['y = 0 ⇒ x = 0','y = 1 ⇒ x = 4','y = 2 ⇒ x = 8','y = −1 ⇒ x = −4'],a:'(0, 0), (4, 1), (8, 2), (−4, −1)'}]},
{n:'3',q:['बताइए कि निम्नलिखित हलों में कौन-कौन समीकरण x − 2y = 4 के हल हैं और कौन-कौन हल नहीं हैं:','Check which of the following are solutions of the equation x − 2y = 4 and which are not:'],
 c:SOLN,
 p:[
 {n:'(i)',q:'(0, 2)',s:['0 − 2(2) = −4 ≠ 4'],a:['हल नहीं है','Not a solution']},
 {n:'(ii)',q:'(2, 0)',s:['2 − 2(0) = 2 ≠ 4'],a:['हल नहीं है','Not a solution']},
 {n:'(iii)',q:'(4, 0)',s:['4 − 2(0) = 4 = 4'],a:['हल है','Is a solution']},
 {n:'(iv)',q:'(√2, 4√2)',s:['√2 − 2(4√2) = √2 − 8√2 = −7√2 ≠ 4'],a:['हल नहीं है','Not a solution']},
 {n:'(v)',q:'(1, 1)',s:['1 − 2(1) = −1 ≠ 4'],a:['हल नहीं है','Not a solution']}]},
{n:'4',q:['k का मान ज्ञात कीजिए जबकि x = 2, y = 1 समीकरण 2x + 3y = k का एक हल हो।','Find the value of k, if x = 2, y = 1 is a solution of the equation 2x + 3y = k.'],
 c:['हल है, तो x और y रखने पर समीकरण सही होगा।','If it is a solution, putting x and y makes the equation true.'],
 s:['2(2) + 3(1) = k','4 + 3 = k','k = 7'],
 a:'k = 7'}
]);
})();
