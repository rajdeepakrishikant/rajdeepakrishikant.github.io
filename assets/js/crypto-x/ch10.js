/* Chapter 10: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 10,
 "mix": true,
 "ready": {
  "know": [
   "Independence and complements (Chapter 8)",
   "Expectation and the Bernoulli bias ε (Chapter 9)",
   "$e^{−x}$ and logarithms"
  ],
  "q": [
   [
    "$6 · 5 · 4 =$",
    [
     "216",
     "15",
     "60",
     "120"
    ],
    3,
    "Three falling factors."
   ],
   [
    "$e^{−0.693} ≈$",
    [
     "0.5",
     "0.693",
     "2",
     "0.307"
    ],
    0,
    "ln 2 ≈ 0.693."
   ],
   [
    "A bit with P(0) = 0.6 has ε =",
    [
     "0.4",
     "0.2",
     "0.1",
     "0.6"
    ],
    2,
    "0.6 − ½."
   ]
  ]
 },
 "origin": {
  "h": [
   "The birthday paradox was posed by Richard von Mises in 1939. Gideon Yuval showed in 1979 how it halves the security of hash signatures.",
   "Mitsuru Matsui proved the piling-up lemma for linear cryptanalysis of DES in 1993."
  ],
  "use": [
   "Hash outputs are twice as long as the security level: SHA-256 for 128 bits.",
   "Random numbers for keys must avoid modulo bias: reject and redraw.",
   "Block ciphers have enough rounds that the piling-up bias needs more samples than exist."
  ]
 },
 "watch": [
  [
   "23 people: one of them shares my birthday",
   "That chance is only 1 − (364/365)²² ≈ 0.06; any pair is what reaches 0.5."
  ],
  [
   "A b-bit hash needs 2ᵇ work to collide",
   "About 2^(b/2)."
  ],
  [
   "Δ is the largest single difference",
   "It is half the sum of all differences."
  ],
  [
   "x mod n of a random byte is uniform",
   "Only when n divides 256."
  ],
  [
   "XOR of biased bits adds biases",
   "Biases multiply (times 2ⁿ⁻¹), so the XOR is less biased."
  ],
  [
   "Bias ε needs 1/ε samples",
   "About 1/ε²."
  ]
 ],
 "more": [
  {
   "t": "Collisions without memory",
   "p": "Pollard’s ρ idea (Chapter 6) finds hash collisions with almost no storage: iterate x ↦ H(x) and wait for the cycle.",
   "e": "Still about 2^(b/2) steps."
  },
  {
   "t": "Multi-sample distinguishers",
   "p": "With q samples the distance can grow up to about q times. For bias ε, $q ≈ 1/ε^{2}$ samples give a constant advantage.",
   "e": "The link between Chapters 9 and 10."
  },
  {
   "t": "Rejection sampling",
   "p": "To get uniform x mod n from bytes, redraw any byte ≥ n·⌊256/n⌋. The result is exactly uniform.",
   "e": "For n = 10: redraw bytes 250 to 255."
  }
 ],
 "mcq": [
  [
   "23 people share a birthday with chance about",
   [
    "0.51",
    "0.06",
    "0.23",
    "0.99"
   ],
   0,
   "1 − ∏(1 − i/365)."
  ],
  [
   "Half chance of a collision in n values after about",
   [
    "n/2",
    "log n",
    "n",
    "1.18√n"
   ],
   3,
   "The birthday bound."
  ],
  [
   "A 160-bit hash resists collisions up to",
   [
    "160",
    "2⁸⁰",
    "2¹⁶⁰",
    "2⁴⁰"
   ],
   1,
   "Half the bits."
  ],
  [
   "Δ between a fair bit and P(1) = 0.9 is",
   [
    "0.8",
    "0.45",
    "0.4",
    "0.9"
   ],
   2,
   "½(0.4 + 0.4)."
  ],
  [
   "A random byte mod 16 is",
   [
    "never 0",
    "exactly uniform",
    "biased towards 0",
    "biased towards 15"
   ],
   1,
   "16 | 256."
  ],
  [
   "The best distinguisher answers 1 on",
   [
    "all x",
    "the most likely x",
    "no x",
    "{x : P(x) > Q(x)}"
   ],
   3,
   "It collects every positive gap."
  ],
  [
   "ε₁ = ε₂ = 0.1: bias of X₁ ⊕ X₂",
   [
    "0.01",
    "0.1",
    "0.02",
    "0.2"
   ],
   2,
   "2 · 0.01."
  ],
  [
   "Bias 2⁻⁸ needs about",
   [
    "2¹⁶ samples",
    "2⁸ samples",
    "2⁴ samples",
    "8 samples"
   ],
   0,
   "1/ε²."
  ]
 ],
 "think": [
  {
   "q": "Why does the birthday bound depend on √n?",
   "a": "k values make about k²/2 pairs, each equal with chance 1/n; collisions become likely when k²/2n ≈ 1."
  },
  {
   "q": "Why is Δ equal to the best advantage?",
   "a": "The gaps P(x) − Q(x) sum to zero; the positive ones add to Δ, and collecting them all gives the best test."
  },
  {
   "q": "Why do biases multiply under XOR?",
   "a": "With c = 2ε = E[(−1)ˣ], independence gives E[(−1)^(X₁⊕X₂)] = E[(−1)^X₁] E[(−1)^X₂]."
  },
  {
   "q": "Why does modulo bias matter for keys?",
   "a": "A biased choice makes some keys more likely; searching those first beats uniform guessing."
  }
 ],
 "hard": [
  {
   "q": "Show $∏_{i<k}(1 − i/n) ≤ e^{−k(k−1)/2n}$.",
   "s": [
    "Use 1 − x ≤ e⁻ˣ for each factor.",
    "The exponents add: Σ i/n = k(k − 1)/2n."
   ]
  },
  {
   "q": "Find the k for a 50% collision chance in n = 2³² values.",
   "s": [
    "k(k − 1)/2n = ln 2, so k ≈ √(2 ln 2 · 2³²).",
    "k ≈ 1.18 · 65536 ≈ 77163."
   ]
  },
  {
   "q": "Prove the piling-up lemma for two bits.",
   "s": [
    "P(XOR = 0) = (½ + ε₁)(½ + ε₂) + (½ − ε₁)(½ − ε₂).",
    "= ½ + 2ε₁ε₂."
   ]
  },
  {
   "q": "Find Δ for a random byte mod 200.",
   "s": [
    "256 = 1 · 200 + 56: 56 residues get 2/256, 144 get 1/256.",
    "Δ = 56 · (2/256 − 1/200) = 56 · 0.0028125 = 0.1575."
   ]
  }
 ],
 "code": [
  {
   "q": "The birthday table.",
   "code": "from math import prod, exp\n\ndef coll(n, k):\n    return 1 - prod(1 - i / n for i in range(k))\n\nfor k in (10, 23, 41, 57, 70):\n    print(k, round(coll(365, k), 3),\n          round(1 - exp(-k * (k - 1) / 730), 3))",
   "note": "The estimate is close throughout.",
   "out": "10 0.117 0.116\n23 0.507 0.5\n41 0.903 0.894\n57 0.99 0.987\n70 0.999 0.999"
  },
  {
   "q": "Find a collision in a short hash.",
   "code": "import hashlib\n\ndef h(x, bits=24):\n    d = hashlib.sha256(str(x).encode()).digest()\n    v = int.from_bytes(d, 'big')\n    return v >> (256 - bits)\n\nseen = {}\nfor x in range(10 ** 6):\n    y = h(x)\n    if y in seen:\n        print(seen[y], x, x + 1)\n        break\n    seen[y] = x",
   "note": "A 24-bit hash collides after a few thousand inputs (about 1.18 · 2¹² ≈ 4800); the last number is how many were hashed.",
   "out": "4163 8864 8865"
  },
  {
   "q": "Modulo bias as a statistical distance.",
   "code": "from fractions import Fraction as F\n\ndef delta(n):\n    c = [256 // n + (i < 256 % n)\n         for i in range(n)]\n    return sum(abs(F(x, 256) - F(1, n))\n               for x in c) / 2\n\nfor n in (3, 10, 16, 200):\n    print(n, delta(n))",
   "note": "Zero exactly for divisors of 256.",
   "out": "3 1/384\n10 3/320\n16 0\n200 63/400"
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
