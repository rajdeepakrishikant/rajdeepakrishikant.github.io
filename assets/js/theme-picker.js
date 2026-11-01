/**
 * Academic Light Architecture
 * Enforces pristine light, eye-soothing academic palettes across all pages.
 * Dark themes are permanently deactivated.
 */

(function () {
    try {
        localStorage.removeItem('academic_theme_palette');
        document.documentElement.removeAttribute('data-palette');
    } catch (e) {
        // Safe fallback in restricted environments
    }
})();
