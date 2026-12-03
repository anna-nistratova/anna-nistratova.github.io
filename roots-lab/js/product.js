function productTypography(text){return text.replace(/(^|[\s(«])(в|во|на|с|со|к|ко|у|о|об|от|до|из|за|по|для|без|при|над|под|и|а|но|не) +(?=\S)/gi,'$1$2\u00a0')}
const productId=new URLSearchParams(location.search).get('id');
const product=CatalogProducts[productId];
if(!product){
 document.getElementById('product-detail').replaceChildren();
 document.getElementById('product-detail').textContent='Товар не найден. Вернитесь в магазин и выберите позицию.';
}else{
 document.title=product.name+' — Roots Lab';
 document.getElementById('product-name').textContent=productTypography(product.name);
 document.getElementById('product-price').textContent=money(product.price);
 const list=document.getElementById('product-description');
 product.details.forEach(text=>{const li=document.createElement('li');li.textContent=productTypography(text);list.append(li)});
 let current=0;
 const gallery=document.querySelector('.product-gallery'),photo=document.getElementById('product-photo');
 function showPhoto(index){
  current=(index+product.gallery.length)%product.gallery.length;
  const view=product.gallery[current];photo.src=view.image;photo.alt=product.name+' — '+view.label;
  gallery.classList.toggle('detail-view',view.detail);
  gallery.dataset.product=product.id;
  gallery.querySelectorAll('[data-photo]').forEach((button,i)=>{button.setAttribute('aria-pressed',String(i===current))});
  gallery.querySelector('.photo-status').textContent=view.label+', '+(current+1)+' из '+product.gallery.length;
 }
 gallery.querySelector('.photo-prev').onclick=()=>showPhoto(current-1);
 gallery.querySelector('.photo-next').onclick=()=>showPhoto(current+1);
 gallery.querySelectorAll('[data-photo]').forEach(button=>button.onclick=()=>showPhoto(Number(button.dataset.photo)));
 gallery.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();showPhoto(current+(event.key==='ArrowRight'?1:-1))}});
 document.getElementById('product-add').onclick=()=>{Cart.add(product);toast('«'+product.name+'» добавлено в корзину')};
 showPhoto(0);
}
