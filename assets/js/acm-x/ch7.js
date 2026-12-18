/* Chapter 7: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 7,
 "mix": true,
 "ready": {
  "know": [
   "Derivatives of e^{x}, ln x, sin and cos",
   "Integration by substitution and by parts",
   "Partial derivatives (Chapter 4)"
  ],
  "q": [
   [
    "$d/dx e^{3x}$ is",
    [
     "e^{3x}",
     "3e^{x}",
     "e^{3x}/3",
     "3e^{3x}"
    ],
    3,
    "Chain rule."
   ],
   [
    "$∫ dx/x$ is",
    [
     "x + C",
     "−1/x² + C",
     "ln|x| + C",
     "1/x² + C"
    ],
    2,
    "The logarithm."
   ],
   [
    "For $φ = x^{2}y$, $φ_{y}$ is",
    [
     "x²",
     "2xy",
     "2x",
     "y"
    ],
    0,
    "x is held fixed."
   ]
  ]
 },
 "origin": {
  "h": [
   "Newton wrote “fluxional equations” in 1671 and solved them by power series; Leibniz found separation of variables and the integrating factor for linear equations in the 1690s.",
   "Jacob Bernoulli posed his equation in 1695 and Leibniz reduced it to a linear one; Euler developed exact equations and integrating factors around 1734."
  ],
  "use": [
   "Epidemics and populations: the logistic and SIR models.",
   "Electronics: every RC filter and RL coil is a first-order linear equation.",
   "Pharmacology: drug levels in the blood decay exponentially between doses."
  ]
 },
 "watch": [
  [
   "Divide by y freely when separating",
   "You lose the solution y = 0; check equilibria separately."
  ],
  [
   "The integrating factor is e^{P}",
   "It is e^{∫P dx}, and the equation must first read y′ + P y = Q."
  ],
  [
   "Exact means M = N",
   "It means M_{y} = N_{x}."
  ],
  [
   "In φ = ∫M dx the “constant” is a number",
   "It is a function g(y); find it from φ_{y} = N."
  ],
  [
   "Bernoulli: put v = y^{n}",
   "Put v = y^{1−n}."
  ],
  [
   "Orthogonal trajectories: replace y′ by −y′",
   "Replace y′ by −1/y′, after eliminating the constant."
  ]
 ],
 "more": [
  {
   "t": "Homogeneous equations",
   "p": "$y′ = F(y/x)$, such as $y′ = (x + y)/x$. Put y = vx: $v + xv′ = F(v)$, which separates as $dv/(F(v) − v) = dx/x$.",
   "e": "y′ = 1 + y/x: xv′ = 1, v = ln|x| + C, y = x ln|x| + Cx."
  },
  {
   "t": "Existence and uniqueness",
   "p": "If f and $∂f/∂y$ are continuous near $(x_{0}, y_{0})$, exactly one solution passes through it (Picard). $y′ = 3y^{2/3}$, y(0) = 0 has both y = 0 and $y = x^{3}$: here $∂f/∂y$ is infinite at y = 0.",
   "r": [
    "Smooth slopes,",
    "one curve through each point."
   ]
  },
  {
   "t": "Mixing problems",
   "p": "A tank of V litres, brine of concentration c flowing in at r L/min and the mixture out at the same rate: the salt amount A satisfies $A′ = rc − (r/V)A$, linear, with $A → cV$.",
   "e": "V = 100, r = 5, c = 2: A = 200 + (A₀ − 200)e^{−t/20}."
  }
 ],
 "mcq": [
  [
   "The order of $y″′ + y′ = x$ is",
   [
    "1",
    "2",
    "4",
    "3"
   ],
   3,
   "The highest derivative."
  ],
  [
   "$y′ = 2y$, $y(0) = 5$ gives $y(1)$ =",
   [
    "5e",
    "5e²",
    "10",
    "e¹⁰"
   ],
   1,
   "y = 5e^{2x}."
  ],
  [
   "The equilibria of $y′ = y² − 4$ are",
   [
    "±2",
    "4",
    "0 and 4",
    "±4"
   ],
   0,
   "y² = 4."
  ],
  [
   "$(2x + y) dx + (x + 2y) dy = 0$ has solutions",
   [
    "xy = c",
    "2x + y = c",
    "x² + xy + y² = c",
    "x² + y² = c"
   ],
   2,
   "It is d(x² + xy + y²)."
  ],
  [
   "An integrating factor of $y dx − x dy = 0$ is",
   [
    "1/x²",
    "x²",
    "x",
    "e^{x}"
   ],
   0,
   "(M_y − N_x)/N = −2/x."
  ],
  [
   "For $y′ + y = y^{4}$ the substitution is",
   [
    "v = y^{4}",
    "v = y^{3}",
    "v = 1/y",
    "v = y^{−3}"
   ],
   3,
   "v = y^{1−n}, n = 4."
  ],
  [
   "The orthogonal trajectories of $x^{2} + y^{2} = c$ are",
   [
    "hyperbolas",
    "lines through the origin",
    "circles",
    "parabolas"
   ],
   1,
   "Radii."
  ],
  [
   "An RL circuit with L = 3 H, R = 6 Ω has time constant",
   [
    "18 s",
    "3 s",
    "0.5 s",
    "2 s"
   ],
   2,
   "τ = L/R."
  ]
 ],
 "think": [
  {
   "q": "Why does every solution of y′ = 2 − y tend to 2?",
   "a": "The gap u = y − 2 satisfies u′ = −u, so u = u(0)e^{−x} → 0."
  },
  {
   "q": "Why does $M_{y} = N_{x}$ follow if the equation is exact?",
   "a": "Then $M = φ_{x}$ and $N = φ_{y}$, and $φ_{xy} = φ_{yx}$ for smooth φ."
  },
  {
   "q": "Why does the integrating factor work for linear equations?",
   "a": "μ = e^{∫P dx} has μ′ = Pμ, so μy′ + Pμy = (μy)′ by the product rule."
  },
  {
   "q": "Why is the current in an RC circuit largest just after the switch closes?",
   "a": "The capacitor holds no charge, so all of E falls across R: i = E/R. As q grows, the voltage left for R, and so i, falls."
  }
 ],
 "hard": [
  {
   "q": "Solve $y′ = y^{2}$, $y(0) = 1$, and say where the solution exists.",
   "s": [
    "Separate: −1/y = x + C, C = −1, so y = 1/(1 − x).",
    "It blows up at x = 1: a smooth equation can have a solution that ends in finite time."
   ]
  },
  {
   "q": "Solve $(x^{2} − y^{2}) dx + 2xy dy = 0$.",
   "s": [
    "Homogeneous: y = vx gives $(1 + v^{2}) dx + 2xv dv = 0$, so $dx/x + 2v dv/(1 + v^{2}) = 0$.",
    "$x(1 + v^{2}) = c$, i.e. $x^{2} + y^{2} = cx$: circles through the origin."
   ]
  },
  {
   "q": "Find the orthogonal trajectories of the cardioids $r = a(1 − cos θ)$.",
   "s": [
    "$dr/dθ = a sin θ$, so $(1/r) dr/dθ = sin θ/(1 − cos θ) = cot(θ/2)$. Replace by $−r dθ/dr$.",
    "$dr/r = −tan(θ/2) dθ$: $r = b(1 + cos θ)$, the opposite cardioids."
   ]
  },
  {
   "q": "A tank holds 100 L of pure water. Brine of 2 g/L enters at 5 L/min and the mixture leaves at 5 L/min. When does it hold 100 g of salt?",
   "s": [
    "$A′ = 10 − A/20$, A(0) = 0: $A = 200(1 − e^{−t/20})$.",
    "$e^{−t/20} = ½$: $t = 20 ln 2 ≈ 13.9$ min."
   ]
  }
 ],
 "code": [
  {
   "q": "Solve first-order equations exactly with SymPy.",
   "code": "import sympy as sp\nx = sp.symbols('x')\ny = sp.Function('y')\nb = sp.Eq(y(x).diff(x) + y(x),\n         x*y(x)**3)\nfor s in sp.dsolve(b):\n  print(s.rhs)\nl = sp.Eq(y(x).diff(x) + 2*y(x), 4)\nprint(sp.dsolve(l, ics={y(0): 0}))",
   "note": "The Bernoulli and linear exercises, solved by dsolve.",
   "out": "-sqrt(2)*sqrt(1/(C1*exp(2*x) + 2*x + 1))\nsqrt(2)*sqrt(1/(C1*exp(2*x) + 2*x + 1))\nEq(y(x), 2 - 2*exp(-2*x))"
  },
  {
   "q": "Check exactness and find the potential.",
   "code": "import sympy as sp\nx, y = sp.symbols('x y')\nM = 2*x*y + 3\nN = x**2 + 4*y\nprint(sp.diff(M, y) == sp.diff(N, x))\nphi = sp.integrate(M, x)\ng = sp.integrate(N - sp.diff(phi, y), y)\nprint(sp.expand(phi + g))",
   "note": "φ = x²y + 3x + 2y²: the solutions are φ = c.",
   "out": "True\nx**2*y + 3*x + 2*y**2"
  },
  {
   "q": "An RL current from the formula and by steps.",
   "code": "import numpy as np\nE, R, L, h = 12, 4, 2, 0.001\ni, t = 0.0, 0.0\nwhile t < 1.15:\n  i += h * (E - R*i) / L\n  t += h\nprint(round(i, 3))\nprint(round(3*(1 - np.exp(-2*1.15)), 3))",
   "note": "About 2.70 A both ways: 90% of the final 3 A.",
   "out": "2.701\n2.699"
  }
 ],
 "cuts": {
  "flow": [
   0,
   6,
   12,
   17,
   23
  ]
 }
};
