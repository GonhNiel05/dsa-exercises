/**
 * Problem: 28. Search in Rotated Sorted Array
 * Link: https://leetcode.com/problems/search-in-rotated-sorted-array/
 * Guessed Category: Array / Binary Search
 *
 * Idea & Dry Run:
 * - Dùng Binary Search: tại mỗi mid, ít nhất một trong hai nửa [left..mid] hoặc [mid..right] luôn được sắp xếp tăng dần.
 * - Nếu nums[left] <= nums[mid]: nửa trái tăng dần -> kiểm tra target có nằm trong [nums[left], nums[mid]) không
 *   để thu hẹp về trái, ngược lại sang phải.
 * - Ngược lại: nửa phải tăng dần -> kiểm tra target có nằm trong (nums[mid], nums[right]] không
 *   để thu hẹp về phải, ngược lại sang trái.
 */

// Approach 1: Modified Binary Search
// Time Complexity: O(log n) | Space Complexity: O(1)
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) {
      return mid;
    }

    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return -1;
};