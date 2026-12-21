"use strict";
const fmt=(x,d=2)=>(Math.abs(x)<0.005?0:x).toFixed(d).replace(".",",");
const fmtK=(x,d=2)=>{const s=fmt(x,d);const [a,b]=s.split(",");return a.replace(/\B(?=(\d{3})+(?!\d))/g," ")+(b!==undefined?","+b:"")};
const RAD=Math.PI/180, KR="#00A04A", KR2="#00753A";

/* ================= Inhalte ================= */
const WORT=`<dl class="wort">
<dt>Vektor</dt><dd>Größe mit Betrag und Richtung. Man zeichnet sie als Pfeil. Kräfte sind Vektoren.</dd>
<dt>Betrag</dt><dd>Wie groß die Kraft ist, z. B. 4,0 N. Beim Pfeil ist das die Länge.</dd>
<dt>Gewichtskraft F<sub>G</sub></dt><dd>Die Erde zieht jeden Körper senkrecht nach unten: F<sub>G</sub> = m · g mit g = 9,81 m/s².</dd>
<dt>Gesamtkraft F<sub>ges</sub></dt><dd>Eine einzige Kraft, die genauso wirkt wie mehrere Kräfte zusammen.</dd>
<dt>Kräfteparallelogramm</dt><dd>Zwei Pfeile im selben Anfangspunkt zu einem Parallelogramm ergänzen. Die Diagonale ist die Gesamtkraft.</dd>
<dt>Kräfte zerlegen</dt><dd>Eine Kraft in zwei Teilkräfte mit vorgegebenen Richtungen aufteilen, z. B. entlang zweier Seile.</dd>
<dt>Hangabtriebskraft F<sub>H</sub></dt><dd>Teil der Gewichtskraft parallel zur schiefen Ebene, zieht den Körper hangabwärts.</dd>
<dt>Normalkraft F<sub>N</sub></dt><dd>Teil der Gewichtskraft senkrecht zur schiefen Ebene, drückt den Körper auf die Ebene.</dd>
</dl>`;
const HILFEN={
k2:[
 {name:"Übungsblatt 2, Arbeitsauftrag 1",tipps:[
  "Beide Pfeile beginnen im selben Punkt. Du musst nur noch ergänzen.",
  "Zeichne durch die Spitze jedes Pfeils eine Parallele zum anderen Pfeil. Die Diagonale vom Anfangspunkt zum Schnittpunkt ist F<sub>ges</sub>.",
  "Miss die Diagonale in Kästchen und teile durch 2, denn 1 Kästchen sind 0,5 N. Den Winkel gegen F<sub>1</sub> misst du mit dem Geodreieck."]},
 {name:"Übungsblatt 2, Arbeitsauftrag 2",tipps:[
  "Stell dir vor, Lena und Tim ziehen fast in dieselbe Richtung. Und dann fast gegeneinander.",
  "Wähle einen Maßstab, der gut aufs Blatt passt, zum Beispiel 1 cm ≙ 10 N. Dann ist Lenas Pfeil 3 cm lang und Tims Pfeil 4 cm.",
  "Zeichne für jeden Winkel ein eigenes Parallelogramm. Miss die Diagonale in cm und rechne mit deinem Maßstab in N um."]},
 {name:"Übungsblatt 2, Arbeitsauftrag 3",tipps:[
  "Die beiden Kräfte stehen senkrecht aufeinander. Zeichne die Kraft der Mutter waagrecht und den Wind senkrecht dazu.",
  "Ein guter Maßstab ist 1 cm ≙ 20 N. Ergänze das Parallelogramm, hier ist es ein Rechteck.",
  "Miss die Diagonale und den Winkel. Zur Kontrolle: F<sub>ges</sub> = √((120 N)² + (50 N)²)."]},
 {name:"Übungsblatt 2, Zusatzaufgabe 1",tipps:[
  "Kräfte in genau entgegengesetzter Richtung kann man einfach abziehen.",
  "Osten und Westen ergeben zusammen 1,0 N nach Osten. Jetzt bleiben zwei Kräfte im rechten Winkel.",
  "F<sub>ges</sub> = √((1,0 N)² + (3,0 N)²), tan α = 3,0 N / 1,0 N."]}],
k3:[
 {name:"Übungsblatt 3, Arbeitsauftrag 1",tipps:[
  "Zeichne zuerst die Straße: halbe Breite 6 cm, Durchhang 1 cm. Den Winkel β misst du gegen die Waagrechte.",
  "Ikarus-Trick: Die beiden Seilkräfte ergeben zusammen die Gegenkraft zu F<sub>G</sub>. Zeichne die Gegenkraft senkrecht nach oben, zum Beispiel 1 cm ≙ 20 N.",
  "Ziehe von der Spitze der Gegenkraft Parallelen zu beiden Seilen. Die Seiten des Parallelogramms entlang der Seile sind die Seilkräfte. Messen und mit dem Maßstab umrechnen."]},
 {name:"Übungsblatt 3, Arbeitsauftrag 2",tipps:[
  "Berechne zuerst F<sub>G</sub> = m · g und zeichne die Gegenkraft senkrecht nach oben.",
  "Zeichne vom Aufhängepunkt Linien in beide Seilrichtungen. Ziehe von der Spitze der Gegenkraft Parallelen zu diesen Linien.",
  "a) Gegenkraft 117,72 N, b) 49,05 N. c) Zeichne die Laterne mit verschiedenen Winkeln. Wann sind alle drei Pfeile gleich lang?"]},
 {name:"Übungsblatt 3, Zusatzaufgabe 1",tipps:[
  "Die Person zieht in der Mitte quer zum Seil. Das ist wie eine Last in der Mitte. Nutze deine Formel aus Arbeitsauftrag 1 d).",
  "tan β = 0,50 m / 10,0 m. Dann F<sub>S</sub> = 300 N / (2 · sin β).",
  "β = 2,86°, sin 2,86° ≈ 0,05. Also F<sub>S</sub> ≈ 300 N / 0,1."]}],
k4:[
 {name:"Übungsblatt 4, Arbeitsauftrag 1",tipps:[
  "Zerlege F<sub>G</sub> in einen Teil parallel zur Rampe und einen Teil senkrecht zur Rampe.",
  "F<sub>G</sub> = m · g, F<sub>H</sub> = F<sub>G</sub> · sin α, F<sub>N</sub> = F<sub>G</sub> · cos α.",
  "a) F<sub>G</sub> = 15 kg · 9,81 m/s² = 147,15 N, F<sub>H</sub> = 147,15 N · sin 6°. c) F<sub>G</sub> = 1 200 kg · 9,81 m/s²."]},
 {name:"Übungsblatt 4, Arbeitsauftrag 2",tipps:[
  "Zeichne zuerst die Rampe mit 20° und den Pfeil F<sub>G</sub> senkrecht nach unten.",
  "Ein guter Maßstab ist 1 cm ≙ 5 N, dann ist F<sub>G</sub> 6 cm lang. Zeichne vom Anfangspunkt eine Linie parallel zur Rampe und eine senkrecht zur Rampe.",
  "Ziehe von der Spitze von F<sub>G</sub> Parallelen zu diesen Linien. So entsteht ein Rechteck. Seine Seiten sind F<sub>H</sub> und F<sub>N</sub>."]}],
k5:[
 {name:"Übungsblatt 4, Arbeitsauftrag 3",tipps:[
  "Es ist dieselbe Rechnung wie beim flachen Seil mit der Last in der Mitte.",
  "F<sub>S</sub> = F<sub>G</sub> / (2 · sin β) mit F<sub>G</sub> = 70 kg · 9,81 m/s².",
  "Bei 30° ist sin 30° = 0,5. Dann ist 2 · sin β = 1 und F<sub>S</sub> = F<sub>G</sub>."]},
 {name:"Übungsblatt 4, Arbeitsauftrag 4",tipps:[
  "Zeichne die Skizze: halbe Länge 7,5 m, Durchhang 0,75 m.",
  "tan β = Durchhang / halbe Länge. Danach F<sub>S</sub> = F<sub>G</sub> / (2 · sin β).",
  "tan β = 0,75 m / 7,5 m = 0,1, also β = 5,71°."]}]};
const EXPERTE={
 k2:"Für welchen Winkel zwischen 3 N und 4 N ist die Gesamtkraft genau 4 N? Probiere es mit der Animation und begründe mit einer Zeichnung.",
 k3:"Kann man ein Seil mit einer Last jemals ganz waagrecht spannen? Begründe mit der Formel F<sub>S</sub> = F<sub>G</sub> / (2 · sin β).",
 k4:"Bei welchem Neigungswinkel sind Hangabtriebskraft und Normalkraft gleich groß? Begründe.",
 k5:"Warum ist „die Last hängt in der Mitte“ bei der Hängematte nur eine Vereinfachung? Was ändert sich in Wirklichkeit?"};

/* ================= Zeichenhilfen ================= */
function makeCanvas(host,W,H){
  const c=document.createElement("canvas");host.appendChild(c);
  const ctx=c.getContext("2d");
  const K={c,ctx,W,H,redraw:null};
  function fit(){const dpr=window.devicePixelRatio||1;if(c.width===W*dpr&&c.height===H*dpr)return;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);K.redraw&&K.redraw()}
  fit();addEventListener("resize",fit);
  c.style.aspectRatio=W+"/"+H;
  return Object.assign(K,{pos(e){const r=c.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}});
}
function pfeil(ctx,x1,y1,x2,y2,col=KR,lw=5,dash=false){
  const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);if(L<2)return;
  const ux=dx/L,uy=dy/L,k=Math.min(18,L*0.45);
  ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;ctx.lineCap="round";
  if(dash)ctx.setLineDash([10,7]);
  ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2-ux*k*0.8,y2-uy*k*0.8);ctx.stroke();ctx.setLineDash([]);
  ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-ux*k-uy*k*0.45,y2-uy*k+ux*k*0.45);ctx.lineTo(x2-ux*k+uy*k*0.45,y2-uy*k-ux*k*0.45);ctx.closePath();ctx.fill();
  ctx.restore();
}
function text(ctx,s,x,y,col="#1a1a1a",size=20,align="left",bold=true){
  ctx.save();ctx.font=(bold?"bold ":"")+size+"px Arial";ctx.fillStyle=col;ctx.textAlign=align;ctx.textBaseline="middle";
  ctx.lineWidth=5;ctx.strokeStyle="rgba(255,255,255,.9)";ctx.strokeText(s,x,y);ctx.fillText(s,x,y);ctx.restore();
}
function kraftLabel(ctx,name,wert,x,y,align="left",size=19){ // name wie "F1", "FG"
  const sub=name.slice(1);ctx.save();ctx.font="bold italic "+size+"px Arial";
  const w1=ctx.measureText("F").width;ctx.font="bold "+(size*0.7)+"px Arial";const w2=ctx.measureText(sub).width;
  ctx.font="bold "+size+"px Arial";const s=wert!==null?" = "+wert:"";const w3=ctx.measureText(s).width;
  let x0=align==="left"?x:align==="right"?x-(w1+w2+w3):x-(w1+w2+w3)/2;
  ctx.textBaseline="middle";ctx.lineWidth=5;ctx.strokeStyle="rgba(255,255,255,.92)";ctx.fillStyle=KR2;
  ctx.font="bold italic "+size+"px Arial";ctx.strokeText("F",x0,y);ctx.fillText("F",x0,y);
  ctx.font="bold "+(size*0.7)+"px Arial";ctx.strokeText(sub,x0+w1,y+size*0.3);ctx.fillText(sub,x0+w1,y+size*0.3);
  ctx.font="bold "+size+"px Arial";ctx.strokeText(s,x0+w1+w2,y);ctx.fillText(s,x0+w1+w2,y);ctx.restore();
}
function teddy(ctx,x,y,s=1){ // x,y = Aufhängepunkt (oben am Kopf)
  const br="#8B5A2B",fe="#C8915A";ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.lineWidth=2.5;ctx.strokeStyle=br;
  const kreis=(cx,cy,r,f)=>{ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fillStyle=f;ctx.fill();ctx.stroke()};
  kreis(-17,8,9,fe);kreis(17,8,9,fe);
  ctx.beginPath();ctx.ellipse(0,62,26,30,0,0,7);ctx.fillStyle=fe;ctx.fill();ctx.stroke();
  kreis(-26,52,9,fe);kreis(26,52,9,fe);kreis(-14,88,10,fe);kreis(14,88,10,fe);
  kreis(0,22,21,fe);ctx.beginPath();ctx.ellipse(0,29,9,6,0,0,7);ctx.fillStyle="#E8C49A";ctx.fill();
  ctx.fillStyle="#222";[[-7,17],[7,17]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(a,b,2.6,0,7);ctx.fill()});
  ctx.beginPath();ctx.arc(0,27,3,0,7);ctx.fill();ctx.restore();
}
function knete(ctx,x,y){ctx.beginPath();ctx.arc(x,y,9,0,7);ctx.fillStyle="#E0559A";ctx.fill();ctx.lineWidth=2;ctx.strokeStyle="#8a2a5a";ctx.stroke()}
function kraftmesser(ctx,x,y,ang,wert,max=10){ // kleiner Federkraftmesser entlang Richtung ang (rad), Anzeige
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);
  ctx.fillStyle="#f3f3f3";ctx.strokeStyle="#555";ctx.lineWidth=2;ctx.fillRect(-26,-9,52,18);ctx.strokeRect(-26,-9,52,18);
  ctx.fillStyle="#d33";const f=Math.min(1,wert/max);ctx.fillRect(-24,-4,48*f,8);ctx.restore();
}
function grid(ctx,W,H,step,col="#eef1ee"){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=1;for(let x=0;x<=W;x+=step){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let y=0;y<=H;y+=step){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}ctx.restore()}
function loop(draw){let last=performance.now();function f(t){const dt=Math.min(0.05,(t-last)/1000);last=t;draw(dt,t/1000);req=requestAnimationFrame(f)}let req=requestAnimationFrame(f);return ()=>cancelAnimationFrame(req)}
let stopper=[];
function el(h){const d=document.createElement("div");d.innerHTML=h.trim();return d.firstElementChild}
function regler(host,label,min,max,step,val,onIn){
  const l=el(`<label>${label} <input type="range" min="${min}" max="${max}" step="${step}" value="${val}"><b></b></label>`);
  host.appendChild(l);const i=l.querySelector("input"),b=l.querySelector("b");
  const up=()=>{b.textContent=onIn(parseFloat(i.value))};i.addEventListener("input",up);up();return i;
}
function knopf(host,label,fn,aus=false){const b=el(`<button${aus?' class="aus"':''}>${label}</button>`);b.onclick=()=>fn(b);host.appendChild(b);return b}

/* ================= Animation Kapitel 2: Ring mit drei Kraftmessern ================= */
function animRing(host){
  const K=makeCanvas(host,800,470),ctx=K.ctx;
  const reg=el('<div class="reg"></div>');host.appendChild(reg);
  let ziel=90,th=90,para=true,play=false,dir=1;
  const r=regler(reg,"Winkel zwischen den Kräften:",0,180,1,90,v=>{ziel=v;return v+"°"});
  const ct=el('<div class="ctrl"></div>');host.appendChild(ct);
  knopf(ct,"▶ Winkel durchfahren",b=>{play=!play;b.textContent=play?"⏸ Pause":"▶ Winkel durchfahren"});
  knopf(ct,"Parallelogramm aus",b=>{para=!para;b.textContent=para?"Parallelogramm aus":"Parallelogramm ein";b.classList.toggle("aus",!para)});
  const w=el('<div class="werte"></div>');host.appendChild(w);
  const F1=4,F2=3,S=48,O={x:380,y:300};
  const randL=u=>{const tx=u.x>1e-6?(770-O.x)/u.x:u.x<-1e-6?(O.x-30)/-u.x:1e9,ty=u.y>1e-6?(440-O.y)/u.y:u.y<-1e-6?(O.y-50)/-u.y:1e9;return Math.min(300,tx,ty)-40};
  stopper.push(loop(dt=>{
    if(play){ziel+=dir*25*dt;if(ziel>=180){ziel=180;dir=-1}if(ziel<=0){ziel=0;dir=1}r.value=Math.round(ziel);r.dispatchEvent(new Event("input"))}
    th+=(ziel-th)*Math.min(1,dt*8);
    const a=th*RAD,ctx_=ctx;ctx.clearRect(0,0,800,470);
    ctx.fillStyle="#fbf8ef";ctx.fillRect(0,0,800,470);grid(ctx,800,470,24,"#e6ecf2");
    text(ctx,"Versuch von oben: Ring auf dem Tisch",16,22,"#555",17,"left",false);
    const u1={x:1,y:0},u2={x:Math.cos(a),y:-Math.sin(a)};
    const R={x:F1*u1.x+F2*u2.x,y:F1*u1.y+F2*u2.y},Rb=Math.hypot(R.x,R.y);
    const uR=Rb>1e-6?{x:-R.x/Rb,y:-R.y/Rb}:{x:-1,y:0};
    // Schnüre und Kraftmesser
    [[u1,F1],[u2,F2],[uR,Rb]].forEach(([u,f],i)=>{
      const L=randL(u);ctx.strokeStyle="#777";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(O.x,O.y);ctx.lineTo(O.x+u.x*L,O.y+u.y*L);ctx.stroke();
      kraftmesser(ctx,O.x+u.x*(L+28),O.y+u.y*(L+28),Math.atan2(u.y,u.x),f);
      text(ctx,fmt(f)+" N",O.x+u.x*(L+28)-u.y*30*(u.x>0?-1:1)*0+(u.x>0.3?-45:u.x<-0.3?45:0),O.y+u.y*(L+28)+(u.y<-0.3?28:-24),"#333",17,"center");
    });
    ctx.beginPath();ctx.arc(O.x,O.y,11,0,7);ctx.lineWidth=4;ctx.strokeStyle="#666";ctx.stroke();
    const P1={x:O.x+F1*S*u1.x,y:O.y+F1*S*u1.y},P2={x:O.x+F2*S*u2.x,y:O.y+F2*S*u2.y},PR={x:O.x+R.x*S,y:O.y+R.y*S};
    if(para){ctx.save();ctx.setLineDash([7,6]);ctx.strokeStyle="#444";ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(P1.x,P1.y);ctx.lineTo(PR.x,PR.y);ctx.lineTo(P2.x,P2.y);ctx.stroke();ctx.restore();
      pfeil(ctx,O.x,O.y,PR.x,PR.y,KR2,7);kraftLabel(ctx,"Fges",fmt(Rb)+" N",PR.x+(R.x>=0?10:-10),PR.y-16,R.x>=0?"left":"right")}
    pfeil(ctx,O.x,O.y,P1.x,P1.y);pfeil(ctx,O.x,O.y,P2.x,P2.y);
    kraftLabel(ctx,"F1","4,00 N",P1.x-10,P1.y+22,"right");kraftLabel(ctx,"F2","3,00 N",P2.x+(u2.x>=0?12:-12),P2.y-14,u2.x>=0?"left":"right");
    const wg=Math.atan2(-R.y,R.x)/RAD;
    w.innerHTML=`<div>Winkel zwischen F<sub>1</sub> und F<sub>2</sub>: ${fmt(th,0)}°</div><div>Winkel von F<sub>ges</sub> gegen F<sub>1</sub>: ${fmt(wg)}°</div>
      <div class="ges">F<sub>ges</sub> = ${fmt(Rb)} N (Summe der Beträge: 7,00 N)</div>`;
  }));
}

/* ================= Animation Kapitel 2: Kräfte in einer Richtung (Schlitten) ================= */
function animGerade(host){
  const K=makeCanvas(host,800,390),ctx=K.ctx;
  const reg=el('<div class="reg"></div>');host.appendChild(reg);
  let F1=40,F2=30,gegen=false,x=0;
  regler(reg,"Lena zieht mit:",0,60,5,40,v=>{F1=v;return v+" N"});
  regler(reg,"Tim zieht mit:",0,60,5,30,v=>{F2=v;return v+" N"});
  const ct=el('<div class="ctrl"></div>');host.appendChild(ct);
  const bG=knopf(ct,"Gleiche Richtung",()=>{gegen=false;upd()}),bE=knopf(ct,"Entgegengesetzt",()=>{gegen=true;upd()});
  function upd(){bG.classList.toggle("aus",gegen);bE.classList.toggle("aus",!gegen)}upd();
  const w=el('<div class="werte"></div>');host.appendChild(w);
  const S=4,Y=320;
  function mensch(cx,y,dir){ctx.save();ctx.strokeStyle="#333";ctx.lineWidth=5;ctx.lineCap="round";
    ctx.beginPath();ctx.arc(cx,y-92,13,0,7);ctx.fillStyle="#f1c9a5";ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(cx,y-78);ctx.lineTo(cx+dir*8,y-35);ctx.lineTo(cx-dir*6,y);ctx.moveTo(cx+dir*8,y-35);ctx.lineTo(cx+dir*24,y);
    ctx.moveTo(cx+dir*3,y-64);ctx.lineTo(cx-dir*18,y-52);ctx.stroke();ctx.restore()}
  stopper.push(loop(dt=>{
    const Fg=gegen?F1-F2:F1+F2;x+=Fg*dt*0.9;if(x>120)x=-120;if(x<-120)x=120;
    ctx.fillStyle="#fff";ctx.fillRect(0,0,800,390);ctx.fillStyle="#eef4fa";ctx.fillRect(0,Y+10,800,80);
    text(ctx,"Schnee",14,Y+30,"#7b8ea3",15,"left",false);
    const sx=(gegen?400:280)+x*0.5;
    // Schlitten
    ctx.fillStyle="#b07a45";ctx.fillRect(sx-45,Y-22,90,14);ctx.strokeStyle="#6b4f2a";ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(sx-55,Y+4);ctx.lineTo(sx+48,Y+4);ctx.quadraticCurveTo(sx+62,Y+4,sx+60,Y-10);ctx.stroke();
    ctx.beginPath();ctx.moveTo(sx-35,Y-8);ctx.lineTo(sx-35,Y+4);ctx.moveTo(sx+35,Y-8);ctx.lineTo(sx+35,Y+4);ctx.stroke();
    teddy(ctx,sx,Y-70,0.55);
    // Seile und Personen
    const xL=sx+170,xT=gegen?sx-170:sx+235;
    ctx.strokeStyle="#777";ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(sx+50,Y-12);ctx.lineTo(xL-18,Y-52);ctx.stroke();
    ctx.beginPath();gegen?(ctx.moveTo(sx-50,Y-12),ctx.lineTo(xT+18,Y-52)):(ctx.moveTo(sx+50,Y-12),ctx.lineTo(xT-18,Y-52));ctx.stroke();
    mensch(xL,Y,1);mensch(xT,Y,gegen?-1:1);text(ctx,"Lena",xL,Y+24,"#333",16,"center");text(ctx,"Tim",xT,Y+24,"#333",16,"center");
    // Pfeile oben: aneinandergehängt
    const O=400,yA=48,yB=88,yC=128;
    pfeil(ctx,O,yA,O+F1*S,yA);kraftLabel(ctx,"F1",F1+" N",O+F1*S+8,yA,"left",17);
    const a2=gegen?O+F1*S:O+F1*S,e2=gegen?a2-F2*S:a2+F2*S;
    pfeil(ctx,a2,yB,e2,yB);kraftLabel(ctx,"F2",F2+" N",gegen?e2-8:e2+8,yB,gegen?"right":"left",17);
    ctx.save();ctx.setLineDash([4,4]);ctx.strokeStyle="#999";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(a2,yA);ctx.lineTo(a2,yB);ctx.moveTo(O,yA);ctx.lineTo(O,yC);ctx.moveTo(e2,yB);ctx.lineTo(e2,yC);ctx.stroke();ctx.restore();
    if(Math.abs(Fg)>0.01){pfeil(ctx,O,yC,O+Fg*S,yC,KR2,7);kraftLabel(ctx,"Fges",Math.abs(Fg)+" N",Fg>0?O+Fg*S+8:O+Fg*S-8,yC,Fg>0?"left":"right",17)}
    else text(ctx,"Fges = 0 N: Gleichgewicht",O+8,yC,KR2,17,"left");
    w.innerHTML=gegen?`<div class="ges">Entgegengesetzt: F<sub>ges</sub> = ${F1} N − ${F2} N = ${Math.abs(Fg)} N ${Fg>0?"in Lenas Richtung":Fg<0?"in Tims Richtung":"(keine Bewegung)"}</div>`
      :`<div class="ges">Gleiche Richtung: F<sub>ges</sub> = ${F1} N + ${F2} N = ${Fg} N</div>`;
  }));
}

/* ================= Animation Kapitel 3: Ikarus in den Seilen ================= */
function animIkarus(host){
  const K=makeCanvas(host,800,500),ctx=K.ctx;
  const reg=el('<div class="reg"></div>');host.appendChild(reg);
  let b1=60,b2=30,z1=60,z2=30,zer=false;
  regler(reg,"Seil 1 (links) gegen die Waagrechte:",8,85,1,60,v=>{z1=v;return v+"°"});
  regler(reg,"Seil 2 (rechts) gegen die Waagrechte:",8,85,1,30,v=>{z2=v;return v+"°"});
  const ct=el('<div class="ctrl"></div>');host.appendChild(ct);
  knopf(ct,"Zerlegung ein",b=>{zer=!zer;b.textContent=zer?"Zerlegung aus":"Zerlegung ein";b.classList.toggle("aus",zer)});
  const w=el('<div class="werte"></div>');host.appendChild(w);
  const FG=4.0,Kn={x:400,y:250};
  stopper.push(loop(dt=>{
    b1+=(z1-b1)*Math.min(1,dt*8);b2+=(z2-b2)*Math.min(1,dt*8);
    const a1=b1*RAD,a2=b2*RAD,s=Math.sin(a1+a2);
    const F1=FG*Math.cos(a2)/s,F2=FG*Math.cos(a1)/s;
    ctx.fillStyle="#f4f6f5";ctx.fillRect(0,0,800,500);grid(ctx,800,500,25,"#e3e8e5");
    text(ctx,"Ikarus an der Tafel",16,22,"#555",17,"left",false);
    const u1={x:-Math.cos(a1),y:-Math.sin(a1)},u2={x:Math.cos(a2),y:-Math.sin(a2)};
    const end=u=>{const t=Math.min((Kn.y-45)/(-u.y),370/Math.abs(u.x));return {x:Kn.x+u.x*t,y:Kn.y+u.y*t}};
    const E1=end(u1),E2=end(u2);
    ctx.strokeStyle="#333";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(E1.x,E1.y);ctx.lineTo(Kn.x,Kn.y);ctx.lineTo(E2.x,E2.y);ctx.stroke();
    knete(ctx,E1.x,E1.y);knete(ctx,E2.x,E2.y);
    const M1={x:E1.x+(Kn.x-E1.x)*0.22,y:E1.y+(Kn.y-E1.y)*0.22},M2={x:E2.x+(Kn.x-E2.x)*0.22,y:E2.y+(Kn.y-E2.y)*0.22};
    kraftmesser(ctx,M1.x,M1.y,Math.atan2(u1.y,u1.x),F1,10);kraftmesser(ctx,M2.x,M2.y,Math.atan2(u2.y,u2.x),F2,10);
    text(ctx,fmt(F1)+" N",M1.x+30,M1.y+26,"#333",17,"center");text(ctx,fmt(F2)+" N",M2.x-30,M2.y+26,"#333",17,"center");
    teddy(ctx,Kn.x,Kn.y+2,1);
    const mx=Math.max(F1,F2,FG),S=Math.min(42,215/mx);
    pfeil(ctx,Kn.x,Kn.y+60,Kn.x,Kn.y+60+FG*S);kraftLabel(ctx,"FG","4,00 N",Kn.x+12,Kn.y+60+FG*S-14);
    const P1={x:Kn.x+u1.x*F1*S,y:Kn.y+u1.y*F1*S},P2={x:Kn.x+u2.x*F2*S,y:Kn.y+u2.y*F2*S},PG={x:Kn.x,y:Kn.y-FG*S};
    if(zer){pfeil(ctx,Kn.x,Kn.y,PG.x,PG.y,KR,3,true);text(ctx,"Gegenkraft",PG.x+8,PG.y-10,KR2,15);
      ctx.save();ctx.setLineDash([6,6]);ctx.strokeStyle="#444";ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(P1.x,P1.y);ctx.lineTo(PG.x,PG.y);ctx.lineTo(P2.x,P2.y);ctx.stroke();ctx.restore()}
    pfeil(ctx,Kn.x,Kn.y,P1.x,P1.y);pfeil(ctx,Kn.x,Kn.y,P2.x,P2.y);
    kraftLabel(ctx,"F1",null,P1.x-10,P1.y+18,"right");kraftLabel(ctx,"F2",null,P2.x+10,P2.y+18,"left");
    if(S<41.9)text(ctx,"Pfeile verkleinert gezeichnet",784,485,"#777",14,"right",false);
    w.innerHTML=`<div>Seil 1: F<sub>1</sub> = ${fmt(F1)} N</div><div>Seil 2: F<sub>2</sub> = ${fmt(F2)} N</div>
     <div class="ges">Gewichtskraft F<sub>G</sub> = 4,00 N. Summe der Seil-Beträge: ${fmt(F1+F2)} N</div>`;
  }));
}

/* ================= Animation Kapitel 3: Seil-Challenge ================= */
function person(ctx,x,yBoden,lean,seite,hand){ // seite: +1 = steht links und zieht nach links
  ctx.save();ctx.strokeStyle="#2b3a4a";ctx.lineWidth=7;ctx.lineCap="round";
  const fx=x,fy=yBoden,hx=x+seite*Math.sin(lean)*-95,hy=yBoden-Math.cos(lean)*95;
  ctx.beginPath();ctx.moveTo(fx-12*seite,fy);ctx.lineTo(hx,hy);ctx.lineTo(fx+14*seite,fy);ctx.stroke();
  const sx=fx+seite*Math.sin(lean)*-165,sy=yBoden-Math.cos(lean)*165;
  ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(sx,sy);ctx.stroke();
  ctx.beginPath();ctx.moveTo(sx+(hx-sx)*0.15,sy+(hy-sy)*0.15);ctx.lineTo(hand.x,hand.y);ctx.stroke();
  ctx.beginPath();ctx.arc(sx+seite*Math.sin(lean)*-20,sy-Math.cos(lean)*20,17,0,7);ctx.fillStyle="#f1d2b0";ctx.fill();ctx.lineWidth=3;ctx.stroke();
  ctx.restore();
}
function animChallenge(host){
  const K=makeCanvas(host,800,440),ctx=K.ctx;
  const reg=el('<div class="reg"></div>');host.appendChild(reg);
  let beta=20,ziel=20,auto=false;
  const r=regler(reg,"Neigung des Seils β:",1,30,0.5,20,v=>{ziel=v;return fmt(v,1)+"°"});
  const ct=el('<div class="ctrl"></div>');host.appendChild(ct);
  knopf(ct,"▶ Ziehen!",()=>{auto=true;ziel=20;beta=20});
  knopf(ct,"Zurück",()=>{auto=false;ziel=20;r.value=20;r.dispatchEvent(new Event("input"))},true);
  const w=el('<div class="werte"></div>');host.appendChild(w);
  const FG=1.5*9.81,yH=215,xl=150,xr=650;
  stopper.push(loop(dt=>{
    if(auto){ziel=Math.max(1.5,ziel-4.5*dt);r.value=ziel;r.parentNode.querySelector("b").textContent=fmt(ziel,1)+"°";if(ziel<=1.5)auto=false}
    beta+=(ziel-beta)*Math.min(1,dt*6);
    const b=beta*RAD,FS=FG/(2*Math.sin(b)),sag=(xr-xl)/2*Math.tan(b);
    ctx.fillStyle="#eef5fb";ctx.fillRect(0,0,800,440);ctx.fillStyle="#cfe3c4";ctx.fillRect(0,395,800,45);
    const lean=Math.min(0.36,0.06+0.11*Math.log(FS/7));
    person(ctx,xl-55,395,lean,1,{x:xl,y:yH});person(ctx,xr+55,395,lean,-1,{x:xr,y:yH});
    const M={x:400,y:yH+sag};
    ctx.strokeStyle="#8a6b3c";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(xl,yH);ctx.lineTo(M.x,M.y);ctx.lineTo(xr,yH);ctx.stroke();
    // Flasche
    ctx.save();ctx.translate(M.x,M.y);ctx.strokeStyle="#555";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,14);ctx.stroke();
    ctx.fillStyle="rgba(120,180,230,.85)";ctx.strokeStyle="#3d6f99";ctx.beginPath();ctx.rect(-7,14,14,12);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.roundRect(-17,26,34,80,8);ctx.fill();ctx.stroke();ctx.restore();
    text(ctx,"1,5-l-Flasche",M.x+26,M.y+70,"#3d6f99",15,"left");
    pfeil(ctx,M.x,M.y+60,M.x,M.y+60+60,KR,5);kraftLabel(ctx,"FG","14,72 N",M.x-24,M.y+112,"right",16);
    const L=Math.min(230,FS*3.2);const ul={x:(M.x-xl),y:(M.y-yH)},n=Math.hypot(ul.x,ul.y);
    pfeil(ctx,xl,yH,xl+ul.x/n*L,yH+ul.y/n*L,KR,6);pfeil(ctx,xr,yH,xr-ul.x/n*L,yH+ul.y/n*L,KR,6);
    kraftLabel(ctx,"FS",fmt(FS)+" N",xl+10,yH-28,"left",20);kraftLabel(ctx,"FS",fmt(FS)+" N",xr-10,yH-28,"right",20);
    if(FS*3.2>230)text(ctx,"Pfeile gekürzt",300,30,"#777",14,"center",false);
    // Mini-Diagramm
    ctx.save();ctx.fillStyle="rgba(255,255,255,.95)";ctx.fillRect(572,12,212,140);ctx.strokeStyle="#999";ctx.strokeRect(572,12,212,140);
    const X=v=>600+v/30*170,Y=f=>127-Math.min(f,300)/300*100;
    ctx.strokeStyle="#333";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(600,22);ctx.lineTo(600,127);ctx.lineTo(775,127);ctx.stroke();
    ctx.beginPath();for(let v=1.3;v<=30;v+=0.2){const f=FG/(2*Math.sin(v*RAD));v<1.35?ctx.moveTo(X(v),Y(f)):ctx.lineTo(X(v),Y(f))}ctx.stroke();
    ctx.fillStyle=KR;ctx.beginPath();ctx.arc(X(beta),Y(FS),6,0,7);ctx.fill();
    ctx.font="12px Arial";ctx.fillStyle="#333";ctx.fillText("β in °",690,142);ctx.fillText("0",596,142);ctx.fillText("30",764,142);
    ctx.fillText("Seilkraft in N",606,26);ctx.fillText("300",574,30);ctx.restore();
    w.innerHTML=`<div>Neigung β = ${fmt(beta,1)}°</div><div>Durchhang: ${fmt(sag/(xr-xl)*3*100,0)} cm bei 3 m Seil</div>
     <div class="ges">Seilkraft F<sub>S</sub> = ${fmt(FS)} N, das ${fmt(FS/FG,1)}-Fache der Gewichtskraft</div>`;
  }));
}

/* ================= Animation Kapitel 4: Ikarus auf der Rampe ================= */
function auto(ctx,x,y,al,s=1){ // x,y = Mittelpunkt auf der Ebene (Unterkante Räder), al = Neigung (rad), Ebene steigt nach rechts
  ctx.save();ctx.translate(x,y);ctx.rotate(-al);ctx.scale(s,s);
  ctx.fillStyle="#9fb3c8";ctx.strokeStyle="#333";ctx.lineWidth=2.5;
  ctx.beginPath();ctx.roundRect(-55,-42,110,28,6);ctx.fill();ctx.stroke();
  ctx.fillStyle="#222";[-32,32].forEach(dx=>{ctx.beginPath();ctx.arc(dx,-11,11,0,7);ctx.fill()});
  ctx.restore();
}
function animRampe(host){
  const K=makeCanvas(host,800,480),ctx=K.ctx;
  const reg=el('<div class="reg"></div>');host.appendChild(reg);
  let al=30,ziel=30,zer=true;
  regler(reg,"Neigungswinkel α:",0,60,1,30,v=>{ziel=v;return v+"°"});
  const ct=el('<div class="ctrl"></div>');host.appendChild(ct);
  knopf(ct,"Zerlegung aus",b=>{zer=!zer;b.textContent=zer?"Zerlegung aus":"Zerlegung ein";b.classList.toggle("aus",!zer)});
  const w=el('<div class="werte"></div>');host.appendChild(w);
  const FG=4.9,S=48,A={x:60,y:440};
  stopper.push(loop(dt=>{
    al+=(ziel-al)*Math.min(1,dt*8);const a=al*RAD;
    ctx.fillStyle="#f6f4ee";ctx.fillRect(0,0,800,480);
    const L=Math.min(700,a>0.01?400/Math.sin(a):700);const T={x:A.x+L*Math.cos(a),y:A.y-L*Math.sin(a)};
    ctx.fillStyle="#d9b98a";ctx.strokeStyle="#6b4f2a";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(T.x,T.y);ctx.lineTo(T.x,A.y);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle="#bbb";ctx.fillRect(0,A.y,800,40);
    ctx.beginPath();ctx.arc(A.x,A.y,70,-a,0);ctx.strokeStyle="#333";ctx.lineWidth=2;ctx.stroke();text(ctx,"α",A.x+80,A.y-14,"#333",20);
    const d=Math.min(L*0.5,330),C={x:A.x+d*Math.cos(a),y:A.y-d*Math.sin(a)};
    const t={x:Math.cos(a),y:-Math.sin(a)},n={x:-Math.sin(a),y:-Math.cos(a)};
    // Kraftmesser-Schnur hangaufwärts
    const H={x:C.x+t.x*150+n.x*28,y:C.y+t.y*150+n.y*28};
    ctx.strokeStyle="#666";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(C.x+t.x*55+n.x*28,C.y+t.y*55+n.y*28);ctx.lineTo(H.x,H.y);ctx.stroke();
    kraftmesser(ctx,H.x+t.x*28,H.y+t.y*28,-a,FG*Math.sin(a),5);
    text(ctx,"Haltekraft "+fmt(FG*Math.sin(a))+" N",H.x+t.x*30+n.x*30,H.y+t.y*30+n.y*30,"#333",16,"center");
    auto(ctx,C.x,C.y,a,1.25);teddy(ctx,C.x+n.x*84,C.y+n.y*84,0.62);
    const P={x:C.x+n.x*28,y:C.y+n.y*28};
    const G={x:P.x,y:P.y+FG*S},FHv={x:P.x-t.x*FG*Math.sin(a)*S,y:P.y-t.y*FG*Math.sin(a)*S},FNv={x:P.x-n.x*FG*Math.cos(a)*S,y:P.y-n.y*FG*Math.cos(a)*S};
    if(zer){ctx.save();ctx.setLineDash([6,6]);ctx.strokeStyle="#444";ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(FHv.x,FHv.y);ctx.lineTo(G.x,G.y);ctx.lineTo(FNv.x,FNv.y);ctx.stroke();ctx.restore();
      pfeil(ctx,P.x,P.y,FHv.x,FHv.y);pfeil(ctx,P.x,P.y,FNv.x,FNv.y);
      kraftLabel(ctx,"FH",null,FHv.x-12,FHv.y-6,"right");kraftLabel(ctx,"FN",null,FNv.x+12,FNv.y+8,"left")}
    pfeil(ctx,P.x,P.y,G.x,G.y,KR2,6);kraftLabel(ctx,"FG","4,90 N",G.x+10,G.y+12);
    w.innerHTML=`<div>Hangabtriebskraft F<sub>H</sub> = ${fmt(FG*Math.sin(a))} N</div><div>Normalkraft F<sub>N</sub> = ${fmt(FG*Math.cos(a))} N</div>
     <div class="ges">α = ${fmt(al,0)}°: F<sub>H</sub> = F<sub>G</sub> · sin α, F<sub>N</sub> = F<sub>G</sub> · cos α</div>`;
  }));
}

/* ================= Animation Kapitel 5: Hängematte und Slackline ================= */
function baum(ctx,x,yB){ctx.fillStyle="#7a5230";ctx.fillRect(x-14,yB-300,28,300);ctx.fillStyle="#4f8f3a";[[0,-320,62],[-34,-280,46],[34,-282,46]].forEach(([dx,dy,r])=>{ctx.beginPath();ctx.arc(x+dx,yB+dy,r,0,7);ctx.fill()})}
function animHaengematte(host){
  const K=makeCanvas(host,800,460),ctx=K.ctx;
  const reg=el('<div class="reg"></div>');host.appendChild(reg);
  let mode="h",beta=30,zb=30,dh=0.75,zd=0.75,m=70;
  const ct=el('<div class="ctrl"></div>');host.insertBefore(ct,reg);
  const bh=knopf(ct,"Hängematte",()=>{mode="h";bh.classList.remove("aus");bs.classList.add("aus");lb.style.display="";ld.style.display="none"});
  const bs=knopf(ct,"Slackline",()=>{mode="s";bs.classList.remove("aus");bh.classList.add("aus");lb.style.display="none";ld.style.display=""},true);
  regler(reg,"Masse der Person:",50,100,1,70,v=>{m=v;return v+" kg"});
  regler(reg,"Aufhängewinkel β:",3,45,1,30,v=>{zb=v;return v+"°"});const lb=reg.lastChild;
  regler(reg,"Durchhang der Slackline:",0.1,1.5,0.05,0.75,v=>{zd=v;return fmt(v,2).replace(/0$/,"")+" m"});const ld=reg.lastChild;ld.style.display="none";
  const w=el('<div class="werte"></div>');host.appendChild(w);
  const yB=440,xL=70,xR=730;
  stopper.push(loop(dt=>{
    beta+=(zb-beta)*Math.min(1,dt*8);dh+=(zd-dh)*Math.min(1,dt*8);
    const FG=m*9.81;ctx.fillStyle="#eaf4fb";ctx.fillRect(0,0,800,460);ctx.fillStyle="#bfe0a8";ctx.fillRect(0,yB,800,20);
    baum(ctx,xL,yB);baum(ctx,xR,yB);
    let b,FS,AL,AR,ML,MR;
    if(mode==="h"){
      b=beta*RAD;const yA=175;AL={x:xL+14,y:yA};AR={x:xR-14,y:yA};
      const span=150;ML={x:AL.x+span,y:yA+span*Math.tan(b)};MR={x:AR.x-span,y:ML.y};
      ctx.strokeStyle="#555";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(AL.x,AL.y);ctx.lineTo(ML.x,ML.y);ctx.moveTo(AR.x,AR.y);ctx.lineTo(MR.x,MR.y);ctx.stroke();
      const sagH=55;ctx.fillStyle="#e9893a";ctx.strokeStyle="#9b5216";ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(ML.x,ML.y);
      ctx.quadraticCurveTo(400,ML.y+2*sagH,MR.x,MR.y);ctx.quadraticCurveTo(400,ML.y+2*sagH-28,ML.x,ML.y);ctx.fill();ctx.stroke();
      // Person liegend
      const yP=ML.y+sagH-16;ctx.strokeStyle="#2b3a4a";ctx.lineWidth=12;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(330,yP);ctx.quadraticCurveTo(400,yP+16,470,yP-4);ctx.stroke();
      ctx.beginPath();ctx.arc(318,yP-12,15,0,7);ctx.fillStyle="#f1d2b0";ctx.fill();ctx.lineWidth=3;ctx.stroke();
      FS=FG/(2*Math.sin(b));
    }else{
      const y0=255,px=(xR-xL-28)/15;AL={x:xL+14,y:y0};AR={x:xR-14,y:y0};b=Math.atan(dh/7.5);
      const M={x:400,y:y0+dh*px};ML=MR=M;
      ctx.strokeStyle="#d04a8a";ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(AL.x,AL.y);ctx.lineTo(M.x,M.y);ctx.lineTo(AR.x,AR.y);ctx.stroke();
      ctx.strokeStyle="#2b3a4a";ctx.lineWidth=7;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(M.x-14,M.y-3);ctx.lineTo(M.x,M.y-70);ctx.lineTo(M.x+14,M.y-3);
      ctx.moveTo(M.x,M.y-70);ctx.lineTo(M.x,M.y-125);ctx.moveTo(M.x-55,M.y-120);ctx.lineTo(M.x,M.y-110);ctx.lineTo(M.x+55,M.y-128);ctx.stroke();
      ctx.beginPath();ctx.arc(M.x,M.y-142,16,0,7);ctx.fillStyle="#f1d2b0";ctx.fill();ctx.lineWidth=3;ctx.stroke();
      FS=FG/(2*Math.sin(b));text(ctx,"Länge 15,0 m",400,y0-200,"#555",16,"center",false);
    }
    const L=Math.min(210,FS/25);const uL={x:ML.x-AL.x,y:ML.y-AL.y},nL=Math.hypot(uL.x,uL.y);
    pfeil(ctx,AL.x,AL.y,AL.x+uL.x/nL*L,AL.y+uL.y/nL*L,KR,6);pfeil(ctx,AR.x,AR.y,AR.x-uL.x/nL*L,AR.y+uL.y/nL*L,KR,6);
    kraftLabel(ctx,"FS",fmtK(FS)+" N",AL.x+6,AL.y-30,"left",19);kraftLabel(ctx,"FS",fmtK(FS)+" N",AR.x-6,AR.y-30,"right",19);
    if(FS/25>210)text(ctx,"Pfeile gekürzt",400,22,"#777",14,"center",false);
    w.innerHTML=`<div>Neigung der Seile β = ${fmt(b/RAD)}°</div><div>Gewichtskraft F<sub>G</sub> = ${fmtK(FG)} N</div>
     <div class="ges">Kraft an jedem Baum F<sub>S</sub> = ${fmtK(FS)} N, das ${fmt(FS/FG)}-Fache der Gewichtskraft</div>`;
  }));
}

/* ================= Interaktiv: Kräfte addieren am Raster ================= */
function aufgabeAddieren(host){
  const K=makeCanvas(host,640,480),ctx=K.ctx,G=32,O={x:320,y:256};
  const ct=el('<div class="ctrl"></div>');host.appendChild(ct);
  const fb=el('<div class="fb"></div>'),info=el('<p class="hinweis">Das gestrichelte Parallelogramm bilden F<sub>1</sub> und F<sub>2</sub>. Ziehe den Punkt mit Finger oder Maus an die Spitze der Gesamtkraft. 1 Kästchen ≙ 1 N.</p>');host.appendChild(info);host.appendChild(fb);
  let F1,F2,U,gezeigt=false,folge=0,zieh=false;
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  function neu(){
    do{F1={x:rnd(-5,6),y:rnd(-5,4)};F2={x:rnd(-5,6),y:rnd(-5,4)}}
    while(Math.hypot(F1.x,F1.y)<2||Math.hypot(F2.x,F2.y)<2||Math.abs(F1.x+F2.x)>8||(F1.y+F2.y)<-6||(F1.y+F2.y)>6||Math.abs(F1.x*F2.y-F1.y*F2.x)<4);
    U={x:0,y:0};gezeigt=false;fb.className="fb";
  }
  const toPx=v=>({x:O.x+v.x*G,y:O.y-v.y*G});
  const ang=v=>{let a=Math.atan2(v.y,v.x)/RAD;return a<0?a+360:a};
  function draw(){
    ctx.fillStyle="#fff";ctx.fillRect(0,0,640,480);grid(ctx,640,480,G,"#dfe6e1");
    const R={x:F1.x+F2.x,y:F1.y+F2.y};
    {const a=toPx(F1),b=toPx(F2),r=toPx(R);ctx.save();ctx.setLineDash([7,6]);ctx.strokeStyle="#555";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(r.x,r.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.restore();
     if(gezeigt)pfeil(ctx,O.x,O.y,r.x,r.y,"#7a7a7a",5,true)}
    const p1=toPx(F1),p2=toPx(F2);pfeil(ctx,O.x,O.y,p1.x,p1.y);pfeil(ctx,O.x,O.y,p2.x,p2.y);
    kraftLabel(ctx,"F1",fmt(Math.hypot(F1.x,F1.y))+" N",p1.x+8,p1.y-14);kraftLabel(ctx,"F2",fmt(Math.hypot(F2.x,F2.y))+" N",p2.x+8,p2.y-14);
    const pu=toPx(U);if(U.x||U.y){pfeil(ctx,O.x,O.y,pu.x,pu.y,KR2,7);kraftLabel(ctx,"Fges",fmt(Math.hypot(U.x,U.y))+" N",pu.x+10,pu.y+18)}
    ctx.beginPath();ctx.arc(pu.x,pu.y,13,0,7);ctx.fillStyle="rgba(0,160,74,.25)";ctx.fill();ctx.strokeStyle=KR2;ctx.lineWidth=2;ctx.stroke();
    ctx.beginPath();ctx.arc(O.x,O.y,5,0,7);ctx.fillStyle="#333";ctx.fill();
    text(ctx,"Richtig in Folge: "+folge,630,20,"#1E5B34",17,"right");
  }
  K.c.addEventListener("pointerdown",e=>{zieh=true;K.c.setPointerCapture(e.pointerId);mv(e)});
  K.c.addEventListener("pointermove",e=>{if(zieh)mv(e)});K.c.addEventListener("pointerup",()=>zieh=false);
  function mv(e){const p=K.pos(e);U={x:Math.round((p.x-O.x)/G),y:Math.round((O.y-p.y)/G)};fb.className="fb";draw()}
  knopf(ct,"Prüfen",()=>{const R={x:F1.x+F2.x,y:F1.y+F2.y};
    if(U.x===R.x&&U.y===R.y){folge++;fb.className="fb ok";fb.innerHTML=`Richtig! F<sub>ges</sub> = ${fmt(Math.hypot(R.x,R.y))} N. Tippe auf „Neue Aufgabe“.`}
    else{folge=0;gezeigt=true;const fu=Math.hypot(U.x,U.y),fr=Math.hypot(R.x,R.y);
      fb.className="fb nein";fb.innerHTML=`Noch nicht. Dein Pfeil: ${fmt(fu)} N, richtig wären ${fmt(fr)} N. Der graue Pfeil zeigt die richtige Diagonale.`}
    draw()});
  knopf(ct,"Neue Aufgabe",()=>{neu();draw()});
  K.redraw=draw;neu();draw();
}

/* ================= Interaktiv: Kräfte zerlegen (Seile oder Rampe) ================= */
function aufgabeZerlegen(host,art){
  const K=makeCanvas(host,640,480),ctx=K.ctx,G=32;
  const ct=el('<div class="ctrl"></div>');host.appendChild(ct);
  const info=el(`<p class="hinweis">${art!=="rampe"?"Ziehe die beiden grünen Punkte entlang der Seile":"Ziehe die beiden grünen Punkte: einer entlang der Rampe, einer senkrecht dazu"}. Das gestrichelte Parallelogramm zeigt, was deine beiden Teilkräfte zusammen ergeben. Es muss genau ${art!=="rampe"?"die Gegenkraft":"F<sub>G</sub>"} treffen. 1 Kästchen ≙ 1 N.</p>`);
  const fb=el('<div class="fb"></div>');host.appendChild(info);host.appendChild(fb);
  let O,FG,u1,u2,t1,t2,w1,w2,gezeigt,folge=0,aktiv=null,al;
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  function neu(){
    FG=rnd(4,7);gezeigt=false;fb.className="fb";t1=1.5;t2=1.5;
    if(art==="seile"){O={x:320,y:300};const b1=rnd(4,14)*5*RAD,b2=rnd(4,14)*5*RAD;u1={x:-Math.cos(b1),y:Math.sin(b1)};u2={x:Math.cos(b2),y:Math.sin(b2)};
      const s=Math.sin(b1+b2);w1=FG*Math.cos(b2)/s;w2=FG*Math.cos(b1)/s;
      if(w1>8.5||w2>8.5)return neu();}
    else if(art==="haengematte"){O={x:320,y:300};const b=rnd(2,8)*5*RAD;u1={x:-Math.cos(b),y:Math.sin(b)};u2={x:Math.cos(b),y:Math.sin(b)};
      w1=w2=FG/(2*Math.sin(b));if(w1>8.5)return neu();}
    else{O={x:300,y:150};al=rnd(3,10)*5*RAD;u1={x:-Math.cos(al),y:-Math.sin(al)};u2={x:Math.sin(al),y:-Math.cos(al)};w1=FG*Math.sin(al);w2=FG*Math.cos(al)}
  }
  const P=(u,t)=>({x:O.x+u.x*t*G,y:O.y-u.y*t*G});
  function draw(){
    ctx.fillStyle="#fff";ctx.fillRect(0,0,640,480);grid(ctx,640,480,G,"#dfe6e1");
    if(art!=="rampe"){[u1,u2].forEach(u=>{const E={x:O.x+u.x*600,y:O.y-u.y*600};ctx.strokeStyle="#888";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(O.x,O.y);ctx.lineTo(E.x,E.y);ctx.stroke()});
      teddy(ctx,O.x,O.y+2,0.8);pfeil(ctx,O.x,O.y,O.x,O.y-FG*G,KR,3,true);text(ctx,"Gegenkraft",O.x+8,O.y-FG*G-10,KR2,15);
      pfeil(ctx,O.x,O.y,O.x,Math.min(470,O.y+FG*G),KR2,6);kraftLabel(ctx,"FG",FG+",00 N",O.x+36,O.y+110);}
    else{const d={x:Math.cos(al),y:-Math.sin(al)};ctx.fillStyle="#e7d3b0";ctx.strokeStyle="#6b4f2a";ctx.lineWidth=3;
      const A={x:O.x-d.x*400-Math.sin(al)*0,y:O.y-d.y*400},B={x:O.x+d.x*400,y:O.y+d.y*400};
      ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);ctx.lineTo(B.x,480);ctx.lineTo(A.x,480);ctx.closePath();ctx.globalAlpha=.55;ctx.fill();ctx.globalAlpha=1;ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);ctx.stroke();
      pfeil(ctx,O.x,O.y,O.x,O.y+FG*G,KR2,6);kraftLabel(ctx,"FG",FG+",00 N",O.x+10,O.y+FG*G-8);
      text(ctx,"α = "+fmt(al/RAD,0)+"°",12,465,"#333",17,"left");
      ctx.save();ctx.setLineDash([4,6]);ctx.strokeStyle="#aaa";ctx.lineWidth=1.5;[u1,u2].forEach(u=>{ctx.beginPath();ctx.moveTo(O.x-u.x*500,O.y+u.y*500);ctx.lineTo(O.x+u.x*500,O.y-u.y*500);ctx.stroke()});ctx.restore();}
    const ziel=art!=="rampe"?{x:O.x,y:O.y-FG*G}:{x:O.x,y:O.y+FG*G};
    if(gezeigt){const a=P(u1,w1),b=P(u2,w2);
      pfeil(ctx,O.x,O.y,a.x,a.y,"#7a7a7a",4,true);pfeil(ctx,O.x,O.y,b.x,b.y,"#7a7a7a",4,true)}
    const p1=P(u1,t1),p2=P(u2,t2),Sm={x:p1.x+p2.x-O.x,y:p1.y+p2.y-O.y};
    ctx.save();ctx.setLineDash([5,5]);ctx.strokeStyle=KR2;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(p1.x,p1.y);ctx.lineTo(Sm.x,Sm.y);ctx.lineTo(p2.x,p2.y);ctx.stroke();ctx.restore();
    pfeil(ctx,O.x,O.y,Sm.x,Sm.y,"rgba(0,117,58,.45)",3);
    pfeil(ctx,O.x,O.y,p1.x,p1.y);pfeil(ctx,O.x,O.y,p2.x,p2.y);
    const n1=art!=="rampe"?"F1":"FH",n2=art!=="rampe"?"F2":"FN";
    kraftLabel(ctx,n1,fmt(t1,1)+" N",p1.x-10,p1.y-16,"right");kraftLabel(ctx,n2,fmt(t2,1)+" N",p2.x+10,p2.y-16,"left");
    [p1,p2].forEach(p=>{ctx.beginPath();ctx.arc(p.x,p.y,13,0,7);ctx.fillStyle="rgba(0,160,74,.25)";ctx.fill();ctx.strokeStyle=KR2;ctx.lineWidth=2;ctx.stroke()});
    text(ctx,"Richtig in Folge: "+folge,630,20,"#1E5B34",17,"right");
  }
  function proj(p,u){return Math.max(0,Math.min(12,Math.round((((p.x-O.x)*u.x-(p.y-O.y)*u.y)/G)*10)/10))}
  K.c.addEventListener("pointerdown",e=>{const p=K.pos(e),a=P(u1,t1),b=P(u2,t2);
    const d1=Math.hypot(p.x-a.x,p.y-a.y),d2=Math.hypot(p.x-b.x,p.y-b.y);
    const q1=proj(p,u1),q2=proj(p,u2);aktiv=Math.min(d1,d2)<40?(d1<d2?1:2):null;
    if(!aktiv){const e1=Math.hypot(p.x-P(u1,q1).x,p.y-P(u1,q1).y),e2=Math.hypot(p.x-P(u2,q2).x,p.y-P(u2,q2).y);aktiv=Math.min(e1,e2)<40?(e1<e2?1:2):null}
    if(aktiv){K.c.setPointerCapture(e.pointerId);mv(e)}});
  K.c.addEventListener("pointermove",e=>{if(aktiv)mv(e)});K.c.addEventListener("pointerup",()=>aktiv=null);
  function mv(e){const p=K.pos(e);if(aktiv===1)t1=proj(p,u1);else t2=proj(p,u2);fb.className="fb";draw()}
  knopf(ct,"Prüfen",()=>{const ok=Math.abs(t1-w1)<=0.25&&Math.abs(t2-w2)<=0.25;
    const n1=art!=="rampe"?"F<sub>1</sub>":"F<sub>H</sub>",n2=art!=="rampe"?"F<sub>2</sub>":"F<sub>N</sub>";
    if(ok){folge++;fb.className="fb ok";fb.innerHTML=`Richtig! ${n1} = ${fmt(w1)} N und ${n2} = ${fmt(w2)} N. Tippe auf „Neue Aufgabe“.`}
    else{folge=0;gezeigt=true;fb.className="fb nein";fb.innerHTML=`Noch nicht. Richtig wären ${n1} = ${fmt(w1)} N und ${n2} = ${fmt(w2)} N. Die grauen Pfeile zeigen die richtigen Teilkräfte.`}
    draw()});
  knopf(ct,"Neue Aufgabe",()=>{neu();draw()});
  K.redraw=draw;neu();draw();
}
