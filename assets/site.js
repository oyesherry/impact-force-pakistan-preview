/* GitHub Pages text-only bundle: the real pictures live as data URIs
   in images.css (--img-<stem>); swap them into the placeholder <img>s.
   Runs first in this file, before the marquee clones any logo. */
(function(){function swap(){var cs=getComputedStyle(document.documentElement);
document.querySelectorAll("img[data-img]").forEach(function(im){
var v=cs.getPropertyValue("--img-"+im.getAttribute("data-img")).trim();
var m=v.match(/url\("?(data:[^")]+)"?\)/);
if(m&&im.getAttribute("src")!==m[1])im.src=m[1];});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",swap);
else swap();window.addEventListener("load",swap);})();

/* Impact Force Pakistan — shared site script (multi-page rebuild). */
(function(){
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!reduce)document.documentElement.classList.add("anim");

  Array.prototype.forEach.call(document.querySelectorAll("link[data-img]"),function(l){var u=imgURI(l.getAttribute("data-img"));if(u.indexOf("data:")===0)l.href=u});
  Array.prototype.forEach.call(document.querySelectorAll("link[data-img]"),function(l){var u=imgURI(l.getAttribute("data-img"));if(u.indexOf("data:")===0)l.href=u});
  var D={
    "Executive":{d:"The president, vice presidents and general secretary set direction and keep every department aligned.",l:["President: Muhammad Dilshad","VPs: Maham Arshad, Shaharyar","General Secretary: Abeera Azhar"],hide:true},
    "Volunteer Management":{d:"Oversees all the other departments, and recruits, coordinates and supports the volunteers behind each initiative.",l:["Head: Ayan Ali"]},
    "Media":{d:"Looks after our media presence, visuals and creative output.",l:["Head: Innayah Azam"]},
    "Marketing":{d:"Promotes our initiatives, grows our audience and keeps the message consistent.",l:["Head: Haseeb Tariq","Co Heads: Ahmed Amir, Hafsa Fakher"]},
    "Operations":{d:"Plans and runs events and daily activity so everything happens on time.",l:["Head: Hashim Rasool","Co Head: Aliza Noor"]},
    "Partnerships":{d:"Builds and keeps collaborations with organizations and partners.",l:["Head: Muhammad Hamza"]},
    "Documentation":{d:"Keeps accurate records, reports and event documentation.",l:["Head: Khola Nadeem","Co Head: Zoya Khokhar"]},
    "Decor":{d:"Plans how stages and event spaces are styled and coordinates setup with the team.",l:["Head: Asra Saif"]},
    "Registration":{d:"Coordinates signups, attendee lists and check in on event day.",l:["Head: Hafsa Sheraz"]}
  };
  var M=[
    {n:"Muhammad Dilshad",r:"President",dep:"Executive",tree:1,t:"Sets the direction for the 2026/27 tenure.",b:"Muhammad leads Impact Force Pakistan for the 2026/27 tenure, drawing on experience in team management and event coordination, including See Pakistan, the Change Makers Summit and Startup Bazar."},
    {n:"Maham Arshad",r:"Vice President",dep:"Executive",tree:1,t:"Keeps departments connected and members supported.",b:"Maham looks after the people side of the tenure, checking in with department heads, surfacing members\u2019 concerns early, and making sure no team is left working in isolation."},
    {n:"Shaharyar",r:"Vice President",dep:"Executive",tree:1,img:"vp-shaharyar.jpg",t:"Drives execution, delivery and growth across campus.",b:"Shaharyar gets initiatives delivered, coordinating event execution, supporting partnerships, and pushing Impact Force Pakistan\u2019s growth across campus."},
    {n:"Abeera Azhar",r:"General Secretary",dep:"Executive",tree:1,t:"Keeps coordination, records and communication aligned.",b:"Abeera keeps the team coordinated and organized, managing communication so every initiative runs smoothly and is properly recorded."},
    {n:"Ayan Ali",r:"Head",dep:"Volunteer Management",tree:1,t:"Oversees all departments and the volunteer team.",b:"Ayan oversees all other departments and leads volunteer recruitment and coordination, with experience as a team lead at multiple events."},
    {n:"Innayah Azam",r:"Head",dep:"Media",tree:1,t:"Leads media presence, visuals and creative output.",b:"Innayah leads Media, looking after the team\u2019s media presence, visuals and creative output with a focus on positive results."},
    {n:"Haseeb Tariq",r:"Head",dep:"Marketing",tree:1,t:"Leads promotion, audience growth and messaging.",b:"Haseeb leads Marketing, bringing six months of experience as a Marketing Team Lead at a company based in the USA to growing the audience and keeping messaging consistent."},
    {n:"Ahmed Amir",r:"Co Head",dep:"Marketing",tree:1,t:"Supports campaigns, content and outreach.",b:"Ahmed supports Marketing campaigns and outreach, having led multiple events in school and college and been associated with The Innovation Hub for almost a year."},
    {n:"Hafsa Fakher",r:"Co Head",dep:"Marketing",tree:1,t:"Supports campaigns, content and outreach.",b:"Hafsa supports Marketing campaigns and outreach, helping promote initiatives and keep the team\u2019s message consistent across every channel."},
    {n:"Hashim Rasool",r:"Head",dep:"Operations",tree:1,t:"Plans events and daily activity.",b:"Hashim leads Operations, planning and running events and daily activity, with experience organizing multiple events during A Levels."},
    {n:"Aliza Noor",r:"Co Head",dep:"Operations",tree:1,t:"Supports event planning and coordination.",b:"Aliza supports Operations with experience in event management, planning and coordination, helping everything happen on time."},
    {n:"Muhammad Hamza",r:"Head",dep:"Partnerships",tree:1,t:"Builds collaborations with organizations and partners.",b:"Muhammad leads Partnerships, building strong collaborations with organizations and partners, with experience in event management and team coordination."},
    {n:"Khola Nadeem",r:"Head",dep:"Documentation",tree:1,t:"Keeps records, reports and documentation accurate.",b:"Khola leads Documentation, keeping accurate records, reports and event documentation so every initiative is properly recorded."},
    {n:"Zoya Khokhar",r:"Co Head",dep:"Documentation",tree:1,t:"Supports records, reports and documentation.",b:"Zoya supports Documentation with skills in organization and team coordination, focused on maintaining accurate records and reports."},
    {n:"Asra Saif",r:"Head",dep:"Decor",tree:1,t:"Styles stages and event spaces.",b:"Asra leads Decor, planning how stages and event spaces are styled and coordinating setup with the team."},
    {n:"Hafsa Sheraz",r:"Head",dep:"Registration",tree:1,t:"Coordinates signups, lists and check in.",b:"Hafsa leads Registration, coordinating signups, attendee lists and check in on event day."}
  ];
  /* hierarchy colours, highest first: President gold, Vice Presidents
     silver, General Secretary bronze, then departments in rank order
     (Volunteer Management, Media, Marketing in coral, never gold,
     Operations, Partnerships, Documentation, Decor, Registration).
     Mirrored as the rank and dept custom properties in site.css for the static markup. */
  var ACC={"Volunteer Management":"#35D99A","Media":"#54B9F2","Marketing":"#FF7E67","Operations":"#A99BFF","Partnerships":"#C8B6FF","Documentation":"#63C2C9","Decor":"#FF8FBF","Registration":"#A9CC6B"};
  var RANK={"President":["president","#F5C451"],"Vice President":["vice-president","#D7E3EE"],"General Secretary":["general-secretary","#E2A173"]};
  function slug(s){return s.toLowerCase().replace(/[^a-z]+/g,"-")}
  function rankOf(p){return p.dep==="Executive"?(RANK[p.r]||["executive","#D7E3EE"]):[slug(p.dep),ACC[p.dep]||"#79D2BD"]}
  function paint(elm,p){var r=rankOf(p);elm.dataset.rank=r[0];elm.style.setProperty("--acc",r[1])}
  function role(p){return p.dep==="Executive"?p.r:p.r+" • "+p.dep}
  function ini(n){var a=n.split(" ");return(a[0][0]+(a.length>1?a[a.length-1][0]:"")).toUpperCase()}
  /* asset prefix follows this script's own path (assets/ on home, ../ on sub-pages) */
  var ASSET=(function(){try{var s=document.currentScript&&document.currentScript.src;if(s)return s.replace(/site\.js(?:\?.*)?$/,"")}catch(e){}return (document.body&&document.body.getAttribute("data-page")==="home")?"assets/":"../assets/"})();
  function imgURI(file){try{var v=getComputedStyle(document.documentElement).getPropertyValue("--img-"+file.replace(/\.[^.]+$/,"")).trim();var m=v.match(/url\("?(data:[^")]+)"?\)/);if(m)return m[1]}catch(e){}return ASSET+file}
  function portrait(p,cls){
    var im=document.createElement("img");im.className=cls;im.src=imgURI(p.img);
    im.alt=p.n+", "+role(p)+" of Impact Force Pakistan";
    im.width=800;im.height=800;im.loading="eager";im.decoding="sync";im.fetchPriority="high";return im;
  }
  function tile(p){
    var ph=el("div","ph"+(p.img?" has-photo":""));
    ph.appendChild(el("small",null,p.dep));
    if(p.img)ph.appendChild(portrait(p,"portrait"));
    else ph.appendChild(el("div","in",ini(p.n)));
    return ph;
  }
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  var ov=document.getElementById("ov"),sheet=document.getElementById("sheet"),lastFocus=null;

  function openP(p){
    lastFocus=document.activeElement;sheet.innerHTML="";paint(sheet,p);
    var bar=el("div","sbar");bar.appendChild(el("span",null,"Profile"));
    var x=el("button","sclose","Close");x.type="button";x.setAttribute("aria-label","Close profile");x.appendChild(el("i",null,"\u00d7"));x.addEventListener("click",closeP);bar.appendChild(x);
    var ph=tile(p);
    var t=el("div");t.appendChild(el("div","kicker",role(p))); if(p.dep==="Partnerships")t.appendChild(el("div","sheet-sub","Business Development"));
    var h=el("h3",null,p.n);h.id="ov-name";t.appendChild(h);
    t.appendChild(el("div","meta",p.t));
    t.appendChild(el("p","bio",p.b||(role(p)+" at Impact Force Pakistan. "+(D[p.dep]?D[p.dep].d:""))));
    var body=el("div","sbody");body.appendChild(ph);body.appendChild(t);
    sheet.appendChild(bar);sheet.appendChild(body);
    ov.classList.add("on");document.documentElement.style.overflow="hidden";x.focus();
  }
  function closeP(){ov.classList.remove("on");document.documentElement.style.overflow="";if(lastFocus&&lastFocus.focus)lastFocus.focus()}
  ov.addEventListener("click",function(e){if(e.target===ov)closeP()});
  document.addEventListener("keydown",function(e){
    if(!ov.classList.contains("on"))return;
    if(e.key==="Escape"){closeP();return}
    if(e.key!=="Tab")return;
    var f=sheet.querySelectorAll("button,a[href],input,select,textarea,[tabindex]:not([tabindex='-1'])");
    if(!f.length)return;
    var first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  });

  /* home leadership */
  var hl=document.getElementById("home-lead");
  if(hl){hl.innerHTML="";M.slice(0,4).forEach(function(p){
    var b=el("button","lead-row rv"+(p.img?" has-photo":""));b.type="button";paint(b,p);
    if(p.img){var pw=el("span","lead-photo");pw.appendChild(portrait(p,""));b.appendChild(pw)}
    b.appendChild(el("span","r",p.r));b.appendChild(el("span","n",p.n));
    b.appendChild(el("span","b",p.b.split(". ")[0].replace(/\.$/,"")+"."));
    b.addEventListener("click",function(){openP(p)});hl.appendChild(b);
  })}

  /* departments */
  var dl=document.getElementById("dlist");
  if(dl){dl.innerHTML="";Object.keys(D).forEach(function(k){
    if(D[k].hide)return;
    var r=el("div","drow");r.dataset.rank=slug(k);r.style.setProperty("--acc",ACC[k]||"#79D2BD");r.appendChild(el("h3",null,k));r.appendChild(el("p",null,D[k].d));
    var w=el("div","who");D[k].l.forEach(function(s){w.appendChild(el("span",null,s))});r.appendChild(w);dl.appendChild(r);
  })}

  /* team */
  if(document.getElementById("cards")){
  var fl=document.getElementById("filters"),cards=document.getElementById("cards"),cnt=document.getElementById("count");
  var search=document.getElementById("team-search"),activeDept="All";
  var keys=["All"].concat(Object.keys(D));
  function draw(k){
    activeDept=k;cards.innerHTML="";
    var q=(search.value||"").trim().toLowerCase();
    var arr=M.filter(function(p){
      if(k!=="All"&&p.dep!==k)return false;
      if(!q)return true;
      return (p.n+" "+role(p)+" "+p.dep+" "+(p.t||"")).toLowerCase().indexOf(q)>-1;
    });
    cnt.textContent=arr.length+(arr.length===1?" profile":" profiles")+(k==="All"?"":" in "+k)+(q?' matching \u201c'+search.value.trim()+'\u201d':"");
    if(!arr.length){var nr=el("div","no-results","No one matches that search yet. Try a name, a role like \u201chead\u201d, or clear the department filter.");cards.appendChild(nr)}
    arr.forEach(function(p){
      var c=el("button","card");c.type="button";c.setAttribute("aria-label",p.n+", "+role(p));
      paint(c,p);
      var ph=tile(p);
      c.appendChild(ph);c.appendChild(el("div","nm",p.n));c.appendChild(el("div","rl",role(p))); if(p.dep==="Partnerships")c.appendChild(el("div","rl-sub","Business Development"));
      c.appendChild(el("div","rl2",p.t));
      c.style.setProperty("--i",Math.min(arr.indexOf(p),14));c.addEventListener("click",function(){openP(p)});cards.appendChild(c);
    });
    Array.prototype.forEach.call(fl.children,function(b){b.setAttribute("aria-pressed",b.dataset.k===k?"true":"false")});
  }
  keys.forEach(function(k){
    var n=k==="All"?M.length:M.filter(function(p){return p.dep===k}).length;
    var b=el("button","f",k+" ("+n+")");b.type="button";b.dataset.k=k;
    if(k!=="All"){b.dataset.rank=slug(k);if(ACC[k])b.style.setProperty("--acc",ACC[k])}b.setAttribute("aria-pressed",k==="All"?"true":"false");
    b.addEventListener("click",function(){draw(k)});fl.appendChild(b);
  });
  search.addEventListener("input",function(){draw(activeDept)});
  draw("All");
  }

  /* tree */
  var dg=document.getElementById("dgrid");
  if(dg){dg.innerHTML="";var vmSlot=document.getElementById("vmslot");if(vmSlot)vmSlot.innerHTML="";
  var deptN=0;
  Object.keys(D).forEach(function(k,i){
    if(D[k].hide)return;
    var mem=M.filter(function(p){return p.dep===k&&p.tree});
    var b=el("button","dn");b.type="button";b.setAttribute("aria-expanded","false");
    b.dataset.rank=slug(k);b.style.setProperty("--acc",ACC[k]||"#79D2BD");
    b.style.setProperty("--d",(.28+(deptN++)*.045)+"s");
    var t=el("div","top2");t.appendChild(el("span","n",k));t.appendChild(el("span","pl","+"));b.appendChild(t);
    if(k==="Volunteer Management"){b.classList.add("vm");b.appendChild(el("div","sub","Oversees all other departments"));b.style.setProperty("--d",".2s");deptN--}
    var m=el("div","mem"),mi=el("div","mem-in");mem.forEach(function(p){var d=el("div",null,p.n);d.insertBefore(el("span",null,p.r),d.firstChild);mi.appendChild(d)});m.appendChild(mi);b.appendChild(m);
    b.addEventListener("click",function(){b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")==="true"?"false":"true");b.style.setProperty("--d","0s")});
    (k==="Volunteer Management"?vmSlot:dg).appendChild(b);
  })}

  /* routing + reveal, restored from the published site. Multi-page
     adaptation: a nav click plays the old curtain-in (320ms, label 260ms
     delay 80ms) and navigates at the old 430ms swap point; the destination
     page plays the old curtain-out (380ms delay 90ms) as pure CSS via
     html.curtain-entry (flagged in <head>), ending off-screen/hidden with
     fill-mode both, so no animation event can strand it. */
  var pageKey=document.body.getAttribute("data-page")||"home";
  var names={home:"Home",about:"About",team:"Team",ambassadors:"Ambassador Program",structure:"Structure",events:"Events",contact:"Contact"};
  var curLink=document.querySelector('#menu a[aria-current="page"]');
  if(curLink&&curLink.scrollIntoView)try{curLink.scrollIntoView({inline:"center",block:"nearest"})}catch(e){}
  var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12}):null;
  /* auto-tag reveal targets, with stagger index within their parent */
  Array.prototype.forEach.call(document.querySelectorAll(".sh>*,.hero-foot>*,.hint,.empty,.filters,.count,.dolist li,.apply>h2,.colA>h2"),function(e){e.classList.add("rv")});
  var seen=new Map();
  Array.prototype.forEach.call(document.querySelectorAll(".page.on .rv"),function(e){
    var n=seen.get(e.parentNode)||0;seen.set(e.parentNode,n+1);e.style.setProperty("--i",Math.min(n,8));
  });
  var rv=Array.prototype.slice.call(document.querySelectorAll(".page.on .rv,#tree,.bn"));
  rv.forEach(function(e){if(io)io.observe(e);else e.classList.add("in")});
  /* Reveal timing matches the published site: IntersectionObserver
     (threshold .12) plus an in-view position check on scroll/resize.
     No interval/final sweep timers -- they made reveals run long after
     the curtain finished, so page switches felt slower than Netlify. */
  var sweep=function(all){rv.forEach(function(e){
    if(e.classList.contains("in"))return;
    if(all){e.classList.add("in");if(io)io.unobserve(e);return}
    var r=e.getBoundingClientRect();
    if(r.top<window.innerHeight&&r.bottom>0){e.classList.add("in");if(io)io.unobserve(e)}
  })};
  var tallFrame=function(){return window.innerHeight>=document.documentElement.scrollHeight*0.98};
  sweep(tallFrame());
  var sweepQueued=false;
  var queueSweep=function(){if(sweepQueued)return;sweepQueued=true;
    requestAnimationFrame(function(){sweepQueued=false;sweep(tallFrame())})};
  window.addEventListener("scroll",queueSweep,{passive:true});
  window.addEventListener("resize",queueSweep);
  window.addEventListener("touchmove",queueSweep,{passive:true});
  window.addEventListener("wheel",queueSweep,{passive:true});
  window.addEventListener("pointerdown",queueSweep,{passive:true});
  /* single no-strand failsafe at 1.25s (published entrances finish by
     1.18s): forces final visible state if animations are paused */
  setTimeout(function(){
    document.documentElement.classList.add("anim-done");sweep(true);
    /* stagger delays belong to the entrance only; clear them so hover
       and tilt respond instantly once everything has landed */
    Array.prototype.forEach.call(document.querySelectorAll(".rv,.dn"),function(e){
      e.style.setProperty("--i","0");e.style.setProperty("--d","0s");
    });
  },1250);
  /* a finished entrance must not keep overriding hover/tilt transforms
     through its fill mode; drop it once it has landed */
  document.addEventListener("animationend",function(e){
    if(e.animationName==="rv-fallback"||e.animationName==="cardin"||e.animationName==="sessin"){
      e.target.style.animation="none";
    }
  });
  var curtain=document.getElementById("curtain"),cname=document.getElementById("cname"),leaving=false,destHref=null,navTimer=null,navDone=false;
 /* interactive curtain: destination name letters stagger in, the symbol
    tilts/follows the cursor and its blades fan with horizontal movement,
    and clicking/tapping the curtain skips straight to the destination
    (or dismisses the entry curtain). The timed navigation below is kept
    as the guarantee, so the curtain can never strand a page switch. */
 var reduceMotion=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 function setCurtainName(name){ if(!cname)return; cname.textContent=""; var chars=String(name||"").split(""); cname.style.setProperty("--lstep",Math.min(26,Math.round(230/Math.max(chars.length,1)))+"ms"); chars.forEach(function(ch,i){ var m=document.createElement("span"); m.className="cmask"; var s=document.createElement("span"); s.className="cletter"; s.style.setProperty("--li",i); s.textContent=ch===" "?"\u00a0":ch; m.appendChild(s); cname.appendChild(m); }); }
 function goNow(){ if(navDone||!destHref)return; navDone=true; if(navTimer)clearTimeout(navTimer); window.location.assign(destHref); }
 if(curtain){
   curtain.addEventListener("pointermove",function(e){ if(reduceMotion)return; var nx=(e.clientX/window.innerWidth)*2-1, ny=(e.clientY/window.innerHeight)*2-1; curtain.style.setProperty("--ctx",nx.toFixed(3)); curtain.style.setProperty("--cty",ny.toFixed(3)); },{passive:true});
   curtain.addEventListener("pointerleave",function(){ curtain.style.setProperty("--ctx","0"); curtain.style.setProperty("--cty","0"); });
   curtain.addEventListener("click",function(){ if(leaving&&destHref)goNow(); else document.documentElement.classList.remove("curtain-entry"); });
 }
 /* event highlights: tap the poster/play button to play. On the main site
    the normal mp4 file plays and nothing else downloads. Where that file
    is missing (the text-only GitHub copy) the same video is embedded as
    base64 text chunks (hl-vid-*.js), loaded lazily when the section nears
    the viewport and played from a Blob, so it plays there too. */
 Array.prototype.forEach.call(document.querySelectorAll(".hl-video"),function(v){
   var wrap=v.closest?v.closest(".hl-frame"):null, btn=wrap?wrap.querySelector(".hl-play"):null, note=wrap?wrap.querySelector(".hl-fallback"):null;
   var srcEl=v.querySelector("source"), fileSrc=srcEl?srcEl.getAttribute("src"):v.getAttribute("src");
   var chunkCount=parseInt(v.getAttribute("data-vid-chunks")||"0",10), chunkBase=v.getAttribute("data-vid-base")||"";
   var fileState="unknown", embState="none", wantPlay=false, probed=false;
   /* fileState: unknown|ok|missing ; embState: none|loading|ready|failed */
   function setLoading(on){
     if(!btn)return;
     btn.classList.toggle("hl-loading",!!on);
     btn.setAttribute("aria-label",on?"Loading the event highlights video":"Play the event highlights video");
   }
   function unavailable(){
     embState="failed"; setLoading(false);
     if(btn)btn.hidden=false;
     if(note)note.hidden=false;
     if(wrap)wrap.classList.add("hl-unavailable");
   }
   function playNow(){
     var p;
     try{p=v.play()}catch(e){p=null}
     if(p&&p.catch)p.catch(function(){
       if(embState==="ready"){ setLoading(false); if(btn)btn.hidden=false; }
       else if(fileState!=="ok")fileMissing();
     });
   }
   function loadEmbedded(){
     if(embState==="loading"||embState==="ready")return;
     if(!chunkCount||!chunkBase){unavailable();return}
     embState="loading";
     if(note)note.hidden=true;
     if(wrap)wrap.classList.remove("hl-unavailable");
     if(wantPlay){setLoading(true); if(btn)btn.hidden=false;}
     window.__hlVid=[];
     var done=0,failed=false;
     function finish(){
       if(failed)return;
       try{
         var parts=window.__hlVid||[],i,j;
         for(i=0;i<chunkCount;i++){if(!parts[i])throw new Error("missing chunk")}
         var b64=parts.join(""); window.__hlVid=null;
         var bytes=new Uint8Array(Math.floor(b64.length*3/4)),pos=0,CH=65536;
         for(i=0;i<b64.length;i+=CH){
           var s=atob(b64.slice(i,i+CH));
           for(j=0;j<s.length;j++)bytes[pos++]=s.charCodeAt(j);
         }
         if(pos<bytes.length)bytes=bytes.subarray(0,pos);
         if(srcEl)srcEl.remove();
         v.src=URL.createObjectURL(new Blob([bytes],{type:"video/mp4"}));
         v.load();
         embState="ready"; setLoading(false);
         if(wantPlay)playNow();
       }catch(e){unavailable()}
     }
     for(var i=0;i<chunkCount;i++)(function(i){
       var s=document.createElement("script");
       s.src=chunkBase+i+".js?v=live2"; s.async=true;
       s.onload=function(){if(++done===chunkCount)finish()};
       s.onerror=function(){if(!failed){failed=true;unavailable()}};
       document.head.appendChild(s);
     })(i);
   }
   function fileMissing(){
     if(fileState==="ok"||embState==="ready")return;
     fileState="missing";
     loadEmbedded();
   }
   function probe(){
     if(probed)return;
     if(!fileSrc){probed=true; fileMissing(); return}
     if(!window.fetch)return;
     probed=true;
     try{
       fetch(fileSrc,{method:"HEAD"}).then(function(r){
         if(r.ok)fileState="ok";
         else if(r.status===404||r.status===410)fileMissing();
       }).catch(function(){});
     }catch(e){}
   }
   function requestPlay(){
     wantPlay=true;
     if(embState==="ready"){playNow();return}
     if(embState==="loading"){setLoading(true); if(btn)btn.hidden=false; return}
     if(embState==="failed"){embState="none"; loadEmbedded(); return}
     if(fileState==="missing"||!fileSrc){loadEmbedded(); return}
     probe();
     playNow();
   }
   if(btn)btn.addEventListener("click",requestPlay);
   v.addEventListener("click",function(){ if(v.paused&&embState!=="ready")requestPlay(); });
   if(srcEl)srcEl.addEventListener("error",function(){ if(fileState!=="ok")fileMissing(); });
   v.addEventListener("error",function(){ if(embState!=="ready"&&fileState!=="ok"&&(v.networkState===3||v.error))fileMissing(); },true);
   v.addEventListener("playing",function(){ setLoading(false); if(btn)btn.hidden=true; });
   v.addEventListener("pause",function(){ if(btn&&!v.ended&&embState!=="loading")btn.hidden=false; });
   v.addEventListener("ended",function(){ if(btn)btn.hidden=false; });
   /* check for the file (and warm the embedded copy if it is missing)
      only once the highlights section is about to be seen */
   if(wrap&&"IntersectionObserver" in window){
     var io=new IntersectionObserver(function(es){
       for(var i=0;i<es.length;i++)if(es[i].isIntersecting){probe(); io.disconnect(); break}
     },{rootMargin:"600px 0px"});
     io.observe(wrap);
   }
 });
  /* warm the destination document on hover/focus/touch-start so the page
     is already here when the curtain reaches the 430ms swap point */
  var warmed={};
  function warm(a){try{var h=a&&a.href;if(!h||warmed[h])return;warmed[h]=1;
    var l=document.createElement("link");l.rel="prefetch";l.as="document";l.href=h;
    document.head.appendChild(l)}catch(err){}}
  ["pointerover","focusin","touchstart"].forEach(function(ev){
    document.addEventListener(ev,function(e){
      var a=e.target&&e.target.closest?e.target.closest("a[data-page-link]"):null;
      if(a)warm(a);
    },{passive:true});
  });
  document.addEventListener("click",function(e){
    try{
      if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      var a=e.target&&e.target.closest?e.target.closest("a[data-page-link]"):null;
      if(!a||a.target==="_blank")return;
      var href=a.href;if(!href)return; /* absolute URL, resolved by the browser */
      if(a.getAttribute("data-page")===pageKey&&href.indexOf("?")===-1){
        e.preventDefault();if(typeof setMenu==="function")setMenu(false);
        window.scrollTo({top:0,behavior:"smooth"});return;
      }
      if(leaving){e.preventDefault();return} /* rapid clicks: first destination wins */
      e.preventDefault();
      leaving=true;
      if(typeof setMenu==="function")setMenu(false);
      setCurtainName(names[a.getAttribute("data-page")]||""); destHref=href; navDone=false;
      try{sessionStorage.setItem("ifp-curtain","1")}catch(err){}try{window.name="ifp-curtain"}catch(err){}
      if(curtain)curtain.classList.add("leaving");
      /* navigate once the shards have covered and the symbol has assembled */
      navTimer=setTimeout(goNow,620);
      /* invisible failsafe only if navigation was blocked outright;
         never re-assign (that restarted slow loads mid-switch) */
      setTimeout(function(){if(curtain)curtain.classList.remove("leaving");leaving=false;destHref=null},3000);
    }catch(err){
      /* never strand a click: fall through to plain navigation */
      try{var t=e.target&&e.target.closest?e.target.closest("a[data-page-link]"):null;
        if(t&&t.href)window.location.assign(t.href)}catch(_){}
    }
  });
  /* back/forward-cache restore: curtain/menu reset, content visible */
  setTimeout(function(){document.documentElement.classList.remove("curtain-entry")},950);
  window.addEventListener("pageshow",function(e){
    if(!e.persisted)return; /* initial load: let the curtain-out finish */
    leaving=false; destHref=null; navDone=false;
    if(curtain)curtain.classList.remove("leaving");
    document.documentElement.classList.remove("curtain-entry");
    document.documentElement.style.overflow="";
    if(typeof setMenu==="function")setMenu(false);
  });
  /* old shared #hash links land on the matching real page */
  var hashMap={home:"home",about:"about",team:"team",ambassador:"ambassadors",ambassadors:"ambassadors",structure:"structure",events:"events",contact:"contact"};
  function hashRedirect(){
    var h=(location.hash||"").slice(1),dest=hashMap[h];
    if(!dest||dest===pageKey)return;
    var a=document.querySelector('a[data-page-link][data-page="'+dest+'"]');
    if(a)window.location.replace(a.getAttribute("href"));
  }
  window.addEventListener("hashchange",hashRedirect);

  /* mobile menu */
  var topbar=document.querySelector(".top"),burger=document.getElementById("burger"),mq=window.matchMedia("(max-width: 860px)");
  function setMenu(o){
    topbar.classList.toggle("open",o);burger.setAttribute("aria-expanded",o?"true":"false");
    burger.setAttribute("aria-label",o?"Close menu":"Open menu");
    document.documentElement.style.overflow=o?"hidden":"";
  }
  burger.addEventListener("click",function(){setMenu(!topbar.classList.contains("open"))});
  document.getElementById("menu").addEventListener("click",function(e){if(e.target.closest("a"))setMenu(false)});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&topbar.classList.contains("open")){setMenu(false);burger.focus()}});
  if(mq.addEventListener)mq.addEventListener("change",function(){setMenu(false)});
  window.addEventListener("hashchange",function(){setMenu(false)});

  /* entrepreneurship week schedule */
  var DAYS=[
    {k:"Mon",n:16,full:"Monday 16 November 2026",s:[
      ["Startup Bazar","","09:00 AM to 05:00 PM"],
      ["Elevate X Startup Championship 2026","","09:00 AM to 01:00 PM"],
      ["Junior Bazar","","09:00 AM to 05:00 PM"],
      ["SMEs Franchise Expo","","09:00 AM to 05:00 PM"]]},
    {k:"Tue",n:17,full:"Tuesday 17 November 2026",s:[
      ["Startup Bazar","","09:00 AM to 05:00 PM"],
      ["Junior Bazar","","09:00 AM to 05:00 PM"],
      ["SMEs Franchise Expo","","09:00 AM to 05:00 PM"],
      ["Startup Clinics","","10:00 AM to 12:00 PM"],
      ["Workshop 01 for School Students","Eco Pencil Workshop","09:00 AM to 11:00 AM"],
      ["Workshop 02 for School Students","Clay Art","11:00 AM to 01:00 PM"]]},
    {k:"Wed",n:18,full:"Wednesday 18 November 2026",s:[
      ["Startup Bazar","","09:00 AM to 05:00 PM"],
      ["Junior Bazar","","09:00 AM to 05:00 PM"],
      ["SMEs Franchise Expo","","09:00 AM to 12:00 PM"],
      ["Elevate X Startup Championship","Final Round","09:00 AM to 12:00 PM"],
      ["Workshop 3 for School Students","Crochet","09:00 AM to 11:00 AM"]]},
    {k:"Thu",n:19,full:"Thursday 19 November 2026",s:[
      ["Startup Bazar","","09:00 AM to 05:00 PM"],
      ["Junior Bazar","","09:00 AM to 12:00 PM"],
      ["Ecommerce Bootcamp","","09:00 AM to 12:00 PM"]]},
    {k:"Fri",n:20,full:"Friday 20 November 2026",s:[
      ["Change Makers Summit","","09:00 AM to 03:00 PM"],
      ["Inauguration of The Innovation Hub\u2019s Expanded Facility","","03:00 PM to 03:30 PM"],
      ["CEO Huddle & Closing Ceremony","","03:30 PM to 05:00 PM"]]}
  ];
  var daysEl=document.getElementById("days"),dayCard=document.getElementById("daycard");
  var dayCardFirst=true,dayCardToken=0;
  function showDay(i){
    var D=DAYS[i];
    var h0=(!dayCardFirst&&!reduce&&dayCard)?dayCard.offsetHeight:0;
    dayCard.innerHTML="";
    dayCard.appendChild(el("h4",null,D.full));
    dayCard.appendChild(el("div","sub",D.s.length+" sessions"));
    D.s.forEach(function(s,j){
      var r=el("div","sess");r.style.setProperty("--i",j);
      var n=el("div","nm",s[0]);if(s[1])n.appendChild(el("small",null,s[1]));
      r.appendChild(n);r.appendChild(el("div","tm",s[2]));dayCard.appendChild(r);
    });
    Array.prototype.forEach.call(daysEl.children,function(b,k){b.setAttribute("aria-selected",k===i?"true":"false");b.tabIndex=k===i?0:-1});
    dayCard.setAttribute("aria-labelledby","day-tab-"+i);
    dayCardFirst=false;
    if(h0){
      var token=++dayCardToken;
      dayCard.style.height=h0+"px";dayCard.style.overflow="hidden";
      requestAnimationFrame(function(){
        if(token!==dayCardToken)return;
        dayCard.style.height=dayCard.scrollHeight+"px";
        setTimeout(function(){
          if(token!==dayCardToken)return;
          dayCard.style.height="";dayCard.style.overflow="";
        },520);
      });
    }
  }
  if(daysEl&&dayCard){daysEl.innerHTML="";DAYS.forEach(function(D,i){
    var b=el("button","day");b.type="button";b.setAttribute("role","tab");b.id="day-tab-"+i;b.setAttribute("aria-controls","daycard");b.tabIndex=i===0?0:-1;
    b.appendChild(el("b",null,String(D.n)));b.appendChild(el("span",null,D.k));
    b.setAttribute("aria-label",D.full);b.addEventListener("click",function(){showDay(i)});daysEl.appendChild(b);
  })}
  if(daysEl)daysEl.addEventListener("keydown",function(e){
    var cur=Array.prototype.indexOf.call(daysEl.children,document.activeElement);
    if(cur<0)return;
    var next=null;
    if(e.key==="ArrowRight")next=(cur+1)%DAYS.length;
    else if(e.key==="ArrowLeft")next=(cur-1+DAYS.length)%DAYS.length;
    else if(e.key==="Home")next=0;
    else if(e.key==="End")next=DAYS.length-1;
    if(next===null)return;
    e.preventDefault();showDay(next);daysEl.children[next].focus();
  });
  (function(){
    var now=new Date(),y=now.getFullYear(),m=now.getMonth(),dd=now.getDate(),sel=0,status="Upcoming";
    var start=new Date(2026,10,16),end=new Date(2026,10,21),today=new Date(y,m,dd);
    if(today>=start&&today<end){sel=Math.min(dd-16,4);status="Happening now"}
    else if(today>=end){status="Completed"}
    else{var n=Math.round((start-today)/864e5);status=n===1?"Starts tomorrow":"Starts in "+n+" days"}
    var pill=document.getElementById("ev-status");if(pill)pill.textContent=status;
    var done=status==="Completed",live=status==="Happening now";
    if(pill){pill.classList.toggle("done",done);pill.classList.toggle("live",!done)}
    var prefix=done?"Looking back: ":live?"Happening now: ":"Next up: ";
    var setText=function(id,t){var n=document.getElementById(id);if(n)n.textContent=t};
    setText("home-ev-prefix",prefix);setText("ev-prefix",prefix);
    setText("home-ev-kicker",done?"Events \u00b7 Recently completed":"Events");
    setText("home-ev-cta",done?"See the week\u2019s schedule \u2192":"See the schedule \u2192");
    var evNote=document.getElementById("ev-note");if(evNote)evNote.textContent=done
      ?"Entrepreneurship Week ran 16 to 20 November 2026. The schedule above is kept as the record of the week."
      :"Times and sessions are taken from the official schedule and may change. Check with the organizers before attending.";
    if(!done&&document.getElementById("archive-title")){
      document.getElementById("archive-title").innerHTML='Case studies, <span class="serif">after the week</span>';
      document.getElementById("archive-pill").textContent=status;
      document.getElementById("archive-text").textContent="Once Entrepreneurship Week wraps up, this archive will keep its schedule, highlights and verified outcomes as the first case study of the 2026/27 tenure.";
    }
    if(daysEl&&dayCard)showDay(sel);
  })();


  /* inquiry composer: draft stays in this browser, copy to send anywhere */
  var form=document.getElementById("inquiry-form");
  if(form){
    var fields={type:document.getElementById("inq-type"),name:document.getElementById("inq-name"),
      org:document.getElementById("inq-org"),contact:document.getElementById("inq-contact"),message:document.getElementById("inq-msg")};
    var status=document.getElementById("inq-status"),KEY="ifp-inquiry-draft";
    function saveDraft(){try{var d={};Object.keys(fields).forEach(function(k){d[k]=fields[k].value});localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
    try{var saved=JSON.parse(localStorage.getItem(KEY)||"null");
      if(saved)Object.keys(fields).forEach(function(k){if(saved[k])fields[k].value=saved[k]})}catch(e){}
    try{var q=new URLSearchParams(location.search).get("inquiry");
      if(q&&Array.prototype.some.call(fields.type.options,function(o){return o.value===q||o.text===q}))fields.type.value=q}catch(e){}
    Object.keys(fields).forEach(function(k){fields[k].addEventListener("input",saveDraft);fields[k].addEventListener("change",saveDraft)});
    Array.prototype.forEach.call(document.querySelectorAll("[data-inquiry]"),function(a){
      a.addEventListener("click",function(){
        fields.type.value=a.getAttribute("data-inquiry");saveDraft();
        status.textContent="Inquiry type set to \u201c"+fields.type.value+"\u201d. Add your name and message, then copy.";
      });
    });
    document.getElementById("inq-clear").addEventListener("click",function(){
      Object.keys(fields).forEach(function(k){fields[k].value=k==="type"?"Partnership":""});
      try{localStorage.removeItem(KEY)}catch(e){}
      status.textContent="Draft cleared.";fields.name.focus();
    });
    form.addEventListener("submit",function(e){
      e.preventDefault();
      if(!fields.name.value.trim()){status.textContent="Add your name first, then copy.";fields.name.focus();return}
      if(!fields.message.value.trim()){status.textContent="Add a short message first, then copy.";fields.message.focus();return}
      var lines=["Assalamualaikum, I\u2019m "+fields.name.value.trim()+(fields.org.value.trim()?" from "+fields.org.value.trim():"")+".",
        "Inquiry: "+fields.type.value,"",fields.message.value.trim()];
      if(fields.contact.value.trim())lines.push("","You can reach me at: "+fields.contact.value.trim());
      lines.push("","Sent via the Impact Force Pakistan website");
      var text=lines.join("\n");
      function done(){status.textContent="Copied. Paste it into WhatsApp, email, or whichever channel the team shared with you."}
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(done,function(){fallback()});
      }else fallback();
      function fallback(){
        var ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";
        document.body.appendChild(ta);ta.select();
        try{document.execCommand("copy");done()}catch(err){status.textContent="Copy was blocked by the browser. Select your message text and copy it manually."}
        document.body.removeChild(ta);
      }
    });
  }
})();
/* Cursor companion: a small (20px) colored symbol trails just below-right of the
   real cursor (which stays visible), leans with movement, does a hop-spin when
   entering interactive elements, leaves a faint sparkle trail, and squashes on
   click. Idle bob/sway + breathing glow are CSS. Hover pointers only. */
(function(){
  var el=document.getElementById("cursor-companion");
  if(!el||!window.matchMedia)return;
  if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;

  var tx=innerWidth/2,ty=innerHeight/2,x=tx,y=ty;   /* target / current */
  var ox=13,oy=15;                                  /* offset from cursor tip */
  var rot=0,scale=1,hot=false,seen=false,running=false,squash=1;
  var lastSparkX=0,lastSparkY=0,sparks=0;
  var HOT="a,button,input,select,textarea,label,.card,.lead-row,.dn,.day,[role='tab']";

  function frame(){
    var dx=tx-x,dy=ty-y;
    x+=dx*.18;y+=dy*.18;                              /* smooth trailing lag */
    var wantOx=tx>innerWidth-44?-13:13;               /* flip near right edge */
    var wantOy=ty>innerHeight-48?-15:15;              /* flip near bottom edge */
    ox+=(wantOx-ox)*.14;oy+=(wantOy-oy)*.14;
    var wantRot=Math.max(-16,Math.min(16,dx*.12));    /* lean into travel */
    rot+=(wantRot-rot)*.10;
    var wantScale=(hot?1.5:1)*squash;
    scale+=(wantScale-scale)*.16;
    el.style.transform="translate3d("+(x+ox).toFixed(1)+"px,"+(y+oy).toFixed(1)+"px,0) translate(-50%,-50%) rotate("+rot.toFixed(2)+"deg) scale("+scale.toFixed(3)+")";
    if(Math.abs(dx)>.15||Math.abs(dy)>.15||Math.abs(wantOx-ox)>.15||Math.abs(wantOy-oy)>.15||Math.abs(wantRot-rot)>.02||Math.abs(wantScale-scale)>.001){
      requestAnimationFrame(frame);
    }else{running=false}
  }
  function kick(){if(!running){running=true;requestAnimationFrame(frame)}}

  function sparkle(px,py){
    if(sparks>26||!el.animate)return;
    var ddx=px-lastSparkX,ddy=py-lastSparkY;
    if(ddx*ddx+ddy*ddy<420)return;                    /* only while really moving */
    lastSparkX=px;lastSparkY=py;sparks++;
    var sp=document.createElement("span");
    sp.className="cc-spark";sp.setAttribute("aria-hidden","true");
    var jx=(Math.random()-.5)*10,jy=(Math.random()-.5)*10;
    var driftX=(Math.random()-.5)*16,driftY=8+Math.random()*14;
    var size=.55+Math.random()*.9;
    document.body.appendChild(sp);
    var anim=sp.animate([
      {transform:"translate3d("+(px+jx)+"px,"+(py+jy)+"px,0) translate(-50%,-50%) scale("+size+")",opacity:.75},
      {transform:"translate3d("+(px+jx+driftX)+"px,"+(py+jy+driftY)+"px,0) translate(-50%,-50%) scale(.1)",opacity:0}
    ],{duration:520+Math.random()*260,easing:"cubic-bezier(.2,.7,.3,1)"});
    anim.onfinish=function(){sparks--;if(sp.parentNode)sp.parentNode.removeChild(sp)};
  }

  document.addEventListener("pointermove",function(e){
    if(e.pointerType&&e.pointerType!=="mouse"&&e.pointerType!=="pen")return;
    tx=e.clientX;ty=e.clientY;
    if(!seen){seen=true;x=tx;y=ty;lastSparkX=tx;lastSparkY=ty;ox=tx>innerWidth-44?-13:13;oy=ty>innerHeight-48?-15:15;el.classList.add("on")}
    var t=e.target;
    var nowHot=!!(t&&t.closest&&t.closest(HOT));
    if(nowHot!==hot){
      hot=nowHot;el.classList.toggle("hot",hot);
      if(hot){el.classList.remove("flourish");void el.offsetWidth;el.classList.add("flourish")}
    }
    sparkle(x+ox,y+oy);
    kick();
  },{passive:true});
  el.addEventListener("animationend",function(e){
    if(e.animationName==="cc-hop")el.classList.remove("flourish");
  });
  document.addEventListener("pointerdown",function(){squash=.78;kick()},{passive:true});
  document.addEventListener("pointerup",function(){squash=1;kick()},{passive:true});
  document.addEventListener("pointerleave",function(){
    seen=false;hot=false;squash=1;el.classList.remove("on","hot","flourish");
  });
})();

/* Interactive batch: layered animated logo, magnetic buttons with ripple,
   3D tilt cards with glare, hero parallax, headline letters, scroll progress,
   back to top, counters, department bars, sliding tab ink, cursor trail.
   Hover effects run on fine pointers only, everything animated here is
   transform or opacity, and reduced motion turns the motion off while
   keeping the controls working. Curtain timing is not touched. */
(function(){
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine=window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches;
  var ASSET=(function(){try{var s=document.currentScript&&document.currentScript.src;
    if(s)return s.replace(/site\.js(?:\?.*)?$/,"")}catch(e){}return "assets/"})();

  /* logo symbol is inline SVG in the HTML (header, footer, curtain),
     so it renders with no image request and no placeholder swap;
     the blade paths animate from CSS, JS only adds tilt and spin */
  var stacks=Array.prototype.slice.call(document.querySelectorAll(".logo-stack"));
  if(fine&&!reduce){
    Array.prototype.forEach.call(document.querySelectorAll(".brand"),function(brand){
      var stack=brand.querySelector(".logo-stack");
      if(!stack)return;
      brand.addEventListener("pointermove",function(e){
        var r=brand.getBoundingClientRect();
        var px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
        stack.style.setProperty("--ty",(px*22).toFixed(2)+"deg");
        stack.style.setProperty("--tx",(-py*18).toFixed(2)+"deg");
      },{passive:true});
      brand.addEventListener("pointerleave",function(){
        stack.style.setProperty("--tx","0deg");stack.style.setProperty("--ty","0deg");
      });
      brand.addEventListener("click",function(){
        stack.classList.remove("spin");void stack.offsetWidth;stack.classList.add("spin");
      });
      stack.addEventListener("animationend",function(e){
        if(e.animationName==="logo-hop")stack.classList.remove("spin");
      });
    });
  }

  /* scroll progress bar and back to top symbol button */
  var progress=document.createElement("div");
  progress.className="scroll-progress";progress.setAttribute("aria-hidden","true");
  document.body.appendChild(progress);
  var backTop=document.createElement("button");
  backTop.type="button";backTop.className="back-top";
  backTop.setAttribute("aria-label","Back to top");
  var brandSym=document.querySelector(".brand-sym");
  if(brandSym){var btSvg=brandSym.cloneNode(true);btSvg.removeAttribute("class");backTop.appendChild(btSvg)}document.body.appendChild(backTop);
  backTop.addEventListener("click",function(){
    window.scrollTo({top:0,behavior:reduce?"auto":"smooth"});
  });
  var scrollQueued=false;
  function onScroll(){
    if(scrollQueued)return;scrollQueued=true;
    requestAnimationFrame(function(){
      scrollQueued=false;
      var max=document.documentElement.scrollHeight-innerHeight;
      var p=max>0?Math.min(1,Math.max(0,scrollY/max)):0;
      progress.style.transform="scaleX("+p.toFixed(4)+")";
      backTop.classList.toggle("show",scrollY>620);
    });
  }
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",onScroll);
  onScroll();

  /* counters: stat chips, event dates and numbered section headings count
     up the first time they scroll into view, keeping their exact wording */
  var counters=Array.prototype.slice.call(
    document.querySelectorAll(".hv-chip b,.feat-date b,.stats b,.colA>h2,.colB>h2"));
  if(counters.length&&!reduce&&"IntersectionObserver" in window){
    var cio=new IntersectionObserver(function(es){
      es.forEach(function(entry){
        if(!entry.isIntersecting)return;
        cio.unobserve(entry.target);
        var el=entry.target,parts=el.textContent.split(/(\d+)/);
        if(parts.length<2)return;
        var targets=parts.map(function(p){return /^\d+$/.test(p)?parseInt(p,10):null});
        var start=null;
        function tick(now){
          if(!start)start=now;
          var t=Math.min(1,(now-start)/950),ease=1-Math.pow(1-t,3);
          el.textContent=parts.map(function(p,i){
            if(targets[i]===null)return p;
            var v=Math.round(targets[i]*ease),s=String(v);
            while(s.length<p.length)s="0"+s;
            return s;
          }).join("");
          if(t<1)requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    },{threshold:.45});
    counters.forEach(function(el){cio.observe(el)});
  }

  /* structure connectors: measured lines that complete every branch
     (including the second department row). Hovering or focusing a
     department box lights its connector route in that department's
     colour for exactly as long as the box stays hovered or focused:
     the lit route is a static overlay, removed synchronously on
     pointer-out / focus-out, with no travelling dot, no animation
     loop and no timers. (The old travelling pulse only stopped when
     the cursor left the whole tree, so it kept running to one box
     after the cursor had moved off it.) */
  (function(){
    var tree=document.getElementById("tree");
    if(!tree)return;
    var NS="http://www.w3.org/2000/svg";
    var svg=document.createElementNS(NS,"svg");
    svg.setAttribute("class","tree-lines");svg.setAttribute("aria-hidden","true");
    svg.setAttribute("focusable","false");
    tree.appendChild(svg);tree.classList.add("tree-svg");
    var routes=new Map(),drawn=false,litEl=null,litBox=null,hoverBox=null,focusBox=null,drawnW=0,drawnH=0;
    function rect(e,tr){var r=e.getBoundingClientRect();
      return{l:r.left-tr.left,t:r.top-tr.top,w:r.width,h:r.height,
        cx:r.left-tr.left+r.width/2,b:r.top-tr.top+r.height}}
    function pts(list){return list.map(function(p,i){return (i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)}).join(" ")}
    function draw(force){
      var tr=tree.getBoundingClientRect();
      if(!tr.width)return;
      if(!force&&drawn&&Math.abs(tr.width-drawnW)<.5&&Math.abs(tr.height-drawnH)<.5)return;
      drawnW=tr.width;drawnH=tr.height;
      svg.setAttribute("viewBox","0 0 "+tr.width+" "+tr.height);
      while(svg.firstChild)svg.removeChild(svg.firstChild);
      routes.clear();
      var pres=tree.querySelector(".tn.p"),
          vps=Array.prototype.slice.call(tree.querySelectorAll(".row2 .tn")),
          gs=tree.querySelector(":scope>.tn:not(.p)"),
          vm=tree.querySelector(".dn.vm"),
          dns=Array.prototype.slice.call(tree.querySelectorAll(".dgrid>.dn"));
      if(!pres||!gs||!vm||!dns.length)return;
      var P=rect(pres,tr),G=rect(gs,tr),V=rect(vm,tr),paths=[];
      /* president splits to the vice presidents */
      if(vps.length){
        var vs=vps.map(function(e){return rect(e,tr)});
        var barY=Math.min.apply(null,vs.map(function(v){return v.t}))-13;
        if(barY<P.b+4)barY=(P.b+Math.min.apply(null,vs.map(function(v){return v.t})))/2;
        var d=pts([[P.cx,P.b],[P.cx,barY]]);
        d+=" "+pts([[vs[0].cx,barY],[vs[vs.length-1].cx,barY]]);
        vs.forEach(function(v){d+=" "+pts([[v.cx,barY],[v.cx,v.t]])});
        paths.push(d);
        /* vice presidents merge back to the general secretary */
        var mb=Math.max.apply(null,vs.map(function(v){return v.b}))+13;
        if(mb>G.t-4)mb=(Math.max.apply(null,vs.map(function(v){return v.b}))+G.t)/2;
        d=pts([[vs[0].cx,mb],[vs[vs.length-1].cx,mb]]);
        vs.forEach(function(v){d+=" "+pts([[v.cx,v.b],[v.cx,mb]])});
        d+=" "+pts([[G.cx,mb],[G.cx,G.t]]);
        paths.push(d);
      }else{
        paths.push(pts([[P.cx,P.b],[P.cx,(P.b+G.t)/2],[G.cx,(P.b+G.t)/2],[G.cx,G.t]]));
      }
      /* general secretary to volunteer management */
      paths.push(pts([[G.cx,G.b],[G.cx,(G.b+V.t)/2],[V.cx,(G.b+V.t)/2],[V.cx,V.t]]));
      routes.set(vm,[[G.cx,G.b],[G.cx,(G.b+V.t)/2],[V.cx,(G.b+V.t)/2],[V.cx,V.t]]);
      /* volunteer management branches to every department row; the
         centre riser runs through the column gap to the rows below,
         so no department hangs unconnected */
      var rows=[];
      dns.forEach(function(e){var r=rect(e,tr);r.el=e;
        var row=null;
        for(var i=0;i<rows.length;i++)if(Math.abs(rows[i].t-r.t)<6){row=rows[i];break}
        if(!row){row={t:r.t,b:r.b,items:[]};rows.push(row)}
        row.items.push(r);row.b=Math.max(row.b,r.b);row.t=Math.min(row.t,r.t);
      });
      rows.sort(function(a,b){return a.t-b.t});
      var prevBarY=V.b;
      rows.forEach(function(row,ri){
        var barY=ri===0?row.t-13:(rows[ri-1].b+row.t)/2;
        var xs=row.items.map(function(r){return r.cx});
        var d=pts([[V.cx,prevBarY],[V.cx,barY]]);
        if(xs.length>1)d+=" "+pts([[Math.min.apply(null,xs),barY],[Math.max.apply(null,xs),barY]]);
        row.items.forEach(function(r){
          d+=" "+pts([[r.cx,barY],[r.cx,r.t]]);
          routes.set(r.el,[[V.cx,V.b],[V.cx,barY],[r.cx,barY],[r.cx,r.t]]);
        });
        paths.push(d);prevBarY=barY;
      });
      paths.forEach(function(d,i){
        var p=document.createElementNS(NS,"path");
        p.setAttribute("d",d);p.setAttribute("class","tree-line");
        svg.appendChild(p);
        if(!drawn&&!reduce){
          var len=p.getTotalLength();
          p.style.strokeDasharray=len;p.style.strokeDashoffset=len;
          p.style.transition="stroke-dashoffset .85s cubic-bezier(.22,.85,.25,1) "+(i*.14)+"s";
          requestAnimationFrame(function(){requestAnimationFrame(function(){p.style.strokeDashoffset="0"})});
        }
      });
      drawn=true;
      /* the redraw wiped the overlay; relight only if a box is still
         genuinely hovered or focused right now */
      litEl=null;litBox=null;syncLit();
    }
    function clearLit(){
      if(litEl){litEl.remove();litEl=null}
      litBox=null;
    }
    function syncLit(){
      var box=hoverBox||focusBox;
      if(box===litBox&&(!box||litEl))return;
      clearLit();
      if(!box)return;
      var route=routes.get(box);
      if(!route||route.length<2)return;
      var acc=(box.style.getPropertyValue("--acc")||"").trim()||"#79D2BD";
      var g=document.createElementNS(NS,"g");
      g.setAttribute("class","tree-lit");g.setAttribute("aria-hidden","true");
      ["tree-lit-halo","tree-lit-line"].forEach(function(cls){
        var p=document.createElementNS(NS,"path");
        p.setAttribute("d",pts(route));p.setAttribute("class",cls);
        p.style.stroke=acc;p.style.color=acc;g.appendChild(p);
      });
      svg.appendChild(g);litEl=g;litBox=box;
    }
    function boxOf(e){
      return e.target&&e.target.closest?e.target.closest(".dn"):null;
    }
    tree.addEventListener("pointerover",function(e){
      hoverBox=boxOf(e);syncLit();
    },{passive:true});
    tree.addEventListener("pointerout",function(e){
      var b=boxOf(e);
      if(b&&b===hoverBox&&!(e.relatedTarget&&b.contains(e.relatedTarget))){
        hoverBox=null;syncLit();
      }
    },{passive:true});
    tree.addEventListener("pointerleave",function(){
      hoverBox=null;syncLit();
    },{passive:true});
    tree.addEventListener("pointercancel",function(){
      hoverBox=null;syncLit();
    },{passive:true});
    tree.addEventListener("pointerup",function(e){
      if(e.pointerType==="touch"){hoverBox=null;syncLit()}
    },{passive:true});
    tree.addEventListener("focusin",function(e){
      focusBox=boxOf(e);syncLit();
    });
    tree.addEventListener("focusout",function(e){
      var b=boxOf(e);
      if(b&&b===focusBox&&!(e.relatedTarget&&b.contains(e.relatedTarget))){
        focusBox=null;syncLit();
      }
    });
    window.addEventListener("blur",function(){
      hoverBox=null;focusBox=null;syncLit();
    });
    draw();
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);
    window.addEventListener("load",draw);
    window.addEventListener("resize",draw);
    setTimeout(function(){draw(true)},1350); /* after the entrance transforms settle */
    if("ResizeObserver" in window){
      var lastW=0,lastH=0;
      new ResizeObserver(function(es){
        var r=es[0].contentRect;
        if(Math.abs(r.width-lastW)>.5||Math.abs(r.height-lastH)>.5){
          lastW=r.width;lastH=r.height;draw();
        }
      }).observe(tree);
    }
  })();

  /* event day tabs: ink bar slides under the selected day */
  var days=document.getElementById("days");
  if(days){
    var ink=document.createElement("span");
    ink.className="day-ink";ink.setAttribute("aria-hidden","true");
    days.appendChild(ink);
    var placeInk=function(){
      var sel=days.querySelector('.day[aria-selected="true"]');
      if(!sel){ink.style.opacity="0";return}
      ink.style.left=sel.offsetLeft+"px";
      ink.style.width=sel.offsetWidth+"px";
      ink.style.opacity="1";
      if(!ink.classList.contains("ready")){
        requestAnimationFrame(function(){ink.classList.add("ready")});
      }
    };
    days.addEventListener("click",function(){requestAnimationFrame(placeInk)});
    days.addEventListener("keyup",function(){requestAnimationFrame(placeInk)});
    window.addEventListener("resize",placeInk);
    requestAnimationFrame(placeInk);
    setTimeout(placeInk,350);
  }

  /* headline letters react as the cursor passes over them */
  if(fine&&!reduce){
    Array.prototype.forEach.call(document.querySelectorAll(".hero h1,.amb-h1"),function(h1){
      if(!h1.getAttribute("aria-label"))h1.setAttribute("aria-label",h1.textContent.replace(/\s+/g," ").trim());
    });
    Array.prototype.forEach.call(document.querySelectorAll(".hero h1 .mask>span,.amb-h1 .mask>span"),function(span){
      if(span.children.length)return;
      span.setAttribute("aria-hidden","true");
      var words=span.textContent.split(" ");
      span.textContent="";
      words.forEach(function(word,wi){
        if(wi)span.appendChild(document.createTextNode(" "));
        var w=document.createElement("span");w.className="hw";
        word.split("").forEach(function(ch){
          var l=document.createElement("span");l.className="hl";l.textContent=ch;w.appendChild(l);
        });
        span.appendChild(w);
      });
    });
    var litLetters=[];
    document.addEventListener("pointerover",function(e){
      var letter=e.target&&e.target.closest?e.target.closest(".hl"):null;
      litLetters.forEach(function(l){l.classList.remove("pop","pop2")});
      litLetters=[];
      if(!letter)return;
      letter.classList.add("pop");litLetters.push(letter);
      [letter.previousElementSibling,letter.nextElementSibling].forEach(function(n){
        if(n&&n.classList.contains("hl")){n.classList.add("pop2");litLetters.push(n)}
      });
    },{passive:true});
  }

  if(!fine||reduce)return;

  /* magnetic pull, tilt with glare, hero parallax and the teal trail share
     one rAF throttled pointermove, delegated so redrawn team cards work */
  var MAG=".btn,.hub-ic",TILT=".card,.bn,.feat,.tease,.archive-card,.lead-row";
  var curMag=null,curTilt=null,lastEvent=null,moveQueued=false;
  var trailX=0,trailY=0,trailCount=0;

  function resetMag(){
    if(!curMag)return;
    curMag.style.transform="";curMag.style.translate="";
    var m=curMag;curMag=null;
    setTimeout(function(){m.classList.remove("mag")},260);
  }
  function resetTilt(){
    if(!curTilt)return;
    var t=curTilt;curTilt=null;
    t.classList.remove("tilting");t.classList.add("tilt-return");
    t.style.setProperty("transform","none","important");
    setTimeout(function(){t.classList.remove("tilt-return");t.style.removeProperty("transform")},540);
  }
  function applyMove(){
    moveQueued=false;
    var e=lastEvent;if(!e)return;
    var target=e.target&&e.target.closest?e.target:null;

    var mag=target?target.closest(MAG):null;
    if(mag&&mag.closest(".feat"))mag=null; /* the feat card tilts instead */
    if(mag!==curMag){resetMag();curMag=mag;if(curMag)curMag.classList.add("mag")}
    if(curMag){
      var mr=curMag.getBoundingClientRect();
      var mx=e.clientX-(mr.left+mr.width/2),my=e.clientY-(mr.top+mr.height/2);
      var pull=curMag.classList.contains("hub-ic")?.34:.26;
      var px=Math.max(-9,Math.min(9,mx*pull)),py=Math.max(-7,Math.min(7,my*pull));
      if(curMag.classList.contains("hub-ic")){
        curMag.style.translate=px.toFixed(1)+"px "+(py-4).toFixed(1)+"px";
      }else{
        curMag.style.transform="translate("+px.toFixed(1)+"px,"+(py-2).toFixed(1)+"px)";
      }
    }

    var tilt=target?target.closest(TILT):null;
    if(tilt!==curTilt){
      resetTilt();curTilt=tilt;
      if(curTilt){
        curTilt.classList.add("tilt","tilting");
        if(!curTilt.querySelector(":scope>.glare")){
          var glare=document.createElement("span");
          glare.className="glare";glare.setAttribute("aria-hidden","true");
          curTilt.appendChild(glare);
        }
      }
    }
    if(curTilt){
      var tr=curTilt.getBoundingClientRect();
      var rx=(e.clientX-tr.left)/tr.width,ry=(e.clientY-tr.top)/tr.height;
      curTilt.style.setProperty("--gx",(rx*100).toFixed(1)+"%");
      curTilt.style.setProperty("--gy",(ry*100).toFixed(1)+"%");
      var wide=tr.width>430,maxDeg=wide?3.4:7;
      var lift=curTilt.classList.contains("card")?-6:-4;
      var scale=curTilt.classList.contains("card")?1.02:1.006;
      curTilt.style.setProperty("transform","perspective(950px) rotateX("+((.5-ry)*maxDeg).toFixed(2)+"deg)"+
        " rotateY("+((rx-.5)*maxDeg).toFixed(2)+"deg) translateY("+lift+"px) scale("+scale+")","important");
    }

    /* hero poster layers drift at different depths */
    var hero=target?target.closest(".hero"):null;
    var visual=document.querySelector(".hero-visual");
    if(visual){
      if(hero){
        var hr=hero.getBoundingClientRect();
        var hx=(e.clientX-hr.left)/hr.width-.5,hy=(e.clientY-hr.top)/hr.height-.5;
        var img=visual.querySelector("img");
        if(img)img.style.transform="translate("+(-hx*10).toFixed(1)+"px,"+(-hy*8).toFixed(1)+"px) scale(1.045)";
        Array.prototype.forEach.call(visual.querySelectorAll(".hv-chip"),function(chip,i){
          var depth=14+i*7;
          chip.style.transform="translate("+(hx*depth).toFixed(1)+"px,"+(hy*depth*.7).toFixed(1)+"px)";
        });
      }else if(visual.dataset.parallax){
        var img2=visual.querySelector("img");
        if(img2)img2.style.transform="";
        Array.prototype.forEach.call(visual.querySelectorAll(".hv-chip"),function(chip){
          chip.style.transform="";
        });
      }
      if(hero)visual.dataset.parallax="1";
    }

    /* fading teal trail behind the companion symbol */
    var dx=e.clientX-trailX,dy=e.clientY-trailY;
    if(trailCount<30&&(dx*dx+dy*dy)>520&&document.body.animate){
      trailX=e.clientX;trailY=e.clientY;trailCount++;
      var dot=document.createElement("span");
      dot.className="cc-trail";dot.setAttribute("aria-hidden","true");
      document.body.appendChild(dot);
      var driftX=(Math.random()-.5)*18,driftY=10+Math.random()*16;
      var anim=dot.animate([
        {transform:"translate3d("+(e.clientX+13)+"px,"+(e.clientY+15)+"px,0) translate(-50%,-50%) scale(1)",opacity:.8},
        {transform:"translate3d("+(e.clientX+13+driftX)+"px,"+(e.clientY+15+driftY)+"px,0) translate(-50%,-50%) scale(.15)",opacity:0}
      ],{duration:640+Math.random()*280,easing:"cubic-bezier(.2,.7,.3,1)"});
      anim.onfinish=function(){trailCount--;if(dot.parentNode)dot.parentNode.removeChild(dot)};
    }
  }
  document.addEventListener("pointermove",function(e){
    if(e.pointerType&&e.pointerType!=="mouse"&&e.pointerType!=="pen")return;
    lastEvent=e;
    if(!moveQueued){moveQueued=true;requestAnimationFrame(applyMove)}
  },{passive:true});
  document.addEventListener("pointerleave",function(){resetMag();resetTilt()});

  /* click ripple on buttons and tabs */
  document.addEventListener("pointerdown",function(e){
    var btn=e.target&&e.target.closest?e.target.closest(".btn,.day,.f,.sclose"):null;
    if(!btn||btn.closest(".feat"))return;
    var r=btn.getBoundingClientRect(),size=Math.max(r.width,r.height)*2.3;
    var ripple=document.createElement("span");
    ripple.className="ripple";ripple.setAttribute("aria-hidden","true");
    ripple.style.width=size+"px";ripple.style.height=size+"px";
    ripple.style.left=(e.clientX-r.left)+"px";
    ripple.style.top=(e.clientY-r.top)+"px";
    btn.appendChild(ripple);
    setTimeout(function(){if(ripple.parentNode)ripple.parentNode.removeChild(ripple)},700);
  },{passive:true});

  /* marquee: JS driven so speed reacts to scroll, hover pauses it and
     each word and symbol lights up as it crosses the centre. Without
     JS the CSS scrollx animation runs; reduced motion stays static. */
  var mq=document.querySelector(".marquee");
  if(mq&&!reduce){
    var mqTrack=mq.querySelector(".marquee-track");
    var mqGroup=mq.querySelector(".mq-group");
    var sheen=document.createElement("span");
    sheen.className="mq-sheen";sheen.setAttribute("aria-hidden","true");
    mq.appendChild(sheen);
    mq.classList.add("mq-live");
    var mqItems=Array.prototype.slice.call(mq.querySelectorAll(".mq-word,.mq-sym"));
    var mqOffset=0,mqSpeed=0,mqBoost=0,mqHover=false,mqLast=0,mqLastScroll=scrollY,mqVisible=true;
    mq.addEventListener("pointerenter",function(){mqHover=true});
    mq.addEventListener("pointerleave",function(){mqHover=false});
    if("IntersectionObserver" in window){
      new IntersectionObserver(function(es){mqVisible=es[0].isIntersecting}).observe(mq);
    }
    function mqTick(now){
      requestAnimationFrame(mqTick);
      if(!mqLast)mqLast=now;
      var dt=Math.min(.05,(now-mqLast)/1000);mqLast=now;
      var sy=scrollY,dsy=sy-mqLastScroll;mqLastScroll=sy;
      if(dsy)mqBoost=Math.max(-420,Math.min(420,mqBoost+dsy*7));
      mqBoost*=Math.pow(.12,dt);
      var target=mqHover?0:58+mqBoost;
      mqSpeed+=(target-mqSpeed)*Math.min(1,dt*5.5);
      if(!mqVisible&&Math.abs(mqSpeed)<.5)return;
      var gw=mqGroup.getBoundingClientRect().width;
      if(gw>0){
        mqOffset=(mqOffset-mqSpeed*dt)%gw;
        if(mqOffset>0)mqOffset-=gw;
        mqTrack.style.transform="translate3d("+mqOffset.toFixed(1)+"px,0,0)";
      }
      var cx=innerWidth/2,range=Math.min(430,innerWidth*.42);
      for(var i=0;i<mqItems.length;i++){
        var r=mqItems[i].getBoundingClientRect();
        if(r.right<-60||r.left>innerWidth+60){mqItems[i].style.setProperty("--glow","0");continue}
        var d=Math.abs(r.left+r.width/2-cx);
        var g=Math.max(0,1-d/range);g=g*g*(3-2*g);
        mqItems[i].style.setProperty("--glow",g.toFixed(3));
      }
    }
    requestAnimationFrame(mqTick);
  }
})();
