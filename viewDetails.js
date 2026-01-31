document.addEventListener("DOMContentLoaded",()=>{
    let productDetails=document.getElementById("productDetails");
    let allproducts=JSON.parse(localStorage.getItem("allproducts"));
    let productId=localStorage.getItem("productId");


if(allproducts && productId){
    let selectedProduct=allproducts.find((v)=>{
        return v.id ==productId
    })
    
    if(selectedProduct){
        productDetails.innerHTML=`
            <main>
                <div id="main1">
                    <img src="${selectedProduct.thumbnail}"/>
                </div>
                <div id="main2">
                    <h1>${selectedProduct.title}</h1>
                    <p><b>Brand:</b>${selectedProduct.brand}</p>
                    <p><b>Category:</b>${selectedProduct.category}</p>
                    <p><b>Description:</b>${selectedProduct.description}</p>
                    <h5 id="price"><b>Price:</b>&#8377;${Math.round(selectedProduct.price*90)}</h5>
                    <button id="addToCart">Add to Cart</button>
                    <button id="backToHome">Back to Home</button>
                </div>
                <div id="review">
            <h1>Customer Reviews</h1>
            <hr>

            ${selectedProduct.reviews.map(review => `
              <div class="review-box">
                <div class="ratings">
                  ${"💛".repeat(review.rating)}
                  ${"❤️".repeat(5 - review.rating)}
                </div>

                <p class="comment">${review.comment}</p>

                <p class="name">
                  By <strong>${review.reviewerName}</strong>
                  on ${new Date(review.date).toLocaleDateString()}
                </p>
                <hr>
              </div>
            `).join("")}
          </div>
        </main>
      `;

      // ✅ Add to Cart
      document.getElementById("addToCart").addEventListener("click", () => {
        addToCart(selectedProduct);
      });

      // ✅ Back to Home
      document.getElementById("backToHome").addEventListener("click", () => {
        window.location.href = "./home.html";
      });

    } else {
      productDetails.innerHTML = `<p>Product Not Available</p>`;
    }
  } else {
    productDetails.innerHTML = `<p>Product not found</p>`;
  }
});

// ✅ Add to Cart function
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Product Added Successfully");
}