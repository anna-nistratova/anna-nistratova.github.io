document.querySelectorAll('.scenario-browser').forEach(browser=>{
 const panels=[...browser.querySelectorAll('.scenario-panel')];
 browser.querySelectorAll('[data-scenario]').forEach(button=>button.addEventListener('click',()=>{
 browser.querySelectorAll('[data-scenario]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 panels.forEach((p,i)=>{p.hidden=i!==Number(button.dataset.scenario)});
 }));
});
document.querySelectorAll('[data-gallery]').forEach(button=>button.addEventListener('click',()=>{const gallery=button.closest('.scenario-panel').querySelector('.wire-gallery');const gap=parseFloat(getComputedStyle(gallery).gap)||24;gallery.scrollBy({left:(gallery.querySelector('.wire-card').getBoundingClientRect().width+gap)*(button.dataset.gallery==='next'?1:-1),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}));
const dialog=document.querySelector('.prototype-dialog');let previousFocus;
document.querySelectorAll('[data-full]').forEach(button=>button.addEventListener('click',()=>{previousFocus=button;const img=dialog.querySelector('img');img.src=button.dataset.full;img.alt=button.dataset.title;dialog.querySelector('h3').textContent=button.dataset.title;dialog.showModal();dialog.querySelector('.prototype-full-scroll').scrollTop=0;}));
dialog.querySelector('.prototype-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});dialog.addEventListener('close',()=>previousFocus?.focus());


// Keyboard activation for scrollable mockup previews.
document.querySelectorAll('.final-phone-screen[data-full],.prototype-preview[data-full]').forEach(screen=>screen.addEventListener('keydown',event=>{if(event.target===screen&&(event.key==='Enter'||event.key===' ')){event.preventDefault();screen.click();}}));
const projectHeader=document.querySelector('.app-header');
function alignProjectAnchors(){document.documentElement.style.scrollPaddingTop=`${projectHeader.getBoundingClientRect().height}px`;}
alignProjectAnchors();new ResizeObserver(alignProjectAnchors).observe(projectHeader);
// A separate inset track keeps the indicator away from the rounded display ends.
document.querySelectorAll('.app-device .app-screen:not(.app-hero-screen)').forEach(screen=>{
 const track=document.createElement('span');track.className='phone-scrollbar';track.setAttribute('aria-hidden','true');
 const thumb=document.createElement('span');thumb.className='phone-scrollbar-thumb';track.append(thumb);screen.parentElement.append(track);
 const sync=()=>{
  const max=screen.scrollHeight-screen.clientHeight;
  track.hidden=max<=1||getComputedStyle(screen).overflowY==='hidden'||screen.clientHeight===0;
  if(track.hidden)return;
  const height=Math.max(24,track.clientHeight*screen.clientHeight/screen.scrollHeight);
  thumb.style.height=`${height}px`;
  thumb.style.transform=`translateY(${Math.max(0,Math.min(1,screen.scrollTop/max))*(track.clientHeight-height)}px)`;
 };
 screen.addEventListener('scroll',sync,{passive:true});
 const observer=new ResizeObserver(sync);observer.observe(screen);
 screen.querySelectorAll('img').forEach(img=>{observer.observe(img);img.addEventListener('load',sync);});sync();
});
