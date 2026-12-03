/* Geometry Chapter 9 real-format test generator: 10 short questions (4 pts each = 40 pts), 1-2 answers each, new numbers every attempt.
   Same structure as the other Geometry generators: seeded RNG, parts[] with numeric answers, worked solution per question. */
(function(root){
'use strict';
const M='\u2212', DEG='\u00B0', ANG='\u2220', TRI='\u25B3', SQ='\u221A';
function rng(seed){let s=seed>>>0;const f=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};
  return {f,int:(a,b)=>a+Math.floor(f()*(b-a+1)),pick:a=>a[Math.floor(f()*a.length)],shuffle:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}}}
const rad=d=>d*Math.PI/180, dg=r=>r*180/Math.PI;
const sin=d=>Math.sin(rad(d)), cos=d=>Math.cos(rad(d)), tan=d=>Math.tan(rad(d));
const r1=x=>Math.round(x*10)/10;
const f1=x=>r1(x).toFixed(1);
const I=s=>'<i>'+s+'</i>';
const steps=a=>'<ol class="steps">'+a.map(s=>'<li>'+s+'</li>').join('')+'</ol>';
const sgn=n=>n<0?M+(-n):String(n);
const mod360=x=>((x%360)+360)%360;
/* parts */
const N=(l,v)=>({l,type:'num',ans:r1(v),tol:0.1+(Math.abs(v)>=70?0.002*Math.abs(v):0),pts:1});   /* nearest tenth */
const NI=(l,v)=>({l,type:'num',ans:v,tol:0.01,pts:1});                                        /* exact value */
const fin=parts=>{parts.forEach(p=>p.pts=4/parts.length);return parts};                          /* 4 pts per question: 4, or 2+2 */
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lin=(c,b)=>(c===1?'x':c+'x')+(b===0?'':b<0?' \u2212 '+(-b):' + '+b);
const MC=(l,opts,ans)=>({l,type:'mc',opts,ans,pts:1});
/* svg helpers (same look as the other Geometry tests) */
const T=(x,y,s,a,c)=>`<text x="${x}" y="${y}" text-anchor="${a||'middle'}" class="${c||''}">${s}</text>`;
const Ln=(x1,y1,x2,y2,c)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c||''}"/>`;
const Pg=p=>`<polygon points="${p.map(q=>q.join(',')).join(' ')}"/>`;
const Dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="3" class="pt"/>`;
const SVG=(b,h)=>`<svg viewBox="0 0 280 ${h||165}" class="dg" role="img" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
function sc(pts,mx,my,W,H){W=W||280;H=H||165;mx=mx===undefined?42:mx;my=my===undefined?26:my;
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const k=Math.min((W-2*mx)/((x1-x0)||1),(H-2*my)/((y1-y0)||1)),ox=(W-k*(x1-x0))/2,oy=(H-k*(y1-y0))/2;
  return pts.map(p=>[+(ox+(p[0]-x0)*k).toFixed(1),+(H-oy-(p[1]-y0)*k).toFixed(1)])}
function out(p,q,c,off){const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;let dx=q[0]-p[0],dy=q[1]-p[1];const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;let nx=-dy,ny=dx;if((mx-c[0])*nx+(my-c[1])*ny<0){nx=-nx;ny=-ny}return [+(mx+nx*off).toFixed(1),+(my+ny*off+4).toFixed(1)]}
const cen=P=>[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length];
function lab(P,i,j,s,off,c){const q=out(P[i],P[j],c||cen(P),off||15);return T(q[0],q[1],s)}
function arc(vx,vy,x1,y1,x2,y2,r){const a1=Math.hypot(x1-vx,y1-vy),a2=Math.hypot(x2-vx,y2-vy),u1=[(x1-vx)/a1,(y1-vy)/a1],u2=[(x2-vx)/a2,(y2-vy)/a2],sw=(u1[0]*u2[1]-u1[1]*u2[0])>0?1:0;
  return `<path d="M${(vx+u1[0]*r).toFixed(1)},${(vy+u1[1]*r).toFixed(1)} A${r},${r} 0 0 ${sw} ${(vx+u2[0]*r).toFixed(1)},${(vy+u2[1]*r).toFixed(1)}" class="mk"/>`}
function alab(vx,vy,x1,y1,x2,y2,s,r){const a1=Math.hypot(x1-vx,y1-vy),a2=Math.hypot(x2-vx,y2-vy);let bx=(x1-vx)/a1+(x2-vx)/a2,by=(y1-vy)/a1+(y2-vy)/a2;const L=Math.hypot(bx,by)||1;return T((vx+bx/L*r).toFixed(1),(vy+by/L*r+4).toFixed(1),s,'middle','sm')}
function rtm(v,p,q,s){s=s||9;const a=Math.hypot(p[0]-v[0],p[1]-v[1]),b=Math.hypot(q[0]-v[0],q[1]-v[1]),u=[(p[0]-v[0])/a,(p[1]-v[1])/a],w=[(q[0]-v[0])/b,(q[1]-v[1])/b];
  const A=[v[0]+u[0]*s,v[1]+u[1]*s],B=[A[0]+w[0]*s,A[1]+w[1]*s],C=[v[0]+w[0]*s,v[1]+w[1]*s];return `<path d="M${A[0].toFixed(1)},${A[1].toFixed(1)} L${B[0].toFixed(1)},${B[1].toFixed(1)} L${C[0].toFixed(1)},${C[1].toFixed(1)}" class="mk"/>`}
const NOTE=' <small>(Round to the nearest tenth, or give an exact radical.)</small>';


/* ---------- Q1  9.1 Pythagorean Theorem with an x-twist ---------- */
const TRIPLES=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41],[12,35,37]];
function q1(R){for(;;){const t=R.pick(TRIPLES),k=R.int(1,3),a=t[0]*k,b=t[1]*k,c=t[2]*k;if(a>36)continue;
  const d=b-a,e=c-a,x=a,r2=2*(e-d)-a,per=3*x+d+e;
  const P=sc([[0,0],[x+d,0],[0,x]]);
  const svg=SVG(Pg(P)+rtm(P[0],P[1],P[2])+lab(P,0,1,'x + '+d)+lab(P,0,2,'x')+lab(P,1,2,'x + '+e,17));
  return {topic:'9.1 Pythagorean Theorem',pts:4,svg,
   text:`The legs of a right triangle are ${I('x')} and ${I('x')} + ${d}, and the hypotenuse is ${I('x')} + ${e}.<br>(a) Solve for ${I('x')} (reject the extraneous root). (b) Find the perimeter.`,
   parts:fin([NI('(a) x',x),NI('(b) perimeter',per)]),
   sol:steps([`${I('x')}\u00B2 + (${I('x')} + ${d})\u00B2 = (${I('x')} + ${e})\u00B2 \u2192 ${I('x')}\u00B2 ${M} ${2*(e-d)}${I('x')} ${M} ${e*e-d*d} = 0 \u2192 (${I('x')} ${M} ${a})(${I('x')} ${r2<0?'+ '+(-r2):M+' '+r2}) = 0.`,
    `${I('x')} = ${r2} gives a negative length, so reject it. <b>${I('x')} = ${x}</b>. The sides are ${x}, ${x+d}, ${x+e}.`,
    `Perimeter = ${x} + ${x+d} + ${x+e} = <b>${per}</b>.`]),
   params:{kind:1,x,d,e}}}}

/* ---------- Q2  9.1 Converse / classifying: range of whole-number sides ---------- */
function q2(R){for(;;){const p=R.int(5,16),q=R.int(p+2,22);const kmax=Math.ceil(Math.sqrt(p*p+q*q)-1e-9)-1,kmin=Math.floor(Math.sqrt(q*q-p*p)+1e-9)+1;
  if(kmin<=q-p||kmax>=p+q||kmin>kmax)continue;
  const P=sc([[0,0],[q,0],[q*0.3,p*0.9]]);
  const svg=SVG(Pg(P)+lab(P,0,1,String(q))+lab(P,0,2,String(p))+lab(P,1,2,'k'));
  return {topic:'9.1 Converse & classifying triangles',pts:4,svg,
   text:`A triangle has side lengths ${p}, ${q}, and ${I('k')}, where ${I('k')} is a whole number.<br>(a) Find the smallest ${I('k')} that makes the triangle acute. (b) Find the largest ${I('k')} that makes the triangle acute.`,
   parts:fin([NI('(a) smallest k',kmin),NI('(b) largest k',kmax)]),
   sol:steps([`Acute means the square of the longest side is <b>less than</b> the sum of the squares of the other two.`,
    `If ${I('k')} is the longest side: ${I('k')}\u00B2 &lt; ${p}\u00B2 + ${q}\u00B2 = ${p*p+q*q}, so ${I('k')} &lt; ${Math.sqrt(p*p+q*q).toFixed(2)}. Largest whole number: <b>${kmax}</b>.`,
    `If ${q} is the longest side: ${q}\u00B2 &lt; ${p}\u00B2 + ${I('k')}\u00B2, so ${I('k')}\u00B2 &gt; ${q*q-p*p} and ${I('k')} &gt; ${Math.sqrt(q*q-p*p).toFixed(2)}. Smallest whole number: <b>${kmin}</b>.`,
    `Triangle inequality: ${q-p} &lt; ${I('k')} &lt; ${p+q}, which both answers satisfy.`]),
   params:{kind:2,p,q}}}}

/* ---------- Q3  9.2 Special right triangle with an x-twist ---------- */
function q3(R){
  if(R.f()<0.5){for(;;){const x=R.int(2,12),a=R.int(1,4),c=R.int(1,4),l=R.int(5,24);if(a===c)continue;const b=l-a*x,d=l-c*x;if(b===0||d===0||Math.abs(b)>12||Math.abs(d)>12)continue;
    const P=sc([[0,0],[1,0],[0,1]],70,26);
    const svg=SVG(Pg(P)+rtm(P[0],P[1],P[2])+lab(P,0,1,lin(a,b))+lab(P,0,2,lin(c,d),15)+alab(P[1][0],P[1][1],P[0][0],P[0][1],P[2][0],P[2][1],'45\u00B0',34)+alab(P[2][0],P[2][1],P[0][0],P[0][1],P[1][0],P[1][1],'45\u00B0',34));
    return {topic:'9.2 Special right triangles (45\u00B0-45\u00B0-90\u00B0)',pts:4,svg,
     text:`A 45\u00B0-45\u00B0-90\u00B0 triangle has legs of length ${lin(a,b).replace('x',I('x'))} and ${lin(c,d).replace('x',I('x'))}.<br>(a) Solve for ${I('x')}. (b) Find the hypotenuse.${NOTE}`,
     parts:fin([NI('(a) x',x),N('(b) hypotenuse',l*Math.SQRT2)]),
     sol:steps([`The legs of a 45\u00B0-45\u00B0-90\u00B0 triangle are equal: ${lin(a,b)} = ${lin(c,d)} \u2192 ${a>c?`${a-c}${I('x')} = ${d-b}`:`${c-a}${I('x')} = ${b-d}`} \u2192 <b>${I('x')} = ${x}</b>.`,
      `Each leg = ${l}. Hypotenuse = leg \u00B7 ${SQ}2 = ${l}${SQ}2 \u2248 <b>${f1(l*Math.SQRT2)}</b>.`]),
     params:{kind:3,sub:45,x,a,b,c,d,l}}}}
  for(;;){const x=R.int(2,10),a=R.int(1,8),c=R.pick([3,4]),s=x+a,d=2*a-(c-2)*x;if(d===0||Math.abs(d)>14)continue;
    const P=sc([[0,0],[s*Math.sqrt(3),0],[0,s]],54,26);
    const svg=SVG(Pg(P)+rtm(P[0],P[1],P[2])+lab(P,0,2,'x + '+a)+lab(P,1,2,lin(c,d),15)+alab(P[1][0],P[1][1],P[0][0],P[0][1],P[2][0],P[2][1],'30\u00B0',36)+alab(P[2][0],P[2][1],P[0][0],P[0][1],P[1][0],P[1][1],'60\u00B0',30));
    return {topic:'9.2 Special right triangles (30\u00B0-60\u00B0-90\u00B0)',pts:4,svg,
     text:`In a 30\u00B0-60\u00B0-90\u00B0 triangle the shorter leg is ${I('x')} + ${a} and the hypotenuse is ${lin(c,d).replace('x',I('x'))}.<br>(a) Solve for ${I('x')}. (b) Find the longer leg.${NOTE}`,
     parts:fin([NI('(a) x',x),N('(b) longer leg',s*Math.sqrt(3))]),
     sol:steps([`In a 30\u00B0-60\u00B0-90\u00B0 triangle the hypotenuse is twice the shorter leg: ${lin(c,d)} = 2(${I('x')} + ${a}) \u2192 ${c}${I('x')} ${d<0?M+' '+(-d):'+ '+d} = 2${I('x')} + ${2*a} \u2192 <b>${I('x')} = ${x}</b>.`,
      `Shorter leg = ${x} + ${a} = ${s}. Longer leg = shorter leg \u00B7 ${SQ}3 = ${s}${SQ}3 \u2248 <b>${f1(s*Math.sqrt(3))}</b>.`]),
     params:{kind:3,sub:30,x,a,c,d,s}}}}

/* ---------- Q4  9.2 Rhombus with a 60/120 degree angle: both diagonals ---------- */
function q4(R){const s=R.int(6,20),ang=R.pick([60,120]);
  const AC=ang===120?s*Math.sqrt(3):s,BD=ang===120?s:s*Math.sqrt(3);
  const ang2=ang===120?60:120;
  const Bq=[0,0],Aq=[s,0],Cq=[s*cos(ang),s*sin(ang)],Dq=[Aq[0]+Cq[0],Aq[1]+Cq[1]];
  const P=sc([Aq,Bq,Cq,Dq],56,24),cc=cen(P);   /* A,B,C,D */
  const vl=(i,n)=>{const dx=P[i][0]-cc[0],dy=P[i][1]-cc[1],L=Math.hypot(dx,dy);return T((P[i][0]+dx/L*13).toFixed(1),(P[i][1]+dy/L*13+4).toFixed(1),n)};
  const svg=SVG(Pg(P)+Ln(P[0][0],P[0][1],P[2][0],P[2][1],'dsh')+Ln(P[1][0],P[1][1],P[3][0],P[3][1],'dsh')+vl(0,'A')+vl(1,'B')+vl(2,'C')+vl(3,'D')+
    alab(P[1][0],P[1][1],P[0][0],P[0][1],P[2][0],P[2][1],ang+'\u00B0',ang===60?44:30)+lab(P,0,1,String(s),16));
  return {topic:'9.2 Special right triangles (rhombus)',pts:4,svg,
   text:`In rhombus ABCD, AB = ${s} and m${ANG}ABC = ${ang}\u00B0.<br>(a) Find AC. (b) Find BD.${NOTE}`,
   parts:fin([N('(a) AC',AC),N('(b) BD',BD)]),
   sol:steps([`The diagonals of a rhombus are perpendicular, bisect each other, and bisect the angles. Each half-triangle at the center is a right triangle with hypotenuse ${s}.`,
    ang===120?`The diagonal ${I('BD')} bisects ${ANG}B (120\u00B0) into two 60\u00B0 angles, and ${I('AC')} bisects ${ANG}A (60\u00B0) into two 30\u00B0 angles. The right triangle is 30\u00B0-60\u00B0-90\u00B0 with hypotenuse ${s}: the half of ${I('BD')} is the shorter leg ${s/2}, and the half of ${I('AC')} is the longer leg ${s/2}${SQ}3.`:
      `The diagonal ${I('BD')} bisects ${ANG}B (60\u00B0) into two 30\u00B0 angles, and ${I('AC')} bisects ${ANG}A (120\u00B0) into two 60\u00B0 angles. The right triangle is 30\u00B0-60\u00B0-90\u00B0 with hypotenuse ${s}: the half of ${I('AC')} is the shorter leg ${s/2}, and the half of ${I('BD')} is the longer leg ${s/2}${SQ}3.`,
    `${I('AC')} = <b>${ang===120?`${s}${SQ}3 \u2248 ${f1(AC)}`:s}</b> and ${I('BD')} = <b>${ang===120?s:`${s}${SQ}3 \u2248 ${f1(BD)}`}</b>.`]),
   params:{kind:4,s,ang}}}

/* ---------- Q5  9.3 Similar right triangles: scale factor from area ---------- */
const LEGS=[[6,8],[5,12],[9,12],[8,15],[3,4],[12,16],[7,24],[10,24],[15,20],[9,40]];
function q5(R){for(;;){const [a,b]=R.pick(LEGS),k=R.pick([1.5,2,2.5,3,4,5]),A2=k*k*a*b/2;if(A2!==Math.round(A2)||A2>2000)continue;
  const c=Math.round(Math.hypot(a,b)),per=k*(a+b+c);
  const P1=sc([[0,0],[b,0],[0,a]],40,30,140,165),P2=sc([[0,0],[b*k,0],[0,a*k]],10,30,140,165).map(p=>[p[0]+140,p[1]]);
  const small=sc([[0,0],[b,0],[0,a]],0,0,1,1);
  const k2=0.55;const base=[[0,0],[b,0],[0,a]].map(p=>[p[0]/Math.max(a,b)*55,p[1]/Math.max(a,b)*55]);
  const bigS=[[0,0],[b,0],[0,a]].map(p=>[p[0]/Math.max(a,b)*105,p[1]/Math.max(a,b)*105]);
  const mv=(pts,ox,oy)=>pts.map(p=>[+(ox+p[0]).toFixed(1),+(oy-p[1]).toFixed(1)]);
  const S1=mv(base,28,130),S2=mv(bigS,128,130);
  const svg=SVG(Pg(S1)+Pg(S2)+rtm(S1[0],S1[1],S1[2],7)+rtm(S2[0],S2[1],S2[2],8)+T(S1[0][0]+27,S1[0][1]+16,String(b),'middle','sm')+T(S1[0][0]-5,(S1[0][1]+S1[2][1])/2,String(a),'end','sm')+T(S1[0][0]+27,S1[2][1]-10,'\u25B3ABC')+T(S2[0][0]+52,S2[0][1]+16,'\u25B3DEF')+T(S2[0][0]+52,S2[2][1]-10,'area '+A2));
  return {topic:'9.3 Similar right triangles',pts:4,svg,
   text:`Right triangle ABC has legs ${a} and ${b}. ${TRI}DEF ~ ${TRI}ABC and has area ${A2}.<br>(a) Find the hypotenuse of ${TRI}ABC. (b) Find the perimeter of ${TRI}DEF.`,
   parts:fin([NI('(a) hypotenuse of \u25B3ABC',c),N('(b) perimeter of \u25B3DEF',per)]),
   sol:steps([`Hypotenuse of ${TRI}ABC = ${SQ}(${a}\u00B2 + ${b}\u00B2) = ${SQ}${a*a+b*b} = <b>${c}</b>.`,
    `Area of ${TRI}ABC = \u00BD \u00B7 ${a} \u00B7 ${b} = ${a*b/2}. Areas of similar figures are in the ratio ${I('k')}\u00B2, so ${I('k')}\u00B2 = ${A2} \u00F7 ${a*b/2} = ${k*k} and the scale factor ${I('k')} = ${k}.`,
    `Perimeter of ${TRI}ABC = ${a} + ${b} + ${c} = ${a+b+c}. Perimeter of ${TRI}DEF = ${k} \u00B7 ${a+b+c} = <b>${fnum0(per)}</b>.`]),
   params:{kind:5,a,b,k,A2}}}}
const fnum0=x=>Number.isInteger(x)?String(x):x.toFixed(1);

/* ---------- Q6  9.3 Altitude to the hypotenuse with an x-twist ---------- */
function q6(R){for(;;){const s=R.int(1,3),t=R.int(s+1,4),m=R.int(1,4);const x=m*s*s,y=m*t*t,h=m*s*t,d=y-x,AB=x+y;if(x<2||d<3||AB>45)continue;
  const AC=Math.sqrt(x*AB);
  const P=sc([[0,0],[AB,0],[x,h]],46,28);const D=[P[2][0],P[0][1]];
  const svg=SVG(Pg(P)+Ln(P[2][0],P[2][1],D[0],D[1],'dsh')+rtm(D,P[0],P[2],8)+rtm(P[2],P[0],P[1])+T(P[2][0],P[2][1]-8,'C')+T(P[0][0]-8,P[0][1]+14,'A','end')+T(P[1][0]+8,P[1][1]+14,'B','start')+T(D[0],D[1]+16,'D')+
    T((P[0][0]+D[0])/2,P[0][1]+16,'x')+T((D[0]+P[1][0])/2,P[0][1]+16,'x + '+d)+T(D[0]+13,(P[2][1]+D[1])/2+4,String(h),'start'));
  return {topic:'9.3 Similar right triangles (geometric mean)',pts:4,svg,
   text:`In right triangle ABC the right angle is at C, and CD is the altitude to AB. AD = ${I('x')}, DB = ${I('x')} + ${d}, and CD = ${h}.<br>(a) Solve for ${I('x')} (reject the extraneous root). (b) Find AC.${NOTE}`,
   parts:fin([NI('(a) x',x),N('(b) AC',AC)]),
   sol:steps([`Altitude rule: ${I('CD')}\u00B2 = ${I('AD')} \u00B7 ${I('DB')}, so ${h}\u00B2 = ${I('x')}(${I('x')} + ${d}) \u2192 ${I('x')}\u00B2 + ${d}${I('x')} ${M} ${h*h} = 0 \u2192 (${I('x')} ${M} ${x})(${I('x')} + ${y}) = 0. Reject ${I('x')} = ${M}${y}. <b>${I('x')} = ${x}</b>.`,
    `${I('AB')} = ${x} + ${y} = ${AB}. Leg rule: ${I('AC')}\u00B2 = ${I('AD')} \u00B7 ${I('AB')} = ${x} \u00B7 ${AB} = ${x*AB}, so ${I('AC')} = ${SQ}${x*AB} \u2248 <b>${f1(AC)}</b>.`]),
   params:{kind:6,x,d,h}}}}

/* ---------- Q7  9.4 Trig ratio with an x-twist ---------- */
function q7(R){for(;;){const t=R.pick([[3,4,5],[5,12,13],[8,15,17],[6,8,10],[9,12,15]]),k=R.int(1,2);let L1=t[0]*k,L2=t[1]*k,H=t[2]*k;if(R.f()<0.5){const z=L1;L1=L2;L2=z}
  const x=R.int(2,8),c=R.pick([2,3]),a=L1-x,b=L2-c*x;if(a===0||b===0||Math.abs(a)>12||Math.abs(b)>12||L1>40||L2>40)continue;
  const g=gcd(L1,L2),p=L1/g,q=L2/g;
  const P=sc([[0,0],[L2,0],[0,L1]],50,28);
  const svg=SVG(Pg(P)+rtm(P[0],P[1],P[2])+T(P[0][0]-8,P[0][1]+14,'C','end')+T(P[1][0]+8,P[1][1]+14,'A','start')+T(P[2][0],P[2][1]-8,'B')+lab(P,0,1,lin(c,b),15)+lab(P,0,2,'x + '+a,15)+alab(P[1][0],P[1][1],P[0][0],P[0][1],P[2][0],P[2][1],'A',36));
  const aS=a<0?'x \u2212 '+(-a):'x + '+a;
  return {topic:'9.4 Tangent ratio',pts:4,svg:svg.replace('x + '+a,aS),
   text:`In right triangle ABC the right angle is at C, BC = ${aS.replace('x',I('x'))}, AC = ${lin(c,b).replace('x',I('x'))}, and tan A = ${p}/${q}.<br>(a) Solve for ${I('x')}. (b) Find the hypotenuse AB.`,
   parts:fin([NI('(a) x',x),N('(b) AB',H)]),
   sol:steps([`tan ${I('A')} = opposite \u00F7 adjacent = ${I('BC')} \u00F7 ${I('AC')}, so (${aS}) \u00F7 (${lin(c,b)}) = ${p}/${q}. Cross-multiply: ${q}(${aS}) = ${p}(${lin(c,b)}) \u2192 <b>${I('x')} = ${x}</b>.`,
    `${I('BC')} = ${L1} and ${I('AC')} = ${L2}. ${I('AB')} = ${SQ}(${L1}\u00B2 + ${L2}\u00B2) = ${SQ}${L1*L1+L2*L2} = <b>${H}</b>. (Check: ${L1} \u00F7 ${L2} = ${p}/${q} \u2713.)`]),
   params:{kind:7,x,a,b,c,L1,L2}}}}

/* ---------- Q8  9.5 Angle of elevation / depression ---------- */
function q8(R){
  if(R.f()<0.5){for(;;){const d=R.int(40,120),th=R.int(25,62),e=R.pick([4.5,5,5.5,6]);const hgt=d*tan(th)+e;if(hgt>150)continue;
    const P=sc([[0,0],[d,0],[d,d*tan(th)]],40,28);
    const svg=SVG(Pg(P)+rtm(P[1],P[0],P[2])+lab(P,0,1,d+' ft',15)+arc(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],30)+alab(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],th+'\u00B0',48)+T(P[1][0]+8,(P[1][1]+P[2][1])/2,'?','start')+T(P[0][0]-6,P[0][1]-8,'eye '+e+' ft','end','sm'));
    return {topic:'9.5 Angle of elevation',pts:4,svg,
     text:`Marcus stands ${d} ft from the base of a building. His eyes are ${e} ft above the ground, and the angle of elevation from his eyes to the top of the building is ${th}\u00B0. Find the height of the building.${NOTE.replace(', or give an exact radical','')}`,
     parts:fin([N('height of building (ft)',hgt)]),
     sol:steps([`The ${d} ft is adjacent to the ${th}\u00B0 angle, and the height above eye level is opposite it: tan ${th}\u00B0 = ${I('h')} \u00F7 ${d}, so ${I('h')} = ${d} \u00B7 ${tan(th).toFixed(4)} \u2248 ${(d*tan(th)).toFixed(2)} ft.`,
      `Add the eye height: ${(d*tan(th)).toFixed(2)} + ${e} \u2248 <b>${f1(hgt)} ft</b>.`]),
     params:{kind:8,sub:'elev',d,th,e}}}}
  for(;;){const H=R.int(40,150),th=R.int(18,60);const x=H/tan(th),los=H/sin(th);
    const P=sc([[0,0],[x,0],[0,H]],40,28);
    const svg=SVG(Pg(P)+rtm(P[0],P[1],P[2])+Ln(P[2][0],P[2][1],P[2][0]+Math.min(110,P[1][0]-P[2][0]+20),P[2][1],'dsh')+arc(P[2][0],P[2][1],P[2][0]+60,P[2][1],P[1][0],P[1][1],38)+alab(P[2][0],P[2][1],P[2][0]+60,P[2][1],P[1][0],P[1][1],th+'\u00B0',58)+lab(P,0,2,H+' ft',15)+T(P[1][0],P[1][1]+16,'boat')+T(P[0][0]-6,P[2][1]-8,'cliff','end','sm'));
    return {topic:'9.5 Angle of depression',pts:4,svg,
     text:`From the top of a cliff ${H} ft above the water, the angle of depression to a boat is ${th}\u00B0.<br>(a) How far is the boat from the base of the cliff? (b) How far is the boat from the top of the cliff (line of sight)?${NOTE.replace(', or give an exact radical','')}`,
     parts:fin([N('(a) distance from base (ft)',x),N('(b) line of sight (ft)',los)]),
     sol:steps([`The angle of depression equals the angle of elevation from the boat (alternate interior angles), so the triangle has a ${th}\u00B0 angle at the boat. The ${H} ft cliff is opposite it.`,
      `(a) tan ${th}\u00B0 = ${H} \u00F7 ${I('x')} \u2192 ${I('x')} = ${H} \u00F7 ${tan(th).toFixed(4)} \u2248 <b>${f1(x)} ft</b>.`,
      `(b) sin ${th}\u00B0 = ${H} \u00F7 ${I('d')} \u2192 ${I('d')} = ${H} \u00F7 ${sin(th).toFixed(4)} \u2248 <b>${f1(los)} ft</b>.`]),
     params:{kind:8,sub:'dep',H,th}}}}

/* ---------- Q9  9.6 Inverse trig: angle and length ---------- */
function q9(R){for(;;){const ramp=R.f()<0.5,r=R.pick([2,2.5,3,3.5,4,4.5,5,6,7,8]),d=R.int(10,30);const ang=dg(Math.atan(r/d));if(ang<7||ang>26)continue;
  const len=Math.hypot(r,d);
  const P=sc([[0,0],[d,0],[d,r]],56,30);
  const svg=SVG(Pg(P)+rtm(P[1],P[0],P[2])+lab(P,0,1,d+' ft',15)+lab(P,1,2,r+' ft',16)+arc(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],32)+alab(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],'?',52));
  const what=ramp?`A wheelchair ramp rises ${r} ft over a horizontal distance of ${d} ft.`:`The top of a ${r} ft tall platform is reached by a straight slide whose base is ${d} ft from the platform.`;
  return {topic:'9.6 Inverse trig (solving right triangles)',pts:4,svg,
   text:`${what}<br>(a) Find the angle the ${ramp?'ramp':'slide'} makes with the ground. (b) Find the length of the ${ramp?'ramp':'slide'}.${NOTE.replace(', or give an exact radical','')}`,
   parts:fin([N('(a) angle (\u00B0)',ang),N('(b) length (ft)',len)]),
   sol:steps([`The ${r} ft rise is opposite the angle and the ${d} ft is adjacent, so tan ${I('\u03B8')} = ${r} \u00F7 ${d}. ${I('\u03B8')} = tan\u207B\u00B9(${(r/d).toFixed(4)}) \u2248 <b>${f1(ang)}\u00B0</b>.`,
    `Length = ${SQ}(${d}\u00B2 + ${r}\u00B2) = ${SQ}${(d*d+r*r).toFixed(2)} \u2248 <b>${f1(len)} ft</b>. (Check: ${r} \u00F7 sin ${f1(ang)}\u00B0 \u2248 ${f1(r/sin(ang))}.)`]),
   params:{kind:9,r,d}}}}

/* ---------- Q10  9.7 Law of Cosines / Sines ---------- */
function q10(R){for(;;){const a=R.int(12,40),b=R.int(12,40),C=R.int(40,110);if(a===b)continue;
  const c=Math.sqrt(a*a+b*b-2*a*b*cos(C));if(Math.max(a,b)<=c)continue;
  const bigName=a>b?'A':'B';const cosL=a>b?(b*b+c*c-a*a)/(2*b*c):(a*a+c*c-b*b)/(2*a*c);const L=dg(Math.acos(cosL));
  const sineVal=dg(Math.asin(Math.min(1,(a>b?a:b)*sin(C)/c)));
  const P=sc([[0,0],[a,0],[b*cos(C),b*sin(C)]],40,26);
  const svg=SVG(Pg(P)+T(P[0][0]-8,P[0][1]+14,'C','end')+T(P[1][0]+8,P[1][1]+14,'B','start')+T(P[2][0],P[2][1]-8,'A')+lab(P,0,1,'a = '+a,16)+lab(P,0,2,'b = '+b,16)+arc(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],22)+alab(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],C+'\u00B0',40)+lab(P,1,2,'c = ?',16));
  return {topic:'9.7 Law of Cosines & Law of Sines',pts:4,svg,
   text:`In ${TRI}ABC, a = ${a}, b = ${b}, and m${ANG}C = ${C}\u00B0.<br>(a) Find c. (b) Find the measure of the largest angle of the triangle.${NOTE.replace(', or give an exact radical','')}`,
   parts:fin([N('(a) c',c),N('(b) largest angle (\u00B0)',L)]),
   sol:steps([`Two sides and the included angle: ${I('c')}\u00B2 = ${a}\u00B2 + ${b}\u00B2 ${M} 2(${a})(${b}) cos ${C}\u00B0 = ${(c*c).toFixed(2)}, so ${I('c')} \u2248 <b>${f1(c)}</b>.`,
    `The largest angle is opposite the longest side. The sides are ${a}, ${b}, ${f1(c)}, so the longest is ${Math.max(a,b)} and its angle is ${ANG}${bigName}. Law of Cosines: cos ${I(bigName)} = ${a>b?`(${b}\u00B2 + ${f1(c)}\u00B2 ${M} ${a}\u00B2) \u00F7 (2 \u00B7 ${b} \u00B7 ${f1(c)})`:`(${a}\u00B2 + ${f1(c)}\u00B2 ${M} ${b}\u00B2) \u00F7 (2 \u00B7 ${a} \u00B7 ${f1(c)})`} = ${cosL.toFixed(4)} \u2192 <b>${f1(L)}\u00B0</b>. ${L>90?`(The Law of Sines would give only the acute value ${f1(sineVal)}\u00B0; the angle is obtuse, so use the Law of Cosines.)`:`(The Law of Sines gives the same ${f1(sineVal)}\u00B0 because the angle is acute.)`}`]),
   params:{kind:10,a,b,C}}}}

function makeTest(seed){const R=rng(seed*7919+13);return [q1,q2,q3,q4,q5,q6,q7,q8,q9,q10].map((g,i)=>{const q=g(R);q.n=i+1;return q})}
const totalOf=T=>T.reduce((s,q)=>s+q.parts.reduce((a,p)=>a+p.pts,0),0);
const api={makeTest,totalOf,rng};
if(typeof module==='object'&&module.exports)module.exports=api;else root.GEO9=api;
})(typeof self!=='undefined'?self:this);
