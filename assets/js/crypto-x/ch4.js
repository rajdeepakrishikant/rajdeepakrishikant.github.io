/* Chapter 4: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 4,
 "mix": true,
 "ready": {
  "know": [
   "Binary numbers",
   "Arithmetic mod 2",
   "Multiplying and dividing polynomials"
  ],
  "q": [
   [
    "$0xA$ in binary is",
    [
     "1001",
     "1010",
     "1100",
     "0110"
    ],
    1,
    "8 + 2."
   ],
   [
    "$1 + 1 mod 2 =$",
    [
     "0",
     "2",
     "1",
     "−1"
    ],
    0,
    "Two odd numbers make an even one."
   ],
   [
    "The remainder of $x^{3}$ on division by $x^{3} + x + 1$ is",
    [
     "x + 1",
     "1",
     "x³",
     "−x − 1"
    ],
    3,
    "Over F₂ this is x + 1."
   ]
  ]
 },
 "origin": {
  "h": [
   "Évariste Galois described finite fields in 1830, two years before he died at 20; they are often written GF for Galois field.",
   "Joan Daemen and Vincent Rijmen designed Rijndael, chosen in 2001 as the AES; its byte arithmetic is $GF(2^{8})$."
  ],
  "use": [
   "AES protects Wi-Fi, disk encryption and almost every secure web connection.",
   "Reed–Solomon codes over $GF(2^{8})$ repair damaged QR codes, CDs and data from space probes.",
   "Stream ciphers and one-time pads combine bits by XOR."
  ]
 },
 "watch": [
  [
   "$0x57 ⊕ 0x83$ with carries",
   "XOR has no carries: each column alone."
  ],
  [
   "$0x02 · 0x80 = 0$",
   "This is not mod 256: $x^{8} ≡ 0x1B$."
  ],
  [
   "$x^{2} + x + 1$ squared is $x^{4} + 2x^{3} + …$",
   "Over F₂, 2 = 0: $x^{4} + x^{2} + 1$."
  ],
  [
   "No root, so irreducible",
   "True only up to degree 3."
  ],
  [
   "xtime always XORs 0x1B",
   "Only when the top bit was 1."
  ],
  [
   "$0x03 · b = 3b$",
   "It is $xtime(b) ⊕ b$, not three times b."
  ]
 ],
 "more": [
  {
   "t": "Inverses in GF(2⁸)",
   "p": "Every non-zero byte has an inverse, found by the extended Euclidean algorithm on polynomials, with m(x) in place of the modulus.",
   "e": "The AES S-box replaces each byte by its inverse (0 stays 0), then by a fixed affine map."
  },
  {
   "t": "Logarithm tables",
   "p": "0x03 generates all 255 non-zero bytes. Store $3^{k}$ and its logarithm; then $a · b = 3^{\\log a + \\log b}$, with exponents mod 255.",
   "e": "Fast software for AES and Reed–Solomon uses such tables."
  },
  {
   "t": "Other finite fields",
   "p": "For every prime power $p^{n}$ there is exactly one field with $p^{n}$ elements, and none of any other size.",
   "e": "There is no field with 6 or 10 elements."
  }
 ],
 "mcq": [
  [
   "$0xC9$ in decimal is",
   [
    "209",
    "129",
    "201",
    "192"
   ],
   2,
   "12 · 16 + 9."
  ],
  [
   "$0xAD ⊕ 0x35 =$",
   [
    "0xBD",
    "0x98",
    "0xE2",
    "0x88"
   ],
   1,
   "Digit by digit: A ⊕ 3 = 9, D ⊕ 5 = 8."
  ],
  [
   "$(x^{2} + x + 1)(x + 1)$ over F₂ is",
   [
    "x³ + 1",
    "x³ + 2x² + 2x + 1",
    "x³ + x + 1",
    "x³ + x² + 1"
   ],
   0,
   "Middle terms cancel."
  ],
  [
   "Which cubic is reducible over F₂?",
   [
    "x³ + x + 1",
    "x³ + x² + 1",
    "none",
    "x³ + x² + x + 1"
   ],
   3,
   "Four terms: f(1) = 0."
  ],
  [
   "In $GF(2^{3})$ with $m = x^{3} + x + 1$, $2^{−1} =$",
   [
    "6",
    "7",
    "5",
    "4"
   ],
   2,
   "x(x² + 1) = 1."
  ],
  [
   "$xtime(0x57) =$",
   [
    "0x57",
    "0xAE",
    "0xB5",
    "0x47"
   ],
   1,
   "Top bit 0: shift."
  ],
  [
   "$0x03 · 0x53 =$",
   [
    "0xF5",
    "0xA6",
    "0x59",
    "0xF9"
   ],
   0,
   "A6 ⊕ 53."
  ],
  [
   "$GF(2^{8})$ has",
   [
    "255 elements",
    "8 elements",
    "512 elements",
    "256 elements"
   ],
   3,
   "All the bytes."
  ]
 ],
 "think": [
  {
   "q": "Why is $Z_{256}$ not used for AES bytes?",
   "a": "It is not a field: 2 has no inverse, since 2 · 128 ≡ 0. Division would fail."
  },
  {
   "q": "Why must m(x) be irreducible?",
   "a": "If $m = fg$, then f · g ≡ 0 with f, g non-zero, and f would have no inverse."
  },
  {
   "q": "Why does XOR with a key hide a byte so well?",
   "a": "With a random key byte every ciphertext byte is equally likely, whatever the message."
  },
  {
   "q": "Why is xtime cheap in hardware?",
   "a": "A shift and at most one XOR with a fixed byte: no multiplier is needed."
  }
 ],
 "hard": [
  {
   "q": "Find all irreducible quartics over F₂.",
   "s": [
    "No root: constant 1 and an odd number of terms: $x^{4} + x + 1$, $x^{4} + x^{3} + 1$, $x^{4} + x^{2} + 1$, $x^{4} + x^{3} + x^{2} + x + 1$.",
    "Remove $(x^{2} + x + 1)^{2} = x^{4} + x^{2} + 1$: three are left."
   ]
  },
  {
   "q": "Find the inverse of $0x02$ in $GF(2^{8})$.",
   "s": [
    "Need b with xtime(b) = 0x01: the shift must be even, so $b_{7} = 1$ and shift ⊕ 1B = 01, shift = 1A.",
    "$b = 1000 1101 = 0x8D$. Check: shift 0001 1010, ⊕ 0001 1011 = 0000 0001."
   ]
  },
  {
   "q": "Show that every non-zero a in $GF(2^{3})$ has $a^{7} = 1$, and that only $a = 1$ has $a^{3} = 1$.",
   "s": [
    "The 7 non-zero elements form a group under ×: Lagrange gives $a^{7} = 1$.",
    "The order of a divides 7, so it is 1 or 7; $a^{3} = 1$ forces order 1, a = 1."
   ]
  },
  {
   "q": "Why is $(a + b)^{2} = a^{2} + b^{2}$ in $GF(2^{n})$?",
   "s": [
    "$(a + b)^{2} = a^{2} + 2ab + b^{2}$.",
    "2ab = ab + ab = 0, as every element is its own negative."
   ]
  }
 ],
 "code": [
  {
   "q": "xtime and multiplication in GF(2⁸).",
   "code": "def xtime(b):\n    b <<= 1\n    return b ^ 0x11B if b & 0x100 else b\n\ndef mul(a, b):\n    r = 0\n    while b:\n        if b & 1:\n            r ^= a\n        a, b = xtime(a), b >> 1\n    return r\n\nprint(hex(xtime(0xAE)), hex(mul(0x57, 0x83)))\nprint(hex(mul(0x57, 0x13)), hex(mul(2, 0x80)))",
   "note": "XOR with 0x11B removes the x⁸ and adds 0x1B at once.",
   "out": "0x47 0xc1\n0xfe 0x1b"
  },
  {
   "q": "Inverses by search.",
   "code": "def xtime(b):\n    b <<= 1\n    return b ^ 0x11B if b & 0x100 else b\n\ndef mul(a, b):\n    r = 0\n    while b:\n        if b & 1:\n            r ^= a\n        a, b = xtime(a), b >> 1\n    return r\n\nfor a in (0x02, 0x03, 0x53):\n    inv = next(b for b in range(1, 256)\n               if mul(a, b) == 1)\n    print(hex(a), hex(inv))",
   "note": "Every non-zero byte has exactly one inverse.",
   "out": "0x2 0x8d\n0x3 0xf6\n0x53 0xca"
  },
  {
   "q": "MixColumns of one column.",
   "code": "def xtime(b):\n    b <<= 1\n    return b ^ 0x11B if b & 0x100 else b\n\ndef mix(s):\n    t = [xtime(v) for v in s]\n    return [t[i] ^ t[(i+1) % 4] ^ s[(i+1) % 4]\n            ^ s[(i+2) % 4] ^ s[(i+3) % 4]\n            for i in range(4)]\n\ncol = [0xDB, 0x13, 0x53, 0x45]\nprint([hex(v) for v in mix(col)])",
   "note": "Row i: 02 on s_i, 03 on s_(i+1), 01 on the others.",
   "out": "['0x8e', '0x4d', '0xa1', '0xbc']"
  }
 ],
 "cuts": {
  "flow": [
   0,
   6,
   12,
   17,
   23
  ]
 }
};
