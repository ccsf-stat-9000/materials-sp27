---
title: "Meeting 03: Finding the Unknown"
short_title: Worksheet
downloads:
  - file: ../../exports/meeting03_worksheet_student.pdf
    title: Student worksheet (PDF)
  - file: ../../exports/meeting03_practice_student.pdf
    title: Optional practice (PDF)
---

**Today's goal:** solve one-variable equations that come from statistics questions, and check every answer by substituting it back in.

:::{note} Words to know
:icon: false
- **Variable**: a letter, like $x$, that stands for an unknown number.
- **Solve**: find the value of the variable that makes the equation true.
- **Inverse operation**: the operation that undoes another (subtraction undoes addition; division undoes multiplication).
- **Substitute**: replace the variable with a number to check your answer.
- **Mean** ($\mu$ or $\bar{x}$) and **standard deviation** ($\sigma$ or $s$): the center of a dataset and a typical distance from that center.
- **z-score**: how many standard deviations a value is above (positive) or below (negative) the mean.
:::

# Warm-up

:::{prompt}
:label: m03-warmup
Solve $2x + 5 = 17$. Then substitute your answer back in to check it.
:::

```{raw:typst}
#v(2cm)
```

# Key Ideas

To solve, undo the operations in reverse order, doing the same thing to **both sides**.

**Example 1: The score you need.** Test scores so far are 68, 72, and 81. What score $x$ on the fourth test gives a 75 average?

$$
\frac{68 + 72 + 81 + x}{4} = 75
\quad\Rightarrow\quad
221 + x = 300
\quad\Rightarrow\quad
x = 79
$$

Check: $(221 + 79) \div 4 = 300 \div 4 = 75$.

**Example 2: The z-score formula.** Solving for $x$ gives a formula for the value that has a given z-score.

$$
z = \frac{x - \mu}{\sigma}
\quad\Rightarrow\quad
x = \mu + z\sigma
$$ (eq-x-from-z)

Exam mean 70, standard deviation 8, $z = 1.5$: $x = 70 + 1.5(8) = 82$. In STAT C1000 you will also see this written with $\bar{x}$ and $s$ in place of $\mu$ and $\sigma$.

# Group Activity: Equation Stations

Three stations around the room. Groups rotate every 7 minutes. Rotate roles (reader, calculator, recorder, checker) at each station. The **checker** substitutes every answer back into the equation before the group moves on.

:::{prompt} Station 1: The score you need
:label: m03-station-1
1. Quiz scores so far are 80, 65, 90, and 70. What fifth score gives a 78 average? Write the equation, solve it, and check.
2. **Extension:** In a course, the homework average counts 40% and the final exam counts 60%. Your homework average is 90. What final exam score gives a 75 overall?

   $$
   0.4(90) + 0.6x = 75
   $$
:::

```{raw:typst}
#v(4cm)
```

:::{prompt} Station 2: A line as a model
:label: m03-station-2
A rideshare costs $y = 2.50 + 1.20m$ dollars for a trip of $m$ miles.

1. How many miles can you ride for 14.50 dollars? Solve and check.
2. What do the numbers 2.50 and 1.20 mean in this situation?
:::

```{raw:typst}
#v(4cm)
```

:::{prompt} Station 3: z-scores
:label: m03-station-3
Adult heights in a sample have mean $\mu = 64$ inches and standard deviation $\sigma = 3$ inches.

1. Use [](#eq-x-from-z) to find the height with $z = -2$.
2. Find the height with $z = 0.5$.
3. **Challenge:** A test score of 91 has $z = 2$ when the standard deviation is 6. What is the mean?
:::

```{raw:typst}
#v(4cm)
```

:::{prompt} Check with your calculator
:label: m03-calc
1. **Station 1:** Press `[data]` and type the four quiz scores and your answer into L1, pressing `[enter]` after each. Then press `[2nd]` `[data]` (stat), choose **1-Var Stats**, and find $\bar{x}$. Is it 78?
2. **Station 3:** Check your height for $z = -2$ by evaluating $(x - 64) \div 3$. Use parentheses around $x - 64$. What happens if you leave them out?
:::

```{raw:typst}
#v(2.5cm)
```

# Exit Reflection

:::{prompt} Success strategy
:label: m03-reflection
On a test, when will you check an answer by substitution? Write your plan.
:::

```{raw:typst}
#v(2.5cm)
```

Want more practice? Pick up the optional practice sheet. It is not graded.
