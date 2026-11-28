/**
 * Applied Computational Mathematics: Interactive Multi-Unit Visualizer
 * Author: Dr. Rishikant Rajdeepak Academic Web Presence
 * Provides interactive simulators for:
 *   - Linear Algebra (2D Matrix Space Transformations & Eigenspaces)
 *   - Multivariable Calculus (Loss Surface Gradient Descent Optimization)
 *   - ODE & Dynamical Systems (Phase Portrait Spiral & Saddle Attractors)
 *   - Vector Field Calculus (Vortex Curl & Divergence Streamlines)
 */

(function () {
    let animationFrames = { mvc: null, ode: null, vc: null };

    // =========================================================================
    // ACM 3-UNIT HORIZONTAL CAROUSEL CONTROLS
    // =========================================================================
    window.scrollAcmCarousel = function (direction) {
        const track = document.getElementById('acm-carousel-track');
        if (!track) return;
        const card = track.querySelector('.acm-unit-card');
        const scrollAmount = card ? (card.offsetWidth + 18) : 320;
        track.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
    };

    window.scrollAcmToCard = function (index) {
        const track = document.getElementById('acm-carousel-track');
        if (!track) return;
        const cards = track.querySelectorAll('.acm-unit-card');
        if (cards[index]) {
            const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
            const targetLeft = Math.min(maxScroll, cards[index].offsetLeft - track.offsetLeft);
            track.scrollTo({ left: targetLeft, behavior: 'smooth' });
        }
    };

    function updateCarouselNav() {
        const track = document.getElementById('acm-carousel-track');
        const prevBtn = document.getElementById('acm-prev-btn');
        const nextBtn = document.getElementById('acm-next-btn');
        const dots = document.querySelectorAll('.acm-carousel-dot');
        if (!track) return;

        const scrollLeft = track.scrollLeft;
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

        if (prevBtn) prevBtn.disabled = scrollLeft <= 6;
        if (nextBtn) nextBtn.disabled = scrollLeft >= maxScroll - 6;

        const card = track.querySelector('.acm-unit-card');
        if (card && dots.length > 0) {
            const cardWidth = card.offsetWidth + 18;
            let activeIdx = Math.min(dots.length - 1, Math.max(0, Math.round(scrollLeft / cardWidth)));
            if (scrollLeft >= maxScroll - 6 && maxScroll > 0) {
                activeIdx = dots.length - 1;
            }
            dots.forEach((dot, idx) => {
                if (idx === activeIdx) dot.classList.add('active');
                else dot.classList.remove('active');
            });
        }
    }

    // Safe fallback for external calls or legacy tabs
    window.showAcmUnit = function (unitId) {
        const unitMap = { 'la': 0, 'mvc': 1, 'ode': 2, 'vc': 3 };
        if (unitMap[unitId] !== undefined) {
            window.scrollAcmToCard(unitMap[unitId]);
        }
    };

    // =========================================================================
    // 1. LINEAR ALGEBRA SIMULATOR (2D Transformation & Eigen-Spectrum)
    // =========================================================================
    const laCanvas = document.getElementById('matrixCanvas');
    let a = 1.0, b = 0.5, c = 0.0, d = 1.0;

    function drawLa() {
        if (!laCanvas) return;
        const ctx = laCanvas.getContext('2d');
        const width = laCanvas.parentElement ? laCanvas.parentElement.clientWidth : 280;
        const height = laCanvas.parentElement ? (laCanvas.parentElement.clientHeight || 140) : 140;
        laCanvas.width = width * (window.devicePixelRatio || 1);
        laCanvas.height = height * (window.devicePixelRatio || 1);
        ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);

        const originX = width / 2;
        const originY = height / 2;
        const unit = 20;

        ctx.clearRect(0, 0, width, height);

        // Transformed Grid
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#e2e8f0';
        const range = 6;
        for (let i = -range; i <= range; i++) {
            const p1x = originX + (a * i + b * (-range)) * unit;
            const p1y = originY - (c * i + d * (-range)) * unit;
            const p2x = originX + (a * i + b * range) * unit;
            const p2y = originY - (c * i + d * range) * unit;
            ctx.beginPath();
            ctx.moveTo(p1x, p1y);
            ctx.lineTo(p2x, p2y);
            ctx.stroke();

            const q1x = originX + (a * (-range) + b * i) * unit;
            const q1y = originY - (c * (-range) + d * i) * unit;
            const q2x = originX + (a * range + b * i) * unit;
            const q2y = originY - (c * range + d * i) * unit;
            ctx.beginPath();
            ctx.moveTo(q1x, q1y);
            ctx.lineTo(q2x, q2y);
            ctx.stroke();
        }

        // Standard Axes
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#94a3b8';
        ctx.beginPath();
        ctx.moveTo(0, originY);
        ctx.lineTo(width, originY);
        ctx.moveTo(originX, 0);
        ctx.lineTo(originX, height);
        ctx.stroke();

        // Basis Vectors
        const iHatX = originX + a * unit;
        const iHatY = originY - c * unit;
        drawVector(ctx, originX, originY, iHatX, iHatY, '#dc2626', 'î');

        const jHatX = originX + b * unit;
        const jHatY = originY - d * unit;
        drawVector(ctx, originX, originY, jHatX, jHatY, '#2563eb', 'ĵ');
    }

    function drawVector(ctx, fromX, fromY, toX, toY, color, label) {
        ctx.lineWidth = 3;
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(fromX, fromY);
        ctx.lineTo(toX, toY);
        ctx.stroke();

        const angle = Math.atan2(toY - fromY, toX - fromX);
        const headlen = 8;
        ctx.beginPath();
        ctx.moveTo(toX, toY);
        ctx.lineTo(toX - headlen * Math.cos(angle - Math.PI / 6), toY - headlen * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(toX - headlen * Math.cos(angle + Math.PI / 6), toY - headlen * Math.sin(angle + Math.PI / 6));
        ctx.fill();

        ctx.font = 'bold 12px monospace';
        ctx.fillText(label, toX + 6, toY - 6);
    }

    function updateLaValues() {
        const sA = document.getElementById('slider-a');
        const sB = document.getElementById('slider-b');
        const sC = document.getElementById('slider-c');
        const sD = document.getElementById('slider-d');
        if (!sA) return;

        a = parseFloat(sA.value);
        b = parseFloat(sB.value);
        c = parseFloat(sC.value);
        d = parseFloat(sD.value);

        const vA = document.getElementById('val-a'); if (vA) vA.textContent = a.toFixed(1);
        const vB = document.getElementById('val-b'); if (vB) vB.textContent = b.toFixed(1);
        const vC = document.getElementById('val-c'); if (vC) vC.textContent = c.toFixed(1);
        const vD = document.getElementById('val-d'); if (vD) vD.textContent = d.toFixed(1);

        const det = a * d - b * c;
        const tr = a + d;
        const disc = tr * tr - 4 * det;

        const detEl = document.getElementById('matrix-det');
        if (detEl) detEl.textContent = det.toFixed(2);

        const eigEl = document.getElementById('matrix-eig');
        if (eigEl) {
            if (disc >= 0) {
                const l1 = (tr + Math.sqrt(disc)) / 2;
                const l2 = (tr - Math.sqrt(disc)) / 2;
                eigEl.textContent = `λ₁=${l1.toFixed(2)}, λ₂=${l2.toFixed(2)}`;
            } else {
                const re = (tr / 2).toFixed(2);
                const im = (Math.sqrt(-disc) / 2).toFixed(2);
                eigEl.textContent = `${re} ± ${im}i`;
            }
        }
        drawLa();
    }

    window.resetMatrix = function () {
        const sA = document.getElementById('slider-a');
        const sB = document.getElementById('slider-b');
        const sC = document.getElementById('slider-c');
        const sD = document.getElementById('slider-d');
        if (sA) sA.value = 1.0;
        if (sB) sB.value = 0.5;
        if (sC) sC.value = 0.0;
        if (sD) sD.value = 1.0;
        updateLaValues();
    };

    window.initLaSim = function () {
        ['slider-a', 'slider-b', 'slider-c', 'slider-d'].forEach(id => {
            const el = document.getElementById(id);
            if (el && !el.dataset.bound) {
                el.addEventListener('input', updateLaValues);
                el.dataset.bound = 'true';
            }
        });
        updateLaValues();
    };

    // =========================================================================
    // 2. MULTIVARIABLE CALCULUS SIMULATOR (Loss Surface Gradient Descent)
    // =========================================================================
    let mvcParticle = { x: -2.2, y: 1.8, history: [] };
    let mvcStep = 0;

    function lossFunction(x, y) {
        return 0.5 * (x * x + 2.2 * y * y) - 0.25 * Math.cos(2.5 * x);
    }
    function gradLoss(x, y) {
        const dfdx = x + 0.625 * Math.sin(2.5 * x);
        const dfdy = 4.4 * y;
        return { dx: dfdx, dy: dfdy };
    }

    window.resetMvcParticle = function () {
        const angles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        const ang = angles[Math.floor(Math.random() * angles.length)] + (Math.random() - 0.5) * 0.4;
        const rad = 2.0 + Math.random() * 0.4;
        mvcParticle = { x: rad * Math.cos(ang), y: rad * Math.sin(ang), history: [] };
        mvcStep = 0;
    };

    window.initMvcSim = function () {
        const canvas = document.getElementById('mvcCanvas');
        if (!canvas) return;
        if (animationFrames.mvc) cancelAnimationFrame(animationFrames.mvc);
        const ctx = canvas.getContext('2d');

        function loop() {
            const width = canvas.parentElement ? canvas.parentElement.clientWidth : 280;
            const height = canvas.parentElement ? (canvas.parentElement.clientHeight || 140) : 140;
            if (canvas.width !== width * (window.devicePixelRatio || 1) || canvas.height !== height * (window.devicePixelRatio || 1)) {
                canvas.width = width * (window.devicePixelRatio || 1);
                canvas.height = height * (window.devicePixelRatio || 1);
            }
            ctx.save();
            ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);

            ctx.clearRect(0, 0, width, height);

            const originX = width / 2;
            const originY = height / 2;
            const scale = Math.min(width, height) / 4.8;

            // Draw Contour Ellipses
            ctx.lineWidth = 1;
            const contourLevels = [0.2, 0.6, 1.2, 2.0, 3.0, 4.2, 5.8];
            contourLevels.forEach((lvl, idx) => {
                const rx = Math.sqrt(2 * lvl) * scale;
                const ry = Math.sqrt(lvl / 1.1) * scale;
                ctx.strokeStyle = `rgba(6, 78, 59, ${0.15 + idx * 0.08})`;
                ctx.beginPath();
                ctx.ellipse(originX, originY, rx, ry, 0, 0, Math.PI * 2);
                ctx.stroke();
            });

            // Center Minimum marker
            ctx.fillStyle = '#064e3b';
            ctx.beginPath();
            ctx.arc(originX, originY, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.font = '10px monospace';
            ctx.fillText('(0, 0)', originX + 7, originY - 5);

            // Gradient Descent Step
            const grad = gradLoss(mvcParticle.x, mvcParticle.y);
            const lr = 0.045;
            const gradNorm = Math.sqrt(grad.dx * grad.dx + grad.dy * grad.dy);

            if (gradNorm > 0.05 && mvcStep < 180) {
                mvcParticle.x -= lr * grad.dx;
                mvcParticle.y -= lr * grad.dy;
                mvcStep++;
                mvcParticle.history.push({
                    x: originX + mvcParticle.x * scale,
                    y: originY - mvcParticle.y * scale
                });
            } else if (mvcStep >= 180 || gradNorm <= 0.05) {
                // Pause and restart
                if (mvcStep === 180) mvcStep = 181;
                else if (mvcStep > 230) window.resetMvcParticle();
                else mvcStep++;
            }

            // Draw Trajectory Trail
            if (mvcParticle.history.length > 1) {
                ctx.lineWidth = 2.5;
                ctx.strokeStyle = '#c2410c';
                ctx.beginPath();
                ctx.moveTo(mvcParticle.history[0].x, mvcParticle.history[0].y);
                for (let i = 1; i < mvcParticle.history.length; i++) {
                    ctx.lineTo(mvcParticle.history[i].x, mvcParticle.history[i].y);
                }
                ctx.stroke();
            }

            // Draw Particle Head
            const px = originX + mvcParticle.x * scale;
            const py = originY - mvcParticle.y * scale;
            ctx.fillStyle = '#ea580c';
            ctx.beginPath();
            ctx.arc(px, py, 5, 0, Math.PI * 2);
            ctx.fill();

            // Draw Gradient Vector Arrow (-∇f)
            const arrowLen = Math.min(24, gradNorm * 7);
            const arrowAngle = Math.atan2(-grad.dy, -grad.dx);
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#0284c7';
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(px + arrowLen * Math.cos(arrowAngle), py - arrowLen * Math.sin(arrowAngle));
            ctx.stroke();

            // Update stats
            const curLoss = lossFunction(mvcParticle.x, mvcParticle.y);
            const statLoss = document.getElementById('mvc-stat-loss');
            if (statLoss) statLoss.textContent = curLoss.toFixed(2);
            const statGrad = document.getElementById('mvc-stat-grad');
            if (statGrad) statGrad.textContent = gradNorm.toFixed(2);
            const statStep = document.getElementById('mvc-stat-step');
            if (statStep) statStep.textContent = Math.min(mvcStep, 180);

            ctx.restore();
            animationFrames.mvc = requestAnimationFrame(loop);
        }
        loop();
    };

    // =========================================================================
    // 3. ODE DYNAMICAL SYSTEMS SIMULATOR (Phase Portrait Spiral Attractor)
    // =========================================================================
    let odeParticles = [];
    window.initOdeSim = function () {
        const canvas = document.getElementById('odeCanvas');
        if (!canvas) return;
        if (animationFrames.ode) cancelAnimationFrame(animationFrames.ode);
        const ctx = canvas.getContext('2d');

        // Spawn particles
        odeParticles = [];
        for (let i = 0; i < 35; i++) {
            const rad = 0.5 + Math.random() * 2.2;
            const theta = Math.random() * Math.PI * 2;
            odeParticles.push({
                x: rad * Math.cos(theta),
                y: rad * Math.sin(theta),
                life: Math.floor(Math.random() * 120),
                maxLife: 150 + Math.floor(Math.random() * 60)
            });
        }

        function loop() {
            const width = canvas.parentElement ? canvas.parentElement.clientWidth : 280;
            const height = canvas.parentElement ? (canvas.parentElement.clientHeight || 140) : 140;
            if (canvas.width !== width * (window.devicePixelRatio || 1) || canvas.height !== height * (window.devicePixelRatio || 1)) {
                canvas.width = width * (window.devicePixelRatio || 1);
                canvas.height = height * (window.devicePixelRatio || 1);
            }
            ctx.save();
            ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);

            ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
            ctx.fillRect(0, 0, width, height);

            const originX = width / 2;
            const originY = height / 2;
            const scale = Math.min(width, height) / 4.8;

            // Stable spiral system: x' = y - 0.2x, y' = -x - 0.2y
            const dt = 0.055;
            odeParticles.forEach(p => {
                const dx = p.y - 0.2 * p.x;
                const dy = -p.x - 0.2 * p.y;
                p.x += dx * dt;
                p.y += dy * dt;
                p.life++;

                const scrX = originX + p.x * scale;
                const scrY = originY - p.y * scale;

                const alpha = Math.max(0, 1 - (p.life / p.maxLife));
                ctx.fillStyle = `rgba(6, 78, 59, ${alpha * 0.85})`;
                ctx.beginPath();
                ctx.arc(scrX, scrY, 2.5, 0, Math.PI * 2);
                ctx.fill();

                if (p.life >= p.maxLife || Math.sqrt(p.x * p.x + p.y * p.y) < 0.1) {
                    const rad = 1.8 + Math.random() * 0.8;
                    const theta = Math.random() * Math.PI * 2;
                    p.x = rad * Math.cos(theta);
                    p.y = rad * Math.sin(theta);
                    p.life = 0;
                }
            });

            // Center equilibrium point
            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(originX, originY, 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.font = '10px monospace';
            ctx.fillText('(0, 0)', originX + 7, originY - 5);

            ctx.restore();
            animationFrames.ode = requestAnimationFrame(loop);
        }
        loop();
    };

    // =========================================================================
    // 4. VECTOR FIELD CALCULUS SIMULATOR (Streamlines & Curl Vortex)
    // =========================================================================
    let vcTracerParticles = [];
    window.initVcSim = function () {
        const canvas = document.getElementById('vcCanvas');
        if (!canvas) return;
        if (animationFrames.vc) cancelAnimationFrame(animationFrames.vc);
        const ctx = canvas.getContext('2d');

        vcTracerParticles = [];
        for (let i = 0; i < 45; i++) {
            const rad = 0.4 + Math.random() * 2.2;
            const theta = Math.random() * Math.PI * 2;
            vcTracerParticles.push({
                x: rad * Math.cos(theta),
                y: rad * Math.sin(theta),
                speed: 0.8 + Math.random() * 0.5,
                hue: Math.random() > 0.5 ? '#0284c7' : '#059669'
            });
        }

        function loop() {
            const width = canvas.parentElement ? canvas.parentElement.clientWidth : 280;
            const height = canvas.parentElement ? (canvas.parentElement.clientHeight || 140) : 140;
            if (canvas.width !== width * (window.devicePixelRatio || 1) || canvas.height !== height * (window.devicePixelRatio || 1)) {
                canvas.width = width * (window.devicePixelRatio || 1);
                canvas.height = height * (window.devicePixelRatio || 1);
            }
            ctx.save();
            ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);

            ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
            ctx.fillRect(0, 0, width, height);

            const originX = width / 2;
            const originY = height / 2;
            const scale = Math.min(width, height) / 4.8;

            // Vector field F = (-y, x) + 0.12*(x, y) (Rotational curl + slight radial expansion)
            const dt = 0.035;
            vcTracerParticles.forEach(p => {
                const r = Math.sqrt(p.x * p.x + p.y * p.y) || 1;
                const fx = -p.y / r + 0.12 * p.x;
                const fy = p.x / r + 0.12 * p.y;

                p.x += fx * dt * p.speed;
                p.y += fy * dt * p.speed;

                const scrX = originX + p.x * scale;
                const scrY = originY - p.y * scale;

                ctx.fillStyle = p.hue;
                ctx.beginPath();
                ctx.arc(scrX, scrY, 2.5, 0, Math.PI * 2);
                ctx.fill();

                if (r > 2.5 || r < 0.2) {
                    const newRad = 0.5 + Math.random() * 0.5;
                    const theta = Math.random() * Math.PI * 2;
                    p.x = newRad * Math.cos(theta);
                    p.y = newRad * Math.sin(theta);
                }
            });

            // Center indicator circles
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(originX, originY, scale * 0.9, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(originX, originY, scale * 1.6, 0, Math.PI * 2);
            ctx.stroke();

            ctx.restore();
            animationFrames.vc = requestAnimationFrame(loop);
        }
        loop();
    };

    // =========================================================================
    // 5. FOURIER SERIES SYNTHESIS (Unit 5: Square Wave Partial Sums)
    // =========================================================================
    window.initFourierSim = function () {
        const canvas = document.getElementById('fourierCanvas');
        if (!canvas) return;
        const slider = document.getElementById('fourier-n-slider');
        const valEl = document.getElementById('fourier-n-val');

        function drawFourier() {
            const N = slider ? parseInt(slider.value) : 5;
            if (valEl) valEl.textContent = N;
            const ctx = canvas.getContext('2d');
            const w = canvas.parentElement ? canvas.parentElement.clientWidth : 280;
            const h = canvas.parentElement ? (canvas.parentElement.clientHeight || 140) : 140;
            const dpr = window.devicePixelRatio || 1;
            canvas.width = w * dpr; canvas.height = h * dpr;
            ctx.save(); ctx.scale(dpr, dpr);
            ctx.clearRect(0, 0, w, h);

            const cy = h / 2, amp = h * 0.32;
            // Center axis
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();

            // Ideal square wave
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)'; ctx.setLineDash([4, 3]);
            ctx.beginPath();
            for (let x = 0; x <= w; x += 2) {
                const t = (x / w) * Math.PI * 2;
                const sq = Math.sin(t) >= 0 ? 1 : -1;
                const y = cy - sq * amp;
                if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.stroke(); ctx.setLineDash([]);

            // Fourier partial sum
            ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 2;
            ctx.beginPath();
            for (let x = 0; x <= w; x += 2) {
                const t = (x / w) * Math.PI * 2;
                let sum = 0;
                for (let n = 1; n <= N; n += 2) {
                    sum += (4 / Math.PI) * Math.sin(n * t) / n;
                }
                const y = cy - sum * amp;
                if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.stroke();
            ctx.restore();
        }

        if (slider && !slider.dataset.bound) {
            slider.addEventListener('input', drawFourier);
            slider.dataset.bound = 'true';
        }
        drawFourier();
    };

    // =========================================================================
    // 6. NUMERICAL METHODS (Unit 6: Newton-Raphson Tangent Convergence)
    // =========================================================================
    window.initNumSim = function () {
        const canvas = document.getElementById('numCanvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const w = canvas.parentElement ? canvas.parentElement.clientWidth : 280;
        const h = canvas.parentElement ? (canvas.parentElement.clientHeight || 140) : 140;
        const dpr = window.devicePixelRatio || 1;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.save(); ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const toX = x => (x / 3.2) * w;
        const toY = y => h * 0.72 - y * (h * 0.14);

        // X-axis
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, toY(0)); ctx.lineTo(w, toY(0)); ctx.stroke();

        // f(x) = x^2 - 2
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
        ctx.beginPath();
        for (let px = 0; px <= w; px += 2) {
            const x = (px / w) * 3.2;
            const y = x * x - 2;
            if (px === 0) ctx.moveTo(px, toY(y)); else ctx.lineTo(px, toY(y));
        }
        ctx.stroke();

        // Newton steps from x0 = 2.6
        let xk = 2.6;
        for (let i = 0; i < 3; i++) {
            const fx = xk * xk - 2;
            const dfx = 2 * xk;
            const xNext = xk - fx / dfx;

            ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
            ctx.beginPath(); ctx.moveTo(toX(xk), toY(0)); ctx.lineTo(toX(xk), toY(fx)); ctx.stroke();
            ctx.setLineDash([]);

            ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(toX(xk), toY(fx)); ctx.lineTo(toX(xNext), toY(0)); ctx.stroke();

            ctx.fillStyle = '#064e3b';
            ctx.beginPath(); ctx.arc(toX(xk), toY(fx), 3, 0, Math.PI * 2); ctx.fill();
            xk = xNext;
        }
        const statEl = document.getElementById('num-stat-xk');
        if (statEl) statEl.textContent = xk.toFixed(4);
        ctx.restore();
    };

    // =========================================================================
    // INITIALIZATION & EVENT BINDINGS
    // =========================================================================
    function initAllSims() {
        if (window.initLaSim) window.initLaSim();
        if (window.initMvcSim) window.initMvcSim();
        if (window.initOdeSim) window.initOdeSim();
        if (window.initVcSim) window.initVcSim();
        if (window.initFourierSim) window.initFourierSim();
        if (window.initNumSim) window.initNumSim();

        const track = document.getElementById('acm-carousel-track');
        if (track && !track.dataset.bound) {
            track.addEventListener('scroll', updateCarouselNav, { passive: true });
            track.dataset.bound = 'true';
            updateCarouselNav();
        }
    }

    // Initialize View
    window.addEventListener('DOMContentLoaded', initAllSims);

    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        initAllSims();
    }

    window.addEventListener('resize', () => {
        if (window.initLaSim) window.initLaSim();
        if (window.initFourierSim) window.initFourierSim();
        if (window.initNumSim) window.initNumSim();
        updateCarouselNav();
    });
})();
