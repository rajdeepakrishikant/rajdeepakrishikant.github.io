/* Chapter 11: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 11,
 "ready": {
  "know": [
   "Vectors, scalar and vector products (Chapter 10)",
   "Coordinates in space (Class XI, Chapter 11)",
   "Direction cosines of a vector (Chapter 10)"
  ],
  "q": [
   [
    "$(1, 2, 2) · (2, −1, 0)$ is",
    [
     "0",
     "4",
     "−4",
     "2"
    ],
    0,
    "2 − 2 + 0."
   ],
   [
    "$|i × j|$ is",
    [
     "0",
     "1",
     "√2",
     "2"
    ],
    1,
    "$i × j = k$."
   ],
   [
    "The length of $(2, −3, 6)$ is",
    [
     "5",
     "7",
     "11",
     "49"
    ],
    1,
    "√(4 + 9 + 36)."
   ]
  ]
 },
 "origin": {
  "h": [
   "René Descartes and Pierre de Fermat brought coordinates into geometry in the 1630s, at first in the plane. Alexis Clairaut and Leonhard Euler extended them to three dimensions in the 1700s.",
   "Joseph-Louis Lagrange wrote the equations of lines and planes in space in a form close to the one used today, and Gibbs recast them in vector notation around 1880."
  ],
  "use": [
   "Air-traffic controllers check how close two flight paths come: the shortest distance between two lines.",
   "Robots and 3D printers move their tools along straight lines given by vector equations.",
   "Video games test whether a ray of light or a bullet meets an object."
  ]
 },
 "watch": [
  [
   "Direction ratios must satisfy $a^{2} + b^{2} + c^{2} = 1$",
   "Only direction cosines do; ratios can be any multiple."
  ],
  [
   "Read the direction of $(1 − x)/3$ as 3",
   "Rewrite as $(x − 1)/(−3)$: the ratio is −3."
  ],
  [
   "$cos θ = b_{1} · b_{2}/(|b_{1}||b_{2}|)$ for lines",
   "For lines take the absolute value, so that θ ≤ 90°."
  ],
  [
   "Skew lines have $d = 0$",
   "d = 0 means they meet; skew lines have d > 0."
  ],
  [
   "Use the skew-line formula for parallel lines",
   "$b_{1} × b_{2} = 0$ then; use $|b × (a_{2} − a_{1})|/|b|$."
  ]
 ],
 "more": [
  {
   "t": "Planes",
   "p": "A plane through the point with position vector a, perpendicular to the normal n, is $(r − a) · n = 0$; in coordinates, $Ax + By + Cz = D$ with $n = (A, B, C)$.",
   "e": "The plane through (1, 0, 0), (0, 1, 0), (0, 0, 1) is $x + y + z = 1$."
  },
  {
   "t": "Distance from a point to a plane",
   "p": "The distance from $(x_{1}, y_{1}, z_{1})$ to $Ax + By + Cz = D$ is $|Ax_{1} + By_{1} + Cz_{1} − D|/√(A^{2} + B^{2} + C^{2})$.",
   "e": "From the origin to $2x − y + 2z = 6$: $6/3 = 2$."
  },
  {
   "t": "Where a line meets a plane",
   "p": "Substitute $r = a + λb$ into the plane’s equation and solve for λ. If $b · n = 0$ the line is parallel to the plane.",
   "e": "The line $r = λ(1, 1, 1)$ meets $x + y + z = 6$ at λ = 2: the point (2, 2, 2)."
  }
 ],
 "mcq": [
  [
   "Direction cosines of the y-axis are",
   [
    "1, 0, 0",
    "0, 1, 0",
    "0, 0, 1",
    "1, 1, 1"
   ],
   1,
   "Along j."
  ],
  [
   "If $l = m = n$, then l =",
   [
    "1",
    "±1/√3",
    "1/3",
    "±1/√2"
   ],
   1,
   "$3l^{2} = 1$."
  ],
  [
   "The line $(x − 2)/3 = (y + 1)/4 = z/5$ passes through",
   [
    "(2, −1, 0)",
    "(3, 4, 5)",
    "(−2, 1, 0)",
    "(0, 0, 0)"
   ],
   0,
   "λ = 0."
  ],
  [
   "Lines with directions $(1, 2, 3)$ and $(2, 4, 6)$ are",
   [
    "perpendicular",
    "parallel",
    "skew",
    "at 45°"
   ],
   1,
   "Proportional."
  ],
  [
   "The angle between lines with directions $(1, 0, 0)$ and $(1, 1, 0)$ is",
   [
    "30°",
    "45°",
    "60°",
    "90°"
   ],
   1,
   "cos θ = 1/√2."
  ],
  [
   "Two lines meet if their shortest distance is",
   [
    "1",
    "0",
    "∞",
    "negative"
   ],
   1,
   "They share a point."
  ],
  [
   "The direction ratios of the line through (1, 2, 3) and (4, 6, 3) are",
   [
    "3, 4, 0",
    "5, 8, 6",
    "1, 2, 3",
    "4, 6, 3"
   ],
   0,
   "Differences."
  ],
  [
   "The shortest distance between $r = λi$ and $r = j + μk$ is",
   [
    "0",
    "1",
    "√2",
    "2"
   ],
   1,
   "$b_{1} × b_{2} = −j$, $a_{2} − a_{1} = j$."
  ]
 ],
 "think": [
  {
   "q": "Can a line make angles of 45° with all three axes?",
   "a": "No: $3 · (1/√2)^{2} = 3/2 ≠ 1$."
  },
  {
   "q": "In the plane, two lines either meet or are parallel. Why is space different?",
   "a": "Two lines in space need not lie in one plane. If they do not, they cannot meet and need not be parallel: they are skew."
  },
  {
   "q": "Why does $d = 0$ in the skew-line formula mean the lines meet?",
   "a": "d = 0 means $a_{2} − a_{1}$ lies in the plane of $b_{1}$ and $b_{2}$, so both lines lie in one plane; not being parallel, they meet."
  },
  {
   "q": "Find the foot of the perpendicular from (1, 2, 3) to the x-axis.",
   "s": [
    "The foot is $(t, 0, 0)$ with $(1 − t, 2, 3) · (1, 0, 0) = 0$.",
    "So $t = 1$: the foot is (1, 0, 0), at distance √13."
   ]
  }
 ],
 "hard": [
  {
   "q": "Find the point where $(x − 1)/2 = (y − 2)/3 = (z − 3)/4$ and $(x − 4)/5 = (y − 1)/2 = z$ meet.",
   "s": [
    "Points $(1 + 2λ, 2 + 3λ, 3 + 4λ)$ and $(4 + 5μ, 1 + 2μ, μ)$.",
    "Equate: $2λ − 5μ = 3$, $3λ − 2μ = −1$, giving $λ = −1$, $μ = −1$; check $3 + 4λ = −1 = μ$.",
    "They meet at $(−1, −1, −1)$."
   ]
  },
  {
   "q": "Find the image of (1, 6, 3) in the line $x = (y − 1)/2 = (z − 2)/3$.",
   "s": [
    "Foot $F = (λ, 1 + 2λ, 2 + 3λ)$ with $(λ − 1, 2λ − 5, 3λ − 1) · (1, 2, 3) = 0$: $14λ − 14 = 0$, λ = 1.",
    "F = (1, 3, 5); the image is $2F − P = (1, 0, 7)$."
   ]
  },
  {
   "q": "Find the shortest distance between $r = (1 − t)i + (t − 2)j + (3 − 2t)k$ and $r = (s + 1)i + (2s − 1)j − (2s + 1)k$.",
   "s": [
    "$a_{1} = (1, −2, 3)$, $b_{1} = (−1, 1, −2)$; $a_{2} = (1, −1, −1)$, $b_{2} = (1, 2, −2)$.",
    "$b_{1} × b_{2} = (2, −4, −3)$, length √29; $a_{2} − a_{1} = (0, 1, −4)$.",
    "$d = |0 − 4 + 12|/√29 = 8/√29$."
   ]
  },
  {
   "q": "Find the equation of the line through (1, 2, −4) perpendicular to both $(x − 8)/3 = (y + 19)/(−16) = (z − 10)/7$ and $(x − 15)/3 = (y − 29)/8 = (z − 5)/(−5)$.",
   "s": [
    "Direction $(3, −16, 7) × (3, 8, −5) = (24, 36, 72)$, or $(2, 3, 6)$.",
    "$(x − 1)/2 = (y − 2)/3 = (z + 4)/6$."
   ]
  }
 ],
 "code": [
  {
   "q": "Shortest distance between two lines.",
   "code": "def cross(a, b):\n    return (a[1]*b[2] - a[2]*b[1],\n            a[2]*b[0] - a[0]*b[2],\n            a[0]*b[1] - a[1]*b[0])\n\na1, b1 = (1, 2, 1), (1, -1, 1)\na2, b2 = (2, -1, -1), (2, 1, 2)\nn = cross(b1, b2)\nw = [q - p for p, q in zip(a1, a2)]\nd = abs(sum(x * y for x, y in zip(w, n)))\nL = sum(x * x for x in n) ** .5\nprint(n, round(d / L, 4))",
   "note": "n = (−3, 0, 3) and d = 9/(3√2) ≈ 2.1213.",
   "out": "(-3, 0, 3) 2.1213"
  },
  {
   "q": "Direction cosines from two points.",
   "code": "A, B = (-2, 4, -5), (1, 2, 3)\nv = [q - p for p, q in zip(A, B)]\nL = sum(x * x for x in v) ** .5\nprint(v, [round(x / L, 4) for x in v])",
   "note": "Ratios (3, −2, 8); dividing by √77 gives the cosines.",
   "out": "[3, -2, 8] [0.3419, -0.2279, 0.9117]"
  },
  {
   "q": "Find the closest points of two skew lines numerically.",
   "code": "import itertools\nbest = None\ngrid = [i / 50 for i in range(-200, 201)]\nfor s, t in itertools.product(grid, grid):\n    p = (s, 0, 0)\n    q = (1, 2 + t, t)\n    d = sum((x - y) ** 2 for x, y in zip(p, q))\n    if best is None or d < best[0]:\n        best = (d, s, t)\nprint(round(best[0] ** .5, 4), best[1:])",
   "note": "The search finds d ≈ 1.4142 = √2 at s = 1, t = −1.",
   "out": "1.4142 (1.0, -1.0)"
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
