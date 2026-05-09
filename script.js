const products = [
    { id: 1, name: "Smart Phone", price: 37000, stock: 5, image: "images/phone.jpeg" },
    { id: 2, name: "Laptop Pro", price: 75000, stock: 2, image: "images/laptop.jpeg" },
    { id: 3, name: "Wireless Buds", price: 5000, stock: 10, image: "images/buds.jpeg" },
    { id: 4, name: "Gaming Console", price: 75000, stock: 4, image: "images/gaming.jpeg" },
    { id: 5, name: "Smart Watch", price: 7500, stock: 7, image: "images/watch.jpeg" },
    { id: 6, name: "Bluetooth Speaker", price: 8500, stock: 12, image: "images/speaker.jpeg" },
    { id: 7, name: "4K Monitor", price: 28000, stock: 3, image: "images/monitor.jpeg" }
];

let cart = [];

function renderProducts() {
    const list = document.getElementById('product-list');
    list.innerHTML = products.map(p => `
        <div class="product-card">
            <!-- the line pulls the 'image' path from the array above -->
            <img src="${p.image}" alt="${p.name}" class="product-thumb">
            
            <h3>${p.name}</h3>
            <p class="price">Ksh ${p.price.toLocaleString()}</p>
            <p>Stock: <span id="s-${p.id}">${p.stock}</span></p>
            <button onclick="addToCart(${p.id})" id="b-${p.id}" class="primary-btn">
                Add to Cart
            </button>
        </div>
    `).join('');
}

function addToCart(id) {
    const p = products.find(prod => prod.id === id);
    if (p.stock > 0) {
        p.stock--;
        document.getElementById(`s-${id}`).innerText = p.stock;
        if (p.stock === 0) document.getElementById(`b-${id}`).disabled = true;

        const inCart = cart.find(item => item.id === id);
        if (inCart) { inCart.quantity++; } 
        else { cart.push({ ...p, quantity: 1 }); }

        updateCartPreview();
    }
}

function updateCartPreview() {
    const cartPreview = document.getElementById('cart-items-preview');
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    
    // Update the nav count
    document.getElementById('cart-count').innerText = count;
    
    // Enable/Disable checkout button
    document.getElementById('checkout-btn').disabled = count === 0;

    // Render the list of selected items
    if (cart.length === 0) {
        cartPreview.innerHTML = '<p style="color: #94a3b8;">No items selected</p>';
    } else {
        cartPreview.innerHTML = cart.map(item => `
            <div class="cart-preview-item">
                <span>${item.name} (x${item.quantity})</span>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `).join('');
    }
    
    // Saving to local storage for the checkout page
    localStorage.setItem('cart', JSON.stringify(cart));
}

function removeFromCart(id) {
    const itemIndex = cart.findIndex(item => item.id === id);
    
    if (itemIndex > -1) {
        const item = cart[itemIndex];
        
        // 1. Find the product in the main list to restore stock
        const product = products.find(p => p.id === id);
        product.stock += item.quantity;
        
        // 2. Update the stock display and re-enable the button
        document.getElementById(`s-${id}`).innerText = product.stock;
        document.getElementById(`b-${id}`).disabled = false;

        // 3. Remove the item entirely from the cart array
        cart.splice(itemIndex, 1);

        // 4. Refresh the UI
        updateCartPreview();
    }
}

function goToCheckout() {
    window.location.href = "checkout.html";
}

renderProducts();