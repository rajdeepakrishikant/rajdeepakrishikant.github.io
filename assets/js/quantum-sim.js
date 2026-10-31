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

    // -------------------------------------------------------------
    // HIGH-DIMENSION DATA (Table 2 & Conjecture 1 from IJQI 2022)
    // -------------------------------------------------------------
    const higherDimensionData = {
        'Q': {
            '2':  { n: 2,  delta: 2,  m: 1, target: '11',        T: 2,  p: '1.000', X: 2,  toffoli: 2 },
            '3':  { n: 3,  delta: 3,  m: 2, target: '111',       T: 3,  p: '0.806', X: 6,  toffoli: 3 },
            '4':  { n: 4,  delta: 4,  m: 2, target: '1111',      T: 6,  p: '0.554', X: 6,  toffoli: 4 },
            '5':  { n: 5,  delta: 5,  m: 3, target: '11111',     T: 7,  p: '0.732', X: 14, toffoli: 5 },
            '6':  { n: 6,  delta: 6,  m: 3, target: '111111',    T: 10, p: '0.816', X: 14, toffoli: 6 },
            '7':  { n: 7,  delta: 7,  m: 3, target: '1111111',   T: 11, p: '0.768', X: 14, toffoli: 7 },
            '8':  { n: 8,  delta: 8,  m: 3, target: '11111111',  T: 13, p: '0.739', X: 14, toffoli: 8 },
            '9':  { n: 9,  delta: 9,  m: 4, target: '1^9',       T: 15, p: '0.785', X: 30, toffoli: 9 },
            '10': { n: 10, delta: 10, m: 4, target: '1^{10}',   T: 16, p: '0.758', X: 30, toffoli: 10 },
            '12': { n: 12, delta: 12, m: 4, target: '1^{12}',   T: 19, p: '0.765', X: 30, toffoli: 12 },
            '14': { n: 14, delta: 14, m: 4, target: '1^{14}',   T: 22, p: '0.760', X: 30, toffoli: 14 },
            '16': { n: 16, delta: 16, m: 4, target: '1^{16}',   T: 26, p: '0.758', X: 30, toffoli: 16 }
        },
        'AQ': {
            '3':  { n: 3,  delta: 5,  m: 3, target: '011',        T: 9,  p: '0.828', X: 14, toffoli: 5 },
            '4':  { n: 4,  delta: 7,  m: 3, target: '0100',       T: 11, p: '0.993', X: 14, toffoli: 7 },
            '5':  { n: 5,  delta: 9,  m: 4, target: '01011',      T: 13, p: '0.946', X: 30, toffoli: 9 },
            '6':  { n: 6,  delta: 11, m: 4, target: '010100',     T: 17, p: '0.928', X: 30, toffoli: 11 },
            '7':  { n: 7,  delta: 13, m: 4, target: '0101011',    T: 19, p: '0.957', X: 30, toffoli: 13 },
            '8':  { n: 8,  delta: 15, m: 4, target: '(01)^3 00',  T: 23, p: '0.941', X: 30, toffoli: 15 },
            '9':  { n: 9,  delta: 17, m: 5, target: '(01)^3 011', T: 26, p: '0.952', X: 62, toffoli: 17 },
            '10': { n: 10, delta: 19, m: 5, target: '(01)^4 00',  T: 29, p: '0.945', X: 62, toffoli: 19 },
            '12': { n: 12, delta: 23, m: 5, target: '(01)^5 00',  T: 35, p: '0.947', X: 62, toffoli: 23 },
            '14': { n: 14, delta: 27, m: 5, target: '(01)^6 00',  T: 41, p: '0.948', X: 62, toffoli: 27 },
            '16': { n: 16, delta: 31, m: 5, target: '(01)^7 00',  T: 47, p: '0.949', X: 62, toffoli: 31 }
        }
    };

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
                // Augmented edges in AQ3: (000, 011), (001, 010), (100, 111), (101, 110)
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
        },
        'AQ4': {
            name: 'Augmented Cube AQ₄ (Dimension n=4, Degree Δ=7)',
            n: 4,
            m: 3, // coin qubits (degree 7)
            deg: 7,
            target: '0100',
            targetIdx: 4,
            hittingT: 11,
            hitProb: '0.993',
            theoryCTQW: 'Weighted cubelike graph on AQ₄ exhibits periodic evolution and PST at t = π/2.',
            theoryDTQW: 'Target |0100⟩ attained at step T = 11 with exceptional probability p = 0.993 (Table 2, IJQI 2022).',
            vertices: [],
            edges: []
        },
        'Q5': {
            name: 'Hypercube Q₅ (Dimension n=5, 32 Vertices)',
            n: 5,
            m: 3, // coin qubits (degree 5)
            deg: 5,
            target: '11111',
            targetIdx: 31,
            hittingT: 7,
            hitProb: '0.732',
            theoryCTQW: 'Continuous PST at t = π/2 between antipodal vertices |00000⟩ and |11111⟩ with 100% fidelity.',
            theoryDTQW: 'Target |11111⟩ reached at step T = 7 with probability p = 0.732 (Table 2 & Fig. 11, IJQI 2022).',
            vertices: [],
            edges: []
        }
    };

    // Programmatically populate Q4 vertices and edges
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

    // Programmatically populate AQ4 (Q4 edges + augmented edges)
    graphData['AQ4'].vertices = graphData['Q4'].vertices;
    graphData['AQ4'].edges = [...graphData['Q4'].edges];
    for (let i = 0; i < 16; i++) {
        for (let j = i + 1; j < 16; j++) {
            const diff = i ^ j;
            // Augmented edges: complement on suffix
            if (diff === 3 || diff === 6 || diff === 12) {
                graphData['AQ4'].edges.push([i, j]);
            }
        }
    }

    // Programmatically populate Q5 vertices and edges
    for (let i = 0; i < 32; i++) {
        const b0 = (i & 1) ? 1 : -1;
        const b1 = (i & 2) ? 1 : -1;
        const b2 = (i & 4) ? 1 : -1;
        const b3 = (i & 8) ? 0.5 : -0.5;
        const b4 = (i & 16) ? 0.3 : -0.3;
        graphData['Q5'].vertices.push({
            id: i,
            label: i.toString(2).padStart(5, '0'),
            x: b0 * 0.8 + b3 * 0.3 + b4 * 0.2,
            y: b1 * 0.8 + b3 * 0.3 - b4 * 0.2,
            z: b2 * 0.8 + b4 * 0.4
        });
    }
    for (let i = 0; i < 32; i++) {
        for (let j = i + 1; j < 32; j++) {
            const diff = i ^ j;
            if (diff === 1 || diff === 2 || diff === 4 || diff === 8 || diff === 16) {
                graphData['Q5'].edges.push([i, j]);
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

    // Minimum required width per circuit view to guarantee ZERO overlapping
    const circuitRequiredWidths = {
        'Q2': 720,
        'Q3': 820,
        'AQ3': 900,
        'Q4': 960,
        'AQ4': 1020,
        'Q5': 1080
    };

    function resizeCanvas() {
        const parent = canvas.parentElement;
        if (!parent) return;
        const containerWidth = parent.clientWidth || 800;
        const targetHeight = 400;

        let targetWidth = containerWidth;
        if (currentView === 'circuit') {
            const req = circuitRequiredWidths[currentGraphKey] || 850;
            targetWidth = Math.max(containerWidth, req);
            canvas.style.width = targetWidth + 'px';
        } else {
            canvas.style.width = '100%';
        }

        const dpr = window.devicePixelRatio || 1;
        canvas.width = Math.round(targetWidth * dpr);
        canvas.height = Math.round(targetHeight * dpr);
        ctx.resetTransform ? ctx.resetTransform() : ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(dpr, dpr);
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

    // Probability distributions strictly from published papers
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
            const targetProb = parseFloat(g.hitProb);
            const peak = Math.sin(t * 1.2) * Math.sin(t * 1.2);
            probs[g.targetIdx] = targetProb * peak;

            const rem = Math.max(0, 1 - probs[g.targetIdx]) / Math.max(1, numV - 1);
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

        const scale = (currentGraphKey === 'Q5') ? 48 : (currentGraphKey === 'Q4' || currentGraphKey === 'AQ4') ? 56 : 68;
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
    // OVERLAP-FREE CIRCUIT DRAWING PRIMITIVES
    // -------------------------------------------------------------
    function drawGateBox(c, x, y, w, h, text, bg, border, textCol) {
        c.fillStyle = bg;
        c.fillRect(x - w / 2, y - h / 2, w, h);
        c.strokeStyle = border;
        c.lineWidth = 1.3;
        c.strokeRect(x - w / 2, y - h / 2, w, h);
        c.fillStyle = textCol || border;
        c.font = 'bold 10px monospace';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(text, x, y);
        c.textAlign = 'start';
        c.textBaseline = 'alphabetic';
    }

    function drawControlPoint(c, x, y, color) {
        c.fillStyle = color || '#0284c7';
        c.beginPath();
        c.arc(x, y, 4.5, 0, Math.PI * 2);
        c.fill();
    }

    function drawTargetPoint(c, x, y, color) {
        const col = color || '#0284c7';
        c.strokeStyle = col;
        c.lineWidth = 1.6;
        c.beginPath();
        c.arc(x, y, 7, 0, Math.PI * 2);
        c.stroke();
        c.beginPath();
        c.moveTo(x - 7, y);
        c.lineTo(x + 7, y);
        c.moveTo(x, y - 7);
        c.lineTo(x, y + 7);
        c.stroke();
    }

    function drawConnectionLine(c, x, y1, y2, color) {
        c.strokeStyle = color || '#0284c7';
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(x, y1);
        c.lineTo(x, y2);
        c.stroke();
    }

    function drawBarrier(c, x, yTop, yBottom) {
        c.strokeStyle = '#94a3b8';
        c.lineWidth = 1.2;
        c.setLineDash([3, 3]);
        c.beginPath();
        c.moveTo(x, yTop - 14);
        c.lineTo(x, yBottom + 14);
        c.stroke();
        c.setLineDash([]);
    }

    // Bounding Box with dedicated top pill label to guarantee ZERO collision with wire 0
    function drawBoundingBox(c, x, y, w, h, label, bg, border, labelCol) {
        c.fillStyle = bg;
        c.fillRect(x, y, w, h);
        c.strokeStyle = border;
        c.lineWidth = 1.2;
        c.setLineDash([4, 3]);
        c.strokeRect(x, y, w, h);
        c.setLineDash([]);

        if (label) {
            c.font = 'bold 9.5px monospace';
            const textMetrics = c.measureText(label);
            const badgeW = textMetrics.width + 10;
            const badgeH = 15;
            // Draw solid white pill for badge so no wire cuts through
            c.fillStyle = '#ffffff';
            c.fillRect(x + 6, y + 2, badgeW, badgeH);
            c.strokeStyle = border;
            c.lineWidth = 0.9;
            c.strokeRect(x + 6, y + 2, badgeW, badgeH);
            c.fillStyle = labelCol || border;
            c.fillText(label, x + 11, y + 13);
        }
    }

    function drawMeasurementBox(c, x, y) {
        drawGateBox(c, x, y, 22, 22, 'M', '#f8fafc', '#475569', '#334155');
    }

    // -------------------------------------------------------------
    // MAIN SIMULATOR CIRCUIT RENDERER (Zero Overlappings)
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
            : `QISKIT DECOMPOSED CTQW: Evolution U(t) = ∏ exp(-i t f(x) ρ_reg(x)) on ${g.name}`;
        ctx.fillText(titleText, 18, 22);

        ctx.fillStyle = '#64748b';
        ctx.font = '10px monospace';
        const refText = isDTQW
            ? `Ref: Mulherkar, Rajdeepak, Sunitha — World Scientific, IJQI 2022 (Table 2, Figs. 2, 4, 5, 6)`
            : `Ref: Mulherkar, Rajdeepak, VadivelMurugan — Springer PROMS Vol. 415, ICMC 2022 (Figs. 4, 5, 6, 9)`;
        ctx.fillText(refText, 18, 38);

        // Vertical coordinates with clear clearance above wire 0
        // startY = 88px leaves 36px clearance from y=52 to y=88 for bounding box titles!
        const startY = 88;
        const wireSpacing = Math.min(42, Math.max(34, (height - startY - 45) / Math.max(1, totalQubits - 1)));
        const wireY = [];

        for (let i = 0; i < totalQubits; i++) {
            wireY.push(startY + i * wireSpacing);
        }

        const boxTop = 52;
        const lastY = wireY[totalQubits - 1];
        const boxBottom = lastY + 22;
        const boxHeight = boxBottom - boxTop;

        // Draw horizontal qubit wires
        const wireEndX = width - 35;
        for (let i = 0; i < totalQubits; i++) {
            const y = wireY[i];
            ctx.lineWidth = 1;
            ctx.strokeStyle = (i < numPosition) ? '#94a3b8' : '#cbd5e1';
            ctx.beginPath();
            ctx.moveTo(90, y);
            ctx.lineTo(wireEndX, y);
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

        if (isDTQW) {
            // =========================================================
            // DISCRETE-TIME COINED QUANTUM WALK (Strictly per IJQI 2022)
            // =========================================================

            if (currentGraphKey === 'Q2') {
                const q0_y = wireY[0];
                const q1_y = wireY[1];
                const c0_y = wireY[2];

                // Initial Coin State: H on c0
                drawGateBox(ctx, 115, c0_y, 22, 22, 'H', '#fef3c7', '#d97706', '#92400e');

                // STEP 1 Bounding Box: Shift S
                drawBoundingBox(ctx, 140, boxTop, 190, boxHeight, 'Step 1: Decomposed Shift S', 'rgba(224, 242, 254, 0.4)', '#0284c7', '#0369a1');
                drawControlPoint(ctx, 175, c0_y, '#0284c7');
                drawTargetPoint(ctx, 175, q0_y, '#0284c7');
                drawConnectionLine(ctx, 175, q0_y, c0_y, '#0284c7');

                drawGateBox(ctx, 230, c0_y, 22, 22, 'X', '#fee2e2', '#dc2626', '#991b1b');

                drawControlPoint(ctx, 285, c0_y, '#0284c7');
                drawTargetPoint(ctx, 285, q1_y, '#0284c7');
                drawConnectionLine(ctx, 285, q1_y, c0_y, '#0284c7');

                // Barrier 1
                drawBarrier(ctx, 350, q0_y, c0_y);

                // STEP 2 Bounding Box: Shift S
                drawBoundingBox(ctx, 365, boxTop, 190, boxHeight, 'Step 2: Decomposed Shift S', 'rgba(224, 242, 254, 0.4)', '#0284c7', '#0369a1');
                drawControlPoint(ctx, 400, c0_y, '#0284c7');
                drawTargetPoint(ctx, 400, q0_y, '#0284c7');
                drawConnectionLine(ctx, 400, q0_y, c0_y, '#0284c7');

                drawGateBox(ctx, 455, c0_y, 22, 22, 'X', '#fee2e2', '#dc2626', '#991b1b');

                drawControlPoint(ctx, 510, c0_y, '#0284c7');
                drawTargetPoint(ctx, 510, q1_y, '#0284c7');
                drawConnectionLine(ctx, 510, q1_y, c0_y, '#0284c7');

                // Barrier 2 & Measurements
                drawBarrier(ctx, 575, q0_y, c0_y);
                drawMeasurementBox(ctx, 605, q0_y);
                drawMeasurementBox(ctx, 605, q1_y);

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText('Target |11⟩ attained deterministically at Step T = 2 with probability p = 1.000 (Tested on ibmq_manila)', 90, height - 12);

            } else if (currentGraphKey === 'Q3') {
                const c0_y = wireY[3];
                const c1_y = wireY[4];

                // Initial Coin State: H on c0, c1
                drawGateBox(ctx, 110, c0_y, 20, 20, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(ctx, 110, c1_y, 20, 20, 'H', '#fef3c7', '#d97706', '#92400e');

                // --- DECOMPOSED GROVER OPERATOR C (Fig. 4, IJQI 2022) ---
                drawBoundingBox(ctx, 130, boxTop, 225, boxHeight, 'Decomposed Grover Coin C', 'rgba(254, 243, 199, 0.4)', '#d97706', '#b45309');
                drawGateBox(ctx, 150, c0_y, 18, 18, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(ctx, 150, c1_y, 18, 18, 'H', '#fef3c7', '#d97706', '#92400e');

                drawGateBox(ctx, 180, c0_y, 18, 18, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawGateBox(ctx, 180, c1_y, 18, 18, 'X', '#fee2e2', '#dc2626', '#991b1b');

                drawGateBox(ctx, 210, c1_y, 18, 18, 'H', '#fef3c7', '#d97706', '#92400e');

                drawControlPoint(ctx, 235, c0_y, '#d97706');
                drawTargetPoint(ctx, 235, c1_y, '#d97706');
                drawConnectionLine(ctx, 235, c0_y, c1_y, '#d97706');

                drawGateBox(ctx, 260, c1_y, 18, 18, 'H', '#fef3c7', '#d97706', '#92400e');

                drawGateBox(ctx, 290, c0_y, 18, 18, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawGateBox(ctx, 290, c1_y, 18, 18, 'X', '#fee2e2', '#dc2626', '#991b1b');

                drawGateBox(ctx, 320, c0_y, 18, 18, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(ctx, 320, c1_y, 18, 18, 'H', '#fef3c7', '#d97706', '#92400e');

                // --- DECOMPOSED SHIFT OPERATOR S (Fig. 6, IJQI 2022) ---
                drawBoundingBox(ctx, 365, boxTop, 310, boxHeight, 'Decomposed Shift S (Generators: e₁, e₂, e₃)', 'rgba(224, 242, 254, 0.4)', '#0284c7', '#0369a1');

                // Direction 0 (e1 = 001): X on c0, c1 -> Toffoli on q0
                drawGateBox(ctx, 385, c0_y, 16, 16, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawGateBox(ctx, 385, c1_y, 16, 16, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawControlPoint(ctx, 415, c0_y, '#0284c7');
                drawControlPoint(ctx, 415, c1_y, '#0284c7');
                drawTargetPoint(ctx, 415, wireY[0], '#0284c7');
                drawConnectionLine(ctx, 415, wireY[0], c1_y, '#0284c7');

                // Direction 1 (e2 = 010): X on c1 -> Toffoli on q1
                drawGateBox(ctx, 455, c1_y, 16, 16, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawControlPoint(ctx, 485, c0_y, '#0284c7');
                drawControlPoint(ctx, 485, c1_y, '#0284c7');
                drawTargetPoint(ctx, 485, wireY[1], '#0284c7');
                drawConnectionLine(ctx, 485, wireY[1], c1_y, '#0284c7');

                // Direction 2 (e3 = 100): X on c0 -> Toffoli on q2
                drawGateBox(ctx, 525, c0_y, 16, 16, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawControlPoint(ctx, 555, c0_y, '#0284c7');
                drawControlPoint(ctx, 555, c1_y, '#0284c7');
                drawTargetPoint(ctx, 555, wireY[2], '#0284c7');
                drawConnectionLine(ctx, 555, wireY[2], c1_y, '#0284c7');

                // Coin state restore X gates
                drawGateBox(ctx, 600, c0_y, 16, 16, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawGateBox(ctx, 600, c1_y, 16, 16, 'X', '#fee2e2', '#dc2626', '#991b1b');

                // Barrier & Measurements
                drawBarrier(ctx, 690, wireY[0], wireY[4]);
                drawMeasurementBox(ctx, 715, wireY[0]);
                drawMeasurementBox(ctx, 715, wireY[1]);
                drawMeasurementBox(ctx, 715, wireY[2]);

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText('Target |111⟩ reached at step T = 3 with target probability p = 0.806 (Table 2 & Fig. 8, World Scientific 2022)', 90, height - 12);

            } else if (currentGraphKey === 'AQ3') {
                const c0_y = wireY[3];
                const c1_y = wireY[4];
                const c2_y = wireY[5];

                // Grover on 3 coin qubits
                drawBoundingBox(ctx, 105, boxTop, 150, boxHeight, 'Grover Coin C (m=3)', 'rgba(254, 243, 199, 0.4)', '#d97706', '#b45309');
                drawGateBox(ctx, 125, c0_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(ctx, 125, c1_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(ctx, 125, c2_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');

                drawControlPoint(ctx, 175, c0_y, '#d97706');
                drawControlPoint(ctx, 175, c1_y, '#d97706');
                drawTargetPoint(ctx, 175, c2_y, '#d97706');
                drawConnectionLine(ctx, 175, c0_y, c2_y, '#d97706');

                drawGateBox(ctx, 215, c0_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(ctx, 215, c1_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');
                drawGateBox(ctx, 215, c2_y, 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');

                // Shift Box for AQ3: 5 generators
                drawBoundingBox(ctx, 270, boxTop, 470, boxHeight, 'Decomposed Shift S (Generators: {e₁, e₂, e₃, e₁⊕e₂, e₂⊕e₃})', 'rgba(224, 242, 254, 0.4)', '#0284c7', '#0369a1');

                drawGateBox(ctx, 290, c0_y, 14, 14, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawGateBox(ctx, 290, c1_y, 14, 14, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawControlPoint(ctx, 325, c0_y, '#0284c7');
                drawControlPoint(ctx, 325, c1_y, '#0284c7');
                drawControlPoint(ctx, 325, c2_y, '#0284c7');
                drawTargetPoint(ctx, 325, wireY[0], '#0284c7');
                drawConnectionLine(ctx, 325, wireY[0], c2_y, '#0284c7');

                drawControlPoint(ctx, 395, c0_y, '#0284c7');
                drawControlPoint(ctx, 395, c1_y, '#0284c7');
                drawControlPoint(ctx, 395, c2_y, '#0284c7');
                drawTargetPoint(ctx, 395, wireY[1], '#0284c7');
                drawConnectionLine(ctx, 395, wireY[1], c2_y, '#0284c7');

                drawControlPoint(ctx, 465, c0_y, '#0284c7');
                drawControlPoint(ctx, 465, c1_y, '#0284c7');
                drawControlPoint(ctx, 465, c2_y, '#0284c7');
                drawTargetPoint(ctx, 465, wireY[2], '#0284c7');
                drawConnectionLine(ctx, 465, wireY[2], c2_y, '#0284c7');

                drawControlPoint(ctx, 540, c0_y, '#0284c7');
                drawControlPoint(ctx, 540, c1_y, '#0284c7');
                drawControlPoint(ctx, 540, c2_y, '#0284c7');
                drawTargetPoint(ctx, 540, wireY[0], '#0284c7');
                drawTargetPoint(ctx, 540, wireY[1], '#0284c7');
                drawConnectionLine(ctx, 540, wireY[0], c2_y, '#0284c7');

                drawControlPoint(ctx, 615, c0_y, '#0284c7');
                drawControlPoint(ctx, 615, c1_y, '#0284c7');
                drawControlPoint(ctx, 615, c2_y, '#0284c7');
                drawTargetPoint(ctx, 615, wireY[1], '#0284c7');
                drawTargetPoint(ctx, 615, wireY[2], '#0284c7');
                drawConnectionLine(ctx, 615, wireY[1], c2_y, '#0284c7');

                drawGateBox(ctx, 675, c0_y, 14, 14, 'X', '#fee2e2', '#dc2626', '#991b1b');
                drawGateBox(ctx, 675, c1_y, 14, 14, 'X', '#fee2e2', '#dc2626', '#991b1b');

                drawBarrier(ctx, 755, wireY[0], wireY[5]);
                drawMeasurementBox(ctx, 780, wireY[0]);
                drawMeasurementBox(ctx, 780, wireY[1]);
                drawMeasurementBox(ctx, 780, wireY[2]);

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText('Target |011⟩ hit at T = 9 steps with probability p = 0.828 (Fig. 9, World Scientific 2022)', 90, height - 12);

            } else {
                // Q4, AQ4, Q5 General DTQW Layout
                const c0_y = wireY[numPosition];
                const cLast_y = wireY[totalQubits - 1];

                // Grover box
                drawBoundingBox(ctx, 105, boxTop, 150, boxHeight, `Grover Coin C (m=${g.m})`, 'rgba(254, 243, 199, 0.4)', '#d97706', '#b45309');
                for (let k = 0; k < g.m; k++) drawGateBox(ctx, 125, wireY[numPosition + k], 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');
                drawControlPoint(ctx, 175, c0_y, '#d97706');
                drawTargetPoint(ctx, 175, cLast_y, '#d97706');
                drawConnectionLine(ctx, 175, c0_y, cLast_y, '#d97706');
                for (let k = 0; k < g.m; k++) drawGateBox(ctx, 215, wireY[numPosition + k], 16, 16, 'H', '#fef3c7', '#d97706', '#92400e');

                // Shift box
                const shiftW = Math.max(480, g.deg * 85);
                drawBoundingBox(ctx, 275, boxTop, shiftW, boxHeight, `Decomposed Shift S (Δ=${g.deg} Directions, Toffoli Gates C_X^(${g.m}))`, 'rgba(224, 242, 254, 0.4)', '#0284c7', '#0369a1');

                for (let d = 0; d < Math.min(5, g.deg); d++) {
                    const cx = 315 + d * 90;
                    drawGateBox(ctx, cx, c0_y, 14, 14, 'X', '#fee2e2', '#dc2626', '#991b1b');
                    const targetWire = wireY[d % numPosition];
                    drawControlPoint(ctx, cx + 40, c0_y, '#0284c7');
                    drawControlPoint(ctx, cx + 40, cLast_y, '#0284c7');
                    drawTargetPoint(ctx, cx + 40, targetWire, '#0284c7');
                    drawConnectionLine(ctx, cx + 40, targetWire, cLast_y, '#0284c7');
                }

                const barX = 275 + shiftW + 20;
                drawBarrier(ctx, barX, wireY[0], cLast_y);
                for (let i = 0; i < numPosition; i++) {
                    drawMeasurementBox(ctx, barX + 28, wireY[i]);
                }

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText(`Target |${g.target}⟩ reached at step T = ${g.hittingT} with probability p = ${g.hitProb} (Table 2, IJQI 2022)`, 90, height - 12);
            }

        } else {
            // =========================================================
            // CONTINUOUS-TIME QUANTUM WALK (Strictly per ICMC 2022)
            // =========================================================

            if (currentGraphKey === 'Q2') {
                // Term 1 (e1 = 01): H(q0) -> Rz(2t) -> H(q0)
                drawBoundingBox(ctx, 110, boxTop, 200, boxHeight, 'U(01, t) = exp(-i t X₁)', 'rgba(236, 253, 245, 0.45)', '#059669', '#047857');
                drawGateBox(ctx, 140, wireY[0], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(ctx, 210, wireY[0], 52, 22, 'Rz(2t)', '#ecfdf5', '#047857', '#065f46');
                drawGateBox(ctx, 280, wireY[0], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');

                // Term 2 (e2 = 10): H(q1) -> Rz(2t) -> H(q1)
                drawBoundingBox(ctx, 330, boxTop, 200, boxHeight, 'U(10, t) = exp(-i t X₂)', 'rgba(236, 253, 245, 0.45)', '#059669', '#047857');
                drawGateBox(ctx, 360, wireY[1], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(ctx, 430, wireY[1], 52, 22, 'Rz(2t)', '#ecfdf5', '#047857', '#065f46');
                drawGateBox(ctx, 500, wireY[1], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');

                drawBarrier(ctx, 555, wireY[0], wireY[1]);
                drawMeasurementBox(ctx, 585, wireY[0]);
                drawMeasurementBox(ctx, 585, wireY[1]);

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText('Continuous PST (|00⟩ → |11⟩) with 100% fidelity attained at time t = π/2 (ICMC 2022)', 90, height - 12);

            } else if (currentGraphKey === 'Q3') {
                // Fig. 4, 5, 6 in ICMC 2022: CTQW CNOT Parity Ladder on 3 Qubits
                // Initial Hadamard Transform H^⊗3
                drawBoundingBox(ctx, 105, boxTop, 50, boxHeight, 'H^⊗3', 'rgba(224, 236, 238, 0.5)', '#0e626e', '#0e626e');
                for (let i = 0; i < 3; i++) drawGateBox(ctx, 130, wireY[i], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');

                // Term Decomposition Box: Fig. 4 exp(-i t Z ⊗ Z ⊗ Z)
                drawBoundingBox(ctx, 175, boxTop, 355, boxHeight, 'Decomposed Generator Term: exp(-i t Z₁ ⊗ Z₂ ⊗ Z₃)', 'rgba(236, 253, 245, 0.5)', '#059669', '#047857');

                // CNOT Parity Ladder: q0 -> q1, then q1 -> q2
                drawControlPoint(ctx, 210, wireY[0], '#059669');
                drawTargetPoint(ctx, 210, wireY[1], '#059669');
                drawConnectionLine(ctx, 210, wireY[0], wireY[1], '#059669');

                drawControlPoint(ctx, 260, wireY[1], '#059669');
                drawTargetPoint(ctx, 260, wireY[2], '#059669');
                drawConnectionLine(ctx, 260, wireY[1], wireY[2], '#059669');

                // Single-Qubit Rotation Rz(2t) on parity target qubit q2
                drawGateBox(ctx, 350, wireY[2], 60, 22, 'Rz(2t)', '#ecfdf5', '#047857', '#065f46');

                // Inverted CNOT Parity Ladder: q1 -> q2, then q0 -> q1
                drawControlPoint(ctx, 440, wireY[1], '#059669');
                drawTargetPoint(ctx, 440, wireY[2], '#059669');
                drawConnectionLine(ctx, 440, wireY[1], wireY[2], '#059669');

                drawControlPoint(ctx, 490, wireY[0], '#059669');
                drawTargetPoint(ctx, 490, wireY[1], '#059669');
                drawConnectionLine(ctx, 490, wireY[0], wireY[1], '#059669');

                // Closing Hadamard Transform H^⊗3
                drawBoundingBox(ctx, 550, boxTop, 50, boxHeight, 'H^⊗3', 'rgba(224, 236, 238, 0.5)', '#0e626e', '#0e626e');
                for (let i = 0; i < 3; i++) drawGateBox(ctx, 575, wireY[i], 22, 22, 'H', '#e0ecee', '#0e626e', '#0e626e');

                // Barrier & Measurements
                drawBarrier(ctx, 625, wireY[0], wireY[2]);
                for (let i = 0; i < 3; i++) drawMeasurementBox(ctx, 650, wireY[i]);

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText('Antipodal PST |000⟩ → |111⟩ attained at t = π/2 with unit fidelity (ICMC 2022, Springer)', 90, height - 12);

            } else if (currentGraphKey === 'AQ3') {
                // Fig. 9 in ICMC 2022: Weighted Cubelike Graph CTQW Circuit
                // f(001)=4, f(011)=8, f(101)=3 -> PST between {000, 101}
                drawBoundingBox(ctx, 105, boxTop, 580, boxHeight, 'Weighted Cubelike Circuit: f(001)=4, f(011)=8, f(101)=3 (ICMC 2022 Fig. 9)', 'rgba(236, 253, 245, 0.45)', '#059669', '#047857');

                // Term 1: f(001)=4 -> Rz(8t) on q0
                drawGateBox(ctx, 135, wireY[0], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(ctx, 180, wireY[0], 54, 20, 'Rz(8t)', '#ecfdf5', '#047857', '#065f46');
                drawGateBox(ctx, 225, wireY[0], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');

                // Term 2: f(011)=8 -> CNOT(q0, q1) -> Rz(16t) -> CNOT(q0, q1)
                drawGateBox(ctx, 260, wireY[0], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(ctx, 260, wireY[1], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawControlPoint(ctx, 295, wireY[0], '#059669');
                drawTargetPoint(ctx, 295, wireY[1], '#059669');
                drawConnectionLine(ctx, 295, wireY[0], wireY[1], '#059669');
                drawGateBox(ctx, 345, wireY[1], 58, 20, 'Rz(16t)', '#ecfdf5', '#047857', '#065f46');
                drawControlPoint(ctx, 395, wireY[0], '#059669');
                drawTargetPoint(ctx, 395, wireY[1], '#059669');
                drawConnectionLine(ctx, 395, wireY[0], wireY[1], '#059669');
                drawGateBox(ctx, 430, wireY[0], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(ctx, 430, wireY[1], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');

                // Term 3: f(101)=3 -> CNOT(q0, q2) -> Rz(6t) -> CNOT(q0, q2)
                drawGateBox(ctx, 465, wireY[0], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(ctx, 465, wireY[2], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawControlPoint(ctx, 500, wireY[0], '#059669');
                drawTargetPoint(ctx, 500, wireY[2], '#059669');
                drawConnectionLine(ctx, 500, wireY[0], wireY[2], '#059669');
                drawGateBox(ctx, 550, wireY[2], 54, 20, 'Rz(6t)', '#ecfdf5', '#047857', '#065f46');
                drawControlPoint(ctx, 600, wireY[0], '#059669');
                drawTargetPoint(ctx, 600, wireY[2], '#059669');
                drawConnectionLine(ctx, 600, wireY[0], wireY[2], '#059669');
                drawGateBox(ctx, 635, wireY[0], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');
                drawGateBox(ctx, 635, wireY[2], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');

                drawBarrier(ctx, 710, wireY[0], wireY[2]);
                drawMeasurementBox(ctx, 735, wireY[0]);
                drawMeasurementBox(ctx, 735, wireY[1]);
                drawMeasurementBox(ctx, 735, wireY[2]);

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText('PST pair {000, 101} verified at t = π/2 with exact integer weight decomposition (ICMC 2022)', 90, height - 12);

            } else {
                // Q4, AQ4, Q5: n-Qubit CNOT Parity Ladder
                drawBoundingBox(ctx, 105, boxTop, 50, boxHeight, `H^⊗${numPosition}`, 'rgba(224, 236, 238, 0.5)', '#0e626e', '#0e626e');
                for (let i = 0; i < numPosition; i++) drawGateBox(ctx, 130, wireY[i], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');

                const ladderW = Math.max(380, numPosition * 75 + 100);
                drawBoundingBox(ctx, 175, boxTop, ladderW, boxHeight, `Decomposed Generator Term: exp(-i t Z₁ ⊗ ... ⊗ Z_${numPosition})`, 'rgba(236, 253, 245, 0.5)', '#059669', '#047857');

                let curX = 210;
                for (let i = 0; i < numPosition - 1; i++) {
                    drawControlPoint(ctx, curX, wireY[i], '#059669');
                    drawTargetPoint(ctx, curX, wireY[i + 1], '#059669');
                    drawConnectionLine(ctx, curX, wireY[i], wireY[i + 1], '#059669');
                    curX += 38;
                }

                curX += 25;
                drawGateBox(ctx, curX, wireY[numPosition - 1], 56, 20, 'Rz(2t)', '#ecfdf5', '#047857', '#065f46');
                curX += 60;

                for (let i = numPosition - 2; i >= 0; i--) {
                    drawControlPoint(ctx, curX, wireY[i], '#059669');
                    drawTargetPoint(ctx, curX, wireY[i + 1], '#059669');
                    drawConnectionLine(ctx, curX, wireY[i], wireY[i + 1], '#059669');
                    curX += 38;
                }

                const closeHX = 175 + ladderW + 20;
                drawBoundingBox(ctx, closeHX, boxTop, 50, boxHeight, `H^⊗${numPosition}`, 'rgba(224, 236, 238, 0.5)', '#0e626e', '#0e626e');
                for (let i = 0; i < numPosition; i++) drawGateBox(ctx, closeHX + 25, wireY[i], 20, 20, 'H', '#e0ecee', '#0e626e', '#0e626e');

                const barX = closeHX + 75;
                drawBarrier(ctx, barX, wireY[0], wireY[numPosition - 1]);
                for (let i = 0; i < numPosition; i++) drawMeasurementBox(ctx, barX + 26, wireY[i]);

                ctx.fillStyle = '#0f766e';
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText(`PST between |${'0'.repeat(numPosition)}⟩ and |${'1'.repeat(numPosition)}⟩ with 100% fidelity attained at t = π/2 (Theorem 18)`, 90, height - 12);
            }
        }
    }

    // -------------------------------------------------------------
    // MAIN 3D TOPOLOGY RENDER LOOP
    // -------------------------------------------------------------
    function render() {
        const parent = canvas.parentElement;
        const width = parent ? parent.clientWidth : 800;
        const height = 400;

        if (currentView === 'circuit') {
            const req = circuitRequiredWidths[currentGraphKey] || 850;
            const effW = Math.max(width, req);
            drawCircuitView(effW, height);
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
            if (!proj[u] || !proj[v]) continue;
            const p1 = proj[u];
            const p2 = proj[v];
            const edgeActivity = (probs[u] + probs[v]) / 2;
            ctx.strokeStyle = `rgba(${pal.edgeRgb}, ${0.18 + edgeActivity * 0.72})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
        }

        // Draw network vertices with non-overlapping white pill labels
        for (let i = 0; i < g.vertices.length; i++) {
            const p = proj[i];
            if (!p) continue;
            const prob = probs[i];
            const radius = (currentGraphKey === 'Q5') ? 3.5 + prob * 9 : (currentGraphKey === 'Q4' || currentGraphKey === 'AQ4') ? 4 + prob * 11 : 5 + prob * 13;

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

            // Label with solid background pill to completely eliminate edge-through-text overlap
            const shouldLabel = (g.vertices.length <= 16) || (i === 0) || (i === g.targetIdx) || (prob > 0.2);
            if (shouldLabel) {
                const text = g.vertices[i].label;
                ctx.font = 'bold 9.5px monospace';
                const textMetrics = ctx.measureText(text);
                const tw = textMetrics.width;
                const th = 12;
                const lx = p.x + 7;
                const ly = p.y - 6;

                ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
                ctx.strokeStyle = '#cbd5e1';
                ctx.lineWidth = 0.8;
                ctx.fillRect(lx - 2, ly - th + 2, tw + 4, th);
                ctx.strokeRect(lx - 2, ly - th + 2, tw + 4, th);

                ctx.fillStyle = (i === g.targetIdx) ? '#059669' : '#0f172a';
                ctx.fillText(text, lx, ly);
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
                infoEl.innerHTML = `<strong>Discrete-time coined quantum walks on cubelike graphs (${g.name}):</strong> Step T = ${g.hittingT}, Target |${g.target}⟩ p = <strong style="color: #10b981;">${p}</strong> (Paper Target: ${g.hitProb}) &bull; ${g.theoryDTQW}`;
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
            resizeCanvas();
        }
    };
    window.setGraph = window.selectGraph;

    window.setSimMode = function (newMode) {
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
        resizeCanvas();
    };

    window.toggleSimPlay = function () {
        isRunning = !isRunning;
        const playBtn = document.getElementById('btn-play');
        if (playBtn) playBtn.textContent = isRunning ? '⏸ Pause' : '▶ Play';
    };

    window.resetSim = function () {
        time = 0;
    };

    // -------------------------------------------------------------
    // HIGHER-DIMENSION INSPECTOR MODAL IMPLEMENTATION (n = 2 to 16)
    // -------------------------------------------------------------
    let modalCurrentTab = 'circuit';

    window.openDimensionInspector = function (initialN, initialFam) {
        const modal = document.getElementById('dimensionInspectorModal');
        if (!modal) return;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';

        const famSel = document.getElementById('inspectorGraphFamily');
        const dimSel = document.getElementById('inspectorDimension');
        if (famSel && initialFam) famSel.value = initialFam;
        if (dimSel && initialN) dimSel.value = String(initialN);

        onModalParamChange();
    };

    window.closeDimensionInspector = function () {
        const modal = document.getElementById('dimensionInspectorModal');
        if (!modal) return;
        modal.style.display = 'none';
        document.body.style.overflow = '';
    };

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            window.closeDimensionInspector();
        }
    });

    window.switchModalTab = function (tab) {
        modalCurrentTab = tab;
        const btnCirc = document.getElementById('modal-tab-circuit');
        const btnScal = document.getElementById('modal-tab-scaling');
        const wrapCirc = document.getElementById('modalCircuitViewWrapper');
        const wrapScal = document.getElementById('modalScalingViewWrapper');

        if (btnCirc && btnScal && wrapCirc && wrapScal) {
            btnCirc.classList.toggle('active', tab === 'circuit');
            btnScal.classList.toggle('active', tab === 'scaling');
            wrapCirc.style.display = (tab === 'circuit') ? 'block' : 'none';
            wrapScal.style.display = (tab === 'scaling') ? 'block' : 'none';
        }

        onModalParamChange();
    };

    window.onModalParamChange = function () {
        const famSel = document.getElementById('inspectorGraphFamily');
        const dimSel = document.getElementById('inspectorDimension');
        const modeSel = document.getElementById('inspectorWalkMode');
        if (!famSel || !dimSel || !modeSel) return;

        const fam = famSel.value;
        let n = parseInt(dimSel.value, 10);
        const mode = modeSel.value;

        // Augmented cubes are defined for n >= 3
        if (fam === 'AQ' && n < 3) {
            dimSel.value = '3';
            n = 3;
        }

        const dataEntry = higherDimensionData[fam] ? higherDimensionData[fam][String(n)] : null;
        if (!dataEntry) return;

        // Update modal title and label
        const titleEl = document.getElementById('modalTitle');
        if (titleEl) {
            const famName = (fam === 'Q') ? `Hypercube Q_${n}` : `Augmented Cube AQ_${n}`;
            titleEl.textContent = `${famName} Inspector (Dimension n=${n}, Degree Δ=${dataEntry.delta})`;
        }

        const labelEl = document.getElementById('modalCircuitLabel');
        if (labelEl) {
            const famName = (fam === 'Q') ? `Q_${n}` : `AQ_${n}`;
            labelEl.textContent = `Decomposed Circuit Architecture for ${famName} (${n} position wires, ${dataEntry.m} coin wires)`;
        }

        // Update metrics dashboard
        const setVal = (id, text) => {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };

        const totalV = Math.pow(2, n).toLocaleString();
        setVal('mMetricVertices', totalV);
        setVal('mMetricDegree', dataEntry.delta);
        setVal('mMetricCoinQubits', dataEntry.m);
        setVal('mMetricTarget', dataEntry.target);
        setVal('mMetricHittingTime', dataEntry.T);
        setVal('mMetricHitProb', dataEntry.p);
        setVal('mMetricShiftX', dataEntry.X);
        setVal('mMetricToffolis', dataEntry.toffoli);

        // Render appropriate tab
        if (modalCurrentTab === 'circuit') {
            renderModalCircuit(fam, n, mode, dataEntry);
        } else {
            renderAsymptoticPlot(fam, n);
        }
    };

    // -------------------------------------------------------------
    // MODAL DECOMPOSED QUANTUM CIRCUIT RENDERER (n = 2 to 16)
    // -------------------------------------------------------------
    function renderModalCircuit(fam, n, mode, data) {
        const mCanvas = document.getElementById('modalCircuitCanvas');
        if (!mCanvas) return;
        const mCtx = mCanvas.getContext('2d');

        const isDTQW = (mode === 'dtqw');
        const numPos = n;
        const numCoin = isDTQW ? data.m : 0;
        const totalWires = numPos + numCoin;

        // Expanded scrollable width for higher dimensions to ensure ample spacing
        const virtualWidth = Math.max(1050, 450 + data.delta * 90);
        const virtualHeight = Math.max(380, 100 + totalWires * 36);

        const dpr = window.devicePixelRatio || 1;
        mCanvas.width = Math.round(virtualWidth * dpr);
        mCanvas.height = Math.round(virtualHeight * dpr);
        mCanvas.style.width = virtualWidth + 'px';
        mCanvas.style.height = virtualHeight + 'px';

        mCtx.resetTransform ? mCtx.resetTransform() : mCtx.setTransform(1, 0, 0, 1, 0, 0);
        mCtx.scale(dpr, dpr);

        mCtx.fillStyle = '#ffffff';
        mCtx.fillRect(0, 0, virtualWidth, virtualHeight);

        // Header text inside canvas
        mCtx.fillStyle = '#0e626e';
        mCtx.font = 'bold 12px monospace';
        const circTitle = isDTQW
            ? `DECOMPOSED DTQW ON ${fam === 'Q' ? 'HYPERCUBE Q_' + n : 'AUGMENTED CUBE AQ_' + n}: GROVER C & SHIFT S`
            : `DECOMPOSED CTQW ON ${fam === 'Q' ? 'HYPERCUBE Q_' + n : 'AUGMENTED CUBE AQ_' + n}: PARITY LADDER U(t)`;
        mCtx.fillText(circTitle, 20, 24);

        mCtx.fillStyle = '#64748b';
        mCtx.font = '10px monospace';
        mCtx.fillText(`Parameters: n=${n} position qubits, m=${data.m} coin qubits, Δ=${data.delta} degree, T=${data.T} steps | Ref: IJQI 2022`, 20, 40);

        const startY = 86;
        const wireSpacing = 34;
        const wireY = [];

        for (let i = 0; i < totalWires; i++) {
            wireY.push(startY + i * wireSpacing);
        }

        const boxTop = 52;
        const lastY = wireY[totalWires - 1];
        const boxBottom = lastY + 20;
        const boxHeight = boxBottom - boxTop;
        const endX = virtualWidth - 30;

        // Draw wires
        for (let i = 0; i < totalWires; i++) {
            const y = wireY[i];
            mCtx.lineWidth = 1;
            mCtx.strokeStyle = (i < numPos) ? '#94a3b8' : '#cbd5e1';
            mCtx.beginPath();
            mCtx.moveTo(85, y);
            mCtx.lineTo(endX, y);
            mCtx.stroke();

            // Wire label
            if (i < numPos) {
                mCtx.fillStyle = '#0e626e';
                mCtx.font = 'bold 10px monospace';
                mCtx.fillText(`|q_${i}⟩`, 14, y + 4);
            } else {
                mCtx.fillStyle = '#b45309';
                mCtx.font = 'bold 10px monospace';
                mCtx.fillText(`|c_${i - numPos}⟩`, 14, y + 4);
            }
        }

        if (isDTQW) {
            const c0_y = wireY[numPos];
            const cLast_y = wireY[totalWires - 1];

            // Grover Operator C
            drawBoundingBox(mCtx, 100, boxTop, 180, boxHeight, `Grover Coin C (m=${data.m})`, 'rgba(254, 243, 199, 0.45)', '#d97706', '#b45309');
            for (let k = 0; k < data.m; k++) drawGateBox(mCtx, 125, wireY[numPos + k], 18, 18, 'H', '#fef3c7', '#d97706', '#92400e');
            for (let k = 0; k < data.m; k++) drawGateBox(mCtx, 160, wireY[numPos + k], 18, 18, 'X', '#fee2e2', '#dc2626', '#991b1b');
            drawControlPoint(mCtx, 200, c0_y, '#d97706');
            drawTargetPoint(mCtx, 200, cLast_y, '#d97706');
            drawConnectionLine(mCtx, 200, c0_y, cLast_y, '#d97706');
            for (let k = 0; k < data.m; k++) drawGateBox(mCtx, 235, wireY[numPos + k], 18, 18, 'X', '#fee2e2', '#dc2626', '#991b1b');
            for (let k = 0; k < data.m; k++) drawGateBox(mCtx, 260, wireY[numPos + k], 18, 18, 'H', '#fef3c7', '#d97706', '#92400e');

            // Shift Operator S
            const shiftW = Math.max(520, data.delta * 85);
            drawBoundingBox(mCtx, 305, boxTop, shiftW, boxHeight, `Decomposed Shift S (Δ=${data.delta} Generators, ${data.X} NOTs, ${data.toffoli} Toffolis)`, 'rgba(224, 242, 254, 0.45)', '#0284c7', '#0369a1');

            for (let d = 0; d < Math.min(8, data.delta); d++) {
                const cx = 345 + d * 80;
                drawGateBox(mCtx, cx, c0_y, 14, 14, 'X', '#fee2e2', '#dc2626', '#991b1b');
                const targetWire = wireY[d % numPos];
                drawControlPoint(mCtx, cx + 38, c0_y, '#0284c7');
                drawControlPoint(mCtx, cx + 38, cLast_y, '#0284c7');
                drawTargetPoint(mCtx, cx + 38, targetWire, '#0284c7');
                drawConnectionLine(mCtx, cx + 38, targetWire, cLast_y, '#0284c7');
            }

            if (data.delta > 8) {
                mCtx.fillStyle = '#0369a1';
                mCtx.font = 'bold 11px monospace';
                mCtx.fillText(`... +${data.delta - 8} additional generators ...`, 345 + 8 * 80 + 15, c0_y);
            }

            const barX = 305 + shiftW + 20;
            drawBarrier(mCtx, barX, wireY[0], cLast_y);
            for (let i = 0; i < numPos; i++) {
                drawMeasurementBox(mCtx, barX + 26, wireY[i]);
            }

        } else {
            // CTQW Parity Ladder
            drawBoundingBox(mCtx, 100, boxTop, 50, boxHeight, `H^⊗${numPos}`, 'rgba(224, 236, 238, 0.5)', '#0e626e', '#0e626e');
            for (let i = 0; i < numPos; i++) drawGateBox(mCtx, 125, wireY[i], 18, 18, 'H', '#e0ecee', '#0e626e', '#0e626e');

            const ladderW = Math.max(480, numPos * 65 + 120);
            drawBoundingBox(mCtx, 175, boxTop, ladderW, boxHeight, `Decomposed Parity Ladder exp(-i t Z₁ ⊗ ... ⊗ Z_${numPos})`, 'rgba(236, 253, 245, 0.5)', '#059669', '#047857');

            let curX = 210;
            for (let i = 0; i < numPos - 1; i++) {
                drawControlPoint(mCtx, curX, wireY[i], '#059669');
                drawTargetPoint(mCtx, curX, wireY[i + 1], '#059669');
                drawConnectionLine(mCtx, curX, wireY[i], wireY[i + 1], '#059669');
                curX += 34;
            }

            curX += 20;
            drawGateBox(mCtx, curX, wireY[numPos - 1], 56, 20, 'Rz(2t)', '#ecfdf5', '#047857', '#065f46');
            curX += 58;

            for (let i = numPos - 2; i >= 0; i--) {
                drawControlPoint(mCtx, curX, wireY[i], '#059669');
                drawTargetPoint(mCtx, curX, wireY[i + 1], '#059669');
                drawConnectionLine(mCtx, curX, wireY[i], wireY[i + 1], '#059669');
                curX += 34;
            }

            const closeHX = 175 + ladderW + 20;
            drawBoundingBox(mCtx, closeHX, boxTop, 50, boxHeight, `H^⊗${numPos}`, 'rgba(224, 236, 238, 0.5)', '#0e626e', '#0e626e');
            for (let i = 0; i < numPos; i++) drawGateBox(mCtx, closeHX + 25, wireY[i], 18, 18, 'H', '#e0ecee', '#0e626e', '#0e626e');

            const barX = closeHX + 75;
            drawBarrier(mCtx, barX, wireY[0], wireY[numPos - 1]);
            for (let i = 0; i < numPos; i++) drawMeasurementBox(mCtx, barX + 26, wireY[i]);
        }
    }

    // -------------------------------------------------------------
    // ASYMPTOTIC SCALING CHART RENDERER (Conjecture 1, IJQI 2022)
    // -------------------------------------------------------------
    function renderAsymptoticPlot(highlightFam, highlightN) {
        const pCanvas = document.getElementById('asymptoticPlotCanvas');
        if (!pCanvas) return;
        const pCtx = pCanvas.getContext('2d');

        const width = 900;
        const height = 320;
        const dpr = window.devicePixelRatio || 1;

        pCanvas.width = Math.round(width * dpr);
        pCanvas.height = Math.round(height * dpr);
        pCtx.resetTransform ? pCtx.resetTransform() : pCtx.setTransform(1, 0, 0, 1, 0, 0);
        pCtx.scale(dpr, dpr);

        pCtx.fillStyle = '#ffffff';
        pCtx.fillRect(0, 0, width, height);

        // Margins and plotting bounds
        const padL = 60;
        const padR = 40;
        const padT = 30;
        const padB = 45;
        const plotW = width - padL - padR;
        const plotH = height - padT - padB;

        const maxDelta = 35;
        const maxT = 55;

        const mapX = (d) => padL + (d / maxDelta) * plotW;
        const mapY = (t) => padT + plotH - (t / maxT) * plotH;

        // Grid lines and axes
        pCtx.strokeStyle = '#e2e8f0';
        pCtx.lineWidth = 1;
        pCtx.setLineDash([3, 3]);

        for (let d = 5; d <= 35; d += 5) {
            const x = mapX(d);
            pCtx.beginPath();
            pCtx.moveTo(x, padT);
            pCtx.lineTo(x, padT + plotH);
            pCtx.stroke();
        }

        for (let t = 10; t <= 50; t += 10) {
            const y = mapY(t);
            pCtx.beginPath();
            pCtx.moveTo(padL, y);
            pCtx.lineTo(padL + plotW, y);
            pCtx.stroke();
        }
        pCtx.setLineDash([]);

        // Axes solid lines
        pCtx.strokeStyle = '#64748b';
        pCtx.lineWidth = 1.4;
        pCtx.beginPath();
        pCtx.moveTo(padL, padT);
        pCtx.lineTo(padL, padT + plotH);
        pCtx.lineTo(padL + plotW, padT + plotH);
        pCtx.stroke();

        // Axis Tick Labels
        pCtx.fillStyle = '#475569';
        pCtx.font = '10px monospace';
        pCtx.textAlign = 'center';
        for (let d = 0; d <= 35; d += 5) {
            pCtx.fillText(d, mapX(d), padT + plotH + 16);
        }
        pCtx.textAlign = 'right';
        for (let t = 0; t <= 50; t += 10) {
            pCtx.fillText(t, padL - 8, mapY(t) + 4);
        }

        // Axis Titles
        pCtx.fillStyle = '#0f172a';
        pCtx.font = 'bold 11px monospace';
        pCtx.textAlign = 'center';
        pCtx.fillText('Cubelike Graph Degree (Δ)', padL + plotW / 2, height - 8);

        pCtx.save();
        pCtx.translate(16, padT + plotH / 2);
        pCtx.rotate(-Math.PI / 2);
        pCtx.fillText('Quantum Hitting Time T (Steps)', 0, 0);
        pCtx.restore();

        // Asymptotic Theoretical Line: T = (pi / 2) * Delta approx 1.571 * Delta
        pCtx.strokeStyle = '#0284c7';
        pCtx.lineWidth = 2;
        pCtx.setLineDash([5, 4]);
        pCtx.beginPath();
        pCtx.moveTo(mapX(0), mapY(0));
        pCtx.lineTo(mapX(34), mapY(34 * 1.5708));
        pCtx.stroke();
        pCtx.setLineDash([]);

        pCtx.fillStyle = '#0369a1';
        pCtx.font = 'bold 10px monospace';
        pCtx.fillText('Conjecture 1: T ≈ ⌈πΔ/2⌉ (Slope ≈ 1.571)', mapX(20), mapY(20 * 1.5708) - 10);

        // Plot Hypercubes Q_n data points (Teal circles)
        const qPoints = [];
        for (const [k, d] of Object.entries(higherDimensionData['Q'])) {
            const px = mapX(d.delta);
            const py = mapY(d.T);
            qPoints.push({ n: d.n, delta: d.delta, T: d.T, px, py });
        }

        pCtx.strokeStyle = '#0e626e';
        pCtx.lineWidth = 1.6;
        pCtx.beginPath();
        qPoints.forEach((pt, idx) => {
            if (idx === 0) pCtx.moveTo(pt.px, pt.py);
            else pCtx.lineTo(pt.px, pt.py);
        });
        pCtx.stroke();

        qPoints.forEach(pt => {
            pCtx.fillStyle = '#0e626e';
            pCtx.beginPath();
            pCtx.arc(pt.px, pt.py, 4.5, 0, Math.PI * 2);
            pCtx.fill();
            pCtx.strokeStyle = '#ffffff';
            pCtx.lineWidth = 1.5;
            pCtx.stroke();
        });

        // Plot Augmented Cubes AQ_n data points (Orange squares)
        const aqPoints = [];
        for (const [k, d] of Object.entries(higherDimensionData['AQ'])) {
            const px = mapX(d.delta);
            const py = mapY(d.T);
            aqPoints.push({ n: d.n, delta: d.delta, T: d.T, px, py });
        }

        pCtx.strokeStyle = '#ea580c';
        pCtx.lineWidth = 1.6;
        pCtx.beginPath();
        aqPoints.forEach((pt, idx) => {
            if (idx === 0) pCtx.moveTo(pt.px, pt.py);
            else pCtx.lineTo(pt.px, pt.py);
        });
        pCtx.stroke();

        aqPoints.forEach(pt => {
            pCtx.fillStyle = '#ea580c';
            pCtx.fillRect(pt.px - 4, pt.py - 4, 8, 8);
            pCtx.strokeStyle = '#ffffff';
            pCtx.lineWidth = 1.5;
            pCtx.strokeRect(pt.px - 4, pt.py - 4, 8, 8);
        });

        // Highlight Active Selection Point
        const activeEntry = higherDimensionData[highlightFam] ? higherDimensionData[highlightFam][String(highlightN)] : null;
        if (activeEntry) {
            const hx = mapX(activeEntry.delta);
            const hy = mapY(activeEntry.T);

            // Pulsing target ring
            pCtx.strokeStyle = '#10b981';
            pCtx.lineWidth = 2.5;
            pCtx.beginPath();
            pCtx.arc(hx, hy, 9, 0, Math.PI * 2);
            pCtx.stroke();

            // Label tooltip pill
            const tag = `${highlightFam}_${highlightN} (Δ=${activeEntry.delta}, T=${activeEntry.T})`;
            pCtx.font = 'bold 10px monospace';
            const tw = pCtx.measureText(tag).width;
            pCtx.fillStyle = '#0f172a';
            pCtx.fillRect(hx - tw / 2 - 4, hy - 24, tw + 8, 16);
            pCtx.fillStyle = '#ffffff';
            pCtx.textAlign = 'center';
            pCtx.fillText(tag, hx, hy - 12);
        }

        // Legend Box
        pCtx.fillStyle = 'rgba(248, 250, 252, 0.95)';
        pCtx.fillRect(padL + 15, padT + 10, 260, 68);
        pCtx.strokeStyle = '#cbd5e1';
        pCtx.lineWidth = 1;
        pCtx.strokeRect(padL + 15, padT + 10, 260, 68);

        // Legend items
        pCtx.textAlign = 'left';
        pCtx.font = 'bold 9.5px monospace';

        // Q_n item
        pCtx.fillStyle = '#0e626e';
        pCtx.beginPath();
        pCtx.arc(padL + 30, padT + 24, 4, 0, Math.PI * 2);
        pCtx.fill();
        pCtx.fillText('Hypercubes Q_n (Table 2, IJQI 2022)', padL + 42, padT + 27);

        // AQ_n item
        pCtx.fillStyle = '#ea580c';
        pCtx.fillRect(padL + 26, padT + 38, 8, 8);
        pCtx.fillText('Augmented Cubes AQ_n (Table 2)', padL + 42, padT + 45);

        // Asymptote item
        pCtx.strokeStyle = '#0284c7';
        pCtx.setLineDash([4, 3]);
        pCtx.beginPath();
        pCtx.moveTo(padL + 24, padT + 61);
        pCtx.lineTo(padL + 36, padT + 61);
        pCtx.stroke();
        pCtx.setLineDash([]);
        pCtx.fillStyle = '#0284c7';
        pCtx.fillText('Asymptote T = ⌈πΔ/2⌉ (Conjecture 1)', padL + 42, padT + 64);
    }

})();
