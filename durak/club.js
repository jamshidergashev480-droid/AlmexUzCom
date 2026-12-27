// Decorative illustration kept separate from the playable board.
window.Club=(()=>{
  const defs=`<defs>
   <linearGradient id="metal"><stop stop-color="#876238"/><stop offset=".18" stop-color="#ffe8ab"/><stop offset=".32" stop-color="#fffbde"/><stop offset=".56" stop-color="#f2c16d"/><stop offset=".8" stop-color="#9c622b"/><stop offset=".94" stop-color="#e6b65d"/><stop offset="1" stop-color="#fff5cc"/></linearGradient>
   <linearGradient id="iv"><stop stop-color="#9f987c"/><stop offset=".19" stop-color="#fffde9"/><stop offset=".36" stop-color="#fff"/><stop offset=".7" stop-color="#d8d3b9"/><stop offset=".88" stop-color="#988c78"/><stop offset="1" stop-color="#f7e5bb"/></linearGradient>
   <linearGradient id="ink"><stop stop-color="#081314"/><stop offset=".26" stop-color="#567476"/><stop offset=".44" stop-color="#25393f"/><stop offset=".82" stop-color="#071217"/><stop offset="1" stop-color="#588a89"/></linearGradient>
   <linearGradient id="ruby"><stop stop-color="#6a0f1a"/><stop offset=".23" stop-color="#ef5452"/><stop offset=".6" stop-color="#aa2132"/><stop offset=".91" stop-color="#570f1d"/><stop offset="1" stop-color="#fc7b57"/></linearGradient>
   <radialGradient id="red"><stop stop-color="#fc6a54"/><stop offset="1" stop-color="#a61929"/></radialGradient>
   <radialGradient id="shadow"><stop stop-opacity=".85"/><stop offset="1" stop-opacity="0"/></radialGradient>
   <path id="star" d="M0-7 Q0 0 5 0 Q0 0 0 7 Q0 0-5 0Q0 0 0-7" fill="#fff1c3"/>
  </defs>`;
  function piece(x,y,z,color,shape){
    const gold='fill="url(#metal)"';
    return `<g transform="translate(${x} ${y}) scale(${z})" fill="url(#${color})" stroke="#100f1026" stroke-width=".7">
      <ellipse rx="72" ry="17" cy="3" fill="url(#shadow)" stroke="none"/>
      ${shape==='knight'?`<path d="M-30 -23 Q-29 -50 0 -74 C-13 -66 -21 -70 -32 -60 Q-42 -54 -48 -68 L-25 -105 L-26 -122 L-10 -114 Q38 -110 36 -24Z"/>
      <path d="M-10 -110 Q26 -101 22 -44 Q15 -79 -10 -110" fill="#663817" opacity=".47"/><path d="M-20 -81 Q-10 -76 4 -87 Q-4 -72 -20 -81" fill="#87522f"/><circle cx="-21" cy="-96" r="3" fill="#432c1a"/><path d="M-44 -69l4 -4" stroke="#553314" stroke-width="2"/>`:
      `<path d="M-25 -20 Q-11 -44 -13 -73 H13 Q11 -44 25 -20Z"/>
      <path d="M-17 -75 Q-34 -89 -26 -102 Q-17 -115 0 -100 Q17 -115 26 -102 Q34 -89 17 -75Z"/>
      <path d="M-4 -98V-113H-12V-120H-4V-129H4V-120H12V-113H4V-98Z" ${gold}/>
      <rect x="-22" y="-78" width="44" height="8" rx="4" ${gold}/><rect x="-17" y="-69" width="34" height="5" rx="2"/>`}
      <rect x="-34" y="-29" width="68" height="9" rx="4" ${gold}/>
      <path d="M-31 -21 Q-46 -9 -42 -3 Q0 8 42 -3 Q46 -9 31 -21Z"/><path d="M-41 -5 Q0 5 41 -5" stroke="#ffe4a1" fill="none" stroke-width="2"/>
    </g>`
  }
  const disc=(x,y,red,tilt=0)=>`<g transform="translate(${x} ${y}) rotate(${tilt})">
   <ellipse rx="64" ry="15" cy="6" fill="url(#shadow)"/>
   <path d="M-52 -22 V-6 A52 22 0 0 0 52 -6 V-22" fill="url(#${red?'ruby':'iv'})"/>
   <ellipse rx="52" ry="22" cy="-22" fill="url(#${red?'red':'iv'})" stroke="${red?'#ff9383':'#fff6dd'}" stroke-width="2"/>
   <ellipse rx="41" ry="16" cy="-22" fill="none" stroke="#47230455" stroke-width="2"/>
   <path d="M-19 -26l11 4 8-7 8 7 11-4-4 10h-30z" fill="${red?'url(#metal)':'#725c3e66'}"/>
  </g>`;
  function scene(t,karta){
    const root=document.getElementById("yelpigich"), chess=t==="shaxmat", board=chess||t==="shashka";
    const grid=Array.from({length:6},(_,j)=>Array.from({length:14},(_,i)=>{
      const w=23+j*5,l=(i-7)*w,v=85+j*10+j*j*2,d=12+4*j;
      return (i+j)%2?`<path d="M${l} ${v}h${w}l${(i-6)*5} ${d}h-${w+5}z"/>`:""
    }).join("")).join("");
    root.innerHTML=`<svg viewBox="-210 0 420 202" class="art" aria-hidden="true">${defs}
      <g fill="none" stroke="#ecc88844"><circle cy="114" r="102"/><circle cy="114" r="95" stroke-dasharray="1 6"/></g>
      <g opacity=".9"><use href="#star" x="-131" y="71"/><use href="#star" x="112" y="40"/><use href="#star" x="145" y="99"/></g>
      <g fill="#8cceaa" opacity=".095">${board?grid:""}</g>
      ${chess?piece(-75,145,.82,"ink","king")+piece(75,145,.82,"iv","king")+piece(0,171,1.24,"metal","knight"):
        board?disc(-53,125,false)+disc(-53,103,false)+disc(-53,81,false)+disc(48,137,true)+disc(48,114,true)+disc(48,91,true)+disc(-22,164,true,-8):''}
      </svg>`;
    if(!board){
      const cards=t==="108"?["S10","H7","C8","DQ"]:["C10","HJ","SQ","HK"];
      cards.forEach((k,i)=>{
        const c=karta(k);c.style.setProperty("--i",String(i-1.5));root.append(c);
      })
    }
    if(!matchMedia("(prefers-reduced-motion:reduce)").matches)
      root.animate([{opacity:.3,transform:"translateY(8px) scale(.97)"},{opacity:1,transform:"none"}],{duration:310,easing:"cubic-bezier(.2,.8,.25,1)"});
  }
  for(const e of document.querySelectorAll('[data-tur]')){
    const t=e.dataset.tur;
    const icon=t==="shaxmat"?Doska.rasm(t,2):t==="shashka"?Doska.rasm(t,-2):
     `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="7" width="21" height="28" rx="4" transform="rotate(-15 14 21)" fill="#abbfc7"/><g transform="rotate(12 24 21)"><rect x="13" y="4" width="22" height="31" rx="4" fill="#fff9ea"/><path fill="${t==="108"?"#d8334e":"#12252b"}" d="${t==="108"?"M24 27C9 15 21 10 24 16C29 10 38 16 24 27":"M24 11C10 23 19 26 23 22L21 27H27L25 22C32 27 36 20 24 11"}"/></g></svg>`;
    e.insertAdjacentHTML("afterbegin",icon);
  }
  return {scene}
})();
