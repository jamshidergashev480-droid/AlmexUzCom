/* Bot alohida oqimda o'ylaydi, ekran qotmaydi */
importScripts("taxta.js"+location.search);
onmessage=e=>{ const {id,tur,h,d,history}=e.data; postMessage({id,m:Taxta.fikr(tur,h,d,Math.random,history)}); };
