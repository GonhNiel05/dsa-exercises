/**
 * Problem: 25. Rotting Oranges
 * Link: https://leetcode.com/problems/rotting-oranges/
 * Guessed Category: BFS / Matrix / Queue
 *
 * Idea & Dry Run:
 * - Cam thối lây theo từng phút sang 4 hướng kề cận -> mô phỏng lan truyền đồng thời theo từng tầng bằng Multi-source BFS.
 * - Đếm tổng số cam tươi (freshCount) và đưa tọa độ [r, c] của tất cả cam thối ban đầu vào queue.
 * - Mỗi vòng lặp theo kích thước hàng đợi hiện tại tăng minutes lên 1, làm thối các cam tươi kề bên và giảm freshCount.
 * - Kết thúc BFS: nếu freshCount === 0 trả về minutes, ngược lại trả về -1.
 */

// Approach 1: Multi-source BFS
// Time Complexity: O(m * n) | Space Complexity: O(m * n)
/**
 * @param {number[][]} grid
 * @return {number}
 */
var orangesRotting = function (grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const queue = [];
  let freshCount = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) {
        queue.push([r, c]);
      } else if (grid[r][c] === 1) {
        freshCount++;
      }
    }
  }

  if (freshCount === 0) return 0;

  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  let minutes = 0;
  let head = 0;

  while (head < queue.length && freshCount > 0) {
    const levelSize = queue.length - head;
    minutes++;

    for (let i = 0; i < levelSize; i++) {
      const [r, c] = queue[head++];
      for (const [dr, dc] of directions) {
        const nr = r + dr;
        const nc = c + dc;
        if (
          nr >= 0 &&
          nr < rows &&
          nc >= 0 &&
          nc < cols &&
          grid[nr][nc] === 1
        ) {
          grid[nr][nc] = 2;
          freshCount--;
          queue.push([nr, nc]);
        }
      }
    }
  }

  return freshCount === 0 ? minutes : -1;
};