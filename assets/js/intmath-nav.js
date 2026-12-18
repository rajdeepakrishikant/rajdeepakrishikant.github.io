/* =====================================================================
   Class XI mathematics book: navigation shared by every book file.
   Go-to panel (this chapter · book · bookmarks · search), multiple
   bookmarks with notes, a back chip after every jump, the browser Back
   button returning to the page left, resume reading, and glossary
   pop-ups on defined terms.
   A book file sets window.bookNav (pageEls, kinds, titles…) and calls
   bookNav.onPage(i) on every page change; window.pageFlip is the engine.
   ===================================================================== */
(() => {
'use strict';
const BN = window.bookNav;
if (!BN) return;

const DATA_V = '1b3794bfd8';                 /* replaced by the index builder */
/* another book (Class XII) names its own files and keeps its own bookmarks: window.INTMATH_CFG, set by its book table */
const CFG = window.INTMATH_CFG || {};
const HOME = CFG.home || 'intermediate-maths-11.html', BACKF = CFG.back || 'intermediate-maths-back.html';
const BOOK = window.INTMATH_BOOK || [];
const entry = f => BOOK.find(b => b.f === f) || { base: 0, count: 0 };
const pn = (f, p) => entry(f).base + p + 1;      /* printed page number, running through the book */
const KEY = CFG.key || 'intMath';
const LS_BM = KEY + 'Bookmarks', LS_LAST = KEY + 'Last', SS_BACK = KEY + 'Back';
const file = decodeURIComponent(location.pathname.split('/').pop()) || HOME;
const isHome = BN.kind === 'home', isCh = BN.kind === 'chapter';
const N = BN.pageEls.length;
const pf = () => window.pageFlip;
const cur = () => pf().getCurrentPageIndex();
const land = () => pf().getOrientation() === 'landscape';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (s, r = document) => r.querySelector(s);
const load = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } };
const chLabel = isCh ? 'Ch ' + BN.ch : 'Book';

/* ---------------------------------------------------------------------
   Page titles, as the panel, bookmarks and search show them
   --------------------------------------------------------------------- */
const titles = BN.titles || BN.kinds.map((k, i) => {
  const s = BN.secs || [];
  if (k === 'toc') return 'Contents';
  if (k === 'opener') return 'Chapter opening';
  if (k === 'concept' || k === 'explore') { const sec = s[Math.floor((i - 4) / 2)]; return sec ? `${sec[0]} ${sec[1]}${k === 'explore' ? ' · activity' : ''}` : 'Page ' + (i + 1); }
  if (k === 'summary') return 'Summary';
  if (/^ex\d/.test(k)) return 'Exercise · part ' + 'ABCDEFGH'[+k.slice(2) || 0];
  if (k === 'x') return BN.xt[i];
  return 'Page ' + (i + 1);
});
BN.titles = titles;

/* places saved before the page order changed: two pages came before the first section, one after the summary,
   and notation and glossary moved to the back of the book */
if (!CFG.key && !load('intMathPagesV2')) {
  const mv = b => {
    if (!b) return b;
    if (b.f === HOME) return b.p >= 5 ? { ...b, f: BACKF, p: 0 } : b.p > 2 ? { ...b, p: b.p + 2 } : b.p === 2 ? { ...b, p: 3 } : b;
    if (/^(References|End of chapter)/.test(b.t || '')) return { ...b, p: entry(b.f).count - 1, t: 'Coding' };
    const add = /^Exercise/.test(b.t || '') ? 3 : b.p > 1 ? 2 : 0;
    return { ...b, p: b.p + add };
  };
  const a = load(LS_BM), l = load(LS_LAST);
  if (a) store(LS_BM, a.map(mv)); if (l) store(LS_LAST, mv(l));
  store('intMathPagesV2', 1);
}

/* ---------------------------------------------------------------------
   Index mode: the builder opens each file with ?navindex and reads this
   --------------------------------------------------------------------- */
if (/[?&]navindex\b/.test(location.search)) {
  const blocks = el => {
    const seen = new Set(), r = [];
    el.querySelectorAll('h3, p, li, td, figcaption, .goal, .ex-h + *, .xq > div, .xw, .xe').forEach(b => {
      if (b.closest('svg, .rh, .pfoot, .toc, h1, h2')) return;
      if (b.querySelector('p, li, td, .xw')) return;
      const c = b.cloneNode(true);
      c.querySelectorAll('button, .tk, svg, pre, .xa, .xf, .xl').forEach(x => x.remove());
      const t = c.textContent.replace(/\s+/g, ' ').replace(/^[□☐✓✔·]\s*/, '').trim();
      if (t.length < 4 || seen.has(t)) return;
      seen.add(t);
      r.push(t.length > 280 ? t.slice(0, 277) + '…' : t);
    });
    return r;
  };
  const out = { file, count: BN.pageEls.length, marks: BN.marks || [], kind: BN.kind, ch: BN.ch || null, title: BN.title || '', titles, kinds: BN.kinds };
  if (!isCh) Object.assign(out, BN.export);
  else out.pages = BN.pageEls.map((el, i) => (BN.kinds[i] === 'toc' ? [] : blocks(el)));
  const pre = document.createElement('pre');
  pre.id = 'navindex';
  pre.textContent = JSON.stringify(out);
  document.body.appendChild(pre);
  return;
}

/* ---------------------------------------------------------------------
   Styles
   --------------------------------------------------------------------- */
const css = `
.nv-btn svg { width: 1.05em; height: 1.05em; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; vertical-align: -0.15em; }
.nv-bm.on svg { fill: #B91C1C; stroke: #B91C1C; }
.bk-btn.nv-btn { padding: 4px 8px; display: inline-flex; align-items: center; gap: 0.35em; }
.nv-scrim { position: fixed; inset: 0; background: rgba(15,23,42,0.28); z-index: 1000; opacity: 0; pointer-events: none; transition: opacity .2s; }
.nv-panel { position: fixed; top: 0; right: 0; bottom: 0; width: min(410px, 94vw); background: #FFFDF8; color: #0F172A; z-index: 1001;
  box-shadow: -10px 0 30px rgba(15,23,42,0.18); display: flex; flex-direction: column; transform: translateX(105%); transition: transform .22s ease;
  font: 15px/1.45 system-ui, -apple-system, 'Segoe UI', sans-serif; }
body.nv-open .nv-scrim { opacity: 1; pointer-events: auto; }
body.nv-open .nv-panel { transform: none; }
@media (prefers-reduced-motion: reduce) { .nv-panel, .nv-scrim { transition: none; } }
@media (max-width: 699px) {
  .nv-panel { top: auto; left: 0; width: auto; height: 88vh; height: 88dvh; border-radius: 14px 14px 0 0; transform: translateY(105%); box-shadow: 0 -10px 30px rgba(15,23,42,0.2); }
  body.nv-open { overflow: hidden; }
}
.nv-head { display: flex; gap: 8px; align-items: center; padding: 12px 12px 8px; border-bottom: 1px solid #E6DCC4; flex: none; }
.nv-q { flex: 1; min-width: 0; font: inherit; font-size: 16px; padding: 8px 11px; border: 1.5px solid #CDBF9F; border-radius: 9px; background: #fff; color: #0F172A; }
.nv-q:focus { outline: none; border-color: #D97706; box-shadow: 0 0 0 3px #FDF0CF; }
.nv-x { flex: none; font: inherit; font-size: 22px; line-height: 1; width: 38px; height: 38px; border: 0; border-radius: 9px; background: none; color: #334155; cursor: pointer; }
.nv-x:hover { background: #FDF0CF; }
.nv-tabs { display: flex; gap: 4px; padding: 8px 12px 0; border-bottom: 1px solid #E6DCC4; flex: none; }
.nv-tabs button { flex: 1; font: inherit; font-size: 14px; font-weight: 700; padding: 7px 4px 8px; border: 0; border-bottom: 3px solid transparent; background: none; color: #64748B; cursor: pointer; }
.nv-tabs button[aria-selected="true"] { color: #92400E; border-bottom-color: #D97706; }
body.nv-searching .nv-tabs { display: none; }
.nv-body { flex: 1; overflow-y: auto; padding: 8px 8px 24px; overscroll-behavior: contain; }
.nv-h { font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #92400E; margin: 12px 8px 4px; }
.nv-row { display: flex; gap: 10px; align-items: baseline; width: 100%; text-align: left; font: inherit; color: #1E293B; background: none; border: 0; border-radius: 8px; padding: 7px 8px; cursor: pointer; text-decoration: none; box-sizing: border-box; }
.nv-row:hover, .nv-row:focus-visible { background: #FDF0CF; outline: none; }
.nv-row.here { background: #FEF3C7; box-shadow: inset 3px 0 0 #D97706; }
.nv-row .n { min-width: 2.6em; color: #64748B; font-variant-numeric: tabular-nums; flex: none; }
.nv-row .t { flex: 1; min-width: 0; }
.nv-row .p { color: #64748B; font-size: 13px; flex: none; font-variant-numeric: tabular-nums; }
.nv-row .k { width: 1em; color: #0F766E; font-weight: 800; flex: none; text-align: center; }
.nv-row.off { cursor: default; color: #94A3B8; }
.nv-row.off:hover { background: none; }
.nv-sub { display: block; font-size: 13px; color: #475569; margin-top: 1px; }
.nv-sub mark, .nv-row mark { background: #FDE68A; color: inherit; border-radius: 2px; padding: 0 1px; }
.nv-goto { display: flex; align-items: center; gap: 8px; padding: 8px; color: #334155; }
.nv-goto input { width: 4.5em; font: inherit; font-size: 16px; padding: 5px 8px; border: 1.5px solid #CDBF9F; border-radius: 8px; }
.nv-goto button, .nv-act { font: inherit; font-weight: 700; font-size: 14px; padding: 6px 12px; border: 1px solid #CDBF9F; border-radius: 8px; background: #fff; color: #0F172A; cursor: pointer; }
.nv-goto button:hover, .nv-act:hover { background: #FDF0CF; border-color: #D97706; }
.nv-parts { display: flex; gap: 6px; padding: 0 8px 4px 3.6em; flex-wrap: wrap; }
.nv-parts button { font: inherit; font-size: 13px; font-weight: 700; padding: 3px 10px; border: 1px solid #CDBF9F; border-radius: 999px; background: #fff; cursor: pointer; color: #1E293B; }
.nv-parts button:hover { background: #FDF0CF; }
.nv-ch { border-radius: 8px; }
.nv-ch > summary { list-style: none; display: flex; gap: 10px; align-items: baseline; padding: 8px; border-radius: 8px; cursor: pointer; font-weight: 700; }
.nv-ch > summary::-webkit-details-marker { display: none; }
.nv-ch > summary:hover { background: #FDF0CF; }
.nv-ch > summary .cn { color: #D97706; font-family: Georgia, serif; font-size: 18px; min-width: 1.4em; }
.nv-ch > summary .ct { flex: 1; }
.nv-ch > summary .cb { font-size: 11px; font-weight: 800; letter-spacing: .05em; text-transform: uppercase; color: #64748B; background: #F1F5F9; border-radius: 999px; padding: 1px 8px; }
.nv-ch > summary::after { content: '›'; color: #94A3B8; font-size: 18px; transition: transform .15s; }
.nv-ch[open] > summary::after { transform: rotate(90deg); }
.nv-ch .nv-row { padding-left: 2.6em; }
.nv-links { display: flex; gap: 6px; flex-wrap: wrap; padding: 6px 8px; }
.nv-cont { display: flex; flex-direction: column; gap: 2px; margin: 4px 0 6px; padding: 10px 12px; border-radius: 10px; background: #FEF3C7; border: 1px solid #FCD34D; text-align: left; font: inherit; color: #0F172A; cursor: pointer; width: 100%; box-sizing: border-box; }
.nv-cont:hover { border-color: #D97706; }
.nv-cont small { color: #92400E; font-weight: 800; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; }
.nv-bmadd { display: flex; gap: 8px; align-items: center; padding: 8px; }
.nv-bmrow { display: flex; gap: 4px; align-items: flex-start; border-radius: 8px; }
.nv-bmrow .nv-row { flex: 1; min-width: 0; }
.nv-bmrow > button.i { flex: none; font: inherit; font-size: 15px; width: 34px; height: 34px; margin-top: 2px; border: 0; border-radius: 8px; background: none; color: #64748B; cursor: pointer; }
.nv-bmrow > button.i:hover { background: #FDF0CF; color: #0F172A; }
.nv-note { width: 100%; box-sizing: border-box; font: inherit; font-size: 15px; padding: 6px 9px; margin: 2px 0 6px; border: 1.5px solid #D97706; border-radius: 8px; }
.nv-empty { color: #64748B; padding: 10px 8px; font-size: 14px; }
.nv-key { font-size: 12px; color: #64748B; padding: 10px 8px 0; }
.nv-key kbd { font: 11px ui-monospace, Consolas, monospace; border: 1px solid #CDBF9F; border-bottom-width: 2px; border-radius: 4px; padding: 0 4px; background: #fff; }
.nv-chip { position: fixed; left: 50%; bottom: max(14px, env(safe-area-inset-bottom)); transform: translate(-50%, 140%); z-index: 990; display: flex; align-items: center;
  background: #0F172A; color: #fff; border-radius: 999px; box-shadow: 0 6px 20px rgba(15,23,42,0.3); font: 600 14px/1 system-ui, sans-serif; transition: transform .2s ease; max-width: calc(100vw - 24px); }
.nv-chip.show { transform: translate(-50%, 0); }
.nv-chip button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; padding: 11px 6px 11px 16px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nv-chip button.x { padding: 11px 14px 11px 8px; opacity: .7; }
.nv-chip button:hover { text-decoration: underline; }
.page.nv-marked .page-in { position: relative; }
.page.nv-marked .page-in::before { content: ''; position: absolute; top: 0; right: 1.4em; width: 0.85em; height: 1.7em; background: #B91C1C; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%); z-index: 2; }
.nv-term { text-decoration: underline dotted #B45309; text-underline-offset: 0.2em; cursor: help; }
.nv-pop { position: fixed; z-index: 995; max-width: min(320px, 88vw); background: #fff; color: #1E293B; border: 1px solid #CDBF9F; border-radius: 10px; box-shadow: 0 8px 24px rgba(15,23,42,0.2);
  padding: 9px 12px; font: 14px/1.45 system-ui, sans-serif; }
.nv-pop b { color: #0F172A; }
.nv-pop small { display: block; color: #92400E; font-weight: 700; margin-top: 4px; }
`;
const st = document.createElement('style');
st.textContent = css + `
.nv-copy { position: fixed; left: 0; right: 0; bottom: 0; z-index: -1; text-align: center; pointer-events: none;
  font: 10px/14px system-ui, sans-serif; color: #94A3B8; white-space: nowrap; overflow: hidden; }
@media (max-width: 640px) { .nv-copy .more { display: none; } }`;
document.head.appendChild(st);

/* Copyright line in the strip under the book; it sits behind the book, so a full-screen book covers it */
const copyLine = document.createElement('div');
copyLine.className = 'nv-copy';
copyLine.innerHTML = '© 2026 Rishikant Rajdeepak. All rights reserved.<span class="more"> Free to read and use in class; copying or reprinting needs permission.</span>';
document.body.appendChild(copyLine);
if (!document.querySelector('meta[name="copyright"]')) {
  const m = document.createElement('meta');
  m.name = 'copyright';
  m.content = '© 2026 Rishikant Rajdeepak. All rights reserved.';
  document.head.appendChild(m);
}

/* ---------------------------------------------------------------------
   Top bar: Contents opens the panel; a ribbon bookmarks the page
   --------------------------------------------------------------------- */
const ICON_LIST = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h12M2 8h12M2 12.5h7"/></svg>';
const ICON_RIB = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1.8h8v12.4l-4-3-4 3z"/></svg>';
const oldToc = $('#btnToc');
const btnGo = document.createElement('button');
btnGo.className = 'bk-btn nv-btn';
btnGo.id = 'btnToc';
btnGo.setAttribute('aria-label', 'Contents, bookmarks and search');
btnGo.title = 'Contents, bookmarks and search (/)';
btnGo.innerHTML = ICON_LIST + '<span class="nv-lbl">Contents</span>';
oldToc.replaceWith(btnGo);              /* the old button only jumped to page 1 */
const btnBm = document.createElement('button');
btnBm.className = 'bk-btn nv-btn nv-bm';
btnBm.setAttribute('aria-label', 'Bookmark this page');
btnBm.title = 'Bookmark this page';
btnBm.innerHTML = ICON_RIB;
const ctrls = btnGo.parentElement;
const full = $('#btnFull');
if (full) ctrls.insertBefore(btnBm, full); else ctrls.appendChild(btnBm);
const fitLabel = () => { const l = btnGo.querySelector('.nv-lbl'); if (l) l.style.display = window.innerWidth < 400 ? 'none' : ''; };
fitLabel();
window.addEventListener('resize', fitLabel);

/* ---------------------------------------------------------------------
   Panel
   --------------------------------------------------------------------- */
const scrim = document.createElement('div');
scrim.className = 'nv-scrim';
const panel = document.createElement('aside');
panel.className = 'nv-panel';
panel.setAttribute('role', 'dialog');
panel.setAttribute('aria-label', 'Contents, bookmarks and search');
panel.innerHTML = `<div class="nv-head"><input class="nv-q" type="search" placeholder="Search terms, topics, examples" aria-label="Search the book" autocomplete="off" spellcheck="false"><button class="nv-x" aria-label="Close">×</button></div>
  <div class="nv-tabs" role="tablist">${isCh ? '<button role="tab" data-tab="ch">This chapter</button>' : ''}<button role="tab" data-tab="book">Book</button><button role="tab" data-tab="bm">Bookmarks</button></div>
  <div class="nv-body"></div>`;
document.body.appendChild(scrim);
document.body.appendChild(panel);
const qIn = $('.nv-q', panel), body = $('.nv-body', panel);
let tab = isCh ? 'ch' : 'book', isOpen = false;

function openPanel(t, focusSearch) {
  if (t) tab = t;
  isOpen = true;
  document.body.classList.add('nv-open');
  hidePop();
  render();
  ensureData().then(() => { if (isOpen) render(); });
  if (focusSearch || !window.matchMedia('(pointer: coarse)').matches) setTimeout(() => qIn.focus(), 60);
  setTimeout(() => { const h = $('.here', body); if (h) h.scrollIntoView({ block: 'center' }); }, 30);
}
function closePanel() {
  isOpen = false;
  document.body.classList.remove('nv-open');
  if (document.activeElement && panel.contains(document.activeElement)) document.activeElement.blur();
}
btnGo.addEventListener('click', () => (isOpen ? closePanel() : openPanel()));
scrim.addEventListener('click', closePanel);
$('.nv-x', panel).addEventListener('click', closePanel);
$('.nv-tabs', panel).addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) { tab = b.dataset.tab; render(); body.scrollTop = 0; } });
let qT;
qIn.addEventListener('input', () => { clearTimeout(qT); qT = setTimeout(render, 110); });
qIn.addEventListener('keydown', e => {
  if (e.key === 'Enter') { const f = $('.nv-row:not(.off)', body); if (f) f.click(); }
  if (e.key === 'ArrowDown') { const f = $('.nv-row:not(.off)', body); if (f) { e.preventDefault(); f.focus(); } }
});

/* while the panel is open, keys belong to it and do not turn the pages behind */
panel.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); closePanel(); btnGo.focus(); }
  e.stopPropagation();                 /* panel keys never reach the book's page-turn keys */
});
window.addEventListener('keydown', e => {
  if (isOpen) {
    if (panel.contains(e.target)) return;
    if (e.key === 'Escape') { e.preventDefault(); closePanel(); }
    e.stopPropagation();
    return;
  }
  if (e.target.closest && e.target.closest('input, textarea, select')) return;
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); e.stopPropagation(); openPanel(null, true); }
  if (e.key === 'Escape') hidePop();
}, true);

/* ---------------------------------------------------------------------
   Moving: same file flips, another file opens at its page
   --------------------------------------------------------------------- */
function jump(p) {
  closePanel();
  p = Math.max(0, Math.min(N - 1, p));
  if (land()) { const vis = isHome ? (cur() % 2 ? [cur(), cur() + 1] : [cur() - 1, cur()]) : [cur() - (cur() % 2), cur() - (cur() % 2) + 1]; if (vis.includes(p)) return; }
  else if (p === cur()) return;
  pf().flip(p, 'bottom');
}
function go(f, p, id) {
  if (!f || f === file) { jump(p); return; }
  try { sessionStorage.setItem(SS_BACK, JSON.stringify({ to: f, f: file, p: cur(), label: isHome ? 'the book contents' : isCh ? `Ch ${BN.ch} · p.${pn(file, cur())}` : `${titles[cur()]} · p.${pn(file, cur())}` })); } catch (e) { /* ignore */ }
  location.href = f + '#' + (id || 'p' + (p + 1));
}
const hrefTo = h => { const m = /^([^#]*)#p(\d+)$/.exec(h || ''); return m ? [m[1] || file, +m[2] - 1] : null; };
/* the back of the book has as many pages as the screen needs, so its parts are opened by name */
function goPart(id) {
  const m = BN.kind === 'back' && BN.marks.find(x => x[2] === id);
  if (m) { jump(m[1]); return; }
  go(BACKF, 0, id);
}
body.addEventListener('click', e => {
  const g = e.target.closest('[data-part]'); if (g) { goPart(g.dataset.part); return; }
  const r = e.target.closest('[data-f]');
  if (!r || r.classList.contains('off')) return;
  e.preventDefault();
  go(r.dataset.f, +r.dataset.p);
});

/* ---------------------------------------------------------------------
   Data (book contents, glossary, notation, page text), loaded on demand
   --------------------------------------------------------------------- */
let DATA = null, dataP = null;
function ensureData() {
  if (DATA) return Promise.resolve(DATA);
  if (!dataP) dataP = new Promise(res => {
    const s = document.createElement('script');
    s.src = CFG.data ? CFG.data : 'assets/js/intmath-data.js?v=' + DATA_V;
    s.onload = () => { DATA = window.INTMATH_DATA || null; res(DATA); markTerms(); };
    s.onerror = () => res(null);
    document.head.appendChild(s);
  });
  return dataP;
}

/* ---------------------------------------------------------------------
   Rendering
   --------------------------------------------------------------------- */
const here = p => (land() ? (isHome ? (cur() % 2 ? [cur(), cur() + 1] : [cur() - 1, cur()]) : [cur() - (cur() % 2), cur() - (cur() % 2) + 1]) : [cur()]).includes(p);
const row = (f, p, n, t, pg, opts = {}) => `<${opts.off ? 'div' : 'button'} class="nv-row${opts.here ? ' here' : ''}${opts.off ? ' off' : ''}" ${opts.off ? '' : `data-f="${esc(f)}" data-p="${p}"`}>${opts.tick !== undefined ? `<span class="k">${opts.tick}</span>` : ''}<span class="n">${n}</span><span class="t">${t}${opts.sub ? `<span class="nv-sub">${opts.sub}</span>` : ''}</span>${pg ? `<span class="p">${pg}</span>` : ''}</${opts.off ? 'div' : 'button'}>`;

function render() {
  const q = qIn.value.trim();
  document.body.classList.toggle('nv-searching', !!q);
  $('.nv-tabs', panel).querySelectorAll('[data-tab]').forEach(b => {
    b.setAttribute('aria-selected', b.dataset.tab === tab ? 'true' : 'false');
    if (b.dataset.tab === 'bm') b.textContent = 'Bookmarks' + (bookmarks().length ? ` (${bookmarks().length})` : '');
  });
  if (q) body.innerHTML = searchHTML(q);
  else if (tab === 'ch') body.innerHTML = chapterHTML();
  else if (tab === 'book') body.innerHTML = bookHTML();
  else body.innerHTML = bmHTML();
}

const gotoHTML = () => `<div class="nv-goto"><label for="nvPg">Page</label><input id="nvPg" type="number" inputmode="numeric" min="1" value="${pn(file, cur())}"><span>of the book</span><button data-goto>Go</button></div>`;
/* a page number of the book: the file that holds it */
function gotoPage(v) {
  if (!(v >= 1)) return;
  const b = BOOK.find(x => v > x.base && v <= x.base + (x.count || 1e6)); if (!b) return;
  go(b.f, v - b.base - 1);
}
function chapterHTML() {
  const K = BN.kinds, secs = BN.secs || [], M = BN.marks || [], P = p => 'p.' + pn(file, p);
  const tick = k => { const t = BN.pageEls[0].querySelector(`[data-tick="${k}"]`); return t ? t.textContent : ''; };
  let h = gotoHTML();
  h += `<div class="nv-h">Chapter ${esc(BN.ch)} · ${esc(BN.title)}</div>`;
  h += row(file, 0, '', 'Contents page', P(0), { here: here(0) });
  h += row(file, 1, '', 'Chapter opening', P(1), { here: here(1) });
  M.slice(0, 2).forEach(([t, p]) => { h += row(file, p, '', t, P(p), { here: here(p) }); });
  secs.forEach((s, k) => {
    const p = 4 + 2 * k;
    h += row(file, p, esc(s[0]), esc(s[1]), P(p), { here: here(p) || here(p + 1), tick: tick(k) });
  });
  M.slice(2).forEach(([t, p], k, a) => {
    const end = a[k + 1] ? Math.max(a[k + 1][1], p + 1) : N, on = Array.from({ length: end - p }, (_, q) => p + q).some(here);
    h += row(file, p, '', t, P(p), { here: on });
    if (t === 'Exercise') h += `<div class="nv-parts">${K.map((x, i) => [x, i]).filter(([x]) => /^ex\d/.test(x)).map(([x, i]) => `<button data-f="${esc(file)}" data-p="${i}">Part ${'ABCDEFGH'[+x.slice(2) || 0]}</button>`).join('')}</div>`;
  });
  h += `<div class="nv-key">Keys: <kbd>←</kbd> <kbd>→</kbd> turn · <kbd>/</kbd> search · <kbd>Esc</kbd> close</div>`;
  return h;
}

function continueHTML() {
  const L = load(LS_LAST);
  if (!L || (L.f === file && here(L.p))) return '';
  return `<button class="nv-cont" data-f="${esc(L.f)}" data-p="${L.p}"><small>Continue reading</small><span>${esc(L.c)} · ${esc(L.t)} · p.${pn(L.f, L.p)}</span></button>`;
}

function bookHTML() {
  if (!DATA) return '<div class="nv-empty">Loading the book contents…</div>';
  const H = DATA.home;
  let h = continueHTML();
  h += `<div class="nv-links"><button class="nv-act" data-f="${HOME}" data-p="${H.contents}">Book contents</button>${H.parts.map(([id, t]) => `<button class="nv-act" data-part="${id}">${t}</button>`).join('')}</div>`;
  h += gotoHTML();
  H.chapters.forEach(c => {
    const mine = c.file === file;
    h += `<details class="nv-ch"${mine ? ' open' : ''}><summary><span class="cn">${c.n}</span><span class="ct">${esc(c.t)}</span>${c.file ? '' : '<span class="cb">In preparation</span>'}</summary>`;
    if (c.file) h += row(c.file, 1, '', 'Chapter opening', '', { here: mine && here(1) });
    c.secs.forEach(s => {
      const t = hrefTo(s[2]);
      h += t ? row(t[0], t[1], esc(s[0]), esc(s[1]), '', { here: mine && here(t[1]) }) : row('', 0, esc(s[0]), esc(s[1]), '', { off: true });
    });
    h += '</details>';
  });
  return h;
}

/* bookmarks: { f: file, p: page index, t: page title, c: chapter label, n: note, at: time } */
const bookmarks = () => load(LS_BM) || [];
const saveBm = a => { store(LS_BM, a); markPages(); };
const curMark = () => (land() && !isHome ? cur() - (cur() % 2) : cur());
const findBm = () => bookmarks().findIndex(b => b.f === file && here(b.p));
function toggleBm() {
  const a = bookmarks(), k = findBm();
  if (k >= 0) { a.splice(k, 1); saveBm(a); toast('Bookmark removed'); }
  else {
    const p = curMark();
    a.push({ f: file, p, t: titles[p], c: chLabel, o: isCh ? +BN.ch : isHome ? 0 : 99, n: '', at: Date.now() });
    saveBm(a);
    toast('Page bookmarked', 'Add a note', () => openPanel('bm'));
  }
  if (isOpen) render();
}
btnBm.addEventListener('click', toggleBm);

function bmHTML() {
  const a = bookmarks().map((b, i) => ({ ...b, i })).sort((x, y) => (x.o - y.o) || (x.f < y.f ? -1 : x.f > y.f ? 1 : 0) || (x.p - y.p));
  const on = findBm() >= 0;
  let h = `<div class="nv-bmadd"><button class="nv-act" data-bmtoggle>${on ? 'Remove bookmark from this page' : 'Bookmark this page'}</button></div>`;
  h += continueHTML();
  if (!a.length) return h + '<div class="nv-empty">No bookmarks yet. Tap the ribbon in the top bar on any page to keep it here. Bookmarks are saved on this device.</div>';
  let last = '';
  a.forEach(b => {
    if (b.c !== last) { h += `<div class="nv-h">${esc(b.c === 'Book' ? 'Book pages' : 'Chapter ' + b.c.slice(3))}</div>`; last = b.c; }
    h += `<div class="nv-bmrow" data-i="${b.i}">${row(b.f, b.p, '', esc(b.t), 'p.' + pn(b.f, b.p), { here: b.f === file && here(b.p), sub: b.n ? esc(b.n) : '' })}<button class="i" data-note title="Add or edit a note" aria-label="Note">✎</button><button class="i" data-del title="Delete bookmark" aria-label="Delete">×</button></div>`;
  });
  return h + '<div class="nv-key">Bookmarks are saved on this device and browser.</div>';
}
body.addEventListener('click', e => {
  if (e.target.closest('[data-bmtoggle]')) { toggleBm(); return; }
  if (e.target.closest('[data-goto]')) { gotoPage(+$('#nvPg', body).value); return; }
  const r = e.target.closest('.nv-bmrow'); if (!r) return;
  const i = +r.dataset.i, a = bookmarks();
  if (e.target.closest('[data-del]')) { a.splice(i, 1); saveBm(a); render(); }
  else if (e.target.closest('[data-note]')) {
    if ($('.nv-note', r)) return;
    const inp = document.createElement('input');
    inp.className = 'nv-note'; inp.maxLength = 120; inp.placeholder = 'Note (Enter to save)'; inp.value = a[i].n || '';
    const done = () => { const b = bookmarks(); if (b[i]) { b[i].n = inp.value.trim(); saveBm(b); } render(); };
    inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') done(); if (ev.key === 'Escape') { ev.stopPropagation(); render(); } });
    inp.addEventListener('blur', done);
    r.after(inp); inp.focus();
  }
});
body.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'nvPg') gotoPage(+e.target.value); });

/* ---------------------------------------------------------------------
   Search: glossary · notation · sections · page text
   --------------------------------------------------------------------- */
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function mark(text, toks) {
  let h = esc(text);
  toks.forEach(t => { if (t.length) h = h.replace(new RegExp('(' + reEsc(esc(t)) + ')', 'ig'), '\u0001$1\u0002'); });
  return h.replace(/\u0001/g, '<mark>').replace(/\u0002/g, '</mark>');
}
function snippet(text, toks) {
  const i = norm(text).indexOf(toks[0]);
  if (text.length <= 140 || i < 50) return text.length > 160 ? text.slice(0, 157) + '…' : text;
  const s = Math.max(0, i - 50);
  return '…' + text.slice(s, s + 150) + (s + 150 < text.length ? '…' : '');
}
function searchHTML(q) {
  if (!DATA) return '<div class="nv-empty">Loading…</div>';
  const toks = norm(q).split(/\s+/).filter(Boolean);
  const hit = s => { const n = norm(s); return toks.every(t => n.includes(t)); };
  const H = DATA.home, out = [];
  const secRows = [];
  H.chapters.forEach(c => c.secs.forEach(s => { if (hit(s[1]) || hit(s[0] + ' ' + s[1])) { const t = hrefTo(s[2]); secRows.push(t ? row(t[0], t[1], esc(s[0]), mark(s[1], toks), c.file ? '' : '') : row('', 0, esc(s[0]), mark(s[1], toks), '', { off: true, sub: 'Chapter in preparation' })); } }));
  H.chapters.forEach(c => { if (hit(c.t) && c.file) secRows.unshift(row(c.file, 1, 'Ch ' + c.n, mark(c.t, toks), '')); });
  if (secRows.length) out.push('<div class="nv-h">Chapters and sections</div>' + secRows.slice(0, 12).join(''));
  const gl = H.glossary.filter(g => hit(g[0] + ' ' + g[1])).sort((a, b) => (hit(b[0]) - hit(a[0])));
  if (gl.length) out.push('<div class="nv-h">Glossary</div>' + gl.slice(0, 10).map(g => { const t = hrefTo(g[3]); return row(t ? t[0] : '', t ? t[1] : 0, '', `<b>${mark(g[0], toks)}</b>`, g[2], { sub: mark(g[1], toks), off: !t }); }).join(''));
  const nt = H.notation.filter(g => hit(g[0] + ' ' + g[1]));
  if (nt.length) out.push('<div class="nv-h">Notation</div>' + nt.slice(0, 8).map(g => { const t = hrefTo(g[3]); return row(t ? t[0] : '', t ? t[1] : 0, '', `<span style="font-family:'Cambria Math','STIX Two Math',serif">${mark(g[0], toks)}</span>`, g[2], { sub: mark(g[1], toks), off: !t }); }).join(''));
  const txt = [];
  Object.values(DATA.files).forEach(F => F.pages.forEach((bl, p) => {
    const m = bl.filter(hit);
    if (!m.length) return;
    const tm = hit(F.titles[p]);
    txt.push({ score: (tm ? 10 : 0) + m.length, h: row(F.file, p, '', `<span style="color:#92400E;font-weight:700">Ch ${F.ch}</span> · ${esc(F.titles[p])}`, 'p.' + pn(F.file, p), { sub: m.slice(0, 2).map(b => mark(snippet(b, toks), toks)).join('<br>'), here: F.file === file && here(p) }) });
  }));
  txt.sort((a, b) => b.score - a.score);
  if (txt.length) out.push(`<div class="nv-h">In the pages · ${txt.length} page${txt.length > 1 ? 's' : ''}</div>` + txt.slice(0, 30).map(x => x.h).join(''));
  return out.length ? out.join('') : `<div class="nv-empty">Nothing found for “${esc(q)}”. Try a shorter word, such as a key term.</div>`;
}

/* ---------------------------------------------------------------------
   Chip: back after a jump, continue reading, short messages
   --------------------------------------------------------------------- */
const chip = document.createElement('div');
chip.className = 'nv-chip';
chip.innerHTML = '<button class="a"></button><button class="x" aria-label="Dismiss">×</button>';
document.body.appendChild(chip);
let chipAct = null, chipT;
function toast(text, actText, act, ms = 3500) { showChip(actText ? `${text} · ${actText}` : text, act || hideChip, ms); }
function showChip(text, act, ms = 30000) {
  $('.a', chip).textContent = text;
  chipAct = act;
  chip.classList.add('show');
  clearTimeout(chipT);
  chipT = setTimeout(hideChip, ms);
}
function hideChip() { chip.classList.remove('show'); chipAct = null; }
$('.a', chip).addEventListener('click', () => { const a = chipAct; hideChip(); if (a) a(); });
$('.x', chip).addEventListener('click', hideChip);

/* ---------------------------------------------------------------------
   Page changes: jumps go into history (browser Back returns), a back
   chip appears, the bookmark ribbon and resume point follow the page
   --------------------------------------------------------------------- */
let prev = cur(), popTarget = -1;
function onPage(i) {
  const step = land() ? 2 : 1;
  if (i === popTarget) popTarget = -1;
  else if (Math.abs(i - prev) > step) {
    const from = prev;
    history.replaceState(null, '', '#p' + (from + 1));
    history.pushState(null, '', '#p' + (i + 1));
    showChip(`↩ Back to p.${pn(file, from)}${titles[from] && !/^Page /.test(titles[from]) ? ' · ' + titles[from] : ''}`, () => jump(from));
  }
  prev = i;
  btnBm.classList.toggle('on', findBm() >= 0);
  btnBm.setAttribute('aria-pressed', findBm() >= 0 ? 'true' : 'false');
  if (isCh && BN.kinds[i] !== 'toc') store(LS_LAST, { f: file, p: i, t: titles[i], c: chLabel });
  if (isOpen && !qIn.value.trim()) render();
}
BN.onPage = onPage;
window.addEventListener('popstate', () => {
  const m = /^#p(\d+)$/.exec(location.hash); if (!m) return;
  const p = Math.max(0, Math.min(N - 1, +m[1] - 1));
  if (here(p)) return;
  popTarget = p;
  hideChip();
  pf().flip(p, 'bottom');
});
function markPages() {
  const a = bookmarks().filter(b => b.f === file);
  BN.pageEls.forEach((el, i) => el.classList.toggle('nv-marked', a.some(b => b.p === i)));
  btnBm.classList.toggle('on', findBm() >= 0);
}
markPages();
btnBm.classList.toggle('on', findBm() >= 0);

/* arriving from another book file: offer the way back; on the book home, offer to continue */
(() => {
  let B = null;
  try { B = JSON.parse(sessionStorage.getItem(SS_BACK)); sessionStorage.removeItem(SS_BACK); } catch (e) { /* ignore */ }
  if (B && B.to === file) { showChip(`↩ Back to ${B.label}`, () => { location.href = B.f + '#p' + (B.p + 1); }); return; }
  const L = load(LS_LAST);
  if (isHome && L) showChip(`Continue: ${L.c} · ${L.t} →`, () => { location.href = L.f + '#p' + (L.p + 1); }, 15000);
})();

/* ---------------------------------------------------------------------
   Glossary pop-ups on defined terms
   --------------------------------------------------------------------- */
const pop = document.createElement('div');
pop.className = 'nv-pop';
pop.hidden = true;
document.body.appendChild(pop);
function hidePop() { pop.hidden = true; }
function markTerms() {
  if (!DATA || !isCh) return;
  const G = new Map();
  DATA.home.glossary.forEach(g => G.set(norm(g[0]), g));
  const find = t => { t = norm(t.trim()); return G.get(t) || G.get(t.replace(/s$/, '')) || G.get(t.replace(/es$/, '')); };
  BN.pageEls.forEach(el => el.querySelectorAll('.def b, .def strong, .xb > p > b').forEach(b => {
    const g = find(b.textContent);
    if (g) { b.classList.add('nv-term'); b.dataset.term = g[0]; b.setAttribute('tabindex', '0'); }
  }));
}
document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('.nv-term');
  if (!t) { if (!pop.hidden && !pop.contains(e.target)) hidePop(); return; }
  e.stopPropagation();
  const g = DATA && DATA.home.glossary.find(x => x[0] === t.dataset.term);
  if (!g) return;
  pop.innerHTML = `<b>${esc(g[0])}</b>: ${esc(g[1])}<small>Glossary · ${esc(g[2])}</small>`;
  pop.hidden = false;
  const r = t.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
  pop.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
  pop.style.top = (r.bottom + h + 12 < window.innerHeight ? r.bottom + 6 : r.top - h - 6) + 'px';
}, true);
window.addEventListener('scroll', hidePop, { passive: true });

/* terms are marked once the data arrives; fetch it quietly after the page settles */
setTimeout(() => ensureData(), 1500);
})();
