// Case-study embeds remain scrollable without opening the full shop.
if(window.self!==window.top&&new URLSearchParams(location.search).get('case-preview')==='1'){
 document.querySelectorAll('a').forEach(link=>{link.removeAttribute('href');link.removeAttribute('target');link.setAttribute('tabindex','-1');});
 const keepPreview=event=>{
  if(event.target.closest('a,button,[role="button"],input[type="submit"],input[type="image"]')){
   event.preventDefault();event.stopImmediatePropagation();
  }
 };
 document.addEventListener('click',keepPreview,true);
 document.addEventListener('auxclick',keepPreview,true);
 document.addEventListener('submit',event=>{event.preventDefault();event.stopImmediatePropagation();},true);
}

const money=n=>n.toLocaleString('ru-RU')+' ₽';
const Cart={items:[],add(p){const f=this.items.find(i=>i.id===p.id);f?Object.assign(f,p,{qty:f.qty+1}):this.items.push({...p,qty:1});this.save()},count(){return this.items.reduce((s,i)=>s+i.qty,0)},total(){return this.items.reduce((s,i)=>s+i.qty*i.price,0)},save(){try{localStorage.setItem('roots-lab-cart',JSON.stringify(this.items))}catch{}this.render()},render(){const n=document.getElementById('cartN');n.textContent=this.count();n.classList.toggle('on',this.count()>0);const m=document.getElementById('mN');if(m)m.textContent=this.count()?`(${this.count()})`:''}};
try{const saved=JSON.parse(localStorage.getItem('roots-lab-cart')||'[]');if(Array.isArray(saved))Cart.items=saved.filter(p=>typeof p.id==='string'&&typeof p.name==='string'&&Number.isFinite(p.price)&&Number.isInteger(p.qty)&&p.qty>0)}catch{}
// Refresh stored products from the current catalog, including renamed demo cards.
const renamedProducts={'alokaziya-mini':'dracaena','monstera-large':'strelitzia','godzilla-mini':'crassula','birkin-large':'hoya','fern-mini':'croton'};
const currentItems=new Map();
Cart.items.forEach(item=>{const product=CatalogProducts[renamedProducts[item.id]||item.id];if(!product)return;const existing=currentItems.get(product.id);if(existing)existing.qty+=item.qty;else currentItems.set(product.id,{...product,qty:item.qty})});
Cart.items=Array.from(currentItems.values());Cart.save();
const dialog=document.createElement('dialog');dialog.className='cart-dialog';dialog.setAttribute('aria-labelledby','cart-title');dialog.innerHTML='<div class="cart-head"><h2 id="cart-title">Корзина</h2><button class="cart-close" aria-label="Закрыть корзину">×</button></div><div id="cart-items"></div><div class="cart-total"><span>Итого</span><span id="cart-total"></span></div><button class="btn cart-continue">Продолжить покупки</button><p class="cart-hint">Демонстрационная версия магазина. Приём заказов и оплата пока не подключены.</p>';document.body.append(dialog);
const cartBack=document.createElement('a');cartBack.className='product-back cart-back';cartBack.href='shop.html';cartBack.textContent='← В магазин';
dialog.querySelector('.cart-head').before(cartBack);
cartBack.addEventListener('click',()=>dialog.close());
const clearCart=document.createElement('button');clearCart.type='button';clearCart.className='cart-clear';clearCart.textContent='Очистить корзину';
dialog.querySelector('#cart-items').before(clearCart);
clearCart.addEventListener('click',()=>{Cart.items=[];Cart.save();renderCart();dialog.querySelector('.cart-continue').focus()});
function renderCart(){
  clearCart.hidden=Cart.items.length===0;
  dialog.classList.toggle('is-empty',Cart.items.length===0);dialog.querySelector('.cart-continue').textContent=Cart.items.length?'Перейти к оформлению':'Продолжить покупки';
  const container=dialog.querySelector('#cart-items');container.replaceChildren();
  if(!Cart.items.length){const p=document.createElement('p');p.className='cart-empty';p.textContent='Пока здесь пусто. Впустите уют и покой в свою жизнь.';container.append(p)}
  Cart.items.forEach(item=>{
    const row=document.createElement('div');row.className='cart-row';
    const photo=document.createElement('div');photo.className='cart-photo';
    const img=document.createElement('img');img.src=item.image;img.alt=item.name;photo.append(img);
    const info=document.createElement('div');info.className='cart-info';
    const name=document.createElement('h3');name.textContent=item.name;
    const controls=document.createElement('div');controls.className='quantity';
    const quantity=document.createElement('span');quantity.textContent=item.qty;
    const change=d=>{item.qty+=d;Cart.items=Cart.items.filter(p=>p.qty>0);Cart.save();renderCart()};
    function button(text,label,delta){const b=document.createElement('button');b.type='button';b.textContent=text;b.setAttribute('aria-label',label+' '+item.name);b.onclick=()=>change(delta);return b}
    controls.append(button('−','Уменьшить количество',-1),quantity,button('+','Увеличить количество',1));
    const remove=document.createElement('button');remove.type='button';remove.className='cart-remove';remove.textContent='Удалить';remove.setAttribute('aria-label','Удалить из корзины: '+item.name);
    remove.addEventListener('click',()=>{const index=Cart.items.findIndex(p=>p.id===item.id);Cart.items=Cart.items.filter(p=>p.id!==item.id);Cart.save();renderCart();const remaining=dialog.querySelectorAll('.cart-remove');(remaining[Math.min(index,remaining.length-1)]||dialog.querySelector('.cart-continue')).focus()});
    info.append(name,controls,remove);
    const total=document.createElement('strong');total.className='cart-row-total';total.textContent=money(item.price*item.qty);
    row.append(photo,info,total);container.append(row);
  });
  dialog.querySelector('#cart-total').textContent=money(Cart.total());
}
let cartScrollLock=null;
function lockCartScroll(){
  if(cartScrollLock)return;
  const body=document.body;
  cartScrollLock={x:scrollX,y:scrollY,style:body.getAttribute('style')};
  const gutter=innerWidth-document.documentElement.clientWidth;
  const padding=parseFloat(getComputedStyle(body).paddingRight)||0;
  Object.assign(body.style,{position:'fixed',top:`-${cartScrollLock.y}px`,left:`-${cartScrollLock.x}px`,width:'100%',overflow:'hidden',boxSizing:'border-box'});
  if(gutter>0)body.style.paddingRight=`${padding+gutter}px`;
}
function unlockCartScroll(){
  if(!cartScrollLock)return;
  const saved=cartScrollLock;cartScrollLock=null;
  if(saved.style===null)document.body.removeAttribute('style');else document.body.setAttribute('style',saved.style);
  scrollTo({left:saved.x,top:saved.y,behavior:'instant'});
}
dialog.addEventListener('close',unlockCartScroll);
function openCart(){renderCart();dialog.showModal();lockCartScroll()}
dialog.querySelector('.cart-close').onclick=()=>dialog.close();dialog.querySelector('.cart-continue').onclick=()=>{if(Cart.items.length)location.href='checkout.html';else dialog.close()};dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});Cart.render();
let tt; function toast(t){ const e=document.getElementById('toast'); e.textContent=t; e.classList.add('on'); clearTimeout(tt); tt=setTimeout(()=>e.classList.remove('on'),2200); }
document.querySelectorAll('.card').forEach(c=>c.querySelector('.add').addEventListener('click',()=>{
  Cart.add({id:c.dataset.id,name:c.dataset.name,price:+c.dataset.price,image:c.querySelector("img").getAttribute("src")}); toast(`«${c.dataset.name}» добавлено в корзину`);
}));
document.getElementById('cartBtn').addEventListener('click',openCart);
document.getElementById('subForm')?.addEventListener('submit',e=>{
  e.preventDefault(); const status=document.getElementById('subMsg');status.textContent='';if(!validateSiteForm(e.target))return;status.textContent='Адрес заполнен верно. В демонстрационной версии подписка не оформляется и письмо не отправляется.';
});
const $=s=>document.querySelector(s);
const cl=(s,c,p)=>{const e=$(s).cloneNode();e.className=c;$(p).append(e)};
if($('.trust')) cl('.leafL','leafM','.trust');
const menu=$('#mmenu'),bg=$('#burger');
function tog(o){menu.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';$('#hd').classList.toggle('s',o||scrollY>20)}
bg.addEventListener('click',()=>tog(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>tog(false)));
$('#mCart').addEventListener('click',()=>{tog(false);openCart()});
document.querySelectorAll('.car').forEach(c=>{
  const upd=()=>{const m=c.getBoundingClientRect(),cx=m.left+m.width/2;let b,bd=1e9;[...c.children].forEach(k=>{const r=k.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-cx);if(d<bd){bd=d;b=k}});[...c.children].forEach(k=>k.classList.toggle('act',k===b))};
  c.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});addEventListener('resize',upd);
  if(innerWidth<=1023&&innerWidth>599){const k=c.children[1];c.scrollLeft=k.offsetLeft-(c.clientWidth-k.offsetWidth)/2}
  upd();
});
document.querySelectorAll('.arr').forEach(a=>a.addEventListener('click',()=>{const c=$('#products');c.scrollBy({left:(a.classList.contains('r')?1:-1)*(c.children[0].offsetWidth+12),behavior:'smooth'})}));
addEventListener('scroll',()=>document.getElementById('hd').classList.toggle('s',scrollY>20),{passive:true});

// Each catalog section maintains its own current page.
document.querySelectorAll('.catalog-section[data-page-size]').forEach(section=>{
  const grid=section.querySelector('.catalog-grid');
  const cards=Array.from(grid.querySelectorAll('.card'));
  const size=Number(section.dataset.pageSize);
  const pages=Math.ceil(cards.length/size);
  if(pages<=1)return;
  let page=1;
  grid.id=section.id+'-grid';
  const nav=document.createElement('nav');
  nav.className='catalog-pagination';
  nav.setAttribute('aria-label','Страницы: '+section.querySelector('h2').textContent);
  const inner=document.createElement('div');inner.className='pagination-inner';
  const status=document.createElement('span');status.className='pagination-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
  function button(text,label,action){
    const b=document.createElement('button');b.type='button';b.textContent=text;b.setAttribute('aria-label',label);b.setAttribute('aria-controls',grid.id);b.addEventListener('click',action);return b;
  }
  function show(next){
    page=Math.max(1,Math.min(pages,next));
    cards.forEach((card,i)=>{card.hidden=i<(page-1)*size||i>=page*size});
    previous.disabled=page===1;following.disabled=page===pages;
    numbers.forEach((b,i)=>{if(i+1===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
    status.textContent='Страница '+page+' из '+pages;
  }
  const previous=button('‹','Предыдущая страница',()=>show(page-1));previous.className='page-arrow';
  const numbers=Array.from({length:pages},(_,i)=>button(String(i+1),'Страница '+(i+1),()=>show(i+1)));
  const following=button('›','Следующая страница',()=>show(page+1));following.className='page-arrow';
  const dots=document.createElement('span');dots.className='pagination-dots';dots.textContent='…';dots.setAttribute('aria-hidden','true');
  inner.append(previous,numbers[0],dots,...numbers.slice(1),following);nav.append(inner,status);section.append(nav);show(1);
});

// Mobile category links keep all catalog content and navigate to its section.
const shopFilters=Array.from(document.querySelectorAll('.shop-filters a'));
if(shopFilters.length){
 function activateShopFilter(hash){
  const current=shopFilters.some(link=>link.getAttribute('href')===hash)?hash:'#popular';
  shopFilters.forEach(link=>{if(link.getAttribute('href')===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')});
 }
 shopFilters.forEach(link=>link.addEventListener('click',()=>activateShopFilter(link.getAttribute('href'))));
 addEventListener('hashchange',()=>activateShopFilter(location.hash));
 activateShopFilter(location.hash);
}

document.querySelector('#guide .dl')?.addEventListener('click',()=>toast('Демонстрационная версия: гайд не скачивается.'));
