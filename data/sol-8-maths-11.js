// Class 8 Maths (Ganita Prakash Part 2) Ch 4 Exploring Some Geometric Themes (site chapter 11): "Figure it Out" solutions
(function(){
const FR=['फ्रैक्टल: ऐसा आकार जिसमें एक ही नियम बार-बार दोहराया जाता है, और हर छोटा भाग पूरे जैसा दिखता है।','Fractal: a shape made by repeating the same rule again and again; each small part looks like the whole.'];
const NT=['जाल (net): ठोस को किनारों से काटकर समतल पर खोलने से मिली आकृति; मोड़ने पर फिर वही ठोस बनता है। घन के जाल में 6 वर्ग होते हैं।','Net: the flat shape got by cutting a solid along edges and opening it out; folding it gives the solid back. A cube\'s net has 6 squares.'];
const VW=['दृश्य (views): सामने से (front), ऊपर से (top) और बगल से (side) देखने पर ठोस का जो आकार दिखता है।','Views: the shape a solid shows when seen from the front, the top and the side.'];
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});
// Sierpinski triangle up to a given step
const sier=(x,y,s,n,out)=>{if(n===0){out.push(['P',[x,y,x+s,y,x+s/2,y-s*0.866],'f']);return}sier(x,y,s/2,n-1,out);sier(x+s/2,y,s/2,n-1,out);sier(x+s/4,y-s*0.433,s/2,n-1,out)};
const sierFig=()=>{const it=[];[0,1,2].forEach((n,i)=>{sier(10+i*108,95,96,n,it);it.push(['T',58+i*108,112,(['Step 0','Step 1','Step 2'])[i]])});return FIG(330,118,it)};
// Koch curve on one side
const koch=(ax,ay,bx,by,n,pts)=>{if(n===0){pts.push(bx,by);return}const dx=(bx-ax)/3,dy=(by-ay)/3,p1=[ax+dx,ay+dy],p3=[ax+2*dx,ay+2*dy],p2=[p1[0]+dx*0.5+dy*0.866,p1[1]+dy*0.5-dx*0.866];
 koch(ax,ay,p1[0],p1[1],n-1,pts);koch(p1[0],p1[1],p2[0],p2[1],n-1,pts);koch(p2[0],p2[1],p3[0],p3[1],n-1,pts);koch(p3[0],p3[1],bx,by,n-1,pts)};
const kochFig=()=>{const it=[];[0,1,2].forEach((n,i)=>{const s=70,x=20+i*105,y=80,A=[x,y],B=[x+s,y],C=[x+s/2,y-s*0.866];const pts=[A[0],A[1]];
 // clockwise so the bumps point outward
 koch(A[0],A[1],C[0],C[1],n,pts);koch(C[0],C[1],B[0],B[1],n,pts);koch(B[0],B[1],A[0],A[1],n,pts);it.push(['P',pts.map(v=>Math.round(v*10)/10),'f'],['T',x+s/2,y+28,(['Step 0','Step 1','Step 2'])[i]])});return FIG(330,115,it)};
// the 11 nets of a cube, cells [col,row]
const NETS=[[[0,0],[0,1],[1,1],[2,1],[3,1],[0,2]],[[0,0],[0,1],[1,1],[2,1],[3,1],[1,2]],[[0,0],[0,1],[1,1],[2,1],[3,1],[2,2]],[[0,0],[0,1],[1,1],[2,1],[3,1],[3,2]],[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]],[[1,0],[0,1],[1,1],[2,1],[3,1],[2,2]],
 [[0,0],[1,0],[1,1],[2,1],[3,1],[1,2]],[[0,0],[1,0],[1,1],[2,1],[3,1],[2,2]],[[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]],[[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]]];
const netsFig=()=>{const it=[],c=14;NETS.forEach((n,i)=>{const ox=8+(i%3)*110,oy=8+Math.floor(i/3)*58;n.forEach(([a,b])=>it.push(['P',[ox+a*c,oy+b*c,ox+a*c+c,oy+b*c,ox+a*c+c,oy+b*c+c,ox+a*c,oy+b*c+c],'f']));it.push(['T',ox+90,oy+26,String(i+1),'e',12])});return FIG(330,236,it)};
// net of a cuboid l x b x h (cm), scale k px per cm
const cuboidNet=(l,b,h,k,lab)=>{const L=l*k,B=b*k,H=h*k,x=H+10,y=10,R=(x0,y0,w,hh)=>['P',[x0,y0,x0+w,y0,x0+w,y0+hh,x0,y0+hh],'f'];
 return FIG(L+2*H+20,2*B+2*H+30,[R(x,y,L,H),R(x,y+H,L,B),R(x,y+H+B,L,H),R(x,y+2*H+B,L,B),R(x-H,y+H,H,B),R(x+L,y+H,H,B),['T',x+L/2,y+H+B/2+5,lab[0]],['T',x+L/2,y+H/2+5,lab[1],'m',12],['T',x+L+H/2,y+H+B/2+5,lab[2],'m',12]])};

SX('8-maths-11',T(1,'सियरपिंस्की त्रिभुज','Sierpinski Triangle'),[
{n:'1',q:['सियरपिंस्की त्रिभुज के चरण 0, 1, 2 बनाइए।','Draw steps 0, 1 and 2 of the Sierpinski triangle.'],
 c:FR,fs:sierFig(),
 s:[['चरण 0: एक समबाहु त्रिभुज।','Step 0: one equilateral triangle.'],['चरण 1: तीनों भुजाओं के मध्य-बिंदु मिलाएँ; बीच वाला (उल्टा) त्रिभुज हटा दें ⇒ 3 त्रिभुज बचते हैं।','Step 1: join the midpoints of the sides; remove the middle (upside-down) triangle ⇒ 3 triangles remain.'],['चरण 2: बचे हुए हर त्रिभुज में यही करें ⇒ 9 त्रिभुज।','Step 2: do the same in each remaining triangle ⇒ 9 triangles.']],
 a:['ऊपर का चित्र','See the figure above']},
{n:'2',q:['हर चरण में कितने त्रिभुज बचते हैं और कितने छेद (हटाए त्रिभुज) बनते हैं? चरण 0 से 4 तक तालिका बनाइए।','How many triangles remain and how many holes are there at each step? Make a table for steps 0 to 4.'],
 c:FR,
 s:[['हर चरण में हर त्रिभुज 3 बनता है ⇒ त्रिभुज = 3ⁿ','Each step every triangle becomes 3 ⇒ triangles = 3ⁿ'],['नए छेद = पिछले चरण के त्रिभुज ⇒ छेद = 1 + 3 + 9 + …','New holes = triangles of the previous step ⇒ holes = 1 + 3 + 9 + …'],
  ['चरण 0: 1, 0;  चरण 1: 3, 1;  चरण 2: 9, 4;  चरण 3: 27, 13;  चरण 4: 81, 40','Step 0: 1, 0;  Step 1: 3, 1;  Step 2: 9, 4;  Step 3: 27, 13;  Step 4: 81, 40'],
  ['छेद = {3ⁿ − 1|2}','Holes = {3ⁿ − 1|2}']],
 a:['त्रिभुज 3ⁿ, छेद {3ⁿ − 1|2} (चरण 4: 81 त्रिभुज, 40 छेद)','Triangles 3ⁿ, holes {3ⁿ − 1|2} (step 4: 81 triangles, 40 holes)']},
{n:'3',q:['शुरू में क्षेत्रफल 1 हो, तो चरण n पर कितना क्षेत्रफल बचेगा? (i) सियरपिंस्की कालीन (ii) सियरपिंस्की त्रिभुज','If the starting area is 1, how much area remains at step n? (i) Sierpinski carpet (ii) Sierpinski triangle'],
 c:FR,
 p:[P('(i)',['कालीन','Carpet'],[['हर चरण में वर्ग के 9 भागों में से बीच का 1 हटता है ⇒ {8|9} बचता है','Each step removes the middle 1 of 9 squares ⇒ {8|9} remains']],'({8|9})ⁿ'),
  P('(ii)',['त्रिभुज','Triangle'],[['हर चरण में 4 भागों में से 1 हटता है ⇒ {3|4} बचता है','Each step removes 1 of 4 parts ⇒ {3|4} remains']],'({3|4})ⁿ')],
 a:'({8|9})ⁿ,   ({3|4})ⁿ',
 w:['क्षेत्रफल हर चरण में घटता है, पर कभी शून्य नहीं होता।','The area keeps shrinking but never becomes zero.']}
]);

SX('8-maths-11',T(2,'कोच हिमकण','Koch Snowflake'),[
{n:'1',q:['कोच हिमकण (snowflake) के चरण 0, 1, 2 बनाइए।','Draw steps 0, 1 and 2 of the Koch snowflake.'],
 c:FR,fs:kochFig(),
 s:[['चरण 0: समबाहु त्रिभुज।','Step 0: an equilateral triangle.'],['हर भुजा को 3 बराबर भागों में बाँटें; बीच वाले भाग पर बाहर की ओर छोटा समबाहु त्रिभुज बनाएँ और उसका आधार मिटा दें।','Divide each side into 3 equal parts; on the middle part build a small equilateral triangle outward and erase its base.'],['चरण 2: हर नई भुजा पर यही दोहराएँ।','Step 2: repeat on every new side.']],
 a:['ऊपर का चित्र','See the figure above']},
{n:'2',q:['चरण n पर हिमकण की कितनी भुजाएँ होंगी?','How many sides does the snowflake have at step n?'],
 c:FR,s:[['हर भुजा 4 भुजाएँ बनती है','Each side becomes 4 sides'],'3, 12, 48, 192, …'],a:'3 × 4ⁿ'},
{n:'3',q:['चरण 0 पर भुजा 1 हो, तो चरण n पर परिमाप?','If each side is 1 at step 0, what is the perimeter at step n?'],
 c:FR,s:[['हर चरण: भुजाएँ 4 गुना, हर भुजा की लंबाई {1|3} ⇒ परिमाप {4|3} गुना','Each step: 4 times the sides, each {1|3} as long ⇒ perimeter × {4|3}'],'3,   4,   {16|3},   {64|9},   …'],
 a:'3 × ({4|3})ⁿ',w:['परिमाप हर चरण में बढ़ता ही जाता है, जबकि आकार एक सीमित जगह में रहता है।','The perimeter keeps growing even though the shape stays in a limited space.']}
]);

SX('8-maths-11',T(3,'घन और घनाभ के जाल','Nets of Cubes and Cuboids'),[
{n:'1',q:['पुस्तक की छह आकृतियों (i)-(vi) में से कौन-सी घन के जाल हैं?','Which of the six figures (i)-(vi) in the book are nets of a cube?'],
 c:NT,
 s:[['हर आकृति को मन में (या कागज़ काटकर) मोड़ें।','Fold each figure in your mind (or cut paper).'],['यदि कोई दो वर्ग एक-दूसरे पर चढ़ जाएँ, या एक पंक्ति में 5 वर्ग हों, या 4 वर्ग 2 × 2 खंड बनाएँ, तो वह जाल नहीं है।','If two squares overlap on folding, or 5 squares are in a row, or 4 squares form a 2 × 2 block, it is not a net.']],
 a:['(ii), (iii), (iv), (vi) जाल हैं; (i), (v) नहीं।','(ii), (iii), (iv), (vi) are nets; (i), (v) are not.']},
{n:'2',q:['घन के सभी अलग-अलग जाल बनाइए। कितने हैं?','Draw all the different nets of a cube. How many are there?'],
 c:NT,fs:netsFig(),
 s:[['1-4-1 प्रकार (बीच में 4 की पंक्ति): 6 जाल (1 से 6)','1-4-1 type (a row of 4 in the middle): 6 nets (1 to 6)'],['2-3-1 प्रकार: 3 जाल (7 से 9)','2-3-1 type: 3 nets (7 to 9)'],['2-2-2 (सीढ़ी): 1 जाल (10)','2-2-2 (staircase): 1 net (10)'],['3-3 प्रकार: 1 जाल (11)','3-3 type: 1 net (11)']],
 a:['कुल 11 जाल (घुमाने/पलटने पर एक जैसे जाल एक ही गिने गए)','11 nets in all (nets that match after turning/flipping counted once)']},
{n:'3',q:['इन घनाभों के जाल बनाइए: (i) 5 cm × 3 cm × 1 cm (ii) 6 cm × 3 cm × 2 cm','Draw nets of these cuboids: (i) 5 cm × 3 cm × 1 cm (ii) 6 cm × 3 cm × 2 cm'],
 c:['घनाभ के 6 फलक: सम्मुख फलकों के 3 जोड़े एक जैसे होते हैं।','A cuboid has 6 faces: 3 pairs of identical opposite faces.'],
 p:[{n:'(i)',q:'5 × 3 × 1',fs:cuboidNet(5,3,1,14,['5 × 3','5 × 1','1 × 3']),s:[['दो फलक 5 × 3, दो 5 × 1, दो 3 × 1','Two faces 5 × 3, two 5 × 1, two 3 × 1']],a:['ऊपर जैसा जाल','A net like the one above']},
  {n:'(ii)',q:'6 × 3 × 2',fs:cuboidNet(6,3,2,12,['6 × 3','6 × 2','2 × 3']),s:[['दो फलक 6 × 3, दो 6 × 2, दो 3 × 2','Two faces 6 × 3, two 6 × 2, two 3 × 2']],a:['ऊपर जैसा जाल','A net like the one above']}],
 a:['हर जाल में 3 जोड़ी आयत; मोड़ने पर घनाभ बनना चाहिए।','Each net has 3 pairs of rectangles; it must fold into the cuboid.']}
]);

SX('8-maths-11',T(4,'ठोसों के दृश्य','Views of Solids'),[
{n:'1',q:['पुस्तक के चित्र 4.6 की रेखाओं के लिए ऊपर, सामने और बगल के दृश्यों की लंबाइयों में संबंध बताइए।','For the lines in Fig. 4.6, find the relation between the lengths of the top, front and side views.'],
 c:VW,s:[['एक दृश्य की लंबाई दो लंब दिशाओं के घटकों से बनती है ⇒ बौधायन प्रमेय लगता है।','One view\'s length is built from two perpendicular components ⇒ Baudhayana theorem applies.'],['पहली रेखा का बगल वाला दृश्य केवल एक बिंदु है (लंबाई 0)।','The first line\'s side view is just a point (length 0).']],
 a:['(ऊपर के दृश्य की लंबाई)² = (सामने वाले की लंबाई)² + (बगल वाले की लंबाई)²','(top-view length)² = (front-view length)² + (side-view length)²']},
{n:'2',q:['इन ठोसों के सामने, ऊपर और बगल के दृश्य बनाइए: घन, घनाभ, समांतर षट्फलक, बेलन, शंकु, त्रिभुजाकार प्रिज़्म, वर्ग पिरामिड।','Draw front, top and side views of: cube, cuboid, parallelepiped, cylinder, cone, triangular prism, square pyramid.'],
 c:VW,
 fs:FIG(330,120,[['T',40,14,'Cylinder','m',12],['P',[15,25,65,25,65,75,15,75]],['T',40,90,'front','m',12],['C',110,50,25],['T',110,90,'top','m',12],['T',220,14,'Cone','m',12],['P',[175,75,225,75,200,25]],['T',200,90,'front','m',12],['C',280,50,25],['D',280,50],['T',280,90,'top','m',12]]),
 s:[['घन: वर्ग / वर्ग / वर्ग','Cube: square / square / square'],['घनाभ: आयत / आयत / आयत','Cuboid: rectangle / rectangle / rectangle'],['समांतर षट्फलक: आयत / समांतर चतुर्भुज / आयत','Parallelepiped: rectangle / parallelogram / rectangle'],['बेलन: आयत / वृत्त / आयत','Cylinder: rectangle / circle / rectangle'],['शंकु: त्रिभुज / वृत्त (केंद्र-बिंदु सहित) / त्रिभुज','Cone: triangle / circle (with centre dot) / triangle'],['त्रिभुजाकार प्रिज़्म: त्रिभुज / आयत / आयत','Triangular prism: triangle / rectangle / rectangle'],['वर्ग पिरामिड: त्रिभुज / वर्ग (विकर्णों सहित) / त्रिभुज','Square pyramid: triangle / square (with diagonals) / triangle']],
 a:['सामने / ऊपर / बगल — ऊपर की सूची (रखने की दिशा बदलने पर दृश्य बदल सकते हैं)','front / top / side — as listed (views change if the solid is turned)']},
{n:'3',q:['पुस्तक में दी वस्तुओं को उनके दृश्यों (projections) से मिलाइए।','Match the objects in the book with their projections.'],
 c:VW,s:[['हर वस्तु को सामने, ऊपर और बगल से देखने पर कौन-सा आकार दिखेगा, सोचें।','Think which shape each object shows from the front, top and side.'],['जैसे गिलास (बेलन): ऊपर से वृत्त, सामने से आयत; आइसक्रीम कोन: ऊपर से वृत्त, सामने से त्रिभुज।','E.g. a glass (cylinder): circle from top, rectangle from front; ice-cream cone: circle from top, triangle from front.']],
 a:['पुस्तक के चित्रों पर यही नियम लगाकर मिलाएँ।','Match the book\'s pictures using this rule.']}
]);

SX('8-maths-11',T(5,'घनों से बने ठोस','Solids made of Cubes'),[
{n:'1',q:['घनों के छह संयोजनों (i)-(vi) के ऊपर, सामने और बगल के दृश्य बनाइए।','Draw the top, front and side views of the six cube combinations (i)-(vi).'],
 c:VW,
 s:[['ऊपर से: हर स्तंभ एक वर्ग दिखता है (ऊँचाई नहीं दिखती)।','From the top: each column shows as one square (height is hidden).'],['सामने से: हर स्तंभ की सबसे ऊँची ऊँचाई दिखती है।','From the front: each column shows its tallest height.'],
  ['(i) ऊपर: 3 वर्गों का L; सामने: 2 एक पंक्ति में; बगल: 2 एक पंक्ति में','(i) top: L of 3; front: 2 in a row; side: 2 in a row'],['(ii) ऊपर: 3 का L; सामने: स्तंभ 1, 2; बगल: स्तंभ 1, 2','(ii) top: L of 3; front: columns 1, 2; side: columns 1, 2'],
  ['(iii) ऊपर: 4 का L; सामने: 3 एक पंक्ति में; बगल: 2 एक पंक्ति में','(iii) top: L of 4; front: 3 in a row; side: 2 in a row'],['(iv) ऊपर: 3 × 3; सामने: स्तंभ 3, 3, 2; बगल: स्तंभ 1, 1, 3','(iv) top: 3 × 3; front: columns 3, 3, 2; side: columns 1, 1, 3'],
  ['(v) ऊपर: 2 एक पंक्ति में; सामने: 3 ऊँचा स्तंभ, बीच वाले के दाईं ओर एक वर्ग; बगल: 3 ऊँचा स्तंभ','(v) top: 2 in a row; front: column of 3 with a square right of the middle; side: column of 3'],['(vi) ऊपर: 3 × 3 जिसमें आगे-दाएँ का वर्ग नहीं; सामने: स्तंभ 3, 2, 3; बगल: स्तंभ 1, 1, 3','(vi) top: 3 × 3 missing front-right; front: columns 3, 2, 3; side: columns 1, 1, 3']],
 a:['ऊपर की सूची (पुस्तक के चित्र से मिलाएँ)','As listed (match with the book figure)']},
{n:'2',q:['8 घनों से "C" आकार बनाया गया। (i) इसके बगल और ऊपर के दृश्य? (ii) सामने से C और ऊपर से A दिखे, इसके लिए कम से कम कितने घन? (iii) साथ में बगल से F भी दिखे तो? (iv) तीनों ओर से T दिखे, तो कम से कम कितने घन?','A "C" shape is made from 8 cubes. (i) Its side and top views? (ii) Least cubes so the front shows C and the top shows A? (iii) And the side also shows F? (iv) Least cubes so all three views show T?'],
 c:VW,
 p:[P('(i)','C',[['बगल: 4 घनों की खड़ी पट्टी; ऊपर: 3 घनों की पड़ी पट्टी','Side: a vertical strip of 4; top: a horizontal strip of 3']],['बगल: 4 की खड़ी पट्टी, ऊपर: 3 की पट्टी','Side: vertical strip of 4, top: strip of 3']),
  P('(ii)','C + A',[['दोनों दृश्यों की शर्तें पूरी करने वाले स्थानों पर ही घन रखें','Put cubes only where both views need them']],['18 घन','18 cubes']),
  P('(iii)','C + A + F',[['F के लिए 3 और घन','3 more cubes for F']],['21 घन','21 cubes']),
  P('(iv)','T, T, T',[['बीच का खड़ा स्तंभ और ऊपर की आड़ी पट्टियाँ साझा करें','Share the middle column and the top bars']],['7 घन','7 cubes'])],
 a:['(ii) 18  (iii) 21  (iv) 7','(ii) 18  (iii) 21  (iv) 7']},
{n:'3',q:['दिए गए तीन दृश्यों से मेल खाने वाला ठोस चुनिए।','Choose the solid that matches the three given views.'],c:VW,s:[['हर विकल्प के ऊपर, सामने, बगल के दृश्य बनाकर तुलना करें।','Draw the top, front, side views of each option and compare.']],a:'(ii)'},
{n:'4',q:['दिए गए दृश्यों से ठोस बनाइए; कितने घन लगेंगे?','Build solids from the given views; how many cubes?'],c:VW,s:[['ऊपर के दृश्य में हर वर्ग पर, सामने/बगल के दृश्य जितनी ऊँचाई के घन रखें।','On each square of the top view, stack cubes as tall as the front/side views allow.']],a:['(i)-(iii): 9 घन;  (iv)-(vi): 7 घन;  (vii)-(ix): 8 घन','(i)-(iii): 9 cubes;  (iv)-(vi): 7 cubes;  (vii)-(ix): 8 cubes']},
{n:'5',q:['पुस्तक के ढेर में कितने घन हैं?','How many cubes are in the stack in the book?'],c:VW,s:[['परत-दर-परत गिनें (नीचे से): 10, 6, 3, 1','Count layer by layer (from the bottom): 10, 6, 3, 1'],'10 + 6 + 3 + 1 = 20'],a:['20 घन','20 cubes']},
{n:'6',q:['एक घन के कौन-कौन से दृश्य (projections) हो सकते हैं?','What projections can a cube have?'],c:VW,
 fs:FIG(300,100,[['P',[20,20,80,20,80,80,20,80],'f'],['T',50,96,'square','m',12],['P',[115,20,200,20,200,80,115,80],'f'],['L',157,20,157,80],['T',157,96,'rectangle','m',12],['P',[260,15,290,32,290,68,260,85,230,68,230,32],'f'],['T',260,98,'hexagon','m',12]]),
 s:[['सीधा सामने से: वर्ग','Straight on: square'],['एक किनारे की ओर घुमाने पर: आयत','Turned towards an edge: rectangle'],['एक कोने पर टिकाकर देखने पर: षट्भुज (संतुलित होने पर सम षट्भुज)','Balanced on a corner: hexagon (regular when balanced)']],
 a:['वर्ग, आयत, षट्भुज','Square, rectangle, hexagon']}
]);

SX('8-maths-11',T(6,'समदूरी (isometric) चित्र','Isometric Drawings'),[
{n:'1',q:['चित्र 4.8 के 5 तरीकों के अलावा, चार घनों को फलकों से जोड़ने के और तरीके हैं?','Besides the 5 ways in Fig. 4.8, are there other ways to join four cubes face to face?'],
 c:VW,s:[['(i) एक घन से तीन घन उसके तीन परस्पर लंब फलकों पर जुड़े (कोने का आकार)।','(i) One cube with three cubes on three mutually perpendicular faces (a corner shape).'],['(ii) ऊपर 3 घनों का L, और चौथा घन एक सिरे के नीचे।','(ii) An L of three on top with the fourth cube below one end.'],['(iii) (ii) का दर्पण प्रतिबिंब — चौथा घन दूसरे सिरे के नीचे।','(iii) The mirror image of (ii) — the fourth cube below the other end.']],
 a:['हाँ, 3 और तरीके (कुल 8)।','Yes, 3 more ways (8 in all).']},
{n:'2',q:['समदूरी ग्रिड पर पुस्तक की तीन आकृतियाँ बनाइए।','Draw the three figures from the book on isometric grid paper.'],c:VW,s:[['समदूरी ग्रिड की तीन दिशाएँ: खड़ी, और क्षैतिज से 30° ऊपर दाएँ और बाएँ।','The three isometric directions: vertical, and 30° up to the right and left.'],['हर घन = एक षट्भुज जिसमें तीन समचतुर्भुज फलक दिखते हैं।','Each cube = a hexagon showing three rhombus faces.']],a:['ग्रिड पर बनाकर देखें।','Draw on the grid.']},
{n:'3',q:['पुस्तक के चित्र में गेंद का रास्ता दो सीढ़ियाँ चढ़कर बिना उतरे वापस आता है। क्या यह संभव है?','In the book, a ball climbs two steps and returns to the start without going down. Is this possible?'],c:VW,s:[['समदूरी चित्र में गहराई का भ्रम होता है; असल 3D में ऊँचाई का कुल बदलाव शून्य होना चाहिए।','Isometric drawings can fool depth; in real 3D the total change in height must be zero.']],a:['नहीं, यह एक दृष्टि-भ्रम (असंभव आकृति) है।','No, it is an optical illusion (impossible figure).']},
{n:'4',q:['असंभव त्रिभुज: (i) क्या इसे असली घनों से बना सकते हैं? (ii) इसे समदूरी ग्रिड पर बनाइए। (iii) भ्रम कैसे बनता है?','Impossible triangle: (i) can it be built from real cubes? (ii) draw it on isometric grid (iii) how is the illusion made?'],
 c:VW,s:[['(i) नहीं; तीनों भुजाओं की गहराई एक साथ मेल नहीं खाती।','(i) No; the depths of the three arms cannot match together.'],['(iii) किनारे तीन समदूरी दिशाओं में चलते हैं और छाया (shading) से आँख को गलत गहराई दिखती है।','(iii) Edges follow the three isometric directions and the shading makes the eye see a false depth.']],
 a:['असली घनों से नहीं बन सकता; यह कागज़ पर ही संभव भ्रम है।','It cannot be built from real cubes; it exists only as a drawing illusion.']}
]);
})();
