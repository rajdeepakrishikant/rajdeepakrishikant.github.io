/* Chapter 9: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 9,
 "mix": true,
 "ready": {
  "know": [
   "Events, independence and conditional probability (Chapter 8)",
   "Binomial coefficients C(n, k)",
   "Powers and $e^{x}$"
  ],
  "q": [
   [
    "$C(5, 2) =$",
    [
     "5",
     "25",
     "10",
     "20"
    ],
    2,
    "5 · 4 / 2."
   ],
   [
    "$P$(at least one 6 in two rolls) =",
    [
     "10/36",
     "11/36",
     "1/3",
     "1/36"
    ],
    1,
    "1 − 25/36."
   ],
   [
    "$e^{−2} ≈$",
    [
     "0.5",
     "0.02",
     "7.39",
     "0.135"
    ],
    3,
    "1/7.39."
   ]
  ]
 },
 "origin": {
  "h": [
   "Huygens wrote of expectation in 1657. Chebyshev proved his inequality in 1867; Markov, his student, gave the simpler bound.",
   "Herman Chernoff (1952) and Wassily Hoeffding (1963) gave the exponential bounds used today."
  ],
  "use": [
   "Brute force on N keys takes (N + 1)/2 tries on average.",
   "A generator of random primes runs a geometric number of tests.",
   "Chernoff bounds say how many samples detect a bias ε: about 1/ε²."
  ]
 },
 "watch": [
  [
   "$E[XY] = E[X] E[Y]$ always",
   "Only for independent (or uncorrelated) variables; linearity of sums needs nothing."
  ],
  [
   "$Var(X + Y) = Var X + Var Y$ always",
   "Add 2 Cov(X, Y) in general."
  ],
  [
   "$Var(aX) = a Var X$",
   "It is a² Var X."
  ],
  [
   "The mean is a likely value",
   "E[die] = 3.5 never occurs."
  ],
  [
   "Markov needs nothing",
   "It needs X ≥ 0."
  ],
  [
   "Chernoff applies to any sum",
   "It needs independent bounded terms."
  ]
 ],
 "more": [
  {
   "t": "Linearity in action",
   "p": "Expected fixed points of a random permutation: n indicators, each with chance 1/n, so 1 for every n.",
   "e": "Without any independence."
  },
  {
   "t": "Samples to see a bias",
   "p": "To tell p = ½ + ε from ½ with good confidence needs about $1/ε^{2}$ samples.",
   "e": "Linear cryptanalysis of DES: bias 2⁻²¹, about 2⁴³ known plaintexts."
  },
  {
   "t": "The law of large numbers",
   "p": "The average of n independent copies tends to the mean; Chebyshev gives $P(|avg − μ| ≥ a) ≤ σ^{2}/(na^{2})$.",
   "e": "Spread shrinks like 1/√n."
  }
 ],
 "mcq": [
  [
   "E[heads in 3 coins] =",
   [
    "1",
    "2",
    "3/8",
    "3/2"
   ],
   3,
   "3 · ½."
  ],
  [
   "Var of one die =",
   [
    "91/6",
    "17.5",
    "35/12",
    "7/2"
   ],
   2,
   "91/6 − 49/4."
  ],
  [
   "Expected colliding pairs among 23 birthdays ≈",
   [
    "0.69",
    "0.5",
    "23/365",
    "1"
   ],
   0,
   "253/365."
  ],
  [
   "A bit with ε = 0.25 has variance",
   [
    "0",
    "3/16",
    "1/4",
    "1/16"
   ],
   1,
   "¼ − 1/16."
  ],
  [
   "Bin(10, ½): P(X = 5) ≈",
   [
    "0.5",
    "0.1",
    "0.376",
    "0.246"
   ],
   3,
   "252/1024."
  ],
  [
   "Tries until a 6, mean =",
   [
    "6",
    "3.5",
    "5",
    "1/6"
   ],
   0,
   "1/p."
  ],
  [
   "Markov with E[X] = 3: P(X ≥ 12) ≤",
   [
    "3",
    "1/9",
    "1/4",
    "1/12"
   ],
   2,
   "3/12."
  ],
  [
   "Chernoff for 60% heads in 100 coins gives",
   [
    "0.028",
    "0.135",
    "0.25",
    "0.833"
   ],
   1,
   "e⁻²."
  ]
 ],
 "think": [
  {
   "q": "Why does linearity not need independence?",
   "a": "E[X + Y] is a sum over outcomes of (X + Y)·P, which splits into two sums, whatever the joint distribution."
  },
  {
   "q": "Why is the variance of a bit largest when it is fair?",
   "a": "p(1 − p) = ¼ − ε² is largest at ε = 0."
  },
  {
   "q": "Why does Chebyshev beat Markov here?",
   "a": "It uses the variance, n/4, which grows more slowly than the squared distance (0.1n)²."
  },
  {
   "q": "Why is E[T] = 1/p for the geometric distribution?",
   "a": "E[T] = Σ P(T ≥ k) = Σ (1 − p)ᵏ⁻¹ = 1/p."
  }
 ],
 "hard": [
  {
   "q": "Find the expected number of fixed points of a random permutation of n items.",
   "s": [
    "Iᵢ = 1 if item i stays: E[Iᵢ] = 1/n.",
    "Sum of n indicators: 1."
   ]
  },
  {
   "q": "Show $Var X = E[X^{2}] − μ^{2}$.",
   "s": [
    "E[(X − μ)²] = E[X²] − 2μE[X] + μ².",
    "= E[X²] − 2μ² + μ² = E[X²] − μ²."
   ]
  },
  {
   "q": "Bound $P(X ≥ 75)$ for X ∼ Bin(100, ½) by Chebyshev and by Chernoff.",
   "s": [
    "Chebyshev: 25/25² = 0.04.",
    "Chernoff: e^(−2 · 0.0625 · 100) = e^(−12.5) ≈ 3.7 · 10⁻⁶."
   ]
  },
  {
   "q": "X, Y independent fair bits. Find Cov(X, X ⊕ Y).",
   "s": [
    "E[X · (X ⊕ Y)] = P(X = 1, Y = 0) = 1/4.",
    "Cov = 1/4 − 1/2 · 1/2 = 0."
   ]
  }
 ],
 "code": [
  {
   "q": "Mean and variance from a pmf.",
   "code": "from fractions import Fraction as F\n\ndef stats(pmf):\n    m = sum(x * p for x, p in pmf.items())\n    s2 = sum(x * x * p for x, p in pmf.items())\n    return m, s2 - m * m\n\ndie = {x: F(1, 6) for x in range(1, 7)}\nprint(stats(die))\ncoins = {0: F(1, 8), 1: F(3, 8),\n         2: F(3, 8), 3: F(1, 8)}\nprint(stats(coins))",
   "note": "(7/2, 35/12) and (3/2, 3/4).",
   "out": "(Fraction(7, 2), Fraction(35, 12))\n(Fraction(3, 2), Fraction(3, 4))"
  },
  {
   "q": "Binomial probabilities and tails.",
   "code": "from math import comb, exp\n\nn = 100\ntail = sum(comb(n, k) for k in range(60, n + 1))\nprint(round(tail / 2 ** n, 4))\nprint(round(exp(-2 * 0.1 ** 2 * n), 4))",
   "note": "Exact 0.0284 against the Chernoff bound 0.1353.",
   "out": "0.0284\n0.1353"
  },
  {
   "q": "Expected collisions by simulation.",
   "code": "import random\n\ndef pairs(k, n):\n    v = [random.randrange(n) for _ in range(k)]\n    return sum(v[i] == v[j] for i in range(k)\n               for j in range(i))\n\nT = 20000\nprint(sum(pairs(23, 365) for _ in range(T)) / T)\nprint(23 * 22 / 2 / 365)",
   "note": "Both near 0.69.",
   "out": "0.69385\n0.6931506849315069"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   14,
   19,
   24
  ]
 }
};
