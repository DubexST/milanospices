// Mobile Enhancements
class MobileEnhancements {
    constructor() {
        this.initQuickActions();
        this.initMobileSearch();
        this.initPullToRefresh();
        this.initLazyLoading();
        this.initGestureHints();
        this.initMobileFilters();
        this.initTouchFeatures();
    }

    initQuickActions() {
        const quickActionsHtml = `
            <div class="mobile-quick-actions">
                <a href="#" class="quick-action-btn" id="searchBtn">
                    <i class="fas fa-search"></i>
                    <span>Search</span>
                </a>
                <a href="tel:+2349045499950" class="quick-action-btn">
                    <i class="fas fa-phone"></i>
                    <span>Call</span>
                </a>
                <a href="https://wa.me/2349045499950" class="quick-action-btn">
                    <i class="fab fa-whatsapp"></i>
                    <span>WhatsApp</span>
                </a>
                <a href="#" class="quick-action-btn" id="filterBtn">
                    <i class="fas fa-filter"></i>
                    <span>Filter</span>
                </a>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', quickActionsHtml);

        // Hide quick actions when scrolling down
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            const quickActions = document.querySelector('.mobile-quick-actions');
            
            if (currentScroll > lastScroll && currentScroll > 200) {
                quickActions.classList.add('hidden');
            } else {
                quickActions.classList.remove('hidden');
            }
            lastScroll = currentScroll;
        });
    }

    initMobileSearch() {
        const searchBarHtml = `
            <div class="mobile-search-bar">
                <input type="search" placeholder="Search products..." aria-label="Search">
                <button class="close-search">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', searchBarHtml);

        const searchBtn = document.getElementById('searchBtn');
        const searchBar = document.querySelector('.mobile-search-bar');
        const closeSearch = document.querySelector('.close-search');

        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            searchBar.classList.add('show');
            searchBar.querySelector('input').focus();
        });

        closeSearch.addEventListener('click', () => {
            searchBar.classList.remove('show');
        });
    }

    initPullToRefresh() {
        let touchStart = 0;
        let pullStarted = false;
        const threshold = 150;

        document.addEventListener('touchstart', (e) => {
            if (window.scrollY === 0) {
                touchStart = e.touches[0].clientY;
                pullStarted = true;
            }
        });

        document.addEventListener('touchmove', (e) => {
            if (!pullStarted) return;

            const touch = e.touches[0].clientY;
            const pull = touch - touchStart;

            if (pull > 0 && pull < threshold) {
                e.preventDefault();
                document.querySelector('.pull-to-refresh').style.transform = 
                    `translateY(${Math.min(pull / 2, threshold)}px)`;
            }
        });

        document.addEventListener('touchend', () => {
            if (!pullStarted) return;

            const pull = document.querySelector('.pull-to-refresh');
            pull.style.transform = 'translateY(-100%)';
            pullStarted = false;

            // Refresh the page if pulled past threshold
            if (parseInt(pull.style.transform) > threshold) {
                location.reload();
            }
        });
    }

    initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy-image-placeholder');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => {
            img.classList.add('lazy-image-placeholder');
            imageObserver.observe(img);
        });
    }

    initGestureHints() {
        const hints = {
            swipe: 'Swipe left/right to browse products',
            pull: 'Pull down to refresh',
            tap: 'Tap and hold for quick actions'
        };

        Object.entries(hints).forEach(([gesture, text]) => {
            const hint = document.createElement('div');
            hint.className = 'gesture-hint';
            hint.textContent = text;
            document.body.appendChild(hint);

            // Show hints once per session
            if (!sessionStorage.getItem(`hint-${gesture}`)) {
                setTimeout(() => {
                    hint.classList.add('show');
                    setTimeout(() => {
                        hint.classList.remove('show');
                        sessionStorage.setItem(`hint-${gesture}`, 'shown');
                    }, 3000);
                }, 1000);
            }
        });
    }

    initMobileFilters() {
        const filterBtn = document.getElementById('filterBtn');
        const filterDrawerHtml = `
            <div class="mobile-filter-drawer">
                <div class="filter-header">
                    <h5>Filter Products</h5>
                    <button class="close-filter">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="filter-content">
                    <!-- Add filter options here -->
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', filterDrawerHtml);

        filterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelector('.mobile-filter-drawer').classList.add('show');
        });

        document.querySelector('.close-filter').addEventListener('click', () => {
            document.querySelector('.mobile-filter-drawer').classList.remove('show');
        });
    }

    initTouchFeatures() {
        // Add touch feedback
        document.querySelectorAll('button, .btn, .nav-link').forEach(element => {
            element.addEventListener('touchstart', () => {
                element.style.transform = 'scale(0.95)';
            });

            element.addEventListener('touchend', () => {
                element.style.transform = 'scale(1)';
            });
        });

        // Swipe navigation for product galleries
        let touchStartX = 0;
        let touchEndX = 0;

        const productGallery = document.querySelector('.products-container');
        if (productGallery) {
            productGallery.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            });

            productGallery.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
            });
        }

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchEndX - touchStartX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swipe right - previous
                    navigateProducts('prev');
                } else {
                    // Swipe left - next
                    navigateProducts('next');
                }
            }
        }

        function navigateProducts(direction) {
            // Implement product navigation logic
            const currentProduct = document.querySelector('.product-card.active');
            if (currentProduct) {
                const products = document.querySelectorAll('.product-card');
                const currentIndex = Array.from(products).indexOf(currentProduct);
                let nextIndex;

                if (direction === 'next') {
                    nextIndex = (currentIndex + 1) % products.length;
                } else {
                    nextIndex = (currentIndex - 1 + products.length) % products.length;
                }

                currentProduct.classList.remove('active');
                products[nextIndex].classList.add('active');
            }
        }
    }
}

// Initialize mobile enhancements when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MobileEnhancements();
});