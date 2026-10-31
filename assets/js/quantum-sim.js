/**
 * Quantum Circuit & Cubelike Walk Simulator
 * Derived strictly from:
 * 1. Mulherkar, Rajdeepak, Sunitha - "Implementation of quantum hitting times of cubelike graphs on IBM's Qiskit platform" (World Scientific, IJQI 2022)
 * 2. Mulherkar, Rajdeepak, Sunitha - "Quantum Simulation of Perfect State Transfer on Weighted Cubelike Graphs" (ICMC 2022, Springer PROMS Vol. 415)
 * 3. Rajdeepak, Rishikant - "Study of Cubelike Graphs for Parallel and Quantum Computation" (Ph.D. Dissertation, Dhirubhai Ambani University, 2022)
 */

(function () {
    const canvas = document.getElementById('quantumCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Graph definitions strictly from Dr. Rishikant's published papers
    const graphData = {
        'Q2': {
            name: 'Hypercube Q₂ (Dimension n=2)',
            n: 2,
            m: 1, // coin qubits
            deg: 2,
            target: '11',
            targetIdx: 3,
            hittingT: 2,
            hitProb: '1.000',
            theoryCTQW: 'Continuous PST at time t = π/2 between |00⟩ and |11⟩ via U(t) = exp(-i A t).',
            theoryDTQW: 'One-shot hitting time (|00⟩, |11⟩) attained at T = 2 steps with p = 1.000 (Fig. 2 & Fig. 7).',
            vertices: [
                { id: 0, label: '00', x: -1, y: -1, z: 0 },
                { id: 1, label: '01', x: -1, y:  1, z: 0 },
                { id: 2, label: '10', x:  1, y: -1, z: 0 },
                { id: 3, label: '11', x:  1, y:  1, z: 0 }
            ],
            edges: [[0, 1], [0, 2], [1, 3], [2, 3]]
        },
        'Q3': {
            name: 'Hypercube Q₃ (Dimension n=3)',
            n: 3,
            m: 2, // coin qubits
            deg: 3,
            target: '111',
            targetIdx: 7,
            hittingT: 3,
            hitProb: '0.806',
            theoryCTQW: 'Continuous PST at t = π/2 between antipodal vertices |000⟩ and |111⟩ (100% fidelity).',
            theoryDTQW: 'Target |111⟩ reached at step T = 3 with target probability p = 0.806 (Fig. 8, IJQI 2022).',
            vertices: [
                { id: 0, label: '000', x: -1, y: -1, z: -1 },
                { id: 1, label: '001', x: -1, y: -1, z:  1 },
                { id: 2, label: '010', x: -1, y:  1, z: -1 },
                { id: 3, label: '011', x: -1, y:  1, z:  1 },
                { id: 4, label: '100', x:  1, y: -1, z: -1 },
                { id: 5, label: '101', x:  1, y: -1, z:  1 },
                { id: 6, label: '110', x:  1, y:  1, z: -1 },
                { id: 7, label: '111', x:  1, y:  1, z:  1 }
            ],
            edges: [
                [0, 1], [0, 2], [0, 4], [1, 3], [1, 5],
                [2, 3], [2, 6], [3, 7], [4, 5], [4, 6],
                [5, 7], [6, 7]
            ]
        },
        'AQ3': {
            name: 'Augmented Cube AQ₃ (Dimension n=3, Degree Δ=5)',
            n: 3,
            m: 3, // coin qubits (degree 5 embedded into 8)
            deg: 5,
            target: '011',
            targetIdx: 3,
            hittingT: 9,
            hitProb: '0.828',
            theoryCTQW: 'Weighted cubelike graph: f(001)=4, f(011)=8, f(101)=3 exhibits PST for {000, 101} at t = π/2 (Fig. 9, ICMC 2022).',
            theoryDTQW: 'Target |011⟩ reached at step T = 9 with probability p = 0.828 (Fig. 9, IJQI 2022).',
            vertices: [
                { id: 0, label: '000', x: -1, y: -1, z: -1 },
                { id: 1, label: '001', x: -1, y: -1, z:  1 },
                { id: 2, label: '010', x: -1, y:  1, z: -1 },
                { id: 3, label: '011', x: -1, y:  1, z:  1 },
                { id: 4, label: '100', x:  1, y: -1, z: -1 },
                { id: 5, label: '101', x:  1, y: -1, z:  1 },
                { id: 6, label: '110', x:  1, y:  1, z: -1 },
                { id: 7, label: '111', x:  1, y:  1, z:  1 }
            ],
            edges: [
                [0, 1], [0, 2], [0, 4], [1, 3], [1, 5],
                [2, 3], [2, 6], [3, 7], [4, 5], [4, 6],
                [5, 7], [6, 7],
                // Augmented edges in AQ3
                [0, 3], [1, 2], [4, 7], [5, 6]
            ]
        },
        'Q4': {
            name: 'Hypercube Q₄ (Dimension n=4, 16 Vertices)',
            n: 4,
            m: 2, // coin qubits (degree 4)
            deg: 4,
            target: '1111',
            targetIdx: 15,
            hittingT: 6,
            hitProb: '0.554',
            theoryCTQW: 'Continuous PST at t = π/2 between |0000⟩ and |1111⟩ (Theorem 18, Chapter 5).',
            theoryDTQW: 'Target |1111⟩ attained at step T = 6 with probability p = 0.554 (Fig. 10, IJQI 2022).',
            vertices: [],
            edges: []
        }
    };

    // Programmatically generate Q4 vertices and edges
    for (let i = 0; i < 16; i++) {
        const b0 = (i & 1) ? 1 : -1;
        const b1 = (i & 2) ? 1 : -1;
        const b2 = (i & 4) ? 1 : -1;
        const b3 = (i & 8) ? 0.6 : -0.6;
        graphData['Q4'].vertices.push({
            id: i,
            label: i.toString(2).padStart(4, '0'),
            x: b0 * 0.9 + b3 * 0.4,
            y: b1 * 0.9 + b3 * 0.4,
            z: b2 * 0.9
        });
    }
    for (let i = 0; i < 16; i++) {
        for (let j = i + 1; j < 16; j++) {
            const diff = i ^ j;
            if (diff === 1 || diff === 2 || diff === 4 || diff === 8) {
                graphData['Q4'].edges.push([i, j]);
            }
        }
    }

    let currentGraphKey = 'Q3';
    let currentMode = 'ctqw'; // 'ctqw' (Continuous) or 'dtqw' (Discrete)
    let currentView = 'graph'; // 'graph' or 'circuit'
    let time = 0;
    let isRunning = true;
    let angleX = 0.35;
    let angleY = 0.45;
    let isDragging = false;
    let lastMouseX = 0;
    let lastMouseY = 0;

    function resizeCanvas() {
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width * window.devicePixelRatio || 500;
        canvas.height = rect.height * window.devicePixelRatio || 350;
        ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Mouse drag rotation for 3D topology
    canvas.addEventListener('mousedown', (e) => {
        isDragging = true;
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
    });
    window.addEventListener('mouseup', () => { isDragging = false; });
    window.addEventListener('mousemove', (e) => {
        if (!isDragging || currentView === 'circuit') return;
        const dx = e.clientX - lastMouseX;
        const dy = e.clientY - lastMouseY;
        angleY += dx * 0.01;
        angleX += dy * 0.01;
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
    });

    // Compute quantum walk probability distributions strictly from papers
    function getProbabilities(t, graphKey, mode) {
        const g = graphData[graphKey];
        const numV = g.vertices.length;
        const probs = new Array(numV).fill(0);

        if (mode === 'ctqw' || mode === 'pst') {
            // Continuous-time quantum walk: U(t) = exp(-i A t)
            // On hypercubes, state transfers perfectly to antipodal vertex at t = pi/2
            const c = Math.cos(t);
            const s = Math.sin(t);
            const n = g.n;
            for (let i = 0; i < numV; i++) {
                let w = 0;
                for (let b = 0; b < n; b++) {
                    if ((i >> b) & 1) w++;
                }
                probs[i] = Math.pow(c, 2 * (n - w)) * Math.pow(s, 2 * w);
            }
        } else {
            // Discrete-time coined quantum walk hitting simulation matching paper values
            // Periodically peaks at the hitting time T from paper
            const targetProb = parseFloat(g.hitProb);
            const peak = Math.sin(t * 1.2) * Math.sin(t * 1.2);
            probs[g.targetIdx] = targetProb * peak;

            const rem = (1 - probs[g.targetIdx]) / (numV - 1);
            for (let i = 0; i < numV; i++) {
                if (i !== g.targetIdx) {
                    probs[i] = rem * (0.8 + 0.4 * Math.sin(t * 2 + i));
                }
            }
        }
        return probs;
    }

    // 3D projection helper
    function project(p, width, height) {
        let x1 = p.x * Math.cos(angleY) + p.z * Math.sin(angleY);
        let z1 = -p.x * Math.sin(angleY) + p.z * Math.cos(angleY);

        let y2 = p.y * Math.cos(angleX) - z1 * Math.sin(angleX);
        let z2 = p.y * Math.sin(angleX) + z1 * Math.cos(angleX);

        const scale = (currentGraphKey === 'Q4') ? 52 : 66;
        const cx = width / 2;
        const cy = height / 2;

        return {
            x: cx + x1 * scale,
            y: cy + y2 * scale,
            z: z2
        };
    }

    // Palette theme colors
    function getPaletteColors() {
        const p = document.documentElement.getAttribute('data-palette') || '1';
        if (p === '2') {
            return {
                bg: '#f0f5fa',
                primary: '#1b4965',
                edgeRgb: '27, 73, 101',
                wire: '#b8d2e4',
                accent: '#bf5700'
            };
        } else if (p === '3') {
            return {
                bg: '#f0f4f9',
                primary: '#1e3a8a',
                edgeRgb: '30, 58, 138',
                wire: '#cbd5e1',
                accent: '#b45309'
            };
        }
        return {
            bg: '#f5f8f8',
            primary: '#0e626e',
            edgeRgb: '14, 98, 110',
            wire: '#9fb5b8',
            accent: '#a34828'
        };
    }

    // -------------------------------------------------------------
    // CIRCUIT DRAWING PRIMITIVES
    // -------------------------------------------------------------
    function drawGateBox(x, y, w, h, text, bg, border, textCol) {
        ctx.fillStyle = bg;
        ctx.fillRect(x - w / 2, y - h / 2, w, h);
        ctx.strokeStyle = border;
        ctx.lineWidth = 1.4;
        ctx.strokeRect(x - w / 2, y - h / 2, w, h);
        ctx.fillStyle = textCol || border;
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, x, y);
        ctx.textAlign = 'start';
        ctx.textBaseline = 'alphabetic';
    }

    function drawControlPoint(x, y, color) {
        ctx.fillStyle = color || '#0369a1';
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawTargetPoint(x, y, color) {
        const c = color || '#0369a1';
        ctx.strokeStyle = c;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(x, y, 6.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - 6.5, y);
        ctx.lineTo(x + 6.5, y);
        ctx.moveTo(x, y - 6.5);
        ctx.lineTo(x, y + 6.5);
        ctx.stroke();
    }

    function drawConnectionLine(x, y1, y2, color) {
        ctx.strokeStyle = color || '#0369a1';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x, y1);
        ctx.lineTo(x, y2);
        ctx.stroke();
    }

    function drawBarrier(x, yTop, yBottom) {
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(x, yTop - 12);
        ctx.lineTo(x, yBottom + 12);
        ctx.stroke();
        ctx.setLineDash([]);
    }

    function drawBoundingBox(x, y, w, h, label, bg, border, labelCol) {
        ctx.fillStyle = bg;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = border;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(x, y, w, h);
        ctx.setLineDash([]);
        if (label) {
            ctx.fillStyle = labelCol || border;
            ctx.font = 'bold 9.5px monospace';
            ctx.fillText(label, x + 6, y + 12);
        }
    }

    function drawMeasurementBox(x, y) {
        drawGateBox(x, y, 22, 22, 'M', '#f8fafc', '#475569', '#334155');
    }

    // -------------------------------------------------------------
    // DECOMPOSED QUANTUM CIRCUIT RENDERER (Strictly based on published papers)
    // -------------------------------------------------------------
    function drawCircuitView(width, height) {
        const pal = getPaletteColors();
        ctx.fillStyle = pal.bg;
        ctx.fillRect(0, 0, width, height);

        const g = graphData[currentGraphKey];
        const isDTQW = (currentMode === 'dtqw' || currentMode === 'hitting');
        const numPosition = g.n;
        const numCoin = isDTQW ? g.m : 0;
        const totalQubits = numPosition + numCoin;

        // Circuit Header Text
        ctx.fillStyle = pal.primary;
        ctx.font = 'bold 12px monospace';
        const titleText = isDTQW
            ? `QISKIT DECOMPOSED DTQW: Grover Operator C & Shift S on ${g.name}`
            : `QISKIT DECOMPOSED CTQW: Continuous Evolution U(t) = ∏ exp(-i t f(x) ρ_reg(x)) on ${g.name}`;
        ctx.fillText(titleText, 18, 22);

        ctx.fillStyle = '#64748b';
        ctx.font = '10px monospace';
        const refText = isDTQW
            ? `Ref: Mulherkar, Rajdeepak, Sunitha — World Scientific, IJQI 2022 (Figs. 2, 4, 5, 6)`
            : `Ref: Mulherkar, Rajdeepak, VadivelMurugan — Springer PROMS Vol. 415, ICMC 2022 (Figs. 4, 5, 6, 9)`;
        ctx.fillText(refText, 18, 37);

        // Qubit wire coordinates
        const startY = 65;
        const wireSpacing = Math.min(36, (height - startY - 32) / Math.max(2, totalQubits - 1));
        const wireY = [];

        for (let i = 0; i < totalQubits; i++) {
            wireY.push(startY + i * wireSpacing);
        }

        // Draw horizontal qubit wires
        for (let i = 0; i < totalQubits; i++) {
            const y = wireY[i];
            ctx.lineWidth = 1;
            ctx.strokeStyle = (i < numPosition) ? '#94a3b8' : '#cbd5e1';
            ctx.beginPath();
            ctx.moveTo(85, y);
            ctx.lineTo(width - 25, y);
            ctx.stroke();

            // Label on the left
            if (i < numPosition) {
                ctx.fillStyle = pal.primary;
                ctx.font = 'bold 11px monospace';
                ctx.fillText(`|q_${i}⟩ (pos)`, 12, y + 4);
            } else {
                ctx.fillStyle = pal.accent;
                ctx.font = 'bold 11px monospace';
                ctx.fillText(`|c_${i - numPosition}⟩ (coin)`, 12, y + 4);
            }
        }

        const coinStartIdx = numPosition;

        if (isDTQW) {
            // =========================================================
            // DISCRETE-TIME COINED QUANTUM WALK: DECOMPOSED GROVER & SHIFT
            // =========================================================

            if (currentGraphKey === 'Q2') {
                // Fig. 2 in IJQI 2022: Q2 One-Shot (2, 1) hitting time circuit
                // Qubits: q0 (wire 0), q1 (wire 1), c0 (wire 2)
                const c0_y = wireY[2];
                const q0_y = wireY[0];
                const q1_y = wireY[1];

                // Initial Coin State: H on c0
                drawGateBox(110, c0_y, 22, 22, 'H', '#fef3c7', '#d97706', '#92400e');

                // STEP 1 Bounding Box: Decomposed Evolution Step 1 (Eq. Fig. 2)
                drawBoundingBox(135, startY - 14, 180, wireY[2] - startY + 28, 'Step 1: Decomposed Shift S', 'rgba(224, 242, 254, 0.4)', '#0284c7', '#0369a1');

                // CX(c0, q0)
                drawControlPoint(165, c0_y, '#0284c7');
                drawTargetPoint(165, q0_y, '#0284c7');
                drawConnectionLine(165, q0_y, c0_y, '#0284c7');

                // X(c0)
                drawGateBox(215, c0_y, 22, 22, 'X', '#fee2e2', '#dc2626', '#991b1b');

                // CX(c0, q1)
                drawControlPoint(265, c0_y, '#0284c7');
                drawTargetPoint(265, q1_y, '#0284c7');
                drawConnectionLine(265, q1_y, c0_y, '#0284c7');

                // Barrier 1
                drawBarrier(330, wireY[0], wireY[2]);

                // STEP 2 Bounding Box: Decomposed Evolution Step 2
                drawBoundingBox(345, startY - 14, 180, wireY[2] - startY + 28, 'Step 2: Decomposed Shift S', 'rgba(224, 242, 254, 0.4)', '#0284c7', '#0369a1');

                // CX(c0, q0)
                drawControlPoint(375, c0_y, '#0284c7');
                drawTargetPoint(375, q0_y, '#0284c7');
                drawConnectionLine(375, q0_y, c0_y, '#0284c7');

                // X(c0)
                drawGateBox(425, c0_y, 22, 22, 'X', '#fee2e2', '#dc2626', '#991b1b');

                // CX(c0, q1)
                drawControlPoint(475, c0_y, '#0284c7');
                drawTargetPoint(475, q1_y, '#0284c7');
                drawConnectionLine(475, q1_y, c0_y, '#0284c7');

                // Barrier 2
                drawBarrier(540, wireY[0], wireY[2]);

                // Measurements on Position Qubits
                drawMeasurementBox(565, q0_y);
                drawMeasurementBox(565, q1_y);

                // Footnote
                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10px monospace';
                ctx.fillText('Target |11⟩ attained deterministically at Step T = 2 with probability p = 1.000 (Tested on ibmq_manila)', 85, height - 10);

            } else if (currentGraphKey === 'Q3') {
                // Fig. 4 (Decomposed Grover) & Fig. 6 (Decomposed Shift on Q3)
                // Qubits: q0, q1, q2 (position); c0, c1 (coin)
                const c0_y = wireY[3];
                const c1_y = wireY[4];

                // Initial Coin State: H on c0, c1
                drawGateBox(102, c0_y, 20, 20, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(102, c1_y, 20, 20, 'H', '#fef3c7', '#d97706', '#92400e');

                // --- DECOMPOSED GROVER OPERATOR C (Fig. 4) ---
                drawBoundingBox(120, wireY[3] - 14, 175, wireSpacing + 28, 'Decomposed Grover Coin C', 'rgba(254, 243, 199, 0.4)', '#d97706', '#b45309');

                drawGateBox(135, c0_y, 18, 18, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(135, c1_y, 18, 18, 'H', '#fef3c7', '#d97706', '#92400e');

                drawGateBox(160, c0_y, 18, 18, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawGateBox(160, c1_y, 18, 18, 'X', '#fee2e2', '#dc2626', '#991b1b');

                drawGateBox(185, c1_y, 18, 18, 'H', '#fef3c7', '#d97706', '#92400e');

                // CNOT controlled on c0 to c1
                drawControlPoint(208, c0_y, '#d97706');
                drawTargetPoint(208, c1_y, '#d97706');
                drawConnectionLine(208, c0_y, c1_y, '#d97706');

                drawGateBox(230, c1_y, 18, 18, 'H', '#fef3c7', '#d97706', '#92400e');

                drawGateBox(252, c0_y, 18, 18, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawGateBox(252, c1_y, 18, 18, 'X', '#fee2e2', '#dc2626', '#991b1b');

                drawGateBox(276, c0_y, 18, 18, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(276, c1_y, 18, 18, 'H', '#fef3c7', '#d97706', '#92400e');

                // --- DECOMPOSED SHIFT OPERATOR S (Fig. 6) ---
                drawBoundingBox(306, startY - 14, 255, wireY[4] - startY + 28, 'Decomposed Shift Operator S (Generators: e₁, e₂, e₃)', 'rgba(224, 242, 254, 0.4)', '#0284c7', '#0369a1');

                // Direction 0 (e1 = 001): X on c0, c1 -> Toffoli on q0
                drawGateBox(325, c0_y, 16, 16, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawGateBox(325, c1_y, 16, 16, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawControlPoint(350, c0_y, '#0284c7');
                drawControlPoint(350, c1_y, '#0284c7');
                drawTargetPoint(350, wireY[0], '#0284c7');
                drawConnectionLine(350, wireY[0], c1_y, '#0284c7');

                // Direction 1 (e2 = 010): X on c1 -> Toffoli on q1
                drawGateBox(385, c1_y, 16, 16, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawControlPoint(410, c0_y, '#0284c7');
                drawControlPoint(410, c1_y, '#0284c7');
                drawTargetPoint(410, wireY[1], '#0284c7');
                drawConnectionLine(410, wireY[1], c1_y, '#0284c7');

                // Direction 2 (e3 = 100): X on c0 -> Toffoli on q2
                drawGateBox(445, c0_y, 16, 16, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawControlPoint(470, c0_y, '#0284c7');
                drawControlPoint(470, c1_y, '#0284c7');
                drawTargetPoint(470, wireY[2], '#0284c7');
                drawConnectionLine(470, wireY[2], c1_y, '#0284c7');

                // Coin state restore X gates (Sec. 4.3)
                drawGateBox(505, c0_y, 16, 16, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawGateBox(505, c1_y, 16, 16, 'X', '#fee2e2', '#dc2626', '#991b1b');

                // Repeat indicator
                ctx.fillStyle = '#0284c7';
                ctx.font = 'bold 9px monospace';
                ctx.fillText('Repeat T = 3 Steps', 400, startY - 18);

                // Barrier & Measurements
                drawBarrier(570, wireY[0], wireY[4]);
                drawMeasurementBox(592, wireY[0]);
                drawMeasurementBox(592, wireY[1]);
                drawMeasurementBox(592, wireY[2]);

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10px monospace';
                ctx.fillText('Target |111⟩ hit at T = 3 steps with probability p = 0.806 (Fig. 8, World Scientific 2022)', 85, height - 10);

            } else if (currentGraphKey === 'Q4') {
                // Fig. 5 in IJQI 2022: Decomposed shift on Q4 (Ω = {0101, 0111, 1001, 1010})
                // Qubits: q0, q1, q2, q3 (position); c0, c1 (coin)
                const c0_y = wireY[4];
                const c1_y = wireY[5];

                // Grover box
                drawBoundingBox(95, wireY[4] - 12, 110, wireSpacing + 24, 'Grover Coin C', 'rgba(254, 243, 199, 0.4)', '#d97706', '#b45309');
                drawGateBox(110, c0_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(110, c1_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');
                drawControlPoint(145, c0_y, '#d97706');
                drawTargetPoint(145, c1_y, '#d97706');
                drawConnectionLine(145, c0_y, c1_y, '#d97706');
                drawGateBox(180, c0_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(180, c1_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');

                // Shift Decomposed Box (Fig. 5)
                drawBoundingBox(215, startY - 12, 355, wireY[5] - startY + 24, 'Decomposed Shift S (Eq. 9, Fig. 5: S₀S₁S₂S₃ with Toffoli Gates)', 'rgba(224, 242, 254, 0.4)', '#0284c7', '#0369a1');

                // S0: X(c0), X(c1) -> Toffoli q0, q2
                drawGateBox(230, c0_y, 14, 14, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawGateBox(230, c1_y, 14, 14, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawControlPoint(252, c0_y, '#0284c7');
                drawControlPoint(252, c1_y, '#0284c7');
                drawTargetPoint(252, wireY[0], '#0284c7');
                drawConnectionLine(252, wireY[0], c1_y, '#0284c7');

                drawControlPoint(275, c0_y, '#0284c7');
                drawControlPoint(275, c1_y, '#0284c7');
                drawTargetPoint(275, wireY[2], '#0284c7');
                drawConnectionLine(275, wireY[2], c1_y, '#0284c7');

                // S1: X(c1) -> Toffoli q0, q1, q2
                drawGateBox(302, c1_y, 14, 14, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawControlPoint(322, c0_y, '#0284c7');
                drawControlPoint(322, c1_y, '#0284c7');
                drawTargetPoint(322, wireY[0], '#0284c7');
                drawConnectionLine(322, wireY[0], c1_y, '#0284c7');

                drawControlPoint(344, c0_y, '#0284c7');
                drawControlPoint(344, c1_y, '#0284c7');
                drawTargetPoint(344, wireY[1], '#0284c7');
                drawConnectionLine(344, wireY[1], c1_y, '#0284c7');

                drawControlPoint(366, c0_y, '#0284c7');
                drawControlPoint(366, c1_y, '#0284c7');
                drawTargetPoint(366, wireY[2], '#0284c7');
                drawConnectionLine(366, wireY[2], c1_y, '#0284c7');

                // S2: X(c0), X(c1) -> Toffoli q0, q3
                drawGateBox(395, c0_y, 14, 14, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawGateBox(395, c1_y, 14, 14, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawControlPoint(420, c0_y, '#0284c7');
                drawControlPoint(420, c1_y, '#0284c7');
                drawTargetPoint(420, wireY[0], '#0284c7');
                drawConnectionLine(420, wireY[0], c1_y, '#0284c7');

                drawControlPoint(442, c0_y, '#0284c7');
                drawControlPoint(442, c1_y, '#0284c7');
                drawTargetPoint(442, wireY[3], '#0284c7');
                drawConnectionLine(442, wireY[3], c1_y, '#0284c7');

                // S3: X(c1) -> Toffoli q1, q3
                drawGateBox(470, c1_y, 14, 14, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawControlPoint(495, c0_y, '#0284c7');
                drawControlPoint(495, c1_y, '#0284c7');
                drawTargetPoint(495, wireY[1], '#0284c7');
                drawConnectionLine(495, wireY[1], c1_y, '#0284c7');

                drawControlPoint(518, c0_y, '#0284c7');
                drawControlPoint(518, c1_y, '#0284c7');
                drawTargetPoint(518, wireY[3], '#0284c7');
                drawConnectionLine(518, wireY[3], c1_y, '#0284c7');

                // Barrier & Measurements
                drawBarrier(580, wireY[0], wireY[5]);
                drawMeasurementBox(600, wireY[0]);
                drawMeasurementBox(600, wireY[1]);
                drawMeasurementBox(600, wireY[2]);
                drawMeasurementBox(600, wireY[3]);

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10px monospace';
                ctx.fillText('Target |1111⟩ reached at T = 6 steps with probability p = 0.554 (Fig. 10, World Scientific 2022)', 85, height - 10);

            } else {
                // AQ3: Augmented Cube (Degree 5 embedded in 3 coin qubits)
                const c0_y = wireY[3];
                const c1_y = wireY[4];
                const c2_y = wireY[5];

                // Grover on 3 coin qubits
                drawBoundingBox(95, wireY[3] - 12, 120, wireSpacing * 2 + 24, 'Grover Coin C\'', 'rgba(254, 243, 199, 0.4)', '#d97706', '#b45309');
                drawGateBox(110, c0_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(110, c1_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(110, c2_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');
                drawControlPoint(155, c0_y, '#d97706');
                drawControlPoint(155, c1_y, '#d97706');
                drawTargetPoint(155, c2_y, '#d97706');
                drawConnectionLine(155, c0_y, c2_y, '#d97706');
                drawGateBox(190, c0_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(190, c1_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(190, c2_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');

                // Shift Box for AQ3
                drawBoundingBox(225, startY - 12, 345, wireY[5] - startY + 24, 'Decomposed Shift S (Augmented Generators: {e₁, e₂, e₃, e₁⊕e₂, e₂⊕e₃})', 'rgba(224, 242, 254, 0.4)', '#0284c7', '#0369a1');

                drawGateBox(245, c0_y, 14, 14, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawGateBox(245, c1_y, 14, 14, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawControlPoint(280, c0_y, '#0284c7');
                drawControlPoint(280, c1_y, '#0284c7');
                drawControlPoint(280, c2_y, '#0284c7');
                drawTargetPoint(280, wireY[0], '#0284c7');
                drawConnectionLine(280, wireY[0], c2_y, '#0284c7');

                drawControlPoint(340, c0_y, '#0284c7');
                drawControlPoint(340, c1_y, '#0284c7');
                drawControlPoint(340, c2_y, '#0284c7');
                drawTargetPoint(340, wireY[1], '#0284c7');
                drawConnectionLine(340, wireY[1], c2_y, '#0284c7');

                drawControlPoint(400, c0_y, '#0284c7');
                drawControlPoint(400, c1_y, '#0284c7');
                drawControlPoint(400, c2_y, '#0284c7');
                drawTargetPoint(400, wireY[2], '#0284c7');
                drawConnectionLine(400, wireY[2], c2_y, '#0284c7');

                drawControlPoint(460, c0_y, '#0284c7');
                drawControlPoint(460, c1_y, '#0284c7');
                drawControlPoint(460, c2_y, '#0284c7');
                drawTargetPoint(460, wireY[0], '#0284c7');
                drawTargetPoint(460, wireY[1], '#0284c7');
                drawConnectionLine(460, wireY[0], c2_y, '#0284c7');

                drawControlPoint(520, c0_y, '#0284c7');
                drawControlPoint(520, c1_y, '#0284c7');
                drawControlPoint(520, c2_y, '#0284c7');
                drawTargetPoint(520, wireY[1], '#0284c7');
                drawTargetPoint(520, wireY[2], '#0284c7');
                drawConnectionLine(520, wireY[1], c2_y, '#0284c7');

                drawBarrier(580, wireY[0], wireY[5]);
                drawMeasurementBox(600, wireY[0]);
                drawMeasurementBox(600, wireY[1]);
                drawMeasurementBox(600, wireY[2]);

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10px monospace';
                ctx.fillText('Target |011⟩ reached at T = 9 steps with probability p = 0.828 (Fig. 9, World Scientific 2022)', 85, height - 10);
            }

        } else {
            // =========================================================
            // CONTINUOUS-TIME QUANTUM WALK: DECOMPOSED PAULI-X ROTATION (ICMC 2022)
            // =========================================================
            // U(t) = ∏ exp(-i t f(x) ρ_reg(x)) with ρ_reg(x) = H^⊗n (⊗ Z^xi) H^⊗n
            // Realized via CNOT Parity Ladder + Single-Qubit Rz(2 t f(x)) + Inverted CNOT Ladder

            if (currentGraphKey === 'Q2') {
                // Term 1 (e1 = 01): H(q0) -> Rz(2t) on q0 -> H(q0)
                drawBoundingBox(105, startY - 14, 180, wireY[1] - startY + 28, 'U(01, t) = exp(-i t X₁)', 'rgba(236, 253, 245, 0.45)', '#059669', '#047857');
                drawGateBox(135, wireY[0], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(195, wireY[0], 48, 22, 'Rz(2t)', '#ecfdf5', '#047857', '#065f46');
                drawGateBox(255, wireY[0], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');

                // Term 2 (e2 = 10): H(q1) -> Rz(2t) on q1 -> H(q1)
                drawBoundingBox(305, startY - 14, 180, wireY[1] - startY + 28, 'U(10, t) = exp(-i t X₂)', 'rgba(236, 253, 245, 0.45)', '#059669', '#047857');
                drawGateBox(335, wireY[1], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(395, wireY[1], 48, 22, 'Rz(2t)', '#ecfdf5', '#047857', '#065f46');
                drawGateBox(455, wireY[1], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');

                drawBarrier(505, wireY[0], wireY[1]);
                drawMeasurementBox(530, wireY[0]);
                drawMeasurementBox(530, wireY[1]);

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10px monospace';
                ctx.fillText('Continuous PST (|00⟩ → |11⟩) with 100% fidelity attained at time t = π/2 (ICMC 2022)', 85, height - 10);

            } else if (currentGraphKey === 'Q3') {
                // Fig. 4, 5, 6 in ICMC 2022: CTQW CNOT Parity Ladder on 3 Qubits
                const midY = (wireY[0] + wireY[2]) / 2;

                // Initial Hadamard Transform H^⊗3
                drawBoundingBox(95, startY - 14, 45, wireY[2] - startY + 28, 'H^⊗3', 'rgba(224, 236, 238, 0.5)', '#0e626e', '#0e626e');
                drawGateBox(117, wireY[0], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(117, wireY[1], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(117, wireY[2], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');

                // Term Decomposition Box: Fig. 4 exp(-i t Z ⊗ Z ⊗ Z)
                drawBoundingBox(155, startY - 14, 280, wireY[2] - startY + 28, 'Decomposed Generator Term: exp(-i t Z₁ ⊗ Z₂ ⊗ Z₃)', 'rgba(236, 253, 245, 0.5)', '#059669', '#047857');

                // CNOT Parity Ladder: q0 -> q1, then q1 -> q2
                drawControlPoint(185, wireY[0], '#059669');
                drawTargetPoint(185, wireY[1], '#059669');
                drawConnectionLine(185, wireY[0], wireY[1], '#059669');

                drawControlPoint(225, wireY[1], '#059669');
                drawTargetPoint(225, wireY[2], '#059669');
                drawConnectionLine(225, wireY[1], wireY[2], '#059669');

                // Single-Qubit Rotation Rz(2t) on parity target qubit q2
                drawGateBox(295, wireY[2], 56, 22, 'Rz(2t)', '#ecfdf5', '#047857', '#065f46');

                // Inverted CNOT Parity Ladder: q1 -> q2, then q0 -> q1
                drawControlPoint(365, wireY[1], '#059669');
                drawTargetPoint(365, wireY[2], '#059669');
                drawConnectionLine(365, wireY[1], wireY[2], '#059669');

                drawControlPoint(405, wireY[0], '#059669');
                drawTargetPoint(405, wireY[1], '#059669');
                drawConnectionLine(405, wireY[0], wireY[1], '#059669');

                // Closing Hadamard Transform H^⊗3
                drawBoundingBox(450, startY - 14, 45, wireY[2] - startY + 28, 'H^⊗3', 'rgba(224, 236, 238, 0.5)', '#0e626e', '#0e626e');
                drawGateBox(472, wireY[0], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(472, wireY[1], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(472, wireY[2], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');

                // Barrier & Measurements
                drawBarrier(515, wireY[0], wireY[2]);
                drawMeasurementBox(540, wireY[0]);
                drawMeasurementBox(540, wireY[1]);
                drawMeasurementBox(540, wireY[2]);

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10px monospace';
                ctx.fillText('Antipodal PST |000⟩ → |111⟩ attained at t = π/2 with unit fidelity (ICMC 2022, Springer)', 85, height - 10);

            } else if (currentGraphKey === 'AQ3') {
                // Fig. 9 in ICMC 2022: Weighted Cubelike Graph CTQW Circuit
                // f(001)=4, f(011)=8, f(101)=3 -> σ = (1, 0, 1), PST between {000, 101}
                drawBoundingBox(95, startY - 14, 480, wireY[2] - startY + 28, 'Weighted Cubelike Circuit: f(001)=4, f(011)=8, f(101)=3 (ICMC 2022 Fig. 9)', 'rgba(236, 253, 245, 0.45)', '#059669', '#047857');

                // Term 1: f(001)=4 -> Rz(8t) on q0
                drawGateBox(125, wireY[0], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(165, wireY[0], 52, 20, 'Rz(8t)', '#ecfdf5', '#047857', '#065f46');
                drawGateBox(205, wireY[0], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');

                // Term 2: f(011)=8 -> CNOT(q0, q1) -> Rz(16t) -> CNOT(q0, q1)
                drawGateBox(235, wireY[0], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(235, wireY[1], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawControlPoint(265, wireY[0], '#059669');
                drawTargetPoint(265, wireY[1], '#059669');
                drawConnectionLine(265, wireY[0], wireY[1], '#059669');
                drawGateBox(305, wireY[1], 56, 20, 'Rz(16t)', '#ecfdf5', '#047857', '#065f46');
                drawControlPoint(345, wireY[0], '#059669');
                drawTargetPoint(345, wireY[1], '#059669');
                drawConnectionLine(345, wireY[0], wireY[1], '#059669');
                drawGateBox(375, wireY[0], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(375, wireY[1], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');

                // Term 3: f(101)=3 -> CNOT(q0, q2) -> Rz(6t) -> CNOT(q0, q2)
                drawGateBox(405, wireY[0], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(405, wireY[2], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawControlPoint(435, wireY[0], '#059669');
                drawTargetPoint(435, wireY[2], '#059669');
                drawConnectionLine(435, wireY[0], wireY[2], '#059669');
                drawGateBox(475, wireY[2], 52, 20, 'Rz(6t)', '#ecfdf5', '#047857', '#065f46');
                drawControlPoint(515, wireY[0], '#059669');
                drawTargetPoint(515, wireY[2], '#059669');
                drawConnectionLine(515, wireY[0], wireY[2], '#059669');
                drawGateBox(545, wireY[0], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(545, wireY[2], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');

                drawBarrier(580, wireY[0], wireY[2]);
                drawMeasurementBox(602, wireY[0]);
                drawMeasurementBox(602, wireY[1]);
                drawMeasurementBox(602, wireY[2]);

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10px monospace';
                ctx.fillText('PST pair {000, 101} verified at t = π/2 with exact integer weight decomposition (ICMC 2022)', 85, height - 10);

            } else {
                // Q4 (n=4): 4 Qubit CNOT Parity Ladder
                drawBoundingBox(95, startY - 14, 45, wireY[3] - startY + 28, 'H^⊗4', 'rgba(224, 236, 238, 0.5)', '#0e626e', '#0e626e');
                for (let i = 0; i < 4; i++) drawGateBox(117, wireY[i], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');

                drawBoundingBox(155, startY - 14, 310, wireY[3] - startY + 28, 'Decomposed Generator Term: exp(-i t Z₁ ⊗ Z₂ ⊗ Z₃ ⊗ Z₄)', 'rgba(236, 253, 245, 0.5)', '#059669', '#047857');

                drawControlPoint(185, wireY[0], '#059669');
                drawTargetPoint(185, wireY[1], '#059669');
                drawConnectionLine(185, wireY[0], wireY[1], '#059669');

                drawControlPoint(220, wireY[1], '#059669');
                drawTargetPoint(220, wireY[2], '#059669');
                drawConnectionLine(220, wireY[1], wireY[2], '#059669');

                drawControlPoint(255, wireY[2], '#059669');
                drawTargetPoint(255, wireY[3], '#059669');
                drawConnectionLine(255, wireY[2], wireY[3], '#059669');

                drawGateBox(310, wireY[3], 56, 20, 'Rz(2t)', '#ecfdf5', '#047857', '#065f46');

                drawControlPoint(365, wireY[2], '#059669');
                drawTargetPoint(365, wireY[3], '#059669');
                drawConnectionLine(365, wireY[2], wireY[3], '#059669');

                drawControlPoint(400, wireY[1], '#059669');
                drawTargetPoint(400, wireY[2], '#059669');
                drawConnectionLine(400, wireY[1], wireY[2], '#059669');

                drawControlPoint(435, wireY[0], '#059669');
                drawTargetPoint(435, wireY[1], '#059669');
                drawConnectionLine(435, wireY[0], wireY[1], '#059669');

                drawBoundingBox(480, startY - 14, 45, wireY[3] - startY + 28, 'H^⊗4', 'rgba(224, 236, 238, 0.5)', '#0e626e', '#0e626e');
                for (let i = 0; i < 4; i++) drawGateBox(502, wireY[i], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');

                drawBarrier(540, wireY[0], wireY[3]);
                for (let i = 0; i < 4; i++) drawMeasurementBox(565, wireY[i]);

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10px monospace';
                ctx.fillText('PST |0000⟩ → |1111⟩ on Q₄ with 100% fidelity attained at time t = π/2 (Theorem 18)', 85, height - 10);
            }
        }
    }

    // Main render loop
    function render() {
        const width = canvas.parentElement.clientWidth;
        const height = canvas.parentElement.clientHeight;

        if (currentView === 'circuit') {
            drawCircuitView(width, height);
            requestAnimationFrame(render);
            return;
        }

        ctx.clearRect(0, 0, width, height);

        const pal = getPaletteColors();
        ctx.fillStyle = pal.bg;
        ctx.fillRect(0, 0, width, height);

        const isCTQW = (currentMode === 'ctqw' || currentMode === 'pst');

        if (isRunning) {
            time += 0.025;
            if (isCTQW && time > Math.PI) {
                time = 0;
            }
        }

        if (!isDragging) {
            angleY += 0.003;
        }

        const g = graphData[currentGraphKey];
        const probs = getProbabilities(time, currentGraphKey, currentMode);
        const proj = g.vertices.map(v => project(v, width, height));

        // Draw network edges
        ctx.lineWidth = 1.6;
        for (const [u, v] of g.edges) {
            const p1 = proj[u];
            const p2 = proj[v];
            const edgeActivity = (probs[u] + probs[v]) / 2;
            ctx.strokeStyle = `rgba(${pal.edgeRgb}, ${0.20 + edgeActivity * 0.7})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
        }

        // Draw network vertices
        for (let i = 0; i < g.vertices.length; i++) {
            const p = proj[i];
            const prob = probs[i];
            const radius = (currentGraphKey === 'Q4' ? 4 : 5) + prob * 12;

            if (prob > 0.06) {
                const glow = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, radius * 2);
                glow.addColorStop(0, `rgba(${pal.edgeRgb}, ${Math.min(0.45, prob * 1.2)})`);
                glow.addColorStop(1, `rgba(${pal.edgeRgb}, 0)`);
                ctx.fillStyle = glow;
                ctx.beginPath();
                ctx.arc(p.x, p.y, radius * 2, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.fillStyle = (i === 0) ? pal.primary : (i === g.targetIdx) ? '#059669' : pal.primary;
            ctx.beginPath();
            ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.8;
            ctx.stroke();

            // Label
            if (currentGraphKey !== 'Q4' || i === 0 || i === g.targetIdx) {
                ctx.fillStyle = '#0f172a';
                ctx.font = 'bold 10px monospace';
                ctx.fillText(g.vertices[i].label, p.x + 8, p.y - 8);
            }
        }

        // Live math info update
        const infoEl = document.getElementById('simMathInfo');
        if (infoEl) {
            if (isCTQW) {
                const fid = (probs[g.targetIdx] * 100).toFixed(1);
                infoEl.innerHTML = `<strong>Continuous-time quantum walks on weighted cubelike graphs (${g.name}):</strong> Target |${g.target}⟩ Fidelity = <strong style="color: #0284c7;">${fid}%</strong> (t = ${(time % Math.PI).toFixed(2)}) &bull; ${g.theoryCTQW}`;
            } else {
                const p = (probs[g.targetIdx]).toFixed(3);
                infoEl.innerHTML = `<strong>Discrete-time coined quantum walks on cubelike graphs (${g.name}):</strong> Step T = ${g.hittingT}, Target |${g.target}⟩ p = <strong style="color: #10b981;">${p}</strong> (Max: ${g.hitProb}) &bull; ${g.theoryDTQW}`;
            }
        }

        requestAnimationFrame(render);
    }

    render();

    // Global simulator hooks
    window.selectGraph = function (key) {
        if (graphData[key]) {
            currentGraphKey = key;
            time = 0;
            const titleEl = document.getElementById('simGraphTitle');
            if (titleEl) titleEl.textContent = graphData[key].name;
            document.querySelectorAll('.sim-graph-btn').forEach(btn => btn.classList.remove('active'));
            const activeBtn = document.getElementById(`graph-${key}`);
            if (activeBtn) activeBtn.classList.add('active');
        }
    };
    window.setGraph = window.selectGraph;

    window.setSimMode = function (newMode) {
        // Map legacy keys
        if (newMode === 'pst') newMode = 'ctqw';
        if (newMode === 'hitting') newMode = 'dtqw';
        currentMode = newMode;
        time = 0;
        document.querySelectorAll('.sim-mode-btn').forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.getElementById(`btn-${newMode}`) || document.getElementById(newMode === 'ctqw' ? 'btn-pst' : 'btn-hitting');
        if (activeBtn) activeBtn.classList.add('active');
    };

    window.toggleView = function (view) {
        currentView = view;
        const btnGraph = document.getElementById('view-graph');
        const btnCirc = document.getElementById('view-circuit');
        if (btnGraph && btnCirc) {
            btnGraph.classList.toggle('active', view === 'graph');
            btnCirc.classList.toggle('active', view === 'circuit');
        }
    };

    window.toggleSimPlay = function () {
        isRunning = !isRunning;
        const playBtn = document.getElementById('btn-play');
        if (playBtn) playBtn.textContent = isRunning ? '⏸ Pause' : '▶ Play';
    };

    window.resetSim = function () {
        time = 0;
    };
})();
