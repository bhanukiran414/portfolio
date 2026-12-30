document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("site-nav");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");
    const year = document.getElementById("year");

    if (year) year.textContent = new Date().getFullYear();

    function closeMenu() {
        nav.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        document.body.classList.remove("menu-open");
    }

    menuToggle.addEventListener("click", function () {
        const open = nav.classList.toggle("open");
        menuToggle.classList.toggle("active", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
        document.body.classList.toggle("menu-open", open);
    });

    navLinks.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 720) closeMenu();
    });

    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(function (element) {
        revealObserver.observe(element);
    });

    const sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            navLinks.forEach(function (link) {
                link.classList.toggle("active", link.dataset.section === entry.target.id);
            });
        });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

    sections.forEach(function (section) {
        sectionObserver.observe(section);
    });

    const glow = document.querySelector(".cursor-glow");
    if (glow && window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener("pointermove", function (event) {
            glow.style.left = event.clientX + "px";
            glow.style.top = event.clientY + "px";
        }, { passive: true });
    }

    const canvas = document.getElementById("particle-canvas");
    const context = canvas.getContext("2d");
    let particles = [];
    let animationFrame;

    function resizeCanvas() {
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(window.innerWidth * pixelRatio);
        canvas.height = Math.floor(window.innerHeight * pixelRatio);
        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        const count = Math.min(55, Math.floor(window.innerWidth / 24));
        particles = Array.from({ length: count }, function () {
            return {
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                vx: (Math.random() - 0.5) * 0.18,
                vy: (Math.random() - 0.5) * 0.18,
                radius: Math.random() * 1.2 + 0.3
            };
        });
    }

    function drawParticles() {
        context.clearRect(0, 0, window.innerWidth, window.innerHeight);
        particles.forEach(function (particle, index) {
            particle.x += particle.vx;
            particle.y += particle.vy;
            if (particle.x < 0 || particle.x > window.innerWidth) particle.vx *= -1;
            if (particle.y < 0 || particle.y > window.innerHeight) particle.vy *= -1;

            context.beginPath();
            context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            context.fillStyle = "rgba(191, 177, 255, 0.55)";
            context.fill();

            for (let next = index + 1; next < particles.length; next++) {
                const other = particles[next];
                const dx = particle.x - other.x;
                const dy = particle.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 110) {
                    context.beginPath();
                    context.moveTo(particle.x, particle.y);
                    context.lineTo(other.x, other.y);
                    context.strokeStyle = "rgba(157, 117, 255," + (0.08 * (1 - distance / 110)) + ")";
                    context.lineWidth = 0.5;
                    context.stroke();
                }
            }
        });
        animationFrame = window.requestAnimationFrame(drawParticles);
    }

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        resizeCanvas();
        drawParticles();
        window.addEventListener("resize", resizeCanvas);
    } else {
        cancelAnimationFrame(animationFrame);
    }
});
