/* =====================================================================
   Pictures of space that the reader can turn.
   Hold and drag (mouse or finger) to turn all the way round and to look
   from above or below; the arrow keys do the same; double-click or the
   Front view button puts the picture back. Labels stay upright.
   ===================================================================== */
(() => {
'use strict';
const D = Math.PI / 180, r1 = v => Math.round(v * 10) / 10;

document.head.insertAdjacentHTML('beforeend', `<style>
  .orb { position: relative; }
  .orb > svg { cursor: grab; touch-action: none; -webkit-user-select: none; user-select: none; }
  .orb > svg:active { cursor: grabbing; }
  .orb > svg:focus { outline: none; }
  .orb > svg:focus-visible { outline: 2px solid #D97706; outline-offset: 2px; border-radius: 4px; }
  .orb-b { position: absolute; top: 0; right: 0; z-index: 2; cursor: pointer; font: inherit; font-size: 0.68em; font-weight: 600; line-height: 1.3;
    padding: 0.12em 0.5em; border: 1px solid #CBD5E1; border-radius: 0.3em; background: rgba(255,255,255,0.92); color: #475569; }
  .orb-b:hover { border-color: #94A3B8; color: #0F172A; }
  .orb-h { position: absolute; left: 0; bottom: 0; z-index: 1; pointer-events: none; font-size: 0.66em; font-weight: 600; color: #94A3B8; transition: opacity .4s ease; }
  .orb.turned .orb-h { opacity: 0; }
  .orb-i { position: absolute; top: 0; right: 0; z-index: 2; cursor: pointer; width: 1.7em; height: 1.7em; padding: 0; display: grid; place-items: center;
    border: 1px solid #CBD5E1; border-radius: 50%; background: rgba(255,255,255,0.92); color: #475569; font: inherit; opacity: 0; transition: opacity .3s; }
  .orb-i svg { width: 1em; height: 1em; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
  .orb.turned .orb-i, .orb-i:focus-visible { opacity: 1; }
  .orb-i:hover { border-color: #94A3B8; color: #0F172A; }
</style>`);

/* A camera looking at the pivot from azimuth az (turning about the z-axis) and elevation el (above the xy-plane), in degrees.
   The pivot is drawn at (cx, cy), u pixels to a unit. depth() is larger for points nearer the reader. */
function cam({ az = 30, el = 22, u = 20, cx = 200, cy = 95, pivot = [0, 0, 0] } = {}) {
  const a = az * D, e = el * D, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e), [px, py, pz] = pivot;
  const p = (x, y, z) => { x -= px; y -= py; z -= pz; return [r1(cx + u * (-x * sa + y * ca)), r1(cy - u * (z * ce - (x * ca + y * sa) * se))]; };
  const depth = (x, y, z) => (x - px) * ca * ce + (y - py) * sa * ce + (z - pz) * se;
  return { p, depth, V: [ca * ce, sa * ce, se], u, cx, cy, az, el };
}

/* the pivot and scale that keep the given points inside a box of height H (and width W) from every direction */
function fit(pts, H, umax, W = 400, pad = 10) {
  const lo = [0, 1, 2].map(i => Math.min(...pts.map(q => q[i]))), hi = [0, 1, 2].map(i => Math.max(...pts.map(q => q[i])));
  const pivot = lo.map((v, i) => (v + hi[i]) / 2);
  const R = Math.max(1e-6, ...pts.map(q => Math.hypot(q[0] - pivot[0], q[1] - pivot[1], q[2] - pivot[2])));
  return { pivot, u: Math.min(umax, (Math.min(H, W) / 2 - pad) / R), cx: W / 2, cy: H / 2 };
}

/* Make an svg turnable. o.get() gives [az, el]; o.set(az, el) redraws; o.home gives the front view [az, el].
   o.zoom (optional): { get() → scale, set(scale), min, max } lets the wheel and a two-finger pinch enlarge the picture where it stands.
   o.bare: no words on the picture; a small round arrow, shown once the picture is turned, puts it back. */
function orbit(svg, o) {
  let box = svg.parentNode;
  if (!box.classList || !box.classList.contains('orb')) {
    box = document.createElement('div'); box.className = 'orb';
    svg.parentNode.insertBefore(box, svg); box.appendChild(svg);
    box.insertAdjacentHTML('beforeend', o.bare
      ? `<button type="button" class="orb-b orb-i" title="First view" aria-label="First view"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 6.4A5.2 5.2 0 1 1 2.8 9.6"/><path d="M2.6 2.8v3.8h3.8"/></svg></button>`
      : `<button type="button" class="orb-b" title="Back to the first view">Front view</button><span class="orb-h" aria-hidden="true">hold and drag to turn</span>`);
  }
  const Z = o.zoom, pts = new Map();
  const zput = s => { if (!Z) return; Z.set(Math.max(Z.min || 0.5, Math.min(Z.max || 3, s))); box.classList.add('turned'); };
  svg.setAttribute('data-interactive', '');
  svg.setAttribute('data-orbit', '');
  svg.setAttribute('tabindex', '0');
  svg.setAttribute('aria-roledescription', 'turnable picture');
  const label = svg.getAttribute('aria-label') || '';
  if (!/arrow keys/.test(label)) svg.setAttribute('aria-label', `${label}. Drag, or use the arrow keys, to turn it; Home for the first view.`);
  let drag = null, raf = 0, want = null;
  const flush = () => { raf = 0; if (want) { const w = want; want = null; o.set(w[0], w[1]); } };
  const put = (az, el) => { want = [((Math.round(az) % 360) + 360) % 360, Math.max(-90, Math.min(90, Math.round(el)))]; if (!raf) raf = requestAnimationFrame(flush); };
  const home = () => { box.classList.remove('turned'); if (Z) Z.set(Z.home || 1); put(...o.home); };
  const stop = e => e.stopPropagation();
  let pinch = null;
  const gap = () => { const [a, b] = [...pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; };
  svg.addEventListener('pointerdown', e => {
    if (e.button) return;
    /* a press on a part the figure drags itself (a point, a handle) is the figure's */
    if (o.grab && o.grab(e)) { e.stopPropagation(); return; }
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { svg.setPointerCapture(e.pointerId); } catch (err) { /* no capture */ }
    if (pts.size === 2 && Z) { drag = null; pinch = { d: gap(), s: Z.get() }; }
    else if (pts.size === 1) { const [az, el] = o.get(); drag = { id: e.pointerId, x: e.clientX, y: e.clientY, az, el, k: 320 / Math.max(svg.getBoundingClientRect().width, 160) }; }
    e.preventDefault(); e.stopPropagation();
  });
  svg.addEventListener('pointermove', e => {
    if (pts.has(e.pointerId)) pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pts.size === 2) { zput(pinch.s * gap() / pinch.d); e.preventDefault(); e.stopPropagation(); return; }
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 2) box.classList.add('turned');
    put(drag.az - dx * drag.k, drag.el + dy * drag.k);
    e.preventDefault(); e.stopPropagation();
  });
  if (Z) svg.addEventListener('wheel', e => { if (e.ctrlKey && !e.deltaY) return; e.preventDefault(); e.stopPropagation(); zput(Z.get() * Math.exp(-e.deltaY * 0.0015)); }, { passive: false });
  const end = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (drag && e.pointerId === drag.id) drag = null; };
  svg.addEventListener('pointerup', end);
  svg.addEventListener('pointercancel', end);
  /* the page-turn engine and the swipe-to-next-chapter code never see a press that starts on the picture */
  ['mousedown', 'touchstart', 'touchmove', 'touchend'].forEach(t => svg.addEventListener(t, stop, { passive: true }));
  svg.addEventListener('dblclick', e => { e.preventDefault(); home(); });
  svg.addEventListener('keydown', e => {
    const [az, el] = o.get(), step = e.shiftKey ? 45 : 10;
    const k = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (k) { box.classList.add('turned'); put(az + k[0], el + k[1]); }
    else if (e.key === 'Home' || e.key === '0') home();
    else if (Z && (e.key === '+' || e.key === '=')) zput(Z.get() * 1.15);
    else if (Z && e.key === '-') zput(Z.get() / 1.15);
    else return;
    e.preventDefault(); e.stopPropagation();
  });
  box.querySelector('.orb-b').onclick = e => { e.stopPropagation(); home(); };
  return { home };
}

/* the parts of a polyline in front of / behind a surface: vis(point) is true where it faces the reader */
function split(pts, vis) {
  const front = [], back = [];
  let cur = null, side = null;
  pts.forEach(q => {
    if (!q) { cur = null; side = null; return; }
    const v = !!vis(q);
    if (v !== side) { const prev = cur && cur[cur.length - 1]; cur = prev ? [prev] : []; (v ? front : back).push(cur); side = v; }
    cur.push(q);
  });
  return { front: front.filter(c => c.length > 1), back: back.filter(c => c.length > 1) };
}

/* ---------------------------------------------------------------------
   A double cone cut by a plane.
   The cone: axis along z, lines at 30° to the axis, each half 2 high.
   The plane holds the y-direction and makes the angle t (degrees) with the axis; it passes through
   Q = (−0.4, 0, 1.2), inside the upper half and never through the vertex. So t = 90 gives a circle,
   t > 30 an ellipse, t = 30 a parabola, t < 30 a hyperbola that meets both halves.
   o: { az, el, t, H, W, umax, plane: show the plane (default true) }.
   --------------------------------------------------------------------- */
let uid = 0;
const HC = 2, K = 1 / 3, RHO = HC / Math.sqrt(3), Q0 = [-0.4, 0, 1.2];
const add = (A, B, s = 1) => [A[0] + s * B[0], A[1] + s * B[1], A[2] + s * B[2]], dot = (A, B) => A[0] * B[0] + A[1] * B[1] + A[2] * B[2];
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, s) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * s).toString(16).padStart(2, '0')).join('');
/* the curve of the section and the part of the plane inside the cone */
function section(t) {
  const r = t * D, U = [Math.sin(r), 0, Math.cos(r)], E = [0, 1, 0], N = 240;
  const up = [], lo = [], regU = [], regL = [];
  const f0 = Q0[0] ** 2 + Q0[1] ** 2 - K * Q0[2] ** 2;
  for (let i = 0; i <= N; i++) {
    const p = 2 * Math.PI * i / N, d = add([Math.cos(p) * U[0], Math.cos(p) * U[1], Math.cos(p) * U[2]], E, Math.sin(p));
    const a = d[0] ** 2 + d[1] ** 2 - K * d[2] ** 2, b = 2 * (Q0[0] * d[0] + Q0[1] * d[1] - K * Q0[2] * d[2]);
    let roots = [];
    if (Math.abs(a) < 1e-9) { if (b) roots = [-f0 / b]; }
    else { const q = b * b - 4 * a * f0; if (q >= 0) roots = [(-b - Math.sqrt(q)) / (2 * a), (-b + Math.sqrt(q)) / (2 * a)]; }
    roots = roots.filter(v => v > 1e-9).sort((x, y) => x - y);
    /* where the ray leaves the slab |z| ≤ HC */
    const capU = d[2] > 1e-9 ? (HC - Q0[2]) / d[2] : Infinity, capL = d[2] < -1e-9 ? (-HC - Q0[2]) / d[2] : Infinity, cap = Math.min(capU, capL);
    const r1 = roots[0], end = r1 !== undefined ? Math.min(r1, cap) : cap;
    regU.push(add(Q0, d, Math.min(end, 6)));
    up.push(r1 !== undefined && r1 <= cap ? add(Q0, d, r1) : null);
    const r2 = roots[1];
    if (r2 !== undefined && r2 < capL) { lo.push(add(Q0, d, r2)); regL.push([add(Q0, d, r2), add(Q0, d, capL)]); }
    else { lo.push(null); regL.push(null); }
  }
  return { U, E, up, lo, regU, regL };
}
function cone(o) {
  const H = o.H || 190, W = o.W || 400, halves = o.half ? [1] : [1, -1], C = cam({ az: o.az, el: o.el, ...fit(o.half ? [[1.6, 0, 2.45], [-1.6, 0, -0.15]] : [[1.6, 0, 2.45], [-1.6, 0, -2.45]], H, o.umax || 60, W, 6) });
  const P = q => C.p(...q).join(' '), path = (pts, close) => pts.map((q, i) => (i ? 'L' : 'M') + P(q)).join('') + (close ? 'Z' : '');
  const S = section(o.t), V = C.V, L = [-0.35, 0.45, 0.82];
  /* the cone as thin triangles from the vertex to each rim */
  const tris = [];
  for (const sg of halves) for (let i = 0; i < 48; i++) {
    const a0 = 2 * Math.PI * i / 48, a1 = 2 * Math.PI * (i + 1) / 48, am = (a0 + a1) / 2;
    const A = [RHO * Math.cos(a0), RHO * Math.sin(a0), sg * HC], B = [RHO * Math.cos(a1), RHO * Math.sin(a1), sg * HC];
    const n = [Math.cos(am), Math.sin(am), -sg * Math.sqrt(K)], nl = Math.hypot(...n), front = dot(n, V) > 0;
    tris.push({ pts: [[0, 0, 0], A, B], depth: C.depth(A[0] / 2 + B[0] / 2, A[1] / 2 + B[1] / 2, sg * HC * 0.66), front, lit: Math.max(0, dot(n, L) / nl) });
  }
  tris.sort((p, q) => p.depth - q.depth);
  const tri = (q, f) => `<path d="${path(q.pts, true)}" fill="${f}" stroke="${f}" stroke-width="0.6" stroke-linejoin="round"/>`;
  /* the part of the plane inside the cone (one piece in the upper half, and for a hyperbola one in the lower) */
  const runs = [];
  let run = [];
  S.regL.forEach(q => { if (q) run.push(q); else if (run.length) { runs.push(run); run = []; } });
  if (run.length) runs.push(run);
  if (runs.length > 1 && S.regL[0] && S.regL[S.regL.length - 1]) { runs[0] = [...runs.pop(), ...runs[0]]; }
  const regions = [path(S.regU, true), ...runs.map(rn => path([...rn.map(q => q[0]), ...rn.map(q => q[1]).reverse()], true))];
  /* the rest of the plane: a rectangle a little larger than the part inside, cut where it passes the axis into
     a nearer piece, drawn over the cone, and a farther piece, drawn under it */
  let under = '', over = '';
  if (o.plane !== false) {
    const loc = q => { const v = add(q, Q0, -1); return [dot(v, S.U), dot(v, S.E)]; };
    const all = [...S.regU, ...S.regL.filter(Boolean).flat()].map(loc);
    const s0 = Math.max(-2.6, Math.min(...all.map(q => q[0])) - 0.35), s1 = Math.min(2.6, Math.max(...all.map(q => q[0])) + 0.35);
    const w0 = Math.max(-1.6, Math.min(...all.map(q => q[1])) - 0.35), w1 = Math.min(1.6, Math.max(...all.map(q => q[1])) + 0.35);
    const at = (s, w) => add(add(Q0, S.U, s), S.E, w), rect = [at(s0, w0), at(s1, w0), at(s1, w1), at(s0, w1)];
    const ahead = q => C.depth(...q) - C.depth(0, 0, q[2]);
    const cut = (A, B) => { const a = ahead(A), b = ahead(B); return add(A, add(B, A, -1), a / (a - b)); };
    const side = sg => { const out = []; rect.forEach((A, i) => { const B = rect[(i + 1) % 4], a = sg * ahead(A), b = sg * ahead(B); if (a >= 0) out.push(A); if ((a >= 0) !== (b >= 0)) out.push(cut(A, B)); }); return out; };
    const edges = sg => rect.map((A, i) => { const B = rect[(i + 1) % 4], a = sg * ahead(A), b = sg * ahead(B); if (a >= 0 && b >= 0) return [A, B]; if (a < 0 && b < 0) return null; const X = cut(A, B); return a >= 0 ? [A, X] : [X, B]; }).filter(Boolean);
    const id = 'cm' + (++uid);
    const piece = sg => { const poly = side(sg); if (poly.length < 3) return ''; return `<path d="${path(poly, true)}" fill="#DBEAFE" fill-opacity="0.55" mask="url(#${id})"/>` + edges(sg).map(e => `<path d="${path(e)}" stroke="#60A5FA" stroke-width="1"/>`).join(''); };
    under = `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-50" y="-50" width="${W + 100}" height="${H + 100}"><rect x="-50" y="-50" width="${W + 100}" height="${H + 100}" fill="#fff"/>${regions.map(d => `<path d="${d}" fill="#000"/>`).join('')}</mask></defs>` + piece(-1);
    over = piece(1);
  }
  let g = under + `<g>${tris.filter(q => !q.front).map(q => tri(q, '#FBF3DC')).join('')}</g>`;
  g += `<line x1="${C.p(0, 0, o.half ? 0 : -HC - 0.35)[0]}" y1="${C.p(0, 0, o.half ? 0 : -HC - 0.35)[1]}" x2="${C.p(0, 0, HC + 0.35)[0]}" y2="${C.p(0, 0, HC + 0.35)[1]}" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="5 4"/>`;
  g += regions.map(d => `<path d="${d}" fill="#93C5FD" fill-opacity="0.75"/>`).join('');
  /* the curve: dashed where it is on the far side of the cone */
  const vis = q => dot([q[0], q[1], -K * q[2]], V) > 0;
  const pieces = [S.up, S.lo].map(c => split(c, vis));
  const line = (c, w, dash) => `<path d="${path(c)}" fill="none" stroke="#1E3A8A" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ' stroke-dasharray="4 4"' : ''}/>`;
  pieces.forEach(pc => pc.back.forEach(c => { g += line(c, 1.6, true); }));
  g += `<g opacity="0.6">${tris.filter(q => q.front).map(q => tri(q, mix('#FDE68A', '#F59E0B', 1 - q.lit))).join('')}</g>` + over;
  pieces.forEach(pc => pc.front.forEach(c => { g += line(c, o.small ? 2.6 : 3, false); }));
  /* rims and outline */
  for (const sg of halves) g += `<path d="${path(Array.from({ length: 73 }, (_, i) => [RHO * Math.cos(i * Math.PI / 36), RHO * Math.sin(i * Math.PI / 36), sg * HC]))}" fill="none" stroke="#B45309" stroke-width="1.2"/>`;
  const ed = []; for (const sg of halves) { const ts = tris.filter(q => q.pts[1][2] === sg * HC).sort((p, q) => Math.atan2(p.pts[1][1], p.pts[1][0]) - Math.atan2(q.pts[1][1], q.pts[1][0])); ts.forEach((q, i) => { const nx = ts[(i + 1) % ts.length]; if (q.front !== nx.front) ed.push(q.pts[2]); }); }
  ed.forEach(A => { g += `<line x1="${C.p(0, 0, 0)[0]}" y1="${C.p(0, 0, 0)[1]}" x2="${C.p(...A)[0]}" y2="${C.p(...A)[1]}" stroke="#B45309" stroke-width="1.2"/>`; });
  return g;
}

window.View3D = { cam, fit, orbit, split, cone };
})();
