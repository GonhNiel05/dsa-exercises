/**
 * Problem: 38. Design HashMap
 * Link: https://leetcode.com/problems/design-hashmap/
 * Guessed Category: Hash Table / Design / Array / Linked List
 *
 * Idea & Dry Run:
 * - Tạo bảng băm gồm size = 1009 bucket (mảng chứa các cặp [key, value]).
 * - Hàm hash(key) = key % size giúp phân phối khóa vào các bucket.
 * - put(key, value): tìm key trong bucket tương ứng; nếu có thì cập nhật value, chưa có thì push [key, value].
 * - get(key): trả về value nếu tìm thấy key trong bucket, ngược lại trả về -1.
 * - remove(key): xóa cặp [key, value] khỏi bucket nếu tồn tại.
 */

// Approach 1: Separate Chaining with Buckets
// Time Complexity: O(n / k) trung bình mỗi thao tác (k = số bucket)
// Space Complexity: O(n + k)
var MyHashMap = function () {
  this.size = 1009;
  this.buckets = Array.from({ length: this.size }, () => []);
};

/**
 * @param {number} key
 * @return {number}
 */
MyHashMap.prototype._hash = function (key) {
  return key % this.size;
};

/**
 * @param {number} key
 * @param {number} value
 * @return {void}
 */
MyHashMap.prototype.put = function (key, value) {
  const bucket = this.buckets[this._hash(key)];
  for (const pair of bucket) {
    if (pair[0] === key) {
      pair[1] = value;
      return;
    }
  }
  bucket.push([key, value]);
};

/**
 * @param {number} key
 * @return {number}
 */
MyHashMap.prototype.get = function (key) {
  const bucket = this.buckets[this._hash(key)];
  for (const pair of bucket) {
    if (pair[0] === key) {
      return pair[1];
    }
  }
  return -1;
};

/**
 * @param {number} key
 * @return {void}
 */
MyHashMap.prototype.remove = function (key) {
  const bucket = this.buckets[this._hash(key)];
  for (let i = 0; i < bucket.length; i++) {
    if (bucket[i][0] === key) {
      bucket.splice(i, 1);
      return;
    }
  }
};