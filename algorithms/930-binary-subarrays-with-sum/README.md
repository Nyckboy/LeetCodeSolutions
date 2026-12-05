# 930. Binary Subarrays With Sum

**Difficulty:** Medium

> Solved as a CodeSignal-style variant (BCG X prep): "Successful Logins".

## Description

You're given `logins`, where each day is `1` (successful login) or `0` (none).
Count the periods (contiguous subarrays) with exactly `goal` successful logins.

```
Input:  logins = [1,0,1,0,1], goal = 2   →  Output: 4
Input:  logins = [0,0,0,0,0], goal = 0   →  Output: 15
```

**Reframe:** the number of 1s in a period = the sum of that period. So this is **560 Subarray Sum Equals K** with `k = goal`.

## Constraints

* `1 <= n <= 3 * 10^4`
* `logins[i]` is `0` or `1`
* `0 <= goal <= n`

## Approach

**1. Understand:** count every (start, end) pair with exactly `goal` ones. Zeros don't change the count, so a period can be stretched over zeros (that's why `[0,0,0,0,0]` gives 15).

**2. Brute force:** for each end, walk the start backwards and count the ones. O(n²).

**3. Bottleneck:** we re-scan every start for each end. All we need is how many earlier balances equal `balance − goal`.

**4. Final plan:** prefix sum + HashMap, exactly like 560. `balance` = number of 1s so far, and the log `balance → times seen` starts at `{0: 1}`. For each day: update, look up `balance − goal`, record.

## Complexity

* **Time:** O(n): one pass, and each map get/set is O(1) on average.
* **Space:** O(n): up to n + 1 different balances in the log.

## Notes

* Bug I had: `log.get(balance - goal) ?? 0 + 1`
  1. Wrong key: when recording, read `balance`, not `balance - goal`.
  2. Precedence: `??` binds weaker than `+`, so `a ?? 0 + 1` means `a ?? 1`. The fix is `(log.get(balance) ?? 0) + 1`.
* Since values are only 0/1, balances are 0..n, so an array of size n + 1 could replace the Map.
* The lesson: a new story ("logins", "sales") can hide a pattern I already know.
