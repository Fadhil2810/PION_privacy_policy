document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 2. Intersection Observer for Fade-In Animations
    const fadeElements = document.querySelectorAll('.section-fade-in');
    
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    fadeElements.forEach(el => fadeObserver.observe(el));

    // 3. Scroll Spy for Table of Contents
    const sections = document.querySelectorAll('.policy-section');
    const tocLinks = document.querySelectorAll('.toc-list a');

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove active class from all links
                tocLinks.forEach(link => link.classList.remove('active'));
                
                // Add active class to corresponding link
                const activeId = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.toc-list a[href="#${activeId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, {
        root: null,
        threshold: 0.2,
        rootMargin: "-100px 0px -40% 0px"
    });

    sections.forEach(section => scrollSpyObserver.observe(section));

    // 4. Dynamically set scroll-padding-top based on actual navbar height
    const navbar = document.querySelector('.navbar');

    function updateScrollPadding() {
        if (navbar) {
            const navbarHeight = navbar.getBoundingClientRect().height;
            const offset = navbarHeight + 16; // 16px extra breathing room
            document.documentElement.style.scrollPaddingTop = offset + 'px';
        }
    }

    // Run on load
    updateScrollPadding();

    // Re-run if window is resized (navbar height can change on mobile)
    window.addEventListener('resize', updateScrollPadding);
});
