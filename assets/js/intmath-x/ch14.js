/* Chapter 14: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 14,
 "ready": {
  "know": [
   "Sets, their unions and complements (Chapter 1)",
   "Counting with $ⁿCᵣ$ and $ⁿPᵣ$ (Chapter 6)",
   "Adding and multiplying fractions"
  ],
  "q": [
   [
    "Two dice are thrown. The number of outcomes is",
    [
     "12",
     "6",
     "36",
     "11"
    ],
    2,
    "$6 × 6$."
   ],
   [
    "$1 − 5/8$ is",
    [
     "3/8",
     "5/8",
     "4/8",
     "13/8"
    ],
    0,
    "$8/8 − 5/8$."
   ],
   [
    "$⁵²C₂$ is",
    [
     "2652",
     "104",
     "1352",
     "1326"
    ],
    3,
    "$52 × 51/2$."
   ]
  ]
 },
 "origin": {
  "h": [
   "In 1654 Pascal and Fermat exchanged letters about a gambler’s question: how should the stakes be shared when a game is stopped before its end? Their answers are the start of the theory of probability. Cardano had written on games of chance earlier.",
   "In 1933 Andrei Kolmogorov put the subject on the axioms used in this chapter."
  ],
  "use": [
   "Insurance companies set their prices from probabilities.",
   "Weather forecasts give the chance of rain.",
   "A spam filter asks how likely a message is to be spam, given the words in it."
  ],
  "src": [
   "pascal",
   "fermat",
   "kolmogorov"
  ]
 },
 "watch": [
  [
   "Two coins: HH, HT, TT are equally likely",
   "TH is missing. HT and TH are different outcomes, so one head has the probability 1/2."
  ],
  [
   "After five heads in a row, a tail is due",
   "The coin has no memory. The next toss is still 1/2."
  ],
  [
   "$P(A ∪ B) = P(A) + P(B)$",
   "Only for exclusive events. Otherwise subtract $P(A ∩ B)$."
  ],
  [
   "“At least one” computed as “exactly one”",
   "At least one = 1 − none."
  ],
  [
   "Exclusive events are independent",
   "The opposite: if A happens, B cannot, so A tells a great deal about B."
  ],
  [
   "It either happens or not, so the probability is 1/2",
   "Two outcomes need not be equally likely."
  ]
 ],
 "more": [
  {
   "t": "When something is already known",
   "p": "The <b>conditional probability</b> of A given B, with $P(B) > 0$, is $$P(A | B) = P(A ∩ B)/P(B)$$ B becomes the new sample space. It follows that $P(A ∩ B) = P(B) · P(A | B)$.",
   "e": "Two cards are drawn one after the other. Both are aces with probability $(4/52)(3/51) = 1/221$: after one ace, 3 aces are left in 51 cards."
  },
  {
   "t": "Independent events",
   "p": "A and B are <b>independent</b> if neither changes the probability of the other: $P(A ∩ B) = P(A) · P(B)$.",
   "r": [
    "If A and B are independent, so are A′ and B′.",
    "$P(A′ ∩ B′) = 1 − P(A ∪ B) = 1 − P(A) − P(B) + P(A)P(B) = (1 − P(A))(1 − P(B))$."
   ],
   "e": "A die is thrown 4 times. At least one six: $1 − (5/6)⁴ ≈ 0.52$."
  },
  {
   "t": "From the effect back to the cause",
   "r": [
    "If one of B and B′ must hold, then $$P(A) = P(B)P(A | B) + P(B′)P(A | B′)$$ $$P(B | A) = P(B)P(A | B)/P(A)$$",
    "A is the union of the exclusive events $A ∩ B$ and $A ∩ B′$. The second line is $P(A ∩ B)/P(A)$. It is called Bayes’ theorem."
   ],
   "e": "Machine B makes 60% of the bulbs, with 2% bad; the other makes 40%, with 5% bad. Bad in all: $0.012 + 0.02 = 0.032$. A bad bulb comes from B with probability $0.012/0.032 = 3/8$."
  }
 ],
 "mcq": [
  [
   "A family has two children, and at least one is a girl. If boys and girls are equally likely, both are girls with probability",
   [
    "1/2",
    "1/4",
    "1/3",
    "2/3"
   ],
   2,
   "Left are GG, GB and BG."
  ],
  [
   "A and B are independent, $P(A) = 0.6$, $P(B) = 0.5$. Then $P(A ∪ B)$ is",
   [
    "0.8",
    "1.1",
    "0.3",
    "0.55"
   ],
   0,
   "$0.6 + 0.5 − 0.3$."
  ],
  [
   "The probability that a leap year has 53 Sundays is",
   [
    "1/7",
    "53/366",
    "1/2",
    "2/7"
   ],
   3,
   "366 = 52 weeks and 2 days. One of the two may be a Sunday."
  ],
  [
   "Two dice show the sum 8. Both numbers are even with probability",
   [
    "1/2",
    "3/5",
    "1/4",
    "3/36"
   ],
   1,
   "Of the 5 outcomes, (2, 6), (4, 4) and (6, 2)."
  ],
  [
   "$P(A) = 1/2$ and $P(B) = 2/3$. The least possible value of $P(A ∩ B)$ is",
   [
    "0",
    "1/3",
    "1/6",
    "1/2"
   ],
   2,
   "$P(A ∪ B) ≤ 1$, so $P(A ∩ B) ≥ 7/6 − 1$."
  ],
  [
   "Three coins are tossed and at least one shows H. All three show H with probability",
   [
    "1/7",
    "1/8",
    "3/8",
    "1/4"
   ],
   0,
   "7 outcomes are left."
  ],
  [
   "The odds in favour of an event are 3 : 5. Its probability is",
   [
    "3/5",
    "5/8",
    "2/5",
    "3/8"
   ],
   3,
   "3 of 8 equal parts."
  ],
  [
   "Two events are exclusive and neither has the probability 0. Then they are",
   [
    "independent",
    "not independent",
    "exhaustive",
    "equally likely"
   ],
   1,
   "$P(A ∩ B) = 0$, but $P(A)P(B) > 0$."
  ]
 ],
 "think": [
  {
   "q": "A number is chosen from 1 to 100. An event with probability 0 is impossible here. Is that always so? Think of a point chosen at random on a segment.",
   "a": "No. A segment has infinitely many points, and each single one has the probability 0. Yet one of them is chosen. With finitely many equally likely outcomes, probability 0 does mean impossible."
  },
  {
   "q": "A lottery sells tickets 1 to 10000. Someone refuses number 1234 because “such a regular number never wins”. What would you answer?",
   "a": "Every ticket has the same chance, 1 in 10000. There are many more numbers that look irregular, so an irregular one wins more often, but no single irregular number does."
  },
  {
   "q": "In a famous game a car is hidden behind one of three doors. You choose one. The host, who knows, opens another door with nothing behind it and lets you change. Should you?",
   "a": "Yes. Your first choice is right with probability 1/3, and the host’s action does not change that. So the one other closed door has the car with probability 2/3."
  },
  {
   "q": "Show that $P(A ∩ B) ≥ P(A) + P(B) − 1$ for any two events.",
   "a": "$P(A ∩ B) = P(A) + P(B) − P(A ∪ B)$, and $P(A ∪ B) ≤ 1$."
  }
 ],
 "hard": [
  {
   "q": "One person in 100 has a certain illness. A test is positive for 95% of those who have it, and also for 4% of those who do not. A person tests positive. How likely is the illness?",
   "s": [
    "Think of 10000 people: 100 are ill, and 95 of them test positive.",
    "Of the 9900 others, 4% test positive: 396.",
    "$95/(95 + 396) = 95/491 ≈ 0.19$. Most positive results come from healthy people, because they are so many more."
   ]
  },
  {
   "q": "Two players with equal chances play for a prize that goes to the first to win 3 games. They must stop when A has 2 wins and B has 1. How should the prize be shared?",
   "s": [
    "A needs one more win, B needs two.",
    "B wins the prize only by winning the next two games: $1/2 × 1/2 = 1/4$.",
    "So A should get 3/4 and B 1/4. This is the question of 1654."
   ]
  },
  {
   "q": "A and B toss a coin in turn, A first. Whoever gets the first head wins. How likely is it that A wins?",
   "s": [
    "A wins at toss 1, 3, 5, …, with probabilities $1/2, 1/8, 1/32, …$",
    "An infinite G.P. with $a = 1/2$, $r = 1/4$.",
    "$(1/2)/(1 − 1/4) = 2/3$."
   ]
  },
  {
   "q": "Two friends agree to meet between 5 and 6. Each comes at a random time and waits 20 minutes. How likely are they to meet?",
   "s": [
    "Let x and y be their times in minutes. The outcomes fill a square of side 60.",
    "They meet when $|x − y| ≤ 20$. The part where they miss each other is two right triangles with sides 40: area $40² = 1600$.",
    "$1 − 1600/3600 = 5/9$."
   ]
  },
  {
   "q": "Five people are chosen at random. Find the probability that they were born in five different months, taking all months as equally likely.",
   "s": [
    "All outcomes: $12⁵ = 248832$.",
    "All different: $12 · 11 · 10 · 9 · 8 = 95040$.",
    "$95040/248832 = 55/144 ≈ 0.38$. Two of five sharing a month is more likely than not."
   ]
  },
  {
   "q": "Numbers 1 to 9 are written on cards and two cards are drawn together. Given that the sum is even, how likely is it that both numbers are odd?",
   "s": [
    "The sum is even when both are odd, $⁵C₂ = 10$ ways, or both even, $⁴C₂ = 6$ ways.",
    "The new sample space has 16 outcomes.",
    "$10/16 = 5/8$."
   ]
  }
 ],
 "code": [
  {
   "q": "How many people must be in a room for it to be more likely than not that two share a birthday? Take 365 equally likely days.",
   "code": "p, n = 1, 0\nwhile p >= 0.5:\n    n += 1\n    p = p * (366 - n) / 365\nprint(n, round(1 - p, 4))",
   "note": "p is the probability that all n birthdays differ. Most people guess a much larger number.",
   "out": "23 0.5073"
  },
  {
   "q": "Play the game with three doors by listing every case: where the car is, and which door you choose first. How often does changing win?",
   "code": "win = 0\nfor car in range(3):\n    for choice in range(3):\n        for host in range(3):\n            if host not in (car, choice):\n                other = 3 - choice - host\n                win += (other == car)\n                break\nprint(win, \"of 9\")",
   "note": "Door numbers add up to 3, which gives the other door. <code>break</code> takes the first door the host may open.",
   "out": "6 of 9"
  },
  {
   "q": "What does this print? Which sum of two dice is the most likely?",
   "show": "c = [0] * 13\nfor a in range(1, 7):\n    for b in range(1, 7):\n        c[a + b] += 1\nprint(c[2:])",
   "out": "[1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1]"
  }
 ],
 "cuts": {
  "flow": [
   0,
   5,
   9,
   13,
   17,
   21,
   25,
   29
  ]
 }
};
