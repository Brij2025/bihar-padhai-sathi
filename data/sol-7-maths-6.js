// Class 7 Maths (Ganita Prakash Part 1) Ch 6 Number Play: "Figure it Out" solutions
(function(){
const PA=['सम (even) = 2 से पूरा बँटे; विषम (odd) = 2 से भाग देने पर 1 बचे। सम + सम = सम, विषम + विषम = सम, सम + विषम = विषम। घटाने में भी यही नियम।','Even = divisible by 2; odd = leaves remainder 1. Even + even = even, odd + odd = even, even + odd = odd. Subtraction follows the same rules.'];
const MS=['3 × 3 जादुई वर्ग: हर पंक्ति, स्तंभ और दोनों विकर्णों का योग बराबर (जादुई योग)। यदि बीच की संख्या m हो (और संख्याएँ समान अंतर वाली हों), तो जादुई योग = 3m। 1–9 वाला वर्ग: 2 7 6 / 9 5 1 / 4 3 8, योग 15।','3 × 3 magic square: every row, column and both diagonals have the same sum (magic sum). If the centre is m (numbers equally spaced), magic sum = 3m. The 1–9 square: 2 7 6 / 9 5 1 / 4 3 8, sum 15.'];
const VN=['विरहांक संख्याएँ: 1, 2, 3, 5, 8, 13, 21, ... हर संख्या = पिछली दो का योग।','Virahāṅka numbers: 1, 2, 3, 5, 8, 13, 21, ... each = sum of the previous two.'];
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});
const G=(a)=>FIG(150,150,[['P',[0,0,150,0,150,150,0,150]],['L',50,0,50,150],['L',100,0,100,150],['L',0,50,150,50],['L',0,100,150,100]].concat(a.map((v,i)=>['T',25+50*(i%3),31+50*Math.floor(i/3),String(v),'m',16])));

SX('7-maths-6',T('A','पृष्ठ 128','Page 128'),[
{n:'2',q:['लोग एक कतार में खड़े हैं; हर व्यक्ति बताता है कि उसके आगे कितने लोग उससे लंबे हैं। हमेशा सत्य, कभी-कभी सत्य या कभी सत्य नहीं? (a) जो 0 बोले वह सबसे लंबा है (b) सबसे लंबा व्यक्ति 0 बोलता है (c) पहला व्यक्ति 0 बोलता है (d) जो न पहला न आखिरी हो, वह 0 नहीं बोल सकता (e) सबसे बड़ी संख्या बोलने वाला सबसे छोटा है (f) 8 लोगों में सबसे बड़ी संख्या क्या हो सकती है?','People stand in a line; each calls out how many people in front are taller. Always true, only sometimes true, or never true? (a) A person who says 0 is the tallest (b) The tallest person says 0 (c) The first person says 0 (d) A person who is neither first nor last cannot say 0 (e) The person calling the largest number is the shortest (f) What is the largest number possible with 8 people?'],
 c:['हर व्यक्ति सिर्फ अपने आगे वालों को देखता है, पीछे वालों को नहीं।','Each person looks only at people in front, not behind.'],
 p:[P('(a)',['0 बोले = सबसे लंबा?','Says 0 = tallest?'],[['पहला व्यक्ति हमेशा 0 बोलता है, चाहे छोटा हो','The first person always says 0, even if short']],['कभी-कभी सत्य','Only sometimes true']),
  P('(b)',['सबसे लंबा 0 बोलता है?','Tallest says 0?'],[['उससे लंबा कोई नहीं','Nobody is taller']],['हमेशा सत्य','Always true']),
  P('(c)',['पहला 0 बोलता है?','First says 0?'],[['उसके आगे कोई नहीं','Nobody is in front']],['हमेशा सत्य','Always true']),
  P('(d)',['बीच वाला 0 नहीं बोल सकता?','Middle person cannot say 0?'],[['आगे सब छोटे हों तो बीच वाला भी 0 बोलेगा','If everyone in front is shorter, a middle person also says 0']],['कभी सत्य नहीं','Never true']),
  P('(e)',['सबसे बड़ी संख्या = सबसे छोटा?','Largest number = shortest?'],[['पीछे खड़ा मध्यम कद वाला भी, आगे ज़्यादा लंबे हों तो, सबसे बड़ी संख्या बोल सकता है','A medium-height person at the back with many taller people ahead can call the largest number']],['कभी-कभी सत्य','Only sometimes true']),
  P('(f)',['8 लोग','8 people'],[['आखिरी व्यक्ति के आगे 7 लोग, सब लंबे हों तो 7','The last person has 7 in front; if all are taller, 7']],'7')],
 a:['(a) कभी-कभी (b) हमेशा (c) हमेशा (d) कभी नहीं (e) कभी-कभी (f) 7','(a) Sometimes (b) Always (c) Always (d) Never (e) Sometimes (f) 7']}
]);

SX('7-maths-6',T('B','पृष्ठ 131','Page 131'),[
{n:'1',q:['योग सम है या विषम? (a) 2 सम + 2 विषम (b) 2 विषम + 3 सम (c) 5 सम (d) 8 विषम','Is the sum even or odd? (a) 2 even + 2 odd (b) 2 odd + 3 even (c) 5 evens (d) 8 odds'],
 c:PA,
 p:[P('(a)',['2 सम + 2 विषम','2 even + 2 odd'],[['विषम + विषम = सम; सम + सम = सम','odd + odd = even; even + even = even']],['सम','Even']),P('(b)',['2 विषम + 3 सम','2 odd + 3 even'],[['2 विषम का योग सम','Sum of 2 odds is even']],['सम','Even']),P('(c)',['5 सम','5 evens'],[['सम का योग हमेशा सम','Sum of evens is always even']],['सम','Even']),P('(d)',['8 विषम','8 odds'],[['विषमों के 4 जोड़े, हर जोड़ा सम','4 pairs of odds, each pair even']],['सम','Even'])],
 a:['सभी सम','All even'],
 w:['विषम संख्याओं की गिनती (सम या विषम) ही योग की समता तय करती है।','The count of odd numbers (even or odd) decides the parity of the sum.']},
{n:'2',q:['लकपा के गुल्लक में ₹1 के सिक्के विषम संख्या में, ₹5 के सिक्के विषम संख्या में और ₹10 के नोट सम संख्या में हैं। उसने कुल ₹205 गिने। क्या गलती हुई?','Lakpa has an odd number of ₹1 coins, an odd number of ₹5 coins and an even number of ₹10 notes. She counted ₹205 in total. Did she make a mistake?'],
 c:PA,
 s:[[['विषम × 1 = विषम','odd × 1 = odd'],'₹1 वाले','₹1 coins'],[['विषम × 5 = विषम','odd × 5 = odd'],'₹5 वाले','₹5 coins'],[['सम × 10 = सम','even × 10 = even'],'₹10 वाले','₹10 notes'],[['विषम + विषम + सम = सम','odd + odd + even = even'],'कुल','Total']],
 a:['हाँ, गलती है: कुल सम होना चाहिए, पर 205 विषम है।','Yes, a mistake: the total must be even, but 205 is odd.']},
{n:'3',q:['खाली भरिए (सम/विषम): (d) सम − सम (e) विषम − विषम (f) सम − विषम (g) विषम − सम','Fill in even/odd: (d) even − even (e) odd − odd (f) even − odd (g) odd − even'],
 c:PA,
 p:[P('(d)',['सम − सम','even − even'],['10 − 4 = 6'],['सम','Even']),P('(e)',['विषम − विषम','odd − odd'],['9 − 3 = 6'],['सम','Even']),P('(f)',['सम − विषम','even − odd'],['10 − 3 = 7'],['विषम','Odd']),P('(g)',['विषम − सम','odd − even'],['9 − 4 = 5'],['विषम','Odd'])],
 a:['सम, सम, विषम, विषम','Even, even, odd, odd']}
]);

SX('7-maths-6',T('C','पृष्ठ 136','Page 136'),[
{n:'1',q:['1–9 से कितने अलग 3 × 3 जादुई वर्ग बन सकते हैं?','How many different 3 × 3 magic squares can be made using 1–9?'],
 c:MS,
 f:G([2,7,6,9,5,1,4,3,8]),
 s:[['बीच में हमेशा 5; कोनों पर सम संख्याएँ','5 is always at the centre; even numbers at the corners'],['एक ही वर्ग को 4 तरह घुमा सकते हैं और हर बार दर्पण-प्रतिबिंब ले सकते हैं: 4 × 2 = 8','One square rotated 4 ways, each with its mirror image: 4 × 2 = 8']],
 a:['8 जादुई वर्ग (सब एक ही वर्ग के घुमाव/प्रतिबिंब)','8 magic squares (all rotations/reflections of one)']},
{n:'2',q:['2–10 से जादुई वर्ग बनाइए। 1–9 वाले से तुलना कीजिए।','Make a magic square using 2–10. Compare with the 1–9 square.'],
 c:MS,
 f:G([3,8,7,10,6,2,5,4,9]),
 s:[['1–9 वाले वर्ग की हर संख्या में 1 जोड़ें','Add 1 to every number of the 1–9 square'],['हर पंक्ति: 3 + 8 + 7 = 18','Each row: 3 + 8 + 7 = 18']],
 a:['ऊपर का वर्ग; जादुई योग 18 (15 + 3)','The square above; magic sum 18 (15 + 3)']},
{n:'3',q:['1–9 के जादुई वर्ग में (a) हर संख्या में 1 जोड़ें (b) हर संख्या को दुगुना करें — क्या वर्ग जादुई रहेगा? नया जादुई योग?','In the 1–9 magic square, (a) add 1 to each number (b) double each number — is it still magic? New magic sum?'],
 c:MS,
 p:[P('(a)',['+1','+1'],[['हर पंक्ति में 3 संख्याएँ, हर एक 1 बढ़ी: 15 + 3','Each line has 3 numbers, each up by 1: 15 + 3']],['हाँ, योग 18','Yes, sum 18']),P('(b)',['× 2','× 2'],['15 × 2 = 30'],['हाँ, योग 30','Yes, sum 30'])],
 a:['दोनों जादुई; योग 18 और 30','Both magic; sums 18 and 30']},
{n:'4',q:['और कौन-सी क्रियाएँ जादुई वर्ग को जादुई बनाए रखती हैं?','What other operations keep a magic square magic?'],
 c:MS,
 s:[['हर संख्या में एक ही संख्या जोड़ना/घटाना','Adding/subtracting the same number to every entry'],['हर संख्या को एक ही संख्या से गुणा करना','Multiplying every entry by the same number'],['वर्ग को घुमाना या उल्टा (दर्पण) करना','Rotating or reflecting the square']],
 a:['ऊपर की तीनों क्रियाएँ','The three operations above']},
{n:'5',q:['किन्हीं 9 क्रमागत संख्याओं से जादुई वर्ग बनाइए।','Make a magic square using any 9 consecutive numbers.'],
 c:MS,
 f:G([11,16,15,18,14,10,13,12,17]),
 s:[['उदाहरण 10–18: 1–9 वाले वर्ग की हर संख्या में 9 जोड़ें','Example 10–18: add 9 to every number of the 1–9 square'],'11 + 16 + 15 = 42 = 3 × 14'],
 a:['पहली संख्या a हो तो 1–9 वर्ग में (a − 1) जोड़ें','If the first number is a, add (a − 1) to the 1–9 square']},
]);

SX('7-maths-6',T('D','पृष्ठ 137','Page 137'),[
{n:'1',q:['बीच की संख्या 25 वाला जादुई वर्ग बनाइए। (सामान्य रूप का प्रयोग करें)','Make a magic square with 25 at the centre (use the generalised form).'],
 c:MS,
 f:G([22,27,26,29,25,21,24,23,28]),
 s:[['1–9 वर्ग में 20 जोड़ें (5 + 20 = 25)','Add 20 to the 1–9 square (5 + 20 = 25)'],'22 + 27 + 26 = 75 = 3 × 25'],
 a:['ऊपर का वर्ग, जादुई योग 75','The square above, magic sum 75']},
{n:'2–3',q:['बीच की संख्या m हो तो जादुई योग क्या है? फिर (a) हर संख्या में 1 जोड़ें (b) हर संख्या दुगुनी करें — तब?','If the centre is m, what is the magic sum? Then (a) add 1 to every term (b) double every term?'],
 c:MS,
 s:[['m − 1, m, m + 1 जैसी पंक्ति: योग 3m','A line like m − 1, m, m + 1: sum 3m'],['(a) 3m + 3 = 3(m + 1)','+1'],['(b) 2 × 3m = 6m = 3(2m)','× 2']],
 a:['3m;  (a) 3m + 3  (b) 6m','3m;  (a) 3m + 3  (b) 6m']},
{n:'4',q:['जादुई योग 60 वाला वर्ग बनाइए।','Make a magic square with magic sum 60.'],
 c:MS,
 f:G([17,22,21,24,20,16,19,18,23]),
 s:['3m = 60 ⇒ m = 20',['1–9 वर्ग में 15 जोड़ें','Add 15 to the 1–9 square'],'17 + 22 + 21 = 60 ✓'],
 a:['ऊपर का वर्ग (बीच में 20)','The square above (20 at centre)']},
{n:'5',q:['क्या 9 ऐसी संख्याओं से जादुई वर्ग बन सकता है जो क्रमागत न हों?','Can a magic square be made with 9 numbers that are not consecutive?'],
 c:MS,
 f:G([4,14,12,18,10,2,8,6,16]),
 s:[['1–9 वर्ग को 2 से गुणा करें: 2, 4, ..., 18','Multiply the 1–9 square by 2: 2, 4, ..., 18'],'4 + 14 + 12 = 30'],
 a:['हाँ, जैसे 2, 4, 6, ..., 18 (समान अंतर वाली संख्याएँ)','Yes, e.g. 2, 4, 6, ..., 18 (equally spaced numbers)']}
]);

SX('7-maths-6',T('E','पृष्ठ 143','Page 143'),[
{n:'1',q:['एक बल्ब ON है। उसका बटन 77 बार दबाया गया। अब बल्ब ON है या OFF?','A bulb is ON. Its switch is pressed 77 times. Is it ON or OFF now?'],
 c:['हर दबाने पर स्थिति बदलती है; सम बार दबाने पर वापस वही, विषम बार पर उल्टी।','Each press toggles; an even number of presses returns to the start, an odd number flips it.'],
 s:[['77 विषम है','77 is odd']],
 a:'OFF'},
{n:'4',q:['जादुई योग 0 वाला 3 × 3 जादुई वर्ग बनाइए (सभी संख्याएँ 0 नहीं)।','Make a 3 × 3 magic square with magic sum 0 (not all zeros).'],
 c:MS,
 f:G([-3,2,1,4,0,-4,-1,-2,3]),
 s:['3m = 0 ⇒ m = 0',['1–9 वर्ग की हर संख्या में से 5 घटाएँ','Subtract 5 from every number of the 1–9 square'],'−3 + 2 + 1 = 0,  −3 + 0 + 3 = 0'],
 a:['ऊपर का वर्ग','The square above']},
{n:'5',q:['योग सम या विषम: (a) विषम संख्या में सम संख्याएँ (b) सम संख्या में विषम संख्याएँ (c) सम संख्या में सम संख्याएँ (d) विषम संख्या में विषम संख्याएँ','Even or odd sum: (a) an odd number of even numbers (b) an even number of odd numbers (c) an even number of even numbers (d) an odd number of odd numbers'],
 c:PA,
 p:[P('(a)',['विषम गिनती के सम','odd count of evens'],['2 + 4 + 6 = 12'],['सम','Even']),P('(b)',['सम गिनती के विषम','even count of odds'],['1 + 3 = 4'],['सम','Even']),P('(c)',['सम गिनती के सम','even count of evens'],['2 + 4 = 6'],['सम','Even']),P('(d)',['विषम गिनती के विषम','odd count of odds'],['1 + 3 + 5 = 9'],['विषम','Odd'])],
 a:['सम, सम, सम, विषम','Even, even, even, odd']},
{n:'6',q:['1 से 100 तक की सभी संख्याओं का योग सम है या विषम?','Is the sum of all numbers from 1 to 100 even or odd?'],
 c:PA,
 s:[['1–100 में 50 विषम संख्याएँ; 50 सम है','50 odd numbers in 1–100; 50 is even'],['योग = {100 × 101|2} = 5050','Sum = {100 × 101|2} = 5050']],
 a:['सम (5050)','Even (5050)']},
{n:'7',q:['987 और 1597 क्रमागत विरहांक संख्याएँ हैं। अगली दो और पिछली दो लिखिए।','987 and 1597 are consecutive Virahāṅka numbers. Write the next two and the previous two.'],
 c:VN,
 s:['987 + 1597 = 2584','1597 + 2584 = 4181','1597 − 987 = 610','987 − 610 = 377'],
 a:['अगली: 2584, 4181;  पिछली: 610, 377','Next: 2584, 4181;  previous: 610, 377']},
{n:'8',q:['8 सीढ़ियाँ हैं; एक बार में 1 या 2 सीढ़ी चढ़ सकते हैं। कितने तरीके?','A staircase has 8 steps; you climb 1 or 2 steps at a time. How many ways?'],
 c:VN,
 s:['1, 2, 3, 5, 8, 13, 21, 34',['n सीढ़ियों के तरीके = (n − 1) और (n − 2) के तरीकों का योग','Ways for n steps = ways for (n − 1) + ways for (n − 2)']],
 a:['34 तरीके','34 ways']},
{n:'9',q:['20वीं विरहांक संख्या सम है या विषम?','Is the 20th Virahāṅka number even or odd?'],
 c:VN,
 s:['1, 2, 3, 5, 8, 13, ... : O, E, O, O, E, O, O, E, ...',['दूसरे पद से हर तीसरा पद सम: 2, 5, 8, 11, 14, 17, 20वाँ','From the 2nd term, every third term is even: 2nd, 5th, 8th, 11th, 14th, 17th, 20th'],['20वाँ पद = 10946','20th term = 10946']],
 a:['सम (10946)','Even (10946)']},
{n:'10',q:['सत्य या असत्य: (a) 4m − 1 हमेशा विषम है (b) सभी सम संख्याएँ 6j − 4 के रूप में (c) 2p + 1 और 2q − 1 दोनों सभी विषम संख्याएँ देते हैं (d) 2f + 3 सम और विषम दोनों देता है','True or false: (a) 4m − 1 is always odd (b) all even numbers are of the form 6j − 4 (c) 2p + 1 and 2q − 1 both describe all odd numbers (d) 2f + 3 gives both even and odd numbers'],
 c:PA,
 p:[P('(a)','4m − 1',[['4m सम, सम − 1 = विषम','4m is even, even − 1 = odd']],['सत्य','True']),P('(b)','6j − 4',['j = 1, 2, 3 → 2, 8, 14 ... (4, 6 missing)'],['असत्य','False']),P('(c)','2p + 1, 2q − 1',['p = 0, 1, 2 → 1, 3, 5;  q = 1, 2, 3 → 1, 3, 5'],['सत्य','True']),P('(d)','2f + 3',[['2f सम, सम + 3 = विषम','2f is even, even + 3 = odd']],['असत्य (हमेशा विषम)','False (always odd)'])],
 a:['(a) सत्य (b) असत्य (c) सत्य (d) असत्य','(a) True (b) False (c) True (d) False']}
]);
})();
