const copyStatus=document.querySelector('#copy-status');let messageTimer;
document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(button.dataset.copy);copyStatus.textContent='Скопировано';}catch{copyStatus.textContent=button.dataset.copy;}clearTimeout(messageTimer);messageTimer=setTimeout(()=>copyStatus.textContent='',3000);}));
const dialog=document.querySelector('#document-dialog');const preview=document.querySelector('#document-preview');
document.querySelectorAll('[data-document]').forEach(button=>button.addEventListener('click',()=>{const image=button.closest('article').querySelector('.reference-crop').cloneNode(true);image.classList.add('document-preview');preview.replaceChildren(image);dialog.showModal();}));
document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog){const bounds=dialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.close();}});

// Keep anchor destinations clear of the menu and center the contacts section.
const navigation = document.querySelector('.site-navigation');
const contacts = document.querySelector('#contacts');
function updateAnchorOffsets() {
  const menuHeight = navigation.getBoundingClientRect().height;
  document.documentElement.style.setProperty('--navigation-height', `${menuHeight}px`);
  contacts.style.scrollMarginTop = `${Math.max(0, (window.innerHeight - menuHeight - contacts.offsetHeight) / 2)}px`;
}
updateAnchorOffsets();
new ResizeObserver(updateAnchorOffsets).observe(contacts);
new ResizeObserver(updateAnchorOffsets).observe(navigation);
window.addEventListener('resize', updateAnchorOffsets);
if (location.hash === '#contacts') {
  window.addEventListener('load', () => {
    updateAnchorOffsets();
    contacts.scrollIntoView({block:'start', behavior:'instant'});
  }, {once:true});
}
const actionReference = document.querySelector('.project-card .card-actions');
function updateActionWidth() {
  document.documentElement.style.setProperty('--portfolio-action-width', `${actionReference.clientWidth}px`);
}
updateActionWidth();
new ResizeObserver(updateActionWidth).observe(actionReference);
