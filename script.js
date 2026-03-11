// Mock product data
const products = [
    { 
        id: 1, 
        name: "iPhone 13 Pro", 
        category: "Phones", 
        price: 65000, 
        desc: "A huge leap in battery life. A radically more powerful camera system. And a smartphone experience that's incredibly responsive with the A15 Bionic chip.", 
        image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=600&q=80" 
    },
    { 
        id: 2, 
        name: "Dell Inspiron 15", 
        category: "Laptops", 
        price: 55000, 
        desc: "Stay connected with computing that's easy and inspiring. With this versatile laptop, you can count on responsive performance and sharp visuals.", 
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&q=80" 
    },
    { 
        id: 3, 
        name: "Noise ColorFit Pro", 
        category: "Gadgets", 
        price: 3000, 
        desc: "Your ideal fitness companion. Track your daily activities, measure your heart rate, and get smart notifications right on your wrist.", 
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80" 
    },
    { 
        id: 4, 
        name: "Samsung Galaxy S22 Ultra", 
        category: "Phones", 
        price: 72000, 
        desc: "The pinnacle of Android engineering. Featuring a built-in S Pen, Nightography camera, and a battery that goes way beyond all day.", 
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80" 
    },
    { 
        id: 5, 
        name: "MacBook Air M1", 
        category: "Laptops", 
        price: 85000, 
        desc: "Apple's thinnest, lightest notebook, completely transformed by the Apple M1 chip. CPU speeds up to 3.5x faster. GPU speeds up to 5x faster.", 
        image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&q=80" 
    },
    { 
        id: 6, 
        name: "Sony WH-1000XM4", 
        category: "Gadgets", 
        price: 25000, 
        desc: "Industry-leading noise canceling overhead headphones with mic for phone-call and Alexa voice control.", 
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&q=80" 
    },
    { 
        id: 7, 
        name: "OnePlus 9 Pro", 
        category: "Phones", 
        price: 54000, 
        desc: "Co-developed with Hasselblad, the exclusive Hasselblad Camera for Mobile delivers multiple breakthroughs including Natural Color Calibration.", 
        image: "https://images.unsplash.com/photo-1638641913753-1592cffdb019?w=600&q=80" 
    },
    { 
        id: 8, 
        name: "Asus ROG Zephyrus", 
        category: "Laptops", 
        price: 95000, 
        desc: "Ultra-slim gaming laptop pre-loaded with Windows 11. Powered by AMD Ryzen processor and NVIDIA GeForce RTX graphics.", 
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80" 
    },
    { 
        id: 9, 
        name: "AirPods Pro", 
        category: "Gadgets", 
        price: 18000, 
        desc: "Active Noise Cancellation for immersive sound. Transparency mode for hearing and connecting with the world around you.", 
        image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80" 
    }
];

// Formatting utility
const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(price);
};

// DOM Elements
const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilters = document.querySelectorAll('.filter-btn');
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');
const resultCount = document.getElementById('resultCount');
const currentCategoryTitle = document.getElementById('currentCategoryTitle');
const noResults = document.getElementById('noResults');

// Modal Elements
const modal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const closeModalBtn = document.getElementById('closeModalBtn');

// State
let currentCategory = 'All';
let currentMaxPrice = 100000;
let currentSearchTerm = '';

// Render products
const renderProducts = (productsToRender) => {
    productGrid.innerHTML = '';
    
    if (productsToRender.length === 0) {
        productGrid.classList.add('hidden');
        noResults.classList.remove('hidden');
        resultCount.textContent = '0 items found';
        return;
    }
    
    productGrid.classList.remove('hidden');
    noResults.classList.add('hidden');
    
    productsToRender.forEach((product, index) => {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.style.animationDelay = `${index * 0.05}s`;
        
        card.innerHTML = `
            <div class="product-image-container">
                <span class="category-badge">${product.category}</span>
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-footer">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="btn-view" aria-label="View details of ${product.name}">View Details</button>
                </div>
            </div>
        `;
        
        // Add click event for modal (can click whole card or just the button)
        card.addEventListener('click', () => openModal(product));
        
        productGrid.appendChild(card);
    });
    
    resultCount.textContent = `${productsToRender.length} item${productsToRender.length !== 1 ? 's' : ''} found`;
};

// Filter engine
const applyFilters = () => {
    const filteredProducts = products.filter(product => {
        // Category filter
        const categoryMatch = currentCategory === 'All' || product.category === currentCategory;
        
        // Price filter
        const priceMatch = product.price <= currentMaxPrice;
        
        // Search filter
        const searchMatch = product.name.toLowerCase().includes(currentSearchTerm.toLowerCase()) || 
                            product.desc.toLowerCase().includes(currentSearchTerm.toLowerCase());
                            
        return categoryMatch && priceMatch && searchMatch;
    });
    
    renderProducts(filteredProducts);
};

// Modal functions
const openModal = (product) => {
    modalBody.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="modal-image">
        <div class="modal-info">
            <span class="modal-category">${product.category}</span>
            <h2 class="modal-title">${product.name}</h2>
            <div class="modal-price">${formatPrice(product.price)}</div>
            <p class="modal-desc">${product.desc}</p>
            <button class="btn-primary" onclick="alert('Proceeding to checkout for ${product.name}!')">Add to Cart</button>
        </div>
    `;
    modal.classList.add('visible');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
};

const closeModal = () => {
    modal.classList.remove('visible');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300); // Wait for transition
    document.body.style.overflow = 'visible';
};

// Event Listeners
categoryFilters.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Update active class
        categoryFilters.forEach(f => f.classList.remove('active'));
        e.currentTarget.classList.add('active');
        
        // Update state and UI
        currentCategory = e.currentTarget.dataset.category;
        currentCategoryTitle.textContent = currentCategory === 'All' ? 'All Products' : `${currentCategory}`;
        
        applyFilters();
    });
});

priceRange.addEventListener('input', (e) => {
    currentMaxPrice = parseInt(e.target.value);
    priceValue.textContent = new Intl.NumberFormat('en-IN').format(currentMaxPrice);
    applyFilters();
});

searchInput.addEventListener('input', (e) => {
    currentSearchTerm = e.target.value;
    applyFilters();
});

closeModalBtn.addEventListener('click', closeModal);

// Close modal on click outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('visible')) {
        closeModal();
    }
});

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
});
