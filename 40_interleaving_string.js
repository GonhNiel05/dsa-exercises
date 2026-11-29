/**
 * Problem: 40. Interleaving String
 * Link: https://leetcode.com/problems/interleaving-string/
 * Guessed Category: Dynamic Programming / String
 *
 * Idea & Dry Run:
 * - Nếu s1.length + s2.length !== s3.length thì trả về false ngay.
 * - Dùng DP 1D dp[j] biểu diễn: có ghép được j ký tự đầu của s2 (với i ký tự đầu của s1)
 *   thành i + j ký tự đầu của s3 hay không.
 * - Tại mỗi hàng i (0..m), cập nhật dp[j] dựa vào đi xuống từ hàng trước (dp[j] && s1[i - 1] === s3[i + j - 1])
 *   hoặc đi sang phải từ ô bên trái (dp[j - 1] && s2[j - 1] === s3[i + j - 1]).
 */

// Approach 1: Space-optimized 1D Dynamic Programming
// Time Complexity: O(m * n) | Space Complexity: O(n) (m = s1.length, n = s2.length)
/**
 * @param {string} s1
 * @param {string} s2
 * @param {string} s3
 * @return {boolean}
 */
var isInterleave = function (s1, s2, s3) {
  const m = s1.length;
  const n = s2.length;

  if (m + n !== s3.length) return false;

  const dp = new Array(n + 1).fill(false);
  dp[0] = true;

  for (let j = 1; j <= n; j++) {
    dp[j] = dp[j - 1] && s2[j - 1] === s3[j - 1];
  }

  for (let i = 1; i <= m; i++) {
    dp[0] = dp[0] && s1[i - 1] === s3[i - 1];
    for (let j = 1; j <= n; j++) {
      const fromTop = dp[j] && s1[i - 1] === s3[i + j - 1];
      const fromLeft = dp[j - 1] && s2[j - 1] === s3[i + j - 1];
      dp[j] = fromTop || fromLeft;
    }
  }

  return dp[n];
};