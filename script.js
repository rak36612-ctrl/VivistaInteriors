/* ========================================
   VIVISTA INTERIORS — MAIN JAVASCRIPT
   Premium Interactions & Animations
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // ---- DOM Elements ----
    const splash       = document.getElementById('splash-screen');
    const navbar       = document.getElementById('navbar');
    const navLogo      = document.getElementById('nav-logo');
    const mainContent  = document.getElementById('main-content');
    const mobileBtn    = document.getElementById('mobile-menu-btn');
    const mobileMenu   = document.getElementById('mobile-menu');
    const floatingBtns = document.getElementById('floating-actions');
    const heroSlider   = document.getElementById('hero-slider');

    // ========================================
    // 1. SPLASH SCREEN ANIMATION
    // ========================================
    function initSplash() {
        // After the splash logo animation completes (2.3s), begin transition
        setTimeout(() => {
            // Fade out splash
            splash.classList.add('hidden');

            // Show navbar with logo sliding into position
            setTimeout(() => {
                navbar.classList.add('visible');
                mainContent.classList.add('visible');
            }, 300);

            // Show floating actions after content appears
            setTimeout(() => {
                floatingBtns.classList.add('visible');
            }, 1200);

        }, 2800);
    }

    initSplash();


    // ========================================
    // 2. NAVIGATION — SCROLL BEHAVIOR
    // ========================================
    let lastScrollY = 0;
    let ticking = false;

    function handleNavScroll() {
        const scrollY = window.scrollY;

        if (scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active section tracking
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });

        lastScrollY = scrollY;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(handleNavScroll);
            ticking = true;
        }
    }, { passive: true });


    // ========================================
    // 3. MOBILE MENU
    // ========================================
    mobileBtn.addEventListener('click', () => {
        mobileBtn.classList.toggle('active');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-link, .mobile-cta-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileBtn.classList.remove('active');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });


    // ========================================
    // 4. HERO SLIDER
    // ========================================
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    let currentSlide = 0;
    let slideInterval;

    function goToSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));

        currentSlide = index;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        goToSlide(next);
    }

    function startSlider() {
        slideInterval = setInterval(nextSlide, 5500);
    }

    function resetSlider() {
        clearInterval(slideInterval);
        startSlider();
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const slideIndex = parseInt(dot.dataset.slide);
            goToSlide(slideIndex);
            resetSlider();
        });
    });

    startSlider();


    // ========================================
    // 5. SCROLL ANIMATIONS (Intersection Observer)
    // ========================================
    const animateElements = document.querySelectorAll('[data-animate]');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = el.dataset.delay || 0;

                setTimeout(() => {
                    el.classList.add('animated');
                }, parseInt(delay));

                animationObserver.unobserve(el);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => animationObserver.observe(el));


    // ========================================
    // 6. STAT COUNTER ANIMATION
    // ========================================
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseFloat(el.dataset.count);
                const isDecimal = el.dataset.decimal === 'true';
                const duration = 2000;
                const startTime = performance.now();

                function updateCount(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);

                    // Ease out cubic
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = eased * target;

                    if (isDecimal) {
                        el.textContent = current.toFixed(1);
                    } else {
                        el.textContent = Math.floor(current);
                    }

                    if (progress < 1) {
                        requestAnimationFrame(updateCount);
                    }
                }

                requestAnimationFrame(updateCount);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));


    // ========================================
    // 7. TESTIMONIAL CAROUSEL
    // ========================================
    const track = document.getElementById('testimonial-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const cards = track ? track.querySelectorAll('.testimonial-card') : [];
    let carouselIndex = 0;

    function getCardsPerView() {
        if (window.innerWidth <= 640) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    }

    function updateCarousel() {
        if (!track || cards.length === 0) return;

        const cardsPerView = getCardsPerView();
        const maxIndex = Math.max(0, cards.length - cardsPerView);
        carouselIndex = Math.min(carouselIndex, maxIndex);

        const cardWidth = cards[0].offsetWidth;
        const gap = 24; // matches var(--space-md)
        const offset = carouselIndex * (cardWidth + gap);

        track.style.transform = `translateX(-${offset}px)`;
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            carouselIndex = Math.max(0, carouselIndex - 1);
            updateCarousel();
        });

        nextBtn.addEventListener('click', () => {
            const cardsPerView = getCardsPerView();
            const maxIndex = Math.max(0, cards.length - cardsPerView);
            carouselIndex = Math.min(maxIndex, carouselIndex + 1);
            updateCarousel();
        });

        window.addEventListener('resize', () => {
            updateCarousel();
        });

        // Auto-scroll testimonials
        let testimonialInterval = setInterval(() => {
            const cardsPerView = getCardsPerView();
            const maxIndex = Math.max(0, cards.length - cardsPerView);
            carouselIndex = carouselIndex >= maxIndex ? 0 : carouselIndex + 1;
            updateCarousel();
        }, 4500);

        // Pause on hover
        const carousel = document.getElementById('testimonial-carousel');
        if (carousel) {
            carousel.addEventListener('mouseenter', () => clearInterval(testimonialInterval));
            carousel.addEventListener('mouseleave', () => {
                testimonialInterval = setInterval(() => {
                    const cardsPerView = getCardsPerView();
                    const maxIndex = Math.max(0, cards.length - cardsPerView);
                    carouselIndex = carouselIndex >= maxIndex ? 0 : carouselIndex + 1;
                    updateCarousel();
                }, 4500);
            });
        }
    }


    // ========================================
    // 8. VIDEO PLAY/PAUSE CONTROLS
    // ========================================
    document.querySelectorAll('.video-card').forEach(card => {
        const video = card.querySelector('.video-player');
        const playBtn = card.querySelector('.video-play-btn');
        let isPlaying = false;

        if (!video || !playBtn) return;

        card.addEventListener('click', () => {
            if (isPlaying) {
                video.pause();
                playBtn.classList.remove('playing');
                isPlaying = false;
            } else {
                // Pause all other videos first
                document.querySelectorAll('.video-player').forEach(v => {
                    if (v !== video) {
                        v.pause();
                        v.closest('.video-card').querySelector('.video-play-btn')?.classList.remove('playing');
                    }
                });

                video.play();
                playBtn.classList.add('playing');
                isPlaying = true;
            }
        });

        video.addEventListener('ended', () => {
            playBtn.classList.remove('playing');
            isPlaying = false;
        });
    });


    // ========================================
    // 9. SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });


    // ========================================
    // 10. PARALLAX-LIKE SUBTLE EFFECTS
    // ========================================
    let rafId;

    function subtleParallax() {
        const scrollY = window.scrollY;

        // Parallax on hero content
        const heroContent = document.querySelector('.hero-content');
        if (heroContent && scrollY < window.innerHeight) {
            const parallaxOffset = scrollY * 0.3;
            heroContent.style.transform = `translateY(${parallaxOffset}px)`;
            heroContent.style.opacity = 1 - (scrollY / window.innerHeight) * 0.8;
        }
    }

    window.addEventListener('scroll', () => {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(subtleParallax);
    }, { passive: true });


    // ========================================
    // 11. INSTAGRAM GRID ITEMS — LINK TO IG
    // ========================================
    document.querySelectorAll('.insta-item').forEach(item => {
        item.addEventListener('click', () => {
            window.open('https://www.instagram.com/vivistainteriors/', '_blank');
        });
    });


    // ========================================
    // 12. TOUCH SWIPE FOR TESTIMONIALS (MOBILE)
    // ========================================
    if (track) {
        let touchStartX = 0;
        let touchEndX = 0;

        track.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        track.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    // Swipe left — next
                    const cardsPerView = getCardsPerView();
                    const maxIndex = Math.max(0, cards.length - cardsPerView);
                    carouselIndex = Math.min(maxIndex, carouselIndex + 1);
                } else {
                    // Swipe right — prev
                    carouselIndex = Math.max(0, carouselIndex - 1);
                }
                updateCarousel();
            }
        }, { passive: true });
    }

});
