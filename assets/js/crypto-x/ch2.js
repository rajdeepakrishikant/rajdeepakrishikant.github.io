/* Chapter 2: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 2,
 "mix": true,
 "ready": {
  "know": [
   "Multiplying 2 × 2 matrices; the determinant",
   "Inverses mod m (Chapter 1)",
   "Writing a number in binary"
  ],
  "q": [
   [
    "The determinant of the matrix with rows (1, 2) and (3, 4) is",
    [
     "2",
     "10",
     "−10",
     "−2"
    ],
    3,
    "1 · 4 − 2 · 3."
   ],
   [
    "13 in binary is",
    [
     "1110",
     "111",
     "1101",
     "1011"
    ],
    2,
    "8 + 4 + 1."
   ],
   [
    "$7^{−1} mod 26$ is",
    [
     "11",
     "15",
     "7",
     "19"
    ],
    1,
    "7 · 15 = 105 = 4 · 26 + 1."
   ]
  ]
 },
 "origin": {
  "h": [
   "Fermat: the little theorem, in a letter of 1640. Euler: a proof, and in 1763 the φ function and his theorem.",
   "Sunzi Suanjing (about the 4th century): a number leaving 2, 3, 2 on division by 3, 5, 7 is 23. Qin Jiushao: the general method, 1247. Lester Hill: the matrix cipher, 1929."
  ],
  "use": [
   "RSA: keys from $φ(pq)$; decryption by square-and-multiply and the CRT.",
   "Primality tests: $a^{n−1} ≢ 1$ proves n composite.",
   "AES mixes bytes with a matrix (Chapter 4)."
  ]
 },
 "watch": [
  [
   "Divide the adjugate by $det K$",
   "Multiply by $(det K)^{−1}$ mod m instead."
  ],
  [
   "$det K ≠ 0$, so K is invertible mod 26",
   "It must be coprime to 26: $det K = 16$ fails."
  ],
  [
   "$a^{k} ≡ a^{k mod n}$",
   "Exponents count mod $φ(n)$, not mod n."
  ],
  [
   "$a^{n−1} ≡ 1 (mod n)$ for every n",
   "Only for a prime: $2^{14} ≡ 4 (mod 15)$."
  ],
  [
   "Multiply first, then square",
   "Square first, then multiply when the bit is 1."
  ],
  [
   "The CRT works for any moduli",
   "They must be coprime: $x ≡ 0 (mod 2)$, $x ≡ 1 (mod 4)$ has no solution."
  ]
 ],
 "more": [
  {
   "t": "The proof of Euler’s theorem",
   "p": "Let $u_{1}, …, u_{k}$ be the $k = φ(n)$ units mod n. Multiplying them all by a unit a only reorders them.",
   "r": [
    "$a^{φ(n)} ≡ 1 (mod n)$ when $gcd(a, n) = 1$.",
    "The products agree: $∏ a u_{i} ≡ ∏ u_{i}$, that is $a^{k} ∏ u_{i} ≡ ∏ u_{i}$. Cancel the unit $∏ u_{i}$."
   ]
  },
  {
   "t": "Carmichael numbers",
   "p": "$561 = 3 · 11 · 17$ satisfies $a^{560} ≡ 1 (mod 561)$ for every a coprime to it, so Fermat’s test is fooled. The Miller–Rabin test is not.",
   "e": "$2^{560} mod 561 = 1$, yet $561 = 3 · 187$."
  },
  {
   "t": "RSA decryption by the CRT",
   "p": "For $c^{d} mod pq$: compute mod p with exponent $d mod (p − 1)$, mod q with $d mod (q − 1)$, and join. Numbers of half the size: about four times faster.",
   "e": "$2^{100} mod 35$: mod 5 it is 1; mod 7, $100 ≡ 4 (mod 6)$ gives $2^{4} ≡ 2$. Joined: 16."
  }
 ],
 "mcq": [
  [
   "The determinant of the matrix with rows (3, 3) and (2, 5), mod 26, is",
   [
    "9",
    "21",
    "15",
    "6"
   ],
   0,
   "15 − 6 = 9."
  ],
  [
   "$9^{−1} mod 26 =$",
   [
    "9",
    "17",
    "23",
    "3"
   ],
   3,
   "9 · 3 = 27 ≡ 1."
  ],
  [
   "$φ(35) =$",
   [
    "12",
    "30",
    "24",
    "34"
   ],
   2,
   "4 · 6."
  ],
  [
   "$3^{100} mod 7 =$",
   [
    "2",
    "4",
    "3",
    "1"
   ],
   1,
   "$100 ≡ 4 (mod 6)$, $3^{4} = 81 ≡ 4$."
  ],
  [
   "By Fermat, $5^{−1} mod 13$ equals",
   [
    "5¹¹",
    "5¹²",
    "5¹³",
    "5"
   ],
   0,
   "$a^{p−2}$."
  ],
  [
   "How many multiplications by a does $a^{45}$ need, $45 = 101101_{2}$?",
   [
    "6",
    "3",
    "45",
    "4"
   ],
   3,
   "One per 1-bit."
  ],
  [
   "$x ≡ 2 (mod 3)$, $x ≡ 3 (mod 5)$ gives x =",
   [
    "23",
    "3",
    "8",
    "13"
   ],
   2,
   "8 = 6 + 2 = 5 + 3."
  ],
  [
   "A system mod 6 and mod 4 may have no solution because",
   [
    "6 > 4",
    "gcd(6, 4) = 2",
    "6 is not prime",
    "4 is even"
   ],
   1,
   "The moduli must be coprime."
  ]
 ],
 "think": [
  {
   "q": "Why must a Hill key be invertible mod 26?",
   "a": "Otherwise two different pairs give the same ciphertext, and decryption cannot choose between them."
  },
  {
   "q": "Why is $φ(p) = p − 1$ for a prime p?",
   "a": "Every number from 1 to p − 1 is coprime to p."
  },
  {
   "q": "If $a^{n−1} ≡ 1 (mod n)$, must n be prime?",
   "a": "No: 561 passes for every a coprime to it. The test can only prove that n is composite."
  },
  {
   "q": "Why does square-and-multiply read the bits from the left?",
   "a": "Squaring doubles the exponent so far, multiplying adds 1. For $45 = 101101_{2}$ the exponents are 1, 2, 5, 11, 22, 45."
  }
 ],
 "hard": [
  {
   "q": "For which k in 0, …, 25 is the matrix with rows (k, 3) and (2, 5) invertible mod 26?",
   "s": [
    "$det = 5k − 6$ must be odd and not a multiple of 13.",
    "Odd: k odd. Not 13: $5k ≡ 6 (mod 13)$ gives $k ≡ 6 · 8 ≡ 9$. So every odd k except 9: 12 values."
   ]
  },
  {
   "q": "Show that $n^{5} − n$ is divisible by 30 for every integer n.",
   "s": [
    "$30 = 2 · 3 · 5$. Mod 5, Fermat: $n^{5} ≡ n$. Mod 3: $n^{3} ≡ n$, so $n^{5} ≡ n^{3} ≡ n$. Mod 2: $n^{2} ≡ n$.",
    "So $n^{5} − n$ is a multiple of 2, 3 and 5, hence of 30 (CRT)."
   ]
  },
  {
   "q": "Find the smallest positive x with $x ≡ 1$ mod 2, 3, 4, 5, 6 and $x ≡ 0 (mod 7)$.",
   "s": [
    "$x − 1$ is a multiple of lcm(2, …, 6) = 60: x = 61, 121, 181, 241, 301, …",
    "Mod 7: 5, 2, 6, 3, 0. So x = 301."
   ]
  },
  {
   "q": "Show $a^{−1} ≡ a^{φ(n)−1} (mod n)$ for $gcd(a, n) = 1$, and find $7^{−1} mod 30$ this way.",
   "s": [
    "$a · a^{φ(n)−1} = a^{φ(n)} ≡ 1$ (Euler).",
    "$φ(30) = 8$: $7^{2} ≡ 19$, $7^{4} ≡ 361 ≡ 1$, so $7^{7} ≡ 7^{3} ≡ 133 ≡ 13$. Check: $7 · 13 = 91 ≡ 1$."
   ]
  }
 ],
 "code": [
  {
   "q": "Square-and-multiply.",
   "code": "def power(a, e, n):\n    r = 1\n    for bit in bin(e)[2:]:\n        r = r * r % n\n        if bit == '1':\n            r = r * a % n\n    return r\n\nprint(power(3, 45, 23), pow(3, 45, 23))\nprint(power(5, 117, 19))\nprint(power(3, 2026, 100))",
   "note": "Python’s own pow(a, e, n) gives the same.",
   "out": "3 3\n1\n29"
  },
  {
   "q": "The CRT formula.",
   "code": "def crt(rs, ms):\n    M = 1\n    for m in ms:\n        M *= m\n    x = 0\n    for a, m in zip(rs, ms):\n        Mi = M // m\n        x += a * Mi * pow(Mi, -1, m)\n    return x % M\n\nprint(crt([2, 3, 2], [3, 5, 7]))\nprint(crt([1, 2, 3], [3, 5, 7]))\nprint(crt([2, 3], [5, 7]))",
   "note": "23, 52 and 17, as by hand.",
   "out": "23\n52\n17"
  },
  {
   "q": "The Hill cipher.",
   "code": "A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'\ndef hill(s, K):\n    n = [A.index(c) for c in s]\n    out = ''\n    for i in range(0, len(n), 2):\n        p, q = n[i], n[i + 1]\n        out += A[(p * K[0] + q * K[2]) % 26]\n        out += A[(p * K[1] + q * K[3]) % 26]\n    return out\n\nprint(hill('JULY', [11, 8, 3, 7]))\nprint(hill('DELW', [7, 18, 23, 11]))",
   "note": "The inverse key undoes the cipher.",
   "out": "DELW\nJULY"
  }
 ],
 "cuts": {
  "flow": [
   0,
   6,
   13,
   19,
   24
  ]
 }
};
