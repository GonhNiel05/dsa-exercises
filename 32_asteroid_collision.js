/**
 * Problem: 32. Asteroid Collision
 * Link: https://leetcode.com/problems/asteroid-collision/
 * Guessed Category: Stack / Simulation / Array
 *
 * Idea & Dry Run:
 * - Dùng stack chứa các tiểu hành tinh còn tồn tại.
 * - Va chạm chỉ xảy ra khi tiểu hành tinh hiện tại đang bay sang trái (ast < 0)
 *   và đỉnh stack đang bay sang phải (top > 0).
 * - So sánh độ lớn |ast| và top:
 *   + Nếu top < -ast: đỉnh stack nổ (pop) và tiếp tục kiểm tra với đỉnh mới.
 *   + Nếu top === -ast: cả hai cùng nổ (pop ast hiện tại và không push).
 *   + Nếu top > -ast: ast hiện tại nổ (không push).
 */

// Approach 1: Stack Simulation
// Time Complexity: O(n) | Space Complexity: O(n)
/**
 * @param {number[]} asteroids
 * @return {number[]}
 */
var asteroidCollision = function (asteroids) {
  const stack = [];

  for (const ast of asteroids) {
    let alive = true;

    while (alive && ast < 0 && stack.length > 0 && stack[stack.length - 1] > 0) {
      const top = stack[stack.length - 1];
      if (top < -ast) {
        stack.pop();
      } else if (top === -ast) {
        stack.pop();
        alive = false;
      } else {
        alive = false;
      }
    }

    if (alive) {
      stack.push(ast);
    }
  }

  return stack;
};