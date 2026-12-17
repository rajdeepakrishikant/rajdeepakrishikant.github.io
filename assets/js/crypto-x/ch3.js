/* Chapter 3: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 3,
 "mix": true,
 "ready": {
  "know": [
   "Inverses by the extended Euclidean algorithm (Chapter 1)",
   "Euler’s theorem and square-and-multiply (Chapter 2)",
   "The CRT (Chapter 2)"
  ],
  "q": [
   [
    "$φ(33) =$",
    [
     "30",
     "20",
     "32",
     "22"
    ],
    1,
    "2 · 10."
   ],
   [
    "$3^{−1} mod 20 =$",
    [
     "17",
     "13",
     "7",
     "3"
    ],
    2,
    "3 · 7 = 21 ≡ 1."
   ],
   [
    "$4^{3} mod 33 =$",
    [
     "31",
     "12",
     "64",
     "1"
    ],
    0,
    "64 − 33."
   ]
  ]
 },
 "origin": {
  "h": [
   "Diffie and Hellman: public-key exchange, 1976. Rivest, Shamir and Adleman: RSA, 1977. Clifford Cocks had found RSA in 1973, kept secret until 1997.",
   "Taher ElGamal: his encryption and signature, 1985. Gauss studied primitive roots in 1801; Lagrange’s work of 1771 lies behind the order rule."
  ],
  "use": [
   "Every secure web connection agrees on a key by Diffie–Hellman.",
   "Certificates are signed with RSA or with descendants of ElGamal (DSA, ECDSA).",
   "Software updates are checked by signatures."
  ]
 },
 "watch": [
  [
   "$d = e^{−1} mod n$",
   "d is an inverse mod $φ(n)$."
  ],
  [
   "Publishing $φ(n)$ is harmless",
   "It gives d at once, and even p and q."
  ],
  [
   "An element of $Z_{13}^{*}$ can have order 5",
   "Orders divide 12: 1, 2, 3, 4, 6, 12."
  ],
  [
   "g is a primitive root if $g^{p−1} ≡ 1$",
   "Every unit satisfies that; test $g^{(p−1)/q} ≢ 1$ instead."
  ],
  [
   "Compute s mod p",
   "s and $k^{−1}$ are mod p − 1; r and the check mod p."
  ],
  [
   "One k can sign many messages",
   "Two signatures with the same k reveal x."
  ]
 ],
 "more": [
  {
   "t": "φ(n) gives the factors",
   "p": "Knowing n and $φ(n)$ is as good as knowing p and q: $p + q = n − φ(n) + 1$, and p, q are the roots of $t^{2} − (p + q)t + n = 0$.",
   "e": "$n = 91$, $φ = 72$: $p + q = 20$, $t^{2} − 20t + 91 = (t − 7)(t − 13)$."
  },
  {
   "t": "Why a repeated k is fatal",
   "p": "Two signatures with one k share r: $k s_{1} ≡ M_{1} − xr$ and $k s_{2} ≡ M_{2} − xr$. Subtracting gives $k(s_{1} − s_{2}) ≡ M_{1} − M_{2} (mod p − 1)$, so k, and then x.",
   "e": "A games console was broken this way in 2010: it signed with a fixed k."
  },
  {
   "t": "Baby-step giant-step",
   "p": "A discrete log mod p takes about √p steps, not p: write $x = im + j$ with $m ≈ √p$, list $g^{j}$, then compare $h · g^{−mi}$ with the list.",
   "e": "For a 2048-bit p that is still $2^{1024}$ steps."
  }
 ],
 "mcq": [
  [
   "In RSA the private exponent d satisfies",
   [
    "ed ≡ 1 (mod n)",
    "d = n − e",
    "d ≡ e (mod φ(n))",
    "ed ≡ 1 (mod φ(n))"
   ],
   3,
   "d is the inverse of e mod φ(n)."
  ],
  [
   "For $n = 91$, $φ(n) =$",
   [
    "78",
    "72",
    "90",
    "84"
   ],
   1,
   "6 · 12."
  ],
  [
   "Which e is allowed when $φ(n) = 48$?",
   [
    "6",
    "15",
    "11",
    "9"
   ],
   2,
   "gcd(11, 48) = 1."
  ],
  [
   "The order of 2 mod 7 is",
   [
    "3",
    "6",
    "2",
    "7"
   ],
   0,
   "2³ = 8 ≡ 1."
  ],
  [
   "$Z_{11}^{*}$ has order",
   [
    "11",
    "5",
    "12",
    "10"
   ],
   3,
   "φ(11) = 10."
  ],
  [
   "A primitive root mod 7 is",
   [
    "3",
    "2",
    "6",
    "1"
   ],
   0,
   "3 has order 6."
  ],
  [
   "In Diffie–Hellman with $g = 5$, $p = 23$, $a = 2$, $b = 3$, the key is",
   [
    "19",
    "8",
    "2",
    "6"
   ],
   1,
   "$5^{6} ≡ 8$."
  ],
  [
   "In ElGamal, s is computed mod",
   [
    "n",
    "φ(p − 1)",
    "p − 1",
    "p"
   ],
   2,
   "Exponents count mod p − 1."
  ]
 ],
 "think": [
  {
   "q": "Why can anyone encrypt with RSA, but only one person decrypt?",
   "a": "e and n are public; d needs φ(n), and φ(n) needs the factors of n."
  },
  {
   "q": "Why must Diffie–Hellman messages be authenticated?",
   "a": "Someone in the middle can run one exchange with Alice and another with Bob, and read everything. Signatures prevent this."
  },
  {
   "q": "Why does the order of every element of $Z_{p}^{*}$ divide p − 1?",
   "a": "Lagrange: the powers of g form a group whose order divides that of $Z_{p}^{*}$, which is p − 1."
  },
  {
   "q": "Why is k kept secret in ElGamal?",
   "a": "From $ks ≡ M − xr$, anyone who knows k can solve for the private key x."
  }
 ],
 "hard": [
  {
   "q": "The same M is sent with $e = 3$ to three people with coprime moduli 33, 35 and 26. The ciphertexts are 26, 20 and 21. Find M.",
   "s": [
    "By the CRT, $M^{3}$ is the x < 33 · 35 · 26 = 30030 with those remainders: x = 125.",
    "Since $M^{3} < 30030$, it is the true cube: M = 5. No private key was needed."
   ]
  },
  {
   "q": "In $Z_{13}^{*}$, find the order of $2^{k}$ and use it to list the primitive roots.",
   "s": [
    "$2^{k}$ has order $12 / gcd(12, k)$, since ord 2 = 12.",
    "Order 12 needs $gcd(k, 12) = 1$: k = 1, 5, 7, 11, giving 2, 6, 11, 7."
   ]
  },
  {
   "q": "Show that RSA decryption also works when $gcd(M, n) ≠ 1$.",
   "s": [
    "Mod p: if $p | M$ both sides are 0. Otherwise $M^{ed} = M (M^{p−1})^{k(q−1)} ≡ M$ (Fermat).",
    "The same mod q. By the CRT, $M^{ed} ≡ M (mod n)$."
   ]
  },
  {
   "q": "Show that $g^{x} ≡ y$ has exactly one solution x in 0, …, p − 2 when g is a primitive root.",
   "s": [
    "The powers $g^{0}, …, g^{p−2}$ are p − 1 different units (a repeat would give an order below p − 1).",
    "So they are all of $Z_{p}^{*}$, each exactly once."
   ]
  }
 ],
 "code": [
  {
   "q": "An RSA key and a round trip.",
   "code": "p, q, e = 61, 53, 17\nn, phi = p * q, (p - 1) * (q - 1)\nd = pow(e, -1, phi)\nM = 65\nC = pow(M, e, n)\nprint(n, phi, d)\nprint(C, pow(C, d, n))",
   "note": "pow(e, −1, φ) finds d by the extended Euclidean algorithm.",
   "out": "3233 3120 2753\n2790 65"
  },
  {
   "q": "Orders and primitive roots mod p.",
   "code": "def order(g, p):\n    k, v = 1, g % p\n    while v != 1:\n        k, v = k + 1, v * g % p\n    return k\n\np = 13\nprint([order(g, p) for g in range(1, p)])\nprint([g for g in range(1, p)\n       if order(g, p) == p - 1])",
   "note": "Every order divides 12; four primitive roots.",
   "out": "[1, 12, 3, 6, 4, 12, 12, 4, 3, 6, 12, 2]\n[2, 6, 7, 11]"
  },
  {
   "q": "ElGamal: sign and verify.",
   "code": "p, g, x = 13, 2, 3\ny = pow(g, x, p)\ndef sign(M, k):\n    r = pow(g, k, p)\n    s = pow(k, -1, p - 1) * (M - x * r)\n    return r, s % (p - 1)\ndef ok(M, r, s):\n    rhs = pow(y, r, p) * pow(r, s, p) % p\n    return pow(g, M, p) == rhs\nr, s = sign(5, 5)\nprint(r, s, ok(5, r, s), ok(4, r, s))",
   "note": "The signature (6, 7) fits M = 5 only.",
   "out": "6 7 True False"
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
