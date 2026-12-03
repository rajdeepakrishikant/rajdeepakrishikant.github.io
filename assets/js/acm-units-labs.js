/**
 * Applied Computational Mathematics: Units 2-6 Interactive Lab Engines
 * Dr. Rishikant Rajdeepak • School of Computer Science Engineering & Applications
 * D Y Patil International University, Akurdi, Pune
 */
(function () {
    'use strict';

    function setupCanvas(id, h = 150) {
        const c = document.getElementById(id);
        if (!c) return null;
        const w = c.parentElement ? (c.parentElement.clientWidth || 320) : 320;
        const dpr = window.devicePixelRatio || 1;
        c.width = w * dpr;
        c.height = h * dpr;
        const ctx = c.getContext('2d');
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);
        return { ctx, w, h };
    }

    function arrow(ctx, x1, y1, x2, y2, color, lbl) {
        ctx.save();
        ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        const a = Math.atan2(y2 - y1, x2 - x1);
        if (Math.hypot(x2 - x1, y2 - y1) > 4) {
            ctx.beginPath(); ctx.moveTo(x2, y2);
            ctx.lineTo(x2 - 6 * Math.cos(a - 0.45), y2 - 6 * Math.sin(a - 0.45));
            ctx.lineTo(x2 - 6 * Math.cos(a + 0.45), y2 - 6 * Math.sin(a + 0.45));
            ctx.fill();
        }
        if (lbl) { ctx.font = 'bold 10px monospace'; ctx.fillText(lbl, x2 + 4, y2 - 3); }
        ctx.restore();
    }

    // ================= UNIT 2: DIFFERENTIAL CALCULUS =================
    window._u2m10View = { yaw: 0.65, pitch: 0.55, zoom: 1.0 };
    window.renderU2M10 = function () {
        const exprEl = document.getElementById('u2m10-expr');
        const expr = exprEl ? exprEl.value : 'x^2 + 2*y^2';
        const fn = (window.MathEval && MathEval.compile(expr, ['x', 'y'])) || ((x, y) => x * x + 2 * y * y);
        const c = setupCanvas('u2m10-canvas', 145);
        if (!c) return;
        const { ctx, w, h } = c;
        const cv = document.getElementById('u2m10-canvas');
        if (window.Orbit3D && cv) Orbit3D.attach(cv, window._u2m10View, window.renderU2M10);
        const ox = w / 2, oy = h * 0.6, sc = 22, zs = 0.45;
        if (window.Orbit3D) {
            Orbit3D.drawAxes(ctx, window._u2m10View, ox, oy, sc, 2.2, zs);
            const N = 12, lim = 2.0;
            for (let i = 0; i <= N; i++) {
                const u = -lim + (2 * lim * i) / N;
                ctx.strokeStyle = 'rgba(194,65,12,0.45)'; ctx.lineWidth = 1;
                ctx.beginPath();
                for (let j = 0; j <= N; j++) {
                    const v = -lim + (2 * lim * j) / N;
                    const z = Math.max(-4, Math.min(5, fn(u, v) || 0));
                    const [px, py] = Orbit3D.project(u, v, z, window._u2m10View, ox, oy, sc, zs);
                    j === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                } ctx.stroke();
                ctx.beginPath();
                for (let j = 0; j <= N; j++) {
                    const v = -lim + (2 * lim * j) / N;
                    const z = Math.max(-4, Math.min(5, fn(v, u) || 0));
                    const [px, py] = Orbit3D.project(v, u, z, window._u2m10View, ox, oy, sc, zs);
                    j === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                } ctx.stroke();
            }
        }
        const out = document.getElementById('u2m10-out');
        if (out) out.innerHTML = `z = ${expr} &bull; f(0,0) = <strong>${(fn(0, 0) || 0).toFixed(2)}</strong> &bull; Drag to rotate 3D`;
    };

    window._u2m20View = { yaw: 0.6, pitch: 0.52, zoom: 1.0 };
    window.renderU2M20 = function () {
        const exprEl = document.getElementById('u2m20-expr');
        const expr = exprEl ? exprEl.value : 'x^2 + y^2';
        const fn = (window.MathEval && MathEval.compile(expr, ['x', 'y'])) || ((x, y) => x * x + y * y);
        const x0 = parseFloat(document.getElementById('u2m20-x0')?.value || 1);
        const y0 = parseFloat(document.getElementById('u2m20-y0')?.value || 1);
        const z0 = fn(x0, y0) || 0;
        const fx = window.MathEval ? MathEval.partialX(fn, x0, y0) : 2 * x0;
        const fy = window.MathEval ? MathEval.partialY(fn, x0, y0) : 2 * y0;

        const c = setupCanvas('u2m20-canvas', 140);
        if (c && window.Orbit3D) {
            const { ctx, w, h } = c;
            const cv = document.getElementById('u2m20-canvas');
            Orbit3D.attach(cv, window._u2m20View, window.renderU2M20);
            const ox = w / 2, oy = h * 0.62, sc = 20, zs = 0.5;
            Orbit3D.drawAxes(ctx, window._u2m20View, ox, oy, sc, 2.2, zs);
            for (let i = -2; i <= 2; i += 0.5) {
                ctx.strokeStyle = 'rgba(13,35,58,0.34)'; ctx.lineWidth = 1; ctx.beginPath();
                for (let j = -2; j <= 2; j += 0.4) {
                    const z = Math.max(-4, Math.min(5, fn(i, j) || 0));
                    const [px, py] = Orbit3D.project(i, j, z, window._u2m20View, ox, oy, sc, zs);
                    j === -2 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                } ctx.stroke();
                ctx.beginPath();
                for (let j = -2; j <= 2; j += 0.4) {
                    const z = Math.max(-4, Math.min(5, fn(j, i) || 0));
                    const [px, py] = Orbit3D.project(j, i, z, window._u2m20View, ox, oy, sc, zs);
                    j === -2 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                } ctx.stroke();
            }
            const pts = [[-0.9, -0.9], [0.9, -0.9], [0.9, 0.9], [-0.9, 0.9]].map(([dx, dy]) =>
                Orbit3D.project(x0 + dx, y0 + dy, z0 + fx * dx + fy * dy, window._u2m20View, ox, oy, sc, zs));
            ctx.fillStyle = 'rgba(194,65,12,0.28)'; ctx.strokeStyle = '#C2410C'; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(p => ctx.lineTo(p[0], p[1])); ctx.closePath(); ctx.fill(); ctx.stroke();
            const [p0x, p0y] = Orbit3D.project(x0, y0, z0, window._u2m20View, ox, oy, sc, zs);
            ctx.fillStyle = '#064E3B'; ctx.beginPath(); ctx.arc(p0x, p0y, 4, 0, Math.PI * 2); ctx.fill();
        }

        const out = document.getElementById('u2m20-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                z₀ = <strong>${z0.toFixed(2)}</strong> &bull; f_x = <strong>${fx.toFixed(2)}</strong> &bull; f_y = <strong>${fy.toFixed(2)}</strong><br>
                Tangent Plane: <strong>z = ${z0.toFixed(2)} + ${fx.toFixed(2)}(x - ${x0}) + ${fy.toFixed(2)}(y - ${y0})</strong>
            </div>`;
    };

    window.renderU2M30 = function () {
        const th = parseFloat(document.getElementById('u2m30-th')?.value || 0.5);
        const thEl = document.getElementById('val-u2m30-th'); if (thEl) thEl.textContent = (th * 180 / Math.PI).toFixed(0) + '°';
        const c = setupCanvas('u2m30-canvas', 145);
        if (!c) return;
        const { ctx, w, h } = c;
        const ox = w / 2, oy = h / 2, sc = 28;
        ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();
        const gx = 1.6, gy = 1.2;
        const ux = Math.cos(th), uy = Math.sin(th);
        const dirDeriv = gx * ux + gy * uy;
        arrow(ctx, ox, oy, ox + gx * sc, oy - gy * sc, '#c2410c', '∇f');
        arrow(ctx, ox, oy, ox + ux * sc * 1.4, oy - uy * sc * 1.4, '#2563eb', 'u');
        const out = document.getElementById('u2m30-out');
        if (out) out.innerHTML = `∇f = (1.6, 1.2), ||∇f|| = 2.00 &bull; D_u f = ∇f·u = <strong>${dirDeriv.toFixed(3)}</strong>`;
    };

    window.renderU2M40 = function () {
        const r = parseFloat(document.getElementById('u2m40-r')?.value || 2);
        const th = parseFloat(document.getElementById('u2m40-th')?.value || 0.785);
        const j11 = Math.cos(th), j12 = -r * Math.sin(th), j21 = Math.sin(th), j22 = r * Math.cos(th);
        const detJ = j11 * j22 - j12 * j21;
        const c = setupCanvas('u2m40-canvas', 140);
        if (c) {
            const { ctx, w, h } = c;
            const ox = w * 0.28, oy = h * 0.75, sc = 22;
            ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(15, oy); ctx.lineTo(w - 15, oy); ctx.moveTo(ox, 10); ctx.lineTo(ox, h - 10); ctx.stroke();
            const px = ox + r * Math.cos(th) * sc, py = oy - r * Math.sin(th) * sc;
            // Polar cell patch around (r, th)
            const dr = 0.55, dth = 0.25;
            ctx.fillStyle = 'rgba(217, 119, 6, 0.22)'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(ox + (r - dr) * Math.cos(th - dth) * sc, oy - (r - dr) * Math.sin(th - dth) * sc);
            ctx.lineTo(ox + (r + dr) * Math.cos(th - dth) * sc, oy - (r + dr) * Math.sin(th - dth) * sc);
            ctx.lineTo(ox + (r + dr) * Math.cos(th + dth) * sc, oy - (r + dr) * Math.sin(th + dth) * sc);
            ctx.lineTo(ox + (r - dr) * Math.cos(th + dth) * sc, oy - (r - dr) * Math.sin(th + dth) * sc);
            ctx.closePath(); ctx.fill(); ctx.stroke();
            arrow(ctx, px, py, px + j11 * 24, py - j21 * 24, '#064e3b', '∂/∂r');
            arrow(ctx, px, py, px + j12 * 14, py - j22 * 14, '#1d4ed8', '∂/∂θ');
        }
        const out = document.getElementById('u2m40-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                Polar Map: x = r cos θ, y = r sin θ at r = ${r}, θ = ${th.toFixed(2)} rad<br>
                J = [[${j11.toFixed(2)}, ${j12.toFixed(2)}], [${j21.toFixed(2)}, ${j22.toFixed(2)}]]<br>
                <strong>det(J) = r = ${detJ.toFixed(2)}</strong> (local area scaling factor)
            </div>`;
    };

    window.renderU2M50 = function () {
        const fxx = parseFloat(document.getElementById('u2m50-xx')?.value || 2);
        const fxy = parseFloat(document.getElementById('u2m50-xy')?.value || 0);
        const fyy = parseFloat(document.getElementById('u2m50-yy')?.value || 2);
        const D = fxx * fyy - fxy * fxy;
        let cls = D > 0 ? (fxx > 0 ? 'Local Minimum (Convex)' : 'Local Maximum (Concave)') : (D < 0 ? 'Saddle Point' : 'Inconclusive (D = 0)');
        const c = setupCanvas('u2m50-canvas', 140);
        if (c) {
            const { ctx, w, h } = c;
            const cx = w / 2, cy = h / 2;
            ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(15, cy); ctx.lineTo(w - 15, cy); ctx.moveTo(cx, 10); ctx.lineTo(cx, h - 10); ctx.stroke();
            const levels = [0.4, 0.9, 1.5, 2.2];
            levels.forEach((lv, idx) => {
                ctx.strokeStyle = D > 0 ? (fxx > 0 ? '#064e3b' : '#b45309') : '#b91c1c';
                ctx.lineWidth = idx === 1 ? 2 : 1.2;
                ctx.beginPath();
                let started = false;
                for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.08) {
                    const ux = Math.cos(a), uy = Math.sin(a);
                    const q = 0.5 * (fxx * ux * ux + 2 * fxy * ux * uy + fyy * uy * uy);
                    if (Math.abs(q) < 0.08) { started = false; continue; }
                    const rad = Math.min(58, Math.sqrt(lv / Math.abs(q)) * 22);
                    const px = cx + rad * ux, py = cy - rad * uy;
                    if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
                }
                ctx.stroke();
            });
            ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
            ctx.font = 'bold 11px Inter'; ctx.fillStyle = '#334155'; ctx.fillText(`D = ${D.toFixed(1)}`, 14, 18);
        }
        const out = document.getElementById('u2m50-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                Hessian H = [[${fxx}, ${fxy}], [${fxy}, ${fyy}]]<br>
                Discriminant D = f_xx·f_yy - f_xy² = <strong>${D.toFixed(2)}</strong><br>
                Classification: <strong style="color:${D > 0 ? '#064e3b' : '#b91c1c'}">${cls}</strong>
            </div>`;
    };

    window.renderU2M60 = function () {
        const R = parseFloat(document.getElementById('u2m60-r')?.value || 2);
        const c = setupCanvas('u2m60-canvas', 145);
        if (!c) return;
        const { ctx, w, h } = c;
        const ox = w / 2, oy = h / 2, sc = 24;
        ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(ox, oy, R * sc, 0, Math.PI * 2); ctx.stroke();
        // Maximize x+y on x^2+y^2=R^2 -> x=y=R/sqrt(2)
        const opt = R / Math.SQRT2;
        ctx.strokeStyle = '#c2410c'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(ox + (2 * opt - 2) * sc, oy - 2 * sc); ctx.lineTo(ox + 2 * sc, oy - (2 * opt - 2) * sc); ctx.stroke();
        ctx.fillStyle = '#064e3b'; ctx.beginPath(); ctx.arc(ox + opt * sc, oy - opt * sc, 4, 0, Math.PI * 2); ctx.fill();
        const out = document.getElementById('u2m60-out');
        if (out) out.innerHTML = `Max x+y on x²+y²=${(R * R).toFixed(1)}: <strong>(${opt.toFixed(2)}, ${opt.toFixed(2)})</strong>, λ = ${(1 / (2 * opt)).toFixed(2)}`;
    };

    // ================= UNIT 3: VECTOR CALCULUS =================
    window.renderU3M10 = function () {
        const a = parseFloat(document.getElementById('u3m10-a')?.value || 0);
        const b = parseFloat(document.getElementById('u3m10-b')?.value || -1);
        const cc = parseFloat(document.getElementById('u3m10-c')?.value || 1);
        const d = parseFloat(document.getElementById('u3m10-d')?.value || 0);
        const c = setupCanvas('u3m10-canvas', 145);
        if (!c) return;
        const { ctx, w, h } = c;
        const ox = w / 2, oy = h / 2;
        for (let gx = -3; gx <= 3; gx++) {
            for (let gy = -2; gy <= 2; gy++) {
                const px = ox + gx * 36, py = oy - gy * 28;
                const fx = a * gx + b * gy, fy = cc * gx + d * gy;
                const mag = Math.hypot(fx, fy) || 1;
                const len = Math.min(16, mag * 4);
                arrow(ctx, px, py, px + (fx / mag) * len, py - (fy / mag) * len, '#059669');
            }
        }
        const div = a + d, curl = cc - b;
        const out = document.getElementById('u3m10-out');
        if (out) out.innerHTML = `∇·F = <strong>${div.toFixed(1)}</strong> (${div === 0 ? 'Incompressible' : 'Source/Sink'}) &bull; (∇×F)_z = <strong>${curl.toFixed(1)}</strong> (${curl === 0 ? 'Irrotational' : 'Rotational'})`;
    };

    window.renderU3M20 = function () {
        const pathType = document.getElementById('u3m20-path')?.value || 'circle';
        const k = parseFloat(document.getElementById('u3m20-k')?.value || 1);
        const cVal = parseFloat(document.getElementById('u3m20-c')?.value || 1);
        const isCons = Math.abs(k - cVal) < 1e-6;
        const cv = setupCanvas('u3m20-canvas', 140);
        if (cv) {
            const { ctx, w, h } = cv;
            const cx = w / 2, cy = h / 2, rad = 44;
            ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(15, cy); ctx.lineTo(w - 15, cy); ctx.moveTo(cx, 10); ctx.lineTo(cx, h - 10); ctx.stroke();
            for (let gx = -2; gx <= 2; gx++) {
                for (let gy = -1; gy <= 1; gy++) {
                    const vx = k * gy, vy = cVal * gx;
                    const mag = Math.hypot(vx, vy) || 1;
                    const px = cx + gx * 48, py = cy - gy * 40;
                    arrow(ctx, px, py, px + (vx / mag) * 16, py - (vy / mag) * 16, isCons ? '#064e3b' : '#d97706');
                }
            }
            ctx.strokeStyle = isCons ? '#064e3b' : '#b91c1c'; ctx.lineWidth = 2.2;
            ctx.beginPath();
            if (pathType === 'circle') {
                ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            } else if (pathType === 'line') {
                ctx.moveTo(cx, cy); ctx.lineTo(cx + rad, cy - rad);
            } else {
                for (let t = 0; t <= 1.001; t += 0.05) {
                    const px = cx + t * rad, py = cy - (t * t) * rad;
                    if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                }
            }
            ctx.stroke();
        }
        let work = 0, label = '';
        if (pathType === 'circle') { work = Math.PI * (cVal - k); label = `∮_C F·dr = π(${cVal} - ${k})`; }
        else if (pathType === 'line') { work = 0.5 * (k + cVal); label = `∫_line F·dr = (${k} + ${cVal})/2`; }
        else { work = (k + 2 * cVal) / 3; label = `∫_parab F·dr = (${k} + 2·${cVal})/3`; }
        const out = document.getElementById('u3m20-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                F(x,y) = (${k}y, ${cVal}x) &rarr; ∂Q/∂x = ${cVal}, ∂P/∂y = ${k}<br>
                <strong style="color:${isCons ? '#064e3b' : '#b91c1c'}">${isCons ? '✓ Conservative (∇×F = 0, Path Independent)' : '✗ Non-Conservative (Path Dependent)'}</strong><br>
                ${label} = <strong>${work.toFixed(3)}</strong>
            </div>`;
    };

    window.renderU3M30 = function () {
        const dom = document.getElementById('u3m30-dom')?.value || 'rect';
        const L = parseFloat(document.getElementById('u3m30-l')?.value || 2);
        const H = parseFloat(document.getElementById('u3m30-h')?.value || 2);
        let integral = 0, desc = '';
        if (dom === 'rect') {
            integral = (L * L * L * H) / 3 + (L * H * H * H) / 3;
            desc = `∬_R (x² + y²) dA on [0, ${L}] × [0, ${H}]`;
        } else if (dom === 'tri') {
            integral = (L * H * (L * L + H * H)) / 12;
            desc = `∫₀^${L} ∫₀^(${H}(1-x/${L})) (x² + y²) dy dx`;
        } else if (dom === 'disk') {
            integral = (Math.PI * Math.pow(L, 4)) / 8;
            desc = `∫₀^(π/2) ∫₀^${L} r² · r dr dθ = πR⁴/8`;
        } else {
            integral = (L * L * L * H) / 5 + (L * Math.pow(H, 3)) / 21;
            desc = `∫₀^${L} ∫₀^(${H}(x/${L})²) (x² + y²) dy dx`;
        }
        const cv = setupCanvas('u3m30-canvas', 140);
        if (cv) {
            const { ctx, w, h } = cv;
            const maxDim = dom === 'disk' ? Math.max(L, 1) : Math.max(L, H, 1);
            const ox = 45, oy = h - 22, sc = Math.min(28, (w - 110) / Math.max(L, 1), (h - 40) / maxDim);
            ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(20, oy); ctx.lineTo(w - 20, oy); ctx.moveTo(ox, 10); ctx.lineTo(ox, h - 10); ctx.stroke();
            const rw = Math.max(12, L * sc), rh = Math.max(12, (dom === 'disk' ? L : H) * sc);
            const grad = ctx.createLinearGradient(ox, oy, ox + rw, oy - rh);
            grad.addColorStop(0, 'rgba(6, 78, 59, 0.15)');
            grad.addColorStop(1, 'rgba(217, 119, 6, 0.45)');
            ctx.fillStyle = grad; ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 2;
            ctx.beginPath();
            if (dom === 'rect') {
                ctx.rect(ox, oy - rh, rw, rh);
            } else if (dom === 'tri') {
                ctx.moveTo(ox, oy); ctx.lineTo(ox + rw, oy); ctx.lineTo(ox, oy - rh); ctx.closePath();
            } else if (dom === 'disk') {
                ctx.moveTo(ox, oy); ctx.arc(ox, oy, rw, 0, -Math.PI / 2, true); ctx.closePath();
            } else {
                ctx.moveTo(ox, oy); ctx.lineTo(ox + rw, oy); ctx.lineTo(ox + rw, oy - rh);
                for (let t = 1; t >= 0; t -= 0.05) ctx.lineTo(ox + t * rw, oy - (t * t) * rh);
                ctx.closePath();
            }
            ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11px Inter';
            ctx.fillText(dom === 'disk' ? `R = ${L}, θ∈[0,π/2]` : `L=${L}, H=${H}`, ox + rw + 10, oy - rh / 2);
        }
        const out = document.getElementById('u3m30-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                ${desc}:<br>
                Exact Integral = <strong>${integral.toFixed(4)}</strong>
            </div>`;
    };

    window.renderU3M40 = function () {
        const R = parseFloat(document.getElementById('u3m40-r')?.value || 2);
        const c = setupCanvas('u3m40-canvas', 140);
        if (!c) return;
        const { ctx, w, h } = c;
        const ox = w / 2, oy = h / 2, sc = 22;
        ctx.fillStyle = 'rgba(16, 185, 129, 0.15)';
        ctx.strokeStyle = '#059669'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(ox, oy, R * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        const area = Math.PI * R * R;
        const out = document.getElementById('u3m40-out');
        if (out) out.innerHTML = `F = (-y, x) &rarr; ∂Q/∂x - ∂P/∂y = 2 &bull; ∮ F·dr = ∬ 2 dA = <strong>${(2 * area).toFixed(3)}</strong>`;
    };

    window._u3m50View = { yaw: 0.6, pitch: 0.45, zoom: 1.0 };
    window.renderU3M50 = function () {
        const R = parseFloat(document.getElementById('u3m50-r')?.value || 2);
        const divF = parseFloat(document.getElementById('u3m50-d')?.value || 3);
        const vol = (4 / 3) * Math.PI * Math.pow(R, 3);
        const c = setupCanvas('u3m50-canvas', 140);
        if (c && window.Orbit3D) {
            const { ctx, w, h } = c;
            const cv = document.getElementById('u3m50-canvas');
            Orbit3D.attach(cv, window._u3m50View, window.renderU3M50);
            const ox = w / 2, oy = h / 2, sc = 20;
            Orbit3D.drawAxes(ctx, window._u3m50View, ox, oy, sc, R + 0.6, 1);
            for (let i = 0; i <= 6; i++) {
                const phi = -Math.PI / 2 + Math.PI * (i / 6);
                ctx.strokeStyle = 'rgba(5,150,105,0.32)'; ctx.lineWidth = 1; ctx.beginPath();
                for (let j = 0; j <= 24; j++) {
                    const th = (2 * Math.PI * j) / 24;
                    const p = Orbit3D.project(R * Math.cos(phi) * Math.cos(th), R * Math.cos(phi) * Math.sin(th), R * Math.sin(phi), window._u3m50View, ox, oy, sc, 1);
                    j === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]);
                } ctx.stroke();
            }
            for (let j = 0; j < 6; j++) {
                const th = (2 * Math.PI * j) / 6;
                ctx.strokeStyle = 'rgba(37,99,235,0.28)'; ctx.lineWidth = 1; ctx.beginPath();
                for (let i = 0; i <= 12; i++) {
                    const phi = -Math.PI / 2 + Math.PI * (i / 12);
                    const p = Orbit3D.project(R * Math.cos(phi) * Math.cos(th), R * Math.cos(phi) * Math.sin(th), R * Math.sin(phi), window._u3m50View, ox, oy, sc, 1);
                    i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]);
                } ctx.stroke();
            }
            [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach(([ux, uy, uz]) => {
                const p1 = Orbit3D.project(R * ux, R * uy, R * uz, window._u3m50View, ox, oy, sc, 1);
                const p2 = Orbit3D.project((R + 0.6) * ux, (R + 0.6) * uy, (R + 0.6) * uz, window._u3m50View, ox, oy, sc, 1);
                arrow(ctx, p1[0], p1[1], p2[0], p2[1], '#C2410C');
            });
        }
        const out = document.getElementById('u3m50-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                Sphere R = ${R}, ∇·F = ${divF} &bull; Flux ∬ F·n dσ = <strong>${(divF * vol).toFixed(3)}</strong>
            </div>`;
    };

    // ================= UNIT 4: ORDINARY DIFFERENTIAL EQUATIONS =================
    window.renderU4M10 = function () {
        const expr = document.getElementById('u4m10-expr')?.value || '-0.5*y';
        const y0 = parseFloat(document.getElementById('u4m10-y0')?.value || 2);
        const f = (window.MathEval && MathEval.compile(expr, ['t', 'y'])) || ((t, y) => -0.5 * y);
        const c = setupCanvas('u4m10-canvas', 145);
        if (!c) return;
        const { ctx, w, h } = c;
        const oy = h / 2;
        ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.stroke();
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
        for (let px = 20; px < w; px += 28) {
            const t = (px / w) * 4;
            for (let py = 20; py < h; py += 24) {
                const y = (oy - py) / 25;
                const slope = f(t, y);
                if (!Number.isFinite(slope)) continue;
                const ang = Math.atan(slope);
                ctx.beginPath(); ctx.moveTo(px - 7 * Math.cos(ang), py + 7 * Math.sin(ang));
                ctx.lineTo(px + 7 * Math.cos(ang), py - 7 * Math.sin(ang)); ctx.stroke();
            }
        }
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.5; ctx.beginPath();
        let t = 0, y = y0, dt = 0.04;
        for (let i = 0; i <= 100; i++) {
            const px = (t / 4) * w, py = oy - Math.max(-3, Math.min(3, y)) * 25;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            const k1 = f(t, y), k2 = f(t + dt / 2, y + dt * k1 / 2), k3 = f(t + dt / 2, y + dt * k2 / 2), k4 = f(t + dt, y + dt * k3);
            y += (dt / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
            t += dt;
            if (!Number.isFinite(y)) break;
        }
        ctx.stroke();
        const out = document.getElementById('u4m10-out');
        if (out) out.innerHTML = `y' = ${expr}, y(0) = ${y0} &rarr; RK4 trajectory on [0, 4]`;
    };

    window.renderU4M20 = function () {
        const b = parseFloat(document.getElementById('u4m20-b')?.value || 0.6);
        const k = parseFloat(document.getElementById('u4m20-k')?.value || 4.0);
        const c = setupCanvas('u4m20-canvas', 145);
        if (!c) return;
        const { ctx, w, h } = c;
        const oy = h / 2;
        ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.stroke();
        const disc = b * b - 4 * k;
        let regime = disc > 1e-4 ? 'Overdamped' : (Math.abs(disc) <= 1e-4 ? 'Critically Damped' : 'Underdamped');
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2; ctx.beginPath();
        let y = 1.8, v = 0, dt = 0.04;
        for (let i = 0; i <= 250; i++) {
            const px = (i / 250) * w, py = oy - y * 30;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            const acc = -b * v - k * y;
            v += acc * dt; y += v * dt;
        }
        ctx.stroke();
        const out = document.getElementById('u4m20-out');
        if (out) out.innerHTML = `y'' + ${b}y' + ${k}y = 0 &bull; Δ = ${disc.toFixed(2)} &rarr; <strong>${regime}</strong>`;
    };

    window.renderU4M30 = function () {
        const w0 = parseFloat(document.getElementById('u4m30-w0')?.value || 3.0);
        const wf = parseFloat(document.getElementById('u4m30-wf')?.value || 2.5);
        const c = setupCanvas('u4m30-canvas', 145);
        if (!c) return;
        const { ctx, w, h } = c;
        const oy = h / 2;
        ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.stroke();
        ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2; ctx.beginPath();
        const nearRes = Math.abs(w0 - wf) < 0.15;
        for (let px = 0; px <= w; px += 2) {
            const t = (px / w) * 16;
            const y = nearRes ? (t / (2 * w0)) * Math.sin(w0 * t) : (Math.cos(wf * t) - Math.cos(w0 * t)) / (w0 * w0 - wf * wf);
            const py = oy - Math.max(-2.5, Math.min(2.5, y)) * 24;
            if (px === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        const out = document.getElementById('u4m30-out');
        if (out) out.innerHTML = `y'' + ${w0}²y = cos(${wf}t) &rarr; <strong style="color:${nearRes ? '#b91c1c' : '#064e3b'}">${nearRes ? 'RESONANCE (Amplitude Grows Linearly!)' : 'Beating / Bounded Response'}</strong>`;
    };

    window.renderU4M40 = function () {
        const a = parseFloat(document.getElementById('u4m40-a')?.value || -0.3);
        const b = parseFloat(document.getElementById('u4m40-b')?.value || 1.0);
        const cc = parseFloat(document.getElementById('u4m40-c')?.value || -1.0);
        const d = parseFloat(document.getElementById('u4m40-d')?.value || -0.3);
        const c = setupCanvas('u4m40-canvas', 145);
        if (!c) return;
        const { ctx, w, h } = c;
        const ox = w / 2, oy = h / 2, sc = 24;
        ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();
        [[-2, 1.5], [2, -1.5], [-1.5, -2], [1.5, 2]].forEach(([x0, y0]) => {
            let x = x0, y = y0;
            ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 1.5; ctx.beginPath();
            for (let i = 0; i < 80; i++) {
                const px = ox + x * sc, py = oy - y * sc;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                const dx = a * x + b * y, dy = cc * x + d * y;
                x += dx * 0.06; y += dy * 0.06;
                if (Math.hypot(x, y) > 6) break;
            }
            ctx.stroke();
        });
        const tr = a + d, det = a * d - b * cc, disc = tr * tr - 4 * det;
        const cls = det < 0 ? 'Saddle (Unstable)' : (disc < 0 ? (tr < 0 ? 'Stable Spiral' : (tr > 0 ? 'Unstable Spiral' : 'Center')) : (tr < 0 ? 'Stable Node' : 'Unstable Node'));
        const out = document.getElementById('u4m40-out');
        if (out) out.innerHTML = `tr = ${tr.toFixed(2)}, det = ${det.toFixed(2)} &rarr; <strong>${cls}</strong>`;
    };

    // ================= UNIT 5: FOURIER & LAPLACE TRANSFORMS =================
    window.renderU5M10 = function () {
        const N = parseInt(document.getElementById('u5m10-n')?.value || 5);
        const wave = document.getElementById('u5m10-wave')?.value || 'square';
        const el = document.getElementById('val-u5m10-n'); if (el) el.textContent = N;
        const c = setupCanvas('u5m10-canvas', 145);
        if (!c) return;
        const { ctx, w, h } = c;
        const cy = h / 2, amp = h * 0.34;
        ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
        ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 2; ctx.beginPath();
        for (let px = 0; px <= w; px += 2) {
            const t = (px / w) * Math.PI * 2;
            let s = 0;
            if (wave === 'square') {
                for (let n = 1; n <= N; n += 2) s += (4 / Math.PI) * Math.sin(n * t) / n;
            } else if (wave === 'saw') {
                for (let n = 1; n <= N; n++) s += (2 / Math.PI) * (n % 2 === 1 ? 1 : -1) * Math.sin(n * t) / n;
            } else {
                for (let n = 1; n <= N; n += 2) {
                    const k = (n - 1) / 2;
                    s += (8 / (Math.PI * Math.PI)) * (k % 2 === 0 ? 1 : -1) * Math.sin(n * t) / (n * n);
                }
            }
            const py = cy - s * amp;
            if (px === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
    };

    window.renderU5M20 = function () {
        const f1 = parseInt(document.getElementById('u5m20-f1')?.value || 2);
        const f2 = parseInt(document.getElementById('u5m20-f2')?.value || 5);
        const c = setupCanvas('u5m20-canvas', 145);
        if (!c) return;
        const { ctx, w, h } = c;
        const bins = 10, bw = (w - 40) / bins;
        ctx.strokeStyle = '#94a3b8'; ctx.beginPath(); ctx.moveTo(20, h - 20); ctx.lineTo(w - 20, h - 20); ctx.stroke();
        for (let k = 0; k < bins; k++) {
            const mag = (k === f1 || k === f2) ? (k === f1 && k === f2 ? 1.0 : 0.7) : 0.05;
            const bh = mag * (h - 45);
            ctx.fillStyle = (k === f1 || k === f2) ? '#4f46e5' : '#cbd5e1';
            ctx.fillRect(24 + k * bw, h - 20 - bh, bw * 0.65, bh);
            ctx.fillStyle = '#475569'; ctx.font = '10px monospace';
            ctx.fillText(k, 24 + k * bw + bw * 0.25, h - 7);
        }
        const out = document.getElementById('u5m20-out');
        if (out) out.innerHTML = `DFT Magnitude |X[k]| peaks at k = <strong>${f1}</strong> and k = <strong>${f2}</strong>`;
    };

    window.renderU5M30 = function () {
        const a = parseFloat(document.getElementById('u5m30-a')?.value || 1.5);
        const c = setupCanvas('u5m30-canvas', 145);
        if (!c) return;
        const { ctx, w, h } = c;
        const oy = h - 22;
        ctx.strokeStyle = '#94a3b8'; ctx.beginPath(); ctx.moveTo(15, oy); ctx.lineTo(w - 10, oy); ctx.stroke();
        ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 2.5; ctx.beginPath();
        for (let px = 15; px <= w - 10; px += 2) {
            const t = ((px - 15) / (w - 25)) * 4;
            const y = Math.exp(-a * t);
            const py = oy - y * (h - 40);
            if (px === 15) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        const out = document.getElementById('u5m30-out');
        if (out) out.innerHTML = `L{e^(-${a}t)} = <strong>1 / (s + ${a})</strong> &bull; Pole at s = -${a} (${a > 0 ? 'Stable Decay' : 'Unstable'})`;
    };

    window.renderU5M40 = function () {
        const a = parseFloat(document.getElementById('u5m40-a')?.value || 1);
        const b = parseFloat(document.getElementById('u5m40-b')?.value || 2);
        const cv = setupCanvas('u5m40-canvas', 140);
        if (cv) {
            const { ctx, w, h } = cv;
            const oy = h * 0.65;
            ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(15, oy); ctx.lineTo(w - 15, oy); ctx.stroke();
            const disc = a * a - 4 * b;
            ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 2.2; ctx.beginPath();
            for (let px = 15; px <= w - 15; px += 2) {
                const t = ((px - 15) / (w - 30)) * 8;
                let ht = 0;
                if (disc < -1e-6) {
                    const wd = Math.sqrt(-disc) / 2;
                    ht = Math.exp(-a * t / 2) * Math.sin(wd * t) / wd;
                } else if (Math.abs(disc) <= 1e-6) {
                    ht = t * Math.exp(-a * t / 2);
                } else {
                    const sd = Math.sqrt(disc);
                    ht = (Math.exp((-a + sd) * t / 2) - Math.exp((-a - sd) * t / 2)) / sd;
                }
                const py = oy - Math.max(-0.5, Math.min(1.2, ht)) * 75;
                if (px === 15) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.stroke();
            ctx.fillStyle = '#334155'; ctx.font = 'bold 11px Inter';
            ctx.fillText('Impulse Response h(t)', 18, 18);
        }
        const out = document.getElementById('u5m40-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                Transfer Function H(s) = 1 / (s² + ${a}s + ${b})<br>
                Convolution: y(t) = (h * u)(t) = ∫₀ᵗ h(τ) u(t - τ) dτ<br>
                DC Gain H(0) = <strong>${(1 / (b || 1)).toFixed(3)}</strong>
            </div>`;
    };

    // ================= UNIT 6: NUMERICAL METHODS =================
    window.renderU6M10 = function () {
        const a = parseFloat(document.getElementById('u6m10-a')?.value || 1);
        const e = parseFloat(document.getElementById('u6m10-e')?.value || 0.01);
        // Matrix [[1, 1], [1, 1+e]]
        const condApprox = 4 / Math.abs(e || 1e-6);
        const cv = setupCanvas('u6m10-canvas', 140);
        if (cv) {
            const { ctx, w, h } = cv;
            const ox = w / 2, oy = h / 2;
            ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(15, oy); ctx.lineTo(w - 15, oy); ctx.moveTo(ox, 10); ctx.lineTo(ox, h - 10); ctx.stroke();
            const slope1 = -1;
            const slope2 = -a / ((a + e) || 1e-4);
            ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(20, oy - (-50 * slope1 + 15)); ctx.lineTo(w - 20, oy - (50 * slope1 + 15)); ctx.stroke();
            ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(20, oy - (-50 * slope2 + 12)); ctx.lineTo(w - 20, oy - (50 * slope2 + 12)); ctx.stroke();
            ctx.fillStyle = '#334155'; ctx.font = 'bold 11px Inter';
            ctx.fillText(`Near-parallel lines (ε = ${e})`, 16, 18);
        }
        const out = document.getElementById('u6m10-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                Near-singular A = [[${a}, ${a}], [${a}, ${(a + e).toFixed(4)}]]<br>
                Perturbation ε = ${e} &rarr; Condition Number κ(A) ≈ <strong>${condApprox.toExponential(2)}</strong><br>
                ${condApprox > 100 ? '<span style="color:#b91c1c; font-weight:700;">Ill-conditioned: rounding errors amplify!</span>' : '<span style="color:#064e3b; font-weight:700;">Well-conditioned system.</span>'}
            </div>`;
    };

    window.renderU6M20 = function () {
        const expr = document.getElementById('u6m20-expr')?.value || 'x^2 - 2';
        const f = (window.MathEval && MathEval.compile(expr, ['x'])) || (x => x * x - 2);
        let x = parseFloat(document.getElementById('u6m20-x0')?.value || 2);
        let rows = [];
        const steps = [];
        for (let k = 0; k < 4; k++) {
            const fx = f(x);
            const dfx = (f(x + 1e-5) - f(x - 1e-5)) / 2e-5;
            steps.push({ x, fx, dfx });
            rows.push(`k=${k}: x=${x.toFixed(6)}, |f(x)|=${Math.abs(fx).toExponential(1)}`);
            if (Math.abs(dfx) < 1e-10) break;
            x = x - fx / dfx;
        }
        const cv = setupCanvas('u6m20-canvas', 140);
        if (cv) {
            const { ctx, w, h } = cv;
            const xmin = -1, xmax = 3.5, oy = h * 0.68;
            const toPx = vx => 20 + ((vx - xmin) / (xmax - xmin)) * (w - 40);
            const toPy = vy => oy - Math.max(-4, Math.min(5, vy)) * 16;
            ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(15, oy); ctx.lineTo(w - 15, oy); ctx.stroke();
            ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 2; ctx.beginPath();
            for (let px = 20; px <= w - 20; px += 2) {
                const vx = xmin + ((px - 20) / (w - 40)) * (xmax - xmin);
                const py = toPy(f(vx));
                if (px === 20) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.stroke();
            steps.slice(0, 3).forEach((s, i) => {
                const px = toPx(s.x), py = toPy(s.fx);
                const nx = s.x - s.fx / (s.dfx || 1);
                ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.4;
                ctx.beginPath(); ctx.moveTo(px, oy); ctx.lineTo(px, py); ctx.lineTo(toPx(nx), oy); ctx.stroke();
                ctx.fillStyle = i === 0 ? '#b91c1c' : '#d97706';
                ctx.beginPath(); ctx.arc(px, py, 3.5, 0, Math.PI * 2); ctx.fill();
            });
        }
        const out = document.getElementById('u6m20-out');
        if (out) out.innerHTML = `<div class="v-step-box">Newton-Raphson for ${expr} = 0:<br>${rows.join('<br>')}</div>`;
    };

    window.renderU6M30 = function () {
        const expr = document.getElementById('u6m30-expr')?.value || 'x^2';
        const f = (window.MathEval && MathEval.compile(expr, ['x'])) || (x => x * x);
        const a = parseFloat(document.getElementById('u6m30-a')?.value || 0);
        const b = parseFloat(document.getElementById('u6m30-b')?.value || 2);
        const n = parseInt(document.getElementById('u6m30-n')?.value || 4);
        const el = document.getElementById('val-u6m30-n'); if (el) el.textContent = n;
        const hStep = (b - a) / n;
        let trap = 0.5 * (f(a) + f(b)), simp = f(a) + f(b);
        for (let i = 1; i < n; i++) {
            const xi = a + i * hStep, yi = f(xi);
            trap += yi;
            simp += (i % 2 === 1 ? 4 : 2) * yi;
        }
        trap *= hStep; simp *= hStep / 3;
        const ref = window.MathEval ? MathEval.simpson1D(f, a, b, 100) : simp;
        const cv = setupCanvas('u6m30-canvas', 140);
        if (cv) {
            const { ctx, w, h } = cv;
            const oy = h - 20;
            let maxY = 1;
            for (let i = 0; i <= 40; i++) maxY = Math.max(maxY, Math.abs(f(a + (b - a) * (i / 40))));
            const toPx = vx => 25 + ((vx - a) / ((b - a) || 1)) * (w - 50);
            const toPy = vy => oy - (vy / maxY) * (h - 42);
            ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(15, oy); ctx.lineTo(w - 15, oy); ctx.stroke();
            for (let i = 0; i < n; i++) {
                const x0 = a + i * hStep, x1 = x0 + hStep;
                ctx.fillStyle = 'rgba(217, 119, 6, 0.2)'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.moveTo(toPx(x0), oy); ctx.lineTo(toPx(x0), toPy(f(x0)));
                ctx.lineTo(toPx(x1), toPy(f(x1))); ctx.lineTo(toPx(x1), oy);
                ctx.closePath(); ctx.fill(); ctx.stroke();
            }
            ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 2.2; ctx.beginPath();
            for (let i = 0; i <= 50; i++) {
                const vx = a + (b - a) * (i / 50);
                const px = toPx(vx), py = toPy(f(vx));
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.stroke();
        }
        const out = document.getElementById('u6m30-out');
        if (out) out.innerHTML = `
            <div class="v-step-box">
                ∫<sub>${a}</sub><sup>${b}</sup> (${expr}) dx &approx; <strong>${ref.toFixed(5)}</strong> (Ref)<br>
                Trap (n=${n}): <strong>${trap.toFixed(5)}</strong> &bull; Simp 1/3: <strong>${simp.toFixed(5)}</strong>
            </div>`;
    };

    window.renderU6M40 = function () {
        const expr = document.getElementById('u6m40-expr')?.value || '-y';
        const f = (window.MathEval && MathEval.compile(expr, ['t', 'y'])) || ((t, y) => -y);
        const y0 = parseFloat(document.getElementById('u6m40-y0')?.value || 1);
        const hStep = parseFloat(document.getElementById('u6m40-h')?.value || 0.25);
        const c = setupCanvas('u6m40-canvas', 145);
        if (!c) return;
        const { ctx, w, h } = c;
        const oy = h * 0.72;
        ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(15, oy); ctx.lineTo(w - 10, oy); ctx.stroke();
        // Fine RK4 reference on [0, 3]
        let tr = 0, yr = y0, dr = 0.03;
        const refPts = [[0, y0]];
        let maxY = Math.max(1.2, Math.abs(y0));
        while (tr < 3) {
            const k1 = f(tr, yr), k2 = f(tr + dr / 2, yr + dr * k1 / 2), k3 = f(tr + dr / 2, yr + dr * k2 / 2), k4 = f(tr + dr, yr + dr * k3);
            yr += (dr / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
            tr += dr;
            if (!Number.isFinite(yr)) break;
            maxY = Math.max(maxY, Math.abs(yr));
            refPts.push([tr, yr]);
        }
        const toX = tt => 15 + (tt / 3) * (w - 25);
        const toY = yy => oy - (yy / (maxY * 1.15)) * (h * 0.58);
        ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 2; ctx.beginPath();
        refPts.forEach(([tt, yy], i) => i === 0 ? ctx.moveTo(toX(tt), toY(yy)) : ctx.lineTo(toX(tt), toY(yy)));
        ctx.stroke();
        // Forward Euler steps
        let t = 0, y = y0;
        ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 1.8; ctx.beginPath();
        while (t <= 3.001) {
            const px = toX(t), py = toY(y);
            if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            y = y + hStep * f(t, y);
            t += hStep;
            if (!Number.isFinite(y)) break;
        }
        ctx.stroke();
        const out = document.getElementById('u6m40-out');
        if (out) out.innerHTML = `y' = ${expr}, y(0)=${y0}, h=${hStep}: <span style="color:#064e3b">Green=RK4 Ref</span>, <span style="color:#dc2626">Red=Euler</span>`;
    };

    // Init all present labs
    function initAll() {
        ['renderU2M10','renderU2M20','renderU2M30','renderU2M40','renderU2M50','renderU2M60',
         'renderU3M10','renderU3M20','renderU3M30','renderU3M40','renderU3M50',
         'renderU4M10','renderU4M20','renderU4M30','renderU4M40',
         'renderU5M10','renderU5M20','renderU5M30','renderU5M40',
         'renderU6M10','renderU6M20','renderU6M30','renderU6M40'].forEach(fn => {
            if (typeof window[fn] === 'function') window[fn]();
        });
    }
    window.addEventListener('DOMContentLoaded', initAll);
    if (document.readyState === 'complete' || document.readyState === 'interactive') initAll();
})();
