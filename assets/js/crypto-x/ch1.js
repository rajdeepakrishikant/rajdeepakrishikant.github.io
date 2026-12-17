/* Chapter 1: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 1,
 "ready": {
  "know": [
   "Division of whole numbers with quotient and remainder",
   "Prime numbers and factorising a number into primes",
   "Working with negative integers"
  ],
  "q": [
   [
    "The remainder when 47 is divided by 6 is",
    [
     "5",
     "7",
     "1",
     "6"
    ],
    0,
    "47 = 7 · 6 + 5."
   ],
   [
    "$84 = 2^{2} · 3 · 7$. The prime factors of 84 are",
    [
     "2, 3, 7",
     "4, 3, 7",
     "2, 4, 21",
     "2, 42"
    ],
    0,
    "4 and 21 are not prime."
   ],
   [
    "$−3 − 8$ equals",
    [
     "5",
     "−5",
     "11",
     "−11"
    ],
    3,
    "Both steps go down."
   ]
  ]
 },
 "origin": {
  "h": [
   "Euclid’s algorithm: Elements, Book VII, about 300 BC. Aryabhata (499 AD): the kuttaka, solving $ax + by = c$ in integers.",
   "Bachet (1624) and Bézout (1779): Bézout’s identity. Gauss (1801): the sign ≡. Julius Caesar: shifting letters by 3."
  ],
  "use": [
   "RSA and Diffie–Hellman: keys found by the extended Euclidean algorithm.",
   "Check digits: ISBN, IBAN (mod 97).",
   "Hash tables: slot $key mod m$.",
   "Clocks and calendars: mod 12, 24, 7."
  ]
 },
 "watch": [
  [
   "$−17 mod 5 = −2$",
   "Remainders lie between 0 and $m − 1$:$−17 = (−4) · 5 + 3$, so the answer is 3."
  ],
  [
   "$2 · 3 ≡ 2 · 8 (mod 10)$, so $3 ≡ 8$",
   "Cancel only a unit: 2 has no inverse mod 10."
  ],
  [
   "Every non-zero element of $Z_{m}$ has an inverse",
   "Only those with $gcd(a, m) = 1$; this holds for all $a ≠ 0$ only when m is prime."
  ],
  [
   "In the table, use a new quotient for the t column",
   "The $t$ column uses exactly the same $q_{i}$ as the $r$ column."
  ],
  [
   "$t = −7$, so $a^{−1} = −7$ is the final answer",
   "Fine as a congruence, but give the remainder: $−7 + 26 = 19$."
  ],
  [
   "$ax ≡ b$ always has one solution",
   "It has none or exactly $gcd(a, m)$ of them."
  ]
 ],
 "more": [
  {
   "t": "Lamé’s theorem",
   "p": "If Euclid’s algorithm on $a > b$ needs $n$ divisions, then $b ≥ F_{n+1}$, the $(n + 1)$-th Fibonacci number: at most about 5 divisions per decimal digit of $b$.",
   "e": "$(89, 55)$ needs 9 divisions, every quotient 1."
  },
  {
   "t": "Why a prime modulus gives a field",
   "p": "In $Z_{p}$ every non-zero element is a unit: we can add, subtract, multiply and divide. Chapter 4 builds the field with $2^{8}$ elements used by AES.",
   "r": [
    "$Z_{m}$ is a field exactly when $m$ is prime.",
    "If $m = ab$ with $1 < a, b < m$, then $a · b ≡ 0$: a zero divisor, so $a$ has no inverse. If $m$ is prime, $gcd(a, m) = 1$ for every $0 < a < m$."
   ]
  },
  {
   "t": "The affine cipher",
   "p": "$c = ap + b mod 26$, decrypted by $p = a^{−1}(c − b)$: $a$ must be a unit, giving $12 · 26 = 312$ keys.",
   "e": "Key $(a, b) = (5, 8)$: H = 7 → $5 · 7 + 8 = 43 ≡ 17$ = R. Decrypt with $5^{−1} = 21$: $21(17 − 8) = 189 ≡ 7$ = H."
  }
 ],
 "mcq": [
  [
   "$100 mod 7 =$",
   [
    "2",
    "14",
    "5",
    "3"
   ],
   0,
   "$100 = 14 · 7 + 2$."
  ],
  [
   "$−1 mod 26 =$",
   [
    "1",
    "−1",
    "25",
    "26"
   ],
   2,
   "$−1 = (−1) · 26 + 25$."
  ],
  [
   "Which number has no inverse mod 26?",
   [
    "15",
    "13",
    "9",
    "25"
   ],
   1,
   "$gcd(13, 26) = 13$."
  ],
  [
   "$gcd(1071, 462) =$",
   [
    "7",
    "21",
    "42",
    "3"
   ],
   1,
   "1071, 462, 147, 21, 0."
  ],
  [
   "$11^{−1} mod 26 =$",
   [
    "19",
    "7",
    "15",
    "5"
   ],
   0,
   "$11 · 19 = 209 = 8 · 26 + 1$."
  ],
  [
   "How many solutions has $6x ≡ 4 (mod 10)$ in $Z_{10}$?",
   [
    "0",
    "1",
    "2",
    "6"
   ],
   2,
   "$gcd(6, 10) = 2$ divides 4."
  ],
  [
   "$Z_{m}$ is a field exactly when m is",
   [
    "even",
    "odd",
    "prime",
    "a power of 2"
   ],
   2,
   "Only then is every $a ≠ 0$ a unit."
  ],
  [
   "A shift cipher sends A to N. Its key is",
   [
    "12",
    "13",
    "14",
    "26"
   ],
   1,
   "A = 0, N = 13."
  ]
 ],
 "think": [
  {
   "q": "Why does the extended Euclidean algorithm always stop?",
   "a": "The remainders $r_{i}$ are non-negative and strictly decrease, so they reach 0 after finitely many steps."
  },
  {
   "q": "Explain why $gcd(n, n + 1) = 1$ for every n.",
   "a": "Any common divisor divides $(n + 1) − n = 1$."
  },
  {
   "q": "A shift cipher has only 26 keys. Why is it insecure?",
   "a": "An attacker tries all 26 keys and reads which output is sensible: a brute-force search."
  },
  {
   "q": "If $a$ is a unit mod $m$, why is $a^{−1}$ also a unit, and what is its inverse?",
   "a": "$a · a^{−1} ≡ 1$ reads both ways: the inverse of $a^{−1}$ is $a$."
  }
 ],
 "hard": [
  {
   "q": "Show that a number is divisible by 9 exactly when the sum of its digits is.",
   "s": [
    "$10 ≡ 1 (mod 9)$, so $10^{k} ≡ 1$ for every k.",
    "Then $d_{k}10^{k} + … + d_{1}10 + d_{0} ≡ d_{k} + … + d_{1} + d_{0} (mod 9)$."
   ]
  },
  {
   "q": "Find all keys $(a, b)$ of the affine cipher $c = ap + b mod 26$ that send E (4) to R (17) and T (19) to I (8).",
   "s": [
    "$4a + b ≡ 17$ and $19a + b ≡ 8$; subtract: $15a ≡ −9 ≡ 17 (mod 26)$.",
    "$15^{−1} ≡ 7$, so $a ≡ 7 · 17 = 119 ≡ 15$, then $b ≡ 17 − 60 = −43 ≡ 9$: the key is $(15, 9)$, and 15 is a unit."
   ]
  },
  {
   "q": "Find the smallest positive x with $x ≡ 2 (mod 5)$ and $x ≡ 3 (mod 7)$.",
   "s": [
    "$x = 2 + 5k$ and $2 + 5k ≡ 3 (mod 7)$, so $5k ≡ 1$, $k ≡ 3$ ($5 · 3 = 15 ≡ 1$).",
    "$x = 2 + 15 = 17$. Check: $17 = 3 · 5 + 2 = 2 · 7 + 3$. Chapter 2 turns this into the Chinese Remainder Theorem."
   ]
  },
  {
   "q": "Prove that if $p$ is prime and $p | ab$, then $p | a$ or $p | b$.",
   "s": [
    "Suppose $p ∤ a$. Then $gcd(a, p) = 1$, and Bézout gives $sa + tp = 1$.",
    "Multiply by b: $sab + tpb = b$. Both terms on the left are multiples of p, so $p | b$."
   ]
  }
 ],
 "code": [
  {
   "q": "The extended Euclidean algorithm as a table.",
   "code": "def inverse(a, m):\n    r0, r1, t0, t1 = m, a, 0, 1\n    while r1 > 1:\n        q = r0 // r1\n        r0, r1 = r1, r0 - q * r1\n        t0, t1 = t1, t0 - q * t1\n        print(q, r1, t1)\n    return t1 % m if r1 == 1 else None\n\nprint(inverse(11, 26))\nprint(inverse(12, 26))",
   "note": "Each line printed is a row (q, r, t). 11 has inverse 19; 12 has none.",
   "out": "2 4 -2\n2 3 5\n1 1 -7\n19\n2 2 -2\n6 0 13\nNone"
  },
  {
   "q": "Units of $Z_{26}$ and their inverses, with Python’s pow.",
   "code": "from math import gcd\nU = [a for a in range(26) if gcd(a, 26) == 1]\nfor a in U:\n    print(a, pow(a, -1, 26))",
   "note": "pow(a, −1, m) computes the inverse (Python 3.8 and later). There are 12 units.",
   "out": "1 1\n3 9\n5 21\n7 15\n9 3\n11 19\n15 7\n17 23\n19 11\n21 5\n23 17\n25 25"
  },
  {
   "q": "The shift cipher, and breaking it by trying every key.",
   "code": "A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'\ndef shift(s, k):\n    return ''.join(A[(A.index(c) + k) % 26]\n                   for c in s)\nc = shift('ATTACKATDAWN', 10)\nprint(c)\nfor k in (8, 9, 10, 11):\n    print(k, shift(c, -k))",
   "note": "Only the key 10 gives readable text.",
   "out": "KDDKMUKDNKGX\n8 CVVCEMCVFCYP\n9 BUUBDLBUEBXO\n10 ATTACKATDAWN\n11 ZSSZBJZSCZVM"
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
