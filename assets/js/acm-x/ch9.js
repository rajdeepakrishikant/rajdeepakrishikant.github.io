/* Chapter 9: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 9,
 "mix": true,
 "ready": {
  "know": [
   "Derivatives and the tangent line",
   "The definite integral as an area",
   "Solving a linear system (Chapter 1)"
  ],
  "q": [
   [
    "The tangent to $y = x^{2}$ at x = 1 meets the x-axis at",
    [
     "0",
     "2",
     "1/2",
     "1"
    ],
    2,
    "y = 2x − 1."
   ],
   [
    "$∫_{0}^{2} x dx$ is",
    [
     "1/2",
     "2",
     "4",
     "1"
    ],
    1,
    "A triangle of base 2, height 2."
   ],
   [
    "$f(1) < 0 < f(2)$ for continuous f means",
    [
     "f is increasing",
     "f(1.5) = 0",
     "no root in (1, 2)",
     "a root lies in (1, 2)"
    ],
    3,
    "Intermediate value theorem."
   ]
  ]
 },
 "origin": {
  "h": [
   "Newton described his root method in 1669 and Raphson simplified it in 1690; Simpson’s rule (1743) was known to Cavalieri a century earlier.",
   "Gauss used iteration for least-squares systems in 1823 and Seidel published his version in 1874; Runge and Kutta gave the four-stage method in 1895–1901."
  ],
  "use": [
   "Every calculator and processor finds square roots and reciprocals by Newton steps.",
   "Engineering simulation solves millions of equations by iteration.",
   "Spacecraft trajectories and weather forecasts are stepped with Runge–Kutta methods."
  ]
 },
 "watch": [
  [
   "Newton always converges",
   "It can cycle or diverge from a poor start, and fails where f′ = 0."
  ],
  [
   "Bisection needs a formula for f′",
   "It needs only signs of f, which is why it never fails once bracketed."
  ],
  [
   "More interpolation points always help",
   "With equal spacing, high degree can wiggle badly (Runge)."
  ],
  [
   "Simpson works with any number of strips",
   "The 1/3 rule needs an even number of strips."
  ],
  [
   "Gauss–Seidel converges for every system",
   "Make the matrix diagonally dominant first, by reordering."
  ],
  [
   "A smaller step always helps a little",
   "For stiff equations Euler is unstable until h is below a threshold."
  ]
 ],
 "more": [
  {
   "t": "The secant method",
   "p": "Replace f′ in Newton by the slope through the last two points: $x_{n+1} = x_{n} − f(x_{n})(x_{n} − x_{n−1})/(f(x_{n}) − f(x_{n−1}))$. No derivative needed; the order of convergence is the golden ratio 1.618.",
   "e": "For x² − 2 from 1 and 2: 1.333, 1.4, 1.41463, 1.41421."
  },
  {
   "t": "Gaussian quadrature",
   "p": "Choose the sample points as well as the weights: n points then integrate polynomials of degree 2n − 1 exactly. Two points ±1/√3 on [−1, 1] already integrate every cubic.",
   "e": "∫₋₁¹ x² dx: (1/3 + 1/3) = 2/3, exact."
  },
  {
   "t": "Floating-point error",
   "p": "Computers keep about 16 significant digits. Subtracting nearly equal numbers loses digits, and a step h that is too small in a difference quotient makes rounding error win over truncation error.",
   "r": [
    "Too large an h: truncation.",
    "Too small an h: rounding."
   ]
  }
 ],
 "mcq": [
  [
   "Bisection on an interval of length 1 needs, for error below 0.001,",
   [
    "3 steps",
    "100 steps",
    "1000 steps",
    "10 steps"
   ],
   3,
   "2¹⁰ = 1024."
  ],
  [
   "Newton for $f(x) = x^{2} − a$ is",
   [
    "$(x − a/x)/2$",
    "$x^{2} − a$",
    "$(x + a/x)/2$",
    "$x − a/x$"
   ],
   2,
   "x − (x² − a)/(2x)."
  ],
  [
   "Through 4 points with distinct x passes a unique polynomial of degree at most",
   [
    "3",
    "4",
    "2",
    "1"
   ],
   0,
   "n + 1 points, degree n."
  ],
  [
   "$Δ^{2}$ of $y = x^{2}$ with h = 1 is",
   [
    "0",
    "2",
    "1",
    "2x"
   ],
   1,
   "(x + 2)² − 2(x + 1)² + x²."
  ],
  [
   "The trapezoidal rule is exact for",
   [
    "parabolas",
    "cubics",
    "all polynomials",
    "straight lines"
   ],
   3,
   "Its error involves f″."
  ],
  [
   "Simpson’s rule is exact for polynomials up to degree",
   [
    "3",
    "2",
    "4",
    "1"
   ],
   0,
   "The cubic error cancels."
  ],
  [
   "Gauss–Seidel converges for",
   [
    "a singular matrix",
    "only diagonal matrices",
    "a diagonally dominant matrix",
    "any matrix"
   ],
   2,
   "A sufficient condition."
  ],
  [
   "One Euler step, $h = 0.1$, for $y′ = y$, $y(0) = 1$ gives",
   [
    "1.01",
    "1.1",
    "1.105",
    "e^{0.1}"
   ],
   1,
   "1 + 0.1 · 1."
  ]
 ],
 "think": [
  {
   "q": "Why does Newton’s method double the correct digits each step near a simple root?",
   "a": "Taylor: $e_{n+1} ≈ (f″/(2f′))e_{n}^{2}$. An error of 10⁻³ becomes about 10⁻⁶."
  },
  {
   "q": "Why is the trapezoidal rule too large for a convex function?",
   "a": "Each chord lies above a curve that bends upward, so every trapezoid covers a little extra."
  },
  {
   "q": "Why does diagonal dominance make Gauss–Seidel converge?",
   "a": "Each update divides by the large diagonal entry, so the error of the new value is a fraction (less than 1) of the old errors."
  },
  {
   "q": "Why is RK4 so much better than Euler for the same work?",
   "a": "Its four slope samples cancel the error terms up to h⁴ in each step; Euler cancels only up to h."
  }
 ],
 "hard": [
  {
   "q": "Show that Newton for $f(x) = x^{1/3}$ diverges from every $x_{0} ≠ 0$.",
   "s": [
    "$f/f′ = x^{1/3}/(x^{−2/3}/3) = 3x$, so $x_{n+1} = x_{n} − 3x_{n} = −2x_{n}$.",
    "Each step doubles the distance from the root 0 and flips the side."
   ]
  },
  {
   "q": "Derive Simpson’s rule by integrating the parabola through $(−h, y_{0})$, $(0, y_{1})$, $(h, y_{2})$.",
   "s": [
    "Write $p = a + bx + cx^{2}$: $∫_{−h}^{h} p = 2ah + 2ch^{3}/3$, with $a = y_{1}$ and $2ch^{2} = y_{0} − 2y_{1} + y_{2}$.",
    "So $∫ = 2hy_{1} + (h/3)(y_{0} − 2y_{1} + y_{2}) = (h/3)(y_{0} + 4y_{1} + y_{2})$."
   ]
  },
  {
   "q": "Use Newton’s backward formula on (1, 1), (2, 8), (3, 27), (4, 64) to estimate y(3.5).",
   "s": [
    "∇y₃ = 37, ∇²y₃ = 18, ∇³y₃ = 6; u = (3.5 − 4)/1 = −0.5.",
    "$64 + (−0.5)(37) + (−0.5)(0.5)(18)/2 + (−0.5)(0.5)(1.5)(6)/6 = 42.875 = 3.5^{3}$, exact for a cubic."
   ]
  },
  {
   "q": "Show that Euler for $y′ = λy$ gives $y_{n} = (1 + hλ)^{n}$ and find the limit as $h → 0$ with $nh = t$.",
   "s": [
    "Each step multiplies by 1 + hλ.",
    "(1 + λt/n)^{n} → e^{λt}: Euler converges to the exact solution."
   ]
  }
 ],
 "code": [
  {
   "q": "Bisection and Newton side by side.",
   "code": "f = lambda x: x**3 - x - 1\ndf = lambda x: 3*x**2 - 1\na, b = 1.0, 2.0\nfor _ in range(30):\n  c = (a + b) / 2\n  if f(a) * f(c) <= 0: b = c\n  else: a = c\nx = 1.5\nfor _ in range(5):\n  x -= f(x) / df(x)\nprint(round(a, 6), round(x, 6))",
   "note": "30 bisections and 5 Newton steps reach the same 1.324718.",
   "out": "1.324718 1.324718"
  },
  {
   "q": "Trapezoidal and Simpson with NumPy.",
   "code": "import numpy as np\nx = np.linspace(0, 1, 5)\ny = 1 / (1 + x**2)\nh = x[1] - x[0]\nT = h/2*(y[0] + 2*y[1:-1].sum() + y[-1])\nS = h/3*(y[0] + 4*y[1:-1:2].sum()\n         + 2*y[2:-1:2].sum() + y[-1])\nprint(round(4*T, 5), round(4*S, 5))",
   "note": "Four strips: 3.13118 and 3.14157 against π = 3.14159.",
   "out": "3.13118 3.14157"
  },
  {
   "q": "Gauss–Seidel for three equations.",
   "code": "import numpy as np\nA = np.array([[10., 1, 1], [1, 10, 1],\n              [1, 1, 10]])\nb = np.array([12., 12, 12])\nx = np.zeros(3)\nfor k in range(6):\n  for i in range(3):\n    s = A[i] @ x - A[i, i] * x[i]\n    x[i] = (b[i] - s) / A[i, i]\nprint(np.round(x, 6))",
   "note": "Six sweeps give (1, 1, 1) to six places.",
   "out": "[1. 1. 1.]"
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
