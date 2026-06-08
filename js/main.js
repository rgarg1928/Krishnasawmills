/**
 * Main JavaScript for Krishna Saw Mills
 */

document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu collapse after click
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const menuToggle = document.getElementById('navbarContent');
    
    if (menuToggle) {
        // @ts-ignore - bootstrap is available globally
        const bsCollapse = new bootstrap.Collapse(menuToggle, { toggle: false });
        navLinks.forEach((l) => {
            l.addEventListener('click', () => {
                if (menuToggle.classList.contains('show')) {
                    bsCollapse.toggle();
                }
            });
        });
    }

    // Set Active Nav Link based on URL
    const currentLocation = location.pathname;
    const navItems = document.querySelectorAll('.nav-link');
    navItems.forEach(link => {
        if(link.getAttribute('href') && currentLocation.includes(link.getAttribute('href'))) {
            if(link.getAttribute('href') !== '/' && link.getAttribute('href') !== 'index.html') {
                link.classList.add('active');
            }
        }
    });
    
    // Fallback for homepage
    if (currentLocation.endsWith('/') || currentLocation.endsWith('index.html')) {
        document.querySelector('.nav-link[href="index.html"]')?.classList.add('active');
    }

    // Contact Form WhatsApp Integration
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (!name || !phone || !message) {
                alert("Please fill in all required fields (Name, Phone, and Message).");
                return;
            }

            // Construct WhatsApp Message
            const whatsappNumber = "919417392469"; // Using the provided number 9417392469 with India country code
            const formattedMessage = `New Inquiry - Krishna Saw Mills\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nMessage:\n${message}`;
            
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(formattedMessage)}`;
            
            // Open WhatsApp in a new tab
            window.open(whatsappUrl, '_blank');
            
            // Optional: reset form
            this.reset();
        });
    }
    
    // Simple Product Search/Filter (if on products page)
    const searchInput = document.getElementById('productSearch');
    if (searchInput) {
        searchInput.addEventListener('keyup', function() {
            const filter = this.value.toLowerCase();
            const productCards = document.querySelectorAll('.product-item');
            
            productCards.forEach(card => {
                const title = card.querySelector('.card-title').innerText.toLowerCase();
                const type = card.querySelector('.product-badge').innerText.toLowerCase();
                if (title.includes(filter) || type.includes(filter)) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
});
