/* Chapter 5: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 5,
 "ready": {
  "know": [
   "Solving linear equations such as $3x − 5 = 7$",
   "The number line and intervals (Chapter 1)",
   "Factors of a quadratic such as $x² − 5x + 6$"
  ],
  "q": [
   [
    "The solution of $3x − 5 = 7$ is",
    [
     "2/3",
     "4",
     "12",
     "36"
    ],
    1,
    "$3x = 12$."
   ],
   [
    "Which is the smallest?",
    [
     "−5",
     "−2",
     "0",
     "1/5"
    ],
    0,
    "−5 lies farthest to the left."
   ],
   [
    "$x² − 5x + 6$ is equal to",
    [
     "$(x − 1)(x − 6)$",
     "$(x + 2)(x + 3)$",
     "$(x − 2)(x − 3)$",
     "$(x − 5)(x + 1)$"
    ],
    2,
    "Sum 5, product 6."
   ]
  ]
 },
 "origin": {
  "h": [
   "The signs &lt; and &gt; were first printed in 1631, in a book by the English mathematician Thomas Harriot that came out ten years after his death. They were put in by its editor; Harriot himself had used other signs.",
   "In the 1940s many linear inequalities were used together to plan work, transport and supplies. George Dantzig’s simplex method of 1947 solves such problems, and this branch is called linear programming."
  ],
  "use": [
   "Airlines, factories and delivery companies look for the best plan inside a set of linear inequalities.",
   "A speed limit, a minimum age and a safe dose are all inequalities.",
   "A program decides what to do next by testing conditions such as <code>x &lt; 10</code>."
  ],
  "src": [
   "harriot",
   "dantzig"
  ]
 },
 "watch": [
  [
   "$−2x < 6$ gives $x < −3$",
   "Dividing by −2 turns the sign over: $x > −3$."
  ],
  [
   "$1/x < 2$ gives $1 < 2x$",
   "This is right only for $x > 0$. Take the cases $x > 0$ and $x < 0$ separately."
  ],
  [
   "$x² > 9$ gives $x > 3$",
   "$x > 3$ or $x < −3$."
  ],
  [
   "If $a < b$, then $a² < b²$",
   "Not with negative numbers: $−3 < 2$, but $9 > 4$."
  ],
  [
   "$x < 2$ or $x > 5$, written $5 < x < 2$",
   "No number is above 5 and below 2. Write $(−∞, 2) ∪ (5, ∞)$."
  ],
  [
   "$x < 5$ for a natural number gives $(0, 5)$",
   "The solutions are only 1, 2, 3, 4."
  ]
 ],
 "more": [
  {
   "t": "Products and quotients: a sign chart",
   "p": "To solve $(x − a)(x − b) > 0$, mark a and b on the number line. A factor changes its sign only where it is 0, so the product keeps one sign on each part. Test one number in each part. A quotient has the same sign as the product, but it has no value where its denominator is 0.",
   "e": "$(x − 2)(x − 5) < 0$: the signs are + for $x < 2$, − for $2 < x < 5$, + for $x > 5$. The solution is $(2, 5)$."
  },
  {
   "t": "Inequalities with |x|",
   "p": "$|x − a|$ is the distance of x from a.",
   "r": [
    "For $k > 0$: $|x − a| < k ⇔ a − k < x < a + k$, and $|x − a| > k ⇔ x < a − k$ or $x > a + k$.",
    "The points less than k away from a lie between $a − k$ and $a + k$. The points more than k away lie outside."
   ],
   "e": "$|2x − 3| ≤ 5$ means $−5 ≤ 2x − 3 ≤ 5$, so $−1 ≤ x ≤ 4$."
  },
  {
   "t": "Two variables: half a plane",
   "p": "The line $ax + by = c$ cuts the plane into two halves. $ax + by < c$ holds on one half and fails on the other. Test one point off the line, usually (0, 0), to see which. Several such inequalities together give a region with straight sides.",
   "e": "$2x + 3y < 6$ is true at (0, 0), so it is the half that contains the origin."
  }
 ],
 "mcq": [
  [
   "The solution of $(x − 1)(x + 3) ≤ 0$ is",
   [
    "$(−3, 1)$",
    "$[−1, 3]$",
    "$[−3, 1]$",
    "$(−∞, −3] ∪ [1, ∞)$"
   ],
   2,
   "The product is negative between the roots, and 0 at them."
  ],
  [
   "$|x − 4| < 3$ is the interval",
   [
    "$(1, 7)$",
    "$(−1, 7)$",
    "$[1, 7]$",
    "$(−7, −1)$"
   ],
   0,
   "Points less than 3 away from 4."
  ],
  [
   "If $a < b < 0$, then",
   [
    "$1/a < 1/b$",
    "$a² < b²$",
    "$ab < 0$",
    "$1/a > 1/b$"
   ],
   3,
   "For example $−2 < −1$ and $−1/2 > −1$."
  ],
  [
   "The number of integers with $x² < 20$ is",
   [
    "8",
    "9",
    "4",
    "10"
   ],
   1,
   "From −4 to 4."
  ],
  [
   "$(x − 2)/(x + 1) ≥ 0$ is true for",
   [
    "$x ≥ 2$ only",
    "$x ≤ −1$ or $x ≥ 2$",
    "$x < −1$ or $x ≥ 2$",
    "$−1 < x ≤ 2$"
   ],
   2,
   "At $x = −1$ the quotient has no value."
  ],
  [
   "$x² + x + 1 > 0$ is true for",
   [
    "every real x",
    "$x > 0$ only",
    "no real x",
    "$x < −1$ or $x > 0$"
   ],
   0,
   "$(x + 1/2)² + 3/4 ≥ 3/4$."
  ],
  [
   "Which point satisfies $x + y ≤ 4$, $x ≥ 0$ and $y ≥ 1$?",
   [
    "(4, 1)",
    "(−1, 2)",
    "(2, 0)",
    "(2, 2)"
   ],
   3,
   "$2 + 2 = 4$, which is allowed."
  ],
  [
   "The least value of $x + 4/x$ for $x > 0$ is",
   [
    "2",
    "4",
    "5",
    "1"
   ],
   1,
   "$x + 4/x − 4 = (x − 2)²/x ≥ 0$."
  ]
 ],
 "think": [
  {
   "q": "Why does multiplying by −1 turn $a < b$ into $−a > −b$? Use the number line.",
   "a": "Multiplying by −1 reflects the number line in 0. A reflection swaps left and right, so the number that was on the left is now on the right."
  },
  {
   "q": "True or false: if $a < b$ and $c < d$, then $a − c < b − d$.",
   "a": "False. $1 < 2$ and $0 < 5$, but $1 − 0 = 1$ and $2 − 5 = −3$. Inequalities of the same kind can be added, not subtracted."
  },
  {
   "q": "For which real a is $ax > a$ the same as $x > 1$?",
   "a": "For $a > 0$. For $a < 0$ it means $x < 1$, and for $a = 0$ it says $0 > 0$, which is never true."
  },
  {
   "q": "Prove that $a² + b² ≥ 2ab$ for all real a and b. When are the two sides equal?",
   "a": "$a² + b² − 2ab = (a − b)² ≥ 0$, with equality only when $a = b$."
  }
 ],
 "hard": [
  {
   "q": "Solve $(x + 1)/(x − 3) > 2$.",
   "s": [
    "Do not multiply by $x − 3$, whose sign is not known. Bring everything to one side: $(x + 1 − 2x + 6)/(x − 3) > 0$.",
    "$(7 − x)/(x − 3) > 0$, that is $(x − 7)/(x − 3) < 0$.",
    "The sign chart gives $3 < x < 7$."
   ]
  },
  {
   "q": "Solve $|x − 1| + |x − 4| ≤ 5$.",
   "s": [
    "The left side is the sum of the distances of x from 1 and from 4. Between 1 and 4 it is 3, so all of $[1, 4]$ fits.",
    "For $x > 4$: $2x − 5 ≤ 5$, so $x ≤ 5$. For $x < 1$: $5 − 2x ≤ 5$, so $x ≥ 0$.",
    "The solution is $[0, 5]$."
   ]
  },
  {
   "q": "For which real k is $x² + kx + 9 > 0$ for every real x?",
   "s": [
    "$x² + kx + 9 = (x + k/2)² + (9 − k²/4)$.",
    "The least value is $9 − k²/4$. It must be more than 0.",
    "$k² < 36$, so $−6 < k < 6$."
   ]
  },
  {
   "q": "Solve $x³ − 4x ≥ 0$.",
   "s": [
    "$x(x − 2)(x + 2) ≥ 0$. The factors change sign at −2, 0 and 2.",
    "Signs: − for $x < −2$, + on $(−2, 0)$, − on $(0, 2)$, + for $x > 2$.",
    "With the zeros: $[−2, 0] ∪ [2, ∞)$."
   ]
  },
  {
   "q": "A workshop makes x chairs and y tables a day. A chair takes 2 hours and a table 3; there are 18 hours. At most 7 pieces can be painted. The profit is ₹300 on a chair and ₹400 on a table. The best plan is at a corner of the region. Find it.",
   "s": [
    "$2x + 3y ≤ 18$, $x + y ≤ 7$, $x ≥ 0$, $y ≥ 0$.",
    "The corners are (0, 0), (7, 0), (3, 4) and (0, 6).",
    "The profits are 0, 2100, 2500 and 2400. Make 3 chairs and 4 tables: ₹2500."
   ]
  },
  {
   "q": "For positive a, b, c with $a + b + c = 1$, show that $1/a + 1/b + 1/c ≥ 9$.",
   "s": [
    "$1/a + 1/b + 1/c = (a + b + c)(1/a + 1/b + 1/c) = 3 + (a/b + b/a) + (b/c + c/b) + (c/a + a/c)$.",
    "$t + 1/t ≥ 2$ for $t > 0$, because $(t − 1)² ≥ 0$.",
    "The sum is at least $3 + 2 + 2 + 2 = 9$, with equality at $a = b = c = 1/3$."
   ]
  }
 ],
 "code": [
  {
   "q": "Find the best plan for the workshop above by trying every pair of whole numbers.",
   "code": "best = (0, 0, 0)\nfor x in range(8):\n    for y in range(8):\n        if 2*x + 3*y <= 18 and x + y <= 7:\n            p = 300*x + 400*y\n            best = max(best, (p, x, y))\nprint(best)",
   "out": "(2500, 3, 4)"
  },
  {
   "q": "What does this print? Solve $(x − 1)(x − 4) ≤ 0$ first.",
   "show": "s = [x for x in range(-10, 11)\n     if (x - 1)*(x - 4) <= 0]\nprint(s)",
   "out": "[1, 2, 3, 4]"
  },
  {
   "q": "Python accepts <code>2 &lt; x &lt;= 5</code>. Use it to write a function that gives the grade: A for marks above 80, B above 60 and up to 80, C otherwise.",
   "code": "def grade(m):\n    if m > 80: return 'A'\n    if 60 < m <= 80: return 'B'\n    return 'C'\nfor m in (81, 80, 61, 60):\n    print(m, grade(m))",
   "note": "Test the end values 80 and 60. Most mistakes with inequalities are made there.",
   "out": "81 A\n80 B\n61 B\n60 C"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   13,
   17,
   22,
   28
  ]
 }
};
