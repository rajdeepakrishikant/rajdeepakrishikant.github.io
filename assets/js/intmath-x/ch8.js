/* Chapter 8: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 8,
 "ready": {
  "know": [
   "Arithmetic progressions: nth term and sum",
   "Powers and roots",
   "Solving two equations in two unknowns"
  ],
  "q": [
   [
    "The 10th term of $3, 7, 11, …$ is",
    [
     "39",
     "43",
     "40",
     "36"
    ],
    0,
    "$3 + 9 × 4$."
   ],
   [
    "$1 + 2 + 3 + … + 20$ is",
    [
     "200",
     "420",
     "190",
     "210"
    ],
    3,
    "$20 × 21/2$."
   ],
   [
    "$2⁻³$ is",
    [
     "−8",
     "−6",
     "1/8",
     "1/6"
    ],
    2,
    "$1/2³$."
   ]
  ]
 },
 "origin": {
  "h": [
   "Aryabhata, in 499, gave rules for the sum of an arithmetic progression and for the sums of squares and cubes.",
   "Fibonacci’s book of 1202 has the famous rabbit problem, whose answer is the sequence $1, 1, 2, 3, 5, 8, …$ In Kerala, in the 1300s and 1400s, Madhava and his school found infinite series for π and for the sine, long before Europe."
  ],
  "use": [
   "Monthly loan instalments are worked out by adding a G.P.",
   "A medicine taken every day builds up in the body like the sum of a G.P.",
   "The time a program takes is often the sum of a sequence, such as $1 + 2 + … + n$."
  ],
  "src": [
   "aryabhata",
   "fibonacci",
   "madhava"
  ]
 },
 "watch": [
  [
   "The nth term of a G.P. is $arⁿ$",
   "It is $arⁿ⁻¹$. The first term has no factor r."
  ],
  [
   "$aₙ = Sₙ − Sₙ₋₁$ also gives $a₁$",
   "It holds for $n > 1$. Take $a₁ = S₁$ separately."
  ],
  [
   "$a/(1 − r)$ used for $2 + 4 + 8 + …$",
   "This G.P. has $r = 2$. The formula needs $|r| < 1$."
  ],
  [
   "$b² = ac$, so b is positive",
   "For the numbers of a G.P., b may be negative: $4, −6, 9$."
  ],
  [
   "A rise of 10% and then a fall of 10% cancel",
   "$1.1 × 0.9 = 0.99$: one per cent is lost."
  ],
  [
   "From 5 to 20 there are 15 whole numbers",
   "16: both ends count."
  ]
 ],
 "more": [
  {
   "t": "Sums of powers",
   "r": [
    "$$1 + 2 + … + n = n(n + 1)/2$$ $$1² + 2² + … + n² = n(n + 1)(2n + 1)/6$$ $$1³ + 2³ + … + n³ = [n(n + 1)/2]²$$",
    "For the squares, add $(k + 1)³ − k³ = 3k² + 3k + 1$ for $k = 1, …, n$. On the left nearly everything cancels, leaving $(n + 1)³ − 1$. Solve for the sum of $k²$. The cubes come from $(k + 1)⁴ − k⁴$ in the same way."
   ],
   "e": "$1² + 2² + … + 10² = 10 · 11 · 21/6 = 385$."
  },
  {
   "t": "Sums that collapse",
   "p": "If each term can be written as a difference $bₖ − bₖ₊₁$, the sum is only $b₁ − bₙ₊₁$.",
   "e": "$1/(k(k + 1)) = 1/k − 1/(k + 1)$, so $$1/(1·2) + 1/(2·3) + … + 1/(n(n + 1)) = 1 − 1/(n + 1) = n/(n + 1)$$"
  },
  {
   "t": "An A.P. times a G.P.",
   "r": [
    "For $|r| < 1$, $$1 + 2r + 3r² + 4r³ + … = 1/(1 − r)²$$",
    "Let S be the sum. Then $S − rS = 1 + r + r² + … = 1/(1 − r)$. We take for granted that $nrⁿ$ comes as near to 0 as we like."
   ],
   "e": "$1 + 2/2 + 3/4 + 4/8 + … = 1/(1/2)² = 4$."
  }
 ],
 "mcq": [
  [
   "If $a, b, c$ are in G.P. and positive, then $log a, log b, log c$ are in",
   [
    "G.P.",
    "A.P.",
    "both",
    "neither"
   ],
   1,
   "$b² = ac$ gives $2 log b = log a + log c$."
  ],
  [
   "$1³ + 2³ + … + 10³$ is",
   [
    "3025",
    "385",
    "2025",
    "55"
   ],
   0,
   "$55²$."
  ],
  [
   "The product of the first 5 terms of a G.P. whose third term is 4 is",
   [
    "4³",
    "4⁴",
    "20",
    "4⁵"
   ],
   3,
   "$a · ar · ar² · ar³ · ar⁴ = (ar²)⁵$."
  ],
  [
   "$1/2 + 1/6 + 1/12 + … + 1/90$ is",
   [
    "1",
    "8/9",
    "9/10",
    "10/11"
   ],
   2,
   "The last term is $1/(9 · 10)$: $n/(n + 1)$ with $n = 9$."
  ],
  [
   "$2^{1/2} · 2^{1/4} · 2^{1/8} · …$ is",
   [
    "2",
    "4",
    "1",
    "√2"
   ],
   0,
   "The exponents add up to 1."
  ],
  [
   "The greatest value of xy for positive x, y with $x + y = 20$ is",
   [
    "20",
    "100",
    "400",
    "50"
   ],
   1,
   "$√(xy) ≤ 10$."
  ],
  [
   "If $Sₙ = n² + 5n$, the common difference of the A.P. is",
   [
    "1",
    "5",
    "6",
    "2"
   ],
   3,
   "$aₙ = 2n + 4$."
  ],
  [
   "A paper 0.1 mm thick is folded in half 10 times. Its thickness is about",
   [
    "1 mm",
    "1 cm",
    "10 cm",
    "1 m"
   ],
   2,
   "$0.1 × 1024 = 102.4$ mm."
  ]
 ],
 "think": [
  {
   "q": "Can a sequence be both an A.P. and a G.P.?",
   "a": "Yes, a constant one such as $5, 5, 5, …$, with $d = 0$ and $r = 1$. No other one can, if its terms are not 0 (see the exercise above)."
  },
  {
   "q": "Is $0.999… = 1$? Give a reason from this chapter.",
   "a": "Yes. $0.999… = 9/10 + 9/100 + …$ is an infinite G.P. with sum $(9/10)/(1 − 1/10) = 1$."
  },
  {
   "q": "The sum $1 + 1/2 + 1/3 + 1/4 + …$ has terms that shrink towards 0. Show that it still grows beyond every number.",
   "a": "Group the terms: $1/3 + 1/4 > 1/2$, the next four add up to more than $4/8 = 1/2$, the next eight to more than $8/16 = 1/2$, and so on. Infinitely many halves pass every number."
  },
  {
   "q": "For positive numbers a and b let $H = 2ab/(a + b)$, the harmonic mean. Show that $G² = AH$. What follows about the order of A, G and H?",
   "a": "$AH = ((a + b)/2) · (2ab/(a + b)) = ab = G²$. Since $A ≥ G$, $H = G²/A ≤ G$. So $A ≥ G ≥ H$."
  }
 ],
 "hard": [
  {
   "q": "Find the sum $1·2 + 2·3 + 3·4 + … + n(n + 1)$.",
   "s": [
    "$k(k + 1) = k² + k$.",
    "$n(n + 1)(2n + 1)/6 + n(n + 1)/2 = n(n + 1)(2n + 4)/6$.",
    "$= n(n + 1)(n + 2)/3$. For $n = 2$: $2 + 6 = 8$."
   ]
  },
  {
   "q": "Find $1/(1·3) + 1/(3·5) + 1/(5·7) + …$ to n terms, and the sum of the infinite series.",
   "s": [
    "$1/((2k − 1)(2k + 1)) = (1/2)[1/(2k − 1) − 1/(2k + 1)]$.",
    "The sum collapses to $(1/2)[1 − 1/(2n + 1)] = n/(2n + 1)$.",
    "As n grows, $1/(2n + 1)$ goes to 0: the infinite sum is $1/2$."
   ]
  },
  {
   "q": "Find the sum of the infinite series $1 + 4/5 + 7/25 + 10/125 + …$",
   "s": [
    "The numerators $1, 4, 7, …$ form an A.P., the denominators a G.P. with $r = 1/5$.",
    "$S − S/5 = 1 + 3/5 + 3/25 + … = 1 + (3/5)/(4/5) = 7/4$.",
    "$S = (7/4)(5/4) = 35/16$."
   ]
  },
  {
   "q": "You borrow ₹20,000 at 10% interest a year and pay it back in two equal instalments, after one year and after two. How much is each?",
   "s": [
    "Let the instalment be x. After one year you owe $22000 − x$.",
    "After two years: $1.1(22000 − x) = x$, so $2.1x = 24200$.",
    "$x ≈ 11523.81$, about ₹11,524."
   ]
  },
  {
   "q": "The natural numbers are written in groups: (1), (2, 3), (4, 5, 6), (7, 8, 9, 10), … Find the sum of the numbers in the nth group.",
   "s": [
    "The first $n − 1$ groups hold $n(n − 1)/2$ numbers, so the nth starts with $n(n − 1)/2 + 1$ and ends with $n(n + 1)/2$.",
    "It has n numbers in A.P. First plus last is $n² + 1$.",
    "The sum is $n(n² + 1)/2$. For $n = 3$: 15."
   ]
  },
  {
   "q": "For positive a, b, c with $abc = 8$, find the least value of $a + b + c$. (For three positive numbers too, the A.M. is at least the G.M.)",
   "s": [
    "$(a + b + c)/3 ≥ ∛(abc) = 2$.",
    "So $a + b + c ≥ 6$.",
    "The value 6 is reached at $a = b = c = 2$."
   ]
  }
 ],
 "code": [
  {
   "q": "A medicine: 100 mg is taken every morning, and the body removes 40% of what is there in a day. How much is in the body just after each of the first 8 doses? What does it approach?",
   "code": "x = 0\nfor day in range(1, 9):\n    x = 0.6 * x + 100\n    print(day, round(x, 1))",
   "note": "The sum $100 + 60 + 36 + …$ has the limit $100/(1 − 0.6) = 250$ mg.",
   "out": "1 100.0\n2 160.0\n3 196.0\n4 217.6\n5 230.6\n6 238.3\n7 243.0\n8 245.8"
  },
  {
   "q": "What does this print, and how many additions does the loop make?",
   "show": "a, b = 1, 1\nwhile b < 100:\n    a, b = b, a + b\nprint(b, round(b / a, 4))",
   "note": "The ratio of neighbouring Fibonacci numbers comes close to $(1 + √5)/2 ≈ 1.618$. The loop runs 10 times.",
   "out": "144 1.618"
  },
  {
   "q": "How many terms of $1 + 1/2 + 1/3 + …$ are needed to pass 5? And 10?",
   "code": "for goal in (5, 10):\n    s, n = 0, 0\n    while s <= goal:\n        n += 1\n        s += 1 / n\n    print(goal, n)",
   "out": "5 83\n10 12367"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   13,
   17,
   23,
   28
  ]
 }
};
