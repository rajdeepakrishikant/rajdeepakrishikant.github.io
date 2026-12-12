/* Chapter 9: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 9,
 "ready": {
  "know": [
   "Distance between two points of the plane",
   "Midpoint of a segment",
   "tan of the standard angles (Chapter 3)"
  ],
  "q": [
   [
    "The distance between (1, 2) and (4, 6) is",
    [
     "7",
     "5",
     "25",
     "√7"
    ],
    1,
    "$√(9 + 16)$."
   ],
   [
    "The midpoint of (2, −3) and (6, 5) is",
    [
     "(4, 1)",
     "(8, 2)",
     "(4, 4)",
     "(2, 4)"
    ],
    0,
    "Take the mean of each coordinate."
   ],
   [
    "tan 135° is",
    [
     "1",
     "√3",
     "−1",
     "0"
    ],
    2,
    "$tan(180° − 45°) = −tan 45°$."
   ]
  ]
 },
 "origin": {
  "h": [
   "In 1637 René Descartes published La Géométrie, in which curves are studied through equations. Pierre de Fermat, too, brought algebra into geometry in those years.",
   "Before them geometry and algebra were two subjects. Since then a question about lines can be answered by solving equations, and an equation can be seen as a picture."
  ],
  "use": [
   "A map app finds how far you are from a road by the distance from a point to a line.",
   "In data science a straight line is fitted through measured points to make a forecast.",
   "Computer screens draw every shape from straight edges."
  ],
  "src": [
   "descartes",
   "fermat"
  ]
 },
 "watch": [
  [
   "$m = (x₂ − x₁)/(y₂ − y₁)$",
   "Rise over run: $m = (y₂ − y₁)/(x₂ − x₁)$."
  ],
  [
   "A vertical line has slope 0",
   "A horizontal line has slope 0. A vertical line has no slope."
  ],
  [
   "Perpendicular lines have opposite slopes",
   "They have $m₁m₂ = −1$: 2 and −1/2, not 2 and −2."
  ],
  [
   "The slope of $3x + 4y = 5$ is 3/4",
   "It is $−A/B = −3/4$."
  ],
  [
   "The distance between $3x + 4y = 5$ and $6x + 8y = 30$ is $25/5$",
   "Make the left sides equal first: $3x + 4y = 15$. The distance is $10/5 = 2$."
  ],
  [
   "Only lines of the form $y = mx + c$ are tried",
   "The vertical line $x = a$ is missed. Check it separately."
  ]
 ],
 "more": [
  {
   "t": "Area of a triangle from its corners",
   "r": [
    "The area of the triangle with corners $(x₁, y₁), (x₂, y₂), (x₃, y₃)$ is $$(1/2) |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|$$ It is 0 exactly when the points lie on one line.",
    "Drop perpendiculars to the x-axis. The triangle is a sum and difference of three trapezia, of areas such as $(1/2)(y₁ + y₂)(x₂ − x₁)$. Add them and collect terms."
   ],
   "e": "Corners (1, 1), (5, 2), (2, 6): $(1/2)|1(−4) + 5(5) + 2(−1)| = 19/2$."
  },
  {
   "t": "All lines through a common point",
   "r": [
    "If the lines $L₁ = 0$ and $L₂ = 0$ meet at P, then for every number k $$L₁ + kL₂ = 0$$ is a line through P.",
    "At P both $L₁$ and $L₂$ are 0, so $L₁ + kL₂ = 0$ too. The equation is of the first degree, so it is a line."
   ],
   "e": "Through the common point of $x + y = 5$ and $x − 2y = −4$, and (0, 0): $(x + y − 5) + k(x − 2y + 4) = 0$ at (0, 0) gives $k = 5/4$, and the line is $3x = 2y$."
  },
  {
   "t": "Two sides of a line",
   "p": "For points not on the line $Ax + By + C = 0$, the sign of $Ax + By + C$ is the same for all points on one side and changes on the other.",
   "e": "For $2x − y − 3$: at (1, 1) it is −2, at (3, −2) it is 5. The points lie on opposite sides."
  }
 ],
 "mcq": [
  [
   "A line cuts off equal intercepts, not 0, on the axes. Its slope is",
   [
    "1",
    "0",
    "−1",
    "±1"
   ],
   2,
   "$x + y = a$."
  ],
  [
   "The area of the triangle made by $3x + 4y = 12$ and the axes is",
   [
    "6",
    "12",
    "7",
    "24"
   ],
   0,
   "Intercepts 4 and 3."
  ],
  [
   "The mirror image of (2, 5) in the line $y = x$ is",
   [
    "(−2, −5)",
    "(2, −5)",
    "(−5, −2)",
    "(5, 2)"
   ],
   3,
   "The coordinates change places."
  ],
  [
   "$kx + 2y = 3$ and $3x − y = 1$ are perpendicular for k equal to",
   [
    "−6",
    "2/3",
    "3/2",
    "−2/3"
   ],
   1,
   "$−k/2 × 3 = −1$."
  ],
  [
   "For every value of m, the line $y − 2 = m(x + 1)$ passes through",
   [
    "(1, −2)",
    "(0, 0)",
    "(−1, 2)",
    "(2, −1)"
   ],
   2,
   "Both sides are 0 there."
  ],
  [
   "The medians of the triangle with corners (0, 0), (6, 0), (3, 9) meet at",
   [
    "(3, 3)",
    "(3, 4.5)",
    "(4.5, 3)",
    "(2, 3)"
   ],
   0,
   "Take the mean of the three corners."
  ],
  [
   "The lines $x = 2$ and $y = √3 x$ meet at an angle of",
   [
    "60°",
    "45°",
    "90°",
    "30°"
   ],
   3,
   "The second makes 60° with the x-axis, the first 90°."
  ],
  [
   "The number of lines through (1, 2) at distance 3 from the origin is",
   [
    "1",
    "0",
    "2",
    "infinitely many"
   ],
   1,
   "No line through (1, 2) is farther from O than $√5 < 3$."
  ]
 ],
 "think": [
  {
   "q": "A line has many equations: $x + 2y = 3$, $2x + 4y = 6$, … When do $A₁x + B₁y + C₁ = 0$ and $A₂x + B₂y + C₂ = 0$ describe the same line?",
   "a": "When one is a multiple of the other: $A₁ = tA₂$, $B₁ = tB₂$, $C₁ = tC₂$ for some $t ≠ 0$. If only the first two hold, the lines are parallel."
  },
  {
   "q": "Why must the proof that perpendicular slopes have product −1 leave out vertical lines?",
   "a": "A vertical line has no slope, since $tan 90°$ does not exist. A vertical and a horizontal line are perpendicular, but there is no product to form."
  },
  {
   "q": "Prove with coordinates that the midpoints of the sides of any quadrilateral are the corners of a parallelogram.",
   "s": [
    "Let the corners be $(xₖ, yₖ)$, $k = 1, 2, 3, 4$. The midpoints are $((x₁ + x₂)/2, (y₁ + y₂)/2)$ and so on.",
    "From the first midpoint to the second: $((x₃ − x₁)/2, (y₃ − y₁)/2)$. From the fourth to the third: the same.",
    "Two opposite sides are equal and parallel, so it is a parallelogram."
   ]
  },
  {
   "q": "Of all segments from a point P to a line, why is the perpendicular the shortest?",
   "a": "Any other segment is the hypotenuse of a right triangle that has the perpendicular as one side."
  }
 ],
 "hard": [
  {
   "q": "Find the line pair that bisects the angles between $3x − 4y + 2 = 0$ and $4x − 3y + 5 = 0$.",
   "s": [
    "A point of a bisector is equally far from both lines: $|3x − 4y + 2|/5 = |4x − 3y + 5|/5$.",
    "With equal signs: $x + y + 3 = 0$. With opposite signs: $7x − 7y + 7 = 0$, or $x − y + 1 = 0$.",
    "The two bisectors are perpendicular, as they should be."
   ]
  },
  {
   "q": "A ray of light from (1, 2) is reflected at the x-axis and passes through (5, 3). Where does it meet the axis?",
   "s": [
    "The path after reflection lies on the line from the mirror image (1, −2) to (5, 3).",
    "Its slope is $5/4$: $y + 2 = (5/4)(x − 1)$.",
    "$y = 0$ gives $x = 1 + 8/5 = 13/5$: the point (13/5, 0)."
   ]
  },
  {
   "q": "Find all lines through (2, 3) at distance 2 from the origin.",
   "s": [
    "$y − 3 = m(x − 2)$, or $mx − y + 3 − 2m = 0$: $|3 − 2m|/√(m² + 1) = 2$.",
    "$9 − 12m + 4m² = 4m² + 4$ gives only $m = 5/12$: $5x − 12y + 26 = 0$.",
    "The vertical line $x = 2$ has no slope, but it is 2 away from O as well. So there are two lines."
   ]
  },
  {
   "q": "Show that the lines $(2 + k)x + (1 − k)y = 5 + k$ all pass through one point.",
   "s": [
    "Collect the terms with k: $(2x + y − 5) + k(x − y − 1) = 0$.",
    "The point must satisfy $2x + y = 5$ and $x − y = 1$: $(2, 1)$.",
    "There both brackets are 0, for every k."
   ]
  },
  {
   "q": "Find the point where the altitudes of the triangle with corners A(0, 0), B(4, 0), C(1, 3) meet.",
   "s": [
    "The altitude from C is perpendicular to AB: $x = 1$.",
    "BC has slope $3/(−3) = −1$, so the altitude from A has slope 1: $y = x$.",
    "They meet at (1, 1). Check: the altitude from B has slope $−1/3$ and passes through (1, 1)."
   ]
  },
  {
   "q": "A = (0, 0) and B = (4, 3). Find the path of a point P for which the triangle ABP has area 5.",
   "s": [
    "Area $= (1/2)|4y − 3x| = 5$.",
    "$3x − 4y = 10$ or $3x − 4y = −10$.",
    "Two lines parallel to AB, each 2 away from it: $(1/2) · 5 · 2 = 5$."
   ]
  }
 ],
 "code": [
  {
   "q": "Write a function for the area of a polygon whose corners are given in order.",
   "code": "def area(P):\n    s = 0\n    for i in range(len(P)):\n        x1, y1 = P[i - 1]\n        x2, y2 = P[i]\n        s += x1*y2 - x2*y1\n    return abs(s) / 2\n\nprint(area([(1, 1), (5, 2), (2, 6)]))\nprint(area([(0, 0), (4, 0), (4, 3), (0, 3)]))",
   "note": "<code>P[-1]</code> is the last corner, so the polygon closes by itself.",
   "out": "9.5\n12.0"
  },
  {
   "q": "A delivery van drives from (0, 0) towards (8, 6). Which of these houses is nearest to the road? What does the program print?",
   "show": "H = {\"A\": (2, 3), \"B\": (5, 2), \"C\": (6, 5)}\nfor n, (x, y) in H.items():\n    print(n, abs(6*x - 8*y) / 10)",
   "note": "The road is $6x − 8y = 0$. House C is nearest.",
   "out": "A 1.2\nB 1.4\nC 0.4"
  },
  {
   "q": "Find the line $y = mx + c$ that fits (1, 2), (2, 3), (3, 5), (4, 6) best, trying slopes and intercepts in steps of 0.1. Best means the least sum of squared errors.",
   "code": "P = [(1, 2), (2, 3), (3, 5), (4, 6)]\nbest = None\nfor i in range(0, 31):\n    for j in range(-20, 21):\n        m, c = i/10, j/10\n        e = sum((y - m*x - c)**2 for x, y in P)\n        if best is None or e < best[0]:\n            best = (round(e, 2), m, c)\nprint(best)",
   "note": "This is the idea behind fitting a line to data.",
   "out": "(0.2, 1.4, 0.5)"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   12,
   17,
   21,
   27
  ]
 }
};
