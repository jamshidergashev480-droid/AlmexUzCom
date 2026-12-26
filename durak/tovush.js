/* Sozlamalar, o'yin tovushlari (fayl yo'q, hammasi shu yerda yasaladi) va titrash */
(()=>{
const SK="oyin:sozlama", T=window.Telegram&&window.Telegram.WebApp;
const soz={tovush:true,titrash:true,toliq:true};
try{ Object.assign(soz,JSON.parse(localStorage.getItem(SK)||"{}")); }catch(e){}
let c=null, asos=null, shov=null;
function ctx(){
  if(!c){ const A=window.AudioContext||window.webkitAudioContext; if(!A) return null; c=new A(); asos=c.createGain(); asos.gain.value=.5; asos.connect(c.destination);
    shov=c.createBuffer(1,c.sampleRate*.5,c.sampleRate); const d=shov.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; }
  if(c.state!=="running") c.resume().catch(()=>{}); return c;
}
for(const e of ["pointerdown","touchend","click"]) document.addEventListener(e,()=>{ if(soz.tovush||c) ctx(); },{passive:true});
const nota=(f,t,d,v=.25,tur="sine",f2)=>{ const o=c.createOscillator(), g=c.createGain(), b=c.currentTime+t; o.type=tur; o.frequency.setValueAtTime(f,b); if(f2) o.frequency.exponentialRampToValueAtTime(f2,b+d);
  g.gain.setValueAtTime(.0001,b); g.gain.exponentialRampToValueAtTime(v,b+.012); g.gain.exponentialRampToValueAtTime(.0001,b+d); o.connect(g).connect(asos); o.start(b); o.stop(b+d+.03); };
const shuv=(t,d,v,f,f2,q=.8)=>{ const s=c.createBufferSource(), l=c.createBiquadFilter(), g=c.createGain(), b=c.currentTime+t; s.buffer=shov; l.type="bandpass"; l.Q.value=q; l.frequency.setValueAtTime(f,b); l.frequency.exponentialRampToValueAtTime(f2||f,b+d);
  g.gain.setValueAtTime(v,b); g.gain.exponentialRampToValueAtTime(.0001,b+d); s.connect(l).connect(g).connect(asos); s.start(b,Math.random()*.2,d+.03); };
const N={
  bos:()=>shuv(0,.03,.25,3200,2400),
  karta:()=>{ shuv(0,.07,.9,2600,900); nota(170,0,.07,.35,"sine",90); },
  ol:()=>shuv(0,.12,.5,900,3400,1.2),
  suz:()=>{ for(let i=0;i<4;i++) shuv(i*.09,.08,.45,1200,3000,1.2); },
  tosh:()=>{ shuv(0,.05,.8,1500,700,1.4); nota(260,0,.06,.4,"sine",150); }, urdi:()=>{ shuv(0,.06,1,2200,700,1.2); nota(190,0,.09,.5,"sine",90); shuv(.07,.05,.6,1500,600,1.4); }, shox:()=>{ shuv(0,.05,.8,1500,700,1.4); nota(740,.03,.16,.2,"triangle"); nota(740,.17,.2,.2,"triangle"); },
  yig:()=>shuv(0,.26,.5,2600,500,.7),
  navbat:()=>{ nota(660,0,.14,.2,"triangle"); nota(990,.11,.2,.2,"triangle"); },
  tik:()=>nota(1250,0,.045,.14,"square"),
  pop:()=>nota(420,0,.09,.3,"sine",980),
  xabar:()=>{ nota(880,0,.08,.18); nota(1320,.07,.12,.16); },
  otish:()=>nota(900,0,.38,.12,"sine",300), tegdi:()=>{ shuv(0,.14,.9,700,240); nota(130,0,.12,.4,"sine",60); },
  jazo:()=>{ nota(300,0,.16,.2,"sawtooth",190); nota(220,.14,.24,.2,"sawtooth",120); },
  yut:()=>[523,659,784,1047].forEach((f,i)=>nota(f,i*.11,.32,.24,"triangle")),
  zafar:()=>{ [523,659,784,1047,784,1047,1319].forEach((f,i)=>nota(f,i*.12,.36,.24,"triangle")); [262,392].forEach(f=>nota(f,.72,.7,.14)); },
  yutqaz:()=>[392,349,294,220].forEach((f,i)=>nota(f,i*.17,.32,.2,"triangle")),
};
window.Tovush={ soz, ctx,
  saqla(){ try{ localStorage.setItem(SK,JSON.stringify(soz)); }catch(e){} },
  chal(n){ if(!soz.tovush||document.hidden) return; try{ if(ctx()&&c.state==="running") N[n](); }catch(e){} },
  tit(x){ if(soz.titrash) try{ x==="success"||x==="error"||x==="warning"?T.HapticFeedback.notificationOccurred(x):T.HapticFeedback.impactOccurred(x||"light"); }catch(e){} },
  toliq(){ try{ if(!T.isVersionAtLeast("8.0")) return false; if(soz.toliq&&!T.isFullscreen) T.requestFullscreen(); else if(!soz.toliq&&T.isFullscreen) T.exitFullscreen(); return true; }catch(e){ return false; } } };
})();
