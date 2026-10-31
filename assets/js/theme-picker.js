/**
 * Academic Palette Switcher
 * Allows instant live toggling between:
 * - Palette 1: Nordic Teal & Champagne Gold (Saved Baseline 1)
 * - Palette 2: Oceanic Cobalt & Florentine Sienna (Saved Current 2)
 * - Palette 3: Quantum Midnight & Neon Cyan (Eye-Catching Quantum Lab)
 * - Palette 4: Royal Indigo & Prismatic Ruby (Vivid Contrast)
 * - Palette 5: Cambridge Emerald & Radiant Copper (Mathematical Prestige)
 */

(function () {
    const STORAGE_KEY = 'academic_theme_palette';
    
    // Default to '3' (Quantum Midnight) to let user immediately inspect the new eye-catching combination,
    // while keeping '1' (Saved 1) and '2' (Saved 2) instantly selectable
    const current = localStorage.getItem(STORAGE_KEY) || '3';
    document.documentElement.setAttribute('data-palette', current);

    window.applyPalette = function (p) {
        document.documentElement.setAttribute('data-palette', p);
        localStorage.setItem(STORAGE_KEY, p);

        // Update floating switcher buttons
        const container = document.getElementById('palette-switcher-container');
        if (container) {
            container.querySelectorAll('.palette-btn').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-p') === p);
            });
        }

        // Update in-page simulator buttons
        document.querySelectorAll('.sim-palette-btn').forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-pal') === p);
        });

        // Dispatch event for canvas simulators
        window.dispatchEvent(new CustomEvent('palettechange', { detail: { palette: p } }));
    };

    window.setPalette = window.applyPalette;

    function createSwitcher() {
        if (document.getElementById('palette-switcher-container')) return;

        const container = document.createElement('div');
        container.id = 'palette-switcher-container';
        container.className = 'palette-switcher';

        container.innerHTML = `
            <span class="palette-switcher-label">Visual Style:</span>
            <button class="palette-btn ${current === '1' ? 'active' : ''}" data-p="1" title="Saved Baseline">1. Nordic &amp; Gold (Saved 1)</button>
            <button class="palette-btn ${current === '2' ? 'active' : ''}" data-p="2" title="Saved Current">2. Oceanic &amp; Sienna (Saved 2)</button>
            <button class="palette-btn ${current === '3' ? 'active' : ''}" data-p="3" title="Eye-Catching Quantum Lab">✨ 3. Quantum Midnight</button>
            <button class="palette-btn ${current === '4' ? 'active' : ''}" data-p="4" title="Royal Academic Indigo">4. Royal Indigo &amp; Ruby</button>
            <button class="palette-btn ${current === '5' ? 'active' : ''}" data-p="5" title="Prestigious Cambridge Emerald">5. Emerald &amp; Copper</button>
        `;

        document.body.appendChild(container);

        container.querySelectorAll('.palette-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const p = this.getAttribute('data-p');
                window.applyPalette(p);
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', createSwitcher);
    } else {
        createSwitcher();
    }
})();
