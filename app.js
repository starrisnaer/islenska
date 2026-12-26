/* Íslenska with Queen: app logic. Content lives in data.js, drawings in art.js. */
{
/* ---------- Course structure ---------- */
const WORDS=[];Object.keys(DECKS).forEach((d,ui)=>DECKS[d].forEach(([is,en,alt])=>WORDS.push({id:is,is,en,alt,deck:d,ui})));
/* Saved progress is keyed by unit id: units from before the A1 expansion keep their old position-based id */
const OLDU=["Greetings","Numbers","Food & drink","Everyday","Nature","Love","Phrases","To be & to have","Questions","Royal business","Days","Colours","Silly sentences","Christmas","Family","Feelings","Verbs in action","At the restaurant","Weather","Body","Past tense","Silly sentences 2","Idioms","Shopping","Hobbies","Holidays","Daily routine","Time & money","Home","The weekend","Travel","Directions","Reservations","At the doctor","Future plans","Work","Opinions","Telling stories","Comparisons","What if","Problems","Relationships","In the news","Film & TV","Jokes & wordplay","Debate","Subjunctive","At the office","Academic Icelandic","Passive voice","Formal letters","Society","Nuance","Proverbs","Sagas","Abstract ideas","Style & register","Idioms 2"];
const uidOf=d=>{const i=OLDU.indexOf(d);return i>=0?"u"+i:"n"+d.toLowerCase().replace(/[^a-z0-9]+/g,"")};
const UNITS=Object.keys(DECKS).map((d,ui)=>{const ws=WORDS.filter(w=>w.deck===d),n=Math.ceil(ws.length/5),lessons=[],uid=uidOf(d);
 for(let i=0;i<n;i++)lessons.push({id:uid+"l"+i,ui,li:i,words:ws.filter((_,j)=>Math.floor(j*n/ws.length)===i)});
 lessons.push({id:uid+"r",ui,li:n,words:ws,review:true});
 return{name:d,uid,cid:uid[0]==="u"?"c"+uid.slice(1):"c"+uid,sub:SUBS[d],ws,lessons,basic:BASIC.includes(d),chestAt:Math.max(1,Math.ceil(n/2))}});
const LESSONS=UNITS.flatMap(u=>u.lessons),REG=LESSONS.filter(l=>!l.review);
/* Sections: each is a score band (0–160). Finishing a section takes the score to the top of its band. */
const SECS=SECTIONS.map((s,i)=>{const nx=SECTIONS[i+1];return Object.assign({},s,{hi:nx?nx.lo-1:160,w:(nx?nx.lo:160)-s.lo,units:[]})});
{let si=0;UNITS.forEach((u,ui)=>{const k=SECS.findIndex(s=>s.from===u.name);if(k>=0)si=k;u.sec=si;SECS[si].units.push(ui)})}
const secNodes=s=>s.units.flatMap(ui=>UNITS[ui].lessons);
const PRAISE=["Frábært, Queen!","Vel gert, Queen!","Rétt!","Flott!","Æðislegt!","Yas, Queen!","Royal answer.","Long live the Queen!"];
const OOPS=["Not quite, Queen","Oops!","Close, but no crown"];
const PROUD=["Queen is proud of you, Queen.","Queen bows to the Queen.","An absolutely royal performance.","The crown fits."];
const STAR=`<svg class="ic" viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z"/></svg>`;
const CHECK=`<svg class="ic" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const LOCK=`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;
const PLAY=`<svg class="ic" viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z" fill="currentColor"/></svg>`;
const SPK=`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>`;
const SNAIL=`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 19h15a4 4 0 0 0 4-4V9"/><circle cx="11" cy="12" r="6"/><path d="M11 12a2 2 0 1 1 2 2"/><path d="M19 5l1 4M23 6l-3 3"/></svg>`;
const HEART=`<svg class="ic" viewBox="0 0 24 24"><path d="M12 21s-8.5-5.2-8.5-11.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.8C20.5 15.8 12 21 12 21z" fill="#dc1e35"/></svg>`;
const NWI=`<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="9" y="4" width="15" height="20" rx="4" fill="#a560e8" transform="rotate(12 16 14)"/><rect x="3" y="4" width="16" height="20" rx="4" fill="#e4c6ff"/><path d="M11 9.5l1.2 2.8 2.8 1.2-2.8 1.2L11 17.5l-1.2-2.8L7 13.5l2.8-1.2z" fill="#a560e8"/></svg>`;
const FLAME=`<svg class="ic" viewBox="0 0 24 24"><path d="M12 2c.6 3.6 5.5 6 5.5 11.3A5.5 5.5 0 0 1 6.5 13.5C6.5 10.4 8.6 9 9 6.5c1.6 1.2 2.6 3 2.6 5 1.3-1.4 1.6-5 .4-9.5z" fill="currentColor"/></svg>`;
const XMARK=`<svg class="ic" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`;
const BOOK=`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M4 5.5C4 4.1 5.1 3 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5zM9 8h7"/></svg>`;
const TARGET=`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>`;
const CLOCK=`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
const PLAYB=`<svg class="ic" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>`,PAUSE=`<svg class="ic" viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>`;

/* ---------- Saved state ---------- */
const DAY=864e5,INT=[0,1,2,4,8,16,32];
const dstr=d=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
const pd=s=>{const[a,b,c]=s.split("-").map(Number);return new Date(a,b-1,c)};
const today=()=>dstr(new Date()),yday=()=>dstr(new Date(Date.now()-DAY));
const mkey=(d=new Date())=>d.getFullYear()+"-"+(d.getMonth()+1);
let S={cards:{},streak:0,last:"",xp:0,dayXp:0,xpDay:"",goal:50,done:{},rev:0,mute:false,days:[],best:0,
 gems:0,freezes:0,frozen:[],lost:null,boostUntil:0,combo:0,comboBest:0,q:null,mq:{},mbadges:[],stats:{},ach:{},legend:{},chests:{},storyDone:{},radioDone:{},owned:{},outfit:{top:"red",crown:"gold"},joined:today()};
const BLANK=JSON.parse(JSON.stringify(S));
try{const j=localStorage.getItem("isl-v1");if(j)S=Object.assign(S,JSON.parse(j))}catch(e){}
const save=()=>{try{localStorage.setItem("isl-v1",JSON.stringify(S))}catch(e){}};
const st=w=>S.cards[w.id]||{box:0,due:0};
const seen=w=>{const c=st(w);return c.seen||c.box>0||c.due>0};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const norm=s=>s.toLowerCase().replace(/[?!.,…¿¡]/g,"").replace(/\s+/g," ").trim();
const bare=s=>norm(s).replace(/þ/g,"th").replace(/ð/g,"d").replace(/æ/g,"ae").normalize("NFD").replace(/[̀-ͯ]/g,"");
const sv=k=>S.stats[k]||0,inc=(k,n=1)=>{S.stats[k]=sv(k)+n};
const dayXp=()=>S.xpDay===today()?S.dayXp:0;
const boostOn=()=>Date.now()<S.boostUntil;
function addXp(n){if(boostOn())n*=2;if(S.xpDay!==today()){S.xpDay=today();S.dayXp=0}S.dayXp+=n;S.xp+=n;const w=wkey();S.xpw=S.xpw||{};S.xpw[w]=(S.xpw[w]||0)+n;return n}
function practised(){const t=today();if(!S.days.includes(t))S.days.push(t);if(S.last===t)return;S.streak=S.last===yday()?S.streak+1:1;S.last=t;S.best=Math.max(S.best||0,S.streak)}
const curStreak=()=>S.last===today()||S.last===yday()?S.streak:0;
function grade(w,good){const c=S.cards[w.id]=st(w);c.box=good?Math.min(c.box+1,INT.length-1):0;c.due=Date.now()+INT[c.box]*DAY-36e5;if(!c.seen)c.met=today();c.seen=1;practised();save()}
const unlocked=l=>{const i=LESSONS.indexOf(l);return i===0||!!S.done[LESSONS[i-1].id]};

/* placement (first ever run) and migration to this version */
/* New learners start at the very first A1 unit: nothing is marked as tested out. */
const FIRST3=!S.v3;
if(FIRST3){UNITS.forEach(u=>{const r=u.lessons[u.lessons.length-1];if(u.lessons.filter(l=>!l.review).every(l=>S.done[l.id]))S.done[r.id]=S.done[r.id]||1});S.v3=1;save()}
/* v4: new units and lessons that landed behind her progress count as done, so nothing ahead gets locked */
if(!S.v4){let later=false;for(let i=LESSONS.length-1;i>=0;i--){const id=LESSONS[i].id;if(S.done[id])later=true;else if(later)S.done[id]=1}S.v4=1;save()}
/* v5: the number units each gained a lesson (11, 12, 20, 50 ...). Same rule: nothing she has passed gets locked. The new words turn up in her next lessons instead. */
if(!S.v5){let later=false;for(let i=LESSONS.length-1;i>=0;i--){const id=LESSONS[i].id;if(S.done[id])later=true;else if(later)S.done[id]=1}S.v5=1;save()}

/* ---------- Audio ---------- */
let voice=null;function findVoice(){try{voice=speechSynthesis.getVoices().find(v=>/^is/i.test(v.lang))||null}catch(e){}}
try{findVoice();speechSynthesis.onvoiceschanged=findVoice}catch(e){}
const hsh=t=>{let h=2166136261;for(const c of t){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return(h>>>0).toString(16)};
const afile=(t,v)=>"audio/"+hsh(v?v+"|"+t:t)+".mp3";
const AUD={};let lastSay="",lastAt=0,lastSlow=false;
function preload(t,v){try{const f=afile(t,v);if(!AUD[f]){const a=new Audio();a.preload="auto";a.src=f;AUD[f]=a}}catch(e){}}
/* In lessons, the character presenting the exercise says it in their own voice (Lundi shares Sigga's, the Yule Cat Bjössi's).
   If their clip can't load (say, offline and not played before), the normal voice reads it instead. */
const LVOICE={queen:"queen",sigga:"sigga",lundi:"sigga",bjossi:"bjossi",kottur:"bjossi",gunna:"gunna",alfrun:"alfrun",krummi:"krummi"};
const lessonVoice=()=>{const s=L&&!L.fin&&!L.fail&&L.steps&&L.steps[L.i];return s&&s.ch?LVOICE[s.ch]:null};
function speak(t,slow,v){let fb=false;if(v===undefined){v=lessonVoice();fb=!!v}
 try{const f=afile(t,v),a=AUD[f]||(AUD[f]=new Audio(f));for(const k in AUD)if(AUD[k]!==a)AUD[k].pause();a.playbackRate=slow?.7:1;a.preservesPitch=true;a.currentTime=0;let back=false;const fall=()=>{if(back)return;back=true;delete AUD[f];a.onerror=null;speak(t,slow,null)};if(fb)a.onerror=fall;const p=a.play();kara(a,t);if(p&&p.catch)p.catch(err=>{if(fb){if(err&&err.name!=="NotAllowedError")fall()}else if(!v)tts(t,slow)});return a}catch(e){if(!v)tts(t,slow);return null}}
/* While a clip plays: its words light up one by one (spread by length), and the speaker bobs along */
let karaA=null;function kara(a,t){karaA=a;const tick=()=>{if(karaA!==a)return;const on=!a.paused&&!a.ended&&a.duration>0;
 document.querySelectorAll(".lesson .sayrow .puf,.lesson .lis .puf").forEach(x=>x.classList.toggle("talk",on));
 document.querySelectorAll("[data-kara]").forEach(el=>{const me=on&&el.dataset.kara===t;el.classList.toggle("singing",me);if(!me)return;
  const ws=[...el.querySelectorAll(".tw,.wq")],len=ws.map(x=>x.textContent.length+2),tot=len.reduce((x,y)=>x+y,0),f=Math.min(1,(a.currentTime+.05)/(a.duration*.92));let acc=0;
  ws.forEach((x,i)=>{x.classList.toggle("lit",acc/tot<=f);acc+=len[i]})});
 if(on||a.currentTime===0&&!a.ended&&a.readyState<3)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
function tts(t,slow){try{if(!voice)return;const u=new SpeechSynthesisUtterance(t);u.voice=voice;u.lang=voice.lang;u.rate=slow?.55:.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
const sayBtn=(t,slow,v)=>`<button class="say" data-say="${esc(t)}"${v?` data-v="${v}"`:""} aria-label="Hear it" title="Hear it (tap twice for slow)">${SPK}</button>${slow?`<button class="say say2" data-slow="${esc(t)}"${v?` data-v="${v}"`:""} aria-label="Hear it slowly" title="Slowly">${SNAIL}</button>`:""}`;
let ac;function beep(ok,big){if(S.mute)return;try{ac=ac||new AudioContext();const t=ac.currentTime;(big?[523,659,784,1047]:ok?[660,990]:[260,200]).forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),s=t+i*.11;o.type=ok?"sine":"triangle";o.frequency.value=f;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.22,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+.22);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+.24)})}catch(e){}}

/* Tap-a-word hints */
const tapText=(t,on=true,hl,tip)=>t.split(/(\s+)/).map(tok=>{if(!tok.trim())return tok;const k=tok.toLowerCase().replace(/[?!.,:]/g,"");
 if(hl&&hl.has(k))return`<button class="tw nwq" data-tw="${esc(k)}"${!DICT[k]&&tip?` data-tip="${esc(tip)}"`:""}>${esc(tok)}</button>`;return on&&DICT[k]?`<button class="tw" data-tw="${esc(k)}">${esc(tok)}</button>`:`<span class="wq">${esc(tok)}</span>`}).join("");
function showTip(b){const tip=document.getElementById("tip");tip.textContent=b.dataset.tip||DICT[b.dataset.tw]||"";const r=b.getBoundingClientRect();tip.hidden=false;const w=tip.offsetWidth;tip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+"px";tip.style.top=(r.bottom+8)+"px"}
const hideTip=()=>{const t=document.getElementById("tip");if(t)t.hidden=true};

/* ---------- Pop-ups (rewards, quests, achievements) ---------- */
const POPS=[];let MACT={};const modal=document.getElementById("modal");
function pop(o,now){if(now)POPS.unshift(o);else POPS.push(o);showPop()}
function showPop(){if(L||SP||!modal.hidden||!POPS.length)return;const o=POPS.shift();MACT=o.on||{};
 modal.innerHTML=`<div class="mdl ${o.cls||""}" role="dialog" aria-modal="true">${o.art?`<div class="mart">${o.art}</div>`:""}<h3>${o.title}</h3>${o.body?`<p>${o.body}</p>`:""}${o.extra||""}<div class="mbtns">${(o.btns||[["ok","Nice!","pri"]]).map(([id,l,c])=>`<button class="${c||""}" data-mb="${id}">${l}</button>`).join("")}</div></div>`;
 modal.hidden=false;if(o.sound)beep(true,true);const f=modal.querySelector("button");if(f)f.focus()}
modal.addEventListener("click",e=>{const sb=e.target.closest("[data-say]");if(sb){speak(sb.dataset.say,false,sb.dataset.v);return}const b=e.target.closest("[data-mb]");if(!b){if(e.target===modal&&!MACT.lock){modal.hidden=true;setTimeout(showPop,120)}return}const f=MACT[b.dataset.mb];modal.hidden=true;if(f)f();setTimeout(showPop,150)});

/* ---------- Gems, boosts, chests ---------- */
function giveBoost(min){S.boostUntil=Math.max(Date.now(),S.boostUntil)+min*6e4}
function rollReward(){const r=Math.random();if(r<.22&&S.freezes<2){S.freezes++;return{art:FREEZE,txt:"A streak freeze!"}}if(r<.42){giveBoost(15);return{art:BOLT,txt:"15 minutes of double XP!"}}const g=20+Math.floor(Math.random()*7)*5;S.gems+=g;return{art:GEM,txt:`${g} gems!`}}
function openChest(id,why){S.chests[id]=1;inc("chests");const r=rollReward();save();
 pop({art:CHEST(true),cls:"chestpop",title:why||"Treasure chest!",body:`Inside: <b>${r.txt}</b>`,sound:true},true);checkAch();render()}

/* ---------- Streak freeze & repair ---------- */
const between=(a,b)=>Math.round((pd(b)-pd(a))/DAY);
function settle(){if(S.settled===today()||!S.last||S.last===today()||S.last===yday()){S.settled=today();return}
 const missed=[];const d=pd(S.last);d.setDate(d.getDate()+1);while(dstr(d)!==today()&&d<pd(today())){missed.push(dstr(d));d.setDate(d.getDate()+1)}
 if(S.streak>0&&missed.length){if(missed.length<=S.freezes){S.freezes-=missed.length;S.frozen.push(...missed);inc("freezesUsed",missed.length);S.last=missed[missed.length-1];
   pop({art:FREEZE,title:"Streak freeze used!",body:`You missed ${missed.length===1?"a day":missed.length+" days"}, but your ${S.streak}-day streak is safe. ${S.freezes?`You have ${S.freezes} freeze left.`:"Grab another one in the shop."}`})}
  else{S.lost={n:S.streak,at:today()};S.streak=0;S.freezes=0}}
 S.settled=today();save()}
const canRepair=()=>S.lost&&between(S.lost.at,today())<=2&&S.lost.n>1;
const freeRepair=()=>S.freeRepair!==mkey();
function repair(){if(!canRepair())return;const free=freeRepair();if(!free&&S.gems<350){toast("You need 350 gems");return}
 if(free)S.freeRepair=mkey();else{S.gems-=350;inc("spent",350)}
 const n=S.lost.n;if(S.last===today())S.streak=n+1;else{S.streak=n;S.last=yday()}S.best=Math.max(S.best,S.streak);S.lost=null;save();
 pop({art:`<span class="bigflame">${FLAME}</span>`,title:"Streak repaired!",body:`Your ${S.streak}-day streak is back, Queen.`,sound:true},true);checkAch();render()}
function lostPop(){if(!canRepair()||S.lostSeen===today())return;S.lostSeen=today();save();
 pop({art:`<span class="bigflame cold">${FLAME}</span>`,title:`Your ${S.lost.n}-day streak ended`,body:`Even queens miss a day. You can repair it for the next couple of days.`,btns:[["fix",freeRepair()?"Repair for free (1 a month)":`Repair for 350 ${GEM}`,"pri"],["no","Not now",""]],on:{fix:repair}})}

/* ---------- Quests ---------- */
const QPOOL=[{id:"combo",t:n=>`Get ${n} in a row`,n:[10,15,20],ev:"combo",max:1},{id:"lessons",t:n=>`Complete ${n} lessons`,n:[2,3],ev:"lesson"},{id:"perfect",t:n=>`Finish ${n} perfect lesson${n>1?"s":""}`,n:[1,2],ev:"perfect"},{id:"listen",t:n=>`Get ${n} listening answers right`,n:[5,10],ev:"listen"},{id:"review",t:n=>`Match ${n} word pairs`,n:[10,20],ev:"review"},{id:"story",t:()=>"Finish a story",n:[1],ev:"story"},{id:"radio",t:()=>"Listen to a radio episode",n:[1],ev:"radio"}];
const QXP={id:"xp",t:n=>`Earn ${n} XP`,n:[30,50,80],ev:"xp"};
const QDEF=id=>id==="xp"?QXP:QPOOL.find(q=>q.id===id);
function rng(seed){let a=hsh(seed)>>>0||1;a=parseInt(hsh(seed),16);return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const MQ_GOAL=30;
const MBADGE=["Þorri","Bolludagur","Góa","Páskar","Lundi","Miðnætursól","Þjóðhátíð","Menningarnótt","Réttir","Fyrsti vetrardagur","Myrkur","Jólakötturinn"];
const MCOL=["#3b5bdb","#e8590c","#2b8a3e","#f08c00","#212529","#f59f00","#c2255c","#7048e8","#5c940d","#a0522d","#364fc7","#dc1e35"];
function quests(){if(!S.q||S.q.day!==today()){const r=rng(today());const pool=QPOOL.slice().sort(()=>r()-.5).slice(0,2);S.q={day:today(),bonus:false,list:[QXP,...pool].map((q,i)=>({id:q.id,n:q.n[Math.floor(r()*q.n.length)],p:0,done:false,gem:[10,15,20][i]}))};save()}return S.q}
function ev(type,n=1){const q=quests();let changed=false;
 for(const it of q.list){const d=QDEF(it.id);if(!d||d.ev!==type||it.done)continue;it.p=d.max?Math.max(it.p,n):it.p+n;changed=true;
  if(it.p>=it.n){it.done=true;it.p=it.n;S.gems+=it.gem;inc("quests");const mk=mkey();S.mq[mk]=(S.mq[mk]||0)+1;
   pop({art:GEM,title:"Daily quest complete!",body:`${esc(d.t(it.n))}: <b>+${it.gem} gems</b>`,sound:true});
   if(S.mq[mk]===MQ_GOAL&&!S.mbadges.some(b=>b.m===mk)){const mi=new Date().getMonth();S.mbadges.push({m:mk,name:MBADGE[mi],i:mi});S.gems+=100;
    pop({art:BADGE(MCOL[mi],"scroll",0),title:`Monthly badge: ${MBADGE[mi]}!`,body:`${MQ_GOAL} daily quests this month. <b>+100 gems</b>. It's on your profile now.`,sound:true})}}}
 if(changed&&!q.bonus&&q.list.every(i=>i.done)){q.bonus=true;const r=rollReward();pop({art:CHEST(true),cls:"chestpop",title:"All daily quests done!",body:`Bonus chest: <b>${r.txt}</b>`,sound:true})}
 if(changed)save()}

/* ---------- Achievements ---------- */
const pl=(n,w)=>`${n} ${w}${n===1?"":"s"}`;
const ACH=[
 {id:"fire",name:"Wildfire",ic:"flame",c:"#ff7a1a",d:n=>`Reach a ${n}-day streak`,lv:[3,7,14,30,100],v:()=>Math.max(S.best||0,curStreak())},
 {id:"sage",name:"Sage",ic:"bolt",c:"#f5b400",d:n=>`Earn ${n} XP`,lv:[250,1000,3000,10000],v:()=>S.xp},
 {id:"scholar",name:"Scholar",ic:"book",c:"#02529c",d:n=>`Learn ${pl(n,"word")}`,lv:[100,200,300],v:()=>WORDS.filter(seen).length},
 {id:"climb",name:"Climber",ic:"climb",c:"#0b7a75",d:n=>`Reach a score of ${n} (${levelOf(n).lvl})`,lv:[30,60,100,130],v:()=>score()},
 {id:"sharp",name:"Sharpshooter",ic:"target",c:"#dc1e35",d:n=>`Finish ${pl(n,"perfect lesson")}`,lv:[1,10,25,50],v:()=>sv("perfect")},
 {id:"combo",name:"Combo Queen",ic:"combo",c:"#1c9be6",d:n=>`Get ${n} in a row`,lv:[10,25,50,100],v:()=>S.comboBest||0},
 {id:"legend",name:"Legendary",ic:"crown",c:"#d9a200",d:n=>`Pass ${pl(n,"Legendary lesson")}`,lv:[1,5,15],v:()=>sv("legend")},
 {id:"units",name:"Conqueror",ic:"trophy",c:"#7048e8",d:n=>`Pass ${pl(n,"unit review")}`,lv:[10,25,UNITS.length],v:()=>UNITS.filter(u=>S.done[u.uid+"r"]).length},
 {id:"books",name:"Bookworm",ic:"book",c:"#2b8a3e",d:n=>`Finish ${n} stor${n===1?"y":"ies"}`,lv:[1,4,STORIES.length],v:()=>Object.keys(S.storyDone).length},
 {id:"radio",name:"Radio star",ic:"radio",c:"#c2255c",d:n=>`Listen to ${pl(n,"radio episode")}`,lv:[1,RADIO.length],v:()=>Object.keys(S.radioDone).length},
 {id:"quests",name:"Quest Queen",ic:"scroll",c:"#e8590c",d:n=>`Complete ${pl(n,"daily quest")}`,lv:[10,50,150],v:()=>sv("quests")},
 {id:"chests",name:"Treasure hunter",ic:"chest",c:"#a0522d",d:n=>`Open ${pl(n,"treasure chest")}`,lv:[1,10,25],v:()=>sv("chests")},
 {id:"spend",name:"Big spender",ic:"gem",c:"#ff4b6e",d:n=>`Spend ${n} gems`,lv:[200,1000,3000],v:()=>sv("spent")},
 {id:"owl",name:"Night owl",ic:"moon",c:"#364fc7",d:()=>"Finish a lesson after 10pm",lv:[1],v:()=>sv("night")},
 {id:"bird",name:"Early bird",ic:"sun",c:"#f08c00",d:()=>"Finish a lesson before 8am",lv:[1],v:()=>sv("early")}];
function checkAch(silent){for(const a of ACH){const v=a.v(),lvl=a.lv.filter(x=>v>=x).length,had=S.ach[a.id]||0;if(lvl>had){S.ach[a.id]=lvl;const g=25*(lvl-had);S.gems+=g;
 if(!silent)pop({art:BADGE(a.c,a.ic,a.lv.length>1?lvl:0),title:`Achievement unlocked: ${a.name}`,body:`${esc(a.d(a.lv[lvl-1]))}. <b>+${g} gems</b>`,sound:true})}}save()}

/* ---------- Score ---------- */
const secFrac=s=>{const n=secNodes(s);return n.filter(l=>S.done[l.id]).length/n.length};
function score(){return Math.floor(SECS.reduce((t,s)=>t+secFrac(s)*s.w,0)+1e-9)}
const levelOf=n=>SECS.filter(s=>n>=s.lo).pop();

/* ---------- Header ---------- */
function hud(){hStreak.textContent=curStreak();hXp.textContent=S.xp;hGems.textContent=S.gems;
 const b=document.getElementById("hBoost");if(boostOn()){b.hidden=false;b.textContent="2× "+Math.ceil((S.boostUntil-Date.now())/6e4)+"m"}else b.hidden=true;
 streakBtn.classList.toggle("hasfrz",S.freezes>0);}
let tt;function toast(m){const t=document.getElementById("toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),1800)}
const app=document.getElementById("app");

/* ---------- Learn path ---------- */
let viewSec=null,lastCs=-1,popNode=null;
const UCOL=[["#1a73d9","#1259a8"],["#e5323f","#b8202c"],["#14a38b","#0e7a68"],["#8a5cf5","#6a3fd1"],["#f29b11","#c47a06"],["#ce46a6","#a12f83"]];
/* Some units have their own character, saying their catchphrase */
const UNITCAST={"At the pool":["gunna","Take a shower!"],"Hidden people":["alfrun","Don't move my rock."],"Royal business":["krummi","Croak! Is that gold?"],"Christmas":["kottur","Meow. I'm hungry."]};
const PATHCAST=["queen","jess","lundi","sigga","bjossi","kottur","gunna","alfrun","krummi"],OFF=[0,-48,-72,-48,0,48,72,48];
const SILLY=DECKS["Silly sentences"].concat(DECKS["Silly sentences 2"],DECKS["Royal business"].slice(4));
const curSec=()=>{const n=LESSONS.find(l=>!S.done[l.id]);return n?UNITS[n.ui].sec:SECS.length-1};
function nodePop(l,u,ui,x){const regs=u.lessons.filter(z=>!z.review),k=regs.indexOf(l)+1,d=S.done[l.id],lg=S.legend[l.id];
 const t=l.review?"Unit review":esc(u.name),sub=l.review?`Practise every word in ${esc(u.name)}`:`Lesson ${k} of ${regs.length}`;
 if(!unlocked(l))return`<div class="npop lk" style="--x:${x}px"><b>${t}</b><p>Finish everything above to unlock this.</p>${l===u.lessons[0]?`<button data-j="${ui}">Jump here? +20 XP</button>`:""}</div>`;
 if(!d)return`<div class="npop" style="--x:${x}px"><b>${t}</b><p>${sub}</p><button data-go="${l.id}">Start +${l.review?20:10} XP</button></div>`;
 return`<div class="npop" style="--x:${x}px"><b>${t}</b><p>${lg?"Legendary! Practise it any time.":l.review?"Done! Review it again any time.":sub+" · done"}</p><button data-go="${l.id}">Practise +${l.review?20:10} XP</button>${!lg&&!l.review?`<button class="lgb" data-lg="${l.id}">Legendary +40 XP</button>`:""}</div>`}
function learn(){
 const nxt=LESSONS.find(l=>!S.done[l.id]),cs=curSec();if(cs!==lastCs){viewSec=cs;lastCs=cs}
 const si=viewSec,sec=SECS[si];
 const unitHTML=(ui,k)=>{const u=UNITS[ui],[c1,c2]=UCOL[ui%UCOL.length],gold=u.lessons.filter(l=>!l.review).every(l=>S.legend[l.id]),dir=k%2?-1:1;let i=0;const out=[];
  u.lessons.forEach((l,li)=>{
   if(li===u.chestAt){const cid=u.cid,ok=!!S.done[u.lessons[li-1].id],op=S.chests[cid];out.push(`<div class="stop" style="--x:${OFF[i++%8]*dir}px"><button class="chestn${op?" open":""}" data-c="${cid}"${!ok||op?" disabled":""} aria-label="Treasure chest${op?", opened":ok?"":", locked"}">${CHEST(op)}</button></div>`)}
   const x=OFF[i++%8]*dir,d=S.done[l.id],cur=l===nxt,lk=!unlocked(l),lg=S.legend[l.id];
   out.push(`<div class="stop" style="--x:${x}px">${cur?`<span class="go-tag">Start</span>`:lk&&li===0?`<button class="jump" data-j="${ui}">Jump here?</button>`:""}<button class="node${cur?" cur":""}${lg?" gold":""}${lk?" lk":""}${l.review?" rev":""}" data-l="${l.id}" aria-expanded="${popNode===l.id}" aria-label="${esc(u.name)}, ${l.review?"unit review":"lesson "+(li+1)}${lg?", legendary":d?", done":lk?", locked":""}">${lg?CROWNI:l.review?TROPHY:d?CHECK:lk?LOCK:PLAY}</button></div>`);
   if(popNode===l.id)out.push(nodePop(l,u,ui,x))});
  const uc=UNITCAST[u.name],q=uc?[CAST[uc[0]].line,uc[1]]:SILLY[(ui*7)%SILLY.length],pc=uc?uc[0]:PATHCAST[ui%PATHCAST.length];
  return`<section class="unit" data-ui="${ui}" data-lab="Section ${si+1}, Unit ${k+1}${gold?" · Legendary":""}" style="--uc:${gold?"#f7b500":c1};--ud:${gold?"#cc8e00":c2}">${k?`<div class="udiv"><span>${esc(u.name)}</span></div>`:""}<div class="path">${out.join("")}${u.lessons.some(l=>l.id===popNode)?"":`<div class="pchar ${dir>0?"r":"l"}"><div class="pbub">${tapText(q[0])}<small>${esc(q[1])}</small></div>${CHAR[pc]()}</div>`}</div></section>`};
 const nx=SECS[si+1],nxLk=nx&&!unlocked(UNITS[nx.units[0]].lessons[0]);
 app.innerHTML=`<div class="uh" id="ubar">${WINTER()?`<svg class="cap" viewBox="0 0 400 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 18C0 6 6 0 18 0h364c12 0 18 6 18 18 0 6-6 10-12 8-10-3-16 4-24 2-12-3-14-12-30-10-18 2-22 10-40 8-20-2-26-6-48-5-22 1-30 9-52 8-26-1-36-8-60-7-22 1-30 7-52 6-18-1-22-9-40-8-12 1-14 9-26 8C6 27 0 24 0 18z" fill="#dff4ff"/></svg>`:""}<div><a class="uback" href="#sections">‹ <span id="ublab"></span></a><h2 id="ubname"></h2></div><button class="guide" id="ubg" data-guide="${sec.units[0]}">${BOOK}<span>Guidebook</span></button></div>`+sec.units.map(unitHTML).join("")+(nx?`<section class="nextsec"><small>Up next · Section ${si+2} · ${esc(nx.lvl)}</small><h2>${esc(nx.n)}</h2><p>${esc(nx.can)}</p>${nxLk?`<button class="pri sj" data-j="${nx.units[0]}">Jump to section ${si+2}</button>`:`<button class="pri" data-vs="${si+1}">Go to section ${si+2}</button>`}<a class="chip" href="#sections">See all sections</a></section>`:`<p class="note">You've reached the top of the course. Konungleg frammistaða!</p>`);
 ubarK=null;ubarSync();requestAnimationFrame(ubarSync);
}
/* One sticky banner for the whole section: it shows whichever unit is under it and swaps the moment the next unit's divider scrolls up to it. */
let ubarK=null;
function ubarSync(){const bar=document.getElementById("ubar");if(!bar)return;const secs=[...app.querySelectorAll("section.unit")];if(!secs.length)return;
 const edge=bar.getBoundingClientRect().bottom;let cur=secs[0];for(const el of secs){if(el.getBoundingClientRect().top<=edge)cur=el;else break}
 const k=cur.dataset.ui+"|"+cur.dataset.lab;if(k===ubarK&&bar.dataset.ui===cur.dataset.ui)return;ubarK=k;
 const u=UNITS[+cur.dataset.ui];bar.dataset.ui=cur.dataset.ui;bar.style.setProperty("--uc",cur.style.getPropertyValue("--uc"));bar.style.setProperty("--ud",cur.style.getPropertyValue("--ud"));
 document.getElementById("ublab").textContent=cur.dataset.lab;document.getElementById("ubname").textContent=u.name;const g=document.getElementById("ubg");g.dataset.guide=cur.dataset.ui;g.setAttribute("aria-label","Guidebook for "+u.name)}
addEventListener("scroll",ubarSync,{passive:true});addEventListener("resize",ubarSync);
/* ---------- Leagues: a weekly board of 20 (Jess and made-up players). Top 7 move up, bottom 5 move down. ---------- */
const LEAGUES=[["Mosi","Moss","#58b947","#3d8f2f"],["Hraun","Lava","#e0663a","#b0461f"],["Hver","Hot Spring","#25b5c9","#16879a"],["Jökull","Glacier","#6fb8ee","#3d8cc8"],["Eldfjall","Volcano","#d6303e","#a11a26"],["Norðurljós","Northern Lights","#2fcf95","#1c9a6c"],["Gull","Gold","#f2b200","#c28a00"],["Kóróna","Crown","#b26cf0","#8343c4"]];
const UP=7,DOWN=5,BOARD=20;
function wkey(d){d=d?new Date(d):new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return dstr(d)}
const wkEnd=k=>{const d=pd(k);d.setDate(d.getDate()+7);return d};
const NAMES=["Guðrún","Siggi","Anna K.","Kári","Helga","Óli","Birna","Einar","Hildur","Ragnar","Sólveig","Tómas","Inga","Bjarki","Þóra","Magnús","Elín","Hrafn","Katla","Arnar","Freyja","Stefán","Lilja","Davíð","Emma","Lukas","Sofia","Mateo","Yuki","Priya","Chloé","Noah","Olivia","Liam","Mia","Aisha","Jonas","Marta","Leo","Ida","Ben","Hannah","Sam","Nora","Felix","Zoe","lundi_lover","VikingaVala","kaffi4ever","hraun.hopper","Snjókarl","skyrfan","glacier.gal","pylsa_pro","Reykjavíkurmær","norðurljós22","sauðkind","Lopi","ice_ice_baby","fjallageit"];
const CAMEO=[["sigga","Sigga"],["bjossi","Bjössi"],["krummi","Krummi"],["gunna","Gunna"],["alfrun","Álfrún"]];
const ACOL=["#1a73d9","#e5323f","#14a38b","#8a5cf5","#f29b11","#ce46a6","#58b947","#25b5c9"];
function lgBoard(k,lg){const r=rng("lg|"+k+"|"+lg),base=[110,170,240,330,430,540,680,840][lg],names=shuffleR(NAMES,r),out=[];
 const cam=CAMEO[Math.floor(r()*CAMEO.length)];
 for(let i=0;i<BOARD-2;i++){const f=r()<.12?0:Math.pow(r(),1.6)*2.4+.1;const days=[];for(let d=0;d<7;d++)days.push(r()<.25?0:r());const sum=days.reduce((a,b)=>a+b,0)||1;
  out.push({n:i===0?cam[1]:names[i],cast:i===0?cam[0]:null,c:ACOL[Math.floor(r()*ACOL.length)],t:Math.round(base*f/5)*5,days:days.map(x=>x/sum)})}
 return out}
function shuffleR(a,r){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function botXp(b,k,at){const st=pd(k).getTime(),f=Math.max(0,Math.min(7,(at-st)/DAY));let x=0;for(let d=0;d<7;d++)x+=b.days[d]*Math.max(0,Math.min(1,f-d));return Math.round(b.t*x)}
function standings(k,lg,at){const me=(S.xpw||{})[k]||0;
 const rows=lgBoard(k,lg).map(b=>({n:b.n,c:b.c,cast:b.cast,xp:botXp(b,k,at)}));
 const rq=rng("q|"+k);rows.push({n:"Queen",cast:"queen",xp:me?Math.max(0,Math.round(me*(.82+rq()*.12)/5)*5):0});
 rows.push({n:"Jessica",me:true,cast:"jess",xp:me});
 rows.sort((a,b)=>b.xp-a.xp||(a.me?-1:b.me?1:0));return rows}
function lgSettle(){const cur=wkey();if(S.lgw===cur)return;const prev=S.lgw;S.lg=S.lg||0;S.lgw=cur;
 if(!prev||!(S.xpw||{})[prev]){save();return}
 const rows=standings(prev,S.lg,wkEnd(prev).getTime()-1),rank=rows.findIndex(x=>x.me)+1,old=S.lg;S.lgPrev=old;
 if(rank<=UP&&S.lg<LEAGUES.length-1)S.lg++;else if(rank>BOARD-DOWN&&S.lg>0)S.lg--;
 const prize=[100,60,40][rank-1]||0;S.gems+=prize;S.lgBest=Math.max(S.lgBest||0,S.lg);
 for(const k in S.xpw)if(pd(k)<pd(prev))delete S.xpw[k];save();
 const L2=LEAGUES[S.lg],up=S.lg>old,down=S.lg<old;
 pop({art:lgBadge(S.lg,96),title:up?`Promoted to the ${L2[1]} League!`:down?`Back to the ${L2[1]} League`:`You stayed in the ${L2[1]} League`,
  body:`You finished <b>#${rank}</b> last week with ${rows[rank-1].xp} XP.${prize?` That's a podium finish: <b>+${prize} gems</b>!`:""}${down?" A fresh week starts now. Þetta reddast!":up?" Konungleg frammistaða!":""}`,btns:[["ok","Continue","pri"]]});
 pop({art:`<span class="bigic">📅</span>`,title:"Your week in Icelandic",body:wkLabel(prev),extra:recapHTML(prev),btns:[["share","Send to Queen","pri"],["ok","Close"]],on:{share:()=>shareRecap(prev)}});if(up)loveCheck();askBackup()}
function lgBadge(i,sz){const[,,c,d]=LEAGUES[i],lk=i>(S.lg||0)&&i>(S.lgBest||0);
 return`<svg class="lgb${lk?" lk":""}" width="${sz}" height="${sz}" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3 42 9v14c0 11-8 18-18 22C14 41 6 34 6 23V9z" fill="${lk?"#4a5560":d}"/><path d="M24 7 38 12v11c0 9-6 15-14 18-8-3-14-9-14-18V12z" fill="${lk?"#5d6a75":c}"/><path d="M24 7 38 12v5C30 15 18 15 10 17v-5z" fill="#fff" opacity=".25"/>${lk?`<path d="M19 22h10v8H19zM21 22v-3a3 3 0 0 1 6 0v3" fill="none" stroke="#2c343c" stroke-width="2.4"/>`:`<path d="m24 15 2.6 5.4 5.9.8-4.3 4.1 1 5.9L24 28.4l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="#fff" opacity=".9"/>`}</svg>`}
function leftTxt(){const ms=wkEnd(wkey())-Date.now(),h=Math.ceil(ms/36e5);return h>=48?Math.floor(h/24)+" days":h>=24?"1 day "+(h-24)+" h":h+" hours"}
function leagues(){lgSettle();const lg=S.lg||0,k=wkey(),rows=standings(k,lg,Date.now()),[is,en,c]=LEAGUES[lg],me=rows.findIndex(x=>x.me)+1,top=lg===LEAGUES.length-1;
 const av=r=>r.cast?`<span class="lav cast">${CHAR[r.cast]()}</span>`:`<span class="lav" style="background:${r.c}">${esc(r.n.replace(/[^\p{L}]/gu,"")[0]||"?").toUpperCase()}</span>`;
 const list=rows.map((r,i)=>{const n=i+1,zone=n<=UP&&!top?"up":n>BOARD-DOWN&&lg>0?"down":"";
  return`${n===UP+1&&!top?`<div class="lzone up">${UPI} Promotion zone</div>`:""}${n===BOARD-DOWN+1&&lg>0?`<div class="lzone down">${DNI} Demotion zone</div>`:""}<div class="lrow${r.me?" me":""} ${zone}"><b class="lrk${n<=3?" p"+n:""}">${n<=3?MEDAL(n):n}</b>${av(r)}<span class="lnm">${esc(r.n)}${r.me?" <small>(you)</small>":""}</span><span class="lxp">${r.xp} XP</span></div>`}).join("");
 app.innerHTML=`<div class="lgv"><div class="lgrow">${LEAGUES.map((_,i)=>`<span class="${i===lg?"on":""}">${lgBadge(i,i===lg?58:34)}</span>`).join("")}</div>
 <h1>${esc(en)} League</h1><p class="lgsub">${esc(is)}-deild · ${top?"Finish in the top 3 for gems":`Top ${UP} move up to ${esc(LEAGUES[lg+1][1])}`}</p><p class="lgleft">${CLOCKI} ${leftTxt()} left · you're <b>#${me}</b></p>
 ${(S.xpw||{})[k]?"":`<p class="lgnote">Finish a lesson to start climbing this week's board.</p>`}
 <div class="lboard">${list}</div><p class="note">A new league week starts every Monday. Top 3 win 100, 60 and 40 gems.</p></div>`}
const UPI=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 4 4 13h5v7h6v-7h5z" fill="currentColor"/></svg>`,DNI=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 20 4 11h5V4h6v7h5z" fill="currentColor"/></svg>`,CLOCKI=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const MEDAL=n=>`<svg viewBox="0 0 24 24" width="30" height="30" aria-label="#${n}"><path d="M7 2h4l2 6H9zM13 2h4l-2 6h-4z" fill="${["#1a73d9","#e5323f","#14a38b"][n-1]}"/><circle cx="12" cy="15" r="7" fill="${["#f7b500","#b8c4cf","#cd7f32"][n-1]}"/><text x="12" y="19" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">${n}</text></svg>`;
/* ---------- Love letters from Queen: each one unlocks at a milestone ---------- */
const meet=w=>{const c=S.cards[w.id]=st(w);if(!c.seen){c.seen=1;c.met=today()}};
const unitDone=u=>u.lessons.every(l=>S.done[l.id]);
const LOVEC={first:()=>sv("lessons")>=1,streak3:()=>curStreak()>=3,streak7:()=>curStreak()>=7,streak30:()=>curStreak()>=30,streak100:()=>curStreak()>=100,
 story:()=>sv("stories")>=1,unit:()=>UNITS.some(unitDone),legend:()=>Object.keys(S.legend).length>0,league:()=>(S.lgBest||0)>=1,
 words100:()=>WORDS.filter(seen).length>=100,xp1000:()=>S.xp>=1000,sec1:()=>SECS[0].units.every(ui=>unitDone(UNITS[ui])),
 a1:()=>SECS.filter(x=>/A1/.test(x.lvl)).every(x=>x.units.every(ui=>unitDone(UNITS[ui]))),xmas:()=>{const d=new Date();return d.getMonth()===11&&d.getDate()>=24&&d.getDate()<=26}};
const ENV=open=>`<svg class="env${open?" open":""}" viewBox="0 0 120 90" aria-hidden="true"><rect x="8" y="18" width="104" height="66" rx="8" fill="#ffe3ec" stroke="#f08fb8" stroke-width="3"/>${open?`<rect x="24" y="4" width="72" height="50" rx="4" fill="#fffaf2" stroke="#ecd9c6" stroke-width="2"/><path d="M34 18h52M34 27h40M34 36h46" stroke="#d9c5b0" stroke-width="2.5" stroke-linecap="round"/><path d="M8 26l52 30 52-30v52a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z" fill="#ffd0df" stroke="#f08fb8" stroke-width="3" stroke-linejoin="round"/>`:`<path d="M10 22l50 36 50-36" fill="#ffd0df" stroke="#f08fb8" stroke-width="3" stroke-linejoin="round"/>`}<path d="M10 80l38-28M110 80L72 52" stroke="#f3a6c4" stroke-width="3"/><path d="M60 ${open?76:66}c-7-5-11-8-11-12a5 5 0 0 1 11-2 5 5 0 0 1 11 2c0 4-4 7-11 12z" fill="#e5326b"/></svg>`;
const letterHTML=x=>`<div class="letter"><p class="lt-to">Elsku Jess,</p>${x.is?`<p class="lt-is">${esc(x.is)} ${sayBtn(x.is,false,"queen")}</p><p class="lt-en">${esc(x.en)}</p>`:""}<p>${esc(x.body)}</p><p class="lt-from">Þinn, Queen 👑</p></div>`;
function openLove(id,fresh){const x=LOVE.find(l=>l.id===id);if(!x)return;pop({cls:"lovepop",art:ENV(true),title:(fresh?"A letter from Queen! ":"")+esc(x.title),extra:letterHTML(x),btns:[["ok","Takk, Queen ❤","pri"]],sound:fresh},fresh);if(fresh)setTimeout(()=>{if(!modal.hidden)confetti()},400)}
function loveCheck(){S.love=S.love||{};let n=0;for(const x of LOVE){if(S.love[x.id]||!LOVEC[x.id]||!LOVEC[x.id]())continue;S.love[x.id]=today();n++;if(n<=2)openLove(x.id,true)}if(n)save();if(n>2)setTimeout(()=>toast(`${n-2} more letter${n>3?"s":""} from Queen in your profile`),600)}
/* ---------- Daily reminder: a repeating calendar event with an alarm (no server needed) ---------- */
const REMT=["0730","0800","0900","1200","1700","1900","2000","2100","2200"],remLab=t=>t.slice(0,2)+":"+t.slice(2);
const remindHTML=()=>`<div class="remt">${REMT.map(t=>`<a class="chip${S.remind===t?" on":""}" href="rem/${t}.ics" data-rem="${t}">${remLab(t)}</a>`).join("")}</div><p class="xs">Opens your calendar: tap <b>Add</b> and you'll get a daily alarm. To change it later, delete the old event in Calendar.</p>`;
/* ---------- Celebrations ---------- */
function confetti(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const c=document.createElement("canvas");c.className="confetti";document.body.appendChild(c);const x=c.getContext("2d"),W=c.width=innerWidth*2,H=c.height=innerHeight*2,cols=["#e5323f","#f7b500","#1a73d9","#58cc02","#ce46a6","#25b5c9","#ffffff"];
 const ps=Array.from({length:140},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*28,vy:-Math.random()*34-10,s:8+Math.random()*12,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[Math.floor(Math.random()*cols.length)]}));let t=0;
 (function f(){t++;x.clearRect(0,0,W,H);for(const p of ps){p.vy+=1.1;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=Math.max(0,1-t/150);x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()}if(t<150)requestAnimationFrame(f);else c.remove()})()}
function fanfare(){if(S.mute)return;try{ac=ac||new AudioContext();const t=ac.currentTime;[[523,0],[659,.12],[784,.24],[1047,.36],[784,.56],[1047,.68],[1319,.8]].forEach(([f,d])=>{const o=ac.createOscillator(),g=ac.createGain(),s=t+d;o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.2,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+(d>.7?.6:.2));o.connect(g).connect(ac.destination);o.start(s);o.stop(s+.65)})}catch(e){}}
/* ---------- Weekly recap ---------- */
const wst=(k,f)=>{S.wst=S.wst||{};const w=wkey(),o=S.wst[w]=S.wst[w]||{lessons:0,stories:0,combo:0};f(o)};
const lgOf=k=>k===wkey()?(S.lg||0):(S.lgPrev??S.lg??0);
function weekStats(k){const a=pd(k),e=wkEnd(k),inWk=d=>{const x=pd(d);return x>=a&&x<e},o=(S.wst||{})[k]||{lessons:0,stories:0,combo:0},words=Object.values(S.cards).filter(c=>c.met&&inWk(c.met)).length,days=S.days.filter(inWk).length;
 const rows=standings(k,lgOf(k),k===wkey()?Date.now():wkEnd(k).getTime()-1),rank=rows.findIndex(r=>r.me)+1;return{...o,words,days,xp:(S.xpw||{})[k]||0,rank}}
const wkLabel=k=>{const a=pd(k),b=new Date(a);b.setDate(b.getDate()+6);const f=d=>d.toLocaleDateString("en",{month:"short",day:"numeric"});return f(a)+" – "+f(b)};
function recapText(k){const w=weekStats(k);return`Íslenska week 👑 ${wkLabel(k)}\n🔥 ${w.days} day${w.days===1?"":"s"} practised\n📚 ${w.words} new words\n✅ ${w.lessons} lesson${w.lessons===1?"":"s"}${w.stories?`, ${w.stories} stor${w.stories===1?"y":"ies"}`:""}\n⚡ ${w.xp} XP${w.combo>=5?` · best combo ${w.combo}`:""}\n🏆 #${w.rank} in the ${LEAGUES[lgOf(k)][1]} League\n— Jess`}
const recapHTML=k=>{const w=weekStats(k);return`<div class="recap"><div><b>${w.days}</b><small>days</small></div><div><b>${w.words}</b><small>new words</small></div><div><b>${w.lessons}</b><small>lessons</small></div><div><b>${w.xp}</b><small>XP</small></div><div><b>#${w.rank}</b><small>league</small></div><div><b>${w.combo}</b><small>best combo</small></div></div>`};
async function shareRecap(k){const text=recapText(k);try{if(navigator.share){await navigator.share({text});return}}catch(e){if(e&&e.name==="AbortError")return}try{await navigator.clipboard.writeText(text);toast("Copied! Paste it to Queen")}catch(e){toast("Couldn't share right now")}}
/* ---------- Speaking: record yourself, then compare with the native clip ---------- */
const SPEAKOK=()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder)&&!(S.noSpeakUntil>Date.now());
const MICI=`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="2" width="7" height="12" rx="3.5" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8.5 22h7" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;
let REC=null,MINE=null;
async function recToggle(){if(REC&&REC.state==="recording"){REC.stop();return}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const ch=[],r=REC=new MediaRecorder(st);r.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
  r.onstop=()=>{st.getTracks().forEach(t=>t.stop());clearTimeout(r._t);if(!L||L.steps[L.i].t!=="speak")return;if(L.rec)URL.revokeObjectURL(L.rec);L.rec=URL.createObjectURL(new Blob(ch,{type:r.mimeType||"audio/mp4"}));L.recing=false;render();playMine()};
  r.start();L.recing=true;r._t=setTimeout(()=>{if(r.state==="recording")r.stop()},7000);render()}
 catch(e){toast("The microphone isn't available. Tap “Can’t speak now” to skip.");L.recing=false;render()}}
function playMine(){if(!L||!L.rec)return;try{MINE=MINE||new Audio();MINE.src=L.rec;MINE.play().catch(()=>{})}catch(e){}}
function noSpeak(){if(REC&&REC.state==="recording")REC.stop();S.noSpeakUntil=Date.now()+36e5;save();for(let k=L.i;k<L.steps.length;k++){const s=L.steps[k];if(s.t==="speak")s.t=multi(s.w)?"build":(L.l&&easyU(L.l.ui)?"mcEn":"type")}prep();toast("No speaking for the next hour");render()}
/* ---------- Resume: the lesson in progress is kept, so closing the app (or swiping back) doesn't lose it ---------- */
const LKEY="isl-lesson",wKey=w=>w.deck+"|"+w.is;
const clearL=()=>{try{localStorage.removeItem(LKEY)}catch(e){}};
function saveL(){if(!L)return;if(L.fin||L.fail)return clearL();
 try{localStorage.setItem(LKEY,JSON.stringify({at:Date.now(),day:today(),id:L.l.id,jump:L.jump,mode:L.mode,test:L.test,hints:L.hints,i:L.i,good:L.good,mistakes:L.mistakes,maxCombo:L.maxCombo,total:L.total,sc0:L.sc0,fresh:L.fresh,checked:L.checked,el:Date.now()-L.t0,
  graded:[...L.graded].filter(Boolean).map(wKey),steps:L.steps.map(s=>({t:s.t,nw:s.nw,ch:s.ch,w:s.w&&wKey(s.w),ws:s.ws&&s.ws.map(wKey)}))}))}catch(e){}}
function readL(){try{const d=JSON.parse(localStorage.getItem(LKEY)||"null");if(!d||Date.now()-d.at>DAY||(!d.i&&!d.checked))return null;
  const by=new Map(WORDS.map(w=>[wKey(w),w])),g=k=>{const w=by.get(k);if(!w)throw 0;return w};
  const l=d.mode==="jump"?{ui:d.jump}:LESSONS.find(x=>x.id===d.id);if(!l||!UNITS[l.ui])return null;
  return{...d,l,graded:new Set(d.graded.map(g)),steps:d.steps.map(s=>{const o={t:s.t,ch:s.ch};if(s.nw)o.nw=1;if(s.w)o.w=g(s.w);if(s.ws)o.ws=s.ws.map(g);return o})}}catch(e){return null}}
function resumeL(){const d=readL();if(!d)return clearL();
 L={l:d.l,jump:d.jump,mode:d.mode,test:d.test,hints:d.hints,i:d.i,good:d.good,mistakes:d.mistakes,maxCombo:d.maxCombo,total:d.total,sc0:d.sc0,fresh:d.day===today()?d.fresh:S.last!==today(),graded:d.graded,steps:d.steps,t0:Date.now()-d.el};
 window.scrollTo(0,0);if(d.checked)next();else{prep();render()}}
function offerL(){const d=readL();if(!d)return clearL();const u=UNITS[d.l.ui],what=d.mode==="jump"?`Jump test to ${esc(u.name)}`:`${esc(u.name)}, ${d.l.review?"unit review":"lesson "+(d.l.li+1)}`;
 pop({art:CHAR.queen(),title:"Pick up where you left off?",body:`${what}. You're ${Math.min(99,Math.round((d.test?d.i:d.good)/d.total*100))}% of the way through.`,btns:[["go","Continue","pri"],["no","No thanks",""]],on:{go:resumeL,no:clearL}},true)}
/* Open the path at the lesson she's on, not at the top */
try{history.scrollRestoration="manual"}catch(e){}
function goCur(smooth){const n=view()==="learn"&&!L&&!SP?app.querySelector(".node.cur"):null;window.scrollTo({top:n?Math.max(0,n.getBoundingClientRect().top+scrollY-innerHeight*.42):0,behavior:smooth?"smooth":"auto"})}
/* ---------- Backup: her progress as a small file she can save or send to Queen, and restore on any phone ---------- */
const bkName=()=>{const d=new Date(),z=n=>String(n).padStart(2,"0");return`islenska-backup-${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}.txt`};
const bkDone=()=>{S.bk=today();save();if(!L&&!SP&&view()==="profile")render()};
async function backup(){const f=new File([JSON.stringify({app:"islenska",v:1,at:Date.now(),S})],bkName(),{type:"text/plain"});
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});bkDone();toast("Backup made");return}}catch(e){if(e&&e.name==="AbortError")return}
 try{const a=document.createElement("a"),u=URL.createObjectURL(f);a.href=u;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);bkDone();toast("Backup saved to your downloads")}catch(e){toast("Couldn't make a backup right now")}}
const BKT={love:{},xpw:{},wst:{},lg:0,lgw:"",lgBest:0,lgPrev:0};
const isObj=x=>!!x&&typeof x==="object"&&!Array.isArray(x);
/* Only accept a file this app made; skip any field that isn't the kind of value the app expects */
function parseBackup(t){try{const d=JSON.parse(t);if(!isObj(d)||d.app!=="islenska"||!isObj(d.S)||!isObj(d.S.cards)||!isObj(d.S.done)||!Number.isFinite(d.S.xp))return null;
  const n={};for(const k in d.S){const v=d.S[k],b=k in BLANK?BLANK[k]:BKT[k];if(b!==undefined&&b!==null&&v!==null&&(Array.isArray(b)!==Array.isArray(v)||typeof b!==typeof v))continue;if(b!==undefined&&b!==null&&v===null)continue;n[k]=v}return{at:d.at,S:Object.assign({},JSON.parse(JSON.stringify(BLANK)),n)}}catch(e){return null}}
const bkSum=s=>`${Object.keys(s.done).length} lessons · ${s.xp} XP · best streak ${Math.max(s.best||0,s.streak||0)}`;
async function restoreFile(file){let b=null;try{b=file.size<5e6?parseBackup(await file.text()):null}catch(e){}
 if(!b)return pop({title:"That's not a backup file",body:"Pick the file called <b>islenska-backup</b> followed by a date.",btns:[["ok","OK","pri"]]},true);
 const when=Number.isFinite(b.at)?new Date(b.at).toLocaleDateString("en",{month:"long",day:"numeric",year:"numeric"}):"an unknown date";
 pop({title:"Restore this backup?",body:`<b>Backup from ${esc(when)}</b><br>${esc(bkSum(b.S))}<br><br><b>On this phone now</b><br>${esc(bkSum(S))}<br><br>Restoring replaces what's on this phone.`,btns:[["go","Restore","pri"],["no","Cancel",""]],
  on:{go:()=>{S=b.S;S.bk=today();clearL();try{localStorage.setItem("isl-v1",JSON.stringify(S));sessionStorage.setItem("isl-restored","1")}catch(e){return toast("Couldn't restore: this phone's storage is full")}location.reload()}}},true)}
function askBackup(){if(sv("lessons")<5||S.bk&&between(S.bk,today())<28||S.bkAsk&&between(S.bkAsk,today())<28)return;S.bkAsk=today();save();
 pop({art:`<span class="bigic">💾</span>`,title:"Back up your progress?",body:"Your streak, letters and outfits are only saved on this phone. Send Queen a backup file to keep them safe.",btns:[["go","Back up now","pri"],["no","Not now",""]],on:{go:backup}})}
/* Winter snow on the path (December to February). */
const WINTER=()=>[11,0,1].includes(new Date().getMonth());
function snowLayer(){let el=document.getElementById("snow");if(!el){el=document.createElement("div");el.id="snow";el.setAttribute("aria-hidden","true");el.innerHTML=Array.from({length:28},(_,i)=>`<i style="left:${(i*41)%100}%;animation-delay:-${(i*1.7)%14}s;animation-duration:${11+(i*2.3)%9}s;--s:${.5+((i*7)%10)/14};--dx:${((i*13)%40)-20}px">${i%3?"●":"❄"}</i>`).join("");document.body.appendChild(el)}
 const on=WINTER()&&!L&&!SP&&["learn","sections"].includes(view());document.body.classList.toggle("snowy",on)}
function sections(){const sc=score(),lv=levelOf(sc),cs=curSec();
 app.innerHTML=`<div class="sec"><div class="sechead"><a class="chip" href="#learn">‹ Back</a><div class="scorebox"><small>Íslenska Score</small><b>${sc}</b><span>${esc(lv.lvl)}</span></div></div>${SECS.map((s,si)=>{const ud=s.units.filter(ui=>UNITS[ui].lessons.every(l=>S.done[l.id])).length,all=ud===s.units.length,lk=!unlocked(UNITS[s.units[0]].lessons[0]),st=all?"Complete":si===cs?"You are here":lk?"":"In progress";
  const btn=si===cs?`<button class="pri" data-vs="${si}">Continue</button>`:all?`<button data-vs="${si}">Review</button>`:lk?`<button class="pri sj" data-j="${s.units[0]}">Jump to section ${si+1}</button><button data-vs="${si}">See details</button>`:`<button class="pri" data-vs="${si}">Continue</button>`;
  return`<div class="scd${si===cs?" here":""}${all?" done":""}${lk?" lk":""}"><div class="scl"><small>Section ${si+1} · ${esc(s.lvl)} · Score ${s.lo}–${s.hi}${st?" · "+st:""}</small><h2>${esc(s.n)}</h2><p class="sen">${esc(s.en)}</p><div class="qbar"><i style="width:${secFrac(s)*100}%"></i><span>${ud} / ${s.units.length} units</span></div><div class="scb">${btn}</div></div><div class="scr"><div class="pbub">${esc(s.can)}</div>${CHAR[PATHCAST[si%PATHCAST.length]]()}</div></div>`}).join("")}</div>`}
function guide(ui){const u=UNITS[ui];pop({title:esc(u.name),body:`${u.ws.length} words and phrases. Tap the speaker to hear them.`,extra:`<div class="glist">${u.ws.map(w=>`<div class="grow"><button class="say" data-say="${esc(w.is)}" aria-label="Hear it">${SPK}</button><div><b>${esc(w.is)}</b><small>${esc(w.en)}</small></div></div>`).join("")}</div>`,btns:[["ok","Got it","pri"]]},true)}
function side(){const el=document.getElementById("side");if(!el)return;const sc=score(),lv=levelOf(sc),dx=dayXp(),q=quests(),k=(new Date().getDate()*3)%SILLY.length;
 const lgk=wkey(),lgr=standings(lgk,S.lg||0,Date.now()),lgme=lgr.findIndex(x=>x.me)+1;
 el.innerHTML=`<a class="sbox lgside" href="#leagues">${lgBadge(S.lg||0,48)}<div><small>${esc(LEAGUES[S.lg||0][1])} League</small><b>#${lgme}</b><span>${(S.xpw||{})[lgk]||0} XP this week · ${leftTxt()} left</span></div></a><a class="sbox scorec" href="#sections"><small>Íslenska Score</small><div><b>${sc}</b><span>${esc(lv.lvl)}</span></div><i class="sbar"><i style="width:${sc/160*100}%"></i></i></a>
 <div class="sbox"><div class="sbh"><h3>Daily goal</h3><a href="#profile">Edit</a></div><div class="goalrow">${BOLT}<div class="qbar"><i style="width:${Math.min(100,dx/S.goal*100)}%"></i><span>${dx} / ${S.goal} XP</span></div></div></div>
 <div class="sbox"><div class="sbh"><h3>Daily quests</h3><a href="#quests">View all</a></div>${q.list.map(it=>{const d=QDEF(it.id);return`<div class="sq2"><span>${it.done?CHECK:BOLT}</span><div><b>${esc(d.t(it.n))}</b><div class="qbar sm"><i style="width:${it.p/it.n*100}%"></i><span>${it.p} / ${it.n}</span></div></div></div>`}).join("")}</div>
 <div class="sbox quipc">${AV}<div class="pbub">${tapText(SILLY[k][0])}<small>${esc(SILLY[k][1])}</small></div></div>`}
function lessonMenu(l){const u=UNITS[l.ui];
 if(l.review)return pop({art:`<span class="bigic">${TROPHY}</span>`,title:`${esc(u.name)}: unit review`,body:"Practise every word from this unit again.",btns:[["go","Start review (+20 XP)","pri"],["x","Cancel",""]],on:{go:()=>startLesson(l.id,"review")}},true);
 pop({art:`<span class="bigic${S.legend[l.id]?" gold":""}">${S.legend[l.id]?CROWNI:CHECK}</span>`,title:`${esc(u.name)}, lesson ${l.li+1}`,body:S.legend[l.id]?"This lesson is Legendary. Practise it any time.":"Practise again, or go Legendary: all typing and listening, no hints, 3 mistakes allowed. Pass it and the lesson turns gold.",
  btns:[["p","Practise again (+10 XP)",""],...(S.legend[l.id]?[]:[["lg",`Go Legendary (+40 XP)`,"goldb"]]),["x","Cancel",""]],on:{p:()=>startLesson(l.id,"lesson"),lg:()=>startLesson(l.id,"legend")}},true)}

/* ---------- Lessons ---------- */
let L=null,SP=null;const LIVES=3,JQ=12;
function opts(w){const o=[w,...shuffle(WORDS.filter(x=>x.deck===w.deck&&x!==w)).slice(0,3)];for(const x of shuffle(WORDS))if(o.length<4&&!o.includes(x))o.push(x);return shuffle(o)}
const toks=s=>s.replace(/[?!.,]/g,"").split(" ");
const abc=a=>a.sort((x,y)=>x.localeCompare(y,"is",{sensitivity:"base"}));
/* Wrong tiles and look-alikes come from units she has reached, not from the whole course (topped up from everything only if there are too few). */
const upTo=ui=>upTo[ui]||(upTo[ui]=WORDS.filter(x=>x.ui<=ui)),reach=()=>L&&L.l&&L.l.ui!==undefined?L.l.ui:UNITS.length;
const wrongs=(f,n)=>{const a=shuffle(f(upTo(reach())));if(a.length<n)for(const x of shuffle(f(WORDS)))if(a.length<n&&!a.includes(x))a.push(x);return a.slice(0,n)};
function bank(w){const t=toks(w.is),tn=t.map(norm),ex=ws=>[...new Set(ws.filter(x=>x!==w&&x.is.includes(" ")).flatMap(x=>toks(x.is)))].filter(x=>!tn.includes(norm(x)));return abc([...t,...wrongs(ex,4)])}
/* English answer tiles: the meaning without notes like "(men)" */
const etoks=s=>s.split(" / ")[0].replace(/\([^)]*\)/g," ").replace(/[?!.,;:"“”…\/]/g," ").trim().split(/\s+/).filter(x=>/[a-z0-9]/i.test(x));
function ebank(w){const t=etoks(w.en),tn=w.en.split(" / ").flatMap(etoks).map(norm),ex=ws=>[...new Set(ws.filter(x=>x!==w).flatMap(x=>etoks(x.en)).map(x=>x==="I"?x:x.toLowerCase()))].filter(x=>!tn.includes(norm(x)));return abc([...t,...wrongs(ex,Math.max(3,Math.min(6,9-t.length)))])}
/* "Select the missing word": blank out one word, offer look-alikes (er / ert / eru ...) */
const lev=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]};
const VOC=(ui=reach())=>VOC[ui]||(VOC[ui]=[...new Set(upTo(ui).flatMap(x=>toks(x.is).map(t=>t.toLowerCase())))].filter(t=>t.length>1&&!/old norse/i.test(DICT[t]||"")));
function gapOf(w){const t=w.is.split(" "),cand=t.map((x,i)=>i).filter(i=>norm(t[i]).length>1);const i=pick(cand.length?cand:t.map((x,i)=>i)),raw=t[i],word=raw.replace(/[?!.,…¿¡]/g,""),lw=word.toLowerCase();
 const inS=w.is.toLowerCase().split(/[\s?!.,]+/),near=shuffle(VOC().filter(v=>v!==lw&&!inS.includes(v))).map(v=>[v,lev(v,lw)+(v[0]===lw[0]?0:1.5)]).filter(x=>x[1]<=Math.max(2,lw.length*.6)).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);
 const o=near.slice(0,2);for(const v of shuffle(VOC()))if(o.length<2&&v!==lw&&!o.includes(v))o.push(v);
 const cap=word[0]!==lw[0],fix=v=>cap?v[0].toUpperCase()+v.slice(1):v;return{i,word,o:shuffle([word,...o.map(fix)])}}
const multi=w=>w.is.includes(" "),long=w=>w.is.split(" ").length>=6;
/* Which exercises suit a word: single words get typing, short phrases get typing and building, long sentences get tile building (by reading or by ear). */
const KINDS={lesson:{one:["type","listen","listen","mcEn","mcIs"],multi:["build","ebuild","type","gap","listen","mcIs"],long:["build","ebuild","lbuild","gap","mcIs","mcEn"]},legend:{one:["type","listen","type"],multi:["build","type","listen"],long:["build","lbuild","lbuild"]},review:{one:["type","listen","mcEn","mcIs"],multi:["build","ebuild","type","gap","listen","mcIs"],long:["build","ebuild","lbuild","gap","mcIs","mcEn"]},prev:{one:["type"],multi:["build","type"],long:["build"]},lprev:{one:["listen"],multi:["type"],long:["lbuild"]},jump:{one:["type","listen","mcEn"],multi:["build","type","listen"],long:["build","lbuild","mcEn"]}};
const kinds=(w,m)=>KINDS[m][long(w)?"long":multi(w)?"multi":"one"];
/* Sections 1 and 2: no typing in Icelandic yet. Typing turns into tapping: choose the right word, or build from tiles. */
const EASYU=SECS[2].units[0],easyU=ui=>ui<EASYU;
const EASYT={type:w=>multi(w)?"build":"mcEn",listen:w=>multi(w)?"lbuild":"lmc"};
const easyOf=(steps,on)=>{if(on)for(const s of steps)if(s.w&&EASYT[s.t])s.t=EASYT[s.t](s.w);return steps};
/* In those sections a word never comes up twice in the same kind of exercise within a lesson. */
const EASYK=w=>multi(w)?["lbuild","gap","build","ebuild","mcIs"]:["lmc","mcEn","mcIs"];
const noRepeat=steps=>{const used=new Map;for(const s of steps){if(!s.w||s.t==="speak")continue;const u=used.get(s.w)||new Set;used.set(s.w,u);if(u.has(s.t))s.t=EASYK(s.w).find(t=>!u.has(t))||s.t;u.add(s.t)}return steps};
/* A word she hasn't met yet first turns up in an easy "What does this mean?" exercise, its new part in purple: tap it to see what it means. */
const NWK=w=>multi(w)?pick(["ebuild","ebuild","mcIs"]):"mcIs";
function withIntros(order){const out=[],met=new Set;for(const s of order){for(const w of s.ws||[s.w])if(!seen(w)&&!met.has(w)){met.add(w);out.push({t:NWK(w),w,nw:1})}out.push(s)}return out}
function matchStep(ws,pool){const mw=[...ws].slice(0,4);for(const w of[...shuffle(pool),...shuffle(WORDS)])if(mw.length<4&&!mw.includes(w))mw.push(w);return{t:"match",ws:mw}}
function makeSteps(l,mode){const e=easyU(l.ui),st=easyOf(makeSteps0(l,mode),e);return e?noRepeat(st):st}
function makeSteps0(l,mode){
 const prev=REG.slice(0,REG.indexOf(l)).flatMap(x=>x.words);
 if(mode==="legend"){const ex=[];l.words.forEach(w=>shuffle(kinds(w,"legend")).slice(0,2).forEach(t=>ex.push({t,w})));shuffle(prev).slice(0,2).forEach(w=>ex.push({t:pick(kinds(w,"lprev")),w}));return shuffle(ex)}
 if(mode==="review"){const ws=shuffle(l.words).slice(0,12),ex=ws.map(w=>({t:pick(kinds(w,"review")),w})),o=shuffle(ex);o.splice(5,0,matchStep(shuffle(l.words).slice(0,4),l.words));const out=withIntros(o);addSpeak(out,ws);return out}
 const ex=[];l.words.forEach(w=>shuffle(kinds(w,"lesson")).slice(0,2).forEach(t=>ex.push({t,w})));
 /* words from earlier lessons; any she never met (added to the course later) come first */
 shuffle(prev).sort((a,b)=>!!seen(a)-!!seen(b)).slice(0,3).forEach(w=>ex.push({t:pick(kinds(w,"prev")),w}));
 const order=shuffle(ex);order.splice(Math.min(4,order.length),0,matchStep(l.words,[...prev,...UNITS[l.ui].ws]));const out=withIntros(order);addSpeak(out,l.words);return out}
function addSpeak(out,ws){if(!SPEAKOK())return;const m=ws.filter(multi),w=pick(m.length?m:ws);out.splice(Math.max(2,Math.round(out.length*.7)),0,{t:"speak",w})}
function begin(o){L=Object.assign({sc0:score(),fresh:S.last!==today(),i:0,good:0,mistakes:0,graded:new Set,t0:Date.now(),maxCombo:0},o);L.total=L.steps.length;hideTip();prep();render();window.scrollTo(0,0)}
function startLesson(id,mode){const l=LESSONS.find(x=>x.id===id);if(!l||!unlocked(l))return;mode=mode||(l.review?"review":"lesson");begin({l,mode,steps:makeSteps(l,mode),test:mode==="legend",hints:mode!=="legend"})}
function startJump(ui){const pool=shuffle(LESSONS.filter(l=>l.ui<ui&&!S.done[l.id]&&!l.review).flatMap(l=>l.words));if(!pool.length)return;const steps=[];for(let i=0;i<JQ;i++){const w=pool[i%pool.length];steps.push({t:pick(kinds(w,"jump")),w})}easyOf(steps,easyU(ui-1));begin({l:{ui},mode:"jump",jump:ui,steps,test:true,hints:false})}
function castSteps(){L.steps.forEach((s,i)=>{if(!s.ch){const pv=i>0?L.steps[i-1].ch:null;s.ch=pick(LCAST.filter(c=>c!==pv))}})}
function prep(){castSteps();const s=L.steps[L.i];Object.assign(L,{sel:null,checked:false,res:null,typed:"",note:"",built:[],cmsg:""});
 if(s.t==="mcIs"||s.t==="mcEn"||s.t==="lmc")s.o=opts(s.w);
 if(s.t==="build"||s.t==="lbuild")s.b=bank(s.w);
 if(s.t==="ebuild")s.b=ebank(s.w);
 if(s.t==="gap")s.g=gapOf(s.w);
 if(s.t==="speak"){L.rec=null;L.recing=false;if(!S.mute)speak(s.w.is)}
 if(s.t==="match")L.m={L:shuffle(s.ws),R:shuffle(s.ws),a:null,b:null,done:new Set,bad:null};
 if(s.t==="intro"){meet(s.w);save();if(!S.mute)speak(s.w.is)}
 if(s.nw&&s.w){meet(s.w);save()}
 if((s.t==="mcIs"||s.t==="ebuild")&&!S.mute)speak(s.w.is);if(s.t==="listen"||s.t==="lbuild"||s.t==="lmc")speak(s.w.is);
 for(const n of L.steps.slice(L.i+1,L.i+3))if(n.w)preload(n.w.is,n.ch?LVOICE[n.ch]:undefined)}
/* Tap an English word in a prompt to see which Icelandic word in the answer means it */
const enHints=(en,w,on)=>{if(!on||!w)return esc(en);const iw=[...new Set([w.is,...(w.alt||[])].join(" ").split(/\s+/).map(t=>t.toLowerCase().replace(/[?!.,:;"“”]/g,"")).filter(t=>DICT[t]))];
 const words=(t,core)=>{let d=DICT[t].toLowerCase();if(core)d=d.replace(/\([^)]*\)/g," ").replace(/(^|,)\s*to /g,"$1");return d.split(/[^a-z0-9áéíóúýþæöð]+/)};
 /* best match first: the word's main meaning, then its notes like "(we)" or "to ..." */
 return en.split(/(\s+)/).map(tok=>{if(!tok.trim())return tok;const e=tok.toLowerCase().replace(/[?!.,:;()"“”]/g,"").split(/['’]/)[0];let m=e?iw.filter(t=>words(t,1).includes(e)):[];if(e&&!m.length)m=iw.filter(t=>words(t).includes(e));
  return m.length?`<button class="tw" data-tw="en" data-tip="${esc(m.join(", "))}">${esc(tok)}</button>`:esc(tok)}).join("")};
/* phones and tablets */
const TOUCH=()=>matchMedia("(pointer:coarse)").matches;
/* who presents each exercise: a different character each time (never the same twice in a row) */
const LCAST=["queen","sigga","bjossi","lundi","kottur","gunna","alfrun","krummi"];
const spk=()=>{const s=L&&L.steps&&L.steps[L.i];return s&&s.ch&&CHAR[s.ch]?CHAR[s.ch]():AV};
/* the new part of a new word's sentence: words not in anything she has already met (or the whole thing) */
function newPart(w){const known=new Set(WORDS.filter(x=>x!==w&&seen(x)).flatMap(x=>toks(x.is).map(t=>t.toLowerCase()))),t=toks(w.is).map(x=>x.toLowerCase()),n=t.filter(x=>!known.has(x));return new Set(n.length?n:t)}
const showIs=(s,on)=>s.nw?tapText(s.w.is,on,newPart(s.w),multi(s.w)?null:s.w.en):tapText(s.w.is,on);
const P=(txt,say)=>`<div class="sayrow">${spk()}<div class="bub${say?" two":""}">${say?sayBtn(say,L&&L.hints):""}${txt}</div></div>`;
const MODEL={lesson:"",review:"Unit review",legend:"Legendary",jump:"Jump test"};
function lessonView(){
 if(L.fail){const isJ=L.mode==="jump";app.innerHTML=`<div class="lesson"><div class="center">${AV}<h2>Not this time, Queen</h2><p>${isJ?`That was more than ${LIVES} mistakes, so ${esc(UNITS[L.jump].name)} stays locked for now.`:`Legendary allows ${LIVES} mistakes. So close!`} Try again whenever you like.</p><button class="pri" ${isJ?`data-j="${L.jump}"`:`data-lg="${L.l.id}"`}>Try again</button><button id="home">Back to the path</button></div></div>`;return}
 if(L.fin){const f=L.fin,tm=`${Math.floor(f.sec/60)}:${String(f.sec%60).padStart(2,"0")}`;
  app.innerHTML=`<div class="lesson"><div class="center fin2">${f.mode==="legend"?`<span class="bigic gold">${CROWNI}</span>`:`<div class="cheer">${CHAR[f.ch]?CHAR[f.ch]():AV}${f.perfect&&f.mode!=="jump"?`<span class="stamp">Perfect!</span>`:""}</div>`}${f.streakUp?`<div class="stup">${FLAME}<b>${f.streakUp}</b><span>day streak!</span></div>`:""}<h2>${f.mode==="jump"?"You jumped ahead!":f.mode==="legend"?"Legendary!":f.mode==="review"?"Unit review complete!":f.perfect?"Perfect lesson!":"Lesson complete!"}</h2><p>${f.mode==="jump"?`${esc(UNITS[L.jump].name)} is unlocked. Big brain energy, Queen. `:f.mode==="legend"?"That lesson is gold now. ":""}${f.goal?"You reached your daily goal. ":""}${pick(PROUD)}</p>
  <div class="tiles"><div class="stat sx"><b>${f.boost?"2× XP":"Total XP"}</b><span>${BOLT}${f.xp}</span></div><div class="stat sg"><b>Gems</b><span>${GEM}${f.gems}</span></div><div class="stat sa"><b>${f.acc>=95?"Amazing":f.acc>=80?"Good":"Accuracy"}</b><span>${TARGET}${f.acc}%</span></div><div class="stat stt"><b>${f.sec<90?"Speedy":"Time"}</b><span>${CLOCK}${tm}</span></div></div>
  ${f.cb?`<p class="cbx">${FLAME} Combo bonus: +${f.cb} XP for ${f.maxCombo} in a row</p>`:""}</div><div class="foot"><div class="fin"><div></div><button class="go" id="home">Continue</button></div></div></div>`;return}
 const s=L.steps[L.i];let body="",ready=false;const tag=MODEL[L.mode]&&L.i===0?`<p class="jt">${MODEL[L.mode]}${L.test?`: ${LIVES} mistakes allowed${L.mode==="legend"?", no hints":""}`:""}</p>`:"";

 const nwt=`<p class="nwtag">${NWI}New word</p>`,ktag=(s.nw?nwt:"")+tag;
 if(s.t==="intro"){body=`${nwt}<p class="kind">Learn this one</p>${P(`<b class="big" data-kara="${esc(s.w.is)}">${tapText(s.w.is)}</b><span class="mean">${esc(s.w.en)}</span>`,s.w.is)}<p class="note" style="text-align:start">Say it out loud a couple of times, then continue.</p>`}
 else if(s.t==="lmc"){body=`${ktag}<p class="kind">What did you hear?</p><div class="lis">${spk()}<button class="bigsay" data-say="${esc(s.w.is)}" aria-label="Play again">${SPK}</button>${L.hints?`<button class="bigsay sm" data-slow="${esc(s.w.is)}" aria-label="Play slowly">${SNAIL}</button>`:""}</div><div class="opts">${s.o.map((o,i)=>`<button class="opt${L.sel===i?" sel":""}${L.checked&&o===s.w?" right":""}${L.checked&&L.sel===i&&o!==s.w?" wrong":""}" data-o="${i}"${L.checked?" disabled":""}><kbd>${i+1}</kbd>${esc(o.is)}</button>`).join("")}</div>${L.checked?"":`<button class="cantl" id="nolis">Can’t listen now</button>`}`;ready=L.sel!==null}
 else if(s.o){const toIs=s.t==="mcEn";body=`${ktag}<p class="kind">${toIs?"Which one means this?":"What does this mean?"}</p>${P(`<b class="big"${toIs?"":` data-kara="${esc(s.w.is)}"`}>${toIs?enHints(s.w.en,s.w,L.hints):showIs(s,L.hints)}</b>`,toIs?"":s.w.is)}<div class="opts">${s.o.map((o,i)=>`<button class="opt${L.sel===i?" sel":""}${L.checked&&o===s.w?" right":""}${L.checked&&L.sel===i&&o!==s.w?" wrong":""}" data-o="${i}"${L.checked?" disabled":""}><kbd>${i+1}</kbd>${esc(toIs?o.is:o.en)}</button>`).join("")}</div>`;ready=L.sel!==null}
 else if(s.t==="type"||s.t==="listen"){body=ktag+(s.t==="listen"?`<p class="kind">Type what you hear</p><div class="lis">${spk()}<button class="bigsay" data-say="${esc(s.w.is)}" aria-label="Play again">${SPK}</button>${L.hints?`<button class="bigsay sm" data-slow="${esc(s.w.is)}" aria-label="Play slowly">${SNAIL}</button>`:""}</div>`:`<p class="kind">Write this in Icelandic</p>${P(`<b class="big">${enHints(s.w.en,s.w,L.hints)}</b>`)}`)+`<form id="tf"><textarea id="ti" rows="3" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type in Icelandic" aria-label="Your answer"${L.checked?" disabled":""}>${esc(L.typed)}</textarea></form>${TOUCH()?"":`<div class="keys">${["á","é","í","ó","ú","ý","æ","ö","þ","ð"].map(k=>`<button data-k="${k}"${L.checked?" disabled":""}>${k}</button>`).join("")}</div>`}${s.t==="listen"?`${L.checked?"":`<button class="cantl" id="nolis">Can’t listen now</button>`}`:""}`;ready=!!L.typed.trim()}
 else if(s.t==="speak"){body=`${ktag}<p class="kind">Say this out loud</p>${P(`<b class="big" data-kara="${esc(s.w.is)}">${tapText(s.w.is,L.hints)}</b><span class="mean">${esc(s.w.en)}</span>`,s.w.is)}<div class="spk"><button class="mic${L.recing?" on":""}" id="rec" aria-label="${L.recing?"Stop recording":"Record yourself"}">${L.recing?`<i class="sq"></i>`:MICI}</button><p>${L.recing?"Listening… tap to stop":L.rec?"Nice! Compare the two, or record again.":"Tap the microphone and say it"}</p>${L.rec?`<div class="cmp"><button class="chip" data-say="${esc(s.w.is)}">${SPK} Native</button><button class="chip" id="mine">${MICI} You</button></div>`:""}</div>`}
 else if(s.t==="gap"){const g=s.g,t=s.w.is.split(" "),fill=L.checked?g.word:L.sel!==null?g.o[L.sel]:"";
  body=`${ktag}<p class="kind">Select the missing word</p><div class="gapc"><p class="gaps">${t.map((x,i)=>i===g.i?`<span class="gapb${fill?" full":""}${L.checked?(L.res?" ok":" no"):""}">${esc(fill)||"&nbsp;"}</span>${esc(x.slice(x.replace(/[?!.,…]+$/,"").length))}`:L.checked?tapText(x):`<span class="wq">${esc(x)}</span>`).join(" ")}${L.checked?" "+sayBtn(s.w.is):""}</p><p class="gapen">${esc(s.w.en)}</p></div><div class="opts gapo">${g.o.map((o,i)=>`<button class="opt${L.sel===i?" sel":""}${L.checked&&o===g.word?" right":""}${L.checked&&L.sel===i&&o!==g.word?" wrong":""}" data-o="${i}"${L.checked?" disabled":""}><kbd>${i+1}</kbd>${esc(o)}</button>`).join("")}</div>`;ready=L.sel!==null}
 else if(s.t==="build"||s.t==="lbuild"||s.t==="ebuild"){body=`${ktag}${s.t==="ebuild"?`<p class="kind">What does this mean?</p>${P(`<b class="big" data-kara="${esc(s.w.is)}">${showIs(s,L.hints)}</b>`,s.w.is)}`:s.t==="lbuild"?`<p class="kind">Tap what you hear</p><div class="lis">${spk()}<button class="bigsay" data-say="${esc(s.w.is)}" aria-label="Play again">${SPK}</button>${L.hints?`<button class="bigsay sm" data-slow="${esc(s.w.is)}" aria-label="Play slowly">${SNAIL}</button>`:""}</div>`:`<p class="kind">Translate this sentence</p>${P(`<b class="big">${enHints(s.w.en,s.w,L.hints)}</b>`)}`}<div class="ansline">${L.built.map((bi,k)=>`<button class="tile${L.checked?(L.res?" right":" wrong"):""}" data-u="${k}"${L.checked?" disabled":""}>${esc(s.b[bi])}</button>`).join("")}</div><div class="bank">${s.b.map((t,bi)=>{const u=L.built.includes(bi);return`<button class="tile${u?" used":""}" data-b="${bi}"${u||L.checked?" disabled":""}>${esc(t)}</button>`}).join("")}</div>${s.t==="lbuild"?`${L.checked?"":`<button class="cantl" id="nolis">Can’t listen now</button>`}`:""}`;ready=L.built.length>0}
 else{const m=L.m,col=side=>(side==="L"?m.L:m.R).map((w,i)=>{const d=m.done.has(w),sl=(side==="L"?m.a:m.b)===w,bd=m.bad&&m.bad[side]===w;return`<button class="tile mt${d?" used":""}${sl?" sel":""}${bd?" wrong":""}" data-m="${side}${i}"${d?" disabled":""}>${esc(side==="L"?w.is:w.en)}</button>`}).join("");body=`${tag}<p class="kind">Tap the matching pairs</p><div class="match"><div>${col("L")}</div><div>${col("R")}</div></div>`}
 let foot;
 if(L.checked){const ok=L.res,toEn=s.t==="mcIs"||s.t==="ebuild",ans=s.w?(toEn?s.w.en:s.w.is):"";foot=`<div class="foot ${ok?"ok":"no"}"><div class="fin"><div class="fmsg"><span class="fic">${ok?CHECK:XMARK}</span><div><h3>${ok?pick(PRAISE):pick(OOPS)}${L.cmsg?` <span class="cpill">${FLAME}${L.cmsg}</span>`:""}</h3><p>${ok?(s.w?`${tapText(s.w.is)} = ${esc(s.w.en)}`:"All pairs matched."):(L.note||`Correct answer: <b>${toEn?esc(ans):tapText(ans)}</b>`)}</p></div></div>${s.w?`<button class="expl" id="expl">Explain my answer</button>`:""}<button class="${ok?"go":"bad"}" id="cont">Continue</button></div></div>`}
 else if(s.t==="speak")foot=`<div class="foot"><div class="fin"><button class="skip" id="nospk">Can’t speak now</button><button class="go" id="cont"${L.rec?"":" disabled"}>Continue</button></div></div>`;
 else if(s.t==="intro")foot=`<div class="foot"><div class="fin"><div></div><button class="go" id="cont">Continue</button></div></div>`;
 else if(s.t==="match")foot=`<div class="foot"><div class="fin"><div></div><button class="go" disabled>Check</button></div></div>`;
 else foot=`<div class="foot"><div class="fin"><button class="skip" id="skip">Skip</button><button class="go" id="chk"${ready?"":" disabled"}>Check</button></div></div>`;
 const hot=S.combo>=5&&L.mode!=="legend",prog=(L.test?L.i:L.good)/L.total*100;
 app.innerHTML=`<div class="lesson${L.mode==="legend"?" lgd":""}"><div class="ltop"><button id="quit" aria-label="Quit lesson">${XMARK}</button><div class="mwrap">${S.combo>=3&&L.mode!=="legend"?`<span class="cbtag${hot?" hot":""}">Combo ×${S.combo}</span>`:""}<div class="meter${hot?" hot":""}"><i style="width:${prog}%"></i></div></div><span class="hp" title="${L.test?"Mistakes left":"Unlimited hearts"}">${HEART}${L.test?Math.max(0,LIVES-L.mistakes):"∞"}</span></div><div class="lbody">${body}</div>${foot}</div>${L.expl&&L.checked?`<div class="dlg xdlg" id="xbg"><div><h3>${pick(["Here's the scoop","Let's break it down","The royal explanation"])}</h3>${explainHTML(s)}<button class="pri" id="xok">Got it</button></div></div>`:L.quit?`<div class="dlg"><div>${AV.replace('class="puf"','class="puf" style="width:90px;margin:auto"')}<h3>Wait, Queen, don't go!</h3><p>You'll lose your progress in this lesson.</p><button class="pri" id="stay">Keep learning</button><button id="home">End lesson</button></div></div>`:""}`;
 const ti=document.getElementById("ti");if(ti&&!L.checked){ti.focus();ti.setSelectionRange(ti.value.length,ti.value.length)}}
/* ---------- Explain my answer: what went wrong, word by word, and the grammar behind it ---------- */
const gl=t=>{const d=DICT[(t||"").toLowerCase().replace(/[?!.,:]/g,"")];return d?` <i class="xgl">(${esc(d)})</i>`:""};
const QW=new Set(["hvað","hvar","hver","hvenær","hvernig","hvaða","hvers","hvert","hvort","hverju","hvaðan","hve"]);
const POSS=new Set(["minn","mín","mitt","mínir","mínar","þinn","þín","þitt","þínir","þínar","sinn","sín","sitt","okkar","ykkar","hans","hennar","þeirra"]);
function tipsFor(w){const t=toks(w.is).map(x=>x.toLowerCase()),has=a=>a.find(x=>t.includes(x)),out=[];
 if(has(["er","ert","erum","eruð","eru","ertu"]))out.push(`<b>Að vera</b> (to be) changes with who it is: ég <b>er</b> · þú <b>ert</b> · hann/hún/það <b>er</b> · við <b>erum</b> · þið <b>eruð</b> · þeir/þær/þau <b>eru</b>.`);
 if(has(["hef","hefur","höfum","hafið","hafa"]))out.push(`<b>Að hafa</b> (to have): ég <b>hef</b> · þú/hann/hún <b>hefur</b> · við <b>höfum</b> · þið <b>hafið</b> · þau <b>hafa</b>.`);
 const def=t.filter(x=>x.length>3&&/^the /i.test(DICT[x]||""));if(def.length)out.push(`Icelandic has no separate word for “the”. It sticks to the end of the noun: <b>${esc(def[0])}</b> = ${esc(DICT[def[0]])}.`);
 const pi=t.findIndex((x,i)=>i>0&&POSS.has(x));if(pi>0)out.push(`“My”, “your” and friends go <i>after</i> the noun: <b>${esc(t[pi-1])} ${esc(t[pi])}</b>, literally “${esc(t[pi-1])} ${esc((DICT[t[pi]]||"").split(/[\/,]/)[0].trim())}”.`);
 if(has(["þeir","þær","þau"]))out.push(`“They” comes in three flavours: <b>þeir</b> (men, or masculine words), <b>þær</b> (women, or feminine words), <b>þau</b> (a mix, or neuter words).`);
 if(t.includes("ekki"))out.push(`<b>Ekki</b> (not) goes right after the verb: Ég er <b>ekki</b> þreytt = I am not tired.`);
 const tu=t.find(x=>/(tu|ðu|du)$/.test(x)&&/you/i.test(DICT[x]||""));if(tu)out.push(`<b>${esc(tu)}</b> is the verb and “þú” (you) squeezed into one word. Icelanders do this all the time in questions.`);
 else if(/\?\s*$/.test(w.is)&&!QW.has(t[0])&&!(t[0]==="af"&&t[1]==="hverju"))out.push(`Yes/no questions start with the verb: Þú ert þreytt → <b>Ert</b> þú þreytt?`);
 return out.slice(0,3)}
function explainHTML(s){const w=s.w,ok=L.res,a=L.ans,parts=[];
 if(a==null)parts.push(`<p>You skipped this one. Here's how it works.</p>`);
 else if(ok)parts.push(`<p>You got it right! Here's what's going on.</p>`);
 else if(s.o){const toIs=s.t==="mcEn"||s.t==="lmc";parts.push(`<p>You picked <b>${esc(toIs?a.is:a.en)}</b>, which ${toIs?`means “${esc(a.en)}”`:`is “${esc(a.is)}” in Icelandic`}. The answer was <b>${esc(toIs?w.is:w.en)}</b>.</p>`)}
 else if(s.g)parts.push(`<p>You picked <b>${esc(a)}</b>${gl(a)}, but this sentence needs <b>${esc(s.g.word)}</b>${gl(s.g.word)}.</p>`);
 else{const en=s.t==="ebuild",right=en?etoks(w.en).join(" "):[w.is,...(w.alt||[])].sort((x,y)=>lev(norm(x),norm(a))-lev(norm(y),norm(a)))[0],ra=norm(a).split(" "),rr=norm(right).split(" ");
  const loose=x=>bare(x).replace(/th/g,"t");
  if(!en&&loose(a)===loose(right)&&ra.length===rr.length){const d=rr.map((y,i)=>[ra[i],y]).filter(([x,y])=>x!==y);
   parts.push(`<p>So close: only the special letters were off. ${d.map(([x,y])=>`You wrote <b>${esc(x)}</b>, it's <b>${esc(y)}</b>.`).join(" ")}</p><p class="xs">In Icelandic these are different letters, not decorations: <b>a</b> and <b>á</b> sound different (á is “ow”). ${TOUCH()?"The Icelandic keyboard has them all (switch to it with the globe key).":"Tap them in the row under the answer box."}${d.some(z=>/[þð]/.test(z[1]))?" <b>þ</b> is the “th” in <i>thin</i>; <b>ð</b> is the “th” in <i>this</i>.":""}</p>`)}
  else if([...ra].sort().join()===[...rr].sort().join())parts.push(`<p>All the right words, just in a different order. It goes: <b>${esc(right)}</b>.</p>`);
  else{const rs=new Set(rr),ys=new Set(ra),orig=right.replace(/[?!.,…¿¡]/g,"").split(/\s+/),miss=orig.filter(x=>!ys.has(norm(x)));
   parts.push(`<p>Your answer: ${ra.map(x=>rs.has(x)?`<span class="xok">${esc(x)}</span>`:`<span class="xno">${esc(x)}</span>`).join(" ")}</p>${miss.length?`<p>Missing: ${miss.map(x=>`<b>${esc(x)}</b>${en?"":gl(x)}`).join(", ")}</p>`:""}<p>Correct: <b>${esc(right)}</b></p>`)}}
 const tk=toks(w.is);
 parts.push(`<div class="xwords">${tk.length>1?tk.map(x=>`<div><b>${esc(x)}</b><span>${esc(DICT[x.toLowerCase()]||"·")}</span></div>`).join(""):`<div><b>${esc(w.is)}</b><span>${esc(w.en)}</span></div>`}</div>${tk.length>1?`<p class="xs">All together: <b>${esc(w.is)}</b> = ${esc(w.en)}</p>`:""}`);
 const tips=tipsFor(w);if(tips.length)parts.push(`<div class="xtips">${tips.map(x=>`<p>${x}</p>`).join("")}</div>`);
 return`<div class="xbody">${parts.join("")}</div>`}
function check(){const s=L.steps[L.i];if(L.checked)return;let ok=false;
 if(s.o){if(L.sel===null)return;ok=s.o[L.sel]===s.w}
 else if(s.t==="type"||s.t==="listen"){if(!L.typed.trim())return;const acc=[s.w.is,...(s.w.alt||[])];if(acc.some(a=>norm(L.typed)===norm(a)))ok=true;else if(acc.some(a=>bare(L.typed)===bare(a)))L.note="So close, Queen, but accents count: <b>"+esc(s.w.is)+"</b>"}
 else if(s.t==="build"||s.t==="lbuild"){if(!L.built.length)return;ok=norm(L.built.map(i=>s.b[i]).join(" "))===norm(s.w.is)}
 else if(s.t==="ebuild"){if(!L.built.length)return;ok=norm(L.built.map(i=>s.b[i]).join(" "))===norm(etoks(s.w.en).join(" "))}
 else if(s.t==="gap"){if(L.sel===null)return;ok=s.g.o[L.sel]===s.g.word}
 L.checked=true;L.res=ok;L.ans=s.o?s.o[L.sel]:s.g?s.g.o[L.sel]:s.t==="type"||s.t==="listen"?L.typed:L.built.map(i=>s.b[i]).join(" ");
 if(ok){L.good++;S.combo++;S.comboBest=Math.max(S.comboBest||0,S.combo);L.maxCombo=Math.max(L.maxCombo,S.combo);if(S.combo%5===0)L.cmsg=S.combo+" in a row!";ev("combo",S.combo);if(s.t==="listen"||s.t==="lbuild"||s.t==="lmc")ev("listen");if(!L.graded.has(s.w))grade(s.w,true)}
 else{L.mistakes++;S.combo=0;grade(s.w,false);if(!L.test)L.steps.push({t:s.t,w:s.w})}
 save();L.graded.add(s.w);beep(ok);if(!S.mute)speak(s.w.is);render()}
/* "Can't listen now": no penalty, and every listening exercise left in this lesson becomes a reading one */
const NOLIS={listen:"type",lbuild:"build",lmc:"mcEn"};
function noListen(){if(L.checked)return;L.noListen=true;for(const k in AUD)AUD[k].pause();for(let k=L.i;k<L.steps.length;k++){const s=L.steps[k];if(NOLIS[s.t])s.t=NOLIS[s.t]}prep();toast("No more listening exercises this lesson");render()}
function skip(){const s=L.steps[L.i];if(L.checked||!s.w)return;L.checked=true;L.res=false;L.ans=null;L.mistakes++;S.combo=0;grade(s.w,false);if(!L.test)L.steps.push({t:s.t,w:s.w});L.graded.add(s.w);save();beep(false);render()}
function next(){L.expl=false;const s=L.steps[L.i];if(s.t==="intro"||s.t==="speak")L.good++;if(REC&&REC.state==="recording")REC.stop();if(MINE)MINE.pause();L.i++;
 if(L.test&&L.mistakes>LIVES){L.fail=true;return render()}
 if(L.i>=L.steps.length)return finish();prep();render()}
function finish(){const m=L.mode,perfect=!L.mistakes,before=dayXp(),h=new Date().getHours();
 const base={lesson:10,review:20,legend:40,jump:20}[m]+(perfect&&(m==="lesson"||m==="review")?5:0),cb=Math.min(10,Math.floor(L.maxCombo/5)*2),boost=boostOn(),xp=addXp(base+cb),gems={lesson:5,review:10,legend:20,jump:10}[m]+(perfect?5:0);S.gems+=gems;
 if(m==="lesson"||m==="review")S.done[L.l.id]=Math.max(S.done[L.l.id]||0,perfect?3:L.mistakes<3?2:1);
 if(m==="legend"&&!S.legend[L.l.id]){S.legend[L.l.id]=1;inc("legend")}
 if(m==="jump"){LESSONS.filter(l=>l.ui<L.jump).forEach(l=>{if(!S.done[l.id])S.done[l.id]=1;l.words.forEach(w=>{const c=S.cards[w.id]=st(w);c.seen=1})});inc("jumps")}
 {const l0=levelOf(L.sc0),l1=levelOf(score());if(l1!==l0&&l1.lo>l0.lo)pop({art:`<span class="bigic gold">${CROWNI}</span>`,title:`New level: ${l1.lvl}!`,body:`Your Íslenska Score is now ${score()}. You can ${l1.can.charAt(0).toLowerCase()+l1.can.slice(1)}`,sound:true})}
 inc("lessons");if(perfect)inc("perfect");if(h>=22)inc("night");if(h<8)inc("early");const firstToday=L.fresh;practised();wst(0,o=>{o.lessons++;o.combo=Math.max(o.combo,L.maxCombo)});save();
 ev("xp",xp);ev("lesson");if(perfect)ev("perfect");checkAch();
 const tot=m==="jump"||m==="legend"?L.total:L.total+L.mistakes;
 L.fin={mode:m,xp,gems,cb,maxCombo:L.maxCombo,boost,perfect,acc:Math.round((tot-L.mistakes)/tot*100),sec:Math.round((Date.now()-L.t0)/1e3),goal:before<S.goal&&dayXp()>=S.goal,streakUp:firstToday?curStreak():0,ch:L.steps[L.steps.length-1].ch||"queen"};fanfare();render();setTimeout(confetti,150);loveCheck();
 if(sv("lessons")===1&&!S.remind&&!S.remAsked){S.remAsked=1;save();pop({art:`<span class="bigic">⏰</span>`,title:"Want a daily reminder?",body:"Pick a time and Queen will nudge you every day. It adds an alarm to your calendar.",extra:remindHTML(),btns:[["ok","Maybe later"]]})}}
function matchTap(side,i){const m=L.m,w=(side==="L"?m.L:m.R)[i];if(side==="L")m.a=w;else m.b=w;m.bad=null;
 if(side==="L"&&!S.mute)speak(w.is);
 if(m.a&&m.b){if(m.a===m.b){m.done.add(m.a);beep(true)}else{m.bad={L:m.a,R:m.b};beep(false)}m.a=m.b=null}
 if(m.done.size===m.L.length){L.checked=true;L.res=true;L.good++}
 render();if(m.bad)setTimeout(()=>{if(L&&L.m===m&&m.bad){m.bad=null;render()}},600)}

/* ---------- Stories & radio ---------- */
const storyOpen=(s,i)=>s.adv?Object.keys(S.storyDone).filter(k=>k.startsWith("s")).length>=2&&(i===0||S.storyDone[STORIES.filter(x=>x.adv)[i-1].id]):(i===0||S.storyDone[STORIES.filter(x=>!x.adv)[i-1].id]);
const radioOpen=i=>i===0||S.radioDone[RADIO[i-1].id];
const castOf=s=>[...new Set(s.items.filter(x=>x.c).map(x=>x.c))];
/* Stories where Queen has lost his crown: the lines (from, to) where he is drawn without it. */
const NOCROWN={s1:[0,99],s_crown:[0,12],a1:[0,13]};
const crownless=(s,i)=>{const r=NOCROWN[s.id];return!!r&&i>=r[0]&&i<r[1]};
const face=(c,s,i)=>c==="queen"&&s&&crownless(s,i)?AVNC:CHAR[c]();
const faces=(s,end)=>castOf(s).map(c=>`<span class="face1">${face(c,s,end?s.items.length-1:0)}</span>`).join("");
function stories(){const card=(s,open,done,kind,i)=>`<button class="scard${done?" done":""}" ${open?`data-${kind}="${s.id}"`:"disabled"}><span class="faces">${faces(s)}</span><b>${esc(s.is)}</b><span>${esc(s.en)}</span><small>${done?"Done · play again":open?(kind==="st"?(s.adv?"+25 XP":"+15 XP"):"+15 XP · listening"):kind==="st"&&s.adv?"Finish 2 stories to unlock":"Finish the one before"}</small></button>`;
 const bas=STORIES.filter(s=>!s.adv),adv=STORIES.filter(s=>s.adv);
 app.innerHTML=`<div class="sec"><h2>Stories</h2><p class="lead">Short scenes with the cast. Tap any Icelandic word to see what it means.</p><div class="sgrid">${bas.map((s,i)=>card(s,storyOpen(s,i),S.storyDone[s.id],"st",i)).join("")}</div>
 <h2>Advanced stories</h2><div class="sgrid">${adv.map((s,i)=>card(s,storyOpen(s,i),S.storyDone[s.id],"st",i)).join("")}</div>
 <h2>Útvarp Queen</h2><p class="lead">Radio episodes: just listen, no text, then answer questions. The transcript shows at the end.</p><div class="sgrid">${RADIO.map((r,i)=>card(r,radioOpen(i),S.radioDone[r.id],"ra",i)).join("")}</div>
 <h2>Meet the cast</h2><div class="cast">${Object.entries(CAST).map(([k,c])=>`<div class="cm"><span class="face1">${CHAR[k]()}</span><div><b>${esc(c.name)}</b><p>${esc(c.desc)}</p><button class="chip" data-say="${esc(c.line)}" data-v="${c.voice}">${SPK}“${esc(c.line)}”</button></div></div>`).join("")}</div></div>`}
function startStory(id,kind){const s=(kind==="ra"?RADIO:STORIES).find(x=>x.id===id);if(!s)return;
 SP={kind,s,n:kind==="ra"?0:1,t0:Date.now(),wrong:new Set,solved:new Set,en:new Set,items:s.items.map(x=>x.q?Object.assign({},x,{order:shuffle(x.o.map((_,i)=>i))}):x)};hideTip();
 if(kind==="st"){const f=SP.items[0];if(f.c&&!S.mute)speak(f.is,false,CAST[f.c].voice)}render();window.scrollTo(0,0)}
const RA=new Audio();let raT;
function raPlay(){if(!SP||SP.kind!=="ra")return;const it=SP.items[SP.n];if(!it){return finishStory()}if(it.q){SP.playing=false;return render()}
 SP.playing=true;RA.src=afile(it.is,CAST[it.c].voice);RA.playbackRate=1;RA.play().catch(()=>{SP.playing=false;render()});render()}
RA.addEventListener("ended",()=>{if(!SP||SP.kind!=="ra"||!SP.playing)return;SP.n++;clearTimeout(raT);raT=setTimeout(raPlay,450)});
function qHTML(it,idx){const sv=SP.solved.has(idx);return`<div class="sq"><p class="kind">${esc(it.q)}</p><div class="opts">${it.order.map(oi=>`<button class="opt${sv&&oi===it.a?" right":""}${SP.wrong.has(idx+":"+oi)?" wrong":""}" data-sq="${idx}:${oi}"${sv?" disabled":""}>${esc(it.o[oi])}</button>`).join("")}</div></div>`}
function lineHTML(it,i,nw){const c=CAST[it.c];return`<div class="sl ${it.c==="jess"?"me":""}${nw?" nw":""}"><span class="face1">${face(it.c,SP.s,i)}</span><div class="sb"><small>${esc(c.name)}</small><p>${tapText(it.is)}</p>${SP.en.has(i)?`<em>${esc(it.en)}</em>`:""}<div class="sbt">${sayBtn(it.is,false,c.voice)}<button class="tr" data-tr="${i}">${SP.en.has(i)?"Hide":"Translate"}</button></div></div></div>`}
function storyView(){const s=SP.s,its=SP.items;
 if(SP.fin){const f=SP.fin;app.innerHTML=`<div class="lesson"><div class="center"><span class="faces big">${faces(s,true)}</span><h2>${SP.kind==="ra"?"Episode complete!":"Story complete!"}</h2><p>${esc(s.is)}: ${esc(s.en)}. ${pick(PROUD)}</p><div class="tiles"><div class="stat"><b>+${f.xp}</b><span>XP${f.boost?" (2×)":""}</span></div><div class="stat"><b>+${f.gems}</b><span>gems</span></div></div>${SP.kind==="ra"?`<details class="trans"><summary>Show transcript</summary>${its.filter(x=>x.c).map((x,i)=>lineHTML(x,"t"+i)).join("")}</details>`:""}<button class="pri" id="sdone" style="min-width:240px">Continue</button></div></div>`;return}
 const top=`<div class="ltop"><button id="squit" aria-label="Close">✕</button><div class="meter"><i style="width:${Math.min(100,SP.n/its.length*100)}%"></i></div></div>`;
 if(SP.kind==="st"){const shown=its.slice(0,SP.n),cur=its[SP.n-1],need=cur&&cur.q&&!SP.solved.has(SP.n-1);
  app.innerHTML=`<div class="lesson">${top}<div class="lbody story"><h2 class="stitle">${esc(s.is)} <span>${esc(s.en)}</span></h2>${shown.map((it,i)=>it.q?qHTML(it,i):lineHTML(it,i,i===SP.n-1&&SP.anim)).join("")}</div><div class="foot"><div class="fin"><div></div><button class="pri" id="snext"${need?" disabled":""}>${SP.n>=its.length&&!need?"Finish":"Continue"}</button></div></div></div>`;
  /* always show the newest line: scroll to the very bottom, above the Continue bar */
  if(SP.n>1)requestAnimationFrame(()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"}));return}
 const it=its[SP.n],q=it&&it.q,spk=it&&it.c?it.c:null;
 app.innerHTML=`<div class="lesson">${top}<div class="lbody"><h2 class="stitle">${esc(s.is)} <span>${esc(s.en)}</span></h2><div class="onair"><span class="live">On air</span><div class="hosts">${castOf(s).map(c=>`<div class="host${spk===c&&SP.playing?" talk":""}"><span class="face1">${face(c,s,SP.n)}</span><small>${esc(CAST[c].name)}</small></div>`).join("")}</div>
 ${q?qHTML(it,SP.n):`<div class="rctl"><button class="bigsay" id="rplay" aria-label="${SP.playing?"Pause":"Play"}">${SP.playing?PAUSE:PLAYB}</button><button class="chip" id="rback">Replay last line</button></div><p class="note">${SP.n===0&&!SP.playing?"Tap play and just listen. Questions pop up along the way.":"Listening… no peeking at the text."}</p>`}</div></div>
 ${q&&SP.solved.has(SP.n)?`<div class="foot ok"><div class="fin"><div><h3>${pick(PRAISE)}</h3></div><button class="go" id="rnext">Keep listening</button></div></div>`:""}</div>`}
function answerSQ(idx,oi){const it=SP.items[idx];if(SP.solved.has(idx))return;if(oi===it.a){SP.solved.add(idx);beep(true);ev("combo",++S.combo);S.comboBest=Math.max(S.comboBest||0,S.combo)}else{SP.wrong.add(idx+":"+oi);beep(false);S.combo=0}save();render()}
function finishStory(){const s=SP.s,ra=SP.kind==="ra",boost=boostOn(),xp=addXp(ra?15:s.adv?25:15),gems=ra?10:s.adv?10:5;S.gems+=gems;
 if(ra)S.radioDone[s.id]=1;else S.storyDone[s.id]=1;inc(ra?"radio":"stories");practised();wst(0,o=>{o.stories++});save();ev("xp",xp);ev(ra?"radio":"story");checkAch();RA.pause();SP.playing=false;SP.fin={xp,gems,boost};beep(true,true);render()}

/* ---------- Quests, profile, shop, practice ---------- */
function questsView(){const q=quests(),mk=mkey(),mc=S.mq[mk]||0,mi=new Date().getMonth(),hrs=Math.max(1,Math.ceil((new Date(new Date().setHours(24,0,0,0))-Date.now())/36e5)),got=S.mbadges.some(b=>b.m===mk);
 const dx=dayXp();app.innerHTML=`<div class="sec"><div class="qhero"><div><h1>Daily quests</h1><p>New quests in ${hrs} hour${hrs>1?"s":""}. Finish all three for a bonus chest.</p></div>${CHEST(q.bonus)}</div>
 <div class="goalc">${BOLT}<div><b>Daily goal: ${S.goal} XP</b><div class="qbar"><i style="width:${Math.min(100,dx/S.goal*100)}%"></i><span>${dx} / ${S.goal} XP</span></div></div></div>
 <h2>Today's quests</h2><div class="qlist">${q.list.map(it=>{const d=QDEF(it.id);return`<div class="qc${it.done?" done":""}"><div><b>${esc(d.t(it.n))}</b><div class="qbar"><i style="width:${it.p/it.n*100}%"></i><span>${it.p} / ${it.n}</span></div></div><span class="qr">${it.done?CHECK:GEM+it.gem}</span></div>`}).join("")}
 <div class="qc bonus${q.bonus?" done":""}"><div><b>Bonus chest</b><small>Complete all daily quests</small></div><span class="qr">${CHEST(q.bonus)}</span></div></div>
 <h2>Monthly quest</h2><div class="mq"><span class="mb">${BADGE(MCOL[mi],"scroll",0,got)}</span><div><b>${MBADGE[mi]}</b><p>Complete ${MQ_GOAL} daily quests in ${new Date().toLocaleString("en",{month:"long"})} to earn this badge and 100 gems.</p><div class="qbar"><i style="width:${Math.min(100,mc/MQ_GOAL*100)}%"></i><span>${mc} / ${MQ_GOAL}</span></div></div></div>
 ${boostOn()?`<p class="note">${BOLT} Double XP is on for ${Math.ceil((S.boostUntil-Date.now())/6e4)} more minutes.</p>`:""}</div>`}
function profile(){const sc=score(),lv=levelOf(sc),learned=WORDS.filter(seen).length,joined=pd(S.joined||today()).toLocaleDateString("en",{month:"long",year:"numeric"});
 app.innerHTML=`<section class="pban"><div class="pava">${JESS(S.outfit)}</div></section><div class="pname"><h1>Jessica</h1><p>Queen · Joined ${joined}</p><a class="chip" href="#shop">${GEM} Shop and wardrobe</a></div>
 <h2 class="ph">Statistics</h2><div class="pstats"><div><span class="ico fl">${FLAME}</span><div><b>${curStreak()}</b><small>Day streak</small></div></div><div><span class="ico">${BOLT}</span><div><b>${S.xp}</b><small>Total XP</small></div></div><div><span class="ico">${GEM}</span><div><b>${S.gems}</b><small>Gems</small></div></div><div><span class="ico">${CROWNI}</span><div><b>${Object.keys(S.legend).length}</b><small>Legendary</small></div></div></div>
 <div class="score"><div><small>Íslenska Score</small><b>${sc}</b><span>${esc(lv.lvl)}</span></div><div class="sbar"><i style="width:${Math.min(100,sc/160*100)}%"></i></div><p>You can ${esc(lv.can.charAt(0).toLowerCase()+lv.can.slice(1))} ${learned} of ${WORDS.length} words met so far.</p></div>
 <h2 class="ph">Levels</h2><div class="ladder">${SECS.map(s=>`<div class="${s===lv?"on":sc>s.hi?"got":""}"><b>${s.lo}–${s.hi}</b><div><strong>${esc(s.lvl)}</strong><small>${esc(s.can)}</small></div></div>`).join("")}</div>
 <h2 class="ph">This week</h2><div class="wkc"><p class="xs">${wkLabel(wkey())}</p>${recapHTML(wkey())}<button class="pri" data-share="">Send to Queen</button></div>
 <h2 class="ph">Letters from Queen</h2><div class="loves">${LOVE.map(x=>{const got=(S.love||{})[x.id];return got?`<button class="lv got" data-love="${x.id}">${ENV(false)}<b>${esc(x.title)}</b><small>Tap to read</small></button>`:`<div class="lv">${ENV(false)}<b>Sealed</b><small>${esc(x.hint)}</small></div>`}).join("")}</div>
 <h2 class="ph">Achievements</h2><div class="achs">${ACH.map(a=>{const lvl=S.ach[a.id]||0,v=a.v(),nxt=a.lv[lvl],max=lvl>=a.lv.length;return`<div class="ach${lvl?"":" off"}">${BADGE(a.c,a.ic,a.lv.length>1&&lvl?lvl:0,lvl>0)}<div><b>${a.name}</b><small>${max?"Maxed out":esc(a.d(nxt))}</small>${max?"":`<div class="qbar sm"><i style="width:${Math.min(100,v/nxt*100)}%"></i><span>${Math.min(v,nxt)} / ${nxt}</span></div>`}</div></div>`}).join("")}</div>
 <h2 class="ph">Monthly badges</h2>${S.mbadges.length?`<div class="mbs">${S.mbadges.map(b=>`<div class="mbg">${BADGE(MCOL[b.i],"scroll",0)}<b>${esc(b.name)}</b><small>${esc(b.m)}</small></div>`).join("")}</div>`:`<p class="note" style="text-align:start">None yet. Finish ${MQ_GOAL} daily quests in a month to earn one.</p>`}
 <h2 class="ph">Settings</h2><div class="sets"><div class="setr remr"><div><b>Daily reminder</b><small>${S.remind?"Set for "+remLab(S.remind)+". Pick another time to add a new one.":"Pick a time and Queen will nudge you every day."}</small>${remindHTML()}</div></div><div class="setr"><div><b>Backup</b><small>${S.bk?`Last backup: ${pd(S.bk).toLocaleDateString("en",{month:"long",day:"numeric"})}.`:"No backup yet."} Your progress is only saved on this phone. Save the file, or send it to Queen.</small></div><div class="bkb"><button class="pri" id="bkup">Back up</button><button id="bkin">Restore</button><input type="file" id="bkfile" accept=".txt,.json,text/plain,application/json" hidden></div></div><div class="setr"><div><b>Sound effects</b><small>Chimes for right and wrong answers</small></div><button class="tgl${S.mute?"":" on"}" data-act="mute" role="switch" aria-checked="${!S.mute}" aria-label="Sound effects"><i></i></button></div><div class="setr"><div><b>Daily goal</b><small>XP to earn each day</small></div><div class="goals">${[[20,"Casual"],[50,"Regular"],[80,"Serious"],[120,"Intense"]].map(([g,n])=>`<button class="gl${S.goal===g?" on":""}" data-goal="${g}">${n}<small>${g} XP</small></button>`).join("")}</div></div></div>`}

const SHOP=[{id:"freeze",name:"Streak freeze",desc:"Protects your streak for one missed day. You can hold 2.",cost:200,art:FREEZE},{id:"boost",name:"XP boost",desc:"Double XP for 30 minutes.",cost:150,art:BOLT}];
const WARD=[
 {id:"top:red",name:"Red jumper",desc:"The classic.",cost:0},{id:"top:lopi",name:"Lopapeysa",desc:"A proper Icelandic wool sweater.",cost:300},{id:"top:north",name:"Northern lights top",desc:"Glows green and purple.",cost:300},
 {id:"top:pink",name:"Heart hoodie",desc:"Soft, pink and full of love.",cost:250},{id:"top:xmas",name:"Christmas jumper",desc:"Gleðileg jól, with a little tree.",cost:250},{id:"top:puffin",name:"Puffin tee",desc:"Lundi approves.",cost:200},
 {id:"top:stripes",name:"Breton stripes",desc:"Very chic, very café.",cost:200},{id:"top:rain",name:"Yellow raincoat",desc:"For real Icelandic weather.",cost:250},{id:"top:football",name:"Iceland jersey",desc:"Áfram Ísland! Húh!",cost:300},
 {id:"top:dress",name:"Lilac dress",desc:"With a little white collar.",cost:350},{id:"top:cardi",name:"Cosy cardigan",desc:"Cream knit over a red top.",cost:250},
 {id:"hair:long",name:"Long hair",desc:"The original.",cost:0},{id:"hair:bob",name:"Bob",desc:"Short, sharp, bangs.",cost:200},{id:"hair:pony",name:"Ponytail",desc:"Ready for anything.",cost:150},
 {id:"hair:buns",name:"Space buns",desc:"Two buns, zero worries.",cost:200},{id:"hair:braids",name:"Braids",desc:"Very Viking.",cost:200},{id:"hair:curly",name:"Curls",desc:"Big, bouncy and fabulous.",cost:250},{id:"hair:pixie",name:"Pixie cut",desc:"Short and cheeky.",cost:200},
 {id:"hc:brown",name:"Brown",desc:"Your natural colour.",cost:0},{id:"hc:blonde",name:"Blonde",desc:"Very Nordic.",cost:150},{id:"hc:ginger",name:"Ginger",desc:"Like a true Viking.",cost:150},
 {id:"hc:black",name:"Black",desc:"Dark as a winter night.",cost:150},{id:"hc:pink",name:"Pink",desc:"Bubblegum queen.",cost:200},{id:"hc:lilac",name:"Lilac",desc:"Northern-lights purple.",cost:200},
 {id:"ear:none",name:"No earrings",desc:"Keeping it simple.",cost:0},{id:"ear:hoops",name:"Gold hoops",desc:"Big hoop energy.",cost:150},{id:"ear:pearls",name:"Pearls",desc:"Elegant and royal.",cost:200},
 {id:"ear:studs",name:"Diamond studs",desc:"A little sparkle.",cost:250},{id:"ear:hearts",name:"Hearts",desc:"From Queen, with love.",cost:150},{id:"ear:stars",name:"Stars",desc:"Twinkle twinkle.",cost:150},
 {id:"ear:snow",name:"Snowflakes",desc:"Frosty and festive.",cost:150},{id:"ear:cherries",name:"Cherries",desc:"Sweet as can be.",cost:150},
 {id:"crown:gold",name:"Gold crown",desc:"The original.",cost:0},{id:"crown:silver",name:"Silver crown",desc:"Ice-queen energy.",cost:200},{id:"crown:rose",name:"Rose-gold crown",desc:"Soft, but still in charge.",cost:200}];
const WCAT=[["top","Outfits"],["hair","Hairstyles"],["hc","Hair colour"],["ear","Earrings"],["crown","Crowns"]],WDEF={top:"red",hair:"long",hc:"brown",ear:"none",crown:"gold"};
const owns=id=>WARD.find(w=>w.id===id).cost===0||S.owned[id];
const wearing=id=>{const[k,v]=id.split(":");return(S.outfit[k]||WDEF[k])===v};
function shop(){app.innerHTML=`<div class="sec"><div class="shead"><h2>Shop</h2><span class="gbal">${GEM}<b>${S.gems}</b></span></div><p class="lead">Earn gems from lessons, quests, chests and achievements.</p>
 ${canRepair()?`<div class="item hl"><span class="iart bigflame cold">${FLAME}</span><div><b>Streak repair</b><p>Bring back your ${S.lost.n}-day streak.</p></div><button class="pri" data-buy="repair">${freeRepair()?"Free":`350 ${GEM}`}</button></div>`:""}
 <h3 class="sh">Power-ups</h3>${SHOP.map(it=>`<div class="item"><span class="iart">${it.art}</span><div><b>${it.name}</b><p>${it.desc}${it.id==="freeze"?` <em>${S.freezes} / 2 equipped</em>`:""}${it.id==="boost"&&boostOn()?` <em>On for ${Math.ceil((S.boostUntil-Date.now())/6e4)} min</em>`:""}</p></div><button data-buy="${it.id}"${it.id==="freeze"&&S.freezes>=2?" disabled":""}>${it.id==="freeze"&&S.freezes>=2?"Full":`${it.cost} ${GEM}`}</button></div>`).join("")}
 <h3 class="sh">Wardrobe</h3><div class="wtop"><span class="wpv big">${JESS(S.outfit)}</span></div>${WCAT.map(([cat,label])=>`<h4 class="wcat">${label}</h4><div class="ward${cat==="ear"?" zoom":""}">${WARD.filter(w=>w.id.startsWith(cat+":")).map(w=>{const[k,v]=w.id.split(":"),pv=JESS(Object.assign({},S.outfit,{[k]:v}));return`<div class="wd${wearing(w.id)?" on":""}"><span class="wpv">${pv}</span><b>${w.name}</b><small>${w.desc}</small><button data-buy="${w.id}"${wearing(w.id)?" disabled":""} class="${owns(w.id)?"":"pri"}">${wearing(w.id)?"Wearing":owns(w.id)?"Wear":`${w.cost} ${GEM}`}</button></div>`}).join("")}</div>`).join("")}</div>`}
function buy(id){const spend=c=>{if(S.gems<c){toast(`You need ${c-S.gems} more gems`);return false}S.gems-=c;inc("spent",c);return true};
 if(id==="repair")return repair();
 if(id==="freeze"){if(S.freezes>=2||!spend(200))return;S.freezes++;toast("Streak freeze equipped")}
 else if(id==="boost"){if(!spend(150))return;giveBoost(30);toast("Double XP for 30 minutes!")}
 else{const w=WARD.find(x=>x.id===id);if(!w)return;if(!owns(id)){if(!spend(w.cost))return;S.owned[id]=1;toast(`${w.name} unlocked`)}const[k,v]=id.split(":");S.outfit[k]=v}
 save();checkAch();render()}
function practice(){const due=WORDS.filter(w=>seen(w)&&st(w).due<=Date.now()).length,gold=Object.keys(S.legend).length;
 app.innerHTML=`<div class="sec"><h2>Practice hub</h2><div class="hub"><a href="#match" class="hc"><b>Word match</b><span>Match ${MG_N} pairs, five at a time. ${due?`${due} word${due===1?"":"s"} due for review come first.`:"Your trickiest words come first."}</span></a><a href="#learn" class="hc gold"><b>Legendary</b><span>${gold} lesson${gold===1?"":"s"} gold. Tap any finished lesson on the path to go Legendary.</span></a><a href="#sounds" class="hc"><b>Sounds</b><span>How Icelandic letters sound</span></a><a href="#words" class="hc"><b>Word list</b><span>All ${WORDS.length} words and phrases, with audio</span></a></div></div>`}

/* ---------- Word match: English on the left, Icelandic on the right. Each match makes way for a new pair. Weak and due words first. ---------- */
let MG=null;const MG_N=15,MG_ROWS=5,MG_WAIT=1300,MG_GAP=250,MG_IN=450;
const mgOk=w=>w.is.split(" ").length<=3&&w.is.length<=22&&w.en.length<=26;
function mgStart(){const now=Date.now(),due=w=>st(w).due<=now?0:1;let pool=shuffle(WORDS.filter(w=>seen(w)&&mgOk(w))).sort((a,b)=>due(a)-due(b)||st(a).box-st(b).box);
 if(pool.length<MG_N)pool=pool.concat(shuffle(LESSONS.filter(l=>!l.review&&unlocked(l)).flatMap(l=>l.words).filter(w=>mgOk(w)&&!pool.includes(w))));
 const q=[],en=new Set,is=new Set;for(const w of pool){const e=w.en.toLowerCase(),i=w.is.toLowerCase();if(en.has(e)||is.has(i))continue;en.add(e);is.add(i);q.push(w);if(q.length>=MG_N)break}
 if(q.length<MG_ROWS){MG={empty:true};return}
 const first=q.slice(0,MG_ROWS);MG={q,next:MG_ROWS,L:shuffle(first),R:shuffle(first),sel:{L:null,R:null},done:0,total:q.length,mistakes:0,ok:new Map,bad:null,nw:new Map,missed:new Set,t0:Date.now()}}
const mgLive=m=>MG===m&&view()==="match"&&!L&&!SP;
function mgTap(side,i){const m=MG,w=m&&m[side][i];if(!w||m.ok.has(w)||m.fin)return;if(side==="L"&&!S.mute)speak(w.is);
 m.sel[side]=m.sel[side]===i?null:i;m.bad=null;const a=m.sel.L,b=m.sel.R;
 if(a!==null&&b!==null){const wl=m.L[a],wr=m.R[b];m.sel={L:null,R:null};
  if(wl===wr){m.ok.set(wl,Date.now());m.done++;beep(true);if(!m.missed.has(wl))grade(wl,true);S.rev++;setTimeout(()=>mgNext(m,wl),MG_WAIT+MG_GAP)}
  else{m.mistakes++;beep(false);m.bad={L:a,R:b};for(const x of[wl,wr])if(!m.missed.has(x)){m.missed.add(x);if(x===wl)grade(x,false)}
   setTimeout(()=>{if(m.bad&&m.bad.L===a&&m.bad.R===b){m.bad=null;if(mgLive(m))render()}},600)}}
 render()}
/* the matched pair leaves; a new pair takes its two slots (never side by side in the same row) */
function mgNext(m,w){if(MG!==m)return;const li=m.L.indexOf(w),ri=m.R.indexOf(w);m.ok.delete(w);const n=m.q[m.next++]||null;m.L[li]=n;m.R[ri]=n;
 if(n){m.nw.set(n,Date.now());if(li===ri){const ks=[0,1,2,3,4].filter(k=>k!==ri&&m.R[k]&&!m.ok.has(m.R[k])&&k!==m.sel.R&&(!m.bad||k!==m.bad.R));if(ks.length){const k=pick(ks);[m.R[ri],m.R[k]]=[m.R[k],m.R[ri]];m.nw.set(m.R[ri],Date.now())}}
  setTimeout(()=>{if(m.nw.size&&[...m.nw.values()].every(t=>Date.now()-t>=MG_IN))m.nw.clear()},MG_IN+50)}
 if(m.done>=m.total)mgFinish(m);if(mgLive(m))render()}
function mgFinish(m){const sec=Math.round((Date.now()-m.t0)/1000),acc=Math.round(m.total/(m.total+m.mistakes)*100),xp=addXp(m.mistakes?10:15),gems=m.mistakes?3:5;S.gems+=gems;inc("matches");practised();save();ev("review",m.total);ev("xp",xp);checkAch();m.fin={sec,acc,xp,gems};beep(true,true);hud();showPop()}
function matchView(){if(!MG)mgStart();const m=MG;
 if(m.empty){app.innerHTML=`<div class="center">${AV}<h2>Nothing to match yet</h2><p>Words show up here once you've met them in a lesson.</p><a class="note" href="#learn">Go to the lessons</a></div>`;return}
 if(m.fin){const f=m.fin,tm=`${Math.floor(f.sec/60)}:${String(f.sec%60).padStart(2,"0")}`;app.innerHTML=`<div class="center">${AV}<h2>${f.acc===100?"Perfect match!":"Vel gert!"}</h2><p>You matched ${m.total} pairs. ${pick(PROUD)}</p><div class="tiles"><div class="stat sx"><b>XP</b><span>${BOLT}${f.xp}</span></div><div class="stat sg"><b>Gems</b><span>${GEM}${f.gems}</span></div><div class="stat sa"><b>Accuracy</b><span>${TARGET}${f.acc}%</span></div><div class="stat stt"><b>Time</b><span>${CLOCK}${tm}</span></div></div><button class="go" id="mgagain" style="min-width:240px">Play again</button><a class="note" href="#practice">Back to practice</a></div>`;return}
 const col=side=>m[side].map((w,i)=>{if(!w)return`<span class="tile mt gone"></span>`;const ok=m.ok.has(w),sl=m.sel[side]===i,bd=m.bad&&m.bad[side]===i;
  const t0=ok?m.ok.get(w):m.nw.get(w),dl=t0?` style="animation-delay:-${Date.now()-t0}ms"`:"";
  return`<button class="tile mt${sl?" sel":""}${ok?" right":""}${bd?" wrong":""}${!ok&&m.nw.has(w)?" nw":""}" data-mg="${side}${i}"${ok?" disabled":""}${dl}>${esc(side==="L"?w.is:w.en)}</button>`}).join("");
 app.innerHTML=`<div class="sec mg"><div class="mghead"><a class="chip" href="#practice" aria-label="Back to practice">‹</a><div class="meter"><i style="width:${m.done/m.total*100}%"></i></div><span class="mgc">${m.done}/${m.total}</span></div><h2>Tap the matching pairs</h2><div class="match mgb"><div>${col("R")}</div><div>${col("L")}</div></div><p class="note">Tap an Icelandic word to hear it.</p></div>`}

function sounds(){app.innerHTML=`<div class="sec"><h2>Icelandic sounds</h2><p class="lead">Stress is always on the first syllable. Tap the speaker to hear an example, and tap it again to hear it slowly.</p><div class="letters">${LETTERS.map(([l,s,e])=>`<div class="lt">${sayBtn(e.replace(/\s*\(.*\)/,""))}<h3>${l}</h3><p>${s}</p><em>${e}</em></div>`).join("")}</div></div>`}
function words(){app.innerHTML=Object.keys(DECKS).map(d=>`<div class="sec"><h2>${esc(d)}</h2><div class="list">${WORDS.filter(w=>w.deck===d).map(w=>`<div class="row"><b>${sayBtn(w.is)}${esc(w.is)}</b><span>${esc(w.en)} <span class="dots">${"●".repeat(st(w).box)}</span></span></div>`).join("")}</div></div>`).join("")+`<p class="note">Dots show how well each word is known.</p>`}

/* ---------- Streak panel ---------- */
let calOff=0;const spop=document.getElementById("spop");
function streakPanel(){const n=curStreak(),done=S.last===today(),d0=new Date(),m=new Date(d0.getFullYear(),d0.getMonth()+calOff,1),y=m.getFullYear(),mo=m.getMonth(),dim=new Date(y,mo+1,0).getDate(),lead=(m.getDay()+6)%7,days=new Set(S.days),fz=new Set(S.frozen),td=today();
 if(S.last&&!days.has(S.last)&&!fz.has(S.last))days.add(S.last);
 const cells=[];for(let i=0;i<lead;i++)cells.push('<span></span>');for(let d=1;d<=dim;d++){const k=y+"-"+(mo+1)+"-"+d;cells.push(`<span class="${days.has(k)?"on":fz.has(k)?"fz":""}${k===td?" td":""}">${d}</span>`)}
 const wk=[];for(let i=6;i>=0;i--){const dt=new Date(Date.now()-i*DAY),k=dstr(dt);wk.push(`<div class="${days.has(k)?"on":fz.has(k)?"fz":""}"><i>${FLAME}</i><small>${"MTWTFSS"[(dt.getDay()+6)%7]}</small></div>`)}
 const msg=done?"Streak extended today. See you tomorrow, Queen!":n?"Do a lesson today to keep your streak alive, Queen!":"Do a lesson today to start a new streak.";
 spop.innerHTML=`<div class="sp"><div class="sph"><div><b>${n}</b><span>day streak</span></div><i class="${done?"lit":""}">${FLAME}</i></div><p class="spm">${msg}</p><div class="wk">${wk.join("")}</div>
 <div class="frz"><span>${FREEZE}</span><div><b>Streak freezes: ${S.freezes} / 2</b><small>Each one covers a missed day automatically.</small></div>${S.freezes<2?`<button data-sbuy="freeze">200 ${GEM}</button>`:""}</div>
 ${canRepair()?`<div class="frz"><span class="bigflame cold">${FLAME}</span><div><b>Repair your ${S.lost.n}-day streak</b><small>${freeRepair()?"Free once a month":"350 gems"}</small></div><button class="pri" data-sbuy="repair">Repair</button></div>`:""}
 <div class="calh"><button id="calP" aria-label="Previous month">‹</button><b>${m.toLocaleString("en",{month:"long",year:"numeric"})}</b><button id="calN" aria-label="Next month"${calOff>=0?" disabled":""}>›</button></div>
 <div class="cal">${["M","T","W","T","F","S","S"].map(x=>`<em>${x}</em>`).join("")}${cells.join("")}</div><p class="legend"><span class="d on"></span>practised <span class="d fz"></span>frozen</p>
 <div class="sps"><div><b>${Math.max(S.best||0,n)}</b><span>longest streak</span></div><div><b>${days.size}</b><span>days practised</span></div><div><b>${sv("freezesUsed")}</b><span>freezes used</span></div></div>
 <button class="pri" id="spClose">Got it</button></div>`}
function toggleStreak(open){const o=open??spop.hidden;spop.hidden=!o;streakBtn.setAttribute("aria-expanded",o);if(o){calOff=0;streakPanel()}}
streakBtn.addEventListener("click",e=>{e.stopPropagation();toggleStreak()});
spop.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("button");if(!b)return;if(b.id==="calP"){calOff--;streakPanel()}else if(b.id==="calN"){calOff++;streakPanel()}else if(b.id==="spClose")toggleStreak(false);else if(b.dataset.sbuy){toggleStreak(false);buy(b.dataset.sbuy);hud()}});
document.addEventListener("click",e=>{const rm=e.target.closest("[data-rem]");if(rm){S.remind=rm.dataset.rem;save();setTimeout(()=>{if(!L&&!SP&&view()==="profile")render()},400)}if(!spop.hidden)toggleStreak(false);if(!e.target.closest(".tw"))hideTip()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!spop.hidden)toggleStreak(false);hideTip()}});

/* ---------- Routing & events ---------- */
const VIEWS={learn,leagues,sections,stories,practice,match:matchView,review:matchView,sounds,words,quests:questsView,profile,shop};
const TAB={sections:"learn",match:"practice",review:"practice",sounds:"practice",words:"practice",shop:"profile"};
const view=()=>VIEWS[location.hash.slice(1)]?location.hash.slice(1):"learn";
function render(){document.body.classList.toggle("inl",!!(L||SP));hud();if(L||SP)document.body.classList.remove("snowy");if(L){saveL();return lessonView()}if(SP)return storyView();const v=view(),t=TAB[v]||v;document.querySelectorAll("#nav a.ni").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+t));VIEWS[v]();side();snowLayer();showPop()}
function home(){clearL();L=null;SP=null;RA.pause();MG=null;if(location.hash&&location.hash!=="#learn")location.hash="learn";else{render();goCur()}}
function leaveStory(){SP=null;RA.pause();clearTimeout(raT);if(location.hash!=="#stories")location.hash="stories";else render();window.scrollTo(0,0)}
app.addEventListener("input",e=>{if(e.target.id==="ti"){L.typed=e.target.value;const c=document.getElementById("chk");if(c)c.disabled=!L.typed.trim()}});
app.addEventListener("change",e=>{if(e.target.id==="bkfile"&&e.target.files[0]){const f=e.target.files[0];e.target.value="";restoreFile(f)}});
app.addEventListener("submit",e=>{e.preventDefault();if(!L||L.checked)return;if(TOUCH())document.activeElement.blur();else check()});
/* While the phone's keyboard is up, the lesson tucks the top bar away so the question, the answer box and Check all fit above it */
if(window.visualViewport){const vv=visualViewport;let full=vv.height;addEventListener("orientationchange",()=>{full=0});
 const kbUp=()=>{const typing=!!(document.activeElement&&/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName));if(!typing)full=vv.height;else full=Math.max(full,innerHeight*.6);
 const up=!!(L&&!L.checked&&typing&&document.activeElement.id==="ti"&&vv.height<full*.82);
 if(up!==document.body.classList.contains("kbup")){document.body.classList.toggle("kbup",up);if(up)window.scrollTo(0,0)}};
 vv.addEventListener("resize",kbUp);document.addEventListener("focusout",()=>setTimeout(kbUp,400));document.addEventListener("focusin",()=>setTimeout(kbUp,400))}
/* the special-letter buttons type into the box without closing the keyboard */
app.addEventListener("mousedown",e=>{if(e.target.closest&&e.target.closest(".keys button"))e.preventDefault()});
app.addEventListener("click",e=>{if(popNode&&!L&&!SP&&!e.target.closest(".npop,.node")){popNode=null;render();if(!e.target.closest("button,#card"))return}
 const b=e.target.closest("button,#card");if(!b||b.disabled)return;const d=b.dataset;
 if(d.tw){e.stopPropagation();return showTip(b)}
 if(d.go)return startLesson(d.go);
 if(d.vs!==undefined){viewSec=+d.vs;popNode=null;if(location.hash==="#learn"||!location.hash)render();else location.hash="learn";goCur();return}
 if(d.guide!==undefined)return guide(+d.guide);
 if(d.act==="mute"){S.mute=!S.mute;save();return render()}
 if(d.goal){S.goal=+d.goal;save();return render()}
 if(b.id==="skip")return skip();
 if(b.id==="nolis")return noListen();
 if(b.id==="rec")return recToggle();
 if(b.id==="mine")return playMine();
 if(b.id==="nospk")return noSpeak();
 if(d.love)return openLove(d.love);
 if(b.id==="bkup")return backup();
 if(b.id==="bkin")return document.getElementById("bkfile").click();
 if(d.share!==undefined)return shareRecap(d.share||wkey());
 if(d.sec!==undefined){const k=+d.sec;openSec.has(k)?openSec.delete(k):openSec.add(k);return render()}
 if(d.say!==undefined){e.stopPropagation();const now=Date.now(),sl=d.say===lastSay&&now-lastAt<4000&&!lastSlow;lastSay=d.say;lastAt=now;lastSlow=sl;speak(d.say,sl,d.v);return}
 if(d.slow!==undefined){e.stopPropagation();lastSay=d.slow;lastAt=Date.now();lastSlow=true;speak(d.slow,true,d.v);return}
 if(d.l){popNode=popNode===d.l?null:d.l;return render()}
 if(d.j!==undefined)return startJump(+d.j);
 if(d.lg)return startLesson(d.lg,"legend");
 if(d.c)return openChest(d.c);
 if(d.st)return startStory(d.st,"st");
 if(d.ra)return startStory(d.ra,"ra");
 if(d.buy)return buy(d.buy);
 if(d.sq){const[i,o]=d.sq.split(":").map(Number);return answerSQ(i,o)}
 if(d.tr!==undefined){const k=isNaN(d.tr)?d.tr:+d.tr;SP.en.has(k)?SP.en.delete(k):SP.en.add(k);return render()}
 if(b.id==="snext"){if(SP.n>=SP.items.length)return finishStory();SP.n++;SP.anim=true;setTimeout(()=>{if(SP)SP.anim=false},50);const it=SP.items[SP.n-1];if(it.c&&!S.mute)speak(it.is,false,CAST[it.c].voice);return render()}
 if(b.id==="rplay"){if(SP.playing){SP.playing=false;RA.pause();return render()}return raPlay()}
 if(b.id==="rback"){if(SP.n>0&&!SP.playing)SP.n--;else if(SP.playing){RA.currentTime=0;return}return raPlay()}
 if(b.id==="rnext"){SP.n++;return raPlay()}
 if(b.id==="squit")return leaveStory();
 if(b.id==="sdone")return leaveStory();
 if(b.id==="home")return home();
 if(b.id==="quit"){L.quit=true;return render()}
 if(b.id==="stay"){L.quit=false;return render()}
 if(b.id==="chk")return check();
 if(b.id==="cont")return next();
 if(b.id==="expl"){L.expl=true;return render()}
 if(b.id==="xok"){L.expl=false;return render()}
 if(d.o!==undefined){L.sel=+d.o;return render()}
 if(d.k){const i=document.getElementById("ti"),s=i.selectionStart??i.value.length,en=i.selectionEnd??s;i.value=i.value.slice(0,s)+d.k+i.value.slice(en);L.typed=i.value;document.getElementById("chk").disabled=false;i.focus();i.setSelectionRange(s+1,s+1);return}
 if(d.b!==undefined){L.built.push(+d.b);return render()}
 if(d.u!==undefined){L.built.splice(+d.u,1);return render()}
 if(d.m)return matchTap(d.m[0],+d.m.slice(1));
 if(d.mg)return mgTap(d.mg[0],+d.mg.slice(1));
 if(b.id==="mgagain"){MG=null;return render()}});
document.getElementById("gemBtn").addEventListener("click",()=>{if(L||SP)return;location.hash="shop"});
document.addEventListener("keydown",e=>{if(!modal.hidden)return;
 if(SP&&!SP.fin&&e.key==="Enter"){const n=document.getElementById("snext")||document.getElementById("rnext");if(n&&!n.disabled){e.preventDefault();n.click()}return}
 if(L){if(L.quit||L.fin||L.fail)return;const s=L.steps[L.i];
  if(e.key==="Enter"&&e.target.id==="ti"){e.preventDefault();if(L.checked)next();else if(TOUCH())e.target.blur();else check();return}
  if(L.expl&&(e.key==="Enter"||e.key==="Escape")){e.preventDefault();L.expl=false;return render()}
  if(e.key==="Enter"&&!e.target.closest("form")){e.preventDefault();if(L.checked||s.t==="intro")next();else check()}
  else if(L.checked&&e.key==="Enter"){e.preventDefault();next()}
  else if((s.o||s.g)&&!L.checked&&/^[1-4]$/.test(e.key)&&+e.key<=(s.o||s.g.o).length&&!e.target.closest("input")){L.sel=+e.key-1;render()}
  return}
 if(view()!=="match"||!MG||!MG.L||MG.fin||e.target.closest("input,select")||!/^[0-9]$/.test(e.key))return;
 const k=+e.key;if(k>=1&&k<=5)mgTap("R",k-1);else mgTap("L",(k+4)%10)});
window.addEventListener("hashchange",()=>{L=null;SP=null;MG=null;popNode=null;RA.pause();render();goCur();offerL()});
/* tapping Home while already on the path brings her back to her lesson */
document.getElementById("nav").addEventListener("click",e=>{const a=e.target.closest("a.ni");if(a&&a.getAttribute("href")==="#learn"&&view()==="learn"&&!L&&!SP){viewSec=curSec();popNode=null;render();goCur(true)}});
setInterval(()=>{if(!L&&!SP)hud()},30e3);
document.addEventListener("visibilitychange",()=>{if(!document.hidden){settle();lgSettle();lostPop();if(!L&&!SP)render()}});

/* ---------- Start ---------- */
settle();quests();lgSettle();
if(FIRST3){checkAch(true);S.gems+=250;S.freezes=Math.max(S.freezes,1);save();
 pop({art:JESS(S.outfit),title:"Velkomin, Queen!",body:"The new Íslenska is here: gems, quests, stories, radio, Legendary lessons, achievements and your own avatar. Queen left you a gift: <b>250 gems and a streak freeze</b>.",btns:[["ok","Let's go!","pri"]],sound:false})}
lostPop();loveCheck();offerL();render();goCur();
try{if(sessionStorage.getItem("isl-restored")){sessionStorage.removeItem("isl-restored");setTimeout(()=>toast("Progress restored. Welcome back, Queen!"),400)}}catch(e){}
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}
/* Christmas opening screen: shown once, the first time she opens this version. */
if(!S.xmas26){const x=document.createElement("div");x.id="xmas";
 const flakes=Array.from({length:36},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:-${(i*0.73)%9}s;animation-duration:${7+(i*1.3)%6}s;font-size:${10+(i*7)%16}px">❄</i>`).join("");
 x.innerHTML=`<div class="xsnow">${flakes}</div><div class="xin"><p class="xtop">Frá Queen, með ást</p><h1>Gleðileg jól,<br>Jessica!</h1><p class="xen">Merry Christmas! This is your very own Icelandic app.</p>
 <div class="xpair"><div class="xc a">${CHAR.queen()}</div><span class="xh">❤</span><div class="xc b">${CHAR.jess()}</div></div>
 <button class="pri" id="xgo">Opna gjöfina</button><small class="xs2">Open your present</small></div>`;
 document.body.appendChild(x);
 document.getElementById("xgo").onclick=()=>{S.xmas26=1;save();try{speak("Gleðileg jól, Jessica!",false,"queen")}catch(e){}x.classList.add("out");setTimeout(()=>x.remove(),1300)}}
try{if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{})}catch(e){}
}
