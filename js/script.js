document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const moonIcon = document.getElementById('moon-icon');
    const sunIcon = document.getElementById('sun-icon');
    
    // Check for saved theme preference or use system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateIcons('dark');
    }

    // Toggle theme on click
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateIcons(newTheme);
        });
    }

    function updateIcons(theme) {
        if (!moonIcon || !sunIcon) return;
        if (theme === 'dark') {
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'block';
        } else {
            moonIcon.style.display = 'block';
            sunIcon.style.display = 'none';
        }
    }

    // Auto-update year in footer
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Subtle navbar elevation on scroll
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        const onScroll = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 16);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // Scroll-triggered stagger reveals (respects reduced motion)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const revealGroups = [
            { selector: '.section-title', step: 0 },
            { selector: '.app-card', step: 90 },
            { selector: '.footer-content > div', step: 80 }
        ];

        const targets = [];
        revealGroups.forEach(({ selector, step }) => {
            document.querySelectorAll(selector).forEach((el, idx) => {
                const delay = idx * step;
                el.style.setProperty('--reveal-delay', `${delay}ms`);
                el.dataset.revealDelay = String(delay);
                el.classList.add('reveal-init');
                targets.push(el);
            });
        });

        if (targets.length > 0) {
            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    el.classList.add('reveal-visible');
                    obs.unobserve(el);

                    const delay = parseInt(el.dataset.revealDelay || '0', 10);
                    setTimeout(() => {
                        el.classList.remove('reveal-init', 'reveal-visible');
                        el.style.removeProperty('--reveal-delay');
                    }, 700 + delay);
                });
            }, {
                threshold: 0.12,
                rootMargin: '0px 0px -30px 0px'
            });

            targets.forEach((el) => observer.observe(el));
        }
    }
});
