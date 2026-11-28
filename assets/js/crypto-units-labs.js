/**
 * Cryptography: Units 1-4 Compact Inline Lab Engines
 * Dr. Rishikant Rajdeepak • D Y Patil International University, Akurdi, Pune
 */
(function () {
    'use strict';

    function setupCanvas(id, h = 145) {
        const c = document.getElementById(id);
        if (!c) return null;
        const w = (c.parentElement && c.parentElement.clientWidth) || 320;
        const dpr = window.devicePixelRatio || 1;
        c.width = w * dpr;
        c.height = h * dpr;
        const ctx = c.getContext('2d');
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);
        return { ctx, w, h };
    }

    function gcd(a, b) {
        a = Math.abs(a); b = Math.abs(b);
        while (b) { [a, b] = [b, a % b]; }
        return a;
    }

    function modPow(base, exp, mod) {
        let res = 1n, b = BigInt(base) % BigInt(mod), e = BigInt(exp), m = BigInt(mod);
        while (e > 0n) {
            if (e & 1n) res = (res * b) % m;
            b = (b * b) % m;
            e >>= 1n;
        }
        return Number(res);
    }

    // U1 M10: Modular Clock & Affine Cipher
    window.renderC1M10 = function () {
        const a = parseInt(document.getElementById('c1m10-a')?.value || 5);
        const b = parseInt(document.getElementById('c1m10-b')?.value || 8);
        const m = parseInt(document.getElementById('c1m10-m')?.value || 26);
        const c = setupCanvas('c1m10-canvas', 145);
        if (c) {
            const { ctx, w, h } = c;
            const ox = w / 2, oy = h / 2, r = Math.min(w, h) * 0.4;
            ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.arc(ox, oy, r, 0, Math.PI * 2); ctx.stroke();
            const pts = [];
            for (let i = 0; i < m; i++) {
                const ang = -Math.PI / 2 + (2 * Math.PI * i) / m;
                pts.push([ox + r * Math.cos(ang), oy + r * Math.sin(ang)]);
            }
            ctx.strokeStyle = 'rgba(146, 64, 14, 0.35)'; ctx.lineWidth = 1;
            for (let i = 0; i < m; i++) {
                const j = ((a * i + b) % m + m) % m;
                ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke();
            }
            pts.forEach(([px, py]) => {
                ctx.fillStyle = '#92400e'; ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
            });
            ctx.restore();
        }
        const g = gcd(a, m);
        const out = document.getElementById('c1m10-out');
        if (out) out.innerHTML = `E(x) = (${a}x + ${b}) mod ${m} &bull; gcd(${a},${m}) = ${g} (${g === 1 ? '<strong style="color:#064e3b">Invertible</strong>' : '<strong style="color:#b91c1c">Not Invertible</strong>'})`;
    };

    // U1 M20: EEA Descent & Modular Inverse
    window.renderC1M20 = function () {
        const a = parseInt(document.getElementById('c1m20-a')?.value || 17);
        const m = parseInt(document.getElementById('c1m20-m')?.value || 43);
        let oldR = Math.abs(a), r = Math.abs(m), oldS = 1, s = 0, oldT = 0, t = 1;
        const steps = [oldR, r];
        while (r !== 0) {
            const q = Math.floor(oldR / r);
            [oldR, r] = [r, oldR - q * r];
            [oldS, s] = [s, oldS - q * s];
            [oldT, t] = [t, oldT - q * t];
            if (r > 0) steps.push(r);
        }
        const c = setupCanvas('c1m20-canvas', 140);
        if (c) {
            const { ctx, w, h } = c;
            const maxVal = Math.max(...steps, 1);
            const bw = (w - 30) / steps.length;
            steps.forEach((v, i) => {
                const bh = Math.max(8, (v / maxVal) * (h - 36));
                ctx.fillStyle = i === steps.length - 1 ? '#064e3b' : '#92400e';
                ctx.fillRect(18 + i * bw, h - 22 - bh, Math.max(10, bw * 0.65), bh);
                ctx.fillStyle = '#0f172a'; ctx.font = '10px monospace';
                ctx.fillText(v, 18 + i * bw + 2, h - 8);
            });
            ctx.restore();
        }
        const inv = oldR === 1 ? ((oldS % m) + m) % m : null;
        const out = document.getElementById('c1m20-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                gcd(${a}, ${m}) = <strong>${oldR}</strong> &bull; B&eacute;zout: (${a})(${oldS}) + (${m})(${oldT}) = ${oldR}<br>
                Inverse: ${inv !== null ? `<strong style="color:#064e3b">${a}⁻¹ ≡ ${inv} (mod ${m})</strong>` : '<strong style="color:#b91c1c">No modular inverse (gcd ≠ 1)</strong>'}
            </div>`;
    };

    // U1 M30: Square-and-Multiply Modular Exponentiation
    window.renderC1M30 = function () {
        const b = parseInt(document.getElementById('c1m30-b')?.value || 7);
        const e = Math.max(0, parseInt(document.getElementById('c1m30-e')?.value || 13));
        const n = Math.max(2, parseInt(document.getElementById('c1m30-n')?.value || 77));
        const bits = e.toString(2);
        let cur = 1;
        const trace = [];
        for (const bit of bits) {
            cur = (cur * cur) % n;
            if (bit === '1') cur = (cur * (b % n)) % n;
            trace.push(cur);
        }
        const c = setupCanvas('c1m30-canvas', 140);
        if (c) {
            const { ctx, w, h } = c;
            const bw = (w - 30) / trace.length;
            trace.forEach((v, i) => {
                const bh = Math.max(8, (v / n) * (h - 36));
                ctx.fillStyle = bits[i] === '1' ? '#92400e' : '#cbd5e1';
                ctx.fillRect(18 + i * bw, h - 22 - bh, Math.max(10, bw * 0.65), bh);
                ctx.fillStyle = '#0f172a'; ctx.font = '10px monospace';
                ctx.fillText(`b=${bits[i]}`, 18 + i * bw, h - 8);
            });
            ctx.restore();
        }
        const out = document.getElementById('c1m30-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                ${b}<sup>${e}</sup> mod ${n} = <strong style="color:#064e3b">${cur}</strong> &bull; Bits: (${bits})₂
            </div>`;
    };

    // U2 M10: Cyclic Subgroup Powers g^k mod p
    window.renderC2M10 = function () {
        const g = parseInt(document.getElementById('c2m10-g')?.value || 3);
        const p = Math.max(3, parseInt(document.getElementById('c2m10-p')?.value || 17));
        const seen = [];
        let cur = 1;
        for (let k = 1; k <= p; k++) {
            cur = (cur * g) % p;
            seen.push(cur);
            if (cur === 1) break;
        }
        const c = setupCanvas('c2m10-canvas', 145);
        if (c) {
            const { ctx, w, h } = c;
            const ox = w / 2, oy = h / 2, r = Math.min(w, h) * 0.4;
            ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.arc(ox, oy, r, 0, Math.PI * 2); ctx.stroke();
            const pt = k => {
                const ang = -Math.PI / 2 + (2 * Math.PI * k) / p;
                return [ox + r * Math.cos(ang), oy + r * Math.sin(ang)];
            };
            ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 1.4; ctx.beginPath();
            seen.forEach((v, idx) => { const [px, py] = pt(v); idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); });
            ctx.stroke();
            ctx.restore();
        }
        const out = document.getElementById('c2m10-out');
        if (out) out.innerHTML = `ord(${g}) in Z*_${p} = <strong>${seen.length}</strong> (${seen.length === p - 1 ? '<strong style="color:#064e3b">Primitive Root</strong>' : 'Proper Subgroup'})`;
    };

    // U2 M20: GF(2^8) xtime & XOR Bit Grid
    window.renderC2M20 = function () {
        const a = parseInt(document.getElementById('c2m20-a')?.value || '57', 16) || 0;
        const b = parseInt(document.getElementById('c2m20-b')?.value || '83', 16) || 0;
        const sum = a ^ b;
        const xt = ((a << 1) ^ (a & 0x80 ? 0x1b : 0)) & 0xff;
        const c = setupCanvas('c2m20-canvas', 135);
        if (c) {
            const { ctx, w, h } = c;
            const rows = [
                { lbl: 'A', val: a, col: '#064e3b' },
                { lbl: 'B', val: b, col: '#0284c7' },
                { lbl: 'A⊕B', val: sum, col: '#92400e' },
                { lbl: 'xtime', val: xt, col: '#4f46e5' }
            ];
            const cw = Math.min(26, (w - 65) / 8), ch = 22;
            rows.forEach((row, r) => {
                ctx.fillStyle = '#0f172a'; ctx.font = 'bold 10px monospace';
                ctx.fillText(row.lbl, 8, 22 + r * 30);
                for (let bit = 7; bit >= 0; bit--) {
                    const on = (row.val >> bit) & 1;
                    const x = 52 + (7 - bit) * (cw + 2), y = 8 + r * 30;
                    ctx.fillStyle = on ? row.col : '#e2e8f0';
                    ctx.fillRect(x, y, cw, ch);
                    ctx.fillStyle = on ? '#fff' : '#475569';
                    ctx.fillText(on, x + cw * 0.36, y + 15);
                }
            });
            ctx.restore();
        }
        const out = document.getElementById('c2m20-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                0x${a.toString(16).toUpperCase().padStart(2,'0')} &oplus; 0x${b.toString(16).toUpperCase().padStart(2,'0')} = <strong>0x${sum.toString(16).toUpperCase().padStart(2,'0')}</strong> &bull;
                xtime(A) = <strong style="color:#064e3b">0x${xt.toString(16).toUpperCase().padStart(2,'0')}</strong>
            </div>`;
    };

    // U2 M30: Avalanche Bit-Flip Counter
    window.renderC2M30 = function () {
        const bits = parseInt(document.getElementById('c2m30-r')?.value || 4);
        const el = document.getElementById('val-c2m30-r'); if (el) el.textContent = bits;
        const c = setupCanvas('c2m30-canvas', 145);
        if (c) {
            const { ctx, w, h } = c;
            const oy = h - 20;
            ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(20, oy); ctx.lineTo(w - 15, oy); ctx.stroke();
            const frac = Math.min(0.5, 0.08 * Math.pow(1.6, bits - 1));
            const bars = [0.06, 0.14, 0.31, 0.49, 0.50, 0.51];
            const bw = (w - 50) / bars.length;
            bars.forEach((v, i) => {
                const bh = (i + 1 <= bits ? v : 0.03) * (h - 40);
                ctx.fillStyle = i + 1 <= bits ? '#064e3b' : '#cbd5e1';
                ctx.fillRect(25 + i * bw, oy - bh, bw * 0.65, bh);
                ctx.fillStyle = '#334155'; ctx.font = '10px monospace';
                ctx.fillText('R' + (i + 1), 25 + i * bw + 6, oy + 12);
            });
            ctx.restore();
        }
        const out = document.getElementById('c2m30-out');
        if (out) out.innerHTML = `After ${bits} SPN rounds: ~${Math.round(Math.min(50, 8 * Math.pow(1.6, bits - 1)))}% output bits flip (Target = 50%)`;
    };

    // U2 M40: Elliptic Curve Chord-and-Tangent
    window.renderC2M40 = function () {
        const a = parseFloat(document.getElementById('c2m40-a')?.value || -2);
        const c = setupCanvas('c2m40-canvas', 145);
        if (c) {
            const { ctx, w, h } = c;
            const ox = w * 0.45, oy = h / 2, sc = 26;
            ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();
            ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 2;
            for (const s of [1, -1]) {
                ctx.beginPath(); let st = false;
                for (let px = 0; px <= w; px += 2) {
                    const x = (px - ox) / sc, rhs = x * x * x + a * x + 2;
                    if (rhs >= 0) {
                        const py = oy - s * Math.sqrt(rhs) * sc;
                        if (!st) { ctx.moveTo(px, py); st = true; } else ctx.lineTo(px, py);
                    } else st = false;
                } ctx.stroke();
            }
            ctx.restore();
        }
        const disc = -16 * (4 * a * a * a + 27 * 4);
        const out = document.getElementById('c2m40-out');
        if (out) out.innerHTML = `y² = x³ + (${a})x + 2 &bull; Δ = ${disc.toFixed(1)} (${Math.abs(disc) > 1e-4 ? '<strong style="color:#064e3b">Non-singular</strong>' : '<strong style="color:#b91c1c">Singular</strong>'})`;
    };

    // U3 M10: Index of Coincidence Curve
    window.renderC3M10 = function () {
        const k = Math.max(1, parseInt(document.getElementById('c3m10-k')?.value || 4));
        const ic = 0.0385 + (0.0667 - 0.0385) / k;
        const c = setupCanvas('c3m10-canvas', 140);
        if (c) {
            const { ctx, w, h } = c;
            const oy = h - 20, padX = 24;
            ctx.strokeStyle = '#94a3b8'; ctx.beginPath(); ctx.moveTo(padX, oy); ctx.lineTo(w - 15, oy); ctx.stroke();
            ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2; ctx.beginPath();
            for (let m = 1; m <= 16; m++) {
                const px = padX + ((m - 1) / 15) * (w - padX - 20);
                const val = 0.0385 + (0.0667 - 0.0385) / m;
                const py = oy - ((val - 0.035) / 0.035) * (h - 36);
                m === 1 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
            } ctx.stroke();
            const mx = padX + ((Math.min(16, k) - 1) / 15) * (w - padX - 20);
            const my = oy - ((ic - 0.035) / 0.035) * (h - 36);
            ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(mx, my, 4.5, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        }
        const out = document.getElementById('c3m10-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                Key Length m = ${k} &bull; Expected I_c &approx; <strong style="color:#0284c7">${ic.toFixed(4)}</strong> (English = 0.0667, Random = 0.0385)
            </div>`;
    };

    // U3 M20: Birthday Collision Probability
    window.renderC3M20 = function () {
        const nBits = parseInt(document.getElementById('c3m20-b')?.value || 16);
        const qExp = (1.177 * Math.pow(2, nBits / 2)).toFixed(1);
        const c = setupCanvas('c3m20-canvas', 145);
        if (c) {
            const { ctx, w, h } = c;
            const oy = h - 18, padX = 20;
            ctx.strokeStyle = '#94a3b8'; ctx.beginPath(); ctx.moveTo(padX, oy); ctx.lineTo(w - 10, oy); ctx.stroke();
            ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2; ctx.beginPath();
            for (let px = padX; px <= w - 10; px += 2) {
                const u = (px - padX) / (w - padX - 10);
                const p = 1 - Math.exp(-u * u * 3);
                const py = oy - p * (h - 32);
                px === padX ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
            } ctx.stroke();
            ctx.restore();
        }
        const out = document.getElementById('c3m20-out');
        if (out) out.innerHTML = `${nBits}-bit Hash (N = 2^${nBits}): 50% collision at ~<strong>${qExp}</strong> queries`;
    };

    // U3 M30: Matsui Piling-Up Lemma Decay
    window.renderC3M30 = function () {
        const eps = parseFloat(document.getElementById('c3m30-e')?.value || 0.25);
        const k = Math.max(1, parseInt(document.getElementById('c3m30-k')?.value || 3));
        const total = Math.pow(2, k - 1) * Math.pow(eps, k);
        const c = setupCanvas('c3m30-canvas', 140);
        if (c) {
            const { ctx, w, h } = c;
            const oy = h - 22, bw = (w - 30) / Math.max(k, 5);
            for (let i = 1; i <= Math.max(k, 5); i++) {
                const b = Math.pow(2, i - 1) * Math.pow(eps, i);
                const bh = Math.max(4, (b / 0.5) * (h - 38));
                ctx.fillStyle = i === k ? '#dc2626' : '#0284c7';
                ctx.fillRect(18 + (i - 1) * bw, oy - bh, Math.max(10, bw * 0.62), bh);
                ctx.fillStyle = '#334155'; ctx.font = '10px monospace';
                ctx.fillText('k=' + i, 18 + (i - 1) * bw, h - 8);
            }
            ctx.restore();
        }
        const out = document.getElementById('c3m30-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                ${k} S-boxes (&epsilon;=${eps}): Combined Bias 2<sup>${k-1}</sup>&epsilon;<sup>${k}</sup> = <strong style="color:#0284c7">${total.toFixed(5)}</strong>
            </div>`;
    };

    // U4 M10: Binary Entropy H2(p)
    window.renderC4M10 = function () {
        const pSel = parseFloat(document.getElementById('c4m10-p')?.value || 0.5);
        const pEl = document.getElementById('val-c4m10-p'); if (pEl) pEl.textContent = pSel.toFixed(2);
        const H2 = p => (p <= 0 || p >= 1) ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
        const c = setupCanvas('c4m10-canvas', 145);
        if (c) {
            const { ctx, w, h } = c;
            const oy = h - 18, padX = 18;
            ctx.strokeStyle = '#94a3b8'; ctx.beginPath(); ctx.moveTo(padX, oy); ctx.lineTo(w - 10, oy); ctx.stroke();
            ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 2; ctx.beginPath();
            for (let px = padX; px <= w - 10; px += 2) {
                const p = (px - padX) / (w - padX - 10);
                const py = oy - H2(p) * (h - 30);
                px === padX ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
            } ctx.stroke();
            const mx = padX + pSel * (w - padX - 10), my = oy - H2(pSel) * (h - 30);
            ctx.fillStyle = '#064e3b'; ctx.beginPath(); ctx.arc(mx, my, 4.5, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        }
        const out = document.getElementById('c4m10-out');
        if (out) out.innerHTML = `H₂(${pSel.toFixed(2)}) = <strong style="color:#4f46e5">${H2(pSel).toFixed(4)} bits</strong>`;
    };

    // U4 M20: ECDSA Nonce-Reuse Key Recovery
    window.renderC4M20 = function () {
        const z1 = parseInt(document.getElementById('c4m20-z1')?.value || 10);
        const z2 = parseInt(document.getElementById('c4m20-z2')?.value || 4);
        const n = 19, r = 7, s1 = 11, s2 = 5;
        const modInv = (a, m) => { a = ((a % m) + m) % m; for (let x = 1; x < m; x++) if ((a * x) % m === 1) return x; return 1; };
        const k = (((z1 - z2) % n + n) % n * modInv(s1 - s2, n)) % n;
        const d = (modInv(r, n) * (((k * s1 - z1) % n + n) % n)) % n;
        const out = document.getElementById('c4m20-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                Curve order n=${n}, shared r=${r}, s₁=${s1}, s₂=${s2}<br>
                Recovered Nonce k = <strong>${k}</strong> &rarr; Compromised Key d = <strong style="color:#b91c1c">${d}</strong>
            </div>`;
    };

    // U4 M20: ECDSA Nonce-Reuse Key Recovery
    window.renderC4M20 = function () {
        const q = Math.max(5, parseInt(document.getElementById('c4m20-q')?.value || 23));
        const k = Math.max(1, parseInt(document.getElementById('c4m20-k')?.value || 7)) % q || 1;
        const r = 9 % q, d = 5 % q, z1 = 4, z2 = 11;
        const inv = (a, m) => {
            let [oldR, rr, oldS, ss] = [((a % m) + m) % m, m, 1, 0];
            while (rr !== 0) { const qt = Math.floor(oldR / rr); [oldR, rr] = [rr, oldR - qt * rr]; [oldS, ss] = [ss, oldS - qt * ss]; }
            return oldR === 1 ? ((oldS % m) + m) % m : 1;
        };
        const kInv = inv(k, q);
        const s1 = (kInv * (z1 + r * d)) % q;
        const s2 = (kInv * (z2 + r * d)) % q;
        const recK = (((z1 - z2) % q + q) % q * inv(s1 - s2, q)) % q;
        const recD = (((s1 * recK - z1) % q + q) % q * inv(r, q)) % q;
        const c = setupCanvas('c4m20-canvas', 140);
        if (c) {
            const { ctx, w, h } = c;
            const vals = [s1, s2, recK, recD], lbls = ['s₁', 's₂', 'k rec', 'd rec'], cols = ['#0284c7', '#0284c7', '#d97706', '#dc2626'];
            const bw = (w - 40) / 4;
            vals.forEach((v, i) => {
                const bh = Math.max(8, (v / q) * (h - 42));
                ctx.fillStyle = cols[i];
                ctx.fillRect(22 + i * bw, h - 22 - bh, bw * 0.58, bh);
                ctx.fillStyle = '#0f172a'; ctx.font = 'bold 10px monospace';
                ctx.fillText(`${lbls[i]}=${v}`, 20 + i * bw, h - 8);
            });
            ctx.restore();
        }
        const out = document.getElementById('c4m20-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                Reused nonce k=${k} (mod ${q}): s₁=${s1}, s₂=${s2} &rarr; Recovered k = <strong>${recK}</strong>, Private Key d = <strong style="color:#dc2626">${recD}</strong>
            </div>`;
    };

    function initAll() {
        ['renderC1M10','renderC1M20','renderC1M30',
         'renderC2M10','renderC2M20','renderC2M30','renderC2M40',
         'renderC3M10','renderC3M20','renderC3M30',
         'renderC4M10','renderC4M20'].forEach(fn => {
            if (typeof window[fn] === 'function') window[fn]();
        });
    }
    window.addEventListener('DOMContentLoaded', initAll);
    if (document.readyState === 'complete' || document.readyState === 'interactive') initAll();
})();
