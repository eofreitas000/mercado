const WHATSAPP_NUMBER = "5596993227961"; // DDI 55 + número informado
const products = [
  {id:1,section:"Hortifruti",name:"Banana prata",description:"Bananas selecionadas, vendidas por quilo.",price:6.99,unit:"kg",emoji:"🍌"},
  {id:2,section:"Hortifruti",name:"Maçã vermelha",description:"Maçãs frescas e saborosas.",price:9.99,unit:"kg",emoji:"🍎"},
  {id:3,section:"Hortifruti",name:"Tomate",description:"Tomates frescos para suas receitas.",price:7.49,unit:"kg",emoji:"🍅"},
  {id:4,section:"Hortifruti",name:"Alface",description:"Alface fresca, unidade.",price:3.99,unit:"un",emoji:"🥬"},
  {id:5,section:"Açougue",name:"Peito de frango",description:"Peito de frango resfriado.",price:18.90,unit:"kg",emoji:"🍗"},
  {id:6,section:"Açougue",name:"Carne moída",description:"Carne bovina moída.",price:29.90,unit:"kg",emoji:"🥩"},
  {id:7,section:"Açougue",name:"Linguiça toscana",description:"Linguiça para churrasco.",price:19.90,unit:"kg",emoji:"🌭"},
  {id:8,section:"Mercearia",name:"Arroz tipo 1",description:"Pacote de arroz branco, 5 kg.",price:26.90,unit:"pct",emoji:"🍚"},
  {id:9,section:"Mercearia",name:"Feijão carioca",description:"Pacote de feijão, 1 kg.",price:8.49,unit:"pct",emoji:"🫘"},
  {id:10,section:"Mercearia",name:"Óleo de soja",description:"Garrafa de óleo, 900 ml.",price:7.99,unit:"un",emoji:"🫗"},
  {id:11,section:"Mercearia",name:"Macarrão",description:"Pacote de macarrão, 500 g.",price:4.99,unit:"pct",emoji:"🍝"},
  {id:12,section:"Bebidas",name:"Água mineral",description:"Garrafa de água, 1,5 litro.",price:3.49,unit:"un",emoji:"💧"},
  {id:13,section:"Bebidas",name:"Suco de laranja",description:"Suco de laranja, 1 litro.",price:8.99,unit:"un",emoji:"🧃"},
  {id:14,section:"Bebidas",name:"Refrigerante",description:"Refrigerante, garrafa de 2 litros.",price:9.49,unit:"un",emoji:"🥤"},
  {id:15,section:"Padaria",name:"Pão francês",description:"Pão francês fresquinho, por quilo.",price:14.90,unit:"kg",emoji:"🥖"},
  {id:16,section:"Padaria",name:"Bolo de chocolate",description:"Bolo de chocolate, unidade.",price:18.00,unit:"un",emoji:"🍰"},
  {id:17,section:"Limpeza",name:"Detergente",description:"Detergente líquido, 500 ml.",price:2.99,unit:"un",emoji:"🧴"},
  {id:18,section:"Limpeza",name:"Sabão em pó",description:"Sabão em pó, pacote de 1,6 kg.",price:17.90,unit:"un",emoji:"🫧"},
  {id:19,section:"Higiene",name:"Papel higiênico",description:"Pacote com 12 rolos.",price:16.90,unit:"pct",emoji:"🧻"},
  {id:20,section:"Higiene",name:"Creme dental",description:"Creme dental, 90 g.",price:4.79,unit:"un",emoji:"🪥"}
];
const sections=[...new Set(products.map(p=>p.section))];
const cart=new Map();
let selectedProduct=null, modalQuantity=1, activeCategory="Todos";
const money=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const $=id=>document.getElementById(id);
$("year").textContent=new Date().getFullYear();

function renderCategories(){
  $("categoryNav").innerHTML=["Todos",...sections].map(s=>`<button class="${activeCategory===s?"active":""}" data-category="${s}">${s}</button>`).join("");
}
function renderProducts(){
  const term=$("searchInput").value.trim().toLocaleLowerCase("pt-BR");
  const shown=products.filter(p=>(activeCategory==="Todos"||p.section===activeCategory)&&(`${p.name} ${p.section} ${p.description}`).toLocaleLowerCase("pt-BR").includes(term));
  const groups=activeCategory==="Todos"?sections:[activeCategory];
  $("productSections").innerHTML=groups.map(section=>{
    const items=shown.filter(p=>p.section===section);
    if(!items.length)return "";
    return `<section class="product-section"><h3>${section}</h3><div class="product-grid">${items.map(p=>`<article class="product-card" data-product="${p.id}" tabindex="0" role="button" aria-label="Ver ${p.name}"><div class="product-visual">${p.emoji}</div><h4>${p.name}</h4><p>Preço por ${p.unit}</p><div class="product-card-bottom"><span class="product-price">${money(p.price)}</span><button class="quick-add" data-quick="${p.id}" aria-label="Adicionar ${p.name}">+</button></div></article>`).join("")}</div></section>`;
  }).join("");
  $("noResults").classList.toggle("hidden",shown.length!==0);
}
function openProduct(id){
  selectedProduct=products.find(p=>p.id===id);if(!selectedProduct)return;modalQuantity=1;
  $("modalEmoji").textContent=selectedProduct.emoji;$("modalCategory").textContent=selectedProduct.section;
  $("modalName").textContent=selectedProduct.name;$("modalDescription").textContent=selectedProduct.description;
  $("modalPrice").textContent=`${money(selectedProduct.price)} / ${selectedProduct.unit}`;$("modalQty").textContent=modalQuantity;
  show("productOverlay");
}
function addItem(id,qty=1){
  const p=products.find(x=>x.id===id);if(!p)return;
  cart.set(id,(cart.get(id)||0)+qty);renderCart();toast(`${p.name} adicionado ao carrinho`);
}
function subtotal(){return [...cart].reduce((sum,[id,qty])=>sum+products.find(p=>p.id===id).price*qty,0)}
function renderCart(){
  const count=[...cart.values()].reduce((a,b)=>a+b,0);$("cartCount").textContent=count;
  $("cartSubtotal").textContent=money(subtotal());$("checkoutTotal").textContent=money(subtotal());
  if(!count){$("cartItems").innerHTML='<div class="cart-empty">🛒<br><br>Seu carrinho está vazio.<br>Adicione produtos para começar.</div>';return}
  $("cartItems").innerHTML=[...cart].map(([id,qty])=>{const p=products.find(x=>x.id===id);return `<div class="cart-line"><div class="cart-line-emoji">${p.emoji}</div><div class="cart-line-info"><b>${p.name}</b><small>${money(p.price)} / ${p.unit}</small><div class="line-qty"><button data-change="${id}" data-delta="-1">−</button><span>${qty}</span><button data-change="${id}" data-delta="1">+</button></div></div><strong>${money(p.price*qty)}</strong><button class="remove-item" data-remove="${id}" aria-label="Remover ${p.name}">×</button></div>`}).join("");
}
function show(id){$(id).classList.remove("hidden");document.body.style.overflow="hidden"}
function hide(id){$(id).classList.add("hidden");if(!document.querySelector(".overlay:not(.hidden)"))document.body.style.overflow=""}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>$("toast").classList.remove("show"),2100)}
function updateFulfillment(){
  const delivery=$('input[name="fulfillment"][value="Entrega em endereço"]');
  const eligible=subtotal()>=100;
  delivery.disabled=!eligible;
  if(!eligible&&delivery.checked)$('input[name="fulfillment"][value="Retirada na loja"]').checked=true;
  $("deliveryChoice").style.opacity=eligible?"1":".48";
  $("deliveryNotice").textContent=eligible?"Entrega liberada para este pedido!":"Adicione produtos até atingir R$ 100,00 para liberar a entrega.";
  const isDelivery=$('input[name="fulfillment"]:checked').value==="Entrega em endereço";
  $("addressField").classList.toggle("hidden",!isDelivery);
  $("addressField").querySelector("textarea").required=isDelivery;
  $("checkoutTotal").textContent=money(subtotal());
}
$("categoryNav").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;renderCategories();renderProducts()});
$("productSections").addEventListener("click",e=>{
  const quick=e.target.closest("[data-quick]");if(quick){e.stopPropagation();openProduct(Number(quick.dataset.quick));return}
  const card=e.target.closest("[data-product]");if(card)openProduct(Number(card.dataset.product));
});
$("productSections").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-product]"))openProduct(Number(e.target.dataset.product))});
$("searchInput").addEventListener("input",()=>{activeCategory="Todos";renderCategories();renderProducts()});
$("modalMinus").onclick=()=>{modalQuantity=Math.max(1,modalQuantity-1);$("modalQty").textContent=modalQuantity};
$("modalPlus").onclick=()=>{modalQuantity++;$("modalQty").textContent=modalQuantity};
$("addToCart").onclick=()=>{addItem(selectedProduct.id,modalQuantity);hide("productOverlay")};
$("openCart").onclick=()=>{renderCart();show("cartOverlay")};
$("cartItems").addEventListener("click",e=>{
  const change=e.target.closest("[data-change]"),remove=e.target.closest("[data-remove]");
  if(change){const id=Number(change.dataset.change),next=(cart.get(id)||0)+Number(change.dataset.delta);if(next<=0)cart.delete(id);else cart.set(id,next);renderCart();updateFulfillment()}
  if(remove){cart.delete(Number(remove.dataset.remove));renderCart();updateFulfillment()}
});
$("goCheckout").onclick=()=>{if(!cart.size){toast("Adicione pelo menos um produto.");return}hide("cartOverlay");updateFulfillment();show("checkoutOverlay")};
$("checkoutForm").addEventListener("change",e=>{if(e.target.name==="fulfillment")updateFulfillment();if(e.target.name==="payment")$("changeField").classList.toggle("hidden",e.target.value!=="Dinheiro")});
$("checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();if(!cart.size){toast("Seu carrinho está vazio.");return}
  const data=new FormData(e.currentTarget),name=String(data.get("name")).trim(),fulfillment=data.get("fulfillment"),address=String(data.get("address")||"").trim(),payment=data.get("payment");
  if(fulfillment==="Entrega em endereço"&&subtotal()<100){toast("A entrega exige pedido mínimo de R$ 100,00.");return}
  if(fulfillment==="Entrega em endereço"&&!address){toast("Informe o endereço para entrega.");return}
  const lines=[...cart].map(([id,qty])=>{const p=products.find(x=>x.id===id);return `• ${p.name} — ${qty} x ${money(p.price)} = ${money(p.price*qty)}`});
  const message=[
    "🛒 *NOVO PEDIDO — MERCADO FÁCIL*",
    "",
    `*Cliente:* ${name}`,
    `*Recebimento:* ${fulfillment}`,
    ...(fulfillment==="Entrega em endereço"?[`*Endereço:* ${address}`]:[]),
    `*Pagamento:* ${payment}`,
    ...(payment==="Dinheiro"&&data.get("change")?[`*Troco para:* ${data.get("change")}`]:[]),
    "",
    "*PRODUTOS:*",...lines,"",
    `*TOTAL: ${money(subtotal())}*`,
    "",
    "_Pedido enviado pelo site demonstrativo. Aguardando confirmação da loja._"
  ].join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>hide(b.dataset.close)));
document.querySelectorAll(".overlay").forEach(o=>o.addEventListener("click",e=>{if(e.target===o)hide(o.id)}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".overlay:not(.hidden)").forEach(o=>hide(o.id))});
renderCategories();renderProducts();renderCart();updateFulfillment();
