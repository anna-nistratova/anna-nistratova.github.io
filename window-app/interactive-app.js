const appScreens={"Order review": {"src": "assets/high-order-review-9b5a7b1388.webp", "height": 1756}, "Pickup": {"src": "assets/high-pickup-4384eea697.webp", "height": 1874}, "Filters": {"src": "assets/high-filters-5b155ac93b.webp", "height": 1520}, "Cart Empty": {"src": "assets/high-cart-empty-8a17ca8517.webp", "height": 1520}, "Product": {"src": "assets/high-product-8f712584b0.webp", "height": 2174}, "Favorites full": {"src": "assets/high-favorites-full-b708867823.webp", "height": 1520}, "Orders empty": {"src": "assets/high-orders-empty-6897f28c95.webp", "height": 1520}, "Delivery": {"src": "assets/high-delivery-yellow-cta.svg", "height": 2028}, "Cabinet": {"src": "assets/high-cabinet-a5838551aa.webp", "height": 1560}, "Cart Full": {"src": "assets/high-cart-full-52da9da361.webp", "height": 1556}, "Services": {"src": "assets/high-services-224a46cd4d.webp", "height": 1980}, "Order success": {"src": "assets/high-order-success-01bd4e9492.webp", "height": 1520}, "Request success": {"src": "assets/high-request-success-cbe68ccc19.webp", "height": 1520}, "Services 2": {"src": "assets/high-services-2-76337056e6.webp", "height": 2120}, "Price": {"src": "assets/high-price-d6c857bebf.webp", "height": 1520}, "Order detail": {"src": "assets/high-order-detail-6421f72b0d.webp", "height": 1572}, "Services 3": {"src": "assets/high-services-3-7a29affc66.webp", "height": 1744}, "Help": {"src": "assets/high-help-ea06999411.webp", "height": 1674}, "Services 4": {"src": "assets/high-services-4-6714cb61e6.webp", "height": 1876}, "Main page": {"src": "assets/high-main-page-e4489a4d18.webp", "height": 2136}, "Delivery-1": {"src": "assets/high-delivery-1-8fff135a0e.webp", "height": 1874}, "Services 5": {"src": "assets/high-services-5-0129ff2181.webp", "height": 1674}, "Contacts": {"src": "assets/high-contacts-8ca1c6a564.webp", "height": 1520}, "Orders full": {"src": "assets/high-orders-full-1bd04e817e.webp", "height": 1520}, "Catalogue": {"src": "assets/high-catalogue-fffc379060.webp", "height": 2334}, "Favorites empty": {"src": "assets/high-favorites-empty-dd56b11129.webp", "height": 1520}};
const appLabels={"Main page": "Главная", "Catalogue": "Каталог окон", "Filters": "Фильтры", "Product": "Карточка товара", "Favorites empty": "Пустое избранное", "Favorites full": "Избранное", "Cart Empty": "Пустая корзина", "Cart Full": "Корзина", "Pickup": "Самовывоз", "Delivery-1": "Доставка заказа", "Order review": "Проверка данных", "Order success": "Заказ оформлен", "Cabinet": "Личный кабинет", "Orders empty": "Пустая история заказов", "Orders full": "Ваши заказы", "Order detail": "Детали заказа", "Services": "Услуги", "Services 2": "Окно по вашим замерам", "Services 3": "Заказать монтаж", "Services 4": "Оптовый запрос", "Request success": "Заявка оформлена", "Delivery": "Доставка и оплата", "Price": "Оптовый прайс", "Contacts": "Контакты", "Help": "Помощь", "Services 5": "Обратный звонок"};
(() => {
 const canvas=document.querySelector('#demo-canvas'),scroll=document.querySelector('#demo-scroll'),nav=document.querySelector('#demo-nav'),status=document.querySelector('.demo-status');
 let route='Main page',history=[],qty=0,favorites=new Set(),ordered=false,selected=0,values={},filter='',maxPrice=100000,sort='default',lastQty=1,lastProduct=0;
 const products=[{size:'40x40',price:2200},{size:'40x60',price:2500},{size:'80x50',price:2400},{size:'60x60',price:2300}];
 const money=n=>n.toLocaleString('ru-RU')+' ₽';
 function go(next,back=false){if(next==='cart')next=qty?'Cart Full':'Cart Empty';if(next==='favorites')next=favorites.size?'Favorites full':'Favorites empty';if(next==='orders')next=ordered?'Orders full':'Orders empty';if(!back)history.push(route);route=next;render();scroll.scrollTop=0;}
 function tell(text){status.textContent=text;let toast=document.querySelector('.demo-toast');if(toast)toast.remove();toast=document.createElement('div');toast.className='demo-toast';toast.textContent=text;document.querySelector('.demo-screen').append(toast);setTimeout(()=>toast.remove(),2200);}
 function box(x,y,w,h,tag='button'){const el=document.createElement(tag);el.className='demo-hotspot';Object.assign(el.style,{left:x/750*100+'%',top:y/contentHeight*100+'%',width:w/750*100+'%',height:h/contentHeight*100+'%'});canvas.append(el);return el;}
 let contentHeight;
 function button(label,x,y,w,h,fn){const el=box(x,y,w,h);el.type='button';el.setAttribute('aria-label',label);el.title=label;el.onclick=fn;return el;}
 function text(value,x,y,w,h){const el=box(x,y,w,h,'span');el.className='demo-text';el.textContent=value;return el;}
 function formatPhone(raw){
  let digits=raw.replace(/\D/g,'');if(!digits)return '';
  if(digits[0]==='8')digits='7'+digits.slice(1);else if(digits[0]!=='7')digits='7'+digits;
  digits=digits.slice(0,11);const n=digits.slice(1);let result='+7';
  if(n.length)result+=' ('+n.slice(0,3);
  if(n.length>=3)result+=')';if(n.length>3)result+=' '+n.slice(3,6);
  if(n.length>6)result+='-'+n.slice(6,8);if(n.length>8)result+='-'+n.slice(8,10);
  return result;
 }
 function field(key,label,x,y,w,h,placeholder,type='text'){
  const el=box(x,y,w,h,h>150?'textarea':'input');el.className='demo-field';el.setAttribute('aria-label',label);el.placeholder=placeholder;if(el.tagName==='INPUT')el.type=type;el.value=values[key]||'';
  if(type==='tel'){
   el.placeholder='+7 (999) 123-45-67';el.inputMode='tel';el.autocomplete='tel';
   el.addEventListener('beforeinput',event=>{
    if(el.selectionStart!==el.selectionEnd)return;const pos=el.selectionStart;
    if(event.inputType==='deleteContentBackward'&&pos>0&&!/\d/.test(el.value[pos-1])){let i=pos-1;while(i>1&&!/\d/.test(el.value[i]))i--;el.setSelectionRange(i,pos);}
    if(event.inputType==='deleteContentForward'&&pos<el.value.length&&!/\d/.test(el.value[pos])){let i=pos;while(i<el.value.length&&!/\d/.test(el.value[i]))i++;el.setSelectionRange(pos,Math.min(i+1,el.value.length));}
   });
   el.oninput=()=>{
    const raw=el.value;let count=(raw.slice(0,el.selectionStart).match(/\d/g)||[]).length;
    if(raw.replace(/\D/g,'')&&!/^[78]/.test(raw.replace(/\D/g,'')))count++;
    el.value=formatPhone(raw);values[key]=el.value;
    let caret=0,seen=0;while(caret<el.value.length&&seen<count){if(/\d/.test(el.value[caret]))seen++;caret++;}el.setSelectionRange(caret,caret);
   };
  }else el.oninput=()=>values[key]=el.value;return el;
 }
 function select(label,x,y,w,h,options,current,fn){let el=box(x,y,w,h,'select');el.className='demo-field';el.setAttribute('aria-label',label);options.forEach(([v,t])=>{let o=new Option(t,v);el.add(o)});el.value=current;el.onchange=()=>fn(el.value);return el;}
 function add(i=selected){if(qty&&selected!==i)qty=0;selected=i;qty++;tell('Окно '+products[i].size+' добавлено в корзину');render(true);}
 function heart(i){favorites.has(i)?favorites.delete(i):favorites.add(i);tell(favorites.has(i)?'Окно сохранено в избранное':'Окно удалено из избранного');if(route.startsWith('Favorites'))go('favorites');else render(true);}
 function favoriteButton(id,x,y,w,h,label='В избранное '+products[id].size){
  const b=button(label,x,y,w,h,()=>heart(id));b.classList.add('demo-favorite');b.setAttribute('aria-pressed',String(favorites.has(id)));
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/></svg>';return b;
 }
 function showProduct(i){selected=i;go('Product');}
 function submit(){const missing=['name','phone'].filter(k=>!(values[k]||'').trim());if(missing.length){tell('Укажите имя и телефон');canvas.querySelector(`[aria-label="${missing[0]==='name'?'Ваше имя':'Телефон'}"]`)?.focus();return;}if((values.phone.match(/\d/g)||[]).length!==11){tell('Введите номер телефона полностью');return;}go(['Pickup','Delivery-1'].includes(route)?'Order review':'Request success');}
 function render(keep=false){const offset=scroll.scrollTop;canvas.replaceChildren();let m=appScreens[route];contentHeight=m.height-(route==='Filters'?0:216);canvas.style.aspectRatio='750 / '+contentHeight;const img=new Image();img.src=m.src;img.alt=appLabels[route];img.draggable=false;canvas.append(img);status.textContent=appLabels[route];
 const headerMask=box(300,0,450,204,'span');headerMask.className='demo-header-mask';headerMask.setAttribute('aria-hidden','true');
 button('На главную',25,20,120,165,()=>go('Main page'));
 const phoneButton=button('Контакты',345,40,100,120,()=>go('Contacts'));phoneButton.classList.add('demo-header-phone');
 phoneButton.innerHTML='<svg viewBox="0 0 88 88" aria-hidden="true"><circle cx="44" cy="44" r="44" fill="#d7eaff"/><path d="m30 24 8 2 2 10-6 4a32 32 0 0 0 12 12l4-6 10 2 2 8c0 4-4 6-8 4-18-4-26-12-30-30-2-4 0-8 6-6Z" fill="none" stroke="#0073ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const city=select('Город',455,65,238,75,[['Москва','Москва'],['Пушкино','Пушкино'],['Мытищи','Мытищи'],['Королёв','Королёв']],values.city||'Москва',value=>values.city=value);city.classList.add('demo-city');
 if(!['Main page','Catalogue','Cabinet','Cart Empty','Favorites empty','Favorites full','Filters'].includes(route))button('Назад',25,250,260,65,()=>go(history.pop()||'Cabinet',true));
 if(route==='Main page'){
 button('Открыть каталог',32,268,686,366,()=>go('Catalogue'));[['Catalogue',32,698],['Services 2',390,698],['Services',32,898],['Delivery',390,898]].forEach(([r,x,y])=>button(appLabels[r],x,y,328,168,()=>go(r)));button('Все окна',535,1130,184,104,()=>go('Catalogue'));
 [0,1].forEach((i)=>{let x=32+i*358;button('Окно '+products[i].size,x,1282,326,445,()=>showProduct(i));favoriteButton(i,x+215,1306,82,82);button('Добавить '+products[i].size,x+222,1738,76,80,()=>add(i));});
 }
 if(route==='Catalogue'){
 button('Фильтры',424,242,292,104,()=>go('Filters'));let search=field('search','Поиск окон',32,410,686,96,'Введите запрос');search.oninput=()=>{values.search=search.value;applyProducts()};select('Сортировка',440,570,278,65,[['default','По умолчанию'],['asc','Сначала дешевле'],['desc','Сначала дороже']],sort,v=>{sort=v;render(true)});
 function applyProducts(){canvas.querySelectorAll('.demo-product-mask').forEach(e=>e.remove());let eligible=[0,1,2,3].filter(i=>(!filter||products[i].size===filter)&&products[i].price<=maxPrice&&(!values.search||products[i].size.includes(values.search.replace(/[х×]/g,'x'))));text('Найдено: '+eligible.length,32,570,250,65).classList.add('demo-product-mask');ids.forEach((id,pos)=>{if(!eligible.includes(id)){const mask=text(!eligible.length&&pos===0?'Ничего не найдено':'',32+(pos%2)*358,662+Math.floor(pos/2)*616,326,584);mask.classList.add('demo-product-mask');}});}
 let ids=[0,1,2,3];if(sort!=='default')ids.sort((a,b)=>(products[a].price-products[b].price)*(sort==='asc'?1:-1));ids.forEach((id,pos)=>{let x=32+(pos%2)*358,y=662+Math.floor(pos/2)*616;const tile=box(x,y,326,584,'span');tile.className='demo-card-image';Object.assign(tile.style,{backgroundImage:'url('+appScreens.Catalogue.src+')',backgroundSize:'230.061% 399.658%',backgroundPosition:((32+(id%2)*358)/424*100)+'% '+((662+Math.floor(id/2)*616)/1750*100)+'%'});button('Открыть окно '+products[id].size,x,y,326,445,()=>showProduct(id));favoriteButton(id,x+215,y+24,80,80);button('Добавить '+products[id].size,x+222,y+454,76,80,()=>add(id));if(sort!=='default'){text(products[id].size+' см',x+25,y+300,276,65);text(money(products[id].price),x+20,y+454,190,80);}});applyProducts();button('Индивидуальный размер',32,1910,686,166,()=>go('Services 2'));
 }
 if(route==='Filters'){
 button('Закрыть фильтры',650,640,65,65,()=>go('Catalogue'));select('Размер',32,887,682,94,[['','Все размеры'],...products.map(p=>[p.size,p.size+' см'])],filter,v=>filter=v);select('Цена до',32,1090,682,94,[['100000','Любая цена'],['2200','2 200 ₽'],['2300','2 300 ₽'],['2400','2 400 ₽'],['2500','2 500 ₽']],String(maxPrice),v=>maxPrice=+v);button('Показать окна',32,1232,686,88,()=>go('Catalogue'));button('Сбросить фильтры',32,1370,686,88,()=>{filter='';maxPrice=100000;values.search='';go('Catalogue')});
 }
 if(route==='Product'){text('Готовое окно '+products[selected].size,32,1025,686,65);text(products[selected].size.split('x').map(v=>Number(v)*10).join(' x ')+' мм',480,1210,238,60);text(money(products[selected].price),32,1545,686,90).classList.add('demo-price');favoriteButton(selected,614,394,80,80,'Сохранить окно');button('Положить в корзину',32,1668,686,88,()=>{add();go('cart')});}
 if(route==='Cart Empty')button('К выбору окон',32,649,686,88,()=>go('Catalogue'));
 if(route==='Cart Full'){
 const cartText=(value,x,y,w,h,align='left',summary=false)=>{
 const el=text(value,x,y,w,h);
 el.style.justifyContent=align==='right'?'flex-end':'flex-start';
 el.style.textAlign=align;
 if(summary)el.style.background='#fff';
 return el;
 };
 cartText('Окно '+products[selected].size,302,620,410,55).style.fontWeight='700';
 cartText(money(products[selected].price)+' / шт.',302,678,410,50);
 text(qty,360,730,50,45);
 cartText('Окно '+products[selected].size+' | '+qty+' шт.',63,900,450,50,'left',true);
 cartText(money(qty*products[selected].price),550,900,140,50,'right',true).style.fontWeight='600';
 cartText(money(qty*products[selected].price),490,1090,205,55,'right',true).style.fontWeight='700';
 button('Уменьшить количество',315,730,45,55,()=>{qty--;go('cart')});button('Увеличить количество',410,730,45,55,()=>{qty++;render(true)});button('Удалить из корзины',495,728,60,65,()=>{qty=0;go('cart')});button('Оформить заказ',32,1220,686,88,()=>go('Pickup'));
 }
 if(route.startsWith('Favorites')){if(!favorites.size)button('К выбору окон',32,778,686,88,()=>go('Catalogue'));else{[...favorites].slice(0,2).forEach((id,pos)=>{let x=32+pos*358;button('Открыть сохранённое окно',x,368,326,450,()=>showProduct(id));favoriteButton(id,x+215,392,82,82,'Удалить из избранного');button('Добавить сохранённое окно',x+230,820,70,65,()=>add(id));text(products[id].size,x+25,670,276,55);text(money(products[id].price),x+25,822,205,60);});if(favorites.size===1)text('',390,368,328,586);}}
 if(['Pickup','Delivery-1'].includes(route)){
 button('Самовывоз',32,610,400,65,()=>go('Pickup'));button('Доставка',32,690,400,65,()=>go('Delivery-1'));field('name','Ваше имя',34,837,684,94,'Ваше имя');field('phone','Телефон',34,1039,684,94,'+7','tel');field('comment','Комментарий',34,1241,684,250,'Ваши пожелания');button('Далее',32,1510,686,88,submit);
 }
 if(route==='Order review'){text('Окно '+products[selected].size+' | '+qty+' шт.',62,600,460,55);text(money(qty*products[selected].price),535,600,155,55);text(money(qty*products[selected].price),490,790,205,55);text(values.name||'Иван',430,980,260,45);text(values.phone||'+7 900 000 00 00',330,1050,360,50);button('Подтвердить заказ',32,1392,686,88,()=>{ordered=true;lastQty=qty;lastProduct=selected;qty=0;go('Order success')});}
 if(route==='Order success')button('Посмотреть заказ',32,706,686,88,()=>go('Order detail'));
 if(route==='Cabinet'){const avatar=box(330,323,90,90,'span');avatar.className='demo-avatar';avatar.setAttribute('aria-hidden','true');avatar.innerHTML='<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="14" r="9"/><path d="M8 45c0-11 7-18 16-18s16 7 16 18"/></svg>';button('Посмотреть заказы',32,534,686,88,()=>go('orders'));[['Services',32,742],['Price',394,742],['Contacts',32,942],['Delivery',394,942],['Help',32,1142]].forEach(([r,x,y])=>button(appLabels[r],x,y,328,168,()=>go(r)));}
 if(route==='Orders empty')button('В каталог',32,542,686,90,()=>go('Catalogue'));
 if(route==='Orders full')button('Открыть заказ',32,438,686,146,()=>go('Order detail'));
 if(route==='Order detail'){text('Окно '+products[lastProduct].size+' | '+lastQty+' шт.',63,607,450,55);text(money(lastQty*products[lastProduct].price),535,607,155,55);text(money(lastQty*products[lastProduct].price),490,790,205,55);button('Повторить заказ',32,1216,686,88,()=>{selected=lastProduct;qty=lastQty;go('cart')});}
 if(route==='Services'){button('Записаться на замер',72,642,586,90,()=>go('Services 2'));button('Индивидуальное изготовление',80,1140,588,92,()=>go('Services 2'));button('Заказать монтаж',80,1620,588,92,()=>go('Services 3'));}
 if(route==='Contacts')button('Заказать обратный звонок',72,550,586,88,()=>go('Services 5'));
 if(route==='Price')button('Запросить оптовые цены',72,679,586,88,()=>go('Services 4'));
 if(route==='Delivery'){button('Связаться с менеджером',72,758,586,88,()=>go('Contacts'));button('Посмотреть заказы',72,1200,586,88,()=>go('orders'));button('Выбрать окна',72,1670,586,88,()=>go('Catalogue'));}
 if(['Services 2','Services 3','Services 4','Services 5','Help'].includes(route)){
 let nameY=645,phoneY=847,commentY=1049,submitY=1318;
 if(route==='Services 2'){field('width','Ширина, мм',32,687,310,94,'1200','number');field('height','Высота, мм',406,687,310,94,'1400','number');select('Открывание',32,889,686,94,[['turn','Поворотное'],['tilt','Поворотно-откидное'],['fixed','Глухое']],values.opening||'turn',v=>values.opening=v);nameY=1091;phoneY=1293;commentY=1495;submitY=1764;}
 if(route==='Services 3'){nameY=513;phoneY=715;commentY=1119;submitY=1388;field('address','Адрес',32,917,686,94,'Город, улица, дом');}
 if(route==='Services 4'){phoneY=1049;commentY=1251;submitY=1520;field('count','Количество окон',32,847,686,94,'1','number');}
 field('name','Ваше имя',32,nameY,686,94,'Ваше имя');field('phone','Телефон',32,phoneY,686,94,'+7','tel');field('comment','Комментарий',32,commentY,686,220,route==='Help'?'Опишите ваш вопрос':'Ваши пожелания');button('Создать заявку',32,submitY,686,88,submit);
 }
 if(route==='Favorites empty'){const icon=box(330,396,90,90,'span');icon.className='demo-state-heart';icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg viewBox="0 0 24 24" fill="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/></svg>';}
 nav.hidden=route==='Filters';nav.replaceChildren();const active=route==='Main page'?0:['Catalogue','Product','Filters'].includes(route)?1:route.startsWith('Favorites')?2:['Cart Full','Cart Empty','Pickup','Delivery-1','Order review','Order success'].includes(route)?3:4;
 const paths=['<path d="M3 10 12 3l9 7v11h-7v-8h-4v8H3Z"/>','<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12"/>','<path d="M12 21 3 12C-3 3 8-1 12 6c4-7 15-3 9 6Z"/>','<rect x="3" y="6" width="18" height="16" rx="2"/><path d="m3 6 3-4h12l3 4M8 11c0 6 8 6 8 0"/>','<circle cx="12" cy="7" r="5"/><path d="M3 23c0-14 18-14 18 0"/>'];
 ['Главная','Каталог','Избранное','Корзина','Кабинет'].forEach((label,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+paths[i]+'</svg><span>'+label+'</span>';b.setAttribute('aria-label',label);if(i===3&&qty>0){const badge=document.createElement('span');badge.className='demo-cart-count';badge.textContent=qty>99?'99+':String(qty);badge.id='demo-cart-count';b.append(badge);b.setAttribute('aria-describedby',badge.id);}if(i===active)b.setAttribute('aria-current','page');b.onclick=()=>go(['Main page','Catalogue','favorites','cart','Cabinet'][i]);nav.append(b)});
 if(keep)scroll.scrollTop=offset;
 }
 document.querySelectorAll('[data-demo-route]').forEach(b=>b.onclick=()=>go(b.dataset.demoRoute));document.querySelector('#demo-reset')?.addEventListener('click',()=>{qty=0;favorites.clear();ordered=false;values={};filter='';maxPrice=100000;sort='default';history=[];route='Main page';render();scroll.scrollTop=0;tell('Прототип сброшен')});render();
})();
