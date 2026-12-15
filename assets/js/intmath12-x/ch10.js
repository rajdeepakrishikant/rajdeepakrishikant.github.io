/* Chapter 10: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 10,
 "ready": {
  "know": [
   "Coordinates in three dimensions (Class XI, Chapter 11)",
   "The cosine of an angle and the distance formula",
   "Determinants of order 3 (Chapter 4)"
  ],
  "q": [
   [
    "The distance from O to (2, 3, 6) is",
    [
     "7",
     "11",
     "√11",
     "49"
    ],
    0,
    "√(4 + 9 + 36)."
   ],
   [
    "cos 120° is",
    [
     "1/2",
     "−1/2",
     "√3/2",
     "0"
    ],
    1,
    "Second quadrant."
   ],
   [
    "The determinant with rows (1, 0, 0), (0, 2, 0), (0, 0, 3) is",
    [
     "0",
     "5",
     "6",
     "1"
    ],
    2,
    "A diagonal matrix."
   ]
  ]
 },
 "origin": {
  "h": [
   "Simon Stevin used the triangle of forces around 1586, and Newton added velocities by the parallelogram rule. William Rowan Hamilton invented quaternions in 1843 and coined the words \"vector\" and \"scalar\".",
   "Josiah Willard Gibbs and Oliver Heaviside, in the 1880s, pulled the dot and cross products out of quaternions to give the vector algebra used today."
  ],
  "use": [
   "Pilots and sailors add wind or current to their own velocity to find their true course.",
   "Computer graphics use dot products for lighting and cross products to find which way a surface faces.",
   "Engineers find the work done by a force as a dot product, and its turning effect (torque) as a cross product."
  ]
 },
 "watch": [
  [
   "$|a + b| = |a| + |b|$",
   "Only when a and b point the same way; in general $|a + b| ≤ |a| + |b|$."
  ],
  [
   "$a × b = b × a$",
   "The cross product changes sign: $b × a = −(a × b)$."
  ],
  [
   "$a · b = 0$ means a or b is zero",
   "It can also mean they are perpendicular."
  ],
  [
   "The projection of b on a is $a · b$",
   "Divide by |a|: $a · b/|a|$."
  ],
  [
   "The area of the triangle ABC is $|AB × AC|$",
   "That is the parallelogram; the triangle is half of it."
  ]
 ],
 "more": [
  {
   "t": "The scalar triple product",
   "p": "$[a b c] = a · (b × c)$ is the determinant of the three rows of components. Its absolute value is the volume of the box with edges a, b, c.",
   "e": "It is zero exactly when the three vectors lie in one plane."
  },
  {
   "t": "Work and torque",
   "p": "A constant force F moving a body through displacement d does work $F · d$. A force F applied at position r about O has turning effect (torque) $r × F$.",
   "e": "Pushing a door at its edge, perpendicular to it, gives the largest torque."
  },
  {
   "t": "Vectors in n dimensions",
   "p": "A list of n numbers is a vector in n-dimensional space. Length, dot product and angle extend unchanged: $cos θ = a · b/(|a||b|)$.",
   "e": "Search engines compare documents by the angle between their word-count vectors."
  }
 ],
 "mcq": [
  [
   "The unit vector along $3i + 4k$ is",
   [
    "$(3i + 4k)/7$",
    "$3i + 4k$",
    "$(3i + 4k)/5$",
    "$(3i + 4k)/25$"
   ],
   2,
   "Length 5."
  ],
  [
   "$(2i − j) · (i + 3j)$ is",
   [
    "5",
    "−1",
    "1",
    "−5"
   ],
   1,
   "2 − 3."
  ],
  [
   "The angle between $i + j$ and $j + k$ is",
   [
    "30°",
    "45°",
    "60°",
    "90°"
   ],
   2,
   "cos θ = 1/2."
  ],
  [
   "$j × i$ is",
   [
    "k",
    "−k",
    "0",
    "i"
   ],
   1,
   "Reverse order."
  ],
  [
   "If $a · b = 0$ and $a × b = 0$ with $a ≠ 0$, then",
   [
    "b = 0",
    "a ⊥ b",
    "a ∥ b",
    "b = a"
   ],
   0,
   "Both perpendicular and parallel."
  ],
  [
   "The area of the parallelogram on $i$ and $i + j$ is",
   [
    "2",
    "√2",
    "1/2",
    "1"
   ],
   3,
   "$|i × (i + j)| = |k|$."
  ],
  [
   "Direction cosines of the z-axis are",
   [
    "1, 1, 1",
    "1, 0, 0",
    "0, 1, 0",
    "0, 0, 1"
   ],
   3,
   "Along k."
  ],
  [
   "The midpoint of A(2, 0, 4) and B(0, 6, 2) is",
   [
    "(2, 6, 6)",
    "(1, 3, 3)",
    "(1, 6, 3)",
    "(2, 3, 1)"
   ],
   1,
   "Average the coordinates."
  ]
 ],
 "think": [
  {
   "q": "Can a vector have direction cosines 1/2, 1/2, 1/2?",
   "a": "No: their squares add to 3/4, not 1."
  },
  {
   "q": "Why is $|a × b|^{2} + (a · b)^{2} = |a|^{2}|b|^{2}$?",
   "a": "The left side is $|a|^{2}|b|^{2}(sin^{2}θ + cos^{2}θ)$."
  },
  {
   "q": "If $a + b + c = 0$, show that $a × b = b × c = c × a$.",
   "a": "Cross $a + b + c = 0$ with a: $a × b + a × c = 0$, so $a × b = c × a$. Crossing with b gives $b × c = a × b$ in the same way."
  },
  {
   "q": "Use vectors to show that the diagonals of a rhombus are perpendicular.",
   "s": [
    "Let the sides be a and b, with $|a| = |b|$.",
    "The diagonals are $a + b$ and $a − b$, and $(a + b) · (a − b) = |a|^{2} − |b|^{2} = 0$."
   ]
  }
 ],
 "hard": [
  {
   "q": "Show that the points with position vectors $−2i + 3j + 5k$, $i + 2j + 3k$, $7i − k$ are collinear.",
   "s": [
    "$AB = 3i − j − 2k$, $BC = 6i − 2j − 4k = 2 AB$.",
    "AB and BC are parallel and share B, so A, B, C lie on a line."
   ]
  },
  {
   "q": "Find $|a − b|$ if $|a| = 2$, $|b| = 3$ and $a · b = 4$.",
   "s": [
    "$|a − b|^{2} = |a|^{2} − 2a · b + |b|^{2} = 4 − 8 + 9 = 5$.",
    "$|a − b| = √5$."
   ]
  },
  {
   "q": "If a, b, c are unit vectors with $a + b + c = 0$, find $a · b + b · c + c · a$.",
   "s": [
    "$0 = |a + b + c|^{2} = 3 + 2(a · b + b · c + c · a)$.",
    "The sum is $−3/2$."
   ]
  },
  {
   "q": "Find the area of the triangle with vertices (1, 2, 3), (2, −1, 1), (1, 2, −4).",
   "s": [
    "$AB = i − 3j − 2k$, $AC = −7k$.",
    "$AB × AC = 21i + 7j$, of length $7√10$; the area is $7√10/2$."
   ]
  },
  {
   "q": "Find a vector of length 9 perpendicular to $4i − j + 3k$ and $−2i + j − 2k$.",
   "s": [
    "The cross product is $−i + 2j + 2k$, of length 3.",
    "Multiply by 3: $±(−3i + 6j + 6k)$."
   ]
  }
 ],
 "code": [
  {
   "q": "Dot and cross products from components.",
   "code": "def dot(a, b):\n    return sum(x * y for x, y in zip(a, b))\n\ndef cross(a, b):\n    return (a[1]*b[2] - a[2]*b[1],\n            a[2]*b[0] - a[0]*b[2],\n            a[0]*b[1] - a[1]*b[0])\n\na, b = (1, -7, 7), (3, -2, 2)\nprint(dot(a, b), cross(a, b))",
   "note": "a × b = 19j + 19k, as in Exercise 3, question 1.",
   "out": "31 (0, 19, 19)"
  },
  {
   "q": "The angle between two vectors.",
   "code": "from math import acos, degrees, sqrt\n\na, b = (1, -2, 3), (3, -2, 1)\nd = sum(x * y for x, y in zip(a, b))\nla = sqrt(sum(x * x for x in a))\nlb = sqrt(sum(x * x for x in b))\nprint(round(degrees(acos(d / (la * lb))), 3))",
   "note": "cos θ = 5/7, so θ ≈ 44.415°.",
   "out": "44.415"
  },
  {
   "q": "Area of a triangle from its vertices.",
   "code": "from math import sqrt\n\nA, B, C = (1, 1, 2), (2, 3, 5), (1, 5, 5)\nu = [q - p for p, q in zip(A, B)]\nv = [q - p for p, q in zip(A, C)]\nn = (u[1]*v[2] - u[2]*v[1],\n     u[2]*v[0] - u[0]*v[2],\n     u[0]*v[1] - u[1]*v[0])\nL = sqrt(sum(x * x for x in n))\nprint(n, round(L / 2, 4))",
   "note": "Half of √61 ≈ 3.9051.",
   "out": "(-6, -3, 4) 3.9051"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   14,
   19,
   24
  ]
 }
};
