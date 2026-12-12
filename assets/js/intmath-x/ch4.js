/* Chapter 4: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 4,
 "ready": {
  "know": [
   "Solving $ax² + bx + c = 0$ by the formula",
   "Multiplying brackets and rationalising $1/(2 + √3)$",
   "sin and cos of the standard angles (Chapter 3)"
  ],
  "q": [
   [
    "The discriminant of $x² − 4x + 1$ is",
    [
     "20",
     "12",
     "−12",
     "4"
    ],
    1,
    "$16 − 4 = 12$."
   ],
   [
    "$1/(2 + √3)$ equals",
    [
     "$2 + √3$",
     "$√3 − 2$",
     "$2 − √3$",
     "$1/2 + 1/√3$"
    ],
    2,
    "Multiply above and below by $2 − √3$."
   ],
   [
    "cos 120° is",
    [
     "−1/2",
     "1/2",
     "√3/2",
     "−√3/2"
    ],
    0,
    "$cos(180° − 60°) = −cos 60°$."
   ]
  ]
 },
 "origin": {
  "h": [
   "Square roots of negative numbers first appeared in the 1500s, when Cardano solved cubic equations. In 1572 Bombelli gave rules for calculating with them, and showed that they can lead to real answers.",
   "Euler wrote i for $√−1$. Wessel (1797) and Argand (1806) drew complex numbers as points of a plane, which removed much of the mystery."
  ],
  "use": [
   "Electrical engineers describe alternating currents by complex numbers.",
   "A quarter turn of a picture is multiplication by i.",
   "The signals in phones and in music files are analysed with complex numbers."
  ],
  "src": [
   "cardan",
   "bombelli",
   "argand",
   "wessel"
  ]
 },
 "watch": [
  [
   "$√−4 · √−9 = √36 = 6$",
   "Write them with i first: $2i · 3i = −6$."
  ],
  [
   "The imaginary part of $3 + 4i$ is $4i$",
   "It is 4, a real number."
  ],
  [
   "$|3 + 4i| = 3 + 4 = 7$",
   "$|3 + 4i| = √(9 + 16) = 5$."
  ],
  [
   "The argument of $−1 − i$ is $tan⁻¹(1) = π/4$",
   "The point is in quadrant III. Draw it first: the argument is $−3π/4$."
  ],
  [
   "$2 + 3i > 1 + i$",
   "Complex numbers that are not real cannot be put in order. Only their moduli can."
  ],
  [
   "$z² = |z|²$",
   "$z z̄ = |z|²$. For $z = i$, $z² = −1$ and $|z|² = 1$."
  ]
 ],
 "more": [
  {
   "t": "Square roots of a complex number",
   "p": "To find $√(a + ib)$, write it as $x + iy$. Then $x² − y² = a$, $2xy = b$, and $x² + y² = √(a² + b²)$.",
   "e": "$√(3 + 4i)$: $x² − y² = 3$ and $x² + y² = 5$ give $x² = 4$, $y² = 1$. As $2xy = 4 > 0$, x and y have the same sign: $±(2 + i)$."
  },
  {
   "t": "De Moivre’s theorem",
   "r": [
    "$$(cos θ + i sin θ)ⁿ = cos nθ + i sin nθ$$ for every integer n",
    "Multiplying two numbers in polar form adds their arguments: $$(cos α + i sin α)(cos β + i sin β) = cos(α + β) + i sin(α + β)$$ Do it n times with the same angle. For negative n take reciprocals."
   ],
   "e": "$(1 + i)⁸ = [√2(cos π/4 + i sin π/4)]⁸ = 16(cos 2π + i sin 2π) = 16$."
  },
  {
   "t": "Cube roots of 1",
   "r": [
    "$x³ = 1$ has the roots $1, ω, ω²$, where $ω = (−1 + i√3)/2$. They satisfy $1 + ω + ω² = 0$ and $ω³ = 1$.",
    "$x³ − 1 = (x − 1)(x² + x + 1)$. The second factor has the roots $(−1 ± i√3)/2$, and each is the square of the other."
   ],
   "e": "$ω¹⁰⁰ = ω⁹⁹ · ω = ω$."
  },
  {
   "t": "The triangle inequality",
   "r": [
    "$|z₁ + z₂| ≤ |z₁| + |z₂|$",
    "O, z₁ and z₁ + z₂ are the corners of a triangle with sides $|z₁|$, $|z₂|$ and $|z₁ + z₂|$. One side is never longer than the other two together."
   ]
  }
 ],
 "mcq": [
  [
   "The value of $i + i² + i³ + … + i²⁰²⁶$ is",
   [
    "$0$",
    "$i − 1$",
    "$i$",
    "$−1$"
   ],
   1,
   "Every four in a row add to 0. Two are left: $i + i²$."
  ],
  [
   "The number of real solutions of $x² + |x| + 1 = 0$ is",
   [
    "2",
    "4",
    "1",
    "0"
   ],
   3,
   "The left side is at least 1 for real x."
  ],
  [
   "If $z = (1 + i)/(1 − i)$, then $z⁴$ is",
   [
    "1",
    "−1",
    "i",
    "−i"
   ],
   0,
   "$z = i$."
  ],
  [
   "The points with $|z − 3| = |z + 3|$ form",
   [
    "a circle",
    "the real axis",
    "the imaginary axis",
    "the point 0"
   ],
   2,
   "They are equally far from 3 and −3."
  ],
  [
   "The least positive n for which $((1 + i)/√2)ⁿ = 1$ is",
   [
    "2",
    "4",
    "6",
    "8"
   ],
   3,
   "Each factor turns by 45°."
  ],
  [
   "$(1 + ω)⁶$ is",
   [
    "0",
    "1",
    "−1",
    "64"
   ],
   1,
   "$1 + ω = −ω²$, and $(−ω²)⁶ = ω¹² = 1$."
  ],
  [
   "The area of the triangle with corners $0, z, iz$, where $|z| = 4$, is",
   [
    "8",
    "16",
    "4",
    "8√2"
   ],
   0,
   "iz is z turned by 90°, so the two sides of length 4 are perpendicular."
  ],
  [
   "If $2 + i√3$ is a root of $x² + px + q = 0$, p and q real, then (p, q) is",
   [
    "(4, 7)",
    "(−4, 1)",
    "(−4, 7)",
    "(4, −7)"
   ],
   2,
   "The other root is $2 − i√3$: sum 4, product 7."
  ]
 ],
 "think": [
  {
   "q": "Where is the mistake? $−1 = i · i = √−1 · √−1 = √((−1)(−1)) = √1 = 1$.",
   "a": "The rule $√a · √b = √(ab)$ holds for $a, b ≥ 0$. It fails when both are negative."
  },
  {
   "q": "Show that z is real if and only if $z = z̄$.",
   "a": "For $z = a + ib$, $z = z̄$ means $a + ib = a − ib$, that is $2ib = 0$, so $b = 0$."
  },
  {
   "q": "If $|z| = 1$, show that $1/z = z̄$.",
   "a": "$z z̄ = |z|² = 1$. Divide by z."
  },
  {
   "q": "An equation with real coefficients has the root $1 + 2i$. Why must $1 − 2i$ also be a root? Does this hold for $x² − 2ix − 1 = 0$?",
   "a": "Take the conjugate of the whole equation: real coefficients stay, and z becomes $z̄$. The equation $x² − 2ix − 1 = (x − i)² = 0$ has the coefficient −2i, which is not real, and its only root is i."
  }
 ],
 "hard": [
  {
   "q": "Find the square roots of $−8 − 6i$.",
   "s": [
    "$x² − y² = −8$, $x² + y² = √(64 + 36) = 10$: $x² = 1$, $y² = 9$.",
    "$2xy = −6 < 0$: x and y have opposite signs.",
    "The roots are $±(1 − 3i)$."
   ]
  },
  {
   "q": "Solve $z² − (3 + i)z + (2 + 2i) = 0$.",
   "s": [
    "The discriminant is $(3 + i)² − 4(2 + 2i) = 8 + 6i − 8 − 8i = −2i$.",
    "$−2i = (1 − i)²$.",
    "$z = [(3 + i) ± (1 − i)]/2$, so $z = 2$ or $z = 1 + i$."
   ]
  },
  {
   "q": "If $|z| = 1$ and $z ≠ 1$, show that $(1 + z)/(1 − z)$ is purely imaginary or 0.",
   "s": [
    "Let $w = (1 + z)/(1 − z)$. Then $w̄ = (1 + z̄)/(1 − z̄)$, with $z̄ = 1/z$.",
    "$w̄ = (z + 1)/(z − 1) = −w$.",
    "So $w + w̄ = 0$: the real part of w is 0."
   ]
  },
  {
   "q": "Use De Moivre’s theorem to find $cos 3θ$ and $sin 3θ$ in terms of $cos θ$ and $sin θ$.",
   "s": [
    "With $c = cos θ$ and $s = sin θ$: $(c + is)³ = c³ + 3ic²s − 3cs² − is³$.",
    "It equals $cos 3θ + i sin 3θ$. Compare real and imaginary parts.",
    "$cos 3θ = c³ − 3cs² = 4c³ − 3c$ and $sin 3θ = 3c²s − s³ = 3s − 4s³$."
   ]
  },
  {
   "q": "Find the greatest and the least value of $|z|$ when $|z − 3 − 4i| = 2$.",
   "s": [
    "z lies on the circle with centre $3 + 4i$ and radius 2. The centre is 5 away from O.",
    "The nearest and the farthest point lie on the line through O and the centre.",
    "Least $5 − 2 = 3$, greatest $5 + 2 = 7$."
   ]
  },
  {
   "q": "Find the value of $(1 − ω + ω²)(1 + ω − ω²)$.",
   "s": [
    "$1 + ω² = −ω$, so the first bracket is $−2ω$.",
    "$1 + ω = −ω²$, so the second is $−2ω²$.",
    "The product is $4ω³ = 4$."
   ]
  }
 ],
 "code": [
  {
   "q": "Python writes i as <code>1j</code>. What does this print?",
   "show": "z = (1 + 1j) / (1 - 1j)\nprint(z, z ** 2)\nw = 3 + 4j\nprint(abs(w), w.conjugate(), w * w.conjugate())",
   "out": "1j (-1+0j)\n5.0 (3-4j) (25+0j)"
  },
  {
   "q": "Write a program that solves $ax² + bx + c = 0$ for any real a, b, c ($a ≠ 0$), and try it on $x² − 4x + 13 = 0$ and $x² − 5x + 6 = 0$.",
   "code": "import cmath\ndef solve(a, b, c):\n    r = cmath.sqrt(b*b - 4*a*c)\n    return (-b + r)/(2*a), (-b - r)/(2*a)\n\nprint(solve(1, -4, 13))\nprint(solve(1, -5, 6))",
   "note": "<code>cmath.sqrt</code> gives a square root of a negative number too.",
   "out": "((2+3j), (2-3j))\n((3+0j), (2-0j))"
  },
  {
   "q": "Start at $z = 0$ and repeat $z → z² + c$. For $c = i$ and $c = 1$, does z stay near 0 or run away?",
   "code": "for c in (1j, 1):\n    z = 0\n    for k in range(6):\n        z = z*z + c\n    print(c, abs(z))",
   "note": "The values of c for which z never runs away form the Mandelbrot set.",
   "out": "1j 1.4142135623730951\n1 458330"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   13,
   17,
   22,
   29
  ]
 }
};
