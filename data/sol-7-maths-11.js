// Class 7 Maths (Ganita Prakash Part 2) Ch 3 Finding Common Ground (HCF, LCM): "Figure it Out" solutions
(function(){
const HC=['HCF (महत्तम समापवर्तक) = सबसे बड़ी संख्या जो सभी को पूरा बाँटे। अभाज्य गुणनखंड करके साझा अभाज्यों की सबसे छोटी घात का गुणा = HCF।','HCF (highest common factor) = the biggest number dividing all of them. Using prime factorisation: product of common primes with the smallest powers = HCF.'];
const LC=['LCM (लघुत्तम समापवर्त्य) = सबसे छोटी संख्या जो सभी का गुणज हो। अभाज्य गुणनखंड में हर अभाज्य की सबसे बड़ी घात का गुणा = LCM।','LCM (lowest common multiple) = the smallest number that is a multiple of all. Product of every prime with its highest power = LCM.'];
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});
const WH=['HCF में सबसे छोटी घात, LCM में सबसे बड़ी घात लेते हैं; इन्हें उलटना आम गलती है।','HCF uses the smallest power, LCM the highest; swapping them is a common mistake.'];

SX('7-maths-11',T('A','पृष्ठ 51–54','Pages 51–54'),[
{n:'1',q:['सभी गुणनखंड लिखिए: (a) 90 (b) 105 (c) 132 (d) 360 (e) 840','List all factors: (a) 90 (b) 105 (c) 132 (d) 360 (e) 840'],
 c:['गुणनखंड जोड़ों में ढूँढें: 1 × 90, 2 × 45, 3 × 30 ... जब तक जोड़े दोहराने न लगें।','Find factors in pairs: 1 × 90, 2 × 45, 3 × 30 ... until pairs repeat.'],
 p:[P('(a)','90',['1 × 90, 2 × 45, 3 × 30, 5 × 18, 6 × 15, 9 × 10'],'1, 2, 3, 5, 6, 9, 10, 15, 18, 30, 45, 90'),
  P('(b)','105',['1 × 105, 3 × 35, 5 × 21, 7 × 15'],'1, 3, 5, 7, 15, 21, 35, 105'),
  P('(c)','132',['1 × 132, 2 × 66, 3 × 44, 4 × 33, 6 × 22, 11 × 12'],'1, 2, 3, 4, 6, 11, 12, 22, 33, 44, 66, 132'),
  P('(d)','360',['360 = 2³ × 3² × 5 → (3 + 1)(2 + 1)(1 + 1) = 24'],'1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120, 180, 360'),
  P('(e)','840',['840 = 2³ × 3 × 5 × 7 → 4 × 2 × 2 × 2 = 32'],'1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 15, 20, 21, 24, 28, 30, 35, 40, 42, 56, 60, 70, 84, 105, 120, 140, 168, 210, 280, 420, 840')],
 a:['ऊपर हर संख्या के सभी गुणनखंड (360 के 24, 840 के 32)','All factors above (360 has 24, 840 has 32)'],
 w:['8, 24, 40 जैसे बीच के गुणनखंड छूट जाते हैं; जोड़ों से जाँचें।','Middle factors like 8, 24, 40 get missed; check with pairs.']},
{n:'2',q:['HCF निकालिए: (a) 50, 60 (b) 140, 275 (c) 77, 725 (d) 370, 592 (e) 81, 243','Find the HCF: (a) 50, 60 (b) 140, 275 (c) 77, 725 (d) 370, 592 (e) 81, 243'],
 c:HC,
 p:[P('(a)','50, 60',['50 = 2 × 5²,  60 = 2² × 3 × 5','2 × 5'],'10'),P('(b)','140, 275',['140 = 2² × 5 × 7,  275 = 5² × 11'],'5'),P('(c)','77, 725',['77 = 7 × 11,  725 = 5² × 29',['कोई साझा अभाज्य नहीं','No common prime']],'1'),P('(d)','370, 592',['370 = 2 × 5 × 37,  592 = 2⁴ × 37','2 × 37'],'74'),P('(e)','81, 243',['81 = 3⁴,  243 = 3⁵'],'81')],
 a:'10, 5, 1, 74, 81',
 w:WH},
{n:'3',q:['अभाज्य गुणनखंड से HCF: (a) 24, 180 (b) 42, 75, 24 (c) 240, 378 (d) 400, 2500 (e) 300, 800','HCF by prime factorisation: (a) 24, 180 (b) 42, 75, 24 (c) 240, 378 (d) 400, 2500 (e) 300, 800'],
 c:HC,
 p:[P('(a)','24, 180',['2³ × 3,  2² × 3² × 5','2² × 3'],'12'),P('(b)','42, 75, 24',['2 × 3 × 7,  3 × 5²,  2³ × 3'],'3'),P('(c)','240, 378',['2⁴ × 3 × 5,  2 × 3³ × 7','2 × 3'],'6'),P('(d)','400, 2500',['2⁴ × 5²,  2² × 5⁴','2² × 5²'],'100'),P('(e)','300, 800',['2² × 3 × 5²,  2⁵ × 5²','2² × 5²'],'100')],
 a:'12, 3, 6, 100, 100',
 w:WH},
{n:'4',q:['72 = 6 × 12 और 144 = 8 × 18 लिखा गया है। क्या इनमें 1 के अलावा साझा गुणनखंड है? अभाज्य गुणनखंड से जाँचिए।','72 = 6 × 12 and 144 = 8 × 18. Do they share a factor other than 1? Check with prime factorisation.'],
 c:HC,
 s:['72 = 2³ × 3²,  144 = 2⁴ × 3²','HCF = 2³ × 3² = 72'],
 a:['हाँ; HCF = 72 (72 खुद 144 का गुणनखंड है)','Yes; HCF = 72 (72 itself divides 144)'],
 w:['6 × 12 और 8 × 18 में कोई संख्या समान न दिखे तो भी साझा गुणनखंड हो सकते हैं; अभाज्य रूप में देखें।','Even if 6 × 12 and 8 × 18 show no common number, they can share factors; look at prime forms.']}
]);

SX('7-maths-11',T('B','पृष्ठ 58–59','Pages 58–59'),[
{n:'1',q:['LCM निकालिए: (a) 30, 72 (b) 36, 54 (c) 105, 195, 65 (d) 222, 370','Find the LCM: (a) 30, 72 (b) 36, 54 (c) 105, 195, 65 (d) 222, 370'],
 c:LC,
 p:[P('(a)','30, 72',['2 × 3 × 5,  2³ × 3²','2³ × 3² × 5'],'360'),P('(b)','36, 54',['2² × 3²,  2 × 3³','2² × 3³'],'108'),P('(c)','105, 195, 65',['3 × 5 × 7,  3 × 5 × 13,  5 × 13','3 × 5 × 7 × 13'],'1365'),P('(d)','222, 370',['2 × 3 × 37,  2 × 5 × 37','2 × 3 × 5 × 37'],'1110')],
 a:'360, 108, 1365, 1110',
 w:WH},
{n:'2',q:['HCF के बारे में क्या कह सकते हैं: (a) दो क्रमागत सम संख्याएँ (b) दो क्रमागत विषम संख्याएँ (c) दो सम संख्याएँ (d) दो क्रमागत संख्याएँ (e) दो सह-अभाज्य संख्याएँ','What can you say about the HCF of: (a) two consecutive even numbers (b) two consecutive odd numbers (c) two even numbers (d) two consecutive numbers (e) two co-prime numbers'],
 c:HC,
 p:[P('(a)',['क्रमागत सम','consecutive even'],['8, 10 → 2'],'2'),P('(b)',['क्रमागत विषम','consecutive odd'],['9, 11 → 1'],'1'),P('(c)',['दो सम','two even'],['12, 18 → 6;  4, 6 → 2'],['कम से कम 2','At least 2']),P('(d)',['क्रमागत','consecutive'],['7, 8 → 1'],'1'),P('(e)',['सह-अभाज्य','co-prime'],['4, 9 → 1'],'1')],
 a:'2;  1;  ≥ 2;  1;  1'},
{n:'3',q:['3 और 24 का LCM 24 है (एक संख्या ही LCM है)। ऐसे और जोड़े बताइए। कब ऐसा होता है?','The LCM of 3 and 24 is 24 (one of the numbers). Give more such pairs. When does this happen?'],
 c:LC,
 s:['2, 10 → 10;  4, 20 → 20;  6, 18 → 18;  5, 25 → 25',['जब बड़ी संख्या छोटी का गुणज हो','When the bigger number is a multiple of the smaller']],
 a:['जब b = k × a (k ≥ 2 पूर्ण संख्या), तब LCM = b','When b = k × a (k ≥ 2 a whole number), LCM = b']},
{n:'4',q:['LCM के बारे में क्या कह सकते हैं: (a) 3 के दो गुणज (b) दो क्रमागत सम संख्याएँ (c) दो क्रमागत संख्याएँ (d) दो सह-अभाज्य संख्याएँ','What can you say about the LCM of: (a) two multiples of 3 (b) two consecutive even numbers (c) two consecutive numbers (d) two co-prime numbers'],
 c:LC,
 p:[P('(a)',['3 के गुणज','multiples of 3'],['6, 15 → 30'],['LCM भी 3 का गुणज','The LCM is also a multiple of 3']),P('(b)',['क्रमागत सम','consecutive even'],['8, 10 → 40 = 80 ÷ 2;  4, 6 → 12 = 24 ÷ 2'],['गुणनफल ÷ 2 (क्योंकि HCF = 2)','Product ÷ 2 (because HCF = 2)']),P('(c)',['क्रमागत','consecutive'],['7, 8 → 56'],['गुणनफल','Their product']),P('(d)',['सह-अभाज्य','co-prime'],['5, 12 → 60'],['गुणनफल','Their product'])],
 a:['(a) 3 का गुणज (b) गुणनफल ÷ 2 (c) गुणनफल (d) गुणनफल','(a) a multiple of 3 (b) product ÷ 2 (c) product (d) product'],
 w:['क्रमागत सम संख्याओं का LCM उनका गुणनफल नहीं; 4 और 6 का LCM 12 है, 24 नहीं।','The LCM of consecutive even numbers is not their product; LCM of 4 and 6 is 12, not 24.']}
]);

SX('7-maths-11',T('C','पृष्ठ 63','Page 63'),[
{n:'2',q:['(a) क्या 5 × 7 × 11 × 11, 5 × 7 × 7 × 11 × 2 का गुणज है? (b) क्या यह उसका गुणनखंड है?','(a) Is 5 × 7 × 11 × 11 a multiple of 5 × 7 × 7 × 11 × 2? (b) Is it a factor of it?'],
 c:['A, B का गुणज तभी है जब B के सभी अभाज्य (उतनी ही घात तक) A में हों।','A is a multiple of B only if every prime of B (with its power) is in A.'],
 p:[P('(a)',['गुणज?','Multiple?'],[['पहली संख्या में 2 नहीं और 7 सिर्फ एक बार','The first number has no 2 and only one 7']],['नहीं','No']),P('(b)',['गुणनखंड?','Factor?'],[['पहली में 11 दो बार, दूसरी में एक बार','The first has 11 twice, the second only once']],['नहीं','No'])],
 a:['(a) नहीं (b) नहीं','(a) No (b) No']},
{n:'3',q:['HCF और LCM निकालिए: (a) 3 × 3 × 5 × 7 × 7 और 12 × 7 × 11 (b) 45 और 36','Find HCF and LCM: (a) 3 × 3 × 5 × 7 × 7 and 12 × 7 × 11 (b) 45 and 36'],
 c:HC,
 p:[P('(a)',['3² × 5 × 7² और 2² × 3 × 7 × 11','3² × 5 × 7² and 2² × 3 × 7 × 11'],['HCF = 3 × 7 = 21','LCM = 2² × 3² × 5 × 7² × 11 = 97020'],'HCF 21, LCM 97020'),P('(b)','45, 36',['45 = 3² × 5,  36 = 2² × 3²','HCF = 3² = 9,  LCM = 2² × 3² × 5 = 180'],'HCF 9, LCM 180')],
 a:'21, 97020;  9, 180',
 w:['12 को अभाज्य रूप (2² × 3) में बदलना न भूलें।','Do not forget to write 12 in prime form (2² × 3).']},
{n:'4',q:['ऐसी दो संख्याएँ बताइए जिनका HCF 1 और LCM 66 हो।','Find two numbers with HCF 1 and LCM 66.'],
 c:['HCF = 1 हो तो LCM = गुणनफल।','If HCF = 1, LCM = product.'],
 s:['66 = 2 × 3 × 11','6 × 11 = 66, HCF(6, 11) = 1'],
 a:['6 और 11 (या 2 और 33, या 3 और 22)','6 and 11 (or 2 and 33, or 3 and 22)']},
{n:'5',q:['एक ग्वाले के पास 200 से कम गायें हैं। वे 3, 5 या 7 दरवाज़ों में बराबर बँट जाती हैं। कितनी गायें?','A cowherd has fewer than 200 cows. They can be divided equally among 3, 5 or 7 gates. How many cows?'],
 c:LC,
 s:['LCM(3, 5, 7) = 105',['अगला गुणज 210 > 200','Next multiple 210 > 200']],
 a:['105 गायें','105 cows']},
{n:'6',q:['12 cm × 18 cm × 36 cm के डिब्बे में बिना खाली जगह के कौन-से घन भरे जा सकते हैं: 9 cm, 6 cm, 4 cm, 3 cm, 2 cm?','Which cubes fill a 12 cm × 18 cm × 36 cm box with no gaps: 9 cm, 6 cm, 4 cm, 3 cm, 2 cm?'],
 c:['घन की भुजा तीनों मापों को पूरा बाँटनी चाहिए, यानी HCF(12, 18, 36) = 6 का गुणनखंड।','The cube side must divide all three lengths, i.e. be a factor of HCF(12, 18, 36) = 6.'],
 s:['6: 12 ÷ 6, 18 ÷ 6, 36 ÷ 6 ✓','3 ✓,  2 ✓','9: 12 ÷ 9 ✗;  4: 18 ÷ 4 ✗'],
 a:['6 cm, 3 cm, 2 cm वाले घन','Cubes of 6 cm, 3 cm, 2 cm']},
{n:'7',q:['306 और 36 का सबसे बड़ा साझा भाजक कौन है: 36, 612, 18, 3, 2, 360?','Which is the largest common divisor of 306 and 36: 36, 612, 18, 3, 2, 360?'],
 c:HC,
 s:['306 = 2 × 3² × 17,  36 = 2² × 3²','HCF = 2 × 3² = 18'],
 a:'18'},
{n:'8',q:['वह सबसे छोटी संख्या जो 3, 4, 5, 7 से पूरी बँटे और 11 से भाग देने पर 10 शेष बचे।','The smallest number divisible by 3, 4, 5 and 7 that leaves remainder 10 when divided by 11.'],
 c:LC,
 s:['LCM(3, 4, 5, 7) = 420',['420 के गुणज जाँचें: 420, 840, 1260, 1680, 2100','Check multiples of 420: 420, 840, 1260, 1680, 2100'],['11 से शेष: 2, 4, 6, 8, 10','Remainders on 11: 2, 4, 6, 8, 10']],
 a:'2100'},
{n:'10',q:['दो अलग अभाज्य संख्याओं m और n का LCM कैसा होगा?','What can you say about the LCM of two different primes m and n?'],
 c:LC,
 s:[['m, n का कोई साझा गुणनखंड नहीं (1 के अलावा)','m, n share no factor except 1'],'LCM = m × n'],
 a:['LCM = m × n, जो दोनों संख्याओं से बड़ा है','LCM = m × n, which is greater than both numbers']},
{n:'11',q:['कुत्ता खरगोश से 150 फुट पीछे है। जब खरगोश 7 फुट कूदता है, कुत्ता 9 फुट कूदता है। कितनी छलाँगों में कुत्ता खरगोश को पकड़ेगा?','A dog is 150 ft behind a rabbit. Each time the rabbit leaps 7 ft, the dog leaps 9 ft. After how many leaps does the dog catch the rabbit?'],
 c:['हर छलाँग में दूरी कितनी घटती है, वह निकालें।','Find how much the gap shrinks with each leap.'],
 s:['9 − 7 = 2 ft','150 ÷ 2 = 75'],
 a:['75 छलाँग','75 leaps']},
{n:'12',q:['1, 2, 3, 4, 5, 6, 8, 9, 10 सभी का सबसे छोटा गुणज?','The smallest multiple of all of 1, 2, 3, 4, 5, 6, 8, 9, 10?'],
 c:LC,
 s:['8 = 2³, 9 = 3², 10 = 2 × 5','2³ × 3² × 5 = 360'],
 a:'360'},
{n:'13',q:['{8|15} + {1|20} + {7|36} + {11|63} + {1|21} का योग निकालिए।','Find {8|15} + {1|20} + {7|36} + {11|63} + {1|21}.'],
 c:['भिन्न जोड़ने के लिए हरों का LCM लें।','To add fractions, take the LCM of denominators.'],
 s:['LCM(15, 20, 36, 63, 21) = 2² × 3² × 5 × 7 = 1260','{672 + 63 + 245 + 220 + 60|1260} = {1260|1260}'],
 a:'1'}
]);
})();
