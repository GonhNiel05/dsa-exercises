/**
 * Problem: 5. Crawler Log Folder
 * Link: https://leetcode.com/problems/crawler-log-folder/
 * Guessed Category: Array / Stack / Simulation
 *
 * Idea & Dry Run:
 * - Theo dõi độ sâu hiện tại (depth) tính từ thư mục gốc main (depth = 0).
 * - Gặp "../": nếu depth > 0 thì giảm depth đi 1 (không xuống âm hơn thư mục gốc).
 * - Gặp "./": giữ nguyên depth.
 * - Gặp tên thư mục khác ("x/"): tăng depth lên 1.
 */

// Approach 1: Depth Counter
// Time Complexity: O(n) | Space Complexity: O(1)
/**
 * @param {string[]} logs
 * @return {number}
 */
var minOperations = function (logs) {
  let depth = 0;

  for (const log of logs) {
    if (log === "../") {
      if (depth > 0) depth--;
    } else if (log !== "./") {
      depth++;
    }
  }

  return depth;
};