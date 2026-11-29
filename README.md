# DSA Exercises (JavaScript) — WeCamp NAB

Repository tổng hợp toàn bộ **40 bài tập Cấu trúc Dữ liệu & Giải thuật (Data Structures & Algorithms)** được giải bằng **JavaScript**, thực hiện trong khuôn khổ khóa kiến tập **WeCamp** tại **NAB Innovation Centre Vietnam**, thuộc chuỗi bài rèn luyện tư duy thuật toán do coach **Nguyễn Thành Đạt** hướng dẫn.

## 1. Mục tiêu & bối cảnh rèn luyện

- **Chương trình:** Khóa kiến tập **WeCamp** — **NAB Innovation Centre Vietnam**.
- **Mentor / Coach:** **Nguyễn Thành Đạt**.
- **Học viên thực hiện:** Trần Lâm Hồng Liên (`GonhNiel05`).
- **Mục tiêu:**
  - Rèn luyện kỹ năng nhận diện dạng bài (pattern recognition) mà không phụ thuộc vào nhãn gợi ý có sẵn.
  - Thành thạo cách triển khai cấu trúc dữ liệu và thuật toán cốt lõi bằng **JavaScript** (ES6+).
  - Luyện thói quen phân tích độ phức tạp thời gian (**Time Complexity**) và không gian (**Space Complexity**), đồng thời đối chiếu nhiều hướng tiếp cận cho cùng một bài toán.

## 2. Quy trình giải bài & quy ước tổ chức mã nguồn

- **Ngôn ngữ sử dụng:** JavaScript (Node.js / LeetCode JS environment).
- **Quy trình 5 bước cho mỗi bài:**
  1. **Đọc đề & tự phân loại:** Tự đoán nhóm thuật toán/cấu trúc dữ liệu phù hợp trước khi bắt tay vào viết code.
  2. **Nháp ý tưởng (Dry Run):** Mô phỏng luồng chạy, các trường hợp biên (edge cases) và sự thay đổi giá trị biến.
  3. **Cài đặt & kiểm thử:** Viết lời giải bằng JavaScript và kiểm tra qua bộ test case trên LeetCode.
  4. **Lưu trữ & tài liệu hóa:** Lưu thành file `.js` độc lập trong repository kèm phần ghi chú phân tích ở đầu file.
  5. **Cập nhật tiến độ:** Gắn link trực tiếp tới từng file trên GitHub vào bảng theo dõi nộp bài cá nhân trên Google Sheets.
- **Quy ước đặt tên file:** `<No>_<ten_bai_viet_thuong_co_dau_gach_duoi>.js` theo đúng số thứ tự `1` – `40` trong danh sách bài tập (ví dụ: `01_find_the_difference.js`).
- **Cấu trúc mỗi file `.js`:**
  - **Header Comment:** Tên bài, đường dẫn đề bài gốc trên LeetCode, nhóm dạng bài tự đoán (`Guessed Category`), tóm tắt ý tưởng & mô phỏng (`Idea & Dry Run`).
  - **Complexity Analysis:** Đánh giá rõ `Time Complexity` và `Space Complexity` cho từng cách giải.
  - **Implementation:** Mã nguồn JavaScript kèm JSDoc chú thích kiểu dữ liệu đầu vào/đầu ra.

## 3. Tổng hợp nhóm kỹ thuật đã áp dụng

| Nhóm chủ đề / Kỹ thuật | Các bài tiêu biểu trong bộ 40 bài |
|---|---|
| **Hash Table & Frequency Counting (`Map` / `Set`)** | #1, #4, #9, #13, #17, #24, #26, #30, #36, #38 |
| **Two Pointers** | #18, #19, #20, #23, #34, #35 |
| **Stack & Monotonic Stack** | #2, #5, #6, #10, #12, #31, #32, #33 |
| **Sliding Window** | #21, #24, #30 |
| **Binary Search** | #22, #28 |
| **Graph / Matrix Traversal (DFS & BFS)** | #7, #11, #25, #39 |
| **Greedy & Prefix / Suffix** | #8, #27, #29, #31, #37 |
| **Dynamic Programming** | #14, #40 |
| **Array Simulation & Math** | #3, #15, #16 |

## 4. Danh sách đầy đủ 40 bài tập đã hoàn thành

| # | Exercise | File | Guessed Category / Approach | Time | Space |
|---|---|---|---|---|---|
| 1 | Find the Difference | [`01_find_the_difference.js`](./01_find_the_difference.js) | Hash Table / String — Frequency `Map` | $O(n)$ | $O(1)$ |
| 2 | Minimum String Length After Removing Substrings | [`02_minimum_string_length_after_removing_substrings.js`](./02_minimum_string_length_after_removing_substrings.js) | Stack / String — Stack Simulation | $O(n)$ | $O(n)$ |
| 3 | Monotonic Array | [`03_monotonic_array.js`](./03_monotonic_array.js) | Array — Single-pass Two Flags | $O(n)$ | $O(1)$ |
| 4 | Valid Anagram | [`04_valid_anagram.js`](./04_valid_anagram.js) | Hash Table / String / Sorting — Frequency `Map` & Sort | $O(n)$ / $O(n \log n)$ | $O(1)$ / $O(n)$ |
| 5 | Crawler Log Folder | [`05_crawler_log_folder.js`](./05_crawler_log_folder.js) | Array / Stack / Simulation — Depth Counter | $O(n)$ | $O(1)$ |
| 6 | Next Greater Element I | [`06_next_greater_element_i.js`](./06_next_greater_element_i.js) | Array / Hash Table / Monotonic Stack | $O(m + n)$ | $O(n)$ |
| 7 | Island Perimeter | [`07_island_perimeter.js`](./07_island_perimeter.js) | Array / Matrix — Shared Edge Deduction | $O(r \cdot c)$ | $O(1)$ |
| 8 | Majority Element | [`08_majority_element.js`](./08_majority_element.js) | Array / Greedy — Boyer-Moore Voting | $O(n)$ | $O(1)$ |
| 9 | Two Sum | [`09_two_sum.js`](./09_two_sum.js) | Array / Hash Table — Brute Force & One-pass `Map` | $O(n^2)$ / $O(n)$ | $O(1)$ / $O(n)$ |
| 10 | Valid Parentheses | [`10_valid_parentheses.js`](./10_valid_parentheses.js) | Stack / String — Closing-to-Opening `Map` | $O(n)$ | $O(n)$ |
| 11 | Flood Fill | [`11_flood_fill.js`](./11_flood_fill.js) | DFS / BFS / Matrix — Recursive DFS | $O(m \cdot n)$ | $O(m \cdot n)$ |
| 12 | Make The String Great | [`12_make_the_string_great.js`](./12_make_the_string_great.js) | Stack / String — Adjacent Case Cancellation | $O(n)$ | $O(n)$ |
| 13 | First Unique Character in a String | [`13_first_unique_character_in_a_string.js`](./13_first_unique_character_in_a_string.js) | Hash Table / String — Two-pass Frequency `Map` | $O(n)$ | $O(1)$ |
| 14 | House Robber | [`14_house_robber.js`](./14_house_robber.js) | Dynamic Programming — Space-optimized DP | $O(n)$ | $O(1)$ |
| 15 | Time Needed to Buy Tickets | [`15_time_needed_to_buy_tickets.js`](./15_time_needed_to_buy_tickets.js) | Array / Queue / Simulation — Direct Pass Calculation | $O(n)$ | $O(1)$ |
| 16 | Missing Number | [`16_missing_number.js`](./16_missing_number.js) | Array / Math — Gauss Sum Formula | $O(n)$ | $O(1)$ |
| 17 | Isomorphic Strings | [`17_isomorphic_strings.js`](./17_isomorphic_strings.js) | Hash Table / String — Bi-directional `Map` | $O(n)$ | $O(1)$ |
| 18 | Backspace String Compare | [`18_backspace_string_compare.js`](./18_backspace_string_compare.js) | Two Pointers / Stack / String — Stack Simulation | $O(m + n)$ | $O(m + n)$ |
| 19 | Minimum Common Value | [`19_minimum_common_value.js`](./19_minimum_common_value.js) | Array / Two Pointers | $O(m + n)$ | $O(1)$ |
| 20 | Squares of a Sorted Array | [`20_squares_of_a_sorted_array.js`](./20_squares_of_a_sorted_array.js) | Array / Two Pointers — Fill from Right to Left | $O(n)$ | $O(n)$ |
| 21 | Maximum Average Subarray I | [`21_maximum_average_subarray_i.js`](./21_maximum_average_subarray_i.js) | Array / Sliding Window — Fixed-size Window | $O(n)$ | $O(1)$ |
| 22 | Find Minimum in Rotated Sorted Array | [`22_find_minimum_in_rotated_sorted_array.js`](./22_find_minimum_in_rotated_sorted_array.js) | Array / Binary Search | $O(\log n)$ | $O(1)$ |
| 23 | Valid Palindrome | [`23_valid_palindrome.js`](./23_valid_palindrome.js) | Two Pointers / String — Regex Normalize + Two Pointers | $O(n)$ | $O(n)$ |
| 24 | Contains Duplicate II | [`24_contains_duplicate_ii.js`](./24_contains_duplicate_ii.js) | Array / Hash Table / Sliding Window — `Set` Window | $O(n)$ | $O(\min(n, k))$ |
| 25 | Rotting Oranges | [`25_rotting_oranges.js`](./25_rotting_oranges.js) | BFS / Matrix / Queue — Multi-source BFS | $O(m \cdot n)$ | $O(m \cdot n)$ |
| 26 | Group Anagrams | [`26_group_anagrams.js`](./26_group_anagrams.js) | Hash Table / String / Sorting — Sorted Key + `Map` | $O(n \cdot k \log k)$ | $O(n \cdot k)$ |
| 27 | Max Chunks to Make Sorted II | [`27_max_chunks_to_make_sorted_ii.js`](./27_max_chunks_to_make_sorted_ii.js) | Array / Greedy — Prefix Max & Suffix Min | $O(n)$ | $O(n)$ |
| 28 | Search in Rotated Sorted Array | [`28_search_in_rotated_sorted_array.js`](./28_search_in_rotated_sorted_array.js) | Array / Binary Search — Modified Binary Search | $O(\log n)$ | $O(1)$ |
| 29 | Product of Array Except Self | [`29_product_of_array_except_self.js`](./29_product_of_array_except_self.js) | Array / Prefix Sum — Two-pass Prefix & Suffix Product | $O(n)$ | $O(1)$ |
| 30 | Longest Substring Without Repeating Characters | [`30_longest_substring_without_repeating_characters.js`](./30_longest_substring_without_repeating_characters.js) | Hash Table / Sliding Window — Last Seen Index `Map` | $O(n)$ | $O(\min(n, \Sigma))$ |
| 31 | Remove K Digits | [`31_remove_k_digits.js`](./31_remove_k_digits.js) | Stack / Greedy / Monotonic Stack / String | $O(n)$ | $O(n)$ |
| 32 | Asteroid Collision | [`32_asteroid_collision.js`](./32_asteroid_collision.js) | Stack / Simulation / Array | $O(n)$ | $O(n)$ |
| 33 | Next Greater Element II | [`33_next_greater_element_ii.js`](./33_next_greater_element_ii.js) | Array / Monotonic Stack — Circular Traversal | $O(n)$ | $O(n)$ |
| 34 | Two Sum II - Input Array is Sorted | [`34_two_sum_ii_input_array_is_sorted.js`](./34_two_sum_ii_input_array_is_sorted.js) | Array / Two Pointers | $O(n)$ | $O(1)$ |
| 35 | Move Zeroes | [`35_move_zeroes.js`](./35_move_zeroes.js) | Array / Two Pointers — In-place Swap | $O(n)$ | $O(1)$ |
| 36 | Longest Consecutive Sequence | [`36_longest_consecutive_sequence.js`](./36_longest_consecutive_sequence.js) | Array / Hash Table — `Set` Sequence Start | $O(n)$ | $O(n)$ |
| 37 | Jump Game | [`37_jump_game.js`](./37_jump_game.js) | Array / Greedy — Farthest Reach | $O(n)$ | $O(1)$ |
| 38 | Design HashMap | [`38_design_hashmap.js`](./38_design_hashmap.js) | Hash Table / Design — Separate Chaining Buckets | $O(n / k)$ avg | $O(n + k)$ |
| 39 | Number of Islands | [`39_number_of_islands.js`](./39_number_of_islands.js) | DFS / BFS / Matrix — DFS Sink Island | $O(m \cdot n)$ | $O(m \cdot n)$ |
| 40 | Interleaving String | [`40_interleaving_string.js`](./40_interleaving_string.js) | Dynamic Programming / String — 1D DP | $O(m \cdot n)$ | $O(n)$ |

## 5. Cách xem và kiểm thử lời giải

- **Xem trực tiếp trên GitHub:** Mở từng file `.js` để đọc phần bình luận phân tích (`Guessed Category`, `Idea & Dry Run`, độ phức tạp `Time` / `Space`) cùng mã nguồn JavaScript.
- **Kiểm thử trên LeetCode:** Sao chép hàm lời giải vào trình biên dịch của từng bài tương ứng trên LeetCode để chạy test mẫu và nộp bài (`Submit`) kiểm tra toàn bộ test case.
- **Chạy thử nhanh trên máy (tùy chọn):** Nếu muốn chạy kiểm tra nhanh cục bộ bằng Node.js, bạn có thể tạo một file test riêng (ví dụ `test.js`) hoặc tạm thêm lời gọi hàm kèm vài test case mẫu vào cuối file khi chạy thử, sau đó xóa đi nếu muốn giữ file nộp gọn gàng.