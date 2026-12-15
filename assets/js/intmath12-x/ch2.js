/* Chapter 2: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 2,
 "ready": {
  "know": [
   "Values of sin, cos and tan at 0, π/6, π/4, π/3, π/2, and their signs in each quadrant (Class XI, Chapter 3)",
   "One-one and onto functions, and when a function has an inverse (Chapter 1)",
   "The graphs of sin, cos and tan, and their periods"
  ],
  "q": [
   [
    "$sin(5π/6)$ is",
    [
     "$−1/2$",
     "$1/2$",
     "$√3/2$",
     "$−√3/2$"
    ],
    1,
    "$sin(π − π/6) = sin(π/6)$."
   ],
   [
    "The period of $tan x$ is",
    [
     "$π/2$",
     "$π$",
     "$2π$",
     "$4π$"
    ],
    1,
    "$tan(x + π) = tan x$."
   ],
   [
    "A function has an inverse exactly when it is",
    [
     "one-one",
     "onto",
     "one-one and onto",
     "increasing"
    ],
    2,
    "Chapter 1: invertible means a bijection."
   ]
  ]
 },
 "origin": {
  "h": [
   "Hipparchus (2nd century BCE) made tables of chords for astronomy. Indian astronomers from Aryabhata (499 CE) on tabulated the half-chord, our sine, and read such tables backwards to find an angle from a ratio: an inverse sine, centuries before the name.",
   "Madhava of Sangamagrama (14th century) found the series $tan^{−1} x = x − x^{3}/3 + x^{5}/5 − …$, found again by Gregory in 1671. In 1706 Machin used it to compute π to 100 digits. The notation $sin^{−1} x$ was introduced by John Herschel in 1813; the name arcsin is older."
  ],
  "use": [
   "A robot arm with two links reaches a point by solving for its joint angles with $cos^{−1}$ (the cosine rule) and $tan^{−1}$.",
   "The slope of a ramp, roof or road is $tan^{−1}$ of rise over run: a 1 in 12 wheelchair ramp rises at $tan^{−1}(1/12) ≈ 4.8°$.",
   "Maps and games find the direction from one point to another with atan2, a two-argument inverse tangent."
  ]
 },
 "watch": [
  [
   "$sin^{−1} x = 1/sin x$",
   "The −1 means inverse, not reciprocal: $(sin x)^{−1} = cosec x$."
  ],
  [
   "$sin^{−1}(sin x) = x$ for every x",
   "Only on $[−π/2, π/2]$. $sin^{−1}(sin π) = 0$, not π."
  ],
  [
   "$cos^{−1}(−1/2) = −π/3$",
   "The branch of $cos^{−1}$ is $[0, π]$: the value is $2π/3$."
  ],
  [
   "$tan^{−1} x$ can equal $π/2$",
   "Never: the branch $(−π/2, π/2)$ is open, since $tan(π/2)$ is not defined."
  ],
  [
   "$tan^{−1} x + tan^{−1} y = tan^{−1}((x + y)/(1 − xy))$ always",
   "Only when $xy < 1$. For $x = y = 2$ the left side is more than $π/2$, the right side negative."
  ],
  [
   "$sec^{−1}(1/2) = π/3$",
   "$sec^{−1}$ needs $|x| ≥ 1$: $sec^{−1}(1/2)$ is not defined. It is $cos^{−1}(1/2)$ that equals $π/3$."
  ]
 ],
 "more": [
  {
   "t": "Inverse functions in calculus",
   "p": "Chapter 5 shows that the derivative of $sin^{−1} x$ is $1/√(1 − x^{2})$ and that of $tan^{−1} x$ is $1/(1 + x^{2})$. So inverse trigonometric functions appear as answers to integrals of quite ordinary algebraic functions (Chapter 7).",
   "e": "The area under $y = 1/(1 + x^{2})$ from 0 to 1 is $tan^{−1} 1 − tan^{−1} 0 = π/4$."
  },
  {
   "t": "Multiple angles",
   "p": "Identities for $2θ$ and $3θ$ become identities for the inverse functions, but only on the interval where the multiple angle stays in the branch.",
   "r": [
    "$2 sin^{−1} x = sin^{−1}(2x√(1 − x^{2}))$ for $|x| ≤ 1/√2$.",
    "Let $θ = sin^{−1} x$. Then $|θ| ≤ π/4$, so $2θ$ lies in $[−π/2, π/2]$, and $sin 2θ = 2 sin θ cos θ = 2x√(1 − x^{2})$, since $cos θ ≥ 0$."
   ],
   "e": "$3 tan^{−1} x = tan^{−1}((3x − x^{3})/(1 − 3x^{2}))$ for $|x| < 1/√3$."
  },
  {
   "t": "atan2: the angle of a point",
   "p": "Programming languages provide $atan2(y, x)$: the angle of the point $(x, y)$, in $(−π, π]$. $tan^{−1}(y/x)$ alone cannot tell $(1, 1)$ from $(−1, −1)$; atan2 sees the signs of both coordinates.",
   "e": "$atan2(1, −1) = 3π/4$, while $tan^{−1}(1/(−1)) = −π/4$."
  }
 ],
 "mcq": [
  [
   "The value of $sin^{−1}(sin(5π/6))$ is",
   [
    "$5π/6$",
    "$π/6$",
    "$−π/6$",
    "$7π/6$"
   ],
   1,
   "$sin(5π/6) = sin(π/6)$, and $π/6$ is in the branch."
  ],
  [
   "The domain of $sin^{−1}(2x)$ is",
   [
    "$[−1, 1]$",
    "$[−1/2, 1/2]$",
    "$[0, 1]$",
    "$[−2, 2]$"
   ],
   1,
   "It needs $−1 ≤ 2x ≤ 1$."
  ],
  [
   "$cos^{−1}(−1/2) + sin^{−1}(1)$ equals",
   [
    "$7π/6$",
    "$π/6$",
    "$2π/3$",
    "$5π/6$"
   ],
   0,
   "$2π/3 + π/2 = 7π/6$."
  ],
  [
   "If $sin^{−1} x = π/5$, then $cos^{−1} x$ is",
   [
    "$π/5$",
    "$3π/10$",
    "$4π/5$",
    "$π/10$"
   ],
   1,
   "$π/2 − π/5$."
  ],
  [
   "$tan^{−1}(√3) − cot^{−1}(−√3)$ equals",
   [
    "$π$",
    "$−π/2$",
    "$0$",
    "$2√3$"
   ],
   1,
   "$π/3 − (π − π/6) = −π/2$."
  ],
  [
   "For every real x, $sin(tan^{−1} x)$ equals",
   [
    "$x/√(1 + x^{2})$",
    "$1/√(1 + x^{2})$",
    "$x/√(1 − x^{2})$",
    "$√(1 + x^{2})$"
   ],
   0,
   "A right triangle with legs 1 and x; $cos(tan^{−1} x) > 0$ fixes the sign."
  ],
  [
   "The set of values of $sec^{−1} x$ is",
   [
    "$[0, π]$",
    "$(0, π)$",
    "$[0, π] − {π/2}$",
    "$[−π/2, π/2]$"
   ],
   2,
   "$sec θ$ is not defined at $π/2$."
  ],
  [
   "$cos(2 sin^{−1}(1/3))$ equals",
   [
    "$7/9$",
    "$2/3$",
    "$1/9$",
    "$8/9$"
   ],
   0,
   "$cos 2θ = 1 − 2 sin^{2} θ = 1 − 2/9$."
  ]
 ],
 "think": [
  {
   "q": "Why is the branch of $cos^{−1}$ the interval $[0, π]$ and not $[−π/2, π/2]$, as for sine?",
   "a": "Cosine is not one-one on $[−π/2, π/2]$: $cos(−x) = cos x$. On $[0, π]$ it falls once from 1 to −1."
  },
  {
   "q": "Is $sin^{−1}(sin x)$ periodic? What is its period?",
   "a": "Yes, with period 2π: it depends on x only through $sin x$. In one period it rises on $[−π/2, π/2]$ and falls on $[π/2, 3π/2]$."
  },
  {
   "q": "For which x is $cos^{−1} x > sin^{−1} x$?",
   "a": "$cos^{−1} x = π/2 − sin^{−1} x$, which is larger exactly when $sin^{−1} x < π/4$, that is for $−1 ≤ x < 1/√2$."
  },
  {
   "q": "Show that $tan^{−1} x + cot^{−1} x = π/2$ for every real x.",
   "s": [
    "Let $y = tan^{−1} x$, so $−π/2 < y < π/2$ and $π/2 − y$ lies in $(0, π)$.",
    "$cot(π/2 − y) = tan y = x$, so $cot^{−1} x = π/2 − y$."
   ]
  }
 ],
 "hard": [
  {
   "q": "Find $tan(sin^{−1}(3/5) + cot^{−1}(3/2))$.",
   "s": [
    "$sin^{−1}(3/5) = tan^{−1}(3/4)$ and $cot^{−1}(3/2) = tan^{−1}(2/3)$.",
    "$tan(a + b) = (3/4 + 2/3)/(1 − 1/2) = (17/12) · 2 = 17/6$."
   ]
  },
  {
   "q": "Prove that $3 sin^{−1} x = sin^{−1}(3x − 4x^{3})$ for $x$ in $[−1/2, 1/2]$.",
   "s": [
    "Let $θ = sin^{−1} x$; then $θ$ lies in $[−π/6, π/6]$.",
    "$sin 3θ = 3 sin θ − 4 sin^{3} θ = 3x − 4x^{3}$.",
    "$3θ$ lies in $[−π/2, π/2]$, so $sin^{−1}(3x − 4x^{3}) = 3θ$."
   ]
  },
  {
   "q": "Solve $sin^{−1}(1 − x) − 2 sin^{−1} x = π/2$.",
   "s": [
    "Let $y = sin^{−1} x$. Then $1 − x = sin(π/2 + 2y) = cos 2y = 1 − 2x^{2}$.",
    "So $x = 2x^{2}$: $x = 0$ or $x = 1/2$.",
    "Check: $x = 1/2$ gives $π/6 − π/3 ≠ π/2$. Only $x = 0$ works."
   ]
  },
  {
   "q": "Find the set of values of $f(x) = sin^{−1} x + cos^{−1} x + tan^{−1} x$.",
   "s": [
    "f is defined on $[−1, 1]$, and there $f(x) = π/2 + tan^{−1} x$.",
    "$tan^{−1}$ increases from $−π/4$ to $π/4$ on $[−1, 1]$.",
    "The values fill $[π/4, 3π/4]$."
   ]
  },
  {
   "q": "Show that $tan^{−1} 1 + tan^{−1} 2 + tan^{−1} 3 = π$.",
   "s": [
    "$2 · 3 > 1$ and both are positive, so $tan^{−1} 2 + tan^{−1} 3 = π + tan^{−1}(5/(1 − 6)) = π − π/4$.",
    "Adding $tan^{−1} 1 = π/4$ gives π."
   ]
  },
  {
   "q": "Find the sum of $tan^{−1}(1/3) + tan^{−1}(1/7) + tan^{−1}(1/13) + …$ to n terms, and its limit.",
   "s": [
    "The k-th term is $tan^{−1}(1/(1 + k(k + 1))) = tan^{−1}(k + 1) − tan^{−1} k$.",
    "The sum telescopes to $tan^{−1}(n + 1) − tan^{−1} 1$.",
    "As n grows, this tends to $π/2 − π/4 = π/4$."
   ]
  }
 ],
 "code": [
  {
   "q": "Print $sin^{−1}$, $cos^{−1}$ and their sum, in degrees.",
   "code": "import math\nfor x in [-1, -0.5, 0, 0.5, 1]:\n    a = math.degrees(math.asin(x))\n    b = math.degrees(math.acos(x))\n    print(x, round(a), round(b), round(a + b))",
   "note": "The last column is always 90: $sin^{−1} x + cos^{−1} x = π/2$.",
   "out": "-1 -90 180 90\n-0.5 -30 120 90\n0 0 90 90\n0.5 30 60 90\n1 90 0 90"
  },
  {
   "q": "Follow $sin^{−1}(sin x)$ as x runs through multiples of $π/4$.",
   "code": "import math\nfor k in range(-2, 9):\n    x = k * math.pi / 4\n    y = math.asin(math.sin(x))\n    print(k, '->', round(4 * y / math.pi))",
   "note": "In quarters of π: the value rises with k up to 2, then falls: the zigzag of Fig. 2.6.",
   "out": "-2 -> -2\n-1 -> -1\n0 -> 0\n1 -> 1\n2 -> 2\n3 -> 1\n4 -> 0\n5 -> -1\n6 -> -2\n7 -> -1\n8 -> 0"
  },
  {
   "q": "Compute π to 30 digits with Machin's formula, in exact fractions.",
   "code": "from fractions import Fraction as F\n\ndef atan(x, n=30):\n    s, t = F(0), x\n    for k in range(n):\n        s += (-1)**k * t / (2*k + 1)\n        t *= x * x\n    return s\n\npi = 16 * atan(F(1, 5)) - 4 * atan(F(1, 239))\nprint(float(pi))\nprint(pi.numerator * 10**30 // pi.denominator)",
   "note": "$π/4 = 4 tan^{−1}(1/5) − tan^{−1}(1/239)$; the series for $tan^{−1}(1/5)$ gains about 1.4 digits a term.",
   "out": "3.141592653589793\n3141592653589793238462643383279"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   14,
   20,
   26
  ]
 }
};
