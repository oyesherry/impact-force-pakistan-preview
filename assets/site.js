/* Impact Force Pakistan — shared site script (multi-page rebuild). */
(function(){
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!reduce)document.documentElement.classList.add("anim");

  Array.prototype.forEach.call(document.querySelectorAll("link[data-img]"),function(l){var u=imgURI(l.getAttribute("data-img"));if(u.indexOf("data:")===0)l.href=u});
  Array.prototype.forEach.call(document.querySelectorAll("link[data-img]"),function(l){var u=imgURI(l.getAttribute("data-img"));if(u.indexOf("data:")===0)l.href=u});
  var D={
    "Executive":{d:"The president, vice presidents and general secretary set direction and keep every department aligned.",l:["President: Muhammad Dilshad","VPs: Maham Arshad, Shaharyar","General Secretary: Abeera Azhar"],hide:true},
    "Volunteer Management":{d:"Oversees all the other departments, and recruits, coordinates and supports the volunteers behind each initiative.",l:["Head: Ayan Ali"]},
    "Marketing":{d:"Promotes our initiatives, grows our audience and keeps the message consistent.",l:["Head: Haseeb Tariq","Co-Heads: Ahmed Amir, Hafsa Fakher"]},
    "Operations":{d:"Plans and runs events and day-to-day activity so everything happens on time.",l:["Head: Hashim Rasool","Co-Head: Aliza Noor"]},
    "Partnerships":{d:"Builds and keeps collaborations with organizations and partners.",l:["Head: Muhammad Hamza"]},
    "Documentation":{d:"Keeps accurate records, reports and event documentation.",l:["Head: Khola Nadeem","Co-Head: Zoya Khokhar"]},
    "Media":{d:"Looks after our media presence, visuals and creative output.",l:["Head: Innayah Azam"]},
    "Decor":{d:"Plans how stages and event spaces are styled and coordinates setup with the team.",l:["Head: Asra Saif"]},
    "Registration":{d:"Coordinates sign-ups, attendee lists and check-in on event day.",l:["Head: Hafsa Sheraz"]}
  };
  var M=[
    {n:"Muhammad Dilshad",r:"President",dep:"Executive",tree:1,t:"Sets the direction for the 2026\u201327 tenure.",b:"Muhammad leads Impact Force Pakistan for the 2026\u201327 tenure, drawing on experience in team management and event coordination, including See Pakistan, the Change Makers Summit and Startup Bazar."},
    {n:"Maham Arshad",r:"Vice President",dep:"Executive",tree:1,t:"Keeps departments connected and members supported.",b:"Maham looks after the people side of the tenure \u2014 checking in with department heads, surfacing members\u2019 concerns early, and making sure no team is left working in isolation."},
    {n:"Shaharyar",r:"Vice President",dep:"Executive",tree:1,img:"vp-shaharyar.jpg",t:"Turns plans into delivered initiatives and growth.",b:"Shaharyar drives the tenure\u2019s initiatives from plan to delivery \u2014 coordinating event execution, supporting partnerships, and pushing Impact Force Pakistan\u2019s growth across campus."},
    {n:"Abeera Azhar",r:"General Secretary",dep:"Executive",tree:1,t:"Keeps coordination, records and communication aligned.",b:"Abeera keeps the team coordinated and organized, managing communication so every initiative runs smoothly and is properly recorded."},
    {n:"Ayan Ali",r:"Head",dep:"Volunteer Management",tree:1,t:"Oversees all departments and the volunteer team.",b:"Ayan oversees all other departments and leads volunteer recruitment and coordination, with experience as a team lead at multiple events."},
    {n:"Haseeb Tariq",r:"Head",dep:"Marketing",tree:1,t:"Leads promotion, audience growth and messaging.",b:"Haseeb leads Marketing, bringing six months of experience as a Marketing Team Lead at a USA-based company to growing the audience and keeping messaging consistent."},
    {n:"Ahmed Amir",r:"Co-Head",dep:"Marketing",tree:1,t:"Supports campaigns, content and outreach.",b:"Ahmed supports Marketing campaigns and outreach, having led multiple events in school and college and been associated with The Innovation Hub for almost a year."},
    {n:"Hafsa Fakher",r:"Co-Head",dep:"Marketing",tree:1,t:"Supports campaigns, content and outreach.",b:"Hafsa supports Marketing campaigns and outreach, helping promote initiatives and keep the team\u2019s message consistent across every channel."},
    {n:"Hashim Rasool",r:"Head",dep:"Operations",tree:1,t:"Plans events and day-to-day activity.",b:"Hashim leads Operations, planning and running events and day-to-day activity, with experience organizing multiple events during A Levels."},
    {n:"Aliza Noor",r:"Co-Head",dep:"Operations",tree:1,t:"Supports event planning and coordination.",b:"Aliza supports Operations with experience in event management, planning and coordination, helping everything happen on time."},
    {n:"Muhammad Hamza",r:"Head",dep:"Partnerships",tree:1,t:"Builds collaborations with organizations and partners.",b:"Muhammad leads Partnerships, building strong collaborations with organizations and partners, with experience in event management and team coordination."},
    {n:"Khola Nadeem",r:"Head",dep:"Documentation",tree:1,t:"Keeps records, reports and documentation accurate.",b:"Khola leads Documentation, keeping accurate records, reports and event documentation so every initiative is properly recorded."},
    {n:"Zoya Khokhar",r:"Co-Head",dep:"Documentation",tree:1,t:"Supports records, reports and documentation.",b:"Zoya supports Documentation with skills in organization and team coordination, focused on maintaining accurate records and reports."},
    {n:"Innayah Azam",r:"Head",dep:"Media",tree:1,t:"Leads media presence, visuals and creative output.",b:"Innayah leads Media, looking after the team\u2019s media presence, visuals and creative output with a focus on positive results."},
    {n:"Asra Saif",r:"Head",dep:"Decor",tree:1,t:"Styles stages and event spaces.",b:"Asra leads Decor, planning how stages and event spaces are styled and coordinating setup with the team."},
    {n:"Hafsa Sheraz",r:"Head",dep:"Registration",tree:1,t:"Coordinates sign-ups, lists and check-in.",b:"Hafsa leads Registration, coordinating sign-ups, attendee lists and check-in on event day."}
  ];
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
    lastFocus=document.activeElement;sheet.innerHTML="";
    var bar=el("div","sbar");bar.appendChild(el("span",null,"Profile"));
    var x=el("button","sclose","Close");x.type="button";x.setAttribute("aria-label","Close profile");x.appendChild(el("i",null,"\u00d7"));x.addEventListener("click",closeP);bar.appendChild(x);
    var ph=tile(p);
    var t=el("div");t.appendChild(el("div","kicker",role(p)));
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
    var b=el("button","lead-row rv"+(p.img?" has-photo":""));b.type="button";
    if(p.img){var pw=el("span","lead-photo");pw.appendChild(portrait(p,""));b.appendChild(pw)}
    b.appendChild(el("span","r",p.r));b.appendChild(el("span","n",p.n));
    b.appendChild(el("span","b",p.b.split(". ")[0].replace(/\.$/,"")+"."));
    b.addEventListener("click",function(){openP(p)});hl.appendChild(b);
  })}

  /* departments */
  var dl=document.getElementById("dlist");
  if(dl){dl.innerHTML="";Object.keys(D).forEach(function(k){
    if(D[k].hide)return;
    var r=el("div","drow");r.appendChild(el("h3",null,k));r.appendChild(el("p",null,D[k].d));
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
      var ph=tile(p);
      c.appendChild(ph);c.appendChild(el("div","nm",p.n));c.appendChild(el("div","rl",role(p)));
      c.appendChild(el("div","rl2",p.t));
      c.style.setProperty("--i",Math.min(arr.indexOf(p),14));c.addEventListener("click",function(){openP(p)});cards.appendChild(c);
    });
    Array.prototype.forEach.call(fl.children,function(b){b.setAttribute("aria-pressed",b.dataset.k===k?"true":"false")});
  }
  keys.forEach(function(k){
    var n=k==="All"?M.length:M.filter(function(p){return p.dep===k}).length;
    var b=el("button","f",k+" ("+n+")");b.type="button";b.dataset.k=k;b.setAttribute("aria-pressed",k==="All"?"true":"false");
    b.addEventListener("click",function(){draw(k)});fl.appendChild(b);
  });
  search.addEventListener("input",function(){draw(activeDept)});
  draw("All");
  }

  /* tree */
  var dg=document.getElementById("dgrid");
  if(dg){dg.innerHTML="";var vmSlot=document.getElementById("vmslot");if(vmSlot)vmSlot.innerHTML="";
  Object.keys(D).forEach(function(k,i){
    if(D[k].hide)return;
    var mem=M.filter(function(p){return p.dep===k&&p.tree});
    var b=el("button","dn");b.type="button";b.setAttribute("aria-expanded","false");
    b.style.setProperty("--d",(1.2+i*.1)+"s");
    var t=el("div","top2");t.appendChild(el("span","n",k));t.appendChild(el("span","pl","+"));b.appendChild(t);
    if(k==="Volunteer Management"){b.classList.add("vm");b.appendChild(el("div","sub","Oversees all other departments"));b.style.setProperty("--d",".8s")}
    var m=el("div","mem");mem.forEach(function(p){var d=el("div",null,p.n);d.insertBefore(el("span",null,p.r),d.firstChild);m.appendChild(d)});b.appendChild(m);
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
  setTimeout(function(){document.documentElement.classList.add("anim-done");sweep(true)},1250);
  var curtain=document.getElementById("curtain"),cname=document.getElementById("cname"),leaving=false;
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
      if(reduce||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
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
      if(cname)cname.textContent=names[a.getAttribute("data-page")]||"";
      try{sessionStorage.setItem("ifp-curtain","1")}catch(err){}
      if(curtain)curtain.classList.add("leaving");
      /* navigate at the published site's 430ms swap point, always */
      setTimeout(function(){window.location.assign(href)},430);
      /* invisible failsafe only if navigation was blocked outright;
         never re-assign (that restarted slow loads mid-switch) */
      setTimeout(function(){if(curtain)curtain.classList.remove("leaving");leaving=false},2600);
    }catch(err){
      /* never strand a click: fall through to plain navigation */
      try{var t=e.target&&e.target.closest?e.target.closest("a[data-page-link]"):null;
        if(t&&t.href)window.location.assign(t.href)}catch(_){}
    }
  });
  /* back/forward-cache restore: curtain/menu reset, content visible */
  setTimeout(function(){document.documentElement.classList.remove("curtain-entry")},500);
  window.addEventListener("pageshow",function(e){
    leaving=false;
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
      ["Startup Bazar","","09:00 AM \u2013 05:00 PM"],
      ["Elevate X Startup Championship 2026","","09:00 AM \u2013 01:00 PM"],
      ["Junior Bazar","","09:00 AM \u2013 05:00 PM"],
      ["SMEs Franchise Expo","","09:00 AM \u2013 05:00 PM"]]},
    {k:"Tue",n:17,full:"Tuesday 17 November 2026",s:[
      ["Startup Bazar","","09:00 AM \u2013 05:00 PM"],
      ["Junior Bazar","","09:00 AM \u2013 05:00 PM"],
      ["SMEs Franchise Expo","","09:00 AM \u2013 05:00 PM"],
      ["Startup Clinics","","10:00 AM \u2013 12:00 PM"],
      ["Workshop 01 for School Students","Eco Pencil Workshop","09:00 AM \u2013 11:00 AM"],
      ["Workshop 02 for School Students","Clay Art","11:00 AM \u2013 01:00 PM"]]},
    {k:"Wed",n:18,full:"Wednesday 18 November 2026",s:[
      ["Startup Bazar","","09:00 AM \u2013 05:00 PM"],
      ["Junior Bazar","","09:00 AM \u2013 05:00 PM"],
      ["SMEs Franchise Expo","","09:00 AM \u2013 12:00 PM"],
      ["Elevate X Startup Championship","Final Round","09:00 AM \u2013 12:00 PM"],
      ["Workshop 3 for School Students","Crochet","09:00 AM \u2013 11:00 AM"]]},
    {k:"Thu",n:19,full:"Thursday 19 November 2026",s:[
      ["Startup Bazar","","09:00 AM \u2013 05:00 PM"],
      ["Junior Bazar","","09:00 AM \u2013 12:00 PM"],
      ["E-commerce Bootcamp","","09:00 AM \u2013 12:00 PM"]]},
    {k:"Fri",n:20,full:"Friday 20 November 2026",s:[
      ["Change Makers Summit","","09:00 AM \u2013 03:00 PM"],
      ["Inauguration of The Innovation Hub\u2019s Expanded Facility","","03:00 PM \u2013 03:30 PM"],
      ["CEO Huddle & Closing Ceremony","","03:30 PM \u2013 05:00 PM"]]}
  ];
  var daysEl=document.getElementById("days"),dayCard=document.getElementById("daycard");
  function showDay(i){
    var D=DAYS[i];dayCard.innerHTML="";
    dayCard.appendChild(el("h4",null,D.full));
    dayCard.appendChild(el("div","sub",D.s.length+" sessions"));
    D.s.forEach(function(s,j){
      var r=el("div","sess");r.style.setProperty("--i",j);
      var n=el("div","nm",s[0]);if(s[1])n.appendChild(el("small",null,s[1]));
      r.appendChild(n);r.appendChild(el("div","tm",s[2]));dayCard.appendChild(r);
    });
    Array.prototype.forEach.call(daysEl.children,function(b,k){b.setAttribute("aria-selected",k===i?"true":"false");b.tabIndex=k===i?0:-1});
    dayCard.setAttribute("aria-labelledby","day-tab-"+i);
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
      ?"Entrepreneurship Week ran 16\u201320 November 2026. The schedule above is kept as the record of the week."
      :"Times and sessions are taken from the official schedule and may change. Check with the organizers before attending.";
    if(!done&&document.getElementById("archive-title")){
      document.getElementById("archive-title").innerHTML='Case studies, <span class="serif">after the week</span>';
      document.getElementById("archive-pill").textContent=status;
      document.getElementById("archive-text").textContent="Once Entrepreneurship Week wraps up, this archive will keep its schedule, highlights and verified outcomes as the first case study of the 2026\u201327 tenure.";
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
        status.textContent="Inquiry type set to \u201c"+fields.type.value+"\u201d \u2014 add your name and message, then copy.";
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
      lines.push("","\u2014 Sent via the Impact Force Pakistan website");
      var text=lines.join("\n");
      function done(){status.textContent="Copied \u2014 paste it into WhatsApp, email, or whichever channel the team shared with you."}
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(done,function(){fallback()});
      }else fallback();
      function fallback(){
        var ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";
        document.body.appendChild(ta);ta.select();
        try{document.execCommand("copy");done()}catch(err){status.textContent="Copy was blocked by the browser \u2014 select your message text and copy it manually."}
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
    var wantScale=(hot?1.3:1)*squash;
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
