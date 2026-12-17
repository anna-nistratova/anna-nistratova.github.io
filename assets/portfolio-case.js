(()=>{
 const root=document.documentElement;
 const apply=(value,save)=>{const theme=value==='pixel'?'pixel':'knit';root.dataset.portfolioTheme=theme;document.querySelectorAll('[data-case-theme]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.caseTheme===theme)));if(save)try{localStorage.setItem('anna-portfolio-theme',theme)}catch{}};
 apply(root.dataset.portfolioTheme,false);
 document.querySelectorAll('[data-case-theme]').forEach(button=>button.addEventListener('click',()=>apply(button.dataset.caseTheme,true)));
 window.addEventListener('storage',event=>{if(event.key==='anna-portfolio-theme')apply(event.newValue,false)});
 const links=[...document.querySelectorAll('.app-header nav a[href^="#"]')];
 const sections=links.map(link=>document.getElementById(link.hash.slice(1))).filter(Boolean);
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)links.forEach(link=>{if(link.hash==='#'+entry.target.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})}},{rootMargin:'-120px 0px -55% 0px'});sections.forEach(section=>observer.observe(section))}
})();