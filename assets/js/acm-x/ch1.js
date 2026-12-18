/* Chapter 1: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 1,
 "mix": true,
 "ready": {
  "know": [
   "Solving two equations in two unknowns",
   "Vectors in the plane and in space",
   "Roots of a quadratic"
  ],
  "q": [
   [
    "The solution of $x + y = 5$, $x − y = 1$ is",
    [
     "(4, 1)",
     "(5, 0)",
     "(3, 2)",
     "(2, 3)"
    ],
    2,
    "Add: 2x = 6."
   ],
   [
    "The roots of $λ^{2} − 5λ + 6 = 0$ are",
    [
     "5 and 6",
     "2 and 3",
     "1 and 6",
     "−2 and −3"
    ],
    1,
    "(λ − 2)(λ − 3)."
   ],
   [
    "$(1, 2) · (3, −1)$ equals",
    [
     "5",
     "−1",
     "7",
     "1"
    ],
    3,
    "3 − 2."
   ]
  ]
 },
 "origin": {
  "h": [
   "Chinese mathematicians solved systems by eliminating on a counting board in the Nine Chapters (about 200 BCE). Gauss used elimination around 1810 to fit the orbit of the asteroid Pallas.",
   "Cayley introduced matrix algebra in 1858 and stated the Cayley–Hamilton theorem in the same paper; Turing (1948) studied elimination as the factorization A = LU and its rounding errors."
  ],
  "use": [
   "Graphics and robotics: every rotation and projection is a matrix.",
   "Circuit simulators (SPICE) and finite-element codes solve large systems by LU factorization.",
   "Control engineering uses Cayley–Hamilton to compute matrix powers and exponentials."
  ]
 },
 "watch": [
  [
   "$AB = BA$",
   "Usually not: a rotation then a reflection differs from the reverse."
  ],
  [
   "$det(A + B) = det A + det B$",
   "False; only $det(AB) = det A · det B$ holds."
  ],
  [
   "$det(kA) = k det A$",
   "For $n × n$, $det(kA) = k^{n} det A$."
  ],
  [
   "$det A ≠ 0$, so $A$ has no zero entries",
   "Zeros are allowed; only the columns must be independent."
  ],
  [
   "Cayley–Hamilton: substitute λ = A in $det(A − λI)$",
   "That gives det 0 trivially; the theorem is about the polynomial p(λ), expanded first and then evaluated at A."
  ],
  [
   "Every invertible matrix has A = LU",
   "A zero pivot needs a row swap: in general PA = LU."
  ]
 ],
 "more": [
  {
   "t": "Why elimination costs about n³/3",
   "p": "Clearing column k touches about $(n − k)^{2}$ entries. Summing over k gives about $n^{3}/3$ multiplications: a 1000 × 1000 system takes a third of a billion, a fraction of a second on a laptop.",
   "e": "Doubling n multiplies the work by 8."
  },
  {
   "t": "Partial pivoting",
   "p": "A tiny pivot makes huge multipliers and magnifies rounding errors. Swapping in the largest entry of the column keeps every multiplier at most 1 in size: PA = LU. Every library solver does this.",
   "e": "Rows (0.0001, 1), (1, 1): without a swap the multiplier is 10000."
  },
  {
   "t": "Cayley–Hamilton for 3 × 3",
   "p": "For 3 × 3, $p(λ) = −λ^{3} + (tr A)λ^{2} − c_{2}λ + det A$, where $c_{2}$ is the sum of the three 2 × 2 principal minors. Then $A^{3} = (tr A)A^{2} − c_{2}A + (det A)I$.",
   "r": [
    "Every power of A",
    "is a combination of I, A and A²."
   ]
  }
 ],
 "mcq": [
  [
   "The matrix with columns (0, 1) and (1, 0) is",
   [
    "a rotation by 90°",
    "a shear",
    "a projection",
    "a reflection in y = x"
   ],
   3,
   "It swaps the axes."
  ],
  [
   "Row operations never change",
   [
    "the solutions",
    "the determinant",
    "the entries",
    "the pivots"
   ],
   0,
   "Swapping rows changes the sign of det."
  ],
  [
   "A $3 × 4$ system with rank 3 has",
   [
    "no solution",
    "four solutions",
    "infinitely many solutions",
    "one solution"
   ],
   2,
   "Rank 3 = rank of [A | b], one free variable."
  ],
  [
   "$det$ of the matrix with rows (1, 2), (3, 4) is",
   [
    "−10",
    "−2",
    "2",
    "10"
   ],
   1,
   "4 − 6."
  ],
  [
   "If $det A = 5$ for $3 × 3$ A, then $det(2A)$ =",
   [
    "30",
    "5",
    "40",
    "10"
   ],
   2,
   "$2^{3} · 5$."
  ],
  [
   "For a 2 × 2 matrix with tr A = 4, det A = 3, $A^{2}$ =",
   [
    "7A",
    "4A − 3I",
    "3A − 4I",
    "4A + 3I"
   ],
   1,
   "Cayley–Hamilton."
  ],
  [
   "In A = LU the pivots are",
   [
    "the diagonal of U",
    "the diagonal of L",
    "the eigenvalues",
    "the rows of A"
   ],
   0,
   "U is the echelon form."
  ],
  [
   "With A = LU known, each new b costs about",
   [
    "$n^{3}$ operations",
    "n operations",
    "$2^{n}$ operations",
    "$n^{2}$ operations"
   ],
   3,
   "Two triangular solves."
  ]
 ],
 "think": [
  {
   "q": "Why are the columns of A the images of $e_{1}, …, e_{n}$?",
   "a": "$Ae_{j}$ picks out column j: every other entry of $e_{j}$ is 0."
  },
  {
   "q": "Why does $det A = 0$ stop A from having an inverse?",
   "a": "A flattens space, so different points land on the same image; no map can send them back to where they came from."
  },
  {
   "q": "Why is the number of free variables $n − rank A$?",
   "a": "Each pivot fixes one unknown in terms of the later ones; the n − rank unknowns without a pivot can be anything."
  },
  {
   "q": "Why is det A the product of the pivots in A = LU?",
   "a": "det A = det L · det U; L has 1s on its diagonal and U is triangular, so det U is the product of its diagonal."
  }
 ],
 "hard": [
  {
   "q": "Use Cayley–Hamilton to find $A^{−1}$ for A with rows (2, 1, 0), (0, 2, 0), (0, 0, 3).",
   "s": [
    "$p(λ) = (2 − λ)^{2}(3 − λ)$, so $A^{3} − 7A^{2} + 16A − 12I = 0$.",
    "$A^{−1} = (A^{2} − 7A + 16I)/12$: rows (1/2, −1/4, 0), (0, 1/2, 0), (0, 0, 1/3)."
   ]
  },
  {
   "q": "Show that if $A^{2} = A$ for a 2 × 2 matrix A ≠ 0, I, then tr A = 1 and det A = 0.",
   "s": [
    "Cayley–Hamilton: $A^{2} = (tr A)A − (det A)I$. With $A^{2} = A$: $(tr A − 1)A = (det A)I$.",
    "A is not a multiple of I (else A = 0 or I), so both sides vanish: tr A = 1, det A = 0."
   ]
  },
  {
   "q": "A $3 × 3$ matrix has $A^{2} = 0$ but $A ≠ 0$. What can its rank be?",
   "s": [
    "$A^{2} = 0$ means the column space lies inside the null space: rank ≤ 3 − rank, so rank ≤ 1.",
    "Rank 1: for example the matrix with a single 1 in row 1, column 3."
   ]
  },
  {
   "q": "Find the LU factorization of the tridiagonal matrix with rows (2, −1, 0), (−1, 2, −1), (0, −1, 2).",
   "s": [
    "Multipliers −1/2, then −2/3: L has rows (1, 0, 0), (−1/2, 1, 0), (0, −2/3, 1).",
    "U has rows (2, −1, 0), (0, 3/2, −1), (0, 0, 4/3); det = 2 · 3/2 · 4/3 = 4."
   ]
  }
 ],
 "code": [
  {
   "q": "Solve a system and check it.",
   "code": "import numpy as np\nA = np.array([[1, 1, 1],\n              [2, -1, 1],\n              [1, -2, -1]])\nb = np.array([6, 3, -6])\nx = np.linalg.solve(A, b)\nprint(x)\nprint(np.allclose(A @ x, b))\nprint(round(np.linalg.det(A), 6))",
   "note": "solve uses LU elimination; det = 3.",
   "out": "[1. 2. 3.]\nTrue\n3.0"
  },
  {
   "q": "LU by hand, then two triangular solves.",
   "code": "import numpy as np\nA = np.array([[2., 1, 1], [4, 3, 3],\n              [8, 7, 9]])\nn = len(A); L = np.eye(n); U = A.copy()\nfor c in range(n - 1):\n    for i in range(c + 1, n):\n        L[i, c] = U[i, c] / U[c, c]\n        U[i] -= L[i, c] * U[c]\nprint(L); print(U)\ny = np.linalg.solve(L, [4, 10, 24])\nprint(np.linalg.solve(U, y))",
   "note": "L holds the multipliers 2, 4, 3; the solution is (1, 1, 1).",
   "out": "[[1. 0. 0.]\n [2. 1. 0.]\n [4. 3. 1.]]\n[[2. 1. 1.]\n [0. 1. 1.]\n [0. 0. 2.]]\n[1. 1. 1.]"
  },
  {
   "q": "Check Cayley–Hamilton numerically.",
   "code": "import numpy as np\nA = np.array([[1, 2], [3, 4]])\nt, d = np.trace(A), np.linalg.det(A)\nI = np.eye(2)\nprint(np.round(A @ A - t*A + d*I, 9))\nprint((A - t*I) / -d)\nprint(np.linalg.inv(A))",
   "note": "p(A) = 0, and (tr A · I − A)/det A is the inverse.",
   "out": "[[-0.  0.]\n [ 0. -0.]]\n[[-2.   1. ]\n [ 1.5 -0.5]]\n[[-2.   1. ]\n [ 1.5 -0.5]]"
  }
 ],
 "cuts": {
  "flow": [
   0,
   9,
   17,
   23
  ]
 }
};
