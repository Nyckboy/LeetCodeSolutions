// Time:  O(n) — one pass over the array, each Map get/set is O(1) on average.
// Space: O(n) — the log can hold up to n + 1 different balances.

function subarraySum(sales: number[], k: number): number {
  let balance = 0; // running sum (prefix sum) up to today
  let count = 0;   // periods found so far

  const log = new Map<number, number>(); // balance -> times seen
  log.set(0, 1); // balance before day 1 (lets periods start at day 0)

  for (const s of sales) {
    balance += s;
    count += log.get(balance - k) ?? 0; // each earlier (balance - k) = one period ending today
    log.set(balance, (log.get(balance) ?? 0) + 1); // look up BEFORE recording (k = 0 case)
  }
  return count;
}

console.log(subarraySum([1, 2, 3], 3));      // expected 2
console.log(subarraySum([1, -1, 1], 1));     // expected 3
console.log(subarraySum([2, 1], 1));         // expected 1

// Edge cases
console.log(subarraySum([0, 0, 0], 0));      // expected 6 (every period sums to 0: 3 + 2 + 1)
console.log(subarraySum([5], 5));            // expected 1 (single element equal to k)
console.log(subarraySum([5], 3));            // expected 0 (single element not equal to k)
console.log(subarraySum([-1, -1, -1], -2));  // expected 2 (only negatives)
