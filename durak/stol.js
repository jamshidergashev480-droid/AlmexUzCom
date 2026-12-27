/* Padshax Games: menyu, stollar, botlar va do'stlar bilan o'yin. Qoidalar oyin.js, o108.js, taxta.js ichida. Ikki xil o'yin: botlar bilan (shu telefonda) va do'stlar bilan (onl: stolni server boshqaradi, men doim 0-joydaman). */
(()=>{
const K=Kozyol, G=O108, $=id=>document.getElementById(id), T=window.Telegram&&window.Telegram.WebApp;
const MEN=0, SAQLAR={kozyol:"kozyol:1","108":"108:1",shashka:"shashka:1",shaxmat:"shaxmat:1"}, NOMI={kozyol:"Kozyol","108":"108",shashka:"Shashka",shaxmat:"Shaxmat"}, BOT=["Sardor","Zafar","Jasur"];
const NOM={S:"qarg'a",C:"chillik",D:"g'isht",H:"toppon"}, QN={J:"valet",Q:"dama",K:"qirol",A:"tuz"};
const SHAKL={
  H:"M50 90C22 66 8 50 8 32 8 18 18 9 30 9c9 0 16 5 20 13 4-8 11-13 20-13 12 0 22 9 22 23 0 18-14 34-42 58z",
  D:"M50 5 85 50 50 95 15 50z",
  S:"M50 6C40 24 10 38 10 60c0 12 9 20 20 20 7 0 13-3 16-8-1 10-4 16-10 21h28c-6-5-9-11-10-21 3 5 9 8 16 8 11 0 20-8 20-20C90 38 60 24 50 6z",
  C:"M50 7c-12 0-21 9-21 21 0 6 2 11 6 14-3-1-5-1-7-1C16 41 7 50 7 61s9 20 21 20c8 0 14-4 18-10-1 10-4 17-10 22h28c-6-5-9-12-10-22 4 6 10 10 18 10 12 0 21-9 21-20s-9-20-21-20c-2 0-4 0-7 1 4-3 6-8 6-14C71 16 62 7 50 7z"};
const TOJ={K:"M4 44 0 12l14 12L30 2l16 22 14-12-4 32z", Q:"M6 44 2 16l12 12 7-20 9 18 9-18 7 20 12-12-4 28z", J:"M4 44V26c10 4 16-2 18-14 8 8 22 10 34 4-6 8-4 18 0 28z"};
const svg=(d,v="0 0 100 100")=>`<svg viewBox="${v}" aria-hidden="true"><path d="${d}"/></svg>`;
const ayt=k=>NOM[K.mast(k)]+" "+(QN[K.qiy(k)]||K.qiy(k));
const el=(t,c,m)=>{ const e=document.createElement(t); if(c) e.className=c; if(m!=null) e.textContent=m; return e; };
const saqla=()=>{ if(!onl) try{ const k=SAQLAR[tur]; o?localStorage.setItem(k,JSON.stringify(o)):localStorage.removeItem(k); }catch(e){} };
const {chal,tit,soz}=Tovush;

function karta(k,teg="div",kz){
  const e=el(teg,"karta");
  if(!k){ e.classList.add("orqa"); if(teg==="div") e.setAttribute("aria-label","yopiq karta"); return e; }
  const m=K.mast(k), q=K.qiy(k); if("DH".includes(m)) e.classList.add("rq");
  e.setAttribute("aria-label",ayt(k)+(kz===m?", kozir":"")); if(teg==="div") e.setAttribute("role","img");
  e.innerHTML=`<span class="bur">${q}${svg(SHAKL[m])}</span>`+
    (TOJ[q]?`<span class="surat">${svg(TOJ[q],"0 0 60 46")}${svg(SHAKL[m])}</span>`:`<span class="orta">${svg(SHAKL[m])}</span>`)+(kz===m?'<i class="kzb"></i>':"");
  return e;
}

const WS="wss://api.almexuz.com/dasturxon/oyin/ws", BOTIM="PadshaxGame";
let onl=null, ws=null, ulan=0, yuborildi=false, tanN=2;
let tur="kozyol";                                   // menyuda tanlangan o'yin
const b108=()=>!!o&&o.tur==="108", bT=()=>!!o&&Taxta.bor(o.tur), turT=()=>Taxta.bor(tur);
let o=null, tan=[], soat=0, kutish=null, molVaqti=false;
const ism=p=>p===MEN?"Siz":onl?onl.joylar[p].ism:BOT[p-1];
const JOY={2:["past","tepa"],3:["past","chap","ong"],4:["past","chap","tepa","ong"]};
const joy=p=>JOY[o.n][p];
const tarafNomi=t=>o.n===4?(t===0?"Biz":"Ular"):ism(t);
const keyin=(ms,f)=>{ clearTimeout(soat); soat=setTimeout(f,ms); };

/* qo'ldagi kartalar: tugmalar qayta yasalmaydi, surilgani silliq siljiydi, yangi suzilgani kolodadan uchib keladi */
function qolChiz(q,bosildi,holati){
  const Q=$("qol"), yotiq=innerWidth>=640&&innerHeight<=540, keng=yotiq?Math.max(240,Math.min(312,Q.clientWidth||312)):Math.min(620,$("oyin").clientWidth-28), qat=q.length>9?2:1, bir=Math.ceil(q.length/qat)||1, boy=innerHeight<610?66:innerHeight>820?innerWidth>700?112:92:80, w=Math.min(qat>1?boy*.84:boy,(keng-27)/4);
  Q.classList.toggle("overfull",bir>1&&(keng-w)/(bir-1)<28);
  Q.style.setProperty("--w",w+"px"); Q.style.setProperty("--s",(bir>1?Math.min(9,(keng-w)/(bir-1)-w):0)+"px");
  const eski=new Map([...Q.querySelectorAll(".karta")].map(e=>[e.dataset.k,e])), joyi=new Map([...eski].map(([k,e])=>[k,e.getBoundingClientRect()])), yangi=[];
  while(Q.children.length<qat) Q.append(el("div","qator")); while(Q.children.length>qat) Q.lastChild.remove();
  eski.forEach((e,k)=>{ if(!q.includes(k)) e.remove(); });
  q.forEach((k,i)=>{
    const R=Q.children[i/bir|0], kz=b108()?null:o.kozir; let e=eski.get(k); if(!e||e.dataset.kz!==String(kz)){ if(e) e.remove(); e=karta(k,"button",kz); e.type="button"; e.dataset.k=k; e.dataset.kz=kz; if(!joyi.has(k)) yangi.push(e); }
    if(R.children[i%bir]!==e) R.insertBefore(e,R.children[i%bir]||null);
    const h=holati(k); e.classList.toggle("tan",h===1); e.classList.toggle("xira",h===2); e.setAttribute("aria-pressed",h===1); e.onclick=()=>bosildi(k);
  });
  if(kamHarakat) return;
  eski.forEach((e,k)=>{ if(!e.isConnected) return; const a=joyi.get(k), z=e.getBoundingClientRect(), dx=a.left-z.left; if(Math.abs(dx)>2&&!e.getAnimations().some(x=>x.id==="suz")) e.animate([{transform:`translateX(${dx}px)`},{transform:"none"}],{duration:220,easing:"cubic-bezier(.2,.8,.3,1)"}); });
  yangi.forEach((e,i)=>{ e.animate([{transform:"translateY(-150px) rotate(-14deg) scale(.55)",opacity:0},{transform:"none",opacity:1}],{duration:320,delay:i*70,easing:"cubic-bezier(.2,.8,.3,1)",fill:"backwards",id:"suz"}); });
  if(yangi.length>2) chal("suz");
}
const kamHarakat=matchMedia("(prefers-reduced-motion:reduce)").matches;
// navbat menga o'tganda bir marta ovoz beradi
let oldinMen=false;
function navbatim(h){ if(h&&!oldinMen){ chal("navbat"); tit("medium"); } oldinMen=h; $("oyin").classList.toggle("menda",h); }

/* chizish */
function chiz(yangi=-1){
  $("record").hidden=!bT(); $("oyin").classList.toggle("taxtali",bT()); if(bT()) return chizT();
  if(b108()) return chiz108();
  $("stol").classList.remove("y108");
  $("hisob").replaceChildren(...o.jarima.map((x,t)=>{ const d=el("div"); d.append(el("span","",tarafNomi(t))); const b=el("b","",x); b.append(el("small","","/12")); d.append(b); return d; }));
  const kol=$("koloda"); kol.replaceChildren();
  if(o.koloda.length){ kol.append(karta(o.kozirKarta)); if(o.koloda.length>1){ const y=karta(); y.append(el("i","",o.koloda.length)); y.setAttribute("aria-label","kolodada "+o.koloda.length+" ta karta"); kol.append(y); } }
  else { const z=el("div","kz","Kozir"); z.insertAdjacentHTML("beforeend",svg(SHAKL[o.kozir]).replace("<path",`<path class="${"DH".includes(o.kozir)?"rq":"rr"}"`)); z.setAttribute("aria-label","Kozir "+NOM[o.kozir]); kol.append(z); }
  $("joylar").replaceChildren(...[...Array(o.n).keys()].filter(p=>p!==MEN).map(p=>{
    const d=el("button","joy"+(o.navbat===p&&o.stol.length<o.n&&!o.tugadi?" navbat":"")); d.dataset.j=joy(p); d.dataset.p=p; d.onclick=()=>D.odamOyna(p);
    const h=[...ism(p)][0]; d.append(el("div","rasm",h),el("b","",ism(p))); if(onl&&onl.joylar[p].uzoqda) d.classList.add("uzoq");
    d.append(el("span","",onl&&onl.joylar[p].uzoqda?"uzoqda":onl&&onl.joylar[p].bot&&!(o.n===4&&p===2)?"bot":o.n===4&&p===2?"sherigingiz":"olgan: "+o.olgan[K.taraf(o,p)])); return d; }));
  const m=$("maydon"); m.className=""; delete m.dataset.g;
  m.replaceChildren(...o.stol.map((x,i)=>{ const d=el("div","tashlam"+(i===o.eng?" eng":"")+(i===yangi?" yangi":"")); d.dataset.j=joy(x.p); d.append(...x.k.map(k=>karta(x.urdi?k:null))); return d; }));
  if(yangi>=0) chal("karta"); if(onl) D.belgila();
  chizQol();
}
const menda=()=>!o.tugadi&&o.stol.length<o.n&&o.navbat===MEN&&!molVaqti&&!(!onl&&!molRad&&K.molodka(o)>0)&&!yuborildi&&!(onl&&onl.mol)&&!(onl&&onl.avto);
const engK=()=>o.stol[o.eng].k;
function tartib(a){ return [...a].sort((x,y)=>(K.mast(x)===o.kozir)-(K.mast(y)===o.kozir)||K.MAST.indexOf(K.mast(x))-K.MAST.indexOf(K.mast(y))||K.kuch(x)-K.kuch(y)); }
function chizQol(){
  if(bT()) return;
  if(b108()) return chizQol108();
  const navb=menda(), kerak=navb&&o.stol.length?engK().length:0;
  const uradigan=kerak?new Set(K.toplam(o.qollar[MEN],kerak).filter(t=>K.juftla(t,engK(),o.kozir)).flat()):null;
  navbatim(navb||molVaqti);
  qolChiz(tartib(o.qollar[MEN]),bos,k=>tan.includes(k)?1:navb&&(!kerak?tan.length&&K.mast(tan[0])!==K.mast(k):!tan.length&&uradigan.size&&!uradigan.has(k))?2:0);
  const a=$("amal"); a.replaceChildren(); let h="";
  const tugma=(m,f,yoq,asos)=>{ const b=el("button","btn"+(asos?" asosiy":""),m); b.disabled=yoq; b.onclick=f; a.append(b); };
  if(onl&&onl.avto&&!o.tugadi){ h="O'rningizga bot o'ynayapti"; tugma("Qaytdim",()=>jonat({t:"bor"}),false,true); }
  else if(molVaqti){ h="4 ta bir xil mast! Navbatsiz yurasizmi?"; tugma("Molodka!",()=>{ molVaqti=false; if(onl){ jonat({t:"mol",ha:true}); chizQol(); } else molodka(MEN); },false,true); tugma("Yo'q",molYoq,false); }
  else if(navb&&!kerak){ h="Siz yurasiz: bir mastdan 1 yoki ko'proq karta"; tugma(tan.length>1?`Yurish (${tan.length} ta)`:"Yurish",()=>harakat("yur"),!tan.length,true); }
  else if(navb){
    const bor=tan.length===kerak, ur=bor&&!!K.juftla(tan,engK(),o.kozir), meniki=o.n===4&&K.taraf(o,o.stol[o.eng].p)===0;
    h=!uradigan.size?`Ura olmaysiz, ${kerak} ta karta tashlang`:meniki?`Sherigingiz oldinda. ${kerak} ta karta tanlang`:`${kerak} ta karta bilan uring yoki tashlang`;
    if(bor&&!ur&&uradigan.size) h="Bu karta bilan ura olmaysiz";
    tugma("Yopiq tashlash",()=>harakat("javob",false),!bor,!uradigan.size);
    if(uradigan.size) tugma("Urish",()=>harakat("javob",true),!ur,true);
  }
  else if(!o.tugadi) h=o.stol.length===o.n?o.stol[o.eng].p===MEN?"Siz oldingiz":ism(o.stol[o.eng].p)+" oldi":onl&&onl.mol?"Bir soniya…":o.navbat===MEN?"":`${ism(o.navbat)} o'ylayapti`;
  holat=h; vaqt();
}
const joyEl=p=>$("kutish").hidden?bT()?$(p===MEN?"menQ":"raqibQ").querySelector(".rasm"):(p===MEN?$("holat"):document.querySelector(`#joylar .joy[data-p="${p}"] .rasm`)):document.querySelector(`#kJoy>:nth-child(${p+1}) .rasm`);
let D;
let holat="";
let tikdi=0;
function vaqt(){
  const q=onl&&onl.gacha&&!o.tugadi?Math.max(0,(onl.gacha-Date.now())/1000):0, s=Math.ceil(q), men=o.navbat===MEN&&!(onl&&onl.avto);
  $("holat").textContent=holat; $("chiziq").style.transform=`scaleX(${Math.min(1,q/30)})`; $("chiziq").classList.toggle("oz",q>0&&q<=7);
  if(men&&s&&s<=5&&tikdi!==s) chal("tik"); tikdi=s;
}
setInterval(()=>{ if(onl&&o&&!bT()&&!$("oyin").hidden) vaqt(); },500);
function bos(k){
  if(!menda()) return; tit(); chal("bos");
  if(tan.includes(k)) tan=tan.filter(x=>x!==k);
  else if(!o.stol.length) tan=tan.length&&K.mast(tan[0])!==K.mast(k)?[k]:[...tan,k];
  else { const s=engK().length; tan=s===1?[k]:tan.length<s?[...tan,k]:[...tan.slice(1),k]; }
  chizQol();
}
function harakat(t,ur){
  if(!menda())return;
  if(onl){ if(move({t,k:tan,ur})){ yuborildi=true; tan=[]; tit("medium"); chizQol(); } return; }
  t==="yur"?K.yur(o,MEN,tan):K.javob(o,MEN,tan,ur); tan=[]; tit("medium"); saqla(); chiz(o.stol.length-1); qadam(); }
function xabar(m){ const x=$("xabar"); x.textContent=m; x.classList.add("bor"); clearTimeout(kutish); kutish=setTimeout(()=>x.classList.remove("bor"),1300); }

/* o'yin yurishi */
let molRad=false;
function qadam(){
  if(!o||onl) return;
  if(bT()) return qadamT();
  if(b108()) return qadam108();
  if(o.tugadi) return keyin(350,natija);
  if(o.stol.length===o.n) return keyin(1150,()=>{
    const m=$("maydon"); m.dataset.g=joy(o.stol[o.eng].p); m.className="ket"; chal("yig"); botGap(o.stol[o.eng].p);
    keyin(400,()=>{ K.yig(o); molRad=false; saqla(); chiz(); qadam(); }); });
  if(!o.stol.length&&!molRad){
    const p=K.molodka(o);
    if(p===MEN){ molVaqti=true; chizQol(); tit("heavy"); return keyin(8000,molYoq); }
    if(p>0){ holat="Molodka · "+ism(p); vaqt();return keyin(570,()=>molodka(p)); }
  }
  if(o.navbat===MEN) return chizQol();
  keyin(o.stol.length?800:1000,()=>{ K.botYur(o,o.navbat); saqla(); chiz(o.stol.length-1); qadam(); });
}
function molYoq(){ molVaqti=false; if(onl){ jonat({t:"mol"}); return chizQol(); } molRad=true; chizQol(); qadam(); }
function molodka(p){ clearTimeout(soat); tan=[]; K.molodkaYur(o,p); xabar(ism(p)+": Molodka!"); saqla(); chiz(0); qadam(); }

/* ---- 108 ---- */
const QOIDA108=["36 ta karta, har kimga 4 tadan. Stoldagi karta bilan masti yoki qiymati bir xil karta qo'yiladi.",
  "Karta yo'q bo'lsa, kolodadan bitta olinadi. U ham tushmasa, navbat o'tadi.",
  "6: keyingi odam 1 ta oladi va yurmaydi.","7: 2 ta oladi va yurmaydi. O'zida 7 bo'lsa, qaytaradi, keyingisi 4 ta oladi.",
  "8: ustiga o'zingiz yana bitta qo'yasiz. Yo'q bo'lsa, topilguncha olasiz.","Tuz: keyingi odam o'tkazib yuboriladi.",
  "Dama: xohlagan kartaning ustiga tushadi, mastni siz tanlaysiz.","Qarg'a qiroli: keyingi odam 5 ta oladi va yurmaydi.",
  "Kimdir qutulsa, qolganlarga qo'lidagi ochko yoziladi: tuz 11, 10 lik 10, 8, 7, 6 o'z qiymati, qirol 4, dama 3, valet 2, 9 lik 0.",
  "108 dan oshgan chiqib ketadi. Roppa-rosa 108 bo'lsa, 0 ga tushadi. Oxirida qolgan yutadi."];
const men108=()=>!o.tugadi&&o.navbat===MEN&&!yuborildi&&!(onl&&onl.avto)&&!o.chetda[MEN];
const tamom108=()=>G.golib(o)>=0||(!onl&&o.tugadi&&o.chetda[MEN]);
const YON={past:[0,120],tepa:[0,-120],chap:[-130,0],ong:[130,0]};
function voqea108(){
  const v=o.voqea; if(!v) return "";
  const m=v.p===MEN;
  return v.t==="oldi"&&v.s?(m?"Siz ":ism(v.p)+" ")+v.s+" ta "+(m?"oldingiz":"oldi"):v.t==="mast"?(m?"Siz":ism(v.p))+": mast "+NOM[v.m]:m?"Siz o'tkazdingiz":ism(v.p)+" o'tkazdi";
}
function chiz108(yangi=true){
  $("stol").classList.add("y108");
  const d=el("div"); d.append(el("span","","Siz")); const b=el("b","",o.ochko[MEN]); b.append(el("small","","/108")); d.append(b); $("hisob").replaceChildren(d);
  $("koloda").replaceChildren();
  $("joylar").replaceChildren(...[...Array(o.n).keys()].slice(1).map(p=>{
    const e=el("button","joy"+(o.navbat===p&&!o.tugadi?" navbat":"")+(o.chetda[p]?" chet":"")); e.dataset.j=joy(p); e.dataset.p=p; e.onclick=()=>D.odamOyna(p);
    const uz=onl&&onl.joylar[p].uzoqda; if(uz) e.classList.add("uzoq");
    e.append(el("div","rasm",[...ism(p)][0]),el("b","",ism(p)),el("span","",o.chetda[p]?"chiqdi":uz?"uzoqda":o.qollar[p].length+" ta karta"),el("span","","hisob "+o.ochko[p])); return e; }));
  const u=el("div","uyum"), kol=el("button","karta orqa"), y=men108(), bor=y&&o.qollar[MEN].some(k=>G.mumkin(o,k));
  kol.disabled=!y||o.oldi||bor&&!o.jarim; kol.type="button"; kol.append(el("i","",o.koloda.length)); kol.setAttribute("aria-label","Kolodadan olish, "+o.koloda.length+" ta"); if(y&&!bor&&!o.oldi) kol.classList.add("olin"); kol.onclick=()=>{ if(men108()&&!o.oldi&&(!bor||o.jarim)) yur108({t:"ol"}); };
  const us=el("div","ustki"), k=karta(G.ust(o)); us.append(k);
  if(yangi&&o.yurdi){ const [x,z]=YON[joy(o.yurdi.p)]; k.style.setProperty("--x",x+"px"); k.style.setProperty("--y",z+"px"); k.classList.add("yangi"); }
  if(o.mastT){ const m=el("div","mastb"+("DH".includes(o.mastT)?" rq":"")); m.innerHTML=svg(SHAKL[o.mastT]); m.setAttribute("role","img"); m.setAttribute("aria-label","Mast: "+NOM[o.mastT]); us.append(m); }
  u.append(kol,us);
  const v=voqea108(); $("maydon").className=""; $("maydon").replaceChildren(u,...(v?[el("div","voq",v)]:[]));
  if(yangi&&o.vn!==songgiVn){ if(o.yurdi) chal("karta"); if(o.voqea&&o.voqea.t==="oldi"&&o.voqea.s) setTimeout(()=>chal(o&&o.voqea&&o.voqea.p===MEN&&o.voqea.s>1?"jazo":"ol"),o.yurdi?200:0); } songgiVn=o.vn;
  if(onl) D.belgila();
  chizQol108();
}
let songgiVn=-1;
function chizQol108(){
  const y=men108(), q=[...o.qollar[MEN]].sort((a,b)=>G.MAST.indexOf(a[0])-G.MAST.indexOf(b[0])||G.KUCH.indexOf(G.qiy(a))-G.KUCH.indexOf(G.qiy(b)));
  navbatim(y);
  qolChiz(q,k=>{ if(!men108()||!G.mumkin(o,k)) return; tit(); if(tan[0]===k&&G.qiy(k)!=="Q") return yur108({t:"qoy",k}); tan=tan[0]===k?[]:[k]; if(tan.length) chal("bos"); chizQol108(); },k=>tan[0]===k?1:y&&!G.mumkin(o,k)?2:0);
  const a=$("amal"); a.replaceChildren(); let h="";
  const tg=(m,f,yoq,asos)=>{ const b=el("button","btn"+(asos?" asosiy":""),m); b.disabled=yoq; b.onclick=f; a.append(b); return b; };
  if(onl&&onl.avto&&!o.tugadi){ h="O'rningizga bot o'ynayapti"; tg("Qaytdim",()=>jonat({t:"bor"}),false,true); }
  else if(o.chetda[MEN]&&!o.tugadi) h="Siz chiqdingiz, tomosha qilyapsiz";
  else if(y&&tan.length&&G.qiy(tan[0])==="Q"){
    h="Qaysi mast bo'lsin?";
    for(const m of G.MAST){ const b=tg("",()=>yur108({t:"qoy",k:tan[0],m}),false); b.className="btn mb"+("DH".includes(m)?" rq":""); b.innerHTML=svg(SHAKL[m]); b.setAttribute("aria-label",NOM[m]); }
  }
  else if(y){
    const bor=G.bor(o,MEN), qoy=()=>tg("Qo'yish",()=>yur108({t:"qoy",k:tan[0]}),!tan.length,true);
    if(o.jarim){ h=bor?`7 qo'ying yoki ${o.jarim} ta oling`:`${o.jarim} ta karta olasiz`; tg(o.jarim+" ta olish",()=>yur108({t:"ol"}),false,!bor); if(bor) qoy(); }
    else if(o.yopish){ h=bor?"8 ni yoping":"8 ni yopish uchun karta oling"; if(!bor) tg("Kolodadan olish",()=>yur108({t:"ol"}),false,true); else qoy(); }
    else if(o.oldi){ h="Endi qo'ying yoki o'tkazing"; tg("O'tkazish",()=>yur108({t:"otkaz"}),false); qoy(); }
    else { h=bor?"Sizning navbatingiz":"Tushadigan karta yo'q"; if(!bor)tg("Kolodadan olish",()=>yur108({t:"ol"}),false,true); else qoy(); }
  }
  else if(!o.tugadi) h=o.navbat===MEN?"":`${ism(o.navbat)} o'ylayapti`;
  holat=h; vaqt();
}
function yur108(b){
  if(onl){ if(move(b)){ yuborildi=true; tan=[]; tit("medium"); chizQol108(); } return; }
  try{ G.harakat(o,MEN,b); }catch(e){ return chiz108(false); }
  tan=[]; tit("medium"); saqla(); chiz108(); qadam108();
}
function qadam108(){
  if(o.tugadi) return keyin(900,natija);
  if(o.navbat===MEN){ return; }
  keyin(1300,()=>{ G.botYur(o,o.navbat); saqla(); chiz108(); qadam108(); });
}
function natija108(){
  const N=o.natija, g=G.golib(o), tamom=tamom108(), kim=p=>p===MEN?"Siz":ism(p);
  const s=g>=0?(g===MEN?"Siz yutdingiz!":ism(g)+" yutdi"):N.tugatgan===MEN?"Siz qutuldingiz!":N.tugatgan<0?"Karta tugadi":ism(N.tugatgan)+" qutuldi";
  let p=[N.chiqdi.length&&(N.chiqdi.length===1&&N.chiqdi[0]===MEN?"108 dan oshdingiz, o'yindan chiqdingiz.":N.chiqdi.map(kim).join(", ")+" 108 dan oshdi, chiqdi."),N.nol.length&&N.nol.map(kim).join(", ")+": roppa-rosa 108, hisob 0 ga tushdi!",onl&&!tamom&&"Keyingi o'yin o'zi ham boshlanadi."].filter(Boolean).join(" ");
  bayram(g>=0?(g===MEN?2:-1):N.tugatgan===MEN?1:N.chiqdi.includes(MEN)?-1:0);
  const t=el("table"), h=el("tr"); ["","Qo'lida","Hisob"].forEach(x=>h.append(el("th","",x))); t.append(h);
  [...Array(o.n).keys()].sort((a,b)=>o.chetda[a]-o.chetda[b]||o.ochko[a]-o.ochko[b]).forEach(i=>{ const r=el("tr"), yan=!o.chetda[i]||N.chiqdi.includes(i); r.append(el("td","",kim(i)),el("td",N.q[i]?"j":"",yan?(N.q[i]?"+"+N.q[i]:"0"):""),el("td",i===g?"och":"",o.chetda[i]?o.ochko[i]+", chiqdi":o.ochko[i]+"/108")); t.append(r); });
  const n=o.n;
  oyna(el("h2","",s),...(p?[el("p","",p)]:[]),t,
    onl?onlTugma(g>=0):tamom?tugma("Yangi o'yin",()=>{ yop(); boshla(n); },true):tugma("Keyingi o'yin",()=>{ yop(); G.suz(o); saqla(); chiz108(false); qadam108(); },true),
    tugma("← Orqaga",()=>{ if(onl) return chiqish(); if(tamom){ o=null; saqla(); } menyu(); }));
  oynaTur="natija";
}

// natija bir marta nishonlanadi (server holatni qayta yuborsa ham)
let nishon="";
function bayram(d){
  const k=(onl?onl.kod:"b")+":"+o.qol+":"+(o.jarima||o.ochko||[o.vn]).join(); if(nishon===k) return; nishon=k; oldinMen=false;
  if(d===2){ chal("zafar"); tit("success"); D.konfetti(); } else if(d===1){ chal("yut"); tit("success"); } else if(d<0){ chal("yutqaz"); tit("error"); }
}
const botGap=p=>{ if(!onl&&p!==MEN&&Math.random()<.16) setTimeout(()=>{ if(!onl&&o&&!$("oyin").hidden) D.uchir(p,["😎","🔥","😂","👏"][Math.floor(Math.random()*4)]); },500); };

/* ---- shaxmat va shashka ---- */
const QOIDA_SHASHKA=["Rus shashkasi, 8x8 taxta. Oq birinchi yuradi, oddiy tosh oldinga qiya bir katak yuradi.","Urish shart. Oddiy tosh orqaga ham uradi, yana urish bo'lsa, davom ettirasiz.","Bir nechta yo'l bo'lsa, xohlaganini tanlaysiz.",
  "Oxirgi qatorga yetgan tosh damka bo'ladi. Damka qiya chiziqda istagancha yuradi va uzoqdan uradi.","Toshi qolmagan yoki yurolmay qolgan yutqazadi.","Ikkala tomonda damka bo‘lib, jami 3 tagacha tosh qolsa, 5 juft damka yurishidan keyin durang.","15 yurish davomida faqat damkalar yurib, hech kim urmasa yoki holat 3 marta takrorlansa, durang."];
const QOIDA_SHAXMAT=["Oddiy xalqaro shaxmat qoidalari: rokirovka, yo'l-yo'lakay urish va farzinlanish bor.","Rokirovka uchun shohni ikki katak suring.","Shox va mot, pat bo'lsa durang.","Holat 3 marta takrorlansa yoki 50 yurishda urish va piyoda yurishi bo'lmasa, durang.",
  "Do'st bilan o'ynaganda soat yuradi. Vaqti tugagan yutqazadi, har yurishga ozgina vaqt qo'shiladi."];
const SABAB={"5":"Kam dona qolganda 5 yurish ichida urish bo‘lmadi.",mot:"Mot.",pat:"Pat: yuradigan joy qolmadi.",takror:"Holat 3 marta takrorlandi.","50":"50 yurishda urish bo'lmadi.",kuchsiz:"Mot qilishga dona yetmaydi.",vaqt:"Vaqt tugadi.",taslim:"Taslim bo'lindi.",chiqdi:"Raqib o'yindan chiqdi.",kelishuv:"Durangga kelishildi.",qoldi:"Yurish qolmadi.","15":"15 yurishda urish bo'lmadi."};
const DARAJA=["","Oson","O'rta","Qiyin"]; let dos=null, korilgan="", ishchi=null, fikrId=0, yurT=-1;
const mening=()=>bT()&&!o.tugadi&&o.navbat===MEN&&!yuborildi;
function chizT(){
  D.qoy($("dQator"));
  if(!dos) dos=Doska({ildiz:$("taxta"),yurdi:m=>harakatT({t:"yur",y:m.y,p:m.p}),farzin:farzinTanla,xato:m=>{ tit("warning"); xabar(m); }});
  const h=o.h, menR=o.oq===MEN?1:-1, l=mening()?Taxta.Q[o.tur].yurishlar(h):[], shox=o.shox?h.b.indexOf(6*h.t):-1;
  if(o.vn!==yurT){ if(yurT>=0&&o.oxirgi&&o.soni){ chal(o.shox?"shox":o.oxirgi.o.length?"urdi":"tosh"); if(o.oxirgi.p!==MEN) tit(o.oxirgi.o.length?"medium":"light"); if(o.shox&&!o.tugadi) xabar("Shox!"); } yurT=o.vn; }
  dos.chiz(h.b,{tur:o.tur,ag:menR<0,oz:menR,vn:o.vn,list:l,oxirgi:o.oxirgi,shox});
  $("hisob").replaceChildren(...[0,1].map(p=>{ const d=el("div"); d.append(el("span","",ism(p)),el("b","",String(o.hisob[p]).replace(".5","½").replace(/^0½/,"½"))); return d; }));
  for(const p of [0,1]) odamT(p,p===MEN?menR:-menR);
  $("record").hidden=false;
  $("record").textContent="Yurishlar · "+o.soni;
  soatT(); if(onl) D.belgila(); amalT(l);
}
// o'yinchi qatori: ism, holat, urib olgan donalari, soat
function odamT(p,rang){
  const q=$(p===MEN?"menQ":"raqibQ"), j=onl&&onl.joylar[p], navb=o.navbat===p&&!o.tugadi, bosh=Taxta.Q[o.tur].bosh().b, son=(b,v)=>b.filter(x=>x===v).length;
  const olgan=o.tur==="shaxmat"?[5,4,3,2,1].flatMap(a=>Array(Math.max(0,son(bosh,-a*rang)-son(o.h.b,-a*rang))).fill(-a*rang)):Array(12-o.h.b.filter(x=>x*rang<0).length).fill(-rang);
  const e=el("button","rasm",[...ism(p)][0]), t=el("div","ot"), u=el("div","olg"), s=el("div","soat"); q.className="oyn"+(navb?" navbat":"")+(j&&j.uzoqda&&!j.bot?" uzoq":"");
  e.setAttribute("aria-label",ism(p)); if(p!==MEN) e.onclick=()=>D.odamOyna(p);
  t.append(el("b","",ism(p)),el("span","",o.tugadi?"":j&&j.bot&&p?"chiqib ketdi":j&&j.uzoqda&&p?"aloqasi uzildi":navb?p===MEN?(o.tur==="shashka"&&Taxta.Q.shashka.yurishlar(o.h,true).length?"Navbatingiz, urish shart":"Navbatingiz"):"o'ylayapti":onl||p===MEN?(rang>0?"oq":"qora"):DARAJA[o.daraja||2]+" daraja"));
  u.innerHTML=olgan.length>9&&o.tur==="shashka"?Doska.rasm(o.tur,olgan[0])+`<b>${olgan.length}</b>`:olgan.map(v=>Doska.rasm(o.tur,v)).join("");
  q.replaceChildren(e,t,u,...(o.vaqt?[s]:[]));
}
function soatT(){
  if(!bT()||!o.vaqt||$("oyin").hidden) return;
  for(const p of [0,1]){ const s=$(p===MEN?"menQ":"raqibQ").querySelector(".soat"); if(!s) continue; const q=Math.max(0,o.vaqt[p]-(o.navbat===p&&!o.tugadi?Date.now()-(o.kelgan||Date.now()):0)), n=Math.ceil(q/1000);
    s.textContent=q<10000&&q>0?(q/1000).toFixed(1):Math.floor(n/60)+":"+String(n%60).padStart(2,"0"); s.classList.toggle("oz",q<20000&&!o.tugadi); if(p===MEN&&o.navbat===MEN&&!o.tugadi&&n<=5&&n&&n!==tikdi){ chal("tik"); tikdi=n; } }
}
setInterval(soatT,100);
function amalT(){
  const a=$("dAmal"); a.replaceChildren(); const b=(m,f,yoq,as)=>{ const x=el("button","btn"+(as?" asosiy":""),m); x.disabled=!!yoq; x.onclick=f; a.append(x); };
  if(o.tugadi) return b("Natija",()=>{ korilgan=""; natijaT(); },false,true);
  if(onl&&o.durang===1){ b("Durang: rozi",()=>jonat({t:"durang"}),false,true); return b("Yo'q",()=>jonat({t:"durang",ha:false})); }
  if(onl) b(o.durang===0?"Kutilyapti":"Durang",()=>jonat({t:"durang"}),o.durang===0||o.soni<2); else b("Qaytarish",qaytarT,!(o.tarix&&o.tarix.length));
  b("Taslim",()=>sorov("Taslim bo'lasizmi?","Bu o'yinda yutqazgan hisoblanasiz.",()=>{ yop(); harakatT({t:"taslim"}); },"Taslim bo'lish",()=>qadamT()));
}
function harakatT(m){
  if(onl){ if(move(m)){ if(m.t==="yur"){ yuborildi=true; o.navbat=MEN; } } else chizT(); return; }
  const eski=JSON.stringify([o.h,o.navbat,o.soni,o.takror,o.oxirgi,o.shox,o.moves?.length||0]);
  try{ Taxta.harakat(o,MEN,m); }catch(e){ return chizT(); }
  if(m.t==="yur"){ (o.tarix=o.tarix||[]).push(eski); if(o.tarix.length>60) o.tarix.shift(); }
  saqla(); chizT(); qadamT();
}
function qaytarT(){ if(!o.tarix||!o.tarix.length||o.tugadi) return; tit(); fikrId++; clearTimeout(soat); const old=JSON.parse(o.tarix.pop()); [o.h,o.navbat,o.soni,o.takror,o.oxirgi,o.shox]=old;
  o.moves=(o.moves||[]).slice(0,old[6]||0); o.vn++; yurT=o.vn; saqla(); chizT(); qadamT(); }
function qadamT(){
  if(!o||onl||!bT()) return; if(o.tugadi) return keyin(700,natijaT); if(o.navbat===MEN) return;
  const id=++fikrId, bosh=Date.now(), x={id,tur:o.tur,h:o.h,d:o.daraja||2,history:o.takror}, tayyor=m=>{ if(id!==fikrId||!bT()||onl||o.tugadi||!m) return; keyin(Math.max(0,520-(Date.now()-bosh)),()=>{ if(id!==fikrId||!bT()||o.navbat===MEN) return; Taxta.harakat(o,1,{t:"yur",y:m.y,p:m.p}); if(o.oxirgi.o.length&&o.tur==="shaxmat") botGap(1); saqla(); chizT(); qadamT(); }); };
  try{ if(!ishchi){ ishchi=new Worker("fikr.js?v=16"); } ishchi.onmessage=e=>{ if(e.data.id===id) tayyor(e.data.m); }; ishchi.onerror=()=>{ ishchi=null; tayyor(Taxta.fikr(x.tur,x.h,Math.min(2,x.d),Math.random,x.history)); }; ishchi.postMessage(x); }catch(e){ keyin(300,()=>tayyor(Taxta.fikr(x.tur,x.h,Math.min(2,x.d),Math.random,x.history))); }
}
const farzinTanla=l=>new Promise(ok=>{ const q=el("div","otq farz"), rang=o.oq===MEN?1:-1; q.append(...l.map(p=>{ const b=el("button"); b.innerHTML=Doska.rasm("shaxmat",p*rang); b.setAttribute("aria-label",["","","ot","fil","rux","farzin"][p]); b.onclick=()=>{ yop(); ok(p); }; return b; })); oyna(el("h2","","Piyoda nimaga aylansin?"),q,tugma("← Orqaga",()=>{ yop(); ok(0); })); oynaTur="savol"; savolYoq=()=>ok(0); });
function natijaT(){
  if(!bT()||!o.tugadi) return; const k=(onl?onl.kod:"b")+o.qol+":"+o.vn; if(korilgan===k&&$("parda").hidden) return; korilgan=k;
  const N=o.natija, raqibYoq=onl&&onl.joylar[1].bot, s=N.g<0?"Durang":N.g===MEN?"Siz yutdingiz!":"Yutqazdingiz"; bayram(N.g<0?0:N.g===MEN?2:-1);
  const m=el("div","hisobK"); m.append(el("span","","Siz"),el("b","",`${o.hisob[0]} : ${o.hisob[1]}`.replaceAll("0.5","½").replaceAll(".5","½")),el("span","",ism(1)));
  oyna(el("h2","",s),el("p","",N.s==="taslim"?(N.g===MEN?ism(1)+" taslim bo'ldi.":"Siz taslim bo'ldingiz."):SABAB[N.s]||""),m,
    ...(raqibYoq?[]:[onl?onlTugma(true):tugma("Yana o'ynash",()=>{ yop(); fikrId++; Taxta.suz(o); o.tarix=[]; saqla(); chizT(); qadamT(); },true)]),
    tugma("Taxtani ko'rish",yop),tugma("← Orqaga",()=>{ if(onl) return chiqish(); o=null; saqla(); menyu(); }));
  oynaTur="natija";
}
function darajaOyna(){
  let d=2; try{ d=+localStorage.getItem("oyin:daraja")||2; }catch(e){}
  oyna(el("h2","",NOMI[tur]),el("p","","Bot qanchalik kuchli bo'lsin?"),...[1,2,3].map(x=>tugma(DARAJA[x],()=>{ try{ localStorage.setItem("oyin:daraja",x); }catch(e){} yop(); boshla(2,x); },x===d)),tugma("← Orqaga",yop));
}

/* oynalar */
let oynaTur="";
function oyna(...ich){ D?.stopTest?.();oynaTur=""; $("oyna").replaceChildren(...ich); $("parda").hidden=false; $("oyna").focus(); }
const yop=()=>{ D?.stopTest?.();$("parda").hidden=true; };
const tugma=(m,f,asos)=>{ const b=el("button","btn"+(asos?" asosiy":""),m); b.onclick=f; return b; };
function natija(){
  if(bT()) return natijaT();
  if(b108()) return natija108();
  const N=o.natija, koz=K.kozyollar(o), menT=K.taraf(o,MEN);
  let s,p;
  if(koz.length){ const men=koz.includes(menT);
    s=men?(o.n===4?"Siz tomon kozyol bo'ldi":"Siz kozyol bo'ldingiz"):o.n===4?"Ular kozyol!":koz.map(ism).join(", ")+" kozyol!"; p=`${o.qol} ta o'yin o'ynaldi.`; }
  else if(N.jarima.every(x=>!x)){ s="Teng"; p="Hech kimga jarima yozilmadi."; }
  else { const men=N.jarima[menT]; s=men?"Yutqazdingiz":o.n===3?"Omon qoldingiz":"Yutdingiz"; p=N.jarima.map((x,t)=>x?`${t===menT&&o.n!==4?"Sizga":tarafNomi(t)==="Biz"?"Bizga":tarafNomi(t)==="Ular"?"Ularga":tarafNomi(t)+"ga"} +${x}`:"").filter(Boolean).join(", "); }
  bayram(koz.length?(koz.includes(menT)?-1:2):N.jarima[menT]?-1:N.jarima.every(x=>!x)?0:1);
  const t=el("table"), h=el("tr"); ["","Ochko","Jarima","Hisob"].forEach(x=>h.append(el("th","",x))); t.append(h);
  N.och.forEach((x,i)=>{ const r=el("tr"); r.append(el("td","",tarafNomi(i)),el("td","",x),el("td",N.jarima[i]?"j":"",N.jarima[i]?"+"+N.jarima[i]:"0"),el("td","",o.jarima[i]+"/12")); t.append(r); });
  const n=o.n;
  if(onl&&!koz.length) p=p.replace(/\.?$/,".")+" Keyingi o'yin o'zi ham boshlanadi.";
  oyna(el("h2","",s),el("p","",p),t,
    ...(onl?[onlTugma(koz.length)]:[koz.length?tugma("Yangi o'yin",()=>{ yop(); boshla(n); },true):tugma("Keyingi o'yin",()=>{ yop(); K.suz(o); molRad=false; saqla(); chiz(); qadam(); },true)]),
    tugma("← Orqaga",()=>{ if(onl) return chiqish(); if(koz.length){ o=null; saqla(); } menyu(); }));
  oynaTur="natija";
}
function qoida(){
  const l=el("ol"); (tur==="shaxmat"?QOIDA_SHAXMAT:tur==="shashka"?QOIDA_SHASHKA:tur==="108"?QOIDA108:["36 ta karta, har kimga 4 tadan suziladi. Kolodadan ochilgan kartaning masti kozir bo'ladi.",
    "Kuchi: 6, 7, 8, 9, valet, dama, qirol, 10, tuz. Kozir boshqa hamma mastni uradi.",
    "Bitta yoki bir mastdan bir nechta karta bilan yuriladi.",
    "Keyingi odam hammasini kattasi bilan uradi yoki shuncha kartani yopiq tashlaydi. Oxirgi urgan hammasini oladi.",
    "Olgan odam birinchi suzadi, hamma yana 4 taga to'ldiradi va olgan yuradi.",
    "Molodka: qo'lingizda 4 ta bir xil mast bo'lsa, navbatsiz yurasiz.",
    "Ochko: tuz 11, 10 lik 10, qirol 4, dama 3, valet 2. Jami 120. 60 dan kam yig'gan yutqazadi, 3 kishida esa eng kam yig‘gan. Ikki kishi eng kam va teng yig‘sa, ikkalasiga jarima yoziladi.",
    "Yutqazganga 2, 30 dan kam yig'sa 4, umuman ololmasa 6 yoziladi. 12 ga yetgan kozyol bo'ladi."]).forEach(x=>l.append(el("li","",x)));
  oyna(el("h2","",NOMI[tur]+" qoidalari"),l,tugma("← Orqaga",yop,true));
}
function onlTugma(koz){
  const b=tugma(onl.tayyor?"Boshqalar kutilyapti…":bT()?"Yana o'ynash":koz?"Yangi o'yin":"Keyingi o'yin",()=>{ if(jonat({t:"keyingi"})){ b.disabled=true; b.textContent="Boshqalar kutilyapti…"; } },true);
  b.disabled=!!onl.tayyor; return b;
}

/* do'stlar bilan: server */
let ackTimer=0, pingAt=0, openTimer=0, opening=false;
function unlocked(){
  clearTimeout(ackTimer); yuborildi=false;
}
function setOpening(value){
  opening=value;clearTimeout(openTimer);
  for(const e of document.querySelectorAll("#menyu button:not([data-orqaga])"))e.disabled=value;
  if(value)openTimer=setTimeout(()=>{
    if(!opening)return;
    setOpening(false); uzil(); menyu(); xabar("Ulanish cho‘zildi. Qayta urining");
  },12000);
}
function move(m){
  if(yuborildi&&m.t!=="taslim") return false;
  if(!jonat({...m,rev:o?.vn}))return false;
  if(["yur","javob","qoy","ol","otkaz"].includes(m.t)){
    clearTimeout(ackTimer);
    ackTimer=setTimeout(()=>{if(yuborildi&&onl){
      jonat({t:"sync"});
      ackTimer=setTimeout(()=>{if(yuborildi&&onl)ws?.close()},3500);
    }},4000);
  }
  return true;
}
const signal=(msg,slow=false)=>{
  const e=$("signal");e.textContent=msg;e.hidden=!onl;e.classList.toggle("slow",slow);
};
setInterval(()=>{
  if(!onl||!ws?.tayyor||document.hidden)return;
  if(pingAt&&Date.now()-pingAt>22000){pingAt=0;ws.close();return}
  if(!pingAt){pingAt=Date.now();jonat({t:"ping",at:pingAt})}
},9000);
function jonat(m){ if(ws&&ws.readyState===1&&ws.tayyor){ ws.send(JSON.stringify(m)); return true; } aloqa(); return false; }
const aloqa=()=>{ $("aloqa").hidden=!(onl||navbatda||kodim); };   // botlar bilan o'ynayotganda xalaqit bermasin
let kerakmi=false, navbatda=null, kodim="";
function ulanish(){
  kerakmi=true; if(ws&&ws.readyState<2) return;
  const w=ws=new WebSocket(window.WS_SINOV||WS);
  w.onopen=()=>{ if(w!==ws)return; w.send(JSON.stringify({t:"kir",init:T.initData,kod:kodim})); };
  w.onmessage=e=>{ if(ws===w) keldi(JSON.parse(e.data)); };
  w.onclose=()=>{ if(ws!==w) return; ws=null;pingAt=0; signal("Uzildi",true); if(!kerakmi) return; aloqa(); setTimeout(()=>{ if(kerakmi&&!ws) ulanish(); },Math.min(8000,700*2**ulan++)); };
}
const sora=x=>{ if(ws&&ws.readyState===1&&ws.tayyor) jonat(x); else { navbatda=x; aloqa(); ulanish(); } };   // ulanmagan bo'lsa, ulangach yuboradi
function uzil(){ kerakmi=false; navbatda=null; const w=ws; ws=null; if(w) w.close(); $("aloqa").hidden=true; }
document.addEventListener("visibilitychange",()=>{ if(!document.hidden&&kerakmi&&!ws){ ulan=0; ulanish(); } });
let kelganlar=[], ishda=false;
function keldi(m){
  if(m.t==="pong"){if(m.at===pingAt){const ms=Date.now()-pingAt;pingAt=0;signal(ms+" ms",ms>550)}return;}
  if(m.t==="salom"){pingAt=0; D.iceQoy(m.ice); $("tokenOch").hidden=m.bot!==false; ws.tayyor=true; ulan=0; $("aloqa").hidden=true; if(navbatda){ const x=navbatda; navbatda=null; jonat(x); } return; }
  if(m.t==="stol"){ kelganlar.push(m); if(!ishda) ishla(); return; }
  if(m.t==="reak"||m.t==="yoz"||m.t==="rtc"||m.t==="gaplar") return D.keldi(m);
  if(m.t==="reyting") return reytingOyna(m);
  if(m.t==="token"){
    if(m.ok){ $("tokenOch").hidden=true; return ayting(m.m); }
    if($("tXato")){ $("tXato").textContent=m.m; $("tYubor").disabled=false; } return;
  }
  if(m.t==="xato"){
    setOpening(false); unlocked();
    if(!onl)kodim="";
    else if(o){chiz();jonat({t:"sync"})}
    return ayting(m.m);
  }
  if(m.t==="chiqdi") return;
  if(m.t==="tugadi"||m.t==="yopiq"||m.t==="boshqa"){ uzil(); onlTugat(); ayting(m.t==="boshqa"?"O'yin boshqa telefonda ochildi":m.m); }
}
// kartalar yig'ilishi ko'rinib ulgurishi uchun holatlar navbat bilan chiziladi
function ishla(){
  const m=kelganlar.shift(); if(!m){ ishda=false; return; } ishda=true;
  const eski=onl&&onl.kod===m.kod?o:null;
  if(eski&&m.o&&eski.stol&&m.o.stol&&eski.stol.length===eski.n&&!m.o.stol.length&&kelganlar.length<3){
    const d=$("maydon"); d.dataset.g=joy(eski.stol[eski.eng].p); d.className="ket"; chal("yig");
    const current=ws; return setTimeout(()=>{ if(ws===current)korsat(m,null); ishla(); },330);
  }
  korsat(m,eski); ishla();
}
function korsat(m,eski){
  if(!kerakmi) return;
  clearTimeout(soat);setOpening(false);kodim=m.kod;onl=m;
  if(!eski||$("signal").textContent==="Uzildi")signal("Onlayn"); turTanla(m.tur||"kozyol"); onl.gacha=m.qoldi?Date.now()+m.qoldi:0; unlocked();
  if(!m.o){ o=null; kutishEkrani(); D.yangila(); return; }
  setTimeout(D.yangila);
  $("record").hidden=!Taxta.bor(m.o.tur); $("oyin").classList.toggle("taxtali",Taxta.bor(m.o.tur));
  if(Taxta.bor(m.o.tur)){
    if(!eski||eski.qol!==m.o.qol) yurT=-1; o=m.o; o.kelgan=Date.now(); if($("oyin").hidden) ekran("oyin"); chizT();
    if(!$("parda").hidden&&oynaTur!=="natija") return;
    if(o.tugadi) natijaT(); else yop(); return;
  }
  if(m.o.tur==="108"){
    const boshqa=!eski||eski.vn!==m.o.vn; o=m.o; molVaqti=false; if(boshqa||!men108()) tan=[];
    if($("oyin").hidden) ekran("oyin"); chiz108(!!eski&&boshqa);
    if(!$("parda").hidden&&oynaTur!=="natija") return;
    if(o.tugadi) natija(); else yop(); return;
  }
  const ochilmagan=$("oyin").hidden, yangi=eski&&m.o.stol.length>eski.stol.length?m.o.stol.length-1:-1;
  o=m.o; molVaqti=m.mol===2; tan=menda()?tan.filter(k=>o.qollar[MEN].includes(k)):[];
  if(ochilmagan) ekran("oyin");
  if(yangi===0&&o.stol[0].k.length===4&&eski&&eski.navbat!==o.stol[0].p) xabar(ism(o.stol[0].p)+": Molodka!");
  chiz(yangi);
  if(!$("parda").hidden&&oynaTur!=="natija") return;   // ochiq turgan savol yopilib ketmasin
  if(o.tugadi) natija(); else yop();
}
// faqat egasiga: bot tokenini serverga qo'yish (server faqat shu botnikini qabul qiladi)
function tokenOyna(){
  const i=el("input","maydon"); i.type="password"; i.autocomplete="off"; i.placeholder="Token"; i.setAttribute("aria-label","Bot tokeni");
  const x=el("p","xatom"); x.id="tXato"; x.setAttribute("role","status");
  const b=tugma("Ulash",()=>{ if(!i.value.trim()) return i.focus(); x.textContent="Tekshirilyapti…"; b.disabled=true; if(!jonat({t:"token",token:i.value.trim()})){ x.textContent="Serverga ulanmagan, birozdan keyin urinib ko'ring"; b.disabled=false; } },true); b.id="tYubor";
  oyna(el("h2","","Botni ulash"),el("p","","BotFather bergan tokenni shu yerga qo'ying. U faqat serveringizda saqlanadi."),i,x,b,tugma("← Orqaga",yop)); i.focus();
}
let kutSoni=0;
function kutishEkrani(){
  ekran("kutish"); D.qoy($("kQator")); if(oynaTur==="natija") yop();
  const bosh=onl.joylar.filter(j=>!j).length, bor=onl.n-bosh; if(kutSoni&&bor>kutSoni){ chal("xabar"); tit("medium"); } kutSoni=bor;
  $("kIzoh").textContent=bosh?`Yana ${bosh} kishi kerak. Bo'sh joylarga bot o'tirsa ham bo'ladi.`:onl.egasi?"Hamma joyida, boshlasangiz bo'ladi.":"Hamma joyida.";
  if(bosh&&!onl.egasi) $("kIzoh").textContent=`Yana ${bosh} kishi kutilyapti.`;
  const T2=Taxta.bor(onl.tur); $("kSar").textContent=NOMI[onl.tur]+", "+(T2?onl.daq+" daqiqa":onl.n+" kishi"); if(T2) $("kIzoh").textContent=bosh?"Do'stingiz kirsa, boshlaysiz.":onl.egasi?"Hamma joyida, boshlasangiz bo'ladi.":"Stol egasi boshlashini kutyapmiz.";
  $("kJoy").replaceChildren(...onl.joylar.map((j,i)=>{
    const e=el(j?"div":"button",j?"":"bosh"), d=el("div"), tr=onl.n===4&&onl.tur==="kozyol"?(i%2?"raqib":i?"sherigingiz":""):"";
    d.append(el("b","",i===MEN?"Siz":j?j.ism:"Bo'sh joy"));
    d.append(el("span","",j?(j.uzoqda?"uzoqda":i===MEN?"tayyor":tr||"tayyor"):(tr?tr+" · ":"")+"shu yerga o'tish"));
    e.append(el("div","rasm",j?[...(i===MEN?"Siz":j.ism)][0]:"+"),d); if(!j) e.onclick=()=>{ tit(); jonat({t:"joy",i}); }; return e; }));
  $("taklif").hidden=!bosh; $("boshla").hidden=!onl.egasi||(T2&&bosh>0); $("boshla").textContent=bosh?"Bot bilan to'ldirib boshlash":"Boshlash"; $("boshla").classList.toggle("asosiy",!bosh);
}
function ayting(m){ oyna(el("h2","",m),tugma("← Orqaga",()=>{ yop(); if(!onl) menyu(); },true)); }
function onlTugat(){ setOpening(false);unlocked();pingAt=0; clearTimeout(soat); D.tugat(); kutSoni=0; onl=null;signal(""); kodim=""; o=null; tan=[]; kelganlar=[]; molVaqti=yuborildi=false; menyu(); }
function chiqish(){ jonat({t:"chiq"}); const w=ws; ws=null; kerakmi=false; setTimeout(()=>w&&w.close(),300); $("aloqa").hidden=true; onlTugat(); }
$("taklif").onclick=()=>{
  const u=`https://t.me/${BOTIM}?startapp=${onl.kod}`, m=NOMI[onl.tur]+" o'ynaymizmi? Stolda joy bor, kiring!";
  T.openTelegramLink("https://t.me/share/url?url="+encodeURIComponent(u)+"&text="+encodeURIComponent(m));
};
$("boshla").onclick=()=>jonat({t:"boshla"});

function ekran(k){ if(k==="oyin"&&$("oyin").hidden)dos?.tozala(); if($(k||"menyu").hidden) D.tozala(); D.yozYop(); if(k!=="oyin") $("oyin").classList.remove("menda"); for(const x of ["menyu","kutish","oyin"]) $(x).hidden=x!==k; if(k==="oyin"&&!bT()) D.qoy($("stol")); if(k!=="oyin") fikrId++; uyg(k==="oyin"); }
function menyu(){
  clearTimeout(soat); yop(); tan=[]; molVaqti=false; ekran("menyu");
  o=null; try{ const x=JSON.parse(localStorage.getItem(SAQLAR[tur])||"null"); if(x&&[2,3,4].includes(x.n)&&(Taxta.bor(tur)?x.h&&Array.isArray(x.h.b):Array.isArray(x.qollar))) o=x; }catch(e){}
  $("davom").hidden=!o; if(o) $("davom").textContent=turT()?"Bot bilan davom ettirish":`Botlar bilan davom ettirish (${o.n} kishi)`;
}
function ochStol(){ if(!o||opening||onl)return; songgiVn=yurT=-1; korilgan=""; oldinMen=false; $("qol").replaceChildren(); ekran("oyin"); chiz(); qadam(); }
function boshla(n,d){ if(opening)return; onl=null; fikrId++; if(turT()){ o=Taxta.yangi(tur); o.daraja=d||2; } else o=(tur==="108"?G:K).yangi(n); molRad=false; tan=[]; saqla(); ochStol(); }
// har bir chiqishdan oldin so'raladi
function sorov(m,p,ha,haMatn,yoq){ clearTimeout(!onl&&soat); oyna(el("h2","",m),el("p","",p),tugma("Qolaman",()=>{ yop(); yoq&&yoq(); },true),tugma(haMatn,ha)); oynaTur="savol"; savolYoq=yoq; }
let savolYoq=null;
function orqaga(){
  if(opening){setOpening(false);uzil();menyu();return}
  if(D.yozOchiq()) return D.yozYop();
  if(!$("parda").hidden){ if(oynaTur==="savol"){ yop(); return void(savolYoq&&savolYoq()); } if($("oyin").hidden||!oynaTur){ yop(); if(!$("oyin").hidden&&o&&o.tugadi) natija(); return; } }
  tit();
  if(onl){
    if(!onl.o) return sorov("Rostdan chiqasizmi?",onl.egasi?"Siz chiqsangiz, stol yopiladi.":"Joyingiz bo'shaydi.",chiqish,"Chiqish");
    if(bT()) return o.tugadi?chiqish():sorov("Rostdan chiqasizmi?","O'yin tugamagan: chiqsangiz, yutqazgan hisoblanasiz.",chiqish,"Chiqish");
    return sorov("Rostdan chiqasizmi?","O'rningizga bot o'ynaydi. Shu havola bilan qaytib kirsangiz bo'ladi.",chiqish,"Chiqish",()=>{ if(o&&o.tugadi) natija(); });
  }
  if(!$("oyin").hidden){
    if(o&&o.tugadi&&(bT()||(b108()?tamom108():K.kozyollar(o).length))){ o=null; saqla(); return menyu(); }
    return sorov("Rostdan chiqasizmi?","O'yin saqlanadi, keyin davom ettirasiz.",menyu,"Menyuga chiqish",()=>{ molVaqti=false; qadam(); });
  }
  if(!TGDA){ if(location.protocol==="file:"||window.PG_PREVIEW)return qoida();return void(location.href=UYGA); }
  sorov("Rostdan chiqasizmi?",SAYTDAN?"Almex saytiga qaytasiz.":"Padshax Games yopiladi.",()=>{ if(SAYTDAN) location.href=UYGA; else if(T&&T.initData){ try{ T.disableClosingConfirmation(); }catch(e){} T.close(); } else location.href=UYGA; },"Chiqish");
}
// oddiy brauzerda do'stlar bilan o'ynab bo'lmaydi: kimligini Telegram tasdiqlaydi
function telegramda(){
  if(window.PG_PREVIEW)return oyna(el("h2","","Do‘stlar bilan"),el("p","","Bu sinov nusxasida to‘rtta o‘yinni ham bot bilan o‘ynash mumkin. Do‘stlar bilan o‘ynash uchun Telegram ichidagi serverga ulanish kerak."),tugma("Bot bilan o‘ynash",()=>{yop();$("botlar").onclick()},true),tugma("← Orqaga",yop));
  const a=el("a","btn asosiy havola","Telegramda ochish"); a.href=`https://t.me/${BOTIM}?startapp`; a.target="_blank"; a.rel="noopener"; oyna(el("h2","","Do'stlar bilan Telegramda"),el("p","","Do'st chaqirish, ovozli chat va reyting @PadshaxGame botida ishlaydi. Bot bilan shu yerda ham o'ynayverasiz."),a,tugma("← Orqaga",yop)); }
/* sozlamalar va reyting */
function sozOyna(){
  tit(); const q=(k,m,p,f)=>{ const e=el("button","kalit"), d=el("div"); e.type="button"; e.setAttribute("role","switch"); const h=()=>e.setAttribute("aria-checked",!!soz[k]); h(); d.append(el("b","",m),el("span","",p)); e.append(d,el("i")); e.onclick=()=>{ soz[k]=!soz[k]; Tovush.saqla(); h(); f&&f(); tit(); chal("bos"); }; return e; };
  const eski=oynaTur;
  oyna(el("h2","","Sozlamalar"),q("tovush","Tovush","Karta va navbat tovushlari"),q("titrash","Titrash","Telefon yengil titraydi"),q("toliq","To'liq ekran","O'yin butun ekranni egallaydi",Tovush.toliq),tugma("Mikrofonni tekshirish",()=>D.sinov()),tugma("← Orqaga",()=>{ yop(); if(o&&o.tugadi&&eski==="natija") natija(); },true));
}
function record(){
  if(!bT())return;
  const moves=o.moves||[], table=el("div","history"), tag=el("p"), controls=el("div","steps");
  const square=k=>"abcdefgh"[k%8]+(8-(k>>3));
  const full=moves.length===o.soni, states=[Taxta.Q[o.tur].bosh()];
  if(full)for(const m of moves){
    const h=states.at(-1), e=Taxta.Q[o.tur], move=e.yurishlar(h).find(a=>a.y.join()===m.y.join()&&(!a.p||a.p===m.p));
    if(!move)break;
    states.push(e.yur(h,move));
  }
  let i=states.length-1;
  const prev=tugma("←",()=>show(i-1)),next=tugma("→",()=>show(i+1));
  function show(k){
    i=k;const v=states[i], m=moves[i-1];
    prev.disabled=!i; next.disabled=i===states.length-1;
    tag.textContent=m?i+" · "+m.y.map(square).join(m.c?" × ":" → "):"Boshlanish";
    table.replaceChildren(...v.b.map((p,j)=>{
      const a=el("div",m?.y.includes(j)?"hot":"");
      if(p)a.innerHTML=Doska.rasm(o.tur,p);return a;
    }));
  }
  controls.append(prev,tag,next);show(i);
  const list=el("div","notations");
  moves.forEach((m,j)=>{const e=el("button","", (o.soni-moves.length+j+1)+". "+m.y.map(square).join(m.c?"×":"–")+(m.p?"="+["","","N","B","R","Q"][m.p]:""));e.disabled=!full;e.onclick=()=>show(j+1);list.append(e)});
  oyna(el("h2","","Yurishlar"),...(full?[table,controls]:[el("p","","Oxirgi yurishlar")]),list,tugma("Taxtaga qaytish",yop,true));
}
$("record").onclick=record;
function reytingOyna(m){
  const filters=el("div","periods");
  ["Umumiy","Hafta","Oy"].forEach((label,i)=>{
    const e=el("button","",label);e.setAttribute("aria-pressed",i===(m.period||0));
    e.onclick=()=>sora({t:"reyting",tur,period:i});filters.append(e);
  });
  const l=el("div","reyt"); m.top.forEach((x,i)=>{ const d=el("div",x.men?"men":""); d.append(el("i","",i+1),el("b","",x.ism),el("span","",(m.tur?x.elo+" ball":x.y+" yutuq")),el("small","",x.o+" o‘yin · "+Math.round(x.y*100/x.o)+"%")); l.append(d); });
  oyna(el("h2","",m.tur?NOMI[m.tur]+" reytingi":"Reyting"),filters,el("p","",m.men?(m.men.orin?`Siz ${m.men.orin}-o'rindasiz: `:"Sizda hali yutuq yo'q: ")+`${m.men.y} yutuq, ${m.men.o} o‘yin. Ketma-ket g‘alaba: ${m.men.streak||0}.`:"Do'stlar bilan oxirigacha o'ynasangiz, shu yerda chiqasiz."),...(m.top.length?[l]:[]),tugma("← Orqaga",yop,true));
}
// o'yin paytida telefon ekrani o'chib qolmasin
let qulf=null; async function uyg(h){ try{ if(h&&!qulf&&!document.hidden){ qulf=await navigator.wakeLock.request("screen"); qulf.onrelease=()=>{ qulf=null; }; } else if(!h&&qulf) qulf.release(); }catch(e){} }
document.addEventListener("visibilitychange",()=>{ if(!document.hidden&&!$("oyin").hidden) uyg(true); });
document.querySelectorAll("[data-orqaga]").forEach(b=>b.onclick=orqaga);
D=Davra({$,el,jonat,joyEl,ism,oyna,yop,tugma,xabar,onl:()=>onl,nechta:()=>o?o.n:2});
// kartada: necha kishi, taxtada: necha daqiqa
let tanD=10;
function nechChiz(){
  const T1=turT(), a=T1?[[3,"+2 soniya"],[5,"+3 soniya"],[10,"+5 soniya"]]:[[2,"yakkama-yakka"],[3,"har kim o'ziga"],[4,tur==="108"?"har kim o'ziga":"2 ga 2"]];
  $("nech").setAttribute("aria-label",T1?"Do'st bilan o'yin vaqti":"Necha kishi"); $("nech").replaceChildren(...a.map(([x,m])=>{ const b=el("button"); b.type="button"; b.dataset.x=x; b.append(el("b","",x),T1?" daqiqa":" kishi",el("span","",m)); b.setAttribute("aria-pressed",x===(T1?tanD:tanN)); return b; }));
}
function turTanla(t){
  if(t===tur&&document.body.dataset.game===t)return;
  tur=t; document.body.dataset.game=t; $("gameName").textContent=NOMI[t];$("choice").textContent=turT()?"Do‘st bilan o‘yin vaqti":"O‘yinchilar soni";document.querySelectorAll("[data-tur]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.tur===t));
  $("turIzoh").textContent={kozyol:"4 tadan suziladi, 12 ga yetgan kozyol bo'ladi.","108":"Kartadan birinchi qutuling, 108 dan oshgan chiqib ketadi.",shashka:"Rus shashkasi: urish shart, damka uzoq yuradi.",shaxmat:"Do'stingiz bilan soatga qarshi yoki botga qarshi."}[t];
   $("botText").textContent=turT()?"Bot bilan":"Botlar bilan"; nechChiz();
  if($("yelpigich").dataset.tur!==t){
    $("yelpigich").dataset.tur=t;
    Club.scene(t,karta);
  }
  try{ localStorage.setItem("oyin:tur",t); }catch(e){}
}
document.querySelectorAll("[data-tur]").forEach(b=>b.onclick=()=>{ tit(); turTanla(b.dataset.tur); menyu(); });
let songgi="kozyol"; try{ const x=localStorage.getItem("oyin:tur"); if(NOMI[x]) songgi=x; }catch(e){} if(NOMI[TUR0]) songgi=TUR0; turTanla(songgi);
$("nech").onclick=e=>{ const b=e.target.closest("button"); if(!b) return; tit(); if(turT()) tanD=+b.dataset.x; else tanN=+b.dataset.x; nechChiz(); };
$("botlar").onclick=()=>{ tit(); turT()?darajaOyna():boshla(tanN); };
$("dost").onclick=()=>{ tit(); if(!TGDA) return telegramda(); if(opening)return;setOpening(true); sora({t:"och",n:turT()?2:tanN,tur,daq:tanD}); };
$("davom").onclick=ochStol; $("qoidaOch").onclick=qoida; $("tokenOch").onclick=tokenOyna;
if(T&&T.initData) try{ T.BackButton.show(); T.BackButton.onClick(orqaga); T.setHeaderColor("#102121"); T.setBackgroundColor("#091517"); T.enableClosingConfirmation(); }catch(e){}
if(T&&T.initData) Tovush.toliq();
$("reyting").hidden=!TGDA;
$("reyting").onclick=()=>{ tit(); sora({t:"reyting",tur,period:0}); };
for(const b of document.querySelectorAll("[data-soz]")) b.onclick=sozOyna;
addEventListener("resize",()=>{ if(o&&!$("oyin").hidden&&!bT()) chizQol(); });
document.addEventListener("visibilitychange",()=>{
  if(!document.hidden&&onl&&ws?.tayyor){pingAt=0; jonat({t:"sync"})}
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){ e.preventDefault(); orqaga(); }
});
if(window.PG_PREVIEW){
  $("botlar").classList.add("asosiy");$("dost").classList.remove("asosiy");
  $("botlar").parentNode?.insertBefore($("botlar"),$("dost"));
  const back=document.querySelector(".brand .back");
  if(back){back.innerHTML='<span style="font-weight:800">?</span>';back.setAttribute("aria-label","Qoidalar")}
}
if(TAKLIF) ekran(""); else menyu();
if(T&&T.initData){ kodim=TAKLIF; ulanish(); }   // havola bilan kirgan yoki o'yini davom etayotgan odam stolga qaytadi
})();
