const detailContainer = document.getElementById('product-detail-container');
const cartCount = document.getElementById('cart-count');
const userNameSpan = document.getElementById('user-name');
const loginLink = document.getElementById('login-link');
const logoutBtn = document.getElementById('logout-btn');

/**
 * Initialize page
 */
async function init() {
    setupAuthUI();
    updateCartCount();

    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (productId) {
        const product = await getProductById(productId);
        if (product) {
            renderDetails(product);
        } else {
            detailContainer.innerHTML = '<p>Product not found.</p>';
        }
    } else {
        window.location.href = 'index.html';
    }
}

function setupAuthUI() {
    const user = getCurrentUser();
    if (user) {
        userNameSpan.textContent = `Hello, ${user.username}`;
        loginLink.style.display = 'none';
        logoutBtn.style.display = 'block';
    }
    logoutBtn.addEventListener('click', () => logout());
}

function renderDetails(product) {
    detailContainer.innerHTML = `
        <div class="product-detail-image">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="product-detail-info">
            <span class="product-category">${product.category}</span>
            <h1 class="product-title-large">${product.title}</h1>
            <div class="product-rating">
                <span>⭐ ${product.rating.rate}</span>
                <span>(${product.rating.count} reviews)</span>
            </div>
            <p class="product-description">${product.description}</p>
            <span class="product-price-large">$${product.price}</span>
            <div class="flex gap-2" style="margin-top: 2rem;">
                <button class="btn btn-primary add-to-cart-btn" style="padding: 1rem 2rem;">Add to Cart</button>
            </div>
        </div>
    `;

    document.querySelector('.add-to-cart-btn').addEventListener('click', () => {
        if (!isLoggedIn()) {
            alert('Please log in to add items to your cart.');
            window.location.href = 'login.html';
            return;
        }
        addToCart(product);
        updateCartCount();
        alert('Added to cart!');
    });

}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('ecommerce_cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) cartCount.textContent = totalItems;
}

init();
