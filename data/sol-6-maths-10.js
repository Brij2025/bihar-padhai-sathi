// Class 6 Maths (Ganita Prakash) Ch 10 The Other Side of Zero: "Figure it Out" solutions
// Picture-only items (floor diagrams, token pictures, height cross-section, grids) are skipped. Source errors corrected
// (p.245 Q2(a) = +3; p.249 Q1(b) = +2; dice Q3 list; years use present year 2026; cards Q7 reach exactly −30).
(function(){
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});
const IN=['पूर्णांक (integers): …, −3, −2, −1, 0, +1, +2, … बेला की इमारत में + = ऊपर की मंज़िलें, − = ज़मीन के नीचे। धनात्मक जोड़ना = ऊपर जाना, ऋणात्मक जोड़ना = नीचे जाना।','Integers: …, −3, −2, −1, 0, +1, +2, … In Bela’s building, + means floors above ground, − means below. Adding a positive moves up, adding a negative moves down.'];
const SB=['घटाना = "कितना चलें कि दूसरी से पहली पर पहुँचें"। ऋणात्मक घटाना = धनात्मक जोड़ना: a − (−b) = a + b। धनात्मक घटाना = ऋणात्मक जोड़ना: a − (+b) = a + (−b)।','Subtracting a negative = adding a positive: a − (−b) = a + b. Subtracting a positive = adding a negative: a − (+b) = a + (−b).'];
const NL=['संख्या रेखा पर दाईं ओर वाली संख्या बड़ी होती है। हर ऋणात्मक संख्या 0 से छोटी और हर धनात्मक से छोटी होती है।','On the number line, the number to the right is bigger. Every negative number is less than 0 and less than every positive number.'];
const TK=['टोकन मॉडल: (+) और (−) का एक जोड़ा = 0 (शून्य जोड़ा)। जोड़ने में जोड़े हटाएँ; घटाने में ज़रूरत हो तो शून्य जोड़े डालकर टोकन निकालें।','Token model: one (+) and one (−) make 0 (a zero pair). When adding, cancel pairs; when subtracting, add zero pairs if needed, then take tokens out.'];
const NUM=(a,b)=>{const it=[['L',10,30,250,30]];for(let v=a;v<=b;v++){const x=Math.round(130+(v-(a+b)/2)*(240/(b-a)));it.push(['L',x,25,x,35],['T',x,50,String(v),'m',11])}return it};

SX('6-maths-10',T('10.1','पृष्ठ 245–247','Pages 245–247'),[
{n:'1 (p.245)',q:['आप मंज़िल +2 से चलकर −3 बटन दबाते हैं। कहाँ पहुँचेंगे? व्यंजक लिखिए।','You start at Floor +2 and press −3. Where will you reach? Write the expression.'],
 c:IN,s:[['(+2) + (−3) = −1','3 मंज़िल नीचे: +1, 0, −1','3 floors down: +1, 0, −1']],a:['मंज़िल −1','Floor −1'],
 f:FIG(260,60,[...NUM(-3,3),['O',[210,24,190,12,110,12,90,24]],['O',[96,14,90,24,101,24]],['D',210,30],['D',90,30]]),
 w:['0 (भूतल) को भी एक मंज़िल गिनें।','Count 0 (ground floor) as a floor too.']},
{n:'2 (p.245)',q:['हल कीजिए: (a) (−1) + (+4) (b) (+4) + (+1) (c) (+4) + (−3) (d) (−1) + (+2) (e) (−1) + (+1) (f) 0 + (+2) (g) 0 + (−2)','Evaluate: (a) (−1) + (+4) (b) (+4) + (+1) (c) (+4) + (−3) (d) (−1) + (+2) (e) (−1) + (+1) (f) 0 + (+2) (g) 0 + (−2)'],
 c:IN,s:['(a) (−1) + (+4) = +3','(b) (+4) + (+1) = +5','(c) (+4) + (−3) = +1','(d) (−1) + (+2) = +1','(e) (−1) + (+1) = 0','(f) 0 + (+2) = +2','(g) 0 + (−2) = −2'],
 a:'+3,  +5,  +1,  +1,  0,  +2,  −2',
 w:['(a) में −1 से 4 ऊपर: 0, 1, 2, 3 → +3 (+5 नहीं)।','In (a), 4 up from −1: 0, 1, 2, 3 → +3 (not +5).']},
{n:'3 (p.245)',q:['अलग-अलग मंज़िलों से शुरू करके मंज़िल −5 पर पहुँचने के बटन बताइए (जैसे +2 से −7)।','Starting from different floors, find the button that takes you to Floor −5 (e.g. start at +2, press −7).'],
 c:IN,s:['(+2) + (−7) = −5','(+3) + (−8) = −5','(0) + (−5) = −5','(−1) + (−4) = −5','(−8) + (+3) = −5'],
 a:['अनगिनत तरीके, जैसे (+3) + (−8), (−1) + (−4), (−8) + (+3)','Infinitely many, e.g. (+3) + (−8), (−1) + (−4), (−8) + (+3)'],
 w:['नीचे की मंज़िल से भी शुरू कर सकते हैं; तब + बटन दबाना पड़ सकता है।','You can start below too; then you may need a + button.']},
{n:'1 (p.246)',q:['हल कीजिए: (a) (+1) + (+4) (b) (+4) + (+1) (c) (+4) + (−3) + (−2) (d) (−1) + (+2) + (−3)','Evaluate: (a) (+1) + (+4) (b) (+4) + (+1) (c) (+4) + (−3) + (−2) (d) (−1) + (+2) + (−3)'],
 c:IN,s:['(a) +5','(b) +5',['(c) (+4) + (−3) = +1,  (+1) + (−2) = −1','',''],['(d) (−1) + (+2) = +1,  (+1) + (−3) = −2','','']],
 a:'+5,  +5,  −1,  −2',
 w:['(a) और (b) बराबर हैं: जोड़ में क्रम बदलने से उत्तर नहीं बदलता।','(a) and (b) are equal: order does not matter in addition.']},
{n:'1–2 (p.247)',q:['< या > भरिए: (a) −2 ? +5 (b) −5 ? +4 (c) −5 ? −3 (d) +6 ? −6 (e) 0 ? −4 (f) 0 ? +4 (g) −10 ? −12 (h) +17 ? −10 (i) 0 ? −20 (j) +9 ? −9 (k) −25 ? −7 (l) +15 ? −17','Fill < or >: (a) −2 ? +5 (b) −5 ? +4 (c) −5 ? −3 (d) +6 ? −6 (e) 0 ? −4 (f) 0 ? +4 (g) −10 ? −12 (h) +17 ? −10 (i) 0 ? −20 (j) +9 ? −9 (k) −25 ? −7 (l) +15 ? −17'],
 c:NL,s:['(a) <  (b) <  (c) <  (d) >  (e) >  (f) <','(g) >  (h) >  (i) >  (j) >  (k) <  (l) >',['−10 > −12','−10, −12 से दाईं ओर है (ज़मीन से कम नीचे)','−10 is to the right of −12 (less far below ground)']],
 a:['ऊपर देखें','See above'],
 w:['−12, −10 से बड़ा नहीं है; ऋणात्मक में 0 से ज़्यादा दूर = छोटा।','−12 is not bigger than −10; further below 0 means smaller.']}
]);

SX('6-maths-10',T('10.1','पृष्ठ 249–254','Pages 249–254'),[
{n:'1 (p.249)',q:['हल कीजिए: (a) (+1) − (+4) (b) (0) − (−2) (c) (+4) − (+1) (d) (0) − (+2) (e) (+4) − (−3) (f) (−4) − (−3) (g) (−1) − (+2) (h) (−2) − (−2) (i) (−1) − (+1) (j) (+3) − (−3)','Evaluate: (a) (+1) − (+4) (b) (0) − (−2) (c) (+4) − (+1) (d) (0) − (+2) (e) (+4) − (−3) (f) (−4) − (−3) (g) (−1) − (+2) (h) (−2) − (−2) (i) (−1) − (+1) (j) (+3) − (−3)'],
 c:SB,s:['(a) 1 − 4 = −3','(b) 0 + 2 = +2','(c) 4 − 1 = +3','(d) 0 − 2 = −2','(e) 4 + 3 = +7','(f) −4 + 3 = −1','(g) −1 − 2 = −3','(h) −2 + 2 = 0','(i) −1 − 1 = −2','(j) 3 + 3 = +6'],
 a:'−3, +2, +3, −2, +7, −1, −3, 0, −2, +6',
 w:['(b) में 0 − (−2) = +2 है; दो ऋण मिलकर धन बनाते हैं।','In (b), 0 − (−2) = +2; minus a negative becomes plus.']},
{n:'p.251',q:['खान (mineshaft) में: (a) (+40) + ___ = +200 (b) (+40) + ___ = −200 (c) (−50) + ___ = +200 (d) (−50) + ___ = −200 (e) (−200) − (−40) (f) (+200) − (+40) (g) (−200) − (+40)','Mineshaft: (a) (+40) + ___ = +200 (b) (+40) + ___ = −200 (c) (−50) + ___ = +200 (d) (−50) + ___ = −200 (e) (−200) − (−40) (f) (+200) − (+40) (g) (−200) − (+40)'],
 c:SB,s:['(a) 200 − 40 = +160','(b) −200 − 40 = −240','(c) 200 − (−50) = +250','(d) −200 − (−50) = −150','(e) −200 + 40 = −160','(f) 200 − 40 = +160','(g) −200 − 40 = −240'],
 a:'+160, −240, +250, −150, −160, +160, −240',
 m:[{t:['जाँच करके','By checking'],s:['(b) 40 + (−240) = −200 ✓','(c) −50 + 250 = 200 ✓','(d) −50 + (−150) = −200 ✓'],a:['सब सही','All correct']}],
 w:['खाली = अंतिम − प्रारंभ; उलटा घटाने से चिह्न गलत आता है।','Blank = final − start; subtracting the other way gives the wrong sign.']},
{n:'3–4 (p.254)',q:['(3) क्या 2 > −3 और −2 < 3 है? (4) संख्या रेखा से हल कीजिए: (i) −5 + 0 (ii) 7 + (−7) (iii) −10 + 20 (iv) 10 − 20 (v) 7 − (−7) (vi) −8 − (−10)','(3) Is 2 > −3? Is −2 < 3? (4) Using the number line, evaluate: (i) −5 + 0 (ii) 7 + (−7) (iii) −10 + 20 (iv) 10 − 20 (v) 7 − (−7) (vi) −8 − (−10)'],
 c:NL,s:[['2 > −3,  −2 < 3','दोनों सही; दाईं वाली संख्या बड़ी','Both true; the number on the right is bigger'],'(i) −5','(ii) 0','(iii) +10','(iv) −10','(v) 7 + 7 = +14','(vi) −8 + 10 = +2'],
 a:['(3) हाँ, दोनों (4) −5, 0, +10, −10, +14, +2','(3) Yes, both (4) −5, 0, +10, −10, +14, +2'],
 f:FIG(260,60,NUM(-10,10).filter((x,i)=>x[0]!=='T'||Number(x[3])%5===0)),
 w:['(v) में 7 − (−7) = 0 नहीं, 14 है।','In (v), 7 − (−7) is 14, not 0.']}
]);

SX('6-maths-10',T('10.2','पृष्ठ 257–259','Pages 257–259'),[
{n:'1 (p.257)',q:['टोकनों से जोड़िए: (a) (+6) + (+4) (b) (−3) + (−2) (c) (+5) + (−7) (d) (−2) + (+6)','Add using tokens: (a) (+6) + (+4) (b) (−3) + (−2) (c) (+5) + (−7) (d) (−2) + (+6)'],
 c:TK,s:[['(a) 6 + 4 = +10','10 धन टोकन','10 positive tokens'],['(b) −3 − 2 = −5','5 ऋण टोकन','5 negative tokens'],['(c) 5 − 7 = −2','5 शून्य जोड़े हटाएँ, 2 ऋण बचे','5 zero pairs cancel, 2 negatives left'],['(d) −2 + 6 = +4','2 शून्य जोड़े हटाएँ, 4 धन बचे','2 zero pairs cancel, 4 positives left']],
 a:'+10,  −5,  −2,  +4',
 f:FIG(240,50,[...[0,1,2,3,4].map(i=>['C',20+i*24,25,10]),...[0,1,2,3,4].map(i=>['T',20+i*24,30,'+','m',14]),...[0,1,2,3,4,5,6].map(i=>['C',140+(i%4)*24,i<4?14:38,9,'f']),...[0,1,2,3,4,5,6].map(i=>['T',140+(i%4)*24,(i<4?14:38)+5,'−','m',14])]),
 w:['(+) और (−) का जोड़ा 0 होता है; दोनों को हटाएँ, गिनें नहीं।','A (+) and (−) pair is 0; remove both, do not count them.']},
{n:'1 (p.258)',q:['टोकनों से घटाइए: (a) (+10) − (+7) (b) (−8) − (−4) (c) (−9) − (−4) (d) (+9) − (+12) (e) (−5) − (−7) (f) (−2) − (−6)','Subtract using tokens: (a) (+10) − (+7) (b) (−8) − (−4) (c) (−9) − (−4) (d) (+9) − (+12) (e) (−5) − (−7) (f) (−2) − (−6)'],
 c:TK,s:['(a) +3','(b) −4','(c) −5',['(d) −3','9 धन में 3 शून्य जोड़े डालें, फिर 12 धन निकालें','Add 3 zero pairs to 9 positives, then take out 12 positives'],['(e) +2','2 शून्य जोड़े डालकर 7 ऋण निकालें','Add 2 zero pairs, then take out 7 negatives'],['(f) +4','4 शून्य जोड़े डालकर 6 ऋण निकालें','Add 4 zero pairs, then take out 6 negatives']],
 a:'+3,  −4,  −5,  −3,  +2,  +4',
 w:['कम टोकन हों तो शून्य जोड़े डालें; इससे मान नहीं बदलता।','If tokens are short, add zero pairs; this does not change the value.']},
{n:'1–2 (p.259)',q:['(1) −3 − (+5) हल करने के लिए कितने शून्य जोड़े चाहिए? उत्तर? (2) हल कीजिए: (a) (−3) − (+10) (b) (+8) − (−7) (c) (−5) − (+9) (d) (−9) − (+10) (e) (+6) − (−4) (f) (−2) − (+7)','(1) To evaluate −3 − (+5), how many zero pairs are needed? Result? (2) Evaluate: (a) (−3) − (+10) (b) (+8) − (−7) (c) (−5) − (+9) (d) (−9) − (+10) (e) (+6) − (−4) (f) (−2) − (+7)'],
 c:TK,s:[['(1) −3 − 5 = −8','5 शून्य जोड़े डालें, 5 धन निकालें; 8 ऋण बचे','Add 5 zero pairs, take out 5 positives; 8 negatives remain'],'(a) −3 − 10 = −13','(b) 8 + 7 = +15','(c) −5 − 9 = −14','(d) −9 − 10 = −19','(e) 6 + 4 = +10','(f) −2 − 7 = −9'],
 a:['(1) 5 जोड़े, −8 (2) −13, +15, −14, −19, +10, −9','(1) 5 pairs, −8 (2) −13, +15, −14, −19, +10, −9'],
 w:['(b) और (e) में ऋण घटाना = धन जोड़ना।','In (b) and (e), subtracting a negative = adding a positive.']}
]);

SX('6-maths-10',T('10.3','पृष्ठ 260–261','Pages 260–261'),[
{n:'1 (p.260)',q:['खाता ₹0 से शुरू। जमा: ₹30, ₹40, ₹50; निकासी: ₹40, ₹50, ₹60। अंत में शेष?','Start with ₹0 in an account. Credits: ₹30, ₹40, ₹50; debits: ₹40, ₹50, ₹60. What is the final balance?'],
 c:IN,s:[['30 + 40 + 50 = 120','जमा (+)','Credits (+)'],['40 + 50 + 60 = 150','निकासी (−)','Debits (−)'],['(+120) + (−150) = −30','','']],
 a:['−₹30 (₹30 का घाटा)','−₹30 (₹30 short)'],
 w:['निकासी को ऋण लें; दोनों को जोड़कर 270 न करें।','Treat debits as negative; do not add both to get 270.']},
{n:'2 (p.260)',q:['₹0 से शुरू। निकासी: ₹1, 2, 4, 8, 16, 32, 64, 128; फिर ₹256 जमा। अंतिम शेष?','Start with ₹0. Debits: ₹1, 2, 4, 8, 16, 32, 64, 128; then a credit of ₹256. Final balance?'],
 c:IN,s:[['1 + 2 + 4 + 8 + 16 + 32 + 64 + 128 = 255','',''],['(−255) + (+256) = +1','','']],
 a:'+₹1',
 m:[{t:['पैटर्न से (पाठ 1)','Using the pattern (Chapter 1)'],s:[['1 + 2 + … + 128 = 256 − 1','2 की घातों का योग = अगली घात − 1','Sum of powers of 2 = next power − 1']],a:'+₹1'}],
 w:['एक-एक करके जोड़ने में गलती हो सकती है; पैटर्न से जाँचें।','Adding one by one is error-prone; check with the pattern.']},
{n:'3 (p.260)',q:['बैंक में धनात्मक शेष रखना क्यों अच्छा है? कभी थोड़ी देर के लिए ऋणात्मक शेष क्यों ठीक हो सकता है?','Why is it good to keep a positive balance? When might a temporary negative balance be worthwhile?'],
 c:IN,s:[['धनात्मक शेष: ज़रूरत पर पैसा मिलता है, ब्याज/जुर्माना नहीं लगता।','Positive balance: money is there when needed; no interest or penalty.'],['ऋणात्मक (उधार): किसी ज़रूरी काम या ऐसे निवेश के लिए जिससे जल्दी कमाई होकर उधार चुका दिया जाए।','Negative (borrowing): for an urgent need or an investment that earns quickly so the loan is repaid.']],
 a:['धनात्मक शेष सुरक्षित; अल्पकालिक ऋणात्मक शेष सिर्फ़ सोच-समझकर','A positive balance is safe; a short negative balance only with care'],
 w:['ऋणात्मक शेष का अर्थ है बैंक को पैसा लौटाना है।','A negative balance means you owe the bank.']},
{n:'4–5 (p.261)',q:['(4) समुद्र तल से सबसे ऊँचा स्थान? (5) ज़मीन पर और समुद्र तल में सबसे निचला स्थान? इन्हें पूर्णांक में लिखिए।','(4) The highest point above sea level? (5) The lowest point on land and on the ocean floor? Write them as integers.'],
 c:['समुद्र तल = 0। ऊपर की ऊँचाई +, नीचे की गहराई −।','Sea level = 0. Heights above are +, depths below are −.'],
 s:[['+8849 m','माउंट एवरेस्ट (लगभग)','Mount Everest (about)'],['−430 m','मृत सागर (Dead Sea) का किनारा, ज़मीन पर सबसे नीचे (लगभग)','Dead Sea shore, lowest on land (about)'],['−10900 m','मरियाना गर्त का चैलेंजर डीप, समुद्र में सबसे गहरा (लगभग 11 km)','Challenger Deep in the Mariana Trench, deepest in the ocean (about 11 km)']],
 a:['एवरेस्ट ≈ +8849 m; मृत सागर ≈ −430 m; चैलेंजर डीप ≈ −10,900 m','Everest ≈ +8849 m; Dead Sea ≈ −430 m; Challenger Deep ≈ −10,900 m'],
 w:['गहराई को ऋण चिह्न के साथ लिखें; +430 नहीं।','Write depths with a minus sign, not +430.']}
]);

SX('6-maths-10',T('10.4–10.5','पृष्ठ 265–268','Pages 265–268'),[
{n:'1',q:['इनके बीच के सभी पूर्णांक बढ़ते क्रम में लिखिए: (a) 0 और −7 (b) −4 और 4 (c) −8 और −15 (d) −30 और −23','List all integers between, in increasing order: (a) 0 and −7 (b) −4 and 4 (c) −8 and −15 (d) −30 and −23'],
 c:NL,s:['(a) −6, −5, −4, −3, −2, −1','(b) −3, −2, −1, 0, 1, 2, 3','(c) −14, −13, −12, −11, −10, −9','(d) −29, −28, −27, −26, −25, −24'],
 a:['ऊपर देखें (सिरे शामिल नहीं)','See above (end points not included)'],
 w:['"बीच" में दोनों सिरे नहीं आते; और −14 < −9 है।','"Between" excludes the end points; and −14 < −9.']},
{n:'2',q:['तीन ऐसी संख्याएँ बताइए जिनका योग −8 हो।','Give three numbers whose sum is −8.'],
 c:IN,s:['(−2) + (−5) + (−1) = −8','(+2) + (−4) + (−6) = −8'],a:['जैसे −2, −5, −1','E.g. −2, −5, −1'],
 w:['धनात्मक संख्या भी ले सकते हैं, बस कुल −8 आए।','Positive numbers are allowed too, as long as the total is −8.']},
{n:'3',q:['दो पासों के फलक −1, 2, −3, 4, −5, 6 हैं। योग −10 से 12 तक हो सकता है। इस दायरे के कौन-से पूर्णांक नहीं बन सकते?','Two dice have faces −1, 2, −3, 4, −5, 6. Sums can range from −10 to 12. Which integers in this range cannot be made?'],
 c:IN,
 s:[['−10, −8, −6, −4, −3, −2, −1, 1, 3, 4, 5, 6, 8, 10, 12','सभी जोड़ों से बनने वाले योग','Sums from all pairs'],['विषम + विषम = सम (जैसे −1 + −3 = −4), सम + सम = सम, विषम + सम = विषम','Odd + odd = even, even + even = even, odd + even = odd'],['−9, −7, −5, 0, 2, 7, 9, 11','बाकी पूर्णांक','The remaining integers']],
 a:'−9, −7, −5, 0, 2, 7, 9, 11',
 fs:FIG(240,150,[['G',30,10,6,6,20],...[-1,2,-3,4,-5,6].map((v,i)=>['T',40+i*20,8,String(v),'m',11]),...[-1,2,-3,4,-5,6].map((v,i)=>['T',24,25+i*20,String(v),'e',11]),...[-1,2,-3,4,-5,6].flatMap((a,i)=>[-1,2,-3,4,-5,6].map((b,j)=>['T',40+j*20,25+i*20,String(a+b),'m',11]))]),
 w:['सिर्फ़ 5 संख्याएँ न लिखें; तालिका बनाकर हर योग जाँचें (−7, −5, 2 भी नहीं बनते)।','Do not stop at 5 numbers; make the table (−7, −5, 2 cannot be made either).']},
{n:'5',q:['(a) वर्तमान वर्ष से 150 वर्ष पहले कौन-सा वर्ष था? (b) 2200 वर्ष पहले? (वर्ष 0 नहीं होता) (c) 680 ईसा पूर्व के 320 वर्ष बाद?','(a) Which year was 150 years before the present year? (b) 2200 years before? (there is no year 0) (c) 320 years after 680 BCE?'],
 c:['ईसा पूर्व (BCE) वर्षों को ऋणात्मक की तरह सोचें, पर वर्ष 0 नहीं होता: 1 ई.पू. के ठीक बाद 1 ई. आता है।','Think of BCE years as negative, but there is no year 0: 1 BCE is followed directly by 1 CE.'],
 s:[['(a) 2026 − 150 = 1876','वर्तमान वर्ष 2026 मानकर','Taking the present year as 2026'],['(b) 2026 − 2200 = −174','वर्ष 0 न होने से एक और पीछे','No year 0, so one more step back'],['−174 → 175 BCE','',''],['(c) 680 − 320 = 360 BCE','ई.पू. में आगे बढ़ने पर संख्या घटती है','Moving forward in BCE makes the number smaller']],
 a:['(a) 1876 (b) 175 ई.पू. (c) 360 ई.पू.','(a) 1876 (b) 175 BCE (c) 360 BCE'],
 w:['ई.पू. से ई. पार करते समय वर्ष 0 मत गिनिए।','Do not count a year 0 when crossing from BCE to CE.']},
{n:'6',q:['अनुक्रम पूरा कीजिए: (a) −40, −34, −28, −22, ___, ___, ___ (b) 3, 4, 2, 5, 1, 6, 0, 7, ___, ___, ___ (c) ___, ___, 12, 6, 1, −3, −6, ___, ___, ___','Complete the sequences: (a) −40, −34, −28, −22, ___ (b) 3, 4, 2, 5, 1, 6, 0, 7, ___ (c) ___, ___, 12, 6, 1, −3, −6, ___'],
 c:IN,
 s:[['(a) +6 हर बार: −16, −10, −4','(a) +6 each time: −16, −10, −4'],['(b) +1, −2, +3, −4, … : 7 − 8 = −1, −1 + 9 = 8, 8 − 10 = −2','',''],['(c) अंतर −6, −5, −4, −3 …: पीछे −8, −7 ⇒ 27, 19; आगे −2, −1, 0 ⇒ −8, −9, −9','(c) differences −6, −5, −4, −3 …: backwards −8, −7 ⇒ 27, 19; forwards −2, −1, 0 ⇒ −8, −9, −9']],
 a:['(a) −16, −10, −4 (b) −1, 8, −2 (c) 27, 19 … −8, −9, −9','(a) −16, −10, −4 (b) −1, 8, −2 (c) 27, 19 … −8, −9, −9'],
 w:['(c) में अंतर हर बार 1 कम होता है; एक जैसा अंतर मानना गलत है।','In (c) the difference shrinks by 1 each time; it is not constant.']},
{n:'7',q:['कार्ड: +1, +7, +18, −5, −2, −9। हर कार्ड एक बार लेकर + और − चिह्नों से ऐसा व्यंजक बनाइए जिसका मान −30 के जितना पास हो सके।','Cards: +1, +7, +18, −5, −2, −9. Using each card once with + and − signs, make an expression whose value is as close to −30 as possible.'],
 c:SB,
 s:[['(+1) − (+7) − (+18) − (−5) + (−2) + (−9)','',''],['= 1 − 7 − 18 + 5 − 2 − 9','',''],['= 6 − 36 = −30','','']],
 a:['ठीक −30: (+1) − (+7) − (+18) − (−5) + (−2) + (−9)','Exactly −30: (+1) − (+7) − (+18) − (−5) + (−2) + (−9)'],
 w:['−(−5) = +5 होता है; चिह्न ध्यान से बदलें।','−(−5) = +5; change the signs carefully.']},
{n:'8',q:['योग/अंतर का चिह्न: (a) धन − ऋण (b) धन + ऋण (c) ऋण + ऋण (d) ऋण − ऋण (e) ऋण − धन (f) ऋण + धन। हमेशा धन, हमेशा ऋण, या कभी-कभी?','Sign of the result: (a) positive − negative (b) positive + negative (c) negative + negative (d) negative − negative (e) negative − positive (f) negative + positive. Always positive, always negative, or depends?'],
 c:SB,
 s:[['(a) 5 − (−3) = 8','हमेशा धन','Always positive'],['(b) 7 + (−4) = 3,  4 + (−7) = −3','निर्भर करता है','Depends'],['(c) −2 + (−3) = −5','हमेशा ऋण','Always negative'],['(d) −7 − (−4) = −3,  −4 − (−7) = 3','निर्भर करता है','Depends'],['(e) −4 − 2 = −6','हमेशा ऋण','Always negative'],['(f) −3 + 5 = 2,  −5 + 3 = −2','निर्भर करता है','Depends']],
 a:['(a) हमेशा धन (b) निर्भर (c) हमेशा ऋण (d) निर्भर (e) हमेशा ऋण (f) निर्भर','(a) Always + (b) Depends (c) Always − (d) Depends (e) Always − (f) Depends'],
 w:['"निर्भर" वाले में दोनों तरह के उदाहरण दें।','For "depends", give an example of each kind.']},
{n:'10.5 Q2',q:['ब्रह्मगुप्त के जोड़ और घटाने के हर नियम का एक उदाहरण दीजिए।','Give an example of each of Brahmagupta’s rules for addition and subtraction.'],
 c:IN,
 s:[['3 + 4 = 7','धन + धन = धन','positive + positive = positive'],['(−4) + (−6) = −10','ऋण + ऋण = ऋण','negative + negative = negative'],['(−3) + 4 = 1','धन और ऋण: अंतर, बड़े वाले का चिह्न','positive and negative: difference, sign of the larger'],['(−4) + 4 = 0','बराबर धन और ऋण = शून्य','equal positive and negative = zero'],['(−7) + 0 = −7','शून्य जोड़ने से कुछ नहीं बदलता','adding zero changes nothing'],['3 − (−5) = 8','ऋण घटाना = धन जोड़ना','subtracting a negative = adding a positive'],['9 − 9 = 0','',''],['8 − 0 = 8','','']],
 a:['ऊपर हर नियम का उदाहरण','An example of each rule above'],
 w:['−4 और +4 का योग 0 है, −8 नहीं।','−4 and +4 add to 0, not −8.']}
]);
})();
