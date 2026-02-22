const cartItemsContainer = document.getElementById('cart-items');
const subtotalEl = document.getElementById('subtotal');
const totalEl = document.getElementById('total');
const clearCartBtn = document.getElementById('clear-cart-btn');
const checkoutBtn = document.getElementById('checkout-btn');
const cartCount = document.getElementById('cart-count');
const userNameSpan = document.getElementById('user-name');

/**
 * Initialize Cart UI
 */
function init() {
    setupAuthUI();
    renderCart();

    clearCartBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear your cart?')) {
            clearCart();
            renderCart();
        }
    });

    checkoutBtn.addEventListener('click', () => {
        if (!isLoggedIn()) {
            alert('Please log in to proceed to checkout.');
            window.location.href = 'login.html';
            return;
        }

        const cart = getCart();
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        // Proceed to shipping page
        window.location.href = 'shipping.html';
    });


    // Listen for updates from other tabs/scripts
    window.addEventListener('cartUpdated', renderCart);
}

function setupAuthUI() {
    const user = getCurrentUser();
    if (user) userNameSpan.textContent = `Hello, ${user.username}`;
    document.getElementById('logout-btn').addEventListener('click', () => logout());
}

function renderCart() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalCount;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        subtotalEl.textContent = '$0.00';
        totalEl.textContent = '$0.00';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <p>$${item.price}</p>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQty(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id}, ${item.quantity + 1})">+</button>
                    <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
                </div>
            </div>
            <div class="cart-item-total">
                $${(item.price * item.quantity).toFixed(2)}
            </div>
        </div>
    `).join('');

    const total = getCartTotal();
    subtotalEl.textContent = `$${total.toFixed(2)}`;
    totalEl.textContent = `$${total.toFixed(2)}`;

    // Note: onclick functions need to be global for simple HTML integration or we use event delegation
    // For simplicity with modules, we'll use event delegation or attach to window
    window.updateQty = (id, qty) => {
        updateQuantity(id, qty);
        renderCart();
    };
    window.removeItem = (id) => {
        removeFromCart(id);
        renderCart();
    };
}

init();
