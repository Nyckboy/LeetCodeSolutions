# 729. My Calendar I

**Difficulty:** Medium

> Solved as a harder CodeSignal-style variant (prep): all requests come as one array and `n` goes up to `10^5`.
> On LeetCode `book()` is called at most 1000 times, so a brute force passes there. Here it doesn't.

## Description

A meeting room receives booking requests one by one. Each request is `[start, end)`: it starts at `start` and the room is free again at `end`.
A request is accepted only if it doesn't overlap any booking that was already **accepted**. Rejected requests don't block anything.

Return a boolean for each request: `true` if accepted, `false` otherwise.

```
Input:  [[10,20], [15,25], [20,30], [5,10], [8,12]]
Output: [true, false, true, true, false]
```

## Constraints

* `1 <= n <= 10^5`
* `0 <= start < end <= 10^9`

## Approach

**1. Understand**
Two bookings `[a, b)` and `[c, d)` do **not** overlap if `d <= a` (new one is before) or `c >= b` (new one is after).
Negating it (De Morgan): **overlap ⇔ `c < b && d > a`**.
Edge cases: touching bookings (`[10,20)` and `[20,30)`) are allowed; a new booking can fully contain an old one.

**2. Brute force**
For every request, compare it with every accepted booking → **O(n²)**.
With `n = 10^5` that's ~10^10 operations → too slow.

**3. Bottleneck**
Accepted bookings never overlap each other, so sorted by start they're also sorted by end.
A new request `[c, d)` can only collide with its two neighbours:
* **prev**: the booking with the largest start `<= c` → overlaps if `prev.end > c`
* **next**: the booking with the smallest start `>= c` → overlaps if `next.start < d`

**4. Final plan**
Keep accepted bookings in a `TreeMap<start, end>` (balanced BST: search and insert are O(log n)).
For each request: `floorEntry(c)` and `ceilingEntry(c)` → check both (handling `null`) → if neither overlaps, `put(c, d)` and accept.

## Complexity

* **Time:** O(n log n): n requests × O(log n) TreeMap operations.
* **Space:** O(n): up to n bookings in the TreeMap + the result array.
