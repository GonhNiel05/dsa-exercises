/**
 * Problem: 14. House Robber
 * Link: https://leetcode.com/problems/house-robber/
 * Guessed Category: Dynamic Programming
 *
 * Idea & Dry Run:
 * - Không thể trộm 2 nhà liền kề. Tại nhà thứ i, ta chọn lớn nhất giữa:
 *   + Không trộm nhà i: giữ tổng tối đa tới nhà i - 1 (prev1).
 *   + Trộm nhà i: lấy tổng tới nhà i - 2 cộng nums[i] (prev2 + nums[i]).
 * - Chỉ cần lưu 2 biến prev2 và prev1 thay vì mảng DP đầy đủ.
 */

// Approach 1: Space-optimized Dynamic Programming
// Time Complexity: O(n) | Space Complexity: O(1)
/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function (nums) {
  let prev2 = 0;
  let prev1 = 0;

  for (const num of nums) {
    const current = Math.max(prev1, prev2 + num);
    prev2 = prev1;
    prev1 = current;
  }

  return prev1;
};