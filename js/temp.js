// Product data with encoded image paths
const products = [
    {
        id: 1,
        name: "Black Pepper",
        description: "Premium black peppercorns ground to perfection, adds rich flavor to any dish",
        price: 4.99,
        image: encodeURI("images/black pepper.jfif"),
        category: "Essential Spices",
        weight: "100g"
    },
    {
        id: 2,
        name: "Garlic Powder",
        description: "Fine ground garlic powder for instant savory flavor enhancement",
        price: 3.99,
        image: encodeURI("images/garlic powder.jfif"),
        category: "Essential Spices",
        weight: "80g"
    },
    {
        id: 3,
        name: "Gino Curry Powder",
        description: "Perfect blend of spices for authentic curry dishes",
        price: 5.99,
        image: encodeURI("images/Gino Curry Powder.jfif"),
        category: "Premium Blends",
        weight: "100g"
    },
    {
        id: 4,
        name: "Onion Powder",
        description: "Convenient onion seasoning for quick flavor boost",
        price: 3.99,
        image: encodeURI("images/onion powder.jfif"),
        category: "Essential Spices",
        weight: "80g"
    },
    {
        id: 5,
        name: "Red Pepper",
        description: "Vibrant red pepper for adding heat and color to your dishes",
        price: 4.49,
        image: encodeURI("images/red pepper.jfif"),
        category: "Essential Spices",
        weight: "70g"
    },
    {
        id: 6,
        name: "Spices & Seasoning Mix",
        description: "Our signature all-purpose seasoning blend",
        price: 5.99,
        image: encodeURI("images/Spices & Seasoning.jfif"),
        category: "Premium Blends",
        weight: "120g"
    },
    {
        id: 7,
        name: "Jollof Rice Spices",
        description: "Special blend for perfect Jollof rice every time",
        price: 5.49,
        image: encodeURI("images/Spicity Jollof and Fried rice spices 10g.jfif"),
        category: "Specialty Blends",
        weight: "10g"
    },
    {
        id: 8,
        name: "Steak Seasoning",
        description: "Premium blend for restaurant-quality steaks",
        price: 6.99,
        image: encodeURI("images/steak seasoning.jfif"),
        category: "Premium Blends",
        weight: "100g"
    },
    {
        id: 9,
        name: "Supreme Products Mix",
        description: "Our ultimate spice blend for extraordinary flavor",
        price: 7.99,
        image: encodeURI("images/supreme products.jfif"),
        category: "Premium Blends",
        weight: "150g"
    },
    {
        id: 10,
        name: "White Pepper",
        description: "Finely ground white pepper for subtle heat and flavor",
        price: 5.99,
        image: encodeURI("images/white pepper.jfif"),
        category: "Essential Spices",
        weight: "90g"
    },
    {
        id: 11,
        name: "Whole Nutmeg",
        description: "Premium whole nutmeg for fresh grinding and authentic aroma",
        price: 6.99,
        image: encodeURI("images/Whole Nutmeg.jfif"),
        category: "Whole Spices",
        weight: "50g"
    }
];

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
            <div class="col-12 mb-5">
                <h3 class="product-category-title">${category}</h3>
                <div class="row g-4">
                    ${categoryProducts.map(product => `
                        <div class="col-md-6 col-lg-4">
                            <div class="card h-100 shadow-sm hover-elevate">
                                <div class="card-img-wrapper">
                                    <img src="${product.image}" class="card-img-top" alt="${product.name}">
                                </div>
                                <div class="card-body">
                                    <div class="d-flex justify-content-between align-items-start mb-2">
                                        <h5 class="card-title mb-0">${product.name}</h5>
                                        <div class="text-end">
                                            <span class="badge bg-primary mb-1">$${product.price.toFixed(2)}</span>
                                            <div class="text-muted small">${product.weight}</div>
                                        </div>
                                    </div>
                                    <p class="card-text text-muted">${product.description}</p>
                                </div>
                                <div class="card-footer bg-white border-top-0 pb-3">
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