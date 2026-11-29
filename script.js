const root=document.documentElement;
function setLang(l){root.dataset.lang=l;root.lang=l;try{localStorage.setItem('lang',l)}catch(e){}}
let saved;try{saved=localStorage.getItem('lang')}catch(e){}
const q=new URLSearchParams(location.search).get('lang');
setLang([q,saved].find(v=>v==='id'||v==='en')||'id');
document.getElementById('toggle').onclick=()=>setLang(root.dataset.lang==='id'?'en':'id');
