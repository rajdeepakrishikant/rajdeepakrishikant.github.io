/* Chapter 2: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 2,
 "mix": true,
 "ready": {
  "know": [
   "Determinants of 2 × 2 and 3 × 3 matrices (Chapter 1)",
   "Solving Ax = 0 by elimination",
   "Roots of a quadratic, including complex roots"
  ],
  "q": [
   [
    "The roots of $λ^{2} − 5λ + 6 = 0$ are",
    [
     "−2 and −3",
     "5 and 6",
     "2 and 3",
     "1 and 6"
    ],
    2,
    "(λ − 2)(λ − 3)."
   ],
   [
    "$det$ of the matrix with rows (2 − λ, 1), (1, 2 − λ) is",
    [
     "$(2 − λ)^{2} − 1$",
     "$(2 − λ)^{2} + 1$",
     "$4 − λ$",
     "$λ^{2} − 1$"
    ],
    0,
    "ad − bc."
   ],
   [
    "The null space of the matrix with rows (1, 1), (1, 1) is the line of",
    [
     "(1, 1)",
     "(1, 0)",
     "(0, 1)",
     "(1, −1)"
    ],
    3,
    "x + y = 0."
   ]
  ]
 },
 "origin": {
  "h": [
   "Euler and Lagrange met eigenvalue problems in rotating bodies and vibrating strings in the 1700s; Cauchy proved in 1829 that symmetric matrices have real eigenvalues. The word comes from Hilbert’s German \"eigen\", own.",
   "The SVD was found by Beltrami and Jordan in the 1870s; Pearson (1901) and Hotelling (1933) turned it into principal component analysis."
  ],
  "use": [
   "PageRank (1998) ranks web pages by an eigenvector of the link matrix.",
   "Recommender systems and image compression keep the top singular values.",
   "PCA shrinks data before machine learning and shows it in 2D."
  ]
 },
 "watch": [
  [
   "An eigenvector can be 0",
   "By definition it is non-zero; λ = 0 is allowed."
  ],
  [
   "Every matrix is diagonalizable",
   "The shear with rows (1, 1), (0, 1) has only one eigen-direction."
  ],
  [
   "Eigenvalues of A + B are sums of those of A and B",
   "Not in general; only for A and B that share eigenvectors."
  ],
  [
   "Positive entries mean positive definite",
   "Rows (1, 3), (3, 1) are positive but indefinite: λ = 4, −2."
  ],
  [
   "Singular values are the eigenvalues",
   "Only for symmetric semidefinite A; in general σ² are the eigenvalues of $A^{T}A$."
  ],
  [
   "PCA can skip centring",
   "Without subtracting the mean, the first component points at the mean instead of along the spread."
  ]
 ],
 "more": [
  {
   "t": "Power iteration",
   "p": "Repeat $x ← Ax / |Ax|$. The component along the eigenvector of largest |λ| grows fastest, so x turns towards it. This is how PageRank was first computed.",
   "r": [
    "The rate is set by $|λ_{2}/λ_{1}|$.",
    "The error shrinks by this factor at every step."
   ]
  },
  {
   "t": "Rayleigh quotient",
   "p": "For symmetric A, $R(x) = x^{T}Ax / x^{T}x$ lies between the smallest and largest eigenvalue, and reaches them at the eigenvectors. Maximizing variance in PCA is maximizing R for the covariance matrix.",
   "e": "For rows (2, 1), (1, 2): R(1, 0) = 2, R(1, 1) = 3 = λ_max."
  },
  {
   "t": "Low-rank approximation",
   "p": "An image is a matrix of grey values. Keeping the top k singular values stores $k(m + n + 1)$ numbers instead of mn. For a 1000 × 1000 photo, k = 50 keeps 10% of the numbers and most of the picture.",
   "e": "Eckart–Young: no rank-k matrix is closer to A than the truncated SVD."
  }
 ],
 "mcq": [
  [
   "The eigenvalues of a rotation by 90° are",
   [
    "±i",
    "±1",
    "0 and 1",
    "1 and 1"
   ],
   0,
   "$λ^{2} + 1 = 0$."
  ],
  [
   "If λ is an eigenvalue of A, then for $A^{−1}$",
   [
    "λ",
    "−λ",
    "$λ^{2}$",
    "1/λ"
   ],
   3,
   "$Av = λv$ gives $A^{−1}v = v/λ$."
  ],
  [
   "$A^{k}x$ for large k points along the eigenvector with",
   [
    "λ = 1",
    "the largest |λ|",
    "the smallest |λ|",
    "λ = 0"
   ],
   1,
   "Its factor grows fastest."
  ],
  [
   "A 3 × 3 matrix with eigenvalues 1, 2, 3 has determinant",
   [
    "1",
    "0",
    "6",
    "3"
   ],
   2,
   "The product."
  ],
  [
   "For an orthogonal matrix Q,",
   [
    "$Q^{−1} = Q^{T}$",
    "$Q^{−1} = Q$",
    "det Q = 0",
    "$Q^{T} = −Q$"
   ],
   0,
   "Its columns are orthonormal."
  ],
  [
   "$x^{2} − 4xy + y^{2}$ is",
   [
    "semidefinite",
    "indefinite",
    "positive definite",
    "negative definite"
   ],
   1,
   "λ = 3, −1."
  ],
  [
   "The singular values of the matrix with rows (0, 2), (3, 0) are",
   [
    "2 and 3i",
    "√6 twice",
    "0 and 6",
    "3 and 2"
   ],
   3,
   "$A^{T}A$ = diag(9, 4)."
  ],
  [
   "PC1 of centred data is the top eigenvector of",
   [
    "the mean",
    "the identity",
    "the covariance matrix",
    "the data matrix"
   ],
   2,
   "It maximizes the variance."
  ]
 ],
 "think": [
  {
   "q": "A real 3 × 3 matrix always has a real eigenvalue. Why?",
   "a": "$det(A − λI)$ is a cubic, and a real cubic always crosses zero."
  },
  {
   "q": "Why do distinct eigenvalues give independent eigenvectors?",
   "a": "A relation $c_{1}v_{1} + c_{2}v_{2} = 0$, multiplied by $A − λ_{2}I$, gives $c_{1}(λ_{1} − λ_{2})v_{1} = 0$, so $c_{1} = 0$, and then $c_{2} = 0$."
  },
  {
   "q": "Why is $A^{T}A$ never negative definite?",
   "a": "$x^{T}A^{T}Ax = |Ax|^{2} ≥ 0$; so its eigenvalues, the $σ^{2}$, are never negative."
  },
  {
   "q": "Why does PCA use the covariance matrix and not just the data?",
   "a": "The variance along a unit vector u is $u^{T}Cu$; its maximum over u is the top eigenvalue of C, reached at its eigenvector."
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
   "q": "Reduce $2x^{2} + 2y^{2} + 3z^{2} + 2xy$ to canonical form.",
   "s": [
    "A has rows (2, 1, 0), (1, 2, 0), (0, 0, 3): eigenvalues 3, 1 (from the 2 × 2 block) and 3.",
    "$3X^{2} + Y^{2} + 3Z^{2}$: positive definite, rank 3, index 3."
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
   "q": "Eigenvalues, eigenvectors and a power.",
   "code": "import numpy as np\nA = np.array([[2, 1], [1, 2]])\nlam, Q = np.linalg.eigh(A)\nprint(lam)\nD = np.diag(lam ** 10)\nA10 = Q @ D @ Q.T\nprint(np.rint(A10 @ [1, 0]).astype(int))",
   "note": "eigh is for symmetric matrices: Q is orthogonal, so its inverse is its transpose. The same (29525, 29524) as by hand.",
   "out": "[1. 3.]\n[29525 29524]"
  },
  {
   "q": "SVD and a rank-1 approximation.",
   "code": "import numpy as np\nA = np.array([[3., 0.], [4., 5.]])\nU, s, Vt = np.linalg.svd(A)\nprint(np.round(s**2, 6))\nA1 = s[0] * np.outer(U[:, 0], Vt[0])\nprint(np.round(A1, 2))\nprint(round(np.linalg.norm(A - A1), 4))",
   "note": "σ² = 45, 5; the error of the best rank-1 matrix is σ₂ = √5 ≈ 2.2361.",
   "out": "[45.  5.]\n[[1.5 1.5]\n [4.5 4.5]]\n2.2361"
  },
  {
   "q": "PCA on four points.",
   "code": "import numpy as np\nX = np.array([[-2, -1], [-1, -1],\n              [1, 1], [2, 1]], float)\nX = X - X.mean(axis=0)\nC = X.T @ X / len(X)\nlam, Q = np.linalg.eigh(C)\nprint(np.round(C, 3))\nprint(round(lam[-1] / lam.sum(), 3))",
   "note": "About 0.979 of the variance lies on PC1.",
   "out": "[[2.5 1.5]\n [1.5 1. ]]\n0.979"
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
