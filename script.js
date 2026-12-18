console.log("JavaScript is connected!");
// Get cart data from localStorage
let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

// Save cart data
function saveCart() {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
}

// Update cart display
function updateCart() {

    const cartCount = document.getElementById("cart-count");
    const cartItemsContainer = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    // Update cart count
    if (cartCount) {
        cartCount.textContent = cartItems.reduce(
            (total, item) => total + item.quantity, 0
        );
    }

    // Calculate total
    let totalAmount = 0;

    cartItems.forEach(item => {
        totalAmount += item.price * item.quantity;
    });

    // Display cart products
    if (cartItemsContainer) {

        if (cartItems.length === 0) {
            cartItemsContainer.innerHTML = "<p>Your cart is empty!</p>";
        } else {

            cartItemsContainer.innerHTML = cartItems.map((item, index) => `
                <div class="cart-item">

                    <img src="${item.image}" alt="${item.name}">

                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>₹${item.price}</p>

                        <button data-action="decrease" data-index="${index}">−</button>

                        <span>${item.quantity}</span>

                        <button data-action="increase" data-index="${index}">+</button>

                        <button data-action="remove" data-index="${index}">
                            Remove
                        </button>
                    </div>

                </div>
            `).join("");
        }
    }

    // Update total
    if (cartTotal) {
        cartTotal.textContent = "Total: ₹" + totalAmount;
    }

    saveCart();
}

// Add to Cart buttons
const addToCartButtons = document.querySelectorAll(".product-card button");

addToCartButtons.forEach(button => {

    button.addEventListener("click", function() {

        const product = button.closest(".product-card");

        const name = product.querySelector("h3").textContent;

        const price = Number(
            product.querySelector("p").textContent.replace(/[₹,]/g, "")
        );

        const image = product.querySelector("img").src;

        const existingItem = cartItems.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cartItems.push({
                name: name,
                price: price,
                image: image,
                quantity: 1
            });
        }

        updateCart();

        showToast("Product added to cart!");
    });
});

// Cart quantity and remove buttons
const cartItemsContainer = document.getElementById("cart-items");

if (cartItemsContainer) {

    cartItemsContainer.addEventListener("click", function(event) {

        const button = event.target.closest("button");

        if (!button) return;

        const index = Number(button.dataset.index);
        const action = button.dataset.action;

        if (action === "increase") {
            cartItems[index].quantity++;
        }

        if (action === "decrease") {
            cartItems[index].quantity--;

            if (cartItems[index].quantity <= 0) {
                cartItems.splice(index, 1);
            }
        }

        if (action === "remove") {
            cartItems.splice(index, 1);
        }

        updateCart();
    });
}

// Checkout button
const checkoutButton = document.getElementById("checkout-button");

if (checkoutButton) {

    checkoutButton.addEventListener("click", function() {

        if (cartItems.length === 0) {
            alert("Your cart is empty!");
        } else {
            window.location.href="checkout.html";
        }

    });
}

// Login form demo
const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();
        alert("Login successful!");
        loginForm.reset();
    });
}

// Signup form demo
const signupForm = document.getElementById("signup-form");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const passwords = signupForm.querySelectorAll('input[type="password"]');

        if (passwords[0].value !== passwords[1].value) {
            alert("Passwords do not match!");
            return;
        }

        alert("Signup successful!");
        signupForm.reset();
    });
}

// Contact form demo
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        alert("Your message has been submitted!");
        contactForm.reset();
    });
}

// Display saved cart data when page loads
updateCart();

// Display products on Checkout page
const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");

if (checkoutItems && checkoutTotal) {

    if (cartItems.length === 0) {
        checkoutItems.innerHTML = "<p>Your cart is empty!</p>";
    } else {

        checkoutItems.innerHTML = cartItems.map(item => `
            <div class="checkout-item">
                <p>${item.name} x ${item.quantity}</p>
                <p>₹${item.price * item.quantity}</p>
            </div>
        `).join("");

    }

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    checkoutTotal.textContent = "Total: ₹" + total;
}

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const order = {
            name: document.getElementById("customer-name").value,
            email: document.getElementById("customer-email").value,
            phone: document.getElementById("customer-phone").value,
            address: document.getElementById("customer-address").value,
            payment: document.getElementById("payment-method").value,
            items: cartItems,
            total: cartItems.reduce(
                (sum, item) => sum + item.price * item.quantity, 0
            ),
            orderDate: new Date().toLocaleString(),
            orderId:"SE"+Date.now()
        };

        let orders = JSON.parse(localStorage.getItem("orders")) || [];
        orders.push(order);

        localStorage.setItem("orders", JSON.stringify(orders));

        localStorage.removeItem("cartItems");

        window.location.href = "order-confirmation.html";
    });
}

// Display Order Confirmation Details
const orderDetails = document.getElementById("order-details");

if (orderDetails) {

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const latestOrder = orders[orders.length - 1];

    if (latestOrder) {

        orderDetails.innerHTML = `
            <p><strong>Order ID:</strong> ${latestOrder.orderId}</p>
            <p><strong>Name:</strong> ${latestOrder.name}</p>
            <p><strong>Email:</strong> ${latestOrder.email}</p>
            <p><strong>Phone:</strong> ${latestOrder.phone}</p>
            <p><strong>Address:</strong> ${latestOrder.address}</p>
            <p><strong>Payment:</strong> ${latestOrder.payment}</p>
            <h3>Total Amount: ₹${latestOrder.total}</h3>

            <h3>Products Ordered:</h3>
            ${latestOrder.items.map(item => `
                <p>${item.name} × ${item.quantity} - ₹${item.price * item.quantity}</p>
            `).join("")}
        `;

    } else {
        orderDetails.innerHTML = "<p>No order details found.</p>";
    }
}
// Professional Toast Notification
function showToast(message) {

    const toast = document.createElement("div");

    toast.className = "toast-message";

    toast.innerHTML = `
        <div class="toast-icon">✓</div>
        <div>
            <strong>Added to Cart!</strong>
            <p>${message}</p>
        </div>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("hide");

        setTimeout(() => {
            toast.remove();
        }, 400);

    }, 2500);
}

// Display My Orders
const ordersContainer = document.getElementById("orders-container");

if (ordersContainer) {

    let orders=[];
    try{
         orders=JSON.parse(localStorage.getItem("orders"))||[];
    }catch(error){
        orders=[];
    }
    orders.forEach((order,index)=>{
        if(!order.orderId){
            order.orderId="SE"+Date.now()+index;
        }
    });
    localStorage.setItem("orders",JSON.stringify(orders));
    if (orders.length === 0) {

        ordersContainer.innerHTML = `
            <div class="empty-orders">
                <h2>No Orders Yet!</h2>
                <p>You haven't placed any orders.</p>
                <a href="shop.html">Start Shopping</a>
            </div>
        `;

    } else {

        ordersContainer.innerHTML = orders.slice().reverse().map(order => `
            <div class="order-card">

                <div class="order-header">
                    <h3>Order ID: ${order.orderId || "Not Available"}</h3>
                    <span class="order-status">Order Placed</span>
                </div>

                <p><strong>Order Date:</strong> ${order.orderDate}</p>
                <p><strong>Customer:</strong> ${order.name}</p>
                <p><strong>Email:</strong> ${order.email}</p>
                <p><strong>Phone:</strong> ${order.phone}</p>
                <p><strong>Address:</strong> ${order.address}</p>

                <h4>Products Ordered:</h4>

                ${order.items.map(item => `
                    <div class="order-product">
                        <span>${item.name} × ${item.quantity}</span>
                        <span>₹${item.price * item.quantity}</span>
                    </div>
                `).join("")}

                <div class="order-footer">
                    <p><strong>Payment:</strong> ${order.payment}</p>
                    <h3>Total: ₹${order.total}</h3>
                </div>

            </div>
        `).join("");

    }
}