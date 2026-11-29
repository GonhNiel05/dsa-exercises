/**
 * Problem: 2. Minimum String Length After Removing Substrings
 * Link: https://leetcode.com/problems/minimum-string-length-after-removing-substrings/
 * Guessed Category: Stack / String
 *
 * Idea & Dry Run:
 * - Dùng một mảng stack để mô phỏng quá trình xóa cặp "AB" hoặc "CD" liền kề.
 * - Duyệt từng ký tự ch trong s: nếu đỉnh stack cùng ký tự trước đó tạo thành "AB" hoặc "CD"
 *   thì pop phần tử đỉnh stack ra; ngược lại push ch vào stack.
 * - Độ dài còn lại của stack chính là độ dài tối thiểu của chuỗi.
 */

// Approach 1: Stack Simulation
// Time Complexity: O(n) | Space Complexity: O(n)
/**
 * @param {string} s
 * @return {number}
 */
var minLength = function (s) {
  const stack = [];

  for (const ch of s) {
    const top = stack[stack.length - 1];
    if ((top === "A" && ch === "B") || (top === "C" && ch === "D")) {
      stack.pop();
    } else {
      stack.push(ch);
    }
  }

  return stack.length;
};