/**
 * Problem: 36. Longest Consecutive Sequence
 * Link: https://leetcode.com/problems/longest-consecutive-sequence/
 * Guessed Category: Array / Hash Table / Set
 *
 * Idea & Dry Run:
 * - Đưa toàn bộ phần tử vào Set để tra cứu O(1) và loại bỏ trùng lặp.
 * - Chỉ bắt đầu đếm chuỗi liên tiếp từ số num nếu Set KHÔNG chứa num - 1 (tức num là đầu chuỗi).
 * - Từ đầu chuỗi num, tăng dần current = num + 1 chừng nào còn tồn tại trong Set, cập nhật độ dài lớn nhất.
 */

// Approach 1: Hash Set Sequence Start
// Time Complexity: O(n) | Space Complexity: O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function (nums) {
  if (nums.length === 0) return 0;

  const numSet = new Set(nums);
  let longest = 0;

  for (const num of numSet) {
    if (!numSet.has(num - 1)) {
      let current = num;
      let streak = 1;

      while (numSet.has(current + 1)) {
        current++;
        streak++;
      }

      if (streak > longest) {
        longest = streak;
      }
    }
  }

  return longest;
};