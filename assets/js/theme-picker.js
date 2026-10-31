/**
 * Academic Palette Switcher
 * Allows instant live toggling between:
 * - Palette 1: Saved Baseline (Champagne Gold, Nordic Teal, Terracotta, Cypress, Amethyst)
 * - Palette 2: Royal Academic (Oceanic Cobalt, Florentine Sienna, Malachite, Byzantine Plum)
 * - Palette 3: Editorial Monograph (Alpine Sapphire, Hazelnut Amber, Forest Pine, Mulberry)
 */

(function () {
    const STORAGE_KEY = 'academic_theme_palette';
    
    // Default to '2' to let user immediately inspect the new combinations,
    // while keeping '1' (Saved) instantly selectable
    const current = localStorage.getItem(STORAGE_KEY) || '2';
    document.documentElement.setAttribute('data-palette', current);

    function createSwitcher() {
        if (document.getElementById('palette-switcher-container')) return;

        const container = document.createElement('div');
        container.id = 'palette-switcher-container';
        container.className = 'palette-switcher';

        container.innerHTML = `
            <span class="palette-switcher-label">Palette:</span>
            <button class="palette-btn ${current === '1' ? 'active' : ''}" data-p="1" title="Saved Baseline">1. Nordic &amp; Gold (Saved)</button>
            <button class="palette-btn ${current === '2' ? 'active' : ''}" data-p="2" title="Royal Academic">2. Oceanic &amp; Sienna</button>
            <button class="palette-btn ${current === '3' ? 'active' : ''}" data-p="3" title="Editorial Monograph">3. Sapphire &amp; Bone</button>
        `;

        document.body.appendChild(container);

        container.querySelectorAll('.palette-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const p = this.getAttribute('data-p');
                document.documentElement.setAttribute('data-palette', p);
                localStorage.setItem(STORAGE_KEY, p);
                container.querySelectorAll('.palette-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', createSwitcher);
    } else {
        createSwitcher();
    }
})();
