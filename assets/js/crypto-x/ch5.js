/* Chapter 5: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 5,
 "mix": true,
 "ready": {
  "know": [
   "Inverses mod p (Chapter 1)",
   "Square-and-multiply (Chapter 2)",
   "Diffie–Hellman and the order of an element (Chapter 3)"
  ],
  "q": [
   [
    "$2^{−1} mod 17 =$",
    [
     "2",
     "15",
     "9",
     "8"
    ],
    2,
    "2 · 9 = 18 ≡ 1."
   ],
   [
    "The squares mod 5 are",
    [
     "0, 2, 3",
     "0, 1, 4",
     "0, 1, 2",
     "1, 4"
    ],
    1,
    "0, 1, 4, 9, 16."
   ],
   [
    "$−10 mod 23 =$",
    [
     "13",
     "10",
     "−13",
     "33"
    ],
    0,
    "23 − 10."
   ]
  ]
 },
 "origin": {
  "h": [
   "Neal Koblitz and Victor Miller independently proposed elliptic curves for cryptography in 1985.",
   "The addition rule goes back to Newton and Euler; the group structure was made exact by Poincaré around 1901."
  ],
  "use": [
   "Most secure web connections agree on keys with the curve X25519.",
   "Bitcoin and Ethereum sign transactions with ECDSA on the curve secp256k1.",
   "Phones, passports and messaging apps use elliptic-curve keys: short keys, fast operations."
  ]
 },
 "watch": [
  [
   "$−(x, y) = (−x, y)$",
   "Reflect in the x-axis: $(x, p − y)$."
  ],
  [
   "Divide by D as an ordinary fraction",
   "Multiply by $D^{−1} mod p$."
  ],
  [
   "$y_{3} = λ(x_{3} − x_{1}) − y_{1}$",
   "It is $λ(x_{1} − x_{3}) − y_{1}$: old minus new."
  ],
  [
   "Count the points but forget 𝒪",
   "#E includes the point at infinity."
  ],
  [
   "Use the chord slope when P = Q",
   "Use the tangent: $(3x_{1}^{2} + a)/(2y_{1})$."
  ],
  [
   "Every x gives two points",
   "Only when z is a non-zero square; z = 0 gives one."
  ]
 ],
 "more": [
  {
   "t": "Hasse’s bound",
   "p": "The number of points satisfies $|#E − (p + 1)| ≤ 2\\sqrt{p}$: about p of them, never far off.",
   "e": "p = 17: #E is between 10 and 26; our curve has 19."
  },
  {
   "t": "ECDSA",
   "p": "The elliptic-curve form of the ElGamal signature of Chapter 3: r comes from the point kP, s from $k^{−1}(M + xr) mod n$, with n the order of P.",
   "e": "A repeated k again reveals the private key."
  },
  {
   "t": "Why shorter keys suffice",
   "p": "For ordinary discrete logarithms there are clever attacks faster than search; for well-chosen curves the best known attacks take about $\\sqrt{n}$ steps.",
   "e": "256-bit curves match 3072-bit RSA."
  }
 ],
 "mcq": [
  [
   "A curve is usable when",
   [
    "4a³ + 27b² ≡ 0",
    "a ≠ b",
    "b ≢ 0",
    "4a³ + 27b² ≢ 0"
   ],
   3,
   "Non-singular."
  ],
  [
   "On $y^{2} = x^{3} + 2x + 2$ mod 17, $−(5, 1) =$",
   [
    "(5, −1)",
    "(12, 16)",
    "(5, 16)",
    "(12, 1)"
   ],
   2,
   "17 − 1."
  ],
  [
   "Is (1, 1) on that curve?",
   [
    "it is 𝒪",
    "no",
    "yes",
    "only over ℝ"
   ],
   1,
   "1 + 2 + 2 = 5 ≠ 1."
  ],
  [
   "$y^{2} = x^{3} + x + 1$ over F₅ has",
   [
    "9 points",
    "8 points",
    "5 points",
    "10 points"
   ],
   0,
   "8 and 𝒪."
  ],
  [
   "The doubling slope is",
   [
    "(y₂ − y₁)/(x₂ − x₁)",
    "2y₁/(3x₁² + a)",
    "3x₁² + a",
    "(3x₁² + a)/(2y₁)"
   ],
   3,
   "The tangent."
  ],
  [
   "$P + 𝒪 =$",
   [
    "−P",
    "2P",
    "P",
    "𝒪"
   ],
   2,
   "𝒪 is the identity."
  ],
  [
   "$k = 6 = 110_{2}$: 6P needs",
   [
    "1 doubling, 2 additions",
    "2 doublings, 1 addition",
    "5 additions",
    "3 doublings"
   ],
   1,
   "P, 2P, 3P, 6P."
  ],
  [
   "If #E = 9, a point cannot have order",
   [
    "6",
    "3",
    "9",
    "1"
   ],
   0,
   "6 does not divide 9."
  ]
 ],
 "think": [
  {
   "q": "Why must Δ be non-zero?",
   "a": "At a cusp or crossing there is no single tangent, so doubling is undefined and the group law fails."
  },
  {
   "q": "Why is the point at infinity needed?",
   "a": "The vertical line through P and −P meets the curve nowhere else: 𝒪 is that third point, and the identity."
  },
  {
   "q": "Why is double-and-add the same idea as square-and-multiply?",
   "a": "Both read k in binary; the curve’s operation is written as + instead of ×."
  },
  {
   "q": "Why does an eavesdropper not learn K in ECDH?",
   "a": "From P, n_A P and n_B P she would need n_A or n_B: an elliptic-curve discrete logarithm."
  }
 ],
 "hard": [
  {
   "q": "Show that a point with y = 0 has order 2.",
   "s": [
    "−(x, 0) = (x, 0), so P = −P.",
    "Then 2P = P + (−P) = 𝒪, and P ≠ 𝒪: the order is 2."
   ]
  },
  {
   "q": "On $y^{2} = x^{3} + x + 1$ over F₅, find the order of (2, 1).",
   "s": [
    "2(2, 1): λ = (12 + 1)/2 ≡ 3 · 3 ≡ 4; x = 16 − 4 ≡ 2, y = 4(2 − 2) − 1 ≡ 4: (2, 4) = −(2, 1).",
    "So 3(2, 1) = 𝒪: order 3."
   ]
  },
  {
   "q": "Derive $x_{3} = λ^{2} − x_{1} − x_{2}$.",
   "s": [
    "Put y = λx + c into $y^{2} = x^{3} + ax + b$: $x^{3} − λ^{2}x^{2} + … = 0$.",
    "The three roots $x_{1}, x_{2}, x_{3}$ add to $λ^{2}$ (sum of roots)."
   ]
  },
  {
   "q": "Use Hasse’s bound to limit #E for p = 23, and check it for $y^{2} = x^{3} + x + 1$.",
   "s": [
    "$2\\sqrt{23} ≈ 9.6$: 24 − 9 ≤ #E ≤ 24 + 9, that is, 15 to 33.",
    "The curve has 27 points and 𝒪: #E = 28."
   ]
  }
 ],
 "code": [
  {
   "q": "Point addition mod p.",
   "code": "def add(P, Q, a, p):\n    if P is None: return Q\n    if Q is None: return P\n    (x1, y1), (x2, y2) = P, Q\n    if x1 == x2 and (y1 + y2) % p == 0:\n        return None\n    if P == Q:\n        l = (3*x1*x1 + a) * pow(2*y1, -1, p)\n    else:\n        l = (y2 - y1) * pow(x2 - x1, -1, p)\n    x3 = (l*l - x1 - x2) % p\n    return x3, (l*(x1 - x3) - y1) % p\n\nP = (5, 1)\nprint(add(P, P, 2, 17), add((6, 3), P, 2, 17))\nprint(add((3, 10), (9, 7), 1, 23))",
   "note": "None stands for the point at infinity.",
   "out": "(6, 3) (10, 6)\n(17, 20)"
  },
  {
   "q": "Count the points.",
   "code": "def count(a, b, p):\n    sq = [y*y % p for y in range(p)]\n    n = sum(sq.count((x**3 + a*x + b) % p)\n            for x in range(p))\n    return n + 1\n\nprint(count(2, 2, 17), count(1, 1, 5))\nprint(count(1, 1, 23), count(1, 2, 5))",
   "note": "Each x contributes as many points as z has square roots.",
   "out": "19 9\n28 4"
  },
  {
   "q": "Double-and-add, and ECDH.",
   "code": "def add(P, Q, a=2, p=17):\n    if P is None: return Q\n    if Q is None: return P\n    (x1, y1), (x2, y2) = P, Q\n    if x1 == x2 and (y1 + y2) % p == 0:\n        return None\n    if P == Q:\n        l = (3*x1*x1 + a) * pow(2*y1, -1, p)\n    else:\n        l = (y2 - y1) * pow(x2 - x1, -1, p)\n    x3 = (l*l - x1 - x2) % p\n    return x3, (l*(x1 - x3) - y1) % p\n\ndef mul(k, P):\n    R = None\n    for bit in bin(k)[2:]:\n        R = add(R, R)\n        if bit == '1':\n            R = add(R, P)\n    return R\n\nP = (5, 1)\nA, B = mul(3, P), mul(5, P)\nprint(A, B, mul(3, B), mul(5, A))",
   "note": "Both keys are (3, 16).",
   "out": "(10, 6) (9, 16) (3, 16) (3, 16)"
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
