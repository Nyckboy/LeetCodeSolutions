// Time:  O(R·C) — each cell is visited exactly once (linear in the number of cells).
// Space: O(1) extra — the grid is modified in place; only land, r, c.

// Gravity part of LeetCode 1861 ("Falling Boxes" variant): '#' box, '*' obstacle, '.' empty.
// Every box falls straight down until the bottom, an obstacle, or a landed box.
function solution(grid: string[][]): string[][] {
  const rows = grid.length;
  const cols = grid[0].length;

  for (let c = 0; c < cols; c++) {        // gravity is per column
    let land = rows - 1;                  // where the next box lands
    for (let r = rows - 1; r >= 0; r--) { // bottom → top: lower boxes settle first
      if (grid[r][c] === "*") {
        land = r - 1;                     // new ground just above the obstacle
      } else if (grid[r][c] === "#") {
        grid[r][c] = ".";                 // clear FIRST (the box may already be at land)
        grid[land][c] = "#";
        land--;
      }
    }
  }
  return grid;
}

// helpers: write grids as strings, compare as JSON
const toGrid = (rows: string[]) => rows.map((r) => r.split(""));
const check = (name: string, input: string[], expected: string[]) => {
  const got = solution(toGrid(input)).map((r) => r.join(""));
  const ok = JSON.stringify(got) === JSON.stringify(expected);
  console.log(
    ok ? "✅" : "❌",
    name,
    ok ? "" : `got ${JSON.stringify(got)} expected ${JSON.stringify(expected)}`,
  );
};

check("example 1", ["#.#", "..*", "#.."], ["..#", "#.*", "#.."]);
check("lands on top of obstacle", ["#", "#", ".", "*", "."], [".", "#", "#", "*", "."]);
check("single box", ["#"], ["#"]);
check("single empty", ["."], ["."]);
check("already full", ["##", "##"], ["##", "##"]);
check("box above AND below obstacle", ["#.", "..", "*.", ".#", ".."], ["..", "#.", "*.", "..", ".#"]);
check("box stuck under obstacle on top", ["#*#", ".#.", "...", "*.."], [".*.", "...", "#..", "*##"]);
check("wide grid", ["....", "#..#", "...."], ["....", "....", "#..#"]);
check("obstacle in top row, box under it", ["*", "#"], ["*", "#"]);
