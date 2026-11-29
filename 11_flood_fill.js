/**
 * Problem: 11. Flood Fill
 * Link: https://leetcode.com/problems/flood-fill/
 * Guessed Category: DFS / BFS / Matrix
 *
 * Idea & Dry Run:
 * - Lưu màu gốc startColor tại (sr, sc). Nếu startColor === color thì không cần đổi gì, trả về image luôn.
 * - Dùng đệ quy DFS tô màu ô hiện tại thành color, sau đó lan sang 4 hướng (lên, xuống, trái, phải)
 *   nếu ô kế cận nằm trong biên và vẫn có màu bằng startColor.
 */

// Approach 1: Recursive DFS
// Time Complexity: O(m * n) | Space Complexity: O(m * n) (call stack trong trường hợp xấu nhất)
/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @return {number[][]}
 */
var floodFill = function (image, sr, sc, color) {
  const rows = image.length;
  const cols = image[0].length;
  const startColor = image[sr][sc];

  if (startColor === color) return image;

  function dfs(r, c) {
    if (
      r < 0 ||
      r >= rows ||
      c < 0 ||
      c >= cols ||
      image[r][c] !== startColor
    ) {
      return;
    }

    image[r][c] = color;
    dfs(r - 1, c);
    dfs(r + 1, c);
    dfs(r, c - 1);
    dfs(r, c + 1);
  }

  dfs(sr, sc);
  return image;
};