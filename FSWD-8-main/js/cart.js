let cart = JSON.parse(localStorage.getItem('luxe_cart')) || [];

function saveCart() {
    localStorage.setItem('luxe_cart', JSON.stringify(cart));
}

function updateCartCount() {
    const countSpan = document.getElementById('cartCount');
    if (countSpan) {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        countSpan.textContent = count;
        countSpan.classList.add('pop');
        setTimeout(() => countSpan.classList.remove('pop'), 300);
    }
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    updateCartCount();
    showToast(`${product.name} added to cart`);
}

function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

document.addEventListener('DOMContentLoaded', updateCartCount);
