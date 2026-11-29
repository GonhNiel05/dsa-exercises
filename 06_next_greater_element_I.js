/**
 * Problem: 6. Next Greater Element I
 * Link: https://leetcode.com/problems/next-greater-element-i/
 * Guessed Category: Array / Hash Table / Monotonic Stack
 *
 * Idea & Dry Run:
 * - Duyệt qua nums2 và dùng stack giảm dần lưu các phần tử chưa tìm thấy số lớn hơn tiếp theo.
 * - Khi gặp num > đỉnh stack, ta pop đỉnh stack và ghi nhận nextGreater.set(popped, num).
 * - Cuối cùng ánh xạ từng phần tử của nums1 qua Map (mặc định -1 nếu không có).
 */

// Approach 1: Monotonic Stack + Hash Map
// Time Complexity: O(m + n) (m = nums1.length, n = nums2.length)
// Space Complexity: O(n)
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var nextGreaterElement = function (nums1, nums2) {
  const nextGreater = new Map();
  const stack = [];

  for (const num of nums2) {
    while (stack.length > 0 && stack[stack.length - 1] < num) {
      nextGreater.set(stack.pop(), num);
    }
    stack.push(num);
  }

  return nums1.map((num) => nextGreater.get(num) ?? -1);
};