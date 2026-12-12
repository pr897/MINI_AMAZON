// =====================================
// PRODUCT DATA
// =====================================

const products = [

    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
        description:
            "Premium wireless headphones with clear sound, comfortable ear cushions and long battery life."
    },

    {
        id: 2,
        name: "Smartphone",
        price: 15999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
        description:
            "Modern smartphone with a beautiful display, powerful processor and excellent camera."
    },

    {
        id: 3,
        name: "Smart Watch",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
        description:
            "Stylish smart watch with fitness tracking, notifications and multiple useful features."
    },

    {
        id: 4,
        name: "Laptop",
        price: 54999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
        description:
            "Powerful laptop suitable for programming, office work, entertainment and everyday use."
    },

    {
        id: 5,
        name: "Camera",
        price: 32999,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80",
        description:
            "High-quality digital camera for capturing beautiful photos and videos."
    },

    {
        id: 6,
        name: "Running Shoes",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
        description:
            "Comfortable running shoes designed for everyday walking, running and outdoor activities."
    },

    {
        id: 7,
        name: "Backpack",
        price: 1299,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
        description:
            "Durable backpack with spacious compartments for college, work and travel."
    },

    {
        id: 8,
        name: "Gaming Keyboard",
        price: 2999,
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=600&q=80",
        description:
            "Responsive gaming keyboard with comfortable keys and a stylish design."
    }

];


// =====================================
// GET CART FROM LOCAL STORAGE
// =====================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts(productList = products) {

    const productGrid =
        document.getElementById("productGrid");

    if (!productGrid) {
        return;
    }

    productGrid.innerHTML = "";

    if (productList.length === 0) {

        productGrid.innerHTML = `
            <p style="text-align:center;">
                No products found.
            </p>
        `;

        return;
    }


    productList.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>
                    ${product.description.substring(0, 70)}...
                </p>

                <div class="price">
                    ₹${product.price.toLocaleString("en-IN")}
                </div>

                <div class="product-buttons">

                    <button
                        class="details-btn"
                        onclick="showDetails(${product.id})"
                    >
                        View Details
                    </button>

                    <button
                        class="add-btn"
                        onclick="addToCart(${product.id})"
                    >
                        Add to Cart
                    </button>

                </div>

            </div>
        `;

        productGrid.appendChild(card);

    });

}


// =====================================
// PRODUCT DETAILS MODAL
// =====================================

function showDetails(productId) {

    const product =
        products.find(p => p.id === productId);

    if (!product) {
        return;
    }

    document.getElementById("modalImage").src =
        product.image;

    document.getElementById("modalTitle").textContent =
        product.name;

    document.getElementById("modalDescription").textContent =
        product.description;

    document.getElementById("modalPrice").textContent =
        `₹${product.price.toLocaleString("en-IN")}`;


    document.getElementById("modalCartButton").onclick =
        function () {

            addToCart(product.id);

            closeModal();

        };


    document.getElementById("productModal").style.display =
        "flex";
}


// =====================================
// CLOSE MODAL
// =====================================

function closeModal() {

    const modal =
        document.getElementById("productModal");

    if (modal) {

        modal.style.display = "none";

    }

}


// Close modal when clicking outside

window.onclick = function(event) {

    const modal =
        document.getElementById("productModal");

    if (event.target === modal) {

        closeModal();

    }

};


// =====================================
// ADD TO CART
// =====================================

function addToCart(productId) {

    const existingProduct =
        cart.find(item => item.id === productId);


    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({

            id: productId,

            quantity: 1

        });

    }


    saveCart();

    updateCartCount();


    alert("Product added to cart!");
}


// =====================================
// SAVE CART
// =====================================

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


// =====================================
// CART COUNT
// =====================================

function updateCartCount() {

    const cartCount =
        document.getElementById("cartCount");

    if (!cartCount) {
        return;
    }


    const totalQuantity =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    cartCount.textContent =
        totalQuantity;

}


// =====================================
// SEARCH PRODUCTS
// =====================================

function searchProducts() {

    const searchInput =
        document.getElementById("searchInput");

    if (!searchInput) {
        return;
    }


    const searchTerm =
        searchInput.value.toLowerCase();


    const filteredProducts =
        products.filter(product =>
            product.name
                .toLowerCase()
                .includes(searchTerm)
        );


    displayProducts(filteredProducts);

}


// =====================================
// SCROLL TO PRODUCTS
// =====================================

function scrollToProducts() {

    document
        .getElementById("productsSection")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// =====================================
// DISPLAY CART
// =====================================

function displayCart() {

    const cartItems =
        document.getElementById("cartItems");

    if (!cartItems) {
        return;
    }


    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <h2>Your cart is empty 🛒</h2>

                <p>
                    Add some products to your cart.
                </p>

                <a href="index.html">
                    Continue Shopping
                </a>

            </div>

        `;


        document.getElementById("totalItems").textContent =
            "0";

        document.getElementById("totalPrice").textContent =
            "0";

        return;
    }


    cart.forEach(cartProduct => {

        const product =
            products.find(
                p => p.id === cartProduct.id
            );


        if (!product) {
            return;
        }


        const item =
            document.createElement("div");

        item.className = "cart-item";


        item.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="cart-item-info">

                <h3>
                    ${product.name}
                </h3>

                <p>
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

            </div>


            <div class="quantity">

                <button
                    onclick="decreaseQuantity(${product.id})"
                >
                    -
                </button>

                <span>
                    ${cartProduct.quantity}
                </span>

                <button
                    onclick="increaseQuantity(${product.id})"
                >
                    +
                </button>

            </div>


            <button
                class="remove-btn"
                onclick="removeFromCart(${product.id})"
            >
                Remove
            </button>

        `;


        cartItems.appendChild(item);

    });


    updateCartSummary();

}


// =====================================
// INCREASE QUANTITY
// =====================================

function increaseQuantity(productId) {

    const item =
        cart.find(
            item => item.id === productId
        );


    if (item) {

        item.quantity++;

    }


    saveCart();

    displayCart();

    updateCartCount();

}


// =====================================
// DECREASE QUANTITY
// =====================================

function decreaseQuantity(productId) {

    const item =
        cart.find(
            item => item.id === productId
        );


    if (!item) {
        return;
    }


    if (item.quantity > 1) {

        item.quantity--;

    } else {

        cart =
            cart.filter(
                item => item.id !== productId
            );

    }


    saveCart();

    displayCart();

    updateCartCount();

}


// =====================================
// REMOVE PRODUCT
// =====================================

function removeFromCart(productId) {

    cart =
        cart.filter(
            item => item.id !== productId
        );


    saveCart();

    displayCart();

    updateCartCount();

}


// =====================================
// CART SUMMARY
// =====================================

function updateCartSummary() {

    const totalItems =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    let totalPrice = 0;


    cart.forEach(cartItem => {

        const product =
            products.find(
                p => p.id === cartItem.id
            );


        if (product) {

            totalPrice +=
                product.price *
                cartItem.quantity;

        }

    });


    document.getElementById("totalItems").textContent =
        totalItems;


    document.getElementById("totalPrice").textContent =
        totalPrice.toLocaleString("en-IN");

}


// =====================================
// CLEAR CART
// =====================================

function clearCart() {

    if (cart.length === 0) {
        return;
    }


    const confirmClear =
        confirm(
            "Are you sure you want to clear your cart?"
        );


    if (confirmClear) {

        cart = [];

        saveCart();

        displayCart();

        updateCartCount();

    }

}


// =====================================
// CHECKOUT
// =====================================

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }


    alert(
        "Thank you for shopping with ShopEasy! 🎉"
    );

}


// =====================================
// PAGE LOAD
// =====================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        displayProducts();

        displayCart();

        updateCartCount();

    }
);