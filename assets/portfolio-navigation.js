document.querySelectorAll('a[data-portfolio-top]').forEach(link=>link.addEventListener('click',event=>{
 event.preventDefault();
 window.scrollTo({top:0,left:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
}));
