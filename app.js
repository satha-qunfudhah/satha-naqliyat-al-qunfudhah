const PHONE='966508924889';const WA='https://wa.me/'+PHONE;document.querySelectorAll('[data-call]').forEach(a=>a.href='tel:+966508924889');document.querySelectorAll('[data-wa]').forEach(a=>a.href=WA+'?text='+encodeURIComponent(a.dataset.wa||'السلام عليكم، أريد الاستفسار عن خدمات سطحة نقليات القنفذة.'));const obs=('IntersectionObserver' in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.12}):null;document.querySelectorAll('.reveal').forEach(e=>{if(obs)obs.observe(e);else e.classList.add('visible')});const form=document.querySelector('#quote');if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form),en=document.documentElement.lang==='en';const labels=en?['Service','Vehicle','Pickup','Destination','Notes']:['الخدمة','نوع السيارة','موقع الاستلام','الوجهة','ملاحظات'];const values=['service','car','from','to','notes'].map(k=>String(d.get(k)||'—'));const msg=(en?'Hello, I would like a transport quote.':'السلام عليكم، أود طلب عرض سعر للنقل.')+'\n'+labels.map((l,i)=>l+': '+values[i]).join('\n');window.open(WA+'?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer')});
// Premium pointer depth interaction; disabled for touch and reduced-motion users.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(pointer:fine)').matches){
 const visual=document.querySelector('.hero-art');
 if(visual){visual.addEventListener('pointermove',e=>{const b=visual.getBoundingClientRect(),px=(e.clientX-b.left)/b.width-.5,py=(e.clientY-b.top)/b.height-.5;visual.style.transform=`perspective(1400px) rotateY(${px*5}deg) rotateX(${-py*4}deg) translateY(-3px)`});visual.addEventListener('pointerleave',()=>visual.style.transform='')}
}

/* Optional local media. Missing/disabled media never blocks the page. */
(() => {
 const config=window.SATHA_MEDIA||{};
 const base=new URL(document.currentScript.src);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const saveData=!!(navigator.connection&&navigator.connection.saveData);
 const root=new URL('./',base);
 function local(path){
  if(!path||typeof path!=='string'||!/^media\/[a-z0-9-]+\/[a-z0-9 ._-]+$/i.test(path)) return '';
   return new URL(path,root).href;
 }
 document.querySelectorAll('[data-media]').forEach(slot=>{
   const item=config[slot.dataset.media]; if(!item)return;
   const image=local(item.image), video=local(item.video), poster=local(item.poster)||image;
   if(!image&&!video&&!poster)return;
   const hero=slot.classList.contains('hero-art');
   const target=slot.querySelector('.media-frame')||slot;
   const fallback=target.querySelector('img');
   if(image){
     const img=new Image(); img.alt=hero?'Flatbed vehicle transport':'Vehicle transport service';
     img.decoding='async'; img.loading=hero?'eager':'lazy';
     img.onload=()=>{if(fallback)fallback.replaceWith(img);else target.append(img);slot.hidden=false;};
     img.src=image;
   }else if(poster&&!hero){
     const img=new Image();img.alt='Vehicle transport service';img.loading='lazy';
     img.onload=()=>{target.append(img);slot.hidden=false};img.src=poster;
   }
   if(!video)return;
   const v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;
   v.preload='none';v.setAttribute('aria-label','Vehicle transport video');
   if(poster)v.poster=poster;
   v.className='service-video';v.hidden=true;
   target.append(v);
   let loaded=false,visible=false,paused=false;
   const control=document.createElement('button');control.type='button';control.className='media-toggle';
   control.textContent='Pause video';control.hidden=true;
   target.append(control);
   function sync(){
     if(!visible||paused||reduced.matches||saveData){v.pause();return;}
     if(!loaded){v.src=video;loaded=true;}
     v.play().catch(()=>{});
   }
   v.addEventListener('playing',()=>{v.hidden=false;slot.hidden=false;control.hidden=false;control.textContent='Pause video';});
   v.addEventListener('error',()=>{v.hidden=true;control.hidden=true;});
   control.addEventListener('click',()=>{if(v.paused){paused=false;if(!loaded){v.src=video;loaded=true;}v.play().catch(()=>{});control.textContent='Pause video';}else{paused=true;v.pause();control.textContent='Play video';}});
   if('IntersectionObserver' in window){
     const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{rootMargin:'100px'});
     observer.observe(hero?slot:slot.closest('article')||slot);
   }else{visible=true;sync();}
   reduced.addEventListener?.('change',sync);
 });
})();
