// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initNavigation();
    initAOS();
    initSwipers();
    initCounters();
    initScrollToTop();
    initLazyLoading();
    initSmoothScroll();
    initShareButtons();
    initReadMore();
});

// ==========================================
// NAVIGATION
// ==========================================

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add scrolled class when scrolling down
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

// ==========================================
// ANIMATE ON SCROLL (AOS)
// ==========================================

function initAOS() {
    AOS.init({
        duration: 1000,
        easing: 'ease-out-cubic',
        once: true,
        offset: 50,
        delay: 0,
    });

    // Refresh AOS on window resize
    window.addEventListener('resize', () => {
        AOS.refresh();
    });
}

// ==========================================
// SWIPER SLIDERS
// ==========================================

function initSwipers() {
    // Configuration for all gallery swipers
    const swiperConfig = {
        loop: true,
        speed: 800,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        keyboard: {
            enabled: true,
        },
        lazy: {
            loadPrevNext: true,
        },
    };

    // Initialize all gallery swipers
    for (let i = 1; i <= 8; i++) {
        const swiper = document.querySelector(`.gallerySwiper${i}`);
        if (swiper) {
            new Swiper(`.gallerySwiper${i}`, swiperConfig);
        }
    }
}

// ==========================================
// COUNTER ANIMATION
// ==========================================

function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Animation speed
    let hasAnimated = false;

    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / speed;
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };

        updateCounter();
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                counters.forEach(counter => {
                    animateCounter(counter);
                });
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, {
        threshold: 0.5
    });

    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

// ==========================================
// SCROLL TO TOP
// ==========================================

function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTop');

    if (!scrollBtn) return;

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });

    // Scroll to top on click
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==========================================
// LAZY LOADING IMAGES
// ==========================================

function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.addEventListener('load', () => {
                        img.classList.add('loaded');
                    });
                    // If image is already cached
                    if (img.complete) {
                        img.classList.add('loaded');
                    }
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        images.forEach(img => {
            img.classList.add('loaded');
        });
    }
}

// ==========================================
// SMOOTH SCROLL
// ==========================================

function initSmoothScroll() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Ignore empty hash or just '#'
            if (href === '#' || href === '') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const navHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================
// SOCIAL SHARE BUTTONS
// ==========================================

function initShareButtons() {
    const shareButtons = document.querySelectorAll('.share-btn');

    shareButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            const pageUrl = encodeURIComponent(window.location.href);
            const pageTitle = encodeURIComponent(document.title);
            const pageDescription = encodeURIComponent('Khám phá vẻ đẹp thiên nhiên Đồng Nai - Nơi thiên nhiên kể chuyện');

            let shareUrl = '';

            if (this.classList.contains('facebook')) {
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;
            } else if (this.classList.contains('twitter')) {
                shareUrl = `https://twitter.com/intent/tweet?url=${pageUrl}&text=${pageTitle}`;
            } else if (this.classList.contains('instagram')) {
                // Instagram doesn't support direct sharing via URL
                // Show a message or copy link to clipboard
                copyToClipboard(window.location.href);
                showNotification('Link đã được sao chép! Hãy dán vào Instagram của bạn.');
                return;
            } else if (this.classList.contains('linkedin')) {
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`;
            }

            if (shareUrl) {
                window.open(shareUrl, 'share-dialog', 'width=800,height=600');
            }
        });
    });
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Copy to clipboard
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).catch(err => {
            console.error('Failed to copy:', err);
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
        } catch (err) {
            console.error('Failed to copy:', err);
        }
        document.body.removeChild(textArea);
    }
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: #2d5016;
        color: white;
        padding: 15px 30px;
        border-radius: 50px;
        box-shadow: 0 4px 16px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideUp 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ==========================================
// READ MORE FUNCTIONALITY
// ==========================================

function initReadMore() {
    const storyContents = document.querySelectorAll('.story-content');

    storyContents.forEach(content => {
        const description = content.querySelector('.story-description');
        const hashtags = content.querySelector('.story-hashtags');

        if (description && hashtags) {
            // Create read more button
            const readMoreBtn = document.createElement('button');
            readMoreBtn.className = 'read-more-btn';
            readMoreBtn.innerHTML = `
                <span>Đọc thêm</span>
                <i class="fas fa-chevron-down"></i>
            `;

            // Insert button after hashtags
            hashtags.after(readMoreBtn);

            // Add click event
            readMoreBtn.addEventListener('click', function() {
                description.classList.toggle('expanded');

                if (description.classList.contains('expanded')) {
                    this.innerHTML = `
                        <span>Thu gọn</span>
                        <i class="fas fa-chevron-up"></i>
                    `;
                } else {
                    this.innerHTML = `
                        <span>Đọc thêm</span>
                        <i class="fas fa-chevron-down"></i>
                    `;
                }

                // Smooth scroll to button after expansion
                setTimeout(() => {
                    this.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 300);
            });
        }
    });
}

// ==========================================
// PARALLAX EFFECT
// ==========================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    // Parallax effect for hero section
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
    }

    // Parallax effect for CTA section background
    const ctaBackground = document.querySelector('.cta-background img');
    if (ctaBackground) {
        const ctaSection = document.querySelector('.cta-section');
        const ctaPosition = ctaSection.getBoundingClientRect();

        if (ctaPosition.top < window.innerHeight && ctaPosition.bottom > 0) {
            const yPos = -(ctaPosition.top - window.innerHeight) * 0.3;
            ctaBackground.style.transform = `translateY(${yPos}px)`;
        }
    }
});

// ==========================================
// ANIMATIONS
// ==========================================

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translate(-50%, 20px);
        }
        to {
            opacity: 1;
            transform: translate(-50%, 0);
        }
    }

    @keyframes slideDown {
        from {
            opacity: 1;
            transform: translate(-50%, 0);
        }
        to {
            opacity: 0;
            transform: translate(-50%, 20px);
        }
    }

    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }

    .pulse {
        animation: pulse 2s infinite;
    }
`;
document.head.appendChild(style);

// ==========================================
// GALLERY LIGHTBOX (Optional Enhancement)
// ==========================================

function initGalleryLightbox() {
    const galleryImages = document.querySelectorAll('.swiper-slide img');

    galleryImages.forEach(img => {
        img.style.cursor = 'pointer';

        img.addEventListener('click', function() {
            // Create lightbox overlay
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox-overlay';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <button class="lightbox-close" aria-label="Close">&times;</button>
                    <img src="${this.src}" alt="${this.alt}">
                    <div class="lightbox-caption">${this.nextElementSibling?.textContent || ''}</div>
                </div>
            `;

            // Add styles
            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.95);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
                animation: fadeIn 0.3s ease;
            `;

            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';

            // Close on click
            const closeBtn = lightbox.querySelector('.lightbox-close');
            closeBtn.addEventListener('click', closeLightbox);

            // Close on overlay click
            lightbox.addEventListener('click', function(e) {
                if (e.target === this) {
                    closeLightbox();
                }
            });

            // Close on ESC key
            const escHandler = (e) => {
                if (e.key === 'Escape') {
                    closeLightbox();
                }
            };
            document.addEventListener('keydown', escHandler);

            function closeLightbox() {
                lightbox.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(lightbox);
                    document.body.style.overflow = '';
                    document.removeEventListener('keydown', escHandler);
                }, 300);
            }
        });
    });

    // Add lightbox styles
    const lightboxStyle = document.createElement('style');
    lightboxStyle.textContent = `
        .lightbox-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
            animation: zoomIn 0.3s ease;
        }

        .lightbox-content img {
            max-width: 100%;
            max-height: 80vh;
            object-fit: contain;
            border-radius: 8px;
            box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        }

        .lightbox-close {
            position: absolute;
            top: -40px;
            right: 0;
            background: none;
            border: none;
            color: white;
            font-size: 40px;
            cursor: pointer;
            transition: transform 0.3s ease;
            padding: 0;
            width: 40px;
            height: 40px;
            line-height: 1;
        }

        .lightbox-close:hover {
            transform: rotate(90deg);
        }

        .lightbox-caption {
            color: white;
            text-align: center;
            margin-top: 15px;
            font-size: 14px;
            opacity: 0.9;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }

        @keyframes zoomIn {
            from {
                transform: scale(0.8);
                opacity: 0;
            }
            to {
                transform: scale(1);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(lightboxStyle);
}

// Initialize lightbox after swipers are loaded
setTimeout(initGalleryLightbox, 1000);

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================

// Debounce function for resize events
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

// Optimized resize handler
window.addEventListener('resize', debounce(() => {
    AOS.refresh();
}, 250));

// ==========================================
// ACCESSIBILITY ENHANCEMENTS
// ==========================================

// Focus management for keyboard navigation
document.addEventListener('keydown', (e) => {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('nav-menu');
        const hamburger = document.getElementById('hamburger');
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
});

// Add focus visible styles
const focusStyle = document.createElement('style');
focusStyle.textContent = `
    *:focus-visible {
        outline: 2px solid #7fb069;
        outline-offset: 2px;
    }

    button:focus-visible,
    a:focus-visible {
        outline: 2px solid #7fb069;
        outline-offset: 2px;
    }
`;
document.head.appendChild(focusStyle);

// ==========================================
// LOADING SCREEN (Optional)
// ==========================================

window.addEventListener('load', () => {
    // Remove loading screen if exists
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }

    // Animate elements on page load
    document.body.classList.add('loaded');
});

// ==========================================
// CONSOLE MESSAGE
// ==========================================

console.log(`
    %c🌿 Đồng Nai Wild - Nơi Thiên Nhiên Kể Chuyện 🌿

    Website developed with ❤️ for nature conservation

    © 2025 Đồng Nai Wild. All rights reserved.

    Protect nature, protect our future! 🌍
`, 'color: #2d5016; font-size: 14px; font-weight: bold;');

// ==========================================
// ERROR HANDLING
// ==========================================

window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
    // You can add error reporting here
});

// ==========================================
// EXPORT FOR MODULE USAGE (if needed)
// ==========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNavigation,
        initAOS,
        initSwipers,
        initCounters,
        initScrollToTop,
        initLazyLoading,
        initSmoothScroll,
        initShareButtons,
    };
}
