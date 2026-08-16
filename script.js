let cart=[];
function add(name,price){let x=cart.find(i=>i.name===name);x?x.qty++:cart.push({name,price,qty:1});render();alert(name+" added to cart.");}
function remove(i){cart.splice(i,1);render();}
function render(){document.getElementById("cartCount").textContent=cart.reduce((a,x)=>a+x.qty,0);document.getElementById("items").innerHTML=cart.length?cart.map((x,i)=>`<div class="cart-item"><span>${x.name}<br><small>Rs. ${x.price.toLocaleString()} × ${x.qty}</small></span><button onclick="remove(${i})">Remove</button></div>`).join(""):"<p>Your cart is empty.</p>";document.getElementById("total").textContent="Rs. "+cart.reduce((a,x)=>a+x.price*x.qty,0).toLocaleString();}
function openCart(){render();document.getElementById("modal").style.display="block"}
function closeCart(){document.getElementById("modal").style.display="none"}
function orderWhatsApp(name,price){let msg=encodeURIComponent(`Hello, I want to order: ${name} - Rs. ${price.toLocaleString()}`);window.open("https://wa.me/923001234567?text="+msg,"_blank")}
function submitOrder(e){e.preventDefault();let n=document.getElementById("name").value,p=document.getElementById("phone").value,a=document.getElementById("address").value;let items=cart.map(x=>`${x.name} x${x.qty}`).join(", ")||"Please confirm product";let msg=encodeURIComponent(`New order request\nName: ${n}\nPhone: ${p}\nAddress: ${a}\nProducts: ${items}`);window.open("https://wa.me/923001234567?text="+msg,"_blank");}
render();