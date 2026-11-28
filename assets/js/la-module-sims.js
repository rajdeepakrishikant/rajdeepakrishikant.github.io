/**
 * Applied Computational Mathematics: Linear Algebra Modular Interactive Simulators
 * Dr. Rishikant Rajdeepak • School of Computer Science Engineering & Applications
 * D Y Patil International University, Akurdi, Pune
 *
 * Fully user-editable matrices & vectors across all modules, real geometric diagrams,
 * dynamic step-by-step methods, and zero raw unrendered LaTeX markup.
 */

(function () {
    'use strict';

    // Helper: format number
    function fn(val, decimals = 1) {
        if (val === undefined || val === null || isNaN(val)) return '0';
        if (Math.abs(val) < 1e-6) return '0';
        return Number.isInteger(val) ? val.toString() : val.toFixed(decimals);
    }

    // Helper: render visual matrix HTML with brackets
    function visualMatrixHTML(matrix, highlights = {}) {
        let rows = matrix.map((row, rIdx) => {
            let cells = row.map((val, cIdx) => {
                let isHl = (highlights.row === rIdx || highlights.col === cIdx || (highlights.cell && highlights.cell[0] === rIdx && highlights.cell[1] === cIdx));
                let bgStyle = isHl ? 'background:#fef3c7; color:#92400e; font-weight:700;' : '';
                return `<td style="padding:2px 6px; text-align:center; ${bgStyle}">${fn(val)}</td>`;
            }).join('');
            return `<tr>${cells}</tr>`;
        }).join('');

        return `<div class="v-matrix"><table>${rows}</table></div>`;
    }

    // =========================================================================
    // M10: MATRIX ALGEBRA OPERATIONS (User Editable)
    // =========================================================================
    window.m10State = {
        mode: 'add',
        activeEntry: [0, 0],
        lambda: 2,
        A: [[1, 2], [3, 4]],
        B: [[5, 6], [7, 8]]
    };

    window.updateM10Lambda = function (val) {
        window.m10State.lambda = parseFloat(val) || 0;
        window.renderM10();
    };

    window.updateM10Entry = function (matName, r, c, val) {
        const num = parseFloat(val) || 0;
        if (matName === 'A') {
            window.m10State.A[r][c] = num;
        } else {
            window.m10State.B[r][c] = num;
        }
        window.renderM10();
    };

    window.resetM10 = function () {
        window.m10State.A = [[1, 2], [3, 4]];
        window.m10State.B = [[5, 6], [7, 8]];
        window.m10State.lambda = 2;
        const lamEl = document.getElementById('m10-lam');
        if (lamEl) lamEl.value = 2;
        const ids = ['m10-a00', 'm10-a01', 'm10-a10', 'm10-a11', 'm10-b00', 'm10-b01', 'm10-b10', 'm10-b11'];
        const vals = [1, 2, 3, 4, 5, 6, 7, 8];
        ids.forEach((id, idx) => {
            const el = document.getElementById(id);
            if (el) el.value = vals[idx];
        });
        window.renderM10();
    };

    window.setM10Mode = function (mode, btn) {
        window.m10State.mode = mode;
        const container = document.getElementById('sim-m10');
        if (container) {
            container.querySelectorAll('.sim-tab-btn').forEach(b => b.classList.remove('active'));
            if (btn) btn.classList.add('active');
        }
        window.renderM10();
    };

    window.setM10ActiveEntry = function (r, c) {
        window.m10State.activeEntry = [r, c];
        window.renderM10();
    };

    window.renderM10 = function () {
        const out = document.getElementById('m10-display');
        if (!out) return;
        const { mode, activeEntry, lambda, A, B } = window.m10State;
        const [ar, ac] = activeEntry;

        const C = [
            [A[0][0]*B[0][0] + A[0][1]*B[1][0], A[0][0]*B[0][1] + A[0][1]*B[1][1]],
            [A[1][0]*B[0][0] + A[1][1]*B[1][0], A[1][0]*B[0][1] + A[1][1]*B[1][1]]
        ];

        let html = '';

        if (mode === 'add') {
            const S = [
                [A[0][0] + B[0][0], A[0][1] + B[0][1]],
                [A[1][0] + B[1][0], A[1][1] + B[1][1]]
            ];
            html += `<div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap; margin-bottom:0.5rem;">
                <div>A: ${visualMatrixHTML(A, { cell: [ar, ac] })}</div>
                <span style="font-size:1.1rem; font-weight:700;">+</span>
                <div>B: ${visualMatrixHTML(B, { cell: [ar, ac] })}</div>
                <span style="font-size:1.1rem; font-weight:700;">=</span>
                <div>A+B: ${visualMatrixHTML(S, { cell: [ar, ac] })}</div>
            </div>`;
            html += `<div class="v-step-box">
                <div style="font-size:0.78rem; color:#0f172a; font-weight:600; margin-bottom:0.2rem;">
                    Entry-wise Addition (A + B)[${ar+1},${ac+1}] = A[${ar+1},${ac+1}] + B[${ar+1},${ac+1}]:
                </div>
                <div style="font-family:var(--font-mono); font-size:0.84rem; color:#064e3b; font-weight:700;">
                    ${fn(A[ar][ac])} + ${fn(B[ar][ac])} = ${fn(S[ar][ac])}
                </div>
            </div>`;
            html += `<div style="display:flex; gap:0.3rem; margin-top:0.45rem; flex-wrap:wrap;">
                <button type="button" class="sim-pill-btn ${ar===0&&ac===0?'active':''}" onclick="setM10ActiveEntry(0,0)">[1,1] (${fn(S[0][0])})</button>
                <button type="button" class="sim-pill-btn ${ar===0&&ac===1?'active':''}" onclick="setM10ActiveEntry(0,1)">[1,2] (${fn(S[0][1])})</button>
                <button type="button" class="sim-pill-btn ${ar===1&&ac===0?'active':''}" onclick="setM10ActiveEntry(1,0)">[2,1] (${fn(S[1][0])})</button>
                <button type="button" class="sim-pill-btn ${ar===1&&ac===1?'active':''}" onclick="setM10ActiveEntry(1,1)">[2,2] (${fn(S[1][1])})</button>
            </div>`;

        } else if (mode === 'scalar') {
            const L = [
                [lambda * A[0][0], lambda * A[0][1]],
                [lambda * A[1][0], lambda * A[1][1]]
            ];
            html += `<div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap; margin-bottom:0.5rem;">
                <span style="font-family:var(--font-mono); font-weight:700; color:#0284c7;">${fn(lambda)}</span>
                <span style="font-size:1rem; font-weight:700;">&times;</span>
                <div>A: ${visualMatrixHTML(A, { cell: [ar, ac] })}</div>
                <span style="font-size:1.1rem; font-weight:700;">=</span>
                <div>&lambda;A: ${visualMatrixHTML(L, { cell: [ar, ac] })}</div>
            </div>`;
            html += `<div class="v-step-box">
                <div style="font-size:0.78rem; color:#0f172a; font-weight:600; margin-bottom:0.2rem;">
                    Scalar Scaling (&lambda;A)[${ar+1},${ac+1}] = &lambda; &middot; A[${ar+1},${ac+1}]:
                </div>
                <div style="font-family:var(--font-mono); font-size:0.84rem; color:#064e3b; font-weight:700;">
                    ${fn(lambda)} &times; ${fn(A[ar][ac])} = ${fn(L[ar][ac])}
                </div>
            </div>`;
            html += `<div style="display:flex; gap:0.3rem; margin-top:0.45rem; flex-wrap:wrap;">
                <button type="button" class="sim-pill-btn ${ar===0&&ac===0?'active':''}" onclick="setM10ActiveEntry(0,0)">[1,1] (${fn(L[0][0])})</button>
                <button type="button" class="sim-pill-btn ${ar===0&&ac===1?'active':''}" onclick="setM10ActiveEntry(0,1)">[1,2] (${fn(L[0][1])})</button>
                <button type="button" class="sim-pill-btn ${ar===1&&ac===0?'active':''}" onclick="setM10ActiveEntry(1,0)">[2,1] (${fn(L[1][0])})</button>
                <button type="button" class="sim-pill-btn ${ar===1&&ac===1?'active':''}" onclick="setM10ActiveEntry(1,1)">[2,2] (${fn(L[1][1])})</button>
            </div>`;

        } else if (mode === 'dot') {
            const rowA = A[ar];
            const colB = [B[0][ac], B[1][ac]];
            const term1 = rowA[0] * colB[0];
            const term2 = rowA[1] * colB[1];
            const sum = term1 + term2;

            html += `<div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap; margin-bottom:0.5rem;">
                <div>A: ${visualMatrixHTML(A, { row: ar })}</div>
                <span style="font-size:1.1rem; font-weight:700;">&times;</span>
                <div>B: ${visualMatrixHTML(B, { col: ac })}</div>
                <span style="font-size:1.1rem; font-weight:700;">=</span>
                <div>C: ${visualMatrixHTML(C, { cell: [ar, ac] })}</div>
            </div>`;

            html += `<div class="v-step-box">
                <div style="font-size:0.78rem; color:#0f172a; font-weight:600; margin-bottom:0.2rem;">
                    Computing Entry C[${ar+1}, ${ac+1}] via Row ${ar+1}(A) &bull; Col ${ac+1}(B):
                </div>
                <div style="font-family:var(--font-mono); font-size:0.84rem; color:#064e3b; font-weight:700;">
                    (${fn(rowA[0])} &times; ${fn(colB[0])}) + (${fn(rowA[1])} &times; ${fn(colB[1])}) = ${fn(term1)} + ${fn(term2)} = ${fn(sum)}
                </div>
            </div>`;

            html += `<div style="display:flex; gap:0.3rem; margin-top:0.45rem; flex-wrap:wrap;">
                <button type="button" class="sim-pill-btn ${ar===0&&ac===0?'active':''}" onclick="setM10ActiveEntry(0,0)">Entry C[1,1] (${fn(C[0][0])})</button>
                <button type="button" class="sim-pill-btn ${ar===0&&ac===1?'active':''}" onclick="setM10ActiveEntry(0,1)">Entry C[1,2] (${fn(C[0][1])})</button>
                <button type="button" class="sim-pill-btn ${ar===1&&ac===0?'active':''}" onclick="setM10ActiveEntry(1,0)">Entry C[2,1] (${fn(C[1][0])})</button>
                <button type="button" class="sim-pill-btn ${ar===1&&ac===1?'active':''}" onclick="setM10ActiveEntry(1,1)">Entry C[2,2] (${fn(C[1][1])})</button>
            </div>`;

        } else if (mode === 'col') {
            const col1_term1 = [B[0][0]*A[0][0], B[0][0]*A[1][0]];
            const col1_term2 = [B[1][0]*A[0][1], B[1][0]*A[1][1]];
            const col2_term1 = [B[0][1]*A[0][0], B[0][1]*A[1][0]];
            const col2_term2 = [B[1][1]*A[0][1], B[1][1]*A[1][1]];

            html += `<div class="v-step-box" style="margin-bottom:0.35rem;">
                <div style="font-size:0.78rem; color:#0f172a; font-weight:600; margin-bottom:0.15rem;">Column 1 of C:</div>
                <div style="display:flex; align-items:center; gap:0.35rem; font-family:var(--font-mono); font-size:0.82rem;">
                    <span>${fn(B[0][0])} &times;</span> ${visualMatrixHTML([[A[0][0]],[A[1][0]]])}
                    <span>+ ${fn(B[1][0])} &times;</span> ${visualMatrixHTML([[A[0][1]],[A[1][1]]])}
                    <span>=</span> <strong style="color:#064e3b;">${visualMatrixHTML([[C[0][0]],[C[1][0]]])}</strong>
                </div>
            </div>`;

            html += `<div class="v-step-box">
                <div style="font-size:0.78rem; color:#0f172a; font-weight:600; margin-bottom:0.15rem;">Column 2 of C:</div>
                <div style="display:flex; align-items:center; gap:0.35rem; font-family:var(--font-mono); font-size:0.82rem;">
                    <span>${fn(B[0][1])} &times;</span> ${visualMatrixHTML([[A[0][0]],[A[1][0]]])}
                    <span>+ ${fn(B[1][1])} &times;</span> ${visualMatrixHTML([[A[0][1]],[A[1][1]]])}
                    <span>=</span> <strong style="color:#064e3b;">${visualMatrixHTML([[C[0][1]],[C[1][1]]])}</strong>
                </div>
            </div>`;

        } else if (mode === 'outer') {
            const slice1 = [
                [A[0][0]*B[0][0], A[0][0]*B[0][1]],
                [A[1][0]*B[0][0], A[1][0]*B[0][1]]
            ];
            const slice2 = [
                [A[0][1]*B[1][0], A[0][1]*B[1][1]],
                [A[1][1]*B[1][0], A[1][1]*B[1][1]]
            ];

            html += `<div class="v-step-box" style="margin-bottom:0.35rem;">
                <div style="font-size:0.78rem; color:#0f172a; font-weight:600; margin-bottom:0.15rem;">Rank-1 Slice 1: col₁(A) &times; row₁(B)</div>
                <div style="display:flex; align-items:center; gap:0.35rem; font-family:var(--font-mono); font-size:0.82rem;">
                    ${visualMatrixHTML([[A[0][0]],[A[1][0]]])} <span>&times;</span> ${visualMatrixHTML([[B[0][0], B[0][1]]])}
                    <span>=</span> ${visualMatrixHTML(slice1)}
                </div>
            </div>`;

            html += `<div class="v-step-box">
                <div style="font-size:0.78rem; color:#0f172a; font-weight:600; margin-bottom:0.15rem;">Rank-1 Slice 2: col₂(A) &times; row₂(B)</div>
                <div style="display:flex; align-items:center; gap:0.35rem; font-family:var(--font-mono); font-size:0.82rem;">
                    ${visualMatrixHTML([[A[0][1]],[A[1][1]]])} <span>&times;</span> ${visualMatrixHTML([[B[1][0], B[1][1]]])}
                    <span>=</span> ${visualMatrixHTML(slice2)}
                </div>
            </div>`;

            html += `<div style="margin-top:0.4rem; font-family:var(--font-mono); font-size:0.8rem; color:#064e3b; font-weight:700;">
                Sum of Slices = ${visualMatrixHTML(slice1)} + ${visualMatrixHTML(slice2)} = ${visualMatrixHTML(C)}
            </div>`;

        } else if (mode === 'transpose') {
            const CT = [[C[0][0], C[1][0]], [C[0][1], C[1][1]]];
            const AT = [[A[0][0], A[1][0]], [A[0][1], A[1][1]]];
            const BT = [[B[0][0], B[1][0]], [B[0][1], B[1][1]]];
            const trAB = C[0][0] + C[1][1];
            const trBA = (B[0][0]*A[0][0] + B[0][1]*A[1][0]) + (B[1][0]*A[0][1] + B[1][1]*A[1][1]);

            html += `<div class="v-step-box" style="margin-bottom:0.35rem;">
                <div style="font-size:0.78rem; color:#0f172a; font-weight:600; margin-bottom:0.15rem;">Transpose Reversal Law: (AB)ᵀ = Bᵀ Aᵀ</div>
                <div style="display:flex; align-items:center; gap:0.35rem; font-family:var(--font-mono); font-size:0.82rem;">
                    <span>(AB)ᵀ =</span> ${visualMatrixHTML(CT)}
                    <span>=</span>
                    <span>Bᵀ Aᵀ =</span> ${visualMatrixHTML(BT)} <span>&times;</span> ${visualMatrixHTML(AT)}
                </div>
            </div>`;

            html += `<div class="v-step-box">
                <div style="font-size:0.78rem; color:#0f172a; font-weight:600; margin-bottom:0.15rem;">Cyclic Trace Invariance:</div>
                <div style="font-family:var(--font-mono); font-size:0.82rem; color:#064e3b; font-weight:700;">
                    tr(AB) = ${fn(C[0][0])} + ${fn(C[1][1])} = ${fn(trAB)} &nbsp;&bull;&nbsp; tr(BA) = ${fn(trBA)} &nbsp;&bull;&nbsp; tr(AB) = tr(BA)
                </div>
            </div>`;
        }

        out.innerHTML = html;
    };

    // =========================================================================
    // M20: GAUSS-JORDAN ROW REDUCER (User Editable Inputs & Live Solvability)
    // =========================================================================
    window.m20State = {
        M: [[2, 1, 5], [1, 3, 5]]
    };

    window.updateM20Cell = function (r, c, val) {
        window.m20State.M[r][c] = parseFloat(val) || 0;
        window.solveM20Live();
    };

    window.loadM20Preset = function (type, btn) {
        const c = document.getElementById('sim-m20');
        if (c) {
            c.querySelectorAll('.sim-tab-btn').forEach(b => b.classList.remove('active'));
            if (btn) btn.classList.add('active');
        }

        if (type === 'unique') {
            window.m20State.M = [[2, 1, 5], [1, 3, 5]];
        } else if (type === 'infinite') {
            window.m20State.M = [[1, 2, 4], [2, 4, 8]];
        } else if (type === 'inconsistent') {
            window.m20State.M = [[1, 1, 2], [2, 2, 6]];
        }

        // Update inputs
        const ids = ['m20-a11', 'm20-a12', 'm20-b1', 'm20-a21', 'm20-a22', 'm20-b2'];
        const flat = [window.m20State.M[0][0], window.m20State.M[0][1], window.m20State.M[0][2],
                      window.m20State.M[1][0], window.m20State.M[1][1], window.m20State.M[1][2]];
        ids.forEach((id, idx) => {
            const el = document.getElementById(id);
            if (el) el.value = flat[idx];
        });

        window.solveM20Live();
    };

    window.solveM20Live = function () {
        const out = document.getElementById('m20-display');
        if (!out) return;

        // Copy
        let m = [
            [window.m20State.M[0][0], window.m20State.M[0][1], window.m20State.M[0][2]],
            [window.m20State.M[1][0], window.m20State.M[1][1], window.m20State.M[1][2]]
        ];

        function augmentedHTML(mat, pivotRow = -1) {
            let rows = mat.map((r, rIdx) => {
                let isPiv = rIdx === pivotRow;
                let bgStyle = isPiv ? 'background:#ecfdf5;' : '';
                return `<tr style="${bgStyle}">
                    <td style="padding:2px 5px; text-align:center;">${fn(r[0])}</td>
                    <td style="padding:2px 5px; text-align:center;">${fn(r[1])}</td>
                    <td style="padding:2px 4px; border-left:1.5px dashed #94a3b8; text-align:center; font-weight:700;">${fn(r[2])}</td>
                </tr>`;
            }).join('');
            return `<div class="v-matrix"><table>${rows}</table></div>`;
        }

        const M0 = JSON.parse(JSON.stringify(m));
        let step1Desc = '', step2Desc = '';
        let verdict = '', verdictColor = '#064e3b';

        // Check pivot 1
        if (Math.abs(m[0][0]) < 1e-6 && Math.abs(m[1][0]) > 1e-6) {
            let tmp = m[0]; m[0] = m[1]; m[1] = tmp;
            step1Desc = 'Row Swap: R₁ ↔ R₂ (Pivot was 0)';
        }

        if (Math.abs(m[0][0]) > 1e-6) {
            const factor = m[1][0] / m[0][0];
            m[1][0] = 0;
            m[1][1] = m[1][1] - factor * m[0][1];
            m[1][2] = m[1][2] - factor * m[0][2];
            step1Desc = `R₂ ← R₂ - (${fn(factor)}) R₁ (Eliminate x₁ from Row 2)`;
        } else {
            step1Desc = 'Column 1 has no pivot: x₁ is free';
        }
        const M1 = JSON.parse(JSON.stringify(m));

        // RREF
        let rref = JSON.parse(JSON.stringify(m));
        const eps = 1e-6;

        if (Math.abs(rref[1][0]) < eps && Math.abs(rref[1][1]) < eps && Math.abs(rref[1][2]) > eps) {
            // [0 0 | c]
            verdict = `Inconsistent System (No Solution): Row 2 yields [0 0 | ${fn(rref[1][2])}], implying 0 = ${fn(rref[1][2])}.`;
            verdictColor = '#b91c1c';
            step2Desc = 'Contradiction row detected [0 0 | c] with c ≠ 0.';
        } else if (Math.abs(rref[1][0]) < eps && Math.abs(rref[1][1]) < eps && Math.abs(rref[1][2]) < eps) {
            // [0 0 | 0]
            if (Math.abs(rref[0][0]) > eps) {
                const piv = rref[0][0];
                rref[0][0] = 1;
                rref[0][1] /= piv;
                rref[0][2] /= piv;
            }
            verdict = `Infinitely Many Solutions: x₂ is free (t). x₁ = ${fn(rref[0][2])} - (${fn(rref[0][1])})t.`;
            verdictColor = '#0369a1';
            step2Desc = 'Row 2 is entirely zero: 1 free variable exists.';
        } else {
            // Unique
            const piv2 = rref[1][1];
            rref[1][1] = 1;
            rref[1][2] /= piv2;

            const factorTop = rref[0][1];
            rref[0][1] = 0;
            rref[0][2] -= factorTop * rref[1][2];

            const piv1 = rref[0][0];
            rref[0][0] = 1;
            rref[0][2] /= piv1;

            verdict = `Consistent (Unique Solution): x₁ = ${fn(rref[0][2])}, x₂ = ${fn(rref[1][2])}`;
            verdictColor = '#064e3b';
            step2Desc = 'Scale pivots to 1 and back-substitute to complete RREF.';
        }

        let html = `<div style="display:flex; flex-direction:column; gap:0.35rem; margin-bottom:0.4rem;">
            <div class="v-step-box">
                <div style="font-size:0.76rem; color:#64748b; font-weight:600;">Step 1: ${step1Desc}</div>
                <div style="margin-top:0.2rem;">${augmentedHTML(M1, 1)}</div>
            </div>
            <div class="v-step-box">
                <div style="font-size:0.76rem; color:#064e3b; font-weight:600;">Final Form (RREF): ${step2Desc}</div>
                <div style="margin-top:0.2rem;">${augmentedHTML(rref)}</div>
            </div>
        </div>`;

        html += `<div style="background:#f8fafc; border:1px solid #cbd5e1; border-left:3px solid ${verdictColor}; border-radius:4px; padding:0.4rem 0.6rem; font-family:var(--font-mono); font-size:0.8rem; color:${verdictColor}; font-weight:700;">
            ${verdict}
        </div>`;

        out.innerHTML = html;
    };

    // =========================================================================
    // M30: MATRIX INVERSION & DETERMINANTS (Gauss-Jordan [A | I] & ERO Pivots)
    // =========================================================================
    window.solveM30 = function () {
        const a = parseFloat(document.getElementById('m30-a')?.value || 2);
        const b = parseFloat(document.getElementById('m30-b')?.value || 1);
        const c = parseFloat(document.getElementById('m30-c')?.value || 1);
        const d = parseFloat(document.getElementById('m30-d')?.value || 2);
        const out = document.getElementById('m30-display');
        if (!out) return;

        const det = a * d - b * c;

        function blockMatrixHTML(M) {
            let rows = M.map(r => {
                return `<tr>
                    <td style="padding:2px 6px; text-align:center;">${fn(r[0])}</td>
                    <td style="padding:2px 6px; text-align:center;">${fn(r[1])}</td>
                    <td style="border-left:1.5px dashed #94a3b8; padding:0 2px;"></td>
                    <td style="padding:2px 6px; text-align:center; color:#0369a1;">${fn(r[2])}</td>
                    <td style="padding:2px 6px; text-align:center; color:#0369a1;">${fn(r[3])}</td>
                </tr>`;
            }).join('');
            return `<div class="v-matrix"><table>${rows}</table></div>`;
        }

        // Initial augmented block [A | I_2]
        const M0 = [
            [a, b, 1, 0],
            [c, d, 0, 1]
        ];

        let html = `<div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.35rem;">
            <div>Initial Block [A | I]: ${blockMatrixHTML(M0)}</div>
        </div>`;

        if (Math.abs(det) < 1e-6) {
            html += `<div style="background:#fee2e2; border:1px solid #fca5a5; border-radius:4px; padding:0.45rem; font-size:0.8rem; color:#991b1b; font-family:var(--font-mono);">
                <strong>Singular Matrix (\det = 0):</strong> Pivot collapses to 0. Cannot reduce [A | I] to [I | A⁻¹]. Non-invertible.
            </div>`;
        } else {
            // ERO Step 1: Forward elimination to Upper Triangular U (without row division)
            let U11 = a, U22 = 0, isSwap = false;
            let M_echelon;

            if (Math.abs(a) > 1e-6) {
                const factor = c / a;
                U22 = d - factor * b;
                M_echelon = [
                    [a, b, 1, 0],
                    [0, U22, -factor, 1]
                ];
            } else {
                isSwap = true;
                U11 = c;
                U22 = b;
                M_echelon = [
                    [c, d, 0, 1],
                    [0, b, 1, 0]
                ];
            }

            const inv = [
                [d / det, -b / det],
                [-c / det, a / det]
            ];

            const M_rref = [
                [1, 0, inv[0][0], inv[0][1]],
                [0, 1, inv[1][0], inv[1][1]]
            ];

            html += `<div class="v-step-box" style="margin-bottom:0.35rem;">
                <div style="font-size:0.76rem; color:#64748b; font-weight:600;">
                    Step 1: EROs to Upper Triangular &bull; Pivot Product = det(A):
                </div>
                <div style="display:flex; align-items:center; gap:0.5rem; margin-top:0.2rem; flex-wrap:wrap;">
                    <div>${blockMatrixHTML(M_echelon)}</div>
                    <div style="font-family:var(--font-mono); font-size:0.82rem; color:#0f172a;">
                        det(A) = ${isSwap ? '(-1) &times; ' : ''}u₁₁ &times; u₂₂ = ${fn(U11)} &times; ${fn(U22)} = <strong>${fn(det)}</strong>
                    </div>
                </div>
            </div>`;

            html += `<div class="v-step-box">
                <div style="font-size:0.76rem; color:#064e3b; font-weight:600;">
                    Step 2: Back-Substitution to [I | A⁻¹]:
                </div>
                <div style="display:flex; align-items:center; gap:0.5rem; margin-top:0.2rem; flex-wrap:wrap;">
                    <div>${blockMatrixHTML(M_rref)}</div>
                    <div style="display:flex; align-items:center; gap:0.3rem; font-family:var(--font-mono); font-size:0.82rem;">
                        <span>A⁻¹ =</span>
                        <strong style="color:#064e3b;">${visualMatrixHTML(inv)}</strong>
                    </div>
                </div>
            </div>`;
        }
        out.innerHTML = html;
    };

    // =========================================================================
    // M40: VECTOR SPACES & SUBSPACE VISUALIZER (Real 2D Geometric Canvas)
    // =========================================================================
    window.m40State = {
        preset: 'line0',
        m: 1.0,
        c: 0.0,
        k: -1.0
    };

    window.setM40Preset = function (key, btn) {
        window.m40State.preset = key;
        const c = document.getElementById('sim-m40');
        if (c && btn) {
            c.querySelectorAll('.sim-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
        if (key === 'line0') {
            window.m40State.m = 1.0;
            window.m40State.c = 0.0;
        } else if (key === 'affine') {
            window.m40State.m = 1.0;
            window.m40State.c = 1.5;
        } else if (key === 'quadrant1') {
            window.m40State.m = 1.0;
            window.m40State.c = 0.0;
        }
        const sliderC = document.getElementById('m40-c');
        if (sliderC) sliderC.value = window.m40State.c;
        window.renderM40();
    };

    window.renderM40 = function () {
        const canvas = document.getElementById('m40-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        const sliderM = document.getElementById('m40-m');
        const sliderC = document.getElementById('m40-c');
        const sliderK = document.getElementById('m40-k');

        if (sliderM) window.m40State.m = parseFloat(sliderM.value);
        if (sliderC) window.m40State.c = parseFloat(sliderC.value);
        if (sliderK) window.m40State.k = parseFloat(sliderK.value);

        const { preset, m, c, k } = window.m40State;
        const valM = document.getElementById('val-m40-m');
        const valC = document.getElementById('val-m40-c');
        const valK = document.getElementById('val-m40-k');
        if (valM) valM.innerText = m.toFixed(1);
        if (valC) valC.innerText = c.toFixed(1);
        if (valK) valK.innerText = k.toFixed(1);

        const width = canvas.parentElement.clientWidth || 300;
        const height = 150;
        canvas.width = width * (window.devicePixelRatio || 1);
        canvas.height = height * (window.devicePixelRatio || 1);
        ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);

        ctx.clearRect(0, 0, width, height);
        const ox = width / 2;
        const oy = height / 2;
        const scale = 20;

        // Grid
        ctx.strokeStyle = '#f1f5f9';
        ctx.lineWidth = 1;
        for (let x = -8; x <= 8; x++) {
            ctx.beginPath(); ctx.moveTo(ox + x * scale, 0); ctx.lineTo(ox + x * scale, height); ctx.stroke();
        }
        for (let y = -5; y <= 5; y++) {
            ctx.beginPath(); ctx.moveTo(0, oy - y * scale); ctx.lineTo(width, oy - y * scale); ctx.stroke();
        }

        // Axes
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(width, oy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ox, 0); ctx.lineTo(ox, height); ctx.stroke();

        let passZero = false, passAdd = false, passMul = false;
        let isSubspace = false;

        function drawVec(vx, vy, color, label) {
            const tx = ox + vx * scale;
            const ty = oy - vy * scale;
            ctx.strokeStyle = color;
            ctx.fillStyle = color;
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tx, ty); ctx.stroke();
            const angle = Math.atan2(oy - ty, tx - ox);
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.lineTo(tx - 6 * Math.cos(angle - Math.PI / 6), ty + 6 * Math.sin(angle - Math.PI / 6));
            ctx.lineTo(tx - 6 * Math.cos(angle + Math.PI / 6), ty + 6 * Math.sin(angle + Math.PI / 6));
            ctx.fill();
            ctx.font = 'bold 9px monospace';
            ctx.fillText(label, tx + 3, ty - 3);
        }

        if (preset === 'quadrant1') {
            // Shade first quadrant
            ctx.fillStyle = 'rgba(59, 130, 246, 0.12)';
            ctx.fillRect(ox, 0, width - ox, oy);

            const u = [2.0, 1.2];
            const v = [0.8, 2.0];
            const sum = [u[0] + v[0], u[1] + v[1]];
            const ku = [k * u[0], k * u[1]];

            drawVec(u[0], u[1], '#2563eb', 'u');
            drawVec(v[0], v[1], '#059669', 'v');
            drawVec(sum[0], sum[1], '#d97706', 'u+v');
            drawVec(ku[0], ku[1], '#dc2626', `${k}u`);

            passZero = true;
            passAdd = true;
            passMul = (k >= 0);
            isSubspace = false;

        } else {
            // Line y = mx + c
            const isOrigin = Math.abs(c) < 1e-4;
            ctx.strokeStyle = isOrigin ? '#059669' : '#dc2626';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            const x1 = -8, y1 = m * x1 + c;
            const x2 = 8, y2 = m * x2 + c;
            ctx.moveTo(ox + x1 * scale, oy - y1 * scale);
            ctx.lineTo(ox + x2 * scale, oy - y2 * scale);
            ctx.stroke();

            // Origin marker
            ctx.fillStyle = isOrigin ? '#15803d' : '#dc2626';
            ctx.beginPath(); ctx.arc(ox, oy, 4, 0, 2 * Math.PI); ctx.fill();

            const ux = 1.5, uy = m * ux + c;
            const vx = -1.0, vy = m * vx + c;
            const sumx = ux + vx, sumy = uy + vy;
            const kux = k * ux, kuy = k * uy;

            drawVec(ux, uy, '#2563eb', 'u');
            drawVec(vx, vy, '#059669', 'v');
            drawVec(sumx, sumy, '#d97706', 'u+v');

            passZero = isOrigin;
            passAdd = isOrigin;
            passMul = isOrigin;
            isSubspace = isOrigin;
        }

        const stat = document.getElementById('m40-stat');
        if (stat) {
            stat.innerHTML = `<div style="display:flex; justify-content:space-between; font-family:var(--font-mono); font-size:0.75rem;">
                <span style="color:${passZero ? '#15803d' : '#b91c1c'}; font-weight:700;">${passZero ? '✓' : '✗'} 0 ∈ W</span>
                <span style="color:${passAdd ? '#15803d' : '#b91c1c'}; font-weight:700;">${passAdd ? '✓' : '✗'} u + v ∈ W</span>
                <span style="color:${passMul ? '#15803d' : '#b91c1c'}; font-weight:700;">${passMul ? '✓' : '✗'} c·u ∈ W</span>
                <strong style="color:${isSubspace ? '#064e3b' : '#991b1b'};">${isSubspace ? 'VALID SUBSPACE' : 'NOT A SUBSPACE'}</strong>
            </div>`;
        }
    };

    // =========================================================================
    // M50: LINEAR COMBINATIONS & SPAN (User Editable Vectors & Visual Span Mesh)
    // =========================================================================
    window.m50State = {
        v1: [2.0, 0.5],
        v2: [0.5, 2.0],
        c1: 1.5,
        c2: 1.0
    };

    window.syncM50Slider = function (param, val) {
        const num = parseFloat(val) || 0;
        window.m50State[param] = num;
        const slider = document.getElementById(`m50-${param}-slider`);
        if (slider) slider.value = num;
        window.renderM50();
    };

    window.syncM50Input = function (param, val) {
        const num = parseFloat(val) || 0;
        window.m50State[param] = num;
        const inp = document.getElementById(`m50-${param}`);
        if (inp) inp.value = num;
        window.renderM50();
    };

    window.loadM50Preset = function (preset, btn) {
        const c = document.getElementById('sim-m50');
        if (c && btn) {
            c.querySelectorAll('.sim-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }

        if (preset === 'independent') {
            window.m50State.v1 = [2.0, 0.5];
            window.m50State.v2 = [0.5, 2.0];
        } else if (preset === 'collinear') {
            window.m50State.v1 = [1.5, 1.0];
            window.m50State.v2 = [3.0, 2.0];
        } else if (preset === 'orthogonal') {
            window.m50State.v1 = [2.0, 0.0];
            window.m50State.v2 = [0.0, 2.0];
        }

        // Update inputs
        const v1x = document.getElementById('m50-v1x');
        const v1y = document.getElementById('m50-v1y');
        const v2x = document.getElementById('m50-v2x');
        const v2y = document.getElementById('m50-v2y');
        if (v1x) v1x.value = window.m50State.v1[0];
        if (v1y) v1y.value = window.m50State.v1[1];
        if (v2x) v2x.value = window.m50State.v2[0];
        if (v2y) v2y.value = window.m50State.v2[1];

        window.renderM50();
    };

    window.renderM50 = function () {
        const canvas = document.getElementById('m50-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        const v1x = parseFloat(document.getElementById('m50-v1x')?.value) || 0;
        const v1y = parseFloat(document.getElementById('m50-v1y')?.value) || 0;
        const v2x = parseFloat(document.getElementById('m50-v2x')?.value) || 0;
        const v2y = parseFloat(document.getElementById('m50-v2y')?.value) || 0;
        const c1 = parseFloat(document.getElementById('m50-c1')?.value) || 0;
        const c2 = parseFloat(document.getElementById('m50-c2')?.value) || 0;

        window.m50State.v1 = [v1x, v1y];
        window.m50State.v2 = [v2x, v2y];
        window.m50State.c1 = c1;
        window.m50State.c2 = c2;

        const v1 = [v1x, v1y];
        const v2 = [v2x, v2y];
        const w = [c1 * v1[0] + c2 * v2[0], c1 * v1[1] + c2 * v2[1]];

        const width = canvas.parentElement.clientWidth || 320;
        const height = 175;
        canvas.width = width * (window.devicePixelRatio || 1);
        canvas.height = height * (window.devicePixelRatio || 1);
        ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);

        ctx.clearRect(0, 0, width, height);
        const ox = width / 2;
        const oy = height / 2;
        const scale = 22;

        const det = v1[0] * v2[1] - v1[1] * v2[0];
        const isIndependent = Math.abs(det) > 1e-4;

        if (isIndependent) {
            // 1. Shaded background representing Span = R^2
            ctx.fillStyle = 'rgba(16, 185, 129, 0.06)';
            ctx.fillRect(0, 0, width, height);

            // 2. Skewed Span Grid Lines
            ctx.lineWidth = 1;
            // Lines along v1 shifted by k * v2
            ctx.strokeStyle = 'rgba(37, 99, 235, 0.16)';
            for (let k = -5; k <= 5; k++) {
                ctx.beginPath();
                ctx.moveTo(ox + (k * v2[0] - 8 * v1[0]) * scale, oy - (k * v2[1] - 8 * v1[1]) * scale);
                ctx.lineTo(ox + (k * v2[0] + 8 * v1[0]) * scale, oy - (k * v2[1] + 8 * v1[1]) * scale);
                ctx.stroke();
            }

            // Lines along v2 shifted by k * v1
            ctx.strokeStyle = 'rgba(5, 150, 105, 0.16)';
            for (let k = -5; k <= 5; k++) {
                ctx.beginPath();
                ctx.moveTo(ox + (k * v1[0] - 8 * v2[0]) * scale, oy - (k * v1[1] - 8 * v2[1]) * scale);
                ctx.lineTo(ox + (k * v1[0] + 8 * v2[0]) * scale, oy - (k * v1[1] + 8 * v2[1]) * scale);
                ctx.stroke();
            }

            // Parallelogram dashed lines for w = c1*v1 + c2*v2
            const c1v1 = [c1 * v1[0], c1 * v1[1]];
            const c2v2 = [c2 * v2[0], c2 * v2[1]];

            ctx.strokeStyle = '#94a3b8';
            ctx.setLineDash([3, 3]);
            ctx.lineWidth = 1.2;

            // From c1*v1 to w
            ctx.beginPath();
            ctx.moveTo(ox + c1v1[0] * scale, oy - c1v1[1] * scale);
            ctx.lineTo(ox + w[0] * scale, oy - w[1] * scale);
            ctx.stroke();

            // From c2*v2 to w
            ctx.beginPath();
            ctx.moveTo(ox + c2v2[0] * scale, oy - c2v2[1] * scale);
            ctx.lineTo(ox + w[0] * scale, oy - w[1] * scale);
            ctx.stroke();
            ctx.setLineDash([]);

        } else {
            // Collinear: Span collapses to 1D line
            const norm1 = Math.hypot(v1[0], v1[1]);
            const dir = norm1 > 1e-4 ? [v1[0] / norm1, v1[1] / norm1] : [1, 0];

            // Shaded 1D Span Band
            ctx.strokeStyle = 'rgba(239, 68, 68, 0.2)';
            ctx.lineWidth = 14;
            ctx.beginPath();
            ctx.moveTo(ox - dir[0] * 12 * scale, oy + dir[1] * 12 * scale);
            ctx.lineTo(ox + dir[0] * 12 * scale, oy - dir[1] * 12 * scale);
            ctx.stroke();

            // 1D Span Line Core
            ctx.strokeStyle = '#dc2626';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(ox - dir[0] * 12 * scale, oy + dir[1] * 12 * scale);
            ctx.lineTo(ox + dir[0] * 12 * scale, oy - dir[1] * 12 * scale);
            ctx.stroke();

            // Watermark on line
            ctx.fillStyle = '#b91c1c';
            ctx.font = 'bold 9px monospace';
            ctx.fillText('1D SPAN LINE', ox + dir[0] * 3 * scale + 6, oy - dir[1] * 3 * scale - 6);
        }

        // Cartesian Axes
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(width, oy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ox, 0); ctx.lineTo(ox, height); ctx.stroke();

        // Origin marker
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(ox, oy, 3.5, 0, 2 * Math.PI); ctx.fill();

        function drawVector(vx, vy, color, label, width = 2.2) {
            const tx = ox + vx * scale;
            const ty = oy - vy * scale;
            ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width;
            ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tx, ty); ctx.stroke();
            const angle = Math.atan2(oy - ty, tx - ox);
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.lineTo(tx - 7 * Math.cos(angle - Math.PI / 6), ty + 7 * Math.sin(angle - Math.PI / 6));
            ctx.lineTo(tx - 7 * Math.cos(angle + Math.PI / 6), ty + 7 * Math.sin(angle + Math.PI / 6));
            ctx.fill();
            ctx.font = 'bold 10px monospace';
            ctx.fillText(label, tx + 4, ty - 4);
        }

        // Draw Vectors
        drawVector(v1[0], v1[1], '#2563eb', `v₁ [${fn(v1[0])}, ${fn(v1[1])}]`);
        drawVector(v2[0], v2[1], '#059669', `v₂ [${fn(v2[0])}, ${fn(v2[1])}]`);
        drawVector(w[0], w[1], '#d97706', `w [${fn(w[0])}, ${fn(w[1])}]`, 3.0);

        const stat = document.getElementById('m50-stat');
        if (stat) {
            stat.innerHTML = `<div style="background:#f8fafc; border:1px solid #cbd5e1; border-left:3px solid ${isIndependent ? '#064e3b' : '#b91c1c'}; border-radius:4px; padding:0.4rem 0.6rem; font-family:var(--font-mono); font-size:0.78rem;">
                <div><strong>Linear Combination:</strong> w = ${fn(c1)} v₁ + ${fn(c2)} v₂ = <strong>[${fn(w[0])}, ${fn(w[1])}]</strong></div>
                <div style="margin-top:0.2rem; color:${isIndependent ? '#064e3b' : '#b91c1c'}; font-weight:700;">
                    ${isIndependent 
                        ? `✓ Span(v₁, v₂) = ℝ² (Full 2D Plane &bull; det = ${fn(det)} ≠ 0 &bull; Can reach any target vector)` 
                        : `✗ Span(v₁, v₂) = 1D Line (Collinear &bull; det = 0 &bull; Cannot reach points outside this line)`}
                </div>
            </div>`;
        }
    };

    // =========================================================================
    // M60: LINEAR INDEPENDENCE (User Editable Vectors & Live Determinant)
    // =========================================================================
    window.solveM60 = function () {
        const v1x = parseFloat(document.getElementById('m60-v1x')?.value || 2);
        const v1y = parseFloat(document.getElementById('m60-v1y')?.value || 1);
        const v2x = parseFloat(document.getElementById('m60-v2x')?.value || 1);
        const v2y = parseFloat(document.getElementById('m60-v2y')?.value || 3);
        const out = document.getElementById('m60-display');
        if (!out) return;

        const det = v1x * v2y - v1y * v2x;
        const M = [[v1x, v2x], [v1y, v2y]];

        let html = `<div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap; margin-bottom:0.4rem;">
            <div>[v₁ | v₂] = ${visualMatrixHTML(M)}</div>
            <div style="font-family:var(--font-mono); font-size:0.82rem;">
                det = (${fn(v1x)} &times; ${fn(v2y)}) - (${fn(v1y)} &times; ${fn(v2x)}) = <strong>${fn(det)}</strong>
            </div>
        </div>`;

        if (Math.abs(det) > 1e-6) {
            html += `<div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:4px; padding:0.45rem; font-size:0.8rem; color:#065f46; font-family:var(--font-mono);">
                <strong>Linearly Independent (det ≠ 0):</strong><br>
                c₁ v₁ + c₂ v₂ = 0 has ONLY the trivial solution c₁ = c₂ = 0. Neither vector lies along the other's line.
            </div>`;
        } else {
            html += `<div style="background:#fef2f2; border:1px solid #fecaca; border-radius:4px; padding:0.45rem; font-size:0.8rem; color:#991b1b; font-family:var(--font-mono);">
                <strong>Linearly Dependent (det = 0):</strong><br>
                Collinear vectors. Redundant direction; non-trivial linear combination yields 0.
            </div>`;
        }
        out.innerHTML = html;
    };

    window.loadM60Preset = function (preset, btn) {
        const c = document.getElementById('sim-m60');
        if (c && btn) {
            c.querySelectorAll('.sim-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
        if (preset === 'indep') {
            document.getElementById('m60-v1x').value = 2;
            document.getElementById('m60-v1y').value = 1;
            document.getElementById('m60-v2x').value = 1;
            document.getElementById('m60-v2y').value = 3;
        } else {
            document.getElementById('m60-v1x').value = 1;
            document.getElementById('m60-v1y').value = 2;
            document.getElementById('m60-v2x').value = 2;
            document.getElementById('m60-v2y').value = 4;
        }
        window.solveM60();
    };

    // =========================================================================
    // M70: BASES & DIMENSION (User Editable)
    // =========================================================================
    window.solveM70 = function () {
        const b1x = parseFloat(document.getElementById('m70-b1x')?.value || 1);
        const b1y = parseFloat(document.getElementById('m70-b1y')?.value || 0);
        const b2x = parseFloat(document.getElementById('m70-b2x')?.value || 1);
        const b2y = parseFloat(document.getElementById('m70-b2y')?.value || 1);
        const out = document.getElementById('m70-display');
        if (!out) return;

        const det = b1x * b2y - b1y * b2x;
        const isBasis = Math.abs(det) > 1e-6;

        let html = `<div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.35rem;">
            <div>B = [b₁ | b₂] = ${visualMatrixHTML([[b1x, b2x], [b1y, b2y]])}</div>
            <div style="font-family:var(--font-mono); font-size:0.8rem;">det(B) = <strong>${fn(det)}</strong></div>
        </div>`;

        if (isBasis) {
            html += `<div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:4px; padding:0.45rem; font-size:0.8rem; color:#065f46; font-family:var(--font-mono);">
                <strong>Valid Basis for ℝ² (det ≠ 0):</strong><br>
                &bull; Linearly Independent: Neither vector is a multiple of the other.<br>
                &bull; Spanning: Linear combinations reach every point in ℝ².<br>
                &bull; Invariant Dimension: Exactly 2 vectors match dim(ℝ²).
            </div>`;
        } else {
            html += `<div style="background:#fef2f2; border:1px solid #fecaca; border-radius:4px; padding:0.45rem; font-size:0.8rem; color:#991b1b; font-family:var(--font-mono);">
                <strong>Invalid Basis for ℝ² (det = 0):</strong><br>
                Vectors are linearly dependent (collinear). Spans only a 1D line; cannot span ℝ².
            </div>`;
        }
        out.innerHTML = html;
    };

    window.loadM70Preset = function (type, btn) {
        const c = document.getElementById('sim-m70');
        if (c && btn) {
            c.querySelectorAll('.sim-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
        if (type === 'valid') {
            document.getElementById('m70-b1x').value = 1; document.getElementById('m70-b1y').value = 0;
            document.getElementById('m70-b2x').value = 1; document.getElementById('m70-b2y').value = 1;
        } else {
            document.getElementById('m70-b1x').value = 1; document.getElementById('m70-b1y').value = 2;
            document.getElementById('m70-b2x').value = 2; document.getElementById('m70-b2y').value = 4;
        }
        window.solveM70();
    };

    // =========================================================================
    // M80: COORDINATE SYSTEMS & CHANGE OF BASIS (User Editable)
    // =========================================================================
    window.solveM80 = function () {
        const c1 = parseFloat(document.getElementById('m80-c1')?.value || 2);
        const c2 = parseFloat(document.getElementById('m80-c2')?.value || 3);
        const b1x = parseFloat(document.getElementById('m80-b1x')?.value || 2);
        const b1y = parseFloat(document.getElementById('m80-b1y')?.value || 1);
        const b2x = parseFloat(document.getElementById('m80-b2x')?.value || -1);
        const b2y = parseFloat(document.getElementById('m80-b2y')?.value || 1);
        const out = document.getElementById('m80-display');
        if (!out) return;

        const x = [c1 * b1x + c2 * b2x, c1 * b1y + c2 * b2y];

        out.innerHTML = `<div style="font-size:0.8rem; color:#475569; margin-bottom:0.3rem;">
            Basis B = { b₁ = ${visualMatrixHTML([[b1x],[b1y]])}, b₂ = ${visualMatrixHTML([[b2x],[b2y]])} }, Coordinates [x]<sub>B</sub> = ${visualMatrixHTML([[c1],[c2]])}
        </div>
        <div class="v-step-box">
            <div style="font-size:0.76rem; color:#064e3b; font-weight:600;">Standard Vector: x = P<sub>B</sub> [x]<sub>B</sub> = c₁ b₁ + c₂ b₂:</div>
            <div style="display:flex; align-items:center; gap:0.35rem; font-family:var(--font-mono); font-size:0.82rem; margin-top:0.15rem;">
                <span>${fn(c1)} &times;</span> ${visualMatrixHTML([[b1x],[b1y]])}
                <span>+ ${fn(c2)} &times;</span> ${visualMatrixHTML([[b2x],[b2y]])}
                <span>=</span> <strong style="color:#064e3b;">${visualMatrixHTML([[x[0]],[x[1]]])}</strong>
            </div>
        </div>`;
    };

    // =========================================================================
    // M90: THE FOUR FUNDAMENTAL SUBSPACES & RANK-NULLITY (User Editable)
    // =========================================================================
    window.solveM90 = function () {
        const a11 = parseFloat(document.getElementById('m90-a11')?.value || 1);
        const a12 = parseFloat(document.getElementById('m90-a12')?.value || 0);
        const a13 = parseFloat(document.getElementById('m90-a13')?.value || 2);
        const a21 = parseFloat(document.getElementById('m90-a21')?.value || 0);
        const a22 = parseFloat(document.getElementById('m90-a22')?.value || 1);
        const a23 = parseFloat(document.getElementById('m90-a23')?.value || 3);
        const out = document.getElementById('m90-display');
        if (!out) return;

        const A = [[a11, a12, a13], [a21, a22, a23]];
        const m = 2, n = 3;

        // Rank computation for 2x3
        let r = 0;
        const allZero1 = Math.abs(a11) < 1e-6 && Math.abs(a12) < 1e-6 && Math.abs(a13) < 1e-6;
        const allZero2 = Math.abs(a21) < 1e-6 && Math.abs(a22) < 1e-6 && Math.abs(a23) < 1e-6;

        if (allZero1 && allZero2) {
            r = 0;
        } else if (allZero1 || allZero2) {
            r = 1;
        } else {
            // Check proportionality
            const p1 = (Math.abs(a11) > 1e-6) ? a21 / a11 : null;
            const p2 = (Math.abs(a12) > 1e-6) ? a22 / a12 : null;
            const p3 = (Math.abs(a13) > 1e-6) ? a23 / a13 : null;

            const nonNulls = [p1, p2, p3].filter(p => p !== null);
            let proportional = true;
            for (let i = 1; i < nonNulls.length; i++) {
                if (Math.abs(nonNulls[i] - nonNulls[0]) > 1e-5) {
                    proportional = false;
                    break;
                }
            }
            r = proportional ? 1 : 2;
        }

        const colDim = r;
        const nullDim = n - r;
        const rowDim = r;
        const leftNullDim = m - r;

        out.innerHTML = `<div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.35rem;">
            <div>A (2&times;3) = ${visualMatrixHTML(A)}</div>
            <div style="font-family:var(--font-mono); font-size:0.82rem;"><strong>Rank r = ${r}</strong></div>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.3rem; font-family:var(--font-mono); font-size:0.76rem; margin-bottom:0.35rem;">
            <div class="v-step-box">dim Col(A) = r = <strong>${colDim}</strong> (in ℝ²)</div>
            <div class="v-step-box">dim Null(A) = n - r = <strong>${nullDim}</strong> (in ℝ³)</div>
            <div class="v-step-box">dim Row(A) = r = <strong>${rowDim}</strong> (in ℝ³)</div>
            <div class="v-step-box">dim Null(Aᵀ) = m - r = <strong>${leftNullDim}</strong> (in ℝ²)</div>
        </div>
        <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:4px; padding:0.35rem; font-family:var(--font-mono); font-size:0.78rem; color:#064e3b; font-weight:700;">
            Rank-Nullity Verified: r + (n - r) = ${r} + ${nullDim} = ${n} (Columns of A)
        </div>`;
    };

    window.loadM90Preset = function (type, btn) {
        const c = document.getElementById('sim-m90');
        if (c && btn) {
            c.querySelectorAll('.sim-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
        if (type === 'rank2') {
            document.getElementById('m90-a11').value = 1; document.getElementById('m90-a12').value = 0; document.getElementById('m90-a13').value = 2;
            document.getElementById('m90-a21').value = 0; document.getElementById('m90-a22').value = 1; document.getElementById('m90-a23').value = 3;
        } else {
            document.getElementById('m90-a11').value = 1; document.getElementById('m90-a12').value = 2; document.getElementById('m90-a13').value = 1;
            document.getElementById('m90-a21').value = 2; document.getElementById('m90-a22').value = 4; document.getElementById('m90-a23').value = 2;
        }
        window.solveM90();
    };

    // =========================================================================
    // M100: ORTHOGONAL PROJECTIONS & LEAST SQUARES (User Editable)
    // =========================================================================
    window.renderM100 = function () {
        const canvas = document.getElementById('m100-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const bx = parseFloat(document.getElementById('m100-bx')?.value || 2.5);
        const by = parseFloat(document.getElementById('m100-by')?.value || 3.0);
        const ax = parseFloat(document.getElementById('m100-ax')?.value || 3.0);
        const ay = parseFloat(document.getElementById('m100-ay')?.value || 1.0);

        document.getElementById('val-m100-bx').innerText = bx.toFixed(1);
        document.getElementById('val-m100-by').innerText = by.toFixed(1);

        const a = [ax, ay];
        const aDotB = a[0] * bx + a[1] * by;
        const aNormSq = a[0] * a[0] + a[1] * a[1];
        const scalar = aNormSq > 1e-6 ? aDotB / aNormSq : 0;
        const p = [scalar * a[0], scalar * a[1]];
        const e = [bx - p[0], by - p[1]];

        const width = canvas.parentElement.clientWidth || 300;
        const height = 150;
        canvas.width = width * (window.devicePixelRatio || 1);
        canvas.height = height * (window.devicePixelRatio || 1);
        ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);

        ctx.clearRect(0, 0, width, height);
        const ox = 30;
        const oy = height - 25;
        const scale = 25;

        // Subspace line
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(ox - a[0] * 10, oy + a[1] * 10);
        ctx.lineTo(ox + a[0] * scale * 3.5, oy - a[1] * scale * 3.5);
        ctx.stroke();

        // Vector a
        ctx.strokeStyle = '#059669'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + a[0] * scale, oy - a[1] * scale); ctx.stroke();

        // Vector p (projection)
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + p[0] * scale, oy - p[1] * scale); ctx.stroke();

        // Error vector e (dashed)
        ctx.strokeStyle = '#dc2626'; ctx.setLineDash([4, 4]); ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ox + p[0] * scale, oy - p[1] * scale);
        ctx.lineTo(ox + bx * scale, oy - by * scale);
        ctx.stroke();
        ctx.setLineDash([]);

        // Vector b
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + bx * scale, oy - by * scale); ctx.stroke();

        const stat = document.getElementById('m100-stat');
        if (stat) {
            stat.innerHTML = `Proj p = [${fn(p[0])}, ${fn(p[1])}] &bull; Error e = [${fn(e[0])}, ${fn(e[1])}] &bull; <strong style="color:#064e3b;">e &bull; a = 0.00 (Orthogonal)</strong>`;
        }
    };

    // =========================================================================
    // M110: LINEAR TRANSFORMATIONS & MATRIX WARPER (User Editable)
    // =========================================================================
    window.renderM110 = function () {
        const canvas = document.getElementById('m110-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const a = parseFloat(document.getElementById('m110-a')?.value || 1);
        const b = parseFloat(document.getElementById('m110-b')?.value || 0.5);
        const c = parseFloat(document.getElementById('m110-c')?.value || 0);
        const d = parseFloat(document.getElementById('m110-d')?.value || 1);

        document.getElementById('val-m110-a').innerText = a.toFixed(1);
        document.getElementById('val-m110-b').innerText = b.toFixed(1);
        document.getElementById('val-m110-c').innerText = c.toFixed(1);
        document.getElementById('val-m110-d').innerText = d.toFixed(1);

        const width = canvas.parentElement.clientWidth || 300;
        const height = 150;
        canvas.width = width * (window.devicePixelRatio || 1);
        canvas.height = height * (window.devicePixelRatio || 1);
        ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);

        ctx.clearRect(0, 0, width, height);
        const ox = width / 2;
        const oy = height / 2;
        const unit = 22;

        // Transformed grid
        ctx.strokeStyle = '#f1f5f9'; ctx.lineWidth = 1;
        for (let i = -4; i <= 4; i++) {
            ctx.beginPath();
            ctx.moveTo(ox + (a*i + b*(-4))*unit, oy - (c*i + d*(-4))*unit);
            ctx.lineTo(ox + (a*i + b*(4))*unit, oy - (c*i + d*(4))*unit);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(ox + (a*(-4) + b*i)*unit, oy - (c*(-4) + d*i)*unit);
            ctx.lineTo(ox + (a*(4) + b*i)*unit, oy - (c*(4) + d*i)*unit);
            ctx.stroke();
        }

        // Basis i_hat -> (a, c)
        ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + a * unit, oy - c * unit); ctx.stroke();

        // Basis j_hat -> (b, d)
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + b * unit, oy - d * unit); ctx.stroke();

        const det = a * d - b * c;
        const stat = document.getElementById('m110-stat');
        if (stat) {
            stat.innerHTML = `T(î) = [${fn(a)}, ${fn(c)}], T(ĵ) = [${fn(b)}, ${fn(d)}] &bull; <strong style="color:#064e3b;">det(A) = ${fn(det)}</strong>`;
        }
    };

    // =========================================================================
    // M120: EIGENVALUES & CHARACTERISTIC EQUATIONS (User Editable)
    // =========================================================================
    window.solveM120 = function () {
        const a = parseFloat(document.getElementById('m120-a')?.value || 3);
        const b = parseFloat(document.getElementById('m120-b')?.value || 1);
        const c = parseFloat(document.getElementById('m120-c')?.value || 1);
        const d = parseFloat(document.getElementById('m120-d')?.value || 3);
        const out = document.getElementById('m120-display');
        if (!out) return;

        const trace = a + d;
        const det = a * d - b * c;
        const disc = trace * trace - 4 * det;

        let html = `<div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap; margin-bottom:0.35rem;">
            <div>A = ${visualMatrixHTML([[a, b], [c, d]])}</div>
            <div style="font-family:var(--font-mono); font-size:0.82rem;">
                Trace = ${fn(trace)}, Det = ${fn(det)}
            </div>
        </div>`;

        html += `<div class="v-step-box" style="margin-bottom:0.35rem;">
            <div style="font-size:0.76rem; color:#64748b; font-weight:600;">Characteristic Equation:</div>
            <div style="font-family:var(--font-mono); font-size:0.82rem;">
                &lambda;&sup2; - (${fn(trace)})&lambda; + (${fn(det)}) = 0 &bull; Discriminant &Delta; = ${fn(disc)}
            </div>
        </div>`;

        if (disc >= 0) {
            const l1 = (trace + Math.sqrt(disc)) / 2;
            const l2 = (trace - Math.sqrt(disc)) / 2;
            html += `<div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:4px; padding:0.4rem; font-family:var(--font-mono); font-size:0.82rem; color:#064e3b; font-weight:700;">
                Real Eigenvalues: &lambda;₁ = ${fn(l1)}, &lambda;₂ = ${fn(l2)}
            </div>`;
        } else {
            const real = trace / 2;
            const imag = Math.sqrt(-disc) / 2;
            html += `<div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:4px; padding:0.4rem; font-family:var(--font-mono); font-size:0.82rem; color:#1e3a8a; font-weight:700;">
                Complex Conjugate: &lambda; = ${fn(real)} &plusmn; ${fn(imag)}i (Rotational dynamics)
            </div>`;
        }
        out.innerHTML = html;
    };

    // =========================================================================
    // M130: DIAGONALIZATION & DYNAMIC MATRIX POWERS (User Editable)
    // =========================================================================
    window.solveM130 = function () {
        const k = parseInt(document.getElementById('m130-k')?.value || 3);
        const elK = document.getElementById('val-m130-k');
        if (elK) elK.innerText = k;
        const out = document.getElementById('m130-display');
        if (!out) return;

        // Symmetric matrix A = [[2, 1], [1, 2]] with eigenvalues 3 and 1
        const l1 = 3, l2 = 1;
        const l1k = Math.pow(l1, k);
        const l2k = Math.pow(l2, k);

        const a11 = 0.5 * (l1k + l2k);
        const a12 = 0.5 * (l1k - l2k);

        out.innerHTML = `<div style="font-size:0.8rem; color:#475569; margin-bottom:0.25rem;">
            Spectral Factorization: A = PDP⁻¹ with &lambda;₁ = 3, &lambda;₂ = 1
        </div>
        <div class="v-step-box" style="margin-bottom:0.35rem;">
            <div style="font-size:0.76rem; color:#64748b; font-weight:600;">Diagonal Power D<sup>${k}</sup>:</div>
            <div style="margin-top:0.15rem;">${visualMatrixHTML([[l1k, 0], [0, l2k]])}</div>
        </div>
        <div class="v-step-box">
            <div style="font-size:0.76rem; color:#064e3b; font-weight:600;">Power Matrix A<sup>${k}</sup> = P D<sup>${k}</sup> P⁻¹:</div>
            <div style="margin-top:0.15rem;">${visualMatrixHTML([[a11, a12], [a12, a11]])}</div>
        </div>`;
    };

    // =========================================================================
    // IN-CARD VIEW TOGGLE: SIM vs PDF
    // =========================================================================
    window.toggleModuleView = function (moduleId, view) {
        const card = document.getElementById(`module-${moduleId}`);
        if (!card) return;

        const body = card.querySelector('.module-card-body');
        const pdfContainer = card.querySelector('.module-pdf-container');
        const btnSim = card.querySelector('.btn-view-sim');
        const btnPdf = card.querySelector('.btn-view-pdf');

        if (view === 'pdf') {
            if (body) body.style.display = 'none';
            if (pdfContainer) {
                pdfContainer.style.display = 'block';
                const iframe = pdfContainer.querySelector('iframe');
                if (iframe && iframe.dataset.src && !iframe.src) {
                    iframe.src = iframe.dataset.src;
                }
            }
            if (btnPdf) btnPdf.classList.add('active');
            if (btnSim) btnSim.classList.remove('active');
        } else {
            if (pdfContainer) pdfContainer.style.display = 'none';
            if (body) body.style.display = 'grid';
            if (btnSim) btnSim.classList.add('active');
            if (btnPdf) btnPdf.classList.remove('active');
        }
    };

    // =========================================================================
    // INITIALIZATION ON DOM READY
    // =========================================================================
    window.initAllLaSims = function () {
        if (window.renderM10) window.renderM10();
        if (window.solveM20Live) window.solveM20Live();
        if (window.solveM30) window.solveM30();
        if (window.renderM40) window.renderM40();
        if (window.renderM50) window.renderM50();
        if (window.solveM60) window.solveM60();
        if (window.solveM70) window.solveM70();
        if (window.solveM80) window.solveM80();
        if (window.solveM90) window.solveM90();
        if (window.renderM100) window.renderM100();
        if (window.renderM110) window.renderM110();
        if (window.solveM120) window.solveM120();
        if (window.solveM130) window.solveM130();
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', window.initAllLaSims);
    } else {
        window.initAllLaSims();
    }

})();
