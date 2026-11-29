/**
 * Problem: 13. First Unique Character in a String
 * Link: https://leetcode.com/problems/first-unique-character-in-a-string/
 * Guessed Category: Hash Table / String / Queue
 *
 * Idea & Dry Run:
 * - Lượt 1: Đếm số lần xuất hiện của từng ký tự trong s bằng Map.
 * - Lượt 2: Duyệt s từ trái sang phải (chỉ số i từ 0 đến s.length - 1),
 *   trả về i đầu tiên có count === 1. Nếu không có ký tự nào duy nhất thì trả về -1.
 */

// Approach 1: Two-pass Frequency Map
// Time Complexity: O(n) | Space Complexity: O(1) (tối đa 26 chữ cái)
/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function (s) {
  const freq = new Map();

  for (const ch of s) {
    freq.set(ch, (freq.get(ch) ?? 0) + 1);
  }

  for (let i = 0; i < s.length; i++) {
    if (freq.get(s[i]) === 1) {
      return i;
    }
  }

  return -1;
};