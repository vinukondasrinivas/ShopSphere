let product=[];

function fetchData(){
    fetch("https://dummyjson.com/products").then((res)=>{
        return res.json();
    }).then((val)=>{
        console.log(val.products);
        product=val.products;
        localStorage.setItem("allproducts",JSON.stringify(product)) 
        displayProduct(product)       
    })
}

function displayProduct(prod){
    let output='';
    prod.map((val)=>{
        output +=`
            <main>
                <div id="image">
                    <img src="${val.thumbnail}"/>
                </div>
                <h3>${val.title}</h3>
                <div id="rating_price">
                    <h2 id="rating">Rating:${val.rating}⭐</h2>
                    <h2 id="price">&#8377;${Math.round(val.price*90)}</h2>
                </div>
                <div id="stock_details">
                    <h2 id="stock">stock:${val.stock}</h2>
                    <button onClick="details(${val.id})">Details</button>

                </div>
            </main>`
            
    })
    document.getElementById("productContainer").innerHTML=output;
}
fetchData()


document.getElementById("searchbar")
.addEventListener("input",function searchItem(event){
    let searchTerm=event.target.value.toLowerCase();
    let filteredProduct=product.filter((v)=>{
        return(
            v.title.toLowerCase().includes(searchTerm) || 
            v.category.toLowerCase().includes(searchTerm)
        );
    });
    displayProduct(filteredProduct);

});

function details(productId){
    console.log(productId);
    localStorage.setItem("productId",productId);
    window.location.href="./viewDetails.html"
    
}
