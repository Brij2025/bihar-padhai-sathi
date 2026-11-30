// Tiny SVG figure builder for NCERT solutions (used as q.f in data/sol-*.js).
// FIG(width, height, items) -> '<svg…>' string. Everything uses currentColor, so it follows dark mode.
// items:
//  ['L',x1,y1,x2,y2,'d'?]        line ('d' = dashed, 'r' = red/highlight, 'dr' both)
//  ['P',[x1,y1,x2,y2,…],'f'?]    closed polygon ('f' = light fill, 'w' = background fill to cut a hole, 'r' = red outline)
//  ['O',[x1,y1,…],'d'?]          open polyline
//  ['C',cx,cy,r,'d'|'f'?]        circle
//  ['T',x,y,'text','s|m|e'?,sz?] text (anchor start/middle/end), default middle, size 13
//  ['D',x,y]                     dot
//  ['R',vx,vy,ax,ay,bx,by]       right-angle mark at vertex V, sides going towards A and B
//  ['A',vx,vy,r,ax,ay,bx,by]     angle arc at V between rays to A and B (smaller angle)
//  ['G',x0,y0,cols,rows,step]    light square grid
//  ['K',x1,y1,x2,y2,n?]          tick marks (n = 1, 2) on a segment, for equal sides
//  ['W',cx,cy,r,deg1,deg2,shade,'label'] pie wedge from deg1 to deg2 (0° = up, clockwise), shade 0-1, label placed inside
// Text must not contain { or }.
(function(){
const f=n=>Math.round(n*10)/10;
const col=o=>o&&o.includes('r')?'#d9534f':'currentColor';
function draw(it){const k=it[0];
 if(k==='L')return '<line x1="'+it[1]+'" y1="'+it[2]+'" x2="'+it[3]+'" y2="'+it[4]+'" stroke="'+col(it[5])+'" stroke-width="2"'+(it[5]&&it[5].includes('d')?' stroke-dasharray="5 4"':'')+'/>';
 if(k==='P'||k==='O')return '<'+(k==='P'?'polygon':'polyline')+' points="'+it[1].join(' ')+'" fill="'+(it[2]&&it[2].includes('f')?'currentColor':'none')+'" fill-opacity="0.12" stroke="'+col(it[2])+'" stroke-width="2" stroke-linejoin="round"'+(it[2]&&it[2].includes('w')?' style="fill:var(--card,#fff);fill-opacity:1"':'')+(it[2]&&it[2].includes('d')?' stroke-dasharray="5 4"':'')+'/>';
 if(k==='C')return '<circle cx="'+it[1]+'" cy="'+it[2]+'" r="'+it[3]+'" fill="'+(it[4]&&it[4].includes('f')?'currentColor':'none')+'" fill-opacity="0.12" stroke="'+col(it[4])+'" stroke-width="2"'+(it[4]&&it[4].includes('d')?' stroke-dasharray="5 4"':'')+'/>';
 if(k==='T')return '<text x="'+it[1]+'" y="'+it[2]+'" text-anchor="'+({s:'start',e:'end'}[it[4]]||'middle')+'" font-size="'+Math.max(it[5]||14,13)+'" font-weight="700" fill="currentColor" font-family="Mukta,sans-serif">'+it[3]+'</text>';
 if(k==='D')return '<circle cx="'+it[1]+'" cy="'+it[2]+'" r="3" fill="currentColor"/>';
 if(k==='R'){const[,vx,vy,ax,ay,bx,by]=it,u=(x,y)=>{const d=Math.hypot(x-vx,y-vy);return[(x-vx)/d*10,(y-vy)/d*10]},a=u(ax,ay),b=u(bx,by);
  return '<polyline points="'+f(vx+a[0])+','+f(vy+a[1])+' '+f(vx+a[0]+b[0])+','+f(vy+a[1]+b[1])+' '+f(vx+b[0])+','+f(vy+b[1])+'" fill="none" stroke="currentColor" stroke-width="1.5"/>'}
 if(k==='A'){const[,vx,vy,r,ax,ay,bx,by]=it,a1=Math.atan2(ay-vy,ax-vx),a2=Math.atan2(by-vy,bx-vx);let d=a2-a1;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
  return '<path d="M'+f(vx+r*Math.cos(a1))+' '+f(vy+r*Math.sin(a1))+' A'+r+' '+r+' 0 0 '+(d>0?1:0)+' '+f(vx+r*Math.cos(a2))+' '+f(vy+r*Math.sin(a2))+'" fill="none" stroke="#d9534f" stroke-width="1.8"/>'}
 if(k==='G'){const[,x0,y0,c,r,s]=it;let h='';for(let i=0;i<=c;i++)h+='<line x1="'+(x0+i*s)+'" y1="'+y0+'" x2="'+(x0+i*s)+'" y2="'+(y0+r*s)+'"/>';for(let j=0;j<=r;j++)h+='<line x1="'+x0+'" y1="'+(y0+j*s)+'" x2="'+(x0+c*s)+'" y2="'+(y0+j*s)+'"/>';return '<g stroke="currentColor" stroke-opacity="0.25" stroke-width="1">'+h+'</g>'}
 if(k==='K'){const[,x1,y1,x2,y2]=it,n=it[5]||1,mx=(x1+x2)/2,my=(y1+y2)/2,d=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/d,uy=(y2-y1)/d;let h='';
  for(let i=0;i<n;i++){const o=(i-(n-1)/2)*5,cx=mx+ux*o,cy=my+uy*o;h+='<line x1="'+f(cx-uy*6)+'" y1="'+f(cy+ux*6)+'" x2="'+f(cx+uy*6)+'" y2="'+f(cy-ux*6)+'" stroke="currentColor" stroke-width="1.5"/>'}return h}
 if(k==='W'){const[,cx,cy,r,d1,d2,o,lb]=it,p=d=>[f(cx+r*Math.sin(d*Math.PI/180)),f(cy-r*Math.cos(d*Math.PI/180))],a=p(d1),b=p(d2),m=(d1+d2)/2,lx=f(cx+r*0.62*Math.sin(m*Math.PI/180)),ly=f(cy-r*0.62*Math.cos(m*Math.PI/180));
  return '<path d="M'+cx+' '+cy+' L'+a[0]+' '+a[1]+' A'+r+' '+r+' 0 '+(d2-d1>180?1:0)+' 1 '+b[0]+' '+b[1]+' Z" fill="currentColor" fill-opacity="'+o+'" stroke="currentColor" stroke-width="1.5"/>'+(lb?'<text x="'+lx+'" y="'+(ly+4)+'" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="Mukta,sans-serif" style="paint-order:stroke;stroke:var(--card,#fff);stroke-width:3px">'+lb+'</text>':'')}
 return ''}
window.FIG=(w,h,items)=>'<svg viewBox="-10 -10 '+(w+20)+' '+(h+20)+'" width="'+(w+20)+'" xmlns="http://www.w3.org/2000/svg" role="img">'+items.map(draw).join('')+'</svg>';
})();
