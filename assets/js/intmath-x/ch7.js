/* Chapter 7: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 7,
 "ready": {
  "know": [
   "Multiplying out brackets",
   "The laws of powers: $aᵐ · aⁿ = aᵐ⁺ⁿ$",
   "The numbers $ⁿCᵣ$ (Chapter 6)"
  ],
  "q": [
   [
    "$(a − b)²$ is equal to",
    [
     "$a² − b²$",
     "$a² − 2ab + b²$",
     "$a² + 2ab − b²$",
     "$a² − ab + b²$"
    ],
    1,
    "Multiply $(a − b)(a − b)$."
   ],
   [
    "$⁶C₂$ is",
    [
     "12",
     "30",
     "15",
     "36"
    ],
    2,
    "$(6 × 5)/2$."
   ],
   [
    "$x⁷ · (1/x)³$ is",
    [
     "$x⁴$",
     "$x¹⁰$",
     "$x²¹$",
     "$x⁻⁴$"
    ],
    0,
    "$x⁷⁻³$."
   ]
  ]
 },
 "origin": {
  "h": [
   "The triangle of binomial coefficients was known in Asia long before Pascal. His own book on it, in the 1600s, brought its many properties together, and so it carries his name.",
   "Pascal’s work led Newton to extend the theorem from whole-number powers to fractional and negative ones. The expansion then never ends."
  ],
  "use": [
   "The chance of exactly 3 heads in 10 tosses is $¹⁰C₃/2¹⁰$ (Chapter 14).",
   "A bank’s interest formula $(1 + r)ⁿ$ is nearly $1 + nr$ when r is small.",
   "Large powers and remainders are the basis of the codes that protect messages."
  ],
  "src": [
   "pascal",
   "newton"
  ]
 },
 "watch": [
  [
   "$(a + b)ⁿ = aⁿ + bⁿ$",
   "For $n = 2$ the term $2ab$ is missing."
  ],
  [
   "The rth term is $ⁿCᵣ aⁿ⁻ʳbʳ$",
   "That is term number $r + 1$, because counting starts at $r = 0$."
  ],
  [
   "In $(2x)³$ the coefficient is 2",
   "$(2x)³ = 8x³$: the power belongs to the 2 as well."
  ],
  [
   "All terms of $(x − 2)⁵$ are negative",
   "The signs alternate: $(−2)ʳ$ is positive for even r."
  ],
  [
   "$(x + 1/x)⁷$ has a term free of x",
   "The powers are $7 − 2r$, always odd. None is 0."
  ],
  [
   "The middle term of $(a + b)⁹$",
   "There are 10 terms, so there are two middle ones: the 5th and the 6th."
  ]
 ],
 "more": [
  {
   "t": "The greatest term",
   "r": [
    "In $(a + b)ⁿ$ with $a, b > 0$, $$Tᵣ₊₁/Tᵣ = ((n − r + 1)/r) · (b/a)$$ The terms grow as long as this ratio is more than 1.",
    "$ⁿCᵣ/ⁿCᵣ₋₁ = (n − r + 1)/r$, and the power of b goes up by one while that of a goes down by one."
   ],
   "e": "In $(1 + x)⁸$ at $x = 1/2$: $(9 − r)/(2r) ≥ 1$ for $r ≤ 3$. At $r = 3$ the ratio is 1, so the 3rd and the 4th term are equal and greatest: $28/4 = 56/8 = 7$."
  },
  {
   "t": "Sums of coefficients",
   "r": [
    "$$1 · ⁿC₁ + 2 · ⁿC₂ + … + n · ⁿCₙ = n · 2ⁿ⁻¹$$ $$(ⁿC₀)² + (ⁿC₁)² + … + (ⁿCₙ)² = ²ⁿCₙ$$",
    "For the first, $r · ⁿCᵣ = n · ^{n−1}C_{r−1}$, and the numbers $^{n−1}C_{r−1}$ add up to $2ⁿ⁻¹$. For the second, choose n people from n men and n women: r men and $n − r$ women, in $ⁿCᵣ · ⁿCₙ₋ᵣ = (ⁿCᵣ)²$ ways, for each r."
   ],
   "e": "$n = 4$: $4 + 12 + 12 + 4 = 32 = 4 · 2³$, and $1 + 16 + 36 + 16 + 1 = 70 = ⁸C₄$."
  },
  {
   "t": "Three terms in the bracket",
   "r": [
    "The coefficient of $aᵖbᑫcʳ$ in $(a + b + c)ⁿ$, with $p + q + r = n$, is $n!/(p! q! r!)$.",
    "From the n brackets, p give a, q give b and r give c. This is the number of arrangements of n letters with p, q and r alike."
   ],
   "e": "In $(a + b + c)⁴$ the coefficient of $a²bc$ is $4!/2! = 12$."
  }
 ],
 "mcq": [
  [
   "The number of different terms in $(x + y + z)⁸$ is",
   [
    "9",
    "24",
    "27",
    "45"
   ],
   3,
   "Solutions of $p + q + r = 8$: $¹⁰C₂$."
  ],
  [
   "$¹⁰C₁ + ¹⁰C₂ + … + ¹⁰C₉$ is",
   [
    "1024",
    "1022",
    "1023",
    "512"
   ],
   1,
   "$2¹⁰$ without the first and the last coefficient."
  ],
  [
   "The coefficient of $x⁴$ in $(1 + x)⁵(1 − x)⁵$ is",
   [
    "10",
    "−10",
    "5",
    "25"
   ],
   0,
   "It is $(1 − x²)⁵$: $⁵C₂$."
  ],
  [
   "The remainder when $7¹⁰⁰$ is divided by 8 is",
   [
    "7",
    "0",
    "1",
    "3"
   ],
   2,
   "$(8 − 1)¹⁰⁰ = (multiple of 8) + 1$."
  ],
  [
   "The greatest of the numbers $¹⁵Cᵣ$ occurs for",
   [
    "$r = 7$ only",
    "$r = 8$ only",
    "$r = 15$",
    "$r = 7$ and $r = 8$"
   ],
   3,
   "15 is odd, so there are two equal middle ones."
  ],
  [
   "The term free of x in $(x + 1/x)⁸$ is",
   [
    "56",
    "70",
    "28",
    "1"
   ],
   1,
   "$8 − 2r = 0$: $⁸C₄$."
  ],
  [
   "The sum of the coefficients of the odd powers of x in $(1 + x)¹²$ is",
   [
    "2048",
    "4096",
    "1024",
    "2047"
   ],
   0,
   "Half of $2¹²$."
  ],
  [
   "If the 4th and the 10th coefficient of $(1 + x)ⁿ$ are equal, then n is",
   [
    "10",
    "13",
    "12",
    "14"
   ],
   2,
   "$ⁿC₃ = ⁿC₉$: $3 + 9$."
  ]
 ],
 "think": [
  {
   "q": "Without expanding, explain why the coefficients of $(a + b)ⁿ$ read the same from both ends.",
   "a": "$(a + b)ⁿ = (b + a)ⁿ$. Swapping a and b turns the list round but changes nothing."
  },
  {
   "q": "Prove that $ⁿC₀ + ⁿC₂ + ⁿC₄ + … = ⁿC₁ + ⁿC₃ + …$ What does it say about the subsets of a set with $n ≥ 1$ elements?",
   "a": "Put $a = 1$, $b = −1$: $0 = ⁿC₀ − ⁿC₁ + ⁿC₂ − …$ So a set has as many subsets with an even number of elements as with an odd number."
  },
  {
   "q": "Show that if p is a prime number, then $ᵖCᵣ$ is divisible by p for $0 < r < p$. Is it true for 4?",
   "a": "$r! (p − r)! · ᵖCᵣ = p!$. The right side is divisible by p, but no factor of $r! (p − r)!$ is, since all are smaller than p. So p divides $ᵖCᵣ$. For 4 it fails: $⁴C₂ = 6$."
  },
  {
   "q": "For $n > 1$ and $x > 0$ show that $(1 + x)ⁿ > 1 + nx$.",
   "a": "$(1 + x)ⁿ = 1 + nx + ⁿC₂x² + …$, and every term after the second is positive."
  }
 ],
 "hard": [
  {
   "q": "Find the greatest term of $(3 + 2x)⁹$ when $x = 1$.",
   "s": [
    "$Tᵣ₊₁/Tᵣ = ((10 − r)/r)(2/3) ≥ 1$ when $20 − 2r ≥ 3r$, that is $r ≤ 4$.",
    "At $r = 4$ the ratio is exactly 1, so $T₄ = T₅$.",
    "Both are $⁹C₄ · 3⁵ · 2⁴ = 126 × 243 × 16 = 489888$."
   ]
  },
  {
   "q": "Find the greatest integer not more than $(√2 + 1)⁶$.",
   "s": [
    "Add $(√2 − 1)⁶$: the odd powers of 1 cancel, and $$(√2 + 1)⁶ + (√2 − 1)⁶ = 2(8 + 15 · 4 + 15 · 2 + 1) = 198$$",
    "$0 < √2 − 1 < 1$, so $0 < (√2 − 1)⁶ < 1$.",
    "$(√2 + 1)⁶$ lies between 197 and 198: the answer is 197."
   ]
  },
  {
   "q": "Find the last two digits of $3¹⁰⁰$.",
   "s": [
    "$3¹⁰⁰ = 9⁵⁰ = (10 − 1)⁵⁰$.",
    "Every term except the last two contains $10²$. Those two are $1 − 50 · 10 = −499$.",
    "$−499 = −500 + 1$, so the last two digits are 01."
   ]
  },
  {
   "q": "Find the coefficient of $x⁴$ in $(1 + x + x²)⁵$.",
   "s": [
    "Take x from q brackets and $x²$ from r brackets, with $q + 2r = 4$.",
    "$(q, r) = (4, 0)$: $5!/(1! 4!) = 5$. $(2, 1)$: $5!/(2! 2! 1!) = 30$. $(0, 2)$: $5!/(3! 2!) = 10$.",
    "The coefficient is 45."
   ]
  },
  {
   "q": "Find $ⁿC₀ + 2 · ⁿC₁ + 3 · ⁿC₂ + … + (n + 1) · ⁿCₙ$.",
   "s": [
    "Split $r + 1$ into r and 1: $Σ r · ⁿCᵣ + Σ ⁿCᵣ$.",
    "$= n · 2ⁿ⁻¹ + 2ⁿ$.",
    "$= (n + 2) · 2ⁿ⁻¹$. For $n = 2$: $1 + 4 + 3 = 8 = 4 · 2$."
   ]
  },
  {
   "q": "The terms with $x⁷$ and $x⁸$ in $(2 + x/3)ⁿ$ have the same coefficient. Find n.",
   "s": [
    "$ⁿC₇ · 2ⁿ⁻⁷/3⁷ = ⁿC₈ · 2ⁿ⁻⁸/3⁸$.",
    "$ⁿC₈/ⁿC₇ = (n − 7)/8 = 2 × 3 = 6$.",
    "$n = 55$."
   ]
  }
 ],
 "code": [
  {
   "q": "Write a program that prints the first six rows of Pascal’s triangle using only addition.",
   "code": "row = [1]\nfor n in range(6):\n    print(row)\n    row = [1] + [row[i] + row[i+1]\n        for i in range(len(row) - 1)] + [1]",
   "out": "[1]\n[1, 1]\n[1, 2, 1]\n[1, 3, 3, 1]\n[1, 4, 6, 4, 1]\n[1, 5, 10, 10, 5, 1]"
  },
  {
   "q": "What does this print? Explain the second number without a computer.",
   "show": "print((1 + 2)**4, 8**20 % 7)\nprint(3**100 % 100)",
   "note": "$8²⁰ = (7 + 1)²⁰$ leaves the remainder 1.",
   "out": "81 1\n1"
  },
  {
   "q": "Compare $(1 + x)¹⁰$ with $1 + 10x$ and with $1 + 10x + 45x²$ for $x = 0.1, 0.01$.",
   "code": "for x in (0.1, 0.01):\n    print(round((1 + x)**10, 6),\n          round(1 + 10*x, 6),\n          round(1 + 10*x + 45*x*x, 6))",
   "note": "The smaller x is, the better a few terms do.",
   "out": "2.593742 2.0 2.45\n1.104622 1.1 1.1045"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   13,
   17,
   20,
   27
  ]
 }
};
