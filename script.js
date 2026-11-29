const root=document.documentElement;
function setLang(l){root.dataset.lang=l;root.lang=l;try{localStorage.setItem('lang',l)}catch(e){}}
let saved;try{saved=localStorage.getItem('lang')}catch(e){}
const q=new URLSearchParams(location.search).get('lang');
setLang([q,saved].find(v=>v==='id'||v==='en')||'id');
document.getElementById('toggle').onclick=()=>setLang(root.dataset.lang==='id'?'en':'id');

// ---------- Animasi ----------
const $$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

// garis progres baca + menu aktif
const bar=document.querySelector('.bar'),progress=bar.appendChild(document.createElement('i'));
progress.className='progress';
function onScroll(){
  const max=document.documentElement.scrollHeight-innerHeight;
  progress.style.transform=`scaleX(${max>0?scrollY/max:0})`;
  let current;
  $$('main section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)current=s.id});
  $$('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current));
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

if(!still&&'IntersectionObserver' in window){
  const rows=$$('.strip li');
  rows.forEach((li,i)=>li.style.setProperty('--i',rows.length-1-i));

  // muncul saat di-scroll
  const items=$$('main section:not(.hero) h2, .projects article, .xp>li, .skills div, .edu li');
  items.forEach(el=>el.classList.add('reveal'));
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('shown');io.unobserve(e.target)}
  }),{threshold:.1});
  items.forEach(el=>io.observe(el));
  root.classList.add('anim');

  // tombol putar ulang grafik karier
  const cap=document.querySelector('figcaption');
  const replay=cap.appendChild(document.createElement('button'));
  replay.id='replay';replay.type='button';
  replay.innerHTML='<span lang="id">Putar ulang</span><span lang="en">Replay</span>';
  replay.onclick=()=>{
    const strip=document.querySelector('.strip');
    strip.replaceWith(strip.cloneNode(true));
  };

  // ilustrasi Jupiter: memindai perangkat, menemukan error, membuat tiket
  const jupiter=$$('.projects article')[3];
  if(jupiter){
    const box=document.createElement('div');box.className='scan';
    box.innerHTML='<div aria-hidden="true">'+'<i></i>'.repeat(24)+'</div><p></p>';
    jupiter.lastElementChild.appendChild(box);
    const dots=[...box.querySelectorAll('i')],note=box.querySelector('p');
    const say=(id,en)=>note.innerHTML=`<span lang="id">Ilustrasi: ${id}</span><span lang="en">Illustration: ${en}</span>`;
    let n=0,bad=15,visible=false;
    new IntersectionObserver(es=>visible=es[0].isIntersecting).observe(box);
    say('memindai perangkat ATM','scanning ATM devices');
    setInterval(()=>{
      if(!visible)return;
      if(n===0){dots.forEach(d=>d.className='');bad=4+Math.floor(Math.random()*18);say('memindai perangkat ATM','scanning ATM devices')}
      if(n<24){
        dots.forEach((d,i)=>d.classList.toggle('on',i===n));
        if(n>=bad)dots[bad].classList.add('err');
        if(n===bad)say('error terdeteksi, tiket dibuat otomatis','error detected, ticket created automatically');
      } else dots[23].classList.remove('on');
      n=(n+1)%36;
    },140);
  }
}

// di layar kecil, grafik baru bergerak saat terlihat
const chart=document.querySelector('figure');
if('IntersectionObserver' in window){
  const seen=new IntersectionObserver(es=>{if(es[0].isIntersecting){chart.classList.add('seen');seen.disconnect()}},{threshold:.4});
  seen.observe(chart);
}else chart.classList.add('seen');
