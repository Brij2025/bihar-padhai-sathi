// Class 6 Maths (Ganita Prakash) Ch 3 Number Play: "Figure it Out" solutions
// Grid/number-line questions whose data is only in the book's picture are skipped. Source answers corrected where wrong (3.9 Q3, Q6).
(function(){
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});
const SC=['सुपरसेल (supercell) = वह खाना जिसकी संख्या अपने सभी पड़ोसी खानों (ऊपर, नीचे, बाएँ, दाएँ) से बड़ी हो।','A supercell is a cell whose number is bigger than all its neighbours (above, below, left, right).'];
const DS=['अंकों का योग (digit sum) = संख्या के सभी अंकों को जोड़ना। जैसे 176 → 1 + 7 + 6 = 14।','Digit sum = add all the digits of a number. E.g. 176 → 1 + 7 + 6 = 14.'];
const KP=['काप्रेकर प्रक्रिया: 4 अंकों (सब एक जैसे नहीं) से सबसे बड़ी और सबसे छोटी संख्या बनाकर घटाएँ, फिर उत्तर के साथ यही दोहराएँ। अंत में हमेशा 6174 मिलता है।','Kaprekar routine: from 4 digits (not all the same) make the largest and smallest numbers and subtract; repeat with the answer. You always reach 6174.'];
const EST=['अंकों की गिनती से अनुमान: सबसे छोटी 5 अंकीय संख्या 10000, सबसे बड़ी 99999। दो संख्याओं के योग/अंतर की सबसे छोटी और सबसे बड़ी सीमा देखकर बताएँ कि उत्तर कितने अंकों का हो सकता है।','Use limits: the smallest 5-digit number is 10000, the largest 99999. Check the smallest and largest possible sum/difference to decide how many digits the answer can have.'];

SX('6-maths-3',T('3.2','पृष्ठ 57–58','Pages 57–58'),[
{n:'3',q:['3 × 3 की तालिका में 100 से 1000 तक की संख्याएँ (बिना दोहराए) भरिए कि ज़्यादा से ज़्यादा सुपरसेल बनें।','Fill a 3 × 3 table with numbers from 100 to 1000 (no repeats) so that there are as many supercells as possible.'],
 c:SC,
 s:[['दो पड़ोसी खाने एक साथ सुपरसेल नहीं हो सकते (दोनों एक-दूसरे से बड़े नहीं हो सकते)।','Two neighbouring cells cannot both be supercells (each cannot be bigger than the other).'],['चारों कोने और बीच का खाना आपस में पड़ोसी नहीं हैं, इसलिए ये 5 खाने सुपरसेल बन सकते हैं।','The 4 corners and the centre are not neighbours of each other, so these 5 cells can all be supercells.'],['इन 5 खानों में बड़ी संख्याएँ (900, 950, 980, 990, 1000) और बाकी 4 में छोटी (100, 200, 300, 400) रखें।','Put big numbers (900, 950, 980, 990, 1000) in these 5 cells and small ones (100, 200, 300, 400) in the other 4.']],
 a:['अधिकतम 5 सुपरसेल','At most 5 supercells'],
 f:FIG(150,150,[['G',15,15,3,3,40],['P',[15,15,135,15,135,135,15,135]],['T',35,40,'990','m'],['T',75,40,'100','m'],['T',115,40,'980','m'],['T',35,80,'200','m'],['T',75,80,'1000','m'],['T',115,80,'300','m'],['T',35,120,'950','m'],['T',75,120,'400','m'],['T',115,120,'900','m']]),
 w:['पड़ोसी में तिरछे (कोने से कोने) खाने नहीं गिने जाते; सिर्फ़ ऊपर-नीचे-दाएँ-बाएँ।','Diagonal cells are not neighbours; only above, below, left and right.']},
{n:'6',q:['क्या आप तालिका ऐसे भर सकते हैं (बिना संख्या दोहराए) कि एक भी सुपरसेल न हो?','Can you fill a supercell table without repeating numbers such that there are no supercells?'],
 c:SC,
 s:[['तालिका की सबसे बड़ी संख्या अपने हर पड़ोसी से बड़ी होगी (संख्याएँ दोहराई नहीं गईं)।','The biggest number in the table is bigger than every neighbour (no repeats).'],['इसलिए सबसे बड़ी संख्या वाला खाना हमेशा सुपरसेल है।','So the cell with the biggest number is always a supercell.']],
 a:['नहीं, कम से कम एक सुपरसेल हमेशा होगा','No, there is always at least one supercell'],
 w:['सिर्फ़ एक उदाहरण देखकर "नहीं" न लिखें; कारण (सबसे बड़ी संख्या) बताएँ।','Do not just say "no"; give the reason (the biggest number).']},
{n:'7',q:['क्या सबसे बड़ी संख्या वाला खाना हमेशा सुपरसेल होगा? क्या सबसे छोटी संख्या वाला खाना सुपरसेल हो सकता है?','Will the cell with the largest number always be a supercell? Can the cell with the smallest number be a supercell?'],
 c:SC,
 s:[['सबसे बड़ी संख्या हर पड़ोसी से बड़ी है, इसलिए हमेशा सुपरसेल।','The largest number is bigger than all its neighbours, so it is always a supercell.'],['सबसे छोटी संख्या हर पड़ोसी से छोटी है, इसलिए कभी सुपरसेल नहीं।','The smallest number is smaller than all its neighbours, so it is never a supercell.']],
 a:['सबसे बड़ा: हाँ, हमेशा। सबसे छोटा: नहीं, कभी नहीं','Largest: yes, always. Smallest: no, never'],
 w:['1 × 1 जैसी तालिका (कोई पड़ोसी नहीं) सामान्य प्रश्न में नहीं गिनी जाती।','A 1 × 1 table (no neighbours) is not what the question means.']}
]);

SX('6-maths-3',T('3.4','पृष्ठ 60','Page 60'),[
{n:'1',q:['अंकों का योग 14 हो, ऐसी संख्याएँ: (a) कुछ और संख्याएँ लिखिए (b) सबसे छोटी संख्या (c) सबसे बड़ी 5 अंकीय संख्या (d) ऐसी संख्या कितनी बड़ी हो सकती है? क्या इससे बड़ी सम संख्या बना सकते हैं?','Numbers with digit sum 14: (a) write some more (b) the smallest such number (c) the largest 5-digit such number (d) how big can such a number be? Can you make a bigger even number?'],
 c:DS,
 p:[P('(a)',['उदाहरण','Examples'],['5 + 9 = 14,  6 + 8 = 14,  2 + 4 + 8 = 14,  7 + 7 + 0 = 14'],'59, 68, 248, 770'),
  P('(b)',['सबसे छोटी','Smallest'],[['1 अंक से 14 नहीं बनता (अधिकतम 9)','One digit cannot give 14 (max 9)'],['5 + 9 = 14','2 अंकों में दहाई का अंक जितना छोटा हो सके: 5','With 2 digits, keep the tens digit as small as possible: 5']],'59'),
  P('(c)',['सबसे बड़ी 5 अंकीय','Largest 5-digit'],[['9 + 5 + 0 + 0 + 0 = 14','सबसे बाएँ अंक को सबसे बड़ा रखें: 9, फिर बचा 5','Make the leftmost digit biggest: 9, then the leftover 5']],'95000'),
  P('(d)',['कितनी बड़ी?','How big?'],[['950000, 9500000, 95000000 …','अंत में शून्य जोड़ते जाएँ, योग 14 ही रहता है','Keep adding zeros at the end; the digit sum stays 14'],['9500000 = even','अंत में 0 है, इसलिए सम','It ends in 0, so it is even']],['कोई सीमा नहीं; हाँ, जैसे 9500000 (सम)','No limit; yes, e.g. 9500000 (even)'])],
 a:['(b) 59  (c) 95000  (d) अनगिनत बड़ी, सम भी','(b) 59  (c) 95000  (d) As big as you like, even ones too'],
 w:['सबसे छोटी संख्या 95 नहीं, 59 है; छोटा अंक बाएँ रखें।','The smallest is 59, not 95; put the smaller digit on the left.']},
{n:'2',q:['40 से 70 तक की संख्याओं के अंकों का योग निकालिए। क्या पैटर्न दिखता है?','Find the digit sums of the numbers from 40 to 70. What patterns do you see?'],
 c:DS,
 s:[['40 → 4,  41 → 5, …,  49 → 13','हर अगली संख्या पर योग 1 बढ़ता है','The sum goes up by 1 for each next number'],['50 → 5, …,  59 → 14','',''],['60 → 6, …,  69 → 15,  70 → 7','',''],['49 → 13,  50 → 5','दहाई बदलने पर योग 8 घट जाता है (9 हटता है, दहाई में 1 बढ़ता है)','When the tens change, the sum drops by 8 (9 goes away, tens go up by 1)']],
 a:['हर दहाई में योग 1-1 बढ़ता है; नई दहाई पर 8 घटता है','Within each ten the sum rises by 1; at a new ten it drops by 8'],
 w:['50 का योग 5 + 0 = 5 है, 14 नहीं; पिछली पंक्ति से न जोड़ें।','50 has digit sum 5 + 0 = 5, not 14.']},
{n:'3',q:['लगातार अंकों वाली 3 अंकीय संख्याओं (123, 234, …) के अंकों का योग निकालिए। पैटर्न क्या है? क्या यह आगे चलता है?','Find the digit sums of 3-digit numbers whose digits are consecutive (123, 234, …). What pattern? Does it continue?'],
 c:DS,
 s:[['123 → 6,  234 → 9,  345 → 12,  456 → 15,  567 → 18,  678 → 21,  789 → 24','',''],['6, 9, 12 … = 3 × 2, 3 × 3, 3 × 4 …','हर बार 3 बढ़ता है (तीनों अंक 1-1 बढ़ते हैं)','Goes up by 3 each time (all three digits go up by 1)'],['789 के बाद 8, 9, 10 संभव नहीं (10 एक अंक नहीं)।','After 789, 8-9-10 is not possible (10 is not a digit).']],
 a:['6, 9, 12, … 24 (3 के गुणज); 789 पर रुकता है','6, 9, 12, … 24 (multiples of 3); stops at 789'],
 w:['योग बीच वाले अंक का 3 गुना होता है: 456 → 3 × 5 = 15। इससे जाँचें।','The sum is 3 times the middle digit: 456 → 3 × 5 = 15. Use it to check.']}
]);

SX('6-maths-3',T('3.5–3.7','पृष्ठ 64–65','Pages 64–65'),[
{n:'1',q:['प्रतिभा ने 4, 7, 3, 2 से बड़ी संख्या 7432 और छोटी 2347 बनाई: अंतर 5085, योग 9779। अंक चुनिए कि (a) अंतर 5085 से बड़ा (b) अंतर 5085 से छोटा (c) योग 9779 से बड़ा (d) योग 9779 से छोटा हो।','Pratibha used 4, 7, 3, 2: largest 7432, smallest 2347; difference 5085, sum 9779. Choose digits so that (a) the difference is more than 5085 (b) less than 5085 (c) the sum is more than 9779 (d) less than 9779.'],
 c:['सबसे बड़ी संख्या = अंक घटते क्रम में; सबसे छोटी = बढ़ते क्रम में।','Largest number = digits in decreasing order; smallest = increasing order.'],
 s:[['7432 − 2347 = 5085,  7432 + 2347 = 9779','दी गई जानकारी की जाँच','Check the given values'],['(a) 5, 8, 3, 2: 8532 − 2358 = 6174 > 5085','',''],['(b) 4, 6, 3, 2: 6432 − 2346 = 4086 < 5085','',''],['(c) 5, 8, 3, 2: 8532 + 2358 = 10890 > 9779','',''],['(d) 4, 6, 3, 2: 6432 + 2346 = 8778 < 9779','','']],
 a:['(a) 6174 (b) 4086 (c) 10890 (d) 8778 (एक संभव उत्तर)','(a) 6174 (b) 4086 (c) 10890 (d) 8778 (one possible answer)'],
 w:['छोटी संख्या बनाते समय 0 को सबसे आगे न रखें।','Do not put 0 first when making the smallest number.']},
{n:'2',q:['सबसे छोटे और सबसे बड़े 5 अंकीय पैलिंड्रोम का योग और अंतर क्या है?','What is the sum and the difference of the smallest and largest 5-digit palindromes?'],
 c:['पैलिंड्रोम = आगे से और पीछे से पढ़ने पर एक जैसी संख्या, जैसे 12321।','A palindrome reads the same forwards and backwards, e.g. 12321.'],
 s:[['10001','सबसे छोटा (पहला अंक 0 नहीं हो सकता)','Smallest (first digit cannot be 0)'],['99999','सबसे बड़ा','Largest'],['99999 + 10001 = 110000','',''],['99999 − 10001 = 89998','','']],
 a:['योग 110000, अंतर 89998','Sum 110000, difference 89998'],
 w:['10000 पैलिंड्रोम नहीं है (उल्टा 00001)।','10000 is not a palindrome (reversed it is 00001).']},
{n:'3',q:['अभी समय 10:01 है। कितने मिनट बाद घड़ी फिर पैलिंड्रोम समय दिखाएगी? उसके बाद वाला?','The time now is 10:01. How many minutes until the clock shows the next palindromic time? And the one after that?'],
 c:['12 घंटे की घड़ी में पैलिंड्रोम समय: 01:10, 02:20, …, 10:01, 11:11, 12:21।','Palindromic times on a 12-hour clock: 01:10, 02:20, …, 10:01, 11:11, 12:21.'],
 s:[['10:01 → 11:11 = 70 min','1 घंटा 10 मिनट','1 hour 10 minutes'],['11:11 → 12:21 = 70 min','',''] ,['70 + 70 = 140 min','2 घंटे 20 मिनट, 10:01 से 12:21 तक','2 h 20 min, from 10:01 to 12:21']],
 a:['11:11 पर, 70 मिनट बाद; फिर 12:21 पर (10:01 से 140 मिनट बाद)','At 11:11, after 70 minutes; then 12:21 (140 minutes after 10:01)'],
 w:['10:10 पैलिंड्रोम नहीं है (उल्टा 01:01)।','10:10 is not a palindrome (reversed it is 01:01).']},
{n:'4',q:['5683 से शुरू करके काप्रेकर प्रक्रिया में कितने चक्कर बाद 6174 मिलता है?','How many rounds does 5683 take to reach the Kaprekar constant 6174?'],
 c:KP,
 s:['8653 − 3568 = 5085','8550 − 0558 = 7992','9972 − 2799 = 7173','7731 − 1377 = 6354','6543 − 3456 = 3087','8730 − 0378 = 8352','8532 − 2358 = 6174'],
 a:['7 चक्कर','7 rounds'],
 w:['हर चक्कर में नई संख्या के अंक फिर से क्रम में लगाएँ; पुरानी संख्या के नहीं।','Re-arrange the digits of the new number each round, not the old one.']}
]);

SX('6-maths-3',T('3.8','पृष्ठ 66–67','Pages 66–67'),[
{n:'2',q:['हमेशा, कभी-कभी या कभी नहीं? (a) 5 अंकीय + 5 अंकीय = 5 अंकीय (b) 4 अंकीय + 2 अंकीय = 4 अंकीय (c) 4 अंकीय + 2 अंकीय = 6 अंकीय (d) 5 अंकीय − 5 अंकीय = 5 अंकीय (e) 5 अंकीय − 2 अंकीय = 3 अंकीय','Always, sometimes or never? (a) 5-digit + 5-digit = 5-digit (b) 4-digit + 2-digit = 4-digit (c) 4-digit + 2-digit = 6-digit (d) 5-digit − 5-digit = 5-digit (e) 5-digit − 2-digit = 3-digit'],
 c:EST,
 p:[P('(a)',['5 + 5 → 5 अंकीय','5 + 5 → 5-digit'],['10000 + 10000 = 20000','99999 + 99999 = 199998'],['कभी-कभी','Sometimes']),
  P('(b)',['4 + 2 → 4 अंकीय','4 + 2 → 4-digit'],['1000 + 10 = 1010','9999 + 10 = 10009'],['कभी-कभी','Sometimes']),
  P('(c)',['4 + 2 → 6 अंकीय','4 + 2 → 6-digit'],[['9999 + 99 = 10098','सबसे बड़ा योग भी 5 अंकों का','Even the biggest sum has 5 digits']],['कभी नहीं','Never']),
  P('(d)',['5 − 5 → 5 अंकीय','5 − 5 → 5-digit'],['99999 − 10000 = 89999','98765 − 94321 = 4444'],['कभी-कभी','Sometimes']),
  P('(e)',['5 − 2 → 3 अंकीय','5 − 2 → 3-digit'],[['10000 − 99 = 9901','सबसे छोटा अंतर भी 4 अंकों का','Even the smallest difference has 4 digits']],['कभी नहीं','Never'])],
 a:['(a) कभी-कभी (b) कभी-कभी (c) कभी नहीं (d) कभी-कभी (e) कभी नहीं','(a) Sometimes (b) Sometimes (c) Never (d) Sometimes (e) Never'],
 w:['"कभी नहीं" साबित करने के लिए सबसे बड़ा/छोटा संभव मान जाँचें, एक उदाहरण काफ़ी नहीं।','To prove "never", check the largest/smallest possible value; one example is not enough.']}
]);

SX('6-maths-3',T('3.9–3.12','पृष्ठ 72–73','Pages 72–73'),[
{n:'3',q:['35,000 और 75,000 के बीच ऐसी 5 अंकीय संख्याएँ जिनके सभी अंक विषम हों। सबसे बड़ी, सबसे छोटी और 50,000 के सबसे पास वाली संख्या बताइए।','5-digit numbers between 35,000 and 75,000 with all digits odd. Find the largest, the smallest, and the one closest to 50,000.'],
 c:['विषम अंक: 1, 3, 5, 7, 9। संख्या में 0, 2, 4, 6, 8 कहीं नहीं आ सकते।','Odd digits: 1, 3, 5, 7, 9. The digits 0, 2, 4, 6, 8 cannot appear anywhere.'],
 s:[['पहला अंक 3, 5 या 7 हो सकता है।','The first digit can be 3, 5 or 7.'],['73999','सबसे बड़ी: 7 के बाद दूसरा अंक 5 से कम विषम: 3; बाकी 9','Largest: after 7 the second digit must be odd and below 5: 3; rest 9'],['35111','सबसे छोटी: 3 के बाद दूसरा अंक 5 या ज़्यादा: 5; बाकी 1','Smallest: after 3 the second digit must be 5 or more: 5; rest 1'],['51111 − 50000 = 1111,  50000 − 39999 = 10001','50,000 के पास: 5 से शुरू सबसे छोटी 51111','Closest to 50,000: the smallest one starting with 5 is 51111']],
 a:['सबसे बड़ी 73999, सबसे छोटी 35111, 50,000 के सबसे पास 51111','Largest 73999, smallest 35111, closest to 50,000 is 51111'],
 w:['74999 या 35001 गलत हैं; इनमें 4 और 0 सम अंक हैं।','74999 or 35001 are wrong; they contain the even digits 4 and 0.']},
{n:'6',q:['एक 5 अंकीय और दो 3 अंकीय संख्याएँ लिखिए जिनका योग 18,670 हो।','Write one 5-digit number and two 3-digit numbers whose sum is 18,670.'],
 c:EST,
 s:[['18000','5 अंकीय संख्या चुनें','Choose the 5-digit number'],['18670 − 18000 = 670','बाकी 670 को दो 3 अंकीय संख्याओं में बाँटें','Split the remaining 670 into two 3-digit numbers'],['670 = 100 + 570','',''],['18000 + 100 + 570 = 18670','जाँच','Check']],
 a:'18000 + 100 + 570 = 18670',
 m:[{t:['दूसरा उदाहरण','Another example'],s:['18670 − 17000 = 1670','1670 = 835 + 835','17000 + 835 + 835 = 18670'],a:'17000 + 835 + 835'}],
 w:['दोनों छोटी संख्याएँ 3 अंकों की होनी चाहिए; 18000 + 670 में सिर्फ़ एक है।','Both small numbers must have 3 digits; 18000 + 670 has only one.']},
{n:'8',q:['कोलाट्ज़ अनुमान 2 की घातों (जैसे 64) के लिए सही क्यों है?','Why is the Collatz conjecture correct for all powers of 2?'],
 c:['कोलाट्ज़ नियम: सम संख्या को 2 से भाग दें, विषम को 3 से गुणा करके 1 जोड़ें। अनुमान: अंत में हमेशा 1 आता है।','Collatz rule: halve an even number; for an odd number, multiply by 3 and add 1. Conjecture: you always reach 1.'],
 s:[['64 → 32 → 16 → 8 → 4 → 2 → 1','हर पद सम है, इसलिए बस आधा करते जाते हैं','Every term is even, so we just keep halving'],['2 की घात को आधा करने पर फिर 2 की घात मिलती है, जब तक 1 न आ जाए।','Halving a power of 2 gives another power of 2, until we reach 1.']],
 a:['2 की घातें हमेशा आधी होती रहती हैं और 1 पर पहुँचती हैं','Powers of 2 keep halving and reach 1'],
 w:['बीच में 3 × n + 1 का नियम कभी नहीं लगता, क्योंकि कोई विषम संख्या नहीं आती (1 से पहले)।','The 3n + 1 rule is never used, since no odd number appears before 1.']},
{n:'9',q:['100 से शुरू करके जाँचिए कि कोलाट्ज़ अनुमान सही है या नहीं।','Check if the Collatz conjecture holds for the starting number 100.'],
 c:['सम → ÷ 2, विषम → × 3 + 1।','Even → ÷ 2, odd → × 3 + 1.'],
 s:['100 → 50 → 25 → 76 → 38 → 19 → 58 → 29 → 88','88 → 44 → 22 → 11 → 34 → 17 → 52 → 26 → 13','13 → 40 → 20 → 10 → 5 → 16 → 8 → 4 → 2 → 1'],
 a:['हाँ, 25 कदमों में 1 पर पहुँचता है','Yes, it reaches 1 in 25 steps'],
 w:['विषम संख्या पर 3 से गुणा करके 1 जोड़ना न भूलें: 25 → 76 (75 नहीं)।','For odd numbers remember to add 1 after × 3: 25 → 76, not 75.']}
]);
})();
