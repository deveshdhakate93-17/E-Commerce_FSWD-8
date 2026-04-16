function renderCartPage() {
    const list = document.getElementById('cartList');
    const emptyMsg = document.getElementById('emptyCartMsg');
    const subtotalEl = document.getElementById('cartSubtotal');
    const totalEl = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (!list) return;
    
    list.innerHTML = '';
    
    if (cart.length === 0) {
        emptyMsg.classList.remove('hidden');
        checkoutBtn.style.display = 'none';
        subtotalEl.textContent = '₹0';
        totalEl.textContent = '₹0';
        document.getElementById('payment-form').classList.add('hidden');
        return;
    }
    
    emptyMsg.classList.add('hidden');
    checkoutBtn.style.display = 'block';
    
    let total = 0;
    
    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        
        const div = document.createElement('div');
        div.className = 'cart-item fade-in';
        div.style.animationDelay = `${index * 0.1}s`;
        div.innerHTML = `
            <div class="cart-item-img" style="background-image: url('${item.image}')"></div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')} each</div>
            </div>
            <div class="cart-item-actions">
                <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                <div class="remove-btn" onclick="removeFromCart(${item.id})">Remove</div>
            </div>
        `;
        list.appendChild(div);
    });
    
    subtotalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
    totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            updateCartCount();
            renderCartPage();
        }
    }
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartCount();
    renderCartPage();
}

function showPayment() {
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('luxe_user'));
    if (!user) {
        showToast("Please sign in to proceed.");
        setTimeout(() => window.location.href = 'login.html', 1500);
        return;
    }
    
    document.getElementById('checkoutBtn').style.display = 'none';
    document.getElementById('payment-form').classList.remove('hidden');
}

function processPayment() {
    showToast("Processing Payment...");
    setTimeout(() => {
        cart = [];
        saveCart();
        updateCartCount();
        renderCartPage();
        document.getElementById('payment-form').classList.add('hidden');
        showToast("Payment Successful! Order placed.");
    }, 2000);
}

document.addEventListener('DOMContentLoaded', renderCartPage);
