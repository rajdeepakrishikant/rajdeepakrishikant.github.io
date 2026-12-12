/* Chapter 6: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 6,
 "ready": {
  "know": [
   "Multiplying and cancelling fractions",
   "Listing the outcomes of a small situation in order",
   "Subsets of a set (Chapter 1)"
  ],
  "q": [
   [
    "How many two-digit numbers are there?",
    [
     "89",
     "99",
     "90",
     "100"
    ],
    2,
    "From 10 to 99: $99 − 10 + 1$."
   ],
   [
    "$(7 × 6 × 5)/(3 × 2 × 1)$ is",
    [
     "35",
     "30",
     "70",
     "210"
    ],
    0,
    "$210/6$."
   ],
   [
    "How many subsets of $\\{a, b, c\\}$ have exactly two elements?",
    [
     "2",
     "6",
     "8",
     "3"
    ],
    3,
    "$\\{a, b\\}$, $\\{a, c\\}$, $\\{b, c\\}$."
   ]
  ]
 },
 "origin": {
  "h": [
   "Indian mathematicians wrote about arrangements and selections very early. Mahavira gave rules for them in about 850, and Bhaskara’s Lilavati, of the 1100s, has a chapter on combinations.",
   "In Europe, Jacob Bernoulli’s Ars Conjectandi, printed in 1713, eight years after his death, used counting as the foundation of probability."
  ],
  "use": [
   "The strength of a password is the number of passwords a thief would have to try.",
   "A phone number, a vehicle number and a PIN code must allow enough combinations for everyone.",
   "Planning the order of visits on a delivery route means choosing among factorially many orders."
  ],
  "src": [
   "mahavira",
   "bhaskara",
   "bernoulli"
  ]
 },
 "watch": [
  [
   "“2 shirts and 3 trousers: 2 + 3 outfits”",
   "One of each is needed, so multiply: 6."
  ],
  [
   "$0! = 0$",
   "$0! = 1$: there is one way to arrange nothing."
  ],
  [
   "Teams counted with $ⁿPᵣ$",
   "A team has no order. Use $ⁿCᵣ$."
  ],
  [
   "$(2n)! = 2 · n!$",
   "$4! = 24$, but $2 · 2! = 4$."
  ],
  [
   "“At least one teacher”: choose one teacher, then the rest from everybody",
   "This counts a group with two teachers twice. Use all minus none."
  ],
  [
   "0 as the first digit of a number",
   "0254 is not a four-digit number. Fill the first place first."
  ]
 ],
 "more": [
  {
   "t": "Around a table",
   "r": [
    "n different people can sit around a round table in $(n − 1)!$ ways, if only the neighbours matter.",
    "Turning the table changes nothing, so let one person sit anywhere. The other $n − 1$ can then be arranged in $(n − 1)!$ ways."
   ],
   "e": "Five friends: $4! = 24$ ways. If two of them sit together, treat them as a block: $3! × 2! = 12$."
  },
  {
   "t": "Sharing equal things",
   "r": [
    "The number of solutions of $x₁ + x₂ + … + xₖ = n$ in whole numbers $≥ 0$ is $^{n+k−1}C_{k−1}$.",
    "Draw n stars and $k − 1$ bars in a row. The bars cut the stars into k groups. Choosing the places of the bars fixes everything."
   ],
   "e": "8 equal sweets among 3 children: $¹⁰C₂ = 45$ ways. If each must get one, give 1 to each first: $⁷C₂ = 21$."
  },
  {
   "t": "The pigeonhole principle",
   "p": "If more than n objects are put in n boxes, some box gets at least two of them.",
   "e": "In a class of 32 students, two have their birthday on the same day of the month, since a month has at most 31 days."
  }
 ],
 "mcq": [
  [
   "Six people sit around a round table. The number of ways is",
   [
    "720",
    "60",
    "120",
    "36"
   ],
   2,
   "$5! = 120$."
  ],
  [
   "The number of factors of 720 is",
   [
    "30",
    "24",
    "15",
    "9"
   ],
   0,
   "$720 = 2⁴ × 3² × 5$: $5 × 3 × 2$."
  ],
  [
   "The number of zeros at the end of 100! is",
   [
    "10",
    "20",
    "25",
    "24"
   ],
   3,
   "Count the factors 5: $20 + 4$. There are more than enough 2s."
  ],
  [
   "If $ⁿC₆ = ⁿC₈$, then $ⁿC₂$ is",
   [
    "28",
    "91",
    "182",
    "66"
   ],
   1,
   "$n = 14$: $14 × 13/2$."
  ],
  [
   "How many four-digit numbers have their digits in strictly increasing order?",
   [
    "126",
    "210",
    "3024",
    "5040"
   ],
   0,
   "Choose 4 of the digits 1 to 9. They can be put in order in one way: $⁹C₄$."
  ],
  [
   "Five different books are given to 3 children, with no condition. The number of ways is",
   [
    "15",
    "125",
    "60",
    "243"
   ],
   3,
   "Each book has 3 choices: $3⁵$."
  ],
  [
   "How many people are needed to be sure that two were born in the same month?",
   [
    "12",
    "13",
    "24",
    "25"
   ],
   1,
   "12 boxes: the 13th person must share."
  ],
  [
   "The number of rectangles formed by the lines of a 3 × 3 grid of squares is",
   [
    "9",
    "14",
    "36",
    "18"
   ],
   2,
   "Choose 2 of 4 lines each way: $6 × 6$."
  ]
 ],
 "think": [
  {
   "q": "Prove by counting, not by calculation: $k · ⁿCₖ = n · ^{n−1}C_{k−1}$.",
   "a": "Both sides count the ways to choose a team of k from n people, one of them the captain. Left: choose the team, then the captain from it. Right: choose the captain, then the other $k − 1$ from the rest."
  },
  {
   "q": "To choose 3 people with at least one woman from 4 men and 5 women, Ravi counts 5 women × ⁸C₂ = 140. There are only ⁹C₃ = 84 groups. What is wrong, and what is the right number?",
   "a": "A group with two women is counted once for each woman who could be “the first”. Right: $⁹C₃ − ⁴C₃ = 84 − 4 = 80$."
  },
  {
   "q": "Why is the product of any r consecutive natural numbers divisible by $r!$?",
   "a": "The product $n(n − 1)…(n − r + 1)$ divided by $r!$ is $ⁿCᵣ$, the number of ways of choosing r things. A number of ways is a whole number."
  },
  {
   "q": "Five points are marked inside a square of side 2. Show that two of them are at most $√2$ apart.",
   "a": "Cut the square into 4 squares of side 1. Two of the five points lie in the same small square, and no two points of it are more than its diagonal, $√2$, apart."
  }
 ],
 "hard": [
  {
   "q": "In how many ways can the letters of MISSISSIPPI be arranged so that no two S stand together?",
   "s": [
    "Arrange M, I, I, I, I, P, P first: $7!/(4! 2!) = 105$.",
    "They leave 8 gaps, ends included. Choose 4 of them for the S’s: $⁸C₄ = 70$.",
    "$105 × 70 = 7350$."
   ]
  },
  {
   "q": "All arrangements of the letters of TOUGH are written in dictionary order. In which place does TOUGH come?",
   "s": [
    "The order of the letters is G, H, O, T, U. Before T…: G, H or O first, $3 × 4! = 72$.",
    "T then G or H: $2 × 3! = 12$. TO then G or H: $2 × 2! = 4$.",
    "Next comes TOU with G, H in order: TOUGH. Its place is $72 + 12 + 4 + 1 = 89$."
   ]
  },
  {
   "q": "Four letters are put at random into four addressed envelopes. In how many ways is every letter in a wrong envelope?",
   "s": [
    "Start with all $4! = 24$. Take away those with one given letter right, add back those with two right, and so on.",
    "$24 − ⁴C₁ · 3! + ⁴C₂ · 2! − ⁴C₃ · 1! + 1 = 24 − 24 + 12 − 4 + 1$.",
    "The number is 9."
   ]
  },
  {
   "q": "A walker goes from (0, 0) to (5, 3) in unit steps to the right or up. How many paths are there? How many pass through (2, 1)?",
   "s": [
    "8 steps, 3 of them up: $⁸C₃ = 56$ paths.",
    "To (2, 1): $³C₁ = 3$. From there, 3 right and 2 up: $⁵C₂ = 10$.",
    "$3 × 10 = 30$ paths."
   ]
  },
  {
   "q": "In how many ways can $x + y + z = 10$ be solved in natural numbers? And with x, y, z all different?",
   "s": [
    "Give 1 to each: $x′ + y′ + z′ = 7$ has $⁹C₂ = 36$ solutions.",
    "With $x = y$: $z = 10 − 2x$, $x = 1, …, 4$: 4 solutions. The same for each of the 3 pairs, 12 in all. All three are never equal, as 3 does not divide 10.",
    "All different: $36 − 12 = 24$."
   ]
  },
  {
   "q": "Find the sum of all four-digit numbers formed with the digits 1, 2, 3, 4, each used once.",
   "s": [
    "There are 24 numbers. In each place each digit stands 6 times.",
    "The sum in each place is $6(1 + 2 + 3 + 4) = 60$.",
    "Total: $60 × 1111 = 66660$."
   ]
  }
 ],
 "code": [
  {
   "q": "Check the answer for TOUGH by letting the computer write all the arrangements in order.",
   "code": "from itertools import permutations\nW = sorted(''.join(p)\n           for p in permutations('TOUGH'))\nprint(len(W), W.index('TOUGH') + 1)",
   "note": "Positions in a Python list start at 0, so add 1.",
   "out": "120 89"
  },
  {
   "q": "This function calls itself. What does it print, and which fact about selections does it use?",
   "show": "def C(n, r):\n    if r == 0 or r == n:\n        return 1\n    return C(n-1, r-1) + C(n-1, r)\nprint(C(5, 2), C(10, 3))",
   "note": "It uses $ⁿCᵣ = ^{n−1}C_{r−1} + ^{n−1}Cᵣ$.",
   "out": "10 120"
  },
  {
   "q": "A lock opens with a 4-digit PIN. How many PINs have all digits different, and how many have some digit repeated? Count them by a program.",
   "code": "d = 0\nfor k in range(10000):\n    if len(set(f'{k:04d}')) == 4:\n        d += 1\nprint(d, 10000 - d)",
   "note": "<code>f'{k:04d}'</code> writes 7 as 0007. By hand: $10 × 9 × 8 × 7 = 5040$.",
   "out": "5040 4960"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   13,
   18,
   23,
   28
  ]
 }
};
