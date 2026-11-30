// Class 7 Maths (Ganita Prakash Part 2) Ch 5 Connecting the Dots (mean, median, graphs): "Figure it Out" solutions
// Questions that need data only shown in book pictures/graphs are not included.
(function(){
const MN=['माध्य (औसत) = सभी मानों का योग ÷ मानों की संख्या।','Mean (average) = sum of all values ÷ number of values.'];
const MD=['माध्यिका (median): मानों को बढ़ते क्रम में लगाएँ; विषम संख्या हो तो बीच वाला मान, सम हो तो बीच के दो मानों का औसत।','Median: arrange values in increasing order; for an odd count take the middle value, for an even count the average of the two middle values.'];
const T=(n,h,e)=>['आइए पता लगाएँ '+n+' ('+h+')','Figure it Out '+n+' ('+e+')'];
const WM=['माध्यिका निकालने से पहले क्रम में लगाना ज़रूरी है।','Values must be sorted before finding the median.'];

SX('7-maths-13',T('A','पृष्ठ 101','Page 101'),[
{n:'1',q:['गेंद के उछाल: 6, 2, 9, 5, 4, 6, 3, 5। माध्य निकालिए।','Bounces of a ball: 6, 2, 9, 5, 4, 6, 3, 5. Find the mean.'],
 c:MN,
 s:['6 + 2 + 9 + 5 + 4 + 6 + 3 + 5 = 40','40 ÷ 8 = 5'],
 a:'5'},
{n:'4',q:['दौड़ के समय (सेकंड): निखिल 17, 18, 17, 16, 19, 17, 18; सुनील 20, 18, 18, 17, 16, 16, 17। औसत से कौन तेज़ है?','Race times (seconds): Nikhil 17, 18, 17, 16, 19, 17, 18; Sunil 20, 18, 18, 17, 16, 16, 17. Who is faster on average?'],
 c:MN,
 s:['Nikhil: 122 ÷ 7 ≈ 17.43','Sunil: 122 ÷ 7 ≈ 17.43'],
 a:['दोनों का औसत समय बराबर (≈ 17.43 s)','Both have the same average time (≈ 17.43 s)'],
 w:['दौड़ में कम समय = तेज़; यहाँ दोनों बराबर हैं।','In a race less time = faster; here both are equal.']},
{n:'5',q:['6 वर्षों में स्कूल में दाखिले: 1555, 1670, 1750, 2013, 2040, 2126। औसत?','Enrolment over 6 years: 1555, 1670, 1750, 2013, 2040, 2126. Find the average.'],
 c:MN,
 s:['Sum = 11154','11154 ÷ 6 = 1859'],
 a:'1859'}
]);

SX('7-maths-13',T('B','पृष्ठ 112','Page 112'),[
{n:'2',q:['20 विद्यार्थियों के पालतू पशु: 0, 1, 0, 4, 8, 0, 0, 2, 1, 1, 5, 3, 4, 0, 0, 10, 25, 2, 2, 4। माध्य और माध्यिका निकालिए।','Pets of 20 students: 0, 1, 0, 4, 8, 0, 0, 2, 1, 1, 5, 3, 4, 0, 0, 10, 25, 2, 2, 4. Find the mean and median.'],
 c:MD,
 s:['Sum = 72, mean = 72 ÷ 20 = 3.6','Sorted: 0,0,0,0,0,0,1,1,1,2,2,2,3,4,4,4,5,8,10,25','10th and 11th = 2, 2 ⇒ median = 2'],
 a:['माध्य 3.6, माध्यिका 2 (25 जैसे बहुत बड़े मान से माध्य बढ़ जाता है)','Mean 3.6, median 2 (one big value like 25 pulls the mean up)'],
 w:WM},
{n:'3',q:['29 खजूर के पेड़ों की ऊँचाई (फुट): 50, 45, 43, 52, 61, 63, 46, 55, 60, 55, 59, 56, 56, 49, 54, 65, 66, 51, 44, 58, 60, 54, 52, 57, 61, 62, 60, 60, 67। माध्य, माध्यिका और माध्य से छोटे पेड़ों की संख्या?','Heights of 29 date palms (ft): 50, 45, 43, 52, 61, 63, 46, 55, 60, 55, 59, 56, 56, 49, 54, 65, 66, 51, 44, 58, 60, 54, 52, 57, 61, 62, 60, 60, 67. Find the mean, median and number of trees shorter than the mean.'],
 c:MD,
 s:['Sum = 1621','Mean = 1621 ÷ 29 ≈ 55.9','Sorted: 43,44,45,46,49,50,51,52,52,54,54,55,55,56,56,57,...,67','15th value = 56 ⇒ median 56',['55.9 से छोटे: 43 से 55 तक 13 पेड़','Shorter than 55.9: 13 trees (43 to 55)']],
 a:['माध्य ≈ 55.9 फुट, माध्यिका 56 फुट, 13 पेड़ माध्य से छोटे','Mean ≈ 55.9 ft, median 56 ft, 13 trees shorter than the mean']},
{n:'4',q:['नल से पानी (लीटर): 5.6, 8, 3.09, 12.9, 6.5, 12.1, 11.3, 20.5, 7.4। (a) क्या माध्य या माध्यिका 25 और 30 के बीच हो सकते हैं? (b) क्या ये सबसे छोटे से कम या सबसे बड़े से अधिक हो सकते हैं?','Water from a tap (L): 5.6, 8, 3.09, 12.9, 6.5, 12.1, 11.3, 20.5, 7.4. (a) Can the mean or median be between 25 and 30? (b) Can they be below the smallest or above the largest value?'],
 c:MD,
 s:['Sorted: 3.09, 5.6, 6.5, 7.4, 8, 11.3, 12.1, 12.9, 20.5','Median = 8,  mean = 87.39 ÷ 9 ≈ 9.71',['सबसे बड़ा मान 20.5 < 25','Largest value 20.5 < 25']],
 a:['(a) नहीं (b) नहीं; माध्य और माध्यिका हमेशा सबसे छोटे और सबसे बड़े मान के बीच रहते हैं','(a) No (b) No; the mean and median always lie between the smallest and largest values']},
{n:'7',q:['सूमो पहलवानों का वज़न (kg): 295.2, 250.7, 234.1, 221.0, 200.9; बैले नर्तकों का: 40.3, 37.6, 38.8, 45.5, 44.1, 48.2। दोनों के औसत की तुलना कीजिए।','Weights of sumo wrestlers (kg): 295.2, 250.7, 234.1, 221.0, 200.9; ballet dancers: 40.3, 37.6, 38.8, 45.5, 44.1, 48.2. Compare the averages.'],
 c:MN,
 s:['1201.9 ÷ 5 = 240.38','254.5 ÷ 6 ≈ 42.42','240.38 ÷ 42.42 ≈ 5.67'],
 a:['सूमो पहलवानों का औसत लगभग 5.7 गुना','Sumo average is about 5.7 times']}
]);

SX('7-maths-13',T('C','पृष्ठ 122','Page 122'),[
{n:'1',q:['गति (km/h): पेरेग्रीन बाज़ 322, स्पाइन-टेल्ड स्विफ़्ट 170, सेलफ़िश 109, प्रॉन्गहॉर्न 88, शुतुरमुर्ग 64, ग्रीन डार्नर ड्रैगनफ़्लाई 64, उड़न मछली 56, हम्पबैक व्हेल 26, ऑस्ट्रेलियन टाइगर बीटल 8। (c) कौन किसका लगभग दुगुना तेज़ है? (d) सेलफ़िश हम्पबैक व्हेल से लगभग कितने गुना तेज़ है?','Speeds (km/h): peregrine falcon 322, spine-tailed swift 170, sailfish 109, pronghorn 88, ostrich 64, green darner dragonfly 64, flying fish 56, humpback whale 26, Australian tiger beetle 8. (c) Which animal is about twice as fast as another? (d) About how many times faster is the sailfish than the humpback whale?'],
 c:['कितने गुना = बड़ी गति ÷ छोटी गति।','How many times = bigger speed ÷ smaller speed.'],
 s:['109 ÷ 56 ≈ 1.95 ≈ 2','170 ÷ 88 ≈ 1.93 ≈ 2','109 ÷ 26 ≈ 4.2'],
 a:['(c) सेलफ़िश ≈ 2 × उड़न मछली, स्विफ़्ट ≈ 2 × प्रॉन्गहॉर्न (d) लगभग 4 गुना','(c) Sailfish ≈ 2 × flying fish, swift ≈ 2 × pronghorn (d) about 4 times'],
 w:['शुतुरमुर्ग और ड्रैगनफ़्लाई दोनों 64 km/h हैं, यानी बराबर।','The ostrich and the dragonfly are both 64 km/h, i.e. equal.']}
]);

SX('7-maths-13',T('D','पृष्ठ 129','Page 129'),[
{n:'3',q:['GK क्विज़ अंक: समूह 1: 85, 76, 90, 85, 39, 48, 56, 95, 81, 75; समूह 2: 68, 59, 73, 86, 47, 79, 90, 93, 86। माध्य और माध्यिका से तुलना कीजिए।','GK quiz scores: Group 1: 85, 76, 90, 85, 39, 48, 56, 95, 81, 75; Group 2: 68, 59, 73, 86, 47, 79, 90, 93, 86. Compare using mean and median.'],
 c:MD,
 s:['G1: 730 ÷ 10 = 73;  sorted 39,48,56,75,76,81,85,85,90,95 → (76 + 81) ÷ 2 = 78.5','G2: 681 ÷ 9 ≈ 75.7;  sorted 47,59,68,73,79,86,86,90,93 → 79'],
 a:['समूह 2 का माध्य (75.7) और माध्यिका (79) दोनों अधिक','Group 2 has higher mean (75.7) and median (79)'],
 w:WM},
{n:'5',q:['17 बच्चों की ऊँचाई (cm): 106, 110, 123, 125, 117, 120, 112, 115, 110, 120, 115, 102, 115, 115, 109, 115, 101। माध्यिका निकालिए।','Heights of 17 children (cm): 106, 110, 123, 125, 117, 120, 112, 115, 110, 120, 115, 102, 115, 115, 109, 115, 101. Find the median.'],
 c:MD,
 s:['Sorted: 101,102,106,109,110,110,112,115,115,115,115,115,117,120,120,123,125','9th value = 115',['115 से कम 7, ठीक 115 वाले 5, अधिक 5','7 below 115, five at 115, 5 above']],
 a:'115 cm'},
{n:'7',q:['दो सेक्शनों में 15-15 लड़के और 15-15 लड़कियाँ हैं। एक सेक्शन की औसत ऊँचाई 154.2 cm है। दूसरे सेक्शन के बारे में क्या कह सकते हैं?','Two sections each have 15 boys and 15 girls. One section has an average height of 154.2 cm. What can you say about the other section?'],
 c:MN,
 s:[['एक समूह का औसत दूसरे समूह के बारे में कुछ तय नहीं करता','The average of one group does not fix anything about another']],
 a:['कुछ नहीं कहा जा सकता (तय नहीं)','Cannot be determined']},
{n:'10',q:['सुडोकू हल करने का समय (s): पहला हफ्ता 410, 400, 370, 340, 360, 400, 320, 330, 310; दूसरा हफ्ता 320, 290, 380, 280, 270, 230, 220, 240। हर हफ्ते का माध्य और माध्यिका? क्या सुधार हुआ?','Sudoku times (s): week 1: 410, 400, 370, 340, 360, 400, 320, 330, 310; week 2: 320, 290, 380, 280, 270, 230, 220, 240. Mean and median of each week? Any improvement?'],
 c:MD,
 s:['W1: 3240 ÷ 9 = 360;  sorted 310,...,410 → 5th = 360','W2: 2230 ÷ 8 = 278.75;  sorted 220,230,240,270,280,290,320,380 → (270 + 280) ÷ 2 = 275'],
 a:['पहला हफ्ता: माध्य 360, माध्यिका 360; दूसरा: माध्य 278.75, माध्यिका 275 — समय घटा, यानी सुधार हुआ','Week 1: mean 360, median 360; week 2: mean 278.75, median 275 — times fell, so there is improvement']}
]);
})();
