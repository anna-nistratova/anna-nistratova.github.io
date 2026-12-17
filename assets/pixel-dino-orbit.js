(()=>{
 const root=document.documentElement,hero=document.querySelector('#home'),orbit=hero?.querySelector('.orbit');
 const folders=hero?[...hero.querySelectorAll('.menu-item[data-menu-theme="pixel"]')]:[];
 const dinos=folders.map(folder=>folder.querySelector('.dinosaur-sprite')).filter(Boolean);
 if(!hero||!orbit||dinos.length!==2)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let visible=false,timer=null,active=null;
 const eligible=()=>visible&&!document.hidden&&!reduced.matches&&!matchMedia('(max-width:650px)').matches&&root.dataset.theme==='pixel';
 const clearTimer=()=>{clearTimeout(timer);timer=null};
 function arm(delay=11000){clearTimer();if(eligible()&&!active)timer=setTimeout(run,delay)}
 function stop(){clearTimer();active?.cancel()}
 function nearest(point,corners){
  let best=null,travel=0;
  corners.forEach((a,i)=>{const b=corners[(i+1)%4],dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy),t=Math.max(0,Math.min(1,((point.x-a.x)*dx+(point.y-a.y)*dy)/(length*length))),p={x:a.x+t*dx,y:a.y+t*dy},distance=Math.hypot(p.x-point.x,p.y-point.y);if(!best||distance<best.distance)best={point:p,edge:i,distance,travel:travel+length*t};travel+=length});return best;
 }
 function frames(route,width,height){
  const samples=[{...route[0],distance:0,dx:1}];let total=0;
  for(let i=1;i<route.length;i++){const a=route[i-1],b=route[i],length=Math.hypot(b.x-a.x,b.y-a.y),steps=Math.max(1,Math.ceil(length/18));for(let j=1;j<=steps;j++){const t=j/steps;samples.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,distance:total+length*t,dx:b.x-a.x})}total+=length}
  let facing=1;return samples.map((p,i)=>{if(Math.abs(p.dx)>1)facing=p.dx<0?-1:1;const bounce=i&&i<samples.length-1?Math.sin(i*Math.PI/2)*1.5:0;return {offset:total?p.distance/total:0,transform:`translate(${p.x-width/2}px,${p.y-height*.86+bounce}px) scaleX(${i===0||i===samples.length-1?1:facing})`}});
 }
 async function run(){
  if(!eligible()||active)return;
  const h=hero.getBoundingClientRect(),r=orbit.getBoundingClientRect(),bounds=dinos.map(dino=>dino.getBoundingClientRect());
  if(r.width<20||r.height<20||bounds.some(d=>!d.width))return;
  clearTimer();
  const starts=bounds.map(d=>({x:d.left-h.left+d.width/2,y:d.top-h.top+d.height*.86}));
  const corners=[{x:r.left-h.left,y:r.top-h.top},{x:r.right-h.left,y:r.top-h.top},{x:r.right-h.left,y:r.bottom-h.top},{x:r.left-h.left,y:r.bottom-h.top}];
  const entries=starts.map(p=>nearest(p,corners)),perimeter=2*(r.width+r.height),vertexDistance=[0,r.width,r.width+r.height,2*r.width+r.height];
  const clones=[],animations=[],oldOpacity=dinos.map(d=>d.style.opacity),sources=dinos.map(d=>d.getAttribute('src'));
  const group={cancel:()=>animations.forEach(animation=>animation.cancel())};active=group;
  for(let i=0;i<2;i++){
   const from=entries[i],to=entries[1-i],end=to.travel<=from.travel?to.travel+perimeter:to.travel,vertices=[];
   for(let cycle=0;cycle<2;cycle++)for(let v=0;v<4;v++){const distance=vertexDistance[v]+cycle*perimeter;if(distance>from.travel+.01&&distance<end-.01)vertices.push({distance,point:corners[v]})}
   vertices.sort((a,b)=>a.distance-b.distance);
   const route=[starts[i],from.point,...vertices.map(v=>v.point),to.point,starts[1-i]],original=dinos[i],d=bounds[i];
   const sprite=original.cloneNode();sprite.removeAttribute('id');sprite.removeAttribute('data-theme-art');sprite.className='pixel-orbit-dino';sprite.alt='';sprite.setAttribute('aria-hidden','true');Object.assign(sprite.style,{width:d.width+'px',height:d.height+'px'});hero.append(sprite);clones.push(sprite);original.style.opacity='0';
   animations.push(sprite.animate(frames(route,d.width,d.height),{duration:7600,easing:'linear',fill:'both'}));
  }
  try{await Promise.all(animations.map(animation=>animation.finished));if(eligible()){dinos[0].setAttribute('src',sources[1]);dinos[1].setAttribute('src',sources[0])}}catch{}finally{clones.forEach(sprite=>sprite.remove());dinos.forEach((dino,i)=>dino.style.opacity=oldOpacity[i]);if(active===group)active=null;arm()}
 }
 folders.forEach(folder=>{folder.addEventListener('pointerenter',run);folder.addEventListener('focusin',run)});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting&&entries[0].intersectionRatio>=.25;if(visible)arm(2400);else stop()},{threshold:[0,.25]}).observe(hero);
 new MutationObserver(()=>{stop();arm(2400)}).observe(root,{attributes:true,attributeFilter:['data-theme']});
 reduced.addEventListener('change',()=>{stop();arm()});window.addEventListener('resize',()=>{stop();arm(2400)},{passive:true});document.addEventListener('visibilitychange',()=>{stop();arm(2400)});
})();
