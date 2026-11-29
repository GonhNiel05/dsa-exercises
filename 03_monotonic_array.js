/**
 * Problem: 3. Monotonic Array
 * Link: https://leetcode.com/problems/monotonic-array/
 * Guessed Category: Array
 *
 * Idea & Dry Run:
 * - Một mảng là đơn điệu nếu nó không giảm (nums[i] >= nums[i - 1] với mọi i)
 *   HOẶC không tăng (nums[i] <= nums[i - 1] với mọi i).
 * - Dùng hai biến cờ isIncreasing và isDecreasing để kiểm tra song song khi duyệt từ chỉ số 1.
 * - Nếu vi phạm cả hai điều kiện ở bất kỳ vị trí nào thì trả về false.
 */

// Approach 1: Single-pass Two Flags
// Time Complexity: O(n) | Space Complexity: O(1)
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isMonotonic = function (nums) {
  let isIncreasing = true;
  let isDecreasing = true;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < nums[i - 1]) {
      isIncreasing = false;
    }
    if (nums[i] > nums[i - 1]) {
      isDecreasing = false;
    }
  }

  return isIncreasing || isDecreasing;
};