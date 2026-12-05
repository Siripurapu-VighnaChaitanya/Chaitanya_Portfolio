// Menu Icon Navbar
let menuIcon = document.querySelector('#menu-icon');
let navigation = document.querySelector('.navigation');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navigation.classList.toggle('active');
}

// Close menu when a link is clicked
let navLinks = document.querySelectorAll('.navigation a');
navLinks.forEach(link => {
    link.onclick = () => {
        menuIcon.classList.remove('bx-x');
        navigation.classList.remove('active');
    }
}
);

let skills_arr = ["FrontEnd Developer!", "Python Developer!", "Software Developer!"]
let typing = document.querySelector(".typing");
let index = 0;
setInterval(() => {
    typing.innerHTML = `<b>${skills_arr[index]}</b>`
    index = (index + 1) % skills_arr.length
}, 3000);

// Project Card Slideshow
const projectCards = document.querySelectorAll('.project_card_img');

projectCards.forEach(card => {
    const gallery = card.querySelector('.scrollable-gallery');
    if (!gallery) return;

    let intervalId;
    let scrollStep = 0;
    const images = gallery.querySelectorAll('img');
    const imageCount = images.length;

    // No need to slide if only 1 or 0 images
    if (imageCount <= 1) return;

    card.addEventListener('mouseenter', () => {
        // Start slideshow
        intervalId = setInterval(() => {
            const cardWidth = card.clientWidth; // Get current width
            scrollStep++;

            // If we've scrolled past all images, reset
            if (scrollStep >= imageCount) {
                scrollStep = 0;
                gallery.scrollTo({ left: 0, behavior: 'auto' }); // Instant jump back
            } else {
                gallery.scrollTo({ left: scrollStep * cardWidth, behavior: 'smooth' });
            }

        }, 2000); // Change slide every 2 seconds
    });

    card.addEventListener('mouseleave', () => {
        // Stop slideshow and reset to first image
        clearInterval(intervalId);
        scrollStep = 0;
        gallery.scrollTo({ left: 0, behavior: 'smooth' });
    });
});

// Form Submission Popup Logic
const form = document.querySelector('form');
const popup = document.getElementById('popup');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent actual form submission for demo

        // Here you would typically send data to a server
        // For now, just show the popup
        openPopup();

        // Optional: Reset form
        form.reset();
    });
}

function openPopup() {
    popup.classList.add('open-popup');
}

function closePopup() {
    popup.classList.remove('open-popup');
}

// =============================
// Skills Section Animations
// =============================
(function initSkillsAnimations() {
    const skillCards = document.querySelectorAll('.skill_card');
    const profCards = document.querySelectorAll('.prof_card');
    const radarCard = document.querySelector('.radar_card');
    const filterButtons = document.querySelectorAll('.filter_btn');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animateCounter(el, target, duration = 1400) {
        if (!el) return;
        if (prefersReducedMotion) {
            el.textContent = `${target}%`;
            return;
        }
        const startTime = performance.now();
        function step(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = `${Math.round(eased * target)}%`;
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = `${target}%`;
            }
        }
        requestAnimationFrame(step);
    }

    function revealElement(el, delayMs = 0) {
        if (el.dataset.animated === 'true') return;
        el.dataset.animated = 'true';
        setTimeout(() => {
            el.classList.add('in-view');
            const counter = el.querySelector('.skill_percent, .ring_value');
            if (counter) {
                const target = parseInt(counter.dataset.target, 10) || 0;
                animateCounter(counter, target);
            }
        }, prefersReducedMotion ? 0 : delayMs);
    }

    const observerTargets = [...skillCards, ...profCards];
    if (radarCard) observerTargets.push(radarCard);

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const idx = observerTargets.indexOf(entry.target);
                        const delay = (idx % 6) * 80;
                        revealElement(entry.target, delay);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );
        observerTargets.forEach((el) => observer.observe(el));
    } else {
        observerTargets.forEach((el, idx) => revealElement(el, idx * 60));
    }

    // Category filter tabs with replay animation
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            let visibleIndex = 0;

            skillCards.forEach((card) => {
                const match = filter === 'all' || card.dataset.category === filter;
                if (match) {
                    card.classList.remove('is-hidden', 'in-view');
                    card.dataset.animated = 'false';
                    const counter = card.querySelector('.skill_percent');
                    if (counter && !prefersReducedMotion) counter.textContent = '0%';
                    revealElement(card, visibleIndex * 70);
                    visibleIndex++;
                } else {
                    card.classList.add('is-hidden');
                }
            });
        });
    });

    // 3D Magnetic Tilt + Cursor Spotlight
    if (!prefersReducedMotion) {
        [...skillCards, ...profCards].forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mx', `${x}px`);
                card.style.setProperty('--my', `${y}px`);

                const rotateY = ((x / rect.width) - 0.5) * 10;
                const rotateX = ((y / rect.height) - 0.5) * -10;
                card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }
})();