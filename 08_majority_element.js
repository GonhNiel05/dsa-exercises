/**
 * Problem: 8. Majority Element
 * Link: https://leetcode.com/problems/majority-element/
 * Guessed Category: Array / Hash Table / Boyer-Moore Voting
 *
 * Idea & Dry Run:
 * - Đề bài đảm bảo luôn tồn tại phần tử chiếm quá nửa số phần tử mảng (> n / 2).
 * - Thuật toán Boyer-Moore Voting giữ ứng viên candidate và bộ đếm count:
 *   nếu count === 0 thì chọn phần tử hiện tại làm candidate;
 *   nếu num === candidate thì tăng count, ngược lại giảm count.
 */

// Approach 1: Boyer-Moore Voting Algorithm
// Time Complexity: O(n) | Space Complexity: O(1)
/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function (nums) {
  let candidate = null;
  let count = 0;

  for (const num of nums) {
    if (count === 0) {
      candidate = num;
    }
    count += num === candidate ? 1 : -1;
  }

  return candidate;
};