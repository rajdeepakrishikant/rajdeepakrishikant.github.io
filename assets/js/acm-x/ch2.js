/* Chapter 2: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 2,
 "mix": true,
 "ready": {
  "know": [
   "Matrices, elimination and rank (Chapter 1)",
   "Dot product and length",
   "Polynomials as functions"
  ],
  "q": [
   [
    "The rank of the matrix with rows (1, 2), (2, 4) is",
    [
     "2",
     "0",
     "4",
     "1"
    ],
    3,
    "Row 2 = 2 × row 1."
   ],
   [
    "$(1, 2, 2) · (2, −1, 0)$ equals",
    [
     "2",
     "−1",
     "0",
     "3"
    ],
    2,
    "2 − 2 + 0."
   ],
   [
    "The length of $(3, 4)$ is",
    [
     "1",
     "5",
     "7",
     "25"
    ],
    1,
    "√(9 + 16)."
   ]
  ]
 },
 "origin": {
  "h": [
   "Grassmann described vector spaces of any dimension in 1844, years ahead of his time; Peano wrote the modern axioms in 1888.",
   "Gauss and Legendre both used least squares around 1805–1809 to fit planetary orbits; Gram (1883) and Schmidt (1907) gave the orthogonalization."
  ],
  "use": [
   "Linear regression and the normal equations in every data-analysis library.",
   "Signal compression: JPEG, MP3 change to a basis where most coordinates are small.",
   "Word embeddings place words as vectors; meaning shows up as directions."
  ]
 },
 "watch": [
  [
   "Any plane in $R^{3}$ is a subspace",
   "Only planes through the origin."
  ],
  [
   "Independent means pairwise non-parallel",
   "Three vectors in one plane are dependent even if no two are parallel."
  ],
  [
   "A basis is unique",
   "A space has many bases; only their size, the dimension, is fixed."
  ],
  [
   "$T(x) = Ax + b$ is linear",
   "Only if b = 0; otherwise it is affine."
  ],
  [
   "Kernel and image live in the same space",
   "For $T : R^{n} → R^{m}$ the kernel is in $R^{n}$, the image in $R^{m}$."
  ],
  [
   "Least squares solves $Ax = b$",
   "It solves $A^{T}Ax = A^{T}b$; Ax only comes as close to b as possible."
  ]
 ],
 "more": [
  {
   "t": "Change of basis",
   "p": "If the columns of P are a new basis, then $v = P[v]_{B}$ and a map with matrix A in standard coordinates has matrix $P^{−1}AP$ in the new ones. Diagonalization is the choice of basis that makes this diagonal.",
   "e": "Rotate the axes by 45°: a stretch along y = x becomes a plain diagonal matrix."
  },
  {
   "t": "The four subspaces",
   "p": "An m × n matrix of rank r has: column space (dim r) and left null space (dim m − r) in $R^{m}$; row space (dim r) and null space (dim n − r) in $R^{n}$. The null space is perpendicular to the row space.",
   "e": "Rows (1, 2), (2, 4): row space the line of (1, 2), null space the line of (2, −1)."
  },
  {
   "t": "QR factorization",
   "p": "Gram–Schmidt on the columns of A gives $A = QR$, Q orthonormal, R upper triangular. Least squares becomes $Rx̂ = Q^{T}b$: no $A^{T}A$, whose rounding errors can be large.",
   "r": [
    "np.linalg.lstsq and np.linalg.qr",
    "do this for you."
   ]
  }
 ],
 "mcq": [
  [
   "The set of solutions of $Ax = b$ with $b ≠ 0$ is",
   [
    "not a subspace",
    "a subspace",
    "always empty",
    "always a line"
   ],
   0,
   "It does not contain 0."
  ],
  [
   "The dimension of the polynomials of degree ≤ 4 is",
   [
    "4",
    "3",
    "infinite",
    "5"
   ],
   3,
   "1, x, x², x³, x⁴."
  ],
  [
   "$(1, 0, 0), (1, 1, 0), (1, 1, 1)$ are",
   [
    "orthonormal",
    "a span of a plane",
    "a basis of $R^{3}$",
    "dependent"
   ],
   2,
   "Triangular with ones on the diagonal: rank 3."
  ],
  [
   "A 4 × 6 matrix has rank 4. Its null space has dimension",
   [
    "0",
    "2",
    "4",
    "6"
   ],
   1,
   "6 − 4."
  ],
  [
   "$T(x, y) = (x^{2}, y)$ is",
   [
    "not linear",
    "linear",
    "a projection",
    "a rotation"
   ],
   0,
   "T(2, 0) ≠ 2T(1, 0)."
  ],
  [
   "The projection of $(3, 4)$ onto the x-axis is",
   [
    "(0, 4)",
    "(3, 4)",
    "(5, 0)",
    "(3, 0)"
   ],
   3,
   "Drop the y part."
  ],
  [
   "For orthonormal columns $Q^{T}Q$ is",
   [
    "$QQ^{T}$ always",
    "diagonal with 2s",
    "I",
    "0"
   ],
   2,
   "Dot products of the columns."
  ],
  [
   "Least squares for $y = mx + c$ through the points minimizes",
   [
    "the number of misses",
    "the sum of squared vertical errors",
    "the largest error",
    "the perpendicular distances"
   ],
   1,
   "That is |b − Ax|²."
  ]
 ],
 "think": [
  {
   "q": "Why must a subspace contain the zero vector?",
   "a": "Take any v in it and multiply by 0: closure puts 0v = 0 in the subspace."
  },
  {
   "q": "Why can four vectors in $R^{3}$ never be independent?",
   "a": "As columns of a 3 × 4 matrix they have at most 3 pivots, so one column is free: a non-zero combination gives 0."
  },
  {
   "q": "Why is $T(0) = 0$ for every linear map?",
   "a": "T(0) = T(0 · v) = 0 · T(v) = 0."
  },
  {
   "q": "Why is the least-squares error perpendicular to the column space?",
   "a": "If it had a part along some column direction, moving Ax̂ that way would shorten the error."
  }
 ],
 "hard": [
  {
   "q": "Show that the intersection of two subspaces is a subspace, but their union usually is not.",
   "s": [
    "If u, v lie in both, so do u + v and cu: the intersection is closed.",
    "The x-axis ∪ y-axis contains (1, 0) and (0, 1) but not (1, 1)."
   ]
  },
  {
   "q": "U and W are planes through 0 in $R^{3}$, U ≠ W. Find $dim(U ∩ W)$.",
   "s": [
    "$dim(U + W) + dim(U ∩ W) = 2 + 2$, and U + W is all of $R^{3}$ since U ≠ W.",
    "So $dim(U ∩ W) = 1$: two planes through 0 meet in a line."
   ]
  },
  {
   "q": "Find the matrix of reflection in the line through 0 at angle θ.",
   "s": [
    "It fixes u = (cos θ, sin θ) and flips the normal; $R = 2uu^{T} − I$.",
    "R has rows (cos 2θ, sin 2θ), (sin 2θ, −cos 2θ); det R = −1."
   ]
  },
  {
   "q": "Show that if $A^{T}A$ is invertible, the least-squares solution is unique, and that this happens exactly when the columns of A are independent.",
   "s": [
    "$A^{T}Ax = 0$ gives $x^{T}A^{T}Ax = |Ax|^{2} = 0$, so Ax = 0.",
    "Independent columns force x = 0: the null spaces of A and $A^{T}A$ agree."
   ]
  }
 ],
 "code": [
  {
   "q": "Rank, null space and the rank–nullity check.",
   "code": "import numpy as np\nimport sympy as sp\nA = sp.Matrix([[1, 2, 0, 1],\n               [2, 1, 2, 4],\n               [3, 3, 2, 5]])\nprint(A.rank())\nprint(A.nullspace())\nprint(A.rank() + len(A.nullspace()))",
   "note": "SymPy keeps exact fractions.",
   "out": "2\n[Matrix([\n[-4/3],\n[ 2/3],\n[   1],\n[   0]]), Matrix([\n[-7/3],\n[ 2/3],\n[   0],\n[   1]])]\n4"
  },
  {
   "q": "Gram–Schmidt as QR.",
   "code": "import numpy as np\nA = np.array([[1, 1], [1, 0], [0, 1]], float)\nQ, R = np.linalg.qr(A)\nprint(np.round(Q, 3))\nprint(np.round(Q.T @ Q, 6))",
   "note": "Signs may differ from the hand result.",
   "out": "[[-0.707  0.408]\n [-0.707 -0.408]\n [-0.     0.816]]\n[[1. 0.]\n [0. 1.]]"
  },
  {
   "q": "Fit a line by least squares.",
   "code": "import numpy as np\nx = np.array([0, 1, 2])\ny = np.array([1, 3, 4])\nA = np.column_stack([x, np.ones(3)])\nm, c = np.linalg.lstsq(A, y)[0]\nprint(round(m, 4), round(c, 4))",
   "note": "m = 1.5, c = 7/6.",
   "out": "1.5 1.1667"
  }
 ],
 "cuts": {
  "flow": [
   0,
   6,
   12,
   17,
   23
  ]
 }
};
