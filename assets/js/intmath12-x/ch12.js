/* Chapter 12: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 12,
 "ready": {
  "know": [
   "Linear inequalities in two variables (Class XI, Chapter 5)",
   "Drawing straight lines from their equations",
   "Solving two linear equations together"
  ],
  "q": [
   [
    "Which side of $x + y = 4$ is $x + y ≤ 4$?",
    [
     "the side containing (0, 0)",
     "the side containing (5, 5)",
     "both sides",
     "neither"
    ],
    0,
    "0 + 0 ≤ 4."
   ],
   [
    "The lines $x + y = 5$ and $x − y = 1$ meet at",
    [
     "(2, 3)",
     "(3, 2)",
     "(4, 1)",
     "(1, 4)"
    ],
    1,
    "Add: 2x = 6."
   ],
   [
    "The line $2x + 3y = 12$ cuts the y-axis at",
    [
     "(0, 6)",
     "(0, 4)",
     "(6, 0)",
     "(0, 3)"
    ],
    1,
    "Put x = 0."
   ]
  ]
 },
 "origin": {
  "h": [
   "Leonid Kantorovich formulated linear programming in 1939 to plan production in Soviet plywood factories, and shared the 1975 Nobel Prize in Economics for it.",
   "In 1947 George Dantzig, working on US Air Force planning, invented the simplex method, which walks from corner to corner of the feasible region. It remains one of the most used algorithms in the world."
  ],
  "use": [
   "Airlines assign crews and aircraft to flights at the least cost.",
   "Refineries choose blends of crude oil to meet demand for petrol and diesel.",
   "Dieticians plan the cheapest meals that meet nutritional needs."
  ]
 },
 "watch": [
  [
   "Check only the corners of a bounded region and forget the origin",
   "The origin is a corner when $x, y ≥ 0$ cut off nothing else; include it."
  ],
  [
   "On an unbounded region, take the best corner value as the answer",
   "First check that the open half-plane beyond it misses the region."
  ],
  [
   "Shade the wrong side of $x + 2y ≥ 4$",
   "Test (0, 0): 0 ≥ 4 is false, so shade the side away from the origin."
  ],
  [
   "Answer with the optimal point only",
   "Give the optimal value of Z as well as where it is reached."
  ],
  [
   "Assume the answer must be a single point",
   "If two corners tie, every point of the edge between them is optimal."
  ]
 ],
 "more": [
  {
   "t": "The simplex method",
   "p": "With many variables we cannot draw the region. The simplex method moves from one corner to a neighbouring corner with a better value of Z, and stops when no neighbour is better.",
   "e": "Problems with millions of variables are solved this way every day."
  },
  {
   "t": "Integer programming",
   "p": "Often the answers must be whole numbers, such as numbers of buses. The best corner may not be a lattice point, and rounding it can lose optimality or feasibility.",
   "e": "Maximise $y$ subject to $−x + y ≤ 1/2$, $x + y ≤ 7/2$: the corner (3/2, 2) is not whole; the best whole points give y = 1."
  },
  {
   "t": "Duality",
   "p": "Every linear programme has a twin, its dual. Maximising profit from scarce resources corresponds to minimising the value placed on those resources, and the two optimal values are equal.",
   "e": "The dual of maximise $3x + 4y$, $x + 2y ≤ 8$, $3x + 2y ≤ 12$ is minimise $8u + 12v$ with $u + 3v ≥ 3$, $2u + 2v ≥ 4$; both optima are 18."
  }
 ],
 "mcq": [
  [
   "The feasible region of an LPP is always",
   [
    "a convex set",
    "a triangle",
    "bounded",
    "non-empty"
   ],
   0,
   "An intersection of half-planes."
  ],
  [
   "On a bounded feasible region the maximum of Z occurs",
   [
    "at the origin",
    "inside the region",
    "at a corner point",
    "nowhere"
   ],
   2,
   "The corner point theorem."
  ],
  [
   "Corner values of Z are 6, 9, 9, 4. The maximum is reached at",
   [
    "one corner",
    "two corners and the edge between",
    "no point",
    "every point"
   ],
   1,
   "If the corners are adjacent."
  ],
  [
   "The constraints $x + y ≤ 2$, $x + y ≥ 5$ give",
   [
    "a triangle",
    "an unbounded region",
    "an empty region",
    "a line"
   ],
   2,
   "Both cannot hold."
  ],
  [
   "Z = 4x + y on corners (0, 0), (3, 0), (2, 2), (0, 3): the maximum is",
   [
    "12",
    "10",
    "3",
    "9"
   ],
   0,
   "4 · 3."
  ],
  [
   "In the diet problem, the objective is usually to",
   [
    "maximise cost",
    "minimise cost",
    "maximise vitamins",
    "minimise vitamins"
   ],
   1,
   "Cheapest diet meeting needs."
  ],
  [
   "The variables x, y ≥ 0 are called",
   [
    "objective",
    "non-negative constraints",
    "corners",
    "slack"
   ],
   1,
   "Quantities cannot be negative."
  ],
  [
   "Z = x + y on $x + 2y ≥ 4$, $x, y ≥ 0$ has",
   [
    "maximum 4",
    "minimum 2, no maximum",
    "minimum 4",
    "no minimum"
   ],
   1,
   "Corners (4, 0), (0, 2)."
  ]
 ],
 "think": [
  {
   "q": "Why must the maximum of a linear Z on a bounded polygon occur at a corner?",
   "a": "Along any line Z changes steadily, so on an edge it is largest at an end. Every point of the polygon lies on a segment between edge points, so it cannot beat the corners."
  },
  {
   "q": "Can a feasible region be a single point?",
   "a": "Yes: $x + y ≤ 2$, $x + y ≥ 2$, $x = 1$ give only (1, 1). Every objective is optimal there."
  },
  {
   "q": "Z = 2x + 3y has minimum 7 on a region. What changes if we maximise −Z?",
   "a": "The maximum of −Z is −7, at the same point."
  },
  {
   "q": "Find a and b so that Z = ax + by is maximised on the whole edge from (4, 0) to (2, 3).",
   "s": [
    "The edge lies on $3x + 2y = 12$.",
    "Take Z parallel to it: a = 3k, b = 2k with k > 0, provided no other corner does better."
   ]
  }
 ],
 "hard": [
  {
   "q": "A company makes A and B. A needs 1 hour on machine I and 3 on II; B needs 3 on I and 1 on II. Each machine works at most 12 hours. Profits are ₹7 and ₹10. Find the best plan.",
   "s": [
    "Maximise $Z = 7x + 10y$ with $x + 3y ≤ 12$, $3x + y ≤ 12$, $x, y ≥ 0$.",
    "Corners (0, 0), (4, 0), (3, 3), (0, 4): values 0, 28, 51, 40.",
    "Make 3 of each: ₹51."
   ]
  },
  {
   "q": "Two godowns A and B hold 100 and 50 quintals of grain; shops D, E, F need 60, 50, 40. From A the costs per quintal are ₹6, 3, 2.50; from B ₹4, 2, 3. How should the grain be sent?",
   "s": [
    "Send x, y from A to D, E; then A sends $100 − x − y$ to F, and B sends $60 − x$, $50 − y$, $x + y − 60$.",
    "Cost $Z = 2.5x + 1.5y + 410$, with $x ≤ 60$, $y ≤ 50$, $x + y ≥ 60$, $x + y ≤ 100$.",
    "Corners (60, 0), (10, 50), (50, 50), (60, 40): Z = 560, 510, 610, 620. Minimum ₹510 at x = 10, y = 50."
   ]
  },
  {
   "q": "Maximise $Z = x + 2y$ subject to $x + 2y ≥ 100$, $2x − y ≤ 0$, $2x + y ≤ 200$, $x, y ≥ 0$.",
   "s": [
    "Corners (0, 50), (20, 40), (50, 100), (0, 200).",
    "Values 100, 100, 250, 400: maximum 400 at (0, 200)."
   ]
  },
  {
   "q": "Show that $Z = 3x + 2y$ subject to $x + y ≥ 8$, $3x + 5y ≤ 15$, $x, y ≥ 0$ has no solution.",
   "s": [
    "On $3x + 5y ≤ 15$ with $x, y ≥ 0$, $x + y ≤ 5$ (at the corner (5, 0)).",
    "So $x + y ≥ 8$ never holds: the region is empty."
   ]
  }
 ],
 "code": [
  {
   "q": "Corner values for the furniture problem.",
   "code": "corners = [(0, 0), (5, 0), (4, 2), (0, 4)]\nfor x, y in corners:\n    ok = 2*x + y <= 10 and x + 2*y <= 8\n    print((x, y), ok, 300*x + 200*y)",
   "note": "All four are feasible; the largest profit is 1600 at (4, 2).",
   "out": "(0, 0) True 0\n(5, 0) True 1500\n(4, 2) True 1600\n(0, 4) True 800"
  },
  {
   "q": "Search every whole-number plan.",
   "code": "best = max((300*x + 200*y, x, y)\n           for x in range(11) for y in range(11)\n           if 2*x + y <= 10 and x + 2*y <= 8)\nprint(best)",
   "note": "(1600, 4, 2): here the best corner is a lattice point.",
   "out": "(1600, 4, 2)"
  },
  {
   "q": "Find the corners by intersecting the boundary lines.",
   "code": "from fractions import Fraction as F\nL = [(1, 2, 8), (3, 2, 12), (1, 0, 0),\n     (0, 1, 0)]\npts = set()\nfor i in range(4):\n    for j in range(i + 1, 4):\n        a, b, c = L[i]; d, e, f = L[j]\n        D = a * e - b * d\n        if D:\n            x = F(c * e - b * f, D)\n            y = F(a * f - c * d, D)\n            if x + 2*y <= 8 and 3*x + 2*y <= 12:\n                if x >= 0 and y >= 0:\n                    pts.add((x, y))\nprint([f'({x}, {y})' for x, y in sorted(pts)])",
   "note": "Gives (0, 0), (0, 4), (2, 3), (4, 0).",
   "out": "['(0, 0)', '(0, 4)', '(2, 3)', '(4, 0)']"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   14,
   19,
   23
  ]
 }
};
