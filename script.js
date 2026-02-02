document.addEventListener('DOMContentLoaded', () => {

    const initLoader = () => {
        const loader = document.getElementById('loader');
        if (!loader) return;

        const MIN_TIME = 2000; // 2 секунди
        const start = performance.now();

        document.body.style.overflow = 'hidden';
 
        const hide = () => {
            const elapsed = performance.now() - start;
            const delay = Math.max(0, MIN_TIME - elapsed);

            setTimeout(() => {
                loader.classList.add('loaded');
                document.body.style.overflow = 'auto';

                setTimeout(() => loader.remove(), 700);
            }, delay);
        };

        // Викликаємо hide, коли вікно повністю завантажиться
        window.addEventListener('load', hide);
        
        // Резервний виклик, якщо подія load затримується (наприклад, важкі картинки)
        setTimeout(hide, MIN_TIME + 1000); 
    };

    // ОБОВ'ЯЗКОВО ВИКЛИКАЄМО ФУНКЦІЮ
    initLoader();

    /* =========================
       HEADER + SCROLL INDICATORS
    ========================= */
    const header = document.getElementById('main-header');
    const headerLine = document.getElementById('headerScrollLine');
    const myBar = document.getElementById('myBar');

    const updateScroll = () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = height > 0 ? (scrollTop / height) * 100 : 0;

        if (header) header.classList.toggle('scrolled', scrollTop > 50);
        if (headerLine) headerLine.style.width = progress + '%';
        if (myBar) myBar.style.width = progress + '%';
    };

    window.addEventListener('scroll', updateScroll);


    /* =========================
       SMOOTH ANCHORS
    ========================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (!target) return;

            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });


    /* =========================
       BYPASS BUTTON
    ========================= */
    const abBtn = document.getElementById('toggle-ab');
    const activeWave = document.querySelector('.wave-static.active');

    if (abBtn && activeWave) {
        abBtn.addEventListener('click', () => {
            const enabled = activeWave.style.opacity !== '0.2';
            activeWave.style.opacity = enabled ? '0.2' : '1';
            abBtn.textContent = enabled ? 'BYPASS: ON' : 'BYPASS: OFF';
            abBtn.style.color = enabled ? '#777' : 'var(--accent)';
        });
    }


    /* =========================
       MANIFESTO (INTERSECTION)
    ========================= */
    const manifesto = document.querySelector('.manifesto-section');
    if (manifesto) {
        manifesto.style.opacity = '0';
        manifesto.style.transform = 'translateY(50px)';
        manifesto.style.transition = 'all 1s ease-out';

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.2 });

        observer.observe(manifesto);
    }


    /* =========================
       PARTICLES (CANVAS)
    ========================= */
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const mouse = { x: null, y: null, radius: 150 };

        window.addEventListener('mousemove', e => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.density = Math.random() * 30 + 1;
                this.vx = (Math.random() - 0.5) * 0.8;
                this.vy = (Math.random() - 0.5) * 0.8;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

                if (mouse.x && mouse.y) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < mouse.radius) {
                        const force = (mouse.radius - dist) / mouse.radius;
                        this.x -= (dx / dist) * force * this.density;
                        this.y -= (dy / dist) * force * this.density;
                    }
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(120,120,120,0.4)';
                ctx.fill();
            }
        }

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            particles = [];

            const count = (canvas.width * canvas.height) / 9000;
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resize);
        resize();
        animate();
    }
});