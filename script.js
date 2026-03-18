// Cart State
let cart = [];
const cartCountEl = document.getElementById('cart-count');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const cartOverlay = document.getElementById('cart-overlay');
const cartSidebar = document.getElementById('cart-sidebar');
const cartToggle = document.getElementById('cart-toggle');
const closeCartBtn = document.getElementById('close-cart');

// Mobile Menu
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

// Format Currency
const formatCurrency = (amount) => {
    return '₹' + amount.toLocaleString('en-IN');
};

// Update Cart UI
const updateCartUI = () => {
    cartCountEl.textContent = cart.length;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        cartTotalEl.textContent = formatCurrency(0);
        return;
    }

    let total = 0;
    cartItemsEl.innerHTML = '';

    cart.forEach((item, index) => {
        total += item.price;
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${formatCurrency(item.price)}</div>
                <div class="cart-item-remove" data-index="${index}">Remove</div>
            </div>
        `;
        cartItemsEl.appendChild(itemEl);
    });

    cartTotalEl.textContent = formatCurrency(total);

    // Add event listeners to remove buttons
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            cart.splice(index, 1);
            updateCartUI();
        });
    });
};

// Add to Cart
const addToCart = (product) => {
    cart.push(product);
    updateCartUI();
    // Open cart to show confirmation
    cartOverlay.classList.add('active');
    cartSidebar.classList.add('active');
};

// Event Listeners for Add Buttons
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card') || e.target.closest('.care-card');
        const product = {
            id: card.dataset.id,
            name: card.dataset.name,
            price: parseInt(card.dataset.price)
        };
        addToCart(product);
    });
});

// Cart Toggle
cartToggle.addEventListener('click', () => {
    cartOverlay.classList.add('active');
    cartSidebar.classList.add('active');
});

closeCartBtn.addEventListener('click', () => {
    cartOverlay.classList.remove('active');
    cartSidebar.classList.remove('active');
});

cartOverlay.addEventListener('click', () => {
    cartOverlay.classList.remove('active');
    cartSidebar.classList.remove('active');
});

// Dropdowns (Who Is This Size For?)
document.querySelectorAll('.dropdown-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const content = btn.nextElementSibling;
        content.classList.toggle('show');
        const icon = btn.querySelector('span');
        icon.textContent = content.classList.contains('show') ? '-' : '+';
    });
});

// Accordions (Education Section)
document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        // Toggle current item
        item.classList.toggle('active');

        // Optional: Close others if we want "only one open at a time" behavior, 
        // but typically accordions allow multiple open unless specified. 
        // The prompt says "Accordion Style", usually ambiguous. I'll stick to toggle behavior or close others.
        // Let's allow multiple open for better UX on mobile so users don't lose context.
        // Reverting the "close others" behavior for now as it's more flexible.
    });
});

// Mobile Menu
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.textContent = navLinks.classList.contains('active') ? '×' : '☰';
});

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
            // Close mobile menu if open
            if (window.innerWidth <= 600) {
                navLinks.classList.remove('active');
                mobileMenuBtn.textContent = '☰';
            }
        }
    });
});
