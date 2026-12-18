/* =====================================================================
   Class XI mathematics book: pages shared by every chapter.
   - page numbers that run through the whole book (INTMATH_BOOK)
   - turning past the last page opens the next file, and back
   - the extra pages of a chapter, from INTMATH_X: before you begin,
     where it comes from, watch out, multiple choice, reasoning,
     going further, challenge, coding
   Loaded before the script of the book file.
   ===================================================================== */
(() => {
'use strict';
const BOOK = window.INTMATH_BOOK || [], X = window.INTMATH_X || null;
const file = decodeURIComponent(location.pathname.split('/').pop());
const at = Math.max(0, BOOK.findIndex(b => b.f === file)), me = BOOK[at] || { base: 0 };
const GROUPS = { mcq: 'Multiple choice', think: 'Reasoning', more: 'Going further', hard: 'Challenge', code: 'Coding' };

/* $…$ is mathematics, $$…$$ a formula on its own line; ^{…} and _{…} raise and lower */
/* innermost first, so e^{−x^{2}} works; also outside $…$ */
const rs = s => { let p; do { p = s; s = s.replace(/\^\{([^{}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^{}]*)\}/g, '<sub>$1</sub>'); } while (s !== p); return s; };
const mth = s => rs(s.replace(/\\/g, ''));
const T = s => rs(s.replace(/\$\$(.+?)\$\$/g, (m, a) => `<span class="xd">${mth(a)}</span>`)
  .replace(/\$(.+?)\$/g, (m, a) => `<span class="m${a.length > 26 ? ' wrap' : ''}">${mth(a)}</span>`));

/* a hidden copy of this file, opened by its neighbour to draw a page turn, must leave no trace */
const ghost = /[?&]ghost(=focus)?/.exec(location.search);
if (ghost) { Storage.prototype.setItem = () => {}; Storage.prototype.removeItem = () => {}; Element.prototype.scrollIntoView = () => {}; if (ghost[1]) document.body.classList.add('focus'); }

const escH = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const css = document.createElement('style');
css.textContent = `
.m.wrap { white-space: normal; }
.m sup, .xd sup { font-size: 0.72em; line-height: 0; } .m sub, .xd sub { font-size: 0.72em; line-height: 0; }
.xd { display: block; text-align: center; font-family: 'Cambria Math', 'STIX Two Math', 'Times New Roman', serif; font-size: 1.06em; margin: 0.25em 0; color: #0F172A; }
.xb { display: flow-root; }
.xb p { margin: 0 0 0.35em; line-height: 1.5; }
.xh { font-family: Georgia, 'Times New Roman', serif; font-size: 1.45em; line-height: 1.15; font-weight: 700; color: #0F172A; margin: 0 0 0.45em; padding-top: 0.15em; }
.xb:not(:first-child) > .xh { margin-top: 0.45em; }
.xt2 { font-family: Georgia, 'Times New Roman', serif; font-size: 1.14em; font-weight: 700; color: #0F172A; margin: 0.1em 0 0.25em; }
.xq { display: grid; grid-template-columns: 1.9em minmax(0, 1fr); padding: 0 0 0.55em; line-height: 1.5; color: #0F172A; }
.xq > b { color: #92400E; font-weight: 700; font-variant-numeric: tabular-nums; }
.xo { display: flex; flex-wrap: wrap; gap: 0.3em; margin-top: 0.25em; }
.xo button { cursor: pointer; border: 1px solid #334155; background: #fff; border-radius: 0.25em; padding: 0.14em 0.55em; font-family: 'Cambria Math', 'STIX Two Math', 'Times New Roman', serif; font-size: 0.98em; color: #0F172A; text-align: left; }
.xo button:hover:not(:disabled) { background: #F8F4EA; }
.xo button.right { background: #FEF3D6; border-color: #92400E; font-weight: 700; }
.xo button.wrong { background: #FFE8EB; border-color: #BE123C; }
.xo button:disabled { cursor: default; color: #0F172A; }
.xf { font-size: 0.92em; margin-top: 0.25em; line-height: 1.45; color: #1E293B; }
.xf .ok { color: #92400E; font-weight: 700; } .xf .bad { color: #BE123C; font-weight: 700; }
.xf button, .xs { font: inherit; font-size: 0.8em; font-weight: 700; letter-spacing: 0.04em; color: #1E3A8A; background: none; border: 0; padding: 0.1em 0; cursor: pointer; }
.xs::after { content: ' ▾'; } .xs.on::after { content: ' ▴'; }
.xa { margin: 0.25em 0 0.1em; padding: 0.45em 0.75em; background: #F1F5FD; border-left: 3px solid #1E3A8A; border-radius: 0 0.3em 0.3em 0; }
.xa[hidden] { display: none; }
.xa .nx { display: flex; gap: 1em; } .xa .nx button { font: inherit; font-size: 0.8em; font-weight: 700; color: #1E3A8A; background: none; border: 0; padding: 0; cursor: pointer; }
.py { font-family: ui-monospace, Consolas, 'Courier New', monospace; font-size: 0.8em; line-height: 1.45; background: #fff; border: 1px solid #94A3B8; border-radius: 0.35em; padding: 0.5em 0.7em; margin: 0.3em 0; overflow-x: auto; white-space: pre; color: #0F172A; tab-size: 4; }
.pyo { background: #F8F4EA; }
.xl { font-size: 0.72em; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: #92400E; }
.xb code, .xa code { font-family: ui-monospace, Consolas, monospace; font-size: 0.88em; }
.xw { display: grid; gap: 0.1em; padding: 0.42em 0; border-bottom: 1px solid #CBD5E1; line-height: 1.45; }
.xw:last-child { border-bottom: 0; }
.xw > div { display: grid; grid-template-columns: 1.4em minmax(0, 1fr); color: #1E293B; }
.xw i { font-style: normal; font-weight: 800; } .xw .n i { color: #BE123C; } .xw .y i { color: #0F766E; }
.xe { border: 1px solid #334155; border-radius: 0.35em; padding: 0.4em 0.75em; margin: 0 0 0.6em; background: #FFFCF4; line-height: 1.5; }
.xu { margin: 0 0 0.6em; padding-left: 1.1em; } .xu li { margin-bottom: 0.3em; line-height: 1.5; }
.pfoot .xn { margin-left: auto; padding-left: 1.2em; padding-right: 1.2em; order: -1; color: #92400E; font-weight: 700; text-decoration: none; } .pfoot .xn:hover { text-decoration: underline; }
.measuring .xa { display: none !important; }
`;
document.head.appendChild(css);

/* ---------------------------------------------------------------------
   Questions: one click handler serves every page of the file
   --------------------------------------------------------------------- */
const items = [];
const reg = x => items.push(x) - 1;
const mcq = (q, n) => `<div class="xq" data-x="${reg({ q })}"><b>${n}</b><div>${T(q[0])}<div class="xo">${q[1].map((o, k) => `<button data-k="${k}">${T(o)}</button>`).join('')}</div><div class="xf" hidden></div></div></div>`;
const prob = (p, n) => `<div class="xq" data-x="${reg({ p })}"><b>${n}</b><div>${T(p.q)}${p.show ? `<pre class="py" data-interactive>${escH(p.show)}</pre>` : ''}<div><button class="xs">${p.show ? 'Output' : p.code ? 'Program' : p.s ? 'Solution' : 'Answer'}</button></div><div class="xa" hidden></div></div></div>`;
function reveal(el) {
  const b = el.closest('.pbody'); if (!b) return;
  b.classList.toggle('opened', !!b.querySelector('.res.open, .sol:not([hidden]), .xa:not([hidden])'));
  requestAnimationFrame(() => {
    const br = b.getBoundingClientRect(), er = el.getBoundingClientRect(), k = (br.height / b.clientHeight) || 1;
    if (er.bottom > br.bottom - 6) b.scrollTop += Math.min(er.bottom - br.bottom + 14, er.top - br.top) / k;
  });
}
document.addEventListener('click', e => {
  const h = e.target.closest && e.target.closest('.xq[data-x]'); if (!h) return;
  const it = items[+h.dataset.x], btn = e.target.closest('button'); if (!btn) return;
  if (it.q) {
    const f = h.querySelector('.xf'), bs = [...h.querySelectorAll('.xo button')];
    if (btn.hasAttribute('data-again')) { bs.forEach(b => { b.disabled = false; b.className = ''; }); f.hidden = true; return; }
    const k = +btn.dataset.k;
    bs.forEach((b, j) => { b.disabled = true; b.className = j === it.q[2] ? 'right' : j === k ? 'wrong' : ''; });
    f.innerHTML = `${k === it.q[2] ? '<span class="ok">✓ Right.</span>' : '<span class="bad">✗ Not quite.</span>'} ${T(it.q[3])} <button data-again>Try again</button>`;
    f.hidden = false; reveal(f); return;
  }
  const p = it.p, a = h.querySelector('.xa');
  if (btn.classList.contains('xs')) { a.hidden = !a.hidden; btn.classList.toggle('on', !a.hidden); if (!a.hidden && !it.n) it.n = 1; }
  else if (btn.hasAttribute('data-more')) it.n++;
  else if (btn.hasAttribute('data-all')) it.n = p.s.length;
  if (!a.hidden) {
    if (p.code || p.show) a.innerHTML = `${p.code ? `<pre class="py" data-interactive>${escH(p.code)}</pre>` : ''}<div class="xl">Output</div><pre class="py pyo" data-interactive>${escH(p.out)}</pre>${p.note ? `<p>${T(p.note)}</p>` : ''}`;
    else if (p.s) a.innerHTML = p.s.slice(0, it.n).map(s => `<p>${T(s)}</p>`).join('') + (it.n < p.s.length ? '<div class="nx"><button data-more>Next step ▸</button><button data-all>Show all</button></div>' : '');
    else a.innerHTML = `<p>${T(p.a)}</p>`;
  }
  reveal(a.hidden ? h : a);
});
document.addEventListener('click', e => { /* results on the extra pages open here; on the older pages the chapter does it */
  const r = e.target.closest && e.target.closest('.xb .res'); if (r && !document.getElementById('bookWrap').dataset.res) { r.classList.toggle('open'); reveal(r); }
});

/* ---------------------------------------------------------------------
   The run of pages after the exercise, as blocks; the cuts between pages
   are made once for all screens, so every reader has the same pages
   --------------------------------------------------------------------- */
const res = r => `<div class="res"><div class="res-h"><span class="res-k">▶</span><span><span class="res-t">Result</span> &nbsp;${T(r[0])}</span></div><div class="res-b"><p>${T(r[1])}</p></div></div>`;
let flow = null, cuts = null;
function makeFlow(first) {
  let n = first; flow = [];
  const add = (g, html, keep) => flow.push({ g, html: `<div class="xb">${html}</div>`, keep });
  Object.keys(GROUPS).forEach(g => {
    add(g, `<h2 class="xh">${GROUPS[g]}</h2>`, true);
    if (g === 'more') X.more.forEach(t => {
      const parts = [t.p && `<p>${T(t.p)}</p>`, t.r && res(t.r), t.e && `<div class="xe"><span class="xl">Example</span><br>${T(t.e)}</div>`].filter(Boolean);
      parts.forEach((h, k) => add(g, (k ? '' : `<h3 class="xt2">${t.t}</h3>`) + h, k === 0 && parts.length > 1 && !!t.p));
    });
    else X[g].forEach(q => add(g, g === 'mcq' ? mcq(q, n++) : prob(q, n++)));
  });
  cuts = /[?&]cutall\b/.test(location.search) ? flow.map((_, i) => i) : (X.cuts && X.cuts.flow) || [0];   /* cutall: one block to a page, for measuring */
}
const groupsOn = k => { const s = flow.slice(cuts[k], cuts[k + 1] === undefined ? flow.length : cuts[k + 1]).map(b => b.g); return [...new Set(s)]; };

const XB = window.XB = {
  T, mcq, prob, res, GROUPS, base: me.base, me,
  /* the chapter's list of pages with the extra ones put in */
  extend(pages, exCount) {
    makeFlow(exCount + 1);
    const keep = pages.filter(p => p.kind !== 'refs' && p.kind !== 'end'), k = keep.findIndex(p => p.kind === 'summary');
    const x = (g, o) => ({ kind: 'x', g, ...o });
    keep.splice(k + 1, 0, x('watch', { t: 'Watch out' }));
    keep.splice(2, 0, x('ready', { t: 'Before you begin' }), x('origin', { t: 'Where it comes from' }));
    cuts.forEach((_, i) => keep.push(x('flow', { part: i, t: groupsOn(i).map(g => GROUPS[g]).join(' · ') })));
    pages.length = 0; pages.push(...keep);
  },
  head: p => (p.kind === 'ex' ? 'Exercise' : p.kind === 'summary' ? 'Summary' : p.t),
  foot(i, n) {
    const nx = BOOK[at + 1];
    return i === n - 1 && nx ? `<a class="xn" href="${nx.f}#p1">Next: ${nx.n ? `Chapter ${nx.n} · ` : ''}${nx.t} ›</a>` : '';
  },
  render(body, p) {
    if (p.g === 'ready') body.innerHTML = `<h2 class="pt">Before you begin</h2><p>This chapter uses:</p><ul class="xu">${X.ready.know.map(s => `<li>${T(s)}</li>`).join('')}</ul><h3 class="xt2">A quick check</h3>${X.ready.q.map((q, k) => mcq(q, k + 1)).join('')}`;
    else if (p.g === 'origin') body.innerHTML = `<h2 class="pt">Where it comes from</h2>${X.origin.h.map(s => `<p>${T(s)}</p>`).join('')}<h3 class="xt2" style="margin-top:0.8em">Where it is used</h3><ul class="xu">${X.origin.use.map(s => `<li>${T(s)}</li>`).join('')}</ul>`;
    else if (p.g === 'watch') body.innerHTML = `<h2 class="pt">Watch out</h2>${X.watch.map(w => `<div class="xw"><div class="n"><i>✗</i><span>${T(w[0])}</span></div><div class="y"><i>✓</i><span>${T(w[1])}</span></div></div>`).join('')}`;
    else body.innerHTML = flow.slice(cuts[p.part], cuts[p.part + 1] === undefined ? flow.length : cuts[p.part + 1]).map(b => b.html).join('');
  },
  /* first page of every part, for the contents and the panel */
  marks(pages) {
    const m = [], put = (t, p) => { if (p >= 0 && !m.some(x => x[0] === t)) m.push([t, p]); };
    pages.forEach((p, i) => {
      if (p.kind === 'summary') put('Summary', i); else if (p.kind === 'ex') put('Exercise', i);
      else if (p.kind === 'x' && p.g !== 'flow') put(p.t, i); else if (p.kind === 'x') groupsOn(p.part).forEach(g => put(GROUPS[g], i));
    });
    return m;
  },
  toc(sections, pages, n, title) {
    const B = me.base + 1, line = (p, num, t, tick) => `<li><button data-go="${p}"><span class="tk"${tick !== undefined ? ` data-tick="${tick}"` : ''}></span><span class="tn">${num}</span><span class="tl">${t}</span><span class="dl"></span><span class="tp">${p + B}</span></button></li>`;
    const mk = Object.fromEntries(XB.marks(pages));
    return `<h1 class="cover-t">Contents</h1><ol class="toc">
      <li class="toc-ch"><button data-go="1"><span class="tk"></span><span class="tn">${n}</span><span class="tl">${title}</span><span class="dl"></span><span class="tp">${1 + B}</span></button></li>
      ${line(2, '', 'Before you begin')}${sections.map((s, k) => line(4 + 2 * k, s.n, s.toc, k)).join('')}
      ${line(mk.Summary, '', 'Summary')}${line(mk.Exercise, '', 'Exercise', 'q')}${line(mk['Going further'], '', 'Going further')}${line(mk.Coding, '', 'Coding')}</ol>`;
  },
  count(l, land, n) { const a = me.base + l + 1; return land && l + 1 < n ? `${a}–${a + 1}` : `${a}`; },
  /* at the first or last page a turn leads into the neighbouring file */
  edge(k, n, i, land, cover) {
    if (turning) return true;
    const left = land ? (cover ? (i % 2 ? i : i - 1) : i - (i % 2)) : i, to = k === 'flipNext' ? at + 1 : at - 1;
    if (k === 'flipNext' ? left + (land ? 2 : 1) < n : left > 0) return false;
    const b = BOOK[to]; if (!b) return false;
    try { if (document.body.classList.contains('focus')) sessionStorage.setItem('intMathFocus', '1'); } catch (e) { /* storage off */ }
    turn(k === 'flipNext' ? 1 : -1, b, land, i, left);
    return true;
  },
  /* one page size for the whole book: the size the chapters start from */
  size(wrap) {
    const availW = wrap.clientWidth - 24, small = window.innerWidth < 700 || window.innerHeight < 560;
    const top = small ? document.querySelector('.book-topbar').offsetHeight : Math.max(wrap.getBoundingClientRect().top + window.scrollY, 0);
    const availH = window.innerHeight - top - 14, portrait = availW < 1076 || availH > availW;
    let pw, ph, fs;
    if (portrait) { pw = Math.min(availW, 760); ph = Math.max(Math.min(availH, 1150), small ? 340 : 520); fs = Math.max(14.5, Math.min(18.5, pw / 23, ph / 32)); }
    else { pw = Math.min(Math.floor(availW / 2), 960); ph = Math.max(Math.min(availH, 1240, Math.round(pw * 1.42)), 500); fs = Math.max(14.5, Math.min(23, pw / 38, ph / 34)); }
    return { pw, ph, fs, portrait, availW };
  },
  /* on a small screen the page grows taller until everything fits; parts that open (skip) do not count */
  grow(book, pw, ph, fs, skip) {
    const hid = [...book.querySelectorAll(skip)].map(e => [e, e.style.display]); hid.forEach(([e]) => { e.style.display = 'none'; });
    book.style.setProperty('--fs', fs + 'px');
    [...book.children].forEach(p => {
      const b = p.querySelector('.pbody'); if (!b) return; const o = p.style.cssText;
      p.style.cssText = `position:absolute;left:-9999px;top:0;visibility:hidden;width:${pw}px;height:${ph}px`;
      const d = b.scrollHeight - b.clientHeight; if (d > 0) ph = Math.min(1600, ph + d + 2);
      p.style.cssText = o;
    });
    hid.forEach(([e, d]) => { e.style.display = d; });
    return ph;
  },
  copyOf: dir => copyOf(dir), flow: () => flow, setCuts: c => { cuts = c; },
};

/* ---------------------------------------------------------------------
   A turn from one file into the next. The neighbour is opened out of
   sight, its first (or last) pages are copied, and a small book made of
   this spread and that one turns on top of the real one. The neighbour
   then opens at the same place, with the same pages in view.
   --------------------------------------------------------------------- */
let turning = false;
const copies = {}, sizeKey = () => innerWidth + 'x' + innerHeight + document.body.classList.contains('focus');
function copyOf(dir) {
  const b = BOOK[at + dir], key = sizeKey();
  if (!b) return null;
  if (copies[dir] && copies[dir].key === key) return copies[dir].p;
  const p = new Promise(done => {
    const f = document.createElement('iframe'); let over = false;
    const end = r => { if (over) return; over = true; f.remove(); if (!r) delete copies[dir]; done(r); };
    f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1;
    f.style.cssText = `position:fixed;left:0;top:0;width:${innerWidth}px;height:${innerHeight}px;border:0;visibility:hidden;pointer-events:none;z-index:-1`;
    f.onload = () => setTimeout(() => {
      try {
        const w = f.contentWindow, d = f.contentDocument, els = w.bookNav.pageEls, n = els.length, two = w.pageFlip.getOrientation() === 'landscape';
        const pick = dir > 0 ? (two ? [0, 1] : [0]) : (two ? [n - 2, n - 1] : [n - 1]), bk = d.getElementById('book'), r = w.pageFlip.getBoundsRect();
        const css = [...d.styleSheets].map(s => { try { return [...s.cssRules].map(x => x.cssText).join('\n'); } catch (e) { return ''; } }).join('\n').replace(/:root\b/g, ':host');
        end({ two, css, w: r.pageWidth, h: r.height, fs: bk.style.getPropertyValue('--fs'), html: pick.map(i => els[i].outerHTML),
          count: d.getElementById('pageCounter').textContent, crumb: d.querySelector('.crumb').innerHTML, title: d.title });
      } catch (e) { end(null); }
    }, 450);
    f.onerror = () => end(null); setTimeout(() => end(null), 15000);
    f.src = `${b.f}?ghost${document.body.classList.contains('focus') ? '=focus' : ''}#p${dir > 0 ? 1 : b.count}`;
    document.body.appendChild(f);
  });
  copies[dir] = { key, p };
  return p;
}
async function turn(dir, b, land, i, left) {
  turning = true;
  const go = () => { location.href = `${b.f}#p${dir > 0 ? 1 : b.count}`; };
  const c = await Promise.race([copyOf(dir), new Promise(r => setTimeout(r, 2500))]);
  /* a last spread with one page has no right-hand page to turn: just open the next file */
  if (!c || c.two !== land || (land && !window.bookNav.pageEls[left + 1])) { go(); setTimeout(() => { turning = false; }, 1500); return; }
  const pf = window.pageFlip, book = document.getElementById('book'), wrap = document.getElementById('bookWrap'), els = window.bookNav.pageEls, s = pf.getSettings(), R = pf.getBoundsRect();
  const B = book.getBoundingClientRect(), Wr = wrap.getBoundingClientRect();
  /* the library makes its box as wide as it can, so it stands in a holder of the right size */
  const hold = document.createElement('div'), over = document.createElement('div'); over.className = 'xturn'; hold.appendChild(over);
  hold.style.cssText = `position:absolute;left:${B.left - Wr.left}px;top:${B.top - Wr.top}px;width:${B.width}px;height:${B.height}px;z-index:5`;
  over.style.setProperty('--fs', book.style.getPropertyValue('--fs'));
  const mine = (land ? [left, left + 1] : [i]).map(k => { const e = els[k].cloneNode(true); e.removeAttribute('style'); e.className = els[k].className.replace(/\bstf__\S+|--\S+/g, ''); return e; });
  const theirs = c.html.map((h, k) => {
    const e = document.createElement('div'), sh = e.attachShadow({ mode: 'open' });
    e.style.overflow = 'hidden';
    sh.innerHTML = `<style>${c.css}\n:host { display: block; }</style><div id="book" style="--fs:${c.fs};margin:0;max-width:none;width:${c.w}px;height:${c.h}px;transform-origin:0 0;transform:scale(${R.pageWidth / c.w},${R.height / c.h})">${h}</div>`;
    const p = sh.querySelector('.page'); p.style.cssText = `position:relative;display:block;width:${c.w}px;height:${c.h}px`;
    p.classList.remove('left', 'right'); p.classList.add(land && k === 0 ? 'left' : 'right');
    return e;
  });
  const all = dir > 0 ? [...mine, ...theirs] : [...theirs, ...mine];
  wrap.style.position = 'relative'; wrap.appendChild(hold); all.forEach(e => over.appendChild(e));
  /* one page at a time on a narrow screen: there the library needs a minimum wider than half the book */
  const one = land ? {} : { width: R.pageWidth, height: R.height, maxWidth: R.pageWidth, maxHeight: R.height, minWidth: Math.floor(R.pageWidth) - 1 };
  const t = new St.PageFlip(over, { ...s, ...one, showCover: false, startPage: dir > 0 ? 0 : theirs.length, disableFlipByClick: false, useMouseEvents: false });
  t.loadFromHTML(all);
  /* the copy of this page stays scrolled as the reader left it */
  (land ? [left, left + 1] : [i]).forEach((k, j) => { const a = els[k].querySelector('.pbody'), z = mine[j].querySelector('.pbody'); if (a && z) z.scrollTop = a.scrollTop; });
  book.style.visibility = 'hidden';
  XB.lastTurn = { w: c.w, h: c.h, mw: R.pageWidth, mh: R.height };
  let gone = false;
  const finish = () => {
    if (gone) return; gone = true;
    document.getElementById('pageCounter').textContent = c.count; document.querySelector('.crumb').innerHTML = c.crumb; document.title = c.title;
    XB.done = true;
    if (!XB.hold) go();
  };
  t.on('flip', () => setTimeout(finish, 30));
  setTimeout(finish, s.flippingTime + 1200);
  requestAnimationFrame(() => requestAnimationFrame(() => (dir > 0 ? t.flipNext('bottom') : t.flipPrev('bottom'))));
}
/* the browser's Back button can bring this page back as it was left, in the middle of a turn */
window.addEventListener('pageshow', e => { if (e.persisted && turning) location.reload(); });
/* near either end of a file the neighbour is made ready, while nothing is moving */
if (!ghost && BOOK.length) setInterval(() => {
  const pf = window.pageFlip; if (turning || document.hidden || !pf || pf.getState() !== 'read') return;
  const i = pf.getCurrentPageIndex(), n = pf.getPageCount(), want = i >= n - 4 ? 1 : i < 4 ? -1 : 0;
  if (!want || !BOOK[at + want] || (copies[want] && copies[want].key === sizeKey())) return;
  (window.requestIdleCallback || setTimeout)(() => copyOf(want));
}, 600);

/* full screen cannot pass from one file to the next, but the book stays without the site header */
{ /* the contents and the back pages have the same controls as the chapters; here the larger view only hides the site header */
  const bar = document.querySelector('.book-ctrls');
  if (bar && !document.getElementById('btnFull')) {
    const b = document.createElement('button'), s = document.createElement('style');
    s.textContent = `.bk-btn { border-color: #334155; border-radius: 4px; } .bk-btn:hover { border-color: #334155; }
.bk-full { padding: 4px 8px; display: inline-flex; align-items: center; } .bk-full svg { width: 1.05em; height: 1.05em; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.bk-full .fs-out, body.focus .bk-full .fs-in { display: none; } body.focus .bk-full .fs-out { display: inline; }
body.focus .site-header { display: none; } body.focus .book-topbar { max-width: none; }
@media (max-width: 420px) { .book-topbar { padding: 6px 8px; gap: 6px; } .book-ctrls { gap: 4px; } .bk-btn { padding: 4px 8px; } .bk-count { min-width: 52px; } }`;
    document.head.appendChild(s);
    b.id = 'btnFull'; b.className = 'bk-btn bk-full'; b.title = 'Larger view (F)'; b.setAttribute('aria-label', 'Larger view');
    b.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path class="fs-in" d="M1.5 5.5v-4h4M10.5 1.5h4v4M14.5 10.5v4h-4M5.5 14.5h-4v-4"/><path class="fs-out" d="M5.5 1.5v4h-4M14.5 5.5h-4v-4M10.5 14.5v-4h4M1.5 10.5h4v4"/></svg>';
    bar.appendChild(b);
    const flip = () => { try { if (!document.body.classList.contains('focus')) sessionStorage.setItem('intMathFocus', '1'); } catch (e) { /* storage off */ } location.reload(); };
    b.addEventListener('click', flip);
    document.addEventListener('keydown', e => { if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest('input, textarea, select')) { e.preventDefault(); flip(); } });
  }
}
try { if (sessionStorage.getItem('intMathFocus')) { sessionStorage.removeItem('intMathFocus'); if (document.getElementById('btnFull')) document.body.classList.add('focus'); } } catch (e) { /* storage off */ }

/* a swipe past the first or last page */
let sw = null;
window.addEventListener('touchstart', e => {
  const t = e.touches[0], pf = window.pageFlip; sw = null;
  if (e.touches.length > 1 || !pf || !e.target.closest('#bookWrap') || e.target.closest('pre, input, select, [data-orbit]')) return;
  const i = pf.getCurrentPageIndex(), land = pf.getOrientation() === 'landscape', n = pf.getPageCount();
  sw = { x: t.clientX, y: t.clientY, first: i === 0, last: i >= n - (land ? 2 : 1) };
}, { capture: true, passive: true });
window.addEventListener('touchend', e => {
  if (!sw) return; const t = e.changedTouches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y, s = sw; sw = null;
  if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) / 2) return;
  if (dx < 0 && s.last) window.pageFlip.flipNext('bottom'); else if (dx > 0 && s.first) window.pageFlip.flipPrev('bottom');
}, { capture: true, passive: true });

/* fetch the next file quietly, so that the turn is quick */
window.addEventListener('load', () => { const b = BOOK[at + 1]; if (!b || ghost) return; const l = document.createElement('link'); l.rel = 'prefetch'; l.href = b.f; document.head.appendChild(l); });
})();
