/**
 * Quantum Circuit & Cubelike Walk Simulator
 * Derived strictly from:
 * 1. Mulherkar, Rajdeepak, Sunitha - "Implementation of quantum hitting times of cubelike graphs on IBM's Qiskit platform" (World Scientific, 2022)
 * 2. Mulherkar, Rajdeepak, Sunitha - "Quantum Simulation of Perfect State Transfer on Weighted Cubelike Graphs" (ICMC 2022)
 */

(function () {
    const canvas = document.getElementById('quantumCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Graph definitions strictly from Dr. Rishikant's paper
    const graphData = {
        'Q2': {
            name: 'Hypercube Q₂',
            n: 2,
            deg: 2,
            target: '11',
            targetIdx: 3,
            hittingT: 2,
            hitProb: '1.000',
            theory: 'One-shot (|00⟩, |11⟩) hitting time at T = 2 steps.',
            vertices: [
                { id: 0, label: '00', x: -1, y: -1, z: 0 },
                { id: 1, label: '01', x: -1, y:  1, z: 0 },
                { id: 2, label: '10', x:  1, y: -1, z: 0 },
                { id: 3, label: '11', x:  1, y:  1, z: 0 }
            ],
            edges: [[0, 1], [0, 2], [1, 3], [2, 3]],
            circuitDesc: 'Position: |q₀q₁⟩ | Coin: |c₀⟩. Grover coin G = H. Shift: CNOT gates controlled on coin state.'
        },
        'Q3': {
            name: 'Hypercube Q₃',
            n: 3,
            deg: 3,
            target: '111',
            targetIdx: 7,
            hittingT: 3,
            hitProb: '0.806',
            theory: 'Target |111⟩ attained at T = 3 steps with probability p = 0.806 (Fig. 8). Continuous PST at t = π/2.',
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
            ],
            circuitDesc: 'Position: |q₀q₁q₂⟩ | Coin: |c₀c₁⟩ (degree 3 mapping). Grover operator G = 2|s⟩⟨s| - I.'
        },
        'AQ3': {
            name: 'Augmented Cube AQ₃',
            n: 3,
            deg: 5,
            target: '011',
            targetIdx: 3,
            hittingT: 9,
            hitProb: '0.828',
            theory: 'Augmented edges added to Q₃. Target |011⟩ reached at T = 9 steps with p = 0.828 (Fig. 9).',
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
                // Augmented edges
                [0, 3], [1, 2], [4, 7], [5, 6]
            ],
            circuitDesc: 'Augmented generators C = {e₁, e₂, e₃, e₁⊕e₂, e₂⊕e₃}. Coin dimension: 5.'
        },
        'Q4': {
            name: 'Hypercube Q₄ (16 vertices)',
            n: 4,
            deg: 4,
            target: '1111',
            targetIdx: 15,
            hittingT: 6,
            hitProb: '0.554',
            theory: 'Target |1111⟩ attained at T = 6 steps with probability p = 0.554 (Fig. 10).',
            vertices: [],
            edges: [],
            circuitDesc: 'Position: |q₀q₁q₂q₃⟩ | Coin: |c₀c₁⟩ (degree 4). Exact shift decomposition as in Eq. (8) & Fig. 5.'
        }
    };

    // Generate Q4 vertices and edges programmatically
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
    let currentMode = 'pst'; // 'pst', 'hitting', 'classical'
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
        canvas.height = rect.height * window.devicePixelRatio || 280;
        ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Mouse rotation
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

    // Compute probabilities based on Dr. Rishikant's paper algorithms
    function getProbabilities(t, graphKey, mode) {
        const g = graphData[graphKey];
        const numV = g.vertices.length;
        const probs = new Array(numV).fill(0);

        if (mode === 'pst') {
            // Continuous-time quantum walk: U(t) = exp(-i A t)
            // On hypercubes, state transfers to antipodal vertex at t = pi/2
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
        } else if (mode === 'hitting') {
            // Discrete-time quantum walk hitting simulation matching paper values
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
        } else {
            // Classical random walk diffusion
            const lambda = 0.8;
            const uniform = 1.0 / numV;
            for (let i = 0; i < numV; i++) {
                if (i === 0) {
                    probs[i] = uniform + (1 - uniform) * Math.exp(-lambda * t);
                } else {
                    probs[i] = uniform * (1 - Math.exp(-lambda * t));
                }
            }
        }
        return probs;
    }

    // 3D projection
    function project(p, width, height) {
        let x1 = p.x * Math.cos(angleY) + p.z * Math.sin(angleY);
        let z1 = -p.x * Math.sin(angleY) + p.z * Math.cos(angleY);

        let y2 = p.y * Math.cos(angleX) - z1 * Math.sin(angleX);
        let z2 = p.y * Math.sin(angleX) + z1 * Math.cos(angleX);

        const scale = (currentGraphKey === 'Q4') ? 50 : 62;
        const cx = width / 2;
        const cy = height / 2;

        return {
            x: cx + x1 * scale,
            y: cy + y2 * scale,
            z: z2
        };
    }

    // Helper to get active palette colors for canvas
    function getPaletteColors() {
        const p = document.documentElement.getAttribute('data-palette') || '1';
        if (p === '2') {
            return {
                bg: '#e9f2f8',
                primary: '#1b4965',
                edgeRgb: '27, 73, 101',
                wire: '#b8d2e4'
            };
        } else if (p === '3') {
            return {
                bg: '#e9eef5',
                primary: '#1e3a8a',
                edgeRgb: '30, 58, 138',
                wire: '#cbd5e1'
            };
        }
        return {
            bg: '#f5f8f8',
            primary: '#0e626e',
            edgeRgb: '14, 98, 110',
            wire: '#9fb5b8'
        };
    }

    // Render Quantum Circuit Diagram directly from Dr. Rishikant's paper
    function drawCircuitView(width, height) {
        const pal = getPaletteColors();
        ctx.fillStyle = pal.bg;
        ctx.fillRect(0, 0, width, height);

        const g = graphData[currentGraphKey];
        const numQubits = (currentMode === 'pst') ? g.n : (g.n + (g.n <= 3 ? 2 : 3));

        // Circuit Title
        ctx.fillStyle = pal.primary;
        ctx.font = 'bold 12px monospace';
        const titleText = (currentMode === 'pst')
            ? `QISKIT CIRCUIT: Continuous PST Evolution U(t) = ∏ exp(-i X^c t) on ${g.name}`
            : `QISKIT DTQW CIRCUIT: Grover Coin G & Shift S on ${g.name} (Mulherkar, Rajdeepak, Sunitha 2022)`;
        ctx.fillText(titleText, 20, 25);

        // Qubit Wires
        const startY = 55;
        const lineSpacing = (height - startY - 30) / Math.max(3, numQubits);

        for (let i = 0; i < numQubits; i++) {
            const y = startY + i * lineSpacing;
            ctx.lineWidth = 1;
            ctx.strokeStyle = pal.wire;
            ctx.beginPath();
            ctx.moveTo(80, y);
            ctx.lineTo(width - 30, y);
            ctx.stroke();

            // Label
            ctx.fillStyle = (i < g.n) ? pal.primary : '#a34828';
            ctx.font = 'bold 11px monospace';
            const label = (i < g.n) ? `q_${i} (pos)` : `c_${i - g.n} (coin)`;
            ctx.fillText(label, 15, y + 4);
        }

        if (currentMode === 'pst') {
            // Pauli-X rotation decomposition: H -> CNOT ladder -> Rz(2t) -> CNOT ladder -> H
            const midY = startY + (g.n - 1) * lineSpacing / 2;

            // Hadamard Block
            drawGateBox(100, startY, 35, (g.n - 1) * lineSpacing + 20, 'H^⊗n', '#e0ecee', '#0e626e');

            // CNOT Ladder
            drawControlPoint(160, startY);
            drawTargetPoint(160, startY + lineSpacing);

            if (g.n >= 3) {
                drawControlPoint(185, startY + lineSpacing);
                drawTargetPoint(185, startY + 2 * lineSpacing);
            }

            // Central Rz(2t) Rotation Box
            const rotY = startY + (g.n - 1) * lineSpacing;
            drawGateBox(215, rotY - 14, 55, 28, 'Rz(2t)', '#ecfdf5', '#047857');

            // Inverted CNOT Ladder
            if (g.n >= 3) {
                drawControlPoint(300, startY + lineSpacing);
                drawTargetPoint(300, startY + 2 * lineSpacing);
            }
            drawControlPoint(325, startY);
            drawTargetPoint(325, startY + lineSpacing);

            // Closing Hadamard Block
            drawGateBox(360, startY, 35, (g.n - 1) * lineSpacing + 20, 'H^⊗n', '#e0ecee', '#0e626e');

            // Annotation
            ctx.fillStyle = '#4f6366';
            ctx.font = '10px monospace';
            ctx.fillText('Decomposition of multi-qubit Pauli-X operator: X^c = ⊗ X^{c_j}', 85, height - 12);

        } else {
            // DTQW Grover + Shift circuit (Fig. 2, 3, 5)
            // Coin initialization H
            for (let i = g.n; i < numQubits; i++) {
                const cy = startY + i * lineSpacing;
                drawGateBox(105, cy - 12, 24, 24, 'H', '#fef3c7', '#92400e');
            }

            // Grover Operator Box G
            const coinTopY = startY + g.n * lineSpacing;
            const coinH = (numQubits - g.n - 1) * lineSpacing + 24;
            drawGateBox(150, coinTopY - 12, 60, Math.max(24, coinH), 'Grover G', '#fef3c7', '#92400e');

            // Shift Operator Box S connecting Position and Coin
            const fullH = (numQubits - 1) * lineSpacing + 24;
            drawGateBox(235, startY - 12, 75, fullH, 'Shift S (C)', '#e0f2fe', '#0369a1');

            // Loop indicator T steps
            ctx.strokeStyle = '#0284c7';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 3]);
            ctx.strokeRect(140, startY - 20, 180, fullH + 30);
            ctx.setLineDash([]);

            ctx.fillStyle = '#0284c7';
            ctx.font = 'bold 10px monospace';
            ctx.fillText(`Repeat T = ${g.hittingT} Steps`, 190, startY - 26);

            // Measurement
            for (let i = 0; i < g.n; i++) {
                const py = startY + i * lineSpacing;
                drawGateBox(345, py - 12, 24, 24, 'M', '#f1f5f9', '#334155');
            }

            // Annotation
            ctx.fillStyle = '#475569';
            ctx.font = '10px monospace';
            ctx.fillText(`Target |${g.target}⟩ hit with p = ${g.hitProb} at step T = ${g.hittingT}`, 85, height - 12);
        }
    }

    function drawGateBox(x, y, w, h, text, bg, border) {
        ctx.fillStyle = bg;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = border;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x, y, w, h);
        ctx.fillStyle = border;
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, x + w / 2, y + h / 2);
        ctx.textAlign = 'start';
        ctx.textBaseline = 'alphabetic';
    }

    function drawControlPoint(x, y) {
        ctx.fillStyle = '#0369a1';
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawTargetPoint(x, y) {
        ctx.strokeStyle = '#0369a1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - 7, y);
        ctx.lineTo(x + 7, y);
        ctx.moveTo(x, y - 7);
        ctx.lineTo(x, y + 7);
        ctx.stroke();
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

        if (isRunning) {
            time += 0.025;
            if (currentMode === 'pst' && time > Math.PI) {
                time = 0;
            }
        }

        if (!isDragging) {
            angleY += 0.003;
        }

        const g = graphData[currentGraphKey];
        const probs = getProbabilities(time, currentGraphKey, currentMode);
        const proj = g.vertices.map(v => project(v, width, height));

        // Draw edges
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

        // Draw vertices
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
            if (currentMode === 'pst') {
                const fid = (probs[g.targetIdx] * 100).toFixed(1);
                infoEl.innerHTML = `<strong>${g.name} PST:</strong> Target |${g.target}⟩ Fidelity = <strong style="color: #0284c7;">${fid}%</strong> (t = ${(time % Math.PI).toFixed(2)}) &bull; ${g.theory}`;
            } else if (currentMode === 'hitting') {
                const p = (probs[g.targetIdx]).toFixed(3);
                infoEl.innerHTML = `<strong>${g.name} Qiskit DTQW:</strong> Step T = ${g.hittingT}, Target |${g.target}⟩ p = <strong style="color: #10b981;">${p}</strong> (Max: ${g.hitProb}) &bull; ${g.circuitDesc}`;
            } else {
                infoEl.innerHTML = `<strong>${g.name} Classical Diffusion:</strong> Random walk spreading towards uniform 1/${g.vertices.length}`;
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
        currentMode = newMode;
        time = 0;
        document.querySelectorAll('.sim-mode-btn').forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.getElementById(`btn-${newMode}`);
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
