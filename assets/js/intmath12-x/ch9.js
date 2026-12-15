/* Chapter 9: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 9,
 "ready": {
  "know": [
   "Integration by substitution, partial fractions and parts (Chapter 7)",
   "Exponential and logarithmic functions",
   "Implicit differentiation (Chapter 5)"
  ],
  "q": [
   [
    "$∫ dy/y$ is",
    [
     "$y^{2}/2 + C$",
     "$log|y| + C$",
     "$1/y + C$",
     "$e^{y} + C$"
    ],
    1,
    "Chapter 7."
   ],
   [
    "If $log y = 2x + C$, then y =",
    [
     "$Ae^{2x}$",
     "$2x + A$",
     "$e^{2x} + A$",
     "$A + log 2x$"
    ],
    0,
    "$y = e^{C}e^{2x}$."
   ],
   [
    "$d/dx (y e^{x})$ is",
    [
     "$y′e^{x}$",
     "$(y′ + y)e^{x}$",
     "$ye^{x}$",
     "$(y′ − y)e^{x}$"
    ],
    1,
    "Product rule."
   ]
  ]
 },
 "origin": {
  "h": [
   "Newton, in a 1671 manuscript, sorted \"fluxional equations\" into kinds and solved them with infinite series. Leibniz and the Bernoulli brothers found the method of separating variables in the 1690s; Leibniz also found the integrating factor for linear equations.",
   "Euler, in the 1700s, gave the first numerical method for equations that cannot be solved by formula; it still bears his name."
  ],
  "use": [
   "Doctors use decay equations to plan medicine doses and carbon-14 to date ancient remains.",
   "Engineers model circuits, springs and bridges with differential equations.",
   "Epidemiologists predict the spread of disease with systems of differential equations."
  ]
 },
 "watch": [
  [
   "Forget the constant until the end",
   "Add C when you integrate; $log|y| = x + C$ gives $y = Ae^{x}$, not $e^{x} + C$."
  ],
  [
   "Divide by y without checking",
   "Dividing by y loses the solution y = 0; check it separately."
  ],
  [
   "Integrating factor $e^{P}$",
   "It is $e^{∫P dx}$: integrate P first."
  ],
  [
   "Use the factor before writing the equation as $y′ + Py = Q$",
   "The coefficient of y′ must be 1 first."
  ],
  [
   "The degree of $y″ + sin y′ = 0$ is 1",
   "It is not defined: the equation is not a polynomial in the derivatives."
  ]
 ],
 "more": [
  {
   "t": "Euler's method",
   "p": "Starting at $(x_{0}, y_{0})$, step along the tangent: $y_{n+1} = y_{n} + h F(x_{n}, y_{n})$. Smaller steps follow the true solution more closely.",
   "e": "For $y′ = y$, $y(0) = 1$, with $h = 0.1$, ten steps give 2.594 instead of $e ≈ 2.718$."
  },
  {
   "t": "Logistic growth",
   "p": "A population with limited resources follows $dP/dt = kP(1 − P/M)$. Separating with partial fractions gives $P = M/(1 + Ae^{−kt})$, which levels off at M.",
   "e": "The curve rises fastest when $P = M/2$."
  },
  {
   "t": "Second-order equations",
   "p": "A spring obeys $y″ = −ω^{2}y$. Its general solution $y = A cos ωt + B sin ωt$ has two constants, fixed by the starting position and speed.",
   "e": "With $y(0) = 1$, $y′(0) = 0$: $y = cos ωt$."
  }
 ],
 "mcq": [
  [
   "The order of $y‴ + y = 0$ is",
   [
    "1",
    "2",
    "3",
    "0"
   ],
   2,
   "Highest derivative y‴."
  ],
  [
   "The degree of $(y″)^{2} + (y′)^{3} = x$ is",
   [
    "1",
    "2",
    "3",
    "5"
   ],
   1,
   "Power of y″."
  ],
  [
   "The number of constants in the general solution of a second-order equation is",
   [
    "0",
    "1",
    "2",
    "3"
   ],
   2,
   "As many as the order."
  ],
  [
   "The general solution of $y′ = y$ is",
   [
    "$y = Ce^{x}$",
    "$y = e^{x} + C$",
    "$y = Cx$",
    "$y = x + C$"
   ],
   0,
   "Separate."
  ],
  [
   "$dy/dx = e^{x−y}$ gives",
   [
    "$e^{y} = e^{x} + C$",
    "$y = x + C$",
    "$e^{−y} = e^{x} + C$",
    "$y = e^{x} + C$"
   ],
   0,
   "$e^{y} dy = e^{x} dx$."
  ],
  [
   "The integrating factor of $y′ + 2y = x$ is",
   [
    "$e^{x}$",
    "$e^{2x}$",
    "$2x$",
    "$x^{2}$"
   ],
   1,
   "$e^{∫2 dx}$."
  ],
  [
   "Which equation is homogeneous?",
   [
    "$y′ = (x + y)/x$",
    "$y′ = x^{2} + y$",
    "$y′ = y^{2} + 1$",
    "$y′ = e^{x}$"
   ],
   0,
   "A function of y/x."
  ],
  [
   "$y = Ae^{3x}$ satisfies",
   [
    "$y′ = 3y$",
    "$y′ = y/3$",
    "$y″ = 3y$",
    "$y′ = 3$"
   ],
   0,
   "Differentiate."
  ]
 ],
 "think": [
  {
   "q": "Why does $y′ = y$ have only one solution with $y(0) = 1$, though infinitely many solutions in all?",
   "a": "The general solution $y = Ce^{x}$ has one constant; one condition fixes it: $C = 1$. Through each point passes exactly one solution curve."
  },
  {
   "q": "A cup cools from 90° to 60° in 10 minutes in a 20° room. Is it below 40° after 20 more minutes?",
   "a": "$e^{−10k} = 40/70 = 4/7$. After 30 minutes, $T = 20 + 70(4/7)^{3} ≈ 33°$. Yes."
  },
  {
   "q": "Can two solution curves of $y′ = F(x, y)$ cross, when F is smooth?",
   "a": "No: at the crossing point both would start from the same point, and the solution through a point is unique."
  },
  {
   "q": "Find all curves whose tangent at every point passes through the origin.",
   "s": [
    "The tangent at (x, y) has slope y/x, so $y′ = y/x$.",
    "Separating, $y = Cx$: straight lines through the origin."
   ]
  }
 ],
 "hard": [
  {
   "q": "Solve $dy/dx = (x + y + 1)^{2}$.",
   "s": [
    "Put $u = x + y + 1$: $u′ = 1 + u^{2}$.",
    "$tan^{−1} u = x + C$, so $y = tan(x + C) − x − 1$."
   ]
  },
  {
   "q": "Solve $(1 + x^{2}) dy/dx + 2xy = 4x^{2}$.",
   "s": [
    "The left side is $((1 + x^{2})y)′$.",
    "$(1 + x^{2})y = 4x^{3}/3 + C$."
   ]
  },
  {
   "q": "Solve $y′ = y − y^{2}$ with $y(0) = 1/2$.",
   "s": [
    "Partial fractions: $∫ dy/(y(1 − y)) = log|y/(1 − y)| = x + C$.",
    "$y(0) = 1/2$ gives $C = 0$, so $y = e^{x}/(1 + e^{x})$."
   ]
  },
  {
   "q": "A tank holds 100 L of brine with 20 kg of salt. Fresh water flows in at 5 L/min and the mixture flows out at the same rate. When is there 10 kg left?",
   "s": [
    "Salt S leaves at $5 · S/100$ kg/min: $dS/dt = −S/20$.",
    "$S = 20e^{−t/20}$; $S = 10$ when $t = 20 log 2 ≈ 13.9$ min."
   ]
  },
  {
   "q": "Solve $x dy − y dx = √(x^{2} + y^{2}) dx$, $x > 0$.",
   "s": [
    "Homogeneous: with $y = vx$, $x dv/dx = √(1 + v^{2})$.",
    "$log|v + √(1 + v^{2})| = log x + C$, so $y + √(x^{2} + y^{2}) = Cx^{2}$."
   ]
  }
 ],
 "code": [
  {
   "q": "Euler's method for $y′ = y$, $y(0) = 1$, up to $x = 1$.",
   "code": "from math import e\n\nfor n in [10, 100, 1000]:\n    h, y = 1 / n, 1.0\n    for i in range(n):\n        y += h * y\n    print(n, round(y, 5), round(e - y, 5))",
   "note": "The error shrinks roughly in proportion to the step h.",
   "out": "10 2.59374 0.12454\n100 2.70481 0.01347\n1000 2.71692 0.00136"
  },
  {
   "q": "Cooling: when does 90° tea in a 20° room reach 40° if $k = 0.07$?",
   "code": "from math import exp, log\n\nk = 0.07\nT = lambda t: 20 + 70 * exp(-k * t)\nt = log(70 / 20) / k\nprint(round(t, 2), round(T(t), 4))",
   "note": "Separating gives t = (1/k) log(70/20) ≈ 17.9 minutes.",
   "out": "17.9 40.0"
  },
  {
   "q": "Check a solution of $y′ + y = x$ numerically.",
   "code": "from math import exp\n\nC = 2\ny = lambda x: x - 1 + C * exp(-x)\nh = 1e-6\nfor x in [0.0, 1.0, 2.0]:\n    d = (y(x + h) - y(x - h)) / (2 * h)\n    print(x, round(d + y(x), 6))",
   "note": "The last column equals x: y′ + y = x holds.",
   "out": "0.0 0.0\n1.0 1.0\n2.0 2.0"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   13,
   19,
   25
  ]
 }
};
