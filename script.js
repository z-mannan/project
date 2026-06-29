// ===== Smooth Scrolling for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Add Scroll Animation to Elements =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.info-card, .interest-card, .about-text').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ===== Mobile Menu Toggle (Optional Enhancement) =====
// Add this if you want to add a hamburger menu for mobile in the future

// ===== Contact Form Validation (Optional) =====
// You can add form validation here when you create a contact form

console.log('Website loaded successfully! Welcome to Mannan\'s Personal Website.');
