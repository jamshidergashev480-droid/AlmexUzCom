/* 108: o'yin qoidalari. Ekranga bog'liq emas, serverda ham shu fayl ishlaydi.
   6 -> keyingi odam 1 ta oladi, 7 -> 2 ta (7 bilan qaytarsa qo'shilib boradi), qarg'a qiroli -> 5 ta; olgan odam yurmaydi.
   8 -> o'zi yana bitta yopadi (yopolmasa topilguncha oladi). Tuz -> keyingi o'tkazib yuboriladi. Dama -> xohlagan kartaga, mast tanlanadi. */
(function(ildiz){
  const MAST=["S","C","D","H"], KUCH=["6","7","8","9","10","J","Q","K","A"], TOLA=4, CHEGARA=108;
  const OCHKO={"6":6,"7":7,"8":8,"9":0,"10":10,J:2,Q:3,K:4,A:11};
  const mast=k=>k[0], qiy=k=>k.slice(1), ochko=k=>OCHKO[qiy(k)], jam=a=>a.reduce((s,k)=>s+ochko(k),0);
  function aralash(a,r){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
  const faol=o=>o.chetda.reduce((s,x)=>s+(x?0:1),0);
  const keyingi=(o,p)=>{ do p=(p+1)%o.n; while(o.chetda[p]); return p; };
  const ust=o=>o.ustki[o.ustki.length-1], hozirMast=o=>o.mastT||mast(ust(o));

  function yangi(n,r=Math.random){
    if(![2,3,4].includes(n)) throw Error("2-4 kishi");
    return suz({tur:"108",n,ochko:Array(n).fill(0),chetda:Array(n).fill(false),qol:0,vn:0,boshlovchi:Math.floor(r()*n)},r);
  }
  function suz(o,r=Math.random){
    const k=aralash(MAST.flatMap(m=>KUCH.map(q=>m+q)),r); o.qol++;
    o.qollar=Array.from({length:o.n},(_,p)=>o.chetda[p]?[]:k.splice(-TOLA));
    let i=k.findLastIndex? k.findLastIndex(x=>["9","10","J"].includes(qiy(x))) : k.map(x=>["9","10","J"].includes(qiy(x))).lastIndexOf(true);
    if(i<0){
      // A fresh deal can put all 12 neutral cards in players' hands.
      const hands=o.qollar.filter(h=>h.some(x=>["9","10","J"].includes(qiy(x))));
      const hand=hands[Math.floor(r()*hands.length)], j=hand.findIndex(x=>["9","10","J"].includes(qiy(x)));
      i=k.length-1; [k[i],hand[j]]=[hand[j],k[i]];
    }
    o.seen=[];       // birinchi ochiq karta oddiy bo'lsin
    o.ustki=k.splice(i,1); o.seen.push(o.ustki[0]); o.koloda=k; o.mastT=null; o.jarim=0; o.yopish=false; o.oldi=false; o.bosh=0;
    if(o.chetda[o.boshlovchi]) o.boshlovchi=keyingi(o,o.boshlovchi);
    o.navbat=o.boshlovchi; o.yurdi=null; o.voqea=null; o.vn++; o.natija=null; o.tugadi=false; return o;
  }
  function olish(o,p,s,r){
    let n=0; for(;n<s;n++){
      if(!o.koloda.length){ const t=o.ustki.pop(); o.koloda=aralash(o.ustki,r); o.seen=[t]; o.ustki=[t]; if(!o.koloda.length) break; }
      o.qollar[p].push(o.koloda.pop());
    } return n;
  }
  function mumkin(o,k){
    if(o.jarim) return qiy(k)==="7";
    return qiy(k)==="Q"||mast(k)===hozirMast(o)||qiy(k)===qiy(ust(o));
  }
  const bor=(o,p)=>o.qollar[p].some(k=>mumkin(o,k));
  const tekshir=(o,p)=>{ if(o.tugadi||p!==o.navbat) throw Error("navbat emas"); };
  function otadi(o,p){ o.navbat=keyingi(o,p); o.oldi=false; o.yopish=false; }

  function qoy(o,p,k,m,r=Math.random){
    tekshir(o,p); if(!o.qollar[p].includes(k)||!mumkin(o,k)) throw Error("bu karta tushmaydi");
    const q=qiy(k); if(q==="Q"&&!MAST.includes(m)) throw Error("mast tanlang");
    o.qollar[p]=o.qollar[p].filter(x=>x!==k); o.ustki.push(k); (o.seen??=[]).push(k); o.mastT=q==="Q"?m:null;
    o.yurdi={p,k}; o.voqea=null; o.vn++; o.bosh=0; o.oldi=false; o.yopish=false;
    const kim=keyingi(o,p), oxirgi=!o.qollar[p].length;
    if(q==="8"){ o.yopish=true; if(oxirgi&&!olish(o,p,1,r)) otadi(o,p); else if(oxirgi) o.voqea={p,t:"oldi",s:1}; return; }   // 8 bilan tugatib bo'lmaydi
    if(q==="Q") o.voqea={p,t:"mast",m};
    if(q==="7"){ o.jarim+=2; if(oxirgi){ o.voqea={p:kim,t:"oldi",s:olish(o,kim,o.jarim,r)}; o.jarim=0; } }
    const jazo=q==="6"?1:k==="SK"?5:0;
    if(jazo) o.voqea={p:kim,t:"oldi",s:olish(o,kim,jazo,r)};
    if(oxirgi) return hisobla(o,p);
    if(jazo) otadi(o,kim);
    else if(q==="A"){ o.voqea={p:kim,t:"otdi"}; otadi(o,kim); }
    else otadi(o,p);
  }
  function ol(o,p,r=Math.random){
    tekshir(o,p);
    if(!o.jarim&&(o.oldi||bor(o,p))) throw Error("Avval mos kartani qo‘ying");
    o.yurdi=null; o.vn++;
    if(o.jarim){ o.voqea={p,t:"oldi",s:olish(o,p,o.jarim,r)}; o.jarim=0; return otadi(o,p); }

    const s=olish(o,p,1,r); o.voqea={p,t:s?"oldi":"otdi",s};
    if(!s){ otadi(o,p); if(++o.bosh>=faol(o)*2) hisobla(o,-1); return; }   // karta qolmadi, hamma o'tkazdi
    if(o.yopish) return;                                                  // 8 yopilguncha yana olinadi
    if(!bor(o,p)) otadi(o,p);
  }
  function otkaz(o,p){ tekshir(o,p); if(!o.oldi) throw Error("avval karta oling"); o.yurdi=null; o.voqea={p,t:"otdi"}; o.vn++; otadi(o,p); }

  function hisobla(o,tugatgan){
    const q=o.qollar.map(jam), chiqdi=[], nol=[];
    q.forEach((x,p)=>{ if(o.chetda[p]) return; o.ochko[p]+=x; if(o.ochko[p]===CHEGARA&&x){ o.ochko[p]=0; nol.push(p); } });
    const eng=Math.min(...o.ochko.filter((_,p)=>!o.chetda[p]));
    o.ochko.forEach((x,p)=>{ if(!o.chetda[p]&&x>CHEGARA&&x!==eng){ o.chetda[p]=true; chiqdi.push(p); } });
    o.natija={q,tugatgan,chiqdi,nol}; o.tugadi=true; o.jarim=0; o.yopish=false;
    if(tugatgan>=0) o.boshlovchi=tugatgan;
  }
  const golib=o=>o.tugadi&&faol(o)===1?o.chetda.indexOf(false):-1;

  /* Bot: o'z qo'li va boshqalarning karta sonini biladi */
  function bot(o,p){
    const q=o.qollar[p], a=q.filter(k=>mumkin(o,k)); if(!a.length) return {t:o.oldi?"otkaz":"ol"};
    const son=m=>q.filter(k=>mast(k)===m&&qiy(k)!=="Q").length, xavf=o.qollar[keyingi(o,p)].length<=2;
    const next=keyingi(o,p), reset=o.ochko[p]+jam(q)-108;
    const left=new Set(o.seen||o.ustki);
    const chance=m=>KUCH.filter(v=>!left.has(m+v)&&!q.includes(m+v)).length;
    const suit=m=>son(m)*4-chance(m);
    const baho=k=>{
      const z=qiy(k); if(q.length===1) return 99;
      const extra=z==="A"||z==="6"||k==="SK";
      const rest=q.filter(x=>x!==k), follow=rest.filter(x=>qiy(x)==="Q"||qiy(x)===z||mast(x)===mast(k));
      const chain=(z==="8"||extra&&faol(o)===2);
      const tactic=(chain?(follow.length?(rest.length===1&&qiy(rest[0])!=="8"?80:7):-9):0)
        +(reset===ochko(k)&&xavf?16:0)+(o.ochko[p]+jam(q)>108?ochko(k)*.7:0)
        +(extra&&o.ochko[next]>90?4:0)-chance(mast(k))*.35
        -(z==="7"&&o.seen&&o.seen.filter(x=>qiy(x)==="7").length<2?1:0);
      return tactic+ochko(k)*.6+son(mast(k))*.8+(z==="Q"?-9:0)+(z==="7"||z==="6"||k==="SK"?(xavf?9:1):0)+(z==="A"?(xavf?4:1):0)+(z==="8"?(son(mast(k))>1?2:-12):0); };
    const k=a.reduce((x,y)=>baho(y)>baho(x)?y:x);
    return {t:"qoy",k,m:MAST.reduce((x,y)=>suit(y)>suit(x)?y:x)};
  }
  function harakat(o,p,b,r){ b.t==="qoy"?qoy(o,p,b.k,b.m,r):b.t==="ol"?ol(o,p,r):otkaz(o,p); }
  const botYur=(o,p,r)=>harakat(o,p,bot(o,p),r);

  const api={MAST,KUCH,CHEGARA,mast,qiy,ochko,jam,yangi,suz,mumkin,bor,ust,hozirMast,qoy,ol,otkaz,golib,bot,botYur,harakat,keyingi,faol};
  if(typeof module!=="undefined"&&module.exports) module.exports=api; else ildiz.O108=api;
})(typeof self!=="undefined"?self:this);
