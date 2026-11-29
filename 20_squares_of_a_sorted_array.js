/**
 * Problem: 20. Squares of a Sorted Array
 * Link: https://leetcode.com/problems/squares-of-a-sorted-array/
 * Guessed Category: Array / Two Pointers
 *
 * Idea & Dry Run:
 * - Mảng nums đã tăng dần nhưng có thể chứa số âm, nên bình phương lớn nhất luôn nằm ở hai đầu trái hoặc phải.
 * - Dùng hai con trỏ left và right điền từ cuối mảng kết quả pos = n - 1 ngược về 0.
 * - So sánh nums[left]^2 và nums[right]^2, đặt giá trị lớn hơn vào res[pos] và dịch con trỏ tương ứng.
 */

// Approach 1: Two Pointers (Fill from Right to Left)
// Time Complexity: O(n) | Space Complexity: O(n)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function (nums) {
  const n = nums.length;
  const res = new Array(n);
  let left = 0;
  let right = n - 1;
  let pos = n - 1;

  while (left <= right) {
    const leftSq = nums[left] * nums[left];
    const rightSq = nums[right] * nums[right];

    if (leftSq > rightSq) {
      res[pos] = leftSq;
      left++;
    } else {
      res[pos] = rightSq;
      right--;
    }
    pos--;
  }

  return res;
};