// Product Data
const products = [
    {
        id: 1,
        title: "Wireless Noise Cancelling Headphones",
        category: "electronics",
        price: 299.99,
        originalPrice: 399.99,
        rating: 4,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80"
    },
    {
        id: 2,
        title: "Smart Watch Series 8",
        category: "electronics",
        price: 349.99,
        originalPrice: 429.99,
        rating: 5,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80"
    },
    {
        id: 3,
        title: "Premium Cotton T-Shirt Pack",
        category: "clothing",
        price: 29.99,
        originalPrice: 49.99,
        rating: 4,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80"
    },
    {
        id: 4,
        title: "Designer Denim Jacket",
        category: "clothing",
        price: 89.99,
        originalPrice: 129.99,
        rating: 4,
        image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&q=80"
    },
    {
        id: 5,
        title: "Professional Espresso Machine",
        category: "home",
        price: 199.99,
        originalPrice: 299.99,
        rating: 5,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&q=80"
    },
    {
        id: 6,
        title: "Modern Table Lamp Set",
        category: "home",
        price: 59.99,
        originalPrice: 89.99,
        rating: 4,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80"
    },
    {
        id: 7,
        title: "Bestselling Novel Collection",
        category: "books",
        price: 19.99,
        originalPrice: 34.99,
        rating: 5,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80"
    },
    {
        id: 8,
        title: "Programming Fundamentals Guide",
        category: "books",
        price: 39.99,
        originalPrice: 59.99,
        rating: 4,
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&q=80"
    },
    {
        id: 9,
        title: "Gaming Console Pro",
        category: "electronics",
        price: 499.99,
        originalPrice: 599.99,
        rating: 5,
        image: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=400&q=80"
    },
    {
        id: 10,
        title: "Wireless Gaming Mouse",
        category: "electronics",
        price: 79.99,
        originalPrice: 99.99,
        rating: 4,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80"
    },
    {
        id: 11,
        title: "Building Blocks Set - 500 Pieces",
        category: "toys",
        price: 34.99,
        originalPrice: 49.99,
        rating: 5,
        image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&q=80"
    },
    {
        id: 12,
        title: "Remote Control Car",
        category: "toys",
        price: 44.99,
        originalPrice: 64.99,
        rating: 4,
        image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&q=80"
    },
    {
        id: 13,
        title: "4K Ultra HD Smart TV 55\"",
        category: "electronics",
        price: 699.99,
        originalPrice: 999.99,
        rating: 5,
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80"
    },
    {
        id: 14,
        title: "Running Shoes - Performance",
        category: "clothing",
        price: 119.99,
        originalPrice: 159.99,
        rating: 4,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80"
    },
    {
        id: 15,
        title: "Kitchen Knife Set - Professional",
        category: "home",
        price: 89.99,
        originalPrice: 149.99,
        rating: 5,
        image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=400&q=80"
    },
    {
        id: 16,
        title: "Action Figure Collection",
        category: "toys",
        price: 24.99,
        originalPrice: 39.99,
        rating: 4,
        image: "https://images.unsplash.com/photo-1608889175123-8ee362201f81?w=400&q=80"
    }
];

// Cart Data
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const cartIcon = document.getElementById('cart-icon');
const cartModal = document.getElementById('cart-modal');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartItemsCount = document.getElementById('cart-items-count');
const cartModalCount = document.getElementById('cart-modal-count');
const cartTotal = document.getElementById('cart-total');
const categoryButtons = document.querySelectorAll('.category-btn');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const resultsCount = document.getElementById('results-count');
const scrollTopBtn = document.getElementById('scroll-top');
const backToTopBtn = document.getElementById('back-to-top');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');
const heroDots = document.querySelectorAll('.hero-dots .dot');
const heroSlider = document.getElementById('hero-slider');
const menuToggle = document.getElementById('menu-toggle');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    initHeroSlider();
    initEventListeners();
});

// Render Products
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';
    
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results">
                <p>No products found matching your criteria.</p>
            </div>
        `;
        return;
    }
    
    productsToRender.forEach((product, index) => {
        const productCard = createProductCard(product, index);
        productsGrid.innerHTML += productCard;
    });
    
    // Add event listeners to add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.id);
            addToCart(productId);
        });
    });
}

// Create Product Card HTML
function createProductCard(product, index) {
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    const stars = generateStars(product.rating);
    const categoryLabel = getCategoryLabel(product.category);
    
    return `
        <div class="product-card" style="animation-delay: ${index * 0.05}s">
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <div class="product-category">${categoryLabel}</div>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-rating">
                    <div class="stars">${stars}</div>
                    <span class="rating-count">(${Math.floor(Math.random() * 500) + 50})</span>
                </div>
                <div class="product-price">
                    <span class="price-symbol">$</span>
                    <span class="price-whole">${Math.floor(product.price)}</span>
                    <span class="price-fraction">${String(product.price.toFixed(2)).split('.')[1]}</span>
                    <div class="original-price">$${product.originalPrice.toFixed(2)}</div>
                    <div class="discount">-${discount}%</div>
                </div>
                <button class="add-to-cart-btn" data-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i>
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

// Generate Stars HTML
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="fas fa-star empty"></i>';
        }
    }
    return stars;
}

// Get Category Label
function getCategoryLabel(category) {
    const labels = {
        electronics: 'Electronics',
        clothing: 'Clothing',
        home: 'Home & Kitchen',
        books: 'Books',
        toys: 'Toys & Games'
    };
    return labels[category] || category;
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    showToast(`${product.title.substring(0, 30)}... added to cart!`);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
    }
}

// Update Cart UI
function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartItemsCount.textContent = totalItems;
    cartModalCount.textContent = `(${totalItems} items)`;
    
    // Update cart total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
    
    // Render cart items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <a href="#" class="shop-now-btn" id="shop-now-btn">Shop now</a>
            </div>
        `;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">Delete</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Show Toast
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Filter by Category
function filterByCategory(category) {
    if (category === 'all') {
        renderProducts(products);
        resultsCount.textContent = 'Showing all products';
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
        resultsCount.textContent = `Showing ${filtered.length} products in ${getCategoryLabel(category)}`;
    }
}

// Search Products
function searchProducts(query) {
    const searchTerm = query.toLowerCase().trim();
    
    if (!searchTerm) {
        renderProducts(products);
        resultsCount.textContent = 'Showing all products';
        return;
    }
    
    const filtered = products.filter(p => 
        p.title.toLowerCase().includes(searchTerm) ||
        p.category.toLowerCase().includes(searchTerm)
    );
    
    renderProducts(filtered);
    resultsCount.textContent = `Found ${filtered.length} products for "${query}"`;
}

// Hero Slider
function initHeroSlider() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dots .dot');
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    // Auto-rotate every 5 seconds
    setInterval(nextSlide, 5000);
    
    // Dot click navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
}

// Event Listeners
function initEventListeners() {
    // Cart modal
    cartIcon.addEventListener('click', () => {
        cartModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeCartBtn.addEventListener('click', closeCartModal);
    cartOverlay.addEventListener('click', closeCartModal);
    
    function closeCartModal() {
        cartModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Category filter buttons
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterByCategory(btn.dataset.category);
        });
    });
    
    // Search
    searchBtn.addEventListener('click', () => {
        searchProducts(searchInput.value);
    });
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchProducts(searchInput.value);
        }
    });
    
    // Scroll to top
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
    
    // Checkout button
    document.querySelector('.checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Your cart is empty!');
        } else {
            showToast('Proceeding to checkout...');
        }
    });
    
    // Shop now button in empty cart
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('shop-now-btn')) {
            closeCartModal();
        }
    });
}
