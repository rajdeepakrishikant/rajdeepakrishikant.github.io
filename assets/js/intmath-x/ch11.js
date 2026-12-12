/* Chapter 11: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 11,
 "ready": {
  "know": [
   "Distance and midpoint in the plane",
   "Circles and their equations (Chapter 10)",
   "The theorem of Pythagoras, used twice"
  ],
  "q": [
   [
    "The diagonal of a rectangle with sides 6 and 8 is",
    [
     "14",
     "10",
     "48",
     "√14"
    ],
    1,
    "$√(36 + 64)$."
   ],
   [
    "$x² + y² = 25$ passes through",
    [
     "(5, 5)",
     "(2, 3)",
     "(−3, 4)",
     "(1, 5)"
    ],
    2,
    "$9 + 16 = 25$."
   ],
   [
    "A cube has how many edges?",
    [
     "12",
     "6",
     "8",
     "10"
    ],
    0,
    "4 on top, 4 at the bottom, 4 upright."
   ]
  ]
 },
 "origin": {
  "h": [
   "Coordinates were first used mainly for curves in the plane. In 1731 Alexis Clairaut, still a very young man, published a book on curves that do not lie in a plane.",
   "Euler, in the same century, studied surfaces and how strongly they bend at each point."
  ],
  "use": [
   "GPS finds a place in space from its distances to several satellites.",
   "A 3D printer is told where to go by lists of points (x, y, z).",
   "Films and games store every object as points in space and draw them on a flat screen."
  ],
  "src": [
   "descartes",
   "clairaut",
   "euler"
  ]
 },
 "watch": [
  [
   "$y = 0$ is the x-axis",
   "In space $y = 0$ is the whole zx-plane. The x-axis needs $y = 0$ and $z = 0$."
  ],
  [
   "The distance of (3, 4, 5) from the z-axis is 5 because z = 5",
   "It is $√(3² + 4²)$, which here is also 5. For (3, 4, 9) it is still 5."
  ],
  [
   "The distance of (a, b, c) from the xy-plane is $√(a² + b²)$",
   "It is $|c|$. $√(a² + b²)$ is the distance from the z-axis."
  ],
  [
   "$x² + y² = 9$ is a circle in space",
   "z is free, so it is a cylinder around the z-axis."
  ],
  [
   "Two lines in space that do not meet are parallel",
   "They may also be skew, like a bridge and the river below it."
  ],
  [
   "Four equal sides make a rhombus",
   "In space the four points may not lie in one plane. Compare the midpoints of the diagonals."
  ]
 ],
 "more": [
  {
   "t": "Dividing a segment",
   "r": [
    "The point that divides the segment from $(x₁, y₁, z₁)$ to $(x₂, y₂, z₂)$ in the ratio m : n is $$((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n), (mz₂ + nz₁)/(m + n))$$",
    "Planes parallel to the yz-plane through the three points cut the segment in the same ratio as they cut the x-axis. So $(x − x₁) : (x₂ − x) = m : n$. Solve for x, and do the same for y and z."
   ],
   "e": "A triangle’s medians meet at the mean of its corners, as in the plane: for (1, 0, 2), (3, 4, 0), (2, 2, 4) this is (2, 2, 2)."
  },
  {
   "t": "The direction of a line",
   "p": "For P = (a, b, c) at distance r from O, the line OP makes angles α, β, γ with the axes, where $cos α = a/r$, $cos β = b/r$, $cos γ = c/r$. These are its <b>direction cosines</b>.",
   "r": [
    "$cos²α + cos²β + cos²γ = 1$",
    "$(a² + b² + c²)/r² = 1$."
   ],
   "e": "For (1, 2, 2), $r = 3$: the cosines are $1/3, 2/3, 2/3$."
  },
  {
   "t": "Angle between two directions",
   "r": [
    "For $P = (a₁, b₁, c₁)$ and $Q = (a₂, b₂, c₂)$, the angle POQ = θ satisfies $$cos θ = (a₁a₂ + b₁b₂ + c₁c₂)/(OP · OQ)$$ OP and OQ are perpendicular exactly when $a₁a₂ + b₁b₂ + c₁c₂ = 0$.",
    "The cosine rule gives $PQ² = OP² + OQ² − 2 · OP · OQ · cos θ$. Write the squares in coordinates: everything cancels except $a₁a₂ + b₁b₂ + c₁c₂$."
   ],
   "e": "(1, 2, 2) and (2, 1, −2): $2 + 2 − 4 = 0$, a right angle."
  }
 ],
 "mcq": [
  [
   "The point that divides the segment from (1, 2, 3) to (4, 5, 9) in the ratio 1 : 2 is",
   [
    "(3, 4, 7)",
    "(2.5, 3.5, 6)",
    "(2, 3, 5)",
    "(5, 7, 12)"
   ],
   2,
   "$((4 + 2)/3, (5 + 4)/3, (9 + 6)/3)$."
  ],
  [
   "In space $y = 0$ and $z = 0$ together describe",
   [
    "the x-axis",
    "the yz-plane",
    "the origin",
    "the zx-plane"
   ],
   0,
   "Only x is free."
  ],
  [
   "The yz-plane divides the segment from (−2, 4, 7) to (3, −5, 8) in the ratio",
   [
    "3 : 2",
    "1 : 1",
    "4 : 5",
    "2 : 3"
   ],
   3,
   "$x = 0$: $3m − 2n = 0$."
  ],
  [
   "How many points have $|x| = |y| = |z| = 2$?",
   [
    "2",
    "8",
    "6",
    "4"
   ],
   1,
   "One in each octant: the corners of a cube."
  ],
  [
   "A line makes equal angles with the three axes. The cosine of the angle is",
   [
    "$±1/√3$",
    "$±1/3$",
    "$±1/2$",
    "$±√3/2$"
   ],
   0,
   "$3 cos²α = 1$."
  ],
  [
   "$x² + y² + z² − 2x + 4y − 4 = 0$ is a sphere of radius",
   [
    "2",
    "4",
    "3",
    "9"
   ],
   2,
   "$(x − 1)² + (y + 2)² + z² = 9$."
  ],
  [
   "The distance between the planes $z = −2$ and $z = 5$ is",
   [
    "3",
    "5",
    "2",
    "7"
   ],
   3,
   "$5 − (−2)$."
  ],
  [
   "The angle between OP and OQ for P(1, 1, 0), Q(0, 1, 1) is",
   [
    "45°",
    "60°",
    "90°",
    "30°"
   ],
   1,
   "$cos θ = 1/(√2 √2) = 1/2$."
  ]
 ],
 "think": [
  {
   "q": "Why are there eight octants in space when the plane has four quadrants? How many parts would there be on a line, and in a space with four axes?",
   "a": "Each coordinate can be positive or negative, which doubles the number of parts: $2, 4, 8$ for one, two and three axes. With four axes there are $2⁴ = 16$."
  },
  {
   "q": "Can a line make angles of 45°, 45° and 45° with the three axes? Can it make 60°, 60° and 45°?",
   "a": "$3 · (1/2) ≠ 1$, so the first is impossible. $1/4 + 1/4 + 1/2 = 1$, so the second is possible."
  },
  {
   "q": "A table with four legs may rock, but one with three never does. Why?",
   "a": "Through three points not on a line there is always a plane, so three feet always rest on the floor. The fourth foot may lie off the plane of the other three."
  },
  {
   "q": "Explain why $(x − a)² + (y − b)² + (z − c)² = r²$ is a sphere, but $(x − a)² + (y − b)² = r²$ is not.",
   "a": "The first says that the distance from (a, b, c) is r. The second fixes only the distance from the line $x = a, y = b$, which is parallel to the z-axis: a cylinder."
  }
 ],
 "hard": [
  {
   "q": "Find the angle between two diagonals of a cube.",
   "s": [
    "Take the cube with side 1 and a corner at O. Two diagonals have the directions (1, 1, 1) and (1, 1, −1).",
    "$cos θ = (1 + 1 − 1)/(√3 · √3) = 1/3$.",
    "θ is about 70.5°."
   ]
  },
  {
   "q": "A box has edges 3, 4 and 5. An ant walks on its surface from one corner to the opposite corner. How long is the shortest way?",
   "s": [
    "Unfold two faces that share an edge. The way becomes the diagonal of a rectangle.",
    "There are three possible rectangles: $7 × 5$, $8 × 4$ and $9 × 3$, with diagonals $√74, √80, √90$.",
    "The shortest way is $√74 ≈ 8.6$."
   ]
  },
  {
   "q": "Find the point of the plane $x + 2y + 2z = 9$ that is nearest to the origin.",
   "s": [
    "Let P = (x, y, z) be in the plane and N = (1, 2, 2), with ON = 3. Then $9 = x + 2y + 2z = OP · 3 · cos θ$.",
    "So $OP = 3/cos θ ≥ 3$, with equality when P lies in the direction of N.",
    "P = (1, 2, 2), since $1 + 4 + 4 = 9$. The distance is 3."
   ]
  },
  {
   "q": "A(1, 0, 2), B(3, 4, 6) and C(2, 5, 1) are three corners of a parallelogram. Find every possible fourth corner.",
   "s": [
    "The diagonals bisect each other, so the fourth corner is one corner plus another minus the third.",
    "$A + C − B = (0, 1, −3)$, $A + B − C = (2, −1, 7)$, $B + C − A = (4, 9, 5)$.",
    "There are three parallelograms."
   ]
  },
  {
   "q": "Where does the line through (1, 2, 3) and (3, 4, 7) meet the xy-plane?",
   "s": [
    "Its points are $(1 + 2t, 2 + 2t, 3 + 4t)$.",
    "$z = 0$ gives $t = −3/4$.",
    "The point is (−1/2, 1/2, 0)."
   ]
  },
  {
   "q": "One sphere has centre O and radius 5, another has centre (0, 0, 6) and radius $√13$. In what curve do they meet?",
   "s": [
    "$x² + y² + z² = 25$ and $x² + y² + (z − 6)² = 13$. Subtract: $12z − 36 = 12$, so $z = 4$.",
    "Then $x² + y² = 25 − 16 = 9$.",
    "They meet in a circle of radius 3 in the plane $z = 4$, with centre (0, 0, 4)."
   ]
  }
 ],
 "code": [
  {
   "q": "Write a program that finds the two points of a list that are nearest to each other.",
   "code": "from math import dist\nfrom itertools import combinations\nP = [(1, 2, 3), (4, 0, 1), (2, 2, 5),\n     (0, 7, 1), (4, 1, 3)]\nA, B = min(combinations(P, 2),\n           key=lambda c: dist(c[0], c[1]))\nprint(A, B, round(dist(A, B), 3))",
   "note": "5 points have 10 pairs; 1000 points have 499500. Faster ways are known for long lists.",
   "out": "(1, 2, 3) (2, 2, 5) 2.236"
  },
  {
   "q": "To draw a point of space on a screen at distance 1 from the eye, (x, y, z) is shown at $(x/z, y/z)$. What does the program print, and what does it say about far objects?",
   "show": "for z in (2, 4, 8):\n    print([(x/z, y/z)\n           for x, y in ((-1, -1), (1, 1))])",
   "note": "Twice as far away, the square looks half as large.",
   "out": "[(-0.5, -0.5), (0.5, 0.5)]\n[(-0.25, -0.25), (0.25, 0.25)]\n[(-0.125, -0.125), (0.125, 0.125)]"
  }
 ],
 "cuts": {
  "flow": [
   0,
   6,
   12,
   17,
   21,
   27
  ]
 }
};
