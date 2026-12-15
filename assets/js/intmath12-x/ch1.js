/* Chapter 1: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 1,
 "ready": {
  "know": [
   "Ordered pairs, Cartesian products and relations as sets of pairs (Class XI, Chapter 2)",
   "Domain, codomain and range of a function",
   "Reading a graph: which x gives which y"
  ],
  "q": [
   [
    "$n(A) = 2$ and $n(B) = 3$. Then $n(A × B)$ is",
    [
     "5",
     "6",
     "8",
     "9"
    ],
    1,
    "$2 × 3 = 6$."
   ],
   [
    "Which set of pairs is a function from $\\{1, 2\\}$ to $\\{a, b\\}$?",
    [
     "$\\{(1, a), (1, b)\\}$",
     "$\\{(1, a)\\}$",
     "$\\{(1, b), (2, b)\\}$",
     "$\\{(2, a), (2, b)\\}$"
    ],
    2,
    "Each of 1 and 2 needs exactly one image; both may share b."
   ],
   [
    "The range of $f(x) = x²$ on $R$ is",
    [
     "$R$",
     "$(0, ∞)$",
     "$[0, ∞)$",
     "$[1, ∞)$"
    ],
    2,
    "Squares are never negative, and $0 = 0²$."
   ]
  ]
 },
 "origin": {
  "h": [
   "In 1801 Gauss wrote $a ≡ b$ (mod n) for \"n divides $a − b$\" and worked with remainders as if they were numbers. Each class of integers with the same remainder was treated as one object: an early use of equivalence classes.",
   "In the 1870s Cantor compared infinite sets by pairing their elements one with one. Two sets have the same size when there is a bijection between them. The words injective, surjective and bijective were introduced in the 1950s by Bourbaki, a group of French mathematicians writing under one name."
  ],
  "use": [
   "A clock works modulo 12: 15:00 and 3 o’clock are the same class.",
   "Encryption needs an invertible map, so that a message can be recovered; a hash function is deliberately not one-one.",
   "A roll number is a one-one map from students to numbers: two students never share one."
  ]
 },
 "watch": [
  [
   "A relation with no loops at all cannot be transitive",
   "$\\{(1, 2)\\}$ is transitive: there is no two-step path to check."
  ],
  [
   "Symmetric and transitive together give reflexive",
   "Only for elements related to something: $\\{(1, 1)\\}$ on $\\{1, 2\\}$ has no $(2, 2)$."
  ],
  [
   "One-one means every element of B is used once",
   "That is a bijection. One-one only forbids two arrows landing on one element."
  ],
  [
   "$x²$ is not invertible, so it has no inverse anywhere",
   "On $[0, ∞) → [0, ∞)$ it is a bijection, with inverse $√x$."
  ],
  [
   "$(g ∘ f)(x) = f(g(x))$",
   "The function written nearest to x acts first: $(g ∘ f)(x) = g(f(x))$."
  ],
  [
   "$f^{−1}(x) = 1/f(x)$",
   "The inverse undoes f; $1/f(x)$ is the reciprocal. For $f(x) = 2x$, $f^{−1}(x) = x/2$, not $1/(2x)$."
  ]
 ],
 "more": [
  {
   "t": "Binary operations",
   "p": "A <b>binary operation</b> on A is a function $∗ : A × A → A$. It is <b>commutative</b> if $a ∗ b = b ∗ a$ and <b>associative</b> if $(a ∗ b) ∗ c = a ∗ (b ∗ c)$. An <b>identity</b> e satisfies $a ∗ e = e ∗ a = a$; then b is an <b>inverse</b> of a if $a ∗ b = b ∗ a = e$.",
   "r": [
    "An operation has at most one identity.",
    "If e and e′ are both identities, then $e = e ∗ e′ = e′$: the first equality because e′ is an identity, the second because e is."
   ],
   "e": "On $R$, $a ∗ b = a + b − 2$ is commutative and associative, with identity 2: $a + 2 − 2 = a$. The inverse of a is $4 − a$."
  },
  {
   "t": "The inverse of a composite",
   "p": "Undoing two steps means undoing the second step first, as with taking off socks and shoes.",
   "r": [
    "If f and g are invertible, then $(g ∘ f)^{−1} = f^{−1} ∘ g^{−1}$.",
    "$(f^{−1} ∘ g^{−1}) ∘ (g ∘ f) = f^{−1} ∘ (g^{−1} ∘ g) ∘ f = f^{−1} ∘ f = I$, and in the same way in the other order."
   ],
   "e": "With $f(x) = x + 1$ and $g(x) = 3x$: $(g ∘ f)(x) = 3x + 3$, and its inverse is $x/3 − 1 = f^{−1}(g^{−1}(x))$."
  },
  {
   "t": "Counting equivalence relations",
   "p": "An equivalence relation is the same thing as a partition of the set into classes. So counting equivalence relations means counting partitions.",
   "e": "On $\\{1, 2, 3\\}$: all in one class, $\\{1, 2 | 3\\}$, $\\{1, 3 | 2\\}$, $\\{2, 3 | 1\\}$, or three single classes: 5 equivalence relations. On 4 elements there are 15."
  }
 ],
 "mcq": [
  [
   "The number of equivalence relations on $\\{1, 2, 3\\}$ that contain $(1, 2)$ is",
   [
    "1",
    "2",
    "3",
    "4"
   ],
   1,
   "1 and 2 share a class; 3 joins them or stays alone."
  ],
  [
   "On $R$, let $a R b$ if $a ≤ b³$. Then R is",
   [
    "reflexive only",
    "symmetric only",
    "transitive only",
    "none of the three"
   ],
   3,
   "$1/2 ≰ 1/8$; $1 ≤ 8$ but $2 ≰ 1$; $3 ≤ 3.375$ and $1.5 ≤ 1.728$ but $3 ≰ 1.728$."
  ],
  [
   "The number of bijections from $\\{1, 2, 3, 4\\}$ to itself is",
   [
    "4",
    "16",
    "24",
    "256"
   ],
   2,
   "$4! = 24$ ways to pair the elements."
  ],
  [
   "For $f(x) = 3x − 5$ on $R$, $f^{−1}(x)$ is",
   [
    "$(x + 5)/3$",
    "$(x − 5)/3$",
    "$3x + 5$",
    "$1/(3x − 5)$"
   ],
   0,
   "Solve $y = 3x − 5$ for x."
  ],
  [
   "If $f(x) = (3x + 2)/(5x − 3)$ for $x ≠ 3/5$, then $f(f(x))$ is",
   [
    "$−x$",
    "$1/x$",
    "$x$",
    "$f(x)$"
   ],
   2,
   "Multiply out: $(9x + 6 + 10x − 6)/(15x + 10 − 15x + 9) = 19x/19$. f is its own inverse."
  ],
  [
   "Which $f : N → N$ is onto but not one-one?",
   [
    "$n + 1$",
    "$2n$",
    "$n²$",
    "the least integer $≥ n/2$"
   ],
   3,
   "1 and 2 both go to 1, and every m is the image of 2m."
  ],
  [
   "The number of reflexive relations on a set of 4 elements is",
   [
    "$2^{12}$",
    "$2^{4}$",
    "$2^{8}$",
    "$2^{16}$"
   ],
   0,
   "$16 − 4 = 12$ pairs off the diagonal are free."
  ],
  [
   "$f : A → B$ and $g : B → C$, and $g ∘ f$ is onto. Then",
   [
    "f is onto",
    "g is onto",
    "both are onto",
    "neither need be onto"
   ],
   1,
   "Every c is $g(f(a))$, so every c is an image of g."
  ]
 ],
 "think": [
  {
   "q": "R is symmetric, and also $a R b$ and $b R a$ together force $a = b$. What pairs can R contain?",
   "a": "Only pairs $(a, a)$: if $(a, b) ∈ R$, then $(b, a) ∈ R$ by symmetry, and then $a = b$."
  },
  {
   "q": "A function from a finite set to itself that is onto is also one-one. Is the same true for functions from $N$ to $N$?",
   "a": "No. \"The least integer $≥ n/2$\" is onto, yet 1 and 2 have the same image. Counting fails for infinite sets."
  },
  {
   "q": "Why is \"every vertical line meets the curve at most once\" the test for a graph of a function, and \"every horizontal line meets it at most once\" the test for one-one?",
   "a": "A vertical line fixes x: meeting twice would give x two images. A horizontal line fixes y: meeting twice gives two x with the same image."
  },
  {
   "q": "Show that if $g ∘ f$ is onto, then g is onto.",
   "s": [
    "Take any $c ∈ C$. As $g ∘ f$ is onto, $c = g(f(a))$ for some $a ∈ A$.",
    "So $c = g(b)$ with $b = f(a) ∈ B$: g is onto."
   ]
  }
 ],
 "hard": [
  {
   "q": "How many equivalence relations are there on a set of 4 elements?",
   "s": [
    "Count partitions by the sizes of their classes.",
    "4: one way. 3 + 1: 4 ways. 2 + 2: 3 ways. 2 + 1 + 1: 6 ways. 1 + 1 + 1 + 1: one way.",
    "$1 + 4 + 3 + 6 + 1 = 15$."
   ]
  },
  {
   "q": "Show that $f(x) = x/(1 + |x|)$ is one-one on $R$, and find its range.",
   "s": [
    "For $x ≥ 0$, $f(x) = 1 − 1/(1 + x)$, which increases from 0 towards 1.",
    "f is odd, so for $x < 0$ it increases from −1 towards 0.",
    "f is strictly increasing on $R$, hence one-one. The range is $(−1, 1)$."
   ]
  },
  {
   "q": "Show that $f : [−1, ∞) → [2, ∞)$, $f(x) = x² + 2x + 3$ is a bijection, and find $f^{−1}$.",
   "s": [
    "$f(x) = (x + 1)² + 2$, which increases for $x ≥ −1$: one-one.",
    "For $y ≥ 2$, $(x + 1)² = y − 2$ gives $x = −1 + √(y − 2) ≥ −1$: onto.",
    "$f^{−1}(y) = −1 + √(y − 2)$."
   ]
  },
  {
   "q": "On $R$, let $a R b$ when $a − b$ is rational. Show that R is an equivalence relation. Is $√2 R 3√2$? What is $[0]$?",
   "s": [
    "$0$ is rational; $b − a = −(a − b)$; $a − c = (a − b) + (b − c)$, a sum of rationals.",
    "$√2 − 3√2 = −2√2$ is irrational, so no.",
    "$[0]$ is the set of rationals $Q$."
   ]
  },
  {
   "q": "How many onto functions are there from a set of 5 elements to a set of 3?",
   "s": [
    "There are $3⁵ = 243$ functions.",
    "Missing a given element: $2⁵ = 32$ each, for 3 elements. Missing a given two: 1 each, for 3 pairs.",
    "Onto: $243 − 3 × 32 + 3 × 1 = 150$."
   ]
  },
  {
   "q": "$f(x) = 2x + 1$, and $(g ∘ f)(x) = 4x² + 4x + 3$ for every real x. Find g.",
   "s": [
    "$4x² + 4x + 3 = (2x + 1)² + 2$.",
    "So $g(t) = t² + 2$ for every t of the form $2x + 1$, which is every real t."
   ]
  }
 ],
 "code": [
  {
   "q": "Write a program that tests a relation on A for each of the three properties.",
   "code": "def kinds(R, A):\n    r = all((a, a) in R for a in A)\n    s = all((b, a) in R for (a, b) in R)\n    t = all((a, d) in R\n            for (a, b) in R\n            for (c, d) in R if b == c)\n    return r, s, t\n\nA = [1, 2, 3]\nR = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)}\nprint(kinds(R, A))\nprint(kinds({(1, 2), (2, 3)}, A))",
   "note": "The first relation is an equivalence relation, with classes $\\{1, 2\\}$ and $\\{3\\}$.",
   "out": "(True, True, True)\n(False, False, False)"
  },
  {
   "q": "Sort the numbers $0, 1, …, 11$ into their classes modulo 4.",
   "code": "n = 4\ncls = {}\nfor a in range(12):\n    cls.setdefault(a % n, []).append(a)\nfor r, c in cls.items():\n    print(r, c)",
   "note": "Each class is $[r]$: the numbers that leave remainder r.",
   "out": "0 [0, 4, 8]\n1 [1, 5, 9]\n2 [2, 6, 10]\n3 [3, 7, 11]"
  },
  {
   "q": "List every partition of a small set, and count the equivalence relations on 4 elements.",
   "code": "def parts(s):\n    if not s:\n        yield []\n        return\n    first, rest = s[0], s[1:]\n    for p in parts(rest):\n        for i in range(len(p)):\n            yield p[:i]+[[first]+p[i]]+p[i+1:]\n        yield [[first]] + p\n\nprint(len(list(parts([1, 2, 3, 4]))))\nfor p in parts([1, 2, 3]):\n    print(p)",
   "note": "The first element either joins a class of a partition of the rest, or stands alone.",
   "out": "15\n[[1, 2, 3]]\n[[1], [2, 3]]\n[[1, 2], [3]]\n[[2], [1, 3]]\n[[1], [2], [3]]"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   13,
   18,
   23,
   28
  ]
 }
};
