// ── main.js — Homepage logic + toast utility ──

// ── Toast Notification ──
let toastTimer;
function showToast(msg) {
    let toast = document.getElementById('globalToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'globalToast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    clearTimeout(toastTimer);
    toast.classList.remove('show');
    requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── Product Card Builder ──
function buildProductCard(product, small = false) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
    <div class="product-img">${product.emoji}</div>
    <div class="product-info">
      <div class="product-category">${product.category}</div>
      <div class="product-name">${product.name}</div>
      ${!small ? `<div class="product-desc">${product.desc}</div>` : ''}
      <div class="product-footer">
        <div class="product-price">$${product.price.toLocaleString()}</div>
        <button class="add-to-cart" onclick="Cart.addItem(${product.id}); event.stopPropagation();">
          + Add
        </button>
      </div>
    </div>
  `;
    return card;
}

// ── Render Featured Grid ──
document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('featuredGrid');
    if (!grid) return;
    const featured = PRODUCTS.slice(0, 4);
    featured.forEach(p => grid.appendChild(buildProductCard(p)));
});