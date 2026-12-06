// GovaGuard Landing Page - Interactive Enhancements

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe cards (reveal on scroll)
    document.querySelectorAll('.service-card, .practice-card, .principle, .capability, .founder-card, .stat-tile').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${(index % 4) * 0.1}s`;
        observer.observe(card);
    });

    // Observe expertise items
    document.querySelectorAll('.expertise-item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });

    // Terminal typewriter effect
    const terminalLines = document.querySelectorAll('.terminal-line');
    terminalLines.forEach((line, index) => {
        line.style.opacity = '0';
        setTimeout(() => {
            line.style.transition = 'opacity 0.3s ease';
            line.style.opacity = '1';
        }, index * 400);
    });

    // Add glitch effect to logo on hover
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('mouseenter', () => {
            logo.style.animation = 'glitch 0.3s ease';
        });

        logo.addEventListener('animationend', () => {
            logo.style.animation = '';
        });
    }

    // Parallax effect for hero grid
    const gridOverlay = document.querySelector('.grid-overlay');
    if (gridOverlay) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            gridOverlay.style.transform = `translateY(${scrolled * 0.3}px)`;
        });
    }

    // Form validation enhancement
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const inputs = contactForm.querySelectorAll('input, textarea, select');

        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                if (input.value.trim() !== '') {
                    input.style.borderColor = 'var(--color-accent)';
                } else if (input.hasAttribute('required')) {
                    input.style.borderColor = 'var(--color-border)';
                }
            });

            input.addEventListener('focus', () => {
                input.style.borderColor = 'var(--color-primary)';
            });
        });
    }

    // Add active state to nav links based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.color = 'var(--color-text-dim)';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = 'var(--color-primary)';
            }
        });
    });

    // Animate stats on scroll
    const stats = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                animateStats();
            }
        });
    }, { threshold: 0.5 });

    if (stats.length > 0) {
        statsObserver.observe(stats[0].closest('.hero-stats'));
    }

    function animateStats() {
        stats.forEach(stat => {
            const text = stat.textContent;
            if (text.includes('%')) {
                animateNumber(stat, 0, 98, 2000, '%');
            }
        });
    }

    function animateNumber(element, start, end, duration, suffix = '') {
        let startTime = null;

        function animation(currentTime) {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value + suffix;

            if (progress < 1) {
                requestAnimationFrame(animation);
            }
        }

        requestAnimationFrame(animation);
    }
});

// Add CSS for glitch animation
const style = document.createElement('style');
style.textContent = `
    @keyframes glitch {
        0% {
            transform: translate(0);
        }
        20% {
            transform: translate(-2px, 2px);
        }
        40% {
            transform: translate(-2px, -2px);
        }
        60% {
            transform: translate(2px, 2px);
        }
        80% {
            transform: translate(2px, -2px);
        }
        100% {
            transform: translate(0);
        }
    }
`;
document.head.appendChild(style);

// Fill the contact form's source_page field: the page the visitor came from
// (framework pages link to /#contact), falling back to the current path.
document.addEventListener('DOMContentLoaded', function () {
    var source = document.getElementById('source_page');
    if (!source) return;
    var page = window.location.pathname;
    try {
        if (document.referrer) {
            var ref = new URL(document.referrer);
            if (ref.origin === window.location.origin && ref.pathname !== window.location.pathname) {
                page = ref.pathname;
            }
        }
    } catch (e) { /* keep fallback */ }
    source.value = page;
});

// Preselect the contact form's framework dropdown from a ?need= param
// (framework pages link to /?need=c5#contact etc.).
document.addEventListener('DOMContentLoaded', function () {
    var select = document.getElementById('framework');
    if (!select) return;
    var need = new URLSearchParams(window.location.search).get('need');
    if (!need) return;
    for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].value === need) {
            select.value = need;
            break;
        }
    }
});

// Cost estimator: live slider value + a simulated "run" in the terminal on
// submit — the estimate arrives instantly, so the command line shows first,
// staged progress lines play for ~3s, then the result fades in.
document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('est-form');
    if (!form) return;

    var slider = document.getElementById('team');
    var out = document.getElementById('team-output');
    if (slider && out) {
        var render = function () {
            out.textContent = Number(slider.value) >= 300 ? '300+' : slider.value;
        };
        slider.addEventListener('input', render);
        render();
    }

    document.body.addEventListener('htmx:afterSwap', function (evt) {
        if (!evt.target || evt.target.id !== 'est-result') return;
        var body = evt.target.querySelector('.terminal-body');
        if (!body) return;

        // Keep the command line (first child), hide the result until the "run" finishes
        var hidden = [];
        Array.prototype.forEach.call(body.children, function (el, index) {
            if (index === 0) return;
            el.style.display = 'none';
            hidden.push(el);
        });

        var cursorLine = document.createElement('div');
        cursorLine.className = 'terminal-line';
        cursorLine.innerHTML = '<span class="prompt">$</span><span class="cursor">_</span>';
        body.appendChild(cursorLine);

        var steps = [
            { at: 300, icon: '→', cls: 'info', text: 'loading published ranges' },
            { at: 1000, icon: '✓', cls: 'success', text: 'ranges loaded — practice + market data' },
            { at: 1700, icon: '→', cls: 'info', text: 'applying team size and infrastructure offsets' },
            { at: 2400, icon: '→', cls: 'info', text: 'writing estimate…' }
        ];
        // A fresh submit replaces #est-result, disconnecting this body — the
        // isConnected guards keep stale timers from touching the new result.
        var simLines = [cursorLine];
        steps.forEach(function (step) {
            setTimeout(function () {
                if (!body.isConnected) return;
                var line = document.createElement('div');
                line.className = 'terminal-line output';
                var icon = document.createElement('span');
                icon.className = step.cls;
                icon.textContent = step.icon;
                var text = document.createElement('span');
                text.className = 'est-row';
                text.textContent = step.text;
                line.appendChild(icon);
                line.appendChild(text);
                body.insertBefore(line, cursorLine);
                simLines.push(line);
            }, step.at);
        });

        setTimeout(function () {
            if (!body.isConnected) return;
            simLines.forEach(function (line) { line.remove(); });
            hidden.forEach(function (el, index) {
                el.style.opacity = '0';
                el.style.display = '';
                setTimeout(function () {
                    el.style.transition = 'opacity 0.25s ease';
                    el.style.opacity = '1';
                }, index * 100);
            });
        }, 3100);

        // Scroll only if the terminal is out of view (mobile stacks it under the form)
        var rect = evt.target.getBoundingClientRect();
        if (rect.top > window.innerHeight - 160 || rect.top < 90) {
            evt.target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Process timeline: clicking a step number opens its details, closes the
// others and moves the green highlight to that step.
(function () {
    var dots = document.querySelectorAll('.timeline-dot[aria-controls]');
    dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
            var wasOpen = dot.getAttribute('aria-expanded') === 'true';
            dots.forEach(function (other) {
                var panel = document.getElementById(other.getAttribute('aria-controls'));
                var isThis = other === dot;
                other.setAttribute('aria-expanded', String(isThis && !wasOpen));
                if (panel) panel.hidden = !(isThis && !wasOpen);
                other.closest('.timeline-step').classList.toggle('is-active', isThis);
            });
        });
    });
})();
