/* Davra: stoldagi jonli muloqot. Reaksiya, narsa otish, yozishish va ovozli suhbat (WebRTC). stol.js ichidan boshqariladi. */
window.Davra=b=>{
const {$,el,jonat,onl,joyEl,ism,oyna,yop,tugma}=b, {chal,tit}=Tovush;
const REAK=["😂","🔥","👏","😎","😡","😱","😢","❤️","👍","🤝","🤔","🥱"], OTISH=["🍅","🥚","🌹","💋","☕","💣"];
const TEZ=["Tezroq yur!","Zo'r!","Omad!","Shoshma","Qani, qani","Yutdik!","Yana o'ynaymizmi?"];
const RASM={
  mik:"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.5 21h7", yoq:"M4 4l16 16",
  yoz:"M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4V16A2.5 2.5 0 0 1 4 13.5zM8.5 8.7h7M8.5 11.8h4.5",
  reak:"M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM8.7 9.6v.5M15.3 9.6v.5M8 14c1 1.7 2.4 2.5 4 2.5s3-.8 4-2.5"};
const ikon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${[].concat(d).map(x=>`<path d="${x}"/>`).join("")}</svg>`;
const jim=new Set();                                          // men o'chirib qo'ygan odamlar (vid)
const joyV=v=>onl()?onl().joylar.findIndex(j=>j&&j.vid===v):-1;

/* uchadigan narsalar */
const kam=matchMedia("(prefers-reduced-motion:reduce)").matches;
const orta=p=>{ const e=joyEl(p); if(!e) return null; const r=e.getBoundingClientRect(); return {x:r.left+r.width/2,y:r.top+r.height/2,r}; };
function belgi(e,x,y,c=""){ const s=el("span","uch "+c,e); s.style.left=x+"px"; s.style.top=y+"px"; $("fx").append(s); return s; }
function uchir(p,e){
  const a=orta(p); if(!a) return; chal("pop"); const s=belgi(e,a.x,a.y), yon=(Math.random()-.5)*36;
  s.animate(kam?[{opacity:1},{opacity:0}]:[{transform:"translate(-50%,-50%) scale(.3)",opacity:0},{transform:"translate(-50%,-90%) scale(1.45)",opacity:1,offset:.16},{transform:`translate(calc(-50% + ${yon/2}px),-150%) scale(1.1)`,opacity:1,offset:.7},{transform:`translate(calc(-50% + ${yon}px),-240%) scale(.9)`,opacity:0}],{duration:1900,easing:"cubic-bezier(.2,.7,.4,1)"}).onfinish=()=>s.remove();
}
function otish(p,k,e){
  const a=orta(p), z=orta(k); if(!a||!z) return; chal("otish"); const s=belgi(e,a.x,a.y,"katta"), dx=z.x-a.x, dy=z.y-a.y;
  s.animate([{transform:"translate(-50%,-50%) scale(.6)"},{transform:`translate(calc(-50% + ${dx/2}px),calc(-50% + ${dy/2-70}px)) scale(1.25) rotate(200deg)`},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1) rotate(360deg)`}],{duration:kam?1:520,easing:"ease-in-out",fill:"forwards"}).onfinish=()=>{
    chal("tegdi"); if(k===0) tit("medium"); const m=joyEl(k);
    if(m&&!kam) m.animate([{transform:"translateX(0)"},{transform:"translateX(-7px)"},{transform:"translateX(6px)"},{transform:"translateX(-3px)"},{transform:"translateX(0)"}],{duration:340});
    s.animate([{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1.9)`,opacity:1},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1.6)`,opacity:1,offset:.7},{transform:`translate(calc(-50% + ${dx}px),calc(-20% + ${dy}px)) scale(1.4)`,opacity:0}],{duration:1300}).onfinish=()=>s.remove();
  };
}
function pufak(p,m){
  const a=orta(p); if(!a) return; const eski=$("fx").querySelector(`[data-pf="${p}"]`); if(eski) eski.remove();
  const d=el("div","pufak",m); d.dataset.pf=p; $("fx").append(d); const w=d.offsetWidth, h=d.offsetHeight, x=Math.max(8,Math.min(innerWidth-w-8,a.x-w/2)), tepa=p===0||a.r.top-h-8>70;
  d.style.left=x+"px"; d.style.top=(tepa?a.r.top-h-8:a.r.bottom+8)+"px"; setTimeout(()=>d.remove(),4200);
}
function konfetti(){
  if(kam) return; const R=["#f0c14b","#e84a4f","#3fb68b","#fbf7ec","#5aa9e6"];
  for(let i=0;i<70;i++){ const s=el("i","konf"), x=Math.random()*innerWidth; s.style.cssText=`left:${x}px;background:${R[i%5]};width:${6+Math.random()*6}px;height:${9+Math.random()*8}px`; $("fx2").append(s);
    s.animate([{transform:"translateY(-30px) rotate(0)"},{transform:`translate(${(Math.random()-.5)*160}px,${innerHeight+40}px) rotate(${400+Math.random()*700}deg)`}],{duration:1900+Math.random()*1700,delay:Math.random()*500,easing:"cubic-bezier(.25,.4,.6,1)",fill:"backwards"}).onfinish=()=>s.remove(); }
}

/* tugmalar */
const asbob=el("div","asbob"), mikB=el("button","dum mik"), yozB=el("button","dum yozb"), reakB=el("button","dum reakb"), soni=el("i","soni"), reakO=el("div","reako");
mikB.innerHTML=ikon(RASM.mik)+'<svg class="kes" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16"/></svg>'; yozB.innerHTML=ikon(RASM.yoz); reakB.innerHTML=ikon(RASM.reak);
yozB.setAttribute("aria-label","Yozishish"); reakB.setAttribute("aria-label","Reaksiya"); yozB.append(soni); soni.hidden=true; reakO.hidden=true;
reakO.append(...REAK.map(e=>{ const x=el("button","",e); x.onclick=()=>{ reakO.hidden=true; reaksiya(e); }; return x; }));
asbob.append(mikB,yozB,reakB,reakO);
reakB.onclick=()=>{ tit(); reakO.hidden=!reakO.hidden; };
document.addEventListener("pointerdown",e=>{ if(!reakO.hidden&&!reakO.contains(e.target)&&!reakB.contains(e.target)) reakO.hidden=true; });
let songgi=0;
function reaksiya(e,k){
  const h=Date.now(); if(h-songgi<400) return; songgi=h; tit();
  if(onl()) return void jonat({t:"reak",e,k}); keldiReak({i:0,e,k});
  // botlar ham javob qaytaradi
  const n=b.nechta(), kim=k||1+Math.floor(Math.random()*(n-1)); if(Math.random()<(k?.8:.55)) setTimeout(()=>{ if(!onl()&&joyEl(kim)) keldiReak(k&&!"🌹💋☕".includes(e)&&Math.random()<.6?{i:kim,e,k:0}:{i:kim,e:"🌹💋☕".includes(e)&&k?"❤️":["😂","😎","😡","🔥","👍"][Math.floor(Math.random()*5)]}); },900+Math.random()*900);
}
function keldiReak(m){ const j=onl()&&onl().joylar[m.i]; if(j&&jim.has(j.vid)) return; m.k!=null?otish(m.i,m.k,m.e):uchir(m.i,m.e); }
// raqibning rasmini bosganda: narsa otish yoki ovozini o'chirish
function odamOyna(p){
  tit(); const j=onl()&&onl().joylar[p], q=el("div","otq"); q.append(...OTISH.map(e=>{ const x=el("button","",e); x.setAttribute("aria-label",e+" otish"); x.onclick=()=>{ yop(); reaksiya(e,p); }; return x; }));
  const a=[el("h2","",ism(p)),el("p","","Nima otamiz?"),q];
  if(j&&!j.bot){ const o=jim.has(j.vid); a.push(tugma(o?"Ovozi va yozuvini yoqish":"Ovozi va yozuvini o'chirish",()=>{ o?jim.delete(j.vid):jim.add(j.vid); const x=pclar.get(j.vid); if(x) x.audio.muted=!o; yop(); belgila(); })); }
  a.push(tugma("← Orqaga",yop)); oyna(...a);
}

/* yozishish */
const varaq=el("div","varaq"), royxat=el("div","royxat"), inp=el("input","maydon"), yubB=el("button","btn asosiy yubb","Yuborish"); varaq.hidden=true;
varaq.setAttribute("role","dialog"); varaq.setAttribute("aria-label","Yozishish"); inp.maxLength=120; inp.placeholder="Yozing…"; inp.enterKeyHint="send"; inp.setAttribute("aria-label","Xabar"); royxat.setAttribute("aria-live","polite");
{ const bosh=el("div","vbosh"), y=el("button","back","← Orqaga"), t=el("div","tez"), f=el("form","vform"); y.onclick=()=>yozYop(); bosh.append(y,el("b","","Yozishish"));
  t.append(...TEZ.map(m=>{ const x=el("button","",m); x.type="button"; x.onclick=()=>{ yoz(m); yozYop(); }; return x; }));
  f.onsubmit=e=>{ e.preventDefault(); const m=inp.value.trim(); if(!m) return; if(yoz(m)) inp.value=""; }; f.append(inp,yubB); varaq.append(bosh,royxat,t,f); document.body.append(varaq); }
let oqilmagan=0;
const yoz=m=>{ const h=Date.now(); if(h-songgi<400) return false; songgi=h; tit(); return jonat({t:"yoz",m}); };
function qosh(kim,m,men){ const d=el("div","gap"+(men?" men":"")); if(!men) d.append(el("b","",kim)); d.append(el("span","",m)); royxat.append(d); while(royxat.children.length>60) royxat.firstChild.remove(); royxat.scrollTop=1e9; bosh(); }
const bosh=()=>royxat.classList.toggle("bosh",!royxat.children.length); bosh();
function yozOch(){ tit(); varaq.hidden=false; oqilmagan=0; soni.hidden=true; royxat.scrollTop=1e9; surish(); }
function yozYop(){ varaq.hidden=true; inp.blur(); }
yozB.onclick=yozOch;
const vv=window.visualViewport; function surish(){ if(vv) varaq.style.bottom=Math.max(0,innerHeight-vv.height-vv.offsetTop)+"px"; } if(vv) for(const e of ["resize","scroll"]) vv.addEventListener(e,surish);
function keldiYoz(m){
  const j=onl()&&onl().joylar[m.i]; if(j&&m.i&&jim.has(j.vid)) return; qosh(m.ism,m.m,m.i===0);
  if(m.i) chal("xabar"); if(varaq.hidden){ pufak(m.i,m.m); if(m.i){ oqilmagan++; soni.textContent=Math.min(99,oqilmagan); soni.hidden=false; } }
}

/* ovozli suhbat: har kim har kim bilan to'g'ridan-to'g'ri. Mikrofon yoqmagan odam ham eshitadi */
const pclar=new Map(); let oqim=null, yoq=false, ice=[], menVid=0, menOlch=null, gapir=new Set(), yoqilyapti=false;
function olchagich(s){ try{ const c=Tovush.ctx(), a=c.createAnalyser(); a.fftSize=512; const m=c.createMediaStreamSource(s); m.connect(a); return {a,m,d:new Uint8Array(512)}; }catch(e){ return null; } }
const kuch=o=>{ if(!o) return 0; o.a.getByteTimeDomainData(o.d); let k=0; for(const v of o.d) k+=(v-128)*(v-128); return Math.sqrt(k/512)/128; };
function pcOl(vid){
  let x=pclar.get(vid); if(x) return x;
  const pc=new RTCPeerConnection({iceServers:ice}), audio=new Audio(); audio.autoplay=true; audio.setAttribute("playsinline",""); audio.muted=jim.has(vid);
  x={pc,audio,muloyim:menVid>vid,qil:false,rad:false,nav:Promise.resolve(),kand:[],pending:[],olch:null}; pclar.set(vid,x);
  const yub=d=>{ if(pclar.get(vid)===x) jonat({t:"rtc",vid,d}); };
  pc.onicecandidate=e=>{ if(!e.candidate) return; x.kand.push(e.candidate.toJSON()); if(x.kand.length===1) setTimeout(()=>{ yub({ice:x.kand.splice(0)}); },120); };
  pc.onnegotiationneeded=async()=>{ try{ x.qil=true; await pc.setLocalDescription(); yub({sdp:pc.localDescription}); }catch(e){} finally{ x.qil=false; } };
  pc.ontrack=e=>{ const s=e.streams[0]||new MediaStream([e.track]); audio.srcObject=s; const c=()=>audio.play().catch(()=>document.addEventListener("pointerdown",c,{once:true})); c(); x.olch=olchagich(s); };
  pc.onconnectionstatechange=()=>{ if(pc.connectionState==="connected")x.qayta=0; if(pc.connectionState!=="failed") return; if((x.qayta||0)<3&&pc.restartIce){ x.qayta=(x.qayta||0)+1; setTimeout(()=>{if(pclar.get(vid)===x&&pc.connectionState==="failed")pc.restartIce()},300*x.qayta); } else { const p=joyV(vid); if(p>0&&(yoq||onl().joylar[p].mik)) b.xabar(ism(p)+" bilan ovoz ulanmadi"); } };
  if(oqim) oqim.getTracks().forEach(t=>pc.addTrack(t,oqim));
  return x;
}
function uz(vid){ const x=pclar.get(vid); if(!x) return; pclar.delete(vid); x.pc.close(); x.audio.srcObject=null; gapir.delete(vid); }
function rtc(m){
  if(!m.d||joyV(m.vid)<1) return; const x=pcOl(m.vid), pc=x.pc;
  x.nav=x.nav.then(async()=>{
    if(m.d.sdp){ const s=m.d.sdp, t=s.type==="offer"&&(x.qil||pc.signalingState!=="stable"); x.rad=!x.muloyim&&t; if(x.rad) return;
      await pc.setRemoteDescription(s); for(const k of x.pending.splice(0))await pc.addIceCandidate(k).catch(()=>{}); if(s.type==="offer"){ await pc.setLocalDescription(); jonat({t:"rtc",vid:m.vid,d:{sdp:pc.localDescription}}); } }
    else for(const k of m.d.ice||[]) try{ if(!pc.remoteDescription){if(x.pending.length<48)x.pending.push(k)}else await pc.addIceCandidate(k); }catch(e){ }
  }).catch(()=>{});
}
async function mikBos(){
  if(!onl()||yoqilyapti) return; tit("medium");
  if(!oqim){
    yoqilyapti=true;
    try{ if(!navigator.mediaDevices||!window.RTCPeerConnection) throw {name:"yoq"}; oqim=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}); }
    catch(e){ yoqilyapti=false; return void b.xabar(e.name==="NotAllowedError"?"Mikrofonga ruxsat berilmadi":e.name==="NotFoundError"?"Mikrofon topilmadi":"Bu telefonda mikrofon ochilmadi"); }
    yoqilyapti=false; if(!onl()) return ovozYop(); menOlch=olchagich(oqim); pclar.forEach(x=>oqim.getTracks().forEach(t=>x.pc.addTrack(t,oqim)));
  }
  yoq=!yoq; oqim.getAudioTracks().forEach(t=>t.enabled=yoq); jonat({t:"mik",yoq}); yangila(); b.xabar(yoq?"Mikrofon yoqildi":"Mikrofon o'chdi");
}
mikB.onclick=mikBos;
function ovozYop(){ [...pclar.keys()].forEach(uz); if(oqim) oqim.getTracks().forEach(t=>t.stop()); oqim=menOlch=null; yoq=false; menVid=0; gapir.clear(); }
// har holat kelganda: kim bor, kim ketdi
function yangila(){
  const o=onl(); mikB.hidden=yozB.hidden=!o; if(!o){ return; }
  const v=o.joylar[0].vid; if(v!==menVid){ [...pclar.keys()].forEach(uz); menVid=v; if(yoq) jonat({t:"mik",yoq:true}); }
  const bor=new Set(o.joylar.filter((j,i)=>i&&j&&j.ul&&!j.bot).map(j=>j.vid)); [...pclar.keys()].forEach(x=>{ if(!bor.has(x)) uz(x); });
  if(oqim) bor.forEach(pcOl); belgila();
}
function belgila(){
  mikB.classList.toggle("yoniq",yoq); mikB.setAttribute("aria-label",yoq?"Mikrofonni o'chirish":"Mikrofonni yoqish"); mikB.setAttribute("aria-pressed",yoq);
  const o=onl(); if(o) o.joylar.forEach((j,i)=>{ const e=i&&joyEl(i); if(!e||!j) return; e.classList.toggle("mikli",!!j.mik); e.classList.toggle("jim",jim.has(j.vid)); e.classList.toggle("gap",gapir.has(j.vid)); });
}
setInterval(()=>{
  if(!onl()||!pclar.size&&!yoq) return;
  mikB.classList.toggle("gap",yoq&&kuch(menOlch)>.03);
  pclar.forEach((x,vid)=>{ const g=kuch(x.olch)>.02, p=joyV(vid), e=p>0&&joyEl(p); g?gapir.add(vid):gapir.delete(vid); if(e) e.classList.toggle("gap",g); });
},140);

let probe=null, testId=0;
function stopTest(){
  testId++;
  if(!probe)return;
  clearInterval(probe.timer);probe.meter?.m.disconnect();
  if(probe.private)probe.stream.getTracks().forEach(t=>t.stop());
  probe=null;
}
async function sinov(){
  const info=el("p","","Ruxsat kutilmoqda…"),bar=el("meter","meter");bar.max=1;
  oyna(el("h2","","Mikrofon"),info,bar,tugma("Yopish",yop,true));
  const id=testId,local=!oqim;
  try{
    const stream=oqim||await navigator.mediaDevices.getUserMedia({audio:true});
    if(testId!==id){if(local)stream.getTracks().forEach(t=>t.stop());return}
    const meter=olchagich(stream);
    probe={private:local,stream,meter,timer:setInterval(()=>{bar.value=Math.min(1,kuch(meter)*5)},100)};
    info.textContent=!local&&!yoq?"Mikrofon o‘chiq. Stolda yoqing.":local?"Gapirib ko‘ring. Bu sinovdagi ovoz boshqalarga yuborilmaydi.":"Ovoz stoldagilarga uzatilmoqda.";
    setTimeout(()=>{if(id===testId){stopTest();info.textContent="Sinov tugadi."}},12000)
  }catch{if(id===testId)info.textContent="Mikrofonni ochib bo‘lmadi. Ruxsatni tekshiring."}
}
window.addEventListener("pagehide",()=>{stopTest();ovozYop()});
return { sinov,stopTest,asbob, uchir, konfetti, odamOyna, yangila, belgila, yozYop, tozala:()=>$("fx").replaceChildren(), yozOchiq:()=>!varaq.hidden, iceQoy:a=>{ if(Array.isArray(a)) ice=a; },
  qoy(ota){ if(asbob.parentNode!==ota){ ota.append(asbob); reakO.hidden=true; } mikB.hidden=yozB.hidden=!onl(); },
  keldi(m){ if(m.t==="reak") keldiReak(m); else if(m.t==="yoz") keldiYoz(m); else if(m.t==="rtc") rtc(m); else if(m.t==="gaplar"){ royxat.replaceChildren(); m.a.forEach(x=>qosh(x.ism,x.m,x.men)); bosh(); } },
  tugat(){ stopTest();ovozYop(); yozYop(); jim.clear(); royxat.replaceChildren(); bosh(); oqilmagan=0; soni.hidden=true; $("fx").replaceChildren(); } };
};
