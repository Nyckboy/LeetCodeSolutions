// Time:  O(n) — one pass, each Map get/set is O(1) on average.
// Space: O(n) — the log can hold up to n + 1 different balances.

// LeetCode 525: length of the LONGEST balanced period (as many 1s as 0s).
function findMaxLength(hours: number[]): number {
  let best = 0;
  let balance = 0; // +1 for a 1, -1 for a 0 → balanced period sums to 0
  const log = new Map<number, number>(); // balance -> FIRST index seen
  log.set(0, -1); // balance 0 "before day 0"

  for (let i = 0; i < hours.length; i++) {
    balance += hours[i] === 1 ? 1 : -1;

    const first = log.get(balance);
    if (first !== undefined) {
      // same balance seen before → everything between is balanced
      best = Math.max(best, i - first);
    } else {
      // first time seeing this balance → remember where (never overwrite)
      log.set(balance, i);
    }
  }
  return best;
}

// Variant ("Balanced Shifts"): COUNT the balanced periods.
// Same as 560 with k = 0: the log stores how many times each balance was seen.
function countBalanced(hours: number[]): number {
  let count = 0;
  let balance = 0;
  const log = new Map<number, number>(); // balance -> times seen
  log.set(0, 1);

  for (const hour of hours) {
    balance += hour === 1 ? 1 : -1;
    count += log.get(balance) ?? 0;
    log.set(balance, (log.get(balance) ?? 0) + 1);
  }
  return count;
}

console.log(findMaxLength([0, 1]));              // expected 2
console.log(findMaxLength([0, 1, 0]));           // expected 2
console.log(findMaxLength([1, 1, 0, 1, 0, 0]));  // expected 6
console.log(findMaxLength([1, 1, 1]));           // expected 0
console.log(findMaxLength([0, 1, 0, 1]));        // expected 4

console.log(countBalanced([0, 1]));              // expected 1
console.log(countBalanced([0, 1, 0]));           // expected 2
console.log(countBalanced([0, 1, 0, 1]));        // expected 4
console.log(countBalanced([1, 1, 0, 1, 0, 0]));  // expected 5
console.log(countBalanced([1, 1, 1]));           // expected 0
