/* Chapter 8: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 8,
 "ready": {
  "know": [
   "Definite integrals and the fundamental theorem (Chapter 7)",
   "Graphs of parabolas, circles and ellipses (Class XI, Chapter 10)",
   "Solving a quadratic with a linear equation"
  ],
  "q": [
   [
    "$∫_{0}^{2} x^{2} dx$ is",
    [
     "4",
     "8/3",
     "2",
     "8"
    ],
    1,
    "$[x^{3}/3]_{0}^{2}$."
   ],
   [
    "$y = x^{2}$ and $y = 4$ meet at x =",
    [
     "±2",
     "4",
     "±4",
     "2 only"
    ],
    0,
    "$x^{2} = 4$."
   ],
   [
    "The ellipse $x^{2}/25 + y^{2}/9 = 1$ crosses the y-axis at",
    [
     "±5",
     "±3",
     "±9",
     "±25"
    ],
    1,
    "Put x = 0."
   ]
  ]
 },
 "origin": {
  "h": [
   "Archimedes showed around 250 BC that a parabolic segment has 4/3 the area of the triangle inside it, and that a sphere has 2/3 the volume of the cylinder around it; he asked for the sphere and cylinder to be carved on his tomb.",
   "Johannes Kepler, in 1615, estimated the volumes of wine barrels by slicing them into thin discs, a method later made exact by integration."
  ],
  "use": [
   "Surveyors find the area of an irregular plot from measurements across it.",
   "Engineers find the volume of tanks, domes and nozzles shaped by turning a curve.",
   "Economists measure consumer surplus as an area between a demand curve and a price line."
  ]
 },
 "watch": [
  [
   "The area from −1 to 1 under $y = x^{3}$ is 0",
   "The integral is 0; the area is 1/2. Split where the curve crosses the axis."
  ],
  [
   "Integrate (lower − upper) between two curves",
   "Always (upper − lower), so each strip has positive height."
  ],
  [
   "Use the x-values where the curves meet for a dy integral",
   "With horizontal strips the limits are y-values."
  ],
  [
   "The area inside $x^{2}/a^{2} + y^{2}/b^{2} = 1$ is $π(a + b)$",
   "It is πab; check with a = b = r."
  ],
  [
   "Skip the sketch",
   "A rough sketch shows which graph is on top and where the region is."
  ]
 ],
 "more": [
  {
   "t": "Area between two curves in general",
   "p": "If $f(x) ≥ g(x)$ on [a, b], the area between them is $∫_{a}^{b} (f(x) − g(x)) dx$. If they cross, split the interval where they cross and add the pieces.",
   "e": "Between $sin x$ and $cos x$ from 0 to $π/2$: $2(√2 − 1)$."
  },
  {
   "t": "Volumes by shells",
   "p": "Turning a region about the y-axis, a thin strip at x sweeps out a cylindrical shell of volume $2πx · y · dx$, so $V = 2π∫_{a}^{b} x f(x) dx$.",
   "e": "Turning $y = x^{2}$, $0 ≤ x ≤ 1$, about the y-axis: $2π∫_{0}^{1} x^{3} dx = π/2$."
  },
  {
   "t": "Arc length",
   "p": "A short piece of curve has length $√(dx^{2} + dy^{2}) = √(1 + y′^{2}) dx$, so the length from a to b is $∫_{a}^{b} √(1 + f′(x)^{2}) dx$.",
   "e": "For $y = (2/3)x^{3/2}$ from 0 to 3: $∫ √(1 + x) dx = 14/3$."
  }
 ],
 "mcq": [
  [
   "The area under $y = x$ from 0 to 4 is",
   [
    "4",
    "8",
    "16",
    "2"
   ],
   1,
   "A triangle 4 by 4."
  ],
  [
   "The area of $x^{2} + y^{2} = 9$ is",
   [
    "3π",
    "6π",
    "9π",
    "81π"
   ],
   2,
   "πr² with r = 3."
  ],
  [
   "The area of $x^{2}/4 + y^{2}/9 = 1$ is",
   [
    "6π",
    "13π",
    "36π",
    "5π"
   ],
   0,
   "πab."
  ],
  [
   "The area between $y = x^{2}$ and $y = 1$ is",
   [
    "2/3",
    "4/3",
    "1/3",
    "2"
   ],
   1,
   "$∫_{−1}^{1} (1 − x^{2}) dx$."
  ],
  [
   "The area between $y = sin x$ and the x-axis from 0 to π is",
   [
    "0",
    "1",
    "2",
    "π"
   ],
   2,
   "$[−cos x]_{0}^{π}$."
  ],
  [
   "$y = x^{2}$ and $y = x$ enclose area",
   [
    "1/2",
    "1/3",
    "1/6",
    "1"
   ],
   2,
   "$∫_{0}^{1} (x − x^{2}) dx$."
  ],
  [
   "The area between $x = y^{2}$, the y-axis and $y = 1$ (first quadrant) is",
   [
    "1/3",
    "2/3",
    "1",
    "1/2"
   ],
   0,
   "$∫_{0}^{1} y^{2} dy$."
  ],
  [
   "Turning $y = x$, $0 ≤ x ≤ 3$, about the x-axis gives volume",
   [
    "3π",
    "9π",
    "27π",
    "6π"
   ],
   1,
   "$π∫_{0}^{3} x^{2} dx = 9π$."
  ]
 ],
 "think": [
  {
   "q": "Why does a horizontal strip work better for the region between $y^{2} = x$ and $y = x − 2$?",
   "a": "With vertical strips the lower boundary changes at x = 1, so two integrals are needed. With horizontal strips, x runs from $y^{2}$ to $y + 2$ for every y in [−1, 2]: one integral, 9/2."
  },
  {
   "q": "A square of side 2 and a circle of radius 1 share a centre. How much of the square lies outside the circle?",
   "a": "$4 − π ≈ 0.86$."
  },
  {
   "q": "Can a region of infinite length have finite area?",
   "a": "Yes: under $y = 1/x^{2}$ from 1 onwards the area is $∫_{1}^{∞} dx/x^{2} = 1$."
  },
  {
   "q": "The line $y = mx$ cuts off area $m^{3}/6$ from $y = x^{2}$. Which m halves the area cut off by $y = 2x$?",
   "s": [
    "The area cut off by $y = 2x$ is 8/6 = 4/3.",
    "$m^{3}/6 = 2/3$ gives $m^{3} = 4$, so $m = 4^{1/3} ≈ 1.59$."
   ]
  }
 ],
 "hard": [
  {
   "q": "Find the area between $y^{2} = 4x$ and $x^{2} = 4y$.",
   "s": [
    "They meet at (0, 0) and (4, 4).",
    "$∫_{0}^{4} (2√x − x^{2}/4) dx = 32/3 − 16/3 = 16/3$."
   ]
  },
  {
   "q": "Find the area inside the circle $x^{2} + y^{2} = 16$ and outside the parabola $y^{2} = 6x$.",
   "s": [
    "They meet at x = 2, y = ±2√3.",
    "Inside both: $2[∫_{0}^{2} √(6x) dx + ∫_{2}^{4} √(16 − x^{2}) dx] = 2[(4√3)/3 + (8π/3 − 2√3)] = 16π/3 − 4√3/3$.",
    "Outside the parabola: $16π − (16π/3 − 4√3/3) = 32π/3 + 4√3/3$."
   ]
  },
  {
   "q": "Find the area between $y = |x − 1|$ and $y = 3 − |x|$.",
   "s": [
    "They meet at $x = −1$ and $x = 2$.",
    "The region is a rectangle with vertices (−1, 2), (0, 3), (2, 1), (1, 0): sides $√2$ and $2√2$.",
    "Area 4."
   ]
  },
  {
   "q": "Show that the sphere of radius r has volume $(4/3)πr^{3}$.",
   "s": [
    "Turn $y = √(r^{2} − x^{2})$, $−r ≤ x ≤ r$, about the x-axis.",
    "$V = π∫_{−r}^{r} (r^{2} − x^{2}) dx = π(2r^{3} − 2r^{3}/3) = (4/3)πr^{3}$."
   ]
  },
  {
   "q": "For which a does the line $x = a$ halve the area between $y = √x$, the x-axis and $x = 4$?",
   "s": [
    "The whole area is $(2/3) · 8 = 16/3$.",
    "$(2/3)a^{3/2} = 8/3$ gives $a^{3/2} = 4$, so $a = 4^{2/3} ≈ 2.52$."
   ]
  }
 ],
 "code": [
  {
   "q": "Area between $y = 2x$ and $y = x^{2}$ by summing strips.",
   "code": "n = 100000\nh = 2 / n\nA = 0\nfor i in range(n):\n    x = (i + 0.5) * h\n    A += (2 * x - x * x) * h\nprint(round(A, 6), round(4 / 3, 6))",
   "note": "The strip sum agrees with 4/3.",
   "out": "1.333333 1.333333"
  },
  {
   "q": "Estimate π from the area of a quarter circle.",
   "code": "n = 200000\nh = 1 / n\nq = sum((1 - ((i + .5) * h) ** 2) ** .5\n        for i in range(n)) * h\nprint(round(4 * q, 6))",
   "note": "Four quarter-circles of radius 1 have area π.",
   "out": "3.141593"
  },
  {
   "q": "Volume of the solid from $y = √x$, $0 ≤ x ≤ 4$.",
   "code": "from math import pi\nn = 1000\nh = 4 / n\nV = sum(pi * ((i + .5) * h) * h\n        for i in range(n))\nprint(round(V / pi, 6))",
   "note": "Discs of area πy² = πx: the total is 8π.",
   "out": "8.0"
  }
 ],
 "cuts": {
  "flow": [
   0,
   8,
   14,
   19,
   25
  ]
 }
};
