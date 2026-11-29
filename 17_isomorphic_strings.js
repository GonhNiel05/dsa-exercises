/**
 * Problem: 17. Isomorphic Strings
 * Link: https://leetcode.com/problems/isomorphic-strings/
 * Guessed Category: Hash Table / String
 *
 * Idea & Dry Run:
 * - Hai chuỗi đồng cấu khi ánh xạ ký tự từ s -> t và t -> s đều là ánh xạ 1-1 (không hai ký tự cùng ánh xạ vào 1 ký tự khác).
 * - Dùng hai Map (mapST và mapTS) để kiểm tra tính nhất quán ở cả hai chiều tại từng chỉ số i.
 */

// Approach 1: Two Hash Maps (Bi-directional Mapping)
// Time Complexity: O(n) | Space Complexity: O(1) (số ký tự bảng mã giới hạn)
/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isIsomorphic = function (s, t) {
  if (s.length !== t.length) return false;

  const mapST = new Map();
  const mapTS = new Map();

  for (let i = 0; i < s.length; i++) {
    const chS = s[i];
    const chT = t[i];

    if (mapST.has(chS) && mapST.get(chS) !== chT) return false;
    if (mapTS.has(chT) && mapTS.get(chT) !== chS) return false;

    mapST.set(chS, chT);
    mapTS.set(chT, chS);
  }

  return true;
};