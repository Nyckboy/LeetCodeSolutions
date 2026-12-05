# 560. Subarray Sum Equals K

**Difficulty:** Medium

> Solved as a CodeSignal-style variant (BCG X prep): "Sales Periods".

## Description

You're given `sales`, the net sales for each day. Values can be **negative** (refunds).
Count how many contiguous periods (subarrays) add up to exactly `k`.

```
Input:  sales = [1, 2, 3], k = 3    →  Output: 2   ([1,2] and [3])
Input:  sales = [1, -1, 1], k = 1   →  Output: 3   ([1], [1,-1,1], [1])
```

**Reframe:** a period's sum = balance at its end − balance just before its start.
So "a period summing to k" = "two balances that differ by k".

## Constraints

* `1 <= n <= 10^5`
* `-10^4 <= sales[i] <= 10^4`
* `-10^7 <= k <= 10^7`

## Approach

**1. Understand:** count every (start, end) pair whose sum is `k`. The length doesn't matter: a period is just a start and an end.

**2. Brute force:** for each end, walk the start backwards and add as you go. O(n²): too slow for n = 10^5.

**3. Bottleneck:** for each end, we re-scan every start. All we really need is: how many earlier balances equal `balance − k`?

**4. Final plan:** prefix sum + HashMap. Keep a running `balance` and a log `balance → times seen`, starting with `{0: 1}`. For each day: update the balance, add `log[balance − k]` to the count, then record the balance.

## Complexity

* **Time:** O(n): one pass, and each map get/set is O(1) on average.
* **Space:** O(n): the log can hold up to n + 1 different balances.

## Notes

* **Why not sliding window?** Negative values mean that growing the window can make the sum go down, so there's no rule for when to shrink it.
* **Look up before recording.** If you record first, with `k = 0` you'd match today's own balance and count an empty period.
* **Start the log with `{0: 1}`.** Without it you miss the periods that start on day 0.
* **Java: return `long`.** All zeros with `k = 0` and n = 10^5 gives n(n+1)/2 ≈ 5·10^9 periods, which is more than `int` can hold. Use `HashMap<Long, Integer>`, `getOrDefault` and `merge`.
* Same pattern: 930 Binary Subarrays With Sum.
