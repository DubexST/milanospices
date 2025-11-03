// Mobile Navigation
document.addEventListener('DOMContentLoaded', function() {
    // Back to top button
    const backToTopButton = document.createElement('button');
    backToTopButton.className = 'floating-action-btn btn btn-primary rounded-circle d-md-none';
    backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopButton.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTopButton);

    // Show/hide back to top button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    });

    // Smooth scroll to top
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const navbar = document.querySelector('.navbar-collapse');
        const toggleButton = document.querySelector('.navbar-toggler');
        
        if (navbar.classList.contains('show') && 
            !navbar.contains(event.target) && 
            !toggleButton.contains(event.target)) {
            navbar.classList.remove('show');
        }
    });

    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu after clicking a link
                const navbar = document.querySelector('.navbar-collapse');
                if (navbar.classList.contains('show')) {
                    navbar.classList.remove('show');
                }
            }
        });
    });

    // Add touch support for dropdowns on mobile
    const dropdownItems = document.querySelectorAll('.dropdown');
    dropdownItems.forEach(item => {
        const link = item.querySelector('.dropdown-toggle');
        const menu = item.querySelector('.dropdown-menu');
        
        link.addEventListener('click', function(e) {
            if (window.innerWidth < 992) { // Mobile breakpoint
                e.preventDefault();
                e.stopPropagation();
                menu.classList.toggle('show');
            }
        });
    });

    // Handle mobile navigation animation
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    navbarToggler.addEventListener('click', function() {
        this.classList.toggle('collapsed');
        if (navbarCollapse.classList.contains('show')) {
            navbarCollapse.style.maxHeight = '0';
            setTimeout(() => {
                navbarCollapse.classList.remove('show');
            }, 300);
        } else {
            navbarCollapse.classList.add('show');
            navbarCollapse.style.maxHeight = navbarCollapse.scrollHeight + 'px';
        }
    });
});

// Handle viewport height for mobile browsers
function handleMobileViewportHeight() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

window.addEventListener('resize', handleMobileViewportHeight);
window.addEventListener('orientationchange', handleMobileViewportHeight);
handleMobileViewportHeight();