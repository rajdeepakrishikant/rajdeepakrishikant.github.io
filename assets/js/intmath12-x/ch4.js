/* Chapter 4: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 4,
 "ready": {
  "know": [
   "Matrices, their products, transposes and inverses (Chapter 3)",
   "Area of a triangle and of a parallelogram",
   "Lines in the plane and their equations (Class XI)"
  ],
  "q": [
   [
    "The product of the matrix with rows $(1, 2), (3, 4)$ and the column $(1, 1)$ is",
    [
     "$(3, 7)$",
     "$(4, 6)$",
     "$(1, 3)$",
     "$(2, 4)$"
    ],
    0,
    "Row times column: $1 + 2$ and $3 + 4$."
   ],
   [
    "The area of a triangle with base 6 and height 4 is",
    [
     "24",
     "12",
     "10",
     "6"
    ],
    1,
    "Half of base times height."
   ],
   [
    "The lines $y = 2x + 1$ and $y = 2x − 3$ are",
    [
     "the same",
     "parallel",
     "perpendicular",
     "meeting at one point"
    ],
    1,
    "Same slope, different intercepts."
   ]
  ]
 },
 "origin": {
  "h": [
   "Seki Takakazu in Japan (1683) and Gottfried Leibniz in Germany (1693) both found determinants while eliminating unknowns from linear equations, long before matrices existed. Gabriel Cramer published his rule for solving such systems in 1750.",
   "Augustin-Louis Cauchy gave the word determinant its modern meaning in 1812 and proved that the determinant of a product is the product of the determinants. Arthur Cayley introduced the two vertical bars in 1841."
  ],
  "use": [
   "Engineers check that a structure is rigid, and not free to collapse, by testing that a determinant is not zero.",
   "Computer graphics use the sign of a determinant to tell whether a triangle faces the viewer or away, and so whether to draw it.",
   "Surveyors find the area of a plot of land from the coordinates of its corners by adding triangle determinants: the shoelace formula."
  ]
 },
 "watch": [
  [
   "$|A + B| = |A| + |B|$",
   "False in general: for $A = B = I_{2}$, $|2I| = 4$ but $|I| + |I| = 2$."
  ],
  [
   "$|kA| = k|A|$",
   "For an $n × n$ matrix $|kA| = k^{n}|A|$: every row is multiplied by k."
  ],
  [
   "$A_{ij} = M_{ij}$",
   "The cofactor carries the sign $(−1)^{i + j}$: they agree only when $i + j$ is even."
  ],
  [
   "adj A is the matrix of cofactors",
   "It is the transpose of that matrix: entry $(i, j)$ of adj A is $A_{ji}$."
  ],
  [
   "The area of a triangle is $½D$",
   "Take the absolute value, $½|D|$: D is negative when the corners run clockwise."
  ],
  [
   "$|A| = 0$ means there is no solution",
   "It means there is not exactly one: there may be none or infinitely many; check $(adj A)B$."
  ]
 ],
 "more": [
  {
   "t": "The shoelace formula",
   "p": "Cutting a polygon with corners $(x_{1}, y_{1}), …, (x_{n}, y_{n})$, taken anticlockwise, into triangles from the origin gives its area as $½(x_{1}y_{2} − x_{2}y_{1} + x_{2}y_{3} − x_{3}y_{2} + … + x_{n}y_{1} − x_{1}y_{n})$.",
   "e": "The square with corners $(0, 0), (2, 0), (2, 2), (0, 2)$: $½(0 + 4 + 4 + 0) = 4$."
  },
  {
   "t": "Determinant of a product",
   "p": "A matrix A multiplies areas (or volumes) by $|A|$. Doing B and then A multiplies them by $|B|$ and then by $|A|$, which explains $|AB| = |A||B|$.",
   "r": [
    "If A is invertible, $|A^{−1}| = 1/|A|$.",
    "$|A||A^{−1}| = |AA^{−1}| = |I| = 1$."
   ],
   "e": "So a matrix and its inverse stretch volumes by reciprocal factors."
  },
  {
   "t": "Larger determinants",
   "p": "An $n × n$ determinant is a sum of $n!$ signed products, one entry from each row and each column. Expanding along a line reduces it to n determinants of order $n − 1$; computers instead use row operations, which need about $n^{3}$ steps.",
   "e": "For $n = 20$, $20!$ is about $2.4 × 10^{18}$ products, but $20^{3} = 8000$ steps."
  }
 ],
 "mcq": [
  [
   "The determinant with rows $(x, 2), (8, x)$ is 0 when x is",
   [
    "$±2$",
    "$±4$",
    "$±8$",
    "$±16$"
   ],
   1,
   "$x^{2} − 16 = 0$."
  ],
  [
   "If A is $3 × 3$ and $|A| = 4$, then $|2A|$ is",
   [
    "8",
    "16",
    "32",
    "64"
   ],
   2,
   "$2^{3} · 4$."
  ],
  [
   "The minor $M_{21}$ of the determinant with rows $(1, 2, 3), (4, 5, 6), (7, 8, 9)$ is",
   [
    "$−6$",
    "6",
    "$−3$",
    "3"
   ],
   0,
   "Delete row 2, column 1: $2 · 9 − 3 · 8 = −6$."
  ],
  [
   "The points $(1, 1), (2, 3), (3, k)$ are collinear when k is",
   [
    "4",
    "5",
    "6",
    "7"
   ],
   1,
   "Slope 2 each time."
  ],
  [
   "If $|A| = 2$ for a $2 × 2$ matrix A, then $|A^{−1}|$ is",
   [
    "2",
    "$1/2$",
    "4",
    "$−2$"
   ],
   1,
   "$|A^{−1}| = 1/|A|$."
  ],
  [
   "A square matrix A is singular when",
   [
    "$|A| = 1$",
    "$|A| = 0$",
    "$A = A′$",
    "$A^{2} = I$"
   ],
   1,
   "Singular means no inverse."
  ],
  [
   "$A(adj A)$ equals",
   [
    "adj A",
    "$|A|$",
    "$|A| I$",
    "I"
   ],
   2,
   "Cofactors of the same row give $|A|$, of another row 0."
  ],
  [
   "The system $x + y = 2$, $2x + 2y = 4$ has",
   [
    "no solution",
    "one solution",
    "infinitely many",
    "two"
   ],
   2,
   "The second equation is twice the first."
  ]
 ],
 "think": [
  {
   "q": "Why is the determinant of a matrix with a zero row equal to 0?",
   "a": "Expand along that row: every term has a factor 0. Geometrically one column has no height in that direction, so the box is flat."
  },
  {
   "q": "If two rows of A are equal, why is $|A| = 0$?",
   "a": "Swapping the two rows changes the sign of the determinant, but leaves A, and so $|A|$, unchanged. A number equal to its own negative is 0."
  },
  {
   "q": "Can a $2 × 2$ matrix with all entries positive have a negative determinant?",
   "a": "Yes: rows $(1, 2), (3, 4)$ give $4 − 6 = −2$. The columns turn clockwise."
  },
  {
   "q": "Show that the determinant of an upper triangular $3 × 3$ matrix is the product of its diagonal entries.",
   "s": [
    "Expand along column 1: only $a_{11}$ is not 0 there.",
    "The minor $M_{11}$ is upper triangular of order 2, with determinant $a_{22}a_{33}$.",
    "So $|A| = a_{11}a_{22}a_{33}$."
   ]
  }
 ],
 "hard": [
  {
   "q": "Show that the determinant with rows $(1, a, a^{2}), (1, b, b^{2}), (1, c, c^{2})$ equals $(b − a)(c − a)(c − b)$.",
   "s": [
    "Expanding along row 1: $(bc^{2} − cb^{2}) − a(c^{2} − b^{2}) + a^{2}(c − b)$.",
    "Each term has the factor $c − b$: the sum is $(c − b)(bc − a(b + c) + a^{2})$.",
    "And $bc − ab − ac + a^{2} = (b − a)(c − a)$."
   ]
  },
  {
   "q": "For which k does the system $x + y + z = 1$, $x + 2y + 3z = 2$, $x + 3y + kz = 3$ have exactly one solution?",
   "s": [
    "$|A| = 1(2k − 9) − 1(k − 3) + 1(3 − 2) = k − 5$.",
    "One solution exactly when $k ≠ 5$.",
    "For $k = 5$ the third equation is twice the second minus the first, so there are infinitely many."
   ]
  },
  {
   "q": "Find the area of the quadrilateral with corners $(0, 0), (4, 0), (5, 3), (1, 4)$.",
   "s": [
    "Split along the diagonal from $(0, 0)$ to $(5, 3)$.",
    "Triangle $(0, 0), (4, 0), (5, 3)$: $½|12| = 6$. Triangle $(0, 0), (5, 3), (1, 4)$: $½|20 − 3| = 17/2$.",
    "Total: $29/2$."
   ]
  },
  {
   "q": "If A is a $3 × 3$ matrix with $|A| = 5$, find $|adj(adj A)|$.",
   "s": [
    "$|adj B| = |B|^{2}$ for order 3.",
    "$|adj A| = 25$, so $|adj(adj A)| = 25^{2} = 625$."
   ]
  },
  {
   "q": "Use Cramer's rule to solve $2x − y = 3$, $x + 3y = 5$.",
   "s": [
    "$|A| = 6 + 1 = 7$.",
    "$|A_{1}| = 9 + 5 = 14$ and $|A_{2}| = 10 − 3 = 7$.",
    "$x = 14/7 = 2$, $y = 7/7 = 1$."
   ]
  },
  {
   "q": "Show that a skew-symmetric $3 × 3$ matrix is always singular.",
   "s": [
    "$A′ = −A$, so $|A| = |A′| = |−A| = (−1)^{3}|A| = −|A|$.",
    "Hence $|A| = 0$."
   ]
  }
 ],
 "code": [
  {
   "q": "Expand a determinant of any order along its first row.",
   "code": "def det(A):\n    if len(A) == 1:\n        return A[0][0]\n    total = 0\n    for j, a in enumerate(A[0]):\n        m = [r[:j] + r[j + 1:] for r in A[1:]]\n        total += (-1) ** j * a * det(m)\n    return total\n\nprint(det([[2, 1, 0], [0, 1, 1], [1, 0, 1]]))\nprint(det([[1, 2], [3, 4]]))",
   "note": "The function calls itself on the minors, as the expansion does.",
   "out": "3\n-2"
  },
  {
   "q": "Area of a polygon by the shoelace formula.",
   "code": "def area(P):\n    s = 0\n    for k in range(len(P)):\n        x1, y1 = P[k]\n        x2, y2 = P[(k + 1) % len(P)]\n        s += x1 * y2 - x2 * y1\n    return abs(s) / 2\n\nprint(area([(-3, -2), (3, -1), (1, 3)]))\nprint(area([(0, 0), (4, 0), (5, 3), (1, 4)]))",
   "note": "The triangle of Fig. 4.5 and the quadrilateral of the challenge.",
   "out": "13.0\n14.5"
  },
  {
   "q": "Solve three equations by Cramer's rule, in exact fractions.",
   "code": "from fractions import Fraction as F\n\ndef det3(A):\n    a, b, c = A\n    x = b[1] * c[2] - b[2] * c[1]\n    y = b[0] * c[2] - b[2] * c[0]\n    z = b[0] * c[1] - b[1] * c[0]\n    return a[0] * x - a[1] * y + a[2] * z\n\nA = [[2, 1, 1], [1, -2, -1], [0, 3, -5]]\nB = [1, F(3, 2), 9]\nd = det3(A)\nfor k in range(3):\n    Ak = [r[:k] + [b] + r[k + 1:]\n          for r, b in zip(A, B)]\n    print(det3(Ak) / d)",
   "note": "The system of exercise 13: x = 1, y = 1/2, z = −3/2.",
   "out": "1\n1/2\n-3/2"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   14,
   20,
   25
  ]
 }
};
