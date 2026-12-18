/* Chapter 5: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 5,
 "mix": true,
 "ready": {
  "know": [
   "Definite integrals and substitution",
   "Polar coordinates",
   "Determinants of 2 × 2 matrices"
  ],
  "q": [
   [
    "$∫_{0}^{1} x^{2} dx$ is",
    [
     "1/2",
     "1",
     "2/3",
     "1/3"
    ],
    3,
    "x³/3."
   ],
   [
    "The point with r = 2, θ = π/2 is",
    [
     "(0, −2)",
     "(0, 2)",
     "(2, 0)",
     "(2, 2)"
    ],
    1,
    "(r cos θ, r sin θ)."
   ],
   [
    "$∫_{0}^{1} 2x e^{x^{2}} dx$ is",
    [
     "e − 1",
     "e",
     "1",
     "2e"
    ],
    0,
    "u = x²."
   ]
  ]
 },
 "origin": {
  "h": [
   "Cavalieri (1635) compared volumes by their slices; Euler wrote double integrals and changed variables in them around 1769.",
   "Fubini (1907) proved when the order may be swapped; Euler defined the Gamma function in 1729 to extend the factorial."
  ],
  "use": [
   "Probability: P(X, Y in R) = ∬ joint density; the normal distribution’s constant √(2π) comes from the Gaussian integral.",
   "Mechanics: mass, centre of mass, moment of inertia.",
   "Graphics: rendering integrates light over areas and solid angles."
  ]
 },
 "watch": [
  [
   "$dA = dr dθ$ in polar coordinates",
   "dA = r dr dθ."
  ],
  [
   "Swap the order by swapping the limits",
   "Redraw the region and read new limits."
  ],
  [
   "The inner limits are numbers",
   "They may depend on the outer variable."
  ],
  [
   "$|J|$ may be negative",
   "Use the absolute value of the determinant."
  ],
  [
   "$Γ(n) = n!$",
   "Γ(n) = (n − 1)!."
  ],
  [
   "$∫e^{−x^{2}} dx$ has an elementary antiderivative",
   "It does not; only the total over R is known exactly: √π."
  ]
 ],
 "more": [
  {
   "t": "Monte Carlo integration",
   "p": "Pick N random points in a box; the fraction falling in R, times the box’s volume, estimates the volume of R. The error shrinks like $1/√N$ in any dimension, which is why it wins in high dimensions.",
   "e": "Points in the square [−1, 1]²: the fraction inside the unit disc tends to π/4."
  },
  {
   "t": "Centre of mass",
   "p": "For a plate R with density δ: mass $m = ∬δ dA$, $x̄ = ∬xδ dA/m$, $ȳ = ∬yδ dA/m$. For a uniform half-disc of radius a, $ȳ = 4a/3π$.",
   "e": "The half-disc of radius 3 balances at height 4/π ≈ 1.27."
  },
  {
   "t": "The normal distribution",
   "p": "From $∫e^{−x^{2}} dx = √π$ with $x = t/√2$: $∫e^{−t^{2}/2} dt = √(2π)$. That is the constant in the bell curve $e^{−t^{2}/2}/√(2π)$.",
   "r": [
    "The total probability",
    "must be 1."
   ]
  }
 ],
 "mcq": [
  [
   "$∫_{0}^{1}∫_{0}^{2} xy dy dx$ is",
   [
    "4",
    "1",
    "2",
    "1/2"
   ],
   1,
   "(1/2)(2)."
  ],
  [
   "The area of the disc via polar integral is",
   [
    "∫₀^a∫₀^a r dr dθ",
    "∫₀^π∫₀^a r dr dθ",
    "∫₀^{2π}∫₀^a r dr dθ",
    "∫₀^{2π}∫₀^a dr dθ"
   ],
   2,
   "dA = r dr dθ."
  ],
  [
   "$∬_{R} 1 dA$ gives",
   [
    "the area of R",
    "the volume of R",
    "zero",
    "the perimeter"
   ],
   0,
   "Height 1."
  ],
  [
   "In spherical coordinates dV is",
   [
    "ρ dρ dφ dθ",
    "dρ dφ dθ",
    "ρ² dρ dφ dθ",
    "ρ² sin φ dρ dφ dθ"
   ],
   3,
   "The Jacobian."
  ],
  [
   "$x = u + v$, $y = u − v$ has |J| =",
   [
    "0",
    "½",
    "2",
    "1"
   ],
   2,
   "|−1 − 1|."
  ],
  [
   "$Γ(1/2)$ is",
   [
    "1",
    "√π",
    "π",
    "1/2"
   ],
   1,
   "The Gaussian integral."
  ],
  [
   "$d/dα ∫_{0}^{1} e^{αx} dx$ at α = 0 is",
   [
    "1",
    "0",
    "e",
    "1/2"
   ],
   3,
   "∫₀¹ x dx."
  ],
  [
   "$∫_{0}^{∞} x^{3}e^{−x} dx$ is",
   [
    "6",
    "3",
    "24",
    "1"
   ],
   0,
   "Γ(4) = 3!."
  ]
 ],
 "think": [
  {
   "q": "Why does the order of integration not matter for continuous f on a rectangle?",
   "a": "Both iterated integrals are limits of the same double sums, added row by row or column by column."
  },
  {
   "q": "Why does a polar cell have area about r dr dθ?",
   "a": "It is nearly a rectangle with radial side dr and arc r dθ."
  },
  {
   "q": "Why is the Jacobian an absolute value?",
   "a": "Area is positive; a map that reverses orientation still covers the same area."
  },
  {
   "q": "Why does squaring help with $∫e^{−x^{2}} dx$?",
   "a": "The square is a double integral of $e^{−(x^{2}+y^{2})}$, which depends only on r; polar coordinates bring in a factor r that makes it integrable."
  }
 ],
 "hard": [
  {
   "q": "Find the volume common to the cylinders $x^{2} + y^{2} ≤ 1$ and $x^{2} + z^{2} ≤ 1$.",
   "s": [
    "Slice at x: a square of side $2√(1 − x^{2})$, area $4(1 − x^{2})$.",
    "$∫_{−1}^{1} 4(1 − x^{2}) dx = 16/3$."
   ]
  },
  {
   "q": "Find $∬ e^{(x−y)/(x+y)} dA$ over the triangle with vertices (0, 0), (1, 0), (0, 1).",
   "s": [
    "u = x − y, v = x + y, |J| = ½: the region becomes 0 ≤ v ≤ 1, −v ≤ u ≤ v.",
    "$½∫_{0}^{1} v(e − 1/e) dv = (e − 1/e)/4$."
   ]
  },
  {
   "q": "Show that the volume of the n-dimensional ball grows then shrinks with n: $V_{n} = π^{n/2}/Γ(n/2 + 1)$. Which n gives the largest unit ball?",
   "s": [
    "V₁ = 2, V₂ = π, V₃ = 4π/3, V₄ = π²/2 ≈ 4.93, V₅ = 8π²/15 ≈ 5.26, V₆ = π³/6 ≈ 5.17.",
    "The largest is n = 5; then Γ grows faster than $π^{n/2}$."
   ]
  },
  {
   "q": "Evaluate $∫_{0}^{1} (x^{3} − 1)/ln x dx$ with a parameter.",
   "s": [
    "Put $F(α) = ∫_{0}^{1} (x^{α} − 1)/ln x dx$. Then $F′(α) = ∫_{0}^{1} x^{α} dx = 1/(α + 1)$ and F(0) = 0.",
    "$F(α) = ln(α + 1)$, so the integral is ln 4."
   ]
  }
 ],
 "code": [
  {
   "q": "A double integral two ways, exactly.",
   "code": "import sympy as sp\nx, y = sp.symbols('x y')\nf = x * y\nI = sp.integrate\nv1 = I(f, (y, x**2, x), (x, 0, 1))\nv2 = I(f, (x, y, sp.sqrt(y)), (y, 0, 1))\nprint(v1, v2)",
   "note": "The inner variable comes first in the list.",
   "out": "1/24 1/24"
  },
  {
   "q": "Monte Carlo for π.",
   "code": "import numpy as np\nrng = np.random.default_rng(1)\nfor n in (10**3, 10**5, 10**7):\n    p = rng.uniform(-1, 1, (n, 2))\n    k = (p**2).sum(axis=1) <= 1\n    print(n, 4 * k.mean())",
   "note": "Error about 1/√n.",
   "out": "1000 3.104\n100000 3.14336\n10000000 3.1410108"
  },
  {
   "q": "Gamma and Beta.",
   "code": "from math import gamma, pi, sqrt\nprint(gamma(5), gamma(0.5)**2, pi)\nprint(round(gamma(3.5), 4))\nB = gamma(3) * gamma(4) / gamma(7)\nprint(B, 1/60)",
   "note": "math.gamma is built in.",
   "out": "24.0 3.1415926535897927 3.141592653589793\n3.3234\n0.016666666666666666 0.016666666666666666"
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
