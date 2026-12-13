/* Geometry Final (Ch 1-10) multiple-choice exam generator: 20 questions x 4 pts = 80 pts, 2 per chapter.
   Seeded RNG, new numbers and new choice order on every attempt, distractors built from typical mistakes, worked solution per question. */
(function(root){
'use strict';
const M='\u2212', DEG='\u00B0', ANG='\u2220', TRI='\u25B3', SQ='\u221A';
function rng(seed){let s=seed>>>0;const f=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};
  return {f,int:(a,b)=>a+Math.floor(f()*(b-a+1)),pick:a=>a[Math.floor(f()*a.length)],shuffle:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}}}
const rad=d=>d*Math.PI/180, dg=r=>r*180/Math.PI;
const sin=d=>Math.sin(rad(d)), cos=d=>Math.cos(rad(d)), tan=d=>Math.tan(rad(d));
const r1=x=>{const v=Math.round(x*10)/10;return v===0?0:v};
const n1=x=>{const v=r1(x);return (Number.isInteger(v)?String(v):v.toFixed(1)).replace('-',M)};
const sgn=n=>n<0?M+(-n):String(n);
const I=s=>'<i>'+s+'</i>';
const steps=a=>'<ol class="steps">'+a.map(s=>'<li>'+s+'</li>').join('')+'</ol>';
const lin=(c,b)=>(c===1?'x':c+'x')+(b===0?'':b<0?' \u2212 '+(-b):' + '+b);
const L=(c,b)=>lin(c,b).replace('x',I('x'));
const gcd=(a,b)=>b?gcd(b,a%b):a;
const isSq=n=>Number.isInteger(Math.sqrt(n));
function simp(n){let k=1,m=n;for(let f=2;f*f<=m;f++){while(m%(f*f)===0){m/=f*f;k*=f}}return m===1?String(k):(k===1?SQ+m:k+SQ+m)}
const D=(v)=>n1(v)+DEG;
/* multiple-choice builder: correct string + candidate distractors {t,why}; returns null if fewer than 3 distinct distractors */
function mcq(R,correct,dists,why0){
  const seen=new Set([correct]),out=[];
  for(const d of dists){if(!d||d.t==null||d.t==='NaN'||/NaN|Infinity/.test(String(d.t))||seen.has(d.t)||/^\u2212\d/.test(String(d.t)))continue;seen.add(d.t);out.push(d)}
  if(out.length<3)return null;
  const items=[{t:correct,ok:true},...out.slice(0,3)],sh=R.shuffle(items);
  return {choices:sh.map(c=>({t:c.t,why:c.why||''})),ans:sh.findIndex(c=>c.ok)}}
/* svg helpers (same look as the other Geometry tests) */
const T=(x,y,s,a,c)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'" class="'+(c||'')+'">'+s+'</text>';
const Ln=(x1,y1,x2,y2,c)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" class="'+(c||'')+'"/>';
const Pg=p=>'<polygon points="'+p.map(q=>q.join(',')).join(' ')+'"/>';
const Dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="3" class="pt"/>';
const SVG=(b,h)=>'<svg viewBox="0 0 280 '+(h||165)+'" class="dg" role="img" xmlns="http://www.w3.org/2000/svg">'+b+'</svg>';
function sc(pts,mx,my,W,H){W=W||280;H=H||165;mx=mx===undefined?42:mx;my=my===undefined?26:my;
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const k=Math.min((W-2*mx)/((x1-x0)||1),(H-2*my)/((y1-y0)||1)),ox=(W-k*(x1-x0))/2,oy=(H-k*(y1-y0))/2;
  return pts.map(p=>[+(ox+(p[0]-x0)*k).toFixed(1),+(H-oy-(p[1]-y0)*k).toFixed(1)])}
function out(p,q,c,off){const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;let dx=q[0]-p[0],dy=q[1]-p[1];const Ls=Math.hypot(dx,dy)||1;dx/=Ls;dy/=Ls;let nx=-dy,ny=dx;if((mx-c[0])*nx+(my-c[1])*ny<0){nx=-nx;ny=-ny}return [+(mx+nx*off).toFixed(1),+(my+ny*off+4).toFixed(1)]}
const cen=P=>[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length];
function lab(P,i,j,s,off,c){const q=out(P[i],P[j],c||cen(P),off||15);return T(q[0],q[1],s)}
function arc(vx,vy,x1,y1,x2,y2,r){const a1=Math.hypot(x1-vx,y1-vy),a2=Math.hypot(x2-vx,y2-vy),u1=[(x1-vx)/a1,(y1-vy)/a1],u2=[(x2-vx)/a2,(y2-vy)/a2],sw=(u1[0]*u2[1]-u1[1]*u2[0])>0?1:0;
  return '<path d="M'+(vx+u1[0]*r).toFixed(1)+','+(vy+u1[1]*r).toFixed(1)+' A'+r+','+r+' 0 0 '+sw+' '+(vx+u2[0]*r).toFixed(1)+','+(vy+u2[1]*r).toFixed(1)+'" class="mk"/>'}
function arcs(vx,vy,x1,y1,x2,y2,r,n){let s='';for(let i=0;i<n;i++)s+=arc(vx,vy,x1,y1,x2,y2,r+4*i);return s}
function alab(vx,vy,x1,y1,x2,y2,s,r){const a1=Math.hypot(x1-vx,y1-vy),a2=Math.hypot(x2-vx,y2-vy);let bx=(x1-vx)/a1+(x2-vx)/a2,by=(y1-vy)/a1+(y2-vy)/a2;const Ls=Math.hypot(bx,by)||1;return T((vx+bx/Ls*r).toFixed(1),(vy+by/Ls*r+4).toFixed(1),s,'middle','sm')}
function rtm(v,p,q,s){s=s||9;const a=Math.hypot(p[0]-v[0],p[1]-v[1]),b=Math.hypot(q[0]-v[0],q[1]-v[1]),u=[(p[0]-v[0])/a,(p[1]-v[1])/a],w=[(q[0]-v[0])/b,(q[1]-v[1])/b];
  const A=[v[0]+u[0]*s,v[1]+u[1]*s],B=[A[0]+w[0]*s,A[1]+w[1]*s],C=[v[0]+w[0]*s,v[1]+w[1]*s];return '<path d="M'+A[0].toFixed(1)+','+A[1].toFixed(1)+' L'+B[0].toFixed(1)+','+B[1].toFixed(1)+' L'+C[0].toFixed(1)+','+C[1].toFixed(1)+'" class="mk"/>'}
function vtx(P,names){const c=cen(P);return P.map((p,i)=>{const dx=p[0]-c[0],dy=p[1]-c[1],Ls=Math.hypot(dx,dy)||1;return T((p[0]+dx/Ls*13).toFixed(1),(p[1]+dy/Ls*13+4).toFixed(1),names[i])}).join('')}
function tk(p,q,n){const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;let dx=q[0]-p[0],dy=q[1]-p[1];const Ls=Math.hypot(dx,dy)||1;dx/=Ls;dy/=Ls;let s='';for(let i=0;i<n;i++){const o=(i-(n-1)/2)*5,cx=mx+dx*o,cy=my+dy*o;s+=Ln((cx-dy*6).toFixed(1),(cy+dx*6).toFixed(1),(cx+dy*6).toFixed(1),(cy-dx*6).toFixed(1),'mk')}return s}
/* coordinate plane: returns {X,Y,g} */
function plane(pts,W,H){W=W||280;H=H||190;const xs=pts.map(p=>p[0]).concat(0),ys=pts.map(p=>p[1]).concat(0);
  const x0=Math.floor(Math.min(...xs))-1,x1=Math.ceil(Math.max(...xs))+1,y0=Math.floor(Math.min(...ys))-1,y1=Math.ceil(Math.max(...ys))+1;
  const k=Math.min((W-20)/(x1-x0),(H-20)/(y1-y0),24),ox=(W-k*(x1-x0))/2,oy=(H-k*(y1-y0))/2;
  const X=x=>+(ox+(x-x0)*k).toFixed(1),Y=y=>+(H-oy-(y-y0)*k).toFixed(1);
  let g='<g class="grid">';for(let x=x0;x<=x1;x++)g+=Ln(X(x),Y(y0),X(x),Y(y1));for(let y=y0;y<=y1;y++)g+=Ln(X(x0),Y(y),X(x1),Y(y));g+='</g>';
  g+=Ln(X(x0),Y(0),X(x1),Y(0),'ax')+Ln(X(0),Y(y0),X(0),Y(y1),'ax');
  const st=Math.max(1,Math.ceil((x1-x0)/10));for(let x=x0+1;x<x1;x++)if(x!==0&&x%st===0)g+=T(X(x),Y(0)+12,sgn(x),'middle','sm0');
  for(let y=y0+1;y<y1;y++)if(y!==0&&y%st===0)g+=T(X(0)-4,Y(y)+4,sgn(y),'end','sm0');
  return {X,Y,g,k,W,H}}
const Q=(R,o)=>{const m=mcq(R,o.correct,o.dists);if(!m)return null;return {ch:o.ch,topic:o.topic,pts:4,svg:o.svg,text:o.text,choices:m.choices,ans:m.ans,sol:o.sol,params:o.params}};

/* ======================= Ch 1 Basics ======================= */
function q1a(R){for(let t=0;t<300;t++){const x=R.int(2,9),a=R.int(1,5),c=R.int(1,5),b=R.int(-6,9),d=R.int(-6,9);
  const AB=a*x+b,BC=c*x+d;if(AB<2||BC<2||a===c)continue;const e=AB+BC,xw=e/(a+c);if(AB/e<0.2||BC/e<0.2)continue;
  const xA=30,xC=250,xB=xA+220*AB/e;
  const svg=SVG(Ln(xA,70,xC,70)+Dot(xA,70)+Dot(xB.toFixed(1),70)+Dot(xC,70)+T(xA,56,'A')+T(xB.toFixed(1),56,'B')+T(xC,56,'C')+T(((xA+xB)/2).toFixed(1),92,lin(a,b))+T(((xB+xC)/2).toFixed(1),92,lin(c,b===d&&false?0:d))+T(140,134,'AC = '+e)+Ln(xA,116,xC,116,'dsh'),150);
  return Q(R,{ch:1,topic:'Ch 1: Segment addition',svg,
   text:'Point B is on '+I('AC')+' between A and C. AB = '+L(a,b)+', BC = '+L(c,d)+', and AC = '+e+'. Find the length of '+I('BC')+'.',
   correct:String(BC),
   dists:[{t:String(x),why:'That is the value of x, not the length BC.'},{t:String(AB),why:'That is AB, not BC.'},{t:n1(c*xw+d),why:'x was found without moving the constants, so the equation was set up wrong.'},{t:String(e-BC+ -0),why:'Mixed up AB and BC.'},{t:n1(e/2),why:'Treated B as the midpoint.'}],
   sol:steps(['Segment Addition Postulate: AB + BC = AC, so ('+lin(a,b)+') + ('+lin(c,d)+') = '+e+'.','Combine like terms: '+(a+c)+I('x')+' '+((b+d)<0?M+' '+(-(b+d)):'+ '+(b+d))+' = '+e+' \u2192 '+(a+c)+I('x')+' = '+(e-b-d)+' \u2192 <b>x = '+x+'</b>.','BC = '+c+'('+x+') '+(d<0?M+' '+(-d):'+ '+d)+' = <b>'+BC+'</b>.']),
   params:{kind:'1a',x,a,b,c,d,e,BC}})}return null}
function q1b(R){for(let t=0;t<300;t++){const x1=R.int(-6,3),y1=R.int(-6,3),dx=R.int(2,8)*R.pick([1,-1]),dy=R.int(2,8)*R.pick([1,-1]);const x2=x1+dx,y2=y1+dy;const n=dx*dx+dy*dy;
  if(isSq(n)||Math.abs(x2)>9||Math.abs(y2)>9||simp(n)==='')continue;
  const pl=plane([[x1,y1],[x2,y2]]);
  const svg=SVG(pl.g+Ln(pl.X(x1),pl.Y(y1),pl.X(x2),pl.Y(y2))+Ln(pl.X(x1),pl.Y(y1),pl.X(x2),pl.Y(y1),'dsh')+Ln(pl.X(x2),pl.Y(y1),pl.X(x2),pl.Y(y2),'dsh')+Dot(pl.X(x1),pl.Y(y1))+Dot(pl.X(x2),pl.Y(y2))+T(pl.X(x1)+(dx>0?-6:6),pl.Y(y1)+(dy>0?16:-8),'P','middle')+T(pl.X(x2)+(dx>0?6:-6),pl.Y(y2)+(dy>0?-8:16),'Q','middle'),190);
  const sx=(x1+x2),sy=(y1+y2);
  return Q(R,{ch:1,topic:'Ch 1: Distance formula',svg,
   text:'Find the distance between P('+sgn(x1)+', '+sgn(y1)+') and Q('+sgn(x2)+', '+sgn(y2)+'). Give the exact answer in simplest radical form.',
   correct:simp(n),
   dists:[{t:String(n),why:'Forgot to take the square root at the end.'},{t:String(Math.abs(dx)+Math.abs(dy)),why:'Added the horizontal and vertical distances instead of using the distance formula.'},{t:Math.abs(dx*dx-dy*dy)>0?simp(Math.abs(dx*dx-dy*dy)):null,why:'Subtracted the squares; the distance formula adds them.'},{t:(sx*sx+sy*sy>0)?simp(sx*sx+sy*sy):null,why:'Added the coordinates instead of subtracting them.'},{t:simp(n*2),why:'Doubled the sum of the squares.'}],
   sol:steps(['Distance formula: d = '+SQ+'((x\u2082 '+M+' x\u2081)\u00B2 + (y\u2082 '+M+' y\u2081)\u00B2).','Differences: '+sgn(x2)+' '+M+' '+(x1<0?'('+sgn(x1)+')':x1)+' = '+sgn(dx)+' and '+sgn(y2)+' '+M+' '+(y1<0?'('+sgn(y1)+')':y1)+' = '+sgn(dy)+'.','d = '+SQ+'('+dx*dx+' + '+dy*dy+') = '+SQ+n+' = <b>'+simp(n)+'</b>.']),
   params:{kind:'1b',x1,y1,x2,y2}})}return null}

/* ======================= Ch 2 Reasoning & Proofs ======================= */
function q2a(R){for(let t=0;t<400;t++){const vertical=R.f()<0.5;let a,b,c,d,x,v1,v2;
  if(vertical){x=R.int(4,20);a=R.int(2,6);c=R.int(1,5);if(a===c)continue;b=R.int(-20,20);const v=a*x+b;d=v-c*x;if(v<25||v>155||Math.abs(d)>40)continue;v1=v;v2=v}
  else{x=R.int(4,20);a=R.int(1,6);c=R.int(1,6);b=R.int(-20,25);const v=a*x+b;if(v<25||v>155||v===90)continue;d=180-v-c*x;if(Math.abs(d)>40)continue;v1=v;v2=180-v}
  if(!vertical&&v2===90)continue;
  const th=Math.min(v1,180-v1),al=14;const cx=140,cy=80,rr=70;const S=(deg,r)=>[+(cx+r*cos(deg)).toFixed(1),+(cy-r*sin(deg)).toFixed(1)];
  const e1=S(al,rr),e2=S(al+v1,rr),e3=S(al+180,rr),e4=S(al+180+v1,rr);
  const sec=(a1,a2)=>{const p=S(a1,24),q=S(a2,24);return '<path d="M'+p.join(',')+' A24,24 0 0 0 '+q.join(',')+'" class="mk"/>'};
  const lblAt=(a1,a2,s)=>{const m=(a1+a2)/2,p=S(m,Math.abs(a2-a1)<40?52:44);return T(p[0],p[1]+4,s,'middle','sm')};
  let g=Ln(S(al,rr)[0],S(al,rr)[1],S(al+180,rr)[0],S(al+180,rr)[1])+Ln(S(al+v1,rr)[0],S(al+v1,rr)[1],S(al+180+v1,rr)[0],S(al+180+v1,rr)[1]);
  g+=sec(al,al+v1)+lblAt(al,al+v1,'('+lin(a,b)+')'+DEG);
  if(vertical){g+=sec(al+180,al+180+v1)+lblAt(al+180,al+180+v1,'('+lin(c,d)+')'+DEG)}
  else{g+=sec(al+v1,al+180)+lblAt(al+v1,al+180,'('+lin(c,d)+')'+DEG)}
  const svg=SVG(g,160);
  const dists=[{t:D(x),why:'That is x, not the angle measure.'}];
  if(vertical){const xw=(180-b-d)/(a+c);dists.push({t:D(a*xw+b),why:'Treated the vertical angles as a linear pair (sum 180\u00B0), but vertical angles are equal.'});dists.push({t:D(180-v1),why:'This is the supplement of the angle.'});dists.push({t:D(c*xw+d),why:'Treated vertical angles as supplementary and used the other expression.'})}
  else{const xw=(d-b)/(a-c);if(a!==c){dists.push({t:D(a*xw+b),why:'Set the angles equal, but a linear pair adds to 180\u00B0.'})}dists.push({t:D(v2),why:'This is the other angle of the linear pair.'});dists.push({t:D(90-0*v1+ (180-2*v1)/2 ),why:'Used 90\u00B0 as if the angles were complementary.'});dists.push({t:D(2*v1>180?180-v1:v1/2),why:'Divided incorrectly.'})}
  return Q(R,{ch:2,topic:'Ch 2: '+(vertical?'Vertical angles':'Linear pair'),svg,
   text:vertical?'Two lines intersect. The vertical angles measure ('+L(a,b)+')'+DEG+' and ('+L(c,d)+')'+DEG+'. Find the measure of the angle marked ('+L(a,b)+')'+DEG+'.':'Two lines intersect and form a linear pair of angles measuring ('+L(a,b)+')'+DEG+' and ('+L(c,d)+')'+DEG+'. Find the measure of the angle marked ('+L(a,b)+')'+DEG+'.',
   correct:D(v1),dists,
   sol:vertical?steps(['Vertical angles are congruent: '+lin(a,b)+' = '+lin(c,d)+' \u2192 '+(a-c)+I('x')+' = '+(d-b)+' \u2192 <b>x = '+x+'</b>.','The marked angle = '+a+'('+x+') '+(b<0?M+' '+(-b):'+ '+b)+' = <b>'+v1+DEG+'</b>.']):steps(['A linear pair is supplementary: ('+lin(a,b)+') + ('+lin(c,d)+') = 180.','Combine: '+(a+c)+I('x')+' '+((b+d)<0?M+' '+(-(b+d)):'+ '+(b+d))+' = 180 \u2192 <b>x = '+x+'</b>.','The marked angle = '+a+'('+x+') '+(b<0?M+' '+(-b):'+ '+b)+' = <b>'+v1+DEG+'</b> (the other angle is '+v2+DEG+').']),
   params:{kind:'2a',vertical,a,b,c,d,x,v1}})}return null}
const CONDS=[
 {p:'the angle measures 90\u00B0',q:'the angle is a right angle',np:'the angle does not measure 90\u00B0',nq:'the angle is not a right angle'},
 {p:'two angles are vertical angles',q:'the two angles are congruent',np:'two angles are not vertical angles',nq:'the two angles are not congruent'},
 {p:'the figure is a square',q:'the figure is a rectangle',np:'the figure is not a square',nq:'the figure is not a rectangle'},
 {p:'the number is divisible by 6',q:'the number is even',np:'the number is not divisible by 6',nq:'the number is not even'},
 {p:'the quadrilateral is a rhombus',q:'its diagonals are perpendicular',np:'the quadrilateral is not a rhombus',nq:'its diagonals are not perpendicular'},
 {p:'x = 5',q:'x\u00B2 = 25',np:'x \u2260 5',nq:'x\u00B2 \u2260 25'},
 {p:'the triangle is equilateral',q:'the triangle is isosceles',np:'the triangle is not equilateral',nq:'the triangle is not isosceles'},
 {p:'the polygon is a pentagon',q:'the polygon has five sides',np:'the polygon is not a pentagon',nq:'the polygon does not have five sides'},
 {p:'the lines are parallel',q:'the lines never intersect',np:'the lines are not parallel',nq:'the lines do intersect'},
 {p:'it is a Saturday',q:'there is no school',np:'it is not a Saturday',nq:'there is school'}];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function q2b(R){const c=R.pick(CONDS),which=R.pick(['converse','inverse','contrapositive']);
  const st=(a,b)=>'If '+a+', then '+b+'.';
  const forms={orig:st(c.p,c.q),converse:st(c.q,c.p),inverse:st(c.np,c.nq),contrapositive:st(c.nq,c.np)};
  const bad=st(c.p,c.nq);
  const svg=SVG('<rect x="20" y="30" width="95" height="44" rx="10" class="bx"/><rect x="165" y="30" width="95" height="44" rx="10" class="bx"/>'+Ln(115,52,163,52)+'<path d="M155,46 L165,52 L155,58" class="mk"/>'+T(67,48,'p','middle','big0')+T(67,66,'hypothesis','middle','sm0')+T(212,48,'q','middle','big0')+T(212,66,'conclusion','middle','sm0')+T(140,108,'Conditional: if p, then q','middle','sm0')+T(140,128,'\u00ACp means \u201Cnot p\u201D','middle','sm0'),145);
  const dists=[];const name={converse:'converse',inverse:'inverse',contrapositive:'contrapositive'};
  for(const k of ['converse','inverse','contrapositive'])if(k!==which)dists.push({t:forms[k],why:'That is the '+k+', not the '+which+'.'});
  dists.push({t:bad,why:'Only the conclusion was negated; that is not any of the three related statements.'});
  const how={converse:'swap the hypothesis and conclusion (q \u2192 p)',inverse:'negate both parts (\u00ACp \u2192 \u00ACq)',contrapositive:'swap and negate both parts (\u00ACq \u2192 \u00ACp)'};
  return Q(R,{ch:2,topic:'Ch 2: Converse, inverse, contrapositive',svg,
   text:'Conditional statement: \u201C'+cap(forms.orig)+'\u201D<br>Which statement is the <b>'+which+'</b>?',
   correct:forms[which],dists,
   sol:steps(['Here p = \u201C'+c.p+'\u201D and q = \u201C'+c.q+'\u201D.','To get the '+which+', '+how[which]+'.','The '+which+' is <b>\u201C'+forms[which]+'\u201D</b>. (Converse: '+forms.converse+' Inverse: '+forms.inverse+' Contrapositive: '+forms.contrapositive+')']),
   params:{kind:'2b',which}})}

/* ======================= Ch 3 Parallel & Perpendicular Lines ======================= */
function q3a(R){for(let t=0;t<500;t++){const rel=R.pick(['alt','cons','corr']);const x=R.int(4,20),a=R.int(1,6),c=R.int(1,6),b=R.int(-15,25);
  const v1=a*x+b;if(v1<30||v1>150||v1===90)continue;let v2=rel==='cons'?180-v1:v1,d=v2-c*x;if(Math.abs(d)>40||(rel!=='cons'&&a===c&&b===d))continue;if(rel!=='cons'&&a===c)continue;if(rel==='cons'&&false)continue;
  const acute=v1<90,phi=acute?v1:180-v1,ph=phi;
  const yT=44,yB=128,cxm=140,dxx=(yB-yT)/2/tan(ph);if(dxx>95)continue;const xT=cxm+dxx,xB=cxm-dxx;
  const S=(cx,cy,deg,r)=>[+(cx+r*cos(deg)).toFixed(1),+(cy-r*sin(deg)).toFixed(1)];
  const sectors={A:[0,ph],B:[ph,180],C:[180,180+ph],D:[180+ph,360]};
  const secs={};let first,second;
  if(rel==='alt'){first=acute?['C','T']:['D','T'];second=acute?['A','B']:['B','B']}
  else if(rel==='corr'){first=acute?['A','T']:['B','T'];second=acute?['A','B']:['B','B']}
  else{first=acute?['C','T']:['D','T'];second=acute?['B','B']:['A','B']}
  const lbl=(sec,which,text)=>{const [a1,a2]=sectors[sec],cx=which==='T'?xT:xB,cy=which==='T'?yT:yB;const mid=(a1+a2)/2,w=a2-a1,r=w<50?46:34;const p=S(cx,cy,mid,r);
    const q1=S(cx,cy,a1,14),q2=S(cx,cy,a2,14);return '<path d="M'+q1.join(',')+' A14,14 0 0 0 '+q2.join(',')+'" class="mk"/>'+T(p[0],p[1]+4,text,'middle','sm')};
  let g=Ln(10,yT,270,yT)+Ln(10,yB,270,yB)+Ln(...S(xT,yT,ph,48),...S(xB,yB,ph+180,48))+T(262,yT-6,'\u2113','middle')+T(262,yB-6,'m','middle')+T(24,yT-6,'\u25B8','middle')+T(24,yB-6,'\u25B8','middle');
  g+=lbl(first[0],first[1],'('+lin(a,b)+')'+DEG)+lbl(second[0],second[1],'('+lin(c,d)+')'+DEG);
  const svg=SVG(g,172);
  const relName={alt:'alternate interior angles',cons:'consecutive (same-side) interior angles',corr:'corresponding angles'}[rel];
  const dists=[{t:D(x),why:'That is x, not the angle measure.'}];
  if(rel==='cons'){if(a!==c){const xw=(d-b)/(a-c);dists.push({t:D(a*xw+b),why:'Set the angles equal, but same-side interior angles are supplementary.'})}dists.push({t:D(180-v1),why:'That is the other angle (the supplement).'})}
  else{const xw=(180-b-d)/(a+c);dists.push({t:D(a*xw+b),why:'Added to 180\u00B0, but these angles are congruent (equal).'});dists.push({t:D(180-v1),why:'That is the supplement of the correct angle.'})}
  dists.push({t:D(v1/2+ (rel==='cons'?0:0)+ 0.0),why:'Divided incorrectly.'});
  return Q(R,{ch:3,topic:'Ch 3: Parallel lines and a transversal',svg,
   text:'Lines '+I('\u2113')+' and '+I('m')+' are parallel and are cut by a transversal. The marked angles are '+relName+', with measures ('+L(a,b)+')'+DEG+' and ('+L(c,d)+')'+DEG+'. Find the measure of the angle marked ('+L(a,b)+')'+DEG+'.',
   correct:D(v1),dists,
   sol:steps([rel==='cons'?'Consecutive interior angles with parallel lines are <b>supplementary</b> (sum 180\u00B0): ('+lin(a,b)+') + ('+lin(c,d)+') = 180.':(rel==='alt'?'Alternate interior angles with parallel lines are <b>congruent</b>: ':'Corresponding angles with parallel lines are <b>congruent</b>: ')+lin(a,b)+' = '+lin(c,d)+'.','Solve: <b>x = '+x+'</b>.','The marked angle = '+a+'('+x+') '+(b<0?M+' '+(-b):'+ '+b)+' = <b>'+v1+DEG+'</b>.']),
   params:{kind:'3a',rel,a,b,c,d,x,v1}})}return null}
function fracStr(n,d){if(d<0){n=-n;d=-d}const g=gcd(Math.abs(n),d)||1;n/=g;d/=g;return d===1?sgn(n):sgn(n)+'/'+d}
function lineStr(sn,sd,b){let s;if(sd<0){sn=-sn;sd=-sd}const g=gcd(Math.abs(sn),sd)||1;sn/=g;sd/=g;
  if(sd===1)s=sn===1?'':sn===-1?M:sgn(sn);else s='('+fracStr(sn,sd)+')';
  return 'y = '+s+'x'+(b===0?'':b<0?' '+M+' '+(-b):' + '+b)}
function q3b(R){for(let t=0;t<300;t++){const pq=R.pick([[1,2],[2,1],[1,3],[3,1],[2,3],[3,2]]),p=pq[0],q=pq[1],sgm=R.pick([1,-1]);
  const k=R.pick([-2,-1,1,2]);const x0=k*p*q;if(Math.abs(x0)>8)continue;const y0=R.int(-5,5),b0=R.int(-4,4);const perp=R.f()<0.7;
  const m=[sgm*p,q];const sl=perp?[-sgm*q,p]:[sgm*p,q];
  const bOf=s=>y0-s[0]*x0/s[1];const line=s=>lineStr(s[0],s[1],bOf(s));
  const cand={same:[sgm*p,q],neg:[-sgm*p,q],recip:[sgm*q,p],negrecip:[-sgm*q,p]};
  const correct=line(sl);
  const dists=perp?[{t:line(cand.same),why:'Used the same slope; that line is parallel, not perpendicular.'},{t:line(cand.recip),why:'Flipped the slope but forgot to change its sign.'},{t:line(cand.neg),why:'Changed the sign but did not flip the slope.'}]:
    [{t:line(cand.negrecip),why:'Used the perpendicular slope; parallel lines have the same slope.'},{t:line(cand.neg),why:'Changed the sign of the slope; parallel lines keep the same slope.'},{t:line(cand.recip),why:'Flipped the slope; parallel lines keep the same slope.'}];
  dists.push({t:lineStr(sl[0],sl[1],b0),why:'Kept the original y-intercept instead of using the given point.'});
  const pl=plane([[x0,y0],[-6,0],[6,0],[0,-6],[0,6]],280,190);
  const gm=m[0]/m[1];const xa=-7,xb=7;
  const svg=SVG(pl.g+Ln(pl.X(xa),pl.Y(gm*xa+b0),pl.X(xb),pl.Y(gm*xb+b0))+Dot(pl.X(x0),pl.Y(y0))+T(pl.X(x0)+8,pl.Y(y0)-8,'P('+sgn(x0)+', '+sgn(y0)+')','start'),190);
  return Q(R,{ch:3,topic:'Ch 3: Equations of '+(perp?'perpendicular':'parallel')+' lines',svg,
   text:'Which is the equation of the line that passes through P('+sgn(x0)+', '+sgn(y0)+') and is <b>'+(perp?'perpendicular':'parallel')+'</b> to '+lineStr(m[0],m[1],b0)+'?',
   correct,dists,
   sol:steps(['The given slope is '+fracStr(m[0],m[1])+'.','A '+(perp?'perpendicular line has the <b>opposite reciprocal</b> slope: '+fracStr(sl[0],sl[1])+'.':'parallel line has the <b>same</b> slope: '+fracStr(sl[0],sl[1])+'.'),'Use the point: '+sgn(y0)+' = '+fracStr(sl[0],sl[1])+'('+sgn(x0)+') + b \u2192 b = '+sgn(bOf(sl))+'.','Equation: <b>'+correct+'</b>.']),
   params:{kind:'3b',perp,sl,m,x0,y0,b:bOf(sl)}})}return null}

/* ======================= Ch 4 Transformations ======================= */
function q4a(R){for(let t=0;t<300;t++){const x=R.int(-7,7),y=R.int(-7,7);if(!x||!y||Math.abs(x)===Math.abs(y))continue;
  const mode=R.pick(['90cw','90ccw','270cw','270ccw']);
  const cw=mode==='90cw'||mode==='270ccw';  /* net 90 degrees clockwise? 270ccw = 90cw ; 270cw = 90 ccw */
  const img=cw?[y,-x]:[-y,x],opp=cw?[-y,x]:[y,-x];
  const P=p=>'('+sgn(p[0])+', '+sgn(p[1])+')';
  const pl=plane([[x,y],[-8,-8],[8,8]],280,190);
  const net=cw?'clockwise':'counterclockwise';
  const arcsv=(function(){const r=22,cx=pl.X(0),cy=pl.Y(0);const a0=dg(Math.atan2(y,x)),a1=a0+(cw?-60:60);const S=a=>[+(cx+r*cos(a)).toFixed(1),+(cy-r*sin(a)).toFixed(1)];const p=S(a0),q=S(a1);return '<path d="M'+p.join(',')+' A'+r+','+r+' 0 0 '+(cw?1:0)+' '+q.join(',')+'" class="mk"/>'+'<path d="M'+q[0]+','+q[1]+' l'+(cw?-1:1)*0+',0" class="mk"/>'})();
  const svg=SVG(pl.g+Ln(pl.X(0),pl.Y(0),pl.X(x),pl.Y(y),'dsh')+arcsv+Dot(pl.X(x),pl.Y(y))+Dot(pl.X(0),pl.Y(0))+T(pl.X(x)+(x>0?10:-10),pl.Y(y)+(y>0?-6:14),'P('+sgn(x)+', '+sgn(y)+')',x>0?'start':'end'),190);
  const txt=mode==='90cw'?'90\u00B0 clockwise':mode==='90ccw'?'90\u00B0 counterclockwise':mode==='270cw'?'270\u00B0 clockwise':'270\u00B0 counterclockwise';
  return Q(R,{ch:4,topic:'Ch 4: Rotations',svg,
   text:'Point P('+sgn(x)+', '+sgn(y)+') is rotated <b>'+txt+'</b> about the origin. What are the coordinates of the image P\u2032?',
   correct:P(img),
   dists:[{t:P(opp),why:'Rotated in the wrong direction.'},{t:P([-x,-y]),why:'That is a 180\u00B0 rotation.'},{t:P([y,x]),why:'Swapped the coordinates without changing a sign; that is a reflection over y = x.'},{t:P([-y,-x]),why:'That is a reflection over y = '+M+'x.'}],
   sol:steps(['A '+txt+' rotation is the same as a 90\u00B0 '+net+' rotation'+(mode.slice(0,2)==='27'?' (270\u00B0 one way = 90\u00B0 the other way)':'')+'.','90\u00B0 clockwise: (x, y) \u2192 (y, '+M+'x). 90\u00B0 counterclockwise: (x, y) \u2192 ('+M+'y, x).','So '+(cw?'(x, y) \u2192 (y, '+M+'x)':'(x, y) \u2192 ('+M+'y, x)')+' gives <b>'+P(img)+'</b>.']),
   params:{kind:'4a',x,y,cw,img}})}return null}
function q4b(R){for(let t=0;t<300;t++){const kk=R.pick([[-2,1],[-3,1],[-1,2],[-3,2],[-4,1],[-5,2]]),kn=kk[0],kd=kk[1],k=kn/kd;const mx=kd;
  const x=R.int(-4,4)*mx,y=R.int(-4,4)*mx;if(!x||!y||Math.abs(x)===Math.abs(y)||Math.abs(x*k)>12||Math.abs(y*k)>12)continue;
  const ix=x*k,iy=y*k,a=Math.abs(k);const P=p=>'('+sgn(p[0])+', '+sgn(p[1])+')';
  const kt=kd===1?String(kn):sgn(kn)+'/'+kd;
  const pl=plane([[x,y],[ix,iy]],280,190);
  const svg=SVG(pl.g+Ln(pl.X(0),pl.Y(0),pl.X(x),pl.Y(y),'dsh')+Dot(pl.X(x),pl.Y(y))+Dot(pl.X(0),pl.Y(0))+T(pl.X(x)+(x>0?8:-8),pl.Y(y)+(y>0?-6:14),'P('+sgn(x)+', '+sgn(y)+')',x>0?'start':'end')+T(pl.X(0)+(x>0?-6:6),pl.Y(0)+(y>0?14:-8),'center O',x>0?'end':'start','sm0'),190);
  return Q(R,{ch:4,topic:'Ch 4: Dilation with a negative scale factor',svg,
   text:'Point P('+sgn(x)+', '+sgn(y)+') is dilated with center at the origin and scale factor <b>k = '+kt+'</b>. What are the coordinates of the image P\u2032?',
   correct:P([ix,iy]),
   dists:[{t:P([-ix,-iy]),why:'Ignored the negative sign of k, so the image stayed on the same side of the origin.'},{t:P([-ix,iy]),why:'Dilated by '+n1(a)+' and then reflected over only the y-axis. A negative k flips both coordinates.'},{t:P([ix,-iy]),why:'Dilated by '+n1(a)+' and then reflected over only the x-axis. A negative k flips both coordinates.'},{t:P([x/k,y/k]),why:'Divided by k instead of multiplying.'}],
   sol:steps(['A dilation centered at the origin multiplies both coordinates by k: (x, y) \u2192 (kx, ky).','Because k is negative, the image is on the opposite side of the center. It is a dilation by '+n1(a)+' followed by a 180\u00B0 rotation about the center (both signs flip).','P\u2032 = ('+kt+' \u00B7 '+sgn(x)+', '+kt+' \u00B7 '+sgn(y)+') = <b>'+P([ix,iy])+'</b>.']),
   params:{kind:'4b',x,y,k,ix,iy}})}return null}

/* ======================= Ch 5 Congruent Triangles ======================= */
function q5a(R){
 if(R.f()<0.5){for(let t=0;t<500;t++){const x=R.int(2,12),a=R.int(2,6),c=R.int(1,5);if(a===c)continue;const b=R.int(-4,10);const Lg=a*x+b,d=Lg-c*x;if(Lg<5||Math.abs(d)>14||d===0&&false)continue;
  const e=R.int(1,4),base=R.int(6,Lg*2-2);const f=base-e*x;if(Math.abs(f)>14||base<3)continue;if(Math.abs(Lg-base)<1)continue;
  const P=sc([[0,0],[base,0],[base/2,Math.sqrt(Math.max(1,Lg*Lg-base*base/4))]],46,28);
  const svg=SVG(Pg(P)+tk(P[0],P[2],1)+tk(P[2],P[1],1)+vtx(P,['B','C','A'])+lab(P,0,2,lin(a,b),15)+lab(P,2,1,lin(c,d),15)+lab(P,0,1,lin(e,f),16));
  const per=2*Lg+base,xw=0;
  return Q(R,{ch:5,topic:'Ch 5: Isosceles triangle with x',svg,
   text:'In isosceles '+TRI+'ABC, AB = AC. AB = '+L(a,b)+', AC = '+L(c,d)+', and BC = '+L(e,f)+'. Find the <b>perimeter</b> of '+TRI+'ABC.',
   correct:String(per),
   dists:[{t:String(x),why:'That is x, not the perimeter.'},{t:String(Lg+base),why:'Counted only one of the two equal sides.'},{t:String(2*Lg),why:'Forgot to add the base BC.'},{t:String(3*Lg),why:'Assumed all three sides are equal.'},{t:String(Lg),why:'That is the length of one leg.'}],
   sol:steps(['The legs are equal: '+lin(a,b)+' = '+lin(c,d)+' \u2192 '+(a-c)+I('x')+' = '+(d-b)+' \u2192 <b>x = '+x+'</b>.','AB = AC = '+Lg+' and BC = '+e+'('+x+') '+(f<0?M+' '+(-f):'+ '+f)+' = '+base+'.','Perimeter = '+Lg+' + '+Lg+' + '+base+' = <b>'+per+'</b>.']),
   params:{kind:'5a1',x,a,b,c,d,e,f,per}})}return null}
 for(let t=0;t<500;t++){const x=R.int(3,15),c=R.int(1,4),e=R.int(1,4),d=R.int(-10,30),f=R.int(-10,30),a=c+e+R.int(-0,0),bb=d+f;const b=R.int(-5,5);
  /* exterior = sum of remotes: a x + b = (c+e)x + d + f, need different coefficients -> choose a != c+e */
  const aa=c+e+R.pick([-1,1,2]);if(aa<1)continue;const rem1=c*x+d,rem2=e*x+f,ext=rem1+rem2;if(rem1<15||rem2<15||ext>165)continue;const bb2=ext-aa*x;if(Math.abs(bb2)>40)continue;
  const P=sc([[0,0],[6,0],[2.4,3.6]],46,30,230,165);const Bq=[P[0][0]-6,P[0][1]],Cq=[P[1][0],P[1][1]],Aq=P[2],Dq=[P[1][0]+60,P[1][1]];
  const svg=SVG(Pg(P)+Ln(Cq[0],Cq[1],Dq[0],Dq[1])+T(Bq[0]-4,Bq[1]+16,'B','end')+T(Aq[0],Aq[1]-8,'A')+T(Cq[0]-4,Cq[1]+16,'C','end')+T(Dq[0]+6,Dq[1]+16,'D')+T(Aq[0]+(Bq[0]<Aq[0]?-2:0),Aq[1]+26,'('+lin(c,d)+')'+DEG,'middle','sm')+T(P[0][0]+34,P[0][1]-8,'('+lin(e,f)+')'+DEG,'middle','sm')+T(Cq[0]+44,Cq[1]-22,'('+lin(aa,bb2)+')'+DEG,'middle','sm')+arc(Cq[0],Cq[1],Aq[0],Aq[1],Dq[0],Dq[1],16));
  const xw=(180-d-f-bb2)/(c+e+0)||0;
  return Q(R,{ch:5,topic:'Ch 5: Exterior Angle Theorem',svg,
   text:'In '+TRI+'ABC, side BC is extended to point D. m'+ANG+'A = ('+L(c,d)+')'+DEG+', m'+ANG+'B = ('+L(e,f)+')'+DEG+', and the exterior angle m'+ANG+'ACD = ('+L(aa,bb2)+')'+DEG+'. Find m'+ANG+'ACD.',
   correct:D(ext),
   dists:[{t:D(x),why:'That is x, not the angle.'},{t:D(180-ext),why:'That is the interior angle at C, the supplement of the exterior angle.'},{t:D(rem1),why:'That is m'+ANG+'A only.'},{t:D(aa*((180-d-f-bb2)/(c+e+aa))+bb2),why:'Used the angle sum of 180\u00B0 with all three expressions, but the exterior angle is not one of the interior angles.'}],
   sol:steps(['Exterior Angle Theorem: the exterior angle equals the sum of the two remote interior angles.','('+lin(aa,bb2)+') = ('+lin(c,d)+') + ('+lin(e,f)+') \u2192 <b>x = '+x+'</b>.','m'+ANG+'ACD = '+aa+'('+x+') '+(bb2<0?M+' '+(-bb2):'+ '+bb2)+' = <b>'+ext+DEG+'</b>.']),
   params:{kind:'5a2',x,ext,aa,bb2,c,d,e,f}})}return null}
function q5b(R){const cases=['SSS','SAS','ASA','AAS','HL','SSA'];const cs=R.pick(cases);
  const T1=cs==='HL'?[[20,125],[110,125],[110,40]]:[[18,128],[122,122],[50,40]],T2=cs==='HL'?[[160,125],[250,125],[250,45]]:[[160,126],[262,130],[200,38]];
  const marks={SSS:{s:{'01':1,'12':2,'20':3},a:{}},SAS:{s:{'01':1,'20':2},a:{0:1}},ASA:{s:{'01':1},a:{0:1,1:2}},AAS:{s:{'12':1},a:{0:1,1:2}},HL:{s:{'01':1,'20':2},a:{},r:1},SSA:{s:{'01':1,'12':2},a:{0:1}}}[cs];
  const draw=(P,names)=>{let g=Pg(P);const idx={'01':[0,1],'12':[1,2],'20':[2,0]};for(const k in marks.s)g+=tk(P[idx[k][0]],P[idx[k][1]],marks.s[k]);
    for(const v in marks.a){const i=+v,j=(i+1)%3,k=(i+2)%3;g+=arcs(P[i][0],P[i][1],P[j][0],P[j][1],P[k][0],P[k][1],15,marks.a[v])}
    if(marks.r)g+=rtm(P[1],P[0],P[2],9);return g+vtx(P,names)};
  const svg=SVG(draw(T1,['A','B','C'])+draw(T2,['D','E','F']),160);
  const full={SSS:'SSS Congruence Theorem',SAS:'SAS Congruence Theorem',ASA:'ASA Congruence Theorem',AAS:'AAS Congruence Theorem',HL:'HL Congruence Theorem',SSA:'Cannot be proven congruent (SSA is not enough)'};
  const whyWrong={SSS:'All three pairs of sides are not marked.',SAS:'The marked angle is not between the two marked sides.',ASA:'The marked side is not between the two marked angles.',AAS:'The marked parts are not two angles and a non-included side.',HL:'HL needs a right angle, a hypotenuse, and a leg.',SSA:'The marked parts do prove congruence, so \u201Ccannot be proven\u201D is wrong.'};
  const pool=cases.filter(c=>c!==cs);const dists=R.shuffle(pool).slice(0,3).map(c=>({t:full[c],why:(c==='SSA'?'':'That is not what is marked. ')+whyWrong[c]}));
  const reason={SSS:'All three pairs of corresponding sides are marked congruent.',SAS:'Two pairs of sides and the angle <b>between</b> them are marked.',ASA:'Two pairs of angles and the side <b>between</b> them are marked.',AAS:'Two pairs of angles and a side that is <b>not between</b> them are marked.',HL:'Both triangles are right triangles, with congruent hypotenuses and one pair of congruent legs.',SSA:'Two pairs of sides and an angle that is <b>not between</b> them are marked. SSA does not prove congruence (it is the ambiguous case).'};
  return Q(R,{ch:5,topic:'Ch 5: Congruence theorems',svg,
   text:'Using only the marked parts (matching tick marks and arcs are congruent), which statement is true about '+TRI+'ABC and '+TRI+'DEF?',
   correct:full[cs],dists,
   sol:steps([reason[cs],'So the answer is <b>'+full[cs]+'</b>.']),params:{kind:'5b',cs}})}

/* ======================= Ch 6 Relationships in Triangles ======================= */
function q6a(R){for(let t=0;t<500;t++){const x=R.int(2,10),a=R.int(1,5),c=R.int(2,9),b=R.int(-4,8);const DE=a*x+b,BC=2*DE,d=BC-c*x;if(DE<3||Math.abs(d)>20||c===2*a)continue;
  const P=sc([[0,0],[8,0],[3,5]],44,26);const Dm=[(P[0][0]+P[2][0])/2,(P[0][1]+P[2][1])/2],Em=[(P[1][0]+P[2][0])/2,(P[1][1]+P[2][1])/2];
  const svg=SVG(Pg(P)+Ln(Dm[0],Dm[1],Em[0],Em[1],'dsh')+Dot(Dm[0],Dm[1])+Dot(Em[0],Em[1])+vtx(P,['B','C','A'])+T(Dm[0]-8,Dm[1],'D','end')+T(Em[0]+8,Em[1],'E','start')+T((Dm[0]+Em[0])/2,Dm[1]-6,lin(a,b))+lab(P,0,1,lin(c,d),16)+tk(P[0],Dm,1)+tk(Dm,P[2],1)+tk(P[1],Em,2)+tk(Em,P[2],2),170);
  const xw=(d-b*2)/(2*a-c)||0;
  return Q(R,{ch:6,topic:'Ch 6: Midsegment of a triangle',svg,
   text:'In '+TRI+'ABC, D is the midpoint of '+I('AB')+' and E is the midpoint of '+I('AC')+'. DE = '+L(a,b)+' and BC = '+L(c,d)+'. Find the length of '+I('BC')+'.',
   correct:String(BC),
   dists:[{t:String(DE),why:'That is DE, not BC.'},{t:String(x),why:'That is x, not the length BC.'},{t:n1(DE/2),why:'Halved DE; the midsegment is half of BC, so BC is double DE.'},{t:String(BC+DE),why:'Added DE to BC.'}].filter(Boolean),
   sol:steps(['Midsegment Theorem: DE = \u00BD\u00B7BC, so BC = 2\u00B7DE.','2('+lin(a,b)+') = '+lin(c,d)+' \u2192 '+lin(2*a,2*b)+' = '+lin(c,d)+' \u2192 <b>x = '+x+'</b>.','BC = '+c+'('+x+') '+(d<0?M+' '+(-d):'+ '+d)+' = <b>'+BC+'</b> (and DE = '+DE+').']),
   params:{kind:'6a',x,a,b,c,d,DE,BC}})}return null}
function triPts(a,b,c){const Ax=(a*a+c*c-b*b)/(2*a),Ay=Math.sqrt(Math.max(0.01,c*c-Ax*Ax));return [[Ax,Ay],[0,0],[a,0]]} /* A,B,C with a=BC,b=CA,c=AB */
function q6b(R){
 if(R.f()<0.6){for(let t=0;t<500;t++){const a=R.int(7,22),b=R.int(7,22),c=R.int(7,22);if(a===b||b===c||a===c||a+b<=c+1||a+c<=b+1||b+c<=a+1)continue;
  const Pn=triPts(a,b,c),P=sc(Pn,44,28);
  const svg=SVG(Pg(P)+vtx(P,['A','B','C'])+lab(P,1,2,String(a),15)+lab(P,2,0,String(b),15)+lab(P,0,1,String(c),15),170);
  const ang={A:a,B:b,C:c};const order=Object.keys(ang).sort((p,q)=>ang[p]-ang[q]);const fo=o=>o.map(k=>ANG+k).join(', ');
  const perms=[['A','B','C'],['A','C','B'],['B','A','C'],['B','C','A'],['C','A','B'],['C','B','A']];const key=o=>o.join('');
  const rev=order.slice().reverse();const bySide=Object.keys(ang).sort((p,q)=>{const sd={A:'BC',B:'CA',C:'AB'};return 0});
  /* adjacent-side mistake: label each side by the vertex at its first letter (AB->A, BC->B, CA->C) */
  const sideName={c:'A',a:'B',b:'C'};const wrong=[[c,'A'],[a,'B'],[b,'C']].sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
  const others=perms.filter(p=>key(p)!==key(order)&&key(p)!==key(rev)&&key(p)!==key(wrong));
  const dists=[{t:fo(rev),why:'Reversed. The largest angle is opposite the <b>longest</b> side, and the smallest is opposite the shortest.'},{t:fo(wrong),why:'Matched each side to the angle at its first letter instead of the <b>opposite</b> angle.'}];
  R.shuffle(others).slice(0,2).forEach(o=>dists.push({t:fo(o),why:'The order does not match the opposite side lengths.'}));
  return Q(R,{ch:6,topic:'Ch 6: Angle and side order in a triangle',svg,
   text:'In '+TRI+'ABC, BC = '+a+', CA = '+b+', and AB = '+c+'. Which list puts the angles in order from <b>smallest to largest</b>?',
   correct:fo(order),dists,
   sol:steps(['The larger angle is opposite the longer side.','Side opposite each angle: '+ANG+'A is opposite BC = '+a+', '+ANG+'B is opposite CA = '+b+', '+ANG+'C is opposite AB = '+c+'.','Smallest to largest: <b>'+fo(order)+'</b>.']),
   params:{kind:'6b1',a,b,c,order:order.join('')}})}return null}
 for(let t=0;t<300;t++){const p=R.int(4,15),q=R.int(p+1,24);const lo=q-p,hi=p+q;
  const P=sc([[0,0],[q,0],[q*0.3,p*0.8]],46,28);
  const svg=SVG(Pg(P)+lab(P,0,1,String(q),15)+lab(P,2,0,String(p),15)+lab(P,1,2,'x',15),160);
  const rg=(a,b,sl)=>a+' '+(sl?'\u2264':'<')+' x '+(sl?'\u2264':'<')+' '+b;
  return Q(R,{ch:6,topic:'Ch 6: Triangle Inequality',svg,
   text:'Two sides of a triangle measure '+p+' and '+q+'. Which inequality describes all possible lengths '+I('x')+' of the third side?',
   correct:rg(lo,hi),
   dists:[{t:rg(lo,hi,true),why:'The endpoints can\u2019t be included: the sides would lie flat and form no triangle.'},{t:rg(p,q),why:'The third side is not limited to the values between the two given sides.'},{t:'0 < x < '+hi,why:'The lower bound is the difference of the sides, not 0.'},{t:rg(hi,hi+q),why:'Wrong bounds.'}],
   sol:steps(['Triangle Inequality: each side is less than the sum of the other two, and greater than their difference.','Difference: '+q+' '+M+' '+p+' = '+lo+'. Sum: '+q+' + '+p+' = '+hi+'.','<b>'+rg(lo,hi)+'</b>.']),
   params:{kind:'6b2',p,q,lo,hi}})}return null}

/* ======================= Ch 7 Quadrilaterals ======================= */
function q7a(R){
 if(R.f()<0.55){for(let t=0;t<800;t++){const n=R.pick([5,5,6,6,7]),S=(n-2)*180;const x=R.int(8,30);
  const vals=[];let rem=S;for(let i=0;i<n-1;i++){const lo=Math.max(70,rem-(n-1-i)*170),hi=Math.min(170,rem-(n-1-i-0)*70);if(lo>hi)break;const v=R.int(lo,hi);vals.push(v);rem-=v}
  if(vals.length!==n-1||rem<70||rem>170)continue;vals.push(rem);
  const cs=vals.map(v=>R.pick([0,1,1,2,3]));if(cs.every(k=>k===0))continue;const sumC=cs.reduce((s,k)=>s+k,0);if(sumC===0)continue;
  /* choose x from constraints: v_i = c_i x + d_i ; any x works for d_i */ 
  const ds=vals.map((v,i)=>v-cs[i]*x);if(ds.some(d=>Math.abs(d)>150))continue;
  const sh=R.shuffle(vals.map((v,i)=>({v,c:cs[i],d:ds[i]})));
  const expr=o=>o.c===0?String(o.d):lin(o.c,o.d);
  const big=Math.max(...vals),small=Math.min(...vals);if(vals.filter(v=>v===big).length>1)continue;
  const sumD=ds.reduce((s,d)=>s+d,0);const x360=(360-sumD)/sumC;
  const P=sc(Array.from({length:n},(_,i)=>[Math.cos(2*Math.PI*i/n+0.3),Math.sin(2*Math.PI*i/n+0.3)]),70,22);
  const names='ABCDEFGH';let g=Pg(P)+vtx(P,names.slice(0,n).split(''));
  const c0=cen(P);P.forEach((p,i)=>{const dx=c0[0]-p[0],dy=c0[1]-p[1],Ls=Math.hypot(dx,dy);g+=T((p[0]+dx/Ls*(n>6?22:26)).toFixed(1),(p[1]+dy/Ls*(n>6?22:26)+4).toFixed(1),'('+expr(sh[i])+')','middle','sm')});
  const svg=SVG(g,190);
  const wrong1=Math.max(...sh.map(o=>o.c*x360+o.d)),wrongN=Math.max(...sh.map(o=>o.c*((S+0-sumD+180)/sumC)+o.d));
  return Q(R,{ch:7,topic:'Ch 7: Interior angles of a polygon',svg,
   text:'The interior angles of a convex '+['','','','','quadrilateral','pentagon','hexagon','heptagon','octagon'][n]+' measure '+sh.map(o=>'('+expr(o)+')'+DEG).join(', ')+'. Find the measure of the <b>largest</b> angle.',
   correct:D(big),
   dists:[{t:D(x),why:'That is x, not an angle.'},{t:D(small),why:'That is the smallest angle, not the largest.'},{t:D(wrong1),why:'Used a sum of 360\u00B0, which is only for exterior angles (or quadrilaterals).'},{t:D(Math.max(...sh.map(o=>o.c*((S-sumD+180)/sumC)+o.d))),why:'Used (n '+M+' 1)\u00B7180\u00B0 instead of (n '+M+' 2)\u00B7180\u00B0.'}],
   sol:steps(['Interior angle sum of an '+n+'-gon = ('+n+' '+M+' 2)\u00B7180\u00B0 = '+S+'\u00B0.','Set the sum of the expressions equal to '+S+': '+sumC+I('x')+' '+(sumD<0?M+' '+(-sumD):'+ '+sumD)+' = '+S+' \u2192 <b>x = '+x+'</b>.','The angles are '+sh.map(o=>o.c*x+o.d).join(', ')+'. The largest is <b>'+big+DEG+'</b>.']),
   params:{kind:'7a1',n,S,x,big,sh:sh.map(o=>[o.c,o.d])}})}return null}
 for(let t=0;t<200;t++){const s=R.pick([4,6,8,10,12]);const area=1.5*s*s;const k=area;
  const P=[0,1,2,3,4,5].map(i=>[Math.cos(i*Math.PI/3),Math.sin(i*Math.PI/3)]);const S=sc(P,70,22);const c0=cen(S);
  let g=Pg(S);S.forEach(p=>g+=Ln(c0[0],c0[1],p[0],p[1],'dsh'));g+=Dot(c0[0].toFixed(1),c0[1].toFixed(1))+lab(S,0,1,'s = '+s,14,c0);
  const svg=SVG(g,175);
  const one=s*s/4,twoA=3*s*s,dbl=3*s*s;
  return Q(R,{ch:7,topic:'Ch 7: Area of a regular hexagon',svg,
   text:'Find the area of a regular hexagon with side length '+s+'. Give the exact answer.',
   correct:k+SQ+'3',
   dists:[{t:one+SQ+'3',why:'That is the area of just one of the six equilateral triangles; forgot to multiply by 6.'},{t:(2*k)+SQ+'3',why:'Forgot the \u00BD in the triangle area formula (used base \u00D7 height).'},{t:String(3*s*s),why:'Used height = '+s+' for each triangle instead of the \u221A3/2 height.'},{t:(k/3)+SQ+'3',why:'Used only two of the six triangles\u2019 worth.'}],
   sol:steps(['A regular hexagon splits into 6 equilateral triangles with side '+s+'.','Height of one triangle = ('+s+SQ+'3)/2, so its area = \u00BD \u00B7 '+s+' \u00B7 ('+s+SQ+'3)/2 = '+one+SQ+'3.','Hexagon = 6 \u00D7 '+one+SQ+'3 = <b>'+k+SQ+'3</b>.']),
   params:{kind:'7a2',s,k}})}return null}
function q7b(R){
 if(R.f()<0.5){for(let t=0;t<500;t++){const x=R.int(2,10),a=R.int(2,6),c=R.int(1,6);if(a===c)continue;const b=R.int(-3,9);const AE=a*x+b,d=AE-c*x;if(AE<4||Math.abs(d)>20)continue;const AC=2*AE;
  const P=sc([[0,0],[7,0],[9,4],[2,4]],46,26);const E=[(P[0][0]+P[2][0])/2,(P[0][1]+P[2][1])/2];
  const svg=SVG(Pg(P)+Ln(P[0][0],P[0][1],P[2][0],P[2][1],'dsh')+Ln(P[1][0],P[1][1],P[3][0],P[3][1],'dsh')+Dot(E[0],E[1])+T(P[0][0]-8,P[0][1]+14,'A','end')+T(P[1][0]+8,P[1][1]+14,'B','start')+T(P[2][0]+8,P[2][1]-6,'C','start')+T(P[3][0]-8,P[3][1]-6,'D','end')+T(E[0]+4,E[1]+16,'E')+T((P[0][0]+E[0])/2-4,(P[0][1]+E[1])/2-8,lin(a,b),'end','sm')+T((E[0]+P[2][0])/2+4,(E[1]+P[2][1])/2-8,lin(c,d),'start','sm'),165);
  return Q(R,{ch:7,topic:'Ch 7: Diagonals of a parallelogram',svg,
   text:'ABCD is a parallelogram whose diagonals intersect at E. AE = '+L(a,b)+' and EC = '+L(c,d)+'. Find the length of diagonal '+I('AC')+'.',
   correct:String(AC),
   dists:[{t:String(AE),why:'That is AE, only half of the diagonal.'},{t:String(x),why:'That is x, not the length AC.'},{t:String(AE+x),why:'Wrong sum.'},{t:String(AC*2),why:'Doubled the diagonal twice.'}],
   sol:steps(['The diagonals of a parallelogram bisect each other, so AE = EC: '+lin(a,b)+' = '+lin(c,d)+' \u2192 <b>x = '+x+'</b>.','AE = EC = '+AE+'. AC = AE + EC = <b>'+AC+'</b>.']),
   params:{kind:'7b1',x,a,b,c,d,AE,AC}})}return null}
 for(let t=0;t<500;t++){const x=R.int(4,20),a=R.int(1,5),c=R.int(1,5),b=R.int(-10,30);const vA=a*x+b;if(vA<40||vA>140||vA===90)continue;const vB=180-vA,d=vB-c*x;if(Math.abs(d)>40)continue;
  const P=sc([[0,0],[6,0],[8,3],[2,3]],50,28);
  const svg=SVG(Pg(P)+T(P[0][0]-8,P[0][1]+14,'D','end')+T(P[1][0]+8,P[1][1]+14,'C','start')+T(P[2][0]+8,P[2][1]-6,'B','start')+T(P[3][0]-8,P[3][1]-6,'A','end')+T(P[3][0]+28,P[3][1]+18,'('+lin(a,b)+')'+DEG,'middle','sm')+T(P[2][0]-30,P[2][1]+18,'('+lin(c,d)+')'+DEG,'middle','sm'),165);
  const xw=a!==c?(d-b)/(a-c):null;
  return Q(R,{ch:7,topic:'Ch 7: Angles of a parallelogram',svg,
   text:'In parallelogram ABCD, m'+ANG+'A = ('+L(a,b)+')'+DEG+' and m'+ANG+'B = ('+L(c,d)+')'+DEG+'. Find m'+ANG+'<b>C</b>.',
   correct:D(vA),
   dists:[{t:D(vB),why:'That is m'+ANG+'B. Angle C is opposite A, so it equals A (not B).'},{t:D(x),why:'That is x, not an angle.'},{t:xw===null?null:D(a*xw+b),why:'Set consecutive angles equal; they are supplementary.'},{t:D(90),why:'Assumed the parallelogram is a rectangle.'}],
   sol:steps(['Consecutive angles of a parallelogram are supplementary: ('+lin(a,b)+') + ('+lin(c,d)+') = 180 \u2192 <b>x = '+x+'</b>.','m'+ANG+'A = '+vA+DEG+' and m'+ANG+'B = '+vB+DEG+'.','Opposite angles are congruent, so m'+ANG+'C = m'+ANG+'A = <b>'+vA+DEG+'</b>.']),
   params:{kind:'7b2',x,vA,vB,a,b,c,d}})}return null}

/* ======================= Ch 8 Similarity ======================= */
function q8a(R){
 if(R.f()<0.5){for(let t=0;t<800;t++){const kk=R.pick([[3,2],[2,1],[5,2],[3,1],[4,3],[5,3],[1,2],[2,3]]),p=kk[0],q=kk[1];const x=R.int(2,9),c1=R.int(1,5),c0=R.int(-4,9),e1=R.int(1,6);
  const BCv=c1*x+c0;if(BCv<3)continue;const e0n=p*BCv-q*e1*x;if(e0n%q!==0)continue;const e0=e0n/q,EFv=e1*x+e0;if(EFv<3||Math.abs(e0)>25||e1*q===p*c1)continue;
  const ab=q*R.int(2,4);const de=ab*p/q;if(!Number.isInteger(de))continue;
  const P1=sc([[0,0],[5,0],[1.8,3.6]],10,22,130,150),P2=sc([[0,0],[5*p/q,0],[1.8*p/q,3.6*p/q]],10,22,150,150).map(v=>[v[0]+125,v[1]]);
  const s1=0.8,pa=[[25,130],[95,130],[48,50]],pb=[[130,140],[130+70*p/q*0.9,140],[130+70*p/q*0.9*0.4,140-80*p/q*0.9]];
  const pbS=[[135,142],[135+70*Math.min(1.7,p/q),142],[135+70*Math.min(1.7,p/q)*0.37,142-84*Math.min(1.7,p/q)]];
  const svg=SVG(Pg(pa)+Pg(pbS)+vtx(pa,['B','C','A'])+vtx(pbS,['E','F','D'])+lab(pa,0,2,String(ab),14)+lab(pbS,0,2,String(de),14)+lab(pa,0,1,lin(c1,c0),15)+lab(pbS,0,1,lin(e1,e0),15),175);
  const xi=(q*e0-p*c0)/(p*c1-q*e1);const inv=(p*(e1*x+e0)); 
  /* inverted ratio: p*(e1 x + e0) = q*(c1 x + c0) */
  const xw=(q*c0-p*e0)/(p*e1-q*c1);const EFw=e1*xw+e0;
  return Q(R,{ch:8,topic:'Ch 8: Similar triangles',svg,
   text:TRI+'ABC ~ '+TRI+'DEF. AB = '+ab+', DE = '+de+', BC = '+L(c1,c0)+', and EF = '+L(e1,e0)+'. Find the length of '+I('EF')+'.',
   correct:String(EFv),
   dists:[{t:String(BCv),why:'That is BC, not EF.'},{t:String(x),why:'That is x, not the length EF.'},{t:n1(EFw),why:'Flipped the scale factor: DE/AB must match EF/BC.'},{t:n1(BCv*q/p),why:'Divided by the scale factor instead of multiplying.'}],
   sol:steps(['Corresponding sides are proportional: DE/AB = EF/BC, so '+de+'/'+ab+' = ('+lin(e1,e0)+')/('+lin(c1,c0)+'), and the scale factor is '+p+'/'+q+'.','Cross-multiply: '+q+'('+lin(e1,e0)+') = '+p+'('+lin(c1,c0)+') \u2192 <b>x = '+x+'</b>.','EF = '+e1+'('+x+') '+(e0<0?M+' '+(-e0):'+ '+e0)+' = <b>'+EFv+'</b> (check: BC = '+BCv+' and '+BCv+' \u00D7 '+p+'/'+q+' = '+EFv+').']),
   params:{kind:'8a1',x,p,q,c1,c0,e1,e0,EFv}})}return null}
 for(let t=0;t<800;t++){const s=R.int(1,3),tt=R.int(s+1,4),m=R.int(1,4);const x=m*s*s,y=m*tt*tt,h=m*s*tt,d=y-x,AB=x+y;if(x<2||d<3||AB>45)continue;
  const P=sc([[0,0],[AB,0],[x,h]],46,28);const Dd=[P[2][0],P[0][1]];
  const svg=SVG(Pg(P)+Ln(P[2][0],P[2][1],Dd[0],Dd[1],'dsh')+rtm(Dd,P[0],P[2],8)+rtm(P[2],P[0],P[1])+T(P[2][0],P[2][1]-8,'C')+T(P[0][0]-8,P[0][1]+14,'A','end')+T(P[1][0]+8,P[1][1]+14,'B','start')+T(Dd[0],Dd[1]+16,'D')+T((P[0][0]+Dd[0])/2,P[0][1]+16,'x')+T((Dd[0]+P[1][0])/2,P[0][1]+16,'x + '+d)+T(Dd[0]+13,(P[2][1]+Dd[1])/2+4,String(h),'start'),170);
  return Q(R,{ch:8,topic:'Ch 8: Similar right triangles (altitude)',svg,
   text:'In right '+TRI+'ABC the right angle is at C, and '+I('CD')+' is the altitude to the hypotenuse. AD = '+I('x')+', DB = '+I('x')+' + '+d+', and CD = '+h+'. Find the length of the hypotenuse '+I('AB')+'.',
   correct:String(AB),
   dists:[{t:String(y),why:'That is DB only.'},{t:String(x),why:'That is AD only.'},{t:String(2*y),why:'Counted DB twice instead of AD + DB.'},{t:String(h+y),why:'Added the wrong lengths.'}],
   sol:steps(['Altitude rule: CD\u00B2 = AD \u00B7 DB, so '+h+'\u00B2 = '+I('x')+'('+I('x')+' + '+d+') \u2192 '+I('x')+'\u00B2 + '+d+I('x')+' '+M+' '+h*h+' = 0 \u2192 ('+I('x')+' '+M+' '+x+')('+I('x')+' + '+y+') = 0.','A length can\u2019t be negative, so reject '+I('x')+' = '+M+y+'. <b>x = '+x+'</b>.','DB = '+x+' + '+d+' = '+y+', so AB = '+x+' + '+y+' = <b>'+AB+'</b>.']),
   params:{kind:'8a2',x,d,h,AB}})}return null}
function q8b(R){for(let t=0;t<500;t++){const pq=R.pick([[2,3],[3,4],[3,5],[2,5],[4,5],[3,2],[5,3],[5,2],[4,3]]),p=pq[0],q=pq[1],m=R.int(2,4),n=R.int(2,4);
  const AB=p*m,AC=q*m,BD=p*n,DC=q*n,BC=BD+DC;if(AB+AC<=BC+1||AB+BC<=AC+1||AC+BC<=AB+1)continue;
  const P=sc(triPts(BC,AC,AB),46,28);/* A,B,C */const A=P[0],B=P[1],C=P[2];const Dd=[B[0]+(C[0]-B[0])*BD/BC,B[1]+(C[1]-B[1])*BD/BC];
  const svg=SVG(Pg(P)+Ln(A[0],A[1],Dd[0],Dd[1],'dsh')+Dot(Dd[0].toFixed(1),Dd[1].toFixed(1))+T(A[0],A[1]-8,'A')+T(B[0]-8,B[1]+14,'B','end')+T(C[0]+8,C[1]+14,'C','start')+T(Dd[0],Dd[1]+16,'D')+lab(P,0,1,String(AB),15)+lab(P,2,0,String(AC),15)+T((B[0]+Dd[0])/2,B[1]+32,'BD = ?','middle','sm')+T((Dd[0]+C[0])/2,C[1]+32,'DC','middle','sm')+arc(A[0],A[1],B[0],B[1],Dd[0],Dd[1],18)+arc(A[0],A[1],Dd[0],Dd[1],C[0],C[1],22),180);
  return Q(R,{ch:8,topic:'Ch 8: Angle Bisector Theorem',svg,
   text:'In '+TRI+'ABC, '+I('AD')+' bisects '+ANG+'A, with D on '+I('BC')+'. AB = '+AB+', AC = '+AC+', and BC = '+BC+'. Find the length of '+I('BD')+'.',
   correct:String(BD),
   dists:[{t:String(DC),why:'Paired the sides the wrong way (BD/DC = AC/AB). That gives DC, not BD.'},{t:n1(BC/2),why:'Assumed D is the midpoint of BC.'},{t:String(AB),why:'That is AB, not BD.'},{t:n1(BC*AC/(AB+AC)+0.0001),why:'Used the wrong ratio.'}],
   sol:steps(['Angle Bisector Theorem: BD/DC = AB/AC (the segment next to B pairs with the side AB).','Let BD = '+I('y')+'. Then DC = '+BC+' '+M+' '+I('y')+' and '+I('y')+'/('+BC+' '+M+' '+I('y')+') = '+AB+'/'+AC+'.','Cross-multiply: '+AC+I('y')+' = '+AB+'('+BC+' '+M+' '+I('y')+') \u2192 '+(AB+AC)+I('y')+' = '+AB*BC+' \u2192 <b>BD = '+BD+'</b> (and DC = '+DC+').']),
   params:{kind:'8b',AB,AC,BC,BD,DC}})}return null}

/* ======================= Ch 9 Right Triangles & Trigonometry ======================= */
function q9a(R){
 if(R.f()<0.72){for(let t=0;t<2000;t++){const A=R.int(24,62),b=R.int(14,32),ambiguous=R.f()<0.7;let a;
  if(ambiguous){const lo=b*sin(A),hi=b;a=R.int(Math.floor(lo)+1,hi-1);if(a<=lo+0.6||a>=hi-0.6)continue}else{a=R.int(b+2,b+10)}
  const sB=b*sin(A)/a;if(sB>=0.995)continue;const B1=dg(Math.asin(sB)),B2=180-B1;if(Math.abs(B1-90)<9)continue;
  const B1r=r1(B1),B2r=r1(B2);const cosTrap=dg(Math.acos(sB));
  const only1='B \u2248 '+n1(B1)+DEG+' only',only2='B \u2248 '+n1(B2)+DEG+' only',both='B \u2248 '+n1(B1)+DEG+' or B \u2248 '+n1(B2)+DEG,trap='B \u2248 '+n1(cosTrap)+DEG+' only';
  const c1=b*cos(A)+Math.sqrt(a*a-b*b*sin(A)*sin(A));
  const P=sc([[0,0],[b,0],[c1*cos(A),c1*sin(A)]],44,26);const Aq=P[0],Cq=P[1],Bq=P[2];
  const svg=SVG(Pg(P)+T(Aq[0]-8,Aq[1]+14,'A','end')+T(Cq[0]+8,Cq[1]+14,'C','start')+T(Bq[0],Bq[1]-8,'B')+lab(P,0,1,'b = '+b,15)+lab(P,1,2,'a = '+a,15)+arc(Aq[0],Aq[1],Cq[0],Cq[1],Bq[0],Bq[1],24)+alab(Aq[0],Aq[1],Cq[0],Cq[1],Bq[0],Bq[1],A+DEG,40),165);
  const correct=ambiguous?both:only1;
  const dists=ambiguous?[{t:only1,why:'Found only the acute angle. Because a < b, the obtuse angle 180\u00B0 '+M+' B also works (Triangle 2).'},{t:only2,why:'Found only the obtuse angle.'},{t:trap,why:'Used cosine instead of sine in the Law of Sines.'}]:[{t:both,why:'Here a > b, so the obtuse value 180\u00B0 '+M+' B would make the angle sum exceed 180\u00B0. Only one triangle exists.'},{t:only2,why:'The obtuse angle can\u2019t work because A + B would exceed 180\u00B0.'},{t:trap,why:'Used cosine instead of sine in the Law of Sines.'}];
  return Q(R,{ch:9,topic:'Ch 9: Law of Sines, SSA ambiguous case',svg,
   text:'In '+TRI+'ABC, m'+ANG+'A = '+A+DEG+', a = '+a+', and b = '+b+'. Which choice lists <b>all</b> possible measures of '+ANG+'B? (Round to the nearest tenth.)',
   correct,dists,
   sol:steps(['Law of Sines: sin B / '+b+' = sin '+A+DEG+' / '+a+' \u2192 sin B = '+b+' \u00B7 sin '+A+DEG+' \u00F7 '+a+' = '+sB.toFixed(4)+'.','B = sin\u207B\u00B9('+sB.toFixed(4)+') \u2248 <b>'+n1(B1)+DEG+'</b>. The other angle with the same sine is 180\u00B0 '+M+' '+n1(B1)+DEG+' = '+n1(B2)+DEG+'.',ambiguous?'Check: '+A+DEG+' + '+n1(B2)+DEG+' = '+n1(A+B2)+DEG+' &lt; 180\u00B0, so the obtuse angle fits. This is the SSA ambiguous case (a &lt; b): <b>two triangles</b>, so B \u2248 '+n1(B1)+DEG+' or '+n1(B2)+DEG+'.':'Check: '+A+DEG+' + '+n1(B2)+DEG+' = '+n1(A+B2)+DEG+' &gt; 180\u00B0, so the obtuse angle does not fit. Since a &gt; b there is <b>one triangle</b>: B \u2248 '+n1(B1)+DEG+'.']),
   params:{kind:'9a1',A,a,b,ambiguous,B1,B2}})}return null}
 for(let t=0;t<500;t++){const x=R.int(3,14),a=R.int(1,5),c=R.int(1,5),b=R.int(-3,20);const v1=a*x+b;if(v1<10||v1>80||a===c)continue;const d=90-v1-c*x;if(Math.abs(d)>40)continue;const v2=c*x+d;if(v2<5||v2>85)continue;
  const P=sc([[0,0],[6,0],[0,3.6]],50,30);
  const svg=SVG(Pg(P)+rtm(P[0],P[1],P[2])+T(P[0][0]-8,P[0][1]+14,'C','end')+T(P[1][0]+8,P[1][1]+14,'A','start')+T(P[2][0],P[2][1]-8,'B')+alab(P[1][0],P[1][1],P[0][0],P[0][1],P[2][0],P[2][1],'A',34)+alab(P[2][0],P[2][1],P[0][0],P[0][1],P[1][0],P[1][1],'B',26),165);
  const xe=(d-b)/(a-c),xs=(180-b-d)/(a+c);
  return Q(R,{ch:9,topic:'Ch 9: sin and cos of complementary angles',svg,
   text:'In right '+TRI+'ABC with the right angle at C, sin('+L(a,b)+')'+DEG+' = cos('+L(c,d)+')'+DEG+', where '+ANG+'A = ('+L(a,b)+')'+DEG+' and '+ANG+'B = ('+L(c,d)+')'+DEG+'. Find '+I('x')+'.',
   correct:String(x),
   dists:[{t:n1(xe),why:'Set the angles equal. For sin A = cos B the angles are complementary, not equal.'},{t:n1(xs),why:'Used a sum of 180\u00B0; the two acute angles of a right triangle add to 90\u00B0.'},{t:String(v1),why:'That is m'+ANG+'A, not x.'},{t:String(v2),why:'That is m'+ANG+'B, not x.'}],
   sol:steps(['sin A = cos B exactly when A and B are complementary (A + B = 90\u00B0). That also matches the two acute angles of a right triangle.','('+lin(a,b)+') + ('+lin(c,d)+') = 90 \u2192 '+(a+c)+I('x')+' '+((b+d)<0?M+' '+(-(b+d)):'+ '+(b+d))+' = 90 \u2192 <b>x = '+x+'</b>.','Check: A = '+v1+DEG+', B = '+v2+DEG+', and '+v1+' + '+v2+' = 90.']),
   params:{kind:'9a2',a,b,c,d,x}})}return null}
function q9b(R){for(let t=0;t<2000;t++){const a=R.int(8,24),b=R.int(8,24),c=R.int(8,24);const s=[a,b,c].slice().sort((p,q)=>p-q);if(s[0]===s[1]||s[1]===s[2]||s[0]+s[1]<=s[2]+2)continue;
  /* a=BC, b=CA, c=AB; name the sides by their opposite vertices */
  const sides=[['A',a],['B',b],['C',c]].sort((p,q)=>p[1]-q[1]);const small=sides[0],mid=sides[1],big=sides[2];
  const ang=(o,p,q)=>dg(Math.acos((p*p+q*q-o*o)/(2*p*q)));  // angle opposite o
  const AL=ang(big[1],small[1],mid[1]),AM=ang(mid[1],small[1],big[1]),AS=ang(small[1],mid[1],big[1]);
  const cosv=(small[1]*small[1]+mid[1]*mid[1]-big[1]*big[1])/(2*small[1]*mid[1]);const sinTrap=Math.abs(dg(Math.asin(cosv)));
  if(Math.abs(AL-90)<4)continue;
  const Pn=triPts(a,b,c),P=sc(Pn,44,28);
  const svg=SVG(Pg(P)+vtx(P,['A','B','C'])+lab(P,1,2,String(a),15)+lab(P,2,0,String(b),15)+lab(P,0,1,String(c),15),170);
  const nm=ANG+big[0];
  return Q(R,{ch:9,topic:'Ch 9: Law of Cosines, largest angle',svg,
   text:'In '+TRI+'ABC, a = '+a+', b = '+b+', and c = '+c+' (side a is opposite '+ANG+'A, and so on). Find the measure of the <b>largest angle</b> to the nearest tenth.',
   correct:D(AL),
   dists:[{t:D(AM),why:'That is the angle opposite the middle side, not the longest side.'},{t:D(AS),why:'That is the smallest angle (opposite the shortest side).'},{t:D(sinTrap),why:'Used sin instead of cos in the Law of Cosines (or took the acute value from a sine).'},{t:D(180-AL),why:'That is the supplement of the largest angle. For an obtuse angle the Law of Sines only gives this acute value.'}],
   sol:steps(['The largest angle is opposite the longest side. The longest side is '+big[1]+', so find '+nm+'.','Law of Cosines: cos '+big[0]+' = ('+small[1]+'\u00B2 + '+mid[1]+'\u00B2 '+M+' '+big[1]+'\u00B2) \u00F7 (2 \u00B7 '+small[1]+' \u00B7 '+mid[1]+') = '+cosv.toFixed(4)+'.','m'+nm+' = cos\u207B\u00B9('+cosv.toFixed(4)+') \u2248 <b>'+n1(AL)+DEG+'</b>. '+(AL>90?'(This angle is obtuse; the Law of Sines would give only the acute value '+n1(180-AL)+DEG+'.)':'')]),
   params:{kind:'9b',a,b,c,AL}})}return null}

const GENS=[q1a,q1b,q2a,q2b,q3a,q3b,q4a,q4b,q5a,q5b,q6a,q6b,q7a,q7b,q8a,q8b,q9a,q9b];
/* chapters 1-9 have 2 each (18); chapter 10 adds 2 more, below */

/* ======================= Ch 10 Circles ======================= */
function q10a(R){for(let t=0;t<500;t++){const x=R.int(4,20),a=R.int(1,4),c=R.int(1,6),b=R.int(-8,12);const ang=a*x+b;if(ang<18||ang>85)continue;const arcv=2*ang,d=arcv-c*x;if(Math.abs(d)>40||arcv>340)continue;if(c===2*a&&true)continue;
  const cx=140,cy=88,r=62;const S=(deg,rr)=>[+(cx+(rr||r)*cos(deg)).toFixed(1),+(cy-(rr||r)*sin(deg)).toFixed(1)];
  const aA=200,aC=200+Math.min(arcv,160)*0.9,aB=60;const A=S(aA),C=S(aC),B=S(aB);
  let g='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'"/>'+Ln(B[0],B[1],A[0],A[1])+Ln(B[0],B[1],C[0],C[1])+Dot(A[0],A[1])+Dot(B[0],B[1])+Dot(C[0],C[1])+T(A[0]-8,A[1]+12,'A','end')+T(B[0],B[1]-8,'B')+T(C[0]+8,C[1]+12,'C','start');
  const M2=S((aA+aC)/2,r+24);g+=T(M2[0],M2[1]+4,'('+lin(c,d)+')'+DEG,'middle','sm')+arc(B[0],B[1],A[0],A[1],C[0],C[1],18)+alab(B[0],B[1],A[0],A[1],C[0],C[1],'('+lin(a,b)+')'+DEG,44);
  const svg=SVG(g,176);
  const xw=(d-b)/(a-c);
  return Q(R,{ch:10,topic:'Ch 10: Inscribed angle and intercepted arc',svg,
   text:'In the circle, inscribed angle '+ANG+'ABC measures ('+L(a,b)+')'+DEG+' and its intercepted arc <i>AC</i> measures ('+L(c,d)+')'+DEG+'. Find the measure of <b>arc AC</b>.',
   correct:D(arcv),
   dists:[{t:D(ang),why:'That is the inscribed angle. The arc is twice the inscribed angle.'},{t:D(x),why:'That is x, not the arc.'},{t:a!==c?D(c*xw+d):null,why:'Set the angle equal to the arc; an inscribed angle is half its arc.'},{t:D(arcv*2),why:'Doubled twice.'}],
   sol:steps(['An inscribed angle is half of its intercepted arc: ('+lin(a,b)+') = \u00BD('+lin(c,d)+').','Multiply by 2: '+lin(2*a,2*b)+' = '+lin(c,d)+' \u2192 <b>x = '+x+'</b>.','Arc AC = '+c+'('+x+') '+(d<0?M+' '+(-d):'+ '+d)+' = <b>'+arcv+DEG+'</b> (the angle is '+ang+DEG+').']),
   params:{kind:'10a',a,b,c,d,x,arcv,ang}})}return null}
function q10b(R){
 if(R.f()<0.55){for(let t=0;t<800;t++){const x=R.int(2,8),d=R.int(1,6),P=x*(x+d);const divs=[];for(let p=2;p<P;p++)if(P%p===0){const q=P/p;if(p<q&&q<30)divs.push([p,q])}
  if(!divs.length)continue;const pr=R.pick(divs);if(pr[0]===x&&pr[1]===x+d)continue;const [p,q]=R.f()<0.5?pr:[pr[1],pr[0]];const AB=2*x+d;if(AB>30)continue;
  const cx=140,cy=88,r=64;const S=(deg)=>[+(cx+r*cos(deg)).toFixed(1),+(cy-r*sin(deg)).toFixed(1)];
  const A=S(160),B=S(-20),C=S(75),Dd=S(250);const Ep=[(cx+4),(cy+2)];
  const svg=SVG('<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'"/>'+Ln(A[0],A[1],B[0],B[1])+Ln(C[0],C[1],Dd[0],Dd[1])+Dot(Ep[0],Ep[1])+T(A[0]-8,A[1]+4,'A','end')+T(B[0]+8,B[1]+8,'B','start')+T(C[0]+6,C[1]-6,'C','start')+T(Dd[0]-4,Dd[1]+16,'D')+T(Ep[0]+10,Ep[1]+16,'E')+T((A[0]+Ep[0])/2,(A[1]+Ep[1])/2-8,'x','middle','sm')+T((B[0]+Ep[0])/2,(B[1]+Ep[1])/2-8,'x + '+d,'middle','sm')+T(Ep[0]+22,(C[1]+Ep[1])/2,String(p),'start','sm')+T(Ep[0]-18,(Dd[1]+Ep[1])/2+4,String(q),'end','sm'),176);
  return Q(R,{ch:10,topic:'Ch 10: Intersecting chords',svg,
   text:'Chords '+I('AB')+' and '+I('CD')+' intersect at E. AE = '+I('x')+', EB = '+I('x')+' + '+d+', CE = '+p+', and ED = '+q+'. Find the length of chord '+I('AB')+'.',
   correct:String(AB),
   dists:[{t:String(x),why:'That is AE only (the value of x).'},{t:String(x+d),why:'That is EB only.'},{t:String(p+q),why:'That is the length of chord CD.'},{t:String(2*(x+d)),why:'Counted EB twice instead of AE + EB.'}],
   sol:steps(['Intersecting Chords Theorem: AE \u00B7 EB = CE \u00B7 ED, so '+I('x')+'('+I('x')+' + '+d+') = '+p+' \u00B7 '+q+' = '+P+'.','Rewrite: '+I('x')+'\u00B2 + '+d+I('x')+' '+M+' '+P+' = 0 \u2192 ('+I('x')+' '+M+' '+x+')('+I('x')+' + '+(x+d)+') = 0. Reject '+I('x')+' = '+M+(x+d)+' (a length can\u2019t be negative), so <b>x = '+x+'</b>.','AB = AE + EB = '+x+' + '+(x+d)+' = <b>'+AB+'</b>.']),
   params:{kind:'10b1',x,d,p,q,AB}})}return null}
 for(let t=0;t<200;t++){const tr=R.pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26],[12,16,20]]);const k=R.pick([1,1,2]);const r=tr[0]*(tr[2]>20&&k===2?1:k),PT=tr[1]*(tr[2]>20&&k===2?1:k),OP=tr[2]*(tr[2]>20&&k===2?1:k);
  const cx=100,cy=88,rr=54;const Pp=[250,88],Tt=[cx+rr*rr/ (Pp[0]-cx)*1, 0];const px=Pp[0]-cx;const tx=cx+rr*rr/px,ty=88-rr*Math.sqrt(1-(rr/px)*(rr/px));
  const svg=SVG('<circle cx="'+cx+'" cy="'+cy+'" r="'+rr+'"/>'+Ln(cx,cy,tx.toFixed(1),ty.toFixed(1))+Ln(Pp[0],Pp[1],tx.toFixed(1),ty.toFixed(1))+Ln(cx,cy,Pp[0],Pp[1],'dsh')+rtm([tx,ty],[cx,cy],Pp,8)+Dot(cx,cy)+T(cx-8,cy+14,'O','end')+T(Pp[0]+8,Pp[1]+4,'P','start')+T(tx+4,ty-8,'T')+T((cx+tx)/2-8,(cy+ty)/2-2,'r = '+r,'end','sm')+T((cx+Pp[0])/2,cy+16,'OP = '+OP,'middle','sm')+T((tx+Pp[0])/2+6,(ty+Pp[1])/2-6,'PT = ?','start','sm'),170);
  return Q(R,{ch:10,topic:'Ch 10: Tangent and radius',svg,
   text:'Circle O has radius '+r+'. '+I('PT')+' is tangent to the circle at T, and OP = '+OP+'. Find the length of the tangent segment '+I('PT')+'.',
   correct:String(PT),
   dists:[{t:String(OP-r),why:'Subtracted the radius from OP; the sides of a right triangle don\u2019t work that way.'},{t:simp(OP*OP+r*r),why:'Added the squares, treating OP as a leg. OP is the hypotenuse.'},{t:String(r),why:'That is the radius.'},{t:String(OP+r),why:'Added the radius to OP.'}],
   sol:steps(['A tangent is perpendicular to the radius at the point of tangency, so '+ANG+'OTP = 90\u00B0 and '+TRI+'OTP is a right triangle with hypotenuse OP.','PT\u00B2 + '+r+'\u00B2 = '+OP+'\u00B2 \u2192 PT\u00B2 = '+(OP*OP)+' '+M+' '+(r*r)+' = '+(PT*PT)+'.','PT = <b>'+PT+'</b>.']),
   params:{kind:'10b2',r,PT,OP}})}return null}

GENS.push(q10a,q10b);
function makeTest(seed){const R=rng(seed*7919+13);const out=[];
  GENS.forEach(g=>{let q=null;for(let i=0;i<400&&!q;i++)q=g(R);if(!q)throw new Error('generator failed: '+g.name);out.push(q)});
  out.sort((p,q)=>p.ch-q.ch);out.forEach((q,i)=>{q.n=i+1});return out}
const totalOf=T=>T.reduce((s,q)=>s+q.pts,0);
const api={makeTest,totalOf,rng};
if(typeof module==='object'&&module.exports)module.exports=api;else root.GEOFINAL=api;
})(typeof self!=='undefined'?self:this);
