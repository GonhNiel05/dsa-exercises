/**
 * Problem: 15. Time Needed to Buy Tickets
 * Link: https://leetcode.com/problems/time-needed-to-buy-tickets/
 * Guessed Category: Array / Queue / Simulation
 *
 * Idea & Dry Run:
 * - Gọi targetTickets = tickets[k]. Người ở vị trí i sẽ mua tối đa:
 *   + Nếu i <= k: tối đa targetTickets vé (vì lượt của k diễn ra ở vị trí k).
 *   + Nếu i > k: tối đa targetTickets - 1 vé (vì khi k mua xong vé cuối cùng thì dừng).
 * - Mỗi người i đóng góp Math.min(tickets[i], giới hạn trên) giây vào tổng thời gian.
 */

// Approach 1: Direct Formula Calculation
// Time Complexity: O(n) | Space Complexity: O(1)
/**
 * @param {number[]} tickets
 * @param {number} k
 * @return {number}
 */
var timeRequiredToBuy = function (tickets, k) {
  const target = tickets[k];
  let totalTime = 0;

  for (let i = 0; i < tickets.length; i++) {
    const maxAllowed = i <= k ? target : target - 1;
    totalTime += Math.min(tickets[i], maxAllowed);
  }

  return totalTime;
};