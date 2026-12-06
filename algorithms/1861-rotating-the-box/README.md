# 1861. Rotating the Box

**Difficulty:** Medium

> Solved as a CodeSignal-style Q3 variant (BCG X prep): "Falling Boxes". This solves the **gravity** part of 1861. The full LeetCode problem also rotates the box 90° first. That's a TODO.

## Description

You get a grid where each cell is `'#'` (box), `'*'` (obstacle, never moves) or `'.'` (empty).
Turn on gravity: every box falls straight down until it hits the bottom, an obstacle, or a box that already landed. Return the grid.

```
Input:   # . #        Output:  . . #
         . . *                 # . *
         # . .                 # . .

Input (1 column):  # # . * .   →   . # # * .   (boxes land ON TOP of the obstacle)
```

## Constraints

* `1 <= rows, cols <= 100`
* every cell is `'#'`, `'*'` or `'.'`

## Approach

**1. Understand:** gravity never moves a box sideways, so each column is independent. Obstacles split a column into separate "floors".

**2. Brute force:** repeat passes, moving each box down one cell, until nothing moves. O(R² · C).

**3. Bottleneck:** boxes move one cell at a time. Scanning top → bottom also fails: a box sees the box under it, which hasn't fallen yet.

**4. Final plan:** for each column, scan **bottom → top** with a `land` pointer (where the next box lands). Obstacle → `land = r − 1`. Box → clear its cell, put it at `land`, `land--`. One pass per column.

## Complexity

* **Time:** O(R·C): each cell is visited once, which is linear in the number of cells (say "O(R·C)", not "O(n²)").
* **Space:** O(1) extra: the grid is modified in place.

## Notes

* **My bug:** I swapped the loop bounds (`c < grid.length`, `r = grid[0].length − 1`) on autopilot. Square grids passed and non-square ones failed. Fix: name `rows` and `cols` first, and **always test a non-square grid**.
* `grid[r][c]`: row first, then column. `grid.length` = rows, `grid[0].length` = cols.
* **Clear, then place:** if the box is already at `land`, place → clear would erase it.
* An obstacle in the top row makes `land = −1`. That's safe, because the loop ends before any box could use it.
* The input is modified in place. That's fine for CodeSignal, but mention it in an interview (or copy first).
