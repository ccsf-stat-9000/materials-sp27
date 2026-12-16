---
title: "Meeting 01: Numbers You Already Use"
short_title: Worksheet
downloads:
  - file: ../../exports/meeting01_worksheet_student.pdf
    title: Student worksheet (PDF)
  - file: ../../exports/meeting01_practice_student.pdf
    title: Optional practice (PDF)
---

**Today's goal:** turn survey counts into fractions, decimals, and percents, and work backward from a percent to a count.

**Why this matters.** Throughout statistics and data science you'll find expressions reflecting parts of a whole. In both STAT C1000 and MATH 108, you will summarize data in frequency tables and calculate probabilities, both of which involve determining parts of a whole. In MATH 108, you will also compute the same kind of proportion with code, such as the fraction of rows in a table that meet a condition or the accuracy of a prediction model. Both courses report results as decimals or percents, usually rounded, so moving between forms, and knowing what rounding does to a total, will come up again and again.

# Warm-up

:::{prompt}
:label: m01-warmup
A headline says **60 out of 100** students work while in school. Write this as a fraction, a decimal, and a percent.
:::

```{raw:typst}
#v(3cm)
```

+++ {"page-break": true}

# Instructor Overview

Your instructor will walk through the key idea and examples on these pages. Follow along and fill in the skeleton notes as you go.

:::{note} Words to know
:icon: false
- **Part** and **whole**: the part is the group you are counting; the whole is everyone you counted.
- **Proportion**: part divided by whole, written as a fraction or a decimal.
- **Percent**: "per 100." A proportion times 100%.
- **Simplified fraction**: a fraction whose top and bottom cannot both be divided evenly by any whole number other than 1. For example, $\frac{2}{5}$ is simplified, but $\frac{10}{25}$ is not (both divide by 5).
- **Rounding**: replacing a number with a nearby, simpler one (for example, to two decimal places).
- **Equals ($=$) and approximately equals ($\approx$)**: use $=$ when two values are exactly the same, and $\approx$ when a value has been rounded. For example, $\frac{19}{40} = 0.475$, but $0.475 \approx 0.48$.
:::

## Key Idea

$$
\text{proportion} = \frac{\text{part}}{\text{whole}}
\qquad\qquad
\text{percent} = \text{proportion} \times 100\%
$$ (eq-percent)

Every proportion needs a stated whole. Before you divide, ask: **out of how many?**

:::{tip} On your calculator (TI-30XS MultiView)
:icon: false
```{include} ../../technology/fraction-decimal.md
```

```{include} ../../technology/percent.md
```
:::

+++ {"page-break": true}

## Skeleton Notes

Fill in the blanks as your instructor works through the examples. A class of 25 students was asked, "Where do you study most?"

| Where do you study most? | Count |
| --- | --- |
| Library | 10 |
| Home | 8 |
| Café | 4 |
| Math Lab | 3 |
| **Total** | **25** |

:::{prompt}
:word: Skeleton notes, Parts 1 and 2
:numbered: false
:label: m01-notes-a
**1. Name the whole.** For the Library, the part is \_\_\_\_\_\_\_ and the whole is \_\_\_\_\_\_\_. Before you divide, always ask: out of \_\_\_\_\_\_\_\_\_\_\_\_\_\_?

**2. Three ways to write a share.** Library: $\frac{10}{25}$ = \_\_\_\_\_\_\_ (simplified) = \_\_\_\_\_\_\_ (decimal) = \_\_\_\_\_\_\_ (percent). To simplify a fraction, divide the top and the bottom by the same number. For $\frac{10}{25}$, divide both by \_\_\_\_\_\_\_. A fraction is simplified when no whole number other than \_\_\_\_\_\_\_ divides both the top and the bottom. To change a decimal to a percent, multiply by \_\_\_\_\_\_\_.

*You try:* Home is 8 of 25 = \_\_\_\_\_\_\_ (decimal) = \_\_\_\_\_\_\_ (percent).
:::

:::{prompt}
:word: Skeleton notes, Parts 3 to 5
:numbered: false
:label: m01-notes-b
**3. Rounding to two decimal places.** Look at the \_\_\_\_\_\_\_ decimal place. If it is \_\_\_\_\_\_\_ or more, round up. If it is \_\_\_\_\_\_\_ or less, round down. A rounded value is not exactly equal, so write \_\_\_\_\_\_\_ instead of $=$.

| Decimal | Rounded to 2 places | Up, down, or no change? |
| --- | --- | --- |
| 0.475 | | |
| 0.342 | | |
| 0.25 | | |

**4. Working backward.** part = \_\_\_\_\_\_\_ × whole, and whole = part ÷ \_\_\_\_\_\_\_.

- 20% of the 25 students study with a friend. That is \_\_\_\_\_\_\_ students.
- 6 students is 30% of a class. The class has \_\_\_\_\_\_\_ students. Check: \_\_\_\_\_\_\_\_\_\_\_\_\_\_.

**5. Compare shares, not counts.** Class A: 8 of 25 work = \_\_\_\_\_\_\_. Class B: 15 of 50 work = \_\_\_\_\_\_\_. The larger share is Class \_\_\_\_\_\_\_. When the wholes are different sizes, compare \_\_\_\_\_\_\_\_\_\_\_\_\_\_, not counts.
:::

**My notes and questions:**

```{raw:typst}
#for i in range(2) [#v(0.75cm) #line(length: 100%, stroke: 0.4pt + gray)]
```

+++ {"page-break": true}

# Group Activity: Percent Detective

Work in groups of 3. Everyone writes the work and answers on their own worksheet. Rotate roles after each prompt.

| Role | Job |
| --- | --- |
| Reader | Reads the prompt aloud and asks, "What is the question asking? What is the whole?" before anyone starts. |
| Calculator | Does the calculator work out loud so everyone can follow the keystrokes. |
| Checker | Asks "How do we know?" and checks the answer another way: estimate, work backward, or see that the parts add to the whole. Makes sure everyone's worksheet shows the same answer before the group moves on. |

**Only 2 in your group?** The reader is also the checker. The calculator does not check their own work.

**Instructor check.** When your group finishes Prompt 2, call your instructor over. Each person explains one row of the table to the group while your instructor listens. Your instructor then initials your worksheet for B1 and A3.

A survey of 80 students asked, "How do you usually get to campus?"

| Mode | Count |
| --- | --- |
| Muni | 38 |
| BART | 15 |
| Walk | 10 |
| Car | 12 |
| Bike | 5 |
| **Total** | **80** |

:::{prompt}
:label: m01-table
Complete the table. Simplify each fraction (your calculator can do this for you), then round each decimal to two decimal places in the last column. Use $=$ for exact values and $\approx$ for rounded ones. Add the rounded decimals. Is the total 1? Why or why not?

| Mode | Fraction | Decimal | Percent | Decimal rounded to 2 places |
| --- | --- | --- | --- | --- |
| Muni |         |         |         |         |
| BART |         |         |         |         |
| Walk |         |         |         |         |
| Car |         |         |         |         |
| Bike |         |         |         |         |
| **Total** |         |         |         |         |
:::

```{raw:typst}
#v(1.2cm)
```

**Instructor check:** B1 \_\_\_\_\_\_\_\_\_\_  A3 \_\_\_\_\_\_\_\_\_\_

+++ {"page-break": true}

:::{prompt}
:label: m01-part
In a different class of 40 students, 15% bike to campus. How many students is that?
:::

```{raw:typst}
#v(5cm)
```

:::{prompt}
:label: m01-whole
In another group, 12 students drive, and that is 15% of the group. How many students are in the group?
:::

```{raw:typst}
#v(2.5cm)
```

:::{prompt}
:label: m01-compare
In Group 1, 9 of 20 students take Muni. In Group 2, 38 of 80 students take Muni. Which group has the larger **share** of Muni riders? Show how you know.
:::

```{raw:typst}
#v(3cm)
```

+++ {"page-break": true}

# Exit Ticket

Work on your own. When you finish, tear off this page and hand it in. **Keep the rest of this worksheet** for your notes.

**Name:** \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ **Date:** \_\_\_\_\_\_\_\_\_\_\_\_\_\_

**1. (B1)** In a group of 40 students, 7 walk to campus. Write $\frac{7}{40}$ as a decimal. Then round it to two decimal places. Use $=$ or $\approx$ to write each answer.

```{raw:typst}
#v(4.5cm)
```

**2. (B1)** 9 students is 30% of a class. How many students are in the class? Show how you know.

```{raw:typst}
#v(4.5cm)
```

**3. (A2)** In 2 to 3 sentences, summarize today's main idea. Then write one question you still have.

```{raw:typst}
#v(5cm)
```
