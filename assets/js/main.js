/* Progressive enhancement. Without this file the site still reads and works. */
const root=document.documentElement;root.classList.add('js');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wide=matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)');
const setPin=()=>root.classList.toggle('pin',wide.matches);setPin();
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

// 1. A missing image leaves the dark phone frame instead of a broken icon.
document.querySelectorAll('.shot img').forEach(i=>{const d=()=>i.remove();i.addEventListener('error',d);if(i.complete&&!i.naturalWidth)d();});

// 2. Mockup screens: scale each designed screen to fit inside its phone frame.
document.querySelectorAll('.shot[data-src]').forEach(el=>{
  const [w,h]=el.dataset.ratio.split('x').map(Number);
  el.style.aspectRatio=w+' / '+h;
  const g=document.createElement('div');g.className='glass';
  const f=document.createElement('iframe');
  f.src=el.dataset.src;f.title=el.getAttribute('aria-label')||'Interface mockup';
  f.tabIndex=-1;f.setAttribute('scrolling','no');f.setAttribute('aria-hidden','true');
  f.style.width=w+'px';f.style.height=h+'px';g.appendChild(f);el.appendChild(g);
  const fit=()=>{f.style.transform='scale('+g.clientWidth/w+')'};fit();new ResizeObserver(fit).observe(g);
});

// 3. The name: Latin letters rise one by one, Arabic is revealed right to left (it is never split, to keep the letters joined).
let n=0;
document.querySelectorAll('[data-split]').forEach(el=>{
  const t=el.textContent.trim();el.textContent='';el.setAttribute('aria-hidden','true');
  [...t].forEach(c=>{const s=document.createElement('span');s.className='ch';s.style.setProperty('--i',n++);s.textContent=c===' '?'\u00A0':c;el.append(s);});
});

// 4. The page colour follows the scene being read.
const scenes=[...document.querySelectorAll('.scene[class*=" s-"]')];
const paint=s=>{const cs=getComputedStyle(s);['--bg','--fg','--hi'].forEach(k=>root.style.setProperty(k,cs.getPropertyValue(k)));};
if(scenes.length){paint(scenes[0]);
  const so=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&paint(e.target)),{rootMargin:'-50% 0px -50% 0px'});
  scenes.forEach(s=>so.observe(s));}

// 5. Phone galleries. Scroll moves the phones sideways; you can also use the buttons, the arrow keys, or drag with a mouse.
const gals=[...document.querySelectorAll('[data-gallery]')];
const K=.7;                                   // page scroll per px of sideways travel: <1 keeps the pinned part short
const sign=getComputedStyle(root).direction==='rtl'?1:-1;   // which way "next" moves the phones
const ar=root.lang==='ar', say={prev:ar?'السابق':'Previous screen',next:ar?'التالي':'Next screen'};
function measure(g){const w=g.querySelector('.window'),t=g.querySelector('.track');
  g._travel=Math.max(0,t.offsetWidth-w.clientWidth);g._dwell=innerHeight*.25;
  g.style.setProperty('--gh',(innerHeight+g._travel*K+g._dwell)+'px');
  const c=g.querySelector('.gal-ctl');if(c)c.hidden=root.classList.contains('pin')?g._travel<8:w.scrollWidth<=w.clientWidth+4;}
function tick(){if(!root.classList.contains('pin'))return;gals.forEach(g=>{const r=g.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  const w=g.querySelector('.window'),t=g.querySelector('.track');
  t.style.setProperty('--tx',clamp((-r.top-g._dwell*.35)/K,0,g._travel));
  const wr=w.getBoundingClientRect(),mid=wr.left+wr.width/2;
  g.querySelectorAll('.shot').forEach(s=>{const b=s.getBoundingClientRect();
    s.style.setProperty('--d',clamp((b.left+b.width/2-mid)/(wr.width/2),-1,1).toFixed(3));});});}
gals.forEach(g=>{
  const w=g.querySelector('.window'),copy=g.querySelector('.copy');
  const step=()=>g.querySelector('.shot').getBoundingClientRect().width*1.3;
  const go=d=>pinned()?scrollBy({top:d*step()*K,behavior:calm?'auto':'smooth'}):w.scrollBy({left:d*step()*-sign,behavior:calm?'auto':'smooth'});
  const pinned=()=>root.classList.contains('pin');
  const ctl=document.createElement('p');ctl.className='gal-ctl';
  [['prev',-1],['next',1]].forEach(([k,d])=>{const b=document.createElement('button');b.type='button';b.textContent=say[k];b.addEventListener('click',()=>go(d));ctl.append(b);});
  copy.append(ctl);
  w.tabIndex=0;w.setAttribute('role','region');w.setAttribute('aria-label',(g.querySelector('.proj')?.firstChild.textContent||'')+' – '+(ar?'الشاشات، استخدم الأسهم':'screens, use the arrow keys'));
  w.addEventListener('keydown',e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();
    const next=(e.key==='ArrowRight')===(sign===-1);go(next?1:-1);});
  let down=false,lx=0;
  w.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;lx=e.clientX;w.style.cursor='grabbing';});
  addEventListener('pointerup',()=>{down=false;w.style.cursor='';});
  w.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-lx;lx=e.clientX;
    if(pinned())scrollBy({top:dx*sign*K,behavior:'instant'});else w.scrollLeft-=dx;});
});
if(gals.length){let busy=false;const all=()=>{gals.forEach(measure);tick();};
  addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(()=>{tick();busy=false;});}},{passive:true});
  addEventListener('resize',all);addEventListener('load',all);wide.addEventListener('change',()=>{setPin();all();});all();}

// 6. Hero phones follow the pointer a little (mouse only).
const hp=document.querySelector('.hero-phones');
if(hp&&!calm&&matchMedia('(pointer: fine)').matches)
  addEventListener('pointermove',e=>{hp.style.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3));hp.style.setProperty('--py',(e.clientY/innerHeight-.5).toFixed(3));},{passive:true});

// 7. Reveal on scroll.
const ro=new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target);}}),{threshold:.15});
document.querySelectorAll('[data-reveal]').forEach(el=>{el.classList.add('reveal');ro.observe(el);});
