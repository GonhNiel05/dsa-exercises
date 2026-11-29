/**
 * Problem: 10. Valid Parentheses
 * Link: https://leetcode.com/problems/valid-parentheses/
 * Guessed Category: Stack / String
 *
 * Idea & Dry Run:
 * - Dùng stack để lưu các dấu mở ngoặc tương ứng khi gặp dấu mở '(', '[', '{'.
 * - Khi gặp dấu đóng ')', ']', '}', kiểm tra stack có rỗng không và đỉnh stack có khớp cặp không.
 * - Cuối chuỗi, chuỗi hợp lệ khi stack rỗng hoàn toàn.
 */

// Approach 1: Stack with Closing-to-Opening Map
// Time Complexity: O(n) | Space Complexity: O(n)
/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
  const pairs = new Map([
    [")", "("],
    ["]", "["],
    ["}", "{"],
  ]);
  const stack = [];

  for (const ch of s) {
    if (pairs.has(ch)) {
      if (stack.pop() !== pairs.get(ch)) {
        return false;
      }
    } else {
      stack.push(ch);
    }
  }

  return stack.length === 0;
};