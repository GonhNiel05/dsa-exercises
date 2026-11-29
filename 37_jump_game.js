/**
 * Problem: 37. Jump Game
 * Link: https://leetcode.com/problems/jump-game/
 * Guessed Category: Array / Greedy / Dynamic Programming
 *
 * Idea & Dry Run:
 * - Duy trì biến maxReach lưu chỉ số xa nhất có thể vươn tới từ các vị trí đã đi qua.
 * - Duyệt i từ 0 đến nums.length - 1:
 *   + Nếu i > maxReach nghĩa là không thể bước tới i -> trả về false.
 *   + Cập nhật maxReach = Math.max(maxReach, i + nums[i]).
 * - Nếu duyệt hết mảng thì có thể tới đích -> trả về true.
 */

// Approach 1: Greedy Farthest Reach
// Time Complexity: O(n) | Space Complexity: O(1)
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canJump = function (nums) {
  let maxReach = 0;

  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) {
      return false;
    }
    if (i + nums[i] > maxReach) {
      maxReach = i + nums[i];
    }
  }

  return true;
};