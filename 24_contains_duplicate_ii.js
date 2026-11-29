/**
 * Problem: 24. Contains Duplicate II
 * Link: https://leetcode.com/problems/contains-duplicate-ii/
 * Guessed Category: Array / Hash Table / Sliding Window
 *
 * Idea & Dry Run:
 * - Cần kiểm tra có tồn tại hai chỉ số i !== j sao cho nums[i] === nums[j] và |i - j| <= k.
 * - Duy trì một Set chứa tối đa k phần tử gần nhất trước chỉ số i.
 * - Nếu Set đã có nums[i] thì trả về true ngay; thêm nums[i] vào Set.
 * - Nếu kích thước Set vượt quá k, xóa phần tử ở vị trí i - k để giữ cửa sổ khoảng cách <= k.
 */

// Approach 1: Sliding Window with Set
// Time Complexity: O(n) | Space Complexity: O(min(n, k))
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var containsNearbyDuplicate = function (nums, k) {
  const window = new Set();

  for (let i = 0; i < nums.length; i++) {
    if (window.has(nums[i])) {
      return true;
    }
    window.add(nums[i]);
    if (window.size > k) {
      window.delete(nums[i - k]);
    }
  }

  return false;
};