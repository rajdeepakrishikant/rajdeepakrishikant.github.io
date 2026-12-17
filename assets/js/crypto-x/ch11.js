/* Chapter 11: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 11,
 "mix": true,
 "ready": {
  "know": [
   "Logarithms base 2: $log_2 8 = 3$",
   "Conditional probability and independence (Chapter 8)",
   "XOR and the one-time pad bit (Chapter 8)"
  ],
  "q": [
   [
    "$log_2 32 =$",
    [
     "5",
     "16",
     "2",
     "32"
    ],
    0,
    "2⁵ = 32."
   ],
   [
    "$log_2(1/4) =$",
    [
     "2",
     "¼",
     "−¼",
     "−2"
    ],
    3,
    "2⁻² = ¼."
   ],
   [
    "M biased, K fair and independent: M ⊕ K is",
    [
     "always 0",
     "equal to M",
     "fair",
     "biased like M"
    ],
    2,
    "Chapter 8."
   ]
  ]
 },
 "origin": {
  "h": [
   "Claude Shannon defined entropy in 1948 and proved the one-time pad perfectly secret in 1949, in work done during the war.",
   "Gilbert Vernam patented the XOR pad in 1917; the Venona project broke Soviet messages in the 1940s because pads were reused."
  ],
  "use": [
   "Key and password strength is stated in bits of entropy.",
   "Random number generators collect entropy from physical noise before producing keys.",
   "Modern ciphers give computational, not perfect, secrecy: short keys, but no feasible attack."
  ]
 },
 "watch": [
  [
   "Entropy is the number of values",
   "It is log₂ of that number only for the uniform law."
  ],
  [
   "A long password has high entropy",
   "Only if chosen at random: \"password123\" has very little."
  ],
  [
   "$H(X, Y) = H(X) + H(Y)$ always",
   "Only for independent X, Y."
  ],
  [
   "The pad can be reused if kept secret",
   "Two uses leak M₁ ⊕ M₂."
  ],
  [
   "Perfect secrecy needs a fair key bit only",
   "It needs a uniform key as long as the message, used once."
  ],
  [
   "Beyond the unicity distance a cipher is broken",
   "The key is determined in principle; finding it may still be infeasible."
  ]
 ],
 "more": [
  {
   "t": "Min-entropy",
   "p": "$H_{∞}(X) = −log_2 max p(x)$ measures the best single guess. Keys are judged by it, since an attacker tries the likeliest key first.",
   "e": "For ½, ¼, ¼: H = 1.5 but H∞ = 1."
  },
  {
   "t": "Source coding",
   "p": "No code averages fewer than H(X) bits per symbol, and Huffman codes come within 1 bit.",
   "e": "Fig. 11.1 meets H exactly."
  },
  {
   "t": "Semantic security",
   "p": "Modern definitions ask only that no efficient algorithm gains a noticeable advantage: the computational version of I(M; C) = 0.",
   "e": "Advantage ≤ a negligible ε (Chapter 10)."
  }
 ],
 "mcq": [
  [
   "Entropy of a fair coin",
   [
    "½ bit",
    "1 bit",
    "0 bits",
    "2 bits"
   ],
   1,
   "log₂ 2."
  ],
  [
   "Entropy of ½, ¼, ⅛, ⅛",
   [
    "1.75",
    "2",
    "1.5",
    "4"
   ],
   0,
   "Fig. 11.1."
  ],
  [
   "$H_2(0.11) ≈$",
   [
    "0.11",
    "0.89",
    "1",
    "0.5"
   ],
   3,
   "Half a bit."
  ],
  [
   "Largest entropy for 10 values",
   [
    "1",
    "5",
    "log₂ 10",
    "10"
   ],
   2,
   "Uniform."
  ],
  [
   "Y = X ⊕ N with N ∼ Bern(0.1), X fair: H(X, Y) =",
   [
    "0.469",
    "1.469",
    "2",
    "1"
   ],
   1,
   "1 + H₂(0.1)."
  ],
  [
   "I(X; Y) = 0 means",
   [
    "independent",
    "equal",
    "disjoint",
    "Y constant"
   ],
   0,
   "No shared information."
  ],
  [
   "Perfect secrecy needs",
   [
    "H(K) = 0",
    "H(C) = 0",
    "a prime key",
    "H(K) ≥ H(M)"
   ],
   3,
   "Shannon."
  ],
  [
   "Unicity distance of a shift cipher on English",
   [
    "4.7 letters",
    "28 letters",
    "1.5 letters",
    "26 letters"
   ],
   2,
   "4.7/3.2."
  ]
 ],
 "think": [
  {
   "q": "Why is entropy measured with log₂?",
   "a": "So that n fair bits carry n bits: log₂ 2ⁿ = n, and independent parts add."
  },
  {
   "q": "Why does a fair key give perfect secrecy?",
   "a": "For each m, the map k ↦ m ⊕ k hits every c once, so P(C = c | M = m) is the same for all m."
  },
  {
   "q": "Why does reusing a pad break it?",
   "a": "C₁ ⊕ C₂ = M₁ ⊕ M₂ has no key, and the redundancy of language lets both messages be guessed."
  },
  {
   "q": "Why do practical ciphers use short keys anyway?",
   "a": "They aim at computational secrecy: the key is determined in principle, but no feasible search finds it."
  }
 ],
 "hard": [
  {
   "q": "Prove $H(X) ≤ log_2 n$.",
   "s": [
    "H = E[log₂(1/p(X))] ≤ log₂ E[1/p(X)] by Jensen.",
    "E[1/p(X)] = Σ p(x)/p(x) = n."
   ]
  },
  {
   "q": "Find H for the sum of two dice.",
   "s": [
    "Probabilities k/36 for k = 1, …, 6, …, 1.",
    "H = Σ (k/36) log₂(36/k) ≈ 3.27 bits."
   ]
  },
  {
   "q": "Show that the one-time pad on n bits gives I(M; C) = 0.",
   "s": [
    "P(C = c | M = m) = P(K = m ⊕ c) = 2⁻ⁿ for every m.",
    "So C is uniform and independent of M."
   ]
  },
  {
   "q": "A 4-letter word is sent with a reused pad; $M₁ ⊕ M₂$ is known. How much uncertainty is left?",
   "s": [
    "H(M₁, M₂ | M₁ ⊕ M₂) = H(M₁ | M₁ ⊕ M₂) ≤ H(M₁).",
    "About 4 · 1.5 = 6 bits for English: a few dozen guesses."
   ]
  }
 ],
 "code": [
  {
   "q": "Entropy of a distribution.",
   "code": "from math import log2\n\ndef H(P):\n    return -sum(p * log2(p) for p in P if p)\n\nprint(H([1/2, 1/4, 1/8, 1/8]))\nprint(round(H([1/6] * 6), 3))\nprint(round(H([0.1, 0.9]), 3))",
   "note": "1.75, 2.585 and 0.469.",
   "out": "1.75\n2.585\n0.469"
  },
  {
   "q": "Mutual information of a noisy bit.",
   "code": "from math import log2\n\ndef H2(p):\n    if p in (0, 1):\n        return 0\n    return -p * log2(p) - (1-p) * log2(1-p)\n\nfor p in (0, 0.1, 0.2, 0.5):\n    print(p, round(1 - H2(p), 3))",
   "note": "From 1 bit down to nothing.",
   "out": "0 1\n0.1 0.531\n0.2 0.278\n0.5 0.0"
  },
  {
   "q": "The danger of reusing a pad.",
   "code": "import secrets\n\nm1, m2 = b'ATTACK', b'RETURN'\nk = secrets.token_bytes(6)\nc1 = bytes(a ^ b for a, b in zip(m1, k))\nc2 = bytes(a ^ b for a, b in zip(m2, k))\nx = bytes(a ^ b for a, b in zip(c1, c2))\nprint(x == bytes(a ^ b for a, b in zip(m1, m2)))\nprint(bytes(a ^ b for a, b in zip(x, m1)))",
   "note": "Guessing one message reveals the other.",
   "out": "True\nb'RETURN'"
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
