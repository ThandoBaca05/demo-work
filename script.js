/* ============================================================
   SR Technologies – Main JavaScript
   Interactivity, animations, and enhanced UX
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // ========================
    // NAVBAR SCROLL EFFECT
    // ========================
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.navbar__link');
    const sections = document.querySelectorAll('section[id]');

    /** Toggle the scrolled class on the navbar based on scroll position */
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    /** Highlight the active nav link based on current scroll position */
    function highlightActiveSection() {
        const scrollPos = window.scrollY + 120;

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach((link) => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Throttled scroll handler
    let scrollTicking = false;
    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(() => {
                handleNavbarScroll();
                highlightActiveSection();
                handleBackToTop();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    }, { passive: true });

    // Initial call
    handleNavbarScroll();


    // ========================
    // MOBILE NAVIGATION TOGGLE
    // ========================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    navToggle.addEventListener('click', () => {
        const isActive = navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', isActive);
        document.body.style.overflow = isActive ? 'hidden' : '';
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });


    // ========================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'));
                const targetPosition = target.offsetTop - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    // ========================
    // SCROLL REVEAL ANIMATIONS
    // ========================
    const revealElements = document.querySelectorAll(
        '.section-header, .about__mission, .service-card, .feature-card, .benefit-card, ' +
        '.porting__step, .porting__req-card, .contact__form-wrap, .contact__info-card, .contact__banking, ' +
        '.stats__item'
    );

    // Add the reveal class to all elements
    revealElements.forEach((el) => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));


    // ========================
    // COUNTER ANIMATION (Stats)
    // ========================
    const statItems = document.querySelectorAll('.stats__item');
    let statsAnimated = false;

    const statsObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !statsAnimated) {
                    statsAnimated = true;
                    animateCounters();
                    statsObserver.disconnect();
                }
            });
        },
        { threshold: 0.5 }
    );

    statItems.forEach((item) => statsObserver.observe(item));

    /** Animate the stat counter numbers from 0 to their target value */
    function animateCounters() {
        statItems.forEach((item) => {
            const target = parseInt(item.getAttribute('data-count'), 10);
            const numberEl = item.querySelector('.stats__number');
            const duration = 2000; // ms
            const start = performance.now();

            function update(currentTime) {
                const elapsed = currentTime - start;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out cubic
                const easedProgress = 1 - Math.pow(1 - progress, 3);
                const currentValue = Math.floor(easedProgress * target);
                numberEl.textContent = currentValue;

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    numberEl.textContent = target;
                }
            }

            requestAnimationFrame(update);
        });
    }


    // ========================
    // HERO PARTICLES
    // ========================
    const particlesContainer = document.getElementById('heroParticles');

    function createParticles() {
        if (!particlesContainer) return;
        const count = window.innerWidth < 768 ? 15 : 30;

        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            const size = Math.random() * 4 + 2;
            const left = Math.random() * 100;
            const delay = Math.random() * 10;
            const duration = Math.random() * 15 + 10;

            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: rgba(0, 230, 118, ${Math.random() * 0.3 + 0.1});
                border-radius: 50%;
                left: ${left}%;
                bottom: -10px;
                animation: particleFloat ${duration}s ease-in-out ${delay}s infinite;
                pointer-events: none;
            `;
            particlesContainer.appendChild(particle);
        }
    }

    createParticles();


    // ========================
    // BACK TO TOP BUTTON
    // ========================
    const backToTopBtn = document.getElementById('backToTop');

    function handleBackToTop() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // ========================
    // CONTACT FORM HANDLING
    // ========================
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const company = document.getElementById('contactCompany').value.trim();
        const service = document.getElementById('contactService').value;
        const message = document.getElementById('contactMessage').value.trim();

        // Basic validation
        if (!name || !email || !message) {
            showFormFeedback('Please fill in all required fields.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showFormFeedback('Please enter a valid email address.', 'error');
            return;
        }

        // Build mailto link with form data
        const subject = encodeURIComponent(`Website Enquiry: ${service || 'General'}`);
        const body = encodeURIComponent(
            `Good day SR Tech team,\n\n` +
            `Please contact me with relation to the below:\n\n` +
            `Name: ${name}\n` +
            `Email: ${email}\n` +
            `Company: ${company || 'N/A'}\n` +
            `Service Interest: ${service || 'Not specified'}\n\n` +
            `Message:\n${message}\n`
        );

        window.location.href = `mailto:info@solidrtech.co.za?subject=${subject}&body=${body}`;
        showFormFeedback('Opening your email client...', 'success');

        // Reset form after a short delay
        setTimeout(() => contactForm.reset(), 2000);
    });

    /** Validate email format */
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    /** Show feedback message in the form area */
    function showFormFeedback(message, type) {
        // Remove existing feedback
        const existingFeedback = contactForm.querySelector('.form-feedback');
        if (existingFeedback) existingFeedback.remove();

        const feedback = document.createElement('div');
        feedback.className = `form-feedback form-feedback--${type}`;
        feedback.textContent = message;
        feedback.style.cssText = `
            padding: 0.75rem 1rem;
            margin-top: 0.5rem;
            border-radius: 8px;
            font-size: 0.875rem;
            font-weight: 500;
            animation: slideUp 0.3s ease;
            ${type === 'error'
                ? 'background: rgba(239,68,68,.15); color: #ef4444; border: 1px solid rgba(239,68,68,.2);'
                : 'background: rgba(0,230,118,.15); color: #00e676; border: 1px solid rgba(0,230,118,.2);'
            }
        `;

        contactForm.appendChild(feedback);

        // Auto-remove after 4 seconds
        setTimeout(() => {
            feedback.style.opacity = '0';
            feedback.style.transition = 'opacity 0.3s';
            setTimeout(() => feedback.remove(), 300);
        }, 4000);
    }


    // ========================
    // COOKIE BANNER
    // ========================
    const cookieBanner = document.getElementById('cookieBanner');
    const cookieAccept = document.getElementById('cookieAccept');
    const cookieDecline = document.getElementById('cookieDecline');

    // Show cookie banner if not previously accepted
    if (!localStorage.getItem('srtech_cookies')) {
        setTimeout(() => cookieBanner.classList.add('visible'), 2000);
    }

    cookieAccept.addEventListener('click', () => {
        localStorage.setItem('srtech_cookies', 'accepted');
        cookieBanner.classList.remove('visible');
    });

    cookieDecline.addEventListener('click', () => {
        localStorage.setItem('srtech_cookies', 'declined');
        cookieBanner.classList.remove('visible');
    });


    // ========================
    // STAGGER DELAY FOR GRID ITEMS
    // ========================
    function addStaggerDelay(selector, baseDelay) {
        const items = document.querySelectorAll(selector);
        items.forEach((item, index) => {
            item.style.transitionDelay = `${index * baseDelay}ms`;
        });
    }

    addStaggerDelay('.service-card', 100);
    addStaggerDelay('.feature-card', 80);
    addStaggerDelay('.benefit-card', 80);
    addStaggerDelay('.porting__step', 120);
    addStaggerDelay('.contact__info-card', 100);


    // ========================
    // KEYBOARD ACCESSIBILITY
    // ========================
    document.addEventListener('keydown', (e) => {
        // Close mobile menu on Escape
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
            navToggle.focus();
        }
    });


    // ========================
    // PREFERS REDUCED MOTION
    // ========================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (prefersReducedMotion.matches) {
        // Disable animations for users who prefer reduced motion
        document.documentElement.style.setProperty('--transition-fast', '0ms');
        document.documentElement.style.setProperty('--transition-normal', '0ms');
        document.documentElement.style.setProperty('--transition-slow', '0ms');

        // Make all reveal elements visible immediately
        document.querySelectorAll('.reveal').forEach((el) => {
            el.classList.add('visible');
            el.style.transition = 'none';
        });

        // Remove particles
        if (particlesContainer) particlesContainer.innerHTML = '';
    }

});
