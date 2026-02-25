// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.8)';
    }
    
    lastScroll = currentScroll;
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Here you would typically send the data to a server
        // For now, we'll just show an alert
        alert('Спасибо за ваше сообщение! Я свяжусь с вами в ближайшее время.');
        
        // Reset form
        contactForm.reset();
    });
}

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation + init video modal
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.portfolio-item, .service-card, .about-content, .contact-content');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Video modal logic
    const modalOverlay = document.getElementById('videoModal');
    const modalFrame = document.getElementById('videoModalFrame');
    const modalClose = document.getElementById('videoModalClose');

    const openModalWithUrl = (youtubeUrl) => {
        if (!youtubeUrl) return;
        // extract video id from typical YouTube URL ?v=ID
        const url = new URL(youtubeUrl);
        const id = url.searchParams.get('v');
        if (!id) {
            window.open(youtubeUrl, '_blank');
            return;
        }
        const embedUrl = `https://www.youtube.com/embed/${id}?autoplay=1`;
        modalFrame.src = embedUrl;
        modalOverlay.classList.add('active');
        document.body.classList.add('modal-open');
        modalOverlay.setAttribute('aria-hidden', 'false');
    };

    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.classList.remove('modal-open');
        modalOverlay.setAttribute('aria-hidden', 'true');
        modalFrame.src = '';
    };

    if (modalOverlay && modalFrame && modalClose) {
        // click on explicit trailer links (text «Трейлер») or play buttons
        document.querySelectorAll('a[href*="youtube.com/watch"]').forEach(link => {
            link.classList.add('trailer-link');

            // set thumbnail image for the corresponding portfolio card
            try {
                const url = new URL(link.href);
                const id = url.searchParams.get('v');
                if (id) {
                    const thumbUrl = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
                    const item = link.closest('.portfolio-item');
                    const imgContainer = item ? item.querySelector('.portfolio-image') : null;
                    if (imgContainer) {
                        imgContainer.style.backgroundImage = `url('${thumbUrl}')`;
                        imgContainer.style.backgroundSize = 'cover';
                        imgContainer.style.backgroundPosition = 'center';
                    }
                }
            } catch (err) {
                // ignore malformed URLs
            }

            link.addEventListener('click', (e) => {
                e.preventDefault();
                openModalWithUrl(link.href);
            });
        });

        modalClose.addEventListener('click', closeModal);

        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
                closeModal();
            }
        });
    }
});


