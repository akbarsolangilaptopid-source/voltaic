// var proItem = document.getElementById("products");

// fetch("https://fakestoreapi.com/products")
//     .then(res => res.json())
//     .then(data => {

//         data.forEach(product => {

//             // MAIN CARD
//             var productCard = document.createElement("div");
//             productCard.setAttribute("class", "product-card");

//             // IMAGE
//             var productImg = document.createElement("img");
//             productImg.setAttribute("src", product.image);
//             productImg.setAttribute("class", "product-img");

//             // TITLE
//             var productTitle = document.createElement("h3");
//             productTitle.setAttribute("class", "product-title");
//             productTitle.innerText = product.title;

//             // DESCRIPTION
//             var productDesc = document.createElement("p");
//             productDesc.setAttribute("class", "product-desc");
//             productDesc.innerText = product.description;

//             // PRICE
//             var productPrice = document.createElement("p");
//             productPrice.setAttribute("class", "product-price");
//             productPrice.innerText = "$" + product.price.toFixed(2);

//             // BUTTON
//             var productBtn = document.createElement("button");
//             productBtn.setAttribute("class", "product-btn");
//             productBtn.innerText = "Buy Now";

//             // APPEND
//             productCard.appendChild(productTitle);
//             productCard.appendChild(productImg);
//             productCard.appendChild(productDesc);
//             productCard.appendChild(productPrice);
//             productCard.appendChild(productBtn);

//             proItem.appendChild(productCard);

//         });

//     })
//     .catch(error => {
//         console.log("Error:", error);
//     });


var proItem = document.getElementById("products");
// 1. Ek global variable banaya taake pure code me data share ho sake
var allProducts = []; 

// 2. API se data fetch karne ka main logic
fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
        allProducts = data; // API se aaya hua poora data is array mein save kar liya
        renderProducts(allProducts); // Pehli baar saare products screen par dikhane ke liye
    })
    .catch(error => {
        console.log("Error:", error);
    });

// 3. Products ko HTML card banakar screen par render karne ka common function
function renderProducts(productsToDisplay) {
    // Purane cards ko clear karna taake naye filtered items hi nazar aayein
    proItem.innerHTML = "";

    productsToDisplay.forEach(product => {
        // MAIN CARD
        var productCard = document.createElement("div");
        productCard.setAttribute("class", "product-card");

        // IMAGE
        var productImg = document.createElement("img");
        productImg.setAttribute("src", product.image);
        productImg.setAttribute("class", "product-img");

        // TITLE
        var productTitle = document.createElement("h3");
        productTitle.setAttribute("class", "product-title");
        productTitle.innerText = product.title;

        // DESCRIPTION
        var productDesc = document.createElement("p");
        productDesc.setAttribute("class", "product-desc");
        productDesc.innerText = product.description;

        // PRICE
        var productPrice = document.createElement("p");
        productPrice.setAttribute("class", "product-price");
        productPrice.innerText = "$" + product.price.toFixed(2);

        // BUTTON
        var productBtn = document.createElement("button");
        productBtn.setAttribute("class", "product-btn");
        productBtn.innerText = "Buy Now";

        // APPEND
        productCard.appendChild(productTitle);
        productCard.appendChild(productImg);
        productCard.appendChild(productDesc);
        productCard.appendChild(productPrice);
        productCard.appendChild(productBtn);

        proItem.appendChild(productCard);
    });
}

// 4. ✨ MAIN FILTER FUNCTION (Isko aap buttons ke onclick par call karenge)
function filterProducts(categoryName) {
    if (categoryName === "All") {
        renderProducts(allProducts); // Agar 'All' hai toh poora data dikhao
    } else {
        // .filter() method ke zariye sirf matching category ke items nikale
        var filtered = allProducts.filter(function (product) {
            return product.category.toLowerCase() === categoryName.toLowerCase();
        });
        renderProducts(filtered); // Sirf filter huay products render karo
    }
}