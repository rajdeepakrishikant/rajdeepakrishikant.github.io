/* =====================================================================
   Google Analytics for the flip books: one 'book_page' event for each page
   (or pair of facing pages) a reader stays on for two seconds or more.
   Parameters: book, chapter, page (the printed page number) and section
   (the running head, such as "11.1 Axes and Planes in Space").
   Nothing about the reader is sent. Quick flicks through pages are not counted.
   ===================================================================== */
(() => {
'use strict';
if (/[?&]ghost\b/.test(location.search)) return;   /* the hidden copy used for a page turn is not a visit */
const send = (...a) => { if (typeof window.gtag === 'function') window.gtag(...a); };
const parts = document.title.split(' | ').map(s => s.trim());
const book = parts.length > 2 ? parts[1] : parts[0], chapter = parts.length > 2 ? parts[0] : 'Front pages';
const STAY = 2000;
let pf = null, timer = 0, last = '';

const pagesOf = () => (window.bookNav && window.bookNav.pageEls) || [...document.querySelectorAll('#book .page')];
const clean = s => (s || '').replace(/\s+/g, ' ').trim();
/* the running head that best names what is open: a numbered section first, then any other head */
function section(i, two) {
  const els = pagesOf(), numbered = t => /^\d+(\.\d+)*\s/.test(t);
  const headOf = k => { const el = els[k]; if (!el) return ''; const rh = el.querySelector('.rh'), h = el.querySelector('.pbody h2, .pbody .xt, .pbody .op-t, .ph, .tp-t'); return clean(rh && rh.textContent) || clean(h && h.textContent); };
  const heads = [i, two ? i + 1 : -1].filter(k => k >= 0).map(headOf).filter(Boolean);
  /* a left-hand page carries only the chapter's name: its section is named on the facing page */
  const chap = t => /^chapter\s/i.test(t), facing = headOf(i + 1);
  return (heads.find(numbered) || (heads.every(chap) && facing && !chap(facing) && facing) || heads.find(t => !chap(t)) || heads[0] || '').slice(0, 100);
}
function note() {
  if (!pf) return;
  let i = 0, two = false;
  try { i = pf.getCurrentPageIndex(); two = pf.getOrientation() === 'landscape'; } catch (e) { return; }
  const counter = document.getElementById('pageCounter');
  const page = clean(counter && counter.textContent) || String(i + 1), key = page + '|' + i;
  if (key === last) return;
  last = key;
  send('event', 'book_page', { book, chapter, page, section: section(i, two) });
}
const soon = () => { clearTimeout(timer); timer = setTimeout(note, STAY); };
/* the book rebuilds its page-turn engine when the window changes size: follow the newest one */
setInterval(() => {
  const now = window.pageFlip;
  if (!now || now === pf) return;
  pf = now;
  try { pf.on('flip', soon); } catch (e) { return; }
  soon();
}, 700);
})();
