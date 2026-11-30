# 1004. Max Consecutive Ones III

**Difficulty:** Medium

> Solved as a CodeSignal-style variant (BCG X prep): "Server Uptime".

## Description

You're given a server's minute-by-minute log `logs`, where `1` = up and `0` = down.
You can "fix" **at most `k`** down minutes (turn a `0` into a `1`).

Return the length of the longest stretch of consecutive up minutes you can get.

```
Input:  logs = [1,1,0,0,1,1,1,0,1], k = 2   →  Output: 7
Input:  logs = [1,1,0,0,1,1,1,0,1], k = 0   →  Output: 3
```

**Reframe:** find the longest subarray that contains **at most k zeros**.

## Constraints

* `1 <= n <= 10^5`
* `logs[i]` is `0` or `1`
* `0 <= k <= n`

## Approach

<!-- ✍️ Mouad: write these 4 lines yourself, no code -->

**1. Understand:**

**2. Brute force:**

**3. Bottleneck:**

**4. Final plan:**

## Complexity

* **Time:** O(n): `right` moves n times and `left` moves at most n times in total, and neither pointer ever goes back (amortized).
* **Space:** O(1): only `left`, `right`, `zeros` and `best`.

## Notes

* `while` vs `if` when shrinking: with `while` the window is always valid. With `if` it never shrinks, it just slides at its max size ("non-shrinking window"). Both pass here, but `if` only works for max-length problems, so `while` is the safer default.
