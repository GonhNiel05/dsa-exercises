/**
 * Problem: 21. Maximum Average Subarray I
 * Link: https://leetcode.com/problems/maximum-average-subarray-i/
 * Guessed Category: Array / Sliding Window
 *
 * Idea & Dry Run:
 * - Tìm đoạn con liên tiếp có độ dài k cho giá trị trung bình lớn nhất (tương đương tổng lớn nhất của đoạn độ dài k).
 * - Tính tổng cửa sổ đầu tiên gồm k phần tử (chỉ số 0 đến k - 1), gán làm maxSum.
 * - Trượt cửa sổ từ i = k đến nums.length - 1: cộng thêm nums[i] và trừ đi phần tử rời cửa sổ nums[i - k],
 *   cập nhật maxSum = Math.max(maxSum, windowSum).
 * - Cuối cùng trả về maxSum / k.
 */

// Approach 1: Fixed-size Sliding Window
// Time Complexity: O(n) | Space Complexity: O(1)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function (nums, k) {
  let windowSum = 0;
  for (let i = 0; i < k; i++) {
    windowSum += nums[i];
  }

  let maxSum = windowSum;
  for (let i = k; i < nums.length; i++) {
    windowSum += nums[i] - nums[i - k];
    if (windowSum > maxSum) {
      maxSum = windowSum;
    }
  }

  return maxSum / k;
};