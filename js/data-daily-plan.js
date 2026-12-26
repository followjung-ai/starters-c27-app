/**
 * Lịch ôn cuốn chiếu 30 ngày sẵn sàng (?day=1 ... ?day=30)
 * Tận dụng toàn bộ kho từ vựng 11 chủ đề, 4 điểm ngữ pháp cốt lõi, Names/Numbers & Succeed -> Authentic.
 */
window.DAILY_PLAN_30 = [
  // ===== NGÀY 1 – 10: Từ vựng 11 chủ đề + Nghe đánh vần Names/Numbers + 4 điểm ngữ pháp cốt lõi =====
  { day: 1, phase: "Giai đoạn 1 (Ngày 1–10)", title: "Clothes (Quần áo) + Đánh vần Names", topics: ["clothes", "names"], grammar: "plurals", focus: "vocab_names", mockRef: "SUCCEED_T1" },
  { day: 2, phase: "Giai đoạn 1 (Ngày 1–10)", title: "Sports (Thể thao) + a/an & Số nhiều", topics: ["sports"], grammar: "plurals", focus: "vocab_grammar", mockRef: "SUCCEED_T1" },
  { day: 3, phase: "Giai đoạn 1 (Ngày 1–10)", title: "Food & Drink (Phần 1) + Nghe số đếm 1–20", topics: ["food"], grammar: "plurals", focus: "vocab_names", mockRef: "SUCCEED_T2" },
  { day: 4, phase: "Giai đoạn 1 (Ngày 1–10)", title: "The Home (Ngôi nhà) + Giới từ vị trí", topics: ["home"], grammar: "prepositions", focus: "vocab_grammar", mockRef: "SUCCEED_T2" },
  { day: 5, phase: "Giai đoạn 1 (Ngày 1–10)", title: "Family & Friends + Hỏi-Đáp ngắn 1–3 từ", topics: ["family", "names"], grammar: "short_qa", focus: "vocab_names", mockRef: "SUCCEED_T3" },
  { day: 6, phase: "Giai đoạn 1 (Ngày 1–10)", title: "The World Around Us + Hiện tại tiếp diễn (V-ing)", topics: ["world"], grammar: "present_continuous", focus: "vocab_grammar", mockRef: "SUCCEED_T3" },
  { day: 7, phase: "Giai đoạn 1 (Ngày 1–10)", title: "The Face & Body + Danh từ số nhiều đặc biệt", topics: ["body"], grammar: "plurals", focus: "vocab_grammar", mockRef: "SUCCEED_T4" },
  { day: 8, phase: "Giai đoạn 1 (Ngày 1–10)", title: "School (Trường học) + Giới từ vị trí", topics: ["school"], grammar: "prepositions", focus: "vocab_grammar", mockRef: "SUCCEED_T4" },
  { day: 9, phase: "Giai đoạn 1 (Ngày 1–10)", title: "Toys & Transport + Hiện tại tiếp diễn", topics: ["toys", "transport"], grammar: "present_continuous", focus: "vocab_grammar", mockRef: "SUCCEED_T5" },
  { day: 10, phase: "Giai đoạn 1 (Ngày 1–10)", title: "Tổng ôn 11 Chủ đề + 4 Ngữ pháp cốt lõi & Names", topics: ["clothes", "food", "home", "names"], grammar: "short_qa", focus: "vocab_names", mockRef: "SUCCEED_T5" },

  // ===== NGÀY 11 – 20: Listening cắt lẻ từng câu (0.75x->1x) + Reading Part 1–5 có Highlight từ khóa =====
  { day: 11, phase: "Giai đoạn 2 (Ngày 11–20)", title: "Listening Part 1 (Nối tên) + Reading Part 1 (Tick/Cross)", topics: ["clothes", "family"], grammar: "present_continuous", focus: "listening_reading", mockRef: "MOCK_01", partIndex: 1 },
  { day: 12, phase: "Giai đoạn 2 (Ngày 11–20)", title: "Listening Part 2 (Đánh vần Names & Số) + Spelling R&W Part 3", topics: ["names", "toys"], grammar: "plurals", focus: "listening_reading", mockRef: "MOCK_01", partIndex: 2 },
  { day: 13, phase: "Giai đoạn 2 (Ngày 11–20)", title: "Listening Part 3 (Trắc nghiệm A/B/C) + Reading Part 2 (Yes/No)", topics: ["sports", "food"], grammar: "prepositions", focus: "listening_reading", mockRef: "MOCK_01", partIndex: 3 },
  { day: 14, phase: "Giai đoạn 2 (Ngày 11–20)", title: "Listening Part 4 (Tô màu vị trí) + Reading Part 4 (Điền từ)", topics: ["home", "body"], grammar: "prepositions", focus: "listening_reading", mockRef: "MOCK_01", partIndex: 4 },
  { day: 15, phase: "Giai đoạn 2 (Ngày 11–20)", title: "Reading Part 5 (Trả lời 1 từ) + Ôn Hỏi-Đáp ngắn", topics: ["world", "school"], grammar: "short_qa", focus: "listening_reading", mockRef: "MOCK_01", partIndex: 5 },
  { day: 16, phase: "Giai đoạn 2 (Ngày 11–20)", title: "Luyện Nghe tách câu (Succeed Test 1) + R&W Highlight", topics: ["clothes", "home"], grammar: "prepositions", focus: "listening_reading", mockRef: "SUCCEED_T1", partIndex: 1 },
  { day: 17, phase: "Giai đoạn 2 (Ngày 11–20)", title: "Luyện Đánh vần Names (Succeed Test 2) + Spelling", topics: ["names", "transport"], grammar: "plurals", focus: "listening_reading", mockRef: "SUCCEED_T2", partIndex: 2 },
  { day: 18, phase: "Giai đoạn 2 (Ngày 11–20)", title: "Luyện Nghe A/B/C (Succeed Test 3) + V-ing", topics: ["sports", "world"], grammar: "present_continuous", focus: "listening_reading", mockRef: "SUCCEED_T3", partIndex: 3 },
  { day: 19, phase: "Giai đoạn 2 (Ngày 11–20)", title: "Luyện Nghe Tô màu (Succeed Test 4) + Giới từ vị trí", topics: ["home", "toys"], grammar: "prepositions", focus: "listening_reading", mockRef: "SUCCEED_T4", partIndex: 4 },
  { day: 20, phase: "Giai đoạn 2 (Ngày 11–20)", title: "Tổng hợp Listening & Reading Part 1–5 (Succeed Test 5)", topics: ["food", "school", "body"], grammar: "short_qa", focus: "listening_reading", mockRef: "SUCCEED_T5", partIndex: 5 },

  // ===== NGÀY 21 – 30: Xoay vòng bộ đề Succeed -> Authentic Starters 1–4 =====
  { day: 21, phase: "Giai đoạn 3 (Ngày 21–30)", title: "Thực chiến Succeed Test 6 (L + R&W)", topics: ["clothes", "sports"], grammar: "present_continuous", focus: "exam_rotation", mockRef: "SUCCEED_T6" },
  { day: 22, phase: "Giai đoạn 3 (Ngày 21–30)", title: "Thực chiến Succeed Test 7 (L + R&W)", topics: ["food", "home"], grammar: "prepositions", focus: "exam_rotation", mockRef: "SUCCEED_T7" },
  { day: 23, phase: "Giai đoạn 3 (Ngày 21–30)", title: "Thực chiến Succeed Test 8 (L + R&W)", topics: ["family", "school"], grammar: "short_qa", focus: "exam_rotation", mockRef: "SUCCEED_T8" },
  { day: 24, phase: "Giai đoạn 3 (Ngày 21–30)", title: "Thực chiến Authentic Starters 1 – Test 1", topics: ["toys", "transport"], grammar: "plurals", focus: "exam_rotation", mockRef: "AUTH1_T1" },
  { day: 25, phase: "Giai đoạn 3 (Ngày 21–30)", title: "Thực chiến Authentic Starters 1 – Test 2", topics: ["world", "body"], grammar: "present_continuous", focus: "exam_rotation", mockRef: "AUTH1_T2" },
  { day: 26, phase: "Giai đoạn 3 (Ngày 21–30)", title: "Thực chiến Authentic Starters 2 – Test 1", topics: ["clothes", "food"], grammar: "prepositions", focus: "exam_rotation", mockRef: "AUTH2_T1" },
  { day: 27, phase: "Giai đoạn 3 (Ngày 21–30)", title: "Thực chiến Authentic Starters 2 – Test 2", topics: ["home", "family"], grammar: "short_qa", focus: "exam_rotation", mockRef: "AUTH2_T2" },
  { day: 28, phase: "Giai đoạn 3 (Ngày 21–30)", title: "Thực chiến Authentic Starters 3 – Test 1", topics: ["sports", "school"], grammar: "plurals", focus: "exam_rotation", mockRef: "AUTH3_T1" },
  { day: 29, phase: "Giai đoạn 3 (Ngày 21–30)", title: "Thực chiến Authentic Starters 4 – Test 1", topics: ["toys", "transport", "names"], grammar: "present_continuous", focus: "exam_rotation", mockRef: "AUTH4_T1" },
  { day: 30, phase: "Giai đoạn 3 (Ngày 21–30)", title: "TỔNG ÔN VỀ ĐÍCH 15 KHIÊN (Final Test)", topics: ["clothes", "food", "home", "school", "names"], grammar: "short_qa", focus: "exam_rotation", mockRef: "FINAL_TEST" }
];
