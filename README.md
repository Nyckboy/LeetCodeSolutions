# 🚀 LeetCode Solutions

A collection of my LeetCode solutions in **Java** and **JavaScript**, created to track my progress in Data Structures and Algorithms. 

The repository focuses on:
* **Clean Code:** Solutions are written to be readable and maintainable.
* **Efficiency:** Time and Space complexity analysis included for each problem.
* **Automation:** Contains custom shell/PowerShell scripts to streamline the folder creation process.

## 📂 Structure
Each problem is located in its own directory (e.g., `1-two-sum/`) containing:
1.  `README.md`: Problem description and constraints.
2.  `Solution.js`: The working code with complexity notes.

## 🛠️ Usage
This repo uses a custom script to generate boilerplate code.
### 1. Create a New Problem
Generates the folder structure, `README.md`, and solution file for a new LeetCode problem.
```bash
# Usage: ./new.sh <Problem ID> "<Problem Title>"
./new.sh 1 "Two Sum"
```
### 2. Sync & Push
Since the GitHub Action updates the README automatically, the remote repo is often ahead of local. Use this script to safely pull (rebase), stage, commit, and push in one command.
```bash
# Usage: ./push.sh "<Commit Message>"
./push.sh "feat: add solution for 1-two-sum"
```

## Solutions

### Algorithms

<!-- SOL_TABLE_START_ALGO -->

| # | Title | Solution | Difficulty |
|---|---|---|---|
| 1 | [Two Sum](./algorithms/1-two-sum) | [JS](./algorithms/1-two-sum/Solution.js) | Easy |
| 2 | [Add Two Numbers](./algorithms/2-add-two-numbers) | [JS](./algorithms/2-add-two-numbers/Solution.js) | Medium |
| 3 | [Longest Substring Without Repeating Characters](./algorithms/3-longest-substring-without-repeating-characters) | [JS](./algorithms/3-longest-substring-without-repeating-characters/Solution.js) | Medium |
| 7 | [Reverse Integer](./algorithms/7-reverse-integer) | [JS](./algorithms/7-reverse-integer/Solution.js) | Medium |
| 8 | [String To Integer (Atoi)](./algorithms/8-string-to-integer-(atoi)) | [JS](./algorithms/8-string-to-integer-(atoi)/Solution.js) | Medium |
| 11 | [Container With Most Water](./algorithms/11-container-with-most-water) | [JS](./algorithms/11-container-with-most-water/Solution.js) | Medium |
| 12 | [Integer To Roman](./algorithms/12-integer-to-roman) | [JS](./algorithms/12-integer-to-roman/Solution.js) | Medium |
| 14 | [Longest Common Prefix](./algorithms/14-longest-common-prefix) | [JS](./algorithms/14-longest-common-prefix/Solution.js) | Easy |
| 15 | [3Sum](./algorithms/15-3sum) | [JS](./algorithms/15-3sum/Solution.js) | Medium |
| 17 | [Letter Combinations Of A Phone Number](./algorithms/17-letter-combinations-of-a-phone-number) | [JS](./algorithms/17-letter-combinations-of-a-phone-number/Solution.js) | Medium |
| 20 | [Valid Parentheses](./algorithms/20-valid-parentheses) | [JS](./algorithms/20-valid-parentheses/Solution.js) | Easy |
| 21 | [Merge Two Sorted Lists](./algorithms/21-merge-two-sorted-lists) | [JS](./algorithms/21-merge-two-sorted-lists/Solution.js) | Easy |
| 26 | [Remove Duplicates From Sorted Array](./algorithms/26-remove-duplicates-from-sorted-array) | [JS](./algorithms/26-remove-duplicates-from-sorted-array/Solution.js) | Easy |
| 27 | [Remove Element](./algorithms/27-remove-element) | [JS](./algorithms/27-remove-element/Solution.js) | Easy |
| 28 | [Find The Index Of The First Occurrence In A String](./algorithms/28-find-the-index-of-the-first-occurrence-in-a-string) | [JS](./algorithms/28-find-the-index-of-the-first-occurrence-in-a-string/Solution.js) | Easy |
| 35 | [Search Insert Position](./algorithms/35-search-insert-position) | [JS](./algorithms/35-search-insert-position/Solution.js) | Easy |
| 53 | [Maximum Subarray](./algorithms/53-maximum-subarray) | [Go](./algorithms/53-maximum-subarray/Solution.go) | Medium |
| 57 | [Insert Interval](./algorithms/57-insert-interval) | [Go](./algorithms/57-insert-interval/Solution.go) | Medium |
| 67 | [Add Binary](./algorithms/67-add-binary) | [Go](./algorithms/67-add-binary/Solution.go) | Easy |
| 70 | [Climbing Stairs](./algorithms/70-climbing-stairs) | [JS](./algorithms/70-climbing-stairs/Solution.js) | Easy |
| 98 | [Validate Binary Search Tree](./algorithms/98-validate-binary-search-tree) | [Go](./algorithms/98-validate-binary-search-tree/Solution.go) | Medium |
| 102 | [Binary Tree Level Order Traversal](./algorithms/102-binary-tree-level-order-traversal) | [Go](./algorithms/102-binary-tree-level-order-traversal/Solution.go) | Medium |
| 104 | [Maximum Depth Of Binary Tree](./algorithms/104-maximum-depth-of-binary-tree) | [Go](./algorithms/104-maximum-depth-of-binary-tree/Solution.go) | Easy |
| 121 | [Best Time To Buy And Sell Stock](./algorithms/121-best-time-to-buy-and-sell-stock) | [JS](./algorithms/121-best-time-to-buy-and-sell-stock/Solution.js) | Easy |
| 125 | [Valid Palindrome](./algorithms/125-valid-palindrome) | [JS](./algorithms/125-valid-palindrome/Solution.js) | Easy |
| 133 | [Clone Graph](./algorithms/133-clone-graph) | [Go](./algorithms/133-clone-graph/Solution.go) | Medium |
| 141 | [Linked List Cycle](./algorithms/141-linked-list-cycle) | [JS](./algorithms/141-linked-list-cycle/Solution.js) | Easy |
| 150 | [Evaluate Reverse Polish Notation](./algorithms/150-evaluate-reverse-polish-notation) | [Go](./algorithms/150-evaluate-reverse-polish-notation/Solution.go) | Medium |
| 155 | [Min Stack](./algorithms/155-min-stack) | [Go](./algorithms/155-min-stack/Solution.go) | Medium |
| 169 | [Majority Element](./algorithms/169-majority-element) | [Go](./algorithms/169-majority-element/Solution.go) | Easy |
| 200 | [Number Of Islands](./algorithms/200-number-of-islands) | [Go](./algorithms/200-number-of-islands/Solution.go) | Medium |
| 206 | [Reverse Linked List](./algorithms/206-reverse-linked-list) | [Go](./algorithms/206-reverse-linked-list/Solution.go) | Easy |
| 207 | [Course Schedule](./algorithms/207-course-schedule) | [Go](./algorithms/207-course-schedule/Solution.go) | Medium |
| 208 | [Implement Trie (Prefix Tree)](./algorithms/208-implement-trie-(prefix-tree)) | [Go](./algorithms/208-implement-trie-(prefix-tree)/Solution.go) | Medium |
| 217 | [Contains Duplicate](./algorithms/217-contains-duplicate) | [Go](./algorithms/217-contains-duplicate/Solution.go) | Easy |
| 226 | [Invert Binary Tree](./algorithms/226-invert-binary-tree) | [JS](./algorithms/226-invert-binary-tree/Solution.js) | Easy |
| 232 | [Implement Queue Using Stacks](./algorithms/232-implement-queue-using-stacks) | [JS](./algorithms/232-implement-queue-using-stacks/Solution.js) | Easy |
| 235 | [Lowest Common Ancestor Of A Binary Search Tree](./algorithms/235-lowest-common-ancestor-of-a-binary-search-tree) | [JS](./algorithms/235-lowest-common-ancestor-of-a-binary-search-tree/Solution.js) | Medium |
| 238 | [Product Of Array Except Self](./algorithms/238-product-of-array-except-self) | [Go](./algorithms/238-product-of-array-except-self/Solution.go) | Medium |
| 242 | [Valid Anagram](./algorithms/242-valid-anagram) | [JS](./algorithms/242-valid-anagram/Solution.js) | Easy |
| 278 | [First Bad Version](./algorithms/278-first-bad-version) | [JS](./algorithms/278-first-bad-version/Solution.js) | Easy |
| 322 | [Coin Change](./algorithms/322-coin-change) | [Go](./algorithms/322-coin-change/Solution.go) | Medium |
| 383 | [Ransom Note](./algorithms/383-ransom-note) | [JS](./algorithms/383-ransom-note/Solution.js) | Easy |
| 409 | [Longest Palindrome](./algorithms/409-longest-palindrome) | [Go](./algorithms/409-longest-palindrome/Solution.go) | Easy |
| 486 | [Predict The Winner](./algorithms/486-predict-the-winner) | [Go](./algorithms/486-predict-the-winner/Solution.go) | Medium |
| 525 | [Contiguous Array](./algorithms/525-contiguous-array) | No Code | Medium |
| 542 | [01 Matrix](./algorithms/542-01-matrix) | [Go](./algorithms/542-01-matrix/Solution.go) | Medium |
| 543 | [Diameter Of Binary Tree](./algorithms/543-diameter-of-binary-tree) | [Go](./algorithms/543-diameter-of-binary-tree/Solution.go) | Easy |
| 560 | [Subarray Sum Equals K](./algorithms/560-subarray-sum-equals-k) | No Code | Medium |
| 704 | [Binary Search](./algorithms/704-binary-search) | [JS](./algorithms/704-binary-search/Solution.js) | Easy |
| 729 | [My Calendar I](./algorithms/729-my-calendar-i) | [Java](./algorithms/729-my-calendar-i/Solution.java) | Medium |
| 733 | [Flood Fill](./algorithms/733-flood-fill) | [JS](./algorithms/733-flood-fill/Solution.js) | Easy |
| 876 | [Middle Of The Linked List](./algorithms/876-middle-of-the-linked-list) | [Go](./algorithms/876-middle-of-the-linked-list/Solution.go) | Easy |
| 930 | [Binary Subarrays With Sum](./algorithms/930-binary-subarrays-with-sum) | No Code | Medium |
| 973 | [K Closest Points To Origin](./algorithms/973-k-closest-points-to-origin) | [Go](./algorithms/973-k-closest-points-to-origin/Solution.go) | Medium |
| 1004 | [Max Consecutive Ones Iii](./algorithms/1004-max-consecutive-ones-iii) | [Java](./algorithms/1004-max-consecutive-ones-iii/Solution.java) | Medium |
| 1200 | [Minimum Absolute Difference](./algorithms/1200-minimum-absolute-difference) | [JS](./algorithms/1200-minimum-absolute-difference/Solution.js) | Easy |
| 1861 | [Rotating The Box](./algorithms/1861-rotating-the-box) | No Code | Medium |

<!-- SOL_TABLE_END_ALGO -->

### Sys-design

<!-- SOL_TABLE_START_SYSDES -->

| # | Title | Solution | Difficulty |
|---|---|---|---|
| 1 | [Lru Cache](./system-design/Q1-lru-cache) | [JS](./system-design/Q1-lru-cache/Solution.js) | Medium |
| 2 | [Lfu Cache](./system-design/Q2-lfu-cache) | [JS](./system-design/Q2-lfu-cache/Solution.js) | Hard |
| 3 | [Kth Largest Element In A Stream](./system-design/Q3-kth-largest-element-in-a-stream) | [JS](./system-design/Q3-kth-largest-element-in-a-stream/Solution.js) | Easy |
| 4 | [Stream Of Characters](./system-design/Q4-stream-of-characters) | [JS](./system-design/Q4-stream-of-characters/Solution.js) | Hard |

<!-- SOL_TABLE_END_SYSDES -->