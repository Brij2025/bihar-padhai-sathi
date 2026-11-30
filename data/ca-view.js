// Current Affairs section (date-wise). News lives in data/ca-2026-*.js, this file only draws it.
// CAM(month,'YYYY-MM', items, quiz): each item = [day, 'cat1 cat2', hiHeadline, enHeadline, hiText, enText].
// Day 0 = exact date not known (shown as 'other news of the month'). Category keys are listed in CACAT below. Add a new month by adding a new data file + script tag.
window.CA_MONTHS=window.CA_MONTHS||{};
window.CA_UPDATED=['30 नवंबर 2026','30 November 2026'];
window.CAM=(m,items,quiz)=>{const M=window.CA_MONTHS[m]=window.CA_MONTHS[m]||{items:[],quiz:[]};
 items.forEach(x=>M.items.push({d:m+'-'+String(x[0]).padStart(2,'0'),c:x[1].split(' '),h:[x[2],x[3]],x:[x[4],x[5]]}));
 if(quiz)M.quiz=M.quiz.concat(quiz)};
window.CACAT={
 bihar:['बिहार','Bihar','#c0261c'],polity:['राजव्यवस्था/शासन','Polity & Governance','#6a3fb5'],judiciary:['न्यायपालिका/फ़ैसले','Judiciary','#7a4a1d'],
 election:['चुनाव','Elections','#0b6e99'],scheme:['योजनाएँ','Schemes','#1d7a46'],defence:['रक्षा','Defence','#4b5320'],
 economy:['अर्थव्यवस्था/बैंकिंग','Economy & Banking','#b8860b'],science:['विज्ञान/अंतरिक्ष','Science, Tech & Space','#1565c0'],env:['पर्यावरण','Environment','#2e7d32'],
 intl:['अंतरराष्ट्रीय','International','#00838f'],sports:['खेल','Sports','#e65100'],awards:['पुरस्कार/सम्मान','Awards & Honours','#ad1457'],
 appoint:['नियुक्तियाँ','Appointments','#5d4037'],days:['महत्वपूर्ण दिवस','Important Days','#8e24aa'],reports:['रिपोर्ट/सूचकांक','Reports & Indices','#455a64'],obit:['निधन','Obituaries','#616161']};
window.CAVIEW=function(h,api){
 const {t,quizBox,crumb,app,UI}=api,C=window.CACAT,MS=window.CA_MONTHS;
 if(!document.getElementById('cacss')){const st=document.createElement('style');st.id='cacss';st.textContent='.cafl{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 4px}.cafl button{padding:6px 11px;border:2px solid var(--line);border-radius:18px;background:none;color:inherit;font:inherit;font-size:14px;cursor:pointer;min-height:36px}.cafl button[aria-pressed=true]{background:var(--red);border-color:var(--red);color:#fff}.casel{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:16px}.casel select{font:inherit;font-size:16px;padding:8px 10px;border-radius:10px;border:2px solid var(--line);background:var(--card);color:var(--ink);min-height:44px}.cad{margin:22px 0 8px;font-size:15px;font-weight:700;color:var(--mut);border-bottom:2px solid var(--line);padding-bottom:4px}.cai{background:var(--card);border:2px solid var(--line);border-left:6px solid var(--cc,var(--red));border-radius:12px;padding:12px 14px;margin:8px 0}.cai h3{margin:0 0 4px;font-size:18px;line-height:1.35}.cai p{margin:0;color:var(--ink);font-size:16px;line-height:1.55}.catg{display:inline-block;font-size:12px;font-weight:700;color:#fff;border-radius:10px;padding:2px 8px;margin:0 4px 6px 0}.camgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin-top:14px}.camgrid a{display:block;background:var(--card);border:2px solid var(--line);border-radius:12px;padding:12px;text-decoration:none;color:var(--ink)}.camgrid a b{display:block;font-size:18px}.camgrid a span{font-size:13px;color:var(--mut)}.cah2{font-size:22px;margin:26px 0 6px}';document.head.appendChild(st)}
 const MN=[['जनवरी','January'],['फ़रवरी','February'],['मार्च','March'],['अप्रैल','April'],['मई','May'],['जून','June'],['जुलाई','July'],['अगस्त','August'],['सितंबर','September'],['अक्टूबर','October'],['नवंबर','November'],['दिसंबर','December']];
 const mName=m=>t(MN[+m.slice(5)-1])+' '+m.slice(0,4);
 const dName=d=>d.slice(8)==='00'?t(MN[+d.slice(5,7)-1])+' '+d.slice(0,4)+' '+t(['(महीने की अन्य ख़बरें)','(other news of the month)']):(+d.slice(8))+' '+t(MN[+d.slice(5,7)-1])+' '+d.slice(0,4);
 const U={lead:['करेंट अफेयर्स 2026','Current Affairs 2026'],sub:['तारीख़ के हिसाब से ज़रूरी ख़बरें: बिहार, राजव्यवस्था, न्यायपालिका, चुनाव, योजनाएँ, रक्षा, अर्थव्यवस्था, विज्ञान, पर्यावरण, अंतरराष्ट्रीय, खेल, पुरस्कार और बहुत कुछ। सबसे नई ख़बर सबसे ऊपर।','Important news by date: Bihar, polity, judiciary, elections, schemes, defence, economy, science, environment, international, sports, awards and more. Latest news first.'],
  upd:['अपडेटेड: ','Updated: '],src:['ख़बरें PIB, सरकारी वेबसाइटों और बड़े समाचार स्रोतों से जाँचकर आसान भाषा में लिखी गई हैं।','News is checked against PIB, government websites and major news sources, and written in simple words.'],
  all:['सभी','All'],allM:['सभी महीने','All months'],month:['महीना','Month'],cat:['विषय','Topic'],none:['इस चुनाव में कोई ख़बर नहीं।','No news for this choice.'],
  comp:['मासिक संकलन + क्विज़','Monthly compilation + quiz'],compOf:['मासिक संकलन','Monthly compilation'],items:['ख़बरें','news'],qs:['प्रश्न','questions'],
  quiz:['इस महीने की क्विज़','Quiz for this month'],tip:['पहले ख़बरें पढ़ें, फिर क्विज़ दें। हर उत्तर के बाद व्याख्या पढ़ें।','Read the news first, then take the quiz. Read the explanation after every answer.'],back:['← सारी ख़बरें','← All news'],
  show:['और दिखाएँ','Show more']};
 const months=Object.keys(MS).sort().reverse();
 const tag=k=>C[k]?'<span class="catg" style="background:'+C[k][2]+'">'+t(C[k])+'</span>':'';
 const card=x=>'<div class="cai" style="--cc:'+(C[x.c[0]]||C.bihar)[2]+'">'+x.c.map(tag).join('')+'<h3>'+t(x.h)+'</h3><p>'+t(x.x)+'</p></div>';
 const head=(a)=>'<section class="band"><div class="wrap">'+crumb(a)+'<h1 class="lead">'+t(U.lead)+'</h1><p class="sub">'+t(U.sub)+'</p><p class="note"><b>'+t(U.upd)+t(window.CA_UPDATED)+'</b> · '+t(U.src)+'</p>';
 const m=h.match(/^ca-(\d{4}-\d{2})$/);
 if(m&&MS[m[1]]){const M=MS[m[1]],mo=m[1];
  let body='';Object.keys(C).forEach(k=>{const it=M.items.filter(x=>x.c[0]===k).sort((a,b)=>b.d.localeCompare(a.d));if(!it.length)return;
   body+='<h2 class="cah2" style="color:'+C[k][2]+'">'+t(C[k])+' <span class="small">('+it.length+')</span></h2>'+it.map(x=>'<div class="cad" style="margin:10px 0 2px;border:0">'+dName(x.d)+'</div>'+card(x)).join('')});
  app.innerHTML=head([[t(UI.home),'home'],[t(UI.ca),'current-affairs'],[t(U.compOf)+': '+mName(mo)]])+'<h2 class="cah2">'+t(U.compOf)+': '+mName(mo)+'</h2><p class="small">'+M.items.length+' '+t(U.items)+' · '+M.quiz.length+' '+t(U.qs)+'</p><p><a href="#current-affairs">'+t(U.back)+'</a> · <a href="#caq-'+mo+'">'+t(U.quiz)+' ↓</a></p>'+body+'<h2 class="cah2" id="caq-'+mo+'">'+t(U.quiz)+'</h2><p class="small">'+t(U.tip)+'</p><div class="box quiz" id="qz" style="max-width:720px"></div></div></section>';
  if(M.quiz.length)quizBox(M.quiz,document.getElementById('qz'));
  const qa=app.querySelector('a[href="#caq-'+mo+'"]');if(qa)qa.onclick=e=>{e.preventDefault();document.getElementById('caq-'+mo).scrollIntoView({behavior:'smooth'})};return}
 const st=window.CAST=window.CAST||{m:'',c:'',n:60};
 const draw=()=>{let it=[];(st.m?[st.m]:months).forEach(k=>it.push(...MS[k].items));if(st.c)it=it.filter(x=>x.c.includes(st.c));it.sort((a,b)=>b.d.localeCompare(a.d));
  const shown=it.slice(0,st.n);let html='',last='';shown.forEach(x=>{if(x.d!==last){html+='<div class="cad">📅 '+dName(x.d)+'</div>';last=x.d}html+=card(x)});
  if(!it.length)html='<p class="note">'+t(U.none)+'</p>';if(it.length>st.n)html+='<p><button class="btn" id="camore">'+t(U.show)+' ('+(it.length-st.n)+')</button></p>';
  const L=document.getElementById('calist');L.innerHTML=html;const mb=document.getElementById('camore');if(mb)mb.onclick=()=>{st.n+=60;draw()}};
 app.innerHTML=head([[t(UI.home),'home'],[t(UI.ca)]])+
  '<div class="casel"><label>'+t(U.month)+': <select id="cams"><option value="">'+t(U.allM)+'</option>'+months.map(k=>'<option value="'+k+'"'+(k===st.m?' selected':'')+'>'+mName(k)+' ('+MS[k].items.length+')</option>').join('')+'</select></label></div>'+
  '<div class="cafl" role="group" aria-label="'+t(U.cat)+'"><button data-c="" aria-pressed="'+(!st.c)+'">'+t(U.all)+'</button>'+Object.keys(C).map(k=>'<button data-c="'+k+'" aria-pressed="'+(st.c===k)+'">'+t(C[k])+'</button>').join('')+'</div>'+
  '<p style="margin:10px 0 0"><a class="btn" id="cacomp" href="#ca-'+(st.m||months[0])+'">📚 '+t(U.comp)+': '+mName(st.m||months[0])+' →</a></p>'+
  '<div id="calist" style="margin-top:10px"></div>'+
  '<h2 class="cah2">'+t(U.comp)+'</h2><div class="camgrid">'+months.map(k=>'<a href="#ca-'+k+'"><b>'+mName(k)+'</b><span>'+MS[k].items.length+' '+t(U.items)+' · '+MS[k].quiz.length+' '+t(U.qs)+'</span></a>').join('')+'</div></div></section>';
 document.getElementById('cams').onchange=e=>{st.m=e.target.value;st.n=60;const k=st.m||months[0],a=document.getElementById('cacomp');a.href='#ca-'+k;a.textContent='📚 '+t(U.comp)+': '+mName(k)+' →';draw()};
 app.querySelectorAll('.cafl button').forEach(b=>b.onclick=()=>{st.c=b.dataset.c;st.n=60;app.querySelectorAll('.cafl button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
 draw()};
