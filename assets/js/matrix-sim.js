/**
 * Applied Computational Mathematics: Interactive Matrix Transformation Sandbox
 * Author: Dr. Rishikant Rajdeepak Academic Web Presence
 * Visualizes 2D linear transformations A = [a, b; c, d] and eigen-spectrum
 */

(function () {
    const canvas = document.getElementById('matrixCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Matrix elements A = [[a, b], [c, d]]
    let a = 1.0;
    let b = 0.5;
    let c = 0.0;
    let d = 1.0;

    function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width * window.devicePixelRatio || 400;
        canvas.height = rect.height * window.devicePixelRatio || 220;
        ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
        draw();
    }
    window.addEventListener('resize', resize);

    function updateValues() {
        a = parseFloat(document.getElementById('slider-a')?.value || 1.0);
        b = parseFloat(document.getElementById('slider-b')?.value || 0.5);
        c = parseFloat(document.getElementById('slider-c')?.value || 0.0);
        d = parseFloat(document.getElementById('slider-d')?.value || 1.0);

        document.getElementById('val-a').textContent = a.toFixed(1);
        document.getElementById('val-b').textContent = b.toFixed(1);
        document.getElementById('val-c').textContent = c.toFixed(1);
        document.getElementById('val-d').textContent = d.toFixed(1);

        // Compute determinant and trace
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

        draw();
    }

    function draw() {
        const width = canvas.parentElement.clientWidth;
        const height = canvas.parentElement.clientHeight;
        const originX = width / 2;
        const originY = height / 2;
        const unit = 32;

        ctx.clearRect(0, 0, width, height);

        // Draw transformed grid
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#e2e8f0';

        const range = 6;
        for (let i = -range; i <= range; i++) {
            // Lines parallel to transformed j (x = i)
            const p1x = originX + (a * i + b * (-range)) * unit;
            const p1y = originY - (c * i + d * (-range)) * unit;
            const p2x = originX + (a * i + b * range) * unit;
            const p2y = originY - (c * i + d * range) * unit;

            ctx.beginPath();
            ctx.moveTo(p1x, p1y);
            ctx.lineTo(p2x, p2y);
            ctx.stroke();

            // Lines parallel to transformed i (y = i)
            const q1x = originX + (a * (-range) + b * i) * unit;
            const q1y = originY - (c * (-range) + d * i) * unit;
            const q2x = originX + (a * range + b * i) * unit;
            const q2y = originY - (c * range + d * i) * unit;

            ctx.beginPath();
            ctx.moveTo(q1x, q1y);
            ctx.lineTo(q2x, q2y);
            ctx.stroke();
        }

        // Axes
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#94a3b8';
        ctx.beginPath();
        ctx.moveTo(0, originY);
        ctx.lineTo(width, originY);
        ctx.moveTo(originX, 0);
        ctx.lineTo(originX, height);
        ctx.stroke();

        // Transformed basis vector i-hat (red)
        const iHatX = originX + a * unit;
        const iHatY = originY - c * unit;
        drawVector(originX, originY, iHatX, iHatY, '#ef4444', 'î');

        // Transformed basis vector j-hat (blue)
        const jHatX = originX + b * unit;
        const jHatY = originY - d * unit;
        drawVector(originX, originY, jHatX, jHatY, '#3b82f6', 'ĵ');
    }

    function drawVector(fromX, fromY, toX, toY, color, label) {
        ctx.lineWidth = 3;
        ctx.strokeStyle = color;
        ctx.fillStyle = color;

        ctx.beginPath();
        ctx.moveTo(fromX, fromY);
        ctx.lineTo(toX, toY);
        ctx.stroke();

        // Arrow head
        const angle = Math.atan2(toY - fromY, toX - fromX);
        const headlen = 8;
        ctx.beginPath();
        ctx.moveTo(toX, toY);
        ctx.lineTo(toX - headlen * Math.cos(angle - Math.PI / 6), toY - headlen * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(toX - headlen * Math.cos(angle + Math.PI / 6), toY - headlen * Math.sin(angle + Math.PI / 6));
        ctx.fill();

        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(label, toX + 6, toY - 6);
    }

    // Attach listener to sliders
    ['slider-a', 'slider-b', 'slider-c', 'slider-d'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', updateValues);
    });

    window.resetMatrix = function () {
        const sA = document.getElementById('slider-a');
        const sB = document.getElementById('slider-b');
        const sC = document.getElementById('slider-c');
        const sD = document.getElementById('slider-d');
        if (sA) sA.value = 1.0;
        if (sB) sB.value = 0.5;
        if (sC) sC.value = 0.0;
        if (sD) sD.value = 1.0;
        updateValues();
    };

    resize();
    updateValues();
})();
