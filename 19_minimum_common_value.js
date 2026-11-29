/**
 * Problem: 19. Minimum Common Value
 * Link: https://leetcode.com/problems/minimum-common-value/
 * Guessed Category: Array / Two Pointers / Hash Table
 *
 * Idea & Dry Run:
 * - Cả nums1 và nums2 đã được sắp xếp tăng dần.
 * - Dùng hai con trỏ i ở nums1 và j ở nums2:
 *   + Nếu nums1[i] === nums2[j]: trả về ngay vì đây là giá trị chung nhỏ nhất.
 *   + Nếu nums1[i] < nums2[j]: tăng i để tìm giá trị lớn hơn ở nums1.
 *   + Ngược lại: tăng j để tìm giá trị lớn hơn ở nums2.
 */

// Approach 1: Two Pointers
// Time Complexity: O(m + n) | Space Complexity: O(1)
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var getCommon = function (nums1, nums2) {
  let i = 0;
  let j = 0;

  while (i < nums1.length && j < nums2.length) {
    if (nums1[i] === nums2[j]) {
      return nums1[i];
    }
    if (nums1[i] < nums2[j]) {
      i++;
    } else {
      j++;
    }
  }

  return -1;
};