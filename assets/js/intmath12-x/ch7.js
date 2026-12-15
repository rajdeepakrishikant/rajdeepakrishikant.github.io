/* Chapter 7: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 7,
 "ready": {
  "know": [
   "Derivatives of standard functions and the chain rule (Chapter 5)",
   "Inverse trigonometric functions (Chapter 2)",
   "Factorising quadratics and completing the square"
  ],
  "q": [
   [
    "The derivative of $sin(x^{2})$ is",
    [
     "$cos(x^{2})$",
     "$2x cos(x^{2})$",
     "$2 sin x$",
     "$−2x cos(x^{2})$"
    ],
    1,
    "Chain rule."
   ],
   [
    "$x^{2} + 4x + 7$ equals",
    [
     "$(x + 2)^{2} + 3$",
     "$(x + 4)^{2} − 9$",
     "$(x + 2)^{2} + 7$",
     "$(x − 2)^{2} + 3$"
    ],
    0,
    "Half of 4 is 2; $7 − 4 = 3$."
   ],
   [
    "The derivative of $tan^{−1} x$ is",
    [
     "$1/(1 − x^{2})$",
     "$1/(1 + x^{2})$",
     "$1/√(1 − x^{2})$",
     "$sec^{2} x$"
    ],
    1,
    "Chapter 5."
   ]
  ]
 },
 "origin": {
  "h": [
   "Archimedes, around 250 BC, found the area of a parabolic segment by filling it with ever smaller triangles: a limit of sums, two thousand years early. Bonaventura Cavalieri and others in the 1600s compared areas slice by slice.",
   "Newton and Leibniz each saw, around 1670, that finding areas is the reverse of finding tangents: the fundamental theorem. Leibniz gave us the long S, ∫, for summa, and Bernhard Riemann made the sums exact in 1854."
  ],
  "use": [
   "Engineers integrate a varying force along a path to find the work done.",
   "Statisticians find probabilities as areas under a density curve.",
   "Doctors estimate how much blood the heart pumps by integrating the rate of flow over time."
  ]
 },
 "watch": [
  [
   "$∫ x^{n} dx = x^{n+1}/(n + 1)$ for every n",
   "Not for $n = −1$: $∫ dx/x = log|x| + C$."
  ],
  [
   "$∫ f(x) g(x) dx = ∫ f dx · ∫ g dx$",
   "There is no product rule like this; use substitution or parts."
  ],
  [
   "$∫ sin(2x) dx = −cos(2x) + C$",
   "Divide by the inner derivative: $−cos(2x)/2 + C$."
  ],
  [
   "$∫ dx/(x^{2} + 4) = tan^{−1}(x/2)$",
   "The factor $1/a$ is needed: $(1/2) tan^{−1}(x/2) + C$."
  ],
  [
   "After substituting in a definite integral, put x back and use the old limits",
   "Either change the limits to u-values, or return to x — never mix."
  ],
  [
   "$∫_{a}^{b} f(x) dx$ is always an area",
   "Parts below the axis count as negative."
  ]
 ],
 "more": [
  {
   "t": "Reduction formulae",
   "p": "Parts can turn an integral into a smaller one of the same kind. With $I_{n} = ∫ x^{n} e^{x} dx$, one step gives $I_{n} = x^{n}e^{x} − n I_{n−1}$.",
   "e": "$I_{2} = x^{2}e^{x} − 2(xe^{x} − e^{x}) + C$."
  },
  {
   "t": "Integrals without elementary answers",
   "p": "Some simple functions, such as $e^{−x^{2}}$ and $(sin x)/x$, have antiderivatives that cannot be written with the usual functions. Their definite integrals are found by other means, or numerically.",
   "r": [
    "$∫_{−∞}^{∞} e^{−x^{2}} dx = √π$.",
    "Proved by squaring the integral and turning it into a double integral in polar coordinates."
   ],
   "e": "This integral is the heart of the normal distribution in statistics."
  },
  {
   "t": "Simpson’s rule",
   "p": "Fitting parabolas through groups of three points gives $∫_{a}^{b} f ≈ (h/3)(f_{0} + 4f_{1} + 2f_{2} + 4f_{3} + … + f_{n})$ with even n. It is exact for cubics.",
   "e": "For $x^{2}$ on [0, 2] with $n = 2$: $(1/3)(0 + 4 + 4) = 8/3$, exactly right."
  }
 ],
 "mcq": [
  [
   "$∫ 3x^{2} dx$ is",
   [
    "$6x + C$",
    "$x^{3} + C$",
    "$3x^{3} + C$",
    "$x^{3}/3 + C$"
   ],
   1,
   "Differentiate $x^{3}$."
  ],
  [
   "$∫ e^{3x} dx$ is",
   [
    "$3e^{3x} + C$",
    "$e^{3x}/3 + C$",
    "$e^{3x} + C$",
    "$e^{x^{3}} + C$"
   ],
   1,
   "Divide by the inner derivative."
  ],
  [
   "$∫ dx/√(1 − x^{2})$ is",
   [
    "$cos^{−1} x + C$",
    "$sin^{−1} x + C$",
    "$tan^{−1} x + C$",
    "$log|x| + C$"
   ],
   1,
   "The derivative of $sin^{−1} x$."
  ],
  [
   "$∫ 2x/(x^{2} + 1) dx$ is",
   [
    "$log(x^{2} + 1) + C$",
    "$tan^{−1} x + C$",
    "$2 log x + C$",
    "$1/(x^{2} + 1) + C$"
   ],
   0,
   "Top is the derivative of the bottom."
  ],
  [
   "$∫ x e^{x} dx$ is",
   [
    "$x e^{x} + C$",
    "$(x − 1)e^{x} + C$",
    "$(x + 1)e^{x} + C$",
    "$x^{2}e^{x}/2 + C$"
   ],
   1,
   "By parts."
  ],
  [
   "$∫_{0}^{1} x^{2} dx$ is",
   [
    "1",
    "1/2",
    "1/3",
    "2/3"
   ],
   2,
   "$[x^{3}/3]$ from 0 to 1."
  ],
  [
   "$d/dx ∫_{0}^{x} cos t dt$ is",
   [
    "$sin x$",
    "$cos x$",
    "$−sin x$",
    "1"
   ],
   1,
   "The fundamental theorem."
  ],
  [
   "$∫_{−2}^{2} x^{5} dx$ is",
   [
    "0",
    "64/3",
    "32",
    "−32"
   ],
   0,
   "Odd integrand."
  ]
 ],
 "think": [
  {
   "q": "Why is there a $+C$ in an indefinite integral but not in a definite one?",
   "a": "Any two antiderivatives differ by a constant. In $F(b) − F(a)$ that constant cancels."
  },
  {
   "q": "Is $∫ dx/x = log x + C$ correct for $x < 0$?",
   "a": "Not as written: log x is undefined there. For $x < 0$, $(log(−x))′ = 1/x$, so the answer is $log|x| + C$."
  },
  {
   "q": "Without integrating, decide which is larger: $∫_{0}^{1} x dx$ or $∫_{0}^{1} x^{2} dx$.",
   "a": "On [0, 1], $x^{2} ≤ x$, so the second is smaller: 1/3 against 1/2."
  },
  {
   "q": "Evaluate $∫_{0}^{π} |cos x| dx$.",
   "s": [
    "Split at $π/2$, where cos x changes sign.",
    "$∫_{0}^{π/2} cos x dx − ∫_{π/2}^{π} cos x dx = 1 + 1 = 2$."
   ]
  }
 ],
 "hard": [
  {
   "q": "Find $∫ dx/(x(x^{2} + 1))$.",
   "s": [
    "$1/(x(x^{2} + 1)) = 1/x − x/(x^{2} + 1)$.",
    "$log|x| − (1/2) log(x^{2} + 1) + C$."
   ]
  },
  {
   "q": "Find $∫ e^{x} sin x dx$.",
   "s": [
    "By parts twice: $I = e^{x} sin x − ∫ e^{x} cos x dx = e^{x} sin x − e^{x} cos x − I$.",
    "So $2I = e^{x}(sin x − cos x)$ and $I = e^{x}(sin x − cos x)/2 + C$."
   ]
  },
  {
   "q": "Find $∫ √(x^{2} + 4x + 8) dx$.",
   "s": [
    "$x^{2} + 4x + 8 = (x + 2)^{2} + 2^{2}$.",
    "Use $∫ √(u^{2} + a^{2}) du = (u/2)√(u^{2} + a^{2}) + (a^{2}/2) log|u + √(u^{2} + a^{2})| + C$ with $u = x + 2$, $a = 2$."
   ]
  },
  {
   "q": "Evaluate $∫_{0}^{π/2} log(sin x) dx$.",
   "s": [
    "Call it I; by $x → π/2 − x$, also $I = ∫ log(cos x) dx$.",
    "$2I = ∫_{0}^{π/2} log(sin 2x / 2) dx = ∫_{0}^{π/2} log(sin 2x) dx − (π/2) log 2$.",
    "With $t = 2x$, the first integral is $(1/2)∫_{0}^{π} log(sin t) dt = I$. So $I = −(π/2) log 2$."
   ]
  },
  {
   "q": "Evaluate $∫_{0}^{π} x sin x/(1 + cos^{2} x) dx$.",
   "s": [
    "Replace x by $π − x$ and add: $2I = π ∫_{0}^{π} sin x/(1 + cos^{2} x) dx$.",
    "With $u = cos x$: $π ∫_{−1}^{1} du/(1 + u^{2}) = π · π/2$.",
    "So $I = π^{2}/4$."
   ]
  },
  {
   "q": "Show that $∫_{0}^{1} x(1 − x)^{n} dx = 1/((n + 1)(n + 2))$.",
   "s": [
    "Replace x by $1 − x$: $∫_{0}^{1} (1 − x)x^{n} dx$.",
    "$= 1/(n + 1) − 1/(n + 2) = 1/((n + 1)(n + 2))$."
   ]
  }
 ],
 "code": [
  {
   "q": "Left, right and midpoint sums for $x^{2}$ on [0, 2].",
   "code": "def sums(f, a, b, n):\n    h = (b - a) / n\n    L = sum(f(a + i * h) for i in range(n)) * h\n    R = L + (f(b) - f(a)) * h\n    mids = [a + (i + .5) * h for i in range(n)]\n    M = sum(f(x) for x in mids) * h\n    return round(L, 4), round(R, 4), round(M, 4)\n\nfor n in [4, 16, 64]:\n    print(n, sums(lambda x: x * x, 0, 2, n))",
   "note": "All three close in on 8/3 ≈ 2.6667; the midpoint sum fastest.",
   "out": "4 (1.75, 3.75, 2.625)\n16 (2.4219, 2.9219, 2.6641)\n64 (2.6045, 2.7295, 2.6665)"
  },
  {
   "q": "Simpson’s rule for the integral of $e^{−x^{2}}$ from 0 to 1.",
   "code": "from math import exp\n\ndef simpson(f, a, b, n):\n    h = (b - a) / n\n    s = f(a) + f(b)\n    for i in range(1, n):\n        s += (4 if i % 2 else 2) * f(a + i * h)\n    return s * h / 3\n\nfor n in [2, 4, 8, 16]:\n    v = simpson(lambda x: exp(-x * x), 0, 1, n)\n    print(n, round(v, 8))",
   "note": "The value settles at 0.74682413, though there is no formula for the antiderivative.",
   "out": "2 0.74718043\n4 0.74685538\n8 0.74682612\n16 0.74682426"
  },
  {
   "q": "Check an antiderivative by differentiating it numerically.",
   "code": "from math import exp, sin, cos\n\nF = lambda x: exp(x) * (sin(x) - cos(x)) / 2\nf = lambda x: exp(x) * sin(x)\nh = 1e-6\nfor x in [0.0, 1.0, 2.0]:\n    d = (F(x + h) - F(x - h)) / (2 * h)\n    print(x, round(d, 6), round(f(x), 6))",
   "note": "The two columns agree: F is an antiderivative of e^x sin x.",
   "out": "0.0 0.0 0.0\n1.0 2.287355 2.287355\n2.0 6.71885 6.71885"
  }
 ],
 "cuts": {
  "flow": [
   0,
   6,
   14,
   19,
   25
  ]
 }
};
