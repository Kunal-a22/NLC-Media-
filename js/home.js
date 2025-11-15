// Navbar open/close logic moved from inline script in index.html
(function () {
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const breakpoint = 900; // matches CSS media query

    function closeMenu() {
        if (!navLinks || !navToggle) return;
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('no-scroll');
    }

    function openMenu() {
        if (!navLinks || !navToggle) return;
        navLinks.classList.add('open');
        navToggle.classList.add('open');
        navToggle.setAttribute('aria-expanded', 'true');
        document.body.classList.add('no-scroll');
    }

    function toggleMenu() {
        if (!navLinks || !navToggle) return;
        if (navLinks.classList.contains('open')) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    // Protect in case script loads before DOM (should be loaded at end of body)
    function init() {
        if (!navToggle || !navLinks) return;

        navToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            toggleMenu();
        });

        // Close button inside the drawer
        const navClose = document.getElementById('navClose');
        if (navClose) {
            navClose.addEventListener('click', function (e) {
                e.stopPropagation();
                closeMenu();
            });
        }

        // Close the menu when a nav link is clicked (use event delegation)
        navLinks.addEventListener('click', function (e) {
            if (e.target.tagName === 'A' && window.innerWidth <= breakpoint) {
                closeMenu();
            }
        });

        // Close drawer if resizing to desktop width
        window.addEventListener('resize', function () {
            if (window.innerWidth > breakpoint) closeMenu();
        });

        // Close menu on Escape key or the 'i' key (case-insensitive)
        // but ignore when the user is typing into a form control or contenteditable.
        document.addEventListener('keydown', function (e) {
            const active = document.activeElement;
            const isTyping = active && (
                active.tagName === 'INPUT' ||
                active.tagName === 'TEXTAREA' ||
                active.isContentEditable
            );

            if (isTyping) return; // don't intercept keys while typing

            // Normalize key and handle
            const key = (e.key || '').toString();

            if (key === 'Escape' || key === 'Esc') {
                if (navLinks.classList.contains('open')) closeMenu();
                return;
            }

            if (key.toLowerCase() === 'i') {
                // Only treat 'i' as a close shortcut in mobile/drawer mode
                if (navLinks.classList.contains('open') && window.innerWidth <= breakpoint) {
                    e.preventDefault();
                    closeMenu();
                }
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', function (e) {
            if (window.innerWidth <= breakpoint) {
                if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
                    closeMenu();
                }
            }
        });
    }

    // If DOM already ready (script placed at end of body) init immediately
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();


// hero section
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
let currentIndex = 0;
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach((slide, i) => {
        if (i === index) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });
}

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    showSlide(currentIndex);
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % totalSlides;
    showSlide(currentIndex);
});

// Auto slide every 5 seconds
setInterval(() => {
    currentIndex = (currentIndex + 1) % totalSlides;
    showSlide(currentIndex);
}, 5000);
// hero end

// services
const pills = document.querySelectorAll(".pill");
const cards = document.querySelectorAll(".card");
const constantCard = document.querySelector(".card.constant");

function activateCard(index) {
    cards.forEach(c => {
        if (!c.classList.contains("constant")) {
            c.classList.remove("active");
        }
    });
    pills.forEach(p => p.classList.remove("active"));

    // Only highlight the selected pill, but keep the first service always active
    if (index !== 0) {
        cards[index].classList.add("active");
        pills[index].classList.add("active");
    } else {
        constantCard.classList.add("active");
        pills[0].classList.add("active");
    }
}

// Desktop hover
cards.forEach((card, index) => {
    card.addEventListener("mouseenter", () => {
        if (window.innerWidth > 768 && index !== 0) activateCard(index);
    });
    card.addEventListener("mouseleave", () => {
        if (window.innerWidth > 768 && index !== 0) activateCard(0);
    });
});

// Mobile click
cards.forEach((card, index) => {
    card.addEventListener("click", () => {
        if (window.innerWidth <= 768 && index !== 0) activateCard(index);
    });
});
// services end

// number counter start
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // lower = faster

    const runCounter = (counter) => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = Math.ceil(target / speed);

            if (count < target) {
                counter.innerText = count + increment;
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                runCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
});
// number counter end

// about section
(function () {
    const textPath1 = document.getElementById("spiralText1");
    const textPath2 = document.getElementById("spiralText2");
    const textPath3 = document.getElementById("spiralText3");
    const spiralPath = document.getElementById("spiralPath");
    const spiralSVG = document.querySelector(".spiral-svg");
    const toggleBtn = document.getElementById("toggleBtn");

    if (!spiralPath || !spiralSVG) return;

    let isPlaying = true;
    let lastTime = null;
    let offset = 0;

    function generateSpiralPath(cx, cy, a, b, turns, pointsPerTurn = 400) {
        let d = `M${cx},${cy}`;
        const totalPoints = turns * pointsPerTurn;
        for (let i = 0; i < totalPoints; i++) {
            const theta = i * (2 * Math.PI / pointsPerTurn);
            const r = a + b * theta;
            const x = cx + r * Math.cos(theta);
            const y = cy + r * Math.sin(theta);
            d += ` L${x},${y}`;
        }
        return d;
    }

    function centerSpiral() {
        const wrapper = spiralSVG.parentElement;
        const rect = wrapper.getBoundingClientRect();
        const width = rect.width || 800;
        const height = rect.height || 800;
        const cx = width / 2;
        const cy = height / 2;
        spiralSVG.setAttribute("viewBox", `0 0 ${width} ${height}`);
        const spiralD = generateSpiralPath(cx, cy, 0, Math.min(width, height) / 120, 20);
        spiralPath.setAttribute("d", spiralD);
    }

    setTimeout(centerSpiral, 100);
    window.addEventListener("resize", centerSpiral);

    function animateText(timestamp) {
        if (!lastTime) lastTime = timestamp;
        const delta = timestamp - lastTime;
        lastTime = timestamp;

        if (isPlaying) {
            offset += delta * 0.0005;
            if (offset > 100) offset -= 100;
        }

        if (textPath1) textPath1.setAttribute("startOffset", `${offset}%`);
        if (textPath2) textPath2.setAttribute("startOffset", `${offset - 2.28}%`);
        if (textPath3) textPath3.setAttribute("startOffset", `${offset - 4.56}%`);

        requestAnimationFrame(animateText);
    }
    requestAnimationFrame(animateText);

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            isPlaying = !isPlaying;
            toggleBtn.textContent = isPlaying ? "⏸️ Stop" : "▶️ Play";
        });
    }
})();
// about end