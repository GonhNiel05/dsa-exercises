/**
 * Problem: 22. Find Minimum in Rotated Sorted Array
 * Link: https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/
 * Guessed Category: Array / Binary Search
 *
 * Idea & Dry Run:
 * - Mảng tăng dần bị xoay sẽ có một điểm gãy chứa phần tử nhỏ nhất.
 * - Dùng Binary Search với left = 0, right = nums.length - 1:
 *   tính mid = left + Math.floor((right - left) / 2).
 * - Nếu nums[mid] > nums[right], phần nhỏ nhất nằm ở nửa phải (left = mid + 1).
 * - Ngược lại (nums[mid] <= nums[right]), phần nhỏ nhất nằm ở mid hoặc nửa trái (right = mid).
 * - Dừng khi left === right và trả về nums[left].
 */

// Approach 1: Binary Search
// Time Complexity: O(log n) | Space Complexity: O(1)
/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function (nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return nums[left];
};