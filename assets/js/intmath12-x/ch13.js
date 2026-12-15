/* Chapter 13: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 13,
 "ready": {
  "know": [
   "Events, sample spaces and the addition rule (Class XI, Chapter 14)",
   "Counting with permutations and combinations",
   "Working with fractions and sums"
  ],
  "q": [
   [
    "Two dice: P(sum is 7) =",
    [
     "1/6",
     "1/12",
     "7/36",
     "1/36"
    ],
    0,
    "Six of 36 outcomes."
   ],
   [
    "$P(A ∪ B)$ equals",
    [
     "$P(A) + P(B)$",
     "$P(A) + P(B) − P(A ∩ B)$",
     "$P(A) P(B)$",
     "$1 − P(A)$"
    ],
    1,
    "The addition rule."
   ],
   [
    "A card from a pack of 52: P(a heart or a king) =",
    [
     "17/52",
     "16/52",
     "4/13",
     "1/4"
    ],
    1,
    "13 + 4 − 1 = 16."
   ]
  ]
 },
 "origin": {
  "h": [
   "Thomas Bayes, an English minister, worked out how to reason from effects back to causes. Richard Price published his essay in 1763, after Bayes had died.",
   "Pierre-Simon Laplace developed the same idea independently and used it on data from astronomy and births. Andrey Kolmogorov put probability on firm axioms in 1933."
  ],
  "use": [
   "Spam filters use Bayes’ theorem to judge whether a message is junk from the words in it.",
   "Doctors read test results using the chance of disease before the test.",
   "Insurers price policies from the expected value of claims."
  ]
 },
 "watch": [
  [
   "$P(A | B) = P(B | A)$",
   "In general they differ: P(spots | measles) is near 1, P(measles | spots) is not."
  ],
  [
   "Independent means mutually exclusive",
   "Exclusive events with positive probabilities are dependent: one rules out the other."
  ],
  [
   "Forget the condition: $P(A | B) = P(A ∩ B)$",
   "Divide by $P(B)$."
  ],
  [
   "Probabilities in a distribution need not add to 1",
   "They must: some value always occurs."
  ],
  [
   "$Var(X) = E(X^{2}) − E(X)$",
   "Subtract the square of the mean: $E(X^{2}) − [E(X)]^{2}$."
  ]
 ],
 "more": [
  {
   "t": "Bernoulli trials and the binomial distribution",
   "p": "In n independent trials, each a success with probability p, the number of successes X has $P(X = r) = C(n, r) p^{r} (1 − p)^{n − r}$, with mean np and variance np(1 − p).",
   "e": "Ten tosses of a fair coin: $P(X = 5) = 252/1024 ≈ 0.246$."
  },
  {
   "t": "The law of large numbers",
   "p": "Repeat an experiment many times. The average of the results settles down near the expectation E(X): this is why casinos and insurers can plan.",
   "e": "The average of many dice throws approaches 3.5."
  },
  {
   "t": "Expectation is linear",
   "p": "$E(X + Y) = E(X) + E(Y)$ always, and $E(aX + b) = aE(X) + b$. For independent X and Y, variances add too.",
   "e": "The sum of two dice has mean 3.5 + 3.5 = 7 and variance 35/12 + 35/12 = 35/6."
  }
 ],
 "mcq": [
  [
   "If $P(A) = 0.8$, $P(B) = 0.5$, $P(B | A) = 0.4$, then $P(A ∩ B) =$",
   [
    "0.32",
    "0.25",
    "0.1",
    "0.4"
   ],
   0,
   "0.8 · 0.4."
  ],
  [
   "If A and B are independent with $P(A) = 0.3$, $P(B) = 0.4$, then $P(A ∪ B) =$",
   [
    "0.7",
    "0.12",
    "0.58",
    "0.42"
   ],
   2,
   "0.3 + 0.4 − 0.12."
  ],
  [
   "Two events are mutually exclusive with positive probabilities. They are",
   [
    "independent",
    "dependent",
    "equally likely",
    "complementary"
   ],
   1,
   "$P(A ∩ B) = 0 ≠ P(A)P(B)$."
  ],
  [
   "$P(A | A)$ equals",
   [
    "0",
    "P(A)",
    "1",
    "$P(A)^{2}$"
   ],
   2,
   "Given A, A has happened."
  ],
  [
   "A die is thrown. E(X) =",
   [
    "3",
    "3.5",
    "4",
    "21"
   ],
   1,
   "21/6."
  ],
  [
   "X takes 1, 2, 3 with probabilities 0.2, k, 0.5. k =",
   [
    "0.3",
    "0.5",
    "0.2",
    "0.7"
   ],
   0,
   "They sum to 1."
  ],
  [
   "If every value of X is the same, Var(X) is",
   [
    "1",
    "E(X)",
    "0",
    "undefined"
   ],
   2,
   "No spread."
  ],
  [
   "In Bayes’ theorem the denominator is",
   [
    "$P(E_{i})$",
    "$P(A)$ by total probability",
    "$P(A | E_{i})$",
    "1"
   ],
   1,
   "$Σ P(E_{j}) P(A | E_{j})$."
  ]
 ],
 "think": [
  {
   "q": "A family has two children, at least one a boy. Is the chance that both are boys 1/2?",
   "a": "No. Of BB, BG, GB (GG ruled out), one is BB: 1/3."
  },
  {
   "q": "Can an event be independent of itself?",
   "a": "Only if $P(A) = P(A)^{2}$, so P(A) = 0 or 1."
  },
  {
   "q": "Why does a very accurate test still give many false alarms for a rare disease?",
   "a": "The healthy far outnumber the ill, so even a small false-positive rate among them produces more positives than the ill do."
  },
  {
   "q": "Find the variance of the sum of two dice without listing its distribution.",
   "s": [
    "The dice are independent, so variances add.",
    "$Var = 35/12 + 35/12 = 35/6$."
   ]
  }
 ],
 "hard": [
  {
   "q": "A man tells the truth 3 times in 4. He throws a die and says it is a six. Find the probability that it is a six.",
   "s": [
    "$P(six) = 1/6$; he says six: truthfully with 3/4, or falsely with 1/4 when it is not.",
    "$P(six | says six) = (1/6 · 3/4)/(1/6 · 3/4 + 5/6 · 1/4) = (3/24)/(8/24) = 3/8$."
   ]
  },
  {
   "q": "A card from a pack of 52 is lost. Two cards drawn from the rest are both diamonds. Find the probability that the lost card was a diamond.",
   "s": [
    "Lost card a diamond (1/4): $P(DD) = 12/51 · 11/50$. Not (3/4): $13/51 · 12/50$.",
    "$P = (1/4 · 132)/(1/4 · 132 + 3/4 · 156) = 132/600 = 11/50$."
   ]
  },
  {
   "q": "Three coins are tossed; X is the number of heads. Find E(X) and Var(X).",
   "s": [
    "X = 0, 1, 2, 3 with 1/8, 3/8, 3/8, 1/8.",
    "$E(X) = 12/8 = 3/2$; $E(X^{2}) = 24/8 = 3$; $Var(X) = 3 − 9/4 = 3/4$."
   ]
  },
  {
   "q": "A and B take turns throwing a die, A first; the first to throw a six wins. Find the probability that A wins.",
   "s": [
    "A wins on throw 1, 3, 5, …: $1/6 + (5/6)^{2}(1/6) + (5/6)^{4}(1/6) + …$",
    "A geometric series: $(1/6)/(1 − 25/36) = 6/11$."
   ]
  }
 ],
 "code": [
  {
   "q": "Conditional probability by counting.",
   "code": "from fractions import Fraction as F\nS = [(a, b) for a in range(1, 7)\n     for b in range(1, 7)]\nB = [s for s in S if s[0] == 4]\nAB = [s for s in B if sum(s) >= 9]\nprint(F(len(AB), len(B)))",
   "note": "P(sum ≥ 9 | first is 4) = 1/3.",
   "out": "1/3"
  },
  {
   "q": "Bayes’ theorem for the medical test.",
   "code": "p, sens, fp = 0.01, 0.99, 0.05\npos = p * sens + (1 - p) * fp\nprint(round(pos, 4), round(p * sens / pos, 4))",
   "note": "P(+) = 0.0594 and P(ill | +) ≈ 0.1667.",
   "out": "0.0594 0.1667"
  },
  {
   "q": "Simulate dice: the average approaches the mean.",
   "code": "import random\nrandom.seed(1)\nfor n in (10, 1000, 100000):\n    r = [random.randint(1, 6) for _ in range(n)]\n    t = sum(r)\n    print(n, t / n)",
   "note": "The averages drift towards 3.5, the expectation.",
   "out": "10 3.4\n1000 3.528\n100000 3.49876"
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
