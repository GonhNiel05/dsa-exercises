/**
 * Problem: 12. Make The String Great
 * Link: https://leetcode.com/problems/make-the-string-great/
 * Guessed Category: Stack / String
 *
 * Idea & Dry Run:
 * - Hai ký tự liền kề "xấu" khi chúng là cùng một chữ cái nhưng khác hoa/thường
 *   (tức ký tự thường và ký tự hoa tương ứng, ví dụ 'a' và 'A').
 * - Dùng stack lưu kết quả: với mỗi ký tự ch, nếu đỉnh stack tồn tại và
 *   top !== ch && top.toLowerCase() === ch.toLowerCase() thì pop đỉnh stack;
 *   ngược lại push ch vào stack.
 */

// Approach 1: Stack
// Time Complexity: O(n) | Space Complexity: O(n)
/**
 * @param {string} s
 * @return {string}
 */
var makeGood = function (s) {
  const stack = [];

  for (const ch of s) {
    const top = stack[stack.length - 1];
    if (top && top !== ch && top.toLowerCase() === ch.toLowerCase()) {
      stack.pop();
    } else {
      stack.push(ch);
    }
  }

  return stack.join("");
};