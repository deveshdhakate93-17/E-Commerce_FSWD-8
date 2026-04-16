document.addEventListener('DOMContentLoaded', () => {
    // get category from URL if present
    const urlParams = new URLSearchParams(window.location.search);
    const initialCat = urlParams.get('cat') || 'All';
    
    renderShop(initialCat);

    const filterLabels = document.querySelectorAll('.filter-label');
    filterLabels.forEach(label => {
        if (label.dataset.cat === initialCat) {
            filterLabels.forEach(l => l.classList.remove('active'));
            label.classList.add('active');
        }

        label.addEventListener('click', () => {
            filterLabels.forEach(l => l.classList.remove('active'));
            label.classList.add('active');
            renderShop(label.dataset.cat);
        });
    });
});

function renderShop(category) {
    const shopGrid = document.getElementById('shopGrid');
    if (!shopGrid) return;
    
    shopGrid.innerHTML = '';
    
    const filtered = category === 'All' ? products : products.filter(p => p.category === category);
    
    if (filtered.length === 0) {
        shopGrid.innerHTML = '<p>No products found in this category.</p>';
        return;
    }

    filtered.forEach((prod, index) => {
        const card = document.createElement('div');
        card.className = 'product-card fade-in';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <div class="product-img" style="background-image: url('${prod.image}')"></div>
            <div class="product-info">
                <div class="product-cat">${prod.category}</div>
                <h3 class="product-name">${prod.name}</h3>
                <div class="product-price">₹${prod.price.toLocaleString('en-IN')}</div>
                <button class="btn-primary w-100" onclick="addToCart(${prod.id})">Add to Cart</button>
            </div>
        `;
        shopGrid.appendChild(card);
    });
}
