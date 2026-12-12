/* Chapter 3: before you begin, origins, watch out, multiple choice, reasoning, going further, challenge, coding */
window.INTMATH_X = {
 "n": 3,
 "ready": {
  "know": [
   "The theorem of Pythagoras",
   "sin, cos and tan as ratios in a right triangle",
   "Coordinates and the four quadrants"
  ],
  "q": [
   [
    "In a right triangle with sides 3, 4, 5, the sine of the angle opposite 3 is",
    [
     "3/4",
     "3/5",
     "4/5",
     "5/3"
    ],
    1,
    "Opposite side over hypotenuse."
   ],
   [
    "sin 30° + cos 60° is",
    [
     "1",
     "√3",
     "1/2",
     "√3/2"
    ],
    0,
    "$1/2 + 1/2$."
   ],
   [
    "The point (−3, 2) lies in quadrant",
    [
     "I",
     "III",
     "IV",
     "II"
    ],
    3,
    "x is negative, y positive."
   ]
  ]
 },
 "origin": {
  "h": [
   "Trigonometry began with astronomy. Greek astronomers used tables of the chords of a circle. Indian astronomers changed to the half-chord, and Aryabhata (born 476) gave a table of its values. That half-chord is our sine.",
   "Its Sanskrit name, jya, was taken into Arabic by its sound only. It was later read as the Arabic word for a fold, and translated into Latin as sinus. Our word sine comes from that."
  ],
  "use": [
   "Sound, light and alternating current are described by sine waves.",
   "A phone finds its place from distances and angles to satellites.",
   "A game turns a picture on the screen with the formulas for $cos(x + y)$ and $sin(x + y)$."
  ],
  "src": [
   "trig",
   "aryabhata"
  ]
 },
 "watch": [
  [
   "$sin(x + y) = sin x + sin y$",
   "Try $x = y = 90°$: the left side is 0, the right side 2."
  ],
  [
   "$sin 2x = 2 sin x$",
   "$sin 2x = 2 sin x cos x$."
  ],
  [
   "$l = rθ$ with θ in degrees",
   "Change θ to radians first."
  ],
  [
   "$√(1 − sin²x) = cos x$",
   "It is $|cos x|$. The sign depends on the quadrant."
  ],
  [
   "$sin x = 1/2$ gives only $x = 30°$",
   "So does 150°, and each can be increased by full turns."
  ],
  [
   "Cancelling $sin x$ in $sin 2x = sin x$",
   "This loses the solutions with $sin x = 0$. Take it out as a factor."
  ]
 ],
 "more": [
  {
   "t": "All solutions of an equation",
   "p": "Sine and cosine repeat, so an equation in them has infinitely many solutions. Here n is any integer.",
   "r": [
    "$$sin x = sin a ⇔ x = nπ + (−1)ⁿa$$ $$cos x = cos a ⇔ x = 2nπ ± a$$ $$tan x = tan a ⇔ x = nπ + a$$",
    "$sin x − sin a = 2 cos((x + a)/2) sin((x − a)/2) = 0$ gives $x = (2k + 1)π − a$ or $x = 2kπ + a$. Together these are $nπ + (−1)ⁿa$. The cosine is done in the same way, and $tan x = tan a$ means $sin(x − a) = 0$."
   ],
   "e": "$2 cos x = 1$ means $cos x = cos(π/3)$, so $x = 2nπ ± π/3$."
  },
  {
   "t": "a cos x + b sin x as one wave",
   "r": [
    "$$a cos x + b sin x = R cos(x − α), R = √(a² + b²)$$ Its greatest value is R and its least −R.",
    "$(a/R, b/R)$ is a point of the unit circle, so $a = R cos α$ and $b = R sin α$ for some α. Then $a cos x + b sin x = R(cos α cos x + sin α sin x)$."
   ],
   "e": "$5 cos x + 12 sin x$ lies between −13 and 13."
  },
  {
   "t": "Any triangle",
   "p": "Let a, b, c be the sides opposite the angles A, B, C.",
   "r": [
    "$$a/sin A = b/sin B = c/sin C$$ $$a² = b² + c² − 2bc cos A$$",
    "The height from C is $b sin A$, and also $a sin B$: this gives the first. Put A at the origin and B at (c, 0). Then C is $(b cos A, b sin A)$, and $a² = (b cos A − c)² + (b sin A)²$ gives the second."
   ],
   "e": "Sides 5 and 8 with 60° between them: $a² = 25 + 64 − 40 = 49$, so $a = 7$."
  }
 ],
 "mcq": [
  [
   "The angle between the hands of a clock at 3:30 is",
   [
    "90°",
    "75°",
    "105°",
    "60°"
   ],
   1,
   "The hour hand is at 105°, the minute hand at 180°."
  ],
  [
   "The least value of $sin x cos x$ is",
   [
    "$−1$",
    "$0$",
    "$−1/4$",
    "$−1/2$"
   ],
   3,
   "$sin x cos x = (sin 2x)/2$."
  ],
  [
   "$cos 1° · cos 2° · cos 3° · … · cos 179°$ is",
   [
    "0",
    "1",
    "−1",
    "$1/2¹⁷⁹$"
   ],
   0,
   "One factor is $cos 90° = 0$."
  ],
  [
   "If $sin x + cosec x = 2$, then $sin⁹x + cosec⁹x$ is",
   [
    "1",
    "9",
    "2",
    "2⁹"
   ],
   2,
   "$(sin x − 1)² = 0$, so $sin x = 1$."
  ],
  [
   "The period of $|sin x|$ is",
   [
    "$2π$",
    "$π$",
    "$π/2$",
    "$4π$"
   ],
   1,
   "$|sin(x + π)| = |−sin x|$."
  ],
  [
   "In $[0, 2π]$, $2 cos²x + 3 sin x = 0$ has how many solutions?",
   [
    "1",
    "3",
    "4",
    "2"
   ],
   3,
   "$2 sin²x − 3 sin x − 2 = 0$ gives $sin x = −1/2$: two values."
  ],
  [
   "$tan 20° + tan 25° + tan 20° tan 25°$ is",
   [
    "1",
    "√3",
    "0",
    "1/√3"
   ],
   0,
   "Expand $tan(20° + 25°) = 1$."
  ],
  [
   "Which of these is largest?",
   [
    "sin 1°",
    "sin 1",
    "sin 2°",
    "sin 0.5"
   ],
   1,
   "1 radian is about 57°."
  ]
 ],
 "think": [
  {
   "q": "Can $sin x = (a² + 1)/(2a)$ for a real number $a ≠ 0$? For which a?",
   "a": "By $(a − 1)² ≥ 0$, $a² + 1 ≥ 2a$, so for $a > 0$ the right side is at least 1. It equals 1 only for $a = 1$. For $a < 0$ it is at most −1, with equality at $a = −1$. So only $a = ±1$."
  },
  {
   "q": "Explain from the unit circle why $cos(−x) = cos x$ but $sin(−x) = −sin x$.",
   "a": "The points at angles x and −x are reflections of each other in the x-axis. A reflection in the x-axis keeps the x-coordinate and changes the sign of the y-coordinate."
  },
  {
   "q": "Prove that in a triangle ABC, $tan A + tan B + tan C = tan A tan B tan C$ (no right angle).",
   "s": [
    "$A + B = π − C$, so $tan(A + B) = −tan C$.",
    "$(tan A + tan B)/(1 − tan A tan B) = −tan C$.",
    "Multiply out: $tan A + tan B = −tan C + tan A tan B tan C$."
   ]
  },
  {
   "q": "Why is 1 radian the same angle in a small circle and in a large one?",
   "a": "A radian is the ratio of arc to radius. If the radius is made k times as long, the arc for the same angle is also k times as long, so the ratio stays."
  }
 ],
 "hard": [
  {
   "q": "Solve $sin 2x = cos x$.",
   "s": [
    "$2 sin x cos x − cos x = cos x (2 sin x − 1) = 0$.",
    "$cos x = 0$: $x = (2n + 1)π/2$.",
    "$sin x = 1/2$: $x = nπ + (−1)ⁿπ/6$."
   ]
  },
  {
   "q": "Solve $√3 cos x + sin x = 1$.",
   "s": [
    "$R = 2$: $2 cos(x − π/6) = 1$.",
    "$cos(x − π/6) = cos(π/3)$, so $x − π/6 = 2nπ ± π/3$.",
    "$x = 2nπ + π/2$ or $x = 2nπ − π/6$."
   ]
  },
  {
   "q": "Find the exact value of sin 18°.",
   "s": [
    "Let $x = 18°$. Then $5x = 90°$, so $sin 2x = sin(90° − 3x) = cos 3x$.",
    "$2 sin x cos x = 4 cos³x − 3 cos x$. Divide by $cos x ≠ 0$: $2 sin x = 4 cos²x − 3 = 1 − 4 sin²x$.",
    "$4 sin²x + 2 sin x − 1 = 0$, and $sin x > 0$: $sin 18° = (√5 − 1)/4$."
   ]
  },
  {
   "q": "Prove that $cos(π/7) cos(2π/7) cos(3π/7) = 1/8$.",
   "s": [
    "$cos(3π/7) = −cos(4π/7)$. Let $a = π/7$ and $P = cos a cos 2a cos 4a$.",
    "Multiply by $8 sin a$ and use $2 sin t cos t = sin 2t$ three times: $8P sin a = sin 8a$.",
    "$sin(8π/7) = −sin(π/7)$, so $P = −1/8$, and the product asked for is $−P = 1/8$."
   ]
  },
  {
   "q": "Find the greatest and the least value of $sin⁶x + cos⁶x$.",
   "s": [
    "With $s = sin²x$ and $c = cos²x$: $s³ + c³ = (s + c)³ − 3sc(s + c) = 1 − 3sc$.",
    "$sc = (sin²2x)/4$, so the value is $1 − (3/4) sin²2x$.",
    "Greatest 1, least $1/4$."
   ]
  },
  {
   "q": "From a point on level ground the top of a tower is seen at an angle of 30°. After walking 40 m towards it, the angle is 60°. How high is the tower?",
   "s": [
    "Let h be the height. The distances are $h/tan 30° = h√3$ and $h/tan 60° = h/√3$.",
    "$h√3 − h/√3 = 2h/√3 = 40$.",
    "$h = 20√3$, about 34.6 m."
   ]
  }
 ],
 "code": [
  {
   "q": "A student writes this to find sin 30° and is surprised. What went wrong?",
   "show": "import math\nprint(round(math.sin(30), 3))\nprint(round(math.sin(math.radians(30)), 3))",
   "note": "<code>math.sin</code> takes the angle in radians. The first line is the sine of 30 radians.",
   "out": "-0.988\n0.5"
  },
  {
   "q": "Find all whole degrees x from 0 to 360 with sin 2x = cos x.",
   "code": "from math import sin, cos, radians\nfor d in range(361):\n    x = radians(d)\n    if abs(sin(2*x) - cos(x)) < 1e-9:\n        print(d)",
   "note": "Computed values are not exact, so test whether the difference is very small, never whether it is 0.",
   "out": "30\n90\n150\n270"
  }
 ],
 "cuts": {
  "flow": [
   0,
   7,
   13,
   18,
   22,
   28
  ]
 }
};
