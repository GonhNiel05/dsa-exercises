/**
 * Problem: 29. Product of Array Except Self
 * Link: https://leetcode.com/problems/product-of-array-except-self/
 * Guessed Category: Array / Prefix Sum
 *
 * Idea & Dry Run:
 * - Tích mọi phần tử trừ nums[i] bằng (tích các phần tử bên trái i) * (tích các phần tử bên phải i).
 * - Lượt 1 (từ trái sang phải): ghi tích tiền tố bên trái vào res[i], rồi cập nhật prefix *= nums[i].
 * - Lượt 2 (từ phải sang trái): nhân thêm tích hậu tố bên phải vào res[i], rồi cập nhật suffix *= nums[i].
 */

// Approach 1: Two-pass Prefix & Suffix Product
// Time Complexity: O(n) | Space Complexity: O(1) (không tính mảng kết quả res)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function (nums) {
  const n = nums.length;
  const res = new Array(n);

  let prefix = 1;
  for (let i = 0; i < n; i++) {
    res[i] = prefix;
    prefix *= nums[i];
  }

  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    res[i] *= suffix;
    suffix *= nums[i];
  }

  return res;
};