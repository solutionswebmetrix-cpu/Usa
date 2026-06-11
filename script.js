document.addEventListener('DOMContentLoaded', function() {
    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Cart functionality
    let cartCount = 0;
    const cartButton = document.querySelector('.nav-actions .btn-secondary');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            cartCount++;
            if (cartButton) {
                cartButton.textContent = `Cart (${cartCount})`;
            }
            
            // Visual feedback
            this.textContent = 'Added!';
            this.style.background = '#52b788';
            setTimeout(() => {
                this.textContent = 'Add to Cart';
                this.style.background = '';
            }, 1500);
        });
    });

    // Wishlist functionality
    const wishlistButtons = document.querySelectorAll('.wishlist-btn');
    wishlistButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            if (this.classList.contains('active')) {
                this.textContent = '❤️';
            } else {
                this.textContent = '♡';
            }
        });
    });

    // CTA buttons smooth scroll
    const ctaButtons = document.querySelectorAll('.hero-cta .btn, .distributor-content .btn');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.textContent === 'Shop Now') {
                document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            } else if (this.textContent === 'Learn More' || this.textContent === 'Inquire Now') {
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Navigation links smooth scroll
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});