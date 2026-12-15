/* Chapter 5: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 5,
 "ready": {
  "know": [
   "Limits and the derivative as a limit (Class XI)",
   "Derivatives of polynomials, sin x and cos x; product and quotient rules",
   "Inverse trigonometric functions (Chapter 2)"
  ],
  "q": [
   [
    "$lim_{x→2} (x^{2} + 1)$ is",
    [
     "4",
     "5",
     "3",
     "undefined"
    ],
    1,
    "Substitute: polynomials have no breaks."
   ],
   [
    "The derivative of $x sin x$ is",
    [
     "$cos x$",
     "$sin x + x cos x$",
     "$x cos x$",
     "$sin x − x cos x$"
    ],
    1,
    "Product rule."
   ],
   [
    "$sin^{−1}(1/2)$ is",
    [
     "$π/3$",
     "$π/6$",
     "$π/4$",
     "$1/2$"
    ],
    1,
    "The angle in $[−π/2, π/2]$ whose sine is $1/2$."
   ]
  ]
 },
 "origin": {
  "h": [
   "Bernard Bolzano (1817) and Augustin-Louis Cauchy (1821) gave the first exact definitions of continuity, in terms of small changes producing small changes. Gottfried Leibniz had introduced the notation $dy/dx$, which makes the chain rule look like cancelling fractions, in 1684.",
   "In 1872 Karl Weierstrass shocked mathematicians with a function continuous everywhere yet differentiable nowhere: a graph that is all corners. The number e was named by Leonhard Euler, who found it as the limit of $(1 + 1/n)^{n}$."
  ],
  "use": [
   "Physicists find velocity and acceleration as the first and second derivatives of position with respect to time.",
   "Engineers differentiate implicitly to find how one quantity responds to another when both are tied by an equation, such as pressure and volume of a gas.",
   "Animation and font software draw smooth curves in parametric form and use dy/dx to join pieces without corners."
  ]
 },
 "watch": [
  [
   "Continuous means differentiable",
   "$|x|$ is continuous at 0 but has a corner there: no derivative."
  ],
  [
   "$d/dx sin(x^{2}) = cos(x^{2})$",
   "The chain rule needs the inner derivative too: $2x cos(x^{2})$."
  ],
  [
   "$d/dx x^{x} = x · x^{x−1}$",
   "The power rule needs a fixed power. Take logs: $x^{x}(1 + log x)$."
  ],
  [
   "$d/dx 2^{x} = x · 2^{x−1}$",
   "That is the rule for $x^{n}$. Here $d/dx 2^{x} = 2^{x} log 2$."
  ],
  [
   "$d^{2}y/dx^{2} = d^{2}y/dt^{2}/d^{2}x/dt^{2}$",
   "Wrong for parametric forms. Differentiate $dy/dx$ with respect to t, then divide by $dx/dt$."
  ],
  [
   "In implicit differentiation, $d/dx(y^{2}) = 2y$",
   "y depends on x: $d/dx(y^{2}) = 2y dy/dx$."
  ]
 ],
 "more": [
  {
   "t": "Rolle's theorem",
   "p": "If f is continuous on $[a, b]$, differentiable on $(a, b)$, and $f(a) = f(b)$, then $f′(c) = 0$ for some c between a and b: somewhere the tangent is horizontal.",
   "e": "$f(x) = x^{2} − 2x$ on $[0, 2]$: $f(0) = f(2) = 0$ and $f′(1) = 0$."
  },
  {
   "t": "The mean value theorem",
   "p": "If f is continuous on $[a, b]$ and differentiable on $(a, b)$, some c in $(a, b)$ has $f′(c) = (f(b) − f(a))/(b − a)$: a tangent parallel to the chord.",
   "r": [
    "If $f′(x) = 0$ on an interval, f is constant there.",
    "Any two points give $f(b) − f(a) = f′(c)(b − a) = 0$."
   ],
   "e": "A car that covers 120 km in 2 hours is at some instant moving at exactly 60 km/h."
  },
  {
   "t": "Higher derivatives and patterns",
   "p": "Some functions repeat under differentiation. The derivatives of $sin x$ cycle every four steps; $e^{ax}$ gives $a^{n}e^{ax}$ after n steps.",
   "e": "$d^{100}/dx^{100} sin x = sin x$, since 100 is a multiple of 4."
  }
 ],
 "mcq": [
  [
   "$f(x) = (x^{2} − 4)/(x − 2)$, $f(2) = k$, is continuous at 2 when k is",
   [
    "0",
    "2",
    "4",
    "−4"
   ],
   2,
   "The limit is $2 + 2$."
  ],
  [
   "$f(x) = |x|$ is differentiable at",
   [
    "every x",
    "every x except 0",
    "only 0",
    "no x"
   ],
   1,
   "Corner at 0 only."
  ],
  [
   "$d/dx sin^{3} x$ is",
   [
    "$3 sin^{2} x$",
    "$3 sin^{2} x cos x$",
    "$cos^{3} x$",
    "$−3 sin^{2} x cos x$"
   ],
   1,
   "Outer $3u^{2}$, inner $cos x$."
  ],
  [
   "$d/dx tan^{−1}(x^{2})$ is",
   [
    "$1/(1 + x^{4})$",
    "$2x/(1 + x^{4})$",
    "$2x/(1 + x^{2})$",
    "$1/(1 + x^{2})$"
   ],
   1,
   "Chain rule with $u = x^{2}$."
  ],
  [
   "If $x^{2} + y^{2} = 1$, then $dy/dx$ is",
   [
    "$x/y$",
    "$−x/y$",
    "$y/x$",
    "$−y/x$"
   ],
   1,
   "$2x + 2yy′ = 0$."
  ],
  [
   "$d/dx log(sin x)$ is",
   [
    "$1/sin x$",
    "$cot x$",
    "$tan x$",
    "$cos x$"
   ],
   1,
   "$cos x / sin x$."
  ],
  [
   "For $x = t^{2}$, $y = t^{3}$, $dy/dx$ is",
   [
    "$3t/2$",
    "$2/3t$",
    "$t$",
    "$3t^{2}/2$"
   ],
   0,
   "$3t^{2}/(2t)$."
  ],
  [
   "If $y = e^{2x}$, then $y″$ is",
   [
    "$2e^{2x}$",
    "$4e^{2x}$",
    "$e^{2x}$",
    "$4xe^{2x}$"
   ],
   1,
   "Each derivative brings out a 2."
  ]
 ],
 "think": [
  {
   "q": "Can a function be continuous at exactly one point?",
   "a": "Yes: $f(x) = x$ for rational x and $f(x) = 0$ for irrational x is continuous only at 0, where both rules give values near 0."
  },
  {
   "q": "Why does $d/dx cos^{−1} x = −d/dx sin^{−1} x$?",
   "a": "Because $sin^{−1} x + cos^{−1} x = π/2$, a constant, whose derivative is 0."
  },
  {
   "q": "If f is differentiable and even, what can you say about $f′(0)$?",
   "a": "$f(x) = f(−x)$ gives $f′(x) = −f′(−x)$, so $f′(0) = −f′(0)$ and $f′(0) = 0$."
  },
  {
   "q": "Find $dy/dx$ for $y = √(x + √(x + √(x + …)))$.",
   "s": [
    "$y^{2} = x + y$.",
    "$2yy′ = 1 + y′$.",
    "$y′ = 1/(2y − 1)$."
   ]
  }
 ],
 "hard": [
  {
   "q": "Find a and b so that $f(x) = ax + 1$ for $x ≤ 3$, $f(x) = bx + 3$ for $x > 3$ is continuous at 3, and give one such pair.",
   "s": [
    "Need $3a + 1 = 3b + 3$, that is, $a − b = 2/3$.",
    "Infinitely many pairs: for example $a = 1$, $b = 1/3$."
   ]
  },
  {
   "q": "Differentiate $y = ((x − 1)(x − 2))/((x − 3)(x − 4))$ for $x > 4$ by taking logs.",
   "s": [
    "$log y = log(x − 1) + log(x − 2) − log(x − 3) − log(x − 4)$.",
    "$y′ = y(1/(x − 1) + 1/(x − 2) − 1/(x − 3) − 1/(x − 4))$."
   ]
  },
  {
   "q": "Show that $y = tan^{−1}2x/(1 − x^{2})$ has $y′ = 2/(1 + x^{2})$ for $|x| < 1$.",
   "s": [
    "Put $x = tan θ$, $|θ| < π/4$: $2x/(1 − x^{2}) = tan 2θ$ with $|2θ| < π/2$.",
    "So $y = 2θ = 2 tan^{−1} x$ and $y′ = 2/(1 + x^{2})$."
   ]
  },
  {
   "q": "If $x^{y} = e^{x − y}$, show that $dy/dx = (log x)/((1 + log x)^{2})$.",
   "s": [
    "Logs: $y log x = x − y$, so $y = x/(1 + log x)$.",
    "Quotient rule: $y′ = ((1 + log x) − x · (1/x))/((1 + log x)^{2}) = (log x)/((1 + log x)^{2})$."
   ]
  },
  {
   "q": "For $x = a(cos t + t sin t)$, $y = a(sin t − t cos t)$, find $d^{2}y/dx^{2}$.",
   "s": [
    "$dx/dt = at cos t$, $dy/dt = at sin t$, so $dy/dx = tan t$.",
    "$d^{2}y/dx^{2} = d/dt(tan t) ÷ dx/dt = (sec^{2} t)/(at cos t) = (sec^{3} t)/at$."
   ]
  },
  {
   "q": "If $y = sin^{−1} x$, show that $(1 − x^{2})y″ − xy′ = 0$.",
   "s": [
    "$y′ = (1 − x^{2})^{−1/2}$, so $√(1 − x^{2}) y′ = 1$.",
    "Differentiate: $√(1 − x^{2}) y″ − x/(√(1 − x^{2})) y′ = 0$.",
    "Multiply by $√(1 − x^{2})$."
   ]
  }
 ],
 "code": [
  {
   "q": "Estimate a derivative from both sides.",
   "code": "def slopes(f, c, h):\n    right = (f(c + h) - f(c)) / h\n    left = (f(c) - f(c - h)) / h\n    return round(left, 4), round(right, 4)\n\nfor h in [0.1, 0.01, 0.001]:\n    print(h, slopes(abs, 0, h),\n          slopes(lambda x: x * x, 1, h))",
   "note": "For |x| at 0 the two sides stay −1 and 1; for x² at 1 both approach 2.",
   "out": "0.1 (-1.0, 1.0) (1.9, 2.1)\n0.01 (-1.0, 1.0) (1.99, 2.01)\n0.001 (-1.0, 1.0) (1.999, 2.001)"
  },
  {
   "q": "Find e as the base whose slope at 0 is 1.",
   "code": "a, b = 2.0, 3.0\nh = 1e-6\nfor _ in range(40):\n    m = (a + b) / 2\n    slope = (m ** h - 1) / h\n    if slope < 1:\n        a = m\n    else:\n        b = m\nprint(round(m, 6))",
   "note": "Halving the interval forty times pins down e ≈ 2.718282.",
   "out": "2.71828"
  },
  {
   "q": "Check the chain rule numerically for sin(x²).",
   "code": "from math import sin, cos\n\ndef d(f, x, h=1e-6):\n    return (f(x + h) - f(x - h)) / (2 * h)\n\nfor x in [0.5, 1.0, 1.5]:\n    num = d(lambda t: sin(t * t), x)\n    rule = cos(x * x) * 2 * x\n    print(x, round(num, 6), round(rule, 6))",
   "note": "The two columns agree to six places.",
   "out": "0.5 0.968912 0.968912\n1.0 1.080605 1.080605\n1.5 -1.884521 -1.884521"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   14,
   19,
   25
  ]
 }
};
