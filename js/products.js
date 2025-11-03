document.addEventListener('DOMContentLoaded', function() {
    const productGrid = document.getElementById('product-grid');
    const productSearch = document.getElementById('productSearch');
    const categoryButtons = document.querySelectorAll('.category-filter .btn');
    let currentCategory = 'all';
    let searchTerm = '';

    // Filter products based on category and search term
    function filterProducts() {
        const filteredProducts = products.filter(product => {
            const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
            const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                product.description.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        });
        renderProducts(filteredProducts);
    }

    // Search functionality
    if (productSearch) {
        productSearch.addEventListener('input', (e) => {
            searchTerm = e.target.value;
            filterProducts();
        });
    }

    // Category filter
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            currentCategory = button.dataset.category;
            filterProducts();
        });
    });

    // Render products with animation
    function renderProducts(productsToRender) {
        if (!productGrid) return;

        const html = productsToRender.map(product => `
            <div class="col-md-6 col-lg-4" data-aos="fade-up">
                <div class="card h-100 shadow-sm hover-elevate">
                    <div class="card-img-wrapper">
                        <img src="${encodeURI(product.image)}" class="card-img-top" alt="${product.name}">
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
                    <div class="card-footer bg-white border-top-0 p-3">
                        <div class="d-grid gap-2">
                            <button class="btn btn-outline-primary" onclick="quickView(${product.id})">
                                <i class="fas fa-eye me-2"></i>Quick View
                            </button>
                            <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                                <i class="fas fa-shopping-cart me-2"></i>Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        productGrid.innerHTML = html;

        // Initialize Add to Cart buttons
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        addToCartButtons.forEach(button => {
            button.addEventListener('click', () => {
                const productId = button.getAttribute('data-id');
                const product = products.find(p => p.id === parseInt(productId));
                showNotification(`Added ${product.name} to cart!`);
            });
        });
    }

    // Quick View functionality
    window.quickView = function(productId) {
        const product = products.find(p => p.id === productId);
        const modal = new bootstrap.Modal(document.getElementById('productQuickView'));
        
        const modalBody = document.querySelector('#productQuickView .modal-body');
        modalBody.querySelector('.product-image-large').innerHTML = `
            <img src="${encodeURI(product.image)}" alt="${product.name}">
        `;
        modalBody.querySelector('.product-details').innerHTML = `
            <h3 class="mb-3">${product.name}</h3>
            <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="h4 mb-0">$${product.price.toFixed(2)}</span>
                <span class="badge bg-success">${product.weight}</span>
            </div>
            <p class="mb-4">${product.description}</p>
            <div class="d-flex align-items-center mb-4">
                <div class="input-group me-3" style="width: 130px;">
                    <button class="btn btn-outline-secondary" type="button" onclick="this.nextElementSibling.stepDown()">-</button>
                    <input type="number" class="form-control text-center" value="1" min="1">
                    <button class="btn btn-outline-secondary" type="button" onclick="this.previousElementSibling.stepUp()">+</button>
                </div>
                <button class="btn btn-primary flex-grow-1 add-to-cart" data-id="${product.id}">
                    <i class="fas fa-shopping-cart me-2"></i>Add to Cart
                </button>
            </div>
            <div class="product-meta">
                <p class="mb-2"><strong>Category:</strong> ${product.category}</p>
                <p class="mb-0"><strong>SKU:</strong> MS-${String(product.id).padStart(4, '0')}</p>
            </div>
        `;

        modal.show();
    }

    // Initial render
    filterProducts();
});