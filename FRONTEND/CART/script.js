/* CART LOGIC - CENTRALIZED */
if (localStorage.getItem('isLoggedIn') !== 'true') {
    localStorage.removeItem('cart');
}
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalQty = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        cartCount.innerText = totalQty;
    }
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-container">
                <div class="empty-cart-icon"><i class="fa fa-bag-shopping"></i></div>
                <h3 class="empty-cart-title">Your Cart is Empty</h3>
                <p class="empty-cart-text">Discover our premium collection and start your fashion journey</p>
            </div>`;
        if (cartFooter) cartFooter.style.display = 'none';
        return;
    }

    if (cartFooter) cartFooter.style.display = 'block';
    
    let cartTotal = 0;
    cartItemsContainer.innerHTML = "";

    cart.forEach((item, index) => {
        const itemPrice = typeof item.price === 'string' 
            ? parseFloat(item.price.replace(/[^0-9.]/g, '')) 
            : item.price;
        const qty = item.quantity || 1;
        cartTotal += itemPrice * qty;

        const imageUrl = item.image || item.img || '';

        const itemCard = document.createElement('div');
        itemCard.className = "cart-item-card";
        itemCard.innerHTML = `
            <img src="${imageUrl}" class="cart-item-img" alt="${item.title || item.name}" onerror="this.src='../WOMEN/IMAGE/1.jpg'">
            <div class="cart-item-info">
                <h4>${item.title || item.name}</h4>
                <div class="price">₹${itemPrice.toLocaleString()}</div>
                <div class="qty-controls">
                    <div class="qty-btn" onclick="updateQty(${index}, -1)">-</div>
                    <span class="qty-num">${qty}</span>
                    <div class="qty-btn" onclick="updateQty(${index}, 1)">+</div>
                </div>
            </div>
            <div class="remove-item-btn" onclick="removeFromCart(${index})">
                <i class="fa-solid fa-xmark"></i>
            </div>
        `;
        cartItemsContainer.appendChild(itemCard);
    });

    const totalAmountEl = document.getElementById('totalAmount');
    if (totalAmountEl) {
        totalAmountEl.innerText = `₹${cartTotal.toLocaleString()}`;
    }
}

function updateQty(index, delta) {
    if (!cart[index].quantity) cart[index].quantity = 1;
    cart[index].quantity += delta;
    if (cart[index].quantity < 1) {
        removeFromCart(index);
    } else {
        saveCart();
        renderCart();
        updateCartCount();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
    updateCartCount();
}

// Global addToCart that can be used everywhere
window.addToCart = function(product) {
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        alert('Please login to add items to your cart.');
        const isProductPage = window.location.pathname.includes('/PRODUCT/');
        window.location.href = isProductPage ? '../../LOGIN/index.html' : '../LOGIN/index.html';
        return;
    }

    // Resolve image path to absolute URL to ensure it works across different directories
    if (product.image) {
        product.image = new URL(product.image, window.location.href).href;
    }

    const existingIndex = cart.findIndex(item => 
        (item.title || item.name) === (product.title || product.name) && 
        item.size === product.size && 
        item.color === product.color
    );

    if (existingIndex > -1) {
        cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + 1;
    } else {
        product.quantity = 1;
        cart.push(product);
    }
    saveCart();
    updateCartCount();
    renderCart();

    // Auto open cart
    const cartEl = document.getElementById('cartCanvas');
    if (cartEl && typeof bootstrap !== 'undefined') {
        const cartCanvas = bootstrap.Offcanvas.getInstance(cartEl) || new bootstrap.Offcanvas(cartEl);
        cartCanvas.show();
    }
};

// Listen for storage changes from other tabs/pages
window.addEventListener('storage', () => {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    renderCart();
    updateCartCount();
});

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // Ensure Bootstrap is available
    updateCartCount();
    renderCart();
});