// Time:  O(n) — one pass over the array, each Map get/set is O(1) on average.
// Space: O(n) — the log can hold up to n + 1 different balances.

function numSubarraysWithSum(logins: number[], goal: number): number {
  let balance = 0; // number of 1s seen so far (= running sum)
  let count = 0;   // periods found so far

  const log = new Map<number, number>(); // balance -> times seen
  log.set(0, 1); // balance before day 1

  for (const l of logins) {
    balance += l;
    count += log.get(balance - goal) ?? 0; // each earlier (balance - goal) = one period ending today
    log.set(balance, (log.get(balance) ?? 0) + 1);
  }
  return count;
}

console.log(numSubarraysWithSum([1, 0, 1, 0, 1], 2)); // expected 4
console.log(numSubarraysWithSum([0, 0, 0, 0, 0], 0)); // expected 15

// Edge cases
console.log(numSubarraysWithSum([1], 1));             // expected 1 (single day)
console.log(numSubarraysWithSum([0], 0));             // expected 1 (single day, goal 0)
console.log(numSubarraysWithSum([1, 0, 1], 5));       // expected 0 (goal > total ones)
console.log(numSubarraysWithSum([1, 1, 1], 2));       // expected 2 (all ones)
