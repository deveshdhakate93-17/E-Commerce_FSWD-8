document.addEventListener('DOMContentLoaded', () => {
    // Scroll effect for navbar
    const nav = document.getElementById('navbar');
    if (nav) {
        window.addEventListener('scroll', () => {
            if(window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    }

    // Render featured products on home page
    const featuredGrid = document.getElementById('featuredGrid');
    if (featuredGrid && typeof products !== 'undefined') {
        products.slice(0, 4).forEach(prod => {
            const card = document.createElement('div');
            card.className = 'product-card fade-in';
            card.innerHTML = `
                <div class="product-img" style="background-image: url('${prod.image}')"></div>
                <div class="product-info">
                    <div class="product-cat">${prod.category}</div>
                    <h3 class="product-name">${prod.name}</h3>
                    <div class="product-price">₹${prod.price.toLocaleString('en-IN')}</div>
                    <button class="btn-primary w-100" onclick="addToCart(${prod.id})">Add to Cart</button>
                </div>
            `;
            featuredGrid.appendChild(card);
        });
        
        // Add image to hero card
        const heroCardImg = document.querySelector('.hero-card-img');
        if (heroCardImg) {
            heroCardImg.style.backgroundImage = `url('https://images.unsplash.com/photo-1549439602-43ebca2327af?auto=format&fit=crop&w=800&q=80')`;
        }
    }
});
