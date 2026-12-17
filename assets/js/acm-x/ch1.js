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
     "1",
     "5",
     "−1",
     "7"
    ],
    0,
    "3 − 2."
   ]
  ]
 },
 "origin": {
  "h": [
   "Chinese mathematicians solved systems by eliminating on a counting board in the Nine Chapters (about 200 BCE). Gauss used elimination around 1810 to fit the orbit of the asteroid Pallas.",
   "Cayley introduced matrix algebra in 1858; the words eigenvalue and eigenvector come from Hilbert’s German \"eigen\", own."
  ],
  "use": [
   "Graphics and robotics: every rotation and projection is a matrix.",
   "PageRank (1998) ranks web pages by an eigenvector of the link matrix.",
   "PCA and recommender systems find eigenvectors of data matrices."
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
   "An eigenvector can be 0",
   "By definition it is non-zero; λ = 0 is allowed."
  ],
  [
   "Every matrix is diagonalizable",
   "The shear with rows (1, 1), (0, 1) has only one eigen-direction."
  ]
 ],
 "more": [
  {
   "t": "Why elimination costs about n³/3",
   "p": "Clearing column k touches about $(n − k)^{2}$ entries. Summing over k gives about $n^{3}/3$ multiplications: a 1000 × 1000 system takes a third of a billion, a fraction of a second on a laptop.",
   "e": "Doubling n multiplies the work by 8."
  },
  {
   "t": "LU factorization",
   "p": "Elimination records itself as $A = LU$: U the echelon form, L the multipliers. With L and U stored, each new right side b costs only about $n^{2}$ operations.",
   "e": "Rows (2, 1), (4, 5): $L$ has rows (1, 0), (2, 1); $U$ has rows (2, 1), (0, 3)."
  },
  {
   "t": "Power iteration",
   "p": "Repeat $x ← Ax / |Ax|$. The component along the eigenvector of largest $|λ|$ grows fastest, so x turns towards it. This is how PageRank was first computed.",
   "r": [
    "The rate is set by $|λ_{2}/λ_{1}|$.",
    "The error shrinks by this factor at every step."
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
    "the entries",
    "the pivots",
    "the solutions",
    "the determinant"
   ],
   2,
   "Swapping rows changes the sign of det."
  ],
  [
   "A $3 × 4$ system with rank 3 has",
   [
    "four solutions",
    "infinitely many solutions",
    "one solution",
    "no solution"
   ],
   1,
   "Rank 3 = rank of [A | b], one free variable."
  ],
  [
   "$det$ of the matrix with rows (1, 2), (3, 4) is",
   [
    "−2",
    "2",
    "10",
    "−10"
   ],
   0,
   "4 − 6."
  ],
  [
   "If $det A = 5$ for $3 × 3$ A, then $det(2A)$ =",
   [
    "10",
    "30",
    "5",
    "40"
   ],
   3,
   "$2^{3} · 5$."
  ],
  [
   "The eigenvalues of a rotation by 90° are",
   [
    "0 and 1",
    "1 and 1",
    "±i",
    "±1"
   ],
   2,
   "$λ^{2} + 1 = 0$."
  ],
  [
   "If λ is an eigenvalue of A, then for $A^{−1}$",
   [
    "$λ^{2}$",
    "1/λ",
    "λ",
    "−λ"
   ],
   1,
   "$Av = λv$ gives $A^{−1}v = v/λ$."
  ],
  [
   "$A^{k}x$ for large k points along the eigenvector with",
   [
    "the largest |λ|",
    "the smallest |λ|",
    "λ = 0",
    "λ = 1"
   ],
   0,
   "Its factor grows fastest."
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
   "q": "A real 3 × 3 matrix always has a real eigenvalue. Why?",
   "a": "$det(A − λI)$ is a cubic, and a real cubic always crosses zero."
  }
 ],
 "hard": [
  {
   "q": "Show that a symmetric 2 × 2 matrix has real eigenvalues.",
   "s": [
    "For rows (a, b), (b, d): the discriminant is $(a + d)^{2} − 4(ad − b^{2}) = (a − d)^{2} + 4b^{2} ≥ 0$."
   ]
  },
  {
   "q": "Find $A^{n}$ for A with rows (1, 1), (1, 0), and deduce a formula for the Fibonacci numbers.",
   "s": [
    "$A^{n}$ has rows $(F_{n+1}, F_{n})$, $(F_{n}, F_{n−1})$. The eigenvalues are $φ = (1 + √5)/2$ and $ψ = (1 − √5)/2$.",
    "Diagonalizing gives $F_{n} = (φ^{n} − ψ^{n})/√5$; $F_{10} = 55$."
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
   "q": "For a Markov matrix (columns summing to 1, entries ≥ 0), show that λ = 1 is an eigenvalue.",
   "s": [
    "The rows of $A^{T}$ sum to 1, so $A^{T}(1, …, 1) = (1, …, 1)$.",
    "A and $A^{T}$ have the same eigenvalues, since $det(A − λI) = det(A^{T} − λI)$."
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
   "q": "Eigenvalues, eigenvectors and a power.",
   "code": "import numpy as np\nA = np.array([[2, 1], [1, 2]])\nlam, P = np.linalg.eigh(A)\nprint(lam)\nD = np.diag(lam ** 10)\nA10 = P @ D @ P.T\nprint(np.rint(A10 @ [1, 0]).astype(int))",
   "note": "eigh is for symmetric matrices: P is orthogonal, so its inverse is its transpose. The same (29525, 29524) as by hand.",
   "out": "[1. 3.]\n[29525 29524]"
  },
  {
   "q": "Power iteration for the dominant eigenvector.",
   "code": "import numpy as np\nA = np.array([[0.9, 0.5], [0.1, 0.5]])\nx = np.array([0.0, 1.0])\nfor k in range(30):\n    x = A @ x\nprint(np.round(x, 4))\nprint(np.round(x / x.sum(), 4))",
   "note": "The limit (5/6, 1/6): the λ = 1 eigenvector.",
   "out": "[0.8333 0.1667]\n[0.8333 0.1667]"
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
