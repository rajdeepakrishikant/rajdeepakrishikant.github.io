/* Chapter 3: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 3,
 "ready": {
  "know": [
   "Solving two linear equations in two unknowns",
   "Coordinates of points and the idea of a function that moves points (Class XI)",
   "Sums written with many terms, such as $a_{1}b_{1} + a_{2}b_{2} + a_{3}b_{3}$"
  ],
  "q": [
   [
    "If $x + y = 5$ and $x − y = 1$, then x is",
    [
     "2",
     "3",
     "4",
     "5"
    ],
    1,
    "Adding: $2x = 6$."
   ],
   [
    "$2 · 3 + (−1) · 4 + 0 · 7$ equals",
    [
     "2",
     "10",
     "−2",
     "6"
    ],
    0,
    "$6 − 4 + 0 = 2$."
   ],
   [
    "The point $(2, 3)$ reflected in the x-axis is",
    [
     "$(−2, 3)$",
     "$(2, −3)$",
     "$(3, 2)$",
     "$(−2, −3)$"
    ],
    1,
    "The x-coordinate stays, the y-coordinate changes sign."
   ]
  ]
 },
 "origin": {
  "h": [
   "Chinese mathematicians of the Han dynasty, in the Nine Chapters on the Mathematical Art (about 200 BCE), wrote the coefficients of linear equations as a rectangular array of counting rods and solved them by operations on its columns, the method we now call elimination.",
   "James Sylvester named the array a matrix in 1850, Latin for womb, as the thing from which determinants are born. In 1858 Arthur Cayley defined matrix addition, multiplication and inverses, and treated matrices as objects in their own right."
  ],
  "use": [
   "Computer graphics move, turn and scale every point of a picture by multiplying it by a matrix; a game draws each frame this way.",
   "Search engines rank web pages using a huge matrix of links and its powers, as in Section 3.8.",
   "Wassily Leontief modelled a whole economy as a matrix of what each industry buys from the others, work that won the Nobel Prize in 1973."
  ]
 },
 "watch": [
  [
   "Matrices of any orders can be added",
   "Only matrices of the same order: a $2 × 3$ and a $3 × 2$ matrix have no sum."
  ],
  [
   "$AB = BA$",
   "Usually not; one of them may not even be defined. Keep the order of factors."
  ],
  [
   "$AB = O$ means $A = O$ or $B = O$",
   "False: the matrix with rows $(0, 1), (0, 0)$ times itself is O."
  ],
  [
   "$(A + B)^{2} = A^{2} + 2AB + B^{2}$",
   "It is $A^{2} + AB + BA + B^{2}$; the middle terms combine only if $AB = BA$."
  ],
  [
   "$(AB)′ = A′B′$",
   "The order turns round: $(AB)′ = B′A′$, and likewise $(AB)^{−1} = B^{−1}A^{−1}$."
  ],
  [
   "Every square matrix has an inverse",
   "Only those with $ad − bc ≠ 0$ (for $2 × 2$); Chapter 4 gives the test for every size."
  ]
 ],
 "more": [
  {
   "t": "Rotations",
   "p": "The matrix with rows $(cos θ, −sin θ)$ and $(sin θ, cos θ)$ turns the plane through the angle θ about the origin. Multiplying two such matrices gives the turn through the sum of the angles.",
   "r": [
    "Turning by α and then by β is turning by $α + β$.",
    "The product has top left entry $cos β cos α − sin β sin α = cos(α + β)$, and the others work in the same way: the addition formulas of Class XI."
   ],
   "e": "So the addition formulas for sine and cosine are one matrix product."
  },
  {
   "t": "The Cayley–Hamilton theorem",
   "p": "For a $2 × 2$ matrix A with rows $(a, b), (c, d)$: $A^{2} − (a + d)A + (ad − bc)I = O$. Every square matrix satisfies such an equation of degree equal to its size.",
   "e": "For rows $(5, 3), (−1, −2)$: $A^{2} − 3A − 7I = O$, as in the exercise."
  },
  {
   "t": "Pixels and filters",
   "p": "A grey photograph is a matrix of brightness values. Blurring, sharpening and edge detection replace each entry by a weighted sum of its neighbours, a cousin of the row-by-column rule.",
   "e": "A 1000 × 1000 photograph is a matrix with a million entries."
  }
 ],
 "mcq": [
  [
   "If A is $2 × 3$ and B is $3 × 4$, the order of AB is",
   [
    "$2 × 4$",
    "$3 × 3$",
    "$4 × 2$",
    "not defined"
   ],
   0,
   "The inner orders match; the outer ones remain."
  ],
  [
   "The number of $2 × 2$ matrices with every entry 0 or 1 is",
   [
    "4",
    "8",
    "16",
    "32"
   ],
   2,
   "Four entries, two choices each: $2^{4}$."
  ],
  [
   "If A is square and $A′ = −A$, then the diagonal entries of A are",
   [
    "1",
    "0",
    "equal",
    "any"
   ],
   1,
   "$a_{ii} = −a_{ii}$."
  ],
  [
   "If $A^{2} = A$ and $B = I − A$, then $AB$ is",
   [
    "I",
    "A",
    "O",
    "B"
   ],
   2,
   "$A(I − A) = A − A^{2} = O$."
  ],
  [
   "The inverse of the matrix with rows $(3, 1), (5, 2)$ has rows",
   [
    "$(2, −1), (−5, 3)$",
    "$(2, 1), (5, 3)$",
    "$(−2, 1), (5, −3)$",
    "$(3, −1), (−5, 2)$"
   ],
   0,
   "$ad − bc = 1$."
  ],
  [
   "If A is $3 × 3$ and $kA$ has every entry 3 times that of A, then k is",
   [
    "1/3",
    "3",
    "9",
    "27"
   ],
   1,
   "k multiplies every entry once."
  ],
  [
   "For which matrices is $AA′$ always defined?",
   [
    "square only",
    "symmetric only",
    "all",
    "none"
   ],
   2,
   "If A is $m × n$, then A′ is $n × m$, so $AA′$ is $m × m$."
  ],
  [
   "If A, B are symmetric of the same order, then $AB − BA$ is",
   [
    "symmetric",
    "skew-symmetric",
    "zero",
    "the identity"
   ],
   1,
   "$(AB − BA)′ = B′A′ − A′B′ = BA − AB$."
  ]
 ],
 "think": [
  {
   "q": "Can a non-square matrix have an inverse?",
   "a": "No. If A is $m × n$ and $AB = BA = I$, then $AB$ is $m × m$ and $BA$ is $n × n$; both are identities of one size only if $m = n$."
  },
  {
   "q": "Why is $A + A′$ symmetric only for square A?",
   "a": "For A of order $m × n$, A′ is $n × m$; the sum is defined only when $m = n$."
  },
  {
   "q": "If $AB = AC$, must $B = C$?",
   "a": "Not in general: with A the matrix with rows $(1, 0), (0, 0)$ the second rows of B and C are lost. If A is invertible, multiply by $A^{−1}$ to get $B = C$."
  },
  {
   "q": "Show that $A′A$ is symmetric for every matrix A.",
   "s": [
    "$(A′A)′ = A′(A′)′$, using $(XY)′ = Y′X′$.",
    "$(A′)′ = A$, so this is $A′A$ again."
   ]
  }
 ],
 "hard": [
  {
   "q": "Find all $2 × 2$ matrices A with $A^{2} = O$ and top left entry 1.",
   "s": [
    "Let the rows be $(1, b), (c, d)$. By Cayley–Hamilton, $A^{2} = (1 + d)A − (d − bc)I$.",
    "$A^{2} = O$ with A not a multiple of I forces $1 + d = 0$ and $d − bc = 0$.",
    "So $d = −1$ and $bc = −1$: rows $(1, b), (−1/b, −1)$ for any $b ≠ 0$."
   ]
  },
  {
   "q": "If A has rows $(1, 1), (0, 1)$, prove that $A^{n}$ has rows $(1, n), (0, 1)$.",
   "s": [
    "True for $n = 1$.",
    "If true for n, then $A^{n + 1} = A^{n}A$ has rows $(1, 1 + n), (0, 1)$.",
    "By induction it holds for every n."
   ]
  },
  {
   "q": "Show that $A = $ rows $(2, −1), (−1, 2)$ satisfies $A^{2} − 4A + 3I = O$, and use it to find $A^{−1}$.",
   "s": [
    "$A^{2}$ has rows $(5, −4), (−4, 5)$; $4A − 3I$ has the same rows.",
    "Then $A(4I − A) = 3I$, so $A^{−1} = (4I − A)/3$, with rows $(2/3, 1/3), (1/3, 2/3)$."
   ]
  },
  {
   "q": "Find the matrix that reflects the plane in the line $y = x$, and show it is its own inverse.",
   "s": [
    "$(1, 0)$ goes to $(0, 1)$ and $(0, 1)$ to $(1, 0)$: the rows are $(0, 1), (1, 0)$.",
    "Its square has rows $(1, 0), (0, 1)$: it is I, so the matrix is its own inverse."
   ]
  },
  {
   "q": "Show that a $2 × 2$ matrix that commutes with every $2 × 2$ matrix is a scalar matrix.",
   "s": [
    "Let A have rows $(a, b), (c, d)$. Commuting with rows $(1, 0), (0, 0)$ gives $b = c = 0$.",
    "Commuting with rows $(0, 1), (0, 0)$ then gives $a = d$.",
    "So $A = aI$."
   ]
  },
  {
   "q": "The towns of 3.8: find the matrix $P^{n}$ for every n.",
   "s": [
    "$P$ has rows $(0.9, 0.2), (0.1, 0.8)$. It leaves $(2, 1)$ fixed and multiplies $(1, −1)$ by 0.7.",
    "So $P^{n}$ has rows $(2 + 0.7^{n}, 2 − 2(0.7)^{n})/3$ and $(1 − 0.7^{n}, 1 + 2(0.7)^{n})/3$.",
    "As n grows, both columns tend to $(2/3, 1/3)$: everyone ends in the ratio 2 : 1."
   ]
  }
 ],
 "code": [
  {
   "q": "Multiply two matrices, row by column.",
   "code": "def mul(A, B):\n    return [[sum(a * b for a, b in zip(r, c))\n             for c in zip(*B)] for r in A]\n\nA = [[2, 4], [3, 2]]\nB = [[1, 3], [-2, 5]]\nprint(mul(A, B))\nprint(mul(B, A))",
   "note": "zip(*B) runs through the columns of B. The two products differ.",
   "out": "[[-6, 26], [-1, 19]]\n[[11, 10], [11, 2]]"
  },
  {
   "q": "Powers of the shear matrix.",
   "code": "def mul(A, B):\n    return [[sum(a * b for a, b in zip(r, c))\n             for c in zip(*B)] for r in A]\n\nA = [[1, 1], [0, 1]]\nP = A\nfor n in range(2, 6):\n    P = mul(P, A)\n    print(n, P)",
   "note": "The top right entry counts the power, as in the challenge.",
   "out": "2 [[1, 2], [0, 1]]\n3 [[1, 3], [0, 1]]\n4 [[1, 4], [0, 1]]\n5 [[1, 5], [0, 1]]"
  },
  {
   "q": "The two towns of 3.8, year by year.",
   "code": "P = [[0.9, 0.2], [0.1, 0.8]]\nx = [90, 0]\nfor n in range(1, 31):\n    x = [P[0][0] * x[0] + P[0][1] * x[1],\n         P[1][0] * x[0] + P[1][1] * x[1]]\n    if n % 5 == 0:\n        print(n, [round(v, 2) for v in x])",
   "note": "The numbers settle at (60, 30), the steady state.",
   "out": "5 [65.04, 24.96]\n10 [60.85, 29.15]\n15 [60.14, 29.86]\n20 [60.02, 29.98]\n25 [60.0, 30.0]\n30 [60.0, 30.0]"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   14,
   20,
   26
  ]
 }
};
