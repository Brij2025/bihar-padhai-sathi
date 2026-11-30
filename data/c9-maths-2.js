// Class 9 Maths (NCERT rationalised book used in Bihar Board schools): chapters 7-12.
(function(){const L=(k,n,e,y,t,q)=>{CH[k]={notes:n,ex:e,key:y,terms:t,quiz:q}};
const Y=(a,b)=>[a,b];
const S=(...p)=>[p,p];
const M=(...p)=>[p.map(x=>x[0]),p.map(x=>x[1])];

L('9-maths-7',[
 Y('सर्वांगसम आकृतियाँ: जो आकार और माप में बिल्कुल एक जैसी हों (एक को दूसरे पर रखें तो पूरी ढक जाए)। ΔABC ≅ ΔPQR में A↔P, B↔Q, C↔R।','Congruent figures: exactly the same shape and size (one covers the other completely). In ΔABC ≅ ΔPQR, A↔P, B↔Q, C↔R.'),
 Y('सर्वांगसमता के नियम: SAS (दो भुजाएँ और बीच का कोण), ASA (दो कोण और बीच की भुजा), AAS (दो कोण और कोई एक भुजा), SSS (तीनों भुजाएँ), RHS (समकोण, कर्ण और एक भुजा)।','Congruence rules: SAS (two sides and included angle), ASA (two angles and included side), AAS (two angles and any side), SSS (three sides), RHS (right angle, hypotenuse, one side).'),
 Y('CPCT: सर्वांगसम त्रिभुजों के संगत भाग बराबर होते हैं। पहले सर्वांगसमता सिद्ध करें, फिर CPCT से भुजा या कोण बराबर बताएँ।','CPCT: corresponding parts of congruent triangles are equal. First prove congruence, then use CPCT for equal sides or angles.'),
 Y('समद्विबाहु त्रिभुज: बराबर भुजाओं के सामने के कोण बराबर होते हैं; और बराबर कोणों के सामने की भुजाएँ बराबर।','Isosceles triangle: angles opposite equal sides are equal; and sides opposite equal angles are equal.'),
 Y('ध्यान दें: AAA (तीनों कोण बराबर) से सर्वांगसमता सिद्ध नहीं होती; त्रिभुज छोटा-बड़ा हो सकता है। SSA भी नियम नहीं है।','Note: AAA does not prove congruence; triangles can differ in size. SSA is not a rule either.')
],[
 Y('उदाहरण: ΔABC में AB = AC और ∠B = 50°। तो ∠C = 50°, ∠A = 180° − 100° = 80°।','Example: in ΔABC, AB = AC and ∠B = 50°. Then ∠C = 50°, ∠A = 80°.'),
 Y('उदाहरण: AB और CD एक-दूसरे को O पर समद्विभाजित करते हैं। ΔAOC और ΔBOD में OA = OB, OC = OD, ∠AOC = ∠BOD (शीर्षाभिमुख)। SAS से सर्वांगसम, इसलिए CPCT से AC = BD।','Example: AB and CD bisect each other at O. In ΔAOC and ΔBOD: OA = OB, OC = OD, ∠AOC = ∠BOD (vertically opposite). By SAS they are congruent, so AC = BD by CPCT.')
],
 Y('SAS, ASA, AAS, SSS, RHS; CPCT; समद्विबाहु: बराबर भुजाओं के सामने बराबर कोण; AAA और SSA नियम नहीं।','SAS, ASA, AAS, SSS, RHS; CPCT; isosceles: equal angles opposite equal sides; AAA and SSA are not rules.'),
 [Y('सर्वांगसम: आकार और माप दोनों में बराबर।','Congruent: equal in shape and size.'),Y('CPCT: सर्वांगसम त्रिभुजों के संगत भाग।','CPCT: corresponding parts of congruent triangles.'),Y('समद्विबाहु त्रिभुज: जिसकी दो भुजाएँ बराबर हों।','Isosceles triangle: two sides equal.'),Y('कर्ण: समकोण त्रिभुज में समकोण के सामने की सबसे लंबी भुजा।','Hypotenuse: the longest side, opposite the right angle.'),Y('अंतर्गत कोण: दो भुजाओं के बीच का कोण।','Included angle: the angle between two sides.')],
 [Q(Y('दो भुजाएँ और उनके बीच का कोण बराबर हो तो नियम?','Two sides and the included angle equal: rule?'),S('SSS','SAS','ASA','RHS'),1,Y('SAS।','SAS.')),
  Q(Y('कौन सा सर्वांगसमता नियम नहीं है?','Which is NOT a congruence rule?'),S('SSS','ASA','AAA','RHS'),2,Y('AAA से केवल आकार एक जैसा होता है, माप नहीं।','AAA gives same shape, not size.')),
  Q(Y('RHS नियम किस त्रिभुज के लिए है?','RHS rule applies to?'),M(['समकोण त्रिभुज','right triangles'],['समबाहु','equilateral'],['अधिक कोण','obtuse'],['हर त्रिभुज','all triangles']),0,Y('समकोण त्रिभुज।','Right triangles.')),
  Q(Y('ΔABC में AB = AC, ∠C = 70°। ∠A = ?','In ΔABC, AB = AC, ∠C = 70°. ∠A = ?'),S('70°','40°','55°','110°'),1,Y('∠B = 70°, ∠A = 180 − 140 = 40।','∠B = 70°, ∠A = 40°.')),
  Q(Y('समबाहु त्रिभुज का हर कोण?','Each angle of an equilateral triangle?'),S('45°','60°','90°','30°'),1,Y('180 ÷ 3।','180 ÷ 3.')),
  Q(Y('CPCT का अर्थ?','CPCT means?'),M(['सर्वांगसम त्रिभुजों के संगत भाग','corresponding parts of congruent triangles'],['समांतर रेखाओं के कोण','angles of parallel lines'],['वृत्त की जीवा','chord of circle'],['कोई नियम नहीं','no rule']),0,Y('सर्वांगसम त्रिभुजों के संगत भाग बराबर।','Corresponding parts of congruent triangles are equal.')),
  Q(Y('ΔABC ≅ ΔPQR हो तो BC किसके बराबर?','If ΔABC ≅ ΔPQR, BC equals?'),S('PQ','QR','PR','AC'),1,Y('B↔Q, C↔R।','B↔Q, C↔R.')),
  Q(Y('तीनों भुजाएँ बराबर हों तो नियम?','All three sides equal: rule?'),S('SAS','ASA','SSS','AAS'),2,Y('SSS।','SSS.')),
  Q(Y('समद्विबाहु त्रिभुज में शीर्ष कोण 100° है। आधार कोण?','Isosceles triangle with vertex angle 100°. Base angles?'),S('40°','50°','80°','100°'),0,Y('(180 − 100) ÷ 2 = 40।','(180 − 100) ÷ 2 = 40.')),
  Q(Y('दो कोण और बीच की भुजा बराबर: नियम?','Two angles and included side: rule?'),S('ASA','SAS','RHS','SSS'),0,Y('ASA।','ASA.'))]);

L('9-maths-8',[
 Y('चतुर्भुज: चार भुजाओं वाली बंद आकृति; चारों कोणों का जोड़ 360°।','Quadrilateral: a closed figure with four sides; angles sum to 360°.'),
 Y('समांतर चतुर्भुज: सम्मुख भुजाएँ समांतर। इसमें सम्मुख भुजाएँ बराबर, सम्मुख कोण बराबर, विकर्ण एक-दूसरे को समद्विभाजित करते हैं, विकर्ण इसे दो सर्वांगसम त्रिभुजों में बाँटता है।','Parallelogram: opposite sides parallel. Opposite sides equal, opposite angles equal, diagonals bisect each other, a diagonal divides it into two congruent triangles.'),
 Y('विशेष समांतर चतुर्भुज: आयत (हर कोण 90°, विकर्ण बराबर), समचतुर्भुज (चारों भुजाएँ बराबर, विकर्ण लंब समद्विभाजक), वर्ग (दोनों गुण)।','Special parallelograms: rectangle (all angles 90°, equal diagonals), rhombus (all sides equal, diagonals perpendicular bisectors), square (both).'),
 Y('यदि किसी चतुर्भुज की सम्मुख भुजाओं का एक जोड़ा बराबर और समांतर हो, तो वह समांतर चतुर्भुज है।','If one pair of opposite sides of a quadrilateral is equal and parallel, it is a parallelogram.'),
 Y('मध्य-बिंदु प्रमेय: त्रिभुज की दो भुजाओं के मध्य-बिंदुओं को मिलाने वाला रेखाखंड तीसरी भुजा के समांतर और उसका आधा होता है। इसका विलोम भी सत्य है।','Mid-point theorem: the segment joining mid-points of two sides of a triangle is parallel to the third side and half of it. Its converse is also true.')
],[
 Y('उदाहरण: समांतर चतुर्भुज का एक कोण 70° है। सम्मुख कोण 70°, बाकी दो 110° (आसन्न कोणों का जोड़ 180°)।','Example: one angle of a parallelogram is 70°. Opposite 70°, other two 110° each (adjacent angles sum to 180°).'),
 Y('उदाहरण: ΔABC में BC = 10 cm। AB और AC के मध्य-बिंदु D, E हैं। DE = 10 ÷ 2 = 5 cm और DE ∥ BC।','Example: in ΔABC, BC = 10 cm, D and E are mid-points of AB and AC. DE = 5 cm and DE ∥ BC.'),
 Y('उदाहरण: चतुर्भुज के तीन कोण 80°, 95°, 105°। चौथा = 360° − 280° = 80°।','Example: three angles of a quadrilateral are 80°, 95°, 105°. Fourth = 80°.')
],
 Y('चतुर्भुज कोण योग 360°; समांतर चतुर्भुज: सम्मुख भुजा व कोण बराबर, विकर्ण समद्विभाजित; मध्य-बिंदु प्रमेय: DE ∥ BC, DE = BC/2।','Angles sum 360°; parallelogram: opposite sides and angles equal, diagonals bisect; mid-point theorem: DE ∥ BC, DE = BC/2.'),
 [Y('समांतर चतुर्भुज: सम्मुख भुजाएँ समांतर।','Parallelogram: opposite sides parallel.'),Y('समचतुर्भुज: चारों भुजाएँ बराबर।','Rhombus: all four sides equal.'),Y('समलंब: केवल एक जोड़ी सम्मुख भुजाएँ समांतर।','Trapezium: only one pair of opposite sides parallel.'),Y('विकर्ण: सम्मुख शीर्षों को मिलाने वाला रेखाखंड।','Diagonal: segment joining opposite vertices.'),Y('मध्य-बिंदु: रेखाखंड को दो बराबर भागों में बाँटने वाला बिंदु।','Mid-point: point dividing a segment into two equal parts.')],
 [Q(Y('चतुर्भुज के कोणों का जोड़?','Sum of angles of a quadrilateral?'),S('180°','270°','360°','540°'),2,Y('360°।','360°.')),
  Q(Y('समांतर चतुर्भुज के विकर्ण:','Diagonals of a parallelogram:'),M(['एक-दूसरे को समद्विभाजित करते हैं','bisect each other'],['हमेशा बराबर','always equal'],['हमेशा लंबवत','always perpendicular'],['कभी नहीं मिलते','never meet']),0,Y('समद्विभाजित।','Bisect each other.')),
  Q(Y('किसके विकर्ण बराबर होते हैं?','Which has equal diagonals?'),M(['आयत','rectangle'],['समचतुर्भुज','rhombus'],['समलंब','trapezium'],['पतंग','kite']),0,Y('आयत (और वर्ग)।','Rectangle (and square).')),
  Q(Y('समचतुर्भुज के विकर्ण एक-दूसरे को कैसे काटते हैं?','Rhombus diagonals cut each other at?'),S('60°','90°','45°','180°'),1,Y('समकोण पर।','Right angles.')),
  Q(Y('समांतर चतुर्भुज का एक कोण 120°, आसन्न कोण?','Parallelogram angle 120°, adjacent angle?'),S('120°','60°','90°','240°'),1,Y('180 − 120।','180 − 120.')),
  Q(Y('मध्य-बिंदु प्रमेय में DE = ?','Mid-point theorem: DE = ?'),S('BC','2BC','BC/2','BC/3'),2,Y('आधा।','Half.')),
  Q(Y('BC = 14 cm, DE (मध्य-बिंदु रेखा) = ?','BC = 14 cm, DE = ?'),S('7 cm','14 cm','28 cm','3.5 cm'),0,Y('14 ÷ 2।','14 ÷ 2.')),
  Q(Y('चतुर्भुज के कोण 2:3:3:4 में हैं। सबसे बड़ा?','Angles in ratio 2:3:3:4. Largest?'),S('90°','120°','100°','150°'),1,Y('12x = 360, x = 30, 4x = 120।','12x = 360, 4x = 120.')),
  Q(Y('केवल एक जोड़ी समांतर भुजा वाला चतुर्भुज?','Quadrilateral with only one pair of parallel sides?'),M(['समलंब','trapezium'],['आयत','rectangle'],['समचतुर्भुज','rhombus'],['वर्ग','square']),0,Y('समलंब।','Trapezium.')),
  Q(Y('समांतर चतुर्भुज का विकर्ण उसे बाँटता है:','A diagonal divides a parallelogram into:'),M(['दो सर्वांगसम त्रिभुज','two congruent triangles'],['दो आयत','two rectangles'],['चार त्रिभुज','four triangles'],['दो वर्ग','two squares']),0,Y('दो सर्वांगसम त्रिभुज।','Two congruent triangles.'))]);

L('9-maths-9',[
 Y('वृत्त: एक तल में एक स्थिर बिंदु (केंद्र) से समान दूरी (त्रिज्या) पर स्थित बिंदुओं का समूह। जीवा: वृत्त के दो बिंदुओं को मिलाने वाला रेखाखंड; सबसे बड़ी जीवा व्यास है।','Circle: all points in a plane at equal distance (radius) from a fixed point (centre). Chord: segment joining two points on the circle; the longest chord is the diameter.'),
 Y('बराबर जीवाएँ केंद्र पर बराबर कोण बनाती हैं; और बराबर कोण बनाने वाली जीवाएँ बराबर होती हैं।','Equal chords subtend equal angles at the centre, and chords subtending equal angles are equal.'),
 Y('केंद्र से जीवा पर डाला गया लंब जीवा को समद्विभाजित करता है। केंद्र को जीवा के मध्य-बिंदु से मिलाने वाली रेखा जीवा पर लंब होती है। तीन असंरेख बिंदुओं से एक ही वृत्त जाता है।','The perpendicular from the centre to a chord bisects it. The line from the centre to a chord\'s mid-point is perpendicular to it. Exactly one circle passes through three non-collinear points.'),
 Y('बराबर जीवाएँ केंद्र से बराबर दूरी पर होती हैं।','Equal chords are equidistant from the centre.'),
 Y('चाप द्वारा केंद्र पर बना कोण, वृत्त के बाकी भाग पर बने कोण का दोगुना होता है। एक ही वृत्तखंड के कोण बराबर होते हैं। अर्धवृत्त में बना कोण 90° होता है।','The angle an arc subtends at the centre is double the angle at any point on the rest of the circle. Angles in the same segment are equal. The angle in a semicircle is 90°.'),
 Y('चक्रीय चतुर्भुज: चारों शीर्ष वृत्त पर। इसके सम्मुख कोणों का जोड़ 180° होता है।','Cyclic quadrilateral: all four vertices on a circle. Its opposite angles sum to 180°.')
],[
 Y('उदाहरण: त्रिज्या 5 cm, केंद्र से जीवा की दूरी 3 cm। आधी जीवा = √(25 − 9) = 4 cm, पूरी जीवा = 8 cm।','Example: radius 5 cm, chord 3 cm from centre. Half chord = √(25 − 9) = 4 cm, chord = 8 cm.'),
 Y('उदाहरण: चाप केंद्र पर 100° बनाता है, तो वृत्त पर 50°।','Example: arc makes 100° at centre, so 50° on the circle.'),
 Y('उदाहरण: चक्रीय चतुर्भुज ABCD में ∠A = 75°, तो ∠C = 105°।','Example: cyclic quadrilateral ABCD with ∠A = 75°, so ∠C = 105°.')
],
 Y('केंद्र से लंब जीवा को आधा करता है; बराबर जीवाएँ केंद्र से बराबर दूरी पर; केंद्र पर कोण = 2 × परिधि पर कोण; अर्धवृत्त में 90°; चक्रीय चतुर्भुज सम्मुख कोण 180°।','Perpendicular from centre bisects chord; equal chords equidistant; centre angle = 2 × circumference angle; semicircle 90°; cyclic opposite angles 180°.'),
 [Y('त्रिज्या: केंद्र से वृत्त तक की दूरी।','Radius: distance from centre to circle.'),Y('जीवा: वृत्त के दो बिंदुओं को मिलाने वाला रेखाखंड।','Chord: segment joining two points of the circle.'),Y('व्यास: केंद्र से होकर जाने वाली जीवा; व्यास = 2 × त्रिज्या।','Diameter: chord through the centre; = 2 × radius.'),Y('चाप: वृत्त का एक हिस्सा।','Arc: a part of the circle.'),Y('वृत्तखंड: जीवा और चाप के बीच का भाग।','Segment: region between a chord and an arc.'),Y('चक्रीय चतुर्भुज: जिसके चारों शीर्ष वृत्त पर हों।','Cyclic quadrilateral: all four vertices on a circle.')],
 [Q(Y('वृत्त की सबसे बड़ी जीवा?','Longest chord of a circle?'),M(['व्यास','diameter'],['त्रिज्या','radius'],['चाप','arc'],['स्पर्श रेखा','tangent']),0,Y('व्यास।','Diameter.')),
  Q(Y('अर्धवृत्त में बना कोण?','Angle in a semicircle?'),S('45°','60°','90°','180°'),2,Y('90°।','90°.')),
  Q(Y('चाप केंद्र पर 80° बनाए तो वृत्त पर?','Arc makes 80° at centre; on circle?'),S('40°','80°','160°','20°'),0,Y('आधा।','Half.')),
  Q(Y('चक्रीय चतुर्भुज में ∠B = 110°, ∠D = ?','Cyclic quadrilateral ∠B = 110°, ∠D = ?'),S('70°','110°','90°','250°'),0,Y('180 − 110।','180 − 110.')),
  Q(Y('त्रिज्या 13 cm, केंद्र से जीवा 5 cm दूर। जीवा?','Radius 13 cm, chord 5 cm from centre. Chord?'),S('12 cm','24 cm','18 cm','8 cm'),1,Y('√(169 − 25) = 12, जीवा = 24।','Half = 12, chord = 24.')),
  Q(Y('तीन असंरेख बिंदुओं से कितने वृत्त?','Circles through three non-collinear points?'),M(['एक','one'],['दो','two'],['अनगिनत','infinitely many'],['कोई नहीं','none']),0,Y('केवल एक।','Exactly one.')),
  Q(Y('केंद्र से जीवा पर लंब:','Perpendicular from centre to chord:'),M(['जीवा को समद्विभाजित करता है','bisects the chord'],['जीवा के बराबर है','equals the chord'],['व्यास है','is the diameter'],['कुछ नहीं','nothing']),0,Y('समद्विभाजित।','Bisects it.')),
  Q(Y('बराबर जीवाएँ केंद्र से:','Equal chords are from the centre:'),M(['बराबर दूरी पर','equidistant'],['अलग दूरी पर','at different distances'],['केंद्र से होकर','through the centre'],['बाहर','outside']),0,Y('बराबर दूरी पर।','Equidistant.')),
  Q(Y('एक ही वृत्तखंड में बने कोण:','Angles in the same segment are:'),M(['बराबर','equal'],['पूरक','complementary'],['संपूरक','supplementary'],['90°','90°']),0,Y('बराबर।','Equal.')),
  Q(Y('व्यास 14 cm, त्रिज्या?','Diameter 14 cm, radius?'),S('7 cm','28 cm','14 cm','3.5 cm'),0,Y('14 ÷ 2।','14 ÷ 2.'))]);

L('9-maths-10',[
 Y('जब त्रिभुज की ऊँचाई पता न हो पर तीनों भुजाएँ पता हों, तो हीरोन का सूत्र लगाते हैं।','When the height is not known but all three sides are, use Heron\'s formula.'),
 Y('पहले अर्धपरिमाप s = (a + b + c) ÷ 2 निकालें।','First find the semi-perimeter s = (a + b + c) ÷ 2.'),
 Y('क्षेत्रफल = √[s(s − a)(s − b)(s − c)]।','Area = √[s(s − a)(s − b)(s − c)].'),
 Y('समबाहु त्रिभुज (भुजा a) का क्षेत्रफल = (√3/4)a²। चतुर्भुज का क्षेत्रफल: विकर्ण से दो त्रिभुज बनाकर दोनों का क्षेत्रफल जोड़ें।','Equilateral triangle (side a): area = (√3/4)a². Quadrilateral: split by a diagonal into two triangles and add their areas.'),
 Y('हीरोन (लगभग 10 ई.) मिस्र के अलेक्ज़ेंड्रिया के गणितज्ञ थे।','Heron (about AD 10) was a mathematician of Alexandria, Egypt.')
],[
 Y('उदाहरण: भुजाएँ 3, 4, 5 cm। s = 6। क्षेत्रफल = √(6 × 3 × 2 × 1) = √36 = 6 cm²।','Example: sides 3, 4, 5 cm. s = 6. Area = √(6 × 3 × 2 × 1) = 6 cm².'),
 Y('उदाहरण: भुजाएँ 13, 14, 15 m। s = 21। क्षेत्रफल = √(21 × 8 × 7 × 6) = √7056 = 84 m²।','Example: sides 13, 14, 15 m. s = 21. Area = √(21 × 8 × 7 × 6) = √7056 = 84 m².'),
 Y('उदाहरण: त्रिभुज का परिमाप 32 cm, दो भुजाएँ 8 cm और 11 cm। तीसरी = 13 cm, s = 16। क्षेत्रफल = √(16 × 8 × 5 × 3) = √1920 = 8√30 cm² (लगभग 43.8 cm²)।','Example: perimeter 32 cm, two sides 8 and 11 cm. Third = 13, s = 16. Area = √1920 = 8√30 cm² (about 43.8 cm²).')
],
 Y('s = (a + b + c)/2; क्षेत्रफल = √[s(s−a)(s−b)(s−c)]; समबाहु = (√3/4)a²।','s = (a+b+c)/2; area = √[s(s−a)(s−b)(s−c)]; equilateral = (√3/4)a².'),
 [Y('परिमाप: सभी भुजाओं का जोड़।','Perimeter: sum of all sides.'),Y('अर्धपरिमाप (s): परिमाप का आधा।','Semi-perimeter (s): half the perimeter.'),Y('क्षेत्रफल: आकृति द्वारा घेरी गई जगह (वर्ग इकाई में)।','Area: space enclosed by a figure (in square units).'),Y('विषमबाहु त्रिभुज: तीनों भुजाएँ अलग।','Scalene triangle: all sides different.')],
 [Q(Y('भुजाएँ 6, 8, 10 cm। s = ?','Sides 6, 8, 10 cm. s = ?'),S('12','24','10','8'),0,Y('24 ÷ 2।','24 ÷ 2.')),
  Q(Y('भुजाएँ 6, 8, 10 cm। क्षेत्रफल?','Sides 6, 8, 10. Area?'),S('48 cm²','24 cm²','30 cm²','12 cm²'),1,Y('√(12 × 6 × 4 × 2) = √576 = 24।','√576 = 24.')),
  Q(Y('हीरोन के सूत्र में क्या चाहिए?','Heron\'s formula needs?'),M(['तीनों भुजाएँ','all three sides'],['ऊँचाई','height'],['कोण','angles'],['त्रिज्या','radius']),0,Y('तीनों भुजाएँ।','All three sides.')),
  Q(Y('समबाहु त्रिभुज, भुजा 4 cm, क्षेत्रफल?','Equilateral, side 4 cm, area?'),S('4√3 cm²','16 cm²','8√3 cm²','2√3 cm²'),0,Y('(√3/4) × 16 = 4√3।','(√3/4) × 16 = 4√3.')),
  Q(Y('भुजाएँ 5, 5, 6 cm। क्षेत्रफल?','Sides 5, 5, 6. Area?'),S('12 cm²','15 cm²','10 cm²','18 cm²'),0,Y('s = 8, √(8 × 3 × 3 × 2) = √144 = 12।','√144 = 12.')),
  Q(Y('भुजाएँ 13, 14, 15 m, क्षेत्रफल?','Sides 13, 14, 15 m, area?'),S('84 m²','42 m²','96 m²','72 m²'),0,Y('s = 21, √7056 = 84।','√7056 = 84.')),
  Q(Y('परिमाप 30 cm है तो s?','Perimeter 30 cm, s?'),S('15 cm','60 cm','10 cm','30 cm'),0,Y('आधा।','Half.')),
  Q(Y('चतुर्भुज का क्षेत्रफल हीरोन से कैसे?','Quadrilateral area by Heron?'),M(['विकर्ण से दो त्रिभुज बनाकर','split into two triangles by a diagonal'],['भुजाएँ गुणा करके','multiply sides'],['परिमाप से','from perimeter'],['नहीं हो सकता','not possible']),0,Y('दो त्रिभुजों का जोड़।','Add two triangles.')),
  Q(Y('हीरोन कहाँ के थे?','Heron was from?'),M(['अलेक्ज़ेंड्रिया, मिस्र','Alexandria, Egypt'],['भारत','India'],['चीन','China'],['रोम','Rome']),0,Y('अलेक्ज़ेंड्रिया।','Alexandria.')),
  Q(Y('भुजाएँ 3, 4, 5 cm, क्षेत्रफल?','Sides 3, 4, 5, area?'),S('6 cm²','12 cm²','7.5 cm²','10 cm²'),0,Y('√36 = 6।','√36 = 6.'))]);

L('9-maths-11',[
 Y('शंकु (त्रिज्या r, ऊँचाई h, तिर्यक ऊँचाई l): l = √(r² + h²)। वक्र पृष्ठीय क्षेत्रफल = πrl; कुल पृष्ठीय क्षेत्रफल = πr(l + r)।','Cone (radius r, height h, slant height l): l = √(r² + h²). Curved surface area = πrl; total surface area = πr(l + r).'),
 Y('गोला (त्रिज्या r): पृष्ठीय क्षेत्रफल = 4πr²। अर्धगोला: वक्र पृष्ठ = 2πr², कुल पृष्ठ (ठोस) = 3πr²।','Sphere (radius r): surface area = 4πr². Hemisphere: curved surface = 2πr², total (solid) = 3πr².'),
 Y('आयतन: शंकु = (1/3)πr²h (उसी आधार और ऊँचाई के बेलन का एक-तिहाई); गोला = (4/3)πr³; अर्धगोला = (2/3)πr³।','Volume: cone = (1/3)πr²h (one-third of a cylinder with the same base and height); sphere = (4/3)πr³; hemisphere = (2/3)πr³.'),
 Y('इकाइयाँ: क्षेत्रफल cm² या m² में, आयतन cm³ या m³ में। 1 m³ = 1000 लीटर; 1000 cm³ = 1 लीटर। प्रायः π = 22/7 लेते हैं।','Units: area in cm² or m², volume in cm³ or m³. 1 m³ = 1000 litres; 1000 cm³ = 1 litre. Usually π = 22/7.')
],[
 Y('उदाहरण: शंकु r = 7 cm, h = 24 cm। l = √(49 + 576) = 25 cm। वक्र पृष्ठ = 22/7 × 7 × 25 = 550 cm²। आयतन = 1/3 × 22/7 × 49 × 24 = 1232 cm³।','Example: cone r = 7, h = 24 cm. l = 25 cm. CSA = 550 cm². Volume = 1232 cm³.'),
 Y('उदाहरण: गोला r = 7 cm। पृष्ठ = 4 × 22/7 × 49 = 616 cm²। आयतन = 4/3 × 22/7 × 343 = 1437.33 cm³ (लगभग)।','Example: sphere r = 7 cm. Surface = 616 cm². Volume ≈ 1437.33 cm³.'),
 Y('उदाहरण: अर्धगोलाकार कटोरा r = 3.5 cm। आयतन = 2/3 × 22/7 × 42.875 ≈ 89.83 cm³, यानी लगभग 0.09 लीटर।','Example: hemispherical bowl r = 3.5 cm. Volume ≈ 89.83 cm³, about 0.09 litre.')
],
 Y('शंकु: l = √(r²+h²), CSA = πrl, TSA = πr(l+r), V = ⅓πr²h; गोला: 4πr², V = 4/3πr³; अर्धगोला: 2πr², 3πr², V = 2/3πr³।','Cone: l, πrl, πr(l+r), ⅓πr²h; sphere: 4πr², 4/3πr³; hemisphere: 2πr², 3πr², 2/3πr³.'),
 [Y('तिर्यक ऊँचाई (l): शंकु के शीर्ष से आधार के किनारे तक की दूरी।','Slant height (l): distance from the cone\'s tip to the edge of its base.'),Y('वक्र पृष्ठीय क्षेत्रफल: केवल घुमावदार सतह का क्षेत्रफल।','Curved surface area: area of the curved surface only.'),Y('कुल पृष्ठीय क्षेत्रफल: वक्र + समतल सतहें।','Total surface area: curved + flat surfaces.'),Y('आयतन: वस्तु द्वारा घेरी गई जगह।','Volume: space occupied by a solid.'),Y('धारिता: बर्तन में भरी जा सकने वाली मात्रा (लीटर में)।','Capacity: how much a container can hold (in litres).')],
 [Q(Y('शंकु का आयतन?','Volume of a cone?'),S('πr²h','⅓πr²h','4/3πr³','2πrh'),1,Y('⅓πr²h।','⅓πr²h.')),
  Q(Y('गोले का पृष्ठीय क्षेत्रफल?','Surface area of a sphere?'),S('2πr²','3πr²','4πr²','πr²'),2,Y('4πr²।','4πr².')),
  Q(Y('शंकु r = 3, h = 4, तो l = ?','Cone r = 3, h = 4, l = ?'),S('5','7','12','25'),0,Y('√(9 + 16) = 5।','√25 = 5.')),
  Q(Y('ठोस अर्धगोले का कुल पृष्ठीय क्षेत्रफल?','TSA of a solid hemisphere?'),S('2πr²','3πr²','4πr²','πr²'),1,Y('2πr² + πr²।','2πr² + πr².')),
  Q(Y('गोले का आयतन?','Volume of a sphere?'),S('4/3πr³','2/3πr³','πr³','4πr²'),0,Y('4/3πr³।','4/3πr³.')),
  Q(Y('1 m³ = ? लीटर','1 m³ = ? litres'),S('10','100','1000','10000'),2,Y('1000।','1000.')),
  Q(Y('शंकु r = 7 cm, l = 10 cm, वक्र पृष्ठ?','Cone r = 7, l = 10, CSA?'),S('220 cm²','154 cm²','440 cm²','70 cm²'),0,Y('22/7 × 7 × 10 = 220।','220.')),
  Q(Y('गोला r = 7 cm, पृष्ठीय क्षेत्रफल?','Sphere r = 7 cm, surface area?'),S('616 cm²','154 cm²','308 cm²','1232 cm²'),0,Y('4 × 22/7 × 49 = 616।','616.')),
  Q(Y('शंकु का आयतन उसी आधार-ऊँचाई के बेलन का:','Cone volume is … of the cylinder with same base and height:'),M(['एक-तिहाई','one-third'],['आधा','half'],['दोगुना','double'],['बराबर','equal']),0,Y('एक-तिहाई।','One-third.')),
  Q(Y('त्रिज्या दोगुनी करें तो गोले का पृष्ठीय क्षेत्रफल:','If radius doubles, sphere surface area becomes:'),M(['2 गुना','2 times'],['4 गुना','4 times'],['8 गुना','8 times'],['बराबर','same']),1,Y('r² के कारण 4 गुना।','r² gives 4 times.')),
  Q(Y('अर्धगोले का आयतन?','Volume of a hemisphere?'),S('2/3πr³','4/3πr³','1/3πr³','πr³'),0,Y('गोले का आधा।','Half the sphere.'))]);

L('9-maths-12',[
 Y('आँकड़े: किसी उद्देश्य से इकट्ठे किए गए तथ्य या संख्याएँ। प्राथमिक आँकड़े: खुद इकट्ठे किए। द्वितीयक आँकड़े: किसी और स्रोत से लिए।','Data: facts or numbers collected for a purpose. Primary data: collected by yourself. Secondary data: taken from another source.'),
 Y('बारंबारता: कोई मान कितनी बार आया। बारंबारता बंटन सारणी में वर्ग (जैसे 10-20) और उनकी बारंबारता लिखते हैं। वर्ग चिह्न = (उच्च सीमा + निम्न सीमा) ÷ 2।','Frequency: how many times a value occurs. A frequency table lists classes (e.g. 10-20) with frequencies. Class mark = (upper limit + lower limit) ÷ 2.'),
 Y('दंड आलेख (बार ग्राफ़): बराबर चौड़ाई के अलग-अलग दंड, बीच में बराबर खाली जगह; दंड की ऊँचाई = मान।','Bar graph: separate bars of equal width with equal gaps; bar height = value.'),
 Y('आयतचित्र (हिस्टोग्राम): सतत वर्गों के लिए, आयत आपस में सटे रहते हैं (कोई खाली जगह नहीं)। वर्ग चौड़ाई अलग हो तो आयत की लंबाई समायोजित करते हैं।','Histogram: for continuous classes; rectangles touch each other (no gaps). If class widths differ, heights are adjusted.'),
 Y('बारंबारता बहुभुज: आयतचित्र के आयतों के ऊपरी भुजाओं के मध्य-बिंदुओं को रेखाखंडों से जोड़कर बनता है; दोनों सिरों पर शून्य बारंबारता वाले वर्ग जोड़ते हैं।','Frequency polygon: join the mid-points of the tops of the histogram bars; add zero-frequency classes at both ends.')
],[
 Y('उदाहरण: वर्ग 20-30 का वर्ग चिह्न = (20 + 30) ÷ 2 = 25।','Example: class mark of 20-30 = (20 + 30) ÷ 2 = 25.'),
 Y('उदाहरण: 20 बच्चों के अंक: 0-10 में 3, 10-20 में 7, 20-30 में 6, 30-40 में 4। आयतचित्र में x-अक्ष पर वर्ग, y-अक्ष पर बारंबारता; आयत की ऊँचाई 3, 7, 6, 4।','Example: marks of 20 students: 0-10: 3, 10-20: 7, 20-30: 6, 30-40: 4. Histogram has classes on x-axis, frequency on y-axis; heights 3, 7, 6, 4.')
],
 Y('प्राथमिक बनाम द्वितीयक आँकड़े; बारंबारता; वर्ग चिह्न = (ऊपरी + निचली)/2; दंड आलेख में खाली जगह, आयतचित्र में नहीं; बारंबारता बहुभुज = मध्य-बिंदु जोड़ना।','Primary vs secondary data; frequency; class mark; bar graph has gaps, histogram does not; frequency polygon joins mid-points.'),
 [Y('आँकड़े: इकट्ठी की गई जानकारी या संख्याएँ।','Data: collected information or numbers.'),Y('बारंबारता: किसी मान के आने की संख्या।','Frequency: number of times a value occurs.'),Y('वर्ग अंतराल: मानों का समूह, जैसे 10-20।','Class interval: a group of values, e.g. 10-20.'),Y('वर्ग माप (चौड़ाई): ऊपरी सीमा − निचली सीमा।','Class size (width): upper limit − lower limit.'),Y('वर्ग चिह्न: वर्ग का मध्य मान।','Class mark: the middle value of a class.'),Y('आयतचित्र: सतत वर्गों के लिए सटे हुए आयतों वाला ग्राफ़।','Histogram: graph of touching rectangles for continuous classes.')],
 [Q(Y('वर्ग 40-50 का वर्ग चिह्न?','Class mark of 40-50?'),S('40','45','50','90'),1,Y('(40 + 50) ÷ 2।','(40 + 50) ÷ 2.')),
  Q(Y('खुद सर्वे करके लिए आँकड़े?','Data you collect yourself?'),M(['प्राथमिक','primary'],['द्वितीयक','secondary'],['काल्पनिक','imaginary'],['समूहित','grouped']),0,Y('प्राथमिक।','Primary.')),
  Q(Y('अखबार से लिए आँकड़े?','Data taken from a newspaper?'),M(['प्राथमिक','primary'],['द्वितीयक','secondary'],['कच्चे','raw'],['कोई नहीं','none']),1,Y('द्वितीयक।','Secondary.')),
  Q(Y('किस ग्राफ़ में आयतों के बीच खाली जगह नहीं होती?','Which graph has no gaps between bars?'),M(['आयतचित्र','histogram'],['दंड आलेख','bar graph'],['चित्रालेख','pictograph'],['पाई चार्ट','pie chart']),0,Y('आयतचित्र।','Histogram.')),
  Q(Y('वर्ग 10-25 का वर्ग माप?','Class size of 10-25?'),S('10','15','25','35'),1,Y('25 − 10।','25 − 10.')),
  Q(Y('बारंबारता बहुभुज में किसे जोड़ते हैं?','Frequency polygon joins?'),M(['आयतों के ऊपरी मध्य-बिंदु','mid-points of the tops of bars'],['आयतों के कोने','corners of bars'],['अक्ष','axes'],['कुछ नहीं','nothing']),0,Y('ऊपरी मध्य-बिंदु।','Top mid-points.')),
  Q(Y('5, 3, 5, 2, 5, 3 में 5 की बारंबारता?','Frequency of 5 in 5, 3, 5, 2, 5, 3?'),S('1','2','3','5'),2,Y('तीन बार।','Three times.')),
  Q(Y('दंड आलेख में दंडों की चौड़ाई:','Bar widths in a bar graph:'),M(['बराबर','equal'],['अलग-अलग','different'],['मान के अनुसार','by value'],['शून्य','zero']),0,Y('बराबर, केवल ऊँचाई बदलती है।','Equal; only heights change.')),
  Q(Y('वर्ग चिह्न 15 और वर्ग माप 10। वर्ग?','Class mark 15, size 10. Class?'),S('10-20','5-15','15-25','10-15'),0,Y('15 − 5 से 15 + 5।','15 ± 5.')),
  Q(Y('आयतचित्र में y-अक्ष पर क्या?','Histogram y-axis shows?'),M(['बारंबारता','frequency'],['वर्ग','classes'],['नाम','names'],['समय','time']),0,Y('बारंबारता।','Frequency.'))]);
})();
