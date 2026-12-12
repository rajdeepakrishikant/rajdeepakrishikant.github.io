/* Chapter 13: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 13,
 "ready": {
  "know": [
   "Mean, median and mode of a list",
   "Reading a frequency table",
   "Squares and square roots"
  ],
  "q": [
   [
    "The mean of 4, 7, 10 is",
    [
     "7",
     "10",
     "21",
     "6"
    ],
    0,
    "$21/3$."
   ],
   [
    "The median of 9, 2, 7, 4, 5 is",
    [
     "7",
     "5.4",
     "4",
     "5"
    ],
    3,
    "In order: 2, 4, 5, 7, 9."
   ],
   [
    "Σfᵢ for the frequencies 3, 5, 2 is",
    [
     "30",
     "10",
     "3",
     "5"
    ],
    1,
    "The number of observations."
   ]
  ]
 },
 "origin": {
  "h": [
   "Statistics grew from the tables that states kept of people, land and trade; the word comes from “state”. The name “standard deviation” was introduced by Karl Pearson in 1893.",
   "In India, P. C. Mahalanobis founded the Indian Statistical Institute in 1931. It became known for its large sample surveys, which ask a few people in order to learn about very many."
  ],
  "use": [
   "A factory checks by the standard deviation whether its machines stay exact.",
   "A cricket captain may prefer a player with a slightly lower mean score but less spread.",
   "Before a program learns from data, each column is usually shifted and scaled to mean 0 and standard deviation 1."
  ],
  "src": [
   "pearson",
   "mahalanobis"
  ]
 },
 "watch": [
  [
   "$σ² = (Σx²/n) − (Σx/n)$",
   "The mean must be squared: $σ² = Σx²/n − x̄²$."
  ],
  [
   "Adding 5 to every value adds 5 to σ",
   "A shift moves all values together, so σ stays."
  ],
  [
   "The median of 8, 3, 9 is 3",
   "Put the values in order first: 3, 8, 9. It is 8."
  ],
  [
   "$Σ(xᵢ − x̄)$ measures the spread",
   "It is always 0. Use absolute values or squares."
  ],
  [
   "With frequencies, divide by the number of rows",
   "Divide by $N = Σfᵢ$."
  ],
  [
   "The smaller σ is always the more consistent",
   "Only when the means are equal. Otherwise compare σ/mean."
  ]
 ],
 "more": [
  {
   "t": "Comparing sets with different means",
   "p": "The <b>coefficient of variation</b> is $$C.V. = (σ/x̄) × 100%$$ for a mean $x̄ > 0$. It has no unit, so heights and weights can be compared. The smaller C.V. is the more consistent set.",
   "e": "Heights: mean 160 cm, σ = 8 cm, C.V. 5%. Weights: mean 50 kg, σ = 6 kg, C.V. 12%. The weights vary more."
  },
  {
   "t": "Two groups put together",
   "r": [
    "Groups of sizes $n₁, n₂$ with means $m₁, m₂$ and variances $σ₁², σ₂²$ have together the mean $$m = (n₁m₁ + n₂m₂)/(n₁ + n₂)$$ and the variance $$[n₁(σ₁² + d₁²) + n₂(σ₂² + d₂²)]/(n₁ + n₂)$$ where $d₁ = m₁ − m$, $d₂ = m₂ − m$.",
    "In the first group, $Σ(x − m)² = Σ(x − m₁)² + n₁(m₁ − m)²$, because the deviations from $m₁$ add up to 0. This is $n₁(σ₁² + d₁²)$. Add the same for the second group."
   ],
   "e": "If both groups have mean 10, then $d₁ = d₂ = 0$, and the variance is just the mean of the two variances, weighted by size."
  },
  {
   "t": "How far from the mean?",
   "r": [
    "For any data and any $k > 1$, at most the fraction $1/k²$ of the observations is kσ or more away from the mean.",
    "Let p be that fraction. These observations alone add at least $np(kσ)²$ to $Σ(xᵢ − x̄)² = nσ²$. So $pk² ≤ 1$. This is Chebyshev’s inequality."
   ],
   "e": "Mean 60 and σ = 5: at least 3/4 of the marks lie between 50 and 70, whatever the data look like."
  }
 ],
 "mcq": [
  [
   "Every observation is doubled. The variance becomes",
   [
    "the same",
    "twice as large",
    "half as large",
    "four times as large"
   ],
   3,
   "σ doubles, so σ² is multiplied by 4."
  ],
  [
   "The standard deviation is 0 exactly when",
   [
    "the mean is 0",
    "all observations are equal",
    "all observations are 0",
    "the sum is 0"
   ],
   1,
   "Every squared deviation must be 0."
  ],
  [
   "Mean 40, σ = 5. The coefficient of variation is",
   [
    "12.5%",
    "8%",
    "20%",
    "5%"
   ],
   0,
   "$5/40 = 0.125$."
  ],
  [
   "The largest value in a list is replaced by a much larger one. Which number stays the same?",
   [
    "mean",
    "variance",
    "median",
    "range"
   ],
   2,
   "The middle value is not touched (for three or more observations)."
  ],
  [
   "The variance of $2, 4, 6, …, 20$ is",
   [
    "8.25",
    "16.5",
    "99",
    "33"
   ],
   3,
   "$4 × (10² − 1)/12$."
  ],
  [
   "100 observations have mean 50 and σ = 5. Then Σx² is",
   [
    "252500",
    "250000",
    "2525",
    "255000"
   ],
   0,
   "$100(50² + 5²)$."
  ],
  [
   "The variance of 5 observations is 4. The sum of their squared deviations from the mean is",
   [
    "4",
    "20",
    "16",
    "0.8"
   ],
   1,
   "$5 × 4$."
  ],
  [
   "The marks of class A have mean 50 and σ = 10, those of class B mean 80 and σ = 12. Which is more consistent?",
   [
    "A, since 10 < 12",
    "both the same",
    "B, since 15% < 20%",
    "cannot be decided"
   ],
   2,
   "The means differ, so compare the C.V."
  ]
 ],
 "think": [
  {
   "q": "Why are the deviations squared in the variance? What would be lost by simply adding them?",
   "a": "Positive and negative deviations cancel: their sum is always 0. Squares cannot cancel, and they give large deviations more weight."
  },
  {
   "q": "Five people in a room earn about ₹30,000 a month each. A sixth comes in, who earns ₹30 lakh. Which describes the six better, the mean or the median?",
   "a": "The median, which is still about ₹30,000. The mean rises to more than ₹5 lakh, which is far from what anyone in the room earns."
  },
  {
   "q": "Show that for any data the mean deviation about the mean is never more than the standard deviation.",
   "s": [
    "Let $dᵢ = |xᵢ − x̄|$, and let D be their mean, the mean deviation.",
    "The variance of the numbers $dᵢ$ is $(1/n)Σdᵢ² − D² ≥ 0$.",
    "But $(1/n)Σdᵢ² = σ²$. So $σ² ≥ D²$, and $σ ≥ D$."
   ]
  },
  {
   "q": "Two sets of five numbers have the same mean and the same standard deviation. Must they be the same set? Give an example.",
   "a": "No. $1, 1, 1, 1, 6$ and $−2, 3, 3, 3, 3$ both have mean 2 and variance 4. Their shapes are mirror images. Always draw the data too."
  }
 ],
 "hard": [
  {
   "q": "40 students have mean mark 55 and σ = 4; another 60 have mean 60 and σ = 6. Find the mean and the standard deviation of all 100.",
   "s": [
    "$m = (2200 + 3600)/100 = 58$, so $d₁ = −3$, $d₂ = 2$.",
    "Variance: $[40(16 + 9) + 60(36 + 4)]/100 = (1000 + 2400)/100 = 34$.",
    "$σ = √34 ≈ 5.83$."
   ]
  },
  {
   "q": "For 20 observations, $Σ(xᵢ − 10) = 10$ and $Σ(xᵢ − 10)² = 85$. Find the mean and the standard deviation.",
   "s": [
    "Let $yᵢ = xᵢ − 10$: $ȳ = 0.5$, so $x̄ = 10.5$.",
    "A shift does not change the variance: $σ² = 85/20 − 0.25 = 4$.",
    "$σ = 2$."
   ]
  },
  {
   "q": "Ten observations have mean 12 and variance 9. One of them, 21, is removed. Find the mean and the variance of the other nine. What do you discover?",
   "s": [
    "$Σx = 120$ and $Σx² = 10(144 + 9) = 1530$.",
    "Left: $Σx = 99$, mean 11; $Σx² = 1530 − 441 = 1089$, and $1089/9 = 121$.",
    "The variance is $121 − 121 = 0$: all nine others are equal to 11."
   ]
  },
  {
   "q": "In a list of 0s and 1s the fraction p are 1s. Find the mean and the variance. For which p is the variance greatest?",
   "s": [
    "The mean is p. As $0² = 0$ and $1² = 1$, the mean of the squares is p too.",
    "$σ² = p − p² = p(1 − p)$.",
    "$p(1 − p) = 1/4 − (p − 1/2)²$: greatest for $p = 1/2$, where $σ² = 1/4$."
   ]
  },
  {
   "q": "Show that the standard deviation is never more than half the range.",
   "s": [
    "Let m be the point halfway between the least and the greatest value, and R the range. Every $|xᵢ − m| ≤ R/2$.",
    "$Σ(xᵢ − a)²$ is least for $a = x̄$. So $σ² ≤ (1/n)Σ(xᵢ − m)² ≤ R²/4$.",
    "$σ ≤ R/2$."
   ]
  },
  {
   "q": "The mean of 100 marks is 45 and σ = 6. At least how many marks lie strictly between 27 and 63?",
   "s": [
    "27 and 63 are 18 away from the mean, that is 3σ.",
    "At most $1/9$ of the marks are 3σ or more away: at most 11, since $100/9 ≈ 11.1$.",
    "At least 89 marks lie strictly between."
   ]
  }
 ],
 "code": [
  {
   "q": "Write functions for the mean and the standard deviation from their definitions, and use them on two players’ scores.",
   "code": "def mean(x):\n    return sum(x) / len(x)\ndef sd(x):\n    m = mean(x)\n    return mean([(v - m)**2 for v in x])**0.5\n\nA = [45, 50, 55, 48, 52]\nB = [10, 95, 40, 5, 110]\nfor s in (A, B):\n    print(mean(s), round(sd(s), 2))",
   "out": "50.0 3.41\n52.0 43.2"
  },
  {
   "q": "Python’s library has two functions. Why do they give different answers, and which is the σ of this chapter?",
   "show": "import statistics as st\nx = [6, 8, 10, 12, 14]\nprint(round(st.pstdev(x), 4),\n      round(st.stdev(x), 4))",
   "note": "<code>pstdev</code> divides by n, as here. <code>stdev</code> divides by $n − 1$, which is used when the data are only a sample from something larger.",
   "out": "2.8284 3.1623"
  },
  {
   "q": "Scale the data 6, 8, 10, 12, 14 to mean 0 and standard deviation 1.",
   "code": "x = [6, 8, 10, 12, 14]\nm = sum(x) / 5\ns = (sum((v - m)**2 for v in x) / 5)**0.5\nz = [round((v - m) / s, 3) for v in x]\nprint(m, round(s, 3), z)",
   "note": "$z = (x − x̄)/σ$ tells how many standard deviations x is above the mean.",
   "out": "10.0 2.828 [-1.414, -0.707, 0.0, 0.707, 1.414]"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   12,
   17,
   20,
   26
  ]
 }
};
