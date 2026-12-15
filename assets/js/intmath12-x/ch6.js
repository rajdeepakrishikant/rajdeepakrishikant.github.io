/* Chapter 6: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 6,
 "ready": {
  "know": [
   "Derivatives, the chain rule and second derivatives (Chapter 5)",
   "Solving quadratic equations and inequalities (Class XI)",
   "Areas and volumes of simple solids"
  ],
  "q": [
   [
    "The derivative of $x^{3} − 3x$ is",
    [
     "$3x^{2}$",
     "$3x^{2} − 3$",
     "$x^{2} − 3$",
     "$3x − 3$"
    ],
    1,
    "Term by term."
   ],
   [
    "$x^{2} − 3x + 2 < 0$ when",
    [
     "$x < 1$",
     "$1 < x < 2$",
     "$x > 2$",
     "never"
    ],
    1,
    "$(x − 1)(x − 2)$ is negative between its roots."
   ],
   [
    "The volume of a cone of radius r and height h is",
    [
     "$πr^{2}h$",
     "$(1/3)πr^{2}h$",
     "$(4/3)πr^{3}$",
     "$2πrh$"
    ],
    1,
    "A third of the cylinder."
   ]
  ]
 },
 "origin": {
  "h": [
   "Pierre de Fermat, around 1636, found maxima and minima by noticing that near a peak a small change in x hardly changes the value: the idea behind setting $f′(x) = 0$. Isaac Newton thought of derivatives as rates, which he called fluxions, of quantities flowing in time.",
   "In 1696 Johann Bernoulli challenged mathematicians to find the curve down which a bead slides fastest. The solvers, among them Newton and Leibniz, opened the way to optimising whole curves, not just numbers."
  ],
  "use": [
   "Businesses set production where marginal cost equals marginal revenue, the point of greatest profit.",
   "Pharmacologists use rates of change to find how fast a drug’s concentration in the blood rises and falls.",
   "Cans and cartons are shaped to hold a given volume with the least material: an optimisation problem."
  ]
 },
 "watch": [
  [
   "$f′(c) = 0$ means c is a maximum or minimum",
   "$x^{3}$ at 0 is neither: f′ must change sign."
  ],
  [
   "Every extreme has $f′(c) = 0$",
   "$|x|$ has its minimum at 0, where f′ does not exist. Check such points too."
  ],
  [
   "The local maximum is the largest value",
   "A local maximum can be smaller than a local minimum elsewhere, and smaller than the value at an end point."
  ],
  [
   "On $[a, b]$, critical points are enough",
   "The end points must be compared as well."
  ],
  [
   "$f″(c) = 0$ means no extreme",
   "The test is silent: $x^{4}$ has a minimum at 0 with $f″(0) = 0$."
  ],
  [
   "Related rates: substitute, then differentiate",
   "Differentiate first, then substitute the values: a value fixed too early loses its rate."
  ]
 ],
 "more": [
  {
   "t": "Tangents and normals",
   "p": "The tangent to $y = f(x)$ at $(x_{0}, y_{0})$ is $y − y_{0} = f′(x_{0})(x − x_{0})$. The normal is the line through the same point perpendicular to it, with slope $−1/f′(x_{0})$.",
   "e": "For $y = x^{2}$ at $(1, 1)$: tangent $y = 2x − 1$, normal $y = −x/2 + 3/2$."
  },
  {
   "t": "Approximation",
   "p": "Near a point, a curve is close to its tangent: $f(a + h) ≈ f(a) + h f′(a)$ for small h.",
   "r": [
    "$√25.3 ≈ 5 + 0.3/10 = 5.03$.",
    "With $f(x) = √x$, $f′(25) = 1/10$."
   ],
   "e": "The true value is 5.0299…"
  },
  {
   "t": "Newton’s method",
   "p": "To solve $f(x) = 0$, follow the tangent at a guess $x_{0}$ down to the axis: $x_{1} = x_{0} − f(x_{0})/f′(x_{0})$. Repeat; the guesses usually close in very fast.",
   "e": "For $x^{2} = 2$ from 1: 1.5, 1.41667, 1.41421…"
  }
 ],
 "mcq": [
  [
   "The radius of a circle grows at 3 cm/s. When $r = 10$, its area grows at",
   [
    "$30π$",
    "$60π$",
    "$20π$",
    "$100π$"
   ],
   1,
   "$2π · 10 · 3$."
  ],
  [
   "$f(x) = x^{3} + x$ is",
   [
    "decreasing on R",
    "increasing on R",
    "increasing only for x > 0",
    "neither"
   ],
   1,
   "$f′ = 3x^{2} + 1 > 0$."
  ],
  [
   "$f(x) = x^{2} − 6x$ is decreasing on",
   [
    "$(3, ∞)$",
    "$(−∞, 3)$",
    "$(0, 6)$",
    "$(−3, 3)$"
   ],
   1,
   "$2x − 6 < 0$."
  ],
  [
   "The critical points of $x^{3} − 12x$ are",
   [
    "$±2$",
    "$±4$",
    "0 and 12",
    "$±√12$"
   ],
   0,
   "$3x^{2} − 12 = 0$."
  ],
  [
   "$f(x) = x^{3} − 12x$ has a local maximum at",
   [
    "$x = 2$",
    "$x = −2$",
    "$x = 0$",
    "none"
   ],
   1,
   "$f″(−2) = −12 < 0$."
  ],
  [
   "The minimum value of $x^{2} + 4x + 7$ is",
   [
    "7",
    "3",
    "4",
    "−2"
   ],
   1,
   "At $x = −2$."
  ],
  [
   "The absolute minimum of $x^{2}$ on $[1, 3]$ is",
   [
    "0",
    "1",
    "9",
    "3"
   ],
   1,
   "f increases on [1, 3]: least at the left end."
  ],
  [
   "Two numbers add to 10. Their largest product is",
   [
    "20",
    "24",
    "25",
    "100"
   ],
   2,
   "$5 × 5$."
  ]
 ],
 "think": [
  {
   "q": "Can a function have a local maximum that is smaller than one of its local minima?",
   "a": "Yes. $x + 1/x$ has a local maximum −2 at $x = −1$ and a local minimum 2 at $x = 1$."
  },
  {
   "q": "Why must a continuous function on $[a, b]$ reach a largest value, but need not on $(a, b)$?",
   "a": "On $(0, 1)$, $f(x) = x$ comes as close to 1 as we like but never reaches it. Closing the interval adds the end points, where it can."
  },
  {
   "q": "If $f′(x) > 0$ for all $x ≠ 0$ and f is continuous, must f be increasing on R?",
   "a": "Yes: f rises on $(−∞, 0]$ and on $[0, ∞)$, and the two pieces meet at $f(0)$. Example: $x^{3}$."
  },
  {
   "q": "A square sheet has side 18. What cut x gives the largest open box?",
   "s": [
    "$V = x(18 − 2x)^{2}$.",
    "$V′ = (18 − 2x)(18 − 6x) = 0$ at $x = 3$ (or 9, where V = 0).",
    "Largest box: $x = 3$, $V = 3 · 144 = 432$."
   ]
  }
 ],
 "hard": [
  {
   "q": "A man 2 m tall walks away from a 6 m lamp post at 5 km/h. How fast does his shadow lengthen?",
   "s": [
    "Shadow s, distance x: similar triangles give $s/2 = (x + s)/6$, so $s = x/2$.",
    "$ds/dt = (1/2) dx/dt = 2.5$ km/h."
   ]
  },
  {
   "q": "Find the intervals where $f(x) = sin x + cos x$, $0 ≤ x ≤ 2π$, increases.",
   "s": [
    "$f′ = cos x − sin x = √2 cos(x + π/4)$.",
    "$f′ > 0$ on $[0, π/4)$ and $(5π/4, 2π]$."
   ]
  },
  {
   "q": "Find the point on $y^{2} = 4x$ nearest to $(2, 1)$.",
   "s": [
    "A point $(t^{2}, 2t)$: $D = (t^{2} − 2)^{2} + (2t − 1)^{2}$.",
    "$D′ = 4t^{3} − 4t − 4 = 0$, i.e. $t^{3} − t − 1 = 0$, $t ≈ 1.325$.",
    "Nearest point about $(1.76, 2.65)$."
   ]
  },
  {
   "q": "Show that the right circular cylinder of given surface area and largest volume has height equal to the diameter.",
   "s": [
    "$S = 2πr^{2} + 2πrh$ fixed, so $h = (S − 2πr^{2})/(2πr)$.",
    "$V = πr^{2}h = (Sr − 2πr^{3})/2$; $V′ = (S − 6πr^{2})/2 = 0$ gives $S = 6πr^{2}$.",
    "Then $h = 4πr^{2}/(2πr) = 2r$."
   ]
  },
  {
   "q": "Find the absolute maximum of $f(x) = 4x − x^{2}/2$ on $[−2, 4.5]$.",
   "s": [
    "$f′ = 4 − x = 0$ at $x = 4$.",
    "$f(−2) = −10$, $f(4) = 8$, $f(4.5) = 7.875$.",
    "Maximum 8 at $x = 4$."
   ]
  },
  {
   "q": "Show that $sin x < x$ for $x > 0$.",
   "s": [
    "Let $g(x) = x − sin x$; $g′ = 1 − cos x ≥ 0$, zero only at isolated points.",
    "So g is strictly increasing and $g(x) > g(0) = 0$ for $x > 0$."
   ]
  }
 ],
 "code": [
  {
   "q": "Find where a function rises and falls from the sign of its derivative.",
   "code": "def df(x):\n    return 6 * (x - 1) * (x - 2)\n\nfor a, b in [(-1, 1), (1, 2), (2, 4)]:\n    m = (a + b) / 2\n    trend = 'rises' if df(m) > 0 else 'falls'\n    print(a, b, trend)",
   "note": "One test point per interval decides the sign there.",
   "out": "-1 1 rises\n1 2 falls\n2 4 rises"
  },
  {
   "q": "Search for the largest box by trying many cuts.",
   "code": "best = (0, 0)\nfor k in range(1, 600):\n    x = k / 100\n    v = x * (12 - 2 * x) ** 2\n    if v > best[1]:\n        best = (x, v)\nprint(best)",
   "note": "The search agrees with calculus: x = 2, V = 128.",
   "out": "(2.0, 128.0)"
  },
  {
   "q": "Newton’s method for the square root of 2.",
   "code": "x = 1.0\nfor _ in range(5):\n    x = x - (x * x - 2) / (2 * x)\n    print(x)",
   "note": "The number of correct digits roughly doubles each step.",
   "out": "1.5\n1.4166666666666667\n1.4142156862745099\n1.4142135623746899\n1.4142135623730951"
  }
 ],
 "cuts": {
  "flow": [
   0,
   8,
   14,
   20,
   26
  ]
 }
};
