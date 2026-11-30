// Class 6 Maths (Ganita Prakash) Ch 8 Playing with Constructions: "Figure it Out" solutions
// Most items here are drawing activities from book pictures; only those that can be worked from text are included.
(function(){
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const CP=['परकार (compass) से वृत्त/चाप बनाते हैं। अर्धवृत्त का केंद्र उसके व्यास का मध्य-बिंदु होता है और त्रिज्या = व्यास का आधा।','A compass draws circles/arcs. A half circle’s centre is the midpoint of its diameter, and radius = half the diameter.'];
const SQ=['वर्ग: चारों भुजाएँ बराबर और चारों कोण 90°। आयत: आमने-सामने की भुजाएँ बराबर और चारों कोण 90°।','Square: all four sides equal and all angles 90°. Rectangle: opposite sides equal and all angles 90°.'];

SX('6-maths-8',T('8.1','पृष्ठ 191','Page 191'),[
{n:'1',q:['"लहर" (Wave) चित्र में केंद्रीय रेखा AB = 8 cm है और X उसका मध्य-बिंदु है। पहली लहर AX पर अर्धवृत्त है। परकार की त्रिज्या कितनी रखें? AX की लंबाई क्या है?','In the "Wave", the central line AB = 8 cm and X is its midpoint. The first wave is a half circle on AX. What radius should the compass have? What is the length of AX?'],
 c:CP,
 s:[['AX = 8 ÷ 2 = 4 cm','X, AB का मध्य-बिंदु है','X is the midpoint of AB'],['AM = 4 ÷ 2 = 2 cm','M, AX का मध्य-बिंदु = अर्धवृत्त का केंद्र','M, the midpoint of AX, is the centre of the half circle'],['AB = 8 cm रेखा खींचें, A से 4 cm पर X और 2 cm पर M अंकित करें।','Draw AB = 8 cm, mark X at 4 cm and M at 2 cm from A.'],['M को केंद्र मानकर 2 cm त्रिज्या से A से X तक अर्धवृत्त बनाएँ।','With centre M and radius 2 cm draw a half circle from A to X.']],
 a:['AX = 4 cm, त्रिज्या = 2 cm','AX = 4 cm, radius = 2 cm'],
 f:FIG(260,125,[['L',20,62,240,62],['O',[...Array(13)].flatMap((_,i)=>[Math.round(75-55*Math.cos(i*Math.PI/12)),Math.round(62-55*Math.sin(i*Math.PI/12))])],['O',[...Array(13)].flatMap((_,i)=>[Math.round(185-55*Math.cos(i*Math.PI/12)),Math.round(62+55*Math.sin(i*Math.PI/12))]),'d'],['D',20,62],['D',75,62],['D',130,62],['D',240,62],['T',14,80,'A','m'],['T',75,80,'M','m'],['T',130,56,'X','m'],['T',246,80,'B','m'],['T',75,40,'r = 2 cm','m',12]]),
 w:['त्रिज्या AX नहीं, AX का आधा है; AX तो व्यास है।','The radius is half of AX, not AX; AX is the diameter.']},
{n:'2',q:['दूसरी लंबाई की केंद्रीय रेखा लेकर लहर बनाइए, जैसे AB = 12 cm।','Draw the wave on a central line of a different length, e.g. AB = 12 cm.'],
 c:CP,
 s:[['AX = XB = 12 ÷ 2 = 6 cm','',''],['त्रिज्या = 6 ÷ 2 = 3 cm','पहली लहर का केंद्र A से 3 cm पर','The first wave’s centre is 3 cm from A'],['3 + 6 = 9 cm','दूसरी लहर का केंद्र A से 9 cm पर (XB का मध्य)','The second wave’s centre is 9 cm from A (middle of XB)'],['पहली लहर रेखा के ऊपर, दूसरी नीचे (उल्टी ओर) बनाएँ।','Draw the first wave above the line and the second below it.']],
 a:['त्रिज्या 3 cm; केंद्र A से 3 cm और 9 cm पर','Radius 3 cm; centres at 3 cm and 9 cm from A'],
 w:['दोनों लहरें एक ही ओर बनाने से "लहर" नहीं बनेगी।','Drawing both halves on the same side does not make a wave.']}
]);

SX('6-maths-8',T('8.2','पृष्ठ 194','Page 194'),[
{n:'3',q:['डॉट ग्रिड पर कम से कम 3 घुमाए (तिरछे) हुए वर्ग और आयत बनाइए जिनके कोने डॉट पर हों। उनके गुण जाँचिए।','On a dot grid draw at least 3 rotated (slanted) squares and rectangles with corners on dots. Verify their properties.'],
 c:SQ,
 s:[['A से 2 दाएँ, 1 ऊपर चलकर B; B से 1 बाएँ, 2 ऊपर चलकर C; C से 2 बाएँ, 1 नीचे चलकर D।','From A go 2 right, 1 up to B; from B go 1 left, 2 up to C; from C go 2 left, 1 down to D.'],['चारों भुजाएँ एक ही तरह "2 और 1" कदम की हैं, इसलिए बराबर हैं (रूलर से भी नापें)।','All four sides use the same "2 and 1" steps, so they are equal (check with a ruler too).'],['चाँदे से चारों कोने नापें: 90° आएँ तो वर्ग।','Measure the corners with a protractor: 90° each means a square.'],['आयत के लिए: A से (2, 1), फिर (−2, 4) कदम; आमने-सामने की भुजाएँ बराबर, कोने 90°।','For a rectangle: steps (2, 1) then (−2, 4); opposite sides equal, corners 90°.']],
 a:['तिरछे वर्ग में चारों भुजाएँ एक जैसे कदम से बनती हैं और सभी कोण 90°','A slanted square has all sides made of the same steps and all angles 90°'],
 f:FIG(150,140,[['G',10,10,6,6,20],['P',[30,110,70,90,50,50,10,70],'f'],['T',30,128,'A','m',12],['T',80,94,'B','s',12],['T',50,44,'C','m',12],['T',4,72,'D','e',12]]),
 w:['तिरछी भुजा की लंबाई डॉट गिनकर नहीं मिलती; रूलर से नापें या एक जैसे कदम देखें।','A slanted side’s length is not the dot count; measure it or compare the steps.']}
]);
})();
