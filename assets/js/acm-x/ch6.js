/* Chapter 6: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 6,
 "mix": true,
 "ready": {
  "know": [
   "Partial derivatives and the gradient (Chapter 4)",
   "Double and triple integrals (Chapter 5)",
   "Parametrized curves"
  ],
  "q": [
   [
    "∇ of $x^{2}y$ is",
    [
     "(x², 2xy)",
     "(2xy, x²)",
     "(2x, 1)",
     "(2xy, 2x)"
    ],
    1,
    "Partial derivatives."
   ],
   [
    "$r(t) = (cos t, sin t)$ has $r′(t)$ =",
    [
     "(−sin t, cos t)",
     "(sin t, −cos t)",
     "(cos t, sin t)",
     "(−cos t, −sin t)"
    ],
    0,
    "Differentiate each part."
   ],
   [
    "$∫_{0}^{2π} sin^{2} t dt$ is",
    [
     "0",
     "1",
     "π",
     "2π"
    ],
    2,
    "Average ½ over 2π."
   ]
  ]
 },
 "origin": {
  "h": [
   "Green published his theorem in 1828 in a self-printed essay on electricity; Gauss proved the divergence theorem for gravitation (1813), Ostrogradsky in general (1826).",
   "Stokes set his theorem as a Cambridge exam question in 1854; Gibbs and Heaviside wrote div and curl in the 1880s to shorten Maxwell’s equations."
  ],
  "use": [
   "Electromagnetism: Maxwell’s four equations are statements about div and curl.",
   "Computational fluid dynamics: finite-volume methods balance fluxes through cell faces, Gauss cell by cell.",
   "Computer graphics: divergence-free velocity fields make smoke and water look right."
  ]
 },
 "watch": [
  [
   "Work does not depend on direction",
   "Reversing the path changes the sign."
  ],
  [
   "$P_{y} = Q_{x}$ always means conservative",
   "Only on regions without holes; (−y, x)/(x² + y²) fails round 0."
  ],
  [
   "div F is a vector",
   "It is a number; curl F is the vector."
  ],
  [
   "Green’s theorem for any orientation",
   "The boundary runs anticlockwise, region on the left."
  ],
  [
   "Flux needs n of any length",
   "n must be a unit normal (or use $r_{u} × r_{v} du dv$)."
  ],
  [
   "∇ · and ∇ × commute with everything",
   "curl ∇φ = 0 and div curl F = 0, but div ∇φ = Δφ, the Laplacian."
  ]
 ],
 "more": [
  {
   "t": "The Laplacian",
   "p": "$Δφ = div ∇φ = φ_{xx} + φ_{yy} + φ_{zz}$. Steady temperature, electrostatic potential away from charges, and ideal flow all satisfy $Δφ = 0$. Its solutions, harmonic functions, have no local maxima inside a region.",
   "e": "φ = x² − y² is harmonic: 2 − 2 = 0."
  },
  {
   "t": "Surface integrals in practice",
   "p": "For a surface r(u, v), $n dS = (r_{u} × r_{v}) du dv$. For a graph z = g(x, y), upward: $n dS = (−g_{x}, −g_{y}, 1) dx dy$.",
   "e": "Flux of (0, 0, z) up through z = 1 − x² − y² over the unit disc is π/2."
  },
  {
   "t": "Why Gauss gives conservation laws",
   "p": "If ρ is a density and v a velocity, the mass in E changes only by flux through the boundary: $∂_{t}∭ρ dV = −∯ρv · n dS$. Gauss turns this into $ρ_{t} + div(ρv) = 0$ at every point: the continuity equation.",
   "r": [
    "Every fluid and heat",
    "solver starts here."
   ]
  }
 ],
 "mcq": [
  [
   "curl of $(−y, x, 0)$ is",
   [
    "(0, 0, 0)",
    "(0, 0, −2)",
    "(2, 0, 0)",
    "(0, 0, 2)"
   ],
   3,
   "Q_x − P_y = 2."
  ],
  [
   "div of $(x^{2}, y^{2}, z^{2})$ at (1, 1, 1) is",
   [
    "2",
    "0",
    "6",
    "3"
   ],
   2,
   "2x + 2y + 2z."
  ],
  [
   "$∫_{C} ∇φ · dr$ round a closed loop is",
   [
    "2π",
    "0",
    "φ",
    "the area"
   ],
   1,
   "φ(A) − φ(A)."
  ],
  [
   "$F = (2x, 3)$ has potential",
   [
    "x² + 3y",
    "2x + 3y",
    "x² + y³",
    "2x² + 3y"
   ],
   0,
   "φ_x = 2x, φ_y = 3."
  ],
  [
   "$∮ (x dy − y dx)$ round the unit circle is",
   [
    "4π",
    "2π",
    "π",
    "0"
   ],
   1,
   "Twice the area."
  ],
  [
   "The flux of a constant field out of a closed surface is",
   [
    "0",
    "the area",
    "the volume",
    "infinite"
   ],
   0,
   "div = 0."
  ],
  [
   "Stokes relates a line integral to",
   [
    "a gradient",
    "a double integral of div",
    "a surface integral of curl",
    "a volume integral of div"
   ],
   2,
   "Circulation = flux of curl."
  ],
  [
   "$div(curl F)$ is always",
   [
    "1",
    "curl(div F)",
    "ΔF",
    "0"
   ],
   3,
   "Mixed partials cancel."
  ]
 ],
 "think": [
  {
   "q": "Why is a gradient field curl-free?",
   "a": "Its curl is made of differences of mixed partials, φ_xy − φ_yx, which vanish."
  },
  {
   "q": "Why does reversing the path change the sign of the work?",
   "a": "r′ reverses, so every F · r′ changes sign."
  },
  {
   "q": "Why does Green’s theorem give area from a boundary walk?",
   "a": "With Q_x − P_y = 1 the double integral is the area; the boundary integral of (−y dx + x dy)/2 then equals it."
  },
  {
   "q": "Why does an incompressible fluid have div v = 0?",
   "a": "Whatever flows into a small volume must flow out; the net outflow, which div measures, is 0."
  }
 ],
 "hard": [
  {
   "q": "Find $∮ (−y dx + x dy)/(x^{2} + y^{2})$ round any loop that circles the origin once anticlockwise.",
   "s": [
    "Shrink the loop to a small circle (Green on the ring between, where curl = 0).",
    "On the circle the integral is 2π."
   ]
  },
  {
   "q": "Find the flux of $F = (x, y, z)/|r|^{3}$ out of any closed surface enclosing 0.",
   "s": [
    "div F = 0 away from 0; compare with a small sphere of radius ε by Gauss.",
    "On it F · n = 1/ε², area 4πε²: the flux is 4π."
   ]
  },
  {
   "q": "Verify Stokes for F = (y, z, x) on the part of the plane x + y + z = 1 in the first octant.",
   "s": [
    "curl F = (−1, −1, −1); n = (1, 1, 1)/√3; area √3/2: flux = −√3 · √3/2 = −3/2.",
    "The three edges of the triangle each give −½: total −3/2."
   ]
  },
  {
   "q": "Show that the work of $F = (y^{2}, 2xy)$ from (0, 0) to (1, 1) is the same along y = x and y = x³.",
   "s": [
    "$P_{y} = 2y = Q_{x}$: conservative with φ = xy².",
    "Both give φ(1, 1) − φ(0, 0) = 1."
   ]
  }
 ],
 "code": [
  {
   "q": "div and curl with SymPy.",
   "code": "import sympy as sp\nx, y, z = sp.symbols('x y z')\nF = sp.Matrix([x*y, y*z, z*x])\nX = (x, y, z)\ndiv = sum(sp.diff(F[i], X[i]) for i in range(3))\ncurl = sp.Matrix([\n  sp.diff(F[2], y) - sp.diff(F[1], z),\n  sp.diff(F[0], z) - sp.diff(F[2], x),\n  sp.diff(F[1], x) - sp.diff(F[0], y)])\nprint(div, list(curl))",
   "note": "div = x + y + z, curl = (−y, −z, −x).",
   "out": "x + y + z [-y, -z, -x]"
  },
  {
   "q": "A line integral by quadrature.",
   "code": "import numpy as np\nt = np.linspace(0, 2*np.pi, 200001)\nx, y = 3*np.cos(t), 3*np.sin(t)\ndx, dy = np.gradient(x, t), np.gradient(y, t)\nw = np.trapezoid(-y*dx + x*dy, t)\nprint(round(w, 4), round(18*np.pi, 4))",
   "note": "Twice the area of the disc of radius 3.",
   "out": "56.5487 56.5487"
  },
  {
   "q": "Gauss for (x³, y³, z³) by Monte Carlo.",
   "code": "import numpy as np\nrng = np.random.default_rng(0)\np = rng.uniform(-1, 1, (10**6, 3))\nr2 = (p**2).sum(axis=1)\ndiv = 3 * r2 * (r2 <= 1)\nprint(round(8 * div.mean(), 3))\nprint(round(12 * np.pi / 5, 3))",
   "note": "Volume integral of div, box volume 8.",
   "out": "7.544\n7.54"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   14,
   19,
   24
  ]
 }
};
