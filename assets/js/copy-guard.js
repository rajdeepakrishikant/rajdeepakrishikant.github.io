/* =====================================================================
   Copy guard: text copied, cut or dragged from a page arrives as nonsense
   of the same shape. The page itself is never changed, so reading, search
   engines and screen readers see the real text.

   Left alone: form fields, a word or two (SHORT), an e-mail address or a
   link, and anything inside an element with the attribute data-copy-ok.

   It stops ordinary copying only. The text is still in the page source, so
   it does not stop "View source", browser tools, scripts or screenshots.
   ===================================================================== */
(() => {
'use strict';
const SHORT = 25;
const NOTE = 'Copied text from this website is scrambled. Please read it at ' + location.hostname;

const pick = s => s[Math.random() * s.length | 0];
const VOW = 'aeiou', CON = 'bcdfghjklmnprstvwz', OPS = ['+', '−', '×', '÷', '=', '<', '>', '≤', '≥', '≠'], SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUB = '₀₁₂₃₄₅₆₇₈₉';

/* a new word of the same length, with vowels and consonants in turn */
function word(w) {
  let v = Math.random() < 0.5;
  return Array.from(w, c => {
    v = !v;
    const r = pick(v ? VOW : CON);
    return c !== c.toLowerCase() ? r.toUpperCase() : r;
  }).join('');
}
const scramble = s => s
  .replace(/\p{L}[\p{L}\p{M}]*/gu, word)
  .replace(/[⁰¹²³⁴-⁹]/g, () => pick(SUP)).replace(/[₀-₉]/g, () => pick(SUB))
  .replace(/\p{Nd}/gu, () => String(Math.random() * 10 | 0))
  .replace(/[+−×÷=<>≤≥≠]/g, () => pick(OPS));

const up = n => (n && n.nodeType !== 1 ? n.parentElement : n);
function allowed(sel, target) {
  const t = up(target);
  if (t && t.closest && t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]')) return true;
  const s = sel.toString().trim();
  if (s.length <= SHORT || /^(https?:\/\/|mailto:|10\.\d{4,}\/)?\S+$/.test(s) && /[@/]/.test(s) && s.length < 200) return true;
  for (let i = 0; i < sel.rangeCount; i++) {
    const e = up(sel.getRangeAt(i).commonAncestorContainer);
    if (!e || !e.closest('[data-copy-ok]')) return false;
  }
  return sel.rangeCount > 0;
}

function guard(e, data) {
  const sel = window.getSelection();
  if (!data || !sel || sel.isCollapsed || allowed(sel, e.target)) return false;
  const text = scramble(sel.toString()) + '\n\n' + NOTE;
  const box = document.createElement('div');
  text.split(/\n+/).forEach(l => { const p = document.createElement('p'); p.textContent = l; box.appendChild(p); });
  data.clearData();
  data.setData('text/plain', text);
  data.setData('text/html', box.innerHTML);
  return true;
}

['copy', 'cut'].forEach(k => window.addEventListener(k, e => {
  if (guard(e, e.clipboardData)) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true));
/* dragging selected text into another window is copying too */
window.addEventListener('dragstart', e => {
  if (e.target.nodeType === 3 || !(e.target.closest && e.target.closest('[draggable="true"], a, img'))) guard(e, e.dataTransfer);
}, true);
})();
