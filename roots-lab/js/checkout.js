const checkoutForm=document.getElementById('checkout-form');
const checkoutItems=document.getElementById('checkout-items');
if(!Cart.items.length){checkoutItems.textContent='Корзина пока пуста. Выберите товары в магазине.';}
Cart.items.forEach(item=>{const row=document.createElement('p');row.className='checkout-item';const name=document.createElement('span');name.textContent=item.name+' × '+item.qty;const total=document.createElement('strong');total.textContent=money(item.price*item.qty);row.append(name,total);checkoutItems.append(row)});
document.getElementById('checkout-total').textContent=money(Cart.total());
checkoutForm.addEventListener('submit',event=>{
 event.preventDefault();const status=document.getElementById('checkout-status');status.textContent='';
 if(!validateSiteForm(checkoutForm))return;
 if(!Cart.items.length){status.textContent='Добавьте товары в корзину перед оформлением.';return;}
 status.textContent='Данные заполнены верно. В демонстрационной версии заказ не отправляется, оплата не проводится, письмо с подтверждением не придёт.';
});
