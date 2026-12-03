/* Geometry Chapter 9 real-format test generator: 10 multi-step questions (4 pts each = 40 pts), new numbers every attempt.
   Same structure as the Ch 5-6 generator: seeded RNG, parts[] with numeric answers, worked solution per question. */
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
const NOTE='<br><small>Keep full calculator precision until the last step, then round to the nearest tenth. Exact radical answers are fine too.</small>';

/* ---------- Q1  9.1 Pythagorean Theorem + converse (quadratic with a rejected root) ---------- */
const TRIPLES=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41],[12,35,37]];
function q1(R){for(;;){const t=R.pick(TRIPLES),k=R.int(1,3),a=t[0]*k,b=t[1]*k,c=t[2]*k;if(a>36)continue;
  const d=b-a,e=c-a,x=a,r2=2*(e-d)-a,delta=R.pick([-1,1]),c2=c+delta;
  const s=[x,x+d,c2].sort((p,q)=>p-q);if(s[0]+s[1]<=s[2])continue;
  const lhs=s[0]*s[0]+s[1]*s[1],rhs=s[2]*s[2],cls=lhs>rhs?0:lhs===rhs?1:2; /* 0 acute,1 right,2 obtuse */
  const per=3*x+d+e,area=x*(x+d)/2;
  const P=sc([[0,0],[x+d,0],[0,x]]);
  const svg=SVG(Pg(P)+rtm(P[0],P[1],P[2])+lab(P,0,1,'x + '+d)+lab(P,0,2,'x')+lab(P,1,2,'x + '+e,17));
  return {topic:'9.1 Pythagorean Theorem & its converse',pts:4,svg,
   text:`The legs of a right triangle measure ${I('x')} and ${I('x')} + ${d}, and its hypotenuse measures ${I('x')} + ${e}.<br>(a) Solve for ${I('x')}. One root of the equation is not a possible length. (b) Find the perimeter. (c) Find the area. (d) A second triangle has side lengths ${x}, ${x+d}, and ${c2}. Is it acute, right, obtuse, or not a triangle?`,
   parts:[NI('(a) x',x),NI('(b) perimeter',per),NI('(c) area',area),MC('(d) second triangle',['Acute','Right','Obtuse','Not a triangle'],cls)],
   sol:steps([`${I('x')}\u00B2 + (${I('x')} + ${d})\u00B2 = (${I('x')} + ${e})\u00B2 \u2192 ${I('x')}\u00B2 + ${I('x')}\u00B2 + ${2*d}${I('x')} + ${d*d} = ${I('x')}\u00B2 + ${2*e}${I('x')} + ${e*e} \u2192 ${I('x')}\u00B2 ${M} ${2*(e-d)}${I('x')} ${M} ${e*e-d*d} = 0.`,
    `Factor: (${I('x')} ${M} ${a})(${I('x')} ${r2<0?'+ '+(-r2):M+' '+r2}) = 0. The root ${I('x')} = ${r2} is negative, so reject it. <b>${I('x')} = ${x}</b>.`,
    `Sides: ${x}, ${x+d}, ${x+e}. Perimeter = ${x} + ${x+d} + ${x+e} = <b>${per}</b>.`,
    `Area = \u00BD \u00B7 ${x} \u00B7 ${x+d} = <b>${area}</b>.`,
    `Second triangle: it is a triangle because ${s[0]} + ${s[1]} = ${s[0]+s[1]} > ${s[2]}. Compare ${s[0]}\u00B2 + ${s[1]}\u00B2 = ${lhs} with ${s[2]}\u00B2 = ${rhs}. Since ${lhs} ${cls===0?'>':cls===1?'=':'<'} ${rhs}, it is <b>${['acute','right','obtuse'][cls]}</b>.`]),
   params:{kind:1,x,d,e,c2}}}}

/* ---------- Q2  9.2 Special right triangles in a right trapezoid ---------- */
function q2(R){const th=R.pick([30,45,60]);let k,L,Ls,h,off,hS,oS;
  if(th===45){k=R.int(4,12);L=k*Math.SQRT2;Ls=k+SQ+'2';h=k;off=k;hS=String(k);oS=String(k)}
  else{k=R.int(3,9);L=2*k;Ls=String(L);if(th===60){h=k*Math.sqrt(3);off=k;hS=k+SQ+'3';oS=String(k)}else{h=k;off=k*Math.sqrt(3);hS=String(k);oS=k+SQ+'3'}}
  const b1=R.int(6,16),b2=b1+off,area=(b1+b2)/2*h,per=b1+h+b2+L;
  const P=sc([[0,0],[b2,0],[b1,h],[0,h]]);  /* D C B A */
  const svg=SVG(Pg(P)+rtm(P[0],P[1],P[3])+rtm(P[3],P[0],P[2])+T(P[3][0]-9,P[3][1]-6,'A','end')+T(P[2][0]+3,P[2][1]-7,'B')+T(P[1][0]+8,P[1][1]+14,'C','start')+T(P[0][0]-9,P[0][1]+14,'D','end')+
    lab(P,3,2,String(b1),12)+lab(P,1,2,Ls,16)+alab(P[1][0],P[1][1],P[0][0],P[0][1],P[2][0],P[2][1],th+DEG,34)+arc(P[1][0],P[1][1],P[0][0],P[0][1],P[2][0],P[2][1],26));
  const kind=th===45?'45':th===60?'60':'30';
  const ratio=th===45?`In a 45${DEG}-45${DEG}-90${DEG} triangle the legs are equal and hypotenuse = leg ${SQ}2, so the leg is ${Ls} \u00F7 ${SQ}2 = ${k}.`:
    th===60?`Drop a perpendicular from ${I('B')} to ${I('DC')}. The right triangle has hypotenuse ${I('BC')} = ${L} and a 60${DEG} angle at ${I('C')}: a 30${DEG}-60${DEG}-90${DEG} triangle. The short leg (next to the 60${DEG} angle) is ${L} \u00F7 2 = ${k}; the long leg is ${k}${SQ}3.`:
    `Drop a perpendicular from ${I('B')} to ${I('DC')}. The right triangle has hypotenuse ${I('BC')} = ${L} and a 30${DEG} angle at ${I('C')}: a 30${DEG}-60${DEG}-90${DEG} triangle. The short leg (opposite the 30${DEG} angle) is ${L} \u00F7 2 = ${k}; the long leg is ${k}${SQ}3.`;
  return {topic:'9.2 Special right triangles',pts:4,svg,
   text:`In right trapezoid ABCD, AB \u2225 DC, ${ANG}A and ${ANG}D are right angles, AB = ${b1}, BC = ${Ls}, and m${ANG}C = ${th}${DEG}.${NOTE}<br>(a) Find the height AD. (b) Find DC. (c) Find the area of ABCD. (d) Find the perimeter of ABCD.`,
   parts:[N('(a) AD',h),N('(b) DC',b2),N('(c) area',area),N('(d) perimeter',per)],
   sol:steps([ratio+` So the height ${I('AD')} = ${hS} \u2248 <b>${f1(h)}</b> and the horizontal overhang is ${oS} \u2248 ${f1(off)}.`,
    `${I('DC')} = ${I('AB')} + overhang = ${b1} + ${oS} \u2248 <b>${f1(b2)}</b>.`,
    `Area = \u00BD(${b1} + ${f1(b2)})(${f1(h)}) \u2248 <b>${f1(area)}</b>.`,
    `Perimeter = ${b1} + ${f1(h)} + ${f1(b2)} + ${Ls} \u2248 <b>${f1(per)}</b>.`]),
   params:{kind:2,th,k,b1}}}

/* ---------- Q3  9.3 Similar right triangles / geometric mean ---------- */
function q3(R){for(;;){const s=R.int(1,3),t=R.int(s+1,4),m=R.int(1,4);const x=m*s*s,y=m*t*t,h=m*s*t,d=y-x,AB=x+y;if(x<2||d<3||AB>45)continue;
  const AC=Math.sqrt(x*AB),BC=Math.sqrt(y*AB);
  const P=sc([[0,0],[AB,0],[x,h]],46,28);const D=[P[2][0],P[0][1]];
  const svg=SVG(Pg(P)+Ln(P[2][0],P[2][1],D[0],D[1],'dsh')+rtm(D,P[0],P[2],8)+rtm(P[2],P[0],P[1])+T(P[2][0],P[2][1]-8,'C')+T(P[0][0]-8,P[0][1]+14,'A','end')+T(P[1][0]+8,P[1][1]+14,'B','start')+T(D[0],D[1]+16,'D')+
    T((P[0][0]+D[0])/2,P[0][1]+16,'x')+T((D[0]+P[1][0])/2,P[0][1]+16,'x + '+d)+T(D[0]+13,(P[2][1]+D[1])/2+4,String(h),'start'));
  return {topic:'9.3 Similar right triangles & geometric mean',pts:4,svg,
   text:`In right triangle ABC the right angle is at C, and CD is the altitude to the hypotenuse AB. AD = ${I('x')}, DB = ${I('x')} + ${d}, and CD = ${h}.${NOTE}<br>(a) Solve for ${I('x')}. One root of the equation is not a possible length. (b) Find AB. (c) Find AC. (d) Find BC.`,
   parts:[NI('(a) x',x),NI('(b) AB',AB),N('(c) AC',AC),N('(d) BC',BC)],
   sol:steps([`Altitude rule: ${I('CD')}\u00B2 = ${I('AD')} \u00B7 ${I('DB')}, so ${h}\u00B2 = ${I('x')}(${I('x')} + ${d}) \u2192 ${I('x')}\u00B2 + ${d}${I('x')} ${M} ${h*h} = 0 \u2192 (${I('x')} ${M} ${x})(${I('x')} + ${y}) = 0. Reject ${I('x')} = ${M}${y}. <b>${I('x')} = ${x}</b>.`,
    `${I('DB')} = ${x} + ${d} = ${y}, so ${I('AB')} = ${x} + ${y} = <b>${AB}</b>.`,
    `Leg rule: ${I('AC')}\u00B2 = ${I('AD')} \u00B7 ${I('AB')} = ${x} \u00B7 ${AB} = ${x*AB}, so ${I('AC')} = ${SQ}${x*AB} \u2248 <b>${f1(AC)}</b>.`,
    `${I('BC')}\u00B2 = ${I('DB')} \u00B7 ${I('AB')} = ${y} \u00B7 ${AB} = ${y*AB}, so ${I('BC')} = ${SQ}${y*AB} \u2248 <b>${f1(BC)}</b>. Check: ${x*AB} + ${y*AB} = ${AB*AB} = ${AB}\u00B2 \u2713.`]),
   params:{kind:3,x,d,h}}}}

/* ---------- Q4  9.4 Tangent: two observation points ---------- */
function q4(R){for(;;){const a=R.int(20,38),b=R.int(a+14,62),d=R.pick([30,35,40,45,50,60,70,80,90]),e=R.pick([5,5.5,6]);
  const x2=d*tan(a)/(tan(b)-tan(a)),hh=x2*tan(b),tot=hh+e,los=(x2+d)/cos(a);if(hh<25||hh>200)continue;
  const W=x2+d,P=sc([[-W,0],[-x2,0],[0,0],[0,hh]],30,26);
  const svg=SVG(Ln(P[0][0]-10,P[0][1],P[2][0]+16,P[2][1])+Ln(P[2][0],P[2][1],P[3][0],P[3][1])+Ln(P[0][0],P[0][1],P[3][0],P[3][1],'dsh')+Ln(P[1][0],P[1][1],P[3][0],P[3][1],'dsh')+rtm(P[2],P[0],P[3],8)+Dot(P[0][0],P[0][1])+Dot(P[1][0],P[1][1])+
    arc(P[0][0],P[0][1],P[2][0],P[2][1],P[3][0],P[3][1],36)+alab(P[0][0],P[0][1],P[2][0],P[2][1],P[3][0],P[3][1],a+DEG,52)+arc(P[1][0],P[1][1],P[2][0],P[2][1],P[3][0],P[3][1],24)+alab(P[1][0],P[1][1],P[2][0],P[2][1],P[3][0],P[3][1],b+DEG,40)+
    T(P[0][0],P[0][1]+16,'P')+T(P[1][0],P[1][1]+16,'Q')+T((P[0][0]+P[1][0])/2,P[0][1]+33,d+' ft','middle','sm')+T(P[2][0]-8,(P[2][1]+P[3][1])/2,'tower','end','sm'),178);
  return {topic:'9.4 Tangent ratio (two observation points)',pts:4,svg,
   text:`From point P on level ground, the angle of elevation to the top of a tower is ${a}${DEG}. Walking ${d} ft straight toward the tower to point Q, the angle of elevation is ${b}${DEG}. The observer's eyes are ${e} ft above the ground at both points.${NOTE}<br>(a) How far is Q from the base of the tower? (b) How far above eye level is the top of the tower? (c) How tall is the tower? (d) How far is P from the top of the tower, along the line of sight?`,
   parts:[N('(a) distance Q to base (ft)',x2),N('(b) height above eye level (ft)',hh),N('(c) tower height (ft)',tot),N('(d) line of sight from P (ft)',los)],
   sol:steps([`Let ${I('q')} = the distance from Q to the base and ${I('h')} = the height above eye level. Then ${I('h')} = ${I('q')} tan ${b}${DEG} and ${I('h')} = (${I('q')} + ${d}) tan ${a}${DEG}.`,
    `Set them equal: ${I('q')} tan ${b}${DEG} = (${I('q')} + ${d}) tan ${a}${DEG} \u2192 ${I('q')} = ${d} tan ${a}${DEG} \u00F7 (tan ${b}${DEG} ${M} tan ${a}${DEG}) = ${d}(${tan(a).toFixed(4)}) \u00F7 (${tan(b).toFixed(4)} ${M} ${tan(a).toFixed(4)}) \u2248 <b>${f1(x2)} ft</b>.`,
    `${I('h')} = ${f1(x2)} \u00B7 tan ${b}${DEG} \u2248 <b>${f1(hh)} ft</b>. (Using the unrounded ${I('q')}: ${hh.toFixed(2)}.)`,
    `The tower is ${f1(hh)} + ${e} \u2248 <b>${f1(tot)} ft</b> tall (do not forget the eye height).`,
    `P is ${f1(x2)} + ${d} = ${f1(x2+d)} ft from the base horizontally, so cos ${a}${DEG} = ${f1(x2+d)} \u00F7 line of sight, giving <b>${f1(los)} ft</b>. (Check with sine: ${f1(hh)} \u00F7 sin ${a}${DEG} \u2248 ${f1(hh/sin(a))}.)`]),
   params:{kind:4,a,b,d,e}}}}

/* ---------- Q5  9.5 Sine/cosine with angles of depression ---------- */
function q5(R){for(;;){const H=R.int(40,150),a=R.int(34,62),b=R.int(12,a-10),same=R.f()<0.5;
  const los=H/sin(a),x1=H/tan(a),x2=H/tan(b),dist=same?x2-x1:x2+x1;if(dist<20)continue;
  const P=sc(same?[[0,0],[x2,0],[0,H]]:[[-x1,0],[x2,0],[0,H]],30,24);const T0=same?P[2]:P[2];const g0=same?P[0]:[P[2][0],P[0][1]];
  const A=same?[sc([[0,0],[x1,0],[x2,0],[0,H]],30,24)][0]:null;
  let body;
  if(same){const Q=A;body=Ln(Q[0][0]-8,Q[0][1],Q[2][0]+14,Q[2][1])+Ln(Q[0][0],Q[0][1],Q[3][0],Q[3][1])+Ln(Q[3][0],Q[3][1],Q[1][0],Q[1][1],'dsh')+Ln(Q[3][0],Q[3][1],Q[2][0],Q[2][1],'dsh')+Ln(Q[3][0],Q[3][1],Q[3][0]+Math.min(120,Q[2][0]-Q[0][0]+10),Q[3][1],'dsh')+Dot(Q[1][0],Q[1][1])+Dot(Q[2][0],Q[2][1])+
     arc(Q[3][0],Q[3][1],Q[3][0]+60,Q[3][1],Q[1][0],Q[1][1],34)+alab(Q[3][0],Q[3][1],Q[3][0]+60,Q[3][1],Q[1][0],Q[1][1],a+DEG,52)+T(Q[1][0],Q[1][1]+15,'boat 1')+T(Q[2][0],Q[2][1]+15,'boat 2')+T(Q[0][0]+6,(Q[0][1]+Q[3][1])/2+16,H+' ft','start')+T(Q[3][0]+4,Q[3][1]-8,'top','start','sm')+
     T(Q[3][0]+Math.min(95,Q[2][0]-Q[0][0]-20),Q[3][1]-6,b+DEG+' to boat 2','middle','sm')}
  else{const Q=sc([[-x1,0],[0,0],[x2,0],[0,H]],30,24);body=Ln(Q[0][0]-8,Q[0][1],Q[2][0]+8,Q[2][1])+Ln(Q[1][0],Q[1][1],Q[3][0],Q[3][1])+Ln(Q[3][0],Q[3][1],Q[0][0],Q[0][1],'dsh')+Ln(Q[3][0],Q[3][1],Q[2][0],Q[2][1],'dsh')+Dot(Q[0][0],Q[0][1])+Dot(Q[2][0],Q[2][1])+
     arc(Q[3][0],Q[3][1],Q[3][0]-60,Q[3][1],Q[0][0],Q[0][1],34)+alab(Q[3][0],Q[3][1],Q[3][0]-60,Q[3][1],Q[0][0],Q[0][1],a+DEG,52)+arc(Q[3][0],Q[3][1],Q[3][0]+60,Q[3][1],Q[2][0],Q[2][1],34)+alab(Q[3][0],Q[3][1],Q[3][0]+60,Q[3][1],Q[2][0],Q[2][1],b+DEG,52)+Ln(Q[0][0],Q[3][1],Q[2][0],Q[3][1],'dsh')+
     T(Q[0][0],Q[0][1]+15,'boat 1')+T(Q[2][0],Q[2][1]+15,'boat 2')+T(Q[1][0]+8,(Q[1][1]+Q[3][1])/2,H+' ft','start')}
  return {topic:'9.5 Sine, cosine & angles of depression',pts:4,svg:SVG(body),
   text:`From the top of a lighthouse that stands ${H} ft above the water, the angle of depression to boat 1 is ${a}${DEG} and the angle of depression to boat 2 is ${b}${DEG}. The boats are ${same?'on the <b>same side</b> of the lighthouse, in line with it':'on <b>opposite sides</b> of the lighthouse, in line with it'}. Ignore the width of the lighthouse and use the water level as sea level.${NOTE}<br>(a) How far is boat 1 from the top of the lighthouse (line of sight)? (b) How far is boat 1 horizontally from the base? (c) How far is boat 2 horizontally from the base? (d) How far apart are the two boats?`,
   parts:[N('(a) line of sight to boat 1 (ft)',los),N('(b) boat 1 to base (ft)',x1),N('(c) boat 2 to base (ft)',x2),N('(d) distance between boats (ft)',dist)],
   sol:steps([`The angle of depression equals the angle of elevation from the boat (alternate interior angles with the horizontal). The ${H} ft height is opposite the ${a}${DEG} angle and the line of sight is the hypotenuse: sin ${a}${DEG} = ${H} \u00F7 d, so d = ${H} \u00F7 ${sin(a).toFixed(4)} \u2248 <b>${f1(los)} ft</b>.`,
    `Horizontal distance to boat 1 (adjacent leg): tan ${a}${DEG} = ${H} \u00F7 x, so x = ${H} \u00F7 ${tan(a).toFixed(4)} \u2248 <b>${f1(x1)} ft</b>. (Check: ${f1(los)} \u00B7 cos ${a}${DEG} \u2248 ${f1(los*cos(a))}.)`,
    `Boat 2: tan ${b}${DEG} = ${H} \u00F7 x, so x = ${H} \u00F7 ${tan(b).toFixed(4)} \u2248 <b>${f1(x2)} ft</b>.`,
    same?`Both boats are on the same side, so subtract: ${f1(x2)} ${M} ${f1(x1)} \u2248 <b>${f1(dist)} ft</b>.`:`The boats are on opposite sides, so add: ${f1(x1)} + ${f1(x2)} \u2248 <b>${f1(dist)} ft</b>.`]),
   params:{kind:5,H,a,b,same}}}}

/* ---------- Q6  9.6 Inverse trig: roof truss ---------- */
function q6(R){for(;;){const L=R.int(10,20),th=R.int(20,40),s=Math.round(2*L*cos(th));if(s/2>=L)continue;
  const base=dg(Math.acos(s/(2*L))),apex=180-2*base,h=Math.sqrt(L*L-s*s/4);if(h<5)continue;
  const q=R.int(2,Math.floor(h*0.75)),beam=s*(1-q/h);
  const P=sc([[0,0],[s,0],[s/2,h]],36,24);const yq=P[0][1]-(P[0][1]-P[2][1])*q/h,xl=P[0][0]+(P[2][0]-P[0][0])*q/h,xr=P[1][0]-(P[1][0]-P[2][0])*q/h;
  const svg=SVG(Pg(P)+Ln(xl,yq,xr,yq,'dsh')+lab(P,0,2,String(L),14)+lab(P,2,1,String(L),14)+lab(P,0,1,'span = '+s,14)+arc(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],26)+alab(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],'?',42)+Ln((xl+xr)/2,yq,(xl+xr)/2,P[0][1],'dsh')+T((xl+xr)/2+5,(yq+P[0][1])/2+4,q+' ft','start','sm'));
  return {topic:'9.6 Solving right triangles (inverse trig)',pts:4,svg,
   text:`A roof truss is an isosceles triangle with two rafters of length ${L} ft each and a horizontal base (span) of ${s} ft. A horizontal tie beam is fixed ${q} ft above the base, between the two rafters.${NOTE}<br>(a) Find the angle each rafter makes with the base. (b) Find the angle at the peak. (c) Find the height of the peak above the base. (d) Find the length of the tie beam.`,
   parts:[N('(a) base angle (\u00B0)',base),N('(b) peak angle (\u00B0)',apex),N('(c) peak height (ft)',h),N('(d) tie beam length (ft)',beam)],
   sol:steps([`The altitude from the peak bisects the base, forming two right triangles with hypotenuse ${L} and bottom leg ${s/2}. cos ${I('A')} = ${s/2} \u00F7 ${L}, so ${I('A')} = cos\u207B\u00B9(${(s/2/L).toFixed(4)}) \u2248 <b>${f1(base)}${DEG}</b>.`,
    `The three angles add to 180${DEG}: 180 ${M} 2(${base.toFixed(2)}) \u2248 <b>${f1(apex)}${DEG}</b>. (A common slip is to double 90 ${M} ${f1(base)} or to round ${I('A')} first: use the unrounded ${base.toFixed(3)}${DEG}.)`,
    `Height = ${SQ}(${L}\u00B2 ${M} ${s/2}\u00B2) = ${SQ}${(L*L-s*s/4).toFixed(2)} \u2248 <b>${f1(h)} ft</b>. (Same as ${L} sin ${f1(base)}${DEG} \u2248 ${f1(L*sin(base))}.)`,
    `The small triangle above the beam is similar to the whole truss, with height ${f1(h)} ${M} ${q} = ${(h-q).toFixed(2)}. Beam = ${s} \u00B7 (${(h-q).toFixed(2)} \u00F7 ${h.toFixed(2)}) \u2248 <b>${f1(beam)} ft</b>. (Rounding the height to ${f1(h)} first can shift this answer, so keep the exact value.)`]),
   params:{kind:6,L,s,q}}}}

/* ---------- Q7  9.5-9.6 Ramp with a safety limit ---------- */
function q7(R){for(;;){const hb=R.pick([2.5,3,3.5,4,4.5,5]),lim=R.pick([12,15,18,20]),L=R.int(8,22);if(hb>=L)continue;
  const ang=dg(Math.asin(hb/L));if(ang<8||ang>30||Math.abs(ang-lim)<1.5)continue;
  const run=Math.sqrt(L*L-hb*hb),ok=ang<=lim,minL=hb/sin(lim);
  const P=sc([[0,0],[run,0],[run,hb]],40,28);
  const svg=SVG(Pg(P)+rtm(P[1],P[0],P[2])+lab(P,0,2,L+' ft',14)+lab(P,1,2,hb+' ft',16)+arc(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],30)+alab(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],'?',48)+T((P[0][0]+P[1][0])/2,P[0][1]+17,'run = ?'));
  return {topic:'9.5\u20139.6 Sine, cosine & inverse trig (ramp)',pts:4,svg,
   text:`A loading ramp ${L} ft long reaches the bed of a truck that is ${hb} ft above the ground. A safety rule says a ramp may not rise at an angle steeper than ${lim}${DEG} with the ground.${NOTE}<br>(a) Find the angle the ramp makes with the ground. (b) Find the horizontal distance from the foot of the ramp to the truck. (c) Does this ramp meet the safety rule? (d) What is the shortest ramp length that would meet the rule for this truck bed?`,
   parts:[N('(a) ramp angle (\u00B0)',ang),N('(b) horizontal distance (ft)',run),MC('(c) safety rule',['Yes, it meets the rule','No, it is too steep'],ok?0:1),N('(d) shortest allowed ramp (ft)',minL)],
   sol:steps([`The ramp is the hypotenuse and the bed height is opposite the angle: sin ${I('\u03B8')} = ${hb} \u00F7 ${L} = ${(hb/L).toFixed(4)}, so ${I('\u03B8')} = sin\u207B\u00B9(${(hb/L).toFixed(4)}) \u2248 <b>${f1(ang)}${DEG}</b>.`,
    `Run = ${SQ}(${L}\u00B2 ${M} ${hb}\u00B2) = ${SQ}${(L*L-hb*hb).toFixed(2)} \u2248 <b>${f1(run)} ft</b>. (Check: ${hb} \u00F7 tan ${f1(ang)}${DEG} \u2248 ${f1(hb/tan(ang))}.)`,
    `${f1(ang)}${DEG} is ${ok?'at most':'more than'} ${lim}${DEG}, so the answer is <b>${ok?'yes, it meets the rule':'no, it is too steep'}</b>.`,
    `At the limit, sin ${lim}${DEG} = ${hb} \u00F7 ${I('L')}, so ${I('L')} = ${hb} \u00F7 ${sin(lim).toFixed(4)} \u2248 <b>${f1(minL)} ft</b>. ${ok?`(Our ${L} ft ramp is already longer than this.)`:`(Our ${L} ft ramp is too short; a longer ramp is a gentler ramp.)`}`]),
   params:{kind:7,hb,lim,L}}}}

/* ---------- Q8  9.7 Law of Sines: the ambiguous case ---------- */
function q8(R){for(;;){const A=R.int(24,52),b=R.int(14,40),h=b*sin(A),a=r1(h+R.pick([0.3,0.4,0.5,0.6,0.7])*(b-h));
  if(a-h<0.8||b-a<0.8)continue;
  const B1=dg(Math.asin(b*sin(A)/a)),B2=180-B1,C1=180-A-B1,C2=180-A-B2;if(C2<=1)continue;
  const c1=a*sin(C1)/sin(A),c2=a*sin(C2)/sin(A),cmax=Math.max(c1,c2);
  const cx=b*cos(A),hx=Math.sqrt(a*a-h*h);const P=sc([[0,0],[cx+hx,0],[cx,h],[cx-hx,0]],34,26); /* A, B1, C, B2 */
  const svg=SVG(Ln(P[0][0],P[0][1],P[1][0]+8,P[1][1])+Ln(P[0][0],P[0][1],P[2][0],P[2][1])+Ln(P[2][0],P[2][1],P[1][0],P[1][1])+Ln(P[2][0],P[2][1],P[3][0],P[3][1],'dsh')+
    T(P[0][0]-8,P[0][1]+14,'A','end')+T(P[2][0],P[2][1]-8,'C')+T(P[1][0],P[1][1]+16,'B\u2081')+T(P[3][0],P[3][1]+16,'B\u2082')+arc(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],24)+alab(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],A+DEG,40)+
    lab([P[0],P[2],P[1]],0,1,'b = '+b,14,[P[1][0],P[1][1]+60])+T((P[2][0]+P[1][0])/2+13,(P[2][1]+P[1][1])/2,'a = '+a,'start','sm'));
  return {topic:'9.7 Law of Sines (ambiguous case)',pts:4,svg,
   text:`In ${TRI}ABC, m${ANG}A = ${A}${DEG}, side ${I('a')} = BC = ${a}, and side ${I('b')} = AC = ${b}. Sketch the triangle(s) before you compute.${NOTE}<br>(a) How many different triangles satisfy these measurements? (b) Find the acute possible value of m${ANG}B. (c) Find the obtuse possible value of m${ANG}B. (d) Find the <b>longer</b> of the possible lengths of side ${I('c')} = AB.`,
   parts:[MC('(a) number of triangles',['No triangle','Exactly one triangle','Two triangles'],2),N('(b) acute m\u2220B (\u00B0)',B1),N('(c) obtuse m\u2220B (\u00B0)',B2),N('(d) longer side c',cmax)],
   sol:steps([`${I('a')} &lt; ${I('b')} and ${I('a')} is longer than the height ${I('b')} sin ${A}${DEG} = ${b} \u00B7 ${sin(A).toFixed(4)} = ${h.toFixed(2)}. Since ${h.toFixed(2)} &lt; ${a} &lt; ${b}, side ${I('a')} can swing to two places on the base: <b>two triangles</b>.`,
    `Law of Sines: sin ${I('B')} = ${b} sin ${A}${DEG} \u00F7 ${a} = ${(b*sin(A)/a).toFixed(4)}. The calculator gives the acute value ${I('B')}\u2081 = <b>${f1(B1)}${DEG}</b>.`,
    `The other solution is the supplement: ${I('B')}\u2082 = 180${DEG} ${M} ${B1.toFixed(2)}${DEG} \u2248 <b>${f1(B2)}${DEG}</b>. (Check it fits: ${A}${DEG} + ${f1(B2)}${DEG} = ${f1(A+B2)}${DEG} &lt; 180${DEG} \u2713.)`,
    `Triangle 1: ${I('C')} = 180 ${M} ${A} ${M} ${B1.toFixed(2)} = ${C1.toFixed(2)}${DEG}, so ${I('c')} = ${a} sin ${C1.toFixed(2)}${DEG} \u00F7 sin ${A}${DEG} \u2248 ${f1(c1)}. Triangle 2: ${I('C')} = ${C2.toFixed(2)}${DEG}, so ${I('c')} \u2248 ${f1(c2)}. The longer length is <b>${f1(cmax)}</b>.`]),
   params:{kind:8,A,a,b}}}}

/* ---------- Q9  9.7 Law of Cosines: navigation with bearings ---------- */
function q9(R){for(;;){const t1=R.int(0,359),phi=R.int(40,140),d1=R.int(20,60),d2=R.int(20,60);if(d1===d2)continue;
  const swap=R.f()<0.5;const tA=swap?mod360(t1+phi):t1,tB=swap?t1:mod360(t1+phi),dA=swap?d2:d1,dB=swap?d1:d2;
  const AB=Math.sqrt(dA*dA+dB*dB-2*dA*dB*cos(phi)),angA=dg(Math.acos((dA*dA+AB*AB-dB*dB)/(2*dA*AB)));
  const bClock=mod360(tB-tA)<180;const brg=mod360(tA+180+(bClock?-angA:angA));
  const raw=Math.abs(tB-tA);
  const ax=dA*sin(tA),ay=dA*cos(tA),bx=dB*sin(tB),by=dB*cos(tB);const S=sc([[0,0],[ax,ay],[bx,by],[0,Math.max(dA,dB)*0.75]],40,22);
  const svg=SVG(Ln(S[0][0],S[0][1],S[3][0],S[3][1],'dsh')+Ln(S[0][0],S[0][1],S[1][0],S[1][1])+Ln(S[0][0],S[0][1],S[2][0],S[2][1])+Ln(S[1][0],S[1][1],S[2][0],S[2][1],'dsh')+Dot(S[0][0],S[0][1])+Dot(S[1][0],S[1][1])+Dot(S[2][0],S[2][1])+
    T(S[3][0],S[3][1]-6,'N')+T(S[0][0]+(S[0][0]<140?-8:8),S[0][1]+15,'Port',S[0][0]<140?'end':'start')+T(S[1][0]+(S[1][0]>=S[0][0]?10:-10),S[1][1]+(S[1][1]<S[0][1]?-6:14),'A',S[1][0]>=S[0][0]?'start':'end')+T(S[2][0]+(S[2][0]>=S[0][0]?10:-10),S[2][1]+(S[2][1]<S[0][1]?-6:14),'B',S[2][0]>=S[0][0]?'start':'end'));
  const pad=n=>String(n).padStart(3,'0');
  const rule=bClock?`From port, ship B's bearing is ${mod360(tB-tA)}${DEG} clockwise of ship A's, so seen from A, B lies on the clockwise side of the line back to port: bearing = (${tA} + 180) ${M} ${I('A')}.`:`From port, ship B's bearing is ${mod360(tA-tB)}${DEG} counterclockwise of ship A's, so seen from A, B lies on the counterclockwise side of the line back to port: bearing = (${tA} + 180) + ${I('A')}.`;
  return {topic:'9.7 Law of Cosines & Sines (navigation)',pts:4,svg,
   text:`Two ships leave the same port at the same time and sail straight lines. Ship A sails ${dA} km on a bearing of ${pad(tA)}${DEG}. Ship B sails ${dB} km on a bearing of ${pad(tB)}${DEG}. (Bearings are measured clockwise from north.)${NOTE}<br>(a) Find the angle between their two courses at the port. (b) How far apart are the ships? (c) Find m${ANG}A in the triangle formed by the port and the two ships (the angle at ship A). (d) What is the bearing from ship A to ship B?`,
   parts:[NI('(a) angle between courses (\u00B0)',phi),N('(b) distance apart (km)',AB),N('(c) m\u2220A (\u00B0)',angA),N('(d) bearing from A to B (\u00B0)',brg)],
   sol:steps([`The bearings differ by ${raw}${DEG}${raw>180?`, but the angle between two courses is the smaller one: 360 ${M} ${raw} = `:`, `}<b>${phi}${DEG}</b>.`,
    `Law of Cosines (two sides and the included angle): ${I('d')}\u00B2 = ${dA}\u00B2 + ${dB}\u00B2 ${M} 2(${dA})(${dB}) cos ${phi}${DEG} = ${(dA*dA+dB*dB-2*dA*dB*cos(phi)).toFixed(2)}, so ${I('d')} \u2248 <b>${f1(AB)} km</b>.`,
    `Angle at A is opposite side ${dB} (the port-to-B course). Use the Law of Cosines for the angle: cos ${I('A')} = (${dA}\u00B2 + ${f1(AB)}\u00B2 ${M} ${dB}\u00B2) \u00F7 (2 \u00B7 ${dA} \u00B7 ${f1(AB)}) \u2192 ${I('A')} \u2248 <b>${f1(angA)}${DEG}</b>. (The Law of Sines would only report ${f1(dg(Math.asin(Math.min(1,dB*sin(phi)/AB))))}${DEG}; the angle can be obtuse, so the Law of Cosines is safer. Here the ${angA>90?'angle is obtuse, so the Law of Sines value is wrong':'angle is acute, so both methods agree'}.)`,
    `The bearing from A back to port is ${tA} + 180 = ${mod360(tA+180)}${DEG}. ${rule} Bearing \u2248 <b>${f1(brg)}${DEG}</b>.`]),
   params:{kind:9,tA,tB,dA,dB}}}}

/* ---------- Q10  9.7 SAS: third side, area, obtuse largest angle, altitude ---------- */
function q10(R){const wantObt=R.f()<0.5;for(;;){const a=R.int(30,90),b=R.int(30,90),C=R.int(40,100);if(a===b)continue;
  const c=Math.sqrt(a*a+b*b-2*a*b*cos(C));if(Math.max(a,b)<=c)continue;
  const big=Math.max(a,b),bigName=a>b?'A':'B';const cosL=(a>b?(b*b+c*c-a*a)/(2*b*c):(a*a+c*c-b*b)/(2*a*c));const L=dg(Math.acos(cosL));
  if((L>90)!==wantObt)continue;
  const area=0.5*a*b*sin(C),alt=2*area/big;
  const P=sc([[0,0],[a,0],[b*cos(C),b*sin(C)]],40,24);
  const svg=SVG(Pg(P)+T(P[0][0]-8,P[0][1]+14,'C','end')+T(P[1][0]+8,P[1][1]+14,'B','start')+T(P[2][0],P[2][1]-8,'A')+lab(P,0,1,'a = '+a,16)+lab(P,0,2,'b = '+b,16)+arc(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],22)+alab(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],C+DEG,40)+lab(P,1,2,'c = ?',16));
  const sineVal=bigName==='A'?dg(Math.asin(Math.min(1,a*sin(C)/c))):dg(Math.asin(Math.min(1,b*sin(C)/c)));
  return {topic:'9.7 Law of Cosines, area & angles',pts:4,svg,
   text:`A triangular lot has sides BC = ${a} m and AC = ${b} m with m${ANG}C = ${C}${DEG}.${NOTE}<br>(a) Find the length of the third side AB. (b) Find the area of the lot. (c) Find the measure of the <b>largest</b> angle of the triangle. (d) Find the shortest altitude of the triangle.`,
   parts:[N('(a) AB (m)',c),N('(b) area (m\u00B2)',area),N('(c) largest angle (\u00B0)',L),N('(d) shortest altitude (m)',alt)],
   sol:steps([`Two sides and the included angle: ${I('c')}\u00B2 = ${a}\u00B2 + ${b}\u00B2 ${M} 2(${a})(${b}) cos ${C}${DEG} = ${(c*c).toFixed(2)}, so ${I('c')} \u2248 <b>${f1(c)} m</b>.`,
    `Area = \u00BD ${I('ab')} sin ${I('C')} = \u00BD(${a})(${b}) sin ${C}${DEG} \u2248 <b>${f1(area)} m\u00B2</b>.`,
    `The largest angle is opposite the longest side. Sides are ${a}, ${b}, ${f1(c)}, so the longest is ${big} and its angle is ${ANG}${bigName}. Use the Law of Cosines: cos ${I(bigName)} = ${a>b?`(${b}\u00B2 + ${f1(c)}\u00B2 ${M} ${a}\u00B2) \u00F7 (2 \u00B7 ${b} \u00B7 ${f1(c)})`:`(${a}\u00B2 + ${f1(c)}\u00B2 ${M} ${b}\u00B2) \u00F7 (2 \u00B7 ${a} \u00B7 ${f1(c)})`} = ${cosL.toFixed(4)} \u2192 <b>${f1(L)}${DEG}</b>. ${L>90?`(The Law of Sines would give the acute value ${f1(sineVal)}${DEG} and miss the obtuse angle ${f1(180-sineVal)}${DEG}.)`:`(Sine would also work here since the angle is acute: ${f1(sineVal)}${DEG}.)`}`,
    `The shortest altitude falls on the longest side (${big}): area = \u00BD \u00B7 ${big} \u00B7 ${I('h')} \u2192 ${I('h')} = 2(${area.toFixed(2)}) \u00F7 ${big} \u2248 <b>${f1(alt)} m</b>.`]),
   params:{kind:10,a,b,C}}}}

function makeTest(seed){const R=rng(seed*7919+13);return [q1,q2,q3,q4,q5,q6,q7,q8,q9,q10].map((g,i)=>{const q=g(R);q.n=i+1;return q})}
const totalOf=T=>T.reduce((s,q)=>s+q.parts.reduce((a,p)=>a+p.pts,0),0);
const api={makeTest,totalOf,rng};
if(typeof module==='object'&&module.exports)module.exports=api;else root.GEO9=api;
})(typeof self!=='undefined'?self:this);
