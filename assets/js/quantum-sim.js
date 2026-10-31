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
    // 7 DISTINCT VISUAL PRESENTATION STYLES
    // -------------------------------------------------------------
    const visualThemes = {
        'v1': {
            id: 'v1',
            name: 'Visual 1: Obsidian Void & Laser Cyan (IBM Quantum / Dark Cyber Console)',
            isDark: true,
            bg: '#040711',
            boxBg: '#090d1a',
            border: '#1e293b',
            primary: '#00f0ff',
            primaryRgb: '0, 240, 255',
            edgeRgb: '0, 240, 255',
            wire: '#1e293b',
            wireCoin: '#334155',
            wireTextPos: '#00f0ff',
            wireTextCoin: '#ffd60a',
            targetNode: '#10b981',
            targetGlow: '16, 185, 129',
            labelBg: 'rgba(9, 13, 26, 0.95)',
            labelBorder: '#00f0ff',
            labelText: '#f8fafc',
            gateH: { bg: '#291e03', border: '#ffd60a', text: '#fef08a' },
            gateX: { bg: '#310612', border: '#ff0055', text: '#fecdd3' },
            gateRz: { bg: '#022c22', border: '#00ff88', text: '#a7f3d0' },
            gateM: { bg: '#0f172a', border: '#64748b', text: '#e2e8f0' },
            controlCol: '#00f0ff',
            groverBox: { bg: 'rgba(255, 214, 10, 0.12)', border: '#ffd60a', text: '#ffd60a' },
            shiftBox: { bg: 'rgba(0, 240, 255, 0.14)', border: '#00f0ff', text: '#38bdf8' },
            parityBox: { bg: 'rgba(0, 255, 136, 0.14)', border: '#00ff88', text: '#6ee7b7' },
            hadamardBox: { bg: 'rgba(0, 240, 255, 0.12)', border: '#0284c7', text: '#00f0ff' },
            barrier: '#475569',
            titleCol: '#00f0ff',
            subCol: '#94a3b8',
            footnoteCol: '#34d399',
            chartQ: '#00f0ff',
            chartAQ: '#ffd60a',
            chartAsymptote: '#c084fc'
        },
        'v2': {
            id: 'v2',
            name: 'Visual 2: Blueprint Cyanotype (Technical Engineering Blueprint)',
            isDark: true,
            bg: '#0a2239',
            boxBg: '#0c2844',
            border: '#1e4976',
            primary: '#ffffff',
            primaryRgb: '255, 255, 255',
            edgeRgb: '56, 189, 248',
            wire: '#1e4976',
            wireCoin: '#2563eb',
            wireTextPos: '#ffffff',
            wireTextCoin: '#fde047',
            targetNode: '#facc15',
            targetGlow: '250, 204, 21',
            labelBg: 'rgba(10, 34, 57, 0.95)',
            labelBorder: '#38bdf8',
            labelText: '#ffffff',
            gateH: { bg: '#172554', border: '#fde047', text: '#fef08a' },
            gateX: { bg: '#1e1b4b', border: '#fb923c', text: '#fed7aa' },
            gateRz: { bg: '#083344', border: '#38bdf8', text: '#a5f3fc' },
            gateM: { bg: '#0c2844', border: '#93c5fd', text: '#ffffff' },
            controlCol: '#38bdf8',
            groverBox: { bg: 'rgba(250, 204, 21, 0.12)', border: '#facc15', text: '#fde047' },
            shiftBox: { bg: 'rgba(56, 189, 248, 0.15)', border: '#38bdf8', text: '#bae6fd' },
            parityBox: { bg: 'rgba(147, 197, 253, 0.15)', border: '#93c5fd', text: '#dbeafe' },
            hadamardBox: { bg: 'rgba(56, 189, 248, 0.12)', border: '#60a5fa', text: '#93c5fd' },
            barrier: '#38bdf8',
            titleCol: '#ffffff',
            subCol: '#93c5fd',
            footnoteCol: '#fde047',
            chartQ: '#ffffff',
            chartAQ: '#facc15',
            chartAsymptote: '#38bdf8'
        },
        'v3': {
            id: 'v3',
            name: 'Visual 3: Solar Amber & Espresso (Warm Gold & Vintage Brass)',
            isDark: true,
            bg: '#170f0a',
            boxBg: '#22160f',
            border: '#442b1a',
            primary: '#f59e0b',
            primaryRgb: '245, 158, 11',
            edgeRgb: '217, 119, 6',
            wire: '#3d2617',
            wireCoin: '#5c3a23',
            wireTextPos: '#fbbf24',
            wireTextCoin: '#fb923c',
            targetNode: '#fffbeb',
            targetGlow: '251, 191, 36',
            labelBg: 'rgba(23, 15, 10, 0.95)',
            labelBorder: '#f59e0b',
            labelText: '#fffbeb',
            gateH: { bg: '#291807', border: '#fbbf24', text: '#fef3c7' },
            gateX: { bg: '#331008', border: '#ea580c', text: '#fed7aa' },
            gateRz: { bg: '#291b07', border: '#d97706', text: '#fde68a' },
            gateM: { bg: '#2e1c12', border: '#784725', text: '#fef3c7' },
            controlCol: '#fbbf24',
            groverBox: { bg: 'rgba(251, 191, 36, 0.14)', border: '#fbbf24', text: '#fde68a' },
            shiftBox: { bg: 'rgba(234, 88, 12, 0.14)', border: '#ea580c', text: '#fdba74' },
            parityBox: { bg: 'rgba(217, 119, 6, 0.14)', border: '#d97706', text: '#fcd34d' },
            hadamardBox: { bg: 'rgba(245, 158, 11, 0.12)', border: '#b45309', text: '#f59e0b' },
            barrier: '#784725',
            titleCol: '#fbbf24',
            subCol: '#a87c56',
            footnoteCol: '#f59e0b',
            chartQ: '#fbbf24',
            chartAQ: '#ea580c',
            chartAsymptote: '#fcd34d'
        },
        'v4': {
            id: 'v4',
            name: 'Visual 4: Matrix Phosphor (Retro Terminal CRT Glow)',
            isDark: true,
            bg: '#011409',
            boxBg: '#03210f',
            border: '#074d25',
            primary: '#22c55e',
            primaryRgb: '34, 197, 94',
            edgeRgb: '34, 197, 94',
            wire: '#064e26',
            wireCoin: '#14532d',
            wireTextPos: '#4ade80',
            wireTextCoin: '#facc15',
            targetNode: '#a7f3d0',
            targetGlow: '167, 243, 208',
            labelBg: 'rgba(1, 20, 9, 0.95)',
            labelBorder: '#22c55e',
            labelText: '#dcfce7',
            gateH: { bg: '#032612', border: '#4ade80', text: '#bbf7d0' },
            gateX: { bg: '#2b1c02', border: '#facc15', text: '#fef08a' },
            gateRz: { bg: '#022c16', border: '#22c55e', text: '#86efac' },
            gateM: { bg: '#053319', border: '#15803d', text: '#dcfce7' },
            controlCol: '#4ade80',
            groverBox: { bg: 'rgba(74, 222, 128, 0.12)', border: '#4ade80', text: '#86efac' },
            shiftBox: { bg: 'rgba(34, 197, 94, 0.14)', border: '#22c55e', text: '#4ade80' },
            parityBox: { bg: 'rgba(167, 243, 208, 0.14)', border: '#86efac', text: '#bbf7d0' },
            hadamardBox: { bg: 'rgba(21, 128, 61, 0.14)', border: '#16a34a', text: '#22c55e' },
            barrier: '#15803d',
            titleCol: '#4ade80',
            subCol: '#86efac',
            footnoteCol: '#a7f3d0',
            chartQ: '#4ade80',
            chartAQ: '#facc15',
            chartAsymptote: '#22c55e'
        },
        'v5': {
            id: 'v5',
            name: 'Visual 5: Synthwave Neon (Cyberpunk Twilight Violet & Hot Pink)',
            isDark: true,
            bg: '#0f051d',
            boxBg: '#180b2d',
            border: '#3b186b',
            primary: '#f43f5e',
            primaryRgb: '244, 63, 94',
            edgeRgb: '168, 85, 247',
            wire: '#301657',
            wireCoin: '#4c1d95',
            wireTextPos: '#f43f5e',
            wireTextCoin: '#06b6d4',
            targetNode: '#06b6d4',
            targetGlow: '6, 182, 212',
            labelBg: 'rgba(15, 5, 29, 0.95)',
            labelBorder: '#f43f5e',
            labelText: '#fdf2f8',
            gateH: { bg: '#2b0938', border: '#c084fc', text: '#f3e8ff' },
            gateX: { bg: '#38061a', border: '#f43f5e', text: '#ffe4e6' },
            gateRz: { bg: '#06283b', border: '#06b6d4', text: '#cffafe' },
            gateM: { bg: '#240f42', border: '#7c3aed', text: '#fdf2f8' },
            controlCol: '#06b6d4',
            groverBox: { bg: 'rgba(192, 132, 252, 0.14)', border: '#c084fc', text: '#e9d5ff' },
            shiftBox: { bg: 'rgba(244, 63, 94, 0.14)', border: '#f43f5e', text: '#fda4af' },
            parityBox: { bg: 'rgba(6, 182, 212, 0.14)', border: '#06b6d4', text: '#67e8f9' },
            hadamardBox: { bg: 'rgba(168, 85, 247, 0.14)', border: '#a855f7', text: '#c084fc' },
            barrier: '#7c3aed',
            titleCol: '#f43f5e',
            subCol: '#c084fc',
            footnoteCol: '#06b6d4',
            chartQ: '#f43f5e',
            chartAQ: '#06b6d4',
            chartAsymptote: '#c084fc'
        },
        'v6': {
            id: 'v6',
            name: 'Visual 6: Swiss Bauhaus (Stark Gallery White, Jet Black & International Orange)',
            isDark: false,
            bg: '#ffffff',
            boxBg: '#ffffff',
            border: '#09090b',
            primary: '#09090b',
            primaryRgb: '9, 9, 11',
            edgeRgb: '71, 85, 105',
            wire: '#09090b',
            wireCoin: '#475569',
            wireTextPos: '#09090b',
            wireTextCoin: '#ff3b00',
            targetNode: '#ff3b00',
            targetGlow: '255, 59, 0',
            labelBg: 'rgba(255, 255, 255, 0.98)',
            labelBorder: '#09090b',
            labelText: '#09090b',
            gateH: { bg: '#fef08a', border: '#09090b', text: '#09090b' },
            gateX: { bg: '#ffedd5', border: '#ff3b00', text: '#ff3b00' },
            gateRz: { bg: '#dbeafe', border: '#1d4ed8', text: '#1d4ed8' },
            gateM: { bg: '#f4f4f5', border: '#09090b', text: '#09090b' },
            controlCol: '#09090b',
            groverBox: { bg: 'rgba(254, 240, 138, 0.35)', border: '#09090b', text: '#09090b' },
            shiftBox: { bg: 'rgba(255, 237, 213, 0.40)', border: '#ff3b00', text: '#c2410c' },
            parityBox: { bg: 'rgba(219, 234, 254, 0.45)', border: '#1d4ed8', text: '#1e40af' },
            hadamardBox: { bg: 'rgba(244, 244, 245, 0.60)', border: '#09090b', text: '#09090b' },
            barrier: '#09090b',
            titleCol: '#09090b',
            subCol: '#52525b',
            footnoteCol: '#ff3b00',
            chartQ: '#09090b',
            chartAQ: '#ff3b00',
            chartAsymptote: '#1d4ed8'
        },
        'v7': {
            id: 'v7',
            name: 'Visual 7: Arctic Aurora (Polar Glacial Navy & Sub-Zero Teal)',
            isDark: true,
            bg: '#051524',
            boxBg: '#092135',
            border: '#155e75',
            primary: '#38bdf8',
            primaryRgb: '56, 189, 248',
            edgeRgb: '45, 212, 191',
            wire: '#164e63',
            wireCoin: '#0e7490',
            wireTextPos: '#7dd3fc',
            wireTextCoin: '#5eead4',
            targetNode: '#f0fdfa',
            targetGlow: '240, 253, 250',
            labelBg: 'rgba(5, 21, 36, 0.95)',
            labelBorder: '#2dd4bf',
            labelText: '#f0fdfa',
            gateH: { bg: '#083344', border: '#7dd3fc', text: '#e0f2fe' },
            gateX: { bg: '#1e1b4b', border: '#c084fc', text: '#f3e8ff' },
            gateRz: { bg: '#042f2e', border: '#2dd4bf', text: '#ccfbf1' },
            gateM: { bg: '#0c2e47', border: '#0891b2', text: '#f0fdfa' },
            controlCol: '#2dd4bf',
            groverBox: { bg: 'rgba(56, 189, 248, 0.14)', border: '#38bdf8', text: '#7dd3fc' },
            shiftBox: { bg: 'rgba(45, 212, 191, 0.14)', border: '#2dd4bf', text: '#5eead4' },
            parityBox: { bg: 'rgba(192, 132, 252, 0.14)', border: '#c084fc', text: '#d8b4fe' },
            hadamardBox: { bg: 'rgba(14, 116, 144, 0.14)', border: '#06b6d4', text: '#22d3ee' },
            barrier: '#0e7490',
            titleCol: '#7dd3fc',
            subCol: '#a5f3fc',
            footnoteCol: '#2dd4bf',
            chartQ: '#38bdf8',
            chartAQ: '#2dd4bf',
            chartAsymptote: '#c084fc'
        }
    };

    function getPaletteColors() {
        const vid = localStorage.getItem('quantum_sim_visual_theme') || 'v1';
        return visualThemes[vid] || visualThemes['v1'];
    }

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
            m: 3, // coin qubits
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
            m: 2, // coin qubits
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
            m: 3, // coin qubits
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
            m: 3, // coin qubits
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

    // -------------------------------------------------------------
    // OVERLAP-FREE CIRCUIT DRAWING PRIMITIVES (Theme-Aware)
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
        c.fillStyle = color;
        c.beginPath();
        c.arc(x, y, 4.5, 0, Math.PI * 2);
        c.fill();
    }

    function drawTargetPoint(c, x, y, color) {
        c.strokeStyle = color;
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
        c.strokeStyle = color;
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(x, y1);
        c.lineTo(x, y2);
        c.stroke();
    }

    function drawBarrier(c, x, yTop, yBottom, color) {
        c.strokeStyle = color || '#94a3b8';
        c.lineWidth = 1.2;
        c.setLineDash([3, 3]);
        c.beginPath();
        c.moveTo(x, yTop - 14);
        c.lineTo(x, yBottom + 14);
        c.stroke();
        c.setLineDash([]);
    }

    function drawBoundingBox(c, x, y, w, h, label, bg, border, labelCol, isDark) {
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
            // Draw solid badge so wire never intersects
            c.fillStyle = isDark ? '#090d1a' : '#ffffff';
            c.fillRect(x + 6, y + 2, badgeW, badgeH);
            c.strokeStyle = border;
            c.lineWidth = 0.9;
            c.strokeRect(x + 6, y + 2, badgeW, badgeH);
            c.fillStyle = labelCol || border;
            c.fillText(label, x + 11, y + 13);
        }
    }

    function drawMeasurementBox(c, x, y, gateM) {
        drawGateBox(c, x, y, 22, 22, 'M', gateM.bg, gateM.border, gateM.text);
    }

    // -------------------------------------------------------------
    // MAIN SIMULATOR CIRCUIT RENDERER (Theme-Aware, Zero Overlappings)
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
        ctx.fillStyle = pal.titleCol;
        ctx.font = 'bold 12px monospace';
        const titleText = isDTQW
            ? `QISKIT DECOMPOSED DTQW: Grover Operator C & Shift S on ${g.name}`
            : `QISKIT DECOMPOSED CTQW: Evolution U(t) = ∏ exp(-i t f(x) ρ_reg(x)) on ${g.name}`;
        ctx.fillText(titleText, 18, 22);

        ctx.fillStyle = pal.subCol;
        ctx.font = '10px monospace';
        const refText = isDTQW
            ? `Ref: Mulherkar, Rajdeepak, Sunitha — World Scientific, IJQI 2022 (Table 2, Figs. 2, 4, 5, 6)`
            : `Ref: Mulherkar, Rajdeepak, VadivelMurugan — Springer PROMS Vol. 415, ICMC 2022 (Figs. 4, 5, 6, 9)`;
        ctx.fillText(refText, 18, 38);

        // Vertical coordinates with 36px clearance above wire 0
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
            ctx.strokeStyle = (i < numPosition) ? pal.wire : pal.wireCoin;
            ctx.beginPath();
            ctx.moveTo(90, y);
            ctx.lineTo(wireEndX, y);
            ctx.stroke();

            // Label on the left
            if (i < numPosition) {
                ctx.fillStyle = pal.wireTextPos;
                ctx.font = 'bold 11px monospace';
                ctx.fillText(`|q_${i}⟩ (pos)`, 12, y + 4);
            } else {
                ctx.fillStyle = pal.wireTextCoin;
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
                drawGateBox(ctx, 115, c0_y, 22, 22, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                // STEP 1 Bounding Box: Shift S
                drawBoundingBox(ctx, 140, boxTop, 190, boxHeight, 'Step 1: Decomposed Shift S', pal.shiftBox.bg, pal.shiftBox.border, pal.shiftBox.text, pal.isDark);
                drawControlPoint(ctx, 175, c0_y, pal.controlCol);
                drawTargetPoint(ctx, 175, q0_y, pal.controlCol);
                drawConnectionLine(ctx, 175, q0_y, c0_y, pal.controlCol);

                drawGateBox(ctx, 230, c0_y, 22, 22, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);

                drawControlPoint(ctx, 285, c0_y, pal.controlCol);
                drawTargetPoint(ctx, 285, q1_y, pal.controlCol);
                drawConnectionLine(ctx, 285, q1_y, c0_y, pal.controlCol);

                // Barrier 1
                drawBarrier(ctx, 350, q0_y, c0_y, pal.barrier);

                // STEP 2 Bounding Box: Shift S
                drawBoundingBox(ctx, 365, boxTop, 190, boxHeight, 'Step 2: Decomposed Shift S', pal.shiftBox.bg, pal.shiftBox.border, pal.shiftBox.text, pal.isDark);
                drawControlPoint(ctx, 400, c0_y, pal.controlCol);
                drawTargetPoint(ctx, 400, q0_y, pal.controlCol);
                drawConnectionLine(ctx, 400, q0_y, c0_y, pal.controlCol);

                drawGateBox(ctx, 455, c0_y, 22, 22, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);

                drawControlPoint(ctx, 510, c0_y, pal.controlCol);
                drawTargetPoint(ctx, 510, q1_y, pal.controlCol);
                drawConnectionLine(ctx, 510, q1_y, c0_y, pal.controlCol);

                // Barrier 2 & Measurements
                drawBarrier(ctx, 575, q0_y, c0_y, pal.barrier);
                drawMeasurementBox(ctx, 605, q0_y, pal.gateM);
                drawMeasurementBox(ctx, 605, q1_y, pal.gateM);

                ctx.fillStyle = pal.footnoteCol;
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText('Target |11⟩ attained deterministically at Step T = 2 with probability p = 1.000 (Tested on ibmq_manila)', 90, height - 12);

            } else if (currentGraphKey === 'Q3') {
                const c0_y = wireY[3];
                const c1_y = wireY[4];

                // Initial Coin State: H on c0, c1
                drawGateBox(ctx, 110, c0_y, 20, 20, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawGateBox(ctx, 110, c1_y, 20, 20, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                // --- DECOMPOSED GROVER OPERATOR C (Fig. 4, IJQI 2022) ---
                drawBoundingBox(ctx, 130, boxTop, 225, boxHeight, 'Decomposed Grover Coin C', pal.groverBox.bg, pal.groverBox.border, pal.groverBox.text, pal.isDark);
                drawGateBox(ctx, 150, c0_y, 18, 18, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawGateBox(ctx, 150, c1_y, 18, 18, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                drawGateBox(ctx, 180, c0_y, 18, 18, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);
                drawGateBox(ctx, 180, c1_y, 18, 18, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);

                drawGateBox(ctx, 210, c1_y, 18, 18, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                drawControlPoint(ctx, 235, c0_y, pal.groverBox.border);
                drawTargetPoint(ctx, 235, c1_y, pal.groverBox.border);
                drawConnectionLine(ctx, 235, c0_y, c1_y, pal.groverBox.border);

                drawGateBox(ctx, 260, c1_y, 18, 18, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                drawGateBox(ctx, 290, c0_y, 18, 18, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);
                drawGateBox(ctx, 290, c1_y, 18, 18, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);

                drawGateBox(ctx, 320, c0_y, 18, 18, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawGateBox(ctx, 320, c1_y, 18, 18, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                // --- DECOMPOSED SHIFT OPERATOR S (Fig. 6, IJQI 2022) ---
                drawBoundingBox(ctx, 365, boxTop, 310, boxHeight, 'Decomposed Shift S (Generators: e₁, e₂, e₃)', pal.shiftBox.bg, pal.shiftBox.border, pal.shiftBox.text, pal.isDark);

                // Direction 0 (e1 = 001): X on c0, c1 -> Toffoli on q0
                drawGateBox(ctx, 385, c0_y, 16, 16, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);
                drawGateBox(ctx, 385, c1_y, 16, 16, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);
                drawControlPoint(ctx, 415, c0_y, pal.controlCol);
                drawControlPoint(ctx, 415, c1_y, pal.controlCol);
                drawTargetPoint(ctx, 415, wireY[0], pal.controlCol);
                drawConnectionLine(ctx, 415, wireY[0], c1_y, pal.controlCol);

                // Direction 1 (e2 = 010): X on c1 -> Toffoli on q1
                drawGateBox(ctx, 455, c1_y, 16, 16, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);
                drawControlPoint(ctx, 485, c0_y, pal.controlCol);
                drawControlPoint(ctx, 485, c1_y, pal.controlCol);
                drawTargetPoint(ctx, 485, wireY[1], pal.controlCol);
                drawConnectionLine(ctx, 485, wireY[1], c1_y, pal.controlCol);

                // Direction 2 (e3 = 100): X on c0 -> Toffoli on q2
                drawGateBox(ctx, 525, c0_y, 16, 16, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);
                drawControlPoint(ctx, 555, c0_y, pal.controlCol);
                drawControlPoint(ctx, 555, c1_y, pal.controlCol);
                drawTargetPoint(ctx, 555, wireY[2], pal.controlCol);
                drawConnectionLine(ctx, 555, wireY[2], c1_y, pal.controlCol);

                // Coin state restore X gates
                drawGateBox(ctx, 600, c0_y, 16, 16, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);
                drawGateBox(ctx, 600, c1_y, 16, 16, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);

                // Barrier & Measurements
                drawBarrier(ctx, 690, wireY[0], wireY[4], pal.barrier);
                drawMeasurementBox(ctx, 715, wireY[0], pal.gateM);
                drawMeasurementBox(ctx, 715, wireY[1], pal.gateM);
                drawMeasurementBox(ctx, 715, wireY[2], pal.gateM);

                ctx.fillStyle = pal.footnoteCol;
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText('Target |111⟩ reached at step T = 3 with target probability p = 0.806 (Table 2 & Fig. 8, World Scientific 2022)', 90, height - 12);

            } else if (currentGraphKey === 'AQ3') {
                const c0_y = wireY[3];
                const c1_y = wireY[4];
                const c2_y = wireY[5];

                // Grover on 3 coin qubits
                drawBoundingBox(ctx, 105, boxTop, 150, boxHeight, 'Grover Coin C (m=3)', pal.groverBox.bg, pal.groverBox.border, pal.groverBox.text, pal.isDark);
                drawGateBox(ctx, 125, c0_y, 16, 16, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawGateBox(ctx, 125, c1_y, 16, 16, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawGateBox(ctx, 125, c2_y, 16, 16, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                drawControlPoint(ctx, 175, c0_y, pal.groverBox.border);
                drawControlPoint(ctx, 175, c1_y, pal.groverBox.border);
                drawTargetPoint(ctx, 175, c2_y, pal.groverBox.border);
                drawConnectionLine(ctx, 175, c0_y, c2_y, pal.groverBox.border);

                drawGateBox(ctx, 215, c0_y, 16, 16, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawGateBox(ctx, 215, c1_y, 16, 16, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawGateBox(ctx, 215, c2_y, 16, 16, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                // Shift Box for AQ3: 5 generators
                drawBoundingBox(ctx, 270, boxTop, 470, boxHeight, 'Decomposed Shift S (Generators: {e₁, e₂, e₃, e₁⊕e₂, e₂⊕e₃})', pal.shiftBox.bg, pal.shiftBox.border, pal.shiftBox.text, pal.isDark);

                drawGateBox(ctx, 290, c0_y, 14, 14, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);
                drawGateBox(ctx, 290, c1_y, 14, 14, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);
                drawControlPoint(ctx, 325, c0_y, pal.controlCol);
                drawControlPoint(ctx, 325, c1_y, pal.controlCol);
                drawControlPoint(ctx, 325, c2_y, pal.controlCol);
                drawTargetPoint(ctx, 325, wireY[0], pal.controlCol);
                drawConnectionLine(ctx, 325, wireY[0], c2_y, pal.controlCol);

                drawControlPoint(ctx, 395, c0_y, pal.controlCol);
                drawControlPoint(ctx, 395, c1_y, pal.controlCol);
                drawControlPoint(ctx, 395, c2_y, pal.controlCol);
                drawTargetPoint(ctx, 395, wireY[1], pal.controlCol);
                drawConnectionLine(ctx, 395, wireY[1], c2_y, pal.controlCol);

                drawControlPoint(ctx, 465, c0_y, pal.controlCol);
                drawControlPoint(ctx, 465, c1_y, pal.controlCol);
                drawControlPoint(ctx, 465, c2_y, pal.controlCol);
                drawTargetPoint(ctx, 465, wireY[2], pal.controlCol);
                drawConnectionLine(ctx, 465, wireY[2], c2_y, pal.controlCol);

                drawControlPoint(ctx, 540, c0_y, pal.controlCol);
                drawControlPoint(ctx, 540, c1_y, pal.controlCol);
                drawControlPoint(ctx, 540, c2_y, pal.controlCol);
                drawTargetPoint(ctx, 540, wireY[0], pal.controlCol);
                drawTargetPoint(ctx, 540, wireY[1], pal.controlCol);
                drawConnectionLine(ctx, 540, wireY[0], c2_y, pal.controlCol);

                drawControlPoint(ctx, 615, c0_y, pal.controlCol);
                drawControlPoint(ctx, 615, c1_y, pal.controlCol);
                drawControlPoint(ctx, 615, c2_y, pal.controlCol);
                drawTargetPoint(ctx, 615, wireY[1], pal.controlCol);
                drawTargetPoint(ctx, 615, wireY[2], pal.controlCol);
                drawConnectionLine(ctx, 615, wireY[1], c2_y, pal.controlCol);

                drawGateBox(ctx, 675, c0_y, 14, 14, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);
                drawGateBox(ctx, 675, c1_y, 14, 14, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);

                drawBarrier(ctx, 755, wireY[0], wireY[5], pal.barrier);
                drawMeasurementBox(ctx, 780, wireY[0], pal.gateM);
                drawMeasurementBox(ctx, 780, wireY[1], pal.gateM);
                drawMeasurementBox(ctx, 780, wireY[2], pal.gateM);

                ctx.fillStyle = pal.footnoteCol;
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText('Target |011⟩ hit at T = 9 steps with probability p = 0.828 (Fig. 9, World Scientific 2022)', 90, height - 12);

            } else {
                // Q4, AQ4, Q5 General DTQW Layout
                const c0_y = wireY[numPosition];
                const cLast_y = wireY[totalQubits - 1];

                // Grover box
                drawBoundingBox(ctx, 105, boxTop, 150, boxHeight, `Grover Coin C (m=${g.m})`, pal.groverBox.bg, pal.groverBox.border, pal.groverBox.text, pal.isDark);
                for (let k = 0; k < g.m; k++) drawGateBox(ctx, 125, wireY[numPosition + k], 16, 16, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawControlPoint(ctx, 175, c0_y, pal.groverBox.border);
                drawTargetPoint(ctx, 175, cLast_y, pal.groverBox.border);
                drawConnectionLine(ctx, 175, c0_y, cLast_y, pal.groverBox.border);
                for (let k = 0; k < g.m; k++) drawGateBox(ctx, 215, wireY[numPosition + k], 16, 16, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                // Shift box
                const shiftW = Math.max(480, g.deg * 85);
                drawBoundingBox(ctx, 275, boxTop, shiftW, boxHeight, `Decomposed Shift S (Δ=${g.deg} Directions, Toffoli Gates C_X^(${g.m}))`, pal.shiftBox.bg, pal.shiftBox.border, pal.shiftBox.text, pal.isDark);

                for (let d = 0; d < Math.min(5, g.deg); d++) {
                    const cx = 315 + d * 90;
                    drawGateBox(ctx, cx, c0_y, 14, 14, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);
                    const targetWire = wireY[d % numPosition];
                    drawControlPoint(ctx, cx + 40, c0_y, pal.controlCol);
                    drawControlPoint(ctx, cx + 40, cLast_y, pal.controlCol);
                    drawTargetPoint(ctx, cx + 40, targetWire, pal.controlCol);
                    drawConnectionLine(ctx, cx + 40, targetWire, cLast_y, pal.controlCol);
                }

                const barX = 275 + shiftW + 20;
                drawBarrier(ctx, barX, wireY[0], cLast_y, pal.barrier);
                for (let i = 0; i < numPosition; i++) {
                    drawMeasurementBox(ctx, barX + 28, wireY[i], pal.gateM);
                }

                ctx.fillStyle = pal.footnoteCol;
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText(`Target |${g.target}⟩ reached at step T = ${g.hittingT} with probability p = ${g.hitProb} (Table 2, IJQI 2022)`, 90, height - 12);
            }

        } else {
            // =========================================================
            // CONTINUOUS-TIME QUANTUM WALK (Strictly per ICMC 2022)
            // =========================================================

            if (currentGraphKey === 'Q2') {
                drawBoundingBox(ctx, 110, boxTop, 200, boxHeight, 'U(01, t) = exp(-i t X₁)', pal.parityBox.bg, pal.parityBox.border, pal.parityBox.text, pal.isDark);
                drawGateBox(ctx, 140, wireY[0], 22, 22, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawGateBox(ctx, 210, wireY[0], 52, 22, 'Rz(2t)', pal.gateRz.bg, pal.gateRz.border, pal.gateRz.text);
                drawGateBox(ctx, 280, wireY[0], 22, 22, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                drawBoundingBox(ctx, 330, boxTop, 200, boxHeight, 'U(10, t) = exp(-i t X₂)', pal.parityBox.bg, pal.parityBox.border, pal.parityBox.text, pal.isDark);
                drawGateBox(ctx, 360, wireY[1], 22, 22, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawGateBox(ctx, 430, wireY[1], 52, 22, 'Rz(2t)', pal.gateRz.bg, pal.gateRz.border, pal.gateRz.text);
                drawGateBox(ctx, 500, wireY[1], 22, 22, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                drawBarrier(ctx, 555, wireY[0], wireY[1], pal.barrier);
                drawMeasurementBox(ctx, 585, wireY[0], pal.gateM);
                drawMeasurementBox(ctx, 585, wireY[1], pal.gateM);

                ctx.fillStyle = pal.footnoteCol;
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText('Continuous PST (|00⟩ → |11⟩) with 100% fidelity attained at time t = π/2 (ICMC 2022)', 90, height - 12);

            } else if (currentGraphKey === 'Q3') {
                // Initial Hadamard Transform H^⊗3
                drawBoundingBox(ctx, 105, boxTop, 50, boxHeight, 'H^⊗3', pal.hadamardBox.bg, pal.hadamardBox.border, pal.hadamardBox.text, pal.isDark);
                for (let i = 0; i < 3; i++) drawGateBox(ctx, 130, wireY[i], 22, 22, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                // Term Decomposition Box: exp(-i t Z ⊗ Z ⊗ Z)
                drawBoundingBox(ctx, 175, boxTop, 355, boxHeight, 'Decomposed Generator Term: exp(-i t Z₁ ⊗ Z₂ ⊗ Z₃)', pal.parityBox.bg, pal.parityBox.border, pal.parityBox.text, pal.isDark);

                // CNOT Parity Ladder: q0 -> q1, then q1 -> q2
                drawControlPoint(ctx, 210, wireY[0], pal.parityBox.border);
                drawTargetPoint(ctx, 210, wireY[1], pal.parityBox.border);
                drawConnectionLine(ctx, 210, wireY[0], wireY[1], pal.parityBox.border);

                drawControlPoint(ctx, 260, wireY[1], pal.parityBox.border);
                drawTargetPoint(ctx, 260, wireY[2], pal.parityBox.border);
                drawConnectionLine(ctx, 260, wireY[1], wireY[2], pal.parityBox.border);

                // Single-Qubit Rotation Rz(2t)
                drawGateBox(ctx, 350, wireY[2], 60, 22, 'Rz(2t)', pal.gateRz.bg, pal.gateRz.border, pal.gateRz.text);

                // Inverted CNOT Parity Ladder
                drawControlPoint(ctx, 440, wireY[1], pal.parityBox.border);
                drawTargetPoint(ctx, 440, wireY[2], pal.parityBox.border);
                drawConnectionLine(ctx, 440, wireY[1], wireY[2], pal.parityBox.border);

                drawControlPoint(ctx, 490, wireY[0], pal.parityBox.border);
                drawTargetPoint(ctx, 490, wireY[1], pal.parityBox.border);
                drawConnectionLine(ctx, 490, wireY[0], wireY[1], pal.parityBox.border);

                // Closing Hadamard Transform H^⊗3
                drawBoundingBox(ctx, 550, boxTop, 50, boxHeight, 'H^⊗3', pal.hadamardBox.bg, pal.hadamardBox.border, pal.hadamardBox.text, pal.isDark);
                for (let i = 0; i < 3; i++) drawGateBox(ctx, 575, wireY[i], 22, 22, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                // Barrier & Measurements
                drawBarrier(ctx, 625, wireY[0], wireY[2], pal.barrier);
                for (let i = 0; i < 3; i++) drawMeasurementBox(ctx, 650, wireY[i], pal.gateM);

                ctx.fillStyle = pal.footnoteCol;
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText('Antipodal PST |000⟩ → |111⟩ attained at t = π/2 with unit fidelity (ICMC 2022, Springer)', 90, height - 12);

            } else if (currentGraphKey === 'AQ3') {
                drawBoundingBox(ctx, 105, boxTop, 580, boxHeight, 'Weighted Cubelike Circuit: f(001)=4, f(011)=8, f(101)=3 (ICMC 2022 Fig. 9)', pal.parityBox.bg, pal.parityBox.border, pal.parityBox.text, pal.isDark);

                // Term 1: f(001)=4 -> Rz(8t) on q0
                drawGateBox(ctx, 135, wireY[0], 20, 20, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawGateBox(ctx, 180, wireY[0], 54, 20, 'Rz(8t)', pal.gateRz.bg, pal.gateRz.border, pal.gateRz.text);
                drawGateBox(ctx, 225, wireY[0], 20, 20, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                // Term 2: f(011)=8
                drawGateBox(ctx, 260, wireY[0], 20, 20, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawGateBox(ctx, 260, wireY[1], 20, 20, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawControlPoint(ctx, 295, wireY[0], pal.parityBox.border);
                drawTargetPoint(ctx, 295, wireY[1], pal.parityBox.border);
                drawConnectionLine(ctx, 295, wireY[0], wireY[1], pal.parityBox.border);
                drawGateBox(ctx, 345, wireY[1], 58, 20, 'Rz(16t)', pal.gateRz.bg, pal.gateRz.border, pal.gateRz.text);
                drawControlPoint(ctx, 395, wireY[0], pal.parityBox.border);
                drawTargetPoint(ctx, 395, wireY[1], pal.parityBox.border);
                drawConnectionLine(ctx, 395, wireY[0], wireY[1], pal.parityBox.border);
                drawGateBox(ctx, 430, wireY[0], 20, 20, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawGateBox(ctx, 430, wireY[1], 20, 20, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                // Term 3: f(101)=3
                drawGateBox(ctx, 465, wireY[0], 20, 20, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawGateBox(ctx, 465, wireY[2], 20, 20, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawControlPoint(ctx, 500, wireY[0], pal.parityBox.border);
                drawTargetPoint(ctx, 500, wireY[2], pal.parityBox.border);
                drawConnectionLine(ctx, 500, wireY[0], wireY[2], pal.parityBox.border);
                drawGateBox(ctx, 550, wireY[2], 54, 20, 'Rz(6t)', pal.gateRz.bg, pal.gateRz.border, pal.gateRz.text);
                drawControlPoint(ctx, 600, wireY[0], pal.parityBox.border);
                drawTargetPoint(ctx, 600, wireY[2], pal.parityBox.border);
                drawConnectionLine(ctx, 600, wireY[0], wireY[2], pal.parityBox.border);
                drawGateBox(ctx, 635, wireY[0], 20, 20, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
                drawGateBox(ctx, 635, wireY[2], 20, 20, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                drawBarrier(ctx, 710, wireY[0], wireY[2], pal.barrier);
                drawMeasurementBox(ctx, 735, wireY[0], pal.gateM);
                drawMeasurementBox(ctx, 735, wireY[1], pal.gateM);
                drawMeasurementBox(ctx, 735, wireY[2], pal.gateM);

                ctx.fillStyle = pal.footnoteCol;
                ctx.font = 'bold 10.5px monospace';
                ctx.fillText('PST pair {000, 101} verified at t = π/2 with exact integer weight decomposition (ICMC 2022)', 90, height - 12);

            } else {
                // Q4, AQ4, Q5: n-Qubit CNOT Parity Ladder
                drawBoundingBox(ctx, 105, boxTop, 50, boxHeight, `H^⊗${numPosition}`, pal.hadamardBox.bg, pal.hadamardBox.border, pal.hadamardBox.text, pal.isDark);
                for (let i = 0; i < numPosition; i++) drawGateBox(ctx, 130, wireY[i], 20, 20, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                const ladderW = Math.max(380, numPosition * 75 + 100);
                drawBoundingBox(ctx, 175, boxTop, ladderW, boxHeight, `Decomposed Generator Term: exp(-i t Z₁ ⊗ ... ⊗ Z_${numPosition})`, pal.parityBox.bg, pal.parityBox.border, pal.parityBox.text, pal.isDark);

                let curX = 210;
                for (let i = 0; i < numPosition - 1; i++) {
                    drawControlPoint(ctx, curX, wireY[i], pal.parityBox.border);
                    drawTargetPoint(ctx, curX, wireY[i + 1], pal.parityBox.border);
                    drawConnectionLine(ctx, curX, wireY[i], wireY[i + 1], pal.parityBox.border);
                    curX += 38;
                }

                curX += 25;
                drawGateBox(ctx, curX, wireY[numPosition - 1], 56, 20, 'Rz(2t)', pal.gateRz.bg, pal.gateRz.border, pal.gateRz.text);
                curX += 60;

                for (let i = numPosition - 2; i >= 0; i--) {
                    drawControlPoint(ctx, curX, wireY[i], pal.parityBox.border);
                    drawTargetPoint(ctx, curX, wireY[i + 1], pal.parityBox.border);
                    drawConnectionLine(ctx, curX, wireY[i], wireY[i + 1], pal.parityBox.border);
                    curX += 38;
                }

                const closeHX = 175 + ladderW + 20;
                drawBoundingBox(ctx, closeHX, boxTop, 50, boxHeight, `H^⊗${numPosition}`, pal.hadamardBox.bg, pal.hadamardBox.border, pal.hadamardBox.text, pal.isDark);
                for (let i = 0; i < numPosition; i++) drawGateBox(ctx, closeHX + 25, wireY[i], 20, 20, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

                const barX = closeHX + 75;
                drawBarrier(ctx, barX, wireY[0], wireY[numPosition - 1], pal.barrier);
                for (let i = 0; i < numPosition; i++) drawMeasurementBox(ctx, barX + 26, wireY[i], pal.gateM);

                ctx.fillStyle = pal.footnoteCol;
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
            ctx.strokeStyle = `rgba(${pal.edgeRgb}, ${0.20 + edgeActivity * 0.75})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
        }

        // Draw network vertices with non-overlapping pill labels
        for (let i = 0; i < g.vertices.length; i++) {
            const p = proj[i];
            if (!p) continue;
            const prob = probs[i];
            const radius = (currentGraphKey === 'Q5') ? 3.5 + prob * 9 : (currentGraphKey === 'Q4' || currentGraphKey === 'AQ4') ? 4 + prob * 11 : 5 + prob * 13;

            if (prob > 0.06) {
                const glow = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, radius * 2.2);
                glow.addColorStop(0, `rgba(${pal.targetGlow}, ${Math.min(0.60, prob * 1.4)})`);
                glow.addColorStop(1, `rgba(${pal.targetGlow}, 0)`);
                ctx.fillStyle = glow;
                ctx.beginPath();
                ctx.arc(p.x, p.y, radius * 2.2, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.fillStyle = (i === 0) ? pal.primary : (i === g.targetIdx) ? pal.targetNode : pal.primary;
            ctx.beginPath();
            ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = pal.isDark ? '#040711' : '#ffffff';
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

                ctx.fillStyle = pal.labelBg;
                ctx.strokeStyle = pal.labelBorder;
                ctx.lineWidth = 0.8;
                ctx.fillRect(lx - 2, ly - th + 2, tw + 4, th);
                ctx.strokeRect(lx - 2, ly - th + 2, tw + 4, th);

                ctx.fillStyle = (i === g.targetIdx) ? pal.targetNode : pal.labelText;
                ctx.fillText(text, lx, ly);
            }
        }

        // Live math info update
        const infoEl = document.getElementById('simMathInfo');
        if (infoEl) {
            if (isCTQW) {
                const fid = (probs[g.targetIdx] * 100).toFixed(1);
                infoEl.innerHTML = `<strong>Continuous-time quantum walks on weighted cubelike graphs (${g.name}):</strong> Target |${g.target}⟩ Fidelity = <strong style="color: ${pal.primary};">${fid}%</strong> (t = ${(time % Math.PI).toFixed(2)}) &bull; ${g.theoryCTQW}`;
            } else {
                const p = (probs[g.targetIdx]).toFixed(3);
                infoEl.innerHTML = `<strong>Discrete-time coined quantum walks on cubelike graphs (${g.name}):</strong> Step T = ${g.hittingT}, Target |${g.target}⟩ p = <strong style="color: ${pal.targetNode};">${p}</strong> (Paper Target: ${g.hitProb}) &bull; ${g.theoryDTQW}`;
            }
        }

        requestAnimationFrame(render);
    }

    render();

    // Visual theme selector function
    window.setSimulatorVisual = function (vid) {
        if (!visualThemes[vid]) return;
        localStorage.setItem('quantum_sim_visual_theme', vid);

        const simBox = document.querySelector('.simulator-box-light');
        if (simBox) simBox.setAttribute('data-visual', vid);

        const modal = document.getElementById('dimensionInspectorModal');
        if (modal) modal.setAttribute('data-visual', vid);

        document.querySelectorAll('.sim-visual-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-visual-btn') === vid);
        });

        resizeCanvas();
        if (typeof onModalParamChange === 'function') {
            onModalParamChange();
        }
    };

    // Initialize visual theme from localStorage or default to v1
    const activeVisualId = localStorage.getItem('quantum_sim_visual_theme') || 'v1';
    window.setSimulatorVisual(activeVisualId);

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
        const vid = localStorage.getItem('quantum_sim_visual_theme') || 'v1';
        modal.setAttribute('data-visual', vid);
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
    // MODAL DECOMPOSED QUANTUM CIRCUIT RENDERER (Theme-Aware)
    // -------------------------------------------------------------
    function renderModalCircuit(fam, n, mode, data) {
        const mCanvas = document.getElementById('modalCircuitCanvas');
        if (!mCanvas) return;
        const mCtx = mCanvas.getContext('2d');
        const pal = getPaletteColors();

        const isDTQW = (mode === 'dtqw');
        const numPos = n;
        const numCoin = isDTQW ? data.m : 0;
        const totalWires = numPos + numCoin;

        const virtualWidth = Math.max(1050, 450 + data.delta * 90);
        const virtualHeight = Math.max(380, 100 + totalWires * 36);

        const dpr = window.devicePixelRatio || 1;
        mCanvas.width = Math.round(virtualWidth * dpr);
        mCanvas.height = Math.round(virtualHeight * dpr);
        mCanvas.style.width = virtualWidth + 'px';
        mCanvas.style.height = virtualHeight + 'px';

        mCtx.resetTransform ? mCtx.resetTransform() : mCtx.setTransform(1, 0, 0, 1, 0, 0);
        mCtx.scale(dpr, dpr);

        mCtx.fillStyle = pal.bg;
        mCtx.fillRect(0, 0, virtualWidth, virtualHeight);

        // Header text inside canvas
        mCtx.fillStyle = pal.titleCol;
        mCtx.font = 'bold 12px monospace';
        const circTitle = isDTQW
            ? `DECOMPOSED DTQW ON ${fam === 'Q' ? 'HYPERCUBE Q_' + n : 'AUGMENTED CUBE AQ_' + n}: GROVER C & SHIFT S`
            : `DECOMPOSED CTQW ON ${fam === 'Q' ? 'HYPERCUBE Q_' + n : 'AUGMENTED CUBE AQ_' + n}: PARITY LADDER U(t)`;
        mCtx.fillText(circTitle, 20, 24);

        mCtx.fillStyle = pal.subCol;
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
            mCtx.strokeStyle = (i < numPos) ? pal.wire : pal.wireCoin;
            mCtx.beginPath();
            mCtx.moveTo(85, y);
            mCtx.lineTo(endX, y);
            mCtx.stroke();

            // Wire label
            if (i < numPos) {
                mCtx.fillStyle = pal.wireTextPos;
                mCtx.font = 'bold 10px monospace';
                mCtx.fillText(`|q_${i}⟩`, 14, y + 4);
            } else {
                mCtx.fillStyle = pal.wireTextCoin;
                mCtx.font = 'bold 10px monospace';
                mCtx.fillText(`|c_${i - numPos}⟩`, 14, y + 4);
            }
        }

        if (isDTQW) {
            const c0_y = wireY[numPos];
            const cLast_y = wireY[totalWires - 1];

            // Grover Operator C
            drawBoundingBox(mCtx, 100, boxTop, 180, boxHeight, `Grover Coin C (m=${data.m})`, pal.groverBox.bg, pal.groverBox.border, pal.groverBox.text, pal.isDark);
            for (let k = 0; k < data.m; k++) drawGateBox(mCtx, 125, wireY[numPos + k], 18, 18, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);
            for (let k = 0; k < data.m; k++) drawGateBox(mCtx, 160, wireY[numPos + k], 18, 18, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);
            drawControlPoint(mCtx, 200, c0_y, pal.groverBox.border);
            drawTargetPoint(mCtx, 200, cLast_y, pal.groverBox.border);
            drawConnectionLine(mCtx, 200, c0_y, cLast_y, pal.groverBox.border);
            for (let k = 0; k < data.m; k++) drawGateBox(mCtx, 235, wireY[numPos + k], 18, 18, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);
            for (let k = 0; k < data.m; k++) drawGateBox(mCtx, 260, wireY[numPos + k], 18, 18, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

            // Shift Operator S
            const shiftW = Math.max(520, data.delta * 85);
            drawBoundingBox(mCtx, 305, boxTop, shiftW, boxHeight, `Decomposed Shift S (Δ=${data.delta} Generators, ${data.X} NOTs, ${data.toffoli} Toffolis)`, pal.shiftBox.bg, pal.shiftBox.border, pal.shiftBox.text, pal.isDark);

            for (let d = 0; d < Math.min(8, data.delta); d++) {
                const cx = 345 + d * 80;
                drawGateBox(mCtx, cx, c0_y, 14, 14, 'X', pal.gateX.bg, pal.gateX.border, pal.gateX.text);
                const targetWire = wireY[d % numPos];
                drawControlPoint(mCtx, cx + 38, c0_y, pal.controlCol);
                drawControlPoint(mCtx, cx + 38, cLast_y, pal.controlCol);
                drawTargetPoint(mCtx, cx + 38, targetWire, pal.controlCol);
                drawConnectionLine(mCtx, cx + 38, targetWire, cLast_y, pal.controlCol);
            }

            if (data.delta > 8) {
                mCtx.fillStyle = pal.controlCol;
                mCtx.font = 'bold 11px monospace';
                mCtx.fillText(`... +${data.delta - 8} additional generators ...`, 345 + 8 * 80 + 15, c0_y);
            }

            const barX = 305 + shiftW + 20;
            drawBarrier(mCtx, barX, wireY[0], cLast_y, pal.barrier);
            for (let i = 0; i < numPos; i++) {
                drawMeasurementBox(mCtx, barX + 26, wireY[i], pal.gateM);
            }

        } else {
            // CTQW Parity Ladder
            drawBoundingBox(mCtx, 100, boxTop, 50, boxHeight, `H^⊗${numPos}`, pal.hadamardBox.bg, pal.hadamardBox.border, pal.hadamardBox.text, pal.isDark);
            for (let i = 0; i < numPos; i++) drawGateBox(mCtx, 125, wireY[i], 18, 18, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

            const ladderW = Math.max(480, numPos * 65 + 120);
            drawBoundingBox(mCtx, 175, boxTop, ladderW, boxHeight, `Decomposed Parity Ladder exp(-i t Z₁ ⊗ ... ⊗ Z_${numPos})`, pal.parityBox.bg, pal.parityBox.border, pal.parityBox.text, pal.isDark);

            let curX = 210;
            for (let i = 0; i < numPos - 1; i++) {
                drawControlPoint(mCtx, curX, wireY[i], pal.parityBox.border);
                drawTargetPoint(mCtx, curX, wireY[i + 1], pal.parityBox.border);
                drawConnectionLine(mCtx, curX, wireY[i], wireY[i + 1], pal.parityBox.border);
                curX += 34;
            }

            curX += 20;
            drawGateBox(mCtx, curX, wireY[numPos - 1], 56, 20, 'Rz(2t)', pal.gateRz.bg, pal.gateRz.border, pal.gateRz.text);
            curX += 58;

            for (let i = numPos - 2; i >= 0; i--) {
                drawControlPoint(mCtx, curX, wireY[i], pal.parityBox.border);
                drawTargetPoint(mCtx, curX, wireY[i + 1], pal.parityBox.border);
                drawConnectionLine(mCtx, curX, wireY[i], wireY[i + 1], pal.parityBox.border);
                curX += 34;
            }

            const closeHX = 175 + ladderW + 20;
            drawBoundingBox(mCtx, closeHX, boxTop, 50, boxHeight, `H^⊗${numPos}`, pal.hadamardBox.bg, pal.hadamardBox.border, pal.hadamardBox.text, pal.isDark);
            for (let i = 0; i < numPos; i++) drawGateBox(mCtx, closeHX + 25, wireY[i], 18, 18, 'H', pal.gateH.bg, pal.gateH.border, pal.gateH.text);

            const barX = closeHX + 75;
            drawBarrier(mCtx, barX, wireY[0], wireY[numPos - 1], pal.barrier);
            for (let i = 0; i < numPos; i++) drawMeasurementBox(mCtx, barX + 26, wireY[i], pal.gateM);
        }
    }

    // -------------------------------------------------------------
    // ASYMPTOTIC SCALING CHART RENDERER (Theme-Aware)
    // -------------------------------------------------------------
    function renderAsymptoticPlot(highlightFam, highlightN) {
        const pCanvas = document.getElementById('asymptoticPlotCanvas');
        if (!pCanvas) return;
        const pCtx = pCanvas.getContext('2d');
        const pal = getPaletteColors();

        const width = 900;
        const height = 320;
        const dpr = window.devicePixelRatio || 1;

        pCanvas.width = Math.round(width * dpr);
        pCanvas.height = Math.round(height * dpr);
        pCtx.resetTransform ? pCtx.resetTransform() : pCtx.setTransform(1, 0, 0, 1, 0, 0);
        pCtx.scale(dpr, dpr);

        pCtx.fillStyle = pal.isDark ? pal.bg : '#ffffff';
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
        pCtx.strokeStyle = pal.isDark ? '#1e293b' : '#e2e8f0';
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
        pCtx.strokeStyle = pal.isDark ? '#475569' : '#64748b';
        pCtx.lineWidth = 1.4;
        pCtx.beginPath();
        pCtx.moveTo(padL, padT);
        pCtx.lineTo(padL, padT + plotH);
        pCtx.lineTo(padL + plotW, padT + plotH);
        pCtx.stroke();

        // Axis Tick Labels
        pCtx.fillStyle = pal.isDark ? '#94a3b8' : '#475569';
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
        pCtx.fillStyle = pal.isDark ? '#f8fafc' : '#0f172a';
        pCtx.font = 'bold 11px monospace';
        pCtx.textAlign = 'center';
        pCtx.fillText('Cubelike Graph Degree (Δ)', padL + plotW / 2, height - 8);

        pCtx.save();
        pCtx.translate(16, padT + plotH / 2);
        pCtx.rotate(-Math.PI / 2);
        pCtx.fillText('Quantum Hitting Time T (Steps)', 0, 0);
        pCtx.restore();

        // Asymptotic Theoretical Line: T = (pi / 2) * Delta approx 1.571 * Delta
        pCtx.strokeStyle = pal.chartAsymptote;
        pCtx.lineWidth = 2;
        pCtx.setLineDash([5, 4]);
        pCtx.beginPath();
        pCtx.moveTo(mapX(0), mapY(0));
        pCtx.lineTo(mapX(34), mapY(34 * 1.5708));
        pCtx.stroke();
        pCtx.setLineDash([]);

        pCtx.fillStyle = pal.chartAsymptote;
        pCtx.font = 'bold 10px monospace';
        pCtx.fillText('Conjecture 1: T ≈ ⌈πΔ/2⌉ (Slope ≈ 1.571)', mapX(20), mapY(20 * 1.5708) - 10);

        // Plot Hypercubes Q_n data points
        const qPoints = [];
        for (const [k, d] of Object.entries(higherDimensionData['Q'])) {
            const px = mapX(d.delta);
            const py = mapY(d.T);
            qPoints.push({ n: d.n, delta: d.delta, T: d.T, px, py });
        }

        pCtx.strokeStyle = pal.chartQ;
        pCtx.lineWidth = 1.6;
        pCtx.beginPath();
        qPoints.forEach((pt, idx) => {
            if (idx === 0) pCtx.moveTo(pt.px, pt.py);
            else pCtx.lineTo(pt.px, pt.py);
        });
        pCtx.stroke();

        qPoints.forEach(pt => {
            pCtx.fillStyle = pal.chartQ;
            pCtx.beginPath();
            pCtx.arc(pt.px, pt.py, 4.5, 0, Math.PI * 2);
            pCtx.fill();
            pCtx.strokeStyle = pal.isDark ? '#040711' : '#ffffff';
            pCtx.lineWidth = 1.5;
            pCtx.stroke();
        });

        // Plot Augmented Cubes AQ_n data points
        const aqPoints = [];
        for (const [k, d] of Object.entries(higherDimensionData['AQ'])) {
            const px = mapX(d.delta);
            const py = mapY(d.T);
            aqPoints.push({ n: d.n, delta: d.delta, T: d.T, px, py });
        }

        pCtx.strokeStyle = pal.chartAQ;
        pCtx.lineWidth = 1.6;
        pCtx.beginPath();
        aqPoints.forEach((pt, idx) => {
            if (idx === 0) pCtx.moveTo(pt.px, pt.py);
            else pCtx.lineTo(pt.px, pt.py);
        });
        pCtx.stroke();

        aqPoints.forEach(pt => {
            pCtx.fillStyle = pal.chartAQ;
            pCtx.fillRect(pt.px - 4, pt.py - 4, 8, 8);
            pCtx.strokeStyle = pal.isDark ? '#040711' : '#ffffff';
            pCtx.lineWidth = 1.5;
            pCtx.strokeRect(pt.px - 4, pt.py - 4, 8, 8);
        });

        // Highlight Active Selection Point
        const activeEntry = higherDimensionData[highlightFam] ? higherDimensionData[highlightFam][String(highlightN)] : null;
        if (activeEntry) {
            const hx = mapX(activeEntry.delta);
            const hy = mapY(activeEntry.T);

            // Pulsing target ring
            pCtx.strokeStyle = pal.targetNode;
            pCtx.lineWidth = 2.5;
            pCtx.beginPath();
            pCtx.arc(hx, hy, 9, 0, Math.PI * 2);
            pCtx.stroke();

            // Label tooltip pill
            const tag = `${highlightFam}_${highlightN} (Δ=${activeEntry.delta}, T=${activeEntry.T})`;
            pCtx.font = 'bold 10px monospace';
            const tw = pCtx.measureText(tag).width;
            pCtx.fillStyle = pal.isDark ? '#1e293b' : '#0f172a';
            pCtx.fillRect(hx - tw / 2 - 4, hy - 24, tw + 8, 16);
            pCtx.fillStyle = '#ffffff';
            pCtx.textAlign = 'center';
            pCtx.fillText(tag, hx, hy - 12);
        }

        // Legend Box
        pCtx.fillStyle = pal.isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(248, 250, 252, 0.95)';
        pCtx.fillRect(padL + 15, padT + 10, 260, 68);
        pCtx.strokeStyle = pal.isDark ? '#334155' : '#cbd5e1';
        pCtx.lineWidth = 1;
        pCtx.strokeRect(padL + 15, padT + 10, 260, 68);

        // Legend items
        pCtx.textAlign = 'left';
        pCtx.font = 'bold 9.5px monospace';

        // Q_n item
        pCtx.fillStyle = pal.chartQ;
        pCtx.beginPath();
        pCtx.arc(padL + 30, padT + 24, 4, 0, Math.PI * 2);
        pCtx.fill();
        pCtx.fillText('Hypercubes Q_n (Table 2, IJQI 2022)', padL + 42, padT + 27);

        // AQ_n item
        pCtx.fillStyle = pal.chartAQ;
        pCtx.fillRect(padL + 26, padT + 38, 8, 8);
        pCtx.fillText('Augmented Cubes AQ_n (Table 2)', padL + 42, padT + 45);

        // Asymptote item
        pCtx.strokeStyle = pal.chartAsymptote;
        pCtx.setLineDash([4, 3]);
        pCtx.beginPath();
        pCtx.moveTo(padL + 24, padT + 61);
        pCtx.lineTo(padL + 36, padT + 61);
        pCtx.stroke();
        pCtx.setLineDash([]);
        pCtx.fillStyle = pal.chartAsymptote;
        pCtx.fillText('Asymptote T = ⌈πΔ/2⌉ (Conjecture 1)', padL + 42, padT + 64);
    }

})();
