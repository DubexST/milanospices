// Product data with encoded image paths
const products = [
    {
        id: 1,
        name: "Black Pepper",
        description: "Premium black peppercorns ground to perfection, adds rich flavor to any dish",
        price: 4.99,
        image: "images/black pepper.jfif",
        category: "Essential Spices",
        weight: "100g"
    },
    {
        id: 2,
        name: "Garlic Powder",
        description: "Premium garlic powder for intense flavor",
        price: 3.99,
        image: "images/garlic powder.jfif",
        category: "Essential Spices"
    },
    {
        id: 3,
        name: "Gino Curry Powder",
        description: "Authentic curry powder for perfect curry dishes",
        price: 5.99,
        image: "images/Gino Curry Powder.jfif",
        category: "Blends"
    },
    {
        id: 4,
        name: "Onion Powder",
        description: "Fine ground onion powder for convenient seasoning",
        price: 3.99,
        image: "images/onion powder.jfif",
        category: "Essential Spices"
    },
    {
        id: 5,
        name: "Red Pepper",
        description: "Vibrant red pepper for heat and color",
        price: 4.49,
        image: "images/red pepper.jfif",
        category: "Essential Spices"
    },
    {
        id: 6,
        name: "Spices & Seasoning",
        description: "All-purpose seasoning blend",
        price: 5.99,
        image: "images/Spices & Seasoning.jfif",
        category: "Blends"
    },
    {
        id: 7,
        name: "Jollof Rice Spices",
        description: "Perfect blend for authentic Jollof rice",
        price: 5.49,
        image: "images/Spicity Jollof and Fried rice spices 10g.jfif",
        category: "Blends"
    },
    {
        id: 8,
        name: "Steak Seasoning",
        description: "Premium blend for perfect steaks",
        price: 6.99,
        image: "images/steak seasoning.jfif",
        category: "Blends"
    },
    {
        id: 9,
        name: "Supreme Spice Mix",
        description: "Our signature spice blend",
        price: 7.99,
        image: "images/supreme products.jfif",
        category: "Premium Blends"
    },
    {
        id: 10,
        name: "White Pepper",
        description: "Finely ground white pepper",
        price: 5.99,
        image: "images/white pepper.jfif",
        category: "Essential Spices"
    },
    {
        id: 11,
        name: "Whole Nutmeg",
        description: "Premium whole nutmeg for fresh grinding",
        price: 6.99,
        image: "images/Whole Nutmeg.jfif",
        category: "Whole Spices"
    }
    {
        id: 12,
        name: "Cloves",
        description: "Whole cloves for intense aroma",
        price: 5.99,
        image: "images/cloves.jpg",
        category: "Whole Spices"
    },
    {
        id: 13,
        name: "Italian Herb Mix",
        description: "Classic blend of Mediterranean herbs",
        price: 5.99,
        image: "images/italian-herbs.jpg",
        category: "Blends"
    },
    {
        id: 14,
        name: "Oregano",
        description: "Dried Mediterranean oregano leaves",
        price: 3.99,
        image: "images/oregano.jpg",
        category: "Herbs"
    },
    {
        id: 15,
        name: "Thyme",
        description: "Premium dried thyme leaves",
        price: 3.99,
        image: "images/thyme.jpg",
        category: "Herbs"
    },
    {
        id: 16,
        name: "BBQ Rub",
        description: "Smoky and sweet barbecue spice blend",
        price: 6.99,
        image: "images/bbq-rub.jpg",
        category: "Blends"
    },
    {
        id: 17,
        name: "Cajun Seasoning",
        description: "Spicy Louisiana-style seasoning blend",
        price: 5.99,
        image: "images/cajun.jpg",
        category: "Blends"
    },
    {
        id: 18,
        name: "Star Anise",
        description: "Whole star anise pods",
        price: 6.99,
        image: "images/star-anise.jpg",
        category: "Whole Spices"
    },
    {
        id: 19,
        name: "Bay Leaves",
        description: "Dried bay leaves for soups and stews",
        price: 3.49,
        image: "images/bay-leaves.jpg",
        category: "Herbs"
    },
    {
        id: 20,
        name: "Pumpkin Pie Spice",
        description: "Perfect blend for fall baking",
        price: 5.99,
        image: "images/pumpkin-spice.jpg",
        category: "Blends"
    },
    {
        id: 21,
        name: "Saffron Threads",
        description: "Premium quality Spanish saffron",
        price: 15.99,
        image: "images/saffron.jpg",
        category: "Premium Spices"
    },
    {
        id: 22,
        name: "Chinese Five Spice",
        description: "Traditional Chinese spice blend",
        price: 6.49,
        image: "images/five-spice.jpg",
        category: "Blends"
    },
    {
        id: 23,
        name: "Vanilla Beans",
        description: "Whole Madagascar vanilla beans",
        price: 12.99,
        image: "images/vanilla.jpg",
        category: "Premium Spices"
    },
    {
        id: 24,
        name: "Za'atar",
        description: "Middle Eastern herb and sesame blend",
        price: 7.49,
        image: "images/zaatar.jpg",
        category: "Blends"
    },
    {
        id: 25,
        name: "Rosemary",
        description: "Dried rosemary needles",
        price: 4.49,
        image: "images/rosemary.jpg",
        category: "Herbs"
    }
];

// DOM Elements
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
const navbar = document.querySelector('.navbar');
const scrollToTopBtn = document.getElementById('scrollToTop');
const contactForm = document.getElementById('contactForm');
const productGrid = document.querySelector('.product-grid');

// Mobile Navigation Toggle
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animate hamburger menu
    const spans = navToggle.getElementsByTagName('span');
    spans[0].style.transform = navLinks.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : '';
    spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navLinks.classList.contains('active') ? 'rotate(-45deg) translate(7px, -7px)' : '';
});

// Sticky Navigation
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        scrollToTopBtn.classList.add('visible');
    } else {
        navbar.classList.remove('scrolled');
        scrollToTopBtn.classList.remove('visible');
    }
});

// Scroll to Top
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Contact Form Validation
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Simple validation
        if (name === '' || email === '' || message === '') {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // If validation passes, show success message
        showNotification('Message sent successfully!', 'success');
        contactForm.reset();
    });
}

// Email validation helper
function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email.toLowerCase());
}

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Render Products
function renderProducts() {
    if (!productGrid) return;

    // Group products by category
    const productsByCategory = products.reduce((acc, product) => {
        acc[product.category] = acc[product.category] || [];
        acc[product.category].push(product);
        return acc;
    }, {});

    // Create HTML for each category
    let html = '';
    for (const [category, categoryProducts] of Object.entries(productsByCategory)) {
        html += `
            <div class="col-12 mb-4">
                <h3 class="display-6 mb-4">${category}</h3>
                <div class="row g-4">
                    ${categoryProducts.map(product => `
                        <div class="col-md-6 col-lg-4">
                            <div class="card h-100 shadow-sm hover-elevate">
                                <img src="${product.image}" class="card-img-top p-3" alt="${product.name}">
                                <div class="card-body">
                                    <div class="d-flex justify-content-between align-items-center mb-2">
                                        <h5 class="card-title mb-0">${product.name}</h5>
                                        <span class="badge bg-primary">$${product.price.toFixed(2)}</span>
                                    </div>
                                    <p class="card-text text-muted">${product.description}</p>
                                </div>
                                <div class="card-footer bg-white border-top-0">
                                    <button class="btn btn-outline-primary w-100 add-to-cart" data-id="${product.id}">
                                        <i class="fas fa-shopping-cart me-2"></i>Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    productGrid.innerHTML = html;

    // Add event listeners to "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const productId = button.getAttribute('data-id');
            const product = products.find(p => p.id === parseInt(productId));
            showNotification(`Added ${product.name} to cart!`);
        });
    });
}

// Initialize product display
renderProducts();

// Add smooth scrolling to all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});