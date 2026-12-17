(()=>{
 const root=document.documentElement;
 document.querySelectorAll('.main-theme-switch,.case-theme-switch').forEach(group=>{
  const caseTheme=group.classList.contains('case-theme-switch');
  const key=caseTheme?'caseTheme':'setTheme';
  const originals=[...group.querySelectorAll(caseTheme?'[data-case-theme]':'[data-set-theme]')];
  if(originals.length!==2)return;
  originals.forEach(button=>{button.hidden=true;button.tabIndex=-1;button.setAttribute('aria-hidden','true')});
  const button=document.createElement('button');button.type='button';button.className='theme-slider';button.setAttribute('role','switch');button.setAttribute('aria-label','Пиксельная тема');
  button.innerHTML='<span class="theme-slider-thumb" aria-hidden="true"><svg class="theme-yarn-icon" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="11"/><path d="M8 8c9 1 14 6 16 15M5 14c7 0 13 5 16 12M7 22c3-7 9-12 17-13M13 5c1 6 5 11 13 13M12 26c2-7 7-11 14-13"/></svg><svg class="theme-pixel-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges"><path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/></svg></span><span class="theme-slider-name"></span>';
  const rail=document.createElement('span');rail.className='theme-slider-rail';rail.setAttribute('aria-hidden','true');
  rail.append(button.querySelector('.theme-yarn-icon').cloneNode(true),button.querySelector('.theme-pixel-icon').cloneNode(true));button.prepend(rail);
  const update=()=>{const pixel=(caseTheme?root.dataset.portfolioTheme:root.dataset.theme)==='pixel';button.dataset.pixel=String(pixel);button.setAttribute('aria-checked',String(pixel));button.title=pixel?'Включить вязаную тему':'Включить пиксельную тему';button.querySelector('.theme-slider-name').textContent=pixel?'Пиксельная':'Вязаная'};
  button.addEventListener('click',()=>{const next=button.dataset.pixel==='true'?'knit':'pixel';originals.find(item=>item.dataset[key]===next).click();update()});
  group.classList.add('theme-slider-ready');group.append(button);update();
  new MutationObserver(update).observe(root,{attributes:true,attributeFilter:[caseTheme?'data-portfolio-theme':'data-theme']});
 });
})();
