/* Chapter 8: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 8,
 "mix": true,
 "ready": {
  "know": [
   "Roots of polynomials, including complex roots",
   "First-order linear equations (Chapter 7)",
   "Eigenvalues of a 2 × 2 matrix (Chapter 2)"
  ],
  "q": [
   [
    "The roots of $m^{2} + 4 = 0$ are",
    [
     "±2i",
     "±2",
     "−4",
     "±4i"
    ],
    0,
    "m² = −4."
   ],
   [
    "$d/dx (x e^{2x})$ is",
    [
     "2e^{2x}",
     "(1 + 2x)e^{2x}",
     "2xe^{2x}",
     "e^{2x}"
    ],
    1,
    "Product rule."
   ],
   [
    "$∫ x e^{x} dx$ is",
    [
     "xe^{x} + C",
     "x²e^{x}/2 + C",
     "(x + 1)e^{x} + C",
     "(x − 1)e^{x} + C"
    ],
    3,
    "By parts."
   ]
  ]
 },
 "origin": {
  "h": [
   "Euler (1743) solved constant-coefficient equations with e^{mx}, including repeated and complex roots; Lagrange invented variation of parameters in 1774 while studying planetary orbits.",
   "Boole and Heaviside in the 1800s treated D = d/dx as an algebraic symbol; Heaviside’s operator calculus for telegraph circuits became the Laplace transform."
  ],
  "use": [
   "Car suspensions and building dampers are designed to be critically damped.",
   "Radio tuning is resonance in an LCR circuit.",
   "Coupled equations model predator and prey, and two masses on springs."
  ]
 },
 "watch": [
  [
   "A double root gives Ae^{mx} + Be^{mx}",
   "That is one solution; the second is xe^{mx}."
  ],
  [
   "1/f(D) e^{ax} = e^{ax}/f(a) always",
   "Not when f(a) = 0: then xe^{ax}/f′(a)."
  ],
  [
   "For sin ax put D = −a²",
   "Put D² = −a²; odd powers of D stay, so rationalise."
  ],
  [
   "The general solution is the PI",
   "Add the CF with its free constants, then use the initial values."
  ],
  [
   "Variation of parameters needs r on the right of y″ + py′ + qy",
   "Yes: divide by the coefficient of y″ first."
  ],
  [
   "Cauchy–Euler: put x = e^{t} and xy′ = y′",
   "xy′ = dy/dt, but x²y″ = D(D − 1)y, not D²y."
  ]
 ],
 "more": [
  {
   "t": "The Wronskian and independence",
   "p": "Solutions $y_{1}, y_{2}$ of $y″ + py′ + qy = 0$ are independent exactly when $W = y_{1}y_{2}′ − y_{2}y_{1}′ ≠ 0$. Abel: $W = Ce^{−∫p dx}$, so W is either never 0 or always 0.",
   "e": "W(cos x, sin x) = 1; W(e^{x}, 2e^{x}) = 0."
  },
  {
   "t": "Undetermined coefficients",
   "p": "For X a polynomial, exponential, sine or cosine, guess $y_{p}$ of the same form with unknown coefficients and match. If the guess lies in the CF, multiply it by x. It gives the same answers as the operator rules.",
   "e": "y″ − y = 2x: try ax + b, get −ax − b = 2x, so y_p = −2x."
  },
  {
   "t": "Laplace transforms",
   "p": "$L[y](s) = ∫_{0}^{∞} e^{−st}y dt$ turns $y″$ into $s^{2}Y − sy(0) − y′(0)$, so the equation and its initial values become algebra in s. Engineers read resonance from the poles of Y(s).",
   "r": [
    "Derivatives become powers of s,",
    "initial values come built in."
   ]
  }
 ],
 "mcq": [
  [
   "The order of $y″′ + y′ = x$ is",
   [
    "2",
    "4",
    "3",
    "1"
   ],
   2,
   "The highest derivative."
  ],
  [
   "$(D − 2)^{2}y = 0$ has solutions",
   [
    "(A + Bx)e^{2x}",
    "Ae^{2x} + Be^{−2x}",
    "Ae^{2x}",
    "A cos 2x + B sin 2x"
   ],
   0,
   "A double root."
  ],
  [
   "$y″ + 2y′ + y = 0$ is",
   [
    "undamped",
    "critically damped",
    "underdamped",
    "overdamped"
   ],
   1,
   "Double root −1."
  ],
  [
   "$(1/(D − 1)) e^{x}$ is",
   [
    "e^{x}",
    "e^{x}/2",
    "0",
    "xe^{x}"
   ],
   3,
   "f(1) = 0, f′ = 1."
  ],
  [
   "$(1/(D^{2} + 4)) sin x$ is",
   [
    "−(sin x)/3",
    "x sin x",
    "(sin x)/3",
    "(sin x)/5"
   ],
   2,
   "D² → −1: 1/3."
  ],
  [
   "$x^{2}y″ + xy′ − y = 0$ has solutions",
   [
    "Ae^{x} + Be^{−x}",
    "A cos x + B sin x",
    "Ax + Bx ln x",
    "Ax + B/x"
   ],
   3,
   "m² − 1 = 0."
  ],
  [
   "Undamped $y″ + 9y = cos ωt$ resonates at ω =",
   [
    "3",
    "9",
    "1",
    "81"
   ],
   0,
   "Natural frequency √9."
  ],
  [
   "$x′ = Ax$ with $tr A = 0$, $det A = 4$ has",
   [
    "a node",
    "a centre",
    "a saddle",
    "a stable spiral"
   ],
   1,
   "λ = ±2i."
  ]
 ],
 "think": [
  {
   "q": "Why does a second-order equation need two initial values?",
   "a": "Its general solution has two free constants, A and B; position and velocity fix both."
  },
  {
   "q": "Why is the general solution CF + PI?",
   "a": "If y and $y_{p}$ both solve f(D)y = X, then $f(D)(y − y_{p}) = 0$: the difference is in the CF."
  },
  {
   "q": "Why does damping keep resonance finite?",
   "a": "The term c²ω² in the denominator never vanishes when c > 0, so the amplitude stays finite at every ω."
  },
  {
   "q": "Why does x = e^{t} remove the variable coefficients in Cauchy–Euler equations?",
   "a": "x d/dx = d/dt, so $x^{k}d^{k}/dx^{k}$ is a polynomial in d/dt: the powers of x cancel exactly."
  }
 ],
 "hard": [
  {
   "q": "Solve $y″ + y = sec x$ on $(−π/2, π/2)$ by variation of parameters.",
   "s": [
    "W = 1: u₁′ = −tan x, u₂′ = 1, so u₁ = ln(cos x), u₂ = x.",
    "y = A cos x + B sin x + cos x ln(cos x) + x sin x."
   ]
  },
  {
   "q": "Find the particular integral of $(D^{2} + 1)y = x sin x$.",
   "s": [
    "x sin x is the imaginary part of $xe^{ix}$; shift: $e^{ix}(1/(D^{2} + 2iD))x = e^{ix}(1/(2iD))(1 + iD/2)x$.",
    "$= e^{ix}(x^{2}/(4i) + x/4)$; imaginary part: $y_{p} = −(x^{2}/4)cos x + (x/4) sin x$."
   ]
  },
  {
   "q": "Solve the Legendre equation $(2x + 1)^{2}y″ − 2(2x + 1)y′ − 12y = 0$.",
   "s": [
    "$2x + 1 = e^{t}$: $4D(D − 1)y − 4Dy − 12y = 0$, i.e. $D^{2} − 2D − 3 = 0$, m = 3, −1.",
    "$y = A(2x + 1)^{3} + B/(2x + 1)$."
   ]
  },
  {
   "q": "Solve $Dx + y = sin t$, $x + Dy = cos t$, with x(0) = 2, y(0) = 0.",
   "s": [
    "Apply D to the first and subtract the second: $(D^{2} − 1)x = cos t − cos t = 0$, so $x = Ae^{t} + Be^{−t}$.",
    "Then $y = sin t − x′ = sin t − Ae^{t} + Be^{−t}$; the initial values give A = B = 1: x = 2 cosh t, y = sin t − 2 sinh t."
   ]
  }
 ],
 "code": [
  {
   "q": "Solve an ODE exactly with SymPy.",
   "code": "import sympy as sp\nx = sp.symbols('x')\ny = sp.Function('y')\node = y(x).diff(x, 2) + y(x)\nr = sp.dsolve(sp.Eq(ode, sp.sec(x)))\nprint(r.rhs)",
   "note": "C₁, C₂ and the sec x answer of variation of parameters.",
   "out": "(C1 + x)*sin(x) + (C2 + log(cos(x)))*cos(x)"
  },
  {
   "q": "Variation of parameters, step by step.",
   "code": "import sympy as sp\nx = sp.symbols('x')\ny1, y2, r = sp.exp(x), x*sp.exp(x), \\\n  sp.exp(x)/x\nW = sp.simplify(y1*sp.diff(y2, x)\n                - y2*sp.diff(y1, x))\nu1 = sp.integrate(-y2*r/W, x)\nu2 = sp.integrate(y1*r/W, x)\nprint(W, u1, u2)\nprint(sp.simplify(u1*y1 + u2*y2))",
   "note": "W = e^{2x}, u₁ = −x, u₂ = ln x.",
   "out": "exp(2*x) -x log(x)\nx*(log(x) - 1)*exp(x)"
  },
  {
   "q": "Resonance curve of an LCR circuit.",
   "code": "import numpy as np\nL, R, C = 1.0, 0.5, 0.25\nw = np.linspace(0.5, 4, 351)\nA = 1/np.sqrt((1/C - L*w**2)**2\n             + (R*w)**2)\nprint(round(w[A.argmax()], 2))\nprint(round(1/np.sqrt(L*C), 2))",
   "note": "The peak sits just below the natural frequency 1/√(LC) = 2.",
   "out": "1.97\n2.0"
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
