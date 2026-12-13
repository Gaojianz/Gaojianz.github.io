/* MT Learning Center: McDougal Littell Geometry Series 3 Midyear (30 Q) + Final (25 Q). Fixed questions, fixed order. */
(function(root){
'use strict';
const DEG='\u00B0',ANG='\u2220',TRI='\u25B3',SQ='\u221A',PI='\u03C0',M='\u2212';
const f2=v=>Math.round(v*10)/10;
const T=(x,y,s,a,c)=>'<text x="'+f2(x)+'" y="'+f2(y)+'" text-anchor="'+(a||'middle')+'" class="'+(c||'')+'">'+String(s).replace(/<i>/g,'<tspan font-style="italic">').replace(/<\/i>/g,'</tspan>')+'</text>';
const Ln=(a,b,c)=>'<line x1="'+f2(a[0])+'" y1="'+f2(a[1])+'" x2="'+f2(b[0])+'" y2="'+f2(b[1])+'" class="'+(c||'')+'"/>';
const Pg=(p,c)=>'<polygon points="'+p.map(q=>f2(q[0])+','+f2(q[1])).join(' ')+'" class="'+(c||'')+'"/>';
const Dot=p=>'<circle cx="'+f2(p[0])+'" cy="'+f2(p[1])+'" r="3" class="pt"/>';
const Cir=(c,r,cl)=>'<circle cx="'+f2(c[0])+'" cy="'+f2(c[1])+'" r="'+f2(r)+'" class="'+(cl||'')+'"/>';
const SVG=(b,h)=>'<svg viewBox="0 0 280 '+(h||170)+'" class="dg" role="img" xmlns="http://www.w3.org/2000/svg">'+b+'</svg>';
const rad=d=>d*Math.PI/180;
const pol=(c,r,deg)=>[c[0]+r*Math.cos(rad(deg)),c[1]-r*Math.sin(rad(deg))];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,k)=>[a[0]*k,a[1]*k];
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const nrm=a=>{const l=Math.hypot(a[0],a[1]);return [a[0]/l,a[1]/l]};
function inter(p,u,q,v){const det=u[0]*(-v[1])-u[1]*(-v[0]),d=sub(q,p);const s=(d[0]*(-v[1])-d[1]*(-v[0]))/det;return add(p,mul(u,s))}
const lab=(p,s,dx,dy,c)=>T(p[0]+(dx||0),p[1]+(dy||0),s,'middle',c);
const steps=a=>'<ol class="steps">'+a.map(s=>'<li>'+s+'</li>').join('')+'</ol>';
const I=s=>'<i>'+s+'</i>';
const ASN=['A \u2014 Always true','S \u2014 Sometimes true','N \u2014 Never true'];
const AI={A:0,S:1,N:2};
const Q=[];
function mc(sec,n,text,choices,ansLetter,sol,svg){Q.push({sec,n,id:sec+n,text,choices,ans:'abcde'.indexOf(ansLetter),letters:'abcde',sol:steps(sol),svg:svg||''})}
function asn(sec,n,text,ans,sol,svg){Q.push({sec,n,id:sec+n,text,choices:ASN,ans:AI[ans],letters:'ASN',sol:steps(sol),svg:svg||'',asn:true})}

/* ---------- figures ---------- */
function figM5(){const P=[140,140];const rays=[[138,'B'],[96,'C'],[54,'D'],[27,'E']];
  let b=Ln([20,140],[260,140])+Dot(P)+lab(P,'P',0,18)+T(20,132,'A')+T(260,132,'F');
  rays.forEach(r=>{const e=pol(P,112,r[0]);b+=Ln(P,e)+lab(pol(P,124,r[0]),r[1],0,5)});return SVG(b,160)}
function figM6(){const A=[60,150],D=[180,150],B=[100,20],C=[220,20];
  const aA=Math.atan2(130,40)*180/Math.PI,aD=180-aA;
  const u1=[Math.cos(rad(aA/3)),-Math.sin(rad(aA/3))],u2=[Math.cos(rad(2*aA/3)),-Math.sin(rad(2*aA/3))];
  const v1=[-Math.cos(rad(aD/3)),-Math.sin(rad(aD/3))],v2=[-Math.cos(rad(2*aD/3)),-Math.sin(rad(2*aD/3))];
  const X1=inter(A,u1,D,v1),X2=inter(A,u2,D,v2);
  let b=Pg([A,B,C,D])+Ln(A,X2,'dsh')+Ln(D,X2,'dsh')+Ln(A,X1,'dsh')+Ln(D,X1,'dsh');
  b+=lab(A,'A',-10,12)+lab(B,'B',-8,-6)+lab(C,'C',8,-6)+lab(D,'D',10,12)+lab(X1,I('x'),0,-8,'sm')+lab(X2,I('y'),0,20,'sm');
  return SVG(b,170)}
function figM12(){const s=46,V=[130,95],W=[130,141];let pent=[V,W],hex=[V,W];
  // pentagon to the left (CCW walk W->V ... ), hexagon to the right
  function poly(start,second,n,turnSign){const pts=[start,second];let dir=Math.atan2(second[1]-start[1],second[0]-start[0]);let cur=second;
    for(let i=0;i<n-2;i++){dir+=turnSign*2*Math.PI/n;cur=[cur[0]+s*Math.cos(dir),cur[1]+s*Math.sin(dir)];pts.push(cur)}return pts}
  pent=poly(V,W,5,1);hex=poly(V,W,6,-1);
  let b=Pg(pent)+Pg(hex)+Dot(V);
  const pv=pent[pent.length-1],hv=hex[hex.length-1];
  const a1=Math.atan2(-(pv[1]-V[1]),pv[0]-V[0]),a2=Math.atan2(-(hv[1]-V[1]),hv[0]-V[0]);
  const r=22,p1=[V[0]+r*Math.cos(a1),V[1]-r*Math.sin(a1)],p2=[V[0]+r*Math.cos(a2),V[1]-r*Math.sin(a2)];
  b+='<path d="M'+f2(p2[0])+','+f2(p2[1])+' A'+r+','+r+' 0 0 0 '+f2(p1[0])+','+f2(p1[1])+'" class="mk"/>';
  b+=T(V[0],V[1]-30,'?','middle','sm')+T(80,125,'pentagon','middle','sm')+T(185,125,'hexagon','middle','sm');
  return SVG(b,185)}
function figM14(){const k=18,o=[77,150],p=(x,y)=>[o[0]+k*x,o[1]-k*y];
  const P=p(3,0),Qp=p(0,4),R=p(3,7),S=p(7,4);
  let b=Pg([p(0,0),p(7,0),p(7,7),p(0,7)])+Pg([P,Qp,R,S],'dsh')+[P,Qp,R,S].map(Dot).join('');
  b+=lab(P,'P',0,15)+lab(Qp,'Q',-11,4)+lab(R,'R',0,-7)+lab(S,'S',11,4);
  b+=T(o[0]+k*1.5,o[1]+14,'3','middle','sm')+T(o[0]+k*5,o[1]+14,'4','middle','sm')+T(o[0]+k*1.5,o[1]-k*7-5,'3','middle','sm')+T(o[0]+k*5,o[1]-k*7-5,'4','middle','sm');
  b+=T(o[0]-8,o[1]-k*5.5,'3','end','sm')+T(o[0]-8,o[1]-k*2,'4','end','sm')+T(o[0]+k*7+8,o[1]-k*5.5,'3','start','sm')+T(o[0]+k*7+8,o[1]-k*2,'4','start','sm');
  return SVG(b,175)}
function figM18(){const k=8,o=[190,150],p=(x,y)=>[o[0]+k*x,o[1]-k*y];const B=p(-12,0),A=p(0,16),O=p(0,0),P=p(0,6);
  let b=Ln(p(-15,0),p(4,0),'ax')+Ln(p(0,-1),p(0,18),'ax')+Pg([B,A,O])+Ln(B,P,'dsh')+[B,A,O,P].map(Dot).join('');
  b+=lab(B,'B(\u221212, 0)',0,16)+lab(A,'A(0, 16)',34,5)+lab(O,'O',10,14)+lab(P,'P',10,4);return SVG(b,175)}
function figM19(){const A=[50,135],B=[230,135],C=[105,40];
  let b=Pg([A,B,C])+lab(lerp(A,C,.5),'5',-12,0)+lab(lerp(B,C,.5),'8',14,0)+lab(lerp(A,B,.5),'2'+I('x')+' + 9',0,18);return SVG(b,165)}
function figF8(){const k=13,o=[30,140],p=(x,y)=>[o[0]+k*x,o[1]-k*y];const B=p(0,0),D=p(17,0),A=p(128/34,Math.sqrt(64-Math.pow(128/34,2))),C=p(5,0);
  let b=Pg([A,B,D])+Ln(A,C,'dsh')+[A,B,C,D].map(Dot).join('')+lab(A,'A',0,-8)+lab(B,'B',-8,14)+lab(C,'C',0,16)+lab(D,'D',8,14);
  b+=lab(lerp(A,B,.5),'8',-10,-2,'sm')+lab(lerp(A,D,.5),'15',8,-6,'sm')+lab(lerp(B,C,.5),'5',0,14,'sm')+lab(lerp(C,D,.5),'12',0,14,'sm');return SVG(b,160)}
function figF10(){const k=22,o=[30,140],p=(x,y)=>[o[0]+k*x,o[1]-k*y];
  const A=[0,0],B=[10,0],C=[7,5],D=[2,5];const bis=(P,Q1,R1)=>{const u=nrm(sub(Q1,P)),v=nrm(sub(R1,P));return [P,add(u,v)]};
  const bA=bis(A,B,D),bB=bis(B,C,A),bC=bis(C,D,B),bD=bis(D,A,C);const I2=(r1,r2)=>inter(r1[0],r1[1],r2[0],r2[1]);
  const V=[I2(bA,bB),I2(bB,bC),I2(bC,bD),I2(bD,bA)];
  let b=Pg([A,B,C,D].map(q=>p(...q)));
  [[A,V[0]],[B,V[0]],[B,V[1]],[C,V[2]],[D,V[2]],[A,V[3]],[C,V[1]],[D,V[3]]].forEach(s=>b+=Ln(p(...s[0]),p(...s[1]),'dsh'));
  b+=Pg(V.map(q=>p(...q)),'');b+=lab(p(...V[0]),I('x'),0,-7,'sm')+lab(p(...V[2]),I('y'),0,15,'sm');
  b+=lab(p(...A),'A',-8,12)+lab(p(...B),'B',8,12)+lab(p(...C),'C',8,-4)+lab(p(...D),'D',-8,-4);return SVG(b,165)}
function figF11(){const A=[30,135],B=[200,135],D=pol(A,110,55),C=add(D,[170,0]);
  let b=Pg([A,B,C,D])+lab(lerp(A,B,.5),'10',0,16)+lab(lerp(A,D,.5),'8',-12,0);
  b+='<path d="M'+f2(A[0]+24)+','+A[1]+' A24,24 0 0 0 '+f2(pol(A,24,55)[0])+','+f2(pol(A,24,55)[1])+'" class="mk"/>'+T(A[0]+32,A[1]-10,I('y')+DEG,'start','sm');return SVG(b,160)}
function figF13(){const k=4.2,o=[105,95],p=(x,y)=>[o[0]+k*x,o[1]-k*y];const R=18;
  const F=[R*Math.cos(rad(15)),R*Math.sin(rad(15))],E=[R*Math.cos(rad(125)),R*Math.sin(rad(125))],G=[F[0],-F[1]],Dd=[E[0],-E[1]];
  const t=-E[1]/(F[1]-E[1]),P=[E[0]+t*(F[0]-E[0]),0];const rs=6.5,dc=rs/Math.sin(rad(20)),Cs=[P[0]-dc,0];
  const Bt=[Cs[0]+rs*Math.cos(rad(70)),rs*Math.sin(rad(70))],Ct=[Bt[0],-Bt[1]],A=[Cs[0]-rs,0];
  let b=Cir(p(0,0),R*k)+Cir(p(...Cs),rs*k)+Ln(p(...P),p(...E))+Ln(p(...P),p(...Dd));
  b+=[P,E,Dd,F,G,Bt,Ct,A].map(q=>Dot(p(...q))).join('');
  b+=lab(p(...P),'P',9,4)+lab(p(...E),'E',-8,-6)+lab(p(...Dd),'D',-8,14)+lab(p(...F),'F',2,-8)+lab(p(...G),'G',2,16)+lab(p(...Bt),'B',-4,-7)+lab(p(...Ct),'C',-4,16)+lab(p(...A),'A',-9,4);
  return SVG(b,190)}
function figF14(){const k=8.5,o=[30,150],p=(x,y)=>[o[0]+k*x,o[1]-k*y];const P=[0,0],R=[26,0],Qq=[9,15];const t=16.5/19.5;
  const S=lerp(Qq,P,t),Tt=lerp(Qq,R,t);let b=Pg([P,Qq,R].map(q=>p(...q)))+Ln(p(...S),p(...Tt));
  b+=lab(p(...P),'P',-8,12)+lab(p(...Qq),'Q',0,-7)+lab(p(...R),'R',8,12)+lab(p(...S),'S',-9,2)+lab(p(...Tt),'T',9,2);
  b+=lab(p(...lerp(P,R,.5)),'26',0,16,'sm')+lab(p(...lerp(S,Tt,.5)),'22',0,-5,'sm')+lab(p(...lerp(Qq,S,.45)),'QS = '+I('x')+' + 6',36,4,'sm')+lab(p(...lerp(Qq,P,.3)),'QP = '+I('x')+' + 9',-46,0,'sm');
  return SVG(b,170)}
function figF15(){const k=10,o=[140,20],p=(x,y)=>[o[0]+k*x,o[1]+k*y];const L=p(-2,0),Rr=p(2,0),V=p(0,12),l2=p(-1.5,3),r2=p(1.5,3);
  let b=Pg([L,Rr,V])+'<ellipse cx="'+o[0]+'" cy="'+o[1]+'" rx="20" ry="4" class="mk"/>'+Pg([l2,r2,V],'fill');
  b+=Ln(l2,r2,'dsh')+T(Rr[0]+30,o[1]+4,'4 in wide','start','sm')+T(Rr[0]+30,o[1]+k*6,'12 in tall','start','sm')+T(o[0]-30,o[1]+k*1.6,'3 in','end','sm');return SVG(b,150)}
function figF16(){const k=8,o=[200,120],p=(x,y)=>[o[0]+k*x,o[1]-k*y];const X=p(-12,0);
  let b=Ln(p(-20,0),p(8,0),'ax')+Ln(p(0,-3),p(0,13),'ax')+Ln(p(-18,-6),p(1,13))+Ln(p(-18,-6/Math.sqrt(3)),p(6,18/Math.sqrt(3)*1.333/1.333*0+(-12+6)*0+ (6+12)/Math.sqrt(3)));
  b+=Dot(X)+lab(X,'\u03B8',-2,-14,'sm')+T(p(1,13)[0]+4,p(1,13)[1]+4,'steeper','start','sm')+T(140,160,'steeper: '+I('y')+' = '+I('x')+' + 12','middle','sm')+T(140,176,'flatter: '+I('y')+' = ('+SQ+'3/3)'+I('x')+' + 4'+SQ+'3','middle','sm');
  return SVG(b,185)}
function figF17(){const s=78,o=[30,150],dx=[30,-22];const P3=(x,y,z)=>[o[0]+x*s+z*dx[0],o[1]-y*s+z*dx[1]];
  const V=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]];const E=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  let b='';E.forEach(e=>b+=Ln(P3(...V[e[0]]),P3(...V[e[1]]),'ax'));
  const H=[[.5,0,0],[1,0,.5],[1,.5,1],[.5,1,1],[0,1,.5],[0,.5,0]].map(q=>P3(...q));b+=Pg(H,'dsh')+H.map(Dot).join('');
  const c=[235,85],hx=[];for(let i=0;i<6;i++)hx.push(pol(c,34,i*60));b+=Pg(hx)+Ln(hx[0],hx[3],'dsh')+T(c[0],c[1]+52,'longer diagonal','middle','sm');return SVG(b,175)}
function figF19(){const C=[40,140],A=[240,140],Bv=[40,40];const t=(Math.pow(200,2))/(Math.pow(200,2)+Math.pow(100,2));const H=lerp(A,Bv,t);
  let b=Pg([C,A,Bv])+Ln(C,H,'dsh')+'<path d="M40,128 h12 v12" class="mk"/>';
  b+=lab(lerp(C,A,.5),I('a'),0,16)+lab(lerp(C,Bv,.5),I('b'),-12,4)+lab(lerp(C,H,.5),I('h'),-4,-6,'sm')+lab(lerp(A,H,.5),I('x'),6,-6)+lab(lerp(H,Bv,.5),I('y'),6,-6)+T(150,45,I('d')+' = '+I('x')+' + '+I('y'),'middle','sm');return SVG(b,165)}

/* ---------- Section 1: Midyear ---------- */
const MY='M',FN='F';
mc(MY,1,'If two angles of one triangle are congruent to two angles of another triangle, then the remaining corresponding angles are:',['congruent','supplementary','complementary','acute','obtuse'],'a',['Each triangle\u2019s angles add to 180'+DEG+'.','Third angle = 180'+DEG+' \u2212 (same two angles), so the third angles are equal (No-Choice Theorem).','Answer: <b>a</b>.']);
mc(MY,2,'The sum of the angles in a pentadecagon is:',['540','1440','1800','2340','2700'],'d',['A pentadecagon has 15 sides.','Sum = (n \u2212 2)\u00B7180 = 13\u00B7180 = 2340.','Answer: <b>d</b>.']);
mc(MY,3,'How much larger is the arithmetic mean than the geometric mean of 18 and 50?',['4','38','32','They are the same','more than 100'],'a',['Arithmetic mean = (18 + 50)/2 = 34.','Geometric mean = '+SQ+'(18\u00B750) = '+SQ+'900 = 30.','34 \u2212 30 = 4. Answer: <b>a</b>.']);
mc(MY,4,'Consecutive angles of a quadrilateral are in a ratio 3 : 4 : 5 : 6. This implies that the quadrilateral:',['can be inscribed in a circle','is a kite','is a trapezoid','has congruent diagonals','is not convex'],'c',['3k + 4k + 5k + 6k = 360 gives k = 20, so the angles in order are 60, 80, 100, 120.','60 + 120 = 180 and 80 + 100 = 180 are consecutive pairs (same-side interior), so exactly one pair of sides is parallel.','Opposite angles 60 + 100 \u2260 180, so it is not cyclic. Answer: <b>c</b> (trapezoid).']);
mc(MY,5,'Rays PB and PC trisect '+ANG+'APD. Ray PE bisects '+ANG+'DPF. If m'+ANG+'CPE = 69, find m'+ANG+'APE.',['111','119','126','138','153'],'e',['Let each trisected part be t and each half of '+ANG+'DPF be s.','A\u2013P\u2013F is a line: 3t + 2s = 180. Also m'+ANG+'CPE = t + s = 69.','Subtract 2\u00D7(t + s = 69): t = 180 \u2212 138 = 42, so s = 27.','m'+ANG+'APE = 3t + s = 126 + 27 = 153. Answer: <b>e</b>.'],figM5());
mc(MY,6,'ABCD is a parallelogram. The angles at A and D have been trisected. Find the sum of the measures of '+I('x')+' and '+I('y')+'.',['90','120','180','140','They vary'],'c',['Consecutive angles of a parallelogram are supplementary: m'+ANG+'A + m'+ANG+'D = 180.','x is where the trisectors nearest AD meet: x = 180 \u2212 (A + D)/3 = 180 \u2212 60 = 120.','y is where the other two trisectors meet: y = 180 \u2212 2(A + D)/3 = 180 \u2212 120 = 60.','x + y = 180 no matter what the angles are. Answer: <b>c</b>.'],figM6());
mc(MY,7,'The slope of a line is \u22125/2. The line contains (5, 11) and a point whose x-coordinate is 10. Find the y-coordinate of that point.',['\u22121.5','9','7.6','7.5','23.5'],'a',['x increases by 5, so y changes by (\u22125/2)(5) = \u221212.5.','y = 11 \u2212 12.5 = \u22121.5. Answer: <b>a</b>.']);
mc(MY,8,'If two angles are supplementary to two angles that are complementary, then their sum is:',['90','180','270','360','450'],'c',['Let the complementary angles be p and q, so p + q = 90.','The other two angles are 180 \u2212 p and 180 \u2212 q.','Sum = 360 \u2212 (p + q) = 360 \u2212 90 = 270. Answer: <b>c</b>.']);
mc(MY,9,'If P is on line '+I('j')+', Q is on line '+I('k')+', and PQ is perpendicular to both '+I('j')+' and '+I('k')+', then:',[I('j')+' \u2225 '+I('k'),I('j')+' \u22A5 '+I('k'),I('j')+' and '+I('k')+' are skew','Either a, b, or c may be true','Either a or c is true'],'e',['In a plane, two lines perpendicular to the same segment are parallel.','In space, PQ can be the common perpendicular of two skew lines.','If j and k intersected, PQ would have to be perpendicular to their plane while both P and Q lie in that plane, which is impossible. So not b. Answer: <b>e</b>.']);
mc(MY,10,'Given trapezoid ABCD with AB \u2225 CD, we can conclude that:',[ANG+'A comp. '+ANG+'D',ANG+'A supp. '+ANG+'D',ANG+'A \u2245 '+ANG+'D','AC \u2245 BD','AB and BD bisect each other'],'b',['AD is a transversal of the parallel lines AB and CD.',''+ANG+'A and '+ANG+'D are same-side interior angles, so they are supplementary. Answer: <b>b</b>.']);
mc(MY,11,'Find the distance between the trisection points of the segment joining (\u22127, 10) and (5, \u22126).',['6\u2154','10','20','\u2153'+SQ+'5','6'],'a',['Length = '+SQ+'(12\u00B2 + 16\u00B2) = '+SQ+'400 = 20.','The two trisection points are one third of the segment apart: 20/3 = 6\u2154. Answer: <b>a</b>.']);
mc(MY,12,'A regular pentagon and a regular hexagon share a side. What is the regular polygon with the largest number of sides that will fit without overlap in the indicated space (the gap at the shared vertex)?',['square','pentagon','hexagon','septagon','octagon'],'d',['Gap = 360 \u2212 108 \u2212 120 = 132'+DEG+'.','Interior angles: septagon 900/7 \u2248 128.6'+DEG+' (fits), octagon 135'+DEG+' (too big).','Answer: <b>d</b> (septagon).'],figM12());
mc(MY,13,ANG+'A is supplementary to '+ANG+'B, '+ANG+'B is complementary to '+ANG+'C, and the ratio of m'+ANG+'A to m'+ANG+'C is 7 : 2. Find m'+ANG+'B.',['54'+DEG,'30'+DEG,'60'+DEG,'36'+DEG,'120'+DEG],'a',['A = 180 \u2212 B and C = 90 \u2212 B.','2(180 \u2212 B) = 7(90 \u2212 B) \u21D2 360 \u2212 2B = 630 \u2212 7B \u21D2 5B = 270.','B = 54'+DEG+'. Answer: <b>a</b>.']);
mc(MY,14,'PQRS is drawn inside a square with side 7 as shown. Find the perimeter of PQRS.',['14','7'+SQ+'2 + 10','7'+SQ+'2',''+'2'+SQ+'58','15 + 3'+SQ+'2'],'b',['Put the square on axes: P(3, 0), Q(0, 4), R(3, 7), S(7, 4).','PQ = '+SQ+'(9 + 16) = 5, QR = '+SQ+'(9 + 9) = 3'+SQ+'2, RS = '+SQ+'(16 + 9) = 5, SP = '+SQ+'(16 + 16) = 4'+SQ+'2.','Perimeter = 10 + 7'+SQ+'2. Answer: <b>b</b>.'],figM14());
mc(MY,15,'The sum of the exterior angles of a regular polygon is 360'+DEG+'. What is the name of the polygon?',['triangle','square','pentagon','hexagon','Insufficient information given'],'e',['Every convex polygon has exterior angles that add to 360'+DEG+'.','So this fact cannot tell you the number of sides. Answer: <b>e</b>.']);
mc(MY,16,'Given points P(0, 3), Q(12, 8), and R(15, 3), estimate the measure of the angle between ray PQ and ray PR to 0.1'+DEG+'.',['42.7'+DEG,'21.0'+DEG,'22.6'+DEG,'24.6'+DEG,'67.4'+DEG],'c',['Ray PR is horizontal (both points have y = 3).','Ray PQ rises 5 over 12, so tan \u03B8 = 5/12.','\u03B8 = tan\u207B\u00B9(5/12) \u2248 22.6'+DEG+'. Answer: <b>c</b>.']);
mc(MY,17,TRI+'CAT \u2245 '+TRI+'DOG, CT = 5'+I('x')+' \u2212 3, DO = 25 + '+I('x')+', AT = 3'+I('x')+', DG = '+I('y')+', and CA = '+I('y')+' + 6. Find GO.',['21','5.5','16.5','8','11'],'c',['Matching parts: CT = DG, CA = DO, AT = OG.','5x \u2212 3 = y and y + 6 = 25 + x \u21D2 5x + 3 = 25 + x \u21D2 x = 5.5.','GO = AT = 3x = 16.5. Answer: <b>c</b>.']);
mc(MY,18,'Ray BP bisects '+ANG+'ABO. Find the coordinates of point P.',['(0, 12)','(0, 10)','(0, 8)','(0, 6)','(0, 4)'],'d',['BO = 12, AO = 16, so BA = '+SQ+'(12\u00B2 + 16\u00B2) = 20.','Angle Bisector Theorem: OP/PA = BO/BA = 12/20 = 3/5.','OP = (3/8)(16) = 6, so P = (0, 6). Answer: <b>d</b>.'],figM18());
mc(MY,19,'A triangle has sides 5, 8, and 2'+I('x')+' + 9. Find the restrictions on the value of '+I('x')+'.',['\u22122 < '+I('x')+' < 4.5','\u22123 < '+I('x')+' < 2','\u22124.5 < '+I('x')+' < 7','\u221213 < '+I('x')+' < 14',I('x')+' = 1.25'],'b',['Triangle Inequality: 8 \u2212 5 < 2x + 9 < 8 + 5.','3 < 2x + 9 < 13 \u21D2 \u22126 < 2x < 4 \u21D2 \u22123 < x < 2. Answer: <b>b</b>.'],figM19());
asn(MY,20,'If two triangles are similar, the cosines of corresponding angles are equal.','A',['Similar triangles have congruent corresponding angles.','Equal angles have equal cosines. <b>Always</b>.']);
asn(MY,21,'If a theorem is true, then its converse is also true.','S',['Some converses are true (if a triangle has two congruent sides, it has two congruent angles, and conversely).','Some are false (vertical angles are congruent, but congruent angles need not be vertical). <b>Sometimes</b>.']);
asn(MY,22,'If the segments joining the midpoints of the opposite sides of a quadrilateral are perpendicular to the sides, the quadrilateral is a rectangle.','A',['If the segment joining the midpoints of AB and CD is perpendicular to both, it is the perpendicular bisector of both, so AB \u2225 CD and the figure is symmetric about that segment.','The same holds for the other pair of sides, so both pairs are parallel (a parallelogram) with a line of symmetry perpendicular to a side.','A parallelogram like that has right angles: it is a rectangle. <b>Always</b>.']);
asn(MY,23,'The sum of two sides of a triangle is half its perimeter.','N',['If a + b = (a + b + c)/2, then a + b = c.','That breaks the Triangle Inequality (a + b > c). <b>Never</b>.']);
asn(MY,24,'If two given lines are cut by a transversal so that alternate interior angles are complementary, then the given lines intersect to form an angle equal to the difference of the complementary angles.','S',['If the alternate interior angles are p and q with p \u2260 q, the lines meet and the triangle they form with the transversal has third angle |p \u2212 q| (true).','But if p = q = 45'+DEG+', the angles are complementary and also equal, so the lines are parallel and never meet.','<b>Sometimes</b>.']);
asn(MY,25,'If two lines are skew, then there exists a line that is parallel to both of the lines.','N',['Two lines parallel to the same line are parallel to each other.','Skew lines are not parallel, so no such line exists. <b>Never</b>.']);
asn(MY,26,'If two points are each equidistant from the endpoints of a segment, then the endpoints of the segment are equidistant from the two points.','S',['P and Q are on the perpendicular bisector of AB (a kite or dart APBQ).','The conclusion needs AP = AQ (and BP = BQ), which is true only in special cases, such as when APBQ is a rhombus.','<b>Sometimes</b>.']);
asn(MY,27,'If a ray bisects an exterior angle of a triangle, then it is parallel to the opposite side of the triangle.','S',['The exterior angle at C equals A + B, so each half is (A + B)/2.','The bisector is parallel to AB only when that half equals A (alternate interior angles), which means A = B.','True only for isosceles triangles with that vertex: <b>Sometimes</b>.']);
asn(MY,28,'If each leg of a right triangle is a multiple of '+I('n')+', then the hypotenuse is also a multiple of '+I('n')+'.','S',['Legs 3n and 4n give hypotenuse 5n (true).','Legs n and n give hypotenuse n'+SQ+'2, which is not a whole-number multiple of n.','<b>Sometimes</b>.']);
asn(MY,29,'An obtuse triangle is similar to an acute triangle.','N',['Similar triangles have equal corresponding angles.','An obtuse triangle has an angle over 90'+DEG+'; an acute triangle has none. <b>Never</b>.']);
asn(MY,30,'If a pair of opposite angles of a quadrilateral are complementary, then the exterior angles for the remaining pair of angles are also complementary.','A',['A + C = 90, so B + D = 360 \u2212 90 = 270.','Exterior angles: (180 \u2212 B) + (180 \u2212 D) = 360 \u2212 270 = 90.','They are complementary. <b>Always</b>.']);

/* ---------- Section 2: Final ---------- */
asn(FN,1,'If two triangles are similar, then the square of the ratio of their perimeters is equal to the ratio of their areas.','A',['Perimeters are in the scale ratio k; areas are in the ratio k\u00B2.','So (perimeter ratio)\u00B2 = area ratio. <b>Always</b>.']);
asn(FN,2,'The centroid of a triangle is located at one of the trisection points of each median.','A',['The centroid is 2/3 of the way from each vertex to the midpoint of the opposite side.','That is a trisection point of every median. <b>Always</b>.']);
asn(FN,3,'The locus of points equidistant from the endpoints of a segment in space is a line.','N',['In space, the locus is the perpendicular bisecting <b>plane</b> of the segment, not a line.','<b>Never</b>.']);
asn(FN,4,'The surface area of a sphere is three times its volume.','S',['S = 4'+PI+'r\u00B2 and V = (4/3)'+PI+'r\u00B3, so 3V = 4'+PI+'r\u00B3.','S = 3V only when r = 1. <b>Sometimes</b>.']);
asn(FN,5,'If the measure of one arc of a circle is half that of another arc, then the corresponding chord of the first arc is half the chord of the second.','N',['Chord = 2r sin(arc/2). If the arcs are \u03B8 and 2\u03B8, the chords are 2r sin(\u03B8/2) and 2r sin \u03B8 = 4r sin(\u03B8/2)cos(\u03B8/2).','Their ratio is 1/(2cos(\u03B8/2)), which is always more than 1/2 (example: a 60'+DEG+' chord equals r, a 120'+DEG+' chord is r'+SQ+'3, not 2r).','<b>Never</b>.']);
asn(FN,6,'If two arcs have the same measure, then they are congruent.','S',['Congruent arcs need the same measure <b>and</b> the same (or congruent) circles.','A 60'+DEG+' arc of a small circle is not congruent to a 60'+DEG+' arc of a big circle. <b>Sometimes</b>.']);
mc(FN,7,'If a point is on the perpendicular bisectors of two sides of a triangle, then it is the:',['centroid','circumcenter','orthocenter','incenter'],'b',['A point on a perpendicular bisector is equidistant from that side\u2019s endpoints.','On two of them, it is equidistant from all three vertices: the circumcenter. Answer: <b>b</b>.']);
mc(FN,8,TRI+'ABC has AB = 8 and BC = 5. '+TRI+'ACD has CD = 12 and AD = 15. '+ANG+'ACB and '+ANG+'ACD are supplementary, so C lies on BD. Find the area of the resulting '+TRI+'ABD.',['40','60','75','136','Cannot be determined'],'b',['Since the angles at C are supplementary, B, C, D are collinear and BD = 5 + 12 = 17.',''+TRI+'ABD has sides 8, 15, 17, and 8\u00B2 + 15\u00B2 = 64 + 225 = 289 = 17\u00B2, so it is a right triangle with legs 8 and 15.','Area = \u00BD\u00B78\u00B715 = 60. Answer: <b>b</b>.'],figF8());
mc(FN,9,'To the nearest inch, what is the diameter of a minipizza if two minis have the same area as one 16-inch pizza?',['8','12','6','11','10'],'d',['2\u00B7'+PI+'(d/2)\u00B2 = '+PI+'(8)\u00B2 \u21D2 d\u00B2/2 = 64 \u21D2 d\u00B2 = 128.','d = '+SQ+'128 \u2248 11.3, so 11 in. Answer: <b>d</b>.']);
mc(FN,10,'Each angle of the trapezoid is bisected and a quadrilateral is formed. We can conclude that '+ANG+I('x')+' and '+ANG+I('y')+' are:',['congruent','supplementary','complementary','both right angles','not necessarily related in any way'],'b',['x is where the bisectors of the two lower base angles meet: x = 180 \u2212 (A + B)/2. y is where the bisectors of the two upper base angles meet: y = 180 \u2212 (C + D)/2.','x + y = 360 \u2212 (A + B + C + D)/2 = 360 \u2212 180 = 180.','So x and y are supplementary. (The other two angles of the inner quadrilateral are the right angles, because A + D = B + C = 180.) Answer: <b>b</b>.'],figF10());
mc(FN,11,'If the value of '+I('y')+' is between 30'+DEG+' and 120'+DEG+', what is the range of areas of the parallelogram?',['0 < A < 40','40 < A < 40'+SQ+'3','40 < A < 80','40'+SQ+'3 < A < 80','0 < A < 80'],'c',['Area = 8\u00B710\u00B7sin y = 80 sin y.','For 30'+DEG+' < y < 120'+DEG+', sin y runs from just above 1/2 up to 1 (at 90'+DEG+') and back to '+SQ+'3/2 \u2248 0.87.','So the area is more than 40 and at most 80. The best choice is <b>c</b> (40 < A < 80).'],figF11());
mc(FN,12,'Find the area of the circular cross section through a sphere of radius 7 cm if it is cut 3 cm from the center.',['40'+PI,'16'+PI,'2'+PI+SQ+'10','8'+PI,'4'+PI+SQ+'10'],'a',['Cross-section radius: r\u00B2 = 7\u00B2 \u2212 3\u00B2 = 40.','Area = '+PI+'r\u00B2 = 40'+PI+' cm\u00B2. Answer: <b>a</b>.']);
mc(FN,13,'Lines PE and PD are tangent to the small circle at B and C and cut the large circle at F, E and G, D. Arc AB = 110'+DEG+', arc AC = 110'+DEG+', and arc ED = 110'+DEG+'. The radius of the larger circle is 18. Find the area of sector FG (the sector of the larger circle on arc FG).',['(9/2)'+PI,'12'+PI,'(27/2)'+PI,'18'+PI,'27'+PI],'e',['Small circle: the far arc BC (through A) is 110 + 110 = 220'+DEG+', so the near arc BC is 140'+DEG+'.','Two tangents: m'+ANG+'P = (220 \u2212 140)/2 = 40'+DEG+'.','Large circle, two secants: m'+ANG+'P = (arc ED \u2212 arc FG)/2 \u21D2 40 = (110 \u2212 arc FG)/2 \u21D2 arc FG = 30'+DEG+'.','Sector area = (30/360)\u00B7'+PI+'\u00B718\u00B2 = 27'+PI+'. Answer: <b>e</b>.'],figF13());
mc(FN,14,'In '+TRI+'PQR, ST \u2225 PR with S on PQ and T on QR. PR = 26, ST = 22, QS = '+I('x')+' + 6, and QP = '+I('x')+' + 9. Find the value of '+I('x')+'.',['3','12','21','3.75','10.5'],'e',['ST \u2225 PR, so '+TRI+'QST ~ '+TRI+'QPR and QS/QP = ST/PR.','(x + 6)/(x + 9) = 22/26 \u21D2 26x + 156 = 22x + 198 \u21D2 4x = 42.','x = 10.5. Answer: <b>e</b>.'],figF14());
mc(FN,15,'The giant ice cream cone sundae is 12 inches tall and 4 inches wide. The ice cream has melted to 3 inches below the top of the cone. What is the volume of the melted ice cream in the cone, to the nearest tenth of a cubic inch?',['9.4','16.8','31.8','21.2','84.8'],'d',['The melted part is a smaller cone 12 \u2212 3 = 9 in tall.','By similarity its radius is 2\u00B7(9/12) = 1.5 in.','V = (1/3)'+PI+'(1.5)\u00B2(9) = 6.75'+PI+' \u2248 21.2 in\u00B3. Answer: <b>d</b>.'],figF15());
mc(FN,16,'Find the measure of the angle \u03B8 between the two lines whose equations are '+I('y')+' = '+I('x')+' + 12 and '+I('y')+' = ('+SQ+'3/3)'+I('x')+' + 4'+SQ+'3.',['30'+DEG,'20'+DEG,'15'+DEG,'10'+DEG,'23'+DEG],'c',['Slope 1 makes a 45'+DEG+' angle with the x-axis; slope '+SQ+'3/3 makes a 30'+DEG+' angle.','Both lines cross the x-axis at (\u221212, 0).','\u03B8 = 45 \u2212 30 = 15'+DEG+'. Answer: <b>c</b>.'],figF16());
mc(FN,17,'Find the length of the longer diagonal of the hexagonal path formed by joining midpoints of the edges of a cube with volume 512.',['8'+SQ+'3','8','8'+SQ+'2','16','12'],'c',['Edge = '+'\u221B512 = 8.','Each hexagon side joins midpoints of two edges that meet at a corner: '+SQ+'(4\u00B2 + 4\u00B2) = 4'+SQ+'2.','A regular hexagon\u2019s longer diagonal is twice its side: 8'+SQ+'2. Answer: <b>c</b>.'],figF17());
mc(FN,18,'Circles P, Q, R, and S are tangent in a ring (P\u2013Q, Q\u2013R, R\u2013S, S\u2013P), with PQ = 8, QR = 12, and RS = 15 (distances between centers). Find PS.',['5','11','14','16','Cannot be determined'],'b',['For externally tangent circles, center distance = sum of radii: p + q = 8, q + r = 12, r + s = 15.','PS = p + s = (p + q) + (r + s) \u2212 (q + r) = 8 + 15 \u2212 12 = 11. Answer: <b>b</b>.']);
mc(FN,19,'In the right triangle shown, which of the following is false?',[I('a')+'\u00B2 \u2212 '+I('x')+'\u00B2 = '+I('b')+'\u00B2 \u2212 '+I('y')+'\u00B2',I('a')+'\u00B7'+I('b')+' = '+I('h')+'\u00B7'+I('d'),I('x')+'\u00B7'+I('y')+' = '+I('h')+'\u00B2',I('y')+'/'+I('x')+' = '+I('b')+'/'+I('a'),I('d')+'/'+I('a')+' = '+I('a')+'/'+I('x')],'d',['a: both sides equal h\u00B2 (Pythagorean Theorem in the two small triangles). True.','b: twice the area, two ways. True. c: altitude is the geometric mean of x and y. True. e: leg is the geometric mean of d and x. True.','d: actually a\u00B2 = xd and b\u00B2 = yd, so y/x = b\u00B2/a\u00B2, not b/a. False. Answer: <b>d</b>.'],figF19());
mc(FN,20,'Given: '+TRI+'ABC is acute, m'+ANG+'A = '+I('x')+' + 63, m'+ANG+'B = 3'+I('x')+' \u2212 21. What are the restrictions on the value of '+I('x')+'?',['\u221263 < '+I('x')+' < 37','7 < '+I('x')+' < 37','12 < '+I('x')+' < 27','7 < '+I('x')+' < 27',I('x')+' = 20'],'c',['Every angle is between 0'+DEG+' and 90'+DEG+'.','A: x + 63 < 90 \u21D2 x < 27. B: 0 < 3x \u2212 21 < 90 \u21D2 7 < x < 37.','C = 180 \u2212 (4x + 42) = 138 \u2212 4x < 90 \u21D2 x > 12.','Together: 12 < x < 27. Answer: <b>c</b>.']);
mc(FN,21,'A rectangle has a length that is 1 less than twice its width. Its area is 21. Find its perimeter.',['19','230/9','3.5','9.5','16'],'a',['w(2w \u2212 1) = 21 \u21D2 2w\u00B2 \u2212 w \u2212 21 = 0 \u21D2 (2w \u2212 7)(w + 3) = 0.','w = 3.5, length = 6.','Perimeter = 2(3.5 + 6) = 19. Answer: <b>a</b>.']);
mc(FN,22,'Find the area of the region enclosed by the graphs of '+I('x')+'\u00B2 + '+I('y')+'\u00B2 \u2212 8'+I('y')+' \u2264 20, '+I('x')+' \u2265 0, and '+I('x')+' + '+I('y')+' \u2265 4.',['(9/2)'+PI,'12'+PI,'(27/2)'+PI,'18'+PI,'36'+PI],'c',['Complete the square: x\u00B2 + (y \u2212 4)\u00B2 \u2264 36, a disk with center (0, 4) and radius 6.','Both lines x = 0 and x + y = 4 pass through the center, so the region is a sector.','x \u2265 0 keeps directions from \u221290'+DEG+' to 90'+DEG+'; x + y \u2265 4 keeps \u221245'+DEG+' to 135'+DEG+'. Overlap: \u221245'+DEG+' to 90'+DEG+' = 135'+DEG+'.','Area = (135/360)\u00B736'+PI+' = 13.5'+PI+'. Answer: <b>c</b>.']);
mc(FN,23,'Given '+TRI+'FGH with FG = 12, GH = 16, and FH = 20. From a point P on FH, 5 units from F, a path is started through the triangle parallel to FG. The path hits GH at Q, then proceeds parallel to FH to hit FG at R, then parallel to GH, and so on (alternating directions parallel to FG, FH, GH) until it returns to point P. What is the total length of the path?',['24','30','36','48','60'],'d',['Each leg cuts off a triangle similar to '+TRI+'FGH. P is 1/4 of the way from F to H.','Legs: parallel to FG 12\u00B7(3/4) = 9; parallel to FH 20\u00B7(1/4) = 5; parallel to GH 16\u00B7(3/4) = 12, landing 15 from F.','Then 12\u00B7(1/4) = 3, 20\u00B7(3/4) = 15, 16\u00B7(1/4) = 4, landing back at P.','Total = 9 + 5 + 12 + 3 + 15 + 4 = 48 (the perimeter). Answer: <b>d</b>.']);
mc(FN,24,'The chocolate bar has the shape of a trapezoidal prism 10 cm long, 5 cm wide, and \u00BD cm thick. It is 4 cm wide along the top edge of the trapezoid. Find the volume of the chocolate bar.',['100 cm\u00B3','22.5 cm\u00B3','45 cm\u00B3','50 cm\u00B3','20 cm\u00B3'],'b',['Trapezoid end: bases 5 and 4, height \u00BD. Area = \u00BD(5 + 4)(\u00BD) = 2.25 cm\u00B2.','Volume = 2.25 \u00D7 10 = 22.5 cm\u00B3. Answer: <b>b</b>.']);
mc(FN,25,'Find the perimeter of a triangle whose angles are 45'+DEG+', 60'+DEG+', and 75'+DEG+' and whose shortest side is 2.',[SQ+'3 + '+SQ+'2/2 + 3',SQ+'3 + '+SQ+'2 + 2',SQ+'3 + '+SQ+'2 + 3',SQ+'6 + '+SQ+'2 + 2',SQ+'6 + '+SQ+'3 + 3'],'e',['The shortest side (2) is opposite 45'+DEG+'. Law of Sines: 2/sin 45'+DEG+' = 2'+SQ+'2.','Side opposite 60'+DEG+': 2'+SQ+'2\u00B7('+SQ+'3/2) = '+SQ+'6. Side opposite 75'+DEG+': 2'+SQ+'2\u00B7('+SQ+'6 + '+SQ+'2)/4 = '+SQ+'3 + 1.','Perimeter = 2 + '+SQ+'6 + '+SQ+'3 + 1 = '+SQ+'6 + '+SQ+'3 + 3. Answer: <b>e</b>.']);

root.MTLC={questions:Q,sections:[{id:MY,name:'Section 1 \u00B7 Midyear Exam',short:'Midyear'},{id:FN,name:'Section 2 \u00B7 Final Exam',short:'Final'}]};
})(typeof window!=='undefined'?window:globalThis);
