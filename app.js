const copyStatus = document.querySelector('#copy-status');
let messageTimer;

// HTTP pages cannot use the modern Clipboard API. Keep a user-gesture fallback.
function copyWithSelection(text) {
  const activeElement = document.activeElement;
  const selection = window.getSelection();
  const ranges = selection ? Array.from({length: selection.rangeCount}, (_, i) => selection.getRangeAt(i).cloneRange()) : [];
  const field = document.createElement('textarea');
  field.value = text;
  field.readOnly = true;
  field.setAttribute('aria-label', 'Контакт для копирования');
  field.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;font-size:16px;';
  document.body.append(field);
  let copied = false;
  try {
    field.focus({preventScroll: true});
    field.select();
    field.setSelectionRange(0, field.value.length);
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  } finally {
    field.remove();
    if (activeElement instanceof HTMLElement) activeElement.focus({preventScroll: true});
    if (selection) {
      selection.removeAllRanges();
      ranges.forEach(range => selection.addRange(range));
    }
  }
  return copied;
}

async function copyContact(text) {
  if (window.isSecureContext && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return copyWithSelection(text);
    }
  }
  return copyWithSelection(text);
}

document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
  const copied = await copyContact(button.dataset.copy);
  copyStatus.textContent = copied ? 'Скопировано' : 'Не удалось скопировать. Выделите контакт и скопируйте вручную.';
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => copyStatus.textContent = '', copied ? 3000 : 6000);
}));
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
