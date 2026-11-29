/**
 * Problem: 35. Move Zeroes
 * Link: https://leetcode.com/problems/move-zeroes/
 * Guessed Category: Array / Two Pointers
 *
 * Idea & Dry Run:
 * - Cần dồn mọi số khác 0 lên đầu giữ nguyên thứ tự tương đối, đẩy các số 0 xuống cuối ngay tại chỗ (in-place).
 * - Dùng con trỏ insertPos đánh dấu vị trí tiếp theo cho phần tử khác 0.
 * - Duyệt i từ 0 đến nums.length - 1: nếu nums[i] !== 0, hoán đổi nums[insertPos] và nums[i], rồi tăng insertPos.
 */

// Approach 1: Two Pointers (In-place Swap)
// Time Complexity: O(n) | Space Complexity: O(1)
/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function (nums) {
  let insertPos = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      if (i !== insertPos) {
        const temp = nums[insertPos];
        nums[insertPos] = nums[i];
        nums[i] = temp;
      }
      insertPos++;
    }
  }
};