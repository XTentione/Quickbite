let cart = [];
let isDiscountApplied = false; // Tracks if the promo code is used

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
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1; 
    } else {
        cart.push({ name, price, quantity: 1 }); 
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
        total += (item.price * item.quantity); 
        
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

    // Apply discount if the code is valid
    if (isDiscountApplied) {
        total = total * 0.8; // 20% off
    }

    cartTotal.innerText = `KSh ${Math.round(total).toLocaleString()}`;
}

// --- 4. INCREASE/DECREASE QUANTITY ---
function updateQuantity(index, change) {
    cart[index].quantity += change;
    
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

// --- 7. APPLY PROMO CODE ---
function applyPromo() {
    const input = document.getElementById('promoCodeInput').value.trim().toUpperCase();
    const msg = document.getElementById('discountMessage');

    if (input === "QUICK20") {
        isDiscountApplied = true;
        msg.style.display = 'block'; 
        updateCartUI(); 
    } else {
        alert("Invalid promo code. Try QUICK20!");
        isDiscountApplied = false;
        msg.style.display = 'none';
        updateCartUI();
    }
}

// --- 8. OPEN CHECKOUT MODAL ---
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Add some food first.");
        return;
    }

    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (isDiscountApplied) {
        total = total * 0.8;
    }
    
    document.getElementById('checkoutTotal').innerText = `KSh ${Math.round(total).toLocaleString()}`;

    document.getElementById('checkoutOverlay').classList.add('active');
    document.getElementById('checkoutModal').classList.add('active');
}

// --- 9. CLOSE CHECKOUT MODAL ---
function closeCheckout() {
    document.getElementById('checkoutOverlay').classList.remove('active');
    document.getElementById('checkoutModal').classList.remove('active');
}

// --- 10. SUBMIT ORDER VIA WHATSAPP ---
function submitOrder(event) {
    event.preventDefault(); 

    const name = document.getElementById('customerName').value;
    const phone = document.getElementById('customerPhone').value;
    const address = document.getElementById('customerAddress').value;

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

    // Apply discount to the WhatsApp message
    if (isDiscountApplied) {
        let discount = total * 0.2;
        total = total * 0.8;
        message += `%0A🎟️ *Promo Applied:* QUICK20 (-KSh ${Math.round(discount).toLocaleString()})%0A`;
    }

    message += `%0A*TOTAL TO PAY: KSh ${Math.round(total).toLocaleString()}*`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappURL, "_blank");
    
    // Reset everything after order
    cart = [];
    isDiscountApplied = false;
    document.getElementById('discountMessage').style.display = 'none';
    document.getElementById('promoCodeInput').value = '';
    updateCartUI();
    closeCheckout();
    toggleCart();
}

// --- 11. ACTIVE NAVIGATION SCROLL SPY ---
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// --- 12. CLAIM OFFER (Copy Promo Code) ---
function claimOffer() {
    const promoCode = "QUICK20";
    
    navigator.clipboard.writeText(promoCode).then(() => {
        const toast = document.getElementById('toast');
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }).catch(err => {
        alert("Failed to copy code. Please manually type QUICK20 at checkout.");
    });
}
// --- SCROLL REVEAL FOR REVIEWS ---
document.addEventListener("DOMContentLoaded", function() {
    const reviewCards = document.querySelectorAll('.review-card');

    // Set up the observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // When the card comes into view, add the 'show' class
                entry.target.classList.add('show');
                // Stop observing once it has animated
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.2 // Trigger when 20% of the card is visible
    });

    // Tell the observer to watch every review card
    reviewCards.forEach((card) => {
        observer.observe(card);
    });
});