/* NORSKARENAEN – PROGRAMKODE. Oppgavene ligger i oppgaver.js, utseendet i stil.css. */
"use strict";

var MESTRET=0.8; /* andel riktige på første forsøk i en hel runde */
var NIVAA=[[0,"Benken"],[60,"Innbytter"],[130,"Startelleveren"],[200,"Kaptein"],[240,"Legende"],[400,"Landslaget"],[700,"Proff"],[1100,"Verdensmester"]];
var OMRAADER=["Språk","Skriving","Lesing","Fortelling","Nynorsk"];
var IK={
 hjem:"M4 11l8-7 8 7v9h-5v-6H9v6H4z",plan:"M9 5h11M9 12h11M9 19h11M4 5l1 1 2-2M4 12l1 1 2-2M4 19l1 1 2-2",penn:"M4 20l1-5L16 4l4 4L9 19zM14 6l4 4",vekst:"M4 20V4M4 20h16M8 16l4-5 3 2 5-7",
 pil:"M9 5l7 7-7 7",hake:"M5 13l4 4L19 7",kryss:"M6 6l12 12M18 6L6 18",laas:"M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3",
 avsnitt:"M4 5h16M4 9h11M4 15h16M4 19h8",saks:"M8.500 8.500L20 18M8.500 15.500L20 6M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6",
 lupe:"M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13M15.500 15.500L20 20",pensel:"M20 4c-5 2-9 6-11 10l2 2c4-2 8-6 9-12M8 15c-3 0-3 4-5 5 4 1 7 0 7-3",
 klokke:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 7v5l3 2",oye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6",
 bok:"M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14",ord:"M4 5h16v11H10l-4 4v-4H4zM8 9h8M8 12h5",
 person:"M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c0-4 4-6 8-6s8 2 8 6",lenke:"M10 14l4-4M8 11l-3 3a3.500 3.500 0 0 0 5 5l3-3M16 13l3-3a3.500 3.500 0 0 0-5-5l-3 3",
 brikker:"M3 8h7v8H3zM14 8h7v8h-7zM10 12h4",dobbel:"M4 7h10v10H4zM10 7V4h10v10h-6",stor:"M3 19l5-14 5 14M5 14h6M21 19v-8M21 15a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
 komma:"M14 9a2.500 2.500 0 1 0-2 2.500c1 3-1 5-3 6",merkelapp:"M3 4h8l10 10-7 7L4 11zM8 8h.01",blandet:"M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"
};

/* ---------- Små hjelpere ---------- */
var $=function(s){return document.querySelector(s)};
function el(tag,o){
  var n=document.createElement(tag);o=o||{};
  Object.keys(o).forEach(function(k){
    if(k==="t")n.textContent=o.t;else if(k==="k")n.className=o.k;
    else if(k==="paa")Object.keys(o.paa).forEach(function(e){n.addEventListener(e,o.paa[e])});
    else if(o[k]===true)n.setAttribute(k,"");else if(o[k]!==false&&o[k]!=null)n.setAttribute(k,o[k]);
  });
  for(var i=2;i<arguments.length;i++)if(arguments[i]!=null)n.append(arguments[i]);
  return n;
}
function svg(tag,a){var n=document.createElementNS("http://www.w3.org/2000/svg",tag);Object.keys(a).forEach(function(k){n.setAttribute(k,a[k])});for(var i=2;i<arguments.length;i++)n.append(arguments[i]);return n}
function ikon(navn){return svg("svg",{viewBox:"0 0 24 24",class:"ik","aria-hidden":"true"},svg("path",{d:IK[navn]||IK.bok}))}
function knapp(t,klasse,fn){return el("button",{t:t,k:"kn "+(klasse||""),type:"button",paa:{click:fn}})}
function ord(s){return (s.match(/[\p{L}\p{N}]+/gu)||[]).length}
function stokk(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* **ord** i oppgaveteksten blir uthevet */
function rik(node,s){s.split(/\*\*(.+?)\*\*/).forEach(function(d,i){node.append(i%2?el("em",{t:d}):d)});return node}

/* ---------- Lagring, atskilt per bruker ---------- */
var minne={},bruker="";
function raa(k,v){
  if(arguments.length===1){try{var x=localStorage.getItem(k);return x===null?(k in minne?minne[k]:null):x}catch(e){return k in minne?minne[k]:null}}
  try{localStorage.setItem(k,v);delete minne[k];return true}
  catch(e){if(e&&(e.name==="QuotaExceededError"||e.name==="NS_ERROR_DOM_QUOTA_REACHED")){if(window.lagringFull)lagringFull(k);return false}minne[k]=v;return false}
}
function nokler(){try{return Object.keys(localStorage)}catch(e){return Object.keys(minne)}}
/* Bytter side uten nytt steg i historikken. I en forhåndsvisning er adressen about:srcdoc, og da må hele adressen oppgis. */
function byttAdresse(h){try{history.replaceState(null,"",location.href.split("#")[0]+h)}catch(e){location.hash=h}}
if(location.protocol==="about:")document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();var h=a.getAttribute("href");if(h==="#innhold")$("#innhold").focus();else location.hash=h});
function fjern(k){delete minne[k];try{localStorage.removeItem(k)}catch(e){}}
/* Navnet kodes, og | skiller delene. Da kan ikke TESTA treffe dataene til TESTA_B. */
function forledFor(u){return "na_u|"+encodeURIComponent(u.toLowerCase())+"|"}
function forled(){return forledFor(bruker)}
function hentFor(u,k,std){var v=raa(forledFor(u)+k);if(v===null)return std;try{var o=JSON.parse(v);return o===null?std:o}catch(e){return std}}
function hent(k,std){var v=raa(forled()+k);if(v===null)return std;try{var o=JSON.parse(v);return o===null?std:o}catch(e){return std}}
function lagre(k,v){return raa(forled()+k,JSON.stringify(v))}

var st;
function lesTilstand(){
  st=hent("state",{});st.xp=st.xp||0;st.done=st.done||{};st.prog=st.prog||{};
  /* Data fra første versjon: merker ble gitt uten krav om riktige svar, så mestring regnes ut på nytt. */
  if(!st.v){
    OPPGAVER.forEach(function(x){
      var r=x.sporsmaal.filter(function(q){return st.done[q.id]}).length;
      var ferdig=(st.quizdone&&st.quizdone[x.id])||(st.badge&&st.badge[x.id]);
      if(!r&&!ferdig)return;
      var ok=x.type==="skriv"?!!(st.badge&&st.badge[x.id]):r/x.sporsmaal.length>=MESTRET;
      st.prog[x.id]={start:1,runder:ferdig?1:0,best:ok?1:0,forsok:0,riktige:0};
    });
    delete st.badge;delete st.quizdone;st.v=2;lagre("state",st);
  }
}
function prog(id){return st.prog[id]||(st.prog[id]={start:0,runder:0,best:0,forsok:0,riktige:0})}
function status(id){var p=st.prog[id];if(!p||!p.start)return ["","Ikke startet"];if(p.runder&&p.best>=MESTRET)return ["mestret","Mestret"];if(p.runder)return ["gjennomfort","Gjennomført"];return ["pabegynt","Påbegynt"]}
function mestret(id){return status(id)[0]==="mestret"}
function poeng(nokkel,p){if(st.done[nokkel])return;st.done[nokkel]=1;st.xp+=p;lagre("state",st)}
/* Per dag: antall svar, riktige på første forsøk og estimerte sekunder. Pauser over 90 sekunder teller som 90. */
function dagnokkel(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
var forrigeSvar=0;
function loggSvar(id,rett){
  var naa=Date.now(),d=dagnokkel(new Date());st.dager=st.dager||{};var x=st.dager[d]||(st.dager[d]=[0,0,0]);
  x[0]++;if(rett)x[1]++;x[2]+=forrigeSvar?Math.min(90,Math.round((naa-forrigeSvar)/1000)):20;forrigeSvar=naa;
  st.logg=(st.logg||[]).concat([[id,rett?1:0,naa]]).slice(-80);
}
function registrer(x,q,rett){var p=prog(x.id);p.start=1;p.forsok++;p.sist=new Date().toISOString();loggSvar(q.id,rett);if(!rett){p.feil=p.feil||{};p.feil[q.id]=(p.feil[q.id]||0)+1}if(rett){p.riktige++;poeng(q.id,x.type==="skriv"?5:10)}lagre("state",st)}
function nivaa(){var i=0;while(i+1<NIVAA.length&&st.xp>=NIVAA[i+1][0])i++;var n=NIVAA[i+1];return {navn:NIVAA[i][1],neste:n?n[1]:null,igjen:n?n[0]-st.xp:0,andel:n?(st.xp-NIVAA[i][0])/(n[0]-NIVAA[i][0]):1}}

/* Samme elev i flere faner: hent siste tilstand når en annen fane lagrer. */
addEventListener("storage",function(e){
  if(!bruker||!e.key||e.key.indexOf(forled())!==0)return;
  var k=e.key.slice(forled().length);
  if(k==="state")lesTilstand();
  if(k==="text"||k==="title"||k==="goal"){var f=document.getElementById(k);if(f&&f!==document.activeElement)f.value=hent(k,"")}
});

/* ---------- Pakker ---------- */
function aapen(id){var p=PAKKER.find(function(p){return p.id===id});return !p||new Date()>=new Date(p.dato+"T00:00:00")||hent("open",[]).indexOf(id)>-1||!!(window.PLATTFORM&&PLATTFORM.aapnet(id))}
function aapne(id){var o=hent("open",[]);if(o.indexOf(id)<0){o.push(id);lagre("open",o)}}
function tilgjengelige(){return OPPGAVER.filter(function(x){return !x.pakke||aapen(x.pakke)})}
function finn(id){return OPPGAVER.find(function(x){return x.id===id})}

/* ---------- Temaer og skriveoppdrag ----------
   Rekkefølgen er et forslag. Ingenting er låst bak noe annet, bortsett fra pakkene. */
var FOLGER="Med øvingsresultater ser læreren hvilke øvelser du har gjort, og hvor mange svar som var riktige.";
/* To knapper når eleven har øvd. Uten øving finnes det ingenting å velge mellom. */
function wordKnapper(lag){return resultatfil()?[knapp("Word med øvingsresultater","hoved",function(){lag(true)}),knapp("Word med bare teksten","",function(){lag(false)})]:[knapp("Last ned som Word","hoved",function(){lag(false)})]}
var TRINNAVN=["Grunntrening","Kampnivå","Mesterutfordring"];
function oppdrag(id){return SKRIVEOPPDRAG.find(function(x){return x.id===id})}
function kanAapnes(x){return !x.pakke||aapen(x.pakke)}
function temaer(omraade){return TEMAER.filter(function(t){return kanAapnes(t)&&(!omraade||t.omraade===omraade)})}
/* Bare det eleven har tilgang til. Tomme grupper faller bort. */
function rekke(t){return t.rekke.map(function(r){if(!Array.isArray(r)){var x=finn(r);return kanAapnes(x)?x:null}var l=r.map(oppdrag).filter(kanAapnes);return l.length?l:null}).filter(Boolean)}
function temaFor(id){return TEMAER.find(function(t){return t.rekke.some(function(r){return Array.isArray(r)?r.indexOf(id)>-1:r===id})})}
/* [klasse, tekst, ferdig] */
function tekststatus(id){
  if(window.PLATTFORM){var p=PLATTFORM.tekststatus(id);if(p)return p}
  /* Lastet ned: fila er laget. Fullført: eleven sier seg ferdig. Kompetanse avgjøres bare av læreren. */
  var h=hent("tekst_"+id,null)||{};if(h.ferdig)return ["","Fullført",true];if(h.lastet)return ["pabegynt","Lastet ned",false];
  return ord(hent("utk_"+id,"")||"")?["pabegynt","Utkast",false]:["","",false];
}
function temaTall(t){var o=0,m=0,s=0,f=0;rekke(t).forEach(function(r){if(Array.isArray(r))r.forEach(function(q){s++;if(tekststatus(q.id)[2])f++});else{o++;if(mestret(r.id))m++}});return {ov:o,mestret:m,tekster:s,skrevet:f}}
/* Første øvelse som ikke er mestret, eller første skrivepunkt uten en ferdig tekst */
function nesteITema(t){return rekke(t).find(function(r){return Array.isArray(r)?!r.some(function(q){return tekststatus(q.id)[2]}):!mestret(r.id)})||null}
function minutter(x){return x.sporsmaal?Math.max(3,Math.round(Math.min(x.type==="skriv"?8:99,x.sporsmaal.length)*.6)+(x.tekst?2:0)):[15,30,60][x.nivaa-1]}

function lagringstekst(t){$("#lagring").textContent=t||(bruker?"Alt lagres på denne PC-en. Ingenting sendes videre.":"")}

/* ---------- Ramme og sidebytte ---------- */
var SIDER=[["hjem","Hjem","hjem"],["plan","Min plan","plan"],["skriv","Skriverom","penn"],["utvikling","Utvikling","vekst"]];
SIDER.forEach(function(s){$("#nav").append(el("button",{type:"button","data-s":s[0],paa:{click:function(){location.hash=s[0]}}},ikon(s[2]),s[1]))});
function vis(navn,klasse){
  document.body.classList.remove("fokus");
  document.querySelectorAll("#nav button").forEach(function(b){if(b.dataset.s===navn)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
  var m=$("#innhold"),s=el("div",{k:"side "+(klasse||"")});m.replaceChildren(s);scrollTo(0,0);return s;
}
var forsteVisning=true;
function rute(){
  var h=decodeURIComponent(location.hash.slice(1));
  if(h==="innhold")return;
  if(window.PLATTFORM&&PLATTFORM.rute(h))return;
  if(h==="larer"){larer();return}
  if(!bruker){innlogging();return}
  var a=h.split("/");
  if(h.indexOf("apne-")===0&&PAKKER.some(function(p){return p.id===h.slice(5)})){aapne(h.slice(5));byttAdresse("#hjem");hjem()}
  else if(a[0]==="ov"&&a[1]==="blandet")ovSkriv(null);
  else if(a[0]==="ov"&&finn(a[1])&&(!finn(a[1]).pakke||aapen(finn(a[1]).pakke)))ovelse(finn(a[1]),+a[2]||0);
  else if(a[0]==="tema"&&temaer().some(function(t){return t.id===a[1]}))temaside(TEMAER.find(function(t){return t.id===a[1]}));
  else if(a[0]==="tekst"&&oppdrag(a[1])&&kanAapnes(oppdrag(a[1])))oppdragside(oppdrag(a[1]));
  else if(a[0]==="plan")plan();else if(a[0]==="skriv")skriverom();else if(a[0]==="utvikling")utvikling();else hjem();
  if(!forsteVisning&&!$("#innhold").contains(document.activeElement))$("#innhold").focus({preventScroll:true});
  forsteVisning=false;
}
addEventListener("hashchange",rute);

/* ---------- Innlogging ---------- */
function innlogging(){
  $("#nav").hidden=true;$("#bruker").hidden=true;lagringstekst("");
  var s=vis("","smal"),f=el("form",{k:"kort"}),i=el("input",{id:"uname",type:"text",autocomplete:"off",spellcheck:"false"}),m=el("p",{k:"dempet melding",role:"status"});
  f.append(el("h1",{t:"Klar for å øve?"}),el("p",{t:"Skriv brukernavnet du har fått av læreren."}),
    el("div",{k:"felt"},el("label",{for:"uname",t:"Brukernavn"}),i),el("div",{k:"rad"},el("button",{type:"submit",id:"unameGo",k:"kn hoved",t:"Gå inn"})),m,
    el("p",{k:"dempet",t:"Du trenger ikke passord. Deler du PC med andre, kan de åpne arbeidet ditt ved å skrive brukernavnet ditt."}));
  f.addEventListener("submit",function(e){
    e.preventDefault();var v=i.value.trim().replace(/\s+/g," ");
    if(!v){m.textContent="Skriv brukernavnet ditt først.";i.focus();return}
    loggInn(v);
  });
  s.append(f);i.focus();
}
function gamle(){return nokler().filter(function(k){return k.indexOf("na_")===0&&!/^na_(u\||u_|p\||username$)/.test(k)})}
function overta(){gamle().forEach(function(k){raa(forled()+k.slice(3),raa(k));fjern(k)})}
function loggInn(v){
  bruker=v;raa("na_username",JSON.stringify(v));
  if(gamle().length&&raa(forled()+"state")===null){
    var s=vis("","smal"),k=el("div",{k:"kort"},el("h1",{t:"Er dette arbeidet ditt?"}),el("p",{t:"Det ligger poeng og tekster på denne PC-en fra før, uten navn på hvem som eier dem."}));
    k.append(el("div",{k:"rad"},knapp("Ja, det er mitt","hoved",function(){overta();start()}),knapp("Nei, start på nytt","",start)));s.append(k);return;
  }
  start();
}
function start(){
  lesTilstand();$("#nav").hidden=false;
  var b=$("#bruker");b.hidden=false;b.textContent=bruker;b.setAttribute("aria-label","Innlogget som "+bruker+". Bytt bruker");b.title="Bytt bruker";
  lagringstekst("");fjern(forled()+"venter");rute();
}
$("#bruker").addEventListener("click",function(){bruker="";fjern("na_username");byttAdresse("#hjem");innlogging()});

/* ---------- Hjem ---------- */
function rad(x){
  var s=status(x.id);
  return el("button",{type:"button",k:"ov",paa:{click:function(){location.hash="ov/"+x.id}}},ikon(x.ikon),
    el("span",{},el("b",{t:x.navn}),el("small",{t:x.ferdighet})),s[0]?el("span",{k:"status "+s[0],t:s[1]}):el("span"),ikon("pil"));
}
function baneFigur(){
  var n=nivaa(),r=[150,128,106],g=svg("svg",{viewBox:"0 0 340 178",class:"bane-fig",role:"img","aria-label":"Nivå "+n.navn+", "+st.xp+" poeng"});
  r.forEach(function(q,i){
    var d="M"+(170-q)+" 178a"+q+" "+q+" 0 0 1 "+2*q+" 0",L=Math.PI*q;
    g.append(svg("path",{d:d,class:"spor"}));
    if(i===1&&n.andel>0)g.append(svg("path",{d:d,class:"spor fylt","stroke-dasharray":L,"stroke-dashoffset":L*(1-n.andel)}));
  });
  var a=svg("text",{x:170,y:138,"text-anchor":"middle","font-size":st.xp>999?36:42},String(st.xp)),b=svg("text",{x:170,y:162,"text-anchor":"middle","font-size":15},"poeng");
  g.append(a,b);return g;
}
function neste(){
  var fokus=hent("focus",[]),t=tilgjengelige();
  var igang=t.find(function(x){return hent("runde_"+x.id,null)});
  if(igang)return [igang,"Fortsett: "+igang.navn,"Du er midt i en runde. Svarene dine er lagret."];
  var valgt=t.find(function(x){return fokus.indexOf(x.id)>-1&&!mestret(x.id)});
  if(valgt)return [valgt,"Neste i planen: "+valgt.navn,"Den ligger i treningsplanen din."];
  return null;
}
function hjem(){
  var s=vis("hjem"),n=nivaa(),h=neste(),t=el("div",{k:"bane-tekst"});
  t.append(el("h1",{t:h?h[1]:"Hva vil du bli bedre på?"}),el("p",{k:"ingress",t:h?h[2]:"Finn det du fikk tilbakemelding om, og øv til det sitter."}),
    h?knapp("Fortsett","hoved",function(){location.hash="ov/"+h[0].id+(h[0].type==="velg"?"/1":"")}):knapp("Lag treningsplan","hoved",function(){location.hash="plan"}),
    el("p",{t:"Nivå: "+n.navn+(n.neste?". "+n.igjen+" poeng igjen til "+n.neste+".":". Du har nådd toppen!")}));
  s.append(el("section",{k:"bane"},t,baneFigur()));
  if(window.PLATTFORM)PLATTFORM.hjem(s);
  OMRAADER.forEach(function(o){
    var alle=tilgjengelige().filter(function(x){return x.omraade===o}),laast=PAKKER.filter(function(p){return !aapen(p.id)&&p.navn===o})[0];
    if(!alle.length&&!laast)return;
    var g=el("section",{k:"gruppe"}),l=el("div",{k:"liste to"});
    g.append(el("div",{k:"gruppehode"},el("h2",{t:o}),alle.length?el("span",{k:"dempet",t:alle.filter(function(x){return mestret(x.id)}).length+" av "+alle.length+" øvelser mestret"}):null),l);
    temaer(o).forEach(function(t){l.append(temarad(t))});
    if(o==="Språk")l.append(el("button",{type:"button",k:"ov",paa:{click:function(){location.hash="ov/blandet"}}},ikon("blandet"),el("span",{},el("b",{t:"Blandet runde"}),el("small",{t:"Ti oppgaver fra alle språktemaene"})),el("span"),ikon("pil")));
    if(laast)l.append(el("button",{type:"button",k:"ov",disabled:true},ikon("laas"),el("span",{},el("b",{t:laast.navn+"pakken"}),el("small",{t:"Åpner i "+laast.uke+", eller med kode fra læreren"})),el("span"),el("span")));
    s.append(g);
  });
  var i=el("input",{id:"code",type:"text",autocomplete:"off",spellcheck:"false",style:"max-width:240px"}),m=el("p",{k:"melding",role:"status"});
  var f=el("form",{k:"kort"},el("label",{for:"code",t:"Har du fått en pakkekode?"}),el("div",{k:"rad"},i,el("button",{type:"submit",k:"kn",t:"Åpne pakken"})),m);
  f.addEventListener("submit",function(e){e.preventDefault();var p=PAKKER.find(function(p){return p.kode===i.value.trim().toUpperCase()});
    if(!p){m.textContent="Koden stemmer ikke. Sjekk at du har skrevet den riktig.";return}aapne(p.id);hjem();var ny=[].find.call(document.querySelectorAll("h2"),function(x){return x.textContent===p.navn});ny.tabIndex=-1;ny.focus()});
  s.append(f);
}

/* ---------- Tema ---------- */
function temarad(t){
  var n=temaTall(t),forste=finn(t.rekke[0]),ferdig=n.mestret===n.ov;
  return el("button",{type:"button",k:"ov",paa:{click:function(){location.hash="tema/"+t.id}}},ikon(forste.ikon),el("span",{},el("b",{t:t.navn}),el("small",{t:n.ov+" øvelser og "+n.tekster+" skriveoppdrag"})),
    n.mestret||n.skrevet?el("span",{k:"status"+(ferdig?" mestret":""),t:n.mestret+" av "+n.ov+" mestret"}):el("span"),ikon("pil"));
}
function tekstrad(q){
  var s=tekststatus(q.id);
  return el("button",{type:"button",k:"ov tekst",paa:{click:function(){location.hash="tekst/"+q.id}}},ikon("penn"),
    el("span",{},el("b",{t:q.tittel}),el("small",{t:[q.type==="Nynorsk"?"Tekst på nynorsk":q.type,q.min+"–"+q.maks+" ord","ca. "+minutter(q)+" min"].join(" · ")})),s[1]?el("span",{k:"status "+s[0],t:s[1]}):el("span"),ikon("pil"));
}
function temaside(t){
  var s=vis("hjem","smal"),n=temaTall(t),neste=nesteITema(t),niv=0,sti=el("div",{k:"sti"}),liste=null;
  s.append(el("div",{},el("p",{k:"dempet"},el("a",{href:"#hjem",t:t.omraade})),el("h1",{t:t.navn}),el("p",{k:"ingress",t:n.mestret+" av "+n.ov+" øvelser mestret. "+(n.skrevet?n.skrevet+(n.skrevet===1?" tekst":" tekster")+" fullført.":"Du får bruke det du øver på, i egne tekster underveis.")})));
  function merk(rad){rad.classList.add("neste");rad.querySelector("small").append(el("em",{t:"Anbefalt neste"}));return rad}
  rekke(t).forEach(function(r){
    if(Array.isArray(r)){
      var k=el("section",{k:"skrivesteg"},el("h3",{t:r.length>1?"Skriv selv. Velg én av disse":"Skriv selv"})),l=el("div",{k:"liste"});
      r.forEach(function(q){var z=tekstrad(q);if(r.length>1)z.querySelector("small").prepend(TRINNAVN[q.nivaa-1]+" · ");l.append(z)});if(r===neste||neste&&Array.isArray(neste)&&neste[0]===r[0]&&!sti.querySelector(".neste"))k.classList.add("neste"),k.firstChild.append(el("em",{t:"Anbefalt neste"}));k.append(l);sti.append(k);liste=null;return;
    }
    if(r.nivaa!==niv){niv=r.nivaa;sti.append(el("h2",{t:TRINNAVN[niv-1]}));liste=null}
    if(!liste){liste=el("div",{k:"liste"});sti.append(liste)}
    var z=rad(r);z.querySelector("small").textContent+=" · ca. "+minutter(r)+" min";liste.append(r===neste?merk(z):z);
  });
  s.append(sti,el("p",{k:"dempet",t:"Rekkefølgen er et forslag. Mestret gjelder øvelsene. Hvor god en tekst er, er det læreren som vurderer."}));
}

/* ---------- Skriveoppdrag ---------- */
/* Oppgaven, kilden og kravene. Brukes både her og ved innlevering. */
function oppdragsinfo(q,aapent){
  var l=q.maalform==="nynorsk"?"nn":null,i=el("details",{k:"kort",style:"display:block",open:aapent!==false},el("summary",{t:"Oppgaven",style:"font-weight:700;cursor:pointer"}),el("p",{t:q.tekst,lang:l,style:"margin-top:12px"}));
  if(q.kilde)i.append(el("h3",{t:/^(Tekst 1|Øving: Kilde)/.test(q.kilde)?"Tekstene du skal bruke":"Teksten du skal bruke",style:"margin:16px 0 8px"}),el("div",{k:"eks",t:q.kilde}));
  if(q.suksess.length)i.append(el("h3",{t:"Slik lykkes du",style:"margin-top:16px"}),el("ul",{lang:l},...q.suksess.map(function(x){return el("li",{t:x})})));
  var ov=(q.etterOving||[]).map(finn).filter(function(x){return x&&kanAapnes(x)&&!mestret(x.id)});
  if(ov.length)i.append(el("p",{k:"dempet",style:"margin-top:16px"},"Lurt å øve på først: ",...ov.reduce(function(a,x,n){if(n)a.push(", ");a.push(el("a",{href:"#ov/"+x.id,t:x.navn}));return a},[]),"."));
  return i;
}
/* Førsteutkastet tas vare på, så eleven kan se hva som er blitt bedre. Skrives bare over når eleven ber om det. */
function forsteutkast(id,q,felt){
  var b=el("div",{k:"utkastboks",role:"status"});
  function tegn(fokus){
    var u=hent("utk1_"+id,null);
    if(!u)b.replaceChildren(el("p",{k:"dempet",t:"Når du har skrevet ferdig første gang, tar vi vare på utkastet. Så får du ett råd om hva du kan forbedre."}),el("div",{},knapp("Jeg er ferdig med førsteutkastet","",function(){
      if(ord(felt.value)<Math.min(30,(q.min||30)/2)){b.firstChild.textContent="Skriv litt mer først.";felt.focus();return}
      lagre("utk1_"+id,{tekst:felt.value,tid:Date.now()});tegn(true)})));
    else{
      var h=el("h3",{t:"Forbedre teksten",tabindex:"-1",style:"outline:none"});
      b.replaceChildren(h,el("p",{t:q.revisjon||"Velg ett avsnitt og gjør det bedre.",lang:q.maalform==="nynorsk"?"nn":null}),el("details",{},el("summary",{t:"Se førsteutkastet ("+ord(u.tekst)+" ord)"}),el("div",{k:"eks",style:"margin-top:12px",t:u.tekst})),el("div",{},knapp("Bytt ut førsteutkastet med teksten slik den er nå","stille",function(){lagre("utk1_"+id,{tekst:felt.value,tid:Date.now()});tegn(true)})));
      if(fokus)h.focus({preventScroll:true});
    }
  }
  tegn();return b;
}
function oppdragside(q){
  var t=temaFor(q.id),s=vis("hjem","smal"),te=el("textarea",{id:"ot","aria-label":"Teksten din",placeholder:"Start her",spellcheck:"false",lang:q.maalform==="nynorsk"?"nn":null}),wc=el("b"),la=el("span",{k:"dempet",role:"status"}),m=el("p",{k:"melding",role:"status"}),nk="utk_"+q.id;
  s.append(el("div",{},el("p",{k:"dempet"},el("a",{href:"#tema/"+t.id,t:t.navn}),". "+TRINNAVN[q.nivaa-1]+", "+q.type.toLowerCase()),el("h1",{t:q.tittel,lang:q.maalform==="nynorsk"?"nn":null})),oppdragsinfo(q));
  te.value=hent(nk,"")||"";function tell(){wc.textContent=ord(te.value)+" ord (mål: "+q.min+"–"+q.maks+")"}tell();
  te.addEventListener("input",function(){la.textContent=lagre(nk,te.value)?"Lagret på denne PC-en":"Får ikke lagret her. Last ned før du lukker siden.";tell()});
  function erFerdig(){return !!(hent("tekst_"+q.id,null)||{}).ferdig}
  var fk=knapp(erFerdig()?"Åpne teksten igjen":"Marker som fullført","",function(){
    var h=hent("tekst_"+q.id,null)||{};if(h.ferdig)delete h.ferdig;else{if(ord(te.value)<q.min){m.textContent="Teksten har "+ord(te.value)+" ord. Målet er minst "+q.min+".";te.focus();return}h.ferdig=Date.now()}
    lagre("tekst_"+q.id,h);fk.textContent=h.ferdig?"Åpne teksten igjen":"Marker som fullført";m.textContent=h.ferdig?"Markert som fullført. Læreren har ikke vurdert den. Husk å levere i Teams.":"Teksten er åpnet igjen."});
  s.append(el("section",{k:"kort ark"},te,el("div",{k:"rad"},wc,la)),el("section",{k:"kort"},forsteutkast(q.id,q,te)),el("div",{k:"rad"},...wordKnapper(function(res){
    if(!ord(te.value)){m.textContent="Skriv noe først.";te.focus();return}
    var u=hent("utk1_"+q.id,null),x=u&&u.tekst.trim()!==te.value.trim()?[["Førsteutkast",u.tekst]]:[];
    try{lastNed(word(q.tittel,"",te.value,x,res?resultatfil(q.id):""),q.tittel.replace(/[^\p{L}\p{N} _-]/gu,"").trim()+".docx");lagre("tekst_"+q.id,Object.assign(hent("tekst_"+q.id,null)||{},{lastet:Date.now()}));m.textContent="Teksten er ikke levert ennå. Finn fila i Nedlastinger."+(x.length?" Førsteutkastet ligger nederst i fila.":"")}catch(e){m.textContent="Fila ble ikke laget. Bruk «Kopier teksten» i stedet."}
  }),fk,knapp("Kopier teksten","",function(){kopier(q.tittel+"\n\n"+te.value,m)}),knapp("Til temaet","stille",function(){location.hash="tema/"+t.id})),m,resultatfil()?el("p",{k:"dempet",t:FOLGER}):"");
}

/* ---------- Øvelser ---------- */
function hode(s,x,navn){
  var t=x&&temaFor(x.id);
  s.append(el("div",{},el("p",{k:"dempet"},t&&kanAapnes(t)?el("a",{href:"#tema/"+t.id,t:t.navn}):"Språk"),el("h1",{t:navn||x.navn})));
}
/* Det som kommer etter denne øvelsen i temaet */
function nesteEtter(x){
  var t=temaFor(x.id),l=t?rekke(t):[],i=l.indexOf(x),r=l[i+1];if(i<0||!r)return null;
  return Array.isArray(r)?r.length>1?knapp("Neste: skriv en egen tekst","",function(){location.hash="tema/"+t.id}):knapp("Neste: skriv «"+r[0].tittel+"»","",function(){location.hash="tekst/"+r[0].id}):knapp("Neste: "+r.navn,"",function(){location.hash="ov/"+r.id});
}
function ovelse(x,trinn){
  if(x.type==="skriv"){ovSkriv(x);return}
  var navn=x.tekst?["Les","Svar","Sett mål"]:["Se","Prøv","Bruk på egen tekst","Sett mål"];
  trinn=Math.max(0,Math.min(trinn,navn.length-1));
  var s=vis("",x.tekst&&trinn===1?"":"smal");hode(s,x);
  s.append(el("ol",{k:"trinn","aria-label":"Trinn i øvelsen"}));
  navn.forEach(function(n,i){s.lastChild.append(el("li",{},el("button",{type:"button",t:(i+1)+". "+n,"aria-current":i===trinn?"step":null,paa:{click:function(){gaa(x,i)}}})))});
  var k=el("section",{k:"kort"});
  if(navn[trinn]==="Les")k.append(el("p",{t:x.tekst,style:"font-size:1.125rem;line-height:1.75"}),x.kilde?el("p",{k:"dempet",t:"Kilde: "+x.kilde}):"",el("p",{k:"dempet",t:"Du kan se teksten mens du svarer."}),el("div",{},knapp("Gå til spørsmålene","hoved",function(){gaa(x,1)})));
  else if(navn[trinn]==="Se")k.append(el("p",{t:x.regel}),el("h3",{t:x.pakke==="nynorsk"?"Bokmål":"Før"}),el("div",{k:"eks",t:x.feil}),el("h3",{t:x.pakke==="nynorsk"?"Nynorsk":"Etter"}),el("div",{k:"eks",t:x.riktig}),el("div",{},knapp("Prøv selv","hoved",function(){gaa(x,1)})));
  else if(trinn===1){
    if(x.tekst){s.append(el("div",{k:"todelt"},el("section",{k:"kort lesetekst",tabindex:"0","aria-label":"Leseteksten"},el("p",{t:x.tekst})),k));velg(x,k);return}
    s.append(k);velg(x,k);return;
  }else if(navn[trinn]==="Sett mål")maal(x,k);
  else egen(x,k);
  s.append(k);
}
function gaa(x,i){var h="ov/"+x.id+(i?"/"+i:"");if(location.hash==="#"+h)rute();else location.hash=h}
function framdrift(n,av,rekke){return el("div",{style:"display:grid;gap:8px"},el("p",{k:"dempet",t:"Oppgave "+(n+1)+" av "+av+(rekke>1?". "+rekke+" riktige på rad":"")}),el("div",{k:"fram"},el("i",{style:"width:"+n/av*100+"%"})))}
function ferdigRunde(x,riktige,av){
  var p=prog(x.id),foer=mestret(x.id);p.start=1;p.runder++;p.best=Math.max(p.best,riktige/av);p.hist=(p.hist||[]).concat([[Date.now(),riktige,av]]).slice(-20);
  if(!foer&&mestret(x.id))poeng("g"+x.id,30);
  lagre("state",st);lagre("runde_"+x.id,null);return !foer&&mestret(x.id);
}
function oppsummering(k,x,riktige,av,nytt,igjen,videre){
  k.replaceChildren(el("p",{k:"dempet",t:"Riktig på første forsøk"}),el("p",{k:"resultat",t:riktige+" av "+av}));
  var h=el("h2",{tabindex:"-1",t:nytt?"Du har mestret «"+x.navn+"»!":riktige/av>=MESTRET?"Dette kan du.":riktige?"Du er i gang.":"Dette var vanskelig."});h.style.outline="none";
  k.append(h,el("p",{t:nytt?"Merket «"+x.merke+"» er ditt.":riktige/av>=MESTRET?"Prøv gjerne noe nytt.":"Du trenger "+Math.ceil(av*MESTRET)+" av "+av+" for å mestre øvelsen. Les regelen en gang til, og ta en ny runde."}));
  var ne=nesteEtter(x),bra=riktige/av>=MESTRET;if(ne&&bra&&!videre)ne.classList.add("hoved");
  k.append(el("div",{k:"rad"},videre,bra?ne:null,knapp("Ny runde",videre||ne&&bra?"":"hoved",igjen),bra?null:ne,knapp("Til temaet","stille",function(){location.hash="tema/"+temaFor(x.id).id})));h.focus({preventScroll:true});
}
/* Runden lagres etter hvert svar, så eleven kan lukke siden og fortsette. */
function velg(x,k){
  var r=hent("runde_"+x.id,null);
  if(!r||!r.valg||r.valg.length!==x.sporsmaal.length||r.n>x.sporsmaal.length)r={n:0,riktige:0,valg:x.sporsmaal.map(function(q){return stokk(q.valg.map(function(_,i){return i}))})};
  function vis1(flytt){
    if(r.n>=x.sporsmaal.length){
      var nytt=ferdigRunde(x,r.riktige,x.sporsmaal.length);
      oppsummering(k,x,r.riktige,x.sporsmaal.length,nytt,function(){velg(x,k)},knapp(x.tekst?"Sett mål":"Bruk det på egen tekst","hoved",function(){gaa(x,2)}));return;
    }
    var q=x.sporsmaal[r.n],sv=el("div",{role:"status"}),nk=knapp(r.n+1<x.sporsmaal.length?"Neste oppgave":"Se resultatet","hoved",function(){vis1(true)});nk.hidden=true;
    var sp=el("p",{k:"sp",tabindex:"-1",style:"outline:none",t:q.sp}),g=el("div",{role:"group","aria-label":"Svaralternativer",style:"display:grid;gap:10px"}),kn=[];
    r.valg[r.n].forEach(function(vi){
      var b=el("button",{type:"button",k:"alt",t:q.valg[vi],paa:{click:function(e){
        if(e.detail>1||b.disabled)return;
        var rett=vi===0;
        kn.forEach(function(z){z[0].disabled=true;if(z[1]===0){z[0].classList.add("rett");z[0].append(ikon("hake"))}});
        if(!rett){b.classList.add("galt");b.append(ikon("kryss"))}
        sv.replaceChildren(el("div",{k:"svar "+(rett?"rett":"galt")},el("b",{t:rett?"Riktig!":"Ikke helt."}),q.fork));
        r.n++;if(rett)r.riktige++;lagre("runde_"+x.id,r);registrer(x,q,rett);
        nk.hidden=false;nk.focus();
      }}});
      kn.push([b,vi]);g.append(b);
    });
    k.replaceChildren(framdrift(r.n,x.sporsmaal.length),sp,g,sv,el("div",{},nk));
    if(flytt)sp.focus({preventScroll:true});
  }
  vis1(false);
}
function rens(t){return t.normalize("NFC").trim().replace(/\s+/g," ").replace(/\s+([.!?]+)$/,"$1")}
/* Gir rett/galt, eller et hint når ordene er riktige og bare tegnet mangler. Et hint bruker ikke opp et forsøk. */
function vurderSvar(t,q,svar){
  var s=rens(svar),uten=function(x){return x.replace(/[.!?]+$/,"")},lik=function(f){return q.godta.some(function(a){return f(a)===f(s)})};
  if(t.noyaktig){
    if(lik(function(x){return x}))return {rett:true};
    if(lik(uten))return {hint:"Ordene er riktige. Sjekk tegnet til slutt."};
    if(t.helsetning&&lik(function(x){return uten(x).toLowerCase()}))return {hint:"Rekkefølgen er riktig. Sjekk stor bokstav og tegnet til slutt."};
    if((q.sporreform||[]).some(function(a){return uten(a).toLowerCase()===uten(s).toLowerCase()}))return {hint:"Dette er en spørresetning. Lag en setning som forteller noe."};
    return {rett:false};
  }
  if(lik(function(x){return x.replace(/\.$/,"").toLowerCase()}))return {rett:true};
  if(lik(function(x){return uten(x).toLowerCase()}))return {hint:"Skriv bare svaret, uten tegn etter."};
  return {rett:false};
}
function ovSkriv(x){
  var id=x?x.id:"blandet",s=vis("","smal"),k=el("section",{k:"kort"});
  hode(s,x,x?x.navn:"Blandet runde");
  if(x)s.append(el("details",{open:true,k:"kort",style:"display:block"},el("summary",{t:"Regelen",style:"font-weight:700;cursor:pointer"}),el("p",{t:x.regel,style:"margin-top:8px"})));
  s.append(k);
  var alle={};OPPGAVER.forEach(function(t){if(t.type==="skriv"&&(x?x===t:t.omraade==="Språk"&&kanAapnes(t)))t.sporsmaal.forEach(function(q){alle[q.id]=[t,q]})});
  var r=hent("runde_"+id,null);
  if(!r||!r.ids||!r.ids.every(function(i){return alle[i]})||r.n>r.ids.length)r={n:0,riktige:0,rekke:0,ids:stokk(Object.keys(alle)).slice(0,x?8:10)};
  function vis1(){
    if(r.n>=r.ids.length){
      if(x){var nytt=ferdigRunde(x,r.riktige,r.ids.length);oppsummering(k,x,r.riktige,r.ids.length,nytt,function(){ovSkriv(x)},null)}
      else{lagre("runde_blandet",null);k.replaceChildren(el("p",{k:"dempet",t:"Riktig på første forsøk"}),el("p",{k:"resultat",t:r.riktige+" av "+r.ids.length}),el("div",{k:"rad"},knapp("Ny runde","hoved",function(){ovSkriv(null)}),knapp("Til oversikten","stille",function(){location.hash="hjem"})))}
      return;
    }
    var t=alle[r.ids[r.n]][0],q=alle[r.ids[r.n]][1],forsok=r.proevd?1:0,ferdig=false;
    var i=el("input",{id:"ans",type:"text",autocomplete:"off",autocorrect:"off",autocapitalize:"off",spellcheck:"false","aria-describedby":"oppg"}),go=el("button",{type:"submit",k:"kn hoved",t:"Svar"}),sv=el("div",{role:"status"});
    var f=el("form",{style:"display:grid;gap:16px"},el("div",{k:"felt"},el("label",{for:"ans",t:t.instruks}),i),sv,el("div",{},go));
    k.replaceChildren(framdrift(r.n,r.ids.length,r.rekke),rik(el("p",{k:"sp",id:"oppg"}),q.sp),f);
    f.addEventListener("submit",function(e){
      e.preventDefault();
      if(ferdig){vis1();return}
      if(!i.value.trim())return;
      var vs=vurderSvar(t,q,i.value),rett=vs.rett;
      if(vs.hint){sv.replaceChildren(el("div",{k:"svar",t:vs.hint}));i.focus();return}
      forsok++;
      if(!rett&&forsok<2){r.rekke=0;r.proevd=1;prog(t.id).start=1;lagre("state",st);lagre("runde_"+id,r);sv.replaceChildren(el("div",{k:"svar",t:"Ikke helt. Prøv en gang til."}));i.select();return}
      sv.replaceChildren(el("div",{k:"svar "+(rett?"rett":"galt")},el("b",{t:rett?"Riktig!":(q.godta.length>1?"Et riktig svar er: ":"Riktig svar er: ")+q.godta[0]}),q.fork));
      var forst=rett&&forsok===1;if(forst){r.riktige++;r.rekke++}else r.rekke=0;
      ferdig=true;r.proevd=0;r.n++;lagre("runde_"+id,r);registrer(t,q,forst);
      i.readOnly=true;go.textContent=r.n<r.ids.length?"Neste oppgave":"Se resultatet";go.focus();
    });
    i.focus({preventScroll:true});
  }
  vis1();
}

/* ---------- Bruk på egen tekst ---------- */
function analyser(x,tekst,ut){
  ut.replaceChildren();
  if(!ord(tekst)){ut.append(el("p",{t:"Lim inn en tekst først."}));return}
  var b=el("div",{k:"markert"}),n=0,sum;
  if(x.id==="avsnitt"){
    var av=tekst.split(/\n\s*\n+/).filter(function(p){return p.trim()});
    av.forEach(function(p){var w=ord(p),d=el("p",{style:"margin-bottom:12px"});if(w>90){n++;d.append(el("mark",{t:p}))}else d.textContent=p;d.append(el("span",{k:"dempet",t:" ("+w+" ord)"}));b.append(d)});
    sum="Antall avsnitt: "+av.length+". Avsnitt over 90 ord: "+n+".";
  }else if(x.id==="setning"){
    (tekst.match(/[^.!?\n]+[.!?]*[»"]?|\n+/g)||[]).forEach(function(s){if(ord(s)>25){n++;b.append(el("mark",{t:s}))}else b.append(s)});
    sum="Setninger over 25 ord: "+n+".";
  }else{
    var re=new RegExp(x.marker,"giu"),fra=0,m;
    while((m=re.exec(tekst))){n++;b.append(tekst.slice(fra,m.index),el("mark",{t:m[0]}));fra=m.index+m[0].length}
    b.append(tekst.slice(fra));sum=x.markertekst+": "+n+".";
  }
  ut.append(el("p",{t:sum,style:"font-weight:700"}),el("p",{k:"dempet",t:"Rett i feltet over, og sjekk på nytt. Du gjør rettingen selv."}),b);
}
function egen(x,k){
  var t=el("textarea",{id:"fix",rows:"9",spellcheck:"false"}),ut=el("div",{role:"status",style:"display:grid;gap:12px"});t.value=hent("fix_"+x.id,"");
  t.addEventListener("input",function(){lagre("fix_"+x.id,t.value)});
  k.append(el("p",{t:"Lim inn en tekst du har fått tilbake før. Ikke bruk en tekst du skal levere til vurdering."}),el("p",{k:"dempet",t:x.tips}),
    el("div",{k:"felt"},el("label",{for:"fix",t:"Din gamle tekst"}),t),el("div",{k:"rad"},knapp("Sjekk teksten","hoved",function(){analyser(x,t.value,ut)}),knapp("Sett mål","",function(){gaa(x,3)})),ut);
}
function kopier(tekst,m){
  var feil=function(){m.textContent="Klarte ikke å kopiere. Merk teksten og trykk Ctrl+C.";return false};
  try{return navigator.clipboard.writeText(tekst).then(function(){m.textContent="Kopiert. Lim inn med Ctrl+V.";return true},feil)}catch(e){return Promise.resolve(feil())}
}
function maal(x,k){
  if(!prog(x.id).runder){k.append(el("h2",{t:"Fullfør oppgavene først"}),el("p",{t:"Når du har gjort en hel runde, kan du sette deg et mål."}),el("div",{},knapp("Gå til oppgavene","hoved",function(){gaa(x,1)})));return}
  var i=el("input",{id:"myg",type:"text"}),m=el("p",{k:"melding",role:"status"}),kv=el("div",{k:"eks",hidden:true});i.value=hent("goal_"+x.id,"");
  k.append(el("h2",{t:"Hva skal du huske neste gang?"}),el("div",{k:"felt"},el("label",{for:"myg",t:"Mitt mål"}),i,el("p",{k:"dempet",t:"Eksempel: Jeg leser høyt og setter punktum når tanken er ferdig."})),
    el("div",{k:"rad"},knapp("Lagre og kopier målet","hoved",function(){
      var g=i.value.trim();if(ord(g)<3){m.textContent="Skriv en hel setning først.";i.focus();return}
      lagre("goal_"+x.id,g);lagre("goal",g);poeng("m"+x.id,10);
      var t="Øvd på: "+x.navn+" ("+new Date().toLocaleDateString("nb-NO")+")\nStatus: "+status(x.id)[1]+"\nMitt mål: "+g;kv.textContent=t;kv.hidden=false;kopier(t,m);
    }),nesteEtter(x),knapp("Til temaet","stille",function(){location.hash="tema/"+temaFor(x.id).id})),m,kv,el("p",{k:"dempet",t:"Lim målet inn på «Min side» i klassenotatblokka i Teams."}));
}

/* ---------- Min plan ---------- */
function plan(){
  var s=vis("plan");s.append(el("div",{},el("h1",{t:"Min treningsplan"}),el("p",{k:"ingress",t:"Kryss av for det du har fått tilbakemelding om. Da får du din egen økt."})));
  var okt=el("div",{k:"gruppe"}),valg=el("div",{k:"kort"});s.append(el("div",{k:"todelt"},valg,okt));
  function tegn(){
    var f=hent("focus",[]),l=tilgjengelige().filter(function(x){return f.indexOf(x.id)>-1});okt.replaceChildren(el("h2",{t:"Min økt"}));
    if(!l.length){okt.append(el("p",{k:"dempet",t:"Økten er tom. Velg minst én ting du vil øve på."}));return}
    var li=el("div",{k:"liste"});l.forEach(function(x){li.append(rad(x))});okt.append(li);
  }
  OMRAADER.forEach(function(o){
    var l=temaer(o);if(!l.length)return;
    var g=el("fieldset",{style:"border:0;margin:0;padding:0"},el("legend",{t:o,style:"font:700 1.0625rem var(--overskrift);padding:0"}));
    l.forEach(function(t){var x=rekke(t).filter(function(r){return !Array.isArray(r)}),f=hent("focus",[]),d=el("details",{k:"plantema",open:x.some(function(y){return f.indexOf(y.id)>-1})},el("summary",{t:t.navn}));x.forEach(function(x){var c=el("input",{type:"checkbox","data-plan":x.id,paa:{change:function(){var f=hent("focus",[]).filter(function(i){return i!==x.id});if(c.checked)f.push(x.id);lagre("focus",f);tegn()}}});c.checked=f.indexOf(x.id)>-1;d.append(el("label",{k:"valg"},c,x.navn))});g.append(d)});
    valg.append(g);
  });
  tegn();
}

/* ---------- Utvikling ---------- */
function utvikling(){
  var s=vis("utvikling"),n=nivaa(),t=tilgjengelige(),p=el("section",{k:"kort profil"});
  s.append(el("div",{},el("h1",{t:"Min utvikling"}),el("p",{k:"ingress",t:"Nivå: "+n.navn+". "+st.xp+" poeng."})));
  p.append(el("h2",{t:"Hva jeg mestrer"}));
  OMRAADER.forEach(function(o){var l=t.filter(function(x){return x.omraade===o});if(!l.length)return;var m=l.filter(function(x){return mestret(x.id)}).length;
    p.append(el("div",{k:"profil-rad"},el("b",{t:o}),el("div",{k:"fram"},el("i",{style:"width:"+m/l.length*100+"%"})),el("span",{k:"dempet",t:m+" av "+l.length+" øvelser"})))});
  p.append(el("p",{k:"dempet",t:"Du mestrer en øvelse når du får minst 80 prosent riktig på første forsøk i en hel runde."}));s.append(p);
  var ov=t.filter(function(x){return (st.prog[x.id]||{}).start&&!mestret(x.id)});
  if(ov.length){var l=el("div",{k:"liste"});ov.forEach(function(x){l.append(rad(x))});s.append(el("section",{k:"gruppe"},el("h2",{t:"Øv mer på dette"}),l))}
  function merkeliste(l){var ul=el("ul",{k:"merker"});l.forEach(function(x){var ok=mestret(x.id);ul.append(el("li",{k:ok?"tatt":""},ikon(x.ikon),el("span",{},el("b",{t:x.merke}),el("small",{t:ok?"Mestret":x.navn}))))});return ul}
  var tatt=t.filter(function(x){return mestret(x.id)}),igjen=t.filter(function(x){return !mestret(x.id)}),mg=el("section",{k:"gruppe"},el("h2",{t:"Merker"}),tatt.length?merkeliste(tatt):el("p",{k:"dempet",t:"Du får et merke for hver øvelse du mestrer."}));
  if(igjen.length)mg.append(el("details",{},el("summary",{t:igjen.length+" merker du kan ta",style:"cursor:pointer;font-weight:600;margin-bottom:12px"}),merkeliste(igjen)));s.append(mg);
  var m=el("p",{k:"melding",role:"status"}),fil=el("input",{type:"file",id:"restoreFile",accept:"application/json",hidden:true}),k=el("section",{k:"kort"});
  k.append(el("h2",{t:"Ta vare på arbeidet"}),el("p",{t:"Alt ligger på denne PC-en. Last ned en kopi hvis du skal bytte maskin."}),
    el("div",{k:"rad"},knapp("Last ned kopi","",function(){
      var d={bruker:bruker,data:{}};nokler().forEach(function(q){if(q.indexOf(forled())===0)d.data[q.slice(forled().length)]=raa(q)});
      lastNed(new Blob([JSON.stringify(d)],{type:"application/json"}),"norskarenaen-kopi.json");m.textContent="Kopien er lastet ned. Legg den i OneDrive.";
    }),knapp("Hent fra kopi","",function(){fil.click()}),knapp("Slett mine data","fare",function(){slett(k,m)})),fil,m);
  fil.addEventListener("change",function(){var f=fil.files[0];if(!f)return;f.text().then(function(tx){
    var d=JSON.parse(tx),ny={};
    if(d&&d.data&&typeof d.data==="object")ny=d.data;
    else Object.keys(d).forEach(function(q){if(q.indexOf("na_")===0&&q!=="na_username")ny[q.slice(3)]=d[q]});
    if(typeof ny.state!=="string"||typeof JSON.parse(ny.state)!=="object")throw 0;
    Object.keys(ny).forEach(function(q){if(typeof ny[q]==="string")raa(forled()+q,ny[q])});lesTilstand();utvikling();$("#innhold .melding").textContent="Arbeidet er hentet tilbake.";
  }).catch(function(){m.textContent="Fila er ikke en gyldig kopi fra Norskarenaen."});fil.value=""});
  s.append(k);
}
function slett(k,m){
  if($("#sikker"))return;
  var b=el("div",{k:"svar galt",id:"sikker",style:"display:grid;gap:12px"},el("p",{t:"Dette sletter tekster, mål og poeng for "+bruker+" på denne PC-en. Du kan ikke angre."}));
  b.append(el("div",{k:"rad"},knapp("Slett alt","fare",function(){var f=forled();nokler().filter(function(q){return q.indexOf(f)===0}).forEach(fjern);lesTilstand();utvikling();$("#innhold .melding").textContent="Alt er slettet."}),knapp("Avbryt","",function(){b.remove()})));
  k.insertBefore(b,m);b.querySelector("button").focus();
}

/* ---------- Skriverom ---------- */
function lastNed(blob,navn){
  if(window.claude&&window.claude.use){window.claude.use("downloads").then(function(d){if(d)return d.save({filename:navn,data:blob})}).catch(function(){});return} /* bare i forhåndsvisningen i Claude */
  var a=el("a",{download:navn}),u=URL.createObjectURL(blob);a.href=u;document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},5000)}
function skriverom(){
  var s=vis("skriv","smal");
  s.append(el("div",{k:"ikke-fokus"},el("h1",{t:"Skriverommet"}),el("p",{k:"ingress",t:"Her er det bare deg og teksten. Ingen rettehjelp."})));
  var o=el("details",{open:true,k:"kort ikke-fokus",style:"display:block"},el("summary",{t:"Oppgave: Første møte med boka",style:"font:700 1.125rem var(--overskrift);cursor:pointer"})),c=hent("checks",[]);
  o.append(el("p",{style:"margin-top:12px"},"Frist: fredag 8. januar. Les minst 20 sider først. Skriv 200–300 ord i tre avsnitt:"),
    el("ol",{},el("li",{t:"Hvilken bok har du valgt, og hvordan begynner den?"}),el("li",{t:"Beskriv en person. Vis til noe personen sier eller gjør."}),el("li",{t:"Hvordan får forfatteren deg til å lese videre? Gi et eksempel."})));
  ["Jeg har tre avsnitt","Jeg har minst to eksempler fra boka","Jeg har delt de lange setningene","Jeg har lest teksten høyt"].forEach(function(t,i){var b=el("input",{type:"checkbox",paa:{change:function(){c[i]=b.checked;lagre("checks",c)}}});b.checked=!!c[i];o.append(el("label",{k:"valg"},b,t))});
  s.append(o);
  var paa=SKRIVEOPPDRAG.filter(function(q){var z=tekststatus(q.id);return kanAapnes(q)&&z[1]&&!z[2]});
  if(paa.length){var pl=el("div",{k:"liste"});paa.forEach(function(q){pl.append(tekstrad(q))});s.append(el("section",{k:"gruppe ikke-fokus"},el("h2",{t:"Tekster du har begynt på"}),pl))}
  var ti=el("input",{id:"title",type:"text",k:"tittel",placeholder:"Overskrift","aria-label":"Overskrift",autocomplete:"off",spellcheck:"false"}),
    ma=el("input",{id:"goal",type:"text",autocomplete:"off",spellcheck:"false"}),te=el("textarea",{id:"text",placeholder:"Start her","aria-label":"Teksten din",spellcheck:"false"}),
    wc=el("b",{id:"wc"}),la=el("span",{k:"dempet",id:"saved",role:"status"}),m=el("p",{k:"melding",role:"status",id:"msg"});
  function tell(){var n=ord(te.value);wc.textContent=n+" ord"+(n<200?" (mål: 200–300)":n<=300?" (innenfor målet)":" (over 300)")}
  [["title",ti],["goal",ma],["text",te]].forEach(function(p){p[1].value=hent(p[0],"");p[1].addEventListener("input",function(){la.textContent=lagre(p[0],p[1].value)?"Lagret på denne PC-en":"Får ikke lagret her. Last ned før du lukker siden.";tell()})});
  var fo=knapp("Skriv uforstyrret","stille",function(){var paa=document.body.classList.toggle("fokus");fo.textContent=paa?"Avslutt uforstyrret":"Skriv uforstyrret";te.focus()});
  s.append(el("div",{k:"kort ikke-fokus felt"},el("label",{for:"goal",t:"Mitt mål fra forrige tilbakemelding"}),ma),
    el("section",{k:"kort ark"},ti,te,el("div",{k:"rad"},wc,la,fo)),
    el("div",{k:"rad"},...wordKnapper(function(res){
      if(!ord(te.value)){m.textContent="Skriv noe først.";te.focus();return}
      var n=(ti.value.replace(/[^\p{L}\p{N} _-]/gu,"").trim()||"Norsktekst")+".docx";
      try{lastNed(word(ti.value,ma.value,te.value,null,res?resultatfil():""),n);m.textContent="Teksten er ikke levert ennå. Finn fila i Nedlastinger, og lever den i Teams."}catch(e){m.textContent="Fila ble ikke laget. Bruk «Kopier teksten» i stedet."}
    }),knapp("Kopier teksten","",function(){kopier([ti.value,ma.value&&"Mål: "+ma.value,te.value].filter(Boolean).join("\n\n"),m)})),m,resultatfil()?el("p",{k:"dempet ikke-fokus",t:FOLGER}):"");
  tell();
}
/* Ekte .docx uten bibliotek: en zip uten komprimering */
function crc(b){var c,t=crc.t;if(!t){t=crc.t=[];for(var n=0;n<256;n++){c=n;for(var k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}}c=0xffffffff;for(var i=0;i<b.length;i++)c=t[(c^b[i])&255]^(c>>>8);return (c^0xffffffff)>>>0}
function zip(filer){
  var enc=new TextEncoder(),deler=[],kat=[],pos=0;
  function h(a){var b=[];a.forEach(function(f){for(var i=0;i<f[1];i++)b.push((f[0]>>>(8*i))&255)});return new Uint8Array(b)}
  filer.forEach(function(f){
    var navn=enc.encode(f[0]),d=enc.encode(f[1]),c=crc(d),felles=[[20,2],[0x800,2],[0,2],[0,2],[0x5b21,2],[c,4],[d.length,4],[d.length,4],[navn.length,2],[0,2]],lok=h([[0x04034b50,4]].concat(felles));
    deler.push(lok,navn,d);kat.push(h([[0x02014b50,4],[20,2]].concat(felles,[[0,2],[0,2],[0,2],[0,4],[pos,4]])),navn);pos+=lok.length+navn.length+d.length;
  });
  var str=kat.reduce(function(s,p){return s+p.length},0);
  return new Blob(deler.concat(kat,[h([[0x06054b50,4],[0,2],[0,2],[filer.length,2],[filer.length,2],[str,4],[pos,4],[0,2]])]),{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
}
function xml(s){return Array.from(s).filter(function(c){var p=c.codePointAt(0);return !((p<32&&p!==9)||(p>=0xD800&&p<=0xDFFF)||p===0xFFFE||p===0xFFFF)}).join("").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function word(tittel,mal,tekst,ekstra,res){
  /* Stilnavnene er usynlige for eleven, og gjør at læreren slipper å blande overskrift, mål, utkast og tekst. */
  function a(s,str,fet,stil){return '<w:p><w:pPr><w:pStyle w:val="Na'+stil+'"/><w:spacing w:after="160" w:line="300" w:lineRule="auto"/></w:pPr><w:r><w:rPr>'+(fet?"<w:b/>":"")+'<w:sz w:val="'+str+'"/></w:rPr><w:t xml:space="preserve">'+xml(s)+'</w:t></w:r></w:p>'}
  var b=a(tittel.trim()||"Uten overskrift",32,true,"Tittel");if(mal.trim())b+=a("Mitt mål: "+mal.trim(),22,false,"Maal");tekst.split("\n").forEach(function(l){b+=a(l,24,false,"Tekst")});
  (ekstra||[]).forEach(function(x){b+=a("",24,false,"Utkast")+a(x[0],28,true,"UtkastTittel");x[1].split("\n").forEach(function(l){b+=a(l,24,false,"Utkast")})});
  return wordFra(b,res||"");
}
/* Øvingsresultatene, uten navn og uten tekstene. Bare med når eleven har valgt det. */
function resultatfil(oppdrag){return st&&Object.keys(st.prog||{}).length?JSON.stringify({v:1,laget:Date.now(),oppdrag:oppdrag||"",prog:st.prog,dager:st.dager||{},xp:st.xp||0}):""}
function wordFra(b,res){
  var x='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',o="http://schemas.openxmlformats.org/";
  return zip([["[Content_Types].xml",x+'<Types xmlns="'+o+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'],
    ["_rels/.rels",x+'<Relationships xmlns="'+o+'package/2006/relationships"><Relationship Id="rId1" Type="'+o+'officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
    ["word/document.xml",x+'<w:document xmlns:w="'+o+'wordprocessingml/2006/main"><w:body>'+b+'</w:body></w:document>']].concat(res?[["word/_rels/document.xml.rels",x+'<Relationships xmlns="'+o+'package/2006/relationships"><Relationship Id="rId1" Type="'+o+'officeDocument/2006/relationships/customXml" Target="../customXml/item1.xml"/></Relationships>'],["customXml/item1.xml",x+'<norskarenaen xmlns="urn:norskarenaen:resultat">'+xml(res)+'</norskarenaen>']]:[]));
}

/* ---------- For lærer ---------- */
function larer(){
  var s=vis("","smal");s.append(el("div",{},el("h1",{t:"For lærer"}),el("p",{k:"ingress",t:"Pakkene åpner av seg selv på datoen. Gi klassen koden eller lenken hvis du vil åpne før."})));
  PAKKER.forEach(function(p){s.append(el("section",{k:"kort"},el("h2",{t:p.navn}),el("p",{t:"Åpner "+new Date(p.dato+"T00:00:00").toLocaleDateString("nb-NO",{day:"numeric",month:"long",year:"numeric"})+" ("+p.uke+")."}),el("p",{},"Kode: ",el("b",{t:p.kode})),el("p",{style:"overflow-wrap:anywhere",t:"Lenke: "+location.href.split("#")[0]+"#apne-"+p.id})))});
  s.append(el("p",{k:"dempet",t:"Kodene er ikke hemmelige. En elev som leter i kildekoden, kan finne dem."}),el("p",{},el("a",{href:"#hjem",t:"Tilbake til Norskarenaen"})));
}

/* ---------- Oppstart ---------- */
/* Venter til alle skript er lest, slik at plattformen kan koble seg på. */
addEventListener("DOMContentLoaded",function(){
  if(window.PLATTFORM){PLATTFORM.start();return}
  var u="";try{u=JSON.parse(raa("na_username")||'""')||""}catch(e){}
  if(u){bruker=u;if(gamle().length&&raa(forled()+"state")===null)overta();start()}else rute();
});
