const $=s=>document.querySelector(s);
const screens={main:['main.webp','Начать с просмотра','Лента объявлений, стоимость, география и возможность сохранить понравившуюся вещь.','Главная'],search:['search.webp','Уточнить выбор','Поиск, ценовой диапазон, фильтры и информация о продавцах.','Поиск и фильтры'],detail:['scripts.webp','Рассмотреть объявление','Close-up объединяет фотографии, цену, описание, местоположение и способы связи с продавцом. Экран показан как часть исходного цветного сценария.','Объявление крупно']};let current='main';const order=Object.keys(screens);
function show(key){current=key;const v=screens[key];$('#screen-image').src='assets/'+v[0];$('#screen-image').alt='Макет SOVA: '+v[3];$('#screen-surface').className='screen-surface'+(key==='detail'?' detail':'');$('#screen-title').textContent=v[1];$('#screen-note').textContent=v[2];$('#screen-caption').textContent='SOVA / '+v[3];document.querySelectorAll('[data-screen]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.screen===key));$('#screen-prev').disabled=key==='main';$('#screen-next').disabled=key==='detail';$('#screen-scroll').scrollTop=0;$('#screen-surface').classList.remove('changing');requestAnimationFrame(()=>$('#screen-surface').classList.add('changing'));}
document.querySelectorAll('[data-screen]').forEach(b=>b.onclick=()=>show(b.dataset.screen));$('#screen-prev').onclick=()=>show(order[order.indexOf(current)-1]);$('#screen-next').onclick=()=>show(order[order.indexOf(current)+1]);show('main');
if('IntersectionObserver'in window){document.body.classList.add('motion-ready');const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>io.observe(e));}

const mobilePreview=window.matchMedia('(max-width:650px)');
function adaptPreviewScroll(){const preview=document.querySelector('#screen-scroll');preview.setAttribute('aria-label',mobilePreview.matches?'Макет страницы целиком':'Макет страницы: прокручивайте для просмотра');if(mobilePreview.matches)preview.removeAttribute('tabindex');else preview.setAttribute('tabindex','0');}
mobilePreview.addEventListener('change',adaptPreviewScroll);adaptPreviewScroll();

const sovaHeader=document.querySelector('header');
const sovaLowNav=document.querySelector('.low-explorer>.low-nav');
function syncSovaNavigation(){
 const root=document.documentElement;
 const height=sovaHeader.getBoundingClientRect().height;
 root.style.setProperty('--sova-header-height',height+'px');
 root.style.scrollPaddingTop=height+'px';
 if(sovaLowNav)root.style.setProperty('--sova-low-nav-height',sovaLowNav.getBoundingClientRect().height+'px');
}
const sovaNavObserver=new ResizeObserver(syncSovaNavigation);
sovaNavObserver.observe(sovaHeader);if(sovaLowNav)sovaNavObserver.observe(sovaLowNav);syncSovaNavigation();
