/**
 * Problem: 31. Remove K Digits
 * Link: https://leetcode.com/problems/remove-k-digits/
 * Guessed Category: Stack / Greedy / Monotonic Stack / String
 *
 * Idea & Dry Run:
 * - Muốn số còn lại nhỏ nhất, ta nên loại bỏ các chữ số lớn đứng trước chữ số nhỏ hơn (monotonic increasing stack).
 * - Duyệt từng chữ số ch trong num: khi stack không rỗng, còn k > 0 và đỉnh stack > ch thì pop đỉnh stack và giảm k.
 * - Push ch vào stack. Sau vòng lặp, nếu vẫn còn k > 0 thì cắt bớt k chữ số cuối của stack.
 * - Bỏ số 0 ở đầu (leading zeros); nếu chuỗi rỗng thì trả về "0".
 */

// Approach 1: Monotonic Increasing Stack + Greedy
// Time Complexity: O(n) | Space Complexity: O(n)
/**
 * @param {string} num
 * @param {number} k
 * @return {string}
 */
var removeKdigits = function (num, k) {
  const stack = [];

  for (const ch of num) {
    while (stack.length > 0 && k > 0 && stack[stack.length - 1] > ch) {
      stack.pop();
      k--;
    }
    stack.push(ch);
  }

  while (k > 0 && stack.length > 0) {
    stack.pop();
    k--;
  }

  const result = stack.join("").replace(/^0+/, "");
  return result.length > 0 ? result : "0";
};