---
title: "Meeting 02: Operations Inside Statistics Formulas"
short_title: Worksheet
downloads:
  - file: ../../exports/meeting02_worksheet_student.pdf
    title: Student worksheet (PDF)
  - file: ../../exports/meeting02_practice_student.pdf
    title: Optional practice (PDF)
---

**Today's goal:** evaluate a multi-step statistics formula in the right order, including negatives, squares, and square roots.

:::{note} Words to know
:icon: false
- **Mean** ($\bar{x}$, read "x-bar"): add the values, then divide by how many values there are ($n$).
- **Deviation**: $x - \bar{x}$, how far one value is from the mean. It can be negative.
- **Square**: a number times itself. $(-3)^2 = (-3)(-3) = 9$.
- **Square root**: $\sqrt{25} = 5$ because $5^2 = 25$.
- **Order of operations**: parentheses, exponents, multiplication and division, addition and subtraction. A fraction bar and a square root sign act like parentheses.
:::

# Warm-up

:::{prompt}
:label: m02-warmup
Evaluate both expressions. Are they the same?

$$
-3^2 \qquad\qquad (-3)^2
$$
:::

```{raw:typst}
#v(1.5cm)
```

# Key Idea

Statistics formulas are built from small steps. Here is the formula for the **sample standard deviation**. You do not need to know what it means today. The goal is to evaluate it in the right order.

$$
s = \sqrt{\frac{\sum (x - \bar{x})^2}{n - 1}}
$$ (eq-sd)

The symbol $\sum$ means "add them all up."

**Worked example:** quiz scores 6, 8, 9, 10, 12. Here $n = 5$ and $\bar{x} = 45/5 = 9$.

| $x$ | $x - \bar{x}$ | $(x - \bar{x})^2$ |
| --- | --- | --- |
| 6 | $-3$ | 9 |
| 8 | $-1$ | 1 |
| 9 | 0 | 0 |
| 10 | 1 | 1 |
| 12 | 3 | 9 |
| **Sum** | **0** | **20** |

Then $20 \div (5 - 1) = 5$ and $s = \sqrt{5} \approx 2.24$. **Built-in check:** the deviations always add to 0. If yours do not, check your mean.

# Group Activity: Deviation Table Relay

Work in groups of 3 or 4. Each person owns one column of the table, then passes the worksheet on. The **checker** confirms the deviations add to 0.

:::{prompt}
:label: m02-table
Commute times (minutes): 12, 15, 20, 25, 28.

1. Find $n$ and $\bar{x}$.
2. Complete the table.
3. Evaluate $s$ using [](#eq-sd). Round to two decimal places.

| $x$ | $x - \bar{x}$ | $(x - \bar{x})^2$ |
| --- | --- | --- |
| 12 |         |         |
| 15 |         |         |
| 20 |         |         |
| 25 |         |         |
| 28 |         |         |
| **Sum** |         |         |
:::

```{raw:typst}
#v(2cm)
```

:::{prompt} Calculator traps
:label: m02-traps
1. Evaluate $\sqrt{178 \div 4}$ and $\sqrt{178} \div 4$. Are they the same? Which one matches [](#eq-sd)?
2. Type `-8^2` into your calculator **without** parentheses. What does it show? Then type `(-8)^2`.
:::

```{raw:typst}
#v(3cm)
```

:::{prompt} Estimate first
:label: m02-estimate
Without calculating, would you guess $s$ for the commute times is closer to 1, 7, or 20 minutes? Use your table to explain.
:::

```{raw:typst}
#v(2.5cm)
```

:::{prompt} Optional: check with technology
:label: m02-tech
Check your work for the commute times with a spreadsheet or with Python (the language used in MATH 108). What does each one give for $s$?

Spreadsheet, with the commute times in cells B2 to B6:

```text
C2:  =(B2-AVERAGE($B$2:$B$6))^2      then fill down to C6
C7:  =SQRT(SUM(C2:C6)/(COUNT(B2:B6)-1))
Built-in check:  =STDEV.S(B2:B6)
```

Python:

```{code} python
times = [12, 15, 20, 25, 28]
mean = sum(times) / len(times)
squared = [(x - mean) ** 2 for x in times]
s = (sum(squared) / (len(times) - 1)) ** 0.5
print(mean, sum(squared), round(s, 2))
```
:::

```{raw:typst}
#v(1.5cm)
```

# Exit Reflection

:::{prompt} Success strategy
:label: m02-reflection
Write one habit you will use to check calculator work.
:::

```{raw:typst}
#v(2.5cm)
```

Want more practice? Pick up the optional practice sheet. It is not graded.
