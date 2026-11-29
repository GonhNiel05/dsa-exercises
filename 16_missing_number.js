/**
 * Problem: 16. Missing Number
 * Link: https://leetcode.com/problems/missing-number/
 * Guessed Category: Array / Math / Bit Manipulation
 *
 * Idea & Dry Run:
 * - Mảng có n phần tử nằm trong đoạn [0, n] thiếu đúng 1 số.
 * - Tổng các số từ 0 đến n là expectedSum = n * (n + 1) / 2.
 * - Trừ đi tổng các phần tử thực tế trong nums sẽ ra số bị thiếu.
 */

// Approach 1: Gauss Sum Formula
// Time Complexity: O(n) | Space Complexity: O(1)
/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function (nums) {
  const n = nums.length;
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = nums.reduce((sum, num) => sum + num, 0);

  return expectedSum - actualSum;
};