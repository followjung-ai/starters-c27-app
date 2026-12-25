/**
 * Lộ trình 36 buổi học chia 4 Chặng - Trích xuất chuẩn từ STARTERS C27.xlsx
 * Đã loại bỏ hoàn toàn link yourhomework.net, chỉ giữ lại link liveworksheets.com làm tài liệu tham khảo thêm.
 */
window.ROADMAP_STAGES = [
  {
    id: 1,
    name: "Chặng 1: Khởi động nền tảng",
    range: "Buổi 1 – 8",
    sessions: [1, 2, 3, 4, 5, 6, 7, 8],
    color: "#3b82f6",
    bg: "#eff6ff",
    desc: "Làm quen định dạng thi Starters, 4 chủ đề từ vựng đầu tiên & ngữ pháp cơ bản."
  },
  {
    id: 2,
    name: "Chặng 2: Mở rộng từ vựng & cấu trúc",
    range: "Buổi 9 – 16",
    sessions: [9, 10, 11, 12, 13, 14, 15, 16],
    color: "#8b5cf6",
    bg: "#f5f3ff",
    desc: "Hoàn thiện 4 chủ đề từ vựng tiếp theo, hiện tại đơn/tiếp diễn, Can/Can't & Sở hữu."
  },
  {
    id: 3,
    name: "Chặng 3: Tăng tốc luyện đề Authentic",
    range: "Buổi 17 – 24",
    sessions: [17, 18, 19, 20, 21, 22, 23, 24],
    color: "#f59e0b",
    bg: "#fffbeb",
    desc: "Chủ đề Toys & Transport, Mock Test 01-02 & giải bộ đề Authentic Starters 1–2. Có lịch Ôn bù Tết giữa Buổi 19 và 20."
  },
  {
    id: 4,
    name: "Chặng 4: Về đích & Thi thử chuẩn Cambridge",
    range: "Buổi 25 – 36",
    sessions: [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36],
    color: "#10b981",
    bg: "#ecfdf5",
    desc: "Mock Test 03–06, Authentic Starters 3–4 và Final Test trọn bộ 4 kỹ năng."
  }
];

window.ROADMAP_SESSIONS = [
  // ================= CHẶNG 1 (Buổi 1 - 8) =================
  {
    session: 1, stage: 1, date: "14/12/2026",
    book: "Cambridge Starters Vocabulary Word List • Succeed in Starters Test 1",
    title: "Từ vựng: Clothes (Quần áo)",
    content: "Ôn tập từ vựng chủ đề Clothes. Luyện Listening + Speaking Test 1 (Làm quen định dạng bài thi).",
    homework: "Học thuộc từ vựng Clothes trên web (Flashcard + Quiz + Spelling) và ghi nhớ các từ chưa chắc.",
    topics: ["clothes"],
    grammar: "Getting to know Starters format",
    type: "vocab",
    extraLinks: []
  },
  {
    session: 2, stage: 1, date: "16/12/2026",
    book: "New Grammar Time 1 (pp.4-5) • Succeed in Starters Test 1 (cont)",
    title: "Bảng chữ cái, Số đếm & Đánh vần Tên riêng",
    content: "Ôn tập The Alphabet + Numbers. Luyện Reading & Writing Test 1.",
    homework: "Luyện nghe đánh vần bảng chữ cái, tên riêng (Names) và số đếm (1-20).",
    topics: ["names", "school"],
    grammar: "The Alphabet + Numbers",
    type: "grammar",
    extraLinks: []
  },
  {
    session: 3, stage: 1, date: "18/12/2026",
    book: "Cambridge Starters Vocabulary Word List • Succeed in Starters Test 2",
    title: "Từ vựng: Sports (Thể thao)",
    content: "Ôn tập từ vựng chủ đề Sports. Luyện Listening + Speaking Test 2.",
    homework: "Học từ vựng Sports + ôn cuốn chiếu Clothes & Names. Làm Reading-Writing Test 2.",
    topics: ["sports"],
    grammar: "Sports vocabulary & Listening/Speaking",
    type: "vocab",
    extraLinks: []
  },
  {
    session: 4, stage: 1, date: "21/12/2026",
    book: "New Grammar Time 1 (p.7, p.11) • Succeed in Starters Test 2 (cont)",
    title: "Ngữ pháp: a/an & Danh từ số nhiều",
    content: "Ôn tập a/an, plurals (có quy tắc & bất quy tắc). Chữa bài Reading-Writing Test 2.",
    homework: "Làm bài tập New Grammar Time 1 (p.11) và ôn luyện cuốn chiếu trên web.",
    topics: ["sports", "clothes"],
    grammar: "a/an, plurals (regular & irregular)",
    type: "grammar",
    extraLinks: []
  },
  {
    session: 5, stage: 1, date: "23/12/2026",
    book: "Cambridge Starters Vocabulary Word List • Succeed in Starters Test 3",
    title: "Từ vựng: Food & Drink (Đồ ăn & Thức uống)",
    content: "Ôn tập từ vựng chủ đề Food & Drink. Luyện Listening + Speaking Test 3.",
    homework: "Học thuộc từ vựng Food & Drink và làm Reading-Writing Test 3.",
    topics: ["food"],
    grammar: "Food & Drink vocabulary",
    type: "vocab",
    extraLinks: []
  },
  {
    session: 6, stage: 1, date: "28/12/2026",
    book: "New Grammar Time 1 (p.23, p.25) • Succeed in Starters Test 3 (cont)",
    title: "Ngữ pháp: This, That, These, Those",
    content: "Ôn tập đại từ chỉ định This / That / These / Those. Chữa bài Reading-Writing Test 3.",
    homework: "Làm New Grammar Time 1 (p.25) và luyện Quiz + Spelling cuốn chiếu Buổi 1-6.",
    topics: ["food", "clothes", "names"],
    grammar: "This, That, These, Those",
    type: "grammar",
    extraLinks: []
  },
  {
    session: 7, stage: 1, date: "30/12/2026",
    book: "Cambridge Starters Vocabulary Word List • Succeed in Starters Test 4",
    title: "Từ vựng: The Home (Ngôi nhà)",
    content: "Ôn tập từ vựng chủ đề The Home. Luyện Listening + Speaking Test 4.",
    homework: "Học thuộc từ vựng The Home và làm Reading-Writing Test 4.",
    topics: ["home"],
    grammar: "The Home vocabulary",
    type: "vocab",
    extraLinks: []
  },
  {
    session: 8, stage: 1, date: "04/01/2027",
    book: "New Grammar Time 1 (p.27, p.29) • Succeed in Starters Test 4 (cont)",
    title: "Ngữ pháp: Giới từ chỉ vị trí (Prepositions)",
    content: "Ôn tập Prepositions of place (on, in, under, behind, next to, in front of, near). Chữa R&W Test 4.",
    homework: "Làm New Grammar Time 1 (p.29) và luyện nghe vị trí đồ vật trong nhà.",
    topics: ["home"],
    grammar: "Prepositions of place (on, in, under, behind, next to, in front of, near)",
    type: "grammar",
    extraLinks: []
  },

  // ================= CHẶNG 2 (Buổi 9 - 16) =================
  {
    session: 9, stage: 2, date: "06/01/2027",
    book: "Cambridge Starters Vocabulary Word List • Succeed in Starters Test 5",
    title: "Từ vựng: Family & Friends (Gia đình & Bạn bè)",
    content: "Ôn tập từ vựng Family & Friends. Luyện Listening + Speaking Test 5.",
    homework: "Học thuộc từ vựng Family & Friends + làm Reading-Writing Test 5.",
    topics: ["family"],
    grammar: "Family & Friends vocabulary",
    type: "vocab",
    extraLinks: []
  },
  {
    session: 10, stage: 2, date: "08/01/2027",
    book: "New Grammar Time 1 (p.61, p.63) • Succeed in Starters Test 5 (cont)",
    title: "Ngữ pháp: Hiện tại đơn (Present Simple)",
    content: "Ôn tập Present simple (Ex.1,2 p.61 - Ex.4 p.63). Chữa bài Reading-Writing Test 5.",
    homework: "Làm New Grammar Time 1 (Ex.3 p.61, Ex.5-6 p.63) và ôn cuốn chiếu trên web.",
    topics: ["family", "names"],
    grammar: "Present simple",
    type: "grammar",
    extraLinks: []
  },
  {
    session: 11, stage: 2, date: "11/01/2027",
    book: "Cambridge Starters Vocabulary Word List • Succeed in Starters Test 6",
    title: "Từ vựng: The World Around Us (Thế giới quanh ta)",
    content: "Ôn tập từ vựng The World Around Us. Luyện Listening + Speaking Test 6.",
    homework: "Học thuộc từ vựng The World Around Us + làm Reading-Writing Test 6.",
    topics: ["world"],
    grammar: "The World Around Us vocabulary",
    type: "vocab",
    extraLinks: []
  },
  {
    session: 12, stage: 2, date: "13/01/2027",
    book: "New Grammar Time 1 (p.81, p.83) • Succeed in Starters Test 6 (cont)",
    title: "Ngữ pháp: Hiện tại tiếp diễn (Present Continuous)",
    content: "Ôn tập Present continuous (is/am/are + V-ing). Chữa bài Reading-Writing Test 6.",
    homework: "Làm New Grammar Time 1 (p.83) và luyện câu mô tả tranh.",
    topics: ["world", "sports"],
    grammar: "Present continuous",
    type: "grammar",
    extraLinks: []
  },
  {
    session: 13, stage: 2, date: "15/01/2027",
    book: "Cambridge Starters Vocabulary Word List • Succeed in Starters Test 7",
    title: "Từ vựng: The Face & Body (Khuôn mặt & Cơ thể)",
    content: "Ôn tập từ vựng The Face & Body. Luyện Listening + Speaking Test 7.",
    homework: "Học thuộc từ vựng Face & Body + làm Reading-Writing Test 7.",
    topics: ["body"],
    grammar: "The Face & Body vocabulary",
    type: "vocab",
    extraLinks: []
  },
  {
    session: 14, stage: 2, date: "18/01/2027",
    book: "New Grammar Time 1 (p.51, p.53) • Succeed in Starters Test 7 (cont)",
    title: "Ngữ pháp: Can / Can't",
    content: "Ôn tập cấu trúc Can / Can't chỉ khả năng. Chữa bài Reading-Writing Test 7.",
    homework: "Làm New Grammar Time 1 (p.53) và ôn cuốn chiếu từ vựng.",
    topics: ["body", "sports"],
    grammar: "Can / Can't",
    type: "grammar",
    extraLinks: []
  },
  {
    session: 15, stage: 2, date: "20/01/2027",
    book: "Cambridge Starters Vocabulary Word List • Succeed in Starters Test 8",
    title: "Từ vựng: School (Trường học)",
    content: "Ôn tập từ vựng chủ đề School. Luyện Listening + Speaking Test 8.",
    homework: "Học thuộc từ vựng School + làm Reading-Writing Test 8.",
    topics: ["school"],
    grammar: "School vocabulary",
    type: "vocab",
    extraLinks: []
  },
  {
    session: 16, stage: 2, date: "22/01/2027",
    book: "New Grammar Time 1 (pp.41, 45, 47) • Succeed in Starters Test 8 (cont)",
    title: "Ngữ pháp: Sở hữu (Possessives & Have got)",
    content: "Ôn tập tính từ sở hữu, sở hữu cách ('s), have got / has got. Chữa bài R&W Test 8.",
    homework: "Làm New Grammar Time 1 (p.47) và tổng ôn Chặng 1-2 chuẩn bị Mock Test 01.",
    topics: ["school", "family"],
    grammar: "Possessive adjectives, possessive 's, have got",
    type: "grammar",
    extraLinks: []
  },

  // ================= CHẶNG 3 (Buổi 17 - 24) =================
  {
    session: 17, stage: 3, date: "25/01/2027",
    book: "Cambridge Starters Vocabulary Word List • Mock Test 01 (Collins Test 1)",
    title: "Từ vựng Toys & Transport + Mock Test 01",
    content: "Ôn tập chủ đề Toys & Transport. Thi thử Mock Test 01 (Collins Pre A1 Starters - Test 1): Listening, R&W, Speaking.",
    homework: "Học thuộc Toys & Transport. Làm Authentic Starters 1 - Test 1 (Listening hoặc R&W theo giáo viên giao).",
    topics: ["toys", "transport"],
    grammar: "Mock Test 01",
    type: "mock",
    mockTestId: "MOCK_01",
    extraLinks: []
  },
  {
    session: 18, stage: 3, date: "27/01/2027",
    book: "Authentic Starters 1 – Test 1",
    title: "Chữa đề Authentic Starters 1 – Test 1",
    content: "Chữa chi tiết Test 1 (Speaking, Listening, Reading & Writing).",
    homework: "Làm Authentic Starters 1 - Test 2 (Listening / R&W) và ôn Hộp từ hay quên.",
    topics: ["toys", "transport", "home"],
    grammar: "Test 1 Correction",
    type: "practice",
    extraLinks: []
  },
  {
    session: 19, stage: 3, date: "29/01/2027",
    book: "Authentic Starters 1 – Test 2",
    title: "Chữa đề Authentic Starters 1 – Test 2 (Trước nghỉ Tết)",
    content: "Chữa chi tiết Test 2 (Speaking, Listening, Reading & Writing). Dặn dò nhiệm vụ ôn tập xuyên Tết.",
    homework: "Làm Authentic Starters 1 - Test 3 và ôn cuốn chiếu từ vựng dịp Tết.",
    topics: ["food", "clothes", "family"],
    grammar: "Test 2 Correction",
    type: "practice",
    tetNoteAfter: "🧧 Ôn bù Tết (29/01 → 15/02/2027): Giữa Buổi 19 và Buổi 20, các con duy trì ôn Flashcard 10 phút/ngày, giải Hộp từ hay quên và làm lại Phòng thi ảo Mock Test 01 để không bị quên kiến thức!",
    extraLinks: []
  },
  {
    session: 20, stage: 3, date: "15/02/2027",
    book: "Authentic Starters 1 – Test 3",
    title: "Chữa đề Authentic Starters 1 – Test 3 (Khai xuân)",
    content: "Khởi động sau Tết! Chữa bài Test 3 (Speaking, Listening, Reading & Writing).",
    homework: "Ôn lại từ vựng trọng tâm + làm thêm phiếu bài tập tham khảo Liveworksheets.",
    topics: ["world", "body", "school"],
    grammar: "Test 3 Correction",
    type: "practice",
    extraLinks: [
      { label: "Phiếu luyện tập thêm (Liveworksheets)", url: "https://www.liveworksheets.com/node/6946561" }
    ]
  },
  {
    session: 21, stage: 3, date: "17/02/2027",
    book: "Mock Test 02 (Collins Pre A1 Starters - Test 2)",
    title: "Thi thử Mock Test 02 (Collins Test 2)",
    content: "Thi thử chuẩn Cambridge: Listening, Reading & Writing, Speaking.",
    homework: "Làm Authentic Starters 2 - Test 1 (Listening / R&W) và luyện Mock Test 02 trên web.",
    topics: ["clothes", "sports", "food", "home"],
    grammar: "Mock Test 02",
    type: "mock",
    mockTestId: "MOCK_02",
    extraLinks: []
  },
  {
    session: 22, stage: 3, date: "19/02/2027",
    book: "Authentic Starters 2 – Test 1",
    title: "Chữa đề Authentic Starters 2 – Test 1",
    content: "Chữa chi tiết Test 1 (Speaking, Listening, Reading & Writing).",
    homework: "Làm Authentic Starters 2 - Test 2 (Listening / R&W).",
    topics: ["family", "world"],
    grammar: "Authentic 2 - Test 1",
    type: "practice",
    extraLinks: []
  },
  {
    session: 23, stage: 3, date: "22/02/2027",
    book: "Authentic Starters 2 – Test 2",
    title: "Chữa đề Authentic Starters 2 – Test 2",
    content: "Chữa chi tiết Test 2 (Speaking, Listening, Reading & Writing).",
    homework: "Làm Authentic Starters 2 - Test 3 (Listening / R&W).",
    topics: ["body", "school"],
    grammar: "Authentic 2 - Test 2",
    type: "practice",
    extraLinks: []
  },
  {
    session: 24, stage: 3, date: "24/02/2027",
    book: "Authentic Starters 2 – Test 3",
    title: "Chữa đề Authentic Starters 2 – Test 3",
    content: "Chữa chi tiết Test 3 (Speaking, Listening, Reading & Writing).",
    homework: "Làm phiếu luyện tập tham khảo Liveworksheets & tổng ôn Chặng 3.",
    topics: ["toys", "transport", "names"],
    grammar: "Authentic 2 - Test 3",
    type: "practice",
    extraLinks: [
      { label: "Phiếu luyện tập thêm (Liveworksheets)", url: "https://www.liveworksheets.com/node/6965720" }
    ]
  },

  // ================= CHẶNG 4 (Buổi 25 - 36) =================
  {
    session: 25, stage: 4, date: "26/02/2027",
    book: "Mock Test 03 (Collins Pre A1 Starters - Test 3)",
    title: "Thi thử Mock Test 03 (Collins Test 3)",
    content: "Thi thử Listening, Reading & Writing, Speaking.",
    homework: "Làm Authentic Starters 3 - Test 1 (Listening / R&W).",
    topics: ["clothes", "food", "home", "toys"],
    grammar: "Mock Test 03",
    type: "mock",
    mockTestId: "MOCK_01",
    extraLinks: []
  },
  {
    session: 26, stage: 4, date: "01/03/2027",
    book: "Authentic Starters 3 – Test 1",
    title: "Chữa đề Authentic Starters 3 – Test 1",
    content: "Chữa bài Test 1 (Speaking, Listening, Reading & Writing).",
    homework: "Làm Authentic Starters 3 - Test 2 (Listening / R&W).",
    topics: ["sports", "family"],
    grammar: "Authentic 3 - Test 1",
    type: "practice",
    extraLinks: []
  },
  {
    session: 27, stage: 4, date: "03/03/2027",
    book: "Authentic Starters 3 – Test 2",
    title: "Chữa đề Authentic Starters 3 – Test 2",
    content: "Chữa bài Test 2 (Speaking, Listening, Reading & Writing).",
    homework: "Làm Authentic Starters 3 - Test 3 (Listening / R&W).",
    topics: ["world", "transport"],
    grammar: "Authentic 3 - Test 2",
    type: "practice",
    extraLinks: []
  },
  {
    session: 28, stage: 4, date: "05/03/2027",
    book: "Authentic Starters 3 – Test 3",
    title: "Chữa đề Authentic Starters 3 – Test 3",
    content: "Chữa bài Test 3 (Speaking, Listening, Reading & Writing).",
    homework: "Luyện thêm Listening & R&W trên Liveworksheets.",
    topics: ["body", "school", "names"],
    grammar: "Authentic 3 - Test 3",
    type: "practice",
    extraLinks: [
      { label: "Listening - Skills Builder Test 4 (Liveworksheets)", url: "https://www.liveworksheets.com/worksheet/en/starters-skills-builder-1-test-4-listening/7751717" },
      { label: "R&W - Skills Builder Test 4 (Liveworksheets)", url: "https://www.liveworksheets.com/th/worksheet/en/starters-skills-builder-2-test-4-rw/7764037" }
    ]
  },
  {
    session: 29, stage: 4, date: "08/03/2027",
    book: "Mock Test 04 (Practice Tests PLUS - Test 1)",
    title: "Thi thử Mock Test 04 (PLUS Test 1)",
    content: "Thi thử Listening, Reading & Writing, Speaking.",
    homework: "Làm Authentic Starters 4 - Test 1 (Listening / R&W).",
    topics: ["clothes", "sports", "food", "home"],
    grammar: "Mock Test 04",
    type: "mock",
    mockTestId: "MOCK_02",
    extraLinks: []
  },
  {
    session: 30, stage: 4, date: "10/03/2027",
    book: "Authentic Starters 4 – Test 1",
    title: "Chữa đề Authentic Starters 4 – Test 1",
    content: "Chữa bài Test 1 (Speaking, Listening, Reading & Writing).",
    homework: "Làm Authentic Starters 4 - Test 2 (Listening / R&W).",
    topics: ["family", "world", "body"],
    grammar: "Authentic 4 - Test 1",
    type: "practice",
    extraLinks: []
  },
  {
    session: 31, stage: 4, date: "12/03/2027",
    book: "Authentic Starters 4 – Test 2",
    title: "Chữa đề Authentic Starters 4 – Test 2",
    content: "Chữa bài Test 2 (Speaking, Listening, Reading & Writing).",
    homework: "Làm Authentic Starters 4 - Test 3 (Listening / R&W).",
    topics: ["school", "toys", "transport"],
    grammar: "Authentic 4 - Test 2",
    type: "practice",
    extraLinks: []
  },
  {
    session: 32, stage: 4, date: "15/03/2027",
    book: "Authentic Starters 4 – Test 3",
    title: "Chữa đề Authentic Starters 4 – Test 3",
    content: "Chữa bài Test 3 (Speaking, Listening, Reading & Writing).",
    homework: "Luyện thêm Skills Builder Test 5 (Liveworksheets).",
    topics: ["food", "home", "names"],
    grammar: "Authentic 4 - Test 3",
    type: "practice",
    extraLinks: [
      { label: "Listening - Skills Builder Test 5 (Liveworksheets)", url: "https://www.liveworksheets.com/worksheet/en/starters-skills-builder-1-test-5-listening/7752073" },
      { label: "R&W - Skills Builder Test 5 (Liveworksheets)", url: "https://www.liveworksheets.com/es/worksheet/en/starters-skills-builder-1-test-5-rw/7752061" }
    ]
  },
  {
    session: 33, stage: 4, date: "17/03/2027",
    book: "Mock Test 05 (Practice Tests PLUS - Test 2)",
    title: "Thi thử Mock Test 05 (PLUS Test 2)",
    content: "Thi thử trọn bộ Listening, Reading & Writing, Speaking.",
    homework: "Luyện thêm đề online Liveworksheets & ôn Hộp từ hay quên.",
    topics: ["clothes", "sports", "world", "transport"],
    grammar: "Mock Test 05",
    type: "mock",
    mockTestId: "MOCK_01",
    extraLinks: [
      { label: "Listening Practice (Liveworksheets)", url: "https://www.liveworksheets.com/worksheet/en/english/7836826" },
      { label: "R&W Practice (Liveworksheets)", url: "https://www.liveworksheets.com/worksheet/en/english/7839804" }
    ]
  },
  {
    session: 34, stage: 4, date: "19/03/2027",
    book: "Mock Test 06 (Practice Tests PLUS - Test 3)",
    title: "Thi thử Mock Test 06 (PLUS Test 3)",
    content: "Thi thử trọn bộ Listening, Reading & Writing, Speaking.",
    homework: "Luyện thêm đề online Liveworksheets & tổng ôn 11 chủ đề từ vựng.",
    topics: ["family", "body", "school", "toys"],
    grammar: "Mock Test 06",
    type: "mock",
    mockTestId: "MOCK_02",
    extraLinks: [
      { label: "Listening Practice (Liveworksheets)", url: "https://www.liveworksheets.com/worksheet/en/english-second-language-esl/7635796" },
      { label: "R&W Practice (Liveworksheets)", url: "https://www.liveworksheets.com/worksheet/en/english-second-language-esl/7632398" }
    ]
  },
  {
    session: 35, stage: 4, date: "22/03/2027",
    book: "Final Test (Practice Tests PLUS - Test 5)",
    title: "FINAL TEST: Listening + Reading & Writing",
    content: "Kiểm tra cuối khóa chuẩn Cambridge Starters (Listening + Reading & Writing).",
    homework: "Ôn luyện Speaking 4 phần và làm phiếu tổng ôn cuối cùng.",
    topics: ["clothes", "sports", "food", "home", "family", "world"],
    grammar: "Final Test L + R&W",
    type: "final",
    mockTestId: "MOCK_01",
    extraLinks: [
      { label: "Phiếu tổng ôn Final Test (Liveworksheets)", url: "https://www.liveworksheets.com/node/2578085" }
    ]
  },
  {
    session: 36, stage: 4, date: "24/03/2027",
    book: "Final Test Speaking + Consolidation (PLUS Test 5)",
    title: "FINAL TEST: Speaking & Tổng kết khóa học",
    content: "Thi nói Final Test 1-1 & Tổng kết vinh danh 15 Khiên Starters!",
    homework: "Chúc mừng các con hoàn thành xuất sắc lộ trình 36 buổi Starters!",
    topics: ["body", "school", "toys", "transport", "names"],
    grammar: "Final Test Speaking & Consolidation",
    type: "final",
    mockTestId: "MOCK_01",
    extraLinks: []
  }
];
