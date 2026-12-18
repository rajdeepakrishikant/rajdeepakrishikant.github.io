/* Chapter 4: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 4,
 "mix": true,
 "ready": {
  "know": [
   "Derivatives of one variable: chain and product rules",
   "Equations of planes",
   "Dot product"
  ],
  "q": [
   [
    "The derivative of $x^{2} sin x$ is",
    [
     "2x cos x",
     "x² cos x",
     "2x sin x",
     "2x sin x + x² cos x"
    ],
    3,
    "Product rule."
   ],
   [
    "The derivative of $e^{3x}$ is",
    [
     "3x e³ˣ",
     "e³ˣ/3",
     "3e³ˣ",
     "e³ˣ"
    ],
    2,
    "Chain rule."
   ],
   [
    "$(1, 2) · (2, −1)$ is",
    [
     "−2",
     "0",
     "4",
     "1"
    ],
    1,
    "2 − 2."
   ]
  ]
 },
 "origin": {
  "h": [
   "Euler and Clairaut worked with partial derivatives in the 1730s–40s; the curly ∂ was popularised by Jacobi in 1841.",
   "Lagrange introduced his multipliers in 1788 in the Mécanique analytique; Cauchy proposed gradient descent in 1847 to solve systems of equations."
  ],
  "use": [
   "Gradient descent and backpropagation in machine learning.",
   "Lagrange multipliers in economics (utility under a budget) and in support vector machines.",
   "Jacobians in robotics: joint speeds to hand velocity."
  ]
 },
 "watch": [
  [
   "$f_{x}$ treats y as a variable too",
   "y is a constant while differentiating in x."
  ],
  [
   "$∇f$ is a number",
   "It is a vector; its length is the largest rate of change."
  ],
  [
   "$D_{u}f = ∇f · u$ for any vector u",
   "Only for a unit vector; otherwise divide by |u|."
  ],
  [
   "$∇f = 0$ means a maximum or minimum",
   "It may be a saddle; check the Hessian."
  ],
  [
   "$det H = 0$ means a saddle",
   "The test says nothing then."
  ],
  [
   "At a constrained extreme $∇f = 0$",
   "Only $∇f = λ∇g$; ∇f need not vanish."
  ]
 ],
 "more": [
  {
   "t": "Newton’s method in several variables",
   "p": "Set the quadratic approximation’s gradient to 0: $H h = −∇f$. One step jumps to the minimum of the local bowl. It needs far fewer steps than gradient descent, but each step solves a linear system.",
   "e": "For a quadratic f, one Newton step lands exactly on the minimum."
  },
  {
   "t": "Learning rate and conditioning",
   "p": "On $f = x^{2} + 3y^{2}$ descent with step η multiplies x by $1 − 2η$ and y by $1 − 6η$. Steps must be below 1/3 to converge, yet x shrinks slowly: long thin valleys are slow. Momentum and Adam are cures.",
   "e": "The ratio of the Hessian’s eigenvalues, here 3, measures this."
  },
  {
   "t": "Implicit differentiation",
   "p": "On the curve $F(x, y) = 0$, the chain rule gives $F_{x} + F_{y} y′ = 0$, so $y′ = −F_{x}/F_{y}$ where $F_{y} ≠ 0$.",
   "r": [
    "Circle $x^{2} + y^{2} = 25$ at (3, 4):",
    "$y′ = −2x/2y = −3/4$."
   ]
  }
 ],
 "mcq": [
  [
   "For $f = x^{2}y$, $f_{x}(1, 3)$ is",
   [
    "1",
    "2",
    "6",
    "3"
   ],
   2,
   "2xy."
  ],
  [
   "The tangent plane to $z = xy$ at (1, 1, 1) is",
   [
    "z = x + y − 1",
    "z = x + y",
    "z = 1",
    "z = 2x + 2y"
   ],
   0,
   "f_x = f_y = 1."
  ],
  [
   "∇f is perpendicular to",
   [
    "the x-axis",
    "itself",
    "every direction",
    "the level curves"
   ],
   3,
   "Along a level curve f does not change."
  ],
  [
   "$u = x^{3} + x^{2}y$: $x u_{x} + y u_{y}$ equals",
   [
    "6u",
    "3u",
    "2u",
    "u"
   ],
   1,
   "Euler: homogeneous of degree 3."
  ],
  [
   "Errors of 1% in r and 2% in h give $V = πr^{2}h$ an error of about",
   [
    "4%",
    "3%",
    "2%",
    "5%"
   ],
   0,
   "2(1%) + 2%."
  ],
  [
   "$f = x^{2} − y^{2}$ at the origin has",
   [
    "a maximum",
    "no critical point",
    "a saddle",
    "a minimum"
   ],
   2,
   "det H = −4."
  ],
  [
   "$f = x^{4} + y^{4}$ at the origin: the Hessian test",
   [
    "shows a minimum",
    "shows a saddle",
    "shows a maximum",
    "gives no conclusion"
   ],
   3,
   "H = 0; yet it is a minimum."
  ],
  [
   "Maximize $x + y$ on $x^{2} + y^{2} = 2$: the answer is",
   [
    "1",
    "2",
    "√2",
    "4"
   ],
   1,
   "At (1, 1)."
  ]
 ],
 "think": [
  {
   "q": "Why is ∇f perpendicular to the level curve?",
   "a": "Along the curve r(t), f(r(t)) = c, so 0 = ∇f · r′: ∇f is perpendicular to every tangent direction."
  },
  {
   "q": "Why can gradient descent overshoot?",
   "a": "The gradient is only local: a large step can cross the valley and land higher than it started."
  },
  {
   "q": "Why does $f_{xy} = f_{yx}$ for nice functions?",
   "a": "Both are limits of the same double difference [f(x+h,y+k) − f(x+h,y) − f(x,y+k) + f(x,y)]/hk (Clairaut–Schwarz)."
  },
  {
   "q": "Why does $∇f = λ∇g$ hold at a constrained extreme?",
   "a": "If ∇f had a component along the curve g = c, moving that way would still raise or lower f."
  }
 ],
 "hard": [
  {
   "q": "Show that $f = xy/(x^{2} + y^{2})$, with f(0, 0) = 0, has partial derivatives at 0 but is not continuous there.",
   "s": [
    "On the axes f = 0, so $f_{x}(0, 0) = f_{y}(0, 0) = 0$.",
    "On y = x, f = ½: no limit at 0."
   ]
  },
  {
   "q": "If $u = tan^{−1}((x^{3} + y^{3})/(x − y))$, show that $x u_{x} + y u_{y} = sin 2u$.",
   "s": [
    "$tan u = (x^{3} + y^{3})/(x − y)$ is homogeneous of degree 2: $x(tan u)_{x} + y(tan u)_{y} = 2 tan u$.",
    "$sec^{2}u (x u_{x} + y u_{y}) = 2 tan u$, so $x u_{x} + y u_{y} = 2 sin u cos u = sin 2u$."
   ]
  },
  {
   "q": "Show that $f = (x^{2} + y^{2})e^{−(x^{2}+y^{2})}$ has a circle of maxima. Where, and what is the value?",
   "s": [
    "f = g(r²) with g(s) = s e^{−s}, largest at s = 1.",
    "All points with $x^{2} + y^{2} = 1$; f = 1/e."
   ]
  },
  {
   "q": "Fit $y = mx$ through (1, 2), (2, 3), (3, 7) by minimizing $E(m) = Σ(y_{i} − mx_{i})^{2}$.",
   "s": [
    "E′(m) = −2Σx_{i}(y_{i} − mx_{i}) = 0: $m = Σx_{i}y_{i}/Σx_{i}^{2}$.",
    "m = (2 + 6 + 21)/14 = 29/14."
   ]
  }
 ],
 "code": [
  {
   "q": "Partial derivatives and the Hessian with SymPy.",
   "code": "import sympy as sp\nx, y = sp.symbols('x y')\nf = x**3 - 3*x + y**2\ng = [sp.diff(f, v) for v in (x, y)]\nprint(sp.solve(g, [x, y]))\nH = sp.hessian(f, (x, y))\nprint(H.subs({x: 1, y: 0}).det())",
   "note": "det H = 12 > 0 at (1, 0): a minimum.",
   "out": "[(-1, 0), (1, 0)]\n12"
  },
  {
   "q": "Gradient descent on a valley.",
   "code": "import numpy as np\ngrad = lambda p: np.array([2*p[0], 6*p[1]])\nfor eta in (0.1, 0.3, 0.35):\n    p = np.array([1.6, 1.0])\n    for k in range(40):\n        p = p - eta * grad(p)\n    print(eta, np.round(p, 4))",
   "note": "η = 0.35 > 1/3 blows up along y.",
   "out": "0.1 [0.0002 0.    ]\n0.3 [0.     0.0001]\n0.35 [ 0.     45.2593]"
  },
  {
   "q": "A Lagrange problem with SciPy-free NumPy.",
   "code": "import numpy as np\nt = np.linspace(0, 2*np.pi, 100001)\nx, y = 2*np.cos(t), 2*np.sin(t)\nf = x * y\nk = f.argmax()\nprint(round(f[k], 4))\nprint(round(x[k], 3), round(y[k], 3))",
   "note": "Brute force agrees: max 2 at (√2, √2).",
   "out": "2.0\n1.414 1.414"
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
