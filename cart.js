document.addEventListener("DOMContentLoaded",()=>{
    displayCart()
})

function displayCart(){
    let cart=JSON.parse(localStorage.getItem("cart"))||[];
    let cartContent=document.getElementById("cartContent");
    let totalPrice=document.getElementById("totalPrice");


cartContent.innerHTML="";
let totalBill=0;
if(cart.length===0){
    cartContent.innerHTML=`<p id="prod-empty">Your cart is empty.start shopping!!!</p>`
}
cart.map((product,i)=>{
    totalBill += Math.floor((product.price)*90)
    console.log(product,i);
    let newProd=document.createElement("div")
    newProd.setAttribute("class","prod-info")
    newProd.innerHTML=`
    <div id="prod-image">
        <img src="${product.thumbnail}"/>
    </div>
    <div id="prod-details">
        <h2>${product.title}</h2>
        <p><b>Availabilty:</b>${product.availabilityStatus}</p>
        <p><b>Stock:</b>${product.stock}</p>
        <p><b>Policy:</b>${product.returnPolicy}</p>
        <p><b>Shipping Information:</b>${product.shippingInformation}</p>
        <p><b>Warranty Information:</b>${product.warrantyInformation}</p>
        <p><b>Price:</b></i>&#8377;${Math.round(product.price*90)}</p>
    </div>
    <div id="prod-delete"><button onclick="RemoveFromCart(${i})"><i class="fa-solid fa-trash-can"></i>Delete</button></div>
    `;

    totalPrice.innerHTML=`<div id="totalPrice"><strong>Total Price:</strong>&#8377;${totalBill}.00
        </div>`
    cartContent.append(newProd)
})
}

function RemoveFromCart(index){
    let cart=JSON.parse(localStorage.getItem("cart"));
    cart.splice(index,1)
    localStorage.setItem("cart",JSON.stringify(cart))
    // displayCart()
    location.reload()
}