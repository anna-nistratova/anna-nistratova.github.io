document.querySelectorAll('[data-panel]').forEach(button=>button.addEventListener('click',event=>{event.preventDefault();const target=document.getElementById(button.dataset.panel);if(target){history.replaceState(null,'','#'+target.id);target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}}));
// Copy contact details only after the visitor clicks the corresponding control.
document.querySelectorAll('[data-copy-contact]').forEach(button=>{
 let resetTimer;
 button.addEventListener('click',async()=>{
  const feedback=button.parentElement.querySelector('.contact-copy-feedback');
  clearTimeout(resetTimer);
  try{
   if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(button.dataset.copyContact);}
   else{
    const field=document.createElement('textarea');field.value=button.dataset.copyContact;field.style.cssText='position:fixed;left:-9999px;top:0';document.body.append(field);field.select();const copied=document.execCommand('copy');field.remove();button.focus({preventScroll:true});if(!copied)throw new Error('Copy unavailable');
   }
   feedback.textContent='Скопировано';
  }catch{feedback.textContent='Не удалось скопировать. Выделите текст вручную.';}
  resetTimer=setTimeout(()=>{feedback.textContent='';},3500);
 });
});
