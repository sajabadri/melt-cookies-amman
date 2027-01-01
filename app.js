// Set the bakery's WhatsApp number here with country code (digits only).
const phone='';
const menu=[['Choco Chunk',2.5],['Triple Chocolate',2.75],['Pistachio Melt',3.5],['Red Velvet',2.75],['Biscoff Crunch',3],['Cookies & Cream',2.75]];
const $=s=>document.querySelector(s), drawer=$('#drawer'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const money=n=>n.toFixed(2)+' JD';
let cart=menu.map(()=>0), timer;
try{const saved=JSON.parse(localStorage.meltBag);if(cart.length===saved.length&&saved.every(n=>Number.isInteger(n)&&n>=0&&n<=99))cart=saved}catch{}
function picture(i){return '<div class="photo" style="--pos:'+i%3*50+'% '+Math.floor(i/3)*100+'%"></div>'}
$('#grid').innerHTML=menu.map(([name,p],i)=>`<article class="reveal"><div class="frame">${picture(i)}</div><div class="row"><div><h3>${name}</h3><span>${money(p)}</span></div><div class="picker" role="group" aria-label="${name} quantity"></div></div></article>`).join('');
const sum=()=>cart.reduce((n,q,i)=>n+q*menu[i][1],0);
function message(){
const lines=cart.map((q,i)=>q?q+' × '+menu[i][0]+' — '+money(menu[i][1]*q):'').filter(Boolean);
$('#wa').href='https://wa.me/'+phone+'?text='+encodeURIComponent(['Hi Melt! I’d like to order for pickup:',...lines,'Subtotal: '+money(sum()),$('#note').value.trim(),'Could you confirm availability and pickup details?'].filter(Boolean).join('\n'))
}
function render(){
 document.querySelectorAll('.picker').forEach((el,i)=>{
   const q=cart[i], name=menu[i][0];
   const focused=el.contains(document.activeElement);
   const delta=document.activeElement?.dataset?.d;
   el.innerHTML=(q ? `<button class="step" data-i="${i}" data-d="-1" aria-label="Decrease ${name}">−</button><output>${q}</output>` : '')+
     `<button class="step" data-i="${i}" data-d="1" aria-label="${q?'Increase':'Add'} ${name}" ${q===99?'disabled':''}>+</button>`;
   if(focused)(el.querySelector('[data-d="'+delta+'"]:enabled')||el.querySelector('button:enabled')).focus({preventScroll:true});
 });
try{localStorage.meltBag=JSON.stringify(cart)}catch{}
let count=cart.reduce((a,b)=>a+b,0);
$('#count').textContent=count;$('#checkout').hidden=!count;
$('#items').innerHTML=count?cart.map((q,i)=>q?`<div class="line">${picture(i)}<div>${menu[i][0]}<div class="qty"><button class="step" data-i="${i}" data-d="-1" aria-label="Decrease ${menu[i][0]}">−</button>${q}<button class="step" data-i="${i}" data-d="1" aria-label="Increase ${menu[i][0]}" ${q===99?'disabled':''}>+</button></div></div><strong>${money(q*menu[i][1])}</strong></div>`:'').join(''):'<p>Your cart is empty.</p><a class="btn" href="#shop">Shop cookies</a>';
$('#total').textContent=money(sum());message()
}
function show(){$('#toast').className='';drawer.showModal()}
$('#cart').onclick=show;$('#close').onclick=()=>drawer.close();drawer.onclick=e=>{if(e.clientX<drawer.getBoundingClientRect().left||e.target.closest('[href="#shop"]'))drawer.close()};
$('#note').oninput=message;
$('#items').onclick=e=>{const b=e.target.closest('button');if(!b)return;cart[b.dataset.i]+=Number(b.dataset.d);render();($('#items [data-i="'+b.dataset.i+'"][data-d="'+b.dataset.d+'"]')||$('#close')).focus({preventScroll:true})};
$('#grid').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=b.dataset.i;cart[i]=Math.min(99,Math.max(0,cart[i]+Number(b.dataset.d)));render();clearTimeout(timer);const toast=$('#toast');toast.innerHTML='<span>'+(menu[i][0]+' × '+cart[i])+'</span><button>View cart</button>';toast.className='active';toast.querySelector('button').onclick=show;timer=setTimeout(()=>{toast.className='';toast.innerHTML=''},2600)};
render();
const sticky=()=>document.body.classList.toggle('scrolled',scrollY>100);addEventListener('scroll',sticky,{passive:true});sticky();
if(!reduce){
const reveal=new IntersectionObserver(entries=>{let j=0;entries.forEach(({target:t,isIntersecting:ok})=>{if(ok){t.style.setProperty('--d',50+80*(j++%3)+'ms');t.classList.add('shown');reveal.unobserve(t)}})});
document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('ready');reveal.observe(el)})
}
