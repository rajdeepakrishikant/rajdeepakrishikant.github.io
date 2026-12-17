/* Chapter 6: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 6,
 "mix": true,
 "ready": {
  "know": [
   "Fermat’s theorem and square-and-multiply (Chapter 2)",
   "The CRT (Chapter 2)",
   "RSA, discrete logarithms and orders (Chapter 3)"
  ],
  "q": [
   [
    "$2^{10} mod 11 =$",
    [
     "0",
     "1",
     "10",
     "2"
    ],
    1,
    "Fermat."
   ],
   [
    "$gcd(208, 299) =$",
    [
     "13",
     "1",
     "23",
     "16"
    ],
    0,
    "208 = 16 · 13."
   ],
   [
    "$x ≡ 3 (mod 7)$, $x ≡ 10 (mod 13)$: $x =$",
    [
     "23",
     "36",
     "10",
     "3"
    ],
    2,
    "10 = 7 + 3."
   ]
  ]
 },
 "origin": {
  "h": [
   "Robert Carmichael found 561 in 1910. Gary Miller (1976) and Michael Rabin (1980) gave the test now used for every RSA key.",
   "John Pollard published the p − 1 method in 1974 and ρ in 1975; Daniel Shanks baby-step giant-step in 1971; Pohlig and Hellman their reduction in 1978."
  ],
  "use": [
   "Every RSA key generator runs Miller–Rabin on random odd numbers until one passes many rounds.",
   "Pollard ρ is the best general attack on elliptic-curve keys: about √n steps.",
   "Smart cards decrypt RSA with the CRT."
  ]
 },
 "watch": [
  [
   "Passing the Fermat test proves n prime",
   "Carmichael numbers pass for every coprime base."
  ],
  [
   "One Miller–Rabin round settles it",
   "A pass only means \"probably prime\"; repeat with new bases."
  ],
  [
   "Pollard p − 1 factors any n",
   "It needs a factor p with p − 1 smooth."
  ],
  [
   "ρ needs about p steps",
   "About √p: a birthday collision."
  ],
  [
   "In RSA-CRT use d mod p",
   "Use d mod (p − 1): exponents count mod p − 1."
  ],
  [
   "BSGS needs no memory",
   "It stores about √p baby steps."
  ]
 ],
 "more": [
  {
   "t": "How many primes?",
   "p": "Near N about one number in ln N is prime: among 1024-bit odd numbers, about one in 355.",
   "e": "A key generator tests a few hundred candidates."
  },
  {
   "t": "Faster factoring",
   "p": "The quadratic and number field sieves find many x with $x^{2} ≡ y^{2} (mod n)$; then $gcd(x − y, n)$ splits n.",
   "e": "RSA-250 (829 bits) was factored this way in 2020."
  },
  {
   "t": "Deterministic tests",
   "p": "For n below $3.3 × 10^{24}$, the first 13 primes as bases always decide correctly. AKS (2002) is a proof of primality in polynomial time.",
   "e": "In practice random bases are used."
  }
 ],
 "mcq": [
  [
   "The smallest Carmichael number is",
   [
    "341",
    "91",
    "1105",
    "561"
   ],
   3,
   "3 · 11 · 17."
  ],
  [
   "$2^{90} mod 91 =$",
   [
    "90",
    "2",
    "64",
    "1"
   ],
   2,
   "So 91 is composite."
  ],
  [
   "For n = 561, n − 1 =",
   [
    "2 · 280",
    "2⁴ · 35",
    "2³ · 70",
    "2⁵ · 17"
   ],
   1,
   "560 = 16 · 35."
  ],
  [
   "20 rounds of Miller–Rabin err with chance at most",
   [
    "4⁻²⁰",
    "2⁻²⁰",
    "1/20",
    "20⁻⁴"
   ],
   0,
   "(1/4)ᵗ."
  ],
  [
   "Pollard p − 1 finds p fast when",
   [
    "n is even",
    "p − 1 is smooth",
    "p + 1 is prime",
    "p is small"
   ],
   1,
   "p − 1 | k."
  ],
  [
   "ρ uses the map",
   [
    "x ↦ x² + 1",
    "x ↦ 2x",
    "x ↦ x + 1",
    "x ↦ xᵉ"
   ],
   0,
   "A pseudo-random map."
  ],
  [
   "BSGS for p ≈ 10¹² takes about",
   [
    "10³ steps",
    "12 steps",
    "10⁶ steps",
    "10¹² steps"
   ],
   2,
   "√p."
  ],
  [
   "Pohlig–Hellman is stopped by",
   [
    "a large p",
    "an odd g",
    "p ≡ 3 (mod 4)",
    "a large prime factor of p − 1"
   ],
   3,
   "Only the largest piece counts."
  ]
 ],
 "think": [
  {
   "q": "Why does a square root of 1 other than ±1 prove n composite?",
   "a": "Modulo a prime, x² ≡ 1 means p | (x − 1)(x + 1), so x ≡ ±1. Another root needs n to have two different factors."
  },
  {
   "q": "Why does ρ find p without knowing p?",
   "a": "If $x ≡ y (mod p)$ then p divides x − y, and the gcd with n shows it."
  },
  {
   "q": "Why is RSA-CRT about four times faster?",
   "a": "Multiplying half-size numbers costs a quarter, with half the exponent bits; two such powers instead of one."
  },
  {
   "q": "Why does Pohlig–Hellman not threaten p = 2q + 1?",
   "a": "It leaves a discrete log in the group of prime order q, which is as hard as before."
  }
 ],
 "hard": [
  {
   "q": "Show that 1105 = 5 · 13 · 17 is a Carmichael number.",
   "s": [
    "1104 = 2⁴ · 3 · 23 is divisible by 4, 12 and 16.",
    "So $a^{1104} ≡ 1$ mod 5, 13 and 17 for coprime a, and mod 1105 by the CRT."
   ]
  },
  {
   "q": "Find a square root of 1 mod 91 other than ±1, and use it to factor 91.",
   "s": [
    "x ≡ 1 (mod 7), x ≡ −1 (mod 13): x = 64. Indeed 64² = 4096 = 45 · 91 + 1.",
    "gcd(64 − 1, 91) = 7: 91 = 7 · 13."
   ]
  },
  {
   "q": "Factor 8051 by Pollard ρ.",
   "s": [
    "x: 5, 26, 677; y: 26, 7474, 871.",
    "gcd(677 − 871, 8051) = gcd(194, 8051) = 97: 8051 = 83 · 97."
   ]
  },
  {
   "q": "Solve $2^{x} ≡ 13 (mod 37)$ by Pohlig–Hellman.",
   "s": [
    "$13^{9} ≡ 6 = 2^{9 · 3}$: x ≡ 3 (mod 4); $13^{4} ≡ 34 = (2^{4})^{2}$: x ≡ 2 (mod 9).",
    "CRT: x = 11. Check: $2^{11} = 2048 = 55 · 37 + 13$."
   ]
  }
 ],
 "code": [
  {
   "q": "Miller–Rabin.",
   "code": "import random\n\ndef mr(n, rounds=20):\n    q, k = n - 1, 0\n    while q % 2 == 0:\n        q, k = q // 2, k + 1\n    for _ in range(rounds):\n        a = random.randrange(2, n - 1)\n        x = pow(a, q, n)\n        if x in (1, n - 1):\n            continue\n        for _ in range(k - 1):\n            x = x * x % n\n            if x == n - 1:\n                break\n        else:\n            return False\n    return True\n\nprint([n for n in (97, 341, 561, 1105, 7919)\n       if mr(n)])",
   "note": "Only the primes survive.",
   "out": "[97, 7919]"
  },
  {
   "q": "Pollard p − 1 and ρ.",
   "code": "from math import gcd, lcm\n\ndef pm1(n, B):\n    k = lcm(*range(1, B + 1))\n    return gcd(pow(2, k, n) - 1, n)\n\ndef rho(n):\n    x = y = 2\n    while True:\n        x = (x * x + 1) % n\n        y = (y * y + 1) % n\n        y = (y * y + 1) % n\n        d = gcd(x - y, n)\n        if d > 1:\n            return d\n\nprint(pm1(299, 4), pm1(2021, 7))\nprint(rho(8051), rho(10403))",
   "note": "Python’s gcd accepts negative numbers.",
   "out": "13 43\n97 101"
  },
  {
   "q": "Baby-step giant-step.",
   "code": "from math import isqrt\n\ndef bsgs(g, h, p):\n    m = isqrt(p - 1) + 1\n    baby = {pow(g, j, p): j for j in range(m)}\n    step = pow(g, -m, p)\n    for i in range(m):\n        if h in baby:\n            return i * m + baby[h]\n        h = h * step % p\n\nprint(bsgs(2, 20, 29), bsgs(2, 13, 29))\nprint(bsgs(5, 8, 23), bsgs(2, 20, 37))",
   "note": "The table makes each lookup instant.",
   "out": "24 18\n6 25"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   13,
   19,
   24
  ]
 }
};
