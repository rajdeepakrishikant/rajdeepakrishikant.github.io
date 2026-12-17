/* Chapter 8: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 8,
 "mix": true,
 "ready": {
  "know": [
   "Fractions and percentages",
   "Counting: the 36 outcomes of two dice",
   "XOR of bits (Chapter 4)"
  ],
  "q": [
   [
    "$1 − (1/2)^{3} =$",
    [
     "7/8",
     "1/8",
     "1/2",
     "3/8"
    ],
    0,
    "1 − 1/8."
   ],
   [
    "$1 ⊕ 1 =$",
    [
     "11",
     "0",
     "1",
     "2"
    ],
    1,
    "XOR: equal bits give 0."
   ],
   [
    "$0.3 · 0.05 =$",
    [
     "0.15",
     "0.35",
     "0.0015",
     "0.015"
    ],
    3,
    "3 · 5 = 15, four decimal places."
   ]
  ]
 },
 "origin": {
  "h": [
   "Pascal and Fermat worked out the chances of dice games in letters of 1654. Bayes’ rule was published after his death, in 1763.",
   "Kolmogorov set out the three axioms in 1933. Shannon used them in 1949 to define what a secure cipher is."
  ],
  "use": [
   "Security proofs bound an attacker’s success: q tries with chance ε each give at most qε (the union bound).",
   "Intrusion detection and spam filters face the base-rate effect of Bayes.",
   "The one-time pad works because a fair independent key bit makes M ⊕ K fair."
  ]
 },
 "watch": [
  [
   "Independent means disjoint",
   "Disjoint events with positive chances are dependent."
  ],
  [
   "$P(A | B) = P(B | A)$",
   "In general not: P(attack | alarm) can be small while P(alarm | attack) is 0.99."
  ],
  [
   "$P(A ∪ B) = P(A) + P(B)$ always",
   "Only for disjoint events; otherwise subtract P(A ∩ B)."
  ],
  [
   "At least one 6 in 6 rolls is certain",
   "1 − (5/6)⁶ ≈ 0.67."
  ],
  [
   "Pairwise independent means independent",
   "Z = X ⊕ Y is pairwise, not mutually, independent of X, Y."
  ],
  [
   "Guessing with and without repeats is the same",
   "Without repeats t/N; with repeats 1 − (1 − 1/N)ᵗ, smaller."
  ]
 ],
 "more": [
  {
   "t": "Negligible chances",
   "p": "Cryptography calls a chance negligible when it falls faster than any $1/n^{c}$ as the key length n grows, for example $2^{−n}$.",
   "e": "A 128-bit key: 2¹²⁸ ≈ 3.4 × 10³⁸ keys."
  },
  {
   "t": "Odds form of Bayes",
   "p": "Posterior odds = prior odds × likelihood ratio. Prior 1 : 99, ratio 0.99/0.01 = 99: posterior odds 1 : 1.",
   "e": "Quick for the detector of 8.5."
  },
  {
   "t": "k-wise independence",
   "p": "Hash families are often only pairwise independent; that is enough for many proofs and much cheaper.",
   "e": "h(x) = ax + b mod p, with a, b random."
  }
 ],
 "mcq": [
  [
   "Two dice: P(sum 7) =",
   [
    "7/36",
    "1/36",
    "1/6",
    "1/12"
   ],
   2,
   "6/36."
  ],
  [
   "P(at least one 6 in 4 rolls) ≈",
   [
    "0.52",
    "0.67",
    "0.42",
    "0.25"
   ],
   0,
   "1 − (5/6)⁴."
  ],
  [
   "The union bound gives P(A ∪ B) ≤",
   [
    "P(A ∩ B)",
    "P(A) + P(B)",
    "P(A) P(B)",
    "max(P(A), P(B))"
   ],
   1,
   "Drop the overlap."
  ],
  [
   "P(first die 3 | sum 8) =",
   [
    "1/6",
    "1/36",
    "5/36",
    "1/5"
   ],
   3,
   "1 of 5 outcomes."
  ],
  [
   "Prior 1%, detector 99% / 1% false: P(attack | alarm) =",
   [
    "0.01",
    "0.09",
    "0.5",
    "0.99"
   ],
   2,
   "Equal true and false alarms."
  ],
  [
   "10 guesses among 100 keys, no repeats: success =",
   [
    "1/100",
    "0.0956",
    "10",
    "1/10"
   ],
   3,
   "t/N."
  ],
  [
   "First even and sum 7 are",
   [
    "independent",
    "disjoint",
    "dependent",
    "equal"
   ],
   0,
   "3/36 = 1/2 · 1/6."
  ],
  [
   "X, Y fair independent bits, Z = X ⊕ Y. P(X = Y = Z = 1) =",
   [
    "1/2",
    "0",
    "1/8",
    "1/4"
   ],
   1,
   "X = Y = 1 forces Z = 0."
  ]
 ],
 "think": [
  {
   "q": "Why is \"at least one\" easier through the complement?",
   "a": "None means every try fails; for independent tries that is one product, (1 − p)ⁿ."
  },
  {
   "q": "Why can a 99%-accurate detector be wrong most of the time?",
   "a": "When attacks are rare, the 1% false alarms on the huge normal traffic outnumber the true alarms."
  },
  {
   "q": "Why does guessing without repeats give exactly t/N?",
   "a": "The key is equally likely to be any of the N, and t different guesses cover t of them."
  },
  {
   "q": "Why is the one-time pad bit fair for any message bit?",
   "a": "P(C = 1) = P(M = 1) · ½ + P(M = 0) · ½ = ½, and the same holds given M."
  }
 ],
 "hard": [
  {
   "q": "Find the chance that n random bits are not all equal.",
   "s": [
    "All 0 or all 1: 2 · 2⁻ⁿ.",
    "Answer 1 − 2¹⁻ⁿ."
   ]
  },
  {
   "q": "Show that if A, B are independent then so are A and Bᶜ.",
   "s": [
    "P(A ∩ Bᶜ) = P(A) − P(A ∩ B) = P(A) − P(A) P(B).",
    "= P(A)(1 − P(B)) = P(A) P(Bᶜ)."
   ]
  },
  {
   "q": "Prior 0.5%; detector 95% / 2% false. Find P(attack | alarm).",
   "s": [
    "P(alarm) = 0.95 · 0.005 + 0.02 · 0.995 = 0.00475 + 0.0199 = 0.02465.",
    "Posterior 0.00475/0.02465 ≈ 0.19."
   ]
  },
  {
   "q": "X, Y, Z = X ⊕ Y fair. Show X and Z are independent.",
   "s": [
    "P(X = 1, Z = 1) = P(X = 1, Y = 0) = 1/4.",
    "P(X = 1) P(Z = 1) = 1/2 · 1/2 = 1/4; the other cases are alike."
   ]
  }
 ],
 "code": [
  {
   "q": "Two dice, counted exactly.",
   "code": "from fractions import Fraction as F\nfrom itertools import product\n\nOm = list(product(range(1, 7), repeat=2))\nP = lambda E: F(sum(map(E, Om)), len(Om))\nA = lambda w: w[0] % 2 == 0\nB = lambda w: sum(w) == 7\nprint(P(B), P(lambda w: sum(w) >= 10))\nprint(P(lambda w: A(w) and B(w)) == P(A) * P(B))",
   "note": "Exact fractions, no rounding.",
   "out": "1/6 1/6\nTrue"
  },
  {
   "q": "Bayes for the detector.",
   "code": "def post(prior, hit=0.99, false=0.01):\n    e = hit * prior + false * (1 - prior)\n    return hit * prior / e\n\nfor p in (0.001, 0.01, 0.1):\n    print(p, round(post(p), 3))",
   "note": "The base rate decides.",
   "out": "0.001 0.09\n0.01 0.5\n0.1 0.917"
  },
  {
   "q": "Simulate at least one 6 in 4 rolls.",
   "code": "import random\n\nN = 100000\nhit = sum(\n    any(random.randint(1, 6) == 6\n        for _ in range(4))\n    for _ in range(N))\nprint(hit / N, 1 - (5 / 6) ** 4)",
   "note": "The simulation agrees with 0.518 to about two places.",
   "out": "0.51841 0.5177469135802468"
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
