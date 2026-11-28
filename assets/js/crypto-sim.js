/**
 * Cryptography: Interactive Multi-Unit Carousel Visualizers for teaching.html
 */
(function () {
    window.scrollCryptoCarousel = function (direction) {
        const track = document.getElementById('crypto-carousel-track');
        if (!track) return;
        const card = track.querySelector('.acm-unit-card');
        const scrollAmount = card ? (card.offsetWidth + 18) : 320;
        track.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
    };

    window.scrollCryptoToCard = function (index) {
        const track = document.getElementById('crypto-carousel-track');
        if (!track) return;
        const cards = track.querySelectorAll('.acm-unit-card');
        if (cards[index]) {
            const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
            const targetLeft = Math.min(maxScroll, cards[index].offsetLeft - track.offsetLeft);
            track.scrollTo({ left: targetLeft, behavior: 'smooth' });
        }
    };

    function updateCryptoNav() {
        const track = document.getElementById('crypto-carousel-track');
        const prevBtn = document.getElementById('crypto-prev-btn');
        const nextBtn = document.getElementById('crypto-next-btn');
        const dots = document.querySelectorAll('.crypto-carousel-dot');
        if (!track) return;

        const scrollLeft = track.scrollLeft;
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

        if (prevBtn) prevBtn.disabled = scrollLeft <= 6;
        if (nextBtn) nextBtn.disabled = scrollLeft >= maxScroll - 6;

        const card = track.querySelector('.acm-unit-card');
        if (card && dots.length > 0) {
            const cardWidth = card.offsetWidth + 18;
            let activeIdx = Math.min(dots.length - 1, Math.max(0, Math.round(scrollLeft / cardWidth)));
            if (scrollLeft >= maxScroll - 6 && maxScroll > 0) activeIdx = dots.length - 1;
            dots.forEach((dot, idx) => {
                if (idx === activeIdx) dot.classList.add('active');
                else dot.classList.remove('active');
            });
        }
    }

    function setupCv(id) {
        const cv = document.getElementById(id);
        if (!cv) return null;
        const w = (cv.parentElement && cv.parentElement.clientWidth) || 280;
        const h = (cv.parentElement && cv.parentElement.clientHeight) || 140;
        const dpr = window.devicePixelRatio || 1;
        cv.width = w * dpr;
        cv.height = h * dpr;
        const ctx = cv.getContext('2d');
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);
        return { ctx, w, h };
    }

    // Unit 1: Modular Clock Multiplication Web (x -> k*x mod m)
    window.drawCryptoU1 = function () {
        const s = setupCv('cryptoU1Canvas');
        if (!s) return;
        const { ctx, w, h } = s;
        const m = parseInt(document.getElementById('crypto-u1-m')?.value || 17);
        const mEl = document.getElementById('crypto-u1-m-val');
        if (mEl) mEl.textContent = m;
        const ox = w / 2, oy = h / 2, r = Math.min(w, h) * 0.4;

        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(ox, oy, r, 0, Math.PI * 2); ctx.stroke();

        const pts = [];
        for (let i = 0; i < m; i++) {
            const ang = -Math.PI / 2 + (2 * Math.PI * i) / m;
            pts.push([ox + r * Math.cos(ang), oy + r * Math.sin(ang)]);
        }

        ctx.strokeStyle = 'rgba(146, 64, 14, 0.45)'; ctx.lineWidth = 1.2;
        for (let i = 0; i < m; i++) {
            const j = (3 * i) % m;
            ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke();
        }
        pts.forEach(([px, py]) => {
            ctx.fillStyle = '#92400e';
            ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();
    };

    // Unit 2: Elliptic Curve y^2 = x^3 - 2x + 2 + Chord P + Q = R
    window.drawCryptoU2 = function () {
        const s = setupCv('cryptoU2Canvas');
        if (!s) return;
        const { ctx, w, h } = s;
        const a = parseFloat(document.getElementById('crypto-u2-a')?.value || -2);
        const aEl = document.getElementById('crypto-u2-a-val');
        if (aEl) aEl.textContent = a.toFixed(1);

        const ox = w * 0.42, oy = h / 2, sc = 26;
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();

        ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 2;
        for (const sign of [1, -1]) {
            ctx.beginPath();
            let started = false;
            for (let px = 0; px <= w; px += 2) {
                const x = (px - ox) / sc;
                const rhs = x * x * x + a * x + 2;
                if (rhs >= 0) {
                    const y = sign * Math.sqrt(rhs);
                    const py = oy - y * sc;
                    if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
                } else {
                    started = false;
                }
            }
            ctx.stroke();
        }

        // Secant line illustration through two points on curve if valid
        const x1 = -0.8, rhs1 = x1 * x1 * x1 + a * x1 + 2;
        const x2 = 1.2, rhs2 = x2 * x2 * x2 + a * x2 + 2;
        if (rhs1 > 0 && rhs2 > 0) {
            const y1 = Math.sqrt(rhs1), y2 = -Math.sqrt(rhs2);
            const m = (y2 - y1) / (x2 - x1);
            const x3 = m * m - x1 - x2, y3 = -(y1 + m * (x3 - x1));
            ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(ox + (x1 - 0.8) * sc, oy - (y1 + m * (-0.8)) * sc);
            ctx.lineTo(ox + (x3 + 0.6) * sc, oy - (-y3 + m * 0.6) * sc);
            ctx.stroke();
            [[x1, y1, '#0284c7'], [x2, y2, '#0284c7'], [x3, y3, '#dc2626']].forEach(([px, py, col]) => {
                ctx.fillStyle = col;
                ctx.beginPath(); ctx.arc(ox + px * sc, oy - py * sc, 3.8, 0, Math.PI * 2); ctx.fill();
            });
        }
        ctx.restore();
    };

    // Unit 3: Birthday Collision Curve P(coll) = 1 - exp(-k^2 / (2N))
    window.drawCryptoU3 = function () {
        const s = setupCv('cryptoU3Canvas');
        if (!s) return;
        const { ctx, w, h } = s;
        const oy = h - 18, padX = 18;
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(padX, oy); ctx.lineTo(w - 10, oy); ctx.moveTo(padX, 12); ctx.lineTo(padX, oy); ctx.stroke();

        // 50% threshold line
        const y50 = oy - 0.5 * (oy - 16);
        ctx.strokeStyle = 'rgba(220,38,38,0.4)'; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(padX, y50); ctx.lineTo(w - 10, y50); ctx.stroke(); ctx.setLineDash([]);

        // N = 365 curve for k in [0, 70]
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let px = padX; px <= w - 10; px += 2) {
            const k = ((px - padX) / (w - padX - 10)) * 70;
            const p = 1 - Math.exp(-(k * (k - 1)) / (2 * 365));
            const py = oy - Math.max(0, p) * (oy - 16);
            if (px === padX) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // k=23 marker
        const kx = padX + (23 / 70) * (w - padX - 10);
        ctx.fillStyle = '#dc2626';
        ctx.beginPath(); ctx.arc(kx, y50, 4, 0, Math.PI * 2); ctx.fill();
        ctx.font = '10px monospace'; ctx.fillText('k=23 (50.7%)', kx + 6, y50 - 4);
        ctx.restore();
    };

    // Unit 4: Binary Shannon Entropy H2(p)
    window.drawCryptoU4 = function () {
        const s = setupCv('cryptoU4Canvas');
        if (!s) return;
        const { ctx, w, h } = s;
        const pSel = parseFloat(document.getElementById('crypto-u4-p')?.value || 0.5);
        const pEl = document.getElementById('crypto-u4-p-val');
        if (pEl) pEl.textContent = pSel.toFixed(2);
        const hEl = document.getElementById('crypto-u4-h-val');

        const oy = h - 18, padX = 18;
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(padX, oy); ctx.lineTo(w - 10, oy); ctx.moveTo(padX, 12); ctx.lineTo(padX, oy); ctx.stroke();

        const H2 = p => (p <= 0 || p >= 1) ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
        ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let px = padX; px <= w - 10; px += 2) {
            const p = (px - padX) / (w - padX - 10);
            const py = oy - H2(p) * (oy - 18);
            if (px === padX) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const hp = H2(pSel);
        if (hEl) hEl.textContent = hp.toFixed(2);
        const mx = padX + pSel * (w - padX - 10), my = oy - hp * (oy - 18);
        ctx.fillStyle = '#064e3b';
        ctx.beginPath(); ctx.arc(mx, my, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    };

    function initCryptoSims() {
        window.drawCryptoU1();
        window.drawCryptoU2();
        window.drawCryptoU3();
        window.drawCryptoU4();

        const track = document.getElementById('crypto-carousel-track');
        if (track && !track.dataset.bound) {
            track.addEventListener('scroll', updateCryptoNav, { passive: true });
            track.dataset.bound = 'true';
            updateCryptoNav();
        }
    }

    window.addEventListener('DOMContentLoaded', initCryptoSims);
    if (document.readyState === 'complete' || document.readyState === 'interactive') initCryptoSims();
    window.addEventListener('resize', initCryptoSims);
})();
