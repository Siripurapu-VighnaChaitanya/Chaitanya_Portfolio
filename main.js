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

let skills_arr = ["an AI/ML & Software Engineer!", "an AI Automation Engineer!", "a GenAI & RAG Developer!", "a Python & FastAPI Developer!"]
let typing = document.querySelector(".typing");
let index = 1;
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
        const threshold = Math.max(220, hero.offsetHeight - window.innerHeight * 0.55);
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
    const scene3d = document.getElementById('galaxyScene3d');
    const galaxyOrbits = stage ? stage.querySelector('.galaxy_orbits') : null;
    const fxCanvas = document.getElementById('galaxyFxCanvas');
    const planetNodes = document.querySelectorAll('.planet_node');
    const orbitRunners = document.querySelectorAll('.orbit_runner');
    const modal = document.getElementById('projectModal');
    const modalShell = document.getElementById('projectModalShell');
    const modalGlare = document.getElementById('modalCursorGlare');
    const modalGallery = document.getElementById('modalGallery');
    if (!stage || !planetNodes.length || !modal) return;

    const PROJECTS = {
        friday: {
            shortTitle: 'FRIDAY v2.9',
            title: 'FRIDAY v2.9 – 3D AI Voice Assistant',
            category: 'Artificial Intelligence | Desktop & Web Application',
            icon: 'fa-solid fa-microphone-lines',
            accent: '#22d3ee',
            glow: 'rgba(34, 211, 238, 0.34)',
            desc: 'An intelligent desktop and web-based AI assistant featuring a real-time 3D talking avatar, audio-driven lip synchronization, multilingual voice interaction in English, Telugu and Hindi, Windows automation, code generation and real-time information retrieval.',
            tech: ['Python', 'FastAPI', 'JavaScript', 'Three.js', 'WebSockets', 'Groq AI', 'Firebase', 'PyWebView', 'Microsoft Edge TTS', 'HTML5', 'CSS3'],
            github: 'https://github.com/Siripurapu-VighnaChaitanya/Friday_v2.9',
            liveDemo: 'https://friday-ai-wheat.vercel.app/',
            images: ['Images/coverphotos/Neon Cyberpunk AI Hologram Assistant.png']
        },
        habitizer: {
            shortTitle: 'Habitizer',
            title: 'Habitizer – Smart Habit Tracker',
            category: 'Full Stack Development | Productivity',
            icon: 'fa-solid fa-calendar-check',
            accent: '#34d399',
            glow: 'rgba(52, 211, 153, 0.32)',
            desc: 'A modern habit tracking application that helps users build consistent daily routines through interactive calendars, streak tracking, weekly progress reports, monthly habit matrices and visual analytics with personalized user accounts.',
            tech: ['React.js', 'JavaScript', 'Vite', 'Supabase', 'PostgreSQL', 'React Router', 'Google OAuth', 'CSS3', 'SVG'],
            github: 'https://github.com/Siripurapu-VighnaChaitanya/Habitizer',
            liveDemo: 'https://habitizer.vercel.app/',
            images: ['Images/coverphotos/Emerald Habit Tracker in Glass.png']
        },
        documind: {
            shortTitle: 'DocuMind AI v2',
            title: 'DocuMind AI v2 – Intelligent Document Assistant',
            category: 'Generative AI | Document Intelligence',
            icon: 'fa-solid fa-file-lines',
            accent: '#a78bfa',
            glow: 'rgba(167, 139, 250, 0.34)',
            desc: 'An AI-powered document intelligence platform that enables users to upload documents, ask questions and receive context-aware answers with source citations. It supports scanned document recognition, AI-generated summaries, revision notes, interactive quizzes and interview preparation.',
            tech: ['Python', 'FastAPI', 'React.js', 'Vite', 'ChromaDB', 'SQLite', 'RAG', 'Groq AI', 'Google Gemini', 'OCR', 'Computer Vision'],
            github: 'https://github.com/Siripurapu-VighnaChaitanya/DocuMind_v2',
            liveDemo: 'https://docu-mind-v2-five.vercel.app/',
            images: ['Images/coverphotos/Paper transforms into digital intelligence.png']
        },
        portfolio: {
            shortTitle: 'Chaitanya Portfolio',
            title: 'Chaitanya – Personal Developer Portfolio',
            category: 'Frontend Development | Personal Branding',
            icon: 'fa-solid fa-globe',
            accent: '#38bdf8',
            glow: 'rgba(56, 189, 248, 0.32)',
            desc: 'A responsive personal developer portfolio showcasing technical skills, software projects, educational achievements, certifications and professional experience through interactive components, custom animations and a modern user interface.',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'SVG', 'Responsive Web Design', 'Vercel'],
            github: 'https://github.com/Siripurapu-VighnaChaitanya/Chaitanya_Portfolio',
            liveDemo: 'https://chaitanya-portfolio-japan.vercel.app/',
            images: ['Images/coverphotos/Midnight developer portfolio showcase.png']
        },
        materialsync: {
            shortTitle: 'MaterialSync AI',
            title: 'MaterialSync AI – Intelligent Material Code Standardization',
            category: 'Machine Learning | Enterprise Application',
            icon: 'fa-solid fa-cubes',
            accent: '#fbbf24',
            glow: 'rgba(251, 191, 36, 0.3)',
            desc: 'An AI-powered industrial procurement platform that identifies duplicate material records, standardizes inconsistent product descriptions and classifies materials using UNSPSC standards. It combines machine learning, similarity matching and technical specification analysis to improve inventory management across public sector enterprises.',
            tech: ['Python', 'FastAPI', 'React.js', 'Scikit-learn', 'Pandas', 'NumPy', 'SQLite', 'SQLAlchemy', 'TF-IDF', 'NLP', 'Vite'],
            github: 'https://github.com/Siripurapu-VighnaChaitanya/MaterialSync',
            liveDemo: 'https://material-sync.vercel.app/',
            images: ['Images/coverphotos/AI Standardizes Parts Into One Digital Twin.png']
        },
        wondercast: {
            shortTitle: 'WonderCast',
            title: 'WonderCast – Android Screen Mirroring & Remote Control',
            category: 'Android Application | Real-Time Communication',
            icon: 'fa-solid fa-mobile-screen-button',
            accent: '#2dd4bf',
            glow: 'rgba(45, 212, 191, 0.32)',
            desc: 'A mobile screen-sharing and remote control application that enables users to access their Android devices from a laptop browser through temporary PIN-based pairing, real-time screen streaming and user-approved remote interaction.',
            tech: ['Kotlin', 'Jetpack Compose', 'Python', 'FastAPI', 'WebRTC', 'WebSockets', 'JavaScript', 'Android MediaProjection', 'H.264'],
            github: 'https://github.com/Siripurapu-VighnaChaitanya/WonderCast',
            liveDemo: null,
            images: ['Images/coverphotos/Neon Phone-Laptop Screen Mirroring.png']
        },
        noter: {
            shortTitle: 'Noter',
            title: 'Noter – Smart Notes & Checklist App',
            category: 'Mobile Application | Productivity',
            icon: 'fa-solid fa-note-sticky',
            accent: '#fb923c',
            glow: 'rgba(251, 146, 60, 0.3)',
            desc: 'A cross-platform productivity application that helps users create, organize and manage personal notes and interactive checklists. It supports color customization, image and file attachments, user authentication and cloud-based data storage.',
            tech: ['Flutter', 'Dart', 'Firebase Authentication', 'Cloud Firestore', 'Provider', 'Material Design'],
            github: 'https://github.com/Siripurapu-VighnaChaitanya/Noter',
            liveDemo: null,
            images: ['Images/coverphotos/Vibrant 3D Note-Taking App Workspace.png']
        },
        researchpilot: {
            shortTitle: 'ResearchPilot AI',
            title: 'ResearchPilot AI – Autonomous Research Agent',
            category: 'Agentic AI | Multi-Agent Systems',
            icon: 'fa-solid fa-compass',
            accent: '#818cf8',
            glow: 'rgba(129, 140, 248, 0.32)',
            desc: 'An autonomous multi-agent AI research system that breaks complex questions into smaller research tasks, searches the web, evaluates source relevance, compares evidence, identifies contradictions and generates structured research findings with downloadable PDF reports.',
            tech: ['Python', 'Flask', 'Groq AI', 'DuckDuckGo Search', 'Multi-Agent AI', 'NLP', 'JavaScript', 'HTML5', 'CSS3', 'PDF Generation'],
            github: 'https://github.com/Siripurapu-VighnaChaitanya/ResearchPilot_AI_Agent',
            liveDemo: null,
            images: ['Images/coverphotos/Futuristic AI Research Command Centre.png']
        },
        biggym: {
            shortTitle: 'Big Gym',
            title: 'Big Gym – Fitness & Gym Management Platform',
            category: 'Full Stack Development | Fitness & Lifestyle',
            icon: 'fa-solid fa-dumbbell',
            accent: '#f472b6',
            glow: 'rgba(244, 114, 182, 0.32)',
            desc: 'A modern fitness and gym management platform featuring membership plans, trainer profiles, BMI calculation, fitness services and interactive galleries. It includes dedicated member and administrator dashboards with authentication and management interfaces.',
            tech: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Framer Motion', 'GSAP', 'Chart.js'],
            github: 'https://github.com/Siripurapu-VighnaChaitanya/Big_Gym',
            liveDemo: 'https://big-gym.vercel.app/',
            images: ['Images/coverphotos/Cinematic Red-Lit Gym Workout.png']
        }
    };

    const PROJECT_KEYS = Object.keys(PROJECTS);
    let currentProjKey = PROJECT_KEYS[0];

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const baseRadii = [155, 235, 315, 395, 480];
    const speeds = [0.00038, -0.00030, 0.00024, -0.00019, 0.00015];
    const angles = Array.from(planetNodes).map((n) => parseFloat(n.dataset.angle) || 0);
    const runnerAngles = Array.from(orbitRunners).map((r) => parseFloat(r.dataset.angle) || 0);
    let isPaused = false;
    let isStageVisible = true;
    let lastTime = performance.now();

    // Dynamic starfield & drifting stardust canvas behind galaxy orbits
    let fxStars = [];
    let fxCtx = fxCanvas ? fxCanvas.getContext('2d') : null;
    function resizeGalaxyFx() {
        if (!fxCanvas || !fxCtx) return;
        const w = stage.clientWidth || 1100;
        const h = stage.clientHeight || 620;
        fxCanvas.width = w;
        fxCanvas.height = h;
        fxStars = Array.from({ length: 95 }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 0.6 + Math.random() * 1.8,
            a: 0.25 + Math.random() * 0.75,
            tw: 0.001 + Math.random() * 0.003,
            ph: Math.random() * Math.PI * 2,
            hue: Math.random() > 0.72 ? '165, 243, 252' : (Math.random() > 0.5 ? '196, 181, 253' : '255, 255, 255')
        }));
    }
    resizeGalaxyFx();
    window.addEventListener('resize', resizeGalaxyFx, { passive: true });

    // Subtle 3D mouse-tilt depth parallax inside #galaxyStage
    if (scene3d && !prefersReducedMotion) {
        stage.addEventListener('mousemove', (e) => {
            const rect = stage.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            scene3d.style.transform = `perspective(1200px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
        }, { passive: true });
        stage.addEventListener('mouseleave', () => {
            scene3d.style.transform = '';
        });
    }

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
            if (galaxyOrbits) {
                galaxyOrbits.style.setProperty('--orbit-scale', scaleFactor.toFixed(4));
            }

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

            // Traveling glowing signal runners along each orbit path
            orbitRunners.forEach((runner, idx) => {
                const orbitIdx = parseInt(runner.dataset.orbit, 10) || idx;
                if (!prefersReducedMotion) {
                    runnerAngles[idx] += speeds[orbitIdx] * dt * -2.2;
                }
                const rx = baseRadii[orbitIdx] * scaleFactor;
                const ry = rx * 0.4;
                const x = Math.cos(runnerAngles[idx]) * rx;
                const y = Math.sin(runnerAngles[idx]) * ry;
                runner.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px))`;
            });

            // Render twinkling cosmic starfield canvas
            if (fxCtx && fxCanvas) {
                fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
                for (let s = 0; s < fxStars.length; s++) {
                    const st = fxStars[s];
                    const alpha = prefersReducedMotion ? st.a : (0.18 + 0.82 * (0.5 + 0.5 * Math.sin(now * st.tw + st.ph)) * st.a);
                    fxCtx.beginPath();
                    fxCtx.fillStyle = `rgba(${st.hue}, ${alpha.toFixed(3)})`;
                    fxCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
                    fxCtx.fill();
                }
            }
        }

        requestAnimationFrame(positionPlanets);
    }

    requestAnimationFrame(positionPlanets);

    // Modal Gallery & Controls
    const mainImg = document.getElementById('modalMainImg');
    const placeholder = document.getElementById('modalCoverPlaceholder');
    const placeholderIcon = document.getElementById('modalPlaceholderIcon');
    const placeholderTitle = document.getElementById('modalPlaceholderTitle');
    const titleEl = document.getElementById('modalProjectTitle');
    const categoryEl = document.getElementById('modalProjectCategory');
    const descEl = document.getElementById('modalProjectDesc');
    const techChipsEl = document.getElementById('modalTechChips');
    const liveEl = document.getElementById('modalLiveLink');
    const githubEl = document.getElementById('modalGithubLink');
    const indexBadgeEl = document.getElementById('modalIndexBadge');
    const prevProjBtn = document.getElementById('modalPrevProjBtn');
    const nextProjBtn = document.getElementById('modalNextProjBtn');
    const dotsEl = document.getElementById('modalDots');
    const closeBtn = document.getElementById('modalCloseBtn');
    const prevBtn = document.getElementById('modalPrevBtn');
    const nextBtn = document.getElementById('modalNextBtn');

    let currentImages = [];
    let currentImgIdx = 0;

    function renderModalImage() {
        const hasImages = currentImages.length > 0;
        const hasMultiple = currentImages.length > 1;
        if (placeholder) placeholder.classList.toggle('is-hidden', hasImages);
        mainImg.classList.toggle('is-hidden', !hasImages);
        prevBtn.classList.toggle('is-hidden', !hasMultiple);
        nextBtn.classList.toggle('is-hidden', !hasMultiple);
        dotsEl.classList.toggle('is-hidden', !hasMultiple);

        if (!hasImages) {
            mainImg.removeAttribute('src');
            return;
        }
        mainImg.src = currentImages[currentImgIdx];
        const dots = dotsEl.querySelectorAll('.modal_dot');
        dots.forEach((d, idx) => d.classList.toggle('active', idx === currentImgIdx));
    }

    function openProjectModal(key) {
        const proj = PROJECTS[key];
        if (!proj) return;
        currentProjKey = key;
        const projIdx = PROJECT_KEYS.indexOf(key);

        if (modalShell) {
            modalShell.style.setProperty('--proj-accent', proj.accent || '#00e5ff');
            modalShell.style.setProperty('--proj-glow', proj.glow || 'rgba(0, 229, 255, 0.34)');
        }
        if (indexBadgeEl && projIdx >= 0) {
            indexBadgeEl.textContent = `${String(projIdx + 1).padStart(2, '0')} / ${String(PROJECT_KEYS.length).padStart(2, '0')}`;
        }

        // Retrigger smooth cover shine & staggered card text animations on open/switch
        modal.classList.remove('is-revealed');
        if (modalGallery) {
            modalGallery.classList.remove('is-shining');
            void modalGallery.offsetWidth;
            modalGallery.classList.add('is-shining');
        }

        currentImages = Array.isArray(proj.images) ? proj.images : [];
        currentImgIdx = 0;
        titleEl.textContent = proj.title;
        if (categoryEl) categoryEl.textContent = proj.category;
        descEl.textContent = proj.desc;
        githubEl.href = proj.github;

        if (placeholder) {
            placeholder.style.setProperty('--proj-accent', proj.accent || 'rgba(0, 229, 255, 0.65)');
            placeholder.style.setProperty('--proj-glow', proj.glow || 'rgba(0, 229, 255, 0.3)');
        }
        if (placeholderIcon) placeholderIcon.className = proj.icon || 'fa-solid fa-code';
        if (placeholderTitle) placeholderTitle.textContent = proj.shortTitle || proj.title;

        if (techChipsEl) {
            techChipsEl.innerHTML = '';
            (proj.tech || []).forEach((tag) => {
                const chip = document.createElement('span');
                chip.className = 'modal_chip';
                chip.textContent = tag;
                techChipsEl.appendChild(chip);
            });
        }

        if (liveEl) {
            if (proj.liveDemo) {
                liveEl.href = proj.liveDemo;
                liveEl.classList.remove('is-hidden');
                githubEl.classList.remove('is-primary');
            } else {
                liveEl.removeAttribute('href');
                liveEl.classList.add('is-hidden');
                githubEl.classList.add('is-primary');
            }
        }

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
        requestAnimationFrame(() => modal.classList.add('is-revealed'));
        isPaused = true;
    }

    function stepProject(dir) {
        const idx = PROJECT_KEYS.indexOf(currentProjKey);
        const nextIdx = (idx + dir + PROJECT_KEYS.length) % PROJECT_KEYS.length;
        openProjectModal(PROJECT_KEYS[nextIdx]);
    }

    if (prevProjBtn) prevProjBtn.addEventListener('click', () => stepProject(-1));
    if (nextProjBtn) nextProjBtn.addEventListener('click', () => stepProject(1));

    // Interactive 3D tilt + spotlight gleam on the opened project showcase card
    if (modalShell && !prefersReducedMotion) {
        modalShell.addEventListener('mousemove', (e) => {
            const rect = modalShell.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            modalShell.style.transform = `translateY(0) rotateX(${((0.5 - py) * 5).toFixed(2)}deg) rotateY(${((px - 0.5) * 6).toFixed(2)}deg)`;
            if (modalGlare) {
                modalGlare.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
                modalGlare.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
            }
        }, { passive: true });
        modalShell.addEventListener('mouseleave', () => {
            modalShell.style.transform = '';
        });
    }

    function closeProjectModal() {
        modal.classList.remove('open', 'is-revealed');
        modal.setAttribute('aria-hidden', 'true');
        if (modalShell) modalShell.style.transform = '';
        isPaused = false;
    }

    planetNodes.forEach((node) => {
        node.addEventListener('click', () => openProjectModal(node.dataset.project));
    });

    document.querySelectorAll('.galaxy_mobile_pill').forEach((pill) => {
        pill.addEventListener('click', () => openProjectModal(pill.dataset.project));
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
// Apple-Style Scroll-Scrubbed Google Flow Frame Canvas (Two-Beat Reel Hero)
// =============================
(function initHeroFrameSequence() {
    const hero = document.getElementById('home');
    const canvas = document.getElementById('heroWalkCanvas');
    const figureInner = document.querySelector('.studio_figure_inner');
    const beatOne = document.querySelector('.hero_beat_one');
    const beatTwo = document.querySelector('.hero_beat_two');
    const scrollCue = document.querySelector('.hero_scroll_cue');
    if (!hero || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const TOTAL_FRAMES = 93;
    const FRAME_W = 720;
    const FRAME_H = 1280;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frames = new Array(TOTAL_FRAMES);

    let currentFrameFloat = prefersReducedMotion ? TOTAL_FRAMES - 1 : 0;
    let targetFrameFloat = currentFrameFloat;
    let lastDrawnIndex = -1;
    let currentZoom = 1;
    let targetZoom = 1;
    let pointerTiltX = 0;
    let pointerTiltY = 0;
    let rafId = null;

    function clamp01(v) {
        return Math.max(0, Math.min(1, v));
    }

    function framePath(idx) {
        return `Images/hero_frames/frame_${String(idx + 1).padStart(3, '0')}.webp`;
    }

    function syncCanvasResolution() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        const w = Math.max(FRAME_W, Math.round((rect.width || 450) * dpr));
        const h = Math.max(FRAME_H, Math.round((rect.height || 800) * dpr));
        if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
            lastDrawnIndex = -1;
            drawFrame(Math.round(currentFrameFloat));
        }
    }

    function findNearestLoaded(idx) {
        if (frames[idx] && frames[idx].complete && frames[idx].naturalWidth > 0) return frames[idx];
        for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
            const back = idx - offset;
            if (back >= 0 && frames[back] && frames[back].complete && frames[back].naturalWidth > 0) return frames[back];
            const fwd = idx + offset;
            if (fwd < TOTAL_FRAMES && frames[fwd] && frames[fwd].complete && frames[fwd].naturalWidth > 0) return frames[fwd];
        }
        return null;
    }

    function drawFrame(idx) {
        const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, idx));
        const img = findNearestLoaded(clamped);
        if (!img) return;
        const cw = canvas.width;
        const ch = canvas.height;
        const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        const dx = (cw - dw) * 0.5;
        const dy = ch - dh;
        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, dx, dy, dw, dh);
        lastDrawnIndex = clamped;
    }

    function applyVisualTransforms() {
        const isMobile = window.innerWidth <= 1024;
        const zoomTarget = isMobile ? (1 + (currentZoom - 1) * 0.55) : currentZoom;
        if (figureInner) {
            figureInner.style.transform = `scale(${zoomTarget.toFixed(3)})`;
        }
        canvas.style.transform = `perspective(1100px) rotateX(${pointerTiltX.toFixed(2)}deg) rotateY(${pointerTiltY.toFixed(2)}deg)`;
    }

    function tick() {
        const fDiff = targetFrameFloat - currentFrameFloat;
        const zDiff = targetZoom - currentZoom;
        const keepGoing = Math.abs(fDiff) > 0.04 || Math.abs(zDiff) > 0.001;

        if (keepGoing) {
            currentFrameFloat += fDiff * 0.16;
            currentZoom += zDiff * 0.14;
        } else {
            currentFrameFloat = targetFrameFloat;
            currentZoom = targetZoom;
        }

        const nextIdx = Math.round(currentFrameFloat);
        if (nextIdx !== lastDrawnIndex) {
            drawFrame(nextIdx);
        }
        applyVisualTransforms();

        rafId = keepGoing ? requestAnimationFrame(tick) : null;
    }

    function scheduleRender() {
        if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function updateBeats(progress) {
        if (scrollCue) {
            scrollCue.classList.toggle('is-hidden', progress > 0.05);
        }
    }

    function updateScrollTargets() {
        if (prefersReducedMotion) return;
        const maxTravel = Math.max(1, hero.offsetHeight - window.innerHeight);
        const heroTop = -hero.getBoundingClientRect().top;
        const progress = clamp01(heroTop / maxTravel);

        // Smoothly scrub all 93 walking frames while keeping single-slide Hero text steady
        const walkFraction = clamp01(progress / 0.85);
        targetFrameFloat = walkFraction * (TOTAL_FRAMES - 1);
        targetZoom = 1 + walkFraction * 0.02;
        updateBeats(progress);
        scheduleRender();
    }

    function loadFrameIndex(i, drawOnReady) {
        const img = new Image();
        img.decoding = 'async';
        img.src = framePath(i);
        img.onload = () => {
            if (drawOnReady || lastDrawnIndex === -1 || Math.abs(Math.round(currentFrameFloat) - i) <= 1) {
                drawFrame(Math.round(currentFrameFloat));
            }
        };
        frames[i] = img;
    }

    if (prefersReducedMotion) {
        loadFrameIndex(TOTAL_FRAMES - 1, true);
        syncCanvasResolution();
        return;
    }

    loadFrameIndex(0, true);
    loadFrameIndex(TOTAL_FRAMES - 1, false);
    for (let step = 4; step < TOTAL_FRAMES - 1; step += 4) {
        loadFrameIndex(step, false);
    }
    for (let i = 1; i < TOTAL_FRAMES - 1; i++) {
        if (!frames[i]) loadFrameIndex(i, false);
    }

    syncCanvasResolution();
    updateScrollTargets();

    window.addEventListener('scroll', updateScrollTargets, { passive: true });
    window.addEventListener('resize', () => {
        syncCanvasResolution();
        updateScrollTargets();
    }, { passive: true });

    hero.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 1024) return;
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        pointerTiltY = x * 5;
        pointerTiltX = -y * 3;
        applyVisualTransforms();
    }, { passive: true });

    hero.addEventListener('mouseleave', () => {
        pointerTiltX = 0;
        pointerTiltY = 0;
        applyVisualTransforms();
    });

    if (scrollCue) {
        scrollCue.addEventListener('click', () => {
            const maxTravel = Math.max(0, hero.offsetHeight - window.innerHeight);
            const destination = Math.round(maxTravel * 0.85);
            const startY = window.scrollY || document.documentElement.scrollTop || 0;
            const distance = destination - startY;
            const duration = 1400;
            const startTime = performance.now();

            function glide(now) {
                const t = Math.min((now - startTime) / duration, 1);
                const eased = 1 - Math.pow(1 - t, 3);
                window.scrollTo({ top: startY + distance * eased, left: 0, behavior: 'auto' });
                if (t < 1) requestAnimationFrame(glide);
            }
            requestAnimationFrame(glide);
        });
    }
})();
(function initProfileOrbitalTilt() {
    const aboutSection = document.getElementById('about');
    const tiltWrap = document.querySelector('#about .about_carousel_tilt');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!aboutSection || !tiltWrap || prefersReducedMotion) return;

    function resetTilt() {
        tiltWrap.style.transition = 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
        tiltWrap.style.transform = 'rotateX(-6deg)';
    }

    aboutSection.addEventListener('mouseenter', () => {
        tiltWrap.style.transition = 'transform 0.16s ease-out';
    });

    aboutSection.addEventListener('mousemove', (e) => {
        const rect = aboutSection.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateX = -6 - y * 10;
        const rotateY = x * 12;
        tiltWrap.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(${(x * 10).toFixed(1)}px, ${(y * 6).toFixed(1)}px, 0)`;
    }, { passive: true });

    aboutSection.addEventListener('mouseleave', resetTilt);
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