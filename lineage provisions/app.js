/* ══════════════════════════════════════════════════════════════
   LINEAGE PROVISIONS — APP.JS
   Fixed nav scroll effect, mobile toggle, hover parallax
   ══════════════════════════════════════════════════════════════ */

(function () {
    'use strict';

    /* ─── ELEMENTS ─── */
    const nav = document.querySelector('.nav-header');
    const toggle = document.querySelector('.nav-toggle');
    const mobilePanel = document.querySelector('.nav-mobile-panel');
    const productCard = document.querySelector('.product-card');
    const hero = document.querySelector('.hero');
    const navLinks = document.querySelectorAll('[href^="#"]');

    /* ─── FIXED NAV SCROLL EFFECT ─── */
    function updateNavShadow() {
        if (!nav) return;
        if (window.scrollY > 10) {
            nav.classList.add('is-scrolled');
        } else {
            nav.classList.remove('is-scrolled');
        }
    }

    /* ─── MOBILE NAV TOGGLE ─── */
    if (toggle && mobilePanel) {
        toggle.addEventListener('click', function () {
            const isOpen = mobilePanel.classList.toggle('open');
            toggle.classList.toggle('active');
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });
        mobilePanel.querySelectorAll('.nav-link').forEach(function (link) {
            link.addEventListener('click', function () {
                mobilePanel.classList.remove('open');
                toggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    /* ─── PRODUCT CARD HOVER PARALLAX ─── */
    if (productCard) {
        productCard.addEventListener('mousemove', function (e) {
            const rect = productCard.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -4;
            const rotateY = ((x - centerX) / centerX) * 4;
            productCard.style.transform =
                'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
        });
        productCard.addEventListener('mouseleave', function () {
            productCard.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
        });
    }

    /* ─── SMOOTH SCROLL ─── */
    navLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            const href = link.getAttribute('href');
            if (href && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offset = 110;
                    const top = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top: top, behavior: 'smooth' });
                }
            }
        });
    });

    /* ─── SCROLL-TRIGGERED FADE-IN FOR SUB BANNER ─── */
    function revealSubBanner() {
        const inner = document.querySelector('.sub-banner-inner');
        if (!inner || inner.classList.contains('visible')) return;
        const rect = inner.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            inner.classList.add('visible');
        }
    }

    /* ─── SCROLL HANDLER ─── */
    let ticking = false;
    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                updateNavShadow();
                revealSubBanner();
                ticking = false;
            });
            ticking = true;
        }
    });

    /* ─── INIT ─── */
    updateNavShadow();
    revealSubBanner();

    /* ─── SHOWCASE ARROWS ─── */
    const prevBtn = document.querySelector('.showcase-prev');
    const nextBtn = document.querySelector('.showcase-next');
    const showcaseGrid = document.querySelector('.showcase-grid');

    if (prevBtn && showcaseGrid) {
        prevBtn.addEventListener('click', function () {
            showcaseGrid.scrollBy({ left: -320, behavior: 'smooth' });
        });
    }
    if (nextBtn && showcaseGrid) {
        nextBtn.addEventListener('click', function () {
            showcaseGrid.scrollBy({ left: 320, behavior: 'smooth' });
        });
    }

})();
