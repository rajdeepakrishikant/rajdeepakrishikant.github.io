/* Chapter 7: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 7,
 "mix": true,
 "ready": {
  "know": [
   "Euler’s and Fermat’s theorems (Chapter 2)",
   "Square-and-multiply and the CRT (Chapter 2)",
   "gcd and inverses (Chapter 1)"
  ],
  "q": [
   [
    "$4^{2} mod 7 =$",
    [
     "2",
     "4",
     "1",
     "16"
    ],
    0,
    "16 − 14."
   ],
   [
    "$x ≡ 1 (mod 7)$, $x ≡ 2 (mod 11)$: $x =$",
    [
     "13",
     "20",
     "64",
     "57"
    ],
    3,
    "57 = 8 · 7 + 1 = 5 · 11 + 2."
   ],
   [
    "$3^{5} mod 11 =$",
    [
     "10",
     "5",
     "1",
     "3"
    ],
    2,
    "243 = 22 · 11 + 1."
   ]
  ]
 },
 "origin": {
  "h": [
   "Euler stated his criterion in 1748. Gauss proved quadratic reciprocity in 1796, aged 19, and called it the golden theorem; he gave eight proofs.",
   "Jacobi extended the symbol in 1837. Michael Rabin proposed his cryptosystem in 1979, the first proved as hard as factoring."
  ],
  "use": [
   "The Goldwasser–Micali cryptosystem (1982) hides one bit in whether a number is a square mod n.",
   "The Solovay–Strassen primality test compares the Jacobi symbol with Euler’s criterion.",
   "Square roots mod p are needed to recover a point of an elliptic curve from its x."
  ]
 },
 "watch": [
  [
   "Every number mod p has a square root",
   "Only half of the units do."
  ],
  [
   "$(a/p) ≡ a^{p−1}$",
   "The exponent is (p − 1)/2."
  ],
  [
   "Always flip freely",
   "The sign changes when both are ≡ 3 (mod 4)."
  ],
  [
   "Jacobi +1 means a square",
   "Only −1 is decisive."
  ],
  [
   "$a^{(p+1)/4}$ works for every p",
   "Only for p ≡ 3 (mod 4), and only for squares."
  ],
  [
   "Rabin decryption gives one message",
   "It gives four roots; the right one must be marked."
  ]
 ],
 "more": [
  {
   "t": "Square roots when p ≡ 1 (mod 4)",
   "p": "Then (p + 1)/4 is not a whole number. The Tonelli–Shanks algorithm still finds roots fast, using a non-square as a helper.",
   "e": "For p = 13, 10 has the roots 6 and 7."
  },
  {
   "t": "The quadratic residuosity problem",
   "p": "Given n = pq and a with $(a/n) = +1$, deciding whether a is a square seems as hard as factoring n.",
   "e": "Goldwasser–Micali encrypts 0 as a square, 1 as a non-square with symbol +1."
  },
  {
   "t": "Solovay–Strassen",
   "p": "For prime n, $a^{(n−1)/2} ≡ (a/n)$ for every a. For composite n at least half of the a break it.",
   "e": "Like Miller–Rabin, but with error 2⁻ᵗ."
  }
 ],
 "mcq": [
  [
   "How many squares among the units mod 23?",
   [
    "5",
    "11",
    "22",
    "12"
   ],
   1,
   "(23 − 1)/2."
  ],
  [
   "$(−1/p) = +1$ exactly when",
   [
    "p ≡ 1 (mod 4)",
    "p ≡ 3 (mod 4)",
    "p ≡ 1 (mod 8)",
    "always"
   ],
   0,
   "−1 is a square mod 5, 13, 17, …"
  ],
  [
   "$(2/7) =$",
   [
    "−1",
    "0",
    "2",
    "+1"
   ],
   3,
   "3² = 9 ≡ 2."
  ],
  [
   "$(29/43) =$",
   [
    "0",
    "29",
    "−1",
    "+1"
   ],
   2,
   "Fig. 7.4."
  ],
  [
   "$(2/15) = +1$ means 2 is",
   [
    "zero mod 15",
    "not necessarily a square mod 15",
    "a square mod 15",
    "a non-square mod 5 only"
   ],
   1,
   "It is a square neither mod 3 nor mod 5."
  ],
  [
   "A root of 12 mod 23 is",
   [
    "9",
    "6",
    "12",
    "3"
   ],
   0,
   "81 ≡ 12."
  ],
  [
   "A square mod 77 (coprime to 77) has",
   [
    "2 roots",
    "1 root",
    "7 roots",
    "4 roots"
   ],
   3,
   "2 · 2."
  ],
  [
   "Breaking Rabin is as hard as",
   [
    "computing φ(e)",
    "nothing",
    "factoring n",
    "a discrete log"
   ],
   2,
   "Two roots give a factor."
  ]
 ],
 "think": [
  {
   "q": "Why are exactly half of the units squares mod p?",
   "a": "x ↦ x² sends x and −x (different, as p is odd) to the same square, and nothing else: p − 1 units give (p − 1)/2 squares."
  },
  {
   "q": "Why does a non-square give −1 in Euler’s criterion?",
   "a": "Its power squares to 1, so it is ±1; the squares already use up all roots of $t^{(p−1)/2} = 1$."
  },
  {
   "q": "Why is the Jacobi symbol useful though it is not a square test?",
   "a": "It is computed fast without factoring n, and −1 still proves a non-square."
  },
  {
   "q": "Why does Rabin need p ≡ 3 (mod 4)?",
   "a": "Then roots are one power $C^{(p+1)/4}$, easy for the owner of the factors."
  }
 ],
 "hard": [
  {
   "q": "Show that −1 is a square mod p if p ≡ 1 (mod 4).",
   "s": [
    "Euler: $(−1)^{(p−1)/2} = +1$ since (p − 1)/2 is even.",
    "For p = 13: 5² = 25 ≡ −1."
   ]
  },
  {
   "q": "Show that the product of two non-squares mod p is a square.",
   "s": [
    "$(ab/p) = (a/p)(b/p) = (−1)(−1) = +1$.",
    "Mod 7: 3 · 5 = 15 ≡ 1 = 1²."
   ]
  },
  {
   "q": "Find all x with $x^{2} ≡ 1 (mod 35)$.",
   "s": [
    "x ≡ ±1 (mod 5) and x ≡ ±1 (mod 7).",
    "CRT: x = 1, 6, 29, 34. Then gcd(6 − 1, 35) = 5."
   ]
  },
  {
   "q": "Evaluate $(105/317)$; 317 is prime.",
   "s": [
    "105 ≡ 1 (mod 4): flip to (317/105) = (2/105) = +1, as 105 ≡ 1 (mod 8).",
    "So 105 is a square mod 317."
   ]
  }
 ],
 "code": [
  {
   "q": "Euler’s criterion and a list of squares.",
   "code": "p = 23\nsq = sorted({x * x % p for x in range(1, p)})\nprint(sq)\nprint([a for a in range(1, p)\n       if pow(a, (p - 1) // 2, p) == 1] == sq)",
   "note": "Euler’s criterion picks out exactly the squares.",
   "out": "[1, 2, 3, 4, 6, 8, 9, 12, 13, 16, 18]\nTrue"
  },
  {
   "q": "The Jacobi symbol by flipping.",
   "code": "def jacobi(a, n):\n    s, a = 1, a % n\n    while a:\n        while a % 2 == 0:\n            a //= 2\n            if n % 8 in (3, 5):\n                s = -s\n        a, n = n, a\n        if a % 4 == 3 and n % 4 == 3:\n            s = -s\n        a %= n\n    return s if n == 1 else 0\n\nprint(jacobi(29, 43), jacobi(2, 21),\n      jacobi(105, 317))",
   "note": "No factoring needed.",
   "out": "-1 -1 1"
  },
  {
   "q": "Rabin decryption.",
   "code": "p, q = 7, 11\nn = p * q\nC = 20 * 20 % n\nrp = pow(C, (p + 1) // 4, p)\nrq = pow(C, (q + 1) // 4, q)\nroots = sorted(x for x in range(n)\n               if x % p in (rp, p - rp)\n               and x % q in (rq, q - rq))\nprint(C, roots)",
   "note": "Four roots; 20 is among them.",
   "out": "15 [13, 20, 57, 64]"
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
