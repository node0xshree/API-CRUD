
const loadBtn = document.getElementById("loadBtn");
const productContainer = document.getElementById("productContainer");
const message = document.getElementById("message");
const search = document.getElementById("search");

let allProducts = [];

// Load products when button is clicked
loadBtn.addEventListener("click", async function () {

    message.innerText = "Loading products...";

    try {
        const response = await fetch(
            "https://fakestoreapi.com/products"
        );

        const data = await response.json();

        allProducts = data;

        displayProducts(allProducts);

        message.innerText = "";

    } catch (error) {
        message.innerText = "Something went wrong!";
    }
});


// Display products
function displayProducts(products) {

    productContainer.innerHTML = "";

    if (products.length === 0) {
        message.innerText = "No products found!";
        return;
    }

    message.innerText = "";

    products.forEach(function (product) {

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}">

            <h3>${product.title}</h3>

            <p>Price: $${product.price}</p>

            <p>Category: ${product.category}</p>

            <p>Rating: ${product.rating.rate} ⭐</p>
        `;

        productContainer.appendChild(card);
    });
}


// Search products
search.addEventListener("input", function () {

    const searchValue = search.value.toLowerCase();

    const filteredProducts = allProducts.filter(function (product) {

        return product.title.toLowerCase().includes(searchValue);

    });

    displayProducts(filteredProducts);
});
