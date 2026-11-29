/**
 * Problem: 7. Island Perimeter
 * Link: https://leetcode.com/problems/island-perimeter/
 * Guessed Category: Array / Matrix / DFS / BFS
 *
 * Idea & Dry Run:
 * - Mỗi ô đất (grid[r][c] === 1) ban đầu có 4 cạnh.
 * - Với mỗi cạnh chung giữa hai ô đất kề nhau (kiểm tra ô trên và ô trái để tránh đếm trùng),
 *   mỗi bên mất 1 cạnh tiếp xúc nên tổng chu vi giảm đi 2.
 */

// Approach 1: Grid Traversal with Shared Edge Deduction
// Time Complexity: O(rows * cols) | Space Complexity: O(1)
/**
 * @param {number[][]} grid
 * @return {number}
 */
var islandPerimeter = function (grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  let perimeter = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 1) {
        perimeter += 4;
        if (r > 0 && grid[r - 1][c] === 1) perimeter -= 2;
        if (c > 0 && grid[r][c - 1] === 1) perimeter -= 2;
      }
    }
  }

  return perimeter;
};