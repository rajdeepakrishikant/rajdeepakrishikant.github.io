/* Chapter 1: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 1,
 "ready": {
  "know": [
   "Natural numbers, integers, fractions and the number line",
   "Prime numbers, factors and multiples",
   "Simple equations such as $x² = 9$"
  ],
  "q": [
   [
    "How many factors has 12?",
    [
     "4",
     "5",
     "6",
     "12"
    ],
    2,
    "1, 2, 3, 4, 6 and 12."
   ],
   [
    "Which number is not a fraction of two integers?",
    [
     "0.25",
     "√2",
     "−3",
     "1/3"
    ],
    1,
    "√2 is irrational."
   ],
   [
    "The solutions of $x² = 9$ are",
    [
     "3 only",
     "9 only",
     "3 and −3",
     "−3 only"
    ],
    2,
    "Both squares are 9."
   ]
  ]
 },
 "origin": {
  "h": [
   "Georg Cantor built the theory of sets in the 1870s and 1880s, starting from a problem about infinite series. He showed that some infinite sets are larger than others: the real numbers cannot be matched one by one with the natural numbers.",
   "The laws for complements carry the name of Augustus De Morgan, who was born in Madurai in 1806. John Venn, whose diagrams we use, also lived in that century."
  ],
  "use": [
   "A database query joins conditions with AND, OR and NOT: intersection, union and complement.",
   "A search for two words returns the pages that lie in both sets.",
   "Probability treats every event as a set of outcomes (Chapter 14)."
  ],
  "src": [
   "cantor",
   "demorgan",
   "venn"
  ]
 },
 "watch": [
  [
   "$2 ⊂ {1, 2, 3}$",
   "2 is an element: $2 ∈ {1, 2, 3}$. The subset is $\\{2\\}$."
  ],
  [
   "$φ = {0}$ or $φ = {φ}$",
   "$φ$ has no element. Each of the other two sets has one."
  ],
  [
   "$(A ∪ B)′ = A′ ∪ B′$",
   "The sign turns over: $(A ∪ B)′ = A′ ∩ B′$."
  ],
  [
   "$n(A ∪ B) = n(A) + n(B)$",
   "True only when A and B have nothing in common."
  ],
  [
   "$A − B = B − A$",
   "Order matters. The two are equal only when $A = B$."
  ],
  [
   "$(2, 5)$ has only 3 and 4 in it",
   "An interval holds every real number between its ends."
  ]
 ],
 "more": [
  {
   "t": "Counting a union",
   "p": "Adding $n(A)$ and $n(B)$ counts the common elements twice, so take them away once.",
   "r": [
    "$n(A ∪ B) = n(A) + n(B) − n(A ∩ B)$, and for three sets $$n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(C ∩ A) + n(A ∩ B ∩ C)$$",
    "Take an element that lies in all three sets. It is counted 3 times, taken away 3 times and added once: 1 in all. An element in exactly two sets is counted $2 − 1 = 1$ time, and an element in one set once."
   ],
   "e": "From 1 to 100 there are 50 multiples of 2, 33 of 3 and 16 of 6. So $50 + 33 − 16 = 67$ numbers are multiples of 2 or of 3."
  },
  {
   "t": "Symmetric difference",
   "p": "$A Δ B$ is the set of elements in exactly one of A and B: $$A Δ B = (A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B)$$",
   "e": "For $A = {1, 2, 3, 4}$ and $B = {3, 4, 5}$, $A Δ B = {1, 2, 5}$."
  },
  {
   "t": "A subset as a row of 0s and 1s",
   "p": "List U in a fixed order. Write 1 under each element that is in the subset and 0 under each one that is not. Every subset of an n-element set is one row of n digits, which is why there are $2ⁿ$ of them. Computers store sets in this way.",
   "e": "With $U = {a, b, c, d}$, the row 1011 stands for $\\{a, c, d\\}$."
  }
 ],
 "mcq": [
  [
   "A has 5 elements. How many of its subsets have at least two elements?",
   [
    "32",
    "27",
    "26",
    "25"
   ],
   2,
   "$32 − 1 − 5 = 26$: leave out φ and the five singletons."
  ],
  [
   "$n(A) = 3$. The number of elements of $P(P(A))$ is",
   [
    "256",
    "64",
    "16",
    "9"
   ],
   0,
   "$P(A)$ has 8 elements, so $P(P(A))$ has $2⁸$."
  ],
  [
   "$A − (B ∪ C)$ is always equal to",
   [
    "$(A − B) ∪ (A − C)$",
    "$(A − B) ∪ C$",
    "$A − (B ∩ C)$",
    "$(A − B) ∩ (A − C)$"
   ],
   3,
   "In A, not in B and not in C."
  ],
  [
   "A is the set of factors of 12 and B the set of factors of 18. Then $n(A ∩ B)$ is",
   [
    "3",
    "4",
    "6",
    "8"
   ],
   1,
   "The common factors are the factors of 6."
  ],
  [
   "Which statement is true?",
   [
    "$φ ∈ {φ}$ but $φ ⊄ {φ}$",
    "$φ ⊂ {φ}$ but $φ ∉ {φ}$",
    "$φ ∈ {φ}$ and $φ ⊂ {φ}$",
    "$φ = {φ}$"
   ],
   2,
   "φ is the one element of $\\{φ\\}$, and φ is a subset of every set."
  ],
  [
   "If $A ∪ B = A ∩ B$, then",
   [
    "$A = B$",
    "$A = φ$",
    "$B = φ$",
    "$A ∩ B = φ$"
   ],
   0,
   "Every element of either set lies in both."
  ],
  [
   "$(−3, 4] ∩ [1, 7)$ is",
   [
    "$(−3, 7)$",
    "$(1, 4)$",
    "$(1, 4]$",
    "$[1, 4]$"
   ],
   3,
   "1 and 4 both lie in both intervals."
  ],
  [
   "A finite set with m elements has 56 more subsets than one with n elements. Then (m, n) is",
   [
    "(7, 6)",
    "(6, 3)",
    "(5, 1)",
    "(8, 7)"
   ],
   1,
   "$2⁶ − 2³ = 64 − 8 = 56$."
  ]
 ],
 "think": [
  {
   "q": "True or false, with a reason: $P(A ∪ B) = P(A) ∪ P(B)$ for all sets A and B.",
   "a": "False. With $A = {1}$ and $B = {2}$, the set $\\{1, 2\\}$ is a subset of $A ∪ B$ but of neither A nor B."
  },
  {
   "q": "Prove that $A ∩ (B − C) = (A ∩ B) − (A ∩ C)$.",
   "s": [
    "Use $X − Y = X ∩ Y′$. The right side is $(A ∩ B) ∩ (A ∩ C)′ = (A ∩ B) ∩ (A′ ∪ C′)$.",
    "$= (A ∩ B ∩ A′) ∪ (A ∩ B ∩ C′) = φ ∪ (A ∩ (B ∩ C′))$.",
    "That is $A ∩ (B − C)$."
   ]
  },
  {
   "q": "The even numbers are only a part of N. Is there still a way to pair every natural number with exactly one even number? What does this say about infinite sets?",
   "a": "Yes: pair n with 2n. Nothing is left over on either side. An infinite set can be matched with a proper part of itself, which a finite set never can."
  },
  {
   "q": "Let R be the set of all sets that are not members of themselves. Is R a member of R? Why does the question show that a set needs a careful definition?",
   "a": "If $R ∈ R$, then by its rule $R ∉ R$; if $R ∉ R$, then by its rule $R ∈ R$. Neither answer is possible, so “all sets with this property” does not describe a set. This is Russell’s paradox."
  }
 ],
 "hard": [
  {
   "q": "Of 120 students, 65 take mathematics, 45 physics and 42 chemistry; 20 take mathematics and physics, 15 physics and chemistry, 25 mathematics and chemistry, and 8 take all three. How many take none, and how many take exactly one?",
   "s": [
    "At least one: $65 + 45 + 42 − 20 − 15 − 25 + 8 = 100$. So 20 take none.",
    "Mathematics only: $65 − 20 − 25 + 8 = 28$. Physics only: $45 − 20 − 15 + 8 = 18$. Chemistry only: $42 − 15 − 25 + 8 = 10$.",
    "Exactly one: $28 + 18 + 10 = 56$."
   ]
  },
  {
   "q": "How many whole numbers from 1 to 1000 are divisible by none of 2, 3 and 5?",
   "s": [
    "Divisible by 2, 3, 5: 500, 333, 200. By 6, 15, 10: 166, 66, 100. By 30: 33.",
    "At least one: $1033 − 332 + 33 = 734$.",
    "None: $1000 − 734 = 266$."
   ]
  },
  {
   "q": "In an examination 70% passed in mathematics, 75% in physics and 80% in chemistry. What is the least percentage that can have passed in all three?",
   "s": [
    "Look at those who failed: 30%, 25% and 20%.",
    "At most $30 + 25 + 20 = 75$ per cent failed in some subject, when no one failed twice.",
    "So at least 25% passed in all three."
   ]
  },
  {
   "q": "$A = {x : x² − 5x + 6 = 0}$ and $B = {x : kx = 6}$. Find every real k for which $B ⊂ A$.",
   "s": [
    "$A = {2, 3}$.",
    "If $k ≠ 0$, $B = {6/k}$. Then $6/k = 2$ or 3 gives $k = 3$ or 2.",
    "If $k = 0$, $kx = 6$ has no solution, so $B = φ ⊂ A$. Hence $k = 0, 2, 3$."
   ]
  },
  {
   "q": "U has n elements. In how many ways can one choose subsets A and B of U with $A ⊂ B$?",
   "s": [
    "Look at one element of U. It may lie in both A and B, in B only, or in neither. It cannot lie in A only.",
    "That is 3 choices for each element, made independently.",
    "So there are $3ⁿ$ pairs."
   ]
  },
  {
   "q": "Prove that if $A Δ B = A Δ C$, then $B = C$.",
   "s": [
    "Take $x ∈ B$. Suppose first that $x ∈ A$. Then $x ∉ A Δ B = A Δ C$, so x lies in both A and C or in neither. As $x ∈ A$, $x ∈ C$.",
    "Suppose $x ∉ A$. Then $x ∈ A Δ B = A Δ C$. As $x ∉ A$, $x ∈ C$.",
    "So $B ⊂ C$. In the same way $C ⊂ B$, and $B = C$."
   ]
  }
 ],
 "code": [
  {
   "q": "What does this program print? Work it out before you look.",
   "show": "A = {1, 2, 3, 4}\nB = {3, 4, 5}\nprint(len(A | B), A & B)\nprint(A ^ B == (A | B) - (A & B))",
   "note": "<code>|</code> is union, <code>&</code> intersection, <code>-</code> difference and <code>^</code> symmetric difference.",
   "out": "5 {3, 4}\nTrue"
  },
  {
   "q": "Write a program that prints all subsets of $\\{a, b, c\\}$, using the numbers 0 to 7 as rows of 0s and 1s.",
   "code": "S = ['a', 'b', 'c']\nfor k in range(2 ** len(S)):\n    T = [S[i] for i in range(len(S))\n         if k >> i & 1]\n    print(k, T)",
   "note": "<code>k >> i & 1</code> is the digit of k in place i.",
   "out": "0 []\n1 ['a']\n2 ['b']\n3 ['a', 'b']\n4 ['c']\n5 ['a', 'c']\n6 ['b', 'c']\n7 ['a', 'b', 'c']"
  },
  {
   "q": "Check by a program the number of whole numbers from 1 to 1000 that are divisible by none of 2, 3, 5.",
   "code": "c = 0\nfor n in range(1, 1001):\n    if n % 2 and n % 3 and n % 5:\n        c += 1\nprint(c)",
   "out": "266"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   13,
   18,
   22,
   27
  ]
 }
};
