/**
 * Problem: 27. Max Chunks to Make Sorted II
 * Link: https://leetcode.com/problems/max-chunks-to-make-sorted-ii/
 * Guessed Category: Array / Greedy / Monotonic Stack / Prefix-Suffix
 *
 * Idea & Dry Run:
 * - Có thể cắt thêm một chunk ngay sau vị trí i nếu giá trị lớn nhất từ đầu đến i (prefixMax)
 *   nhỏ hơn hoặc bằng giá trị nhỏ nhất từ i + 1 đến cuối mảng (suffixMin).
 * - Tính trước mảng suffixMin[i] lưu giá trị nhỏ nhất trong đoạn [i .. n - 1].
 * - Duyệt i từ 0 đến n - 2: cập nhật maxSoFar và tăng số chunk mỗi khi maxSoFar <= suffixMin[i + 1].
 * - Cộng thêm 1 chunk cuối cùng.
 */

// Approach 1: Prefix Max & Suffix Min
// Time Complexity: O(n) | Space Complexity: O(n)
/**
 * @param {number[]} arr
 * @return {number}
 */
var maxChunksToSorted = function (arr) {
  const n = arr.length;
  const suffixMin = new Array(n);
  suffixMin[n - 1] = arr[n - 1];

  for (let i = n - 2; i >= 0; i--) {
    suffixMin[i] = Math.min(arr[i], suffixMin[i + 1]);
  }

  let chunks = 1;
  let maxSoFar = arr[0];

  for (let i = 0; i < n - 1; i++) {
    if (arr[i] > maxSoFar) {
      maxSoFar = arr[i];
    }
    if (maxSoFar <= suffixMin[i + 1]) {
      chunks++;
    }
  }

  return chunks;
};