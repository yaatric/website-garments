// Product Database (Vogue Thread Demo Store)
const products = [
    {
        id: 1,
        name: "Elegant Designer Kurti",
        category: "women",
        categoryName: "Women's wear",
        price: 1299,
        image: "images/kurti.jpg",
        hoverImage: "images/kurti_back.jpg",
        description: "Soft high-grade cotton kurti with delicate gold embroidery around the neckline. Perfect for festivals, family functions, or office wear."
    },
    {
        id: 2,
        name: "Classic Denim Jacket",
        category: "men",
        categoryName: "Men's wear",
        price: 2499,
        image: "images/jacket.jpg",
        hoverImage: "images/jacket.jpg",
        description: "Rugged blue denim jacket with vintage button fittings and premium stitching. Keeps you warm and stylish in all seasons."
    },
    {
        id: 3,
        name: "Traditional Banarasi Saree",
        category: "women",
        categoryName: "Women's wear",
        price: 5999,
        image: "images/saree.jpg",
        hoverImage: "images/saree_back.jpg",
        description: "Gorgeous Banarasi pure silk saree with heavy gold zari borders and intricate floral pattern palla. The ultimate bridal or party wear."
    },
    {
        id: 4,
        name: "Olive Green Polo Shirt",
        category: "men",
        categoryName: "Men's wear",
        price: 899,
        image: "images/tshirt.jpg",
        hoverImage: "images/tshirt.jpg",
        description: "Premium breathable organic cotton polo t-shirt. Classic fit with ribbed collar and double-button placket for a clean casual look."
    },
    {
        id: 5,
        name: "Floral Print Kurti",
        category: "women",
        categoryName: "Women's wear",
        price: 1199,
        image: "images/kurti.jpg",
        hoverImage: "images/kurti_back.jpg",
        description: "Charming floral print summer kurti. Light and airy fabric, ideal for daytime wear and summer outings."
    },
    {
        id: 6,
        name: "Urban Black Denim Jacket",
        category: "men",
        categoryName: "Men's wear",
        price: 2299,
        image: "images/jacket.jpg",
        hoverImage: "images/jacket.jpg",
        description: "Dark washed urban denim jacket featuring standard utility pockets. Double-stitched for maximum durability."
    },
    {
        id: 7,
        name: "Golden Zari Silk Saree",
        category: "women",
        categoryName: "Women's wear",
        price: 6499,
        image: "images/saree.jpg",
        hoverImage: "images/saree_back.jpg",
        description: "Pure silk designer saree with golden weaving details. Soft handloom drape that represents classical elegance."
    },
    {
        id: 8,
        name: "Navy Blue Sporty Polo",
        category: "men",
        categoryName: "Men's wear",
        price: 999,
        image: "images/tshirt.jpg",
        hoverImage: "images/tshirt.jpg",
        description: "Navy blue sports polo shirt. Sweat-wicking cotton-blend yarn, perfect for active days, golf, or casual hangouts."
    }
];

let cart = {};

// Initial render and page setup
window.onload = function() {
    renderFeaturedProducts();
    renderProducts(products);
    startHeroSlider();
    
    // Hash-based navigation support
    const hash = window.location.hash.substring(1);
    if (hash && ['home', 'shop', 'collections', 'about', 'contact'].includes(hash)) {
        navigate(hash);
    } else {
        navigate('home');
    }
};

// Render Products Grid on Shop page (supporting hover images)
function renderProducts(list) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    grid.innerHTML = "";
    list.forEach(p => {
        const card = document.createElement('div');
        card.className = "product-card";
        card.onclick = () => openDetails(p.id);
        card.innerHTML = `
            <div class="prod-img-box">
                <img src="${p.image}" class="img-front" alt="${p.name}">
                <img src="${p.hoverImage || p.image}" class="img-back" alt="${p.name}">
            </div>
            <div class="prod-info">
                <span class="prod-category">${p.categoryName}</span>
                <h4 class="prod-name">${p.name}</h4>
                <span class="prod-price">₹${p.price}</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Render Featured products (first 4 items) on Home page
function renderFeaturedProducts() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    grid.innerHTML = "";
    const featured = products.slice(0, 4);
    featured.forEach(p => {
        const card = document.createElement('div');
        card.className = "product-card";
        card.onclick = () => openDetails(p.id);
        card.innerHTML = `
            <div class="prod-img-box">
                <img src="${p.image}" class="img-front" alt="${p.name}">
                <img src="${p.hoverImage || p.image}" class="img-back" alt="${p.name}">
            </div>
            <div class="prod-info">
                <span class="prod-category">${p.categoryName}</span>
                <h4 class="prod-name">${p.name}</h4>
                <span class="prod-price">₹${p.price}</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filter Category
function filterCategory(cat, btn) {
    // Update active tab styling
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (cat === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === cat);
        renderProducts(filtered);
    }
}

// Toggle Cart Side Drawer
function toggleCart(show) {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('drawer-overlay');
    if (show) {
        drawer.classList.add('active');
        overlay.classList.add('active');
        renderCartItems();
    } else {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
    }
}

// Product Details Modal (with Gallery thumbnails)
function openDetails(id) {
    const p = products.find(prod => prod.id === id);
    const detailGrid = document.getElementById('detail-grid');
    if (!detailGrid) return;
    
    const hasHover = p.hoverImage && p.hoverImage !== p.image;
    
    detailGrid.innerHTML = `
        <div class="detail-gallery">
            <img src="${p.image}" alt="${p.name}" class="detail-img-main" id="detail-img-main">
            <div class="detail-thumbnails">
                <img src="${p.image}" class="thumb-img active" onclick="switchDetailImage('${p.image}', this)" alt="front">
                ${hasHover ? `<img src="${p.hoverImage}" class="thumb-img" onclick="switchDetailImage('${p.hoverImage}', this)" alt="back">` : ''}
                <img src="${p.image}" class="thumb-img" onclick="switchDetailImage('${p.image}', this)" alt="side">
            </div>
        </div>
        <div>
            <span class="prod-category">${p.categoryName}</span>
            <h2 class="detail-title" style="margin-top: 5px;">${p.name}</h2>
            <div class="detail-price">₹${p.price}</div>
            <p class="detail-spec">${p.description}</p>
            
            <h4 class="swatch-title">Select Size</h4>
            <div class="size-selector">
                <button class="size-btn active" onclick="selectSize(this)">S</button>
                <button class="size-btn" onclick="selectSize(this)">M</button>
                <button class="size-btn" onclick="selectSize(this)">L</button>
                <button class="size-btn" onclick="selectSize(this)">XL</button>
            </div>

            <button class="add-bag-btn" onclick="addToCart(${p.id})">
                <i class="fa-solid fa-bag-shopping"></i> Add to Bag
            </button>
        </div>
    `;
    
    document.getElementById('detail-modal').classList.add('active');
}

// Modal gallery swapper
function switchDetailImage(src, thumbElement) {
    const mainImg = document.getElementById('detail-img-main');
    if (mainImg) mainImg.src = src;
    document.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
    thumbElement.classList.add('active');
}

function selectSize(btn) {
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

// Cart Logic
function addToCart(id) {
    const size = document.querySelector('.size-btn.active')?.innerText || "M";
    const key = `${id}-${size}`;
    
    if (cart[key]) {
        cart[key].qty += 1;
    } else {
        const p = products.find(prod => prod.id === id);
        cart[key] = {
            id: p.id,
            name: p.name,
            price: p.price,
            size: size,
            image: p.image,
            qty: 1
        };
    }
    
    closeModal('detail-modal');
    updateCartCount();
    toggleCart(true);
}

function adjustQty(key, delta) {
    if (cart[key]) {
        cart[key].qty += delta;
        if (cart[key].qty <= 0) {
            delete cart[key];
        }
    }
    renderCartItems();
    updateCartCount();
}

function updateCartCount() {
    let total = 0;
    Object.values(cart).forEach(item => total += item.qty);
    document.getElementById('cart-badge').innerText = total;
}

function renderCartItems() {
    const container = document.getElementById('cart-items');
    const footer = document.getElementById('cart-footer');
    
    const keys = Object.keys(cart);
    if (keys.length === 0) {
        container.innerHTML = `<div class="empty-cart-msg">Your shopping bag is empty.</div>`;
        footer.style.display = "none";
        return;
    }
    
    container.innerHTML = "";
    let subtotal = 0;
    
    keys.forEach(key => {
        const item = cart[key];
        subtotal += item.price * item.qty;
        
        const row = document.createElement('div');
        row.className = "cart-item";
        row.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name} (${item.size})</div>
                <div class="cart-item-price">₹${item.price}</div>
                <div class="cart-qty-control">
                    <button class="qty-btn" onclick="adjustQty('${key}', -1)">-</button>
                    <span class="qty-val">${item.qty}</span>
                    <button class="qty-btn" onclick="adjustQty('${key}', 1)">+</button>
                </div>
            </div>
        `;
        container.appendChild(row);
    });
    
    const gst = Math.round(subtotal * 0.05);
    const grand = subtotal + gst;
    
    document.getElementById('subtotal-val').innerText = `₹${subtotal}`;
    document.getElementById('gst-val').innerText = `₹${gst}`;
    document.getElementById('total-val').innerText = `₹${grand}`;
    footer.style.display = "block";
}

// Checkout Modal
function openCheckout() {
    toggleCart(false);
    
    // Set total on check-out
    let total = 0;
    Object.values(cart).forEach(item => total += (item.price * item.qty));
    const gst = Math.round(total * 0.05);
    const grand = total + gst;
    
    document.getElementById('gateway-amount').innerText = `₹${grand}`;
    
    // Show step 1 billing form, hide payment and loading
    document.getElementById('billing-form').style.display = "block";
    document.getElementById('payment-interface').style.display = "none";
    document.getElementById('payment-loading').style.display = "none";
    document.getElementById('payment-success').style.display = "none";
    
    document.getElementById('checkout-modal').classList.add('active');
}

function startMockPayment(e) {
    e.preventDefault();
    // Hide billing form, show simulated payment methods
    document.getElementById('billing-form').style.display = "none";
    document.getElementById('payment-interface').style.display = "block";
}

function simulateSuccess(method) {
    document.getElementById('payment-interface').style.display = "none";
    const loading = document.getElementById('payment-loading');
    loading.style.display = "block";
    
    // Simulate payment verification delay
    setTimeout(() => {
        loading.style.display = "none";
        
        let total = 0;
        let invoiceRowsHTML = "";
        Object.values(cart).forEach(item => {
            total += (item.price * item.qty);
            invoiceRowsHTML += `
                <div class="invoice-row">
                    <span>${item.name} (${item.size}) x ${item.qty}</span>
                    <span>₹${item.price * item.qty}</span>
                </div>
            `;
        });
        
        const gst = Math.round(total * 0.05);
        const grand = total + gst;
        
        document.getElementById('success-amount').innerText = `₹${grand}`;
        document.getElementById('success-method').innerText = method;
        
        // Generate Invoice details
        const invoiceBox = document.getElementById('invoice-box');
        const orderId = `VT${Math.floor(100000 + Math.random() * 900000)}`;
        const dateStr = new Date().toLocaleDateString('en-IN');
        
        invoiceBox.innerHTML = `
            <div class="invoice-row" style="border-bottom: 1px dashed rgba(255,255,255,0.1); padding-bottom: 8px; margin-bottom: 10px;">
                <span>Order ID: <strong>${orderId}</strong></span>
                <span>Date: ${dateStr}</span>
            </div>
            ${invoiceRowsHTML}
            <div class="invoice-row">
                <span>GST (5%)</span>
                <span>₹${gst}</span>
            </div>
            <div class="invoice-row">
                <span>Total Amount Paid</span>
                <span>₹${grand}</span>
            </div>
        `;
        
        document.getElementById('payment-success').style.display = "block";
        
        // Clear cart
        cart = {};
        updateCartCount();
    }, 1800);
}

function closeAllModals() {
    closeModal('checkout-modal');
}

// AI Stylist Chatbot Simulation
function toggleAI(show) {
    const win = document.getElementById('ai-chat-window');
    if (show) {
        win.classList.add('active');
    } else {
        win.classList.remove('active');
    }
}

function handleAIPress(e) {
    if (e.key === 'Enter') {
        sendAIMsg();
    }
}

function sendAIMsg() {
    const input = document.getElementById('ai-input');
    const msg = input.value.strip ? input.value.strip() : input.value.trim();
    if (!msg) return;
    
    // User message
    const msgContainer = document.getElementById('ai-messages');
    const userRow = document.createElement('div');
    userRow.className = "ai-msg user";
    userRow.innerText = msg;
    msgContainer.appendChild(userRow);
    
    input.value = "";
    
    // Bot auto scrolling
    msgContainer.scrollTop = msgContainer.scrollHeight;
    
    // Generate simulated reply
    setTimeout(() => {
        const botRow = document.createElement('div');
        botRow.className = "ai-msg bot";
        
        const q = msg.toLowerCase();
        let reply = "I am not sure about that. But for parties, our Banarasi Saree is the best! Try searching for Saree.";
        
        if (q.includes("hi") || q.includes("hello")) {
            reply = "Hello! Looking for any matching suggestions, size recommendations, or fashion trends today?";
        } else if (q.includes("party") || q.includes("wedding") || q.includes("festival")) {
            reply = "For wedding or festivals, our Traditional Banarasi Saree (₹5999) is highly recommended. For men, the Olive Green Polo with light trousers creates an elegant look.";
        } else if (q.includes("size") || q.includes("fit")) {
            reply = "Our kurtis and polo shirts follow standard Indian size guidelines. If you are unsure, selecting 'M' (Medium) is usually the safest fit.";
        } else if (q.includes("kurti") || q.includes("women")) {
            reply = "Our designer Kurti (₹1299) pairs beautifully with white leggings or blue denims. Perfect for casual as well as semi-formal occasions.";
        } else if (q.includes("jacket") || q.includes("men")) {
            reply = "Our Classic Denim Jacket (₹2499) goes perfectly over a simple black or white t-shirt. It has a premium look.";
        }
        
        botRow.innerText = reply;
        msgContainer.appendChild(botRow);
        msgContainer.scrollTop = msgContainer.scrollHeight;
    }, 1000);
}

// SPA Navigation Routing
function navigate(pageId, event) {
    if (event) event.preventDefault();
    
    // Hide all sections
    document.querySelectorAll('.page-section').forEach(sec => {
        sec.classList.remove('active');
    });
    
    // Show target section
    const target = document.getElementById(`page-${pageId}`);
    if (target) {
        target.classList.add('active');
        window.scrollTo(0, 0);
    }
    
    // Update active class in navbar
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${pageId}`) {
            link.classList.add('active');
        }
    });
    
    // Auto sync URL hash
    window.location.hash = pageId;
}

// Helper to filter shop products and navigate directly
function filterShopAndNavigate(category) {
    navigate('shop');
    let btn;
    if (category === 'women') {
        btn = document.querySelector('.category-tabs button:nth-child(2)');
    } else if (category === 'men') {
        btn = document.querySelector('.category-tabs button:nth-child(3)');
    } else {
        btn = document.querySelector('.category-tabs button:first-child');
    }
    if (btn) filterCategory(category, btn);
}

// Auto-changing Hero Slide Carousel
let currentSlide = 0;
function startHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length === 0) return;
    
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000);
}

// Contact Form Handler
function handleContactSubmit(event) {
    event.preventDefault();
    const form = document.getElementById('contact-us-form');
    const success = document.getElementById('contact-success');
    if (form && success) {
        form.style.display = "none";
        success.style.display = "block";
        
        setTimeout(() => {
            form.reset();
            form.style.display = "block";
            success.style.display = "none";
        }, 5000);
    }
}
