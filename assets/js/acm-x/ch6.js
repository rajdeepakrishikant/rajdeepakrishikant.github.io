/* Chapter 6: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 6,
 "mix": true,
 "ready": {
  "know": [
   "Derivatives of e^{x}, sin and cos",
   "Integration by substitution",
   "Eigenvalues of a 2 × 2 matrix (Chapter 1)"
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
    "The roots of $r^{2} + 4 = 0$ are",
    [
     "±4i",
     "±2i",
     "±2",
     "−4"
    ],
    1,
    "r² = −4."
   ]
  ]
 },
 "origin": {
  "h": [
   "Newton wrote “fluxional equations” in 1671 and solved them by power series; Leibniz and the Bernoullis found separation of variables and the linear first-order method in the 1690s.",
   "Euler (1743) solved constant-coefficient equations with e^{rx} and gave his stepping method in 1768; Runge (1895) and Kutta (1901) built the four-stage method still in every library."
  ],
  "use": [
   "Epidemics: the SIR model is a system of three first-order equations.",
   "Control engineering: a feedback loop is stable when its eigenvalues have negative real part.",
   "Neural ODEs in machine learning treat a network’s layers as steps of an ODE solver."
  ]
 },
 "watch": [
  [
   "Divide by y freely when separating",
   "You lose the solution y = 0; check equilibria separately."
  ],
  [
   "The integrating factor is e^{p}",
   "It is e^{∫p dx}, and the equation must first read y′ + p y = q."
  ],
  [
   "A double root gives Ae^{rx} + Be^{rx}",
   "That is one solution; the second is xe^{rx}."
  ],
  [
   "Guess y_{p} = a cos 2x for y″ + 4y = cos 2x",
   "cos 2x already solves y″ + 4y = 0: multiply the guess by x."
  ],
  [
   "Complex eigenvalues mean instability",
   "They mean rotation; stability depends on the sign of the real part."
  ],
  [
   "A smaller step always helps a little",
   "For stiff equations Euler is unstable until h is below a threshold."
  ]
 ],
 "more": [
  {
   "t": "The logistic equation",
   "p": "$y′ = ry(1 − y/K)$: growth that slows as y nears the capacity K. Separating gives $y = K/(1 + Ae^{−rt})$, the S-curve of populations, product adoption and epidemics.",
   "e": "With r = 1, K = 1, y(0) = ½: y = 1/(1 + e^{−t}), the sigmoid."
  },
  {
   "t": "Laplace transforms",
   "p": "$L[y](s) = ∫_{0}^{∞} e^{−st} y dt$ turns y′ into sY − y(0), so a linear ODE becomes algebra in s. Engineers read stability and resonance from the poles of Y(s).",
   "e": "y′ + 2y = 0, y(0) = 1: (s + 2)Y = 1, Y = 1/(s + 2), y = e^{−2t}."
  },
  {
   "t": "The matrix exponential",
   "p": "The solution of $x′ = Ax$ is $x = e^{At}x(0)$ with $e^{At} = I + At + (At)^{2}/2! + …$. If $A = PDP^{−1}$ then $e^{At} = Pe^{Dt}P^{−1}$: the eigenvalues of Chapter 1 at work.",
   "r": [
    "Every linear system",
    "is one exponential."
   ]
  }
 ],
 "mcq": [
  [
   "The order of $y″′ + y′ = x$ is",
   [
    "3",
    "1",
    "2",
    "4"
   ],
   0,
   "The highest derivative."
  ],
  [
   "$y′ = 2y$, $y(0) = 5$ gives $y(1)$ =",
   [
    "10",
    "e¹⁰",
    "5e",
    "5e²"
   ],
   3,
   "y = 5e^{2x}."
  ],
  [
   "The equilibria of $y′ = y² − 4$ are",
   [
    "0 and 4",
    "±4",
    "±2",
    "4"
   ],
   2,
   "y² = 4."
  ],
  [
   "$y″ − y = 0$ has solutions",
   [
    "Ae^{x}",
    "Ae^{x} + Be^{−x}",
    "A cos x + B sin x",
    "(A + Bx)e^{x}"
   ],
   1,
   "r = ±1."
  ],
  [
   "$y″ + 2y′ + y = 0$ is",
   [
    "critically damped",
    "underdamped",
    "overdamped",
    "undamped"
   ],
   0,
   "b² = 4c: double root −1."
  ],
  [
   "Undamped $y″ + 9y = cos ωt$ resonates at ω =",
   [
    "9",
    "1",
    "81",
    "3"
   ],
   3,
   "Natural frequency √9."
  ],
  [
   "$x′ = Ax$ with $tr A = 0$, $det A = 4$ has",
   [
    "a stable spiral",
    "a node",
    "a centre",
    "a saddle"
   ],
   2,
   "λ = ±2i."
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
   "q": "Why does every solution of y′ = 2 − y tend to 2?",
   "a": "The gap u = y − 2 satisfies u′ = −u, so u = u(0)e^{−x} → 0."
  },
  {
   "q": "Why does a second-order equation need two initial values?",
   "a": "Its general solution has two free constants, A and B; position and velocity fix both."
  },
  {
   "q": "Why does damping keep resonance finite?",
   "a": "The term c²ω² in the denominator never vanishes when c > 0, so the amplitude stays finite at every ω."
  },
  {
   "q": "Why is RK4 so much better than Euler for the same work?",
   "a": "Its four slope samples cancel the error terms up to h⁴ in each step; Euler cancels only up to h."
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
   "q": "Solve $y″ + y = sec x$ on $(−π/2, π/2)$ by variation of parameters.",
   "s": [
    "y_p = u₁cos x + u₂sin x with u₁′ = −tan x, u₂′ = 1.",
    "y_p = cos x ln(cos x) + x sin x."
   ]
  },
  {
   "q": "For $x′ = Ax$, $A$ with rows (0, 1), (−k, −c), show that the origin is stable exactly when c > 0 and k > 0.",
   "s": [
    "tr A = −c, det A = k.",
    "Both eigenvalues have negative real part iff tr < 0 and det > 0."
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
   "q": "Solve an ODE exactly with SymPy.",
   "code": "import sympy as sp\nx = sp.symbols('x')\ny = sp.Function('y')\node = y(x).diff(x, 2) + 2*y(x).diff(x)\node = ode + 5*y(x)\nsol = sp.dsolve(ode, y(x),\n  ics={y(0): 0, y(x).diff(x).subs(x, 0): 2})\nprint(sol)",
   "note": "y = e^{−x} sin 2x, as in the exercise.",
   "out": "Eq(y(x), exp(-x)*sin(2*x))"
  },
  {
   "q": "Euler and RK4 side by side.",
   "code": "import numpy as np\nf = lambda t, y: y\ndef euler(h):\n  y = 1.0\n  for i in range(round(2/h)):\n    y += h*f(i*h, y)\n  return y\ndef rk4(h):\n  y, t = 1.0, 0.0\n  for i in range(round(2/h)):\n    k1 = f(t, y)\n    k2 = f(t + h/2, y + h/2*k1)\n    k3 = f(t + h/2, y + h/2*k2)\n    k4 = f(t + h, y + h*k3)\n    y += h/6*(k1 + 2*k2 + 2*k3 + k4)\n    t += h\n  return y\nfor h in (0.1, 0.05):\n  print(h, abs(euler(h) - np.e**2),\n        abs(rk4(h) - np.e**2))",
   "note": "Halving h halves Euler’s error and divides RK4’s by about 16.",
   "out": "0.1 0.6615561496050484 1.133155510846251e-05\n0.05 0.34906738680600125 7.383000637517512e-07"
  },
  {
   "q": "A system through the matrix exponential.",
   "code": "import numpy as np\nA = np.array([[1., 2.], [2., 1.]])\nlam, P = np.linalg.eigh(A)\nt = 1.0\nE = P @ np.diag(np.exp(lam*t)) @ P.T\nx = E @ np.array([2., 0.])\nexact = np.exp(3*t)*np.array([1, 1]) \\\n  + np.exp(-t)*np.array([1, -1])\nprint(np.allclose(x, exact))",
   "note": "e^{At}x(0) from the eigenvectors.",
   "out": "True"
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
