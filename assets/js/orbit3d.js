/**
 * Orbit3D: Lightweight 3D Mouse/Touch Orbit & Projection Helper for HTML5 Canvas
 * Allows students to click-and-drag to rotate 3D surfaces/fields in all directions,
 * scroll to zoom, and double-click to reset view.
 */
(function (global) {
    function attach(canvas, state, onUpdate) {
        if (!canvas || canvas.dataset.orbitBound === '1') return;
        canvas.dataset.orbitBound = '1';
        const init = { yaw: state.yaw, pitch: state.pitch, zoom: state.zoom || 1 };
        state.zoom = state.zoom || 1;
        canvas.style.cursor = 'grab';
        canvas.style.touchAction = 'none';

        let dragging = false, lx = 0, ly = 0;

        canvas.addEventListener('pointerdown', (e) => {
            dragging = true;
            lx = e.clientX;
            ly = e.clientY;
            canvas.style.cursor = 'grabbing';
            if (canvas.setPointerCapture) {
                try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
            }
        });

        canvas.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            const dx = e.clientX - lx;
            const dy = e.clientY - ly;
            lx = e.clientX;
            ly = e.clientY;
            state.yaw += dx * 0.012;
            state.pitch = Math.max(-1.45, Math.min(1.45, state.pitch + dy * 0.012));
            if (onUpdate) onUpdate();
        });

        const endDrag = () => {
            dragging = false;
            canvas.style.cursor = 'grab';
        };
        canvas.addEventListener('pointerup', endDrag);
        canvas.addEventListener('pointercancel', endDrag);

        canvas.addEventListener('wheel', (e) => {
            e.preventDefault();
            const factor = e.deltaY < 0 ? 1.08 : 0.92;
            state.zoom = Math.max(0.5, Math.min(2.4, state.zoom * factor));
            if (onUpdate) onUpdate();
        }, { passive: false });

        canvas.addEventListener('dblclick', () => {
            state.yaw = init.yaw;
            state.pitch = init.pitch;
            state.zoom = init.zoom;
            if (onUpdate) onUpdate();
        });
    }

    function project(x, y, z, state, ox, oy, scale, zScale) {
        const yaw = state.yaw || 0;
        const pitch = state.pitch || 0;
        const zoom = state.zoom || 1;
        const zs = zScale !== undefined ? zScale : 1;
        const x1 = x * Math.cos(yaw) - y * Math.sin(yaw);
        const y1 = x * Math.sin(yaw) + y * Math.cos(yaw);
        const zz = z * zs;
        const y2 = y1 * Math.cos(pitch) - zz * Math.sin(pitch);
        const z2 = y1 * Math.sin(pitch) + zz * Math.cos(pitch);
        return [ox + x1 * scale * zoom, oy - z2 * scale * zoom, y2];
    }

    function drawAxes(ctx, state, ox, oy, scale, len, zScale) {
        const L = len || 2.2;
        const orig = project(0, 0, 0, state, ox, oy, scale, zScale);
        const axes = [
            { p: project(L, 0, 0, state, ox, oy, scale, zScale), label: 'X', col: '#DC2626' },
            { p: project(0, L, 0, state, ox, oy, scale, zScale), label: 'Y', col: '#059669' },
            { p: project(0, 0, L, state, ox, oy, scale, zScale), label: 'Z', col: '#2563EB' }
        ];
        ctx.save();
        ctx.font = 'bold 11px monospace';
        axes.forEach(ax => {
            ctx.strokeStyle = ax.col;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(orig[0], orig[1]);
            ctx.lineTo(ax.p[0], ax.p[1]);
            ctx.stroke();
            ctx.fillStyle = ax.col;
            ctx.fillText(ax.label, ax.p[0] + 4, ax.p[1] + 4);
        });
        ctx.restore();
    }

    function bindSliders(canvasOrId, yawId, pitchId, onUpdate) {
        const canvas = typeof canvasOrId === 'string' ? document.getElementById(canvasOrId) : canvasOrId;
        if (!canvas || canvas.dataset.orbitBound === '1') return;
        canvas.dataset.orbitBound = '1';
        canvas.style.cursor = 'grab';
        canvas.style.touchAction = 'none';
        let dragging = false, lx = 0, ly = 0;

        canvas.addEventListener('pointerdown', (e) => {
            dragging = true; lx = e.clientX; ly = e.clientY;
            canvas.style.cursor = 'grabbing';
            if (canvas.setPointerCapture) { try { canvas.setPointerCapture(e.pointerId); } catch (_) {} }
        });
        canvas.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            const dx = e.clientX - lx, dy = e.clientY - ly;
            lx = e.clientX; ly = e.clientY;
            const yEl = document.getElementById(yawId), pEl = document.getElementById(pitchId);
            if (yEl) {
                let nv = parseFloat(yEl.value) + dx * 0.012;
                if (nv > 3.14) nv -= 6.28; else if (nv < -3.14) nv += 6.28;
                yEl.value = nv.toFixed(2);
            }
            if (pEl) {
                const pMin = parseFloat(pEl.min || -1.4), pMax = parseFloat(pEl.max || 1.4);
                pEl.value = Math.max(pMin, Math.min(pMax, parseFloat(pEl.value) + dy * 0.012)).toFixed(2);
            }
            if (onUpdate) onUpdate();
        });
        const endDrag = () => { dragging = false; canvas.style.cursor = 'grab'; };
        canvas.addEventListener('pointerup', endDrag);
        canvas.addEventListener('pointercancel', endDrag);
    }

    global.Orbit3D = { attach, project, drawAxes, bindSliders };
})(window);
