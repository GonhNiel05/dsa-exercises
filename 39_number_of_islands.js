/**
 * Problem: 39. Number of Islands
 * Link: https://leetcode.com/problems/number-of-islands/
 * Guessed Category: DFS / BFS / Matrix
 *
 * Idea & Dry Run:
 * - Duyệt từng ô (r, c) trong lưới grid.
 * - Mỗi khi gặp ô đất '1', tăng biến đếm islands lên 1 và gọi DFS đánh chìm ('0') toàn bộ các ô '1'
 *   liên thông theo 4 hướng (lên, xuống, trái, phải) để không đếm lặp cùng một hòn đảo.
 */

// Approach 1: DFS Sink Island
// Time Complexity: O(m * n) | Space Complexity: O(m * n)
/**
 * @param {character[][]} grid
 * @return {number}
 */
var numIslands = function (grid) {
  if (!grid || grid.length === 0) return 0;

  const rows = grid.length;
  const cols = grid[0].length;
  let islands = 0;

  function dfs(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== "1") {
      return;
    }
    grid[r][c] = "0";
    dfs(r - 1, c);
    dfs(r + 1, c);
    dfs(r, c - 1);
    dfs(r, c + 1);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") {
        islands++;
        dfs(r, c);
      }
    }
  }

  return islands;
};