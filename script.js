document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const links = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlighting
        let current = '';
        document.querySelectorAll('section[id]').forEach(function(section) {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        links.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // Sidebar toggle - expand/collapse
    navToggle.addEventListener('click', function() {
        navbar.classList.toggle('expanded');
        document.body.classList.toggle('expanded-nav');
    });

    // Close sidebar on link click (optional - keeps it collapsed after navigation)
    links.forEach(function(link) {
        link.addEventListener('click', function() {
            navbar.classList.remove('expanded');
            document.body.classList.remove('expanded-nav');
        });
    });

    // Intersection Observer for fade-in animations
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.skill-category, .timeline-item, .achievement-card, .project-card, .resume-column h3').forEach(function(el) {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Typing effect for hero subtitle
    const subtitle = document.querySelector('.hero-subtitle');
    const text = subtitle ? subtitle.textContent : '';
    if (subtitle) {
        subtitle.textContent = '';
        var i = 0;
        function type() {
            if (i < text.length) {
                subtitle.textContent += text.charAt(i);
                i++;
                setTimeout(type, 30);
            }
        }
        setTimeout(type, 500);
    }
});

// Hook for next step to inject ASCII art
window.setAsciiArt = function(ascii) {
    var el = document.getElementById('ascii-art');
    if (el) el.textContent = ascii;
};