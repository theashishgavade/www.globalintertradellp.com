/* ============================================================
   GLOBAL INTERTRADE LLP — MAIN JAVASCRIPT
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', function () {

    /* ----------------------------------------------------------
       PRELOADER
    ---------------------------------------------------------- */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => preloader.classList.add('hidden'), 1600);
    }

    /* ----------------------------------------------------------
       NAVBAR SCROLL BEHAVIOUR
    ---------------------------------------------------------- */
    const navbar = document.getElementById('mainNavbar');
    if (navbar) {
        const handleScroll = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
    }

    /* ----------------------------------------------------------
       ACTIVE NAV LINK HIGHLIGHTING
    ---------------------------------------------------------- */
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
        const href = link.getAttribute('href') || '';
        if (href === currentPath || (currentPath === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    /* ----------------------------------------------------------
       SCROLL ANIMATIONS (Intersection Observer)
    ---------------------------------------------------------- */
    const animElements = document.querySelectorAll('.fade-in-up, .fade-in');
    if (animElements.length) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry, idx) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add('visible');
                        }, (entry.target.dataset.delay || 0) * 1);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );
        animElements.forEach(el => observer.observe(el));
    }

    /* ----------------------------------------------------------
       STAGGERED ANIMATIONS FOR GRID CHILDREN
    ---------------------------------------------------------- */
    document.querySelectorAll('[data-stagger]').forEach(container => {
        const children = container.children;
        Array.from(children).forEach((child, i) => {
            child.classList.add('fade-in-up');
            child.dataset.delay = i * 100;
        });
    });

    /* ----------------------------------------------------------
       ANIMATED COUNTERS
    ---------------------------------------------------------- */
    function animateCounter(el) {
        const target = parseInt(el.dataset.target, 10);
        const duration = parseInt(el.dataset.duration || 2000, 10);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const start = performance.now();

        function update(time) {
            const elapsed = time - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            el.textContent = prefix + current.toLocaleString() + suffix;
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    const counterEls = document.querySelectorAll('[data-counter]');
    if (counterEls.length) {
        const counterObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        counterObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );
        counterEls.forEach(el => counterObserver.observe(el));
    }

    /* ----------------------------------------------------------
       BACK TO TOP BUTTON
    ---------------------------------------------------------- */
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            backToTop.classList.toggle('visible', window.scrollY > 400);
        }, { passive: true });
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ----------------------------------------------------------
       HERO PARALLAX (subtle)
    ---------------------------------------------------------- */
    const heroBg = document.querySelector('.hero-bg-gradient');
    const heroGlow = document.querySelector('.hero-glow');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            heroBg.style.transform = `translateY(${y * 0.3}px)`;
            if (heroGlow) heroGlow.style.transform = `translateY(calc(-50% + ${y * 0.15}px))`;
        }, { passive: true });
    }

    /* ----------------------------------------------------------
       PRODUCT SEARCH / FILTER (products page)
    ---------------------------------------------------------- */
    const searchInput = document.getElementById('productSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            const query = this.value.toLowerCase().trim();
            const cards = document.querySelectorAll('[data-product-card]');
            cards.forEach(card => {
                const name = (card.dataset.productName || '').toLowerCase();
                const category = (card.dataset.category || '').toLowerCase();
                const visible = name.includes(query) || category.includes(query) || query === '';
                card.closest('[data-product-wrapper]').style.display = visible ? '' : 'none';
            });
        });
    }

    /* ----------------------------------------------------------
       INQUIRY FORM VALIDATION & SUBMISSION
    ---------------------------------------------------------- */
    const inquiryForms = document.querySelectorAll('[data-inquiry-form]');
    inquiryForms.forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!this.checkValidity()) {
                this.reportValidity();
                return;
            }
            // Collect data
            const data = {};
            new FormData(this).forEach((val, key) => { data[key] = val; });

            const btn = this.querySelector('[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
            btn.disabled = true;

            // Simulate submission (replace with actual endpoint)
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check me-2"></i>Inquiry Sent!';
                btn.classList.add('btn-success');
                this.reset();
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.remove('btn-success');
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    });

    /* ----------------------------------------------------------
       TOOLTIP INITIALIZATION (Bootstrap)
    ---------------------------------------------------------- */
    const tooltipEls = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    tooltipEls.forEach(el => new bootstrap.Tooltip(el));

    /* ----------------------------------------------------------
       DROPDOWN HOVER ON DESKTOP
    ---------------------------------------------------------- */
    if (window.innerWidth > 991) {
        document.querySelectorAll('.navbar .dropdown').forEach(dropdown => {
            dropdown.addEventListener('mouseenter', function () {
                const menu = this.querySelector('.dropdown-menu');
                if (menu) menu.classList.add('show');
                this.querySelector('.dropdown-toggle').setAttribute('aria-expanded', 'true');
            });
            dropdown.addEventListener('mouseleave', function () {
                const menu = this.querySelector('.dropdown-menu');
                if (menu) menu.classList.remove('show');
                this.querySelector('.dropdown-toggle').setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ----------------------------------------------------------
       SMOOTH SCROLL FOR ANCHOR LINKS
    ---------------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    /* ----------------------------------------------------------
       INDUSTRY FILTER (industries page)
    ---------------------------------------------------------- */
    const industryFilters = document.querySelectorAll('[data-industry-filter]');
    if (industryFilters.length) {
        industryFilters.forEach(btn => {
            btn.addEventListener('click', function () {
                const filter = this.dataset.industryFilter;
                industryFilters.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                document.querySelectorAll('[data-industry]').forEach(card => {
                    const match = filter === 'all' || card.dataset.industry === filter;
                    card.style.display = match ? '' : 'none';
                });
            });
        });
    }

    /* ----------------------------------------------------------
       MOBILE MENU CLOSE ON LINK CLICK
    ---------------------------------------------------------- */
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse) {
        document.querySelectorAll('.navbar-nav .nav-link:not(.dropdown-toggle)').forEach(link => {
            link.addEventListener('click', () => {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) bsCollapse.hide();
            });
        });
    }

    /* ----------------------------------------------------------
       TESTIMONIAL CAROUSEL AUTO-PLAY (no external lib)
    ---------------------------------------------------------- */
    // Bootstrap's built-in carousel handles this via data attributes

    console.log('Global Intertrade LLP — Website loaded successfully.');
});