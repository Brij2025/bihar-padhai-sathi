// NCERT exercise solutions (Maths). Data lives in data/sol-*.js, this file only draws them.
// SX(key, exerciseName, [question,...]) adds one exercise to a chapter, e.g. SX('10-maths-1','1.1',[...]).
// question = {n:'1', q:[hi,en], c:[hi,en] concept, s:[steps], a:answer, w:[hi,en] common mistake}
//   several methods: m:[{t:[hi,en] method name, s:[steps], a:answer}, ...] instead of s/a
//   figure: f:'<svg…>' (or [hi,en] svg) shown under the question (book figure); fs: same but only inside the solution; build with window.FIG (data/sol-fig.js). Use currentColor, no { } inside.
//   parts (i),(ii)...: p:[{n:'(i)', q:..., s:..., a:...}, ...] (a part without c/w uses the parent's)
// step = 'math only' | [hi,en] text only | ['math', hi reason, en reason]
// answer = 'same in both' | [hi,en].  In any text {a|b} draws a stacked fraction a over b.
window.SOL=window.SOL||{};
window.SX=(k,ex,qs)=>{(window.SOL[k]=window.SOL[k]||[]).push({ex,qs})};
// Math lines are shared by both languages; these few Hindi words in them are swapped in English mode.
window.SOLDICT=[[/वक्र पृष्ठीय क्षेत्रफल/g,'Curved surface area'],[/कुल पृष्ठीय क्षेत्रफल/g,'Total surface area'],[/वक्र पृष्ठ/g,'curved surface'],[/आंतरिक/g,'Inner'],[/बाहरी/g,'Outer'],[/त्रिज्या/g,'radius'],[/व्यास/g,'Diameter'],[/अनुपात/g,'Ratio'],[/द्रव्यमान/g,'Mass'],[/व्यय|लागत/g,'Cost'],[/कैनवास/g,'Canvas'],[/परिमाप/g,'Perimeter'],[/लगभग/g,'approx.'],[/आधार/g,'Base'],[/कुल लंबाई/g,'Total length'],[/प्रतिवर्ती/g,'reflex'],[/, यानी /g,', i.e. '],[/पृष्ठीय क्षेत्रफल/g,'Surface area'],[/(Δ\w+) और (Δ\w+) में/g,'In $1 and $2'],[/(Δ\w+) में/g,'in $1'],[/(\(\d\)), (\(\d\)) से/g,'From $1, $2'],[/(\(\d\)) और (\(\d\)) से/g,'From $1 and $2'],[/समांतर चतुर्भुज/g,'are parallelograms'],[/इसी प्रकार/g,'Similarly'],[/हर अंतर/g,'Each difference'],[/अंतर/g,'difference'],[/वर्ग मीटर/g,'sq m'],[/वर्ग सेमी/g,'sq cm'],[/घन सेमी/g,'cu cm'],[/घन मीटर/g,'cu m'],[/सेमी/g,'cm'],[/किमी/g,'km'],[/मीटर/g,'m'],[/शून्यकों का योग/g,'Sum of zeroes'],[/शून्यकों का गुणनफल/g,'Product of zeroes'],[/(\S+) के गुणज/g,'Multiples of $1'],[/पहला साझा गुणज/g,'First common multiple'],[/मानक रूप/g,'Standard form'],[/क्षेत्रफल/g,'Area'],[/पृष्ठ/g,'Surface'],[/त्रिभुज/g,'Triangle'],[/गुणनफल/g,'Product'],[/योग/g,'Sum'],[/जाँच/g,'Check'],[/यहाँ/g,'Here'],[/ और /g,' and '],[/ या /g,' or '],[/(\S+) से गुणा/g,'multiply by $1'],[/इसलिए/g,'so'],[/अतः/g,'Hence'],[/मान लीजिए/g,'Let'],[/जहाँ/g,'where'],[/रखने पर/g,'putting'],[/उत्तर/g,'Answer'],[/सत्यापन/g,'Verification'],[/बायाँ पक्ष/g,'LHS'],[/दायाँ पक्ष/g,'RHS'],[/रुपये/g,'rupees'],[/घंटे/g,'hours'],[/मिनट/g,'minutes'],[/वर्ष/g,'years']];
window.SOLEN=x=>window.SOLDICT.reduce((a,[r,v])=>a.replace(r,v),x);
window.SOLVIEW=function(c,id,n,api){
 const {t,crumb,app,UI,s}=api;
 const key=c+'-'+id+'-'+n,E=window.SOL[key];
 if(!document.getElementById('solcss')){const st=document.createElement('style');st.id='solcss';st.textContent=
 '.sq{background:var(--card);border:2px solid var(--line);border-radius:14px;padding:14px 16px;margin:12px 0}'+
 '.sq>.qt{font-weight:700;font-size:18px}.sq .qn{display:inline-block;min-width:34px;padding:0 8px;margin-right:8px;border-radius:8px;background:var(--yel);color:#1d1410;text-align:center;font-weight:800}'+
 '.sp{margin:12px 0 0;padding:12px 0 0;border-top:2px dashed var(--line)}.sp>.qt{font-weight:700}'+
 '.sb{margin-top:10px;min-height:44px;padding:8px 16px;border-radius:10px;border:2px solid var(--grn);background:none;color:var(--grn);font:700 16px Mukta,sans-serif;cursor:pointer}'+
 '.sb[aria-expanded=true]{background:var(--grn);color:#fff}'+
 '.sol{margin-top:12px}.sol[hidden]{display:none}'+
 '.cpt{padding:10px 12px;border-radius:10px;background:color-mix(in srgb,var(--yel) 22%,var(--bg));margin-bottom:10px}'+
 '.mth{margin:10px 0;padding:10px 12px;border-radius:10px;border:2px solid var(--line);background:var(--bg)}.mth h4{margin:0 0 6px;font:800 17px "Baloo 2",Mukta,sans-serif;color:var(--red)}'+
 '.stp{margin:0;padding-left:1.6em}.stp li{margin:8px 0}.stp .m{font-weight:700;font-size:17px;overflow-wrap:anywhere}.stp .r{color:var(--mut);font-size:15px}'+
 '.ans{margin-top:10px;padding:10px 12px;border-radius:10px;border:2px solid var(--grn);background:color-mix(in srgb,var(--grn) 13%,var(--bg));font-weight:700}'+
 '.wrn{margin-top:10px;padding:10px 12px;border-radius:10px;border:2px dashed var(--red);font-size:15px}'+
 '.fig{margin:6px 0 10px;text-align:center}.fig svg{max-width:100%;height:auto;max-height:260px;color:var(--ink,currentColor)}.ov{text-decoration:overline}.fr sup,.m sup{font-size:.75em}.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 2px;line-height:1.15}.fr>span:first-child{border-bottom:1.5px solid currentColor;padding:0 3px}.fr>span:last-child{padding:0 3px}';
 document.head.appendChild(st)}
 const ch=s&&s.ch?s.ch[n-1]:null;
 const sub=x=>(x==null?'':String(t(x))).replace(/<(?=[\s\d=(−-])/g,'&lt;').replace(/\^\{([^{}]+)\}/g,(_,x)=>'<sup>'+x.replace(/\|/g,'/')+'</sup>').replace(/~\{([^{}]+)\}/g,'<span class="ov">$1</span>').replace(/\{([^{}|]+)\|([^{}]+)\}/g,'<span class="fr"><span>$1</span><span>$2</span></span>');
 const U={sol:['हल देखें','See Solution'],hide:['हल छिपाएँ','Hide Solution'],c:['मूल बात (Concept)','Basic concept'],a:['उत्तर','Answer'],w:['ध्यान दें (आम गलती)','Watch out (common mistake)'],m:['तरीका','Method'],ex:['प्रश्नावली','Exercise'],
  head:['NCERT हल','NCERT Solutions'],tip:['पहले खुद हल करने की कोशिश करें, फिर "हल देखें" दबाकर मिलाएँ।','Try it yourself first, then press "See Solution" to check.'],none:['इस अध्याय के हल जल्दी आ रहे हैं।','Solutions for this chapter are coming soon.'],back:['अध्याय पर वापस','Back to chapter']};
 const mt=x=>typeof x==='string'&&t(['h','e'])==='e'?window.SOLEN(x):x;// a math line may also be [hi,en]
 const steps=a=>'<ol class="stp">'+(a||[]).map(x=>{if(typeof x==='string')return '<li><div class="m">'+sub(mt(x))+'</div></li>';if(x.length===2)return '<li>'+sub(x)+'</li>';if(Array.isArray(x[0]))x=[t(x[0]),x[1],x[2]];return '<li><div class="m">'+sub(mt(x[0]))+'</div><div class="r">'+sub([x[1],x[2]])+'</div></li>'}).join('')+'</ol>';
 const ans=a=>a==null?'':'<div class="ans">✅ '+t(U.a)+': '+sub(mt(a))+'</div>';
 const body=(q,par)=>{const c=q.c||(par&&par.c),w=q.w||(par&&par.w);let h=c?'<div class="cpt"><b>💡 '+t(U.c)+':</b> '+sub(c)+'</div>':'';
  if(q.fs)h+=fig(q.fs);
  const M=q.m&&q.s?[{s:q.s,a:q.a}].concat(q.m):q.m;
  if(M)h+=M.map((m,i)=>'<div class="mth"><h4>'+t(U.m)+' '+(i+1)+(m.t?': '+sub(m.t):'')+'</h4>'+steps(m.s)+ans(m.a)+'</div>').join('');else h+=steps(q.s)+ans(q.a);
  if(w)h+='<div class="wrn"><b>⚠️ '+t(U.w)+':</b> '+sub(w)+'</div>';return h};
 let uid=0;
 const fig=f=>f?'<div class="fig">'+(Array.isArray(f)?t(f):f)+'</div>':'';
 const card=(q,par)=>{const i='sl'+(uid++);return '<div class="qt">'+(par?'':'<span class="qn">'+q.n+'</span>')+(par?'<b>'+q.n+'</b> ':'')+sub(q.q)+'</div>'+fig(q.f)+'<button class="sb" aria-expanded="false" aria-controls="'+i+'">'+t(U.sol)+'</button><div class="sol" id="'+i+'" hidden>'+body(q,par)+'</div>'};
 const qhtml=q=>'<div class="sq">'+(q.p?'<div class="qt"><span class="qn">'+q.n+'</span>'+sub(q.q)+'</div>'+fig(q.f)+q.p.map(p=>'<div class="sp">'+card(p,q)+'</div>').join(''):card(q))+'</div>';
 let cur=Math.max(0,Math.min((window.SOLTAB&&window.SOLTAB[key])||0,(E||[1]).length-1));
 const draw=()=>{app.innerHTML='<section class="band"><div class="wrap">'+crumb([[t(UI.home),'home'],[t(UI.cls)+' '+c,'c'+c],[s?t(s.n):id,'c'+c+'-'+id],[t(UI.chapters)+' '+n,'c'+key],[t(U.head)]])+
  '<h1 class="lead" style="max-width:24ch">'+t(U.head)+': '+n+'. '+(ch?t(ch):'')+'</h1><p class="sub">'+t(U.tip)+'</p>'+
  (E?'<div class="tabs">'+E.map((e,i)=>'<button data-e="'+i+'" aria-pressed="'+(i===cur)+'">'+(Array.isArray(e.ex)?t(e.ex):t(U.ex)+' '+e.ex)+'</button>').join('')+'</div><div style="margin-top:8px">'+E[cur].qs.map(qhtml).join('')+'</div>':'<p class="note">'+t(U.none)+'</p>')+
  '<div class="books"><a class="btn alt" href="#c'+key+'">← '+t(U.back)+'</a></div></div></section>';
  app.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{cur=+b.dataset.e;(window.SOLTAB=window.SOLTAB||{})[key]=cur;draw();window.scrollTo(0,0)});
  app.querySelectorAll('.sb').forEach(b=>b.onclick=()=>{const d=document.getElementById(b.getAttribute('aria-controls')),o=d.hidden;d.hidden=!o;b.setAttribute('aria-expanded',o);b.textContent=t(o?U.hide:U.sol)})};
 draw()};
