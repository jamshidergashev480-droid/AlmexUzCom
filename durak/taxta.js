/* Shaxmat va shashka (rus shashkasi): qoidalar, soat, natija va bot. Ekranga bog'liq emas: saytda, serverda va fikr.js ichida shu fayl ishlaydi.
   Taxta: 64 katak, 0 = a8, 63 = h1. Oq donalar musbat, qora manfiy. t: 1 oq yuradi, -1 qora. Yurish: {y:[qayerdan,...,qayerga], o:[urilganlar], p:farzinlanish} */
(function(ildiz){
const ich=(r,c)=>r>=0&&r<8&&c>=0&&c<8;

/* ---------- shaxmat: 1 piyoda 2 ot 3 fil 4 rux 5 farzin 6 shoh ---------- */
const OT=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]], QIYA=[[-1,-1],[-1,1],[1,-1],[1,1]], TOGRI=[[-1,0],[1,0],[0,-1],[0,1]], HAMMA=[...QIYA,...TOGRI];
const X={
  bosh:()=>({b:[-4,-2,-3,-5,-6,-3,-2,-4,...Array(8).fill(-1),...Array(32).fill(0),...Array(8).fill(1),4,2,3,5,6,3,2,4],t:1,c:15,e:-1,y:0}),
  hujum(b,k,kim){                         // k katakka "kim" tomoni hujum qilyaptimi
    const r=k>>3,c=k&7;
    for(const d of [-1,1]) if(ich(r+kim,c+d)&&b[(r+kim)*8+c+d]===kim) return true;
    for(const [a,z] of OT) if(ich(r+a,c+z)&&b[(r+a)*8+c+z]===2*kim) return true;
    for(let i=0;i<8;i++){ const [a,z]=HAMMA[i]; let x=r+a,y=c+z,q=1; while(ich(x,y)){ const p=b[x*8+y]*kim; if(p){ if(p===5||(p===6&&q===1)||p===(i<4?3:4)) return true; break; } x+=a; y+=z; q++; } }
    return false;
  },
  shox:h=>X.hujum(h.b,h.b.indexOf(6*h.t),-h.t),
  xom(h,faqatUr){
    const {b,t}=h, n=[];
    for(let k=0;k<64;k++){ const p=b[k]*t; if(p<=0) continue; const r=k>>3,c=k&7;
      const q=(r2,c2)=>{ const z=r2*8+c2; if(b[z]*t>0) return false; if(b[z]) n.push({y:[k,z],o:[z]}); else if(!faqatUr) n.push({y:[k,z],o:[]}); return !b[z]; };
      if(p===1){
        const r2=r-t, son=r2===0||r2===7, qosh=(z,o)=>{ if(son) for(const f of [5,2,4,3]) n.push({y:[k,z],o,p:f}); else n.push({y:[k,z],o}); };
        if(!b[r2*8+c]&&(!faqatUr||son)){ qosh(r2*8+c,[]); if(!faqatUr&&r===(t>0?6:1)&&!b[(r2-t)*8+c]) n.push({y:[k,(r2-t)*8+c],o:[]}); }
        for(const d of [-1,1]) if(ich(r2,c+d)){ const z=r2*8+c+d; if(b[z]*t<0) qosh(z,[z]); else if(z===h.e) n.push({y:[k,z],o:[r*8+c+d]}); }
      }
      else if(p===2){ for(const [a,z] of OT) if(ich(r+a,c+z)) q(r+a,c+z); }
      else if(p===6){
        for(const [a,z] of HAMMA) if(ich(r+a,c+z)) q(r+a,c+z);
        if(!faqatUr&&k===(t>0?60:4)&&!X.hujum(b,k,-t)){ const s=t>0?h.c:h.c>>2;
          if(s&1&&!b[k+1]&&!b[k+2]&&!X.hujum(b,k+1,-t)) n.push({y:[k,k+2],o:[]});
          if(s&2&&!b[k-1]&&!b[k-2]&&!b[k-3]&&!X.hujum(b,k-1,-t)) n.push({y:[k,k-2],o:[]}); }
      }
      else for(const [a,z] of p===3?QIYA:p===4?TOGRI:HAMMA){ let x=r+a,y=c+z; while(ich(x,y)&&q(x,y)){ x+=a; y+=z; } }
    }
    return n;
  },
  yur(h,m){
    const b=h.b.slice(), [f,z]=m.y, p=b[f], a=Math.abs(p), t=h.t; let c=h.c, e=-1;
    for(const o of m.o) b[o]=0; b[f]=0; b[z]=m.p?m.p*t:p;
    if(a===6){ c&=t>0?12:3; if(Math.abs(z-f)===2){ const o=z>f; b[(f+z)/2]=4*t; b[o?z+1:z-2]=0; } }
    for(const [k,x] of [[63,1],[56,2],[7,4],[0,8]]) if(f===k||z===k) c&=~x;
    if(a===1&&Math.abs(z-f)===16) for(const d of [-1,1]) if(ich(0,(z&7)+d)&&b[z+d]===-t) e=(f+z)/2;
    return {b,t:-t,c,e,y:a===1||m.o.length?0:h.y+1};
  },
  yurishlar:h=>X.xom(h).filter(m=>{ const n=X.yur(h,m); return !X.hujum(n.b,n.b.indexOf(6*h.t),-h.t); }),
  kuchsiz(b,t){                           // t tomoni (berilmasa ikkalasi) mot qilolmaydi
    const a=[]; b.forEach((p,k)=>{ if(p&&Math.abs(p)!==6&&(!t||p*t>0)) a.push([Math.abs(p),((k>>3)+k)&1]); });
    return !a.length||(a.length===1&&(a[0][0]===2||a[0][0]===3))||(!t&&a.every(x=>x[0]===3&&x[1]===a[0][1]));
  },
  kalit:h=>h.b.join("")+h.t+h.c+"/"+h.e,
  tugash(h,n){ if(!n) return X.shox(h)?["mot",-h.t]:["pat",0]; if(X.kuchsiz(h.b)) return ["kuchsiz",0]; if(h.y>=100) return ["50",0]; return null; },
  NARX:[0,100,320,335,500,950,0],
  baho(h){ let s=0, og=0; const b=h.b; for(let k=0;k<64;k++){ const a=Math.abs(b[k]); if(a>1&&a<6) og+=X.NARX[a]; }
    for(let k=0;k<64;k++){ const p=b[k]; if(!p) continue; const a=Math.abs(p), oq=p>0, r=oq?7-(k>>3):k>>3, c=k&7, m=3.5-Math.max(Math.abs(r-3.5),Math.abs(c-3.5));
      let v=X.NARX[a]; if(a===1) v+=r*r*1.6+(c>1&&c<6?r*3:0)+(og<2600?r*r*2:0); else if(a===2) v+=m*13-(r===0?14:0); else if(a===3) v+=m*7-(r===0?12:0); else if(a===4) v+=r===6?18:c>2&&c<5?6:0; else if(a===5) v+=m*2; else v+=og<2400?m*12:(r===0?(c<3||c>5?26:0):-r*22);
      s+=oq?v:-v; }
    return s*h.t; }
};

/* ---------- shashka: 1 oddiy, 2 damka. Urish shart, orqaga ham uriladi, damka uzoq yuradi ---------- */
const S={
  bosh:()=>({b:Array.from({length:64},(_,k)=>((k>>3)+k)&1?(k<24?-1:k>39?1:0):0),t:1,y:0}),
  urish(b,k,p,urilgan,yol,n){              // k dan boshlab barcha urish zanjirlari
    const r=k>>3,c=k&7,t=p>0?1:-1; let bor=false;
    for(const [a,z] of QIYA){
      let x=r+a,y=c+z; if(Math.abs(p)===2) while(ich(x,y)&&!b[x*8+y]){ x+=a; y+=z; }
      if(!ich(x,y)) continue; const d=x*8+y; if(b[d]*t>=0||urilgan.includes(d)) continue;
      x+=a; y+=z; if(!ich(x,y)||b[x*8+y]) continue; bor=true;
      const u=[...urilgan,d];
      if(Math.abs(p)===1){ const l=x*8+y, p2=x===(t>0?0:7)?2*t:p; if(!S.urish(b,l,p2,u,[...yol,l],n)) n.push({y:[...yol,l],o:u}); }
      else { const oddiy=[]; let zanjir=false; while(ich(x,y)&&!b[x*8+y]){ const l=x*8+y; if(S.urish(b,l,p,u,[...yol,l],n)) zanjir=true; else oddiy.push({y:[...yol,l],o:u}); x+=a; y+=z; } if(!zanjir) n.push(...oddiy); }
    }
    return bor;
  },
  yurishlar(h,faqatUr){
    const {b,t}=h, n=[];
    for(let k=0;k<64;k++) if(b[k]*t>0){ const p=b[k]; b[k]=0; S.urish(b,k,p,[],[k],n); b[k]=p; }
    if(n.length||faqatUr) return n;
    for(let k=0;k<64;k++){ const p=b[k]*t; if(p<=0) continue; const r=k>>3,c=k&7;
      for(const [a,z] of QIYA){ if(p===1&&a!==-t) continue; let x=r+a,y=c+z; while(ich(x,y)&&!b[x*8+y]){ n.push({y:[k,x*8+y],o:[]}); if(p===1) break; x+=a; y+=z; } } }
    return n;
  },
  yur(h,m){
    const b=h.b.slice(), f=m.y[0], z=m.y[m.y.length-1], p=b[f], t=h.t; for(const o of m.o) b[o]=0; b[f]=0;
    const damka=Math.abs(p)===2||m.y.some((k,i)=>i&&(k>>3)===(t>0?0:7)); b[z]=damka?2*t:p;
    return {b,t:-t,y:Math.abs(p)===2&&!m.o.length?h.y+1:0};
  },
  kalit:h=>h.b.join("")+h.t, shox:()=>false, kuchsiz:()=>false,
  tugash(h,n){ return !n?["qoldi",-h.t]:h.y>=30?["15",0]:null; },
  baho(h){ let s=0,j=0; for(let k=0;k<64;k++){ const p=h.b[k]; if(!p) continue; j++; const oq=p>0, r=oq?7-(k>>3):k>>3, c=k&7; let v=Math.abs(p)===2?330+(c>1&&c<6?8:0):100+r*3+(c>1&&c<6&&r>1&&r<6?5:0)+(r===0?6:0); s+=oq?v:-v; } return s*h.t+(s*h.t>0?1:-1)*(24-j)*1.5; }
};
const Q={shaxmat:X,shashka:S};

/* ---------- o'yin: ikki o'rindiq, soat, natija ---------- */
const DAQ=[3,5,10], QOSH={3:2,5:3,10:5};
function yangi(tur,r=Math.random,daq=0){ return suz({tur,n:2,vn:0,qol:0,hisob:[0,0],oq:r()<.5?1:0,daq:DAQ.includes(daq)?daq:0}); }
function suz(o,hozir=Date.now()){
  o.qol++; o.vn++; o.oq=1-o.oq; o.h=Q[o.tur].bosh(); o.navbat=o.oq; o.tugadi=false; o.natija=null; o.durang=-1; o.rad=[-9,-9]; o.soni=0; o.oxirgi=null; o.shox=false; o.takror={[Q[o.tur].kalit(o.h)]:1};
  o.vaqt=o.daq?[o.daq*60000,o.daq*60000]:null; o.boshi=hozir; return o;
}
const yurishlar=o=>o.tugadi?[]:Q[o.tur].yurishlar(o.h);
const oquv=(o,t)=>t>0?o.oq:1-o.oq;        // rang -> o'rindiq
function tugat(o,g,s){ o.tugadi=true; o.natija={g,s}; o.durang=-1; if(g<0){ o.hisob[0]+=.5; o.hisob[1]+=.5; } else o.hisob[g]++; o.vn++; }
const qoldi=(o,hozir=Date.now())=>o.vaqt?Math.max(0,o.vaqt[o.navbat]-(hozir-o.boshi)):0;
function vaqtTugadi(o){ if(o.tugadi||!o.vaqt) return; o.vaqt[o.navbat]=0; const r=1-o.navbat; Q[o.tur].kuchsiz(o.h.b,-o.h.t)?tugat(o,-1,"vaqt"):tugat(o,r,"vaqt"); }
function harakat(o,p,m,hozir=Date.now()){
  if(o.tugadi) throw Error("tugagan");
  if(m.t==="taslim") return tugat(o,1-p,"taslim");
  if(m.t==="durang"){
    if(o.durang===1-p){ if(m.ha===false){ o.durang=-1; o.vn++; return; } return tugat(o,-1,"kelishuv"); }
    if(m.ha===false||o.durang===p) return; if(o.soni-o.rad[p]<6) throw Error("kuting"); o.rad[p]=o.soni; o.durang=p; o.vn++; return;   // ketma-ket bezovta qilib bo'lmaydi
  }
  if(m.t!=="yur"||p!==o.navbat||!Array.isArray(m.y)) throw Error("navbat emas");
  if(o.vaqt&&qoldi(o,hozir)<=0) return vaqtTugadi(o);
  const E=Q[o.tur], z=E.yurishlar(o.h).find(x=>x.y.length===m.y.length&&x.y.every((k,i)=>k===m.y[i])&&(!x.p||x.p===(m.p||5))); if(!z) throw Error("bunday yurib bo'lmaydi");
  if(o.vaqt) o.vaqt[p]=qoldi(o,hozir)+QOSH[o.daq]*1000;
  o.h=E.yur(o.h,z); o.boshi=hozir; o.navbat=1-p; o.soni++; o.vn++; o.oxirgi={p,...z}; if(o.durang===1-p) o.durang=-1;
  if(o.h.y===0) o.takror={}; const k=E.kalit(o.h); o.takror[k]=(o.takror[k]||0)+1; o.shox=E.shox(o.h);
  const x=E.tugash(o.h,E.yurishlar(o.h).length)||(o.takror[k]>=3?["takror",0]:null); if(x) tugat(o,x[1]?oquv(o,x[1]):-1,x[0]);
}

/* ---------- bot: alfa-beta qidiruv ---------- */
function fikr(tur,h,daraja,r=Math.random){
  const E=Q[tur], tugash=Date.now()+(daraja===3?1300:700), INF=1e6; let nod=0; class Vaqt extends Error{}
  const tart=a=>{ for(const m of a) m.q=m.o.length?(tur==="shaxmat"?10*X.NARX[Math.abs(H.b[m.o[0]])]-X.NARX[Math.abs(H.b[m.y[0]])]/10+5000:m.o.length*100):m.p?4000:0; return a.sort((x,y)=>y.q-x.q); }; let H=h;
  const qonun=(eski,n)=>tur==="shashka"||!X.hujum(n.b,n.b.indexOf(6*eski.t),-eski.t);
  function tin(h,a,b,d){                   // urishlar tugaguncha hisoblash
    if((++nod&1023)===0&&Date.now()>tugash) throw new Vaqt();
    if(tur==="shashka"){ const u=S.yurishlar(h,true); if(!u.length) return S.yurishlar(h).length?S.baho(h):-INF+50; let v=-INF; for(const m of u){ v=Math.max(v,-tin(S.yur(h,m),-b,-a,d-1)); a=Math.max(a,v); if(a>=b) break; } return v; }
    let v=X.baho(h); if(v>=b||d<=0) return v; a=Math.max(a,v); H=h;
    for(const m of tart(X.xom(h,true))){ const n=X.yur(h,m); if(!qonun(h,n)) continue; v=Math.max(v,-tin(n,-b,-a,d-1)); a=Math.max(a,v); if(a>=b) break; }
    return v;
  }
  function qidir(h,d,a,b,ply){
    if((++nod&1023)===0&&Date.now()>tugash) throw new Vaqt();
    if(d<=0) return tin(h,a,b,6);
    H=h; const l=tart(tur==="shaxmat"?X.xom(h):S.yurishlar(h)); let v=-INF, bor=false;
    for(const m of l){ const n=E.yur(h,m); if(!qonun(h,n)) continue; bor=true; const s=-qidir(n,d-1+(tur==="shashka"&&m.o.length?.5:0),-b,-a,ply+1); if(s>v) v=s; if(v>a) a=v; if(a>=b) break; }
    if(!bor) return tur==="shashka"||X.shox(h)?-INF+ply:0; if(h.y>=(tur==="shaxmat"?100:30)) return 0; return v;
  }
  let l=E.yurishlar(h); if(!l.length) return null; if(l.length===1) return l[0]; H=h; l=tart(l);
  const chuq=daraja===1?1:daraja===2?(tur==="shaxmat"?2:4):40, shovqin=daraja===1?(tur==="shaxmat"?170:70):daraja===2?22:3, sh=new Map(l.map(m=>[m,(r()-.5)*2*shovqin])); let eng=l[0];
  for(let d=1;d<=chuq;d++){
    let a=-INF, top=null; const s=new Map();
    try{ for(const m of l){ const v=-qidir(E.yur(h,m),d-1,-INF,-(a-2*shovqin),1)+sh.get(m); s.set(m,v); if(v>a||!top){ a=v; top=m; } } }catch(e){ if(!(e instanceof Vaqt)) throw e; if(top&&s.get(top)>(s.get(eng)??INF)) eng=top; break; }
    eng=top; l.sort((x,y)=>s.get(y)-s.get(x)); if(Math.abs(a)>INF-500) break;
  }
  return eng;
}
const api={Q,DAQ,QOSH,yangi,suz,yurishlar,harakat,qoldi,vaqtTugadi,tugat,fikr,bor:t=>t==="shaxmat"||t==="shashka"};
if(typeof module!=="undefined"&&module.exports) module.exports=api; else ildiz.Taxta=api;
})(typeof self!=="undefined"?self:this);
