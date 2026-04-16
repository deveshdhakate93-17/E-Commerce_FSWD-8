// ── cart.js — Shopping cart management ──

const Cart = (() => {
    const CART_KEY = 'luxe_cart';

    function getCart() {
        return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    }

    function saveCart(cart) {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        updateCartBadge();
    }

    function addItem(productId) {
        const product = PRODUCTS.find(p => p.id === productId);
        if (!product) return;
        const cart = getCart();
        const existing = cart.find(i => i.id === productId);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...product, qty: 1 });
        }
        saveCart(cart);
        showToast(`${product.name} added to cart.`);
    }

    function removeItem(productId) {
        const cart = getCart().filter(i => i.id !== productId);
        saveCart(cart);
    }

    function updateQty(productId, delta) {
        const cart = getCart();
        const item = cart.find(i => i.id === productId);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) {
            saveCart(cart.filter(i => i.id !== productId));
        } else {
            saveCart(cart);
        }
    }

    function clearCart() {
        localStorage.removeItem(CART_KEY);
        updateCartBadge();
    }

    function getTotal() {
        return getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
    }

    function getCount() {
        return getCart().reduce((sum, i) => sum + i.qty, 0);
    }

    return { getCart, addItem, removeItem, updateQty, clearCart, getTotal, getCount };
})();

function updateCartBadge() {
    const badges = document.querySelectorAll('#cartCount');
    badges.forEach(b => b.textContent = Cart.getCount());
}

document.addEventListener('DOMContentLoaded', updateCartBadge);