document.addEventListener('DOMContentLoaded', () => {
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

    // --- 2. Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();

            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (!target) return;

            window.scrollTo({
                top: target.offsetTop - 90,
                behavior: 'smooth'
            });
        });
    });

    // --- 3. Team Portfolio & Bio Logic ---
    const cards = document.querySelectorAll('.team-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const roleId = card.querySelector('.role-id');
            if (roleId) roleId.textContent = roleId.textContent.replace('//', '>>');
        });

        card.addEventListener('mouseleave', () => {
            const roleId = card.querySelector('.role-id');
            if (roleId) roleId.textContent = roleId.textContent.replace('>>', '//');
        });

        card.addEventListener('click', () => {
            cards.forEach(c => c.style.borderColor = 'var(--border)');
            card.style.borderColor = 'var(--accent)';

            const member = card.getAttribute('data-member');
            const targetBio = document.getElementById(`bio-${member}`);

            if (!targetBio) return;

            window.scrollTo({
                top: targetBio.offsetTop - 110,
                behavior: 'smooth'
            });

            targetBio.style.backgroundColor = 'rgba(0, 255, 136, 0.03)';
            setTimeout(() => {
                targetBio.style.backgroundColor = 'transparent';
            }, 1000);
        });
    });

    // --- 4. Comparison UI (A/B) ---
    const abBtn = document.getElementById('toggle-ab');
    const activeWave = document.querySelector('.wave-static.active');

    if (abBtn && activeWave) {
        abBtn.addEventListener('click', () => {
            const isBypassed = activeWave.style.opacity === '0.2';

            activeWave.style.opacity = isBypassed ? '1' : '0.2';
            abBtn.textContent = isBypassed ? 'BYPASS: OFF' : 'BYPASS: ON';
            abBtn.style.color = isBypassed ? 'var(--accent)' : '#777';

            // імітація реле
            abBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                abBtn.style.transform = 'scale(1)';
            }, 100);
        });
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

    // Fake Upload Logic
    const fileInput = document.getElementById('file-input');
    const uploadTrigger = document.getElementById('upload-trigger');
    const progressContainer = document.querySelector('.progress-container');
    const progressBarFill = document.getElementById('progress-bar-fill');
    const progressPercent = document.getElementById('progress-percent');

    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                uploadTrigger.disabled = false;
                uploadTrigger.textContent = `Upload ${e.target.files.length} Files`;
            }
        });
    }

    if (uploadTrigger) {
        uploadTrigger.addEventListener('click', () => {
            uploadTrigger.disabled = true;
            progressContainer.style.display = 'block';
            
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    setTimeout(() => {
                        currentStep = 3;
                        updateStep(3);
                    }, 500);
                }
                progressBarFill.style.width = `${progress}%`;
                progressPercent.textContent = `${Math.round(progress)}%`;
            }, 300);
        });
    }
});
