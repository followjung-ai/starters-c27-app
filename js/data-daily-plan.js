/**
 * Chuỗi giao BTVN 36 buổi (?day=1 -> ?day=36) — MỖI BUỔI ĐỦ 4 KỸ NĂNG MINI (12–15 phút):
 *   1. Listening (3–4p)  |  2. Reading (2–3p)  |  3. Writing (2–3p)  |  4. Speaking (2–3p)
 * - Buổi 1–10: Từ vựng 11 chủ đề + Nghe đánh vần Names/Numbers + 4 ngữ pháp cốt lõi
 * - Buổi 11–26: Cày chắc từng Part của Succeed in Starters (khóa 2 bước: Bước 1 nghe lẻ -> Bước 2 tương tác 2D)
 *     + Buổi 11–14: Part 1 (Nối dây 2D nút tròn 1–5)
 *     + Buổi 15–18: Part 2 (Nghe tên & số)
 *     + Buổi 19–22: Part 3 (Trắc nghiệm A/B/C)
 *     + Buổi 23–26: Part 4 (Tô màu 2D nút tròn 1–5)
 * - Buổi 27–36: Thực chiến Authentic Starters & tổng ôn câu hay sai
 */
window.DAILY_PLAN_36 = [
  // ===== BUỔI 1–10: NỀN TẢNG 11 CHỦ ĐỀ + NAMES/NUMBERS + 4 NGỮ PHÁP LÕI =====
  { day: 1, phase: "Buổi 1–10 • Nền tảng", title: "Clothes + Đánh vần Names", topics: ["clothes", "names"], grammar: "plurals", listenMode: "vocab_names", readType: "tickcross", writeType: "spelling", speakScene: "images/scenes/mock01_S_scene.png" },
  { day: 2, phase: "Buổi 1–10 • Nền tảng", title: "Sports + a/an & Số nhiều", topics: ["sports", "names"], grammar: "plurals", listenMode: "vocab_names", readType: "yesno", writeType: "spelling", speakScene: "images/scenes/park_S_scene.png" },
  { day: 3, phase: "Buổi 1–10 • Nền tảng", title: "Food & Drink + Nghe số đếm 1–20", topics: ["food"], grammar: "plurals", listenMode: "vocab_numbers", readType: "grammar", writeType: "short1", speakScene: "images/scenes/mock01_L_p1.png" },
  { day: 4, phase: "Buổi 1–10 • Nền tảng", title: "The Home + Giới từ vị trí", topics: ["home"], grammar: "prepositions", listenMode: "vocab_names", readType: "tickcross", writeType: "spelling", speakScene: "images/scenes/mock01_S_scene.png" },
  { day: 5, phase: "Buổi 1–10 • Nền tảng", title: "Family & Friends + Hỏi-Đáp ngắn", topics: ["family", "names"], grammar: "short_qa", listenMode: "vocab_names", readType: "yesno", writeType: "short1", speakScene: "images/scenes/succeed_t1_L_p1.png" },
  { day: 6, phase: "Buổi 1–10 • Nền tảng", title: "The World Around Us + is/are + V-ing", topics: ["world"], grammar: "present_continuous", listenMode: "vocab_numbers", readType: "grammar", writeType: "spelling", speakScene: "images/scenes/mock01_RW_p2.png" },
  { day: 7, phase: "Buổi 1–10 • Nền tảng", title: "Face & Body + Số nhiều đặc biệt", topics: ["body"], grammar: "plurals", listenMode: "vocab_names", readType: "tickcross", writeType: "short1", speakScene: "images/scenes/park_S_scene.png" },
  { day: 8, phase: "Buổi 1–10 • Nền tảng", title: "School + Giới từ vị trí", topics: ["school"], grammar: "prepositions", listenMode: "vocab_numbers", readType: "yesno", writeType: "spelling", speakScene: "images/scenes/mock01_S_scene.png" },
  { day: 9, phase: "Buổi 1–10 • Nền tảng", title: "Toys & Transport + Hiện tại tiếp diễn", topics: ["toys", "transport"], grammar: "present_continuous", listenMode: "vocab_names", readType: "grammar", writeType: "spelling", speakScene: "images/scenes/succeed_t1_L_p1.png" },
  { day: 10, phase: "Buổi 1–10 • Nền tảng", title: "Tổng ôn 11 Chủ đề + 4 Ngữ pháp cốt lõi", topics: ["clothes", "food", "home", "names"], grammar: "short_qa", listenMode: "vocab_names", readType: "yesno", writeType: "short1", speakScene: "images/scenes/park_S_scene.png" },

  // ===== BUỔI 11–14: SUCCEED PART 1 (NỐI DÂY 2D — KHÓA 2 BƯỚC) =====
  { day: 11, phase: "Buổi 11–14 • Succeed P1", title: "Succeed P1 (Nối tên 2 bước) + Clothes", topics: ["clothes", "family"], grammar: "present_continuous", listenMode: "succeed_p1", mockRef: "SUCCEED_T1", readType: "tickcross", writeType: "spelling", speakScene: "images/scenes/succeed_t1_L_p1.png" },
  { day: 12, phase: "Buổi 11–14 • Succeed P1", title: "Succeed P1 (Nối tên 2 bước) + Sports", topics: ["sports", "names"], grammar: "present_continuous", listenMode: "succeed_p1", mockRef: "SUCCEED_T1", readType: "yesno", writeType: "short1", speakScene: "images/scenes/succeed_t1_L_p1.png" },
  { day: 13, phase: "Buổi 11–14 • Succeed P1", title: "Succeed P1 (Nối tên 2 bước) + Toys", topics: ["toys", "clothes"], grammar: "prepositions", listenMode: "succeed_p1", mockRef: "SUCCEED_T1", readType: "grammar", writeType: "spelling", speakScene: "images/scenes/park_L_p1.png" },
  { day: 14, phase: "Buổi 11–14 • Succeed P1", title: "Succeed P1 (Nối tên 2 bước) + World", topics: ["world", "family"], grammar: "present_continuous", listenMode: "succeed_p1", mockRef: "SUCCEED_T1", readType: "tickcross", writeType: "short1", speakScene: "images/scenes/park_L_p1.png" },

  // ===== BUỔI 15–18: SUCCEED PART 2 (NGHE TÊN & SỐ — KHÓA 2 BƯỚC) =====
  { day: 15, phase: "Buổi 15–18 • Succeed P2", title: "Succeed P2 (Đánh vần Tên & Số) + School", topics: ["names", "school"], grammar: "short_qa", listenMode: "succeed_p2", mockRef: "SUCCEED_T1", readType: "yesno", writeType: "spelling", speakScene: "images/scenes/mock01_S_scene.png" },
  { day: 16, phase: "Buổi 15–18 • Succeed P2", title: "Succeed P2 (Đánh vần Tên & Số) + Toys", topics: ["names", "toys"], grammar: "plurals", listenMode: "succeed_p2", mockRef: "SUCCEED_T1", readType: "grammar", writeType: "short1", speakScene: "images/scenes/park_S_scene.png" },
  { day: 17, phase: "Buổi 15–18 • Succeed P2", title: "Succeed P2 (Đánh vần Tên & Số) + Family", topics: ["names", "family"], grammar: "short_qa", listenMode: "succeed_p2", mockRef: "SUCCEED_T1", readType: "tickcross", writeType: "spelling", speakScene: "images/scenes/mock01_L_p1.png" },
  { day: 18, phase: "Buổi 15–18 • Succeed P2", title: "Succeed P2 (Đánh vần Tên & Số) + Home", topics: ["names", "home"], grammar: "prepositions", listenMode: "succeed_p2", mockRef: "SUCCEED_T1", readType: "yesno", writeType: "short1", speakScene: "images/scenes/mock01_S_scene.png" },

  // ===== BUỔI 19–22: SUCCEED PART 3 (TRẮC NGHIỆM A/B/C — KHÓA 2 BƯỚC) =====
  { day: 19, phase: "Buổi 19–22 • Succeed P3", title: "Succeed P3 (Nghe A/B/C) + Food & Drink", topics: ["food", "world"], grammar: "short_qa", listenMode: "succeed_p3", mockRef: "SUCCEED_T1", readType: "grammar", writeType: "spelling", speakScene: "images/scenes/mock01_RW_p2.png" },
  { day: 20, phase: "Buổi 19–22 • Succeed P3", title: "Succeed P3 (Nghe A/B/C) + Sports", topics: ["sports", "body"], grammar: "present_continuous", listenMode: "succeed_p3", mockRef: "SUCCEED_T1", readType: "tickcross", writeType: "short1", speakScene: "images/scenes/park_S_scene.png" },
  { day: 21, phase: "Buổi 19–22 • Succeed P3", title: "Succeed P3 (Nghe A/B/C) + Transport", topics: ["transport", "world"], grammar: "plurals", listenMode: "succeed_p3", mockRef: "SUCCEED_T1", readType: "yesno", writeType: "spelling", speakScene: "images/scenes/mock01_RW_p5.png" },
  { day: 22, phase: "Buổi 19–22 • Succeed P3", title: "Succeed P3 (Nghe A/B/C) + Home", topics: ["home", "food"], grammar: "prepositions", listenMode: "succeed_p3", mockRef: "SUCCEED_T1", readType: "grammar", writeType: "short1", speakScene: "images/scenes/mock01_S_scene.png" },

  // ===== BUỔI 23–26: SUCCEED PART 4 (TÔ MÀU 2D — KHÓA 2 BƯỚC) =====
  { day: 23, phase: "Buổi 23–26 • Succeed P4", title: "Succeed P4 (Tô màu 2 bước) + Giới từ", topics: ["home", "toys"], grammar: "prepositions", listenMode: "succeed_p4", mockRef: "SUCCEED_T1", readType: "tickcross", writeType: "spelling", speakScene: "images/scenes/mock01_S_scene.png" },
  { day: 24, phase: "Buổi 23–26 • Succeed P4", title: "Succeed P4 (Tô màu 2 bước) + School", topics: ["school", "home"], grammar: "prepositions", listenMode: "succeed_p4", mockRef: "SUCCEED_T1", readType: "yesno", writeType: "short1", speakScene: "images/scenes/mock01_S_scene.png" },
  { day: 25, phase: "Buổi 23–26 • Succeed P4", title: "Succeed P4 (Tô màu 2 bước) + Clothes", topics: ["clothes", "body"], grammar: "plurals", listenMode: "succeed_p4", mockRef: "SUCCEED_T1", readType: "grammar", writeType: "spelling", speakScene: "images/scenes/succeed_t1_L_p1.png" },
  { day: 26, phase: "Buổi 23–26 • Succeed P4", title: "Succeed P4 (Tô màu 2 bước) + Tổng ôn", topics: ["home", "world", "toys"], grammar: "prepositions", listenMode: "succeed_p4", mockRef: "SUCCEED_T1", readType: "yesno", writeType: "short1", speakScene: "images/scenes/park_S_scene.png" },

  // ===== BUỔI 27–36: AUTHENTIC STARTERS & TỔNG ÔN CÂU HAY SAI =====
  { day: 27, phase: "Buổi 27–36 • Authentic", title: "Authentic 1 – Mini 4 kỹ năng (Test 1)", topics: ["clothes", "food"], grammar: "plurals", listenMode: "authentic", mockRef: "AUTH1_T1", readType: "tickcross", writeType: "spelling", speakScene: "images/scenes/mock01_L_p1.png" },
  { day: 28, phase: "Buổi 27–36 • Authentic", title: "Authentic 1 – Mini 4 kỹ năng (Test 2)", topics: ["sports", "home"], grammar: "prepositions", listenMode: "authentic", mockRef: "AUTH1_T2", readType: "yesno", writeType: "short1", speakScene: "images/scenes/mock01_S_scene.png" },
  { day: 29, phase: "Buổi 27–36 • Authentic", title: "Authentic 1 – Mini 4 kỹ năng (Test 3)", topics: ["family", "world"], grammar: "present_continuous", listenMode: "authentic", mockRef: "AUTH1_T3", readType: "grammar", writeType: "spelling", speakScene: "images/scenes/mock01_RW_p2.png" },
  { day: 30, phase: "Buổi 27–36 • Authentic", title: "Authentic 2 – Mini 4 kỹ năng (Test 1)", topics: ["body", "school"], grammar: "short_qa", listenMode: "authentic", mockRef: "AUTH2_T1", readType: "tickcross", writeType: "short1", speakScene: "images/scenes/park_S_scene.png" },
  { day: 31, phase: "Buổi 27–36 • Authentic", title: "Authentic 2 – Mini 4 kỹ năng (Test 2)", topics: ["toys", "transport"], grammar: "plurals", listenMode: "authentic", mockRef: "AUTH2_T2", readType: "yesno", writeType: "spelling", speakScene: "images/scenes/succeed_t1_L_p1.png" },
  { day: 32, phase: "Buổi 27–36 • Authentic", title: "Authentic 3 – Mini 4 kỹ năng (Test 1)", topics: ["food", "home", "names"], grammar: "prepositions", listenMode: "authentic", mockRef: "AUTH3_T1", readType: "grammar", writeType: "short1", speakScene: "images/scenes/mock01_RW_p5.png" },
  { day: 33, phase: "Buổi 27–36 • Authentic", title: "Authentic 3 – Mini 4 kỹ năng (Test 2)", topics: ["clothes", "sports"], grammar: "present_continuous", listenMode: "authentic", mockRef: "AUTH3_T2", readType: "tickcross", writeType: "spelling", speakScene: "images/scenes/park_L_p1.png" },
  { day: 34, phase: "Buổi 27–36 • Authentic", title: "Authentic 4 – Mini 4 kỹ năng (Test 1)", topics: ["school", "toys", "names"], grammar: "short_qa", listenMode: "authentic", mockRef: "AUTH4_T1", readType: "yesno", writeType: "short1", speakScene: "images/scenes/mock01_S_scene.png" },
  { day: 35, phase: "Buổi 27–36 • Authentic", title: "Authentic 4 – Mini 4 kỹ năng (Test 2)", topics: ["world", "transport", "body"], grammar: "prepositions", listenMode: "authentic", mockRef: "AUTH4_T2", readType: "grammar", writeType: "spelling", speakScene: "images/scenes/park_S_scene.png" },
  { day: 36, phase: "Buổi 27–36 • Về đích", title: "VỀ ĐÍCH 15 KHIÊN – Tổng ôn 4 kỹ năng", topics: ["clothes", "food", "home", "school", "names"], grammar: "short_qa", listenMode: "authentic", mockRef: "FINAL_TEST", readType: "yesno", writeType: "short1", speakScene: "images/scenes/succeed_t1_L_p1.png" }
];

// Gắn sẵn combo luyện 4 đề liên tục theo đúng Part từ kho đề gốc + chu kỳ 3 buổi Full Test
(function enrichDailyPlan36() {
  const ROTATING_COMBOS = [
    { icons: "🎧", skill: "L", parts: [1], label: "4 Listening Part 1 liên tục (Nối tên 2D)" },
    { icons: "🎧", skill: "L", parts: [2], label: "4 Listening Part 2 liên tục (Nghe tên & số)" },
    { icons: "📖", skill: "RW", parts: [1, 2], label: "4 R&W Part 1–2 liên tục (Tick/Cross & Yes/No)" },
    { icons: "🎧", skill: "L", parts: [3, 4], label: "4 Listening Part 3–4 liên tục (Tranh A/B/C & Tô màu 2D)" },
    { icons: "✍️", skill: "RW", parts: [3, 4, 5], label: "4 R&W Part 3–5 liên tục (Spelling, Cloze & 1-word)" },
    { icons: "🎤", skill: "S", parts: [1, 2], label: "4 Speaking Part 1–2 liên tục (Tranh & Q&A)" }
  ];
  const GOLD_TEST_POOL = [
    "SUCCEED_T1", "SUCCEED_T2", "SUCCEED_T3", "SUCCEED_T4",
    "SUCCEED_T5", "SUCCEED_T6", "SUCCEED_T7", "SUCCEED_T8",
    "MOCK_01", "MOCK_02", "MOCK_03", "MOCK_04", "MOCK_05", "MOCK_06",
    "AUTH1_T1", "AUTH1_T2", "AUTH1_T3",
    "AUTH2_T1", "AUTH2_T2", "AUTH2_T3",
    "AUTH3_T1", "AUTH3_T2", "AUTH3_T3",
    "AUTH4_T1", "AUTH4_T2", "AUTH4_T3",
    "FINAL_TEST"
  ];

  window.DAILY_PLAN_36.forEach((d, idx) => {
    const combo = ROTATING_COMBOS[idx % ROTATING_COMBOS.length];
    d.skillIcons = combo.icons;
    d.comboLabel = combo.label;
    d.practiceSkill = combo.skill;
    d.practiceParts = combo.parts.slice();
    d.cycleStep = (d.day - 1) % 3 + 1;
    d.hasRegularFullTest = d.day % 3 === 0;

    // Chọn 4 đề khác nhau liên tiếp trong kho đề gốc cho phần Luyện tập
    const startIdx = (idx * 2) % GOLD_TEST_POOL.length;
    const practiceIds = [];
    for (let k = 0; k < 4; k++) {
      practiceIds.push(GOLD_TEST_POOL[(startIdx + k) % GOLD_TEST_POOL.length]);
    }
    d.practiceTestIds = practiceIds;
    d.fullTestId = d.mockRef || GOLD_TEST_POOL[(startIdx + 4) % GOLD_TEST_POOL.length];
  });
})();

window.DAILY_PLAN_30 = window.DAILY_PLAN_36;
