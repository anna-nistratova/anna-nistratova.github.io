function formatSitePhone(raw){
 let digits=raw.replace(/\D/g,'');if(!digits)return '';
 if(digits[0]==='8')digits='7'+digits.slice(1);else if(digits[0]!=='7')digits='7'+digits;
 digits=digits.slice(0,11);const n=digits.slice(1);let result='+7';
 if(n.length)result+=' ('+n.slice(0,3);
 if(n.length>=3)result+=')';if(n.length>3)result+=' '+n.slice(3,6);
 if(n.length>6)result+='-'+n.slice(6,8);if(n.length>8)result+='-'+n.slice(8,10);
 return result;
}
document.querySelectorAll('input[type="tel"]').forEach(field=>{
 field.removeAttribute('placeholder');field.inputMode='tel';field.autocomplete='tel';
 field.addEventListener('beforeinput',event=>{
  if(field.selectionStart!==field.selectionEnd)return;const pos=field.selectionStart;
  if(event.inputType==='deleteContentBackward'&&pos>0&&!/\d/.test(field.value[pos-1])){
   let i=pos-1;while(i>1&&!/\d/.test(field.value[i]))i--;field.setSelectionRange(i,pos);
  }
  if(event.inputType==='deleteContentForward'&&pos<field.value.length&&!/\d/.test(field.value[pos])){
   let i=pos;while(i<field.value.length&&!/\d/.test(field.value[i]))i++;field.setSelectionRange(pos,Math.min(i+1,field.value.length));
  }
 });
 field.addEventListener('input',()=>{
  const raw=field.value;let count=(raw.slice(0,field.selectionStart).match(/\d/g)||[]).length;
  if(raw.replace(/\D/g,'')&&!/^[78]/.test(raw.replace(/\D/g,'')))count++;
  field.value=formatSitePhone(raw);
  let caret=0,seen=0;while(caret<field.value.length&&seen<count){if(/\d/.test(field.value[caret]))seen++;caret++;}
  field.setSelectionRange(caret,caret);
 });
});
function siteFieldError(field){
 const value=field.value.trim();
 if(!value){return {name:'Пожалуйста, укажите имя.',phone:'Укажите номер телефона.',email:'Введите электронную почту.',address:'Укажите адрес доставки.'}[field.name]||'Пожалуйста, заполните это поле.'}
 if(field.type==='email'&&field.validity.typeMismatch)return 'Проверьте адрес почты — например, name@example.com.';
 if(field.type==='tel'){
  const digits=value.replace(/\D/g,'');
  if(!/^7\d{10}$/.test(digits))return 'Введите номер полностью: +7 (999) 123-45-67.';
 }
 return '';
}
function showSiteFieldError(field){
 const message=siteFieldError(field),error=document.getElementById(field.id+'-error');
 field.setAttribute('aria-invalid',String(Boolean(message)));
 if(error){error.textContent=message;field.setAttribute('aria-describedby',error.id)}
 return !message;
}
function validateSiteForm(form){let first=null;form.querySelectorAll('input[required],textarea[required]').forEach(field=>{if(!showSiteFieldError(field)&&!first)first=field});if(first)first.focus();return !first}
document.querySelectorAll('form[novalidate]').forEach(form=>{form.querySelectorAll('input[required],textarea[required]').forEach(field=>{field.addEventListener('input',()=>{if(field.getAttribute('aria-invalid')==='true')showSiteFieldError(field)});field.addEventListener('blur',()=>{if(field.value.trim()||field.getAttribute('aria-invalid')==='true')showSiteFieldError(field)})})});

// One contextual notice per form, shown only after entering data.
document.querySelectorAll('form[novalidate]').forEach(form=>{
 const status=document.getElementById(form.id==='subForm'?'subMsg':'checkout-status');
 if(!status)return;
 form.addEventListener('input',()=>{
  const filled=[...form.querySelectorAll('input,textarea')].some(field=>field.value.trim());
  status.textContent=filled?(form.id==='subForm'
   ?'Демонстрационная форма: подписка не оформляется, письмо и гайд не отправляются.'
   :'Демонстрационная форма: заказ не отправляется, оплата не проводится, письмо с подтверждением не придёт.') : '';
 });
});
