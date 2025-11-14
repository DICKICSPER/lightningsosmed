// Main JavaScript file for SosmedBoost website
document.addEventListener('DOMContentLoaded', function() {
    console.log('SosmedBoost website loaded successfully!');
    
    // Initialize all functionality
    initNavigation();
    initCounters();
    initTestimonialSlider();
    initCalculator();
    initFAQ();
    initScrollAnimations();
    initSmoothScrolling();
});

// Navigation functionality
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
        }
    });
}

// Animated counters for hero stats
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Animation speed

    const countUp = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const count = parseInt(counter.innerText);
        const increment = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(() => countUp(counter), 1);
        } else {
            counter.innerText = target.toLocaleString();
        }
    };

    // Intersection Observer for triggering animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                countUp(counter);
                observer.unobserve(counter);
            }
        });
    });

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Testimonial slider functionality
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');

function initTestimonialSlider() {
    showTestimonial(0);
    
    // Auto-slide testimonials
    setInterval(() => {
        nextTestimonial();
    }, 5000);
}

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.remove('active');
        if (i === index) {
            testimonial.classList.add('active');
        }
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
}

// Price calculator functionality
const pricingData = {
    instagram: {
        followers: 0.05,
        likes: 0.02,
        comments: 0.1,
        views: 0.01
    },
    tiktok: {
        followers: 0.06,
        likes: 0.015,
        comments: 0.08,
        views: 0.008
    },
    youtube: {
        followers: 0.1,
        likes: 0.025,
        comments: 0.12,
        views: 0.005
    },
    facebook: {
        followers: 0.04,
        likes: 0.018,
        comments: 0.09,
        views: 0.012
    }
};

function initCalculator() {
    calculatePrice(); // Initial calculation
}

function calculatePrice() {
    const platform = document.getElementById('platform').value;
    const serviceType = document.getElementById('serviceType').value;
    const quantity = parseInt(document.getElementById('quantity').value) || 1000;
    
    const pricePerUnit = pricingData[platform][serviceType];
    const totalPrice = Math.round(quantity * pricePerUnit);
    
    document.getElementById('calculatedPrice').textContent = `Rp ${totalPrice.toLocaleString()}`;
}

// FAQ functionality
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => toggleFaq(question));
    });
}

function toggleFaq(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Service modal functionality
const serviceDetails = {
    instagram: {
        title: 'Instagram Services',
        content: `
            <h4>Layanan Instagram Terlengkap</h4>
            <ul>
                <li><strong>Followers Instagram:</strong> Mulai dari Rp 50/follower</li>
                <li><strong>Likes Post:</strong> Mulai dari Rp 20/like</li>
                <li><strong>Comments:</strong> Mulai dari Rp 100/comment</li>
                <li><strong>Story Views:</strong> Mulai dari Rp 10/view</li>
                <li><strong>Reel Views:</strong> Mulai dari Rp 8/view</li>
            </ul>
            <p><strong>Keunggulan:</strong></p>
            <ul>
                <li>✅ 100% Real Account</li>
                <li>✅ Tidak ada password yang diperlukan</li>
                <li>✅ Garansi refill 30 hari</li>
                <li>✅ Proses cepat 1-24 jam</li>
                <li>✅ Support 24/7</li>
            </ul>
        `
    },
    tiktok: {
        title: 'TikTok Services',
        content: `
            <h4>Layanan TikTok Terpercaya</h4>
            <ul>
                <li><strong>Followers TikTok:</strong> Mulai dari Rp 60/follower</li>
                <li><strong>Video Likes:</strong> Mulai dari Rp 15/like</li>
                <li><strong>Video Views:</strong> Mulai dari Rp 8/view</li>
                <li><strong>Comments:</strong> Mulai dari Rp 80/comment</li>
                <li><strong>Shares:</strong> Mulai dari Rp 25/share</li>
            </ul>
            <p><strong>Keunggulan:</strong></p>
            <ul>
                <li>✅ High Quality Account</li>
                <li>✅ Aman dari shadowban</li>
                <li>✅ Garansi refill 60 hari</li>
                <li>✅ Boost algoritma TikTok</li>
                <li>✅ Customer service responsif</li>
            </ul>
        `
    },
    youtube: {
        title: 'YouTube Services',
        content: `
            <h4>Layanan YouTube Professional</h4>
            <ul>
                <li><strong>Subscribers YouTube:</strong> Mulai dari Rp 100/subscriber</li>
                <li><strong>Video Views:</strong> Mulai dari Rp 5/view</li>
                <li><strong>Video Likes:</strong> Mulai dari Rp 25/like</li>
                <li><strong>Comments:</strong> Mulai dari Rp 120/comment</li>
                <li><strong>Watch Time:</strong> Mulai dari Rp 50/jam</li>
            </ul>
            <p><strong>Keunggulan:</strong></p>
            <ul>
                <li>✅ Real Human Traffic</li>
                <li>✅ Membantu monetisasi</li>
                <li>✅ Garansi refill 90 hari</li>
                <li>✅ Meningkatkan ranking video</li>
                <li>✅ Aman untuk AdSense</li>
            </ul>
        `
    },
    facebook: {
        title: 'Facebook Services',
        content: `
            <h4>Layanan Facebook Lengkap</h4>
            <ul>
                <li><strong>Page Likes:</strong> Mulai dari Rp 40/like</li>
                <li><strong>Post Likes:</strong> Mulai dari Rp 18/like</li>
                <li><strong>Followers:</strong> Mulai dari Rp 45/follower</li>
                <li><strong>Comments:</strong> Mulai dari Rp 90/comment</li>
                <li><strong>Shares:</strong> Mulai dari Rp 30/share</li>
            </ul>
            <p><strong>Keunggulan:</strong></p>
            <ul>
                <li>✅ Akun aktif dan real</li>
                <li>✅ Meningkatkan engagement</li>
                <li>✅ Garansi refill 30 hari</li>
                <li>✅ Boost organic reach</li>
                <li>✅ Aman untuk bisnis</li>
            </ul>
        `
    }
};

function openServiceModal(service) {
    const modal = document.getElementById('serviceModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = serviceDetails[service].title;
    modalBody.innerHTML = serviceDetails[service].content;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            closeModal();
        }
    });
});

// Package selection functionality
function selectPackage(packageName) {
    const packages = {
        starter: {
            name: 'Starter Package',
            price: 'Rp 50,000',
            features: ['1,000 Followers', '500 Likes', 'Garansi 30 Hari', 'Support 24/7']
        },
        professional: {
            name: 'Professional Package',
            price: 'Rp 150,000',
            features: ['5,000 Followers', '2,500 Likes', '100 Comments', 'Garansi 60 Hari', 'Priority Support']
        },
        enterprise: {
            name: 'Enterprise Package',
            price: 'Rp 300,000',
            features: ['15,000 Followers', '10,000 Likes', '500 Comments', 'Custom Strategy', 'Garansi 90 Hari']
        }
    };
    
    const selectedPackage = packages[packageName];
    const message = `Halo! Saya tertarik dengan ${selectedPackage.name} (${selectedPackage.price}). Bisa tolong berikan informasi lebih lanjut?`;
    const whatsappUrl = `https://wa.me/6283197385010?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
}

// Order now functionality from calculator
function orderNow() {
    const platform = document.getElementById('platform').value;
    const serviceType = document.getElementById('serviceType').value;
    const quantity = document.getElementById('quantity').value;
    const price = document.getElementById('calculatedPrice').textContent;
    
    const message = `Halo! Saya ingin memesan layanan:
Platform: ${platform.charAt(0).toUpperCase() + platform.slice(1)}
Jenis: ${serviceType.charAt(0).toUpperCase() + serviceType.slice(1)}
Jumlah: ${quantity}
Estimasi Harga: ${price}

Mohon informasi lebih lanjut untuk proses pemesanan.`;
    
    const whatsappUrl = `https://wa.me/6283197385010?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Contact form functionality
function submitForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;
    
    // Validate form
    if (!name || !email || !phone || !service || !message) {
        alert('Mohon lengkapi semua field yang diperlukan.');
        return;
    }
    
    // Show success modal
    const successModal = document.getElementById('successModal');
    successModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Reset form
    event.target.reset();
    
    // Send to WhatsApp (optional)
    const whatsappMessage = `Pesan dari Website:
Nama: ${name}
Email: ${email}
Phone: ${phone}
Layanan: ${service}
Pesan: ${message}`;
    
    // You can uncomment this to auto-send to WhatsApp
    // const whatsappUrl = `https://wa.me/6283197385010?text=${encodeURIComponent(whatsappMessage)}`;
    // window.open(whatsappUrl, '_blank');
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.service-card, .package-card, .contact-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Floating animation for hero cards
function initFloatingCards() {
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.5}s`;
    });
}

// Initialize floating cards when DOM is loaded
document.addEventListener('DOMContentLoaded', initFloatingCards);

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Lazy loading for images (if any are added later)
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized scroll handler
const optimizedScrollHandler = debounce(function() {
    // Add any scroll-based functionality here
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
});

// Service worker registration (for future PWA implementation)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(registrationError => console.log('SW registration failed'));
    });
}