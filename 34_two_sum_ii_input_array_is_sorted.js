/**
 * Problem: 34. Two Sum II - Input Array is Sorted
 * Link: https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
 * Guessed Category: Array / Two Pointers / Binary Search
 *
 * Idea & Dry Run:
 * - Mảng numbers đã được sắp xếp tăng dần.
 * - Đặt hai con trỏ left = 0 và right = numbers.length - 1:
 *   + Tính sum = numbers[left] + numbers[right].
 *   + Nếu sum === target: trả về [left + 1, right + 1] (chỉ số đánh từ 1 theo đề bài).
 *   + Nếu sum < target: tăng left để tổng lớn hơn.
 *   + Nếu sum > target: giảm right để tổng nhỏ hơn.
 */

// Approach 1: Two Pointers
// Time Complexity: O(n) | Space Complexity: O(1)
/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) {
      return [left + 1, right + 1];
    }
    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return [];
};