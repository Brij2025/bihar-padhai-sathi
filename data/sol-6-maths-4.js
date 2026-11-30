// Class 6 Maths (Ganita Prakash) Ch 4 Data Handling and Presentation: "Figure it Out" solutions
// Questions whose data exists only in the book's tally/pictograph/bar-graph picture, and personal surveys, are skipped.
(function(){
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const P=(n,q,s,a)=>({n,q,s,a});
const DT=['आँकड़े (data) = किसी प्रश्न का उत्तर पाने के लिए इकट्ठी की गई जानकारी। उन्हें तालिका, मिलान चिह्न (tally), चित्रालेख (pictograph) या दंड आलेख (bar graph) में व्यवस्थित करते हैं।','Data = information collected to answer a question. It is organised using tables, tally marks, pictographs or bar graphs.'];
const PG=['चित्रालेख में एक चिह्न = कुंजी (key) में लिखी संख्या। कुल = चिह्नों की संख्या × कुंजी।','In a pictograph one symbol = the number given in the key. Total = number of symbols × key.'];
const BG=['दंड आलेख: हर दंड की ऊँचाई/लंबाई मान बताती है। पैमाना (scale) = 1 इकाई कितनी वस्तुओं के बराबर।','Bar graph: each bar’s length shows a value. Scale = how many things 1 unit stands for.'];

SX('6-maths-4',T('4.1','पृष्ठ 75–79','Pages 75–79'),[
{n:'4 (p.76)',q:['किन प्रश्नों के उत्तर के लिए आँकड़े इकट्ठे करने पड़ेंगे? (a) कक्षा में सबसे लोकप्रिय टीवी कार्यक्रम (b) भारत को स्वतंत्रता कब मिली (c) मोहल्ले में कितना पानी बर्बाद होता है (d) भारत की राजधानी','Which questions need data collection? (a) the most popular TV show in the class (b) when India got independence (c) how much water is wasted in the locality (d) the capital of India'],
 c:DT,
 s:[['(a) ✓','हर बच्चे से पूछकर गिनना होगा','We must ask every child and count'],['(b) ✗','एक तय तथ्य है: 15 अगस्त 1947','A fixed fact: 15 August 1947'],['(c) ✓','घरों में जाकर मापना/पूछना होगा','We must measure or ask at homes'],['(d) ✗','एक तय तथ्य है: नई दिल्ली','A fixed fact: New Delhi']],
 a:['(a) और (c) के लिए आँकड़े चाहिए; (b) और (d) के लिए नहीं','(a) and (c) need data; (b) and (d) do not'],
 w:['जिस प्रश्न का उत्तर किताब में तय लिखा है, उसके लिए सर्वे की ज़रूरत नहीं।','A question with a fixed answer in books does not need a survey.']},
{n:'1 (p.78)',q:['जूतों के नाप (बढ़ते क्रम में): 3, 3, 3, 4 (9 बार), 5 (10 बार), 6 (4 बार), 7 (1 बार)। (a) सबसे बड़ा नाप (b) सबसे छोटा नाप (c) नाप 5 पहनने वाले बच्चे (d) 4 से बड़े नाप पहनने वाले बच्चे','Shoe sizes (in increasing order): 3, 3, 3, 4 (9 times), 5 (10 times), 6 (4 times), 7 (once). (a) Largest size (b) smallest size (c) children with size 5 (d) children with sizes larger than 4'],
 c:DT,
 s:[['3 + 9 + 10 + 4 + 1 = 27','कुल बच्चे (जाँच)','Total children (check)'],['(a) 7,  (b) 3','क्रम में सूची का आख़िरी और पहला','Last and first values of the ordered list'],['(c) 10','5 दस बार आया','5 appears ten times'],['(d) 10 + 4 + 1 = 15','नाप 5, 6, 7 वाले','Sizes 5, 6, 7']],
 a:['(a) 7 (b) 3 (c) 10 (d) 15','(a) 7 (b) 3 (c) 10 (d) 15'],
 w:['(d) में नाप 4 वाले न जोड़ें; "4 से बड़ा" का अर्थ 5, 6, 7।','In (d) do not include size 4; "larger than 4" means 5, 6, 7.']},
{n:'2 (p.78)',q:['आँकड़ों को बढ़ते क्रम में लिखने से क्या मदद मिली? क्या और तरह से भी लिख सकते हैं?','How did arranging the data in increasing order help? Can it be arranged in other ways?'],
 c:DT,
 s:[['क्रम में लिखने से सबसे छोटा और सबसे बड़ा मान तुरंत दिख जाता है।','In order, the smallest and largest values are seen at once.'],['एक जैसे मान साथ आ जाते हैं, इसलिए गिनना आसान होता है।','Equal values come together, so counting is easy.'],['घटते क्रम में, या तालिका (नाप और कितने बच्चे) में भी लिख सकते हैं।','It can also be written in decreasing order, or as a table (size and number of children).']],
 a:['सबसे छोटा/बड़ा और गिनती आसान; घटते क्रम या तालिका में भी लिख सकते हैं','Smallest/largest and counting become easy; decreasing order or a table also work'],
 w:['बिना क्रम के सूची में किसी मान को दो बार गिनने की गलती हो सकती है।','In an unordered list you may count a value twice.']}
]);

SX('6-maths-4',T('4.2','पृष्ठ 83–84','Pages 83–84'),[
{n:'2',q:['मगन भाई ने पतंगें बेचीं। कुंजी: 1 चिह्न = 100 पतंगें। रानी ने 300 और पूनम बेन ने 700 पतंगें खरीदीं। (a) रानी के लिए कितने चिह्न? (d) रुख़साना कहती है कि पूनम बेन ने रानी से दुगुनी से ज़्यादा पतंगें खरीदीं। क्या वह सही है?','Magan Bhai sold kites. Key: 1 symbol = 100 kites. Rani bought 300 and Poonam Ben 700. (a) How many symbols for Rani? (d) Rukhsana says Poonam Ben bought more than double Rani’s kites. Is she right?'],
 c:PG,
 p:[P('(a)',['रानी के चिह्न','Rani’s symbols'],[['300 ÷ 100 = 3','कुल ÷ कुंजी','Total ÷ key']],['3 चिह्न','3 symbols']),
  P('(d)',['दुगुने से ज़्यादा?','More than double?'],[['2 × 300 = 600','रानी का दुगुना','Double of Rani'],['700 > 600','पूनम बेन ज़्यादा','Poonam Ben has more']],['हाँ, रुख़साना सही है','Yes, Rukhsana is right'])],
 a:['(a) 3 चिह्न (d) हाँ, 700 > 600','(a) 3 symbols (d) Yes, 700 > 600'],
 w:['चिह्न गिनते समय कुंजी से भाग देना न भूलें; 300 चिह्न नहीं, 3 चिह्न।','Remember to divide by the key: 3 symbols, not 300.']}
]);

SX('6-maths-4',T('4.3','पृष्ठ 88','Page 88'),[
{n:'1',q:['दंड आलेख के अनुसार सुबह 6 से दोपहर 12 बजे तक हर घंटे गुज़री कारें: 150, 1200, 1000, 820, 700, 600। कुल कितनी कारें गुज़रीं?','From the bar graph, cars that passed each hour from 6 am to noon: 150, 1200, 1000, 820, 700, 600. How many cars passed in total?'],
 c:BG,
 s:[['150 + 1200 = 1350','',''],['1350 + 1000 = 2350','',''],['2350 + 820 = 3170','',''],['3170 + 700 = 3870','',''],['3870 + 600 = 4470','','']],
 a:['4470 कारें','4470 cars'],
 w:['एक-एक करके जोड़ें और हर चरण लिखें; बड़े योग में गलती कम होगी।','Add step by step and write each total; fewer mistakes in a long sum.']},
{n:'2–4',q:['(2) सुबह 6–7 बजे इतना कम ट्रैफ़िक क्यों? (3) 7–8 बजे सबसे ज़्यादा क्यों? (4) 8 बजे के बाद दोपहर तक हर घंटे कम क्यों होता गया?','(2) Why so little traffic from 6–7 am? (3) Why the most from 7–8 am? (4) Why does it fall every hour after 8 am until noon?'],
 c:BG,
 s:[['(2) बहुत सुबह ज़्यादातर लोग अभी घर पर होते हैं; दफ़्तर, स्कूल शुरू नहीं हुए।','(2) Very early most people are still at home; offices and schools have not started.'],['(3) 7–8 बजे लोग काम पर और बच्चे स्कूल जाते हैं, इसलिए सबसे ज़्यादा भीड़।','(3) At 7–8 am people go to work and children to school, so it is busiest.'],['(4) ज़्यादातर लोग पहुँच चुके होते हैं; बाद में सिर्फ़ देर से खुलने वाली दुकानों/दफ़्तरों वाले निकलते हैं।','(4) Most people have already reached; later only those going to late-opening shops/offices travel.']],
 a:['ट्रैफ़िक लोगों के काम/स्कूल के समय पर निर्भर है','Traffic depends on when people go to work or school'],
 w:['सिर्फ़ "कम/ज़्यादा है" न लिखें; कारण लिखें।','Do not just say "less/more"; give the reason.']}
]);

SX('6-maths-4',T('4.4','पृष्ठ 93–99','Pages 93–99'),[
{n:'2(c)',q:['पूजा के दंड आलेख में विदिशा के 24 टिकट का दंड 6 इकाई और जबलपुर के 20 टिकट का दंड 5 इकाई लंबा है। पैमाना क्या है? ऊर्ध्वाधर अक्ष पर संख्याएँ लिखिए।','In Pooja’s bar graph, Vidisha’s 24 tickets have a bar 6 units long and Jabalpur’s 20 tickets a bar 5 units long. What is the scale? Write the numbers on the vertical axis.'],
 c:BG,
 s:[['24 ÷ 6 = 4','विदिशा से','From Vidisha'],['20 ÷ 5 = 4','जबलपुर से (जाँच)','From Jabalpur (check)'],['0, 4, 8, 12, 16, 20, 24 …','हर इकाई पर 4 जोड़ते जाएँ','Add 4 at each unit']],
 a:['1 इकाई = 4 टिकट; अक्ष पर 0, 4, 8, 12, 16, 20, 24','1 unit = 4 tickets; axis 0, 4, 8, 12, 16, 20, 24'],
 f:FIG(200,150,[['L',30,10,30,130],['L',30,130,190,130],...[0,1,2,3,4,5,6].map(i=>['T',24,134-i*18,String(i*4),'e',12]),['P',[60,130,60,26,90,26,90,130],'f'],['P',[120,130,120,44,150,44,150,130],'f'],['T',75,146,'विदिशा','m',12],['T',135,146,'जबलपुर','m',12]]),
 w:['पैमाना = टिकट ÷ इकाई, इकाई ÷ टिकट नहीं।','Scale = tickets ÷ units, not units ÷ tickets.']},
{n:'5(e,f)',q:['बुमराह के पिछले 30 मैचों में विकेटों (0 से 7) की बारंबारता सारणी दी है। (e) मयंक कहता है 0 + 1 + 2 + … + 7 जोड़कर कुल विकेट मिलेंगे। क्या वह सही है? (f) कुल विकेट कैसे निकालेंगे?','A frequency table gives Bumrah’s wickets (0 to 7) in his last 30 matches. (e) Mayank says adding 0 + 1 + 2 + … + 7 gives the total wickets. Is he right? (f) How do you find the total?'],
 c:['बारंबारता (frequency) = कोई मान कितनी बार आया।','Frequency = how many times a value occurs.'],
 s:[['0 + 1 + … + 7 = 28','यह सिर्फ़ विकेटों की संभावित संख्याओं का योग है','This only adds the possible wicket counts'],['उदाहरण: 3 विकेट 8 मैचों में लिए तो उनसे 3 × 8 = 24 विकेट','Example: 3 wickets in 8 matches gives 3 × 8 = 24 wickets'],['कुल = (0 × बारंबारता) + (1 × बारंबारता) + … + (7 × बारंबारता)','Total = (0 × freq) + (1 × freq) + … + (7 × freq)']],
 a:['(e) नहीं (f) हर विकेट-संख्या × उसकी बारंबारता, फिर सबका योग','(e) No (f) Multiply each wicket count by its frequency, then add'],
 w:['बारंबारता को अनदेखा करना सबसे आम गलती है।','Ignoring the frequency is the most common mistake.']},
{n:'8',q:['मुधोल के 6 गाँवों में कुत्ते: A 18, B 36, C 12, D 48, E 18, F 24। (i) चित्रालेख के लिए उचित कुंजी (ii) गाँव B के लिए कितने चिह्न (iii) कामिनी कहती है B और D के कुत्ते बाकी चार गाँवों के कुल से ज़्यादा हैं। क्या वह सही है?','Dogs in 6 villages of Mudhol: A 18, B 36, C 12, D 48, E 18, F 24. (i) A suitable key for a pictograph (ii) symbols for village B (iii) Kamini says B and D together have more dogs than the other four villages combined. Is she right?'],
 c:PG,
 p:[P('(i)',['कुंजी','Key'],[['18, 36, 12, 48, 18, 24 ÷ 6','सब 6 से पूरे-पूरे बँटते हैं','All divide exactly by 6']],['1 चिह्न = 6 कुत्ते','1 symbol = 6 dogs']),
  P('(ii)',['गाँव B','Village B'],['36 ÷ 6 = 6'],['6 चिह्न','6 symbols']),
  P('(iii)',['कामिनी का दावा','Kamini’s claim'],[['36 + 48 = 84','B + D','B + D'],['18 + 12 + 18 + 24 = 72','A + C + E + F','A + C + E + F'],['84 > 72','',''] ],['हाँ, वह सही है','Yes, she is right'])],
 a:['(i) 1 चिह्न = 6 कुत्ते (ii) 6 चिह्न (iii) हाँ, 84 > 72','(i) 1 symbol = 6 dogs (ii) 6 symbols (iii) Yes, 84 > 72'],
 fs:FIG(260,150,[...['A','B','C','D','E','F'].map((v,i)=>['T',14,22+i*22,v,'m']),...[3,6,2,8,3,4].flatMap((k,i)=>[...Array(k)].map((_,j)=>['C',36+j*22,17+i*22,8,'f'])),['T',255,145,'● = 6','e',12]]),
 w:['ऐसी कुंजी (जैसे 5) न चुनें जिससे आधे-अधूरे चिह्न बनें।','Do not pick a key (like 5) that leaves broken symbols.']},
{n:'10',q:['जुलाई के पहले सप्ताह (सोमवार से रविवार) लगाए गए पौधे: 52, 40, 30, 40, 50, 60, 40। (a) बुधवार और गुरुवार का कुल (b) पूरे सप्ताह का कुल (c) सबसे ज़्यादा और सबसे कम पौधे किस दिन?','Saplings planted in the first week of July (Monday to Sunday): 52, 40, 30, 40, 50, 60, 40. (a) Total for Wednesday and Thursday (b) total for the week (c) the days with the most and fewest saplings?'],
 c:DT,
 s:[['(a) 30 + 40 = 70','बुधवार 30, गुरुवार 40','Wednesday 30, Thursday 40'],['(b) 52 + 40 = 92, 92 + 30 = 122, 122 + 40 = 162, 162 + 50 = 212, 212 + 60 = 272, 272 + 40 = 312','',''],['(c) 60 > … > 30','सबसे ज़्यादा शनिवार (60), सबसे कम बुधवार (30)','Most on Saturday (60), fewest on Wednesday (30)']],
 a:['(a) 70 (b) 312 (c) सबसे ज़्यादा शनिवार, सबसे कम बुधवार','(a) 70 (b) 312 (c) Most Saturday, fewest Wednesday'],
 w:['दिनों का क्रम (सोम से रवि) ध्यान से मिलाएँ।','Match the values to the days (Mon to Sun) carefully.']}
]);

SX('6-maths-4',T('4.5','पृष्ठ 103','Page 103'),[
{n:'1–2',q:['(1) हर कक्षा के सबसे लंबे बच्चे की ऊँचाई दिखाने के लिए खड़े या लेटे दंड? (2) हर महाद्वीप की सबसे लंबी नदी की लंबाई के लिए खड़े या लेटे दंड? क्यों?','(1) For the height of the tallest child in each class, vertical or horizontal bars? (2) For the length of the longest river on each continent, vertical or horizontal bars? Why?'],
 c:BG,
 s:[['(1) ऊँचाई ऊपर की ओर नापी जाती है, इसलिए खड़े दंड स्वाभाविक लगते हैं।','(1) Height is measured upwards, so vertical bars feel natural.'],['(2) नदी ज़मीन पर फैली होती है और नदियों/महाद्वीपों के नाम लंबे होते हैं, इसलिए लेटे दंड पढ़ने में आसान।','(2) Rivers stretch along the ground and the names are long, so horizontal bars are easier to read.']],
 a:['(1) खड़े दंड (2) लेटे दंड','(1) Vertical bars (2) Horizontal bars'],
 w:['दोनों तरह सही हो सकते हैं; ज़रूरी है कि आलेख आसानी से पढ़ा जा सके।','Both can work; what matters is that the graph is easy to read.']}
]);
})();
