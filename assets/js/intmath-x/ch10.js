/* Chapter 10: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 10,
 "ready": {
  "know": [
   "Distance between two points, and from a point to a line (Chapter 9)",
   "Completing the square",
   "The discriminant of a quadratic (Chapter 4)"
  ],
  "q": [
   [
    "$x² + 6x$ becomes a perfect square when we add",
    [
     "3",
     "6",
     "9",
     "36"
    ],
    2,
    "$(x + 3)² = x² + 6x + 9$."
   ],
   [
    "The distance of (2, 1) from the line $3x + 4y = 0$ is",
    [
     "2",
     "10",
     "1",
     "5"
    ],
    0,
    "$|6 + 4|/5$."
   ],
   [
    "$x² − 6x + k = 0$ has equal roots for k equal to",
    [
     "3",
     "6",
     "−9",
     "9"
    ],
    3,
    "$36 − 4k = 0$."
   ]
  ]
 },
 "origin": {
  "h": [
   "Conic sections were discovered in Greece in the 300s BC, by Menaechmus. Apollonius of Perga later wrote eight books on them, from which the names ellipse, parabola and hyperbola have come down to us.",
   "For a very long time they had little use outside geometry. Then in 1609 Johannes Kepler announced that the planet Mars moves in an ellipse, with the Sun at a focus."
  ],
  "use": [
   "Planets and satellites move in ellipses.",
   "Dish antennas and car headlights are parabolic: the focus gathers or sends out the rays.",
   "A ship or aircraft can be located from differences of distances, that is, from hyperbolas."
  ],
  "src": [
   "menaechmus",
   "apollonius",
   "kepler"
  ]
 },
 "watch": [
  [
   "$x² + y² + 4x − 6y + 20 = 0$ is a circle",
   "Complete the squares: $r² = 4 + 9 − 20 < 0$. No point satisfies it."
  ],
  [
   "$c² = a² + b²$ for the ellipse",
   "For the ellipse $c² = a² − b²$. The plus sign belongs to the hyperbola."
  ],
  [
   "The major axis is always along the x-axis",
   "Look for the larger denominator: $x²/9 + y²/25 = 1$ has it along the y-axis."
  ],
  [
   "For $y² = 4ax$ the number beside x is a",
   "It is 4a. For $y² = 12x$, $a = 3$."
  ],
  [
   "The centre of $(x + 3)² + (y − 2)² = 16$ is (3, −2)",
   "It is (−3, 2), and the radius is 4, not 16."
  ],
  [
   "In a hyperbola a is always more than b",
   "Either may be larger. The term with the plus sign tells where the foci lie."
  ]
 ],
 "more": [
  {
   "t": "A line that touches a conic",
   "p": "Put $y = mx + c$ into the equation of the conic. The line touches it when the quadratic in x has equal roots.",
   "r": [
    "$y = mx + c$ touches $x² + y² = a²$ if $c² = a²(1 + m²)$, $y² = 4ax$ if $c = a/m$, and $x²/a² + y²/b² = 1$ if $c² = a²m² + b²$.",
    "For the parabola: $(mx + c)² = 4ax$ is $m²x² + (2mc − 4a)x + c² = 0$. Equal roots: $(2mc − 4a)² = 4m²c²$, so $16a² = 16amc$ and $c = a/m$. The others follow in the same way."
   ],
   "e": "$y = x + c$ touches $y² = 8x$ when $c = 2/1 = 2$. The point is (2, 4)."
  },
  {
   "t": "One number for each point",
   "p": "Every point of $y² = 4ax$ is $(at², 2at)$ for exactly one t. Every point of $x²/a² + y²/b² = 1$ is $(a cos θ, b sin θ)$. One unknown is easier to handle than two.",
   "r": [
    "If the chord joining the points $t₁$ and $t₂$ of $y² = 4ax$ passes through the focus, then $t₁t₂ = −1$.",
    "The slope from the focus (a, 0) to the point t is $2at/(at² − a) = 2t/(t² − 1)$. Equal slopes: $t₁(t₂² − 1) = t₂(t₁² − 1)$, or $(t₂ − t₁)(t₁t₂ + 1) = 0$."
   ],
   "e": "On $y² = 4x$ the chord from (4, 4), where $t = 2$, through the focus ends at $t = −1/2$: (1/4, −1)."
  }
 ],
 "mcq": [
  [
   "$x² + y² + 4x − 6y + 13 = 0$ represents",
   [
    "a circle of radius √13",
    "one point",
    "no point",
    "a line"
   ],
   1,
   "$r² = 4 + 9 − 13 = 0$: only (−2, 3)."
  ],
  [
   "The line $y = x + c$ touches $x² + y² = 8$ for c equal to",
   [
    "±8",
    "±2√2",
    "±2",
    "±4"
   ],
   3,
   "$c² = 8(1 + 1)$."
  ],
  [
   "An ellipse in which $b = c$ has eccentricity",
   [
    "$1/√2$",
    "$1/2$",
    "$√3/2$",
    "$√2$"
   ],
   0,
   "$a² = b² + c² = 2c²$."
  ],
  [
   "$x²/(10 − k) + y²/(k − 4) = 1$ is an ellipse that is not a circle for",
   [
    "$k > 10$",
    "$k < 4$",
    "$4 < k < 10$, $k ≠ 7$",
    "every k"
   ],
   2,
   "Both denominators must be positive. At $k = 7$ they are equal."
  ],
  [
   "A point of $y² = 8x$ is 10 away from the focus. Its x-coordinate is",
   [
    "10",
    "8",
    "12",
    "2"
   ],
   1,
   "Distance to the directrix: $x + 2 = 10$."
  ],
  [
   "The eccentricity of $x² − y² = 9$ is",
   [
    "$√2$",
    "1",
    "3",
    "$1/√2$"
   ],
   0,
   "$a = b$, so $c² = 2a²$."
  ],
  [
   "The greatest distance of a point of $x²/25 + y²/9 = 1$ from a focus is",
   [
    "8",
    "5",
    "10",
    "9"
   ],
   3,
   "$a + c = 5 + 4$."
  ],
  [
   "The circles $x² + y² = 4$ and $(x − 5)² + y² = 9$",
   [
    "do not meet",
    "cut at two points",
    "touch each other",
    "have the same centre"
   ],
   2,
   "The distance of the centres is $5 = 2 + 3$."
  ]
 ],
 "think": [
  {
   "q": "A circle can be seen as an ellipse. What are its foci and its eccentricity? Why is there no directrix?",
   "a": "$a = b$ gives $c = 0$: both foci fall on the centre, and $e = 0$. Then $PF = e · PM$ would make every distance 0, so no line can serve as directrix."
  },
  {
   "q": "Why does a torch with its bulb at the focus of a parabolic mirror send out parallel rays?",
   "a": "Each ray from the focus is reflected at the curve in the direction of the axis. This is the property of the parabola that also lets a dish gather parallel rays at its focus."
  },
  {
   "q": "How can you draw an ellipse with two pins, a thread and a pencil? Why does it work?",
   "a": "Fix the ends of the thread at the pins and keep it tight with the pencil. The thread keeps its length, so the distances from the pencil to the two pins have a constant sum."
  },
  {
   "q": "P is on the hyperbola $x²/a² − y²/b² = 1$ far from the centre. Show that P is close to one of the lines $y = ±(b/a)x$.",
   "a": "$y² = (b²/a²)(x² − a²) = (b²x²/a²)(1 − a²/x²)$. For large x the last bracket is nearly 1, so y is nearly $±(b/a)x$. These lines are called asymptotes."
  }
 ],
 "hard": [
  {
   "q": "Find the tangents from (1, 7) to the circle $x² + y² = 25$, and the angle between them.",
   "s": [
    "$y = mx + (7 − m)$ touches when $(7 − m)² = 25(1 + m²)$, that is $12m² + 7m − 12 = 0$.",
    "$(3m + 4)(4m − 3) = 0$: $m = −4/3$ or $m = 3/4$.",
    "The lines are $4x + 3y = 25$ and $3x − 4y + 25 = 0$. The slopes have product −1: the angle is 90°."
   ]
  },
  {
   "q": "Find the common tangents of $y² = 8x$ and $x² + y² = 2$.",
   "s": [
    "$y = mx + 2/m$ touches the parabola. It touches the circle when $4/m² = 2(1 + m²)$.",
    "$m⁴ + m² − 2 = (m² + 2)(m² − 1) = 0$, so $m = ±1$.",
    "The tangents are $y = x + 2$ and $y = −x − 2$."
   ]
  },
  {
   "q": "PQ is a chord through the focus F of $y² = 4ax$. Show that $1/PF + 1/QF = 1/a$.",
   "s": [
    "P is the point t and Q the point $−1/t$. The distance to the focus equals the distance to the directrix: $PF = at² + a = a(1 + t²)$.",
    "$QF = a(1 + 1/t²) = a(1 + t²)/t²$.",
    "$1/PF + 1/QF = (1 + t²)/(a(1 + t²)) = 1/a$."
   ]
  },
  {
   "q": "A circle passes through (0, 4) and touches the x-axis. Find the path of its centre.",
   "s": [
    "Let the centre be (x, y). Touching the x-axis, the radius is y (the circle lies above it).",
    "$x² + (y − 4)² = y²$.",
    "$x² = 8y − 16 = 8(y − 2)$: a parabola with focus (0, 4) and the x-axis as directrix."
   ]
  },
  {
   "q": "Find the largest area of a rectangle with its corners on $x²/25 + y²/9 = 1$ and its sides parallel to the axes.",
   "s": [
    "The corners are $(±5 cos θ, ±3 sin θ)$.",
    "Area $= 10 cos θ · 6 sin θ = 30 sin 2θ$.",
    "The largest value is 30, for $θ = 45°$."
   ]
  },
  {
   "q": "A triangle with equal sides has one corner at the vertex of $y² = 4ax$ and the other two on the parabola. Find its side.",
   "s": [
    "By symmetry the two sides from O make 30° with the axis. Let the side be s: the corner is $(s√3/2, s/2)$.",
    "$s²/4 = 4a · s√3/2$.",
    "$s = 8√3 a$."
   ]
  }
 ],
 "code": [
  {
   "q": "Check the thread property of the ellipse $x²/25 + y²/9 = 1$: take several points $(5 cos θ, 3 sin θ)$ and add their distances from the foci.",
   "code": "from math import cos, sin, dist\nfor t in (0, 0.5, 1, 2, 4):\n    P = (5*cos(t), 3*sin(t))\n    d = dist(P, (4, 0)) + dist(P, (-4, 0))\n    print(round(d, 10))",
   "out": "10.0\n10.0\n10.0\n10.0\n10.0"
  },
  {
   "q": "Estimate π: count the points with whole-number coordinates inside $x² + y² ≤ 100²$, and divide by $100²$.",
   "code": "R = 100\nc = 0\nfor x in range(-R, R + 1):\n    for y in range(-R, R + 1):\n        if x*x + y*y <= R*R:\n            c += 1\nprint(c, c / R**2)",
   "note": "Each point stands for a unit square, so the count is close to the area $πR²$.",
   "out": "31417 3.1417"
  }
 ],
 "cuts": {
  "flow": [
   0,
   6,
   12,
   17,
   21,
   26
  ]
 }
};
