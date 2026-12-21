"use strict";
/* Seitenaufbau einer Kapitel-App: Niveauwahl, dann drei Kacheln */
const KAP={
 k2:{titel:"Kapitel 2",name:"Kräfte addieren",blatt:"Übungsblatt 2",
  anim:[{h:"Animation: Kräfte in einer Richtung",sub:"Lena und Tim ziehen einen Schlitten. Ziehen sie in die gleiche Richtung, addiert man die Beträge. Ziehen sie gegeneinander, subtrahiert man sie. Die Gesamtkraft zeigt dann in Richtung der größeren Kraft.",f:h=>animGerade(h)},
        {h:"Animation: Ring mit drei Kraftmessern",sub:"Wie im Versuch: Zwei Kraftmesser ziehen mit 4 N und 3 N am Ring. Der dritte hält dagegen. Verändere den Winkel.",f:h=>animRing(h)}],
  zusatz:{h:"Zusatzaufgabe 2",sub:"Übungsblatt 2: Konstruiere die Gesamtkraft. Ziehe die Spitze von F<sub>ges</sub> an die richtige Stelle.",f:h=>aufgabeAddieren(h)}},
 k3:{titel:"Kapitel 3",name:"Kräfte zerlegen",blatt:"Übungsblatt 3",
  anim:[{h:"Animation: Ikarus in den Seilen",sub:"Verändere die Neigung der Seile. Was zeigen die Kraftmesser?",f:h=>animIkarus(h)},
        {h:"Animation: Seil-Challenge",sub:"Zwei ziehen ein Seil mit einer vollen 1,5-l-Flasche straff. Wie groß wird die Seilkraft?",f:h=>animChallenge(h)}],
  zusatz:{h:"Zusatzaufgabe 2",sub:"Übungsblatt 3: Zerlege die Gegenkraft in die beiden Seilrichtungen.",f:h=>aufgabeZerlegen(h,"seile")}},
 k4:{titel:"Kapitel 4",name:"Ikarus auf der Rampe",blatt:"Übungsblatt 4",
  anim:[{h:"Animation: Ikarus auf der Rampe",sub:"Ikarus sitzt im Spielzeugauto. Verändere den Neigungswinkel.",f:h=>animRampe(h)}],
  zusatz:{h:"Zusatzaufgabe 1",sub:"Übungsblatt 4: Zerlege die Gewichtskraft in Hangabtriebskraft und Normalkraft.",f:h=>aufgabeZerlegen(h,"rampe")}},
 k5:{titel:"Kapitel 5",name:"Hängematte und Slackline",blatt:"Übungsblatt 4",
  anim:[{h:"Animation: Hängematte und Slackline",sub:"Verändere den Aufhängewinkel oder den Durchhang. Wie stark ziehen die Seile an den Bäumen?",f:h=>animHaengematte(h)}],
  zusatz:{h:"Zusatzaufgabe 2",sub:"Übungsblatt 4: Ikarus liegt in einer Mini-Hängematte. Zerlege die Gegenkraft in die beiden Seilrichtungen.",f:h=>aufgabeZerlegen(h,"haengematte")}}
};
const K_ID=document.body.dataset.kap, KP=KAP[K_ID];
const main=document.getElementById("main"), nivlink=document.getElementById("nivlink");
let N=parseInt(new URLSearchParams(location.search).get("n"))||0;
document.title=KP.titel+": "+KP.name;
document.getElementById("titel").textContent=KP.titel+": "+KP.name;
function stop(){stopper.forEach(f=>f());stopper=[]}
function url(teil){return "?n="+N+(teil?"#"+teil:"")}
function niveauwahl(){
  stop();nivlink.style.display="none";
  main.innerHTML=`<div class="card">Die Aufträge stehen auf ${KP.blatt}. Hier findest du die Animation, Tipps und die Zusatzaufgabe.
  <p class="lf">Warum soll man eine Hängematte nicht straff spannen?</p></div>
  <div class="card"><b>Wähle dein Niveau:</b>
  <a class="niv" href="?n=1"><b>Niveau 1</b><small>Mit Wortspeicher und drei Tipps je Auftrag</small></a>
  <a class="niv" href="?n=2"><b>Niveau 2</b><small>Mit zwei Tipps je Auftrag</small></a>
  <a class="niv" href="?n=3"><b>Niveau 3</b><small>Für Profis: ohne Tipps, mit einer Expertenfrage</small></a>
  <p style="margin:12px 0 0">Du kannst dein Niveau jederzeit wechseln. Am Ende haben alle dasselbe Ergebnis.</p></div>`;
}
function teile(){
  const t=KP.anim.map((x,i)=>({id:"animation-"+(i+1),art:"anim",titel:(KP.anim.length>1?"Animation "+(i+1):"Animation"),sub:x.h.replace("Animation: ",""),x}));
  t.push({id:"tipps",art:"tipps",titel:"Tipps",sub:N===3?"Expertenfrage":"zu den Arbeitsaufträgen"});
  t.push({id:"zusatz",art:"zusatz",titel:KP.zusatz.h,sub:"selbst zeichnen und prüfen"});
  return t;
}
function teil(id){
  stop();nivlink.style.display="";nivlink.textContent="Niveau "+N;
  const T=teile(),akt=T.find(x=>x.id===id)||T[0];
  main.innerHTML=`<p class="sub">Die Aufträge stehen auf ${KP.blatt}.</p><div class="kacheln oben"></div>`;
  const g=main.querySelector(".kacheln");
  T.forEach(x=>{const b=el(`<button class="kachel k-${x.art}${x===akt?" akt":""}"><b>${x.titel}</b>${x.sub}</button>`);
    b.onclick=()=>{location.hash=x.id};g.appendChild(b)});
  if(akt.art==="anim"){const c=el(`<div class="card"><h3>${akt.x.h}</h3><p class="sub">${akt.x.sub}</p></div>`);main.appendChild(c);akt.x.f(c)}
  else if(akt.art==="zusatz"){const z=KP.zusatz,c=el(`<div class="card"><h3>${z.h}</h3><p class="sub">${z.sub}</p></div>`);main.appendChild(c);z.f(c)}
  else hilfen();
}
function hilfen(){
  if(N===3){main.appendChild(el(`<div class="card exp"><h3>Expertenfrage</h3><p>${EXPERTE[K_ID]}</p></div>`));return}
  HILFEN[K_ID].forEach(a=>{
    const c=el(`<div class="card"><h3>Tipps: ${a.name}</h3></div>`);
    a.tipps.slice(0,N===1?3:2).forEach((t,i)=>{const b=el(`<button class="tipp">Tipp ${i+1} anzeigen</button>`),d=el(`<div class="tipptext">${t}</div>`);
      b.onclick=()=>{d.classList.toggle("offen");b.textContent=(d.classList.contains("offen")?"Tipp "+(i+1)+" ausblenden":"Tipp "+(i+1)+" anzeigen")};c.appendChild(b);c.appendChild(d)});
    main.appendChild(c)});
  if(N===1)main.appendChild(el(`<div class="card"><h3>Wortspeicher</h3>${WORT}</div>`));
}
function route(){
  if(![1,2,3].includes(N))return niveauwahl();
  teil(location.hash.slice(1));
}
nivlink.onclick=e=>{e.preventDefault();N=0;history.pushState(null,"",location.pathname);route()};
addEventListener("hashchange",route);addEventListener("popstate",route);
route();
