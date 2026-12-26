/* Kozyol stoli. Qoidalar oyin.js ichida. Ikki xil o'yin: botlar bilan (shu telefonda) va do'stlar bilan (onl: stolni server boshqaradi, men doim 0-joydaman). */
(()=>{
if(!OCHIQ) return;
const K=Kozyol, $=id=>document.getElementById(id), T=window.Telegram&&window.Telegram.WebApp;
const MEN=0, SAQ="kozyol:1", BOT=["Sardor","Zafar","Jasur"];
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
const saqla=()=>{ if(!onl) try{ o?localStorage.setItem(SAQ,JSON.stringify(o)):localStorage.removeItem(SAQ); }catch(e){} };
const tit=x=>{ try{ T.HapticFeedback.impactOccurred(x||"light"); }catch(e){} };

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
let o=null, tan=[], soat=0, kutish=null, molVaqti=false;
const ism=p=>p===MEN?"Siz":onl?onl.joylar[p].ism:BOT[p-1];
const JOY={2:["past","tepa"],3:["past","chap","ong"],4:["past","chap","tepa","ong"]};
const joy=p=>JOY[o.n][p];
const tarafNomi=t=>o.n===4?(t===0?"Biz":"Ular"):ism(t);
const keyin=(ms,f)=>{ clearTimeout(soat); soat=setTimeout(f,ms); };

/* chizish */
function chiz(yangi=-1){
  $("hisob").replaceChildren(...o.jarima.map((x,t)=>{ const d=el("div"); d.append(el("span","",tarafNomi(t))); const b=el("b","",x); b.append(el("small","","/12")); d.append(b); return d; }));
  const kol=$("koloda"); kol.replaceChildren();
  if(o.koloda.length){ kol.append(karta(o.kozirKarta)); if(o.koloda.length>1){ const y=karta(); y.append(el("i","",o.koloda.length)); y.setAttribute("aria-label","kolodada "+o.koloda.length+" ta karta"); kol.append(y); } }
  else { const z=el("div","kz","Kozir"); z.insertAdjacentHTML("beforeend",svg(SHAKL[o.kozir]).replace("<path",`<path class="${"DH".includes(o.kozir)?"rq":"rr"}"`)); z.setAttribute("aria-label","Kozir "+NOM[o.kozir]); kol.append(z); }
  $("joylar").replaceChildren(...[...Array(o.n).keys()].filter(p=>p!==MEN).map(p=>{
    const d=el("div","joy"+(o.navbat===p&&o.stol.length<o.n&&!o.tugadi?" navbat":"")); d.dataset.j=joy(p);
    const h=[...ism(p)][0]; d.append(el("div","rasm",h),el("b","",ism(p))); if(onl&&onl.joylar[p].uzoqda) d.classList.add("uzoq");
    d.append(el("span","",onl&&onl.joylar[p].uzoqda?"uzoqda":onl&&onl.joylar[p].bot&&!(o.n===4&&p===2)?"bot":o.n===4&&p===2?"sherigingiz":"olgan: "+o.olgan[K.taraf(o,p)])); return d; }));
  const m=$("maydon"); m.className=""; delete m.dataset.g;
  m.replaceChildren(...o.stol.map((x,i)=>{ const d=el("div","tashlam"+(i===o.eng?" eng":"")+(i===yangi?" yangi":"")); d.dataset.j=joy(x.p); d.append(...x.k.map(k=>karta(x.urdi?k:null))); return d; }));
  chizQol();
}
const menda=()=>!o.tugadi&&o.stol.length<o.n&&o.navbat===MEN&&!molVaqti&&!yuborildi&&!(onl&&onl.mol)&&!(onl&&onl.avto);
const engK=()=>o.stol[o.eng].k;
function tartib(a){ return [...a].sort((x,y)=>(K.mast(x)===o.kozir)-(K.mast(y)===o.kozir)||K.MAST.indexOf(K.mast(x))-K.MAST.indexOf(K.mast(y))||K.kuch(x)-K.kuch(y)); }
function chizQol(){
  const navb=menda(), kerak=navb&&o.stol.length?engK().length:0;
  const uradigan=kerak?new Set(K.toplam(o.qollar[MEN],kerak).filter(t=>K.juftla(t,engK(),o.kozir)).flat()):null;
  $("qol").replaceChildren(...tartib(o.qollar[MEN]).map(k=>{
    const b=karta(k,"button",o.kozir), t=tan.includes(k); b.type="button"; b.setAttribute("aria-pressed",t);
    if(t) b.classList.add("tan");
    else if(navb&&(!kerak?tan.length&&K.mast(tan[0])!==K.mast(k):!tan.length&&uradigan.size&&!uradigan.has(k))) b.classList.add("xira");
    b.onclick=()=>bos(k); return b; }));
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
let holat="";
function vaqt(){ const s=onl&&onl.gacha&&!o.tugadi?Math.max(0,Math.ceil((onl.gacha-Date.now())/1000)):0; $("holat").textContent=holat+(holat&&s&&s<=20?` · ${s} s`:""); }
setInterval(()=>{ if(onl&&o&&!$("oyin").hidden) vaqt(); },500);
function bos(k){
  if(!menda()) return; tit();
  if(tan.includes(k)) tan=tan.filter(x=>x!==k);
  else if(!o.stol.length) tan=tan.length&&K.mast(tan[0])!==K.mast(k)?[k]:[...tan,k];
  else { const s=engK().length; tan=s===1?[k]:tan.length<s?[...tan,k]:[...tan.slice(1),k]; }
  chizQol();
}
function harakat(t,ur){
  if(onl){ if(jonat({t,k:tan,ur})){ yuborildi=true; tan=[]; tit("medium"); chizQol(); } return; }
  t==="yur"?K.yur(o,MEN,tan):K.javob(o,MEN,tan,ur); tan=[]; tit("medium"); saqla(); chiz(o.stol.length-1); qadam(); }
function xabar(m){ const x=$("xabar"); x.textContent=m; x.classList.add("bor"); clearTimeout(kutish); kutish=setTimeout(()=>x.classList.remove("bor"),1300); }

/* o'yin yurishi */
let molRad=false;
function qadam(){
  if(!o||onl) return;
  if(o.tugadi) return keyin(350,natija);
  if(o.stol.length===o.n) return keyin(1150,()=>{
    const m=$("maydon"); m.dataset.g=joy(o.stol[o.eng].p); m.className="ket";
    keyin(400,()=>{ K.yig(o); molRad=false; saqla(); chiz(); qadam(); }); });
  if(!o.stol.length&&!molRad){
    const p=K.molodka(o);
    if(p===MEN){ molVaqti=true; chizQol(); tit("heavy"); return keyin(8000,molYoq); }
    if(p>0) return keyin(700,()=>molodka(p));
  }
  if(o.navbat===MEN) return chizQol();
  keyin(o.stol.length?800:1000,()=>{ K.botYur(o,o.navbat); saqla(); chiz(o.stol.length-1); qadam(); });
}
function molYoq(){ molVaqti=false; if(onl){ jonat({t:"mol"}); return chizQol(); } molRad=true; chizQol(); qadam(); }
function molodka(p){ clearTimeout(soat); tan=[]; K.molodkaYur(o,p); xabar(ism(p)+": Molodka!"); saqla(); chiz(0); qadam(); }

/* oynalar */
let tur="";
function oyna(...ich){ tur=""; $("oyna").replaceChildren(...ich); $("parda").hidden=false; $("oyna").focus(); }
const yop=()=>{ $("parda").hidden=true; };
const tugma=(m,f,asos)=>{ const b=el("button","btn"+(asos?" asosiy":""),m); b.onclick=f; return b; };
function natija(){
  const N=o.natija, koz=K.kozyollar(o), menT=K.taraf(o,MEN);
  let s,p;
  if(koz.length){ const men=koz.includes(menT);
    s=men?(o.n===4?"Siz tomon kozyol bo'ldi":"Siz kozyol bo'ldingiz"):o.n===4?"Ular kozyol!":koz.map(ism).join(", ")+" kozyol!"; p=`${o.qol} ta o'yin o'ynaldi.`; tit("heavy"); }
  else if(N.jarima.every(x=>!x)){ s="Teng"; p="Hech kimga jarima yozilmadi."; }
  else { const men=N.jarima[menT]; s=men?"Yutqazdingiz":o.n===3?"Omon qoldingiz":"Yutdingiz"; p=N.jarima.map((x,t)=>x?`${t===menT&&o.n!==4?"Sizga":tarafNomi(t)==="Biz"?"Bizga":tarafNomi(t)==="Ular"?"Ularga":tarafNomi(t)+"ga"} +${x}`:"").filter(Boolean).join(", "); }
  const t=el("table"), h=el("tr"); ["","Ochko","Jarima","Hisob"].forEach(x=>h.append(el("th","",x))); t.append(h);
  N.och.forEach((x,i)=>{ const r=el("tr"); r.append(el("td","",tarafNomi(i)),el("td","",x),el("td",N.jarima[i]?"j":"",N.jarima[i]?"+"+N.jarima[i]:"0"),el("td","",o.jarima[i]+"/12")); t.append(r); });
  const n=o.n;
  if(onl&&!koz.length) p=p.replace(/\.?$/,".")+" Keyingi o'yin o'zi ham boshlanadi.";
  oyna(el("h2","",s),el("p","",p),t,
    ...(onl?[onlTugma(koz.length)]:[koz.length?tugma("Yangi o'yin",()=>{ yop(); boshla(n); },true):tugma("Keyingi o'yin",()=>{ yop(); K.suz(o); molRad=false; saqla(); chiz(); qadam(); },true)]),
    tugma("← Orqaga",()=>{ if(onl) return chiqish(); if(koz.length){ o=null; saqla(); } menyu(); }));
  tur="natija";
}
function qoida(){
  const l=el("ol"); ["36 ta karta, har kimga 4 tadan suziladi. Kolodadan ochilgan kartaning masti kozir bo'ladi.",
    "Kuchi: 6, 7, 8, 9, valet, dama, qirol, 10, tuz. Kozir boshqa hamma mastni uradi.",
    "Bitta yoki bir mastdan bir nechta karta bilan yuriladi.",
    "Keyingi odam hammasini kattasi bilan uradi yoki shuncha kartani yopiq tashlaydi. Oxirgi urgan hammasini oladi.",
    "Olgan odam birinchi suzadi, hamma yana 4 taga to'ldiradi va olgan yuradi.",
    "Molodka: qo'lingizda 4 ta bir xil mast bo'lsa, navbatsiz yurasiz.",
    "Ochko: tuz 11, 10 lik 10, qirol 4, dama 3, valet 2. Jami 120. 60 dan kam yig'gan yutqazadi, 3 kishida esa eng kam yig'gan.",
    "Yutqazganga 2, 30 dan kam yig'sa 4, umuman ololmasa 6 yoziladi. 12 ga yetgan kozyol bo'ladi."].forEach(x=>l.append(el("li","",x)));
  oyna(el("h2","","Qoidalar"),l,tugma("← Orqaga",yop,true));
}
function onlTugma(koz){
  const b=tugma(onl.tayyor?"Boshqalar kutilyapti…":koz?"Yangi o'yin":"Keyingi o'yin",()=>{ if(jonat({t:"keyingi"})){ b.disabled=true; b.textContent="Boshqalar kutilyapti…"; } },true);
  b.disabled=!!onl.tayyor; return b;
}

/* do'stlar bilan: server */
function jonat(m){ if(ws&&ws.readyState===1&&ws.tayyor){ ws.send(JSON.stringify(m)); return true; } aloqa(); return false; }
const aloqa=()=>{ $("aloqa").hidden=!(onl||navbatda||!MENEGA); };   // botlar bilan o'ynayotganda xalaqit bermasin
let kerakmi=false, navbatda=null, kodim="";
function ulanish(){
  kerakmi=true; if(ws&&ws.readyState<2) return;
  const w=ws=new WebSocket(window.WS_SINOV||WS);
  w.onopen=()=>{ w.send(JSON.stringify({t:"kir",init:T.initData,kod:kodim})); };
  w.onmessage=e=>{ if(ws===w) keldi(JSON.parse(e.data)); };
  w.onclose=()=>{ if(ws!==w) return; ws=null; if(!kerakmi) return; aloqa(); setTimeout(()=>{ if(kerakmi&&!ws) ulanish(); },Math.min(8000,700*2**ulan++)); };
}
function uzil(){ kerakmi=false; navbatda=null; const w=ws; ws=null; if(w) w.close(); $("aloqa").hidden=true; }
document.addEventListener("visibilitychange",()=>{ if(!document.hidden&&kerakmi&&!ws){ ulan=0; ulanish(); } });
let kelganlar=[], ishda=false;
function keldi(m){
  if(m.t==="salom"){ $("tokenOch").hidden=m.bot!==false; ws.tayyor=true; ulan=0; $("aloqa").hidden=true; if(navbatda){ const x=navbatda; navbatda=null; jonat(x); } return; }
  if(m.t==="stol"){ kelganlar.push(m); if(!ishda) ishla(); return; }
  if(m.t==="token"){
    if(m.ok){ $("tokenOch").hidden=true; return ayting(m.m); }
    if($("tXato")){ $("tXato").textContent=m.m; $("tYubor").disabled=false; } return;
  }
  if(m.t==="xato") return ayting(m.m);
  if(m.t==="chiqdi") return;
  if(m.t==="tugadi"||m.t==="yopiq"||m.t==="boshqa"){ uzil(); onlTugat(); ayting(m.t==="boshqa"?"O'yin boshqa telefonda ochildi":m.m); }
}
// kartalar yig'ilishi ko'rinib ulgurishi uchun holatlar navbat bilan chiziladi
function ishla(){
  const m=kelganlar.shift(); if(!m){ ishda=false; return; } ishda=true;
  const eski=onl&&onl.kod===m.kod?o:null;
  if(eski&&m.o&&eski.stol.length===eski.n&&!m.o.stol.length&&kelganlar.length<3){
    const d=$("maydon"); d.dataset.g=joy(eski.stol[eski.eng].p); d.className="ket";
    return setTimeout(()=>{ korsat(m,null); ishla(); },400);
  }
  korsat(m,eski); ishla();
}
function korsat(m,eski){
  if(!kerakmi) return;
  clearTimeout(soat); kodim=m.kod; onl=m; onl.gacha=m.qoldi?Date.now()+m.qoldi:0; yuborildi=false;
  if(!m.o){ o=null; return kutishEkrani(); }
  const ochilmagan=$("oyin").hidden, yangi=eski&&m.o.stol.length>eski.stol.length?m.o.stol.length-1:-1;
  o=m.o; molVaqti=m.mol===2; tan=menda()?tan.filter(k=>o.qollar[MEN].includes(k)):[];
  if(ochilmagan) ekran("oyin");
  if(yangi===0&&o.stol[0].k.length===4&&eski&&eski.navbat!==o.stol[0].p) xabar(ism(o.stol[0].p)+": Molodka!");
  chiz(yangi);
  if(!$("parda").hidden&&tur!=="natija") return;   // ochiq turgan savol yopilib ketmasin
  if(o.tugadi) natija(); else yop();
}
// faqat egasiga: bot tokenini serverga qo'yish (server faqat shu botnikini qabul qiladi)
function tokenOyna(){
  const i=el("input","maydon"); i.type="password"; i.autocomplete="off"; i.placeholder="Token"; i.setAttribute("aria-label","Bot tokeni");
  const x=el("p","xatom"); x.id="tXato"; x.setAttribute("role","status");
  const b=tugma("Ulash",()=>{ if(!i.value.trim()) return i.focus(); x.textContent="Tekshirilyapti…"; b.disabled=true; if(!jonat({t:"token",token:i.value.trim()})){ x.textContent="Serverga ulanmagan, birozdan keyin urinib ko'ring"; b.disabled=false; } },true); b.id="tYubor";
  oyna(el("h2","","Botni ulash"),el("p","","BotFather bergan tokenni shu yerga qo'ying. U faqat serveringizda saqlanadi."),i,x,b,tugma("← Orqaga",yop)); i.focus();
}
function kutishEkrani(){
  ekran("kutish"); if(tur==="natija") yop();
  const bosh=onl.joylar.filter(j=>!j).length;
  $("kIzoh").textContent=bosh?`Yana ${bosh} kishi kerak. Bo'sh joylarga bot o'tirsa ham bo'ladi.`:onl.egasi?"Hamma joyida, boshlasangiz bo'ladi.":"Hamma joyida.";
  if(bosh&&!onl.egasi) $("kIzoh").textContent=`Yana ${bosh} kishi kutilyapti.`;
  $("kSar").textContent=onl.n+" kishilik stol";
  $("kJoy").replaceChildren(...onl.joylar.map((j,i)=>{
    const e=el(j?"div":"button",j?"":"bosh"), d=el("div"), tr=onl.n===4?(i%2?"raqib":i?"sherigingiz":""):"";
    d.append(el("b","",i===MEN?"Siz":j?j.ism:"Bo'sh joy"));
    d.append(el("span","",j?(j.uzoqda?"uzoqda":i===MEN?"tayyor":tr||"tayyor"):(tr?tr+" · ":"")+"shu yerga o'tish"));
    e.append(el("div","rasm",j?[...(i===MEN?"Siz":j.ism)][0]:"+"),d); if(!j) e.onclick=()=>{ tit(); jonat({t:"joy",i}); }; return e; }));
  $("taklif").hidden=!bosh; $("boshla").hidden=!onl.egasi; $("boshla").textContent=bosh?"Bot bilan to'ldirib boshlash":"Boshlash"; $("boshla").classList.toggle("asosiy",!bosh);
}
function ayting(m){ oyna(el("h2","",m),tugma("← Orqaga",()=>{ yop(); if(!onl) menyu(); },true)); }
function onlTugat(){ clearTimeout(soat); onl=null; kodim=""; o=null; tan=[]; kelganlar=[]; molVaqti=yuborildi=false; $("oyin").hidden=$("kutish").hidden=true; if(MENEGA) menyu(); }
function chiqish(){ jonat({t:"chiq"}); const w=ws; ws=null; kerakmi=false; setTimeout(()=>w&&w.close(),300); $("aloqa").hidden=true; onlTugat(); if(!MENEGA) T.close(); }
$("taklif").onclick=()=>{
  const u=`https://t.me/${BOTIM}?startapp=${onl.kod}`, m="Kozyol o'ynaymizmi? Stolda joy bor, kiring!";
  T.openTelegramLink("https://t.me/share/url?url="+encodeURIComponent(u)+"&text="+encodeURIComponent(m));
};
$("boshla").onclick=()=>jonat({t:"boshla"});

function ekran(k){ for(const x of ["menyu","kutish","oyin"]) $(x).hidden=x!==k; }
function menyu(){
  if(!MENEGA) return T.close();
  clearTimeout(soat); yop(); tan=[]; molVaqti=false; ekran("menyu");
  o=null; try{ const x=JSON.parse(localStorage.getItem(SAQ)||"null"); if(x&&[2,3,4].includes(x.n)&&Array.isArray(x.qollar)) o=x; }catch(e){}
  $("davom").hidden=!o; if(o) $("davom").textContent=`Botlar bilan davom ettirish (${o.n} kishi)`;
}
function ochStol(){ ekran("oyin"); chiz(); qadam(); }
function boshla(n){ onl=null; o=K.yangi(n); molRad=false; tan=[]; saqla(); ochStol(); }
function orqaga(){
  if(!$("parda").hidden&&$("oyin").hidden) return yop();
  if(onl){
    if(!onl.o) return chiqish();
    return oyna(el("h2","","O'yindan chiqasizmi?"),el("p","","O'rningizga bot o'ynaydi. Shu havola bilan qaytib kirsangiz bo'ladi."),tugma("Davom etish",()=>{ yop(); if(o&&o.tugadi) natija(); },true),tugma("Chiqish",chiqish));
  }
  if(!$("oyin").hidden){ if(o&&o.tugadi&&K.kozyollar(o).length){ o=null; saqla(); } return menyu(); }
  if(T&&T.initData) T.close(); else location.href="/";
}
document.querySelectorAll("[data-orqaga]").forEach(b=>b.onclick=orqaga);
const nechta=n=>{ tanN=n; document.querySelectorAll("[data-n]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.n===n)); };
document.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{ tit(); nechta(+b.dataset.n); }); nechta(2);
$("botlar").onclick=()=>{ tit(); boshla(tanN); };
$("dost").onclick=()=>{ tit(); o=null; const x={t:"och",n:tanN}; if(ws&&ws.readyState===1&&ws.tayyor) jonat(x); else { navbatda=x; aloqa(); ulanish(); } };
$("davom").onclick=ochStol; $("qoidaOch").onclick=qoida; $("tokenOch").onclick=tokenOyna;
if(T&&T.initData) try{ T.BackButton.show(); T.BackButton.onClick(orqaga); T.setHeaderColor("#0b1512"); T.setBackgroundColor("#0b1512"); }catch(e){}
$("yelpigich").append(...["SJ","H10","CK","DA"].map((k,i)=>{ const c=karta(k); c.style.transform=`rotate(${(i-1.5)*15}deg)`; return c; }));
if(MENEGA) menyu(); else ekran("");
if(T&&T.initData){ kodim=TAKLIF; ulanish(); }   // havola bilan kirgan yoki o'yini davom etayotgan odam stolga qaytadi
})();
