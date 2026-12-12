/* Chapter 2: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 2,
 "ready": {
  "know": [
   "Sets, subsets and intervals (Chapter 1)",
   "Plotting a point from its coordinates",
   "Finding the value of an expression such as $x² − 3x$ at a given x"
  ],
  "q": [
   [
    "At $x = −2$, the value of $x² − 3x$ is",
    [
     "−2",
     "−10",
     "2",
     "10"
    ],
    3,
    "$4 + 6 = 10$."
   ],
   [
    "A set has 4 elements. It has how many subsets?",
    [
     "16",
     "8",
     "4",
     "24"
    ],
    0,
    "$2⁴ = 16$."
   ],
   [
    "For which x has $1/(x − 2)$ no value?",
    [
     "0",
     "2",
     "−2",
     "1"
    ],
    1,
    "Division by 0 has no meaning."
   ]
  ]
 },
 "origin": {
  "h": [
   "Leibniz used the word “function” in 1673. For a long time a function was thought of as a formula. In 1755 Euler gave a wider definition: one quantity depends on another if it changes when the other is changed.",
   "In the 1800s Fourier and Dirichlet dropped the formula altogether. Any rule that gives one value for each x will do, however irregular."
  ],
  "use": [
   "In a program, a function takes an input and returns one output.",
   "A table in a database is a relation: a set of rows, each one an ordered list of entries.",
   "Income tax, postage and electricity bills are functions with different rules on different intervals."
  ],
  "src": [
   "function"
  ]
 },
 "watch": [
  [
   "$(2, 3) = (3, 2)$",
   "The order matters: $(a, b) = (c, d)$ only if $a = c$ and $b = d$."
  ],
  [
   "A function cannot give two inputs the same image",
   "It can: $x²$ sends 2 and −2 to 4. What it cannot do is give one input two images."
  ],
  [
   "$√(x²) = x$",
   "$√(x²) = |x|$. Try $x = −3$."
  ],
  [
   "$[−2.3] = −2$",
   "The greatest integer not more than −2.3 is −3."
  ],
  [
   "The range is the same as the codomain",
   "The range holds only the values really taken. It lies inside the codomain."
  ],
  [
   "$(x² − 1)/(x − 1)$ and $x + 1$ are the same function",
   "The first is not defined at $x = 1$, so their domains differ."
  ]
 ],
 "more": [
  {
   "t": "One-one and onto functions",
   "p": "A function $f : A → B$ is <b>one-one</b> if different inputs always have different images. It is <b>onto</b> if every element of B is an image.",
   "r": [
    "If $n(A) = m$ and $n(B) = n$, there are $nᵐ$ functions from A to B. If $m ≤ n$, $n(n − 1)…(n − m + 1)$ of them are one-one.",
    "Each of the m inputs has n choices: $n × n × … × n = nᵐ$. For a one-one function the second input has one choice fewer than the first, the third one fewer again, and so on."
   ],
   "e": "From a set of 3 elements to a set of 4 there are $4³ = 64$ functions, and $4 × 3 × 2 = 24$ of them are one-one."
  },
  {
   "t": "One function after another",
   "p": "The <b>composite</b> $g∘f$ applies f first and then g: $(g∘f)(x) = g(f(x))$.",
   "e": "With $f(x) = x + 1$ and $g(x) = x²$: $g(f(x)) = (x + 1)²$, but $f(g(x)) = x² + 1$. The order matters."
  },
  {
   "t": "Even and odd functions",
   "p": "f is <b>even</b> if $f(−x) = f(x)$ for every x, and <b>odd</b> if $f(−x) = −f(x)$. The graph of an even function is symmetric in the y-axis; the graph of an odd one looks the same after half a turn about O.",
   "r": [
    "Every $f : R → R$ is the sum of an even and an odd function.",
    "Take $E(x) = [f(x) + f(−x)]/2$ and $O(x) = [f(x) − f(−x)]/2$. Putting −x for x leaves E as it is and changes the sign of O, and $E + O = f$."
   ],
   "e": "$x² + |x|$ is even, $x³ − x$ is odd, and $x² + x$ is neither."
  }
 ],
 "mcq": [
  [
   "The number of relations on a set with 3 elements is",
   [
    "9",
    "64",
    "512",
    "27"
   ],
   2,
   "A × A has 9 elements: $2⁹$ subsets."
  ],
  [
   "The number of functions from $\\{1, 2, 3, 4\\}$ to $\\{a, b\\}$ is",
   [
    "16",
    "8",
    "6",
    "32"
   ],
   0,
   "Two choices for each of 4 inputs."
  ],
  [
   "The domain of $√(x − 2) + √(5 − x)$ is",
   [
    "$(2, 5)$",
    "$[2, 5]$",
    "$[5, ∞)$",
    "$R$"
   ],
   1,
   "Both $x ≥ 2$ and $x ≤ 5$ are needed."
  ],
  [
   "If $f(x) = (x − 1)/(x + 1)$, then $f(f(x))$ is",
   [
    "$x$",
    "$1/x$",
    "$−x$",
    "$−1/x$"
   ],
   3,
   "Put $(x − 1)/(x + 1)$ for x and multiply above and below by $x + 1$: $−2/(2x)$."
  ],
  [
   "The range of $f(x) = 3 − |x − 1|$ is",
   [
    "$[3, ∞)$",
    "$(−∞, 3]$",
    "$[−3, 3]$",
    "$R$"
   ],
   1,
   "$|x − 1|$ takes every value from 0 up."
  ],
  [
   "$[x] + [−x]$ for an x that is not an integer is",
   [
    "0",
    "1",
    "−1",
    "$2[x]$"
   ],
   2,
   "If $x = n + t$ with $0 < t < 1$, then $[x] = n$ and $[−x] = −n − 1$."
  ],
  [
   "Which is an odd function?",
   [
    "$x³ + 1$",
    "$x² + x$",
    "$|x|$",
    "$x³ − 5x$"
   ],
   3,
   "Every power in it is odd."
  ],
  [
   "If $f(x) + 2f(1 − x) = x²$ for all x, then $f(2)$ is",
   [
    "$−2/3$",
    "$4$",
    "$2/3$",
    "$−4/3$"
   ],
   0,
   "$x = 2$: $f(2) + 2f(−1) = 4$. $x = −1$: $f(−1) + 2f(2) = 1$. So $3f(2) = −2$."
  ]
 ],
 "think": [
  {
   "q": "Is $φ$ a relation from A to B? Is it a function from A to B, when A is not empty?",
   "a": "It is a relation, because φ is a subset of A × B. It is not a function: the elements of A have no image."
  },
  {
   "q": "How does a vertical line test a graph? What does a horizontal line test?",
   "a": "A vertical line meets the graph of a function at most once, since each x has one image. If every horizontal line also meets it at most once, the function is one-one."
  },
  {
   "q": "f is both even and odd, with domain R. What is f?",
   "a": "$f(x) = f(−x) = −f(x)$, so $2f(x) = 0$ for every x. f is the zero function."
  },
  {
   "q": "Show that if $g∘f$ is one-one, then f is one-one.",
   "s": [
    "Suppose $f(a) = f(b)$.",
    "Then $g(f(a)) = g(f(b))$. As $g∘f$ is one-one, $a = b$. So f is one-one."
   ]
  }
 ],
 "hard": [
  {
   "q": "Find the domain of $f(x) = 1/√(x − [x])$.",
   "s": [
    "$x − [x]$ is the part of x after its greatest integer, so $0 ≤ x − [x] < 1$.",
    "It must be more than 0. It is 0 exactly when x is an integer.",
    "The domain is $R − Z$."
   ]
  },
  {
   "q": "Find the range of $f(x) = (x² − x + 1)/(x² + x + 1)$ for real x.",
   "s": [
    "Put $y = f(x)$: $(y − 1)x² + (y + 1)x + (y − 1) = 0$.",
    "For $y ≠ 1$ a real x exists when $(y + 1)² − 4(y − 1)² ≥ 0$, that is $(3y − 1)(3 − y) ≥ 0$.",
    "So $1/3 ≤ y ≤ 3$. The value $y = 1$ is taken at $x = 0$. The range is $[1/3, 3]$."
   ]
  },
  {
   "q": "How many functions from $\\{1, 2, 3, 4\\}$ to $\\{a, b, c\\}$ are onto?",
   "s": [
    "There are $3⁴ = 81$ functions in all.",
    "Those that miss a given letter: $2⁴ = 16$, for each of 3 letters. Those that miss two given letters: 1, for each of 3 pairs.",
    "At least one letter missed: $48 − 3 = 45$. Onto: $81 − 45 = 36$."
   ]
  },
  {
   "q": "f satisfies $f(x + y) = f(x) + f(y)$ for all real x and y, and $f(1) = 5$. Find $f(0)$, $f(−1)$ and $f(3/2)$.",
   "s": [
    "$x = y = 0$: $f(0) = 2f(0)$, so $f(0) = 0$.",
    "$f(1) + f(−1) = f(0) = 0$, so $f(−1) = −5$.",
    "$f(3/2) + f(3/2) = f(3) = 3f(1) = 15$, so $f(3/2) = 15/2$."
   ]
  },
  {
   "q": "Find $f(x)$ if $2f(x) + f(1/x) = 3x$ for every $x ≠ 0$.",
   "s": [
    "Put $1/x$ for x: $2f(1/x) + f(x) = 3/x$.",
    "Twice the first minus the second: $3f(x) = 6x − 3/x$.",
    "$f(x) = 2x − 1/x$."
   ]
  },
  {
   "q": "Solve $[x]² − 5[x] + 6 = 0$.",
   "s": [
    "$([x] − 2)([x] − 3) = 0$, so $[x] = 2$ or $[x] = 3$.",
    "$2 ≤ x < 3$ or $3 ≤ x < 4$: the solution is $[2, 4)$."
   ]
  }
 ],
 "code": [
  {
   "q": "A relation is given as a list of pairs. Write a program that decides whether it is a function on A.",
   "code": "def is_function(R, A):\n    first = [a for (a, b) in set(R)]\n    return sorted(first) == sorted(A)\n\nA = [1, 2, 3]\nprint(is_function([(1, 4), (2, 4), (3, 5)], A))\nprint(is_function([(1, 4), (1, 5), (3, 5)], A))",
   "note": "Every element of A must appear as a first entry exactly once.",
   "out": "True\nFalse"
  },
  {
   "q": "What does this print, and why are the two lines different?",
   "show": "import math\nprint(int(-2.3), math.floor(-2.3))\nprint(int(2.3), math.floor(2.3))",
   "note": "<code>int</code> cuts off the decimal part; <code>floor</code> is the greatest integer function.",
   "out": "-2 -3\n2 2"
  },
  {
   "q": "Count the onto functions from a set of 4 elements to a set of 3 by trying all of them.",
   "code": "from itertools import product\nc = 0\nfor f in product('abc', repeat=4):\n    if set(f) == {'a', 'b', 'c'}:\n        c += 1\nprint(c)",
   "note": "Each f is a row of 4 images, so <code>product</code> lists all $3⁴ = 81$ functions.",
   "out": "36"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   13,
   18,
   22,
   28
  ]
 }
};
