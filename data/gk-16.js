// Static GK tables: complete award lists, sports reference tables, organisations with HQ.
(function(){
const P=c=>c.indexOf('|')<0?c:c.split('|');
const TB=(title,cols,rows)=>[P(title),rows.map(r=>r.map(P)),cols.map(P)];

const br=TB('भारत रत्न: पूरी सूची (1954-2024, 53 व्यक्ति)|Bharat Ratna: full list (1954-2024, 53 people)',['वर्ष|Year','सम्मानित|Awardees'],[
['1954','सी. राजगोपालाचारी, डॉ. एस. राधाकृष्णन, सी.वी. रमन|C. Rajagopalachari, Dr S. Radhakrishnan, C.V. Raman'],
['1955','भगवान दास, एम. विश्वेश्वरैया, जवाहरलाल नेहरू|Bhagwan Das, M. Visvesvaraya, Jawaharlal Nehru'],
['1957','गोविंद बल्लभ पंत|Govind Ballabh Pant'],['1958','धोंडो केशव कर्वे|Dhondo Keshav Karve'],
['1961','बिधान चंद्र रॉय, पुरुषोत्तम दास टंडन|Bidhan Chandra Roy, Purushottam Das Tandon'],
['1962','डॉ. राजेंद्र प्रसाद (बिहार)|Dr Rajendra Prasad (Bihar)'],
['1963','डॉ. ज़ाकिर हुसैन, पांडुरंग वामन काणे|Dr Zakir Husain, Pandurang Vaman Kane'],
['1966','लाल बहादुर शास्त्री (मरणोपरांत, पहला मरणोपरांत)|Lal Bahadur Shastri (posthumous, first posthumous award)'],
['1971','इंदिरा गांधी (पहली महिला)|Indira Gandhi (first woman)'],['1975','वी.वी. गिरि|V.V. Giri'],['1976','के. कामराज (मरणोपरांत)|K. Kamaraj (posthumous)'],
['1980','मदर टेरेसा|Mother Teresa'],['1983','विनोबा भावे (मरणोपरांत)|Vinoba Bhave (posthumous)'],
['1987','ख़ान अब्दुल ग़फ़्फ़ार ख़ान (पहले विदेशी)|Khan Abdul Ghaffar Khan (first foreigner)'],['1988','एम.जी. रामचंद्रन (मरणोपरांत)|M.G. Ramachandran (posthumous)'],
['1990','डॉ. बी.आर. आंबेडकर (मरणोपरांत), नेल्सन मंडेला|Dr B.R. Ambedkar (posthumous), Nelson Mandela'],
['1991','राजीव गांधी (मरणोपरांत), सरदार वल्लभभाई पटेल (मरणोपरांत), मोरारजी देसाई|Rajiv Gandhi (posthumous), Sardar Vallabhbhai Patel (posthumous), Morarji Desai'],
['1992','मौलाना अबुल कलाम आज़ाद (मरणोपरांत), जे.आर.डी. टाटा, सत्यजित रे|Maulana Abul Kalam Azad (posthumous), J.R.D. Tata, Satyajit Ray'],
['1997','गुलज़ारीलाल नंदा, अरुणा आसफ़ अली (मरणोपरांत), ए.पी.जे. अब्दुल कलाम|Gulzarilal Nanda, Aruna Asaf Ali (posthumous), A.P.J. Abdul Kalam'],
['1998','एम.एस. सुब्बुलक्ष्मी, सी. सुब्रमण्यम|M.S. Subbulakshmi, C. Subramaniam'],
['1999','जयप्रकाश नारायण (मरणोपरांत, बिहार), अमर्त्य सेन, गोपीनाथ बोरदोलोई (मरणोपरांत), पंडित रविशंकर|Jayaprakash Narayan (posthumous, Bihar), Amartya Sen, Gopinath Bordoloi (posthumous), Pandit Ravi Shankar'],
['2001','लता मंगेशकर, उस्ताद बिस्मिल्लाह ख़ाँ (बिहार)|Lata Mangeshkar, Ustad Bismillah Khan (Bihar)'],['2009','पंडित भीमसेन जोशी|Pandit Bhimsen Joshi'],
['2014','सी.एन.आर. राव, सचिन तेंदुलकर (सबसे कम उम्र)|C.N.R. Rao, Sachin Tendulkar (youngest)'],
['2015','मदन मोहन मालवीय (मरणोपरांत), अटल बिहारी वाजपेयी|Madan Mohan Malaviya (posthumous), Atal Bihari Vajpayee'],
['2019','प्रणब मुखर्जी, भूपेन हज़ारिका (मरणोपरांत), नानाजी देशमुख (मरणोपरांत)|Pranab Mukherjee, Bhupen Hazarika (posthumous), Nanaji Deshmukh (posthumous)'],
['2024','कर्पूरी ठाकुर (मरणोपरांत, बिहार), लालकृष्ण आडवाणी, पी.वी. नरसिम्हा राव (मरणोपरांत), चौधरी चरण सिंह (मरणोपरांत), एम.एस. स्वामीनाथन (मरणोपरांत)|Karpoori Thakur (posthumous, Bihar), L.K. Advani, P.V. Narasimha Rao (posthumous), Chaudhary Charan Singh (posthumous), M.S. Swaminathan (posthumous)'],
]);
const nob=TB('नोबेल पुरस्कार और भारत|Nobel Prizes and India',['वर्ष|Year','नाम|Name','क्षेत्र|Field'],[
['1902','रोनाल्ड रॉस (जन्म अल्मोड़ा; मलेरिया पर)|Ronald Ross (born Almora; on malaria)','चिकित्सा|Medicine'],
['1907','रुडयार्ड किपलिंग (जन्म बॉम्बे)|Rudyard Kipling (born Bombay)','साहित्य|Literature'],
['1913','रवींद्रनाथ टैगोर ("गीतांजलि"; पहले भारतीय और पहले एशियाई)|Rabindranath Tagore ("Gitanjali"; first Indian and first Asian)','साहित्य|Literature'],
['1930','सी.वी. रमन (रमन प्रभाव)|C.V. Raman (Raman effect)','भौतिकी|Physics'],
['1968','हरगोविंद खुराना (भारतीय मूल; जेनेटिक कोड)|Har Gobind Khorana (Indian origin; genetic code)','चिकित्सा|Medicine'],
['1979','मदर टेरेसा|Mother Teresa','शांति|Peace'],
['1983','एस. चंद्रशेखर (भारतीय मूल; चंद्रशेखर सीमा)|S. Chandrasekhar (Indian origin; Chandrasekhar limit)','भौतिकी|Physics'],
['1998','अमर्त्य सेन (कल्याणकारी अर्थशास्त्र)|Amartya Sen (welfare economics)','अर्थशास्त्र|Economics'],
['2001','वी.एस. नायपॉल (भारतीय मूल)|V.S. Naipaul (Indian origin)','साहित्य|Literature'],
['2009','वेंकटरमन रामकृष्णन (भारतीय मूल; राइबोसोम)|Venkatraman Ramakrishnan (Indian origin; ribosome)','रसायन|Chemistry'],
['2014','कैलाश सत्यार्थी (मलाला यूसुफ़ज़ई के साथ; बचपन बचाओ आंदोलन)|Kailash Satyarthi (with Malala Yousafzai; Bachpan Bachao Andolan)','शांति|Peace'],
['2019','अभिजीत बनर्जी (एस्थर डुफ़्लो, माइकल क्रेमर के साथ)|Abhijit Banerjee (with Esther Duflo, Michael Kremer)','अर्थशास्त्र|Economics'],
]);
const jn=TB('ज्ञानपीठ: हिंदी के विजेता और ख़ास नाम|Jnanpith: Hindi winners and landmarks',['वर्ष|Year','लेखक|Writer','ख़ास बात|Note'],[
['1965','जी. शंकर कुरुप|G. Sankara Kurup','पहले विजेता (मलयालम)|First winner (Malayalam)'],
['1968','सुमित्रानंदन पंत|Sumitranandan Pant','हिंदी के पहले विजेता ("चिदंबरा")|First Hindi winner ("Chidambara")'],
['1972','रामधारी सिंह "दिनकर"|Ramdhari Singh "Dinkar"','"उर्वशी"; बिहार के कवि|"Urvashi"; poet from Bihar'],
['1976','आशापूर्णा देवी|Ashapoorna Devi','पहली महिला विजेता (बांग्ला)|First woman winner (Bengali)'],
['1978','अज्ञेय|Agyeya','"कितनी नावों में कितनी बार"|"Kitni Navon Mein Kitni Baar"'],
['1982','महादेवी वर्मा|Mahadevi Verma','"यामा"|"Yama"'],
['1992','नरेश मेहता|Naresh Mehta','हिंदी|Hindi'],
['1999','निर्मल वर्मा (गुरदयाल सिंह के साथ)|Nirmal Verma (with Gurdial Singh)','हिंदी|Hindi'],
['2005','कुँवर नारायण|Kunwar Narayan','हिंदी|Hindi'],
['2009','अमरकांत और श्रीलाल शुक्ल|Amarkant and Shrilal Shukla','हिंदी|Hindi'],
['2013','केदारनाथ सिंह|Kedarnath Singh','हिंदी|Hindi'],
['2017','कृष्णा सोबती|Krishna Sobti','हिंदी|Hindi'],
['58वाँ (2023)|58th (2023)','गुलज़ार और जगद्गुरु रामभद्राचार्य|Gulzar and Jagadguru Rambhadracharya','उर्दू और संस्कृत|Urdu and Sanskrit'],
['59वाँ (2024)|59th (2024)','विनोद कुमार शुक्ल|Vinod Kumar Shukla','हिंदी (छत्तीसगढ़)|Hindi (Chhattisgarh)'],
['60वाँ (2025)|60th (2025)','आर. वैरामुथु|R. Vairamuthu','तमिल कवि-गीतकार|Tamil poet-lyricist'],
]);
const dp=TB('दादासाहेब फाल्के पुरस्कार: प्रमुख विजेता|Dadasaheb Phalke Award: notable winners',['वर्ष|Year','विजेता|Winner'],[
['1969','देविका रानी (पहली विजेता)|Devika Rani (first winner)'],['1971','पृथ्वीराज कपूर (मरणोपरांत)|Prithviraj Kapoor (posthumous)'],['1984','सत्यजित रे|Satyajit Ray'],['1987','राज कपूर|Raj Kapoor'],['1989','लता मंगेशकर|Lata Mangeshkar'],['1994','दिलीप कुमार|Dilip Kumar'],['2000','आशा भोसले|Asha Bhosle'],['2001','यश चोपड़ा|Yash Chopra'],['2007','मन्ना डे|Manna Dey'],['2012','प्राण|Pran'],['2013','गुलज़ार|Gulzar'],['2014','शशि कपूर|Shashi Kapoor'],['2015','मनोज कुमार|Manoj Kumar'],['2017','विनोद खन्ना (मरणोपरांत)|Vinod Khanna (posthumous)'],['2018','अमिताभ बच्चन|Amitabh Bachchan'],['2019','रजनीकांत|Rajinikanth'],['2020','आशा पारेख|Asha Parekh'],['2021','वहीदा रहमान|Waheeda Rehman'],['2022','मिथुन चक्रवर्ती|Mithun Chakraborty'],['2023','मोहनलाल|Mohanlal'],['2024','अनंत नाग|Anant Nag'],
]);
const gal=TB('वीरता और सम्मान: क्रम|Gallantry and honours: order',['सम्मान|Honour','किसके लिए|For'],[
['भारत रत्न|Bharat Ratna','सर्वोच्च नागरिक सम्मान (1954 से)|Highest civilian honour (since 1954)'],['पद्म विभूषण|Padma Vibhushan','दूसरा नागरिक सम्मान|Second civilian honour'],['पद्म भूषण|Padma Bhushan','तीसरा नागरिक सम्मान|Third civilian honour'],['पद्म श्री|Padma Shri','चौथा नागरिक सम्मान|Fourth civilian honour'],
['परमवीर चक्र|Param Vir Chakra','युद्धकाल का सर्वोच्च वीरता सम्मान|Highest wartime gallantry'],['महावीर चक्र|Maha Vir Chakra','युद्धकाल का दूसरा|Second wartime'],['वीर चक्र|Vir Chakra','युद्धकाल का तीसरा|Third wartime'],['अशोक चक्र|Ashoka Chakra','शांतिकाल का सर्वोच्च वीरता सम्मान|Highest peacetime gallantry'],['कीर्ति चक्र|Kirti Chakra','शांतिकाल का दूसरा|Second peacetime'],['शौर्य चक्र|Shaurya Chakra','शांतिकाल का तीसरा|Third peacetime'],
['मेजर ध्यानचंद खेल रत्न|Major Dhyan Chand Khel Ratna','सर्वोच्च खेल सम्मान|Highest sports honour'],['अर्जुन पुरस्कार|Arjuna Award','खिलाड़ी (1961 से)|Players (since 1961)'],['द्रोणाचार्य पुरस्कार|Dronacharya Award','प्रशिक्षक (1985 से)|Coaches (since 1985)'],['ज्ञानपीठ|Jnanpith','सर्वोच्च साहित्य सम्मान (1965 से)|Top literary honour (since 1965)'],['साहित्य अकादमी पुरस्कार|Sahitya Akademi Award','24 भाषाओं में साहित्य (1954 से)|Literature in 24 languages (since 1954)'],['दादासाहेब फाल्के|Dadasaheb Phalke','सिनेमा का सर्वोच्च सम्मान (1969 से)|Highest cinema honour (since 1969)'],['गांधी शांति पुरस्कार|Gandhi Peace Prize','शांति, अहिंसा (1995 से)|Peace, non-violence (since 1995)'],['राष्ट्रीय विज्ञान पुरस्कार|Rashtriya Vigyan Puraskar','विज्ञान (2023 से; विज्ञान रत्न सर्वोच्च)|Science (since 2023; Vigyan Ratna highest)'],
]);
window.GKADD('awards',[gal,br,nob,jn,dp],[
 Q(['भारत रत्न पाने वाले पहले विदेशी?','First foreigner to get the Bharat Ratna?'],[['नेल्सन मंडेला','ख़ान अब्दुल ग़फ़्फ़ार ख़ान','मदर टेरेसा','दलाई लामा'],['Nelson Mandela','Khan Abdul Ghaffar Khan','Mother Teresa','Dalai Lama']],1,['ख़ान अब्दुल ग़फ़्फ़ार ख़ान, 1987।','Khan Abdul Ghaffar Khan, 1987.']),
 Q(['पहला मरणोपरांत भारत रत्न किसे मिला?','First posthumous Bharat Ratna went to:'],[['इंदिरा गांधी','लाल बहादुर शास्त्री','के. कामराज','सरदार पटेल'],['Indira Gandhi','Lal Bahadur Shastri','K. Kamaraj','Sardar Patel']],1,['लाल बहादुर शास्त्री, 1966।','Lal Bahadur Shastri, 1966.']),
 Q(['ज्ञानपीठ पाने वाली पहली महिला?','First woman to win the Jnanpith?'],[['महादेवी वर्मा','आशापूर्णा देवी','अमृता प्रीतम','कृष्णा सोबती'],['Mahadevi Verma','Ashapoorna Devi','Amrita Pritam','Krishna Sobti']],1,['आशापूर्णा देवी, 1976।','Ashapoorna Devi, 1976.']),
 Q(['बिहार से भारत रत्न पाने वालों में कौन नहीं है?','Who among these is NOT a Bharat Ratna from Bihar?'],[['राजेंद्र प्रसाद','जयप्रकाश नारायण','कर्पूरी ठाकुर','रामधारी सिंह दिनकर'],['Rajendra Prasad','Jayaprakash Narayan','Karpoori Thakur','Ramdhari Singh Dinkar']],3,['दिनकर को ज्ञानपीठ मिला, भारत रत्न नहीं।','Dinkar won the Jnanpith, not the Bharat Ratna.']),
 Q(['पहला दादासाहेब फाल्के पुरस्कार किसे मिला?','Who won the first Dadasaheb Phalke Award?'],[['देविका रानी','पृथ्वीराज कपूर','सत्यजित रे','राज कपूर'],['Devika Rani','Prithviraj Kapoor','Satyajit Ray','Raj Kapoor']],0,['देविका रानी, 1969।','Devika Rani, 1969.']),
 Q(['2009 में रसायन का नोबेल पाने वाले भारतीय मूल के वैज्ञानिक?','Indian-origin scientist who won the 2009 Chemistry Nobel?'],[['हरगोविंद खुराना','वेंकटरमन रामकृष्णन','एस. चंद्रशेखर','अभिजीत बनर्जी'],['Har Gobind Khorana','Venkatraman Ramakrishnan','S. Chandrasekhar','Abhijit Banerjee']],1,['वेंकटरमन रामकृष्णन।','Venkatraman Ramakrishnan.']),
]);

const cwc=TB('क्रिकेट विश्व कप (वनडे) विजेता|Cricket World Cup (ODI) winners',['वर्ष|Year','विजेता|Winner'],[
['1975','वेस्ट इंडीज़|West Indies'],['1979','वेस्ट इंडीज़|West Indies'],['1983','भारत (कपिल देव)|India (Kapil Dev)'],['1987','ऑस्ट्रेलिया|Australia'],['1992','पाकिस्तान|Pakistan'],['1996','श्रीलंका|Sri Lanka'],['1999','ऑस्ट्रेलिया|Australia'],['2003','ऑस्ट्रेलिया|Australia'],['2007','ऑस्ट्रेलिया|Australia'],['2011','भारत (एम.एस. धोनी)|India (M.S. Dhoni)'],['2015','ऑस्ट्रेलिया|Australia'],['2019','इंग्लैंड|England'],['2023','ऑस्ट्रेलिया (फ़ाइनल अहमदाबाद में भारत को हराया)|Australia (beat India in the Ahmedabad final)'],
]);
const t20=TB('पुरुष T20 विश्व कप विजेता|Men\'s T20 World Cup winners',['वर्ष|Year','विजेता|Winner'],[
['2007','भारत (धोनी)|India (Dhoni)'],['2009','पाकिस्तान|Pakistan'],['2010','इंग्लैंड|England'],['2012','वेस्ट इंडीज़|West Indies'],['2014','श्रीलंका|Sri Lanka'],['2016','वेस्ट इंडीज़|West Indies'],['2021','ऑस्ट्रेलिया|Australia'],['2022','इंग्लैंड|England'],['2024','भारत (रोहित शर्मा)|India (Rohit Sharma)'],['2026','भारत (सूर्यकुमार यादव)|India (Suryakumar Yadav)'],
]);
const fifa=TB('फ़ीफ़ा विश्व कप: मेज़बान और विजेता|FIFA World Cup: hosts and winners',['वर्ष|Year','मेज़बान|Host','विजेता|Winner'],[
['1930','उरुग्वे|Uruguay','उरुग्वे|Uruguay'],['1934','इटली|Italy','इटली|Italy'],['1938','फ़्रांस|France','इटली|Italy'],['1950','ब्राज़ील|Brazil','उरुग्वे|Uruguay'],['1954','स्विट्ज़रलैंड|Switzerland','पश्चिम जर्मनी|West Germany'],['1958','स्वीडन|Sweden','ब्राज़ील|Brazil'],['1962','चिली|Chile','ब्राज़ील|Brazil'],['1966','इंग्लैंड|England','इंग्लैंड|England'],['1970','मेक्सिको|Mexico','ब्राज़ील|Brazil'],['1974','पश्चिम जर्मनी|West Germany','पश्चिम जर्मनी|West Germany'],['1978','अर्जेंटीना|Argentina','अर्जेंटीना|Argentina'],['1982','स्पेन|Spain','इटली|Italy'],['1986','मेक्सिको|Mexico','अर्जेंटीना|Argentina'],['1990','इटली|Italy','पश्चिम जर्मनी|West Germany'],['1994','अमेरिका|USA','ब्राज़ील|Brazil'],['1998','फ़्रांस|France','फ़्रांस|France'],['2002','दक्षिण कोरिया-जापान|South Korea-Japan','ब्राज़ील|Brazil'],['2006','जर्मनी|Germany','इटली|Italy'],['2010','दक्षिण अफ़्रीका|South Africa','स्पेन|Spain'],['2014','ब्राज़ील|Brazil','जर्मनी|Germany'],['2018','रूस|Russia','फ़्रांस|France'],['2022','क़तर|Qatar','अर्जेंटीना|Argentina'],['2026','अमेरिका-कनाडा-मेक्सिको|USA-Canada-Mexico','स्पेन|Spain'],
]);
const oly=TB('हाल के ओलंपिक और भारत|Recent Olympics and India',['वर्ष|Year','मेज़बान|Host','भारत के पदक|India\'s medals'],[
['2008','बीजिंग|Beijing','3 (अभिनव बिंद्रा: पहला व्यक्तिगत स्वर्ण)|3 (Abhinav Bindra: first individual gold)'],['2012','लंदन|London','6'],['2016','रियो|Rio','2 (पी.वी. सिंधु रजत, साक्षी मलिक काँस्य)|2 (P.V. Sindhu silver, Sakshi Malik bronze)'],['2020 (2021 में)|2020 (held 2021)','टोक्यो|Tokyo','7 (नीरज चोपड़ा स्वर्ण)|7 (Neeraj Chopra gold)'],['2024','पेरिस|Paris','6 (1 रजत, 5 काँस्य)|6 (1 silver, 5 bronze)'],['2028','लॉस एंजेलिस|Los Angeles','आगामी; क्रिकेट की वापसी|Upcoming; cricket returns'],['2032','ब्रिस्बेन|Brisbane','आगामी|Upcoming'],
]);
const tro=TB('खेल और उनकी ट्रॉफ़ियाँ|Sports and their trophies',['खेल|Sport','ट्रॉफ़ी/कप|Trophies/cups'],[
['क्रिकेट (भारत)|Cricket (India)','रणजी, दलीप, ईरानी, विजय हज़ारे, सैयद मुश्ताक़ अली, देवधर, सी.के. नायडू, कूच बिहार|Ranji, Duleep, Irani, Vijay Hazare, Syed Mushtaq Ali, Deodhar, C.K. Nayudu, Cooch Behar'],
['क्रिकेट (अंतरराष्ट्रीय)|Cricket (international)','एशेज़ (इंग्लैंड-ऑस्ट्रेलिया), बॉर्डर-गावस्कर (भारत-ऑस्ट्रेलिया), एंडरसन-तेंदुलकर ट्रॉफ़ी (भारत-इंग्लैंड टेस्ट, 2025 से)|Ashes (Eng-Aus), Border-Gavaskar (Ind-Aus), Anderson-Tendulkar Trophy (Ind-Eng Tests, from 2025)'],
['हॉकी|Hockey','बेटन कप, आगा ख़ाँ कप, ओबैदुल्लाह गोल्ड कप, रंगास्वामी कप, सुल्तान अज़लान शाह कप (मलेशिया)|Beighton Cup, Aga Khan Cup, Obaidullah Gold Cup, Rangaswamy Cup, Sultan Azlan Shah Cup (Malaysia)'],
['फ़ुटबॉल (भारत)|Football (India)','डूरंड कप (एशिया का सबसे पुराना), संतोष ट्रॉफ़ी, IFA शील्ड, सुब्रतो कप (स्कूल), फ़ेडरेशन कप|Durand Cup (Asia\'s oldest), Santosh Trophy, IFA Shield, Subroto Cup (schools), Federation Cup'],
['फ़ुटबॉल (विश्व)|Football (world)','फ़ीफ़ा विश्व कप, कोपा अमेरिका, यूरो कप, UEFA चैंपियंस लीग|FIFA World Cup, Copa America, Euro, UEFA Champions League'],
['बैडमिंटन|Badminton','थॉमस कप (पुरुष), उबेर कप (महिला), सुदीरमन कप (मिश्रित)|Thomas Cup (men), Uber Cup (women), Sudirman Cup (mixed)'],
['टेनिस|Tennis','डेविस कप (पुरुष), बिली जीन किंग कप (महिला), 4 ग्रैंड स्लैम|Davis Cup (men), Billie Jean King Cup (women), 4 Grand Slams'],
['टेबल टेनिस|Table tennis','स्वेथलिंग कप (पुरुष), कॉर्बिलन कप (महिला)|Swaythling Cup (men), Corbillon Cup (women)'],
['गोल्फ़|Golf','राइडर कप, वॉकर कप|Ryder Cup, Walker Cup'],
['अन्य|Others','स्टेनली कप (आइस हॉकी), अमेरिका कप (नौका दौड़)|Stanley Cup (ice hockey), America\'s Cup (yachting)'],
]);
const terms=TB('खेल शब्दावली|Sports terms',['खेल|Sport','शब्द|Terms'],[
['क्रिकेट|Cricket','LBW, गुगली, दूसरा, यॉर्कर, मेडन ओवर, हैट्रिक, डक, स्टंप्ड|LBW, googly, doosra, yorker, maiden over, hat-trick, duck, stumped'],
['फ़ुटबॉल|Football','पेनल्टी, ऑफ़साइड, कॉर्नर किक, फ़्री किक, हैट्रिक|Penalty, offside, corner kick, free kick, hat-trick'],
['हॉकी|Hockey','पेनल्टी कॉर्नर, बुली, ड्रिबल, स्कूप|Penalty corner, bully, dribble, scoop'],
['टेनिस|Tennis','ड्यूस, लव, ऐस, एडवांटेज, वॉली|Deuce, love, ace, advantage, volley'],
['बैडमिंटन|Badminton','शटल, स्मैश, ड्रॉप, लेट|Shuttle, smash, drop, let'],
['गोल्फ़|Golf','बर्डी, ईगल, बोगी, पार, टी, होल-इन-वन|Birdie, eagle, bogey, par, tee, hole-in-one'],
['शतरंज|Chess','चेकमेट, स्टेलमेट, कैसलिंग, गैम्बिट|Checkmate, stalemate, castling, gambit'],
['मुक्केबाज़ी|Boxing','नॉकआउट, अपरकट, जैब, हुक|Knockout, uppercut, jab, hook'],
['कबड्डी|Kabaddi','रेड, कैंट, बोनस, सुपर टैकल|Raid, cant, bonus, super tackle'],
['पोलो|Polo','चक्कर (चुक्कर)|Chukker'],['बास्केटबॉल|Basketball','डंक, ड्रिबल, रिबाउंड|Dunk, dribble, rebound'],['बिलियर्ड्स|Billiards','क्यू, पॉट, कैनन|Cue, pot, cannon'],
]);
window.GKADD('sports',[cwc,t20,fifa,oly,tro,terms],[
 Q(['भारत ने पहला वनडे विश्व कप किस वर्ष जीता?','In which year did India win its first ODI World Cup?'],[['1975','1983','2011','1987'],['1975','1983','2011','1987']],1,['1983, कपिल देव की कप्तानी में।','1983, under Kapil Dev.']),
 Q(['सबसे अधिक वनडे विश्व कप किसने जीते?','Who has won the most ODI World Cups?'],[['भारत','वेस्ट इंडीज़','ऑस्ट्रेलिया','इंग्लैंड'],['India','West Indies','Australia','England']],2,['ऑस्ट्रेलिया (6)।','Australia (6).']),
 Q(['स्वेथलिंग कप किस खेल से जुड़ा है?','Swaythling Cup is linked with:'],[['बैडमिंटन','टेबल टेनिस','गोल्फ़','पोलो'],['Badminton','Table tennis','Golf','Polo']],1,['टेबल टेनिस (पुरुष)।','Table tennis (men).']),
 Q(['"चुक्कर" शब्द किस खेल का है?','"Chukker" is a term from:'],[['पोलो','गोल्फ़','कबड्डी','हॉकी'],['Polo','Golf','Kabaddi','Hockey']],0,['पोलो।','Polo.']),
 Q(['2010 फ़ीफ़ा विश्व कप किसने जीता?','Who won the 2010 FIFA World Cup?'],[['ब्राज़ील','जर्मनी','स्पेन','इटली'],['Brazil','Germany','Spain','Italy']],2,['स्पेन।','Spain.']),
 Q(['भारत-इंग्लैंड टेस्ट सीरीज़ की नई ट्रॉफ़ी (2025 से)?','New trophy for India-England Test series (from 2025)?'],[['पटौदी ट्रॉफ़ी','एंडरसन-तेंदुलकर ट्रॉफ़ी','बॉर्डर-गावस्कर','विज़डन ट्रॉफ़ी'],['Pataudi Trophy','Anderson-Tendulkar Trophy','Border-Gavaskar','Wisden Trophy']],1,['एंडरसन-तेंदुलकर ट्रॉफ़ी।','Anderson-Tendulkar Trophy.']),
]);

const intl=TB('अंतरराष्ट्रीय संगठन: स्थापना और मुख्यालय|International organisations: founded and HQ',['संगठन|Organisation','स्थापना|Founded','मुख्यालय|HQ'],[
['संयुक्त राष्ट्र (UN)|United Nations','1945','न्यूयॉर्क|New York'],['विश्व स्वास्थ्य संगठन (WHO)|WHO','1948','जिनेवा|Geneva'],['UNESCO','1945','पेरिस|Paris'],['UNICEF','1946','न्यूयॉर्क|New York'],['खाद्य एवं कृषि संगठन (FAO)|FAO','1945','रोम|Rome'],['विश्व खाद्य कार्यक्रम (WFP)|World Food Programme','1961','रोम|Rome'],['अंतरराष्ट्रीय श्रम संगठन (ILO)|ILO','1919','जिनेवा|Geneva'],['अंतरराष्ट्रीय मुद्रा कोष (IMF)|IMF','1945 (ब्रेटन वुड्स 1944)|1945 (Bretton Woods 1944)','वाशिंगटन डी.सी.|Washington DC'],['विश्व बैंक|World Bank','1945 (ब्रेटन वुड्स 1944)|1945 (Bretton Woods 1944)','वाशिंगटन डी.सी.|Washington DC'],['विश्व व्यापार संगठन (WTO)|WTO','1995','जिनेवा|Geneva'],['अंतरराष्ट्रीय परमाणु ऊर्जा एजेंसी (IAEA)|IAEA','1957','वियना|Vienna'],['UN पर्यावरण कार्यक्रम (UNEP)|UNEP','1972','नैरोबी|Nairobi'],['UN शरणार्थी उच्चायोग (UNHCR)|UNHCR','1950','जिनेवा|Geneva'],['विश्व मौसम विज्ञान संगठन (WMO)|WMO','1950','जिनेवा|Geneva'],['अंतरराष्ट्रीय दूरसंचार संघ (ITU)|ITU','1865','जिनेवा|Geneva'],['विश्व डाक संघ (UPU)|Universal Postal Union','1874','बर्न|Bern'],['अंतरराष्ट्रीय नागरिक उड्डयन संगठन (ICAO)|ICAO','1947','मॉन्ट्रियल|Montreal'],['अंतरराष्ट्रीय समुद्री संगठन (IMO)|IMO','1948','लंदन|London'],['विश्व बौद्धिक संपदा संगठन (WIPO)|WIPO','1967','जिनेवा|Geneva'],['अंतरराष्ट्रीय न्यायालय (ICJ)|International Court of Justice','1945','हेग|The Hague'],['अंतरराष्ट्रीय आपराधिक न्यायालय (ICC)|International Criminal Court','2002','हेग|The Hague'],
['इंटरपोल|Interpol','1923','ल्योन|Lyon'],['रेड क्रॉस (ICRC)|Red Cross (ICRC)','1863','जिनेवा|Geneva'],['एमनेस्टी इंटरनेशनल|Amnesty International','1961','लंदन|London'],['WWF|WWF','1961','ग्लैंड (स्विट्ज़रलैंड)|Gland (Switzerland)'],['ग्रीनपीस|Greenpeace','1971','एम्स्टर्डम|Amsterdam'],
['NATO|NATO','1949','ब्रसेल्स|Brussels'],['यूरोपीय संघ (EU)|European Union','1993','ब्रसेल्स|Brussels'],['ASEAN|ASEAN','1967','जकार्ता|Jakarta'],['SAARC|SAARC','1985','काठमांडू|Kathmandu'],['BIMSTEC|BIMSTEC','1997','ढाका|Dhaka'],['शंघाई सहयोग संगठन (SCO)|SCO','2001','बीजिंग|Beijing'],['अफ़्रीकी संघ|African Union','2002','अदीस अबाबा|Addis Ababa'],['OPEC|OPEC','1960','वियना|Vienna'],['राष्ट्रमंडल (कॉमनवेल्थ)|Commonwealth','1949 (आधुनिक रूप)|1949 (modern form)','लंदन|London'],['एशियाई विकास बैंक (ADB)|Asian Development Bank','1966','मनीला|Manila'],['एशियाई इन्फ़्रास्ट्रक्चर निवेश बैंक (AIIB)|AIIB','2016','बीजिंग|Beijing'],['न्यू डेवलपमेंट बैंक (BRICS)|New Development Bank (BRICS)','2015','शंघाई|Shanghai'],['अंतरराष्ट्रीय सौर गठबंधन (ISA)|International Solar Alliance','2015','गुरुग्राम (भारत)|Gurugram (India)'],
['अंतरराष्ट्रीय ओलंपिक समिति (IOC)|IOC','1894','लुसाने|Lausanne'],['फ़ीफ़ा|FIFA','1904','ज़्यूरिख़|Zurich'],['अंतरराष्ट्रीय क्रिकेट परिषद (ICC)|International Cricket Council','1909','दुबई|Dubai'],
]);
const ind=TB('भारतीय संस्थान: स्थापना और मुख्यालय|Indian institutions: founded and HQ',['संस्थान|Institution','स्थापना|Founded','मुख्यालय|HQ'],[
['ISRO','1969','बेंगलुरु|Bengaluru'],['DRDO','1958','नई दिल्ली|New Delhi'],['भाभा परमाणु अनुसंधान केंद्र (BARC)|BARC','1954','मुंबई (ट्रॉम्बे)|Mumbai (Trombay)'],['भारतीय रिज़र्व बैंक|Reserve Bank of India','1935','मुंबई|Mumbai'],['SEBI','1988 (वैधानिक 1992)|1988 (statutory 1992)','मुंबई|Mumbai'],['NABARD','1982','मुंबई|Mumbai'],['SIDBI','1990','लखनऊ|Lucknow'],['NPCI (UPI, RuPay)|NPCI (UPI, RuPay)','2008','मुंबई|Mumbai'],['IRDAI (बीमा नियामक)|IRDAI (insurance regulator)','1999','हैदराबाद|Hyderabad'],['नीति आयोग|NITI Aayog','2015','नई दिल्ली|New Delhi'],['भारत निर्वाचन आयोग|Election Commission of India','1950','नई दिल्ली|New Delhi'],['संघ लोक सेवा आयोग (UPSC)|UPSC','1926 (लोक सेवा आयोग)|1926 (as Public Service Commission)','नई दिल्ली|New Delhi'],['CBI','1963','नई दिल्ली|New Delhi'],['NIA','2009','नई दिल्ली|New Delhi'],['NDRF','2006','नई दिल्ली|New Delhi'],['भारत मौसम विज्ञान विभाग (IMD)|India Meteorological Department','1875','नई दिल्ली|New Delhi'],['ICMR','1911','नई दिल्ली|New Delhi'],['CSIR','1942','नई दिल्ली|New Delhi'],['NCERT','1961','नई दिल्ली|New Delhi'],['UGC','1953','नई दिल्ली|New Delhi'],['FSSAI','2008','नई दिल्ली|New Delhi'],['भारतीय पुरातत्व सर्वेक्षण (ASI)|Archaeological Survey of India','1861','नई दिल्ली|New Delhi'],['भारतीय सर्वेक्षण विभाग|Survey of India','1767','देहरादून|Dehradun'],['भारतीय भूवैज्ञानिक सर्वेक्षण (GSI)|Geological Survey of India','1851','कोलकाता|Kolkata'],['भारतीय वनस्पति सर्वेक्षण (BSI)|Botanical Survey of India','1890','कोलकाता|Kolkata'],['भारतीय प्राणी सर्वेक्षण (ZSI)|Zoological Survey of India','1916','कोलकाता|Kolkata'],['साहित्य अकादमी|Sahitya Akademi','1954','नई दिल्ली|New Delhi'],['संगीत नाटक अकादमी|Sangeet Natak Akademi','1953','नई दिल्ली|New Delhi'],['बिहार विद्यालय परीक्षा समिति|Bihar School Examination Board','1952','पटना|Patna'],
]);
window.GKADD('orgs',[intl,ind],[
 Q(['UPU (विश्व डाक संघ) का मुख्यालय?','HQ of the Universal Postal Union?'],[['जिनेवा','बर्न','पेरिस','वियना'],['Geneva','Bern','Paris','Vienna']],1,['बर्न, स्विट्ज़रलैंड।','Bern, Switzerland.']),
 Q(['ICAO का मुख्यालय कहाँ है?','Where is ICAO headquartered?'],[['मॉन्ट्रियल','लंदन','जिनेवा','न्यूयॉर्क'],['Montreal','London','Geneva','New York']],0,['मॉन्ट्रियल, कनाडा।','Montreal, Canada.']),
 Q(['SIDBI का मुख्यालय?','HQ of SIDBI?'],[['मुंबई','लखनऊ','दिल्ली','कोलकाता'],['Mumbai','Lucknow','Delhi','Kolkata']],1,['लखनऊ।','Lucknow.']),
 Q(['भारतीय सर्वेक्षण विभाग का मुख्यालय?','HQ of the Survey of India?'],[['कोलकाता','देहरादून','हैदराबाद','दिल्ली'],['Kolkata','Dehradun','Hyderabad','Delhi']],1,['देहरादून; स्थापना 1767।','Dehradun; founded 1767.']),
 Q(['IOC (अंतरराष्ट्रीय ओलंपिक समिति) का मुख्यालय?','HQ of the International Olympic Committee?'],[['ज़्यूरिख़','लुसाने','पेरिस','एथेंस'],['Zurich','Lausanne','Paris','Athens']],1,['लुसाने, स्विट्ज़रलैंड।','Lausanne, Switzerland.']),
]);
})();
