let cart = [];

// --- 1. MENU FILTERING ---
function filterMenu(category) {
    const foodCards = document.querySelectorAll('.food-card');
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    foodCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.5s ease forwards';
        } else {
            card.style.display = 'none';
        }
    });
}

// --- 2. ADD TO CART (WITH QUANTITY LOGIC) ---
function addToCart(name, price) {
    // Check if item is already in cart
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1; // Increase quantity
    } else {
        cart.push({ name, price, quantity: 1 }); // Add new item
    }
    
    updateCartUI();
    document.getElementById('cartSidebar').classList.add('active');
    document.getElementById('cartOverlay').classList.add('active');
}

// --- 3. UPDATE CART UI ---
function updateCartUI() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.getElementById('cart-count');

    // Count total items (not just unique items)
    let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) cartCount.innerText = totalItems;
    
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty. Add some food!</p>';
        cartTotal.innerText = 'KSh 0';
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += (item.price * item.quantity); // Calculate price with quantity
        
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('cart-item');
        itemDiv.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span>KSh ${item.price.toLocaleString()}</span>
            </div>
            
            <div class="qty-controls">
                <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                <span class="qty-number">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
            </div>
        `;
        cartItemsContainer.appendChild(itemDiv);
    });

    cartTotal.innerText = `KSh ${total.toLocaleString()}`;
}

// --- 4. INCREASE/DECREASE QUANTITY ---
function updateQuantity(index, change) {
    cart[index].quantity += change;
    
    // If quantity drops to 0, remove the item
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        updateCartUI();
    }
}

// --- 5. REMOVE ITEM ---
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// --- 6. TOGGLE CART ---
function toggleCart(event) {
    if(event) event.preventDefault();
    document.getElementById('cartSidebar').classList.toggle('active');
    document.getElementById('cartOverlay').classList.toggle('active');
}

// --- 7. OPEN CHECKOUT MODAL ---
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Add some food first.");
        return;
    }

    // Calculate total to show in the modal
    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Update the modal total
    document.getElementById('checkoutTotal').innerText = `KSh ${total.toLocaleString()}`;

    // Show the modal
    document.getElementById('checkoutOverlay').classList.add('active');
    document.getElementById('checkoutModal').classList.add('active');
}

// --- 8. CLOSE CHECKOUT MODAL ---
function closeCheckout() {
    document.getElementById('checkoutOverlay').classList.remove('active');
    document.getElementById('checkoutModal').classList.remove('active');
}

// --- 9. SUBMIT ORDER VIA WHATSAPP ---
function submitOrder(event) {
    event.preventDefault(); // Stop form from reloading page

    // Get user details
    const name = document.getElementById('customerName').value;
    const phone = document.getElementById('customerPhone').value;
    const address = document.getElementById('customerAddress').value;

    // REPLACE WITH YOUR WHATSAPP NUMBER
    const phoneNumber = "254791188746"; 

    let message = `*NEW ORDER FROM QUICKBITE*%0A%0A`;
    message += `👤 *Name:* ${name}%0A`;
    message += `📞 *Phone:* ${phone}%0A`;
    message += `📍 *Address:* ${address}%0A%0A`;
    message += `🛒 *ORDER ITEMS:*%0A`;

    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        message += `▪️ ${item.quantity}x ${item.name} - KSh ${itemTotal.toLocaleString()}%0A`;
    });

    message += `%0A*TOTAL TO PAY: KSh ${total.toLocaleString()}*`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappURL, "_blank");
    
    // Clear cart, close modal, close sidebar
    cart = [];
    updateCartUI();
    closeCheckout();
    toggleCart();
}
// --- 7. OPEN CHECKOUT MODAL ---
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Add some food first.");
        return;
    }

    // Calculate total to show in the modal
    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Update the modal total
    document.getElementById('checkoutTotal').innerText = `KSh ${total.toLocaleString()}`;

    // Show the modal
    document.getElementById('checkoutOverlay').classList.add('active');
    document.getElementById('checkoutModal').classList.add('active');
}

// --- 8. CLOSE CHECKOUT MODAL ---
function closeCheckout() {
    document.getElementById('checkoutOverlay').classList.remove('active');
    document.getElementById('checkoutModal').classList.remove('active');
}

// --- 9. SUBMIT ORDER VIA WHATSAPP ---
function submitOrder(event) {
    event.preventDefault(); // Stop form from reloading the page

    // Get user details
    const name = document.getElementById('customerName').value;
    const phone = document.getElementById('customerPhone').value;
    const address = document.getElementById('customerAddress').value;

    // REPLACE WITH YOUR WHATSAPP NUMBER (No + sign)
    const phoneNumber = "254791188746"; 

    let message = `*NEW ORDER FROM QUICKBITE*%0A%0A`;
    message += `👤 *Name:* ${name}%0A`;
    message += `📞 *Phone:* ${phone}%0A`;
    message += `📍 *Address:* ${address}%0A%0A`;
    message += `🛒 *ORDER ITEMS:*%0A`;

    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        message += `▪️ ${item.quantity}x ${item.name} - KSh ${itemTotal.toLocaleString()}%0A`;
    });

    message += `%0A*TOTAL TO PAY: KSh ${total.toLocaleString()}*`;

    // Open WhatsApp
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappURL, "_blank");
    
    // Clear cart, close modal, close sidebar
    cart = [];
    updateCartUI();
    closeCheckout();
    toggleCart();
}
// --- ACTIVE NAVIGATION SCROLL SPY ---
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    
    // Loop through sections to see which one is currently on screen
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        // If we scroll past the top of the section (minus a little offset for the navbar)
        if (window.scrollY >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });

    // Update the nav links
    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});