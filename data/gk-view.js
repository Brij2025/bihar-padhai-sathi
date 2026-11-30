// Static GK section. Topic data lives in data/gk-*.js (window.GK list), this file only draws it.
// GKT(id,[hi,en],icon,[[sectionTitle,[facts...]],...],[Q(...)...]) adds one topic.
window.GK=window.GK||[];
window.GK_UPDATED=['30 नवंबर 2026','30 November 2026'];
// Options are written with the answer often in slot B; mix them with a fixed seed so the right letter varies (same order every visit).
window.GKMIX=q=>{let h=0;for(const c of q.q[1])h=(h*31+c.charCodeAt(0))>>>0;const p=[0,1,2,3];for(let i=3;i>0;i--){h=(h*1103515245+12345)>>>0;const j=(h>>>16)%(i+1);[p[i],p[j]]=[p[j],p[i]]}
 return {q:q.q,o:[p.map(k=>q.o[0][k]),p.map(k=>q.o[1][k])],a:p.indexOf(q.a),e:q.e}};
window.GKT=(id,n,ic,sec,quiz)=>window.GK.push({id,n,ic,sec,quiz:quiz.map(window.GKMIX)});
// GKADD(id,sections,quiz) appends more sections (usually one-liner lists) and questions to an existing topic.
window.GKADD=(id,sec,quiz)=>{const g=window.GK.find(x=>x.id===id);if(!g)return;g.sec=g.sec.concat(sec);if(quiz)g.quiz=g.quiz.concat(quiz.map(window.GKMIX))};
// GKAFTER(afterId, ...GKT args) adds a new topic right after another one.
// GKSET(id,sections) replaces a topic's sections (keeps its quiz). A section may be a table: [title,rows,cols] where each row is a list of cells (text or [hi,en]).
window.GKSET=(id,sec)=>{const g=window.GK.find(x=>x.id===id);if(g)g.sec=sec};
window.GKAFTER=(after,id,n,ic,sec,quiz)=>{window.GKT(id,n,ic,sec,quiz);const G=window.GK,t=G.pop(),i=G.findIndex(x=>x.id===after);G.splice(i<0?G.length:i+1,0,t)};
window.GKVIEW=function(h,api){
 if(!document.getElementById('gkcss')){const st=document.createElement('style');st.id='gkcss';st.textContent='.gk1{margin:0;padding-left:2.4em!important;font-size:16px}.gk1 li{margin:0;padding:6px 4px;border-bottom:1px dashed var(--line)}.gk1 li:last-child{border-bottom:0}.gk1 li::marker{color:var(--mut);font-size:13px}.gk1 b{color:var(--red)}.gktb{width:100%;border-collapse:collapse;font-size:15px}.gktb th{text-align:left;background:var(--line);padding:7px 8px;font-size:14px}.gktb td{padding:6px 8px;border-bottom:1px solid var(--line);vertical-align:top}.gktb tr:nth-child(even) td{background:rgba(0,0,0,.025)}.gktb b{color:var(--red)}.gktoc .chip{display:inline-block;margin:0 6px 6px 0;padding:5px 10px;border:1px solid var(--line);border-radius:16px;background:none;color:inherit;font:inherit;font-size:14px;cursor:pointer}.gktoc .chip:hover{border-color:var(--red);color:var(--red)}';document.head.appendChild(st)}
 const {t,quizBox,crumb,app,UI}=api;
 const U={lead:['स्टैटिक GK','Static GK'],
  sub:['प्रतियोगी परीक्षाओं और स्कूल क्विज़ के लिए पूरा सामान्य ज्ञान: इतिहास, भूगोल, राजव्यवस्था, अर्थव्यवस्था, विज्ञान, बिहार विशेष, पुरस्कार, खेल और बहुत कुछ। हर विषय के साथ MCQ प्रैक्टिस और व्याख्या।','Complete general knowledge for competitive exams and school quizzes: history, geography, polity, economy, science, Bihar special, awards, sports and more. MCQ practice with explanation in every topic.'],
  upd:['अपडेटेड: ','Updated: '],
  updNote:['बदलने वाले तथ्य (पदाधिकारी, पुरस्कार, गिनती) इस तारीख तक जाँचे गए हैं।','Facts that change (office holders, awards, counts) are checked up to this date.'],
  facts:['तथ्य','facts'],qs:['प्रश्न','questions'],all:['सभी विषय','All topics'],
  mix:['मिक्स टेस्ट (सभी विषयों से 25 प्रश्न)','Mixed test (25 questions from all topics)'],
  tip:['पहले तथ्य पढ़ें, फिर टेस्ट दीजिए। गलत उत्तर पर व्याख्या ज़रूर पढ़ें।','Read the facts first, then take the test. Read the explanation for every wrong answer.'],go:['सीधे टेस्ट पर जाएँ ↓','Go to the test ↓']};
 const G=window.GK;const id=h.slice(3);const T=G.find(x=>x.id===id);
 const upd='<p class="note"><b>'+t(U.upd)+t(window.GK_UPDATED)+'</b> · '+t(U.updNote)+'</p>';
 if(id==='mix'){const all=[];G.forEach(g=>all.push(...g.quiz));for(let i=all.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[all[i],all[j]]=[all[j],all[i]]}
  app.innerHTML='<section class="band"><div class="wrap">'+crumb([[t(UI.home),'home'],[t(U.lead),'gk'],[t(U.mix)]])+'<h1 class="lead" style="max-width:22ch">'+t(U.mix)+'</h1><div class="box quiz" id="qz" style="margin-top:20px;max-width:720px"></div></div></section>';
  return quizBox(all.slice(0,25),document.getElementById('qz'))}
 if(!T){const nf=G.reduce((s,g)=>s+g.sec.reduce((a,x)=>a+x[1].length,0),0),nq=G.reduce((s,g)=>s+g.quiz.length,0);
  app.innerHTML='<section class="band"><div class="wrap">'+crumb([[t(UI.home),'home'],[t(U.lead)]])+'<h1 class="lead">'+t(U.lead)+'</h1><p class="sub">'+t(U.sub)+'</p><p class="small">'+G.length+' '+t(['विषय','topics'])+' · '+nf+' '+t(U.facts)+' · '+nq+' '+t(U.qs)+'</p>'+upd+'<div class="books"><a class="btn" href="#gk-mix">🎯 '+t(U.mix)+'</a></div><div class="grid">'+G.map((g,i)=>'<a class="tile" style="--c:'+['#c0261c','#1d7a46','#1f4fa8','#7a2a8c','#d9580f'][i%5]+'" href="#gk-'+g.id+'"><h3>'+g.ic+' '+t(g.n)+'</h3><p>'+g.sec.reduce((a,x)=>a+x[1].length,0)+' '+t(U.facts)+' · '+g.quiz.length+' '+t(U.qs)+'</p></a>').join('')+'</div></div></section>';return}
 const i=G.indexOf(T),nx=G[i+1];
 app.innerHTML='<section class="band"><div class="wrap">'+crumb([[t(UI.home),'home'],[t(U.lead),'gk'],[t(T.n)]])+'<h1 class="lead" style="max-width:22ch">'+T.ic+' '+t(T.n)+'</h1><p class="small">'+t(U.tip)+'</p><button class="btn alt" id="gogo">'+t(U.go)+'</button><div class="two"><div>'+(T.sec.length>4?'<div class="box gktoc" style="margin-bottom:14px"><h2>'+t(['इस विषय में','In this topic'])+'</h2>'+T.sec.map((s,k)=>'<button class="chip" data-s="'+k+'">'+t(s[0])+'</button>').join('')+'</div>':'')+T.sec.map((s,k)=>{const C=x=>Array.isArray(x)?t(x):x;if(s[2])return '<div class="box" id="gks'+k+'" style="margin-bottom:14px"><h2>'+t(s[0])+' <span class="small">('+s[1].length+')</span></h2><div style="overflow-x:auto"><table class="gktb"><thead><tr>'+s[2].map(c=>'<th>'+C(c)+'</th>').join('')+'</tr></thead><tbody>'+s[1].map(r=>'<tr>'+r.map((c,j)=>j?'<td>'+C(c)+'</td>':'<td><b>'+C(c)+'</b></td>').join('')+'</tr>').join('')+'</tbody></table></div></div>';const one=s[1].length>12;return '<div class="box" id="gks'+k+'" style="margin-bottom:14px"><h2>'+t(s[0])+(one?' <span class="small">('+s[1].length+')</span>':'')+'</h2>'+(one?'<ol class="gk1">':'<ul class="facts" style="padding:0">')+s[1].map(x=>{const v=t(x),k=v.indexOf(': ');return '<li>'+(k>0&&k<40?'<b>'+v.slice(0,k)+':</b> '+v.slice(k+2):v)+'</li>'}).join('')+(one?'</ol>':'</ul>')+'</div>'}).join('')+upd+'<div class="row"><a class="btn alt" href="#gk">← '+t(U.all)+'</a>'+(nx?'<a class="btn" href="#gk-'+nx.id+'">'+nx.ic+' '+t(nx.n)+' →</a>':'')+'</div></div><div class="box quiz" id="qz" style="position:sticky;top:12px"></div></div></div></section>';
 document.querySelectorAll('.gktoc .chip').forEach(b=>b.onclick=()=>document.getElementById('gks'+b.dataset.s).scrollIntoView({behavior:'smooth'}));document.getElementById('gogo').onclick=()=>document.getElementById('qz').scrollIntoView({behavior:'smooth'});
 quizBox(T.quiz,document.getElementById('qz'))};
