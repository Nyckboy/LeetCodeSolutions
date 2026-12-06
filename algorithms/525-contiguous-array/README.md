# 525. Contiguous Array

**Difficulty:** Medium

> Solved as a CodeSignal-style variant (BCG X prep): "Balanced Shifts". Solved with hints, then rewritten from memory.

## Description

You're given `hours`, where each hour is `1` (a ticket solved) or `0` (none).
A period (contiguous subarray) is **balanced** when it has as many 1s as 0s.
Return the length of the **longest** balanced period.

```
Input:  [0, 1]              →  Output: 2
Input:  [0, 1, 0]           →  Output: 2
Input:  [1, 1, 0, 1, 0, 0]  →  Output: 6
Input:  [1, 1, 1]           →  Output: 0
```

**Reframe:** count +1 for a 1 and −1 for a 0. A balanced period then sums to **0**, so it's the prefix-sum pattern from 560 with k = 0.

## Constraints

* `1 <= n <= 10^5`
* `hours[i]` is `0` or `1`

## Approach

**1. Understand:** find two positions with the same running balance, as far apart as possible. Everything between them cancels out.

**2. Brute force:** try every (start, end) pair and keep a running ±1 sum. O(n²): too slow for n = 10^5.

**3. Bottleneck:** for each end, we re-scan every start. All we need is the **first** index where today's balance appeared.

**4. Final plan:** prefix balance + HashMap `balance → first index seen`, starting with `{0: -1}`. For each index `i`: if the balance was seen before, `best = max(best, i − firstIndex)`. Otherwise record `i`. Never overwrite: the earliest index gives the longest period.

## Complexity

* **Time:** O(n): one pass, and each map get/set is O(1) on average.
* **Space:** O(n): up to n + 1 different balances in the log.

## Notes

**Count vs longest (same balance, different log):**

| | Count (560 / 930 / Balanced Shifts) | Longest (525) |
|---|---|---|
| log stores | how many times seen | **first index** seen |
| start | `{0: 1}` | `{0: -1}` |
| when the balance was seen before | `count += times` | `best = max(best, i − firstIndex)` |
| record | always, +1 | **only the first time** |

* The rule behind all of them: if the balance was **B** right after index **d**, and it's **X** at index **i**, then the period `d+1 … i` sums to **X − B**.
* `{0: -1}` = "balance 0 before index 0", so a balanced period starting at index 0 has length `i − (−1) = i + 1`.
* My mistake: I first tried to guess a formula (`n + finalBalance`). The final balance only tells you the totals, not *where* the balanced stretch is. Follow the rule, don't fit the examples.
* TS: `log.get(x)!` (the non-null assertion) works after a `has` check, but `const first = log.get(x); if (first !== undefined)` is cleaner: one lookup and no `!`.
* `Solution.ts` also has the **count** variant (`countBalanced`).
