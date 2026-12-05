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

let skills_arr = ["Full Stack Developer!", "Python & FastAPI Developer!", "Frontend Developer!", "Software Developer!"]
let typing = document.querySelector(".typing");
let index = 0;
setInterval(() => {
    typing.innerHTML = `<b>${skills_arr[index]}</b>`
    index = (index + 1) % skills_arr.length
}, 3000);

// Smooth, lag-free scroll for Back-to-Top and anchor navigation
(function initSmoothScroll() {
    const scrollLinks = document.querySelectorAll('.scroll_top_btn, .navigation a[href^="#"], .btn[href^="#"]');
    if (!scrollLinks.length) return;

    let animFrameId = null;

    function getActiveScrollTop() {
        return window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
    }

    function smoothScrollTo(targetY) {
        if (animFrameId) cancelAnimationFrame(animFrameId);
        const startY = getActiveScrollTop();
        const distance = targetY - startY;
        if (Math.abs(distance) < 2) {
            window.scrollTo({ top: targetY, left: 0, behavior: 'auto' });
            return;
        }
        const duration = Math.min(1050, Math.max(550, Math.abs(distance) * 0.35));
        const startTime = performance.now();

        function step(now) {
            const elapsed = now - startTime;
            const t = Math.min(elapsed / duration, 1);
            // Quintic ease-in-out for extra silky acceleration and deceleration
            const eased = t < 0.5
                ? 16 * t * t * t * t * t
                : 1 - Math.pow(-2 * t + 2, 5) / 2;
            window.scrollTo({ top: startY + distance * eased, left: 0, behavior: 'auto' });
            if (t < 1) {
                animFrameId = requestAnimationFrame(step);
            } else {
                animFrameId = null;
            }
        }
        animFrameId = requestAnimationFrame(step);
    }

    const cancelOnUserScroll = () => {
        if (animFrameId) {
            cancelAnimationFrame(animFrameId);
            animFrameId = null;
        }
    };
    window.addEventListener('wheel', cancelOnUserScroll, { passive: true });
    window.addEventListener('touchstart', cancelOnUserScroll, { passive: true });

    scrollLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href || !href.startsWith('#')) return;
            e.preventDefault();
            if (href === '#home' || href === '#') {
                smoothScrollTo(0);
                return;
            }
            const target = document.querySelector(href);
            if (target) {
                const top = target.getBoundingClientRect().top + getActiveScrollTop();
                smoothScrollTo(Math.max(0, top - 20));
            }
        });
    });
})();

// Show "Portfolio" logo only on Hero section (#home), hide when scrolled down
(function initHeaderLogoVisibility() {
    const logo = document.querySelector('.header .logo');
    const hero = document.getElementById('home');
    if (!logo || !hero) return;

    function updateLogoState() {
        const threshold = Math.max(180, hero.offsetHeight * 0.55);
        const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
        if (scrollTop > threshold) {
            logo.classList.add('is-hidden');
        } else {
            logo.classList.remove('is-hidden');
        }
    }

    window.addEventListener('scroll', updateLogoState, { passive: true });
    window.addEventListener('resize', updateLogoState, { passive: true });
    updateLogoState();
})();

// =============================
// Staggered Education Timeline & Section Scroll-Reveal
// =============================
(function initScrollReveals() {
    const eduItems = Array.from(document.querySelectorAll('.edu_item'));

    const revealGroups = [
        { selector: '.about h1', cls: 'scroll-reveal', delay: 0 },
        { selector: '.about .profile', cls: 'scroll-reveal-left', delay: 80 },
        { selector: '.about .about_me_info', cls: 'scroll-reveal-right', delay: 160 },
        { selector: '.mysection .heading', cls: 'scroll-reveal', delay: 0 },
        { selector: '.education_half .journey_sub_heading', cls: 'scroll-reveal-left', delay: 60 },
        { selector: '.certificates_half .journey_sub_heading', cls: 'scroll-reveal-right', delay: 60 },
        { selector: '.cert_boxes', cls: 'scroll-reveal', delay: 120 },
        { selector: '.cert_viewer_col', cls: 'scroll-reveal-right', delay: 180 },
        { selector: '.skills_main_heading', cls: 'scroll-reveal', delay: 0 },
        { selector: '.tech_skills .skills_header_row', cls: 'scroll-reveal', delay: 60 },
        { selector: '.water_orb_stage', cls: 'scroll-reveal', delay: 120 },
        { selector: '.prof_heading', cls: 'scroll-reveal', delay: 60 },
        { selector: '.Latest_projects h1', cls: 'scroll-reveal', delay: 0 },
        { selector: '.galaxy_stage', cls: 'scroll-reveal', delay: 100 },
        { selector: '.contact_info_col', cls: 'scroll-reveal-left', delay: 60 },
        { selector: '.contact_glass_card', cls: 'scroll-reveal-right', delay: 140 }
    ];

    const revealElements = [];
    revealGroups.forEach(({ selector, cls, delay }) => {
        const el = document.querySelector(selector);
        if (!el) return;
        el.classList.add(cls);
        el.dataset.revealDelay = String(delay);
        revealElements.push(el);
    });

    eduItems.forEach((item, idx) => {
        item.dataset.revealDelay = String(idx * 140);
    });

    const allTargets = [...revealElements, ...eduItems];

    function revealItem(el) {
        if (el.dataset.revealed === 'true') return;
        el.dataset.revealed = 'true';
        const delay = parseInt(el.dataset.revealDelay || '0', 10);
        setTimeout(() => {
            el.classList.add('is-revealed');
        }, delay);
    }

    function checkVisibleOnScroll() {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        allTargets.forEach((el) => {
            if (el.dataset.revealed === 'true') return;
            const rect = el.getBoundingClientRect();
            if (rect.top <= vh * 0.94 && rect.bottom >= 0) {
                revealItem(el);
            }
        });
    }

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        revealItem(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.02, rootMargin: '0px 0px -30px 0px' }
        );
        allTargets.forEach((el) => observer.observe(el));
    }

    window.addEventListener('scroll', checkVisibleOnScroll, { passive: true });
    window.addEventListener('resize', checkVisibleOnScroll, { passive: true });
    checkVisibleOnScroll();
})();

// =============================
// Certificates Inline Viewer
// =============================
(function initCertificatesViewer() {
    const certBoxes = document.querySelectorAll('.cert_box');
    const previewImg = document.getElementById('certPreviewImg');
    const previewTitle = document.getElementById('certPreviewTitle');
    const previewIssuer = document.getElementById('certPreviewIssuer');
    const previewDesc = document.getElementById('certPreviewDesc');

    if (!certBoxes.length || !previewImg) return;

    certBoxes.forEach((box) => {
        box.addEventListener('click', () => {
            certBoxes.forEach((b) => b.classList.remove('active'));
            box.classList.add('active');

            previewImg.style.opacity = '0.25';
            setTimeout(() => {
                previewImg.src = box.dataset.img || '';
                previewImg.alt = box.dataset.title || 'Certificate preview';
                previewTitle.textContent = box.dataset.title || '';
                previewIssuer.textContent = box.dataset.issuer || '';
                previewDesc.textContent = box.dataset.desc || '';
                previewImg.style.opacity = '1';
            }, 140);
        });
    });
})();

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
    const skillBubbles = document.querySelectorAll('.skill_bubble');
    const profCards = document.querySelectorAll('.prof_card');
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
            const counter = el.querySelector('.ring_value');
            if (counter) {
                const target = parseInt(counter.dataset.target, 10) || 0;
                animateCounter(counter, target);
            }
        }, prefersReducedMotion ? 0 : delayMs);
    }

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const idx = [...profCards].indexOf(entry.target);
                        revealElement(entry.target, (idx % 4) * 90);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );
        profCards.forEach((el) => observer.observe(el));
    } else {
        profCards.forEach((el, idx) => revealElement(el, idx * 80));
    }

    // Category filter tabs highlight bubbles inside the Water Orb
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            skillBubbles.forEach((bubble) => {
                bubble.classList.remove('is-dimmed', 'is-highlighted');
                if (filter === 'all') return;
                if (bubble.dataset.category === filter) {
                    bubble.classList.add('is-highlighted');
                } else {
                    bubble.classList.add('is-dimmed');
                }
            });
        });
    });

    // 3D Magnetic Tilt + Cursor Spotlight on Professional Cards
    if (!prefersReducedMotion) {
        profCards.forEach((card) => {
            card.addEventListener('mouseenter', () => {
                card.style.transition = 'opacity 0.6s ease, transform 0.08s ease-out, border-color 0.3s ease, box-shadow 0.3s ease';
            });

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
                card.style.transition = 'opacity 0.6s ease, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease';
                card.style.transform = '';
            });
        });
    }
})();

// =============================
// Latest Projects: Galaxy Orbit & Modal
// =============================
(function initGalaxyProjects() {
    const stage = document.getElementById('galaxyStage');
    const planetNodes = document.querySelectorAll('.planet_node');
    const modal = document.getElementById('projectModal');
    if (!stage || !planetNodes.length || !modal) return;

    const PROJECTS = {
        bank: {
            title: 'Bank Management System (Python CLI)',
            stack: 'Python · CLI · File/Data Handling',
            desc: 'Command-line banking application supporting account creation, deposits, withdrawals, balance inquiry, and transaction management.',
            github: 'https://github.com/Siripurapu-VighnaChaitanya/python_projects/blob/master/project2.py',
            images: [
                'Images/LatestProjects/projects_cards/bank_management.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/Command_Line_using_python_bank_management/Screenshot 2026-02-18 122043.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/Command_Line_using_python_bank_management/Screenshot 2026-02-18 122233.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/Command_Line_using_python_bank_management/Screenshot 2026-02-18 122247.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/Command_Line_using_python_bank_management/Screenshot 2026-02-18 122257.png'
            ]
        },
        blog: {
            title: 'FastAPI Blog Application',
            stack: 'Python · FastAPI · HTML/CSS · MySQL',
            desc: 'Full-stack blog platform featuring user authentication, post creation, editing, and database-backed content management.',
            github: 'https://github.com/Siripurapu-VighnaChaitanya/Flask-Blog-App',
            images: [
                'Images/LatestProjects/projects_cards/blog_web_app.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/blog_web_app/Screenshot 2026-02-18 120351.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/blog_web_app/Screenshot 2026-02-18 120403.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/blog_web_app/Screenshot 2026-02-18 120418.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/blog_web_app/Screenshot 2026-02-18 120428.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/blog_web_app/Screenshot 2026-02-18 120453.png'
            ]
        },
        emotion: {
            title: 'Facial Emotion Recognition',
            stack: 'Python · Deep Learning · OpenCV',
            desc: 'Computer vision model that detects human faces and classifies facial expressions in real time.',
            github: 'https://github.com/Siripurapu-VighnaChaitanya/Facial_Emotion_Recognition',
            images: [
                'Images/LatestProjects/projects_cards/facial_emotion.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/facial_emotion_recognition/Screenshot 2026-02-18 122531.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/facial_emotion_recognition/Screenshot 2026-02-18 122838.png'
            ]
        },
        portfolio: {
            title: 'Personal Portfolio Website',
            stack: 'HTML5 · CSS3 · JavaScript',
            desc: 'Interactive developer portfolio showcasing my education timeline, certificates, water-orb technical skills, and galaxy projects.',
            github: 'https://github.com/Siripurapu-VighnaChaitanya/Chaitanya_Portfolio',
            images: [
                'Images/LatestProjects/projects_cards/portfolio.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/portfolio/Screenshot 2026-02-18 123159.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/portfolio/Screenshot 2026-02-18 123214.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/portfolio/Screenshot 2026-02-18 123229.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/portfolio/Screenshot 2026-02-18 123241.png'
            ]
        },
        student: {
            title: 'Student Management System (Python CLI)',
            stack: 'Python · CLI · CRUD',
            desc: 'Terminal-based student record management utility for adding, updating, searching, and deleting student profiles.',
            github: 'https://github.com/Siripurapu-VighnaChaitanya/python_projects/blob/master/project1.py',
            images: [
                'Images/LatestProjects/projects_cards/student_management.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/Command_Line_using_python_student_management/Screenshot 2026-02-18 121816.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/Command_Line_using_python_student_management/Screenshot 2026-02-18 121832.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/Command_Line_using_python_student_management/Screenshot 2026-02-18 121845.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/Command_Line_using_python_student_management/Screenshot 2026-02-18 121909.png'
            ]
        },
        navigator: {
            title: 'Web Navigator AI Agent',
            stack: 'Python · AI Agent · Automation',
            desc: 'Intelligent web navigation agent capable of interpreting tasks and automating browser-level workflows.',
            github: 'https://github.com/Siripurapu-VighnaChaitanya/Web_Navigator_AI_Agent',
            images: [
                'Images/LatestProjects/projects_cards/web_navigator.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/Web_Navigator_AI_Agent/Screenshot 2026-02-18 121138.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/Web_Navigator_AI_Agent/Screenshot 2026-02-18 121153.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/Web_Navigator_AI_Agent/Screenshot 2026-02-18 121228.png',
                'Images/LatestProjects/Project_releted_screenshorts_for_scrolling/Web_Navigator_AI_Agent/Screenshot 2026-02-18 121252.png'
            ]
        }
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const baseRadii = [140, 205, 270, 335, 400, 465];
    const speeds = [0.00042, -0.00033, 0.00027, -0.00022, 0.00018, -0.00014];
    const angles = Array.from(planetNodes).map((n) => parseFloat(n.dataset.angle) || 0);
    let isPaused = false;
    let isStageVisible = true;
    let lastTime = performance.now();

    if ('IntersectionObserver' in window) {
        const stageObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    isStageVisible = entry.isIntersecting;
                    if (isStageVisible) lastTime = performance.now();
                });
            },
            { threshold: 0.01 }
        );
        stageObserver.observe(stage);
    }

    planetNodes.forEach((node) => {
        node.addEventListener('mouseenter', () => { isPaused = true; });
        node.addEventListener('mouseleave', () => { isPaused = false; });
        node.addEventListener('focus', () => { isPaused = true; });
        node.addEventListener('blur', () => { isPaused = false; });
    });

    function positionPlanets(now) {
        const dt = now - lastTime;
        lastTime = now;

        if (isStageVisible) {
            const scaleFactor = Math.min(stage.clientWidth / 1040, 1);

            planetNodes.forEach((node, i) => {
                const orbitIdx = parseInt(node.dataset.orbit, 10) || i;
                if (!isPaused && !prefersReducedMotion) {
                    angles[i] += speeds[orbitIdx] * dt;
                }
                const rx = baseRadii[orbitIdx] * scaleFactor;
                const ry = rx * 0.4;
                const theta = angles[i];
                const x = Math.cos(theta) * rx;
                const y = Math.sin(theta) * ry;
                const depth = (Math.sin(theta) + 1) / 2; // 0 (back) -> 1 (front)
                const nodeScale = 0.84 + depth * 0.28;

                node.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) scale(${nodeScale.toFixed(3)})`;
                node.style.zIndex = depth > 0.5 ? '9' : '4';
                node.style.opacity = (0.72 + depth * 0.28).toFixed(2);
            });
        }

        requestAnimationFrame(positionPlanets);
    }

    requestAnimationFrame(positionPlanets);

    // Modal Gallery & Controls
    const mainImg = document.getElementById('modalMainImg');
    const titleEl = document.getElementById('modalProjectTitle');
    const stackEl = document.getElementById('modalProjectStack');
    const descEl = document.getElementById('modalProjectDesc');
    const githubEl = document.getElementById('modalGithubLink');
    const dotsEl = document.getElementById('modalDots');
    const closeBtn = document.getElementById('modalCloseBtn');
    const prevBtn = document.getElementById('modalPrevBtn');
    const nextBtn = document.getElementById('modalNextBtn');

    let currentImages = [];
    let currentImgIdx = 0;

    function renderModalImage() {
        if (!currentImages.length) return;
        mainImg.src = currentImages[currentImgIdx];
        const dots = dotsEl.querySelectorAll('.modal_dot');
        dots.forEach((d, idx) => d.classList.toggle('active', idx === currentImgIdx));
    }

    function openProjectModal(key) {
        const proj = PROJECTS[key];
        if (!proj) return;

        currentImages = proj.images;
        currentImgIdx = 0;
        titleEl.textContent = proj.title;
        stackEl.textContent = proj.stack;
        descEl.textContent = proj.desc;
        githubEl.href = proj.github;

        dotsEl.innerHTML = '';
        currentImages.forEach((_, idx) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'modal_dot' + (idx === 0 ? ' active' : '');
            dot.setAttribute('aria-label', `Screenshot ${idx + 1}`);
            dot.addEventListener('click', () => {
                currentImgIdx = idx;
                renderModalImage();
            });
            dotsEl.appendChild(dot);
        });

        renderModalImage();
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        isPaused = true;
    }

    function closeProjectModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        isPaused = false;
    }

    planetNodes.forEach((node) => {
        node.addEventListener('click', () => openProjectModal(node.dataset.project));
    });

    closeBtn.addEventListener('click', closeProjectModal);
    prevBtn.addEventListener('click', () => {
        if (!currentImages.length) return;
        currentImgIdx = (currentImgIdx - 1 + currentImages.length) % currentImages.length;
        renderModalImage();
    });
    nextBtn.addEventListener('click', () => {
        if (!currentImages.length) return;
        currentImgIdx = (currentImgIdx + 1) % currentImages.length;
        renderModalImage();
    });
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeProjectModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) closeProjectModal();
    });
})();

// =============================
// 3D Parallax Tilt for Orbital Profile Frame
// =============================
(function initProfileOrbitalTilt() {
    const frames = document.querySelectorAll('.orbital_profile_frame');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!frames.length || prefersReducedMotion) return;

    frames.forEach((frame) => {
        frame.addEventListener('mouseenter', () => {
            frame.style.transition = 'transform 0.08s ease-out';
        });

        frame.addEventListener('mousemove', (e) => {
            const rect = frame.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            const rotateY = x * 14;
            const rotateX = -y * 14;
            frame.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
        });

        frame.addEventListener('mouseleave', () => {
            frame.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
            frame.style.transform = '';
        });
    });
})();

// =============================
// Custom SVG AI Circuit & Chip Background
// (Active ONLY on #home, #about, and #contact_section)
// =============================
(function initAiCircuitSvgBackgrounds() {
    const template = document.getElementById('aiCircuitTemplate');
    const wraps = document.querySelectorAll('.ai_circuit_wrap');
    if (!template || !wraps.length) return;

    const SVG_NS = 'http://www.w3.org/2000/svg';
    const durations = [2.9, 3.6, 4.4, 3.2, 5.1, 4.0, 5.7];

    wraps.forEach((wrap) => {
        const id = wrap.dataset.circuitId || Math.random().toString(36).slice(2, 7);
        const clone = template.content.cloneNode(true);
        const svg = clone.querySelector('.ai_circuit_svg');
        if (!svg) return;

        // Wire unique IDs per SVG instance so masks/gradients work independently
        const spotGrad = svg.querySelector('.pcb_spot_grad');
        const spotMask = svg.querySelector('.pcb_spot_mask');
        const maskRect = spotMask ? spotMask.querySelector('rect') : null;
        const chipStroke = svg.querySelector('.pcb_chip_stroke');
        const glowFilter = svg.querySelector('.pcb_glow_filter');
        const baseLayer = svg.querySelector('.pcb_base_layer');
        const pulseLayer = svg.querySelector('.pcb_pulse_layer');
        const mouseLayer = svg.querySelector('.pcb_mouse_layer');
        const chipOuter = svg.querySelector('.pcb_chip_outer');

        const spotGradId = `pcbSpotGrad-${id}`;
        const spotMaskId = `pcbSpotMask-${id}`;
        const chipStrokeId = `pcbChipStroke-${id}`;
        const glowFilterId = `pcbGlow-${id}`;

        if (spotGrad) spotGrad.id = spotGradId;
        if (spotMask) spotMask.id = spotMaskId;
        if (maskRect) maskRect.setAttribute('fill', `url(#${spotGradId})`);
        if (chipStroke) chipStroke.id = chipStrokeId;
        if (glowFilter) glowFilter.id = glowFilterId;
        if (chipOuter) chipOuter.setAttribute('stroke', `url(#${chipStrokeId})`);

        // Generate electrical pulse paths + mouse illumination clone layer
        if (baseLayer && pulseLayer) {
            const basePaths = baseLayer.querySelectorAll('.pcb_path');
            basePaths.forEach((p, idx) => {
                const pulse = document.createElementNS(SVG_NS, 'path');
                pulse.setAttribute('d', p.getAttribute('d') || '');
                pulse.setAttribute('pathLength', '100');
                pulse.setAttribute('class', 'pcb_pulse');
                const dur = durations[idx % durations.length] + ((idx % 3) * 0.35);
                const delay = -((idx * 0.73) % dur);
                pulse.style.setProperty('--dur', `${dur.toFixed(2)}s`);
                pulse.style.setProperty('--delay', `${delay.toFixed(2)}s`);
                pulseLayer.appendChild(pulse);
            });
        }

        if (baseLayer && mouseLayer) {
            Array.from(baseLayer.children).forEach((child) => {
                mouseLayer.appendChild(child.cloneNode(true));
            });
            mouseLayer.setAttribute('mask', `url(#${spotMaskId})`);
        }

        wrap.appendChild(clone);

        // Subtle mouse-responsive circuit illumination on the parent section
        const section = wrap.parentElement;
        if (!section || !spotGrad) return;

        let rafPending = false;
        let lastX = 0;
        let lastY = 0;

        function updateSpotlight() {
            rafPending = false;
            const ctm = svg.getScreenCTM();
            if (!ctm) return;
            const pt = svg.createSVGPoint();
            pt.x = lastX;
            pt.y = lastY;
            const svgPt = pt.matrixTransform(ctm.inverse());
            spotGrad.setAttribute('cx', svgPt.x.toFixed(1));
            spotGrad.setAttribute('cy', svgPt.y.toFixed(1));
        }

        section.addEventListener('mousemove', (e) => {
            lastX = e.clientX;
            lastY = e.clientY;
            wrap.classList.add('is-hovering');
            if (!rafPending) {
                rafPending = true;
                requestAnimationFrame(updateSpotlight);
            }
        }, { passive: true });

        section.addEventListener('mouseleave', () => {
            wrap.classList.remove('is-hovering');
        });
    });
})();