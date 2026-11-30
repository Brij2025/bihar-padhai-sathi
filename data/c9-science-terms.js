// Class 9 Science chapters 1-6: key terms (परिभाषाएँ) + 3 extra questions each.
(()=>{
const T=(k,a)=>TERMS(k,a);
const X=(k,...q)=>MORE(k,{quiz:q.map(x=>Q([x[0],x[1]],[x[2],x[3]],x[4],[x[5],x[6]]))});

T('9-science-1',[
 ['पदार्थ: जिसमें द्रव्यमान हो और जो जगह घेरे।','Matter: anything that has mass and occupies space.'],
 ['विसरण: कणों का अपने-आप फैलकर दूसरे पदार्थ के कणों में मिल जाना, जैसे अगरबत्ती की खुशबू फैलना।','Diffusion: particles mixing into another substance on their own, e.g. smell of incense spreading.'],
 ['गलनांक: वह तापमान जिस पर ठोस पिघलकर द्रव बनता है (बर्फ: 0°C)।','Melting point: temperature at which a solid melts into a liquid (ice: 0°C).'],
 ['क्वथनांक: वह तापमान जिस पर द्रव उबलकर गैस बनता है (पानी: 100°C)।','Boiling point: temperature at which a liquid boils into gas (water: 100°C).'],
 ['गुप्त ऊष्मा: वह ऊष्मा जो अवस्था बदलने में लगती है पर तापमान नहीं बढ़ाती।','Latent heat: heat used to change the state, without raising temperature.'],
 ['ऊर्ध्वपातन: ठोस का सीधे गैस बनना, बिना द्रव बने, जैसे कपूर।','Sublimation: a solid turning directly into gas without becoming liquid, e.g. camphor.'],
 ['वाष्पीकरण: क्वथनांक से कम तापमान पर द्रव की सतह से कणों का गैस बनना; इससे ठंडक होती है।','Evaporation: liquid turning to gas at its surface below boiling point; it causes cooling.'],
 ['केल्विन (K): तापमान की SI इकाई; K = °C + 273।','Kelvin (K): SI unit of temperature; K = °C + 273.']]);
X('9-science-1',
 ['गर्मी में सूती कपड़े क्यों पहनते हैं?','Why do we wear cotton clothes in summer?',['सूती कपड़ा पसीना सोखता है, पसीना उड़ता है और ठंडक देता है','सूती कपड़ा भारी होता है','सूती कपड़ा गर्मी रोकता है','कोई कारण नहीं'],['Cotton absorbs sweat, sweat evaporates and cools us','Cotton is heavy','Cotton blocks heat','No reason'],0,'वाष्पीकरण से ठंडक होती है; सूती कपड़ा पसीने को सोखकर उड़ने देता है।','Evaporation causes cooling; cotton absorbs sweat and lets it evaporate.'],
 ['25°C को केल्विन में बदलें।','Convert 25°C to kelvin.',['248 K','298 K','273 K','25 K'],['248 K','298 K','273 K','25 K'],1,'K = °C + 273 = 25 + 273 = 298 K।','K = °C + 273 = 25 + 273 = 298 K.'],
 ['वाष्पीकरण की दर किससे बढ़ती है?','What increases the rate of evaporation?',['नमी बढ़ने से','सतह का क्षेत्र और तापमान बढ़ने से','हवा रुकने से','ठंड से'],['More humidity','Larger surface area and higher temperature','Still air','Cold'],1,'बड़ी सतह, ज़्यादा तापमान, कम नमी और तेज़ हवा से वाष्पीकरण तेज़ होता है।','Larger surface, higher temperature, lower humidity and more wind speed up evaporation.']);

T('9-science-2',[
 ['शुद्ध पदार्थ: जिसमें एक ही तरह के कण हों, जैसे सोना, आसुत जल।','Pure substance: made of only one kind of particle, e.g. gold, distilled water.'],
 ['मिश्रण: दो या अधिक पदार्थ जो रासायनिक रूप से नहीं जुड़े, जैसे नमक का घोल, हवा।','Mixture: two or more substances not chemically joined, e.g. salt solution, air.'],
 ['समांगी मिश्रण: पूरे में एक जैसा, जैसे चीनी का घोल।','Homogeneous mixture: same throughout, e.g. sugar solution.'],
 ['विषमांगी मिश्रण: हर जगह अलग, जैसे बालू और पानी।','Heterogeneous mixture: not the same throughout, e.g. sand and water.'],
 ['विलयन: समांगी मिश्रण; जो घुलता है वह विलेय, जिसमें घुलता है वह विलायक।','Solution: homogeneous mixture; what dissolves is the solute, what it dissolves in is the solvent.'],
 ['निलंबन: विषमांगी मिश्रण जिसके कण दिखते हैं और नीचे बैठ जाते हैं, जैसे कीचड़ वाला पानी।','Suspension: heterogeneous mixture whose particles are visible and settle down, e.g. muddy water.'],
 ['कोलॉइड: कण बहुत छोटे, दिखते नहीं, नीचे नहीं बैठते पर प्रकाश बिखेरते हैं, जैसे दूध, धुआँ।','Colloid: particles too small to see, do not settle but scatter light, e.g. milk, smoke.'],
 ['टिंडल प्रभाव: कोलॉइड के कणों से प्रकाश का बिखरना, जैसे कमरे में आती धूप की किरण।','Tyndall effect: scattering of light by colloid particles, e.g. a sunbeam in a room.'],
 ['तत्व और यौगिक: तत्व एक ही प्रकार के परमाणु (लोहा); यौगिक तत्वों का तय अनुपात में रासायनिक मेल (पानी)।','Element and compound: an element has one kind of atom (iron); a compound is elements chemically joined in a fixed ratio (water).']]);
X('9-science-2',
 ['विलयन की सांद्रता = ?','Concentration of a solution = ?',['विलायक ÷ विलेय','(विलेय का द्रव्यमान ÷ विलयन का द्रव्यमान) × 100','विलेय × विलायक','विलयन ÷ विलेय'],['Solvent ÷ solute','(mass of solute ÷ mass of solution) × 100','Solute × solvent','Solution ÷ solute'],1,'द्रव्यमान प्रतिशत = विलेय ÷ विलयन × 100।','Mass percent = solute ÷ solution × 100.'],
 ['20 g नमक 180 g पानी में घोला। सांद्रता (द्रव्यमान %) कितनी?','20 g salt in 180 g water. Concentration (mass %)?',['20%','10%','11.1%','9%'],['20%','10%','11.1%','9%'],1,'विलयन = 20 + 180 = 200 g; 20 ÷ 200 × 100 = 10%।','Solution = 20 + 180 = 200 g; 20 ÷ 200 × 100 = 10%.'],
 ['इनमें से कौन यौगिक है?','Which of these is a compound?',['हवा','पानी','पीतल','नमक का घोल'],['Air','Water','Brass','Salt solution'],1,'पानी हाइड्रोजन और ऑक्सीजन का तय अनुपात में रासायनिक मेल है; बाकी मिश्रण हैं।','Water is H and O chemically joined in a fixed ratio; the others are mixtures.']);

T('9-science-3',[
 ['परमाणु: तत्व का सबसे छोटा कण जो रासायनिक अभिक्रिया में भाग ले।','Atom: the smallest particle of an element that takes part in a chemical reaction.'],
 ['अणु: दो या अधिक परमाणुओं का जुड़ा समूह जो स्वतंत्र रह सके, जैसे O₂, H₂O।','Molecule: two or more atoms joined that can exist independently, e.g. O₂, H₂O.'],
 ['द्रव्यमान संरक्षण का नियम: रासायनिक अभिक्रिया में द्रव्यमान न बनता है, न नष्ट होता है।','Law of conservation of mass: mass is neither created nor destroyed in a chemical reaction.'],
 ['स्थिर अनुपात का नियम: किसी यौगिक में तत्व हमेशा द्रव्यमान के तय अनुपात में होते हैं (पानी में H:O = 1:8)।','Law of constant proportions: a compound always has elements in a fixed mass ratio (water H:O = 1:8).'],
 ['संयोजकता: किसी परमाणु की दूसरे परमाणुओं से जुड़ने की क्षमता।','Valency: the combining capacity of an atom.'],
 ['आयन: आवेश वाला कण; धनायन (+) जैसे Na⁺, ऋणायन (−) जैसे Cl⁻।','Ion: a charged particle; cation (+) like Na⁺, anion (−) like Cl⁻.'],
 ['आणविक द्रव्यमान: अणु के सभी परमाणुओं के द्रव्यमान का जोड़ (H₂O = 2×1 + 16 = 18 u)।','Molecular mass: sum of atomic masses of all atoms in a molecule (H₂O = 2×1 + 16 = 18 u).'],
 ['परमाणु द्रव्यमान इकाई (u): कार्बन-12 परमाणु के द्रव्यमान का 1/12 भाग।','Atomic mass unit (u): 1/12 of the mass of a carbon-12 atom.']]);
X('9-science-3',
 ['CO₂ का आणविक द्रव्यमान कितना है? (C = 12, O = 16)','Molecular mass of CO₂? (C = 12, O = 16)',['28 u','44 u','32 u','40 u'],['28 u','44 u','32 u','40 u'],1,'12 + 2×16 = 44 u।','12 + 2×16 = 44 u.'],
 ['ऐल्युमिनियम ऑक्साइड का सूत्र क्या है? (Al³⁺, O²⁻)','Formula of aluminium oxide? (Al³⁺, O²⁻)',['AlO','Al₂O₃','Al₃O₂','AlO₃'],['AlO','Al₂O₃','Al₃O₂','AlO₃'],1,'संयोजकता अदला-बदली करें: Al 3 और O 2, तो Al₂O₃।','Cross over valencies: Al 3, O 2, giving Al₂O₃.'],
 ['पानी में हाइड्रोजन और ऑक्सीजन का द्रव्यमान अनुपात?','Mass ratio of hydrogen to oxygen in water?',['1:16','2:1','1:8','8:1'],['1:16','2:1','1:8','8:1'],2,'H₂O में 2 g H और 16 g O, यानी 2:16 = 1:8।','H₂O has 2 g H and 16 g O, i.e. 2:16 = 1:8.']);

T('9-science-4',[
 ['इलेक्ट्रॉन: ऋण (−) आवेश वाला बहुत हल्का कण; जे.जे. टॉमसन ने खोजा।','Electron: very light negatively charged particle; discovered by J.J. Thomson.'],
 ['प्रोटॉन: धन (+) आवेश वाला कण, नाभिक में रहता है।','Proton: positively charged particle, found in the nucleus.'],
 ['न्यूट्रॉन: बिना आवेश का कण, नाभिक में; जे. चैडविक ने खोजा।','Neutron: particle with no charge, in the nucleus; discovered by J. Chadwick.'],
 ['नाभिक: परमाणु का छोटा, भारी, धनावेशित केंद्र; रदरफोर्ड ने बताया।','Nucleus: the small, heavy, positive centre of an atom; proposed by Rutherford.'],
 ['परमाणु संख्या (Z): प्रोटॉनों की संख्या।','Atomic number (Z): number of protons.'],
 ['द्रव्यमान संख्या (A): प्रोटॉन + न्यूट्रॉन की संख्या।','Mass number (A): protons + neutrons.'],
 ['संयोजी इलेक्ट्रॉन: सबसे बाहरी कोश के इलेक्ट्रॉन।','Valence electrons: electrons in the outermost shell.'],
 ['समस्थानिक: एक ही तत्व के परमाणु जिनकी परमाणु संख्या समान पर द्रव्यमान संख्या अलग हो (C-12, C-14)।','Isotopes: atoms of the same element with the same atomic number but different mass numbers (C-12, C-14).'],
 ['समभारिक: अलग तत्वों के परमाणु जिनकी द्रव्यमान संख्या समान हो (Ca-40, Ar-40)।','Isobars: atoms of different elements with the same mass number (Ca-40, Ar-40).']]);
X('9-science-4',
 ['सोडियम (Z = 11, A = 23) में न्यूट्रॉन कितने हैं?','Neutrons in sodium (Z = 11, A = 23)?',['11','12','23','34'],['11','12','23','34'],1,'न्यूट्रॉन = A − Z = 23 − 11 = 12।','Neutrons = A − Z = 23 − 11 = 12.'],
 ['K, L, M कोश में अधिकतम कितने इलेक्ट्रॉन आ सकते हैं?','Maximum electrons in K, L, M shells?',['2, 8, 18','2, 8, 8','8, 8, 8','2, 6, 10'],['2, 8, 18','2, 8, 8','8, 8, 8','2, 6, 10'],0,'सूत्र 2n²: K=2, L=8, M=18।','Formula 2n²: K=2, L=8, M=18.'],
 ['क्लोरीन (Z = 17) का इलेक्ट्रॉन विन्यास?','Electronic configuration of chlorine (Z = 17)?',['2, 8, 7','2, 7, 8','8, 2, 7','2, 8, 8'],['2, 8, 7','2, 7, 8','8, 2, 7','2, 8, 8'],0,'K में 2, L में 8, बचे 7 M में: 2, 8, 7। संयोजकता 1।','2 in K, 8 in L, remaining 7 in M: 2, 8, 7. Valency 1.']);

T('9-science-5',[
 ['कोशिका: जीवन की मूल संरचनात्मक और क्रियात्मक इकाई; रॉबर्ट हुक ने 1665 में कॉर्क में देखी।','Cell: the basic structural and functional unit of life; seen by Robert Hooke in cork in 1665.'],
 ['प्रोकैरियोटिक कोशिका: जिसमें झिल्ली से घिरा केंद्रक न हो, जैसे बैक्टीरिया।','Prokaryotic cell: has no membrane-bound nucleus, e.g. bacteria.'],
 ['यूकैरियोटिक कोशिका: जिसमें झिल्ली से घिरा केंद्रक हो, जैसे पौधे और जंतु की कोशिका।','Eukaryotic cell: has a membrane-bound nucleus, e.g. plant and animal cells.'],
 ['परासरण: पानी का अर्ध-पारगम्य झिल्ली से कम सांद्रता से अधिक सांद्रता की ओर जाना।','Osmosis: movement of water through a semi-permeable membrane from lower to higher solute concentration.'],
 ['माइटोकॉन्ड्रिया: कोशिका का "पावर हाउस", ATP के रूप में ऊर्जा बनाता है।','Mitochondria: the "power house" of the cell, makes energy as ATP.'],
 ['लाइसोसोम: "आत्मघाती थैली", पुराने या खराब भागों को पचा देता है।','Lysosome: "suicide bag", digests worn-out or damaged parts.'],
 ['प्लास्टिड: केवल पौधों में; क्लोरोप्लास्ट में हरा क्लोरोफिल होता है जो भोजन बनाता है।','Plastid: only in plants; chloroplasts have green chlorophyll that makes food.'],
 ['कोशिका भित्ति: पौधों की कोशिका झिल्ली के बाहर सेलुलोज़ की मज़बूत परत।','Cell wall: a strong cellulose layer outside the cell membrane in plants.']]);
X('9-science-5',
 ['किशमिश को पानी में रखने पर वह फूल जाती है। क्यों?','A raisin swells when kept in water. Why?',['विसरण से हवा जाती है','परासरण से पानी अंदर जाता है','पानी जम जाता है','कोई कारण नहीं'],['Air diffuses in','Water enters by osmosis','Water freezes','No reason'],1,'किशमिश के अंदर सांद्रता अधिक है, इसलिए पानी परासरण से अंदर जाता है।','Inside the raisin the concentration is higher, so water enters by osmosis.'],
 ['किसमें कोशिका भित्ति नहीं होती?','Which has no cell wall?',['पौधे की कोशिका','जंतु की कोशिका','बैक्टीरिया','कवक'],['Plant cell','Animal cell','Bacteria','Fungi'],1,'जंतु कोशिका में कोशिका भित्ति नहीं होती; केवल कोशिका झिल्ली होती है।','Animal cells have no cell wall; only a cell membrane.'],
 ['प्रोटीन किस पर बनता है?','Where are proteins made?',['राइबोसोम','लाइसोसोम','रिक्तिका','गॉल्जी'],['Ribosome','Lysosome','Vacuole','Golgi'],0,'राइबोसोम प्रोटीन बनाते हैं; ये खुरदरी ER पर चिपके होते हैं।','Ribosomes make proteins; they sit on rough ER.']);

T('9-science-6',[
 ['ऊतक: एक जैसी कोशिकाओं का समूह जो मिलकर एक काम करे।','Tissue: a group of similar cells doing one job together.'],
 ['विभज्योतक: पौधे का वह ऊतक जिसकी कोशिकाएँ बार-बार बँटती हैं; जड़ और तने के सिरे पर।','Meristematic tissue: plant tissue whose cells keep dividing; at root and shoot tips.'],
 ['स्थायी ऊतक: बँटना बंद कर चुकी कोशिकाएँ जो एक खास काम करती हैं (पैरेन्काइमा, कॉलेन्काइमा, स्क्लेरेन्काइमा)।','Permanent tissue: cells that have stopped dividing and do one job (parenchyma, collenchyma, sclerenchyma).'],
 ['जाइलम: पानी और खनिज जड़ से ऊपर ले जाता है।','Xylem: carries water and minerals up from the roots.'],
 ['फ्लोएम: बना हुआ भोजन पत्तियों से पौधे के सभी भागों तक ले जाता है।','Phloem: carries food from leaves to all parts of the plant.'],
 ['उपकला ऊतक: शरीर और अंगों को ढकने वाला ऊतक, जैसे त्वचा।','Epithelial tissue: covers the body and organs, e.g. skin.'],
 ['संयोजी ऊतक: अंगों को जोड़ने और सहारा देने वाला; रक्त, हड्डी, उपास्थि।','Connective tissue: joins and supports organs; blood, bone, cartilage.'],
 ['स्नायुबंधन और कंडरा: स्नायुबंधन हड्डी को हड्डी से, कंडरा मांसपेशी को हड्डी से जोड़ता है।','Ligament and tendon: a ligament joins bone to bone, a tendon joins muscle to bone.'],
 ['न्यूरॉन: तंत्रिका ऊतक की कोशिका जो संदेश ले जाती है।','Neuron: a cell of nervous tissue that carries messages.']]);
X('9-science-6',
 ['हृदय की मांसपेशी कैसी होती है?','What kind of muscle is the heart muscle?',['रेखित, ऐच्छिक','अरेखित, अनैच्छिक','हृदय पेशी: शाखित, अनैच्छिक, जीवन भर बिना थके चलती है','कोई मांसपेशी नहीं'],['Striated, voluntary','Unstriated, involuntary','Cardiac: branched, involuntary, works for life without tiring','Not a muscle'],2,'हृदय पेशी अपने आप लयबद्ध रूप से सिकुड़ती-फैलती है।','Cardiac muscle contracts and relaxes rhythmically on its own.'],
 ['रक्त किस ऊतक का उदाहरण है?','Blood is an example of which tissue?',['उपकला','संयोजी','तंत्रिका','पेशी'],['Epithelial','Connective','Nervous','Muscular'],1,'रक्त तरल संयोजी ऊतक है; प्लाज़्मा में कोशिकाएँ तैरती हैं।','Blood is a fluid connective tissue; cells float in plasma.'],
 ['पौधे की लंबाई बढ़ाने वाला ऊतक कौन सा है?','Which tissue increases the length of a plant?',['पार्श्व विभज्योतक','शीर्षस्थ विभज्योतक','जाइलम','फ्लोएम'],['Lateral meristem','Apical meristem','Xylem','Phloem'],1,'जड़ और तने के सिरे पर शीर्षस्थ विभज्योतक लंबाई बढ़ाता है।','Apical meristem at root and shoot tips increases length.']);
})();
