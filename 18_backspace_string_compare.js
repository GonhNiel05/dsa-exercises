/**
 * Problem: 18. Backspace String Compare
 * Link: https://leetcode.com/problems/backspace-string-compare/
 * Guessed Category: Two Pointers / Stack / String
 *
 * Idea & Dry Run:
 * - Viết hàm helper buildFinalString(str) dùng mảng giống stack:
 *   gặp '#' thì pop ký tự trước đó (nếu mảng không rỗng), gặp ký tự thường thì push vào.
 * - So sánh chuỗi kết quả của s và t.
 */

// Approach 1: Stack Simulation
// Time Complexity: O(m + n) | Space Complexity: O(m + n)
/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var backspaceCompare = function (s, t) {
  function buildFinalString(str) {
    const chars = [];
    for (const ch of str) {
      if (ch === "#") {
        chars.pop();
      } else {
        chars.push(ch);
      }
    }
    return chars.join("");
  }

  return buildFinalString(s) === buildFinalString(t);
};