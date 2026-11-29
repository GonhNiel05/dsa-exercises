/**
 * Problem: 33. Next Greater Element II
 * Link: https://leetcode.com/problems/next-greater-element-ii/
 * Guessed Category: Array / Stack / Monotonic Stack
 *
 * Idea & Dry Run:
 * - Mảng có tính chất vòng tròn nên ta duyệt 2 * n bước với chỉ số thực idx = i % n.
 * - Dùng monotonic decreasing stack lưu các chỉ số (index) chưa tìm thấy phần tử lớn hơn tiếp theo.
 * - Khi nums[idx] > nums[stack[top]], pop chỉ số đó và gán res[poppedIdx] = nums[idx].
 * - Chỉ push idx vào stack trong lượt duyệt đầu tiên (i < n).
 */

// Approach 1: Circular Monotonic Stack (Indices)
// Time Complexity: O(n) | Space Complexity: O(n)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var nextGreaterElements = function (nums) {
  const n = nums.length;
  const res = new Array(n).fill(-1);
  const stack = [];

  for (let i = 0; i < 2 * n; i++) {
    const idx = i % n;
    while (stack.length > 0 && nums[stack[stack.length - 1]] < nums[idx]) {
      const prevIdx = stack.pop();
      res[prevIdx] = nums[idx];
    }
    if (i < n) {
      stack.push(idx);
    }
  }

  return res;
};