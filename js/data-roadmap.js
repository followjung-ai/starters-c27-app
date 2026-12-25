/**
 * Lộ trình 36 buổi học TINH GỌN chia 4 Chặng & 3 Ưu tiên cốt lõi Pre A1 Starters:
 * - Ưu tiên 1 (p1): Từ vựng 11 chủ đề + Flashcard + Ear Training
 * - Ưu tiên 2 (p2): Spelling & Điền từ R&W Part 3-5 + 4 điểm ngữ pháp cốt lõi
 * - Ưu tiên 3 (p3): Phòng thi ảo 4 kỹ năng (Succeed -> Authentic -> Mock/Final)
 * Đã cắt bỏ hoàn toàn ngữ pháp thừa (Present Simple, Can/Can't, Possessives, This/That...)
 * và chỉ giữ đúng 4 điểm ngữ pháp cốt lõi Starters!
 */
window.ROADMAP_PRIORITIES = [
  { id: "p1", label: "Ưu tiên 1: Từ vựng 11 chủ đề + Ear Training", icon: "🎧", color: "#3b82f6" },
  { id: "p2", label: "Ưu tiên 2: Spelling, R&W Part 3–5 & 4 Ngữ pháp cốt lõi", icon: "✍️", color: "#8b5cf6" },
  { id: "p3", label: "Ưu tiên 3: Phòng thi ảo 4 kỹ năng (Succeed → Authentic)", icon: "🎯", color: "#10b981" }
];

window.ROADMAP_STAGES = [
  {
    id: 1,
    name: "Chặng 1: Từ vựng nền tảng & 2 Ngữ pháp đầu",
    range: "Buổi 1 – 8",
    sessions: [1, 2, 3, 4, 5, 6, 7, 8],
    color: "#3b82f6",
    bg: "#eff6ff",
    desc: "Ưu tiên 1 & 2: Clothes, Names/Numbers, Sports, Food & Drink, The Home + Ngữ pháp cốt lõi (a/an & số nhiều, Giới từ vị trí) + Succeed Tests 1–4."
  },
  {
    id: 2,
    name: "Chặng 2: Hoàn thiện 11 Chủ đề & 4 Ngữ pháp cốt lõi",
    range: "Buổi 9 – 16",
    sessions: [9, 10, 11, 12, 13, 14, 15, 16],
    color: "#8b5cf6",
    bg: "#f5f3ff",
    desc: "Ưu tiên 1 & 2: Family, World, Face & Body, School + Ngữ pháp cốt lõi (is/are + V-ing, Hỏi-Đáp 1–3 từ) + Spelling R&W Part 3–5 + Succeed Tests 5–8."
  },
  {
    id: 3,
    name: "Chặng 3: Tăng tốc Phòng thi ảo (Succeed → Authentic 1–2)",
    range: "Buổi 17 – 24",
    sessions: [17, 18, 19, 20, 21, 22, 23, 24],
    color: "#f59e0b",
    bg: "#fffbeb",
    desc: "Ưu tiên 3: Toys & Transport, Mock Test 01–02 & giải bộ đề Authentic Starters 1–2. Có lịch Ôn bù Tết giữa Buổi 19 và 20."
  },
  {
    id: 4,
    name: "Chặng 4: Về đích 15 Khiên (Authentic 3–4 & Mock/Final)",
    range: "Buổi 25 – 36",
    sessions: [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36],
    color: "#10b981",
    bg: "#ecfdf5",
    desc: "Ưu tiên 3: Thực chiến Authentic Starters 3–4, Mock Test 03–06 và Final Test trọn bộ 4 kỹ năng."
  }
];

window.ROADMAP_SESSIONS = [
  // ================= CHẶNG 1 (Buổi 1 - 8) =================
  {
    session: 1, stage: 1, priority: "p1", date: "14/12/2026",
    book: "Word List • Succeed in Starters Test 1",
    title: "Từ vựng: Clothes (Quần áo) + Ear Training",
    content: "Ưu tiên 1: Học thuộc 19 từ Clothes qua Flashcard & Luyện tai nghe. Làm quen Succeed Test 1.",
    homework: "Lật Flashcard Clothes + làm Ôn cuốn chiếu Buổi 1 + mở Succeed Test 1 (Bước 1 nghe 0.75x).",
    topics: ["clothes"], grammarId: null, mockTestId: "SUCCEED_T1", extraLinks: []
  },
  {
    session: 2, stage: 1, priority: "p1", date: "16/12/2026",
    book: "Names & Numbers • Succeed in Starters Test 1",
    title: "Luyện tai nghe: Đánh vần Names & Số đếm (1–20)",
    content: "Ưu tiên 1: Luyện nghe đánh vần 20 tên riêng chuẩn Cambridge & số 1–20 cho Listening Part 2.",
    homework: "Làm bài Luyện tai đánh vần Names & Spelling R&W Part 3–5 của Succeed Test 1.",
    topics: ["names", "school"], grammarId: "short_qa", mockTestId: "SUCCEED_T1", extraLinks: []
  },
  {
    session: 3, stage: 1, priority: "p1", date: "18/12/2026",
    book: "Word List • Succeed in Starters Test 2",
    title: "Từ vựng: Sports (Thể thao) + Ear Training",
    content: "Ưu tiên 1: Học 14 từ Sports + Luyện nghe cụm từ ngắn + Succeed Test 2.",
    homework: "Học Flashcard Sports + làm Ôn cuốn chiếu 70–30 (trộn Clothes & Names).",
    topics: ["sports"], grammarId: null, mockTestId: "SUCCEED_T2", extraLinks: []
  },
  {
    session: 4, stage: 1, priority: "p2", date: "21/12/2026",
    book: "Ngữ pháp cốt lõi #1 • Succeed in Starters Test 2",
    title: "Ngữ pháp cốt lõi #1: a/an & Danh từ số nhiều (-s/-es)",
    content: "Ưu tiên 2: Thực hành a/an, số nhiều -s/-es & bất quy tắc (feet, children) + Spelling R&W Part 3–5.",
    homework: "Làm Ôn cuốn chiếu 70–30 (tập trung a/an & số nhiều) + R&W Succeed Test 2.",
    topics: ["sports", "clothes"], grammarId: "plurals", mockTestId: "SUCCEED_T2", extraLinks: []
  },
  {
    session: 5, stage: 1, priority: "p1", date: "23/12/2026",
    book: "Word List • Succeed in Starters Test 3",
    title: "Từ vựng: Food & Drink + Ear Training",
    content: "Ưu tiên 1: Học nhóm từ Food & Drink + Luyện nghe phân biệt món ăn + Succeed Test 3.",
    homework: "Flashcard Food & Drink + Daily Challenge 5 phút.",
    topics: ["food"], grammarId: "plurals", mockTestId: "SUCCEED_T3", extraLinks: []
  },
  {
    session: 6, stage: 1, priority: "p2", date: "28/12/2026",
    book: "Spelling & R&W Part 3–5 • Succeed in Starters Test 3",
    title: "Spelling & Điền từ R&W Part 3–5 + Hỏi đáp ngắn",
    content: "Ưu tiên 2: Luyện sắp xếp chữ cái, điền từ 1 từ (R&W Part 3–5) & mẫu hỏi đáp ngắn (What colour, Do you like).",
    homework: "Làm Ôn cuốn chiếu 70–30 Buổi 6 + giải Hộp từ hay quên.",
    topics: ["food", "clothes", "names"], grammarId: "short_qa", mockTestId: "SUCCEED_T3", extraLinks: []
  },
  {
    session: 7, stage: 1, priority: "p1", date: "30/12/2026",
    book: "Word List • Succeed in Starters Test 4",
    title: "Từ vựng: The Home (Ngôi nhà) + Ear Training",
    content: "Ưu tiên 1: Học 39 từ The Home + Luyện nghe đồ vật trong phòng + Succeed Test 4.",
    homework: "Flashcard The Home + Ôn cuốn chiếu Buổi 7.",
    topics: ["home"], grammarId: null, mockTestId: "SUCCEED_T4", extraLinks: []
  },
  {
    session: 8, stage: 1, priority: "p2", date: "04/01/2027",
    book: "Ngữ pháp cốt lõi #2 • Succeed in Starters Test 4",
    title: "Ngữ pháp cốt lõi #2: Giới từ chỉ vị trí (in/on/under/between...)",
    content: "Ưu tiên 2: Nắm chắc 7 giới từ vị trí cho Listening Part 4 & Speaking Part 1 + R&W Succeed Test 4.",
    homework: "Làm Ôn cuốn chiếu Giới từ vị trí + Listening Bước 2 Succeed Test 4.",
    topics: ["home"], grammarId: "prepositions", mockTestId: "SUCCEED_T4", extraLinks: []
  },

  // ================= CHẶNG 2 (Buổi 9 - 16) =================
  {
    session: 9, stage: 2, priority: "p1", date: "06/01/2027",
    book: "Word List • Succeed in Starters Test 5",
    title: "Từ vựng: Family & Friends + Ear Training",
    content: "Ưu tiên 1: Học 24 từ Family & Friends + Luyện nghe nối nhân vật + Succeed Test 5.",
    homework: "Flashcard Family & Friends + Ôn cuốn chiếu 70–30.",
    topics: ["family"], grammarId: "plurals", mockTestId: "SUCCEED_T5", extraLinks: []
  },
  {
    session: 10, stage: 2, priority: "p2", date: "08/01/2027",
    book: "Spelling & R&W Part 3–5 • Succeed in Starters Test 5",
    title: "Spelling & Câu hỏi ngắn (How many / Where / Do you like)",
    content: "Ưu tiên 2: Luyện trả lời ngắn 1–3 từ chuẩn Starters & chữa R&W Succeed Test 5.",
    homework: "Làm Ôn cuốn chiếu Buổi 10 + Daily Challenge 5 phút.",
    topics: ["family", "names"], grammarId: "short_qa", mockTestId: "SUCCEED_T5", extraLinks: []
  },
  {
    session: 11, stage: 2, priority: "p1", date: "11/01/2027",
    book: "Word List • Succeed in Starters Test 6",
    title: "Từ vựng: The World Around Us + Ear Training",
    content: "Ưu tiên 1: Học 28 từ The World Around Us + Succeed Test 6.",
    homework: "Flashcard World Around Us + Ôn cuốn chiếu 70–30.",
    topics: ["world"], grammarId: "prepositions", mockTestId: "SUCCEED_T6", extraLinks: []
  },
  {
    session: 12, stage: 2, priority: "p2", date: "13/01/2027",
    book: "Ngữ pháp cốt lõi #3 • Succeed in Starters Test 6",
    title: "Ngữ pháp cốt lõi #3: Hiện tại tiếp diễn (is/are + V-ing)",
    content: "Ưu tiên 2: Mô tả tranh đang làm gì (is/are + V-ing) cho Listening Part 1, R&W Part 2 & Speaking.",
    homework: "Ôn cuốn chiếu Hiện tại tiếp diễn + R&W Succeed Test 6.",
    topics: ["world", "sports"], grammarId: "present_continuous", mockTestId: "SUCCEED_T6", extraLinks: []
  },
  {
    session: 13, stage: 2, priority: "p1", date: "15/01/2027",
    book: "Word List • Succeed in Starters Test 7",
    title: "Từ vựng: The Face & Body + Ear Training",
    content: "Ưu tiên 1: Học 18 từ Face & Body (chú ý foot/feet, tooth/teeth) + Succeed Test 7.",
    homework: "Flashcard Face & Body + Ôn cuốn chiếu 70–30.",
    topics: ["body"], grammarId: "plurals", mockTestId: "SUCCEED_T7", extraLinks: []
  },
  {
    session: 14, stage: 2, priority: "p2", date: "18/01/2027",
    book: "Spelling & R&W Part 3–5 • Succeed in Starters Test 7",
    title: "Luyện Spelling + Mô tả tranh (is/are + V-ing)",
    content: "Ưu tiên 2: Tổng luyện Spelling từ khó, R&W Part 3–5 & câu mô tả tranh Succeed Test 7.",
    homework: "Làm Ôn cuốn chiếu Buổi 14 + Hộp từ hay quên.",
    topics: ["body", "sports"], grammarId: "present_continuous", mockTestId: "SUCCEED_T7", extraLinks: []
  },
  {
    session: 15, stage: 2, priority: "p1", date: "20/01/2027",
    book: "Word List • Succeed in Starters Test 8",
    title: "Từ vựng: School (Trường học) + Ear Training",
    content: "Ưu tiên 1: Học 27 từ School + Succeed Test 8.",
    homework: "Flashcard School + Ôn cuốn chiếu 70–30.",
    topics: ["school"], grammarId: "prepositions", mockTestId: "SUCCEED_T8", extraLinks: []
  },
  {
    session: 16, stage: 2, priority: "p2", date: "22/01/2027",
    book: "Ngữ pháp cốt lõi #4 • Succeed in Starters Test 8",
    title: "Ngữ pháp cốt lõi #4: Tổng ôn 4 điểm ngữ pháp & R&W Part 3–5",
    content: "Ưu tiên 2: Chốt chắc 4 điểm ngữ pháp cốt lõi + Hỏi đáp 1–3 từ chuẩn bị sang Chặng 3 luyện đề Authentic.",
    homework: "Hoàn thành Succeed Test 8 trong Phòng thi ảo & Daily Challenge.",
    topics: ["school", "family"], grammarId: "short_qa", mockTestId: "SUCCEED_T8", extraLinks: []
  },

  // ================= CHẶNG 3 (Buổi 17 - 24) =================
  {
    session: 17, stage: 3, priority: "p3", date: "25/01/2027",
    book: "Word List • Mock Test 01 (Collins Test 1)",
    title: "Từ vựng Toys & Transport + Mock Test 01",
    content: "Hoàn thiện chủ đề Toys & Transport + Thi thử Mock Test 01 trọn bộ 4 kỹ năng.",
    homework: "Học Toys & Transport + mở Mock Test 01 trong Phòng thi ảo.",
    topics: ["toys", "transport"], grammarId: "prepositions", mockTestId: "MOCK_01", extraLinks: []
  },
  {
    session: 18, stage: 3, priority: "p3", date: "27/01/2027",
    book: "Authentic Starters 1 – Test 1",
    title: "Phòng thi ảo: Authentic Starters 1 – Test 1",
    content: "Ưu tiên 3: Thực chiến đề thi thật Cambridge Authentic 1 – Test 1 (Listening 3 bước + R&W + Speaking).",
    homework: "Làm Authentic 1 – Test 2 & ôn Hộp từ hay quên.",
    topics: ["toys", "transport", "home"], grammarId: "present_continuous", mockTestId: "AUTH1_T1", extraLinks: []
  },
  {
    session: 19, stage: 3, priority: "p3", date: "29/01/2027",
    book: "Authentic Starters 1 – Test 2",
    title: "Phòng thi ảo: Authentic Starters 1 – Test 2 (Trước nghỉ Tết)",
    content: "Ưu tiên 3: Chữa & thực hành Authentic 1 – Test 2. Dặn dò nhiệm vụ Daily Challenge xuyên Tết.",
    homework: "Duy trì Daily Challenge 5 phút/ngày trong dịp Tết để giữ Chuỗi Streak!",
    topics: ["food", "clothes", "family"], grammarId: "short_qa", mockTestId: "AUTH1_T2",
    tetNoteAfter: "🧧 Ôn bù Tết (29/01 → 15/02/2027): Giữa Buổi 19 và Buổi 20, các con duy trì Daily Challenge 5 phút mỗi ngày để giữ Streak, xóa sạch Hộp từ hay quên và luyện nghe Bước 1–2 đề Authentic 1 – Test 3 nhé!",
    extraLinks: []
  },
  {
    session: 20, stage: 3, priority: "p3", date: "15/02/2027",
    book: "Authentic Starters 1 – Test 3",
    title: "Phòng thi ảo: Authentic Starters 1 – Test 3 (Khai xuân)",
    content: "Ưu tiên 3: Khai xuân thực chiến Authentic 1 – Test 3 trọn bộ 4 kỹ năng.",
    homework: "Ôn cuốn chiếu 70–30 + phiếu tham khảo Liveworksheets.",
    topics: ["world", "body", "school"], grammarId: "plurals", mockTestId: "AUTH1_T3",
    extraLinks: [{ label: "Phiếu luyện tập thêm (Liveworksheets)", url: "https://www.liveworksheets.com/node/6946561" }]
  },
  {
    session: 21, stage: 3, priority: "p3", date: "17/02/2027",
    book: "Mock Test 02 (Collins Test 2)",
    title: "Thi thử Mock Test 02 (Collins Test 2)",
    content: "Ưu tiên 3: Thi thử 15 Khiên Mock Test 02 với audio MP3 gốc.",
    homework: "Luyện lại câu sai của Mock Test 02 & mở Authentic 2 – Test 1.",
    topics: ["clothes", "sports", "food", "home"], grammarId: "prepositions", mockTestId: "MOCK_02", extraLinks: []
  },
  {
    session: 22, stage: 3, priority: "p3", date: "19/02/2027",
    book: "Authentic Starters 2 – Test 1",
    title: "Phòng thi ảo: Authentic Starters 2 – Test 1",
    content: "Ưu tiên 3: Thực chiến Authentic 2 – Test 1 (Listening + R&W + Speaking).",
    homework: "Làm Authentic 2 – Test 2 & Daily Challenge.",
    topics: ["family", "world"], grammarId: "present_continuous", mockTestId: "AUTH2_T1", extraLinks: []
  },
  {
    session: 23, stage: 3, priority: "p3", date: "22/02/2027",
    book: "Authentic Starters 2 – Test 2",
    title: "Phòng thi ảo: Authentic Starters 2 – Test 2",
    content: "Ưu tiên 3: Thực chiến Authentic 2 – Test 2.",
    homework: "Làm Authentic 2 – Test 3 & ôn Hộp từ hay quên.",
    topics: ["body", "school"], grammarId: "short_qa", mockTestId: "AUTH2_T2", extraLinks: []
  },
  {
    session: 24, stage: 3, priority: "p3", date: "24/02/2027",
    book: "Authentic Starters 2 – Test 3",
    title: "Phòng thi ảo: Authentic Starters 2 – Test 3",
    content: "Ưu tiên 3: Thực chiến Authentic 2 – Test 3 & tổng kết Chặng 3.",
    homework: "Phiếu Liveworksheets tham khảo + Daily Challenge 5 phút.",
    topics: ["toys", "transport", "names"], grammarId: "plurals", mockTestId: "AUTH2_T3",
    extraLinks: [{ label: "Phiếu luyện tập thêm (Liveworksheets)", url: "https://www.liveworksheets.com/node/6965720" }]
  },

  // ================= CHẶNG 4 (Buổi 25 - 36) =================
  {
    session: 25, stage: 4, priority: "p3", date: "26/02/2027",
    book: "Mock Test 03 (Collins Test 3)",
    title: "Thi thử Mock Test 03 (Collins Test 3)",
    content: "Ưu tiên 3: Thi thử chuẩn Cambridge Bước 3 (1x, tối đa 2 lần nghe).",
    homework: "Làm Authentic 3 – Test 1.",
    topics: ["clothes", "food", "home", "toys"], grammarId: "prepositions", mockTestId: "MOCK_03", extraLinks: []
  },
  {
    session: 26, stage: 4, priority: "p3", date: "01/03/2027",
    book: "Authentic Starters 3 – Test 1",
    title: "Phòng thi ảo: Authentic Starters 3 – Test 1",
    content: "Ưu tiên 3: Thực chiến Authentic 3 – Test 1.",
    homework: "Làm Authentic 3 – Test 2.",
    topics: ["sports", "family"], grammarId: "present_continuous", mockTestId: "AUTH3_T1", extraLinks: []
  },
  {
    session: 27, stage: 4, priority: "p3", date: "03/03/2027",
    book: "Authentic Starters 3 – Test 2",
    title: "Phòng thi ảo: Authentic Starters 3 – Test 2",
    content: "Ưu tiên 3: Thực chiến Authentic 3 – Test 2.",
    homework: "Làm Authentic 3 – Test 3.",
    topics: ["world", "transport"], grammarId: "short_qa", mockTestId: "AUTH3_T2", extraLinks: []
  },
  {
    session: 28, stage: 4, priority: "p3", date: "05/03/2027",
    book: "Authentic Starters 3 – Test 3",
    title: "Phòng thi ảo: Authentic Starters 3 – Test 3",
    content: "Ưu tiên 3: Thực chiến Authentic 3 – Test 3.",
    homework: "Phiếu Liveworksheets tham khảo + Daily Challenge.",
    topics: ["body", "school", "names"], grammarId: "plurals", mockTestId: "AUTH3_T3",
    extraLinks: [
      { label: "Listening - Skills Builder Test 4", url: "https://www.liveworksheets.com/worksheet/en/starters-skills-builder-1-test-4-listening/7751717" },
      { label: "R&W - Skills Builder Test 4", url: "https://www.liveworksheets.com/th/worksheet/en/starters-skills-builder-2-test-4-rw/7764037" }
    ]
  },
  {
    session: 29, stage: 4, priority: "p3", date: "08/03/2027",
    book: "Mock Test 04 (Practice Tests PLUS - Test 1)",
    title: "Thi thử Mock Test 04 (PLUS Test 1)",
    content: "Ưu tiên 3: Thi thử trọn bộ 4 kỹ năng Mock Test 04.",
    homework: "Làm Authentic 4 – Test 1.",
    topics: ["clothes", "sports", "food", "home"], grammarId: "prepositions", mockTestId: "MOCK_04", extraLinks: []
  },
  {
    session: 30, stage: 4, priority: "p3", date: "10/03/2027",
    book: "Authentic Starters 4 – Test 1",
    title: "Phòng thi ảo: Authentic Starters 4 – Test 1",
    content: "Ưu tiên 3: Thực chiến Authentic 4 – Test 1 (bộ đề mới nhất 2022).",
    homework: "Làm Authentic 4 – Test 2.",
    topics: ["family", "world", "body"], grammarId: "present_continuous", mockTestId: "AUTH4_T1", extraLinks: []
  },
  {
    session: 31, stage: 4, priority: "p3", date: "12/03/2027",
    book: "Authentic Starters 4 – Test 2",
    title: "Phòng thi ảo: Authentic Starters 4 – Test 2",
    content: "Ưu tiên 3: Thực chiến Authentic 4 – Test 2.",
    homework: "Làm Authentic 4 – Test 3.",
    topics: ["school", "toys", "transport"], grammarId: "short_qa", mockTestId: "AUTH4_T2", extraLinks: []
  },
  {
    session: 32, stage: 4, priority: "p3", date: "15/03/2027",
    book: "Authentic Starters 4 – Test 3",
    title: "Phòng thi ảo: Authentic Starters 4 – Test 3",
    content: "Ưu tiên 3: Thực chiến Authentic 4 – Test 3.",
    homework: "Phiếu Liveworksheets tham khảo + Daily Challenge.",
    topics: ["food", "home", "names"], grammarId: "plurals", mockTestId: "AUTH4_T3",
    extraLinks: [
      { label: "Listening - Skills Builder Test 5", url: "https://www.liveworksheets.com/worksheet/en/starters-skills-builder-1-test-5-listening/7752073" },
      { label: "R&W - Skills Builder Test 5", url: "https://www.liveworksheets.com/es/worksheet/en/starters-skills-builder-1-test-5-rw/7752061" }
    ]
  },
  {
    session: 33, stage: 4, priority: "p3", date: "17/03/2027",
    book: "Mock Test 05 (Practice Tests PLUS - Test 2)",
    title: "Thi thử Mock Test 05 (PLUS Test 2)",
    content: "Ưu tiên 3: Thi thử Mock Test 05 chế độ Thi thật (Bước 3).",
    homework: "Ôn Hộp từ hay quên & luyện thêm Liveworksheets.",
    topics: ["clothes", "sports", "world", "transport"], grammarId: "prepositions", mockTestId: "MOCK_05",
    extraLinks: [
      { label: "Listening Practice (Liveworksheets)", url: "https://www.liveworksheets.com/worksheet/en/english/7836826" },
      { label: "R&W Practice (Liveworksheets)", url: "https://www.liveworksheets.com/worksheet/en/english/7839804" }
    ]
  },
  {
    session: 34, stage: 4, priority: "p3", date: "19/03/2027",
    book: "Mock Test 06 (Practice Tests PLUS - Test 3)",
    title: "Thi thử Mock Test 06 (PLUS Test 3)",
    content: "Ưu tiên 3: Thi thử Mock Test 06 chế độ Thi thật (Bước 3).",
    homework: "Tổng ôn 11 chủ đề từ vựng & 4 điểm ngữ pháp cốt lõi.",
    topics: ["family", "body", "school", "toys"], grammarId: "present_continuous", mockTestId: "MOCK_06",
    extraLinks: [
      { label: "Listening Practice (Liveworksheets)", url: "https://www.liveworksheets.com/worksheet/en/english-second-language-esl/7635796" },
      { label: "R&W Practice (Liveworksheets)", url: "https://www.liveworksheets.com/worksheet/en/english-second-language-esl/7632398" }
    ]
  },
  {
    session: 35, stage: 4, priority: "p3", date: "22/03/2027",
    book: "Final Test (Practice Tests PLUS - Test 5)",
    title: "FINAL TEST: Listening + Reading & Writing",
    content: "Kiểm tra cuối khóa chuẩn Cambridge Starters (15 Khiên).",
    homework: "Chuẩn bị phần Speaking Final Test.",
    topics: ["clothes", "sports", "food", "home", "family", "world"], grammarId: "short_qa", mockTestId: "FINAL_TEST",
    extraLinks: [{ label: "Phiếu tổng ôn Final Test (Liveworksheets)", url: "https://www.liveworksheets.com/node/2578085" }]
  },
  {
    session: 36, stage: 4, priority: "p3", date: "24/03/2027",
    book: "Final Test Speaking + Consolidation",
    title: "FINAL TEST: Speaking & Tổng kết vinh danh 15 Khiên",
    content: "Thi nói Final Test 1-1 & Tổng kết vinh danh 15 Khiên Starters!",
    homework: "Chúc mừng các con hoàn thành xuất sắc lộ trình Starters!",
    topics: ["body", "school", "toys", "transport", "names"], grammarId: "short_qa", mockTestId: "FINAL_TEST", extraLinks: []
  }
];
