/**
 * Problem: 30. Longest Substring Without Repeating Characters
 * Link: https://leetcode.com/problems/longest-substring-without-repeating-characters/
 * Guessed Category: Hash Table / Sliding Window / String
 *
 * Idea & Dry Run:
 * - Dùng Sliding Window với hai con trỏ left và right, kết hợp Map lưu chỉ số xuất hiện gần nhất của từng ký tự.
 * - Khi mở rộng right tới ký tự ch: nếu ch đã có trong Map và chỉ số trước đó >= left,
 *   dịch left = lastSeen.get(ch) + 1 để loại bỏ ký tự trùng lặp khỏi cửa sổ.
 * - Cập nhật lastSeen.set(ch, right) và độ dài lớn nhất maxLen = Math.max(maxLen, right - left + 1).
 */

// Approach 1: Sliding Window + Last Seen Index Map
// Time Complexity: O(n) | Space Complexity: O(min(n, charset))
/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
  const lastSeen = new Map();
  let left = 0;
  let maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }
    lastSeen.set(ch, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
};