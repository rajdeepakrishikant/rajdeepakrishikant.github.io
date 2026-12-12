/* Chapter 12: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 12,
 "ready": {
  "know": [
   "Functions and their graphs (Chapter 2)",
   "Slope of a line (Chapter 9)",
   "The binomial theorem and the formulas for $sin(x + y)$, $cos(x + y)$"
  ],
  "q": [
   [
    "$(x² − 9)/(x − 3)$ for $x ≠ 3$ is equal to",
    [
     "$x − 3$",
     "$x + 3$",
     "$x² + 3$",
     "3"
    ],
    1,
    "Cancel the factor $x − 3$."
   ],
   [
    "The slope of the line through (2, 4) and (3, 9) is",
    [
     "1/5",
     "13/5",
     "6",
     "5"
    ],
    3,
    "$(9 − 4)/(3 − 2)$."
   ],
   [
    "$(a + h)² − a²$ is",
    [
     "$2ah + h²$",
     "$h²$",
     "$a² + h²$",
     "$2ah$"
    ],
    0,
    "Expand the square."
   ]
  ]
 },
 "origin": {
  "h": [
   "Newton and Leibniz built the calculus separately in the second half of the 1600s. Newton thought of moving quantities, Leibniz of very small differences; our notation with d is his. Some of its ideas had appeared earlier, with Madhava in Kerala.",
   "For 150 years it was used without firm foundations. Cauchy’s textbook of 1821, the Cours d’analyse, began to prove its basic theorems carefully."
  ],
  "use": [
   "A speedometer shows a derivative: the rate of change of distance.",
   "Factories find the cheapest shape of a can where a derivative is 0.",
   "The programs called neural networks learn by following derivatives downhill."
  ],
  "src": [
   "newton",
   "leibniz",
   "madhava",
   "cauchy"
  ]
 },
 "watch": [
  [
   "$lim f(x)$ as $x → a$ is $f(a)$",
   "Only for functions without a break at a. The limit does not look at a itself."
  ],
  [
   "$0/0 = 1$ or $0/0 = 0$",
   "0/0 has no value. Simplify first, then find the limit."
  ],
  [
   "$(uv)′ = u′v′$",
   "$(uv)′ = u′v + uv′$. Test it with $u = v = x$."
  ],
  [
   "$(sin x)/x → 1$ with x in degrees",
   "Only in radians. In degrees the limit is $π/180$."
  ],
  [
   "$(sin 2x)′ = cos 2x$",
   "It is $2 cos 2x$. The inner function adds its own factor."
  ],
  [
   "$f′(a) = 0$ means a greatest or least value",
   "For $x³$ at 0 the derivative is 0, but the function goes on rising."
  ]
 ],
 "more": [
  {
   "t": "The function eˣ and the logarithm",
   "p": "The number $e ≈ 2.71828$ is the base for which $(eʰ − 1)/h → 1$ as $h → 0$. The logarithm to the base e is written log x.",
   "r": [
    "$$(eˣ)′ = eˣ, (log x)′ = 1/x$$ $$(log(1 + x))/x → 1 and (1 + x)^{1/x} → e as x → 0$$",
    "$(eˣ⁺ʰ − eˣ)/h = eˣ · (eʰ − 1)/h → eˣ$. Putting $x = eʰ − 1$ turns $(eʰ − 1)/h → 1$ into $x/log(1 + x) → 1$. For the logarithm, $(log(x + h) − log x)/h = (1/x) · log(1 + h/x)/(h/x) → 1/x$."
   ],
   "e": "$(e³ˣ − 1)/x = 3 · (e³ˣ − 1)/(3x) → 3$."
  },
  {
   "t": "A function inside a function",
   "r": [
    "The chain rule: if $y = f(u)$ and $u = g(x)$, then $$dy/dx = (dy/du) · (du/dx)$$",
    "For a small change of x, $Δy/Δx = (Δy/Δu) · (Δu/Δx)$. As $Δx → 0$, so does Δu, and the two factors tend to $dy/du$ and $du/dx$. (When Δu can be 0 the proof needs more care.)"
   ],
   "e": "$((3x + 1)⁵)′ = 5(3x + 1)⁴ · 3$, and $(sin x²)′ = cos x² · 2x$."
  },
  {
   "t": "Rising, falling, turning",
   "p": "Where $f′(x) > 0$ the graph rises; where $f′(x) < 0$ it falls. If f′ changes from + to − at a, f has a local greatest value there; from − to +, a local least value.",
   "e": "$f(x) = x³ − 3x$: $f′(x) = 3(x − 1)(x + 1)$. f rises up to −1, falls to 1 and rises again. $f(−1) = 2$ and $f(1) = −2$."
  }
 ],
 "mcq": [
  [
   "The limit of $(e³ˣ − 1)/(2x)$ as $x → 0$ is",
   [
    "1",
    "3",
    "2/3",
    "3/2"
   ],
   3,
   "$(3/2) · (e³ˣ − 1)/(3x)$."
  ],
  [
   "The derivative of $sin(x²)$ is",
   [
    "$cos(x²)$",
    "$2x cos(x²)$",
    "$2 sin x cos x$",
    "$2x sin x$"
   ],
   1,
   "Chain rule with $u = x²$."
  ],
  [
   "As x grows without end, $(3x² + x)/(2x² − 5)$ tends to",
   [
    "3/2",
    "0",
    "−1/5",
    "no limit"
   ],
   0,
   "Divide above and below by $x²$."
  ],
  [
   "The limit of $x sin(1/x)$ as $x → 0$ is",
   [
    "1",
    "does not exist",
    "0",
    "∞"
   ],
   2,
   "It lies between $−|x|$ and $|x|$."
  ],
  [
   "The derivative of $|x|$ at 0",
   [
    "is 0",
    "is 1",
    "is −1",
    "does not exist"
   ],
   3,
   "From the right the slope is 1, from the left −1."
  ],
  [
   "$[x]$ has no limit at",
   [
    "every real number",
    "every integer",
    "0 only",
    "no number"
   ],
   1,
   "At an integer n the left limit is $n − 1$, the right limit n."
  ],
  [
   "If $f(x) = (3x + 1)⁵$, then $f′(0)$ is",
   [
    "15",
    "5",
    "1",
    "3"
   ],
   0,
   "$5 · 1⁴ · 3$."
  ],
  [
   "$f(x) = x³ − 12x$ is falling for",
   [
    "$x < −2$",
    "$x > 2$",
    "$−2 < x < 2$",
    "all x"
   ],
   2,
   "$f′(x) = 3(x² − 4) < 0$."
  ]
 ],
 "think": [
  {
   "q": "Give a function that has a limit at 2 although it has no value there, and one that has a value at 2 but no limit.",
   "a": "$(x² − 4)/(x − 2)$ has no value at 2 and the limit 4. $[x]$ has the value 2 at 2, but its left limit is 1 and its right limit 2."
  },
  {
   "q": "Show that if f has a derivative at a, then $f(x) → f(a)$ as $x → a$. Is the converse true?",
   "a": "$f(x) − f(a) = ((f(x) − f(a))/(x − a)) · (x − a) → f′(a) · 0 = 0$. The converse is false: $|x| → 0$ as $x → 0$, but $|x|$ has no derivative at 0."
  },
  {
   "q": "The derivative of the area $πr²$ of a circle is its circumference $2πr$. Why is this no accident?",
   "a": "When r grows by a small h, the circle gains a thin ring of length about $2πr$ and width h. So the area grows by about $2πr · h$. For the volume of a sphere the same idea gives its surface."
  },
  {
   "q": "Two functions have the same derivative everywhere. Must they be equal?",
   "a": "No. $x²$ and $x² + 5$ both have the derivative 2x. One graph is the other moved up or down."
  }
 ],
 "hard": [
  {
   "q": "Find the limit of $(tan x − sin x)/x³$ as $x → 0$.",
   "s": [
    "$tan x − sin x = sin x (1 − cos x)/cos x$.",
    "$= ((sin x)/x) · ((1 − cos x)/x²) · (1/cos x) · x³$.",
    "The factors tend to $1$, $1/2$ and $1$: the limit is $1/2$."
   ]
  },
  {
   "q": "Find a and b if $(x² + ax + b)/(x − 1) → 5$ as $x → 1$.",
   "s": [
    "The denominator tends to 0, so the numerator must too: $1 + a + b = 0$.",
    "Then $x² + ax + b = (x − 1)(x + a + 1)$, and the limit is $a + 2 = 5$.",
    "$a = 3$, $b = −4$."
   ]
  },
  {
   "q": "Equal squares are cut from the corners of a square sheet of side 12 cm, and the sides are folded up to make an open box. Which squares give the greatest volume?",
   "s": [
    "With squares of side x: $V = x(12 − 2x)² = 4x³ − 48x² + 144x$ for $0 < x < 6$.",
    "$V′ = 12x² − 96x + 144 = 12(x − 2)(x − 6)$: V rises up to $x = 2$ and then falls.",
    "Squares of side 2 cm; the volume is $2 × 64 = 128$ cm³."
   ]
  },
  {
   "q": "Find the limit of $(1 + 2x)^{1/x}$ as $x → 0$.",
   "s": [
    "$= [(1 + 2x)^{1/(2x)}]²$.",
    "With $u = 2x → 0$ the bracket tends to e.",
    "The limit is $e²$."
   ]
  },
  {
   "q": "The tangent to $y = x³$ at the point where $x = a$ ($a ≠ 0$) meets the curve again. Find where, and compare the slopes of the curve at the two points.",
   "s": [
    "Tangent: $y = 3a²x − 2a³$. Common points: $x³ − 3a²x + 2a³ = 0$.",
    "$(x − a)²(x + 2a) = 0$: the other point has $x = −2a$.",
    "The slopes are $3a²$ and $12a²$: four times as steep."
   ]
  },
  {
   "q": "Find the tangents to $y = x²$ that pass through (1, −3).",
   "s": [
    "The tangent at $(t, t²)$ is $y = 2tx − t²$.",
    "$−3 = 2t − t²$: $t² − 2t − 3 = 0$, so $t = 3$ or $t = −1$.",
    "The tangents are $y = 6x − 9$ and $y = −2x − 1$."
   ]
  }
 ],
 "code": [
  {
   "q": "This program looks for the limit of $(1 − cos x)/x²$ at 0, which is 1/2. The last line is wrong. Why?",
   "show": "from math import cos\nfor x in (0.1, 0.001, 1e-8):\n    print(x, (1 - cos(x)) / x**2)",
   "note": "For $x = 10⁻⁸$ the computer stores cos x as exactly 1, because it keeps only about 16 digits. Smaller is not always better.",
   "out": "0.1 0.49958347219741783\n0.001 0.49999995832550326\n1e-08 0.0"
  },
  {
   "q": "To solve $f(x) = 0$, Newton follows the tangent down to the axis: the next x is $x − f(x)/f′(x)$. Use this to find $√2$ from $x² − 2 = 0$, starting at 1.",
   "code": "x = 1\nfor k in range(5):\n    x = x - (x*x - 2) / (2*x)\n    print(x)",
   "note": "The number of right digits about doubles at every step.",
   "out": "1.5\n1.4166666666666667\n1.4142156862745099\n1.4142135623746899\n1.4142135623730951"
  },
  {
   "q": "Find the best box of the problem above by trying x from 0.1 to 5.9.",
   "code": "V = lambda x: x * (12 - 2*x)**2\nX = [k / 10 for k in range(1, 60)]\nx = max(X, key=V)\nprint(x, V(x))",
   "out": "2.0 128.0"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   13,
   18,
   22,
   28
  ]
 }
};
