/* Taxta ekrani: donalar, bosib yoki surib yurish. Qoidani bilmaydi, unga ruxsat etilgan yurishlar beriladi */
(()=>{
const D=(p,x="")=>`<path d="${p}"/>${x}`, C=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`, TAG=D("M11 40.5v-2.2c0-2 1.3-3.3 3.2-3.3h16.6c1.9 0 3.2 1.3 3.2 3.3v2.2z");
const SHAKL={
  1:D("M17.8 20.5h9.4l-1.5 2.6c.5 4.6 2.2 8.3 5 11.9H14.3c2.8-3.6 4.5-7.3 5-11.9z")+C(22.5,14.6,6.1)+TAG,
  2:D("M14.2 35c-.2-6.4 3-9.8 6.6-13.4-2.7 0-4.7 1.3-6.3 3.4-1.1 1.4-3.6 1.5-4.7.1-1-1.3-.7-2.9.2-4.2l5.3-7.6c.7-1 1-2.4.8-4.6l4.2 2.6C28.6 11.8 34.6 18 34.4 28c0 2.700-.4 5-1.200 7z",'<circle class="koz" cx="18.700" cy="16" r="1.500"/><path class="chz" d="M25.500 15.500c3.500 2.800 5.200 7 5 13"/>'),
  3:D("M22.5 9.800c5.300 4.200 8.500 8.700 8.500 13.200 0 3.300-1.700 5.600-4.300 7l1.800 5h-12l1.800-5c-2.600-1.400-4.300-3.700-4.300-7 0-4.500 3.200-9 8.500-13.200z",'<path class="chz" d="M25.800 15.200l-5 6.600"/>')+C(22.5,7.700,2.700)+TAG,
  4:D("M12 8h5.300v3.700h2.700V8h5v3.700h2.700V8H33v8.200l-3.200 3V30l2.700 5h-20l2.700-5V19.200l-3.200-3z",'<path class="chz" d="M15.200 19.700h14.600M15.200 29.800h14.600"/>')+TAG,
  5:D("M8.700 14.500l5.800 17.300L13.300 35h18.400l-1.200-3.200 5.800-17.300-6.700 9.200-2-12.700-5.100 11.700L17.400 11l-2 12.700z",'<path class="chz" d="M14.700 31.500c5-1.500 10.600-1.500 15.600 0"/>')+C(8.200,12.700,2.500)+C(17.200,8.900,2.500)+C(27.800,8.900,2.500)+C(36.800,12.700,2.500)+TAG,
  6:D("M20.800 3.500h3.400V7h3.500v3.300h-3.500v4h-3.400v-4h-3.500V7h3.500z")+D("M22.5 13.500c3.200 0 4.700 2.800 3.800 6 3.400-3.700 10.900-3.200 10.900 3.300 0 4.200-3.400 6.800-6.200 9.200V35H14v-3c-2.800-2.400-6.200-5-6.200-9.200 0-6.500 7.500-7 10.900-3.300-.9-3.200.6-6 3.800-6z",'<path class="chz" d="M14.500 31.500c5-1.500 11-1.500 16 0"/>')+TAG};
SHAKL[2]+=TAG;
const TOJ='<path class="toj" d="M13 30l-2-12 6.500 5L22.500 14l5 9 6.500-5-2 12z"/>';
const rasm=(tur,v)=>tur==="shaxmat"?`<svg viewBox="0 0 45 45" class="${v>0?"oq":"qo"}" aria-hidden="true">${SHAKL[Math.abs(v)]}</svg>`
  :`<svg viewBox="0 0 45 45" class="tosh ${v>0?"oq":"qo"}" aria-hidden="true"><circle cx="22.500" cy="24" r="17.500" class="soya"/><circle cx="22.500" cy="22" r="17.500"/><circle cx="22.500" cy="22" r="12.500" class="hal"/>${Math.abs(v)===2?TOJ:'<circle cx="22.500" cy="22" r="7" class="hal"/>'}</svg>`;
const kam=matchMedia("(prefers-reduced-motion:reduce)").matches;

window.Doska=({ildiz,yurdi,farzin,xato})=>{
  let signature="", ag=false, tur="", list=[], yol=[], sud=null, vn=-1, donalar=new Map(), oz=1;
  const kat=document.createElement("div"), ust=document.createElement("div"); kat.className="kat"; ust.className="ust"; ildiz.append(kat,ust);
  for(let i=0;i<64;i++){ const e=document.createElement("div"); e.className="k"+((((i>>3)+i)&1)?" q":""); kat.append(e); }
  const kor=k=>ag?63-k:k, qoy=(e,k)=>{ const i=kor(k); e.style.transform=`translate(${(i&7)*100}%,${(i>>3)*100}%)`; };
  const katak=k=>kat.children[kor(k)], nomzod=()=>list.filter(m=>yol.every((k,i)=>m.y[i]===k));
  function yangiD(v,k){ const e=document.createElement("div"); e.className="dona"; e.innerHTML=rasm(tur,v); e.v=v; qoy(e,k); ust.append(e); return e; }
  function belgila(x){
    for(const e of kat.children) e.classList.remove("tan","nish","nishu","oxir","shox","shart");
    if(x) belgila.x=x; const {oxirgi,shox}=belgila.x||{};
    if(oxirgi) for(const k of [oxirgi.y[0],oxirgi.y[oxirgi.y.length-1]]) katak(k).classList.add("oxir"); if(shox>=0) katak(shox).classList.add("shox");
    yol.forEach(k=>katak(k).classList.add("tan"));
    if(yol.length) for(const m of nomzod()) if(m.y.length>yol.length) katak(m.y[yol.length]).classList.add(m.o.length?"nishu":"nish");
    if(!yol.length&&tur==="shashka"&&list.length&&list[0].o.length) for(const m of list) katak(m.y[0]).classList.add("shart");
  }
  // eski donalarni yangi holatga silliq ko'chirish
  function chiz(b,x){
    const next=[x.tur,+x.ag,b.join(","),x.list.length,JSON.stringify(x.oxirgi),x.shox].join("/");
    if(next===signature) {vn=x.vn;return}
    signature=next;
    const boshqa=x.tur!==tur||x.ag!==ag; tur=x.tur; ag=x.ag; oz=x.oz; ildiz.dataset.tur=tur; if(boshqa||x.vn===0){ ust.replaceChildren(); donalar.clear(); koord(); }
    const yangi=new Map(), eski=donalar, o=x.vn!==vn&&!boshqa?x.oxirgi:null, meniki=o&&o.p===0; vn=x.vn; list=x.list; yol=[]; sud=null;
    if(o){ const f=o.y[0], z=o.y[o.y.length-1], e=eski.get(f); if(e&&!b[f]&&b[z]){ eski.delete(f); yangi.set(z,e); const j=ust.clientWidth/8;
      if(e.v!==b[z]){ e.v=b[z]; e.innerHTML=rasm(tur,b[z]); }
      if(!meniki&&!kam&&o.y.length>2) e.animate(o.y.map(k=>{ const i=kor(k); return {transform:`translate(${(i&7)*j}px,${(i>>3)*j}px)`}; }),{duration:230*(o.y.length-1),easing:"ease-in-out"});
      qoy(e,z); } }
    for(let k=0;k<64;k++) if(b[k]&&!yangi.has(k)){ const e=eski.get(k); if(e&&e.v===b[k]){ yangi.set(k,e); eski.delete(k); qoy(e,k); } }
    for(let k=0;k<64;k++) if(b[k]&&!yangi.has(k)){ let e; for(const [q,d] of eski) if(d.v===b[k]&&!b[q]){ e=d; eski.delete(q); break; } if(e) qoy(e,k); else e=yangiD(b[k],k); yangi.set(k,e); }
    eski.forEach(e=>{ e.classList.add("urildi"); setTimeout(()=>e.remove(),240); }); donalar=yangi; ust.querySelectorAll(".sur").forEach(e=>e.classList.remove("sur")); belgila(x);
  }
  function koord(){ [...kat.children].forEach((e,i)=>{ const k=ag?63-i:i, a=[]; if((i&7)===0) a.push(`<i class="raq">${8-(k>>3)}</i>`); if(i>55) a.push(`<i class="har">${"abcdefgh"[k&7]}</i>`); e.innerHTML=a.join(""); }); }
  async function tamom(m){ let y=m; if(m.length>1){ const p=await farzin(m.map(x=>x.p)); if(!p||!list.length){ yol=[]; qaytar(m[0].y[0]); return belgila(); } y=m.filter(x=>x.p===p); } signature=""; list=[]; yurdi(y[0]); }
  const qaytar=k=>{ const e=donalar.get(k); if(e) qoy(e,k); };
  function bos(k,suring){
    if(!list.length) return false;
    if(yol.length){
      const c=nomzod(), s=c.filter(m=>m.y[yol.length]===k);
      if(s.length){ yol.push(k); const t=nomzod(), aniq=t.filter(m=>m.y.length===yol.length); qoy(donalar.get(yol[0]),k); if(aniq.length===t.length) tamom(aniq); else belgila(); return true; }
      const oxir=c.filter(m=>m.y[m.y.length-1]===k&&m.y.length>yol.length); if(oxir.length===1){ qoy(donalar.get(yol[0]),k); tamom(oxir); return true; }
      if(yol.length>1){ return false; }                        // zanjir boshlangan: davom ettirish shart
    }
    if(list.some(m=>m.y[0]===k)){ yol=[k]; belgila(); return true; }
    if(donalar.get(k)&&donalar.get(k).v*oz>0&&!suring) xato(tur==="shashka"&&list[0].o.length?"Urish shart":"Bu dona yurolmaydi");
    if(yol.length){ yol=[]; belgila(); } return false;
  }
  const qayer=e=>{ const r=ust.getBoundingClientRect(), x=Math.floor((e.clientX-r.left)/r.width*8), y=Math.floor((e.clientY-r.top)/r.height*8); return x<0||y<0||x>7||y>7?-1:kor(y*8+x); };
  ust.addEventListener("pointerdown",e=>{
    if(e.button) return; const k=qayer(e); if(k<0) return; const joyi=yol.length>1?yol[yol.length-1]:k, bor=yol.length===1&&yol[0]===k, davom=yol.length>1&&joyi===k;
    if(davom||list.some(m=>m.y[0]===k)&&!(yol.length&&nomzod().some(m=>m.y[yol.length]===k))&&yol.length<2){ if(!davom&&!bor) bos(k); const d=donalar.get(yol[0]); if(d){ sud={d,id:e.pointerId,x:e.clientX,y:e.clientY,bor:bor&&!davom,yurdi:false}; try{ ust.setPointerCapture(e.pointerId); }catch(z){} } }
    else bos(k); });
  ust.addEventListener("pointermove",e=>{ if(!sud||sud.id!==e.pointerId) return; if(!sud.yurdi&&Math.hypot(e.clientX-sud.x,e.clientY-sud.y)<7) return; sud.yurdi=true; const r=ust.getBoundingClientRect(), j=r.width/8; sud.d.classList.add("sur"); sud.d.style.transform=`translate(${e.clientX-r.left-j/2}px,${e.clientY-r.top-j*(e.pointerType==="touch"?.95:.5)}px) scale(1.18)`; });
  const qoyib=e=>{ if(!sud||sud.id!==e.pointerId) return; const s=sud; sud=null; s.d.classList.remove("sur");
    if(!s.yurdi){ if(s.bor){ yol=[]; belgila(); } return; } const h=yol[yol.length-1], k=e.type==="pointerup"?qayer(e):-1; if(k<0||k===h||!bos(k,true)){ qoy(s.d,h); if(!yol.length&&list.some(m=>m.y[0]===h)){ yol=[h]; belgila(); } } };
  ust.addEventListener("pointerup",qoyib); ust.addEventListener("pointercancel",qoyib);
  return {chiz,tozala(){ signature="";list=[]; yol=[]; belgila(); }};
};
window.Doska.rasm=rasm;
})();
