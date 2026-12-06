// ── Map ──
const m = new Map<string, number>();
m.set("a", 1);                       // add / overwrite
m.get("a");                          // 1 (undefined if missing)
m.has("a");                          // true
m.get("x") ?? 0;                     // default if missing
m.set("a", (m.get("a") ?? 0) + 1);   // increment (counter pattern)

for (const [key, value] of m) { }    // loop: key, value
m.forEach((value, key) => { });      // ⚠️ value FIRST
m.size;                              // number of entries

// ── Strings ──
"ADD apple 5".split(" ");            // ["ADD","apple","5"]  split on spaces
"abc".split("");                     // ["a","b","c"]       split into chars
s[i];                                // char at i (undefined if out of range)
let out = ""; out += "a" + 3;        // "a3" (number becomes text)
Number("5");                         // 5
[..."abc"].reverse().join("");       // "cba"

// ── Arrays ──
arr.sort((a, b) => a - b);           // ⚠️ numbers: ALWAYS pass this
                                     // [10, 9, 1].sort() → [1, 10, 9] (sorted as text!)

// ── Traps hit today ──
// value++  → returns old value; use value + 1
// a ?? 0 + 1  → means a ?? 1; write (a ?? 0) + 1
// !x  → true for 0 too; use m.has(k) to check existence
// ==  → use ===