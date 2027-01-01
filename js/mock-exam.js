/**
 * Phòng thi ảo 4 kỹ năng – Chuẩn 15 Khiên Cambridge Pre A1 Starters
 * Nâng cấp Listening & Reading Trực quan (Xóa điểm 0):
 * - KHÔNG dùng ảnh cắt nhiễu từ sách PDF: dùng hình minh họa Vector SVG nền sáng, ít chi tiết nhiễu
 *   + Listening Part 1: Bấm nối dây trực tiếp trên SVG (có Hoàn tác / Xóa dây)
 *   + Listening Part 4: Hình vẽ nét viền đen nền trắng SVG + bảng màu bấm tô trực tiếp
 * - Cắt lẻ từng câu: mỗi câu có nút [▶ Nghe câu N] (tốc độ 0.75x / 1x) + [👁 Hiện chữ] (in đậm từ khóa)
 * - Chấm đúng/sai ngay từng câu (Xanh = Đúng rồi! / Đỏ = Nghe lại nhé!)
 * - Reading: chế độ "Gợi ý nhẹ" (highlight từ khóa chính)
 */
window.MockExam = (function () {
  let timerInterval = null;
  let activeSeriesFilter = "all";

  function clearTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function scoreToShields(correct, total) {
    if (!total) return 1;
    const ratio = correct / total;
    if (ratio >= 0.85) return 5;
    if (ratio >= 0.65) return 4;
    if (ratio >= 0.45) return 3;
    if (ratio >= 0.25) return 2;
    return 1;
  }

  function formatBold(text) {
    return String(text || "").replace(/\*\*(.+?)\*\*/g, "<strong class='kw-bold'>$1</strong>");
  }

  function stripSpellingHint(text) {
    return String(text || "").replace(/\s*\([A-Za-z](?:-[A-Za-z])+\)/g, "").trim();
  }

  function applyLightHintsHtml(text) {
    let html = formatBold(text);
    const kwRegex = /\b(a|an|two|three|four|five|six|seven|eight|nine|ten|in|on|under|next to|behind|in front of|between|is|are|swimming|reading|catching|wearing|taking|singing|playing|eating|riding|holding|sitting|standing|what colour|how many|where|who|which|yes|no|not|cannot|green|red|blue|yellow|pink|purple|brown|orange|black|white|grey)\b/gi;
    return html.replace(kwRegex, match => `<mark class="rw-kw-hl">${match}</mark>`);
  }

  /**
   * Dựng đề tương tác SVG đầy đủ (không dùng ảnh cắt PDF) cho mọi đề trong 27 sách STARTERS C
   */
  function buildTestFromCatalogEntry(entry) {
    const auds = entry.audio || {};
    const tid = entry.id;
    const seed = tid.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    const isPark = seed % 2 === 0;

    return {
      id: tid,
      series: entry.series,
      seriesKey: entry.seriesKey,
      name: entry.name,
      subtitle: "SVG trực quan (Nối dây + Tô màu) • Cắt lẻ từng câu nghe & Hiện chữ + Audio MP3 gốc",
      badge: entry.badge || "SVG + MP3 gốc",
      listening: {
        parts: [
          {
            part: 1,
            title: "Part 1: Listen and draw lines (Bấm nối dây Tên nhân vật vào tranh SVG)",
            instruction: "Bấm [▶ Nghe câu 1..5], rồi bấm chọn Tên nhân vật và bấm vào đúng người trong tranh SVG để nối dây!",
            audioUrl: auds.L_p1 || "",
            fallbackSpeech: "Look at the picture. Ben is riding a green bike. Anna is eating an ice cream. Dan is flying a red kite. May is reading a book under the tree. Bill is playing football.",
            svgPart1: {
              title: `${entry.name} – Part 1`,
              theme: isPark ? "park" : "party",
              names: [
                { id: "Ben", label: "Ben" },
                { id: "Anna", label: "Anna" },
                { id: "Dan", label: "Dan" },
                { id: "Sue", label: "Sue" },
                { id: "May", label: "May" },
                { id: "Bill", label: "Bill" },
                { id: "Sam", label: "Sam" }
              ],
              targets: [
                { id: `${tid}_L1_EX`, x: 110, y: 205, color: "#94a3b8", emoji: "🎸", shortLabel: "Chơi đàn ghi-ta", isExample: true, exampleName: "Sue" },
                { id: `${tid}_L1_1`, x: 245, y: 245, color: "#22c55e", emoji: "🚲", shortLabel: "Đạp xe xanh lá" },
                { id: `${tid}_L1_2`, x: 375, y: 175, color: "#f472b6", emoji: "🍦", shortLabel: "Đang ăn kem" },
                { id: `${tid}_L1_3`, x: 500, y: 160, color: "#ef4444", emoji: "🪁", shortLabel: "Thả diều đỏ" },
                { id: `${tid}_L1_4`, x: 635, y: 215, color: "#8b5cf6", emoji: "📖", shortLabel: "Đọc sách dưới cây" },
                { id: `${tid}_L1_5`, x: 465, y: 280, color: "#3b82f6", emoji: "⚽", shortLabel: "Đang đá bóng" }
              ]
            },
            questions: [
              { id: `${tid}_L1_1`, type: "svg_match", prompt: "Câu 1: Nối tên với bạn **đang đạp xe xanh lá**", script: "**Ben** is **riding** his **green** bike.", answer: "Ben", hintVi: "Nghe tên Ben + riding a green bike." },
              { id: `${tid}_L1_2`, type: "svg_match", prompt: "Câu 2: Nối tên với bạn **đang ăn kem**", script: "**Anna** is **eating** a big **ice cream**.", answer: "Anna", hintVi: "Nghe tên Anna + eating an ice cream." },
              { id: `${tid}_L1_3`, type: "svg_match", prompt: "Câu 3: Nối tên với bạn **đang thả diều đỏ**", script: "**Dan** is **flying** a **red** kite.", answer: "Dan", hintVi: "Nghe tên Dan + flying a red kite." },
              { id: `${tid}_L1_4`, type: "svg_match", prompt: "Câu 4: Nối tên với bạn **đang đọc sách dưới cây**", script: "**May** is **reading** a book **under** the tree.", answer: "May", hintVi: "Nghe tên May + reading under the tree." },
              { id: `${tid}_L1_5`, type: "svg_match", prompt: "Câu 5: Nối tên với bạn **đang đá bóng**", script: "**Bill** is **playing** **football** with his friend.", answer: "Bill", hintVi: "Nghe tên Bill + playing football." }
            ]
          },
          {
            part: 2,
            title: "Part 2: Listen and write a name or a number (Nghe đánh vần từng câu)",
            instruction: "Bấm [▶ Nghe câu 1..5] (có thể chọn 0.75x) và điền 1 tên riêng hoặc 1 con số.",
            audioUrl: auds.L_p2 || "",
            fallbackSpeech: "Number 1: Grace, G R A C E. Number 2: Nine. Number 3: Alex, A L E X. Number 4: Fifteen. Number 5: Seven.",
            questions: [
              { id: `${tid}_L2_1`, type: "input", prompt: "Câu 1: What is the girl's **name**?", script: "Her name is **Grace**. **G - R - A - C - E**.", answer: "Grace", altAnswers: ["grace"], hintVi: "Đánh vần: G - R - A - C - E." },
              { id: `${tid}_L2_2`, type: "input", prompt: "Câu 2: **How old** is she?", script: "She is **nine** years old. **9**.", answer: "9", altAnswers: ["nine"], hintVi: "Số tuổi: 9 (nine)." },
              { id: `${tid}_L2_3`, type: "input", prompt: "Câu 3: What is her brother's **name**?", script: "His name is **Alex**. **A - L - E - X**.", answer: "Alex", altAnswers: ["alex"], hintVi: "Đánh vần: A - L - E - X." },
              { id: `${tid}_L2_4`, type: "input", prompt: "Câu 4: What **number** is their bus?", script: "They go on bus number **fifteen**. **15**.", answer: "15", altAnswers: ["fifteen"], hintVi: "Số xe buýt: 15 (fifteen)." },
              { id: `${tid}_L2_5`, type: "input", prompt: "Câu 5: **How many** books are in her bag?", script: "There are **seven** books **in** her bag. **7**.", answer: "7", altAnswers: ["seven"], hintVi: "Số quyển sách: 7 (seven)." }
            ]
          },
          {
            part: 3,
            title: "Part 3: Listen and choose A, B or C",
            instruction: "Bấm [▶ Nghe câu 1..5] và chọn đáp án đúng A, B hoặc C. Chấm đúng/sai ngay từng câu!",
            audioUrl: auds.L_p3 || "",
            fallbackSpeech: "Question 1: The cat is sleeping on the armchair. Question 2: Kim wants bread and milk. Question 3: Hugo's favourite toy is a yellow kite. Question 4: It is sunny and hot. Question 5: The ruler is in the pencil case.",
            questions: [
              { id: `${tid}_L3_1`, prompt: "Câu 1: **Where** is the cat? 🐱", script: "The cat is **sleeping** **on** the **armchair**.", options: ["A. 🛋️ On the armchair", "B. 🛏️ Under the bed", "C. 🌳 In the garden"], answer: "A", hintVi: "Giới từ on + armchair." },
              { id: `${tid}_L3_2`, prompt: "Câu 2: What does **Kim** want for breakfast? 🍳", script: "**Kim** wants **bread** and **milk** for breakfast.", options: ["A. 🍕 Pizza and soda", "B. 🍞🥛 Bread and milk", "C. 🍗 Chicken and rice"], answer: "B", hintVi: "Bánh mì (bread) và sữa (milk)." },
              { id: `${tid}_L3_3`, prompt: "Câu 3: What is **Hugo's** favourite toy? 🧸", script: "**Hugo's** favourite toy is a **yellow** **kite**.", options: ["A. 🤖 A robot", "B. 🛹 A skateboard", "C. 🪁 A yellow kite"], answer: "C", hintVi: "Con diều màu vàng (yellow kite)." },
              { id: `${tid}_L3_4`, prompt: "Câu 4: What is the weather like today? ☀️", script: "Today it is **sunny** and **hot**.", options: ["A. 🌧️ Rainy and windy", "B. ☀️ Sunny and hot", "C. ☁️ Cloudy"], answer: "B", hintVi: "Trời nắng (sunny) và nóng (hot)." },
              { id: `${tid}_L3_5`, prompt: "Câu 5: **Where** is the ruler? 📏", script: "The ruler is **in** the **pencil case**.", options: ["A. On the table", "B. Behind the board", "C. In the pencil case"], answer: "C", hintVi: "Ở trong hộp bút (in the pencil case)." }
            ]
          },
          {
            part: 4,
            title: "Part 4: Listen and colour (Tô màu trực tiếp trên hình vẽ nét đen SVG)",
            instruction: "Bấm [▶ Nghe câu 1..5], chọn màu ở bảng màu và bấm trực tiếp vào đúng chú Robot trong tranh SVG!",
            audioUrl: auds.L_p4 || "",
            fallbackSpeech: "Colour the robot under the table blue. Colour the robot under the lamp green. Colour the robot between the boy and the dog purple. Colour the robot behind the sofa yellow. Colour the robot on the table red.",
            svgPart4: {
              title: `${entry.name} – Part 4 Colouring`,
              items: [
                { id: `${tid}_L4_EX`, x: 70, y: 280, label: "next to boy", isExample: true, exampleColor: "orange" },
                { id: `${tid}_L4_1`, x: 380, y: 265, label: "under the table" },
                { id: `${tid}_L4_2`, x: 625, y: 155, label: "under the lamp" },
                { id: `${tid}_L4_3`, x: 232, y: 320, label: "between boy & dog" },
                { id: `${tid}_L4_4`, x: 145, y: 88, label: "behind the sofa" },
                { id: `${tid}_L4_5`, x: 380, y: 145, label: "on the table" }
              ]
            },
            questions: [
              { id: `${tid}_L4_1`, type: "svg_colour", prompt: "Câu 1: Tô màu Robot **under the table**", script: "Colour the robot **under the table** **blue**.", answer: "blue", hintVi: "Dưới bàn → xanh dương (blue)." },
              { id: `${tid}_L4_2`, type: "svg_colour", prompt: "Câu 2: Tô màu Robot **under the lamp**", script: "Colour the robot **under the lamp** **green**.", answer: "green", hintVi: "Dưới đèn → xanh lá (green)." },
              { id: `${tid}_L4_3`, type: "svg_colour", prompt: "Câu 3: Tô màu Robot **between the boy and the dog**", script: "Colour the robot **between the boy and the dog** **purple**.", answer: "purple", hintVi: "Giữa cậu bé & chó → tím (purple)." },
              { id: `${tid}_L4_4`, type: "svg_colour", prompt: "Câu 4: Tô màu Robot **behind the sofa**", script: "Colour the robot **behind the sofa** **yellow**.", answer: "yellow", hintVi: "Sau sofa → vàng (yellow)." },
              { id: `${tid}_L4_5`, type: "svg_colour", prompt: "Câu 5: Tô màu Robot **on the table**", script: "Colour the robot **on the table** **red**.", answer: "red", hintVi: "Trên bàn → đỏ (red)." }
            ]
          }
        ]
      },
      readingWriting: {
        parts: [
          {
            part: 1,
            title: "Part 1: Tick (✓) or Cross (✗)",
            instruction: "Nhìn biểu tượng rõ nét và chọn ✓ (Đúng) hoặc ✗ (Sai).",
            rwBanner: { title: "Kiểm tra số ít (a/an) & số nhiều (-s)", icons: ["🍎", "🚲", "👕", "👓", "🍉"] },
            questions: [
              { id: `${tid}_RW1_1`, type: "tickcross", prompt: "1. 🍎 This is an apple.", answer: "tick", hintVi: "1 quả táo → an apple." },
              { id: `${tid}_RW1_2`, type: "tickcross", prompt: "2. 🚲 This is a train.", answer: "cross", hintVi: "Đây là xe đạp (bike), không phải train." },
              { id: `${tid}_RW1_3`, type: "tickcross", prompt: "3. 👕 This is a T-shirt.", answer: "tick", hintVi: "Áo phông (T-shirt)." },
              { id: `${tid}_RW1_4`, type: "tickcross", prompt: "4. 👓 These are shoes.", answer: "cross", hintVi: "Đây là kính mắt (glasses)." },
              { id: `${tid}_RW1_5`, type: "tickcross", prompt: "5. 🍉 This is a watermelon.", answer: "tick", hintVi: "Quả dưa hấu (watermelon)." }
            ]
          },
          {
            part: 2,
            title: "Part 2: Read and choose YES or NO",
            instruction: "Đọc kỹ câu (bật Gợi ý nhẹ để in đậm từ khóa) và chọn YES hoặc NO.",
            rwBanner: { title: "Kiểm tra giới từ vị trí & hành động is/are + V-ing", icons: ["🧦", "✈️", "🛏️", "🍋", "📏"] },
            questions: [
              { id: `${tid}_RW2_1`, type: "yesno", prompt: "1. You wear socks on your feet.", answer: "yes", hintVi: "Tất đi ở bàn chân (feet)." },
              { id: `${tid}_RW2_2`, type: "yesno", prompt: "2. A plane is swimming in the sea.", answer: "no", hintVi: "Máy bay không bơi dưới biển." },
              { id: `${tid}_RW2_3`, type: "yesno", prompt: "3. People sleep in a bedroom.", answer: "yes", hintVi: "Ngủ trong phòng ngủ (bedroom)." },
              { id: `${tid}_RW2_4`, type: "yesno", prompt: "4. You eat lemonade when you are hungry.", answer: "no", hintVi: "Nước chanh để uống, không ăn." },
              { id: `${tid}_RW2_5`, type: "yesno", prompt: "5. A ruler is in a pencil case.", answer: "yes", hintVi: "Thước kẻ ở trong hộp bút." }
            ]
          },
          {
            part: 3,
            title: "Part 3: Spelling – Sắp xếp chữ cái",
            instruction: "Nhìn biểu tượng & chữ cái xáo trộn, gõ đúng từ tiếng Anh.",
            rwBanner: { title: "Luyện Spelling chuẩn R&W Part 3", icons: ["📖", "🎂", "🚢", "👗", "🍎"] },
            questions: [
              { id: `${tid}_RW3_1`, type: "input", prompt: "1. 📖 (o, o, b, k) – Quyển sách", answer: "book", hintVi: "4 chữ cái bắt đầu bằng b." },
              { id: `${tid}_RW3_2`, type: "input", prompt: "2. 🎂 (a, c, k, e) – Bánh ngọt", answer: "cake", hintVi: "4 chữ cái bắt đầu bằng c." },
              { id: `${tid}_RW3_3`, type: "input", prompt: "3. 🚢 (s, h, i, p) – Tàu thủy", answer: "ship", hintVi: "4 chữ cái bắt đầu bằng s." },
              { id: `${tid}_RW3_4`, type: "input", prompt: "4. 👗 (d, r, e, s, s) – Váy liền", answer: "dress", hintVi: "5 chữ cái bắt đầu bằng d." },
              { id: `${tid}_RW3_5`, type: "input", prompt: "5. 🍎 (a, p, p, l, e) – Quả táo", answer: "apple", hintVi: "5 chữ cái bắt đầu bằng a." }
            ]
          },
          {
            part: 4,
            title: "Part 4: Điền từ từ kho từ",
            instruction: "Chọn từ đúng điền vào đoạn văn về Trường học (My School).",
            rwBanner: { title: "Đoạn văn đọc hiểu: My School", icons: ["🏫", "👩‍🏫", "✏️", "📚", "🛝"] },
            wordBank: ["classroom", "teacher", "pencil", "books", "playground", "banana"],
            passage: "I love my school. I sit at a desk in my <b>(1) _____</b>. My <b>(2) _____</b> writes words on the board. I write in my notebook with a <b>(3) _____</b> and read many <b>(4) _____</b>. At break time, I am playing in the <b>(5) _____</b>.",
            questions: [
              { id: `${tid}_RW4_1`, type: "select", options: ["classroom", "teacher", "pencil", "books", "playground", "banana"], prompt: "Chỗ trống (1): in my _____", answer: "classroom", hintVi: "Phòng học." },
              { id: `${tid}_RW4_2`, type: "select", options: ["classroom", "teacher", "pencil", "books", "playground", "banana"], prompt: "Chỗ trống (2): My _____ writes on the board", answer: "teacher", hintVi: "Giáo viên." },
              { id: `${tid}_RW4_3`, type: "select", options: ["classroom", "teacher", "pencil", "books", "playground", "banana"], prompt: "Chỗ trống (3): write with a _____", answer: "pencil", hintVi: "Bút chì." },
              { id: `${tid}_RW4_4`, type: "select", options: ["classroom", "teacher", "pencil", "books", "playground", "banana"], prompt: "Chỗ trống (4): read many _____", answer: "books", hintVi: "Những quyển sách (số nhiều)." },
              { id: `${tid}_RW4_5`, type: "select", options: ["classroom", "teacher", "pencil", "books", "playground", "banana"], prompt: "Chỗ trống (5): playing in the _____", answer: "playground", hintVi: "Sân chơi." }
            ]
          },
          {
            part: 5,
            title: "Part 5: Trả lời ngắn ĐÚNG 1 TỪ",
            instruction: "Trả lời câu hỏi ngắn (What colour, How many, Where) bằng 1 từ.",
            rwBanner: { title: "Luyện Hỏi – Đáp 1 từ chuẩn R&W Part 5", icons: ["👒", "🍌", "🍳", "👀", "☀️"] },
            questions: [
              { id: `${tid}_RW5_1`, type: "input", prompt: "1. What do you wear on your head? → a _____", answer: "hat", altAnswers: ["cap"], hintVi: "Cái mũ (hat)." },
              { id: `${tid}_RW5_2`, type: "input", prompt: "2. What colour is a banana? → _____", answer: "yellow", hintVi: "Màu vàng (yellow)." },
              { id: `${tid}_RW5_3`, type: "input", prompt: "3. Where do you cook dinner? → in the _____", answer: "kitchen", hintVi: "Nhà bếp (kitchen)." },
              { id: `${tid}_RW5_4`, type: "input", prompt: "4. How many eyes have you got? → _____", answer: "two", altAnswers: ["2"], hintVi: "Hai (two)." },
              { id: `${tid}_RW5_5`, type: "input", prompt: "5. What shines in the sky in the day? → the _____", answer: "sun", hintVi: "Mặt trời (sun)." }
            ]
          }
        ]
      },
      speaking: {
        parts: [
          {
            part: 1,
            title: "Part 1: Scene Picture & Object Placement",
            prompts: [
              { id: `${tid}_S1_1`, questionHtml: "Hello! **Where is** your bag? Put the book **on the table**.", speechText: "Hello! Where is your bag? Put the book on the table.", hintVi: "Dùng giới từ vị trí: on / in / under / next to.", sampleAnswer: "My bag is under the desk. The book is on the table." }
            ]
          },
          {
            part: 2,
            title: "Part 2: Details (What colour / How many / V-ing)",
            prompts: [
              { id: `${tid}_S2_1`, questionHtml: "**What colour** is your T-shirt? **What are you doing** now?", speechText: "What colour is your T-shirt? What are you doing now?", hintVi: "Trả lời màu sắc và hành động đang làm (I am studying English).", sampleAnswer: "It is blue. I am studying English." }
            ]
          },
          {
            part: 3,
            title: "Part 3: Object Cards (Do you like...?)",
            prompts: [
              { id: `${tid}_S3_1`, questionHtml: "**Do you like** ice cream? **What's your favourite** fruit?", speechText: "Do you like ice cream? What is your favourite fruit?", hintVi: "Trả lời ngắn: Yes, I do. My favourite fruit is mango.", sampleAnswer: "Yes, I do. My favourite fruit is watermelon." }
            ]
          },
          {
            part: 4,
            title: "Part 4: Personal Questions",
            prompts: [
              { id: `${tid}_S4_1`, questionHtml: "**How old** are you? **How many** people are in your family?", speechText: "How old are you? How many people are in your family?", hintVi: "Nói tuổi và số người trong gia đình.", sampleAnswer: "I'm eight years old. There are four people in my family." }
            ]
          }
        ]
      }
    };
  }

  function getAvailableTests() {
    const detailedMap = {};
    [
      window.SUCCEED_TEST_1,
      window.SUCCEED_TEST_2,
      window.SUCCEED_TEST_3,
      window.SUCCEED_TEST_4,
      window.SUCCEED_TEST_5,
      window.SUCCEED_TEST_6,
      window.SUCCEED_TEST_7,
      window.SUCCEED_TEST_8,
      window.AUTH1_TEST_1,
      window.AUTH1_TEST_2,
      window.AUTH1_TEST_3,
      window.AUTH2_TEST_1,
      window.AUTH2_TEST_2,
      window.AUTH2_TEST_3,
      window.AUTH3_TEST_1,
      window.AUTH3_TEST_2,
      window.AUTH3_TEST_3,
      window.AUTH4_TEST_1,
      window.AUTH4_TEST_2,
      window.AUTH4_TEST_3
    ].forEach(st => {
      if (st && st.id) detailedMap[st.id] = st;
    });
    (window.DEFAULT_MOCK_TESTS || []).forEach(t => {
      detailedMap[t.id] = {
        ...t,
        series: t.series || "Mock Tests & Final Test (Collins + PLUS)",
        seriesKey: t.seriesKey || "mock"
      };
    });

    const out = [];
    const seen = new Set();

    (window.BOOK_TEST_CATALOG || []).forEach(entry => {
      if (detailedMap[entry.id]) out.push(detailedMap[entry.id]);
      else out.push(buildTestFromCatalogEntry(entry));
      seen.add(entry.id);
    });

    Object.values(detailedMap).forEach(t => {
      if (!seen.has(t.id)) {
        out.push(t);
        seen.add(t.id);
      }
    });

    return out;
  }

  function getExamShortInstruction(skill, partNum) {
    const p = Number(partNum);
    if (skill === "L") {
      if (p === 1) return "Nghe và nối tên với đúng người trên tranh.";
      if (p === 2) return "Nghe và điền 1 tên riêng hoặc 1 con số.";
      if (p === 3) return "Nghe và chọn đáp án đúng A, B hoặc C.";
      if (p === 4) return "Nghe và tô đúng màu cho đồ vật trên tranh.";
      return "Nghe và hoàn thành các câu hỏi bên dưới.";
    }
    if (skill === "RW") {
      if (p === 1) return "Nhìn tranh, đọc câu và chọn ✓ (Đúng) hoặc ✗ (Sai).";
      if (p === 2) return "Nhìn tranh, đọc câu và chọn YES hoặc NO.";
      if (p === 3) return "Nhìn tranh và sắp xếp các chữ cái thành từ đúng.";
      if (p === 4) return "Đọc đoạn văn và điền từ đúng trong Kho từ.";
      if (p === 5) return "Nhìn tranh và trả lời mỗi câu bằng 1 từ.";
    }
    return "Nghe câu hỏi và trả lời rõ ràng.";
  }

  function setExamFocusMode(on) {
    try {
      document.body.classList.toggle("exam-focus-mode", !!on);
    } catch {}
  }

  function renderLobby(container, preselectTestId = null, autoOpenTestId = null, autoSkill = "L", autoMode = "practice") {
    clearTimer();
    setExamFocusMode(false);
    window.SpeechService.stopAllAudio();
    const tests = getAvailableTests();

    if (autoOpenTestId) {
      const found = tests.find(t => t.id === autoOpenTestId);
      if (found) {
        startExamSession(container, found, autoSkill, autoMode === "exam" ? "exam" : "practice");
        return;
      }
    }

    // Xóa trạng thái đề đang mở khi quay về sảnh chọn đề
    if (window.AppNav) window.AppNav.setNavState({ tab: "mock", testId: "", mode: "practice", skill: "" });

    if (preselectTestId) activeSeriesFilter = "all";

    const filterBtns = [
      { key: "all", label: `Tất cả (${tests.length} đề)` },
      { key: "succeed", label: `📘 Succeed in Starters (${tests.filter(t => t.seriesKey === "succeed").length})` },
      { key: "authentic", label: `📗 Authentic Starters 1–4 (${tests.filter(t => String(t.seriesKey).startsWith("authentic")).length})` },
      { key: "mock", label: `🏅 Mock & Final Tests (${tests.filter(t => t.seriesKey === "mock").length})` }
    ];

    const filtered = tests.filter(t => {
      if (activeSeriesFilter === "all") return true;
      if (activeSeriesFilter === "authentic") return String(t.seriesKey).startsWith("authentic");
      return t.seriesKey === activeSeriesFilter;
    });

    const groups = {};
    filtered.forEach(t => {
      const g = t.series || "Khác";
      if (!groups[g]) groups[g] = [];
      groups[g].push(t);
    });

    container.innerHTML = `
      <div class="section-head">
        <div>
          <h2>🎯 Phòng thi ảo 4 kỹ năng – Kho ${tests.length} Đề SVG Trực Quan</h2>
          <p class="muted">Hình vẽ Vector SVG nền sáng, ít nhiễu (Nối dây Part 1 & Tô màu Part 4 trực tiếp) • Cắt lẻ từng câu nghe <code>0.75x / 1x</code> + <b>Hiện chữ</b> + Chấm xanh/đỏ ngay từng câu!</p>
        </div>
      </div>

      <div class="stage-tabs">
        ${filterBtns.map(f => `<button type="button" class="stage-tab ${activeSeriesFilter === f.key ? "active" : ""}" data-skey="${f.key}">${f.label}</button>`).join("")}
      </div>

      ${Object.entries(groups).map(([seriesName, list]) => `
        <div class="series-group">
          <h3 class="series-title">📚 ${escapeHtml(seriesName)} <span class="muted">(${list.length} đề)</span></h3>
          <div class="cards-grid">
            ${list.map(t => `
              <div class="card test-card ${preselectTestId === t.id ? "highlight-card" : ""}">
                <div class="test-card-top">
                  <span class="badge badge-accent">${escapeHtml(t.badge || "SVG + MP3")}</span>
                  <span class="muted">15 Khiên</span>
                </div>
                <h4>${escapeHtml(t.name)}</h4>
                <p class="muted" style="margin:0;font-size:0.86rem;">${escapeHtml(t.subtitle || "")}</p>
                <div class="skill-pills">
                  <span>🎧 L (${t.listening.parts.length}p)</span>
                  <span>📖 R&W (${t.readingWriting.parts.length}p)</span>
                  <span>🎤 S (${t.speaking.parts.length}p)</span>
                </div>
                <button type="button" class="btn btn-primary btn-block start-test-btn" data-id="${t.id}">🚀 Mở đề thi</button>
              </div>
            `).join("")}
          </div>
        </div>
      `).join("")}
    `;

    container.querySelectorAll(".stage-tab").forEach(btn => {
      btn.onclick = () => {
        activeSeriesFilter = btn.dataset.skey;
        renderLobby(container);
      };
    });

    container.querySelectorAll(".start-test-btn").forEach(btn => {
      btn.onclick = () => {
        const test = tests.find(x => x.id === btn.dataset.id);
        if (test) showModePickerModal(container, test);
      };
    });
  }

  function showModePickerModal(container, test) {
    const existing = document.querySelector("#mode-picker-overlay");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "mode-picker-overlay";
    overlay.className = "mode-picker-overlay";
    overlay.innerHTML = `
      <div class="mode-picker-card">
        <div class="mp-head">
          <div>
            <span class="badge badge-accent">Chọn chế độ trước khi vào đề</span>
            <h3 style="margin:6px 0 2px;">${escapeHtml(test.name)}</h3>
            <p class="muted" style="margin:0;font-size:0.86rem;">Chế độ được khóa cố định trong suốt phiên làm bài để đảm bảo chấm điểm chuẩn xác.</p>
          </div>
          <button type="button" class="btn btn-outline btn-xs" id="mp-close">✕</button>
        </div>

        <div class="mp-choices">
          <button type="button" class="mode-pick-btn mp-practice" id="mp-go-practice">
            <div class="mp-title">🎯 Vào Chế độ Luyện tập</div>
            <ul>
              <li>Không bấm giờ áp lực</li>
              <li>Nghe chậm <b>0.75x / 1x</b> không giới hạn lượt nghe</li>
              <li>Có <b>Bước 1 hiểu nghĩa</b>, Gợi ý, Hiện chữ & <b>chọn luyện lẻ từng Part</b></li>
              <li>Không ghi đè điểm Thi thật & Bảng thi đua</li>
            </ul>
          </button>

          <button type="button" class="mode-pick-btn mp-exam" id="mp-go-exam">
            <div class="mp-title">🔥 Vào Chế độ Thi thật</div>
            <ul>
              <li>Có <b>đồng hồ đếm ngược</b> chuẩn Cambridge</li>
              <li>Audio tốc độ chuẩn <b>1x</b> (tối đa <b>2 lượt nghe</b>)</li>
              <li>Ẩn toàn bộ Bước 1, Gợi ý, Hiện chữ & chọn Part lẻ</li>
              <li>Làm full đề để cấp <b>Chứng chỉ 15 Khiên</b> & cộng điểm <b>Thi đua tháng</b></li>
            </ul>
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const close = () => overlay.remove();
    overlay.onclick = e => { if (e.target === overlay) close(); };
    overlay.querySelector("#mp-close").onclick = close;
    overlay.querySelector("#mp-go-practice").onclick = () => {
      close();
      startExamSession(container, test, "L", "practice");
    };
    overlay.querySelector("#mp-go-exam").onclick = () => {
      close();
      startExamSession(container, test, "L", "exam");
    };
  }

  function startExamSession(container, test, initialSkill = "L", lockedMode = "practice", sessionOpts = null) {
    setExamFocusMode(true);
    const opts = sessionOpts || {};
    const examMode = lockedMode === "exam" ? "exam" : "practice";
    const lockedParts = (examMode !== "exam" && Array.isArray(opts.lockedParts) && opts.lockedParts.length > 0)
      ? opts.lockedParts.map(Number)
      : null;
    const draftKey = opts.draftKey || `starters_mock_draft_${test.id}_${examMode}`;
    let savedDraft = {};
    try { savedDraft = JSON.parse(localStorage.getItem(draftKey) || "{}"); } catch {}

    function filterPartsByAllowed(parts) {
      if (lockedParts) {
        const set = new Set(lockedParts);
        const filtered = parts.filter(p => set.has(Number(p.part)));
        return filtered.length ? filtered : parts;
      }
      return parts;
    }

    const state = {
      test,
      examMode, // KHÓA CỨNG trong suốt phiên làm bài ("practice" | "exam")
      partFilter: (savedDraft.partFilter && typeof savedDraft.partFilter === "object")
        ? { L: Number(savedDraft.partFilter.L || 0), RW: Number(savedDraft.partFilter.RW || 0), S: Number(savedDraft.partFilter.S || 0) }
        : { L: 0, RW: 0, S: 0 },
      clipRate: examMode === "exam" ? 1.0 : (savedDraft.clipRate || 0.75),
      rwLightHints: examMode === "exam" ? false : (savedDraft.rwLightHints !== undefined ? savedDraft.rwLightHints : true),
      activeSkill: initialSkill || "L",
      answersL: savedDraft.answersL || {},
      answersRW: savedDraft.answersRW || {},
      checkedL: savedDraft.checkedL || {},
      revealedLPart1: !!savedDraft.revealedLPart1,
      revealedLPart4: !!savedDraft.revealedLPart4,
      checkedRW: savedDraft.checkedRW || {},
      // 2-Step Gated Listening & Reading state per part
      step1Answers: savedDraft.step1Answers || {},
      step1Checked: savedDraft.step1Checked || {},
      step1Verified: savedDraft.step1Verified || {},
      partStage: savedDraft.partStage || {},
      partUnlocked: savedDraft.partUnlocked || {},
      rwStep1Answers: savedDraft.rwStep1Answers || {},
      rwStep1Checked: savedDraft.rwStep1Checked || {},
      rwStage: savedDraft.rwStage || {},
      rwUnlocked: savedDraft.rwUnlocked || {},
      speakingDone: savedDraft.speakingDone || {},
      spInteractive: savedDraft.spInteractive || null,
      speakingRecordings: {},
      scoreL: savedDraft.scoreL || null,
      scoreRW: savedDraft.scoreRW || null,
      scoreS: null,
      wrongItems: savedDraft.wrongItems || [],
      retryMode: !!savedDraft.retryMode,
      retryWrongIdsL: savedDraft.retryWrongIdsL || [],
      retryWrongIdsRW: savedDraft.retryWrongIdsRW || [],
      remainingSec: window.APP_CONFIG.EXAM_TIMERS.L
    };

    function persistDraft() {
      try {
        localStorage.setItem(draftKey, JSON.stringify({
          examMode: state.examMode,
          partFilter: state.partFilter,
          clipRate: state.clipRate,
          rwLightHints: state.rwLightHints,
          answersL: state.answersL,
          answersRW: state.answersRW,
          checkedL: state.checkedL,
          revealedLPart1: !!state.revealedLPart1,
          revealedLPart4: !!state.revealedLPart4,
          checkedRW: state.checkedRW,
          step1Answers: state.step1Answers,
          step1Checked: state.step1Checked,
          step1Verified: state.step1Verified,
          partStage: state.partStage,
          partUnlocked: state.partUnlocked,
          rwStep1Answers: state.rwStep1Answers,
          rwStep1Checked: state.rwStep1Checked,
          rwStage: state.rwStage,
          rwUnlocked: state.rwUnlocked,
          speakingDone: state.speakingDone,
          spInteractive: state.spInteractive,
          scoreL: state.scoreL,
          scoreRW: state.scoreRW,
          wrongItems: state.wrongItems,
          retryMode: !!state.retryMode,
          retryWrongIdsL: state.retryWrongIdsL || [],
          retryWrongIdsRW: state.retryWrongIdsRW || []
        }));
      } catch {}
    }

    function syncUrlSkill(sk) {
      if (!opts.hideNavSync && window.AppNav) window.AppNav.setNavState({ tab: "mock", testId: test.id, mode: state.examMode, skill: sk });
      persistDraft();
    }

    function startCountdown(seconds) {
      clearTimer();
      state.remainingSec = seconds;
      // Chỉ chạy đồng hồ đếm ngược ở Chế độ Thi thật
      if (state.examMode !== "exam") return;
      timerInterval = setInterval(() => {
        state.remainingSec--;
        const el = container.querySelector("#exam-clock");
        if (el) el.textContent = formatClock(Math.max(0, state.remainingSec));
        if (state.remainingSec <= 0) {
          clearTimer();
          alert("⏰ Hết giờ phần thi này!");
        }
      }, 1000);
    }

    function formatClock(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }

    function checkSingleAnswer(q, userVal) {
      const norm = s => String(s || "").trim().toLowerCase();
      const u = norm(userVal);
      if (!u) return null;
      const accepted = [q.answer, ...(q.altAnswers || [])].map(norm);
      return accepted.includes(u) ? "correct" : "wrong";
    }

    function scrollToExamTop() {
      try {
        const active = document.activeElement;
        if (active && typeof active.blur === "function") active.blur();
        window.scrollTo({ top: 0, behavior: "instant" });
      } catch {
        window.scrollTo(0, 0);
      }
    }

    function isPartCompleted(skill, partNum) {
      if (skill === "L") {
        const p = (test.listening?.parts || []).find(x => Number(x.part) === Number(partNum));
        if (!p || !(p.questions || []).length) return false;
        return p.questions.every(q => String(state.answersL[q.id] || "").trim() !== "");
      }
      if (skill === "RW") {
        const p = (test.readingWriting?.parts || []).find(x => Number(x.part) === Number(partNum));
        if (!p || !(p.questions || []).length) return false;
        return p.questions.every(q => String(state.answersRW[q.id] || "").trim() !== "");
      }
      if (skill === "S") {
        const p = (test.speaking?.parts || []).find(x => Number(x.part) === Number(partNum));
        if (!p || !(p.prompts || []).length) return false;
        return p.prompts.every(pr => !!state.speakingDone[pr.id]);
      }
      return false;
    }

    function resolveCurrentPart(skill, partNumbers) {
      if (!partNumbers.length) return 0;
      const cur = Number((state.partFilter || {})[skill] || 0);
      if (partNumbers.includes(cur)) return cur;
      state.partFilter[skill] = partNumbers[0];
      return partNumbers[0];
    }

    function renderPartSelectorBar(skill, partNumbers) {
      if (!partNumbers || partNumbers.length <= 1) return "";
      const curP = resolveCurrentPart(skill, partNumbers);
      return `
        <div class="exam-part-pills">
          ${partNumbers.map(n => {
            const done = isPartCompleted(skill, n);
            const active = curP === n;
            return `<button type="button" class="part-filter-btn ${active ? "active" : ""} ${done ? "part-done" : ""}" data-pnum="${n}"><span class="p-full">Part </span><span class="p-short">P</span>${n}${done ? " ✓" : ""}</button>`;
          }).join("")}
        </div>
      `;
    }

    function renderPartBottomNav(skill, partNumbers, currentP, finalSubmitBtnHtml) {
      const idx = partNumbers.indexOf(currentP);
      const hasPrev = idx > 0;
      const hasNext = idx >= 0 && idx < partNumbers.length - 1;
      const prevPart = hasPrev ? partNumbers[idx - 1] : null;
      const nextPart = hasNext ? partNumbers[idx + 1] : null;

      const leftHtml = hasPrev
        ? `<button type="button" class="btn btn-outline part-nav-btn" id="part-nav-prev" data-target-part="${prevPart}">← Part ${prevPart}</button>`
        : `<span></span>`;
      const rightHtml = hasNext
        ? `<button type="button" class="btn btn-part-next part-nav-btn" id="part-nav-next" data-target-part="${nextPart}">Part ${nextPart} →</button>`
        : finalSubmitBtnHtml;

      return `
        <div class="exam-bottom-bar">
          ${leftHtml}
          ${rightHtml}
        </div>
      `;
    }

    function bindPartPagination(skill, rerenderFn) {
      container.querySelectorAll(".part-filter-btn").forEach(btn => {
        btn.onclick = () => {
          const target = Number(btn.dataset.pnum);
          if (target === Number(state.partFilter[skill])) return;
          window.SpeechService.stopAllAudio();
          state.partFilter[skill] = target;
          persistDraft();
          rerenderFn();
          scrollToExamTop();
        };
      });
      const prevBtn = container.querySelector("#part-nav-prev");
      if (prevBtn) {
        prevBtn.onclick = () => {
          window.SpeechService.stopAllAudio();
          state.partFilter[skill] = Number(prevBtn.dataset.targetPart);
          persistDraft();
          rerenderFn();
          scrollToExamTop();
        };
      }
      const nextBtn = container.querySelector("#part-nav-next");
      if (nextBtn) {
        nextBtn.onclick = () => {
          window.SpeechService.stopAllAudio();
          state.partFilter[skill] = Number(nextBtn.dataset.targetPart);
          persistDraft();
          rerenderFn();
          scrollToExamTop();
        };
      }
    }

    function renderShell(contentHtml, partBarHtml = "") {
      const isExam = state.examMode === "exam";
      const showClock = isExam && state.activeSkill !== "CERT";
      const backLabel = opts.backLabel || "←";
      container.innerHTML = `
        <div id="exam-main" class="exam-main-wrap">
          <div class="exam-sticky-nav">
            <div class="exam-sticky-row">
              <button type="button" class="btn btn-outline btn-xs exam-back-mini" id="exam-back-lobby" title="Quay lại">${escapeHtml(backLabel)}</button>
              ${showClock ? `<div class="clock-pill clock-pill-mini">⏱ <span id="exam-clock">${formatClock(state.remainingSec)}</span></div>` : ""}
              <div class="exam-sticky-parts">${partBarHtml || ""}</div>
              <button type="button" class="btn btn-outline btn-xs exam-reset-mini" id="exam-reset-btn" title="Làm lại từ đầu">↻</button>
            </div>
          </div>

          <div class="exam-meta-strip">
            <div class="exam-meta-title-row">
              <span class="exam-nav-title">${escapeHtml(opts.headerTitle || test.name)}</span>
              <span class="mode-lock-badge ${isExam ? "mode-lock-exam" : "mode-lock-practice"}">
                ${isExam ? "🔥 Thi thật" : (lockedParts ? `🎯 BTVN P${lockedParts.join("&")}` : "🎯 Luyện tập")}
              </span>
            </div>
            ${lockedParts ? "" : `
            <div class="exam-skill-pills">
              ${isExam ? `
                <span class="step-pill ${state.activeSkill === "L" ? "active" : state.scoreL ? "done" : ""}">🎧 Listening ${state.scoreL ? `(${state.scoreL.shields}/5)` : ""}</span>
                <span class="step-pill ${state.activeSkill === "RW" ? "active" : state.scoreRW ? "done" : ""}">📖 R&amp;W ${state.scoreRW ? `(${state.scoreRW.shields}/5)` : ""}</span>
                <span class="step-pill ${state.activeSkill === "S" ? "active" : state.scoreS ? "done" : ""}">🎤 Speaking ${state.scoreS ? `(${state.scoreS.shields}/5)` : ""}</span>
                <span class="step-pill ${state.activeSkill === "CERT" ? "active" : ""}">🏅 Kết quả</span>
              ` : `
                <button type="button" class="step-pill ${state.activeSkill === "L" ? "active" : state.scoreL ? "done" : ""}" data-jump-skill="L">🎧 Listening</button>
                <button type="button" class="step-pill ${state.activeSkill === "RW" ? "active" : state.scoreRW ? "done" : ""}" data-jump-skill="RW">📖 R&amp;W</button>
                <button type="button" class="step-pill ${state.activeSkill === "S" ? "active" : state.scoreS ? "done" : ""}" data-jump-skill="S">🎤 Speaking</button>
              `}
            </div>`}
          </div>

          <div id="exam-body">${contentHtml}</div>
        </div>
      `;

      container.querySelector("#exam-back-lobby").onclick = () => {
        persistDraft();
        clearTimer();
        setExamFocusMode(false);
        window.SpeechService.stopAllAudio();
        if (typeof opts.onExit === "function") opts.onExit();
        else renderLobby(container);
      };

      container.querySelector("#exam-reset-btn").onclick = () => {
        if (confirm("Con có muốn xóa đáp án hiện tại để làm lại không?")) {
          const curSkill = state.activeSkill === "CERT" ? "L" : state.activeSkill;
          try { localStorage.removeItem(draftKey); } catch {}
          startExamSession(container, test, curSkill, state.examMode, opts);
        }
      };

      container.querySelectorAll(".step-pill[data-jump-skill]").forEach(btn => {
        btn.onclick = () => {
          const sk = btn.dataset.jumpSkill;
          if (sk === state.activeSkill) return;
          window.SpeechService.stopAllAudio();
          if (sk === "RW") renderRW();
          else if (sk === "S") renderSpeaking();
          else renderListening();
          scrollToExamTop();
        };
      });
    }

    // ---- 1. LISTENING (CHẾ ĐỘ LUYỆN TẬP / THI THẬT + CHỌN PART LẺ) ----
    function renderListening() {
      state.activeSkill = "L";
      syncUrlSkill("L");
      window.SpeechService.stopAllAudio();
      startCountdown(window.APP_CONFIG.EXAM_TIMERS.L);

      const isExam = state.examMode === "exam";
      const isRetryL = isExam && state.retryMode && Array.isArray(state.retryWrongIdsL);
      const retrySetL = isRetryL ? new Set(state.retryWrongIdsL) : null;
      let allowedPartsL = filterPartsByAllowed(test.listening.parts || []);
      if (isRetryL) {
        allowedPartsL = allowedPartsL
          .map(p => ({ ...p, questions: (p.questions || []).filter(q => retrySetL.has(q.id)) }))
          .filter(p => p.questions.length > 0);
      }
      const partNumsL = allowedPartsL.map(p => Number(p.part));
      const activeP = resolveCurrentPart("L", partNumsL);
      const visibleParts = allowedPartsL.filter(p => Number(p.part) === activeP);
      const partBar = renderPartSelectorBar("L", partNumsL);
      const retryBannerL = isRetryL ? `
        <div class="card retry-banner">
          🔄 <b>Làm lại các câu sai (Listening):</b> Chỉ hiển thị <b>${state.retryWrongIdsL.length}</b> câu con vừa làm chưa đúng (đã xóa đáp án cũ). Con làm lại rồi bấm nộp bài nhé!
        </div>
      ` : "";

      const partsHtml = visibleParts.map(p => {
        const hasGatedStep1 = !isExam && Array.isArray(p.step1Clips) && p.step1Clips.length > 0;
        const curStage = hasGatedStep1 ? (state.partStage[p.part] || 1) : 2;
        const isUnlocked = !!state.partUnlocked[p.part];

        if (hasGatedStep1 && curStage === 1) {
          // CHỈ HIỆN BƯỚC 1 (ẨN HOÀN TOÀN BƯỚC 2 CHO TỚI KHI ĐẠT ≥ 80%)
          const totalC = p.step1Clips.length;
          const okC = p.step1Clips.filter(c => state.step1Checked[c.id] === "correct").length;
          const anyChecked = p.step1Clips.some(c => !!state.step1Checked[c.id]);
          const canShowScript = !!(state.step1Verified && state.step1Verified[p.part]) || anyChecked;

          return `
            <div class="card exam-part-card gated-step1-card" data-part="${p.part}">
              <div class="gated-head">
                <div>
                  <h3>🎧 ${escapeHtml(p.title)}</h3>
                  <span class="badge badge-accent">🔒 Bước 1 / 2: Nghe hiểu từng câu thoại nhỏ (đạt ≥80% để mở khóa Bước 2)</span>
                </div>
                ${isUnlocked ? `<button type="button" class="btn btn-success btn-sm goto-step2-btn" data-part="${p.part}">🔓 Sang Bước 2 →</button>` : ""}
              </div>
              <p class="muted" style="margin:6px 0 12px;">Bấm <b>▶ Nghe câu</b> (tự lặp lại sau mỗi 2.5s, chỉnh được tốc độ 0.75x/1x) rồi chọn nghĩa tiếng Việt đúng. Chọn xong hết bấm <b>OK - Kiểm tra Bước 1</b>!</p>

              <div class="step1-clips-list">
                ${p.step1Clips.map((c, idx) => {
                  const selIdx = state.step1Answers[c.id];
                  const correctIdx = c.optionsVi.indexOf(c.answerVi);
                  const st = state.step1Checked[c.id] || "";
                  const scriptShown = canShowScript && !!(state.step1ScriptShown && state.step1ScriptShown[c.id]);
                  const revealSpelling = !!st || scriptShown;
                  return `
                    <div class="s1-clip-item ${st === "correct" ? "eq-correct" : st === "wrong" ? "eq-wrong" : ""}" data-cid="${c.id}">
                      <div class="q-clip-bar">
                        <button type="button" class="btn btn-primary btn-xs s1-play-loop" data-part="${p.part}" data-cid="${c.id}">▶ Nghe câu ${idx + 1}</button>
                        <button type="button" class="btn btn-outline btn-xs s1-speed-btn" title="Tốc độ nghe">${state.clipRate === 0.75 ? "0.75x" : "1x"}</button>
                        <button type="button" class="btn btn-outline btn-xs s1-stop-btn" title="Dừng phát">⏹</button>
                        ${c.isNameSpelling ? `<button type="button" class="btn btn-outline btn-xs s1-spell-btn" data-part="${p.part}" data-cid="${c.id}" data-word="${escapeAttr(c.spellWord || "")}">🔤 Đánh vần</button>` : ""}
                        ${canShowScript ? `<button type="button" class="btn btn-outline btn-xs s1-script-btn">👁 Script</button>` : ""}
                        ${st === "correct" ? `<span class="inst-ok">✅ Đúng</span>` : st === "wrong" ? `<span class="inst-err">❌ Nghe lại</span>` : ""}
                      </div>
                      ${canShowScript ? `<div class="q-script-box ${scriptShown ? "" : "hidden"}">${formatBold(c.scriptEn)}</div>` : ""}
                      <div class="eq-options-col">
                        ${c.optionsVi.map((opt, oi) => {
                          const isChosen = String(selIdx) === String(oi) || selIdx === opt;
                          let optCls = isChosen ? "selected" : "";
                          if (isChosen && st === "correct") optCls = "selected opt-correct";
                          else if (isChosen && st === "wrong") optCls = "selected opt-wrong";
                          const displayOpt = opt;
                          return `
                            <button type="button" class="eq-choice-btn s1-opt-btn ${optCls}" data-cid="${c.id}" data-oidx="${oi}" data-full-opt="${escapeAttr(opt)}">
                              ${String.fromCharCode(65 + oi)}. <span class="s1-opt-text">${escapeHtml(displayOpt)}</span> ${isChosen && st === "correct" ? "✅" : isChosen && st === "wrong" ? "❌" : ""}
                            </button>
                          `;
                        }).join("")}
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>

              <div class="step1-footer">
                <button type="button" class="btn btn-success btn-verify-step1 s1-verify-btn" data-part="${p.part}">✅ OK - Kiểm tra Bước 1</button>
                ${anyChecked && !isUnlocked ? `<div class="fb-err" style="margin-top:10px;">Con đúng <b>${okC}/${totalC}</b> câu (cần ≥80%). Hãy nghe lại các câu báo đỏ rồi bấm <b>OK - Kiểm tra Bước 1</b> nhé!</div>` : ""}
                ${isUnlocked ? `
                  <div class="fb-ok" style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                    <span>🎉 Đạt yêu cầu Bước 1 (${okC}/${totalC} câu)! Bước 2 đã được mở khóa!</span>
                    <button type="button" class="btn btn-success goto-step2-btn" data-part="${p.part}">🔓 Tiếp tục → Mở khóa Bước 2</button>
                  </div>` : ""}
              </div>
            </div>
          `;
        }

        // BƯỚC 2: HIỆN TRANH 2D + TƯƠNG TÁC NỐI DÂY / TÔ MÀU / ĐIỀN ĐÁP ÁN
        const isSceneDirectPart = (p.part === 1 || p.part === 4) && (p.questions || []).every(q => q.type === "svg_match" || q.type === "svg_colour");
        const questionsAreaHtml = isSceneDirectPart
          ? (isExam ? "" : `
            <div class="p1-mini-clips-row">
              <span class="p1-mini-label">🎧 Nghe lẻ:</span>
              ${p.questions.map((q, qIdx) => `<button type="button" class="btn btn-outline btn-xs q-clip-play p1-mini-clip-btn" data-qid="${q.id}">▶ C${qIdx + 1}</button>`).join("")}
              <button type="button" class="btn btn-outline btn-xs q-clip-speed">${state.clipRate === 0.75 ? "0.75x" : "1x"}</button>
            </div>
          `)
          : `
            <div class="exam-questions">
              ${p.questions.map((q, qIdx) => renderExamQuestion(q, "L", qIdx + 1, state.answersL[q.id], isExam ? null : (((q.type === "svg_match" && !state.revealedLPart1) || (q.type === "svg_colour" && !state.revealedLPart4)) ? null : state.checkedL[q.id]), { isExam, clipRate: isExam ? 1.0 : state.clipRate, audioUrl: p.audioUrl })).join("")}
            </div>
          `;

        const cleanTitleL = isExam ? String(p.title || "").replace(/\s*\([^)]*\)\s*$/, "") : p.title;
        const partInstL = isExam ? getExamShortInstruction("L", p.part) : (p.instruction || "");

        return `
          <div class="card exam-part-card">
            <div class="gated-head">
              <div>
                <h3>🎧 ${escapeHtml(cleanTitleL)}</h3>
                ${hasGatedStep1 ? `<span class="badge badge-done">🔓 Bước 2 / 2: Nghe đoạn & Làm bài tương tác</span>` : ""}
              </div>
              ${hasGatedStep1 ? `<button type="button" class="btn btn-outline btn-xs back-step1-btn" data-part="${p.part}">← Quay lại Bước 1</button>` : ""}
            </div>
            <p class="muted exam-short-inst">${escapeHtml(partInstL)}</p>
            <div class="audio-slot" id="audio-slot-${p.part}"></div>
            ${p.part === 1 ? `<div class="svg-canvas-slot" id="scene-p1-slot-${p.part}"></div>` : ""}
            ${p.part === 4 ? `<div class="svg-canvas-slot" id="scene-p4-slot-${p.part}"></div>` : ""}
            ${questionsAreaHtml}
          </div>
        `;
      }).join("");

      const submitLLabel = isRetryL
        ? ((state.retryWrongIdsRW || []).length > 0 ? "Nộp Listening & Làm lại câu sai R&W →" : "🏅 Nộp bài & Xem kết quả")
        : "🏅 Nộp Listening & Sang R&W →";
      const finalBtnL = lockedParts
        ? `<button type="button" class="btn btn-success btn-lg" id="grade-single-part">✅ Nộp bài Part ${lockedParts.join(" & ")}</button>`
        : `<button type="button" class="btn btn-success btn-lg" id="submit-L">${submitLLabel}</button>`;

      renderShell(`
        ${retryBannerL}
        ${partsHtml}
        <div id="single-part-result"></div>
        ${renderPartBottomNav("L", partNumsL, activeP, finalBtnL)}
      `, partBar);

      bindPartPagination("L", renderListening);

      // Bind sự kiện cho Bước 1 (Gated Listening) — dùng Singleton Audio + so sánh chuẩn 1 chỉ số duy nhất (oidx)
      container.querySelectorAll(".s1-play-loop").forEach(btn => {
        btn.onclick = () => {
          const pObj = test.listening.parts.find(x => x.part === Number(btn.dataset.part));
          const cObj = pObj && (pObj.step1Clips || []).find(c => c.id === btn.dataset.cid);
          if (!cObj) return;
          window.SpeechService.startMp3SegmentLoop({
            audioUrl: pObj.audioUrl,
            startSec: cObj.start,
            endSec: cObj.end,
            scriptText: (cObj.scriptEn || "").replace(/\*\*/g, ""),
            rate: state.clipRate,
            pauseMs: 2500,
            isNameSpelling: !!cObj.isNameSpelling,
            spellWord: cObj.spellWord || "",
            buttonEl: btn
          });
        };
      });

      container.querySelectorAll(".s1-stop-btn").forEach(btn => {
        btn.onclick = () => window.SpeechService.stopAllAudio();
      });

      container.querySelectorAll(".s1-speed-btn").forEach(btn => {
        btn.onclick = () => {
          state.clipRate = state.clipRate === 0.75 ? 1.0 : 0.75;
          container.querySelectorAll(".s1-speed-btn").forEach(b => { b.textContent = state.clipRate === 0.75 ? "0.75x" : "1x"; });
          persistDraft();
        };
      });

      container.querySelectorAll(".s1-spell-btn").forEach(btn => {
        btn.onclick = () => {
          const pObj = test.listening.parts.find(x => x.part === Number(btn.dataset.part));
          const cObj = pObj && (pObj.step1Clips || []).find(c => c.id === btn.dataset.cid);
          if (pObj && pObj.audioUrl && cObj) {
            const sStart = typeof cObj.spellStart === "number" ? cObj.spellStart : cObj.start;
            const sEnd = typeof cObj.spellEnd === "number" ? cObj.spellEnd : cObj.end;
            window.SpeechService.playQuestionClip({
              audioUrl: pObj.audioUrl,
              startSec: sStart,
              endSec: sEnd,
              scriptText: (cObj.scriptEn || "").replace(/\*\*/g, ""),
              rate: state.clipRate || 0.85,
              isNameSpelling: true,
              spellWord: cObj.spellWord || btn.dataset.word || "",
              buttonEl: btn
            });
            return;
          }
          window.SpeechService.stopAllAudio();
          window.SpeechService.spellLettersOnly(btn.dataset.word, 0.78);
        };
      });

      container.querySelectorAll(".s1-script-btn").forEach(btn => {
        btn.onclick = () => {
          const item = btn.closest(".s1-clip-item");
          const cid = item?.dataset.cid;
          const box = item?.querySelector(".q-script-box");
          if (!box) return;
          const willShow = box.classList.contains("hidden");
          box.classList.toggle("hidden");
          if (cid) {
            state.step1ScriptShown = state.step1ScriptShown || {};
            state.step1ScriptShown[cid] = willShow;
          }
          const isChecked = !!(cid && state.step1Checked[cid]);
          item.querySelectorAll(".s1-opt-btn").forEach(ob => {
            const span = ob.querySelector(".s1-opt-text");
            if (!span) return;
            const full = ob.dataset.fullOpt || span.textContent;
            span.textContent = (willShow || isChecked) ? full : stripSpellingHint(full);
          });
        };
      });

      container.querySelectorAll(".s1-opt-btn").forEach(btn => {
        btn.onclick = () => {
          window.SpeechService.stopAllAudio();
          const cid = btn.dataset.cid;
          state.step1Answers[cid] = Number(btn.dataset.oidx);
          // Xóa trạng thái chấm cũ khi bé chọn lại đáp án khác
          delete state.step1Checked[cid];
          container.querySelectorAll(`.s1-opt-btn[data-cid="${cid}"]`).forEach(b => b.classList.remove("selected", "opt-correct", "opt-wrong"));
          btn.classList.add("selected");
          persistDraft();
        };
      });

      container.querySelectorAll(".s1-verify-btn").forEach(btn => {
        btn.onclick = () => {
          window.SpeechService.stopAllAudio();
          const pNum = Number(btn.dataset.part);
          const pObj = test.listening.parts.find(x => x.part === pNum);
          if (!pObj || !pObj.step1Clips) return;
          let ok = 0;
          pObj.step1Clips.forEach(c => {
            const correctIdx = c.optionsVi.indexOf(c.answerVi);
            const chosen = state.step1Answers[c.id];
            const isOk = (chosen !== undefined && chosen !== "" && (Number(chosen) === correctIdx || chosen === c.answerVi));
            state.step1Checked[c.id] = isOk ? "correct" : "wrong";
            if (isOk) ok++;
          });
          const pct = Math.round((ok / pObj.step1Clips.length) * 100);
          state.step1Verified = state.step1Verified || {};
          state.step1Verified[pNum] = true;
          if (pct >= 80) state.partUnlocked[pNum] = true;
          persistDraft();
          renderListening();
        };
      });

      container.querySelectorAll(".goto-step2-btn").forEach(btn => {
        btn.onclick = () => {
          window.SpeechService.stopAllAudio();
          const pNum = Number(btn.dataset.part);
          state.partStage[pNum] = 2;
          persistDraft();
          renderListening();
          scrollToExamTop();
        };
      });

      container.querySelectorAll(".back-step1-btn").forEach(btn => {
        btn.onclick = () => {
          window.SpeechService.stopAllAudio();
          const pNum = Number(btn.dataset.part);
          state.partStage[pNum] = 1;
          persistDraft();
          renderListening();
          scrollToExamTop();
        };
      });

      // Mount full-part MP3 audio players + 2D Scene Hotspots cho các phần đang hiển thị ở Bước 2
      visibleParts.forEach(p => {
        const slot = container.querySelector(`#audio-slot-${p.part}`);
        if (slot) {
          window.SpeechService.mountAudioPlayer(slot, {
            audioUrl: p.audioUrl,
            fallbackSpeech: p.fallbackSpeech,
            isExamMode: isExam
          });
        }

        // Mount Part 1: Ảnh 2D Cartoon + Chấm tròn đồng nhất (chỉ hiện số 1..5 sau khi Nộp/Chấm điểm)
        if (p.part === 1 && window.SceneRenderer) {
          const p1Slot = container.querySelector(`#scene-p1-slot-${p.part}`);
          if (p1Slot) {
            const sceneKey = p.sceneKey || (test.id === "MOCK_01" ? "mock01_L_p1" : "park_L_p1");
            const idPrefix = p.idPrefix || (test.id === "MOCK_01" ? "L1" : `${test.id}_L1`);
            const p1Saved = {};
            p.questions.forEach(q => { if (state.answersL[q.id]) p1Saved[q.id] = state.answersL[q.id]; });
            const mountP1 = (reveal) => {
              window.SceneRenderer.mountPart1Scene(p1Slot, sceneKey, idPrefix, p1Saved, state.checkedL, isExam, newMatches => {
                p.questions.forEach(q => {
                  state.answersL[q.id] = newMatches[q.id] || "";
                  if (state.revealedLPart1) {
                    state.checkedL[q.id] = checkSingleAnswer(q, state.answersL[q.id]);
                    updateInstantQuestionBadge(container, q, state.answersL[q.id], state.checkedL[q.id], "L");
                  } else {
                    delete state.checkedL[q.id];
                    const item = container.querySelector(`.eq-item[data-qid="${q.id}"]`);
                    if (item) {
                      item.classList.remove("eq-correct", "eq-wrong");
                      const svgVal = item.querySelector(".eq-svg-val");
                      if (svgVal) svgVal.innerHTML = state.answersL[q.id] ? `Đã nối với tên: <b>${escapeHtml(state.answersL[q.id])}</b>` : "👆 Bấm chọn Tên và Chấm tròn trên tranh ở trên để nối dây";
                    }
                  }
                });
                persistDraft();
              }, { revealNumbers: reveal });
            };
            mountP1(!!state.revealedLPart1);
          }
        }

        // Mount Part 4: Ảnh 2D nét đen nền trắng + Chấm tròn đồng nhất (chỉ hiện số 1..5 sau khi Nộp/Chấm điểm)
        if (p.part === 4 && window.SceneRenderer) {
          const p4Slot = container.querySelector(`#scene-p4-slot-${p.part}`);
          if (p4Slot) {
            const sceneKey = p.sceneKey || (test.id === "MOCK_01" ? "mock01_L_p4" : "livingroom_L_p4");
            const idPrefix = p.idPrefix || (test.id === "MOCK_01" ? "L4" : `${test.id}_L4`);
            const p4Saved = {};
            p.questions.forEach(q => { if (state.answersL[q.id]) p4Saved[q.id] = state.answersL[q.id]; });
            window.SceneRenderer.mountPart4Scene(p4Slot, sceneKey, idPrefix, p4Saved, state.checkedL, isExam, newColours => {
              p.questions.forEach(q => {
                state.answersL[q.id] = newColours[q.id] || "";
                if (state.revealedLPart4) {
                  state.checkedL[q.id] = checkSingleAnswer(q, state.answersL[q.id]);
                  updateInstantQuestionBadge(container, q, state.answersL[q.id], state.checkedL[q.id], "L");
                } else {
                  delete state.checkedL[q.id];
                  const item = container.querySelector(`.eq-item[data-qid="${q.id}"]`);
                  if (item) {
                    item.classList.remove("eq-correct", "eq-wrong");
                    const svgVal = item.querySelector(".eq-svg-val");
                    if (svgVal) svgVal.innerHTML = state.answersL[q.id] ? `Đã tô màu trên tranh: <b>${escapeHtml(state.answersL[q.id])}</b>` : "🎨 Bấm chọn màu & tô trực tiếp trên tranh ở trên";
                  }
                }
              });
              persistDraft();
            }, { revealNumbers: !!state.revealedLPart4 });
          }
        }
      });

      bindListeningPerQuestionControls(container, visibleParts);
      bindQuestionInputs(container, state.answersL, state.checkedL, visibleParts, "L", isExam);

      const gradeSingleBtn = container.querySelector("#grade-single-part");
      if (gradeSingleBtn) {
        gradeSingleBtn.onclick = () => {
          window.SpeechService.stopAllAudio();
          state.revealedLPart1 = true;
          state.revealedLPart4 = true;
          visibleParts.forEach(vp => {
            if (vp.part === 1) {
              (vp.questions || []).forEach(q => {
                state.checkedL[q.id] = checkSingleAnswer(q, state.answersL[q.id] || "");
                updateInstantQuestionBadge(container, q, state.answersL[q.id] || "", state.checkedL[q.id], "L");
              });
              const p1Slot = container.querySelector(`#scene-p1-slot-${vp.part}`);
              if (p1Slot && window.SceneRenderer) {
                const sceneKey = vp.sceneKey || (test.id === "MOCK_01" ? "mock01_L_p1" : "park_L_p1");
                const idPrefix = vp.idPrefix || (test.id === "MOCK_01" ? "L1" : `${test.id}_L1`);
                const p1Saved = {};
                vp.questions.forEach(q => { if (state.answersL[q.id]) p1Saved[q.id] = state.answersL[q.id]; });
                window.SceneRenderer.mountPart1Scene(p1Slot, sceneKey, idPrefix, p1Saved, state.checkedL, isExam, () => {}, { revealNumbers: true });
              }
            }
            if (vp.part === 4) {
              (vp.questions || []).forEach(q => {
                state.checkedL[q.id] = checkSingleAnswer(q, state.answersL[q.id] || "");
                updateInstantQuestionBadge(container, q, state.answersL[q.id] || "", state.checkedL[q.id], "L");
              });
              const p4Slot = container.querySelector(`#scene-p4-slot-${vp.part}`);
              if (p4Slot && window.SceneRenderer) {
                const sceneKey = vp.sceneKey || (test.id === "MOCK_01" ? "mock01_L_p4" : "livingroom_L_p4");
                const idPrefix = vp.idPrefix || (test.id === "MOCK_01" ? "L4" : `${test.id}_L4`);
                const p4Saved = {};
                vp.questions.forEach(q => { if (state.answersL[q.id]) p4Saved[q.id] = state.answersL[q.id]; });
                window.SceneRenderer.mountPart4Scene(p4Slot, sceneKey, idPrefix, p4Saved, state.checkedL, isExam, () => {}, { revealNumbers: true });
              }
            }
          });
          persistDraft();
          const partLabel = lockedParts ? `Part ${lockedParts.join(" & ")}` : `Part ${activeP}`;
          const res = gradeParts(allowedPartsL, state.answersL, `Listening ${partLabel}`);
          const pct = Math.round((res.correct / Math.max(1, res.total)) * 100);
          if (typeof opts.onPartCompleted === "function") opts.onPartCompleted({ ...res, pct });
          const box = container.querySelector("#single-part-result");
          if (box) {
            box.innerHTML = `
              <div class="card single-part-score-box ${res.correct === res.total ? "fb-ok" : ""}">
                <h4>🎯 Kết quả Listening ${partLabel}: Con đúng <b>${res.correct}/${res.total}</b> câu (${pct}% • ${res.shields}/5 🛡️)</h4>
                ${res.wrongs.length ? `<ul style="margin:6px 0 0 18px;">${res.wrongs.map(w => `<li>${escapeHtml(w)}</li>`).join("")}</ul>` : `<div>🌟 Tuyệt vời! Con làm đúng hết ${partLabel} rồi!</div>`}
                ${typeof opts.onExit === "function" ? `<div style="margin-top:12px;"><button type="button" class="btn btn-success" id="btn-part-done-back">✅ Hoàn thành đề này → Quay về danh sách 4 đề BTVN</button></div>` : ""}
              </div>`;
            const backBtn = box.querySelector("#btn-part-done-back");
            if (backBtn) backBtn.onclick = () => opts.onExit();
          }
        };
      }

      const submitLBtn = container.querySelector("#submit-L");
      if (submitLBtn) {
        submitLBtn.onclick = async () => {
          window.SpeechService.stopAllAudio();
          state.revealedLPart1 = true;
          state.revealedLPart4 = true;
          const res = gradeParts(test.listening.parts, state.answersL, "Listening");
          state.scoreL = res;
          state.wrongItems = [...(state.scoreL?.wrongs || []), ...(state.scoreRW?.wrongs || [])];
          persistDraft();
          if (isRetryL) {
            if ((state.retryWrongIdsRW || []).length > 0) {
              renderRW();
            } else {
              state.retryMode = false;
              await renderCertificate();
            }
          } else {
            renderRW();
          }
          scrollToExamTop();
        };
      }
    }

    function bindListeningPerQuestionControls(root, parts) {
      const qMap = {};
      parts.forEach(p => (p.questions || []).forEach(q => { qMap[q.id] = { q, audioUrl: p.audioUrl }; }));

      root.querySelectorAll(".q-clip-play").forEach(btn => {
        btn.onclick = () => {
          const info = qMap[btn.dataset.qid];
          if (!info) return;
          const plainScript = (info.q.script || info.q.prompt || "").replace(/\*\*/g, "");
          window.SpeechService.playQuestionClip({
            audioUrl: info.audioUrl,
            startSec: info.q.audioSegment?.start,
            endSec: info.q.audioSegment?.end,
            scriptText: plainScript,
            rate: state.clipRate
          });
        };
      });

      root.querySelectorAll(".q-clip-speed").forEach(btn => {
        btn.onclick = () => {
          state.clipRate = state.clipRate === 0.75 ? 1.0 : 0.75;
          root.querySelectorAll(".q-clip-speed").forEach(b => { b.textContent = state.clipRate === 0.75 ? "0.75x" : "1x"; });
        };
      });

      root.querySelectorAll(".q-script-toggle").forEach(btn => {
        btn.onclick = () => {
          const box = btn.closest(".eq-item").querySelector(".q-script-box");
          if (box) box.classList.toggle("hidden");
        };
      });
    }

    // ---- 2. READING & WRITING (CHẾ ĐỘ LUYỆN TẬP / THI THẬT + CHỌN PART LẺ) ----
    function renderRW() {
      state.activeSkill = "RW";
      syncUrlSkill("RW");
      startCountdown(window.APP_CONFIG.EXAM_TIMERS.RW);

      const isExam = state.examMode === "exam";
      const isRetryRW = isExam && state.retryMode && Array.isArray(state.retryWrongIdsRW);
      const retrySetRW = isRetryRW ? new Set(state.retryWrongIdsRW) : null;
      const useLightHints = !isExam && state.rwLightHints;
      let allowedPartsRW = filterPartsByAllowed(test.readingWriting.parts || []);
      if (isRetryRW) {
        allowedPartsRW = allowedPartsRW
          .filter(p => (p.questions || []).some(q => retrySetRW.has(q.id)));
      }
      const partNumsRW = allowedPartsRW.map(p => Number(p.part));
      const activeP = resolveCurrentPart("RW", partNumsRW);
      const visibleParts = allowedPartsRW.filter(p => Number(p.part) === activeP);
      const partBar = renderPartSelectorBar("RW", partNumsRW);
      const retryBannerRW = isRetryRW ? `
        <div class="card retry-banner">
          🔄 <b>Làm lại các câu sai (Reading & Writing):</b> Chỉ hiển thị <b>${state.retryWrongIdsRW.length}</b> câu con vừa làm chưa đúng (đã xóa đáp án cũ). Con sửa lại rồi bấm nộp bài nhé!
        </div>
      ` : "";

      const hintsBar = isExam ? "" : `
        <div class="card exam-mode-bar">
          <label class="toggle-label">
            <input type="checkbox" id="rw-light-hints-toggle" ${state.rwLightHints ? "checked" : ""}>
            <span>💡 <b>Bật Highlight từ khóa chính</b> (Chỉ tô vàng từ khóa ngữ pháp như <code>a/an</code>, giới từ, <code>is/are + V-ing</code>, từ hỏi — tuyệt đối không lộ đáp án).</span>
          </label>
        </div>
      `;

      const partsHtml = visibleParts.map(p => {
        const hasGatedPrep = !isExam && Array.isArray(p.step1Prep) && p.step1Prep.length > 0;
        const curStage = hasGatedPrep ? (state.rwStage[p.part] || 1) : 2;
        const isUnlocked = !!state.rwUnlocked[p.part];

        if (hasGatedPrep && curStage === 1) {
          const totalP = p.step1Prep.length;
          const okP = p.step1Prep.filter(it => state.rwStep1Checked[it.id] === "correct").length;
          const anyChk = p.step1Prep.some(it => !!state.rwStep1Checked[it.id]);

          return `
            <div class="card exam-part-card gated-step1-card">
              <div class="gated-head">
                <div>
                  <h3>📖 ${escapeHtml(p.title)}</h3>
                  <span class="badge badge-accent">${escapeHtml(p.step1Title || "🔒 Bước 1 / 2: Khởi động hiểu nghĩa (đạt ≥80% để mở khóa Bước 2)")}</span>
                </div>
                ${isUnlocked ? `<button type="button" class="btn btn-success btn-sm rw-goto-s2" data-part="${p.part}">🔓 Sang Bước 2 →</button>` : ""}
              </div>

              <div class="step1-clips-list">
                ${p.step1Prep.map((it, idx) => {
                  const selIdx = state.rwStep1Answers[it.id];
                  const st = state.rwStep1Checked[it.id] || "";
                  const secHeader = it.sectionTitle ? `<div class="rw-prep-sec-head">${escapeHtml(it.sectionTitle)}</div>` : "";
                  const enAudio = it.audioEn || it.promptEn.replace(/\*\*/g, "").replace(/_+/g, " ");
                  return `
                    ${secHeader}
                    <div class="s1-clip-item ${st === "correct" ? "eq-correct" : st === "wrong" ? "eq-wrong" : ""}">
                      <div class="q-clip-bar">
                        <strong style="font-size:1.02rem;">${idx + 1}. ${formatBold(escapeHtml(it.promptEn))}</strong>
                        <button type="button" class="btn btn-primary btn-xs rw-prep-speak" data-en="${escapeAttr(enAudio)}">▶ Nghe câu (en-GB)</button>
                        ${st === "correct" ? `<span class="inst-ok">✅ Đúng rồi!</span>` : st === "wrong" ? `<span class="inst-err">❌ Chọn lại nhé!</span>` : ""}
                      </div>
                      <div class="eq-options-col">
                        ${it.optionsVi.map((opt, oi) => {
                          const isChosen = String(selIdx) === String(oi);
                          let cls = isChosen ? "selected" : "";
                          if (isChosen && st === "correct") cls = "selected opt-correct";
                          else if (isChosen && st === "wrong") cls = "selected opt-wrong";
                          const displayOpt = opt;
                          return `<button type="button" class="eq-choice-btn rw-prep-opt ${cls}" data-pid="${it.id}" data-oidx="${oi}">${String.fromCharCode(65 + oi)}. ${escapeHtml(displayOpt)} ${isChosen && st === "correct" ? "✅" : isChosen && st === "wrong" ? "❌" : ""}</button>`;
                        }).join("")}
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>

              <div class="step1-footer">
                <button type="button" class="btn btn-success btn-verify-step1 rw-verify-s1" data-part="${p.part}">✅ OK - Kiểm tra Bước 1</button>
                ${anyChk && !isUnlocked ? `<div class="fb-err" style="margin-top:10px;">Con đúng <b>${okP}/${totalP}</b> câu (cần ≥80%). Hãy xem lại các câu báo đỏ rồi bấm kiểm tra lại nhé!</div>` : ""}
                ${isUnlocked ? `
                  <div class="fb-ok" style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                    <span>🎉 Đạt yêu cầu Bước 1 (${okP}/${totalP} câu)! Bước 2 đã được mở khóa!</span>
                    <button type="button" class="btn btn-success rw-goto-s2" data-part="${p.part}">${escapeHtml(p.step2ButtonText || "🔓 Tiếp tục → Mở khóa Bước 2: Làm bài đọc")}</button>
                  </div>` : ""}
              </div>
            </div>
          `;
        }

        const normStoryImages = Array.isArray(p.storyImages)
          ? p.storyImages.map((si, idx) => {
              if (typeof si === "string") return { src: si, label: `Picture ${idx + 1} (Tranh ${idx + 1})` };
              return {
                src: si.src || si.image || "",
                label: si.label || `Picture ${idx + 1} (Tranh ${idx + 1})`
              };
            }).filter(si => si.src)
          : [];
        const sceneImg = normStoryImages.length
          ? ""
          : (p.sceneImage || ((test.id === "MOCK_01" && p.part === 2) ? "images/scenes/mock01_RW_p2.png" : (test.id === "MOCK_01" && p.part === 5) ? "images/scenes/mock01_RW_p5.png" : ""));
        const useGroupedStoryP5 = (p.part === 5 && normStoryImages.length > 0 && !hasInlineBlanks);
        const storyHtml = (!useGroupedStoryP5 && normStoryImages.length)
          ? `<div class="story-3grid">${normStoryImages.map(si => `<div class="story-card"><div class="story-lbl">${escapeHtml(si.label)}</div><img src="${escapeAttr(si.src)}" alt="${escapeAttr(si.label)}" class="story-img" onclick="window.openImageZoom('${escapeAttr(si.src)}')"></div>`).join("")}</div>`
          : "";

        const wordBankHtml = renderWordBank(p.wordBank, p.questions, state.answersRW, state.checkedRW, isExam);
        const hasInlineBlanks = !!(p.passage && Array.isArray(p.questions) && p.questions.length > 0 && p.questions.every(q => q.type === "input") && /\(\s*1\s*\)\s*_+/i.test(p.passage));

        let passageHtml = "";
        if (p.passage) {
          if (hasInlineBlanks) {
            let renderedPassage = useLightHints ? applyLightHintsHtml(p.passage) : p.passage;
            p.questions.forEach((q, idx) => {
              const num = idx + 1;
              const val = state.answersRW[q.id] || "";
              const isLockedCorrect = isRetryRW && !retrySetRW.has(q.id);
              let blankHtml = "";
              if (isLockedCorrect) {
                blankHtml = `<span class="inline-blank-fixed"><b>(${num})</b> ${escapeHtml(val)}</span>`;
              } else {
                const st = isExam ? "" : (state.checkedRW[q.id] || "");
                const stCls = st === "correct" ? "inline-ok" : st === "wrong" ? "inline-err" : "";
                blankHtml = `<span class="inline-blank-wrap"><span class="inline-blank-num">(${num})</span><input type="text" class="inline-blank-input eq-input ${stCls}" data-qid="${q.id}" data-part="${p.part}" value="${escapeAttr(val)}" placeholder="gõ từ (${num})..." autocomplete="off" autocapitalize="off" spellcheck="false"></span>`;
              }
              const reBold = new RegExp(`<b>\\s*\\(${num}\\)\\s*_+\\s*<\\/b>`, "i");
              const rePlain = new RegExp(`\\(${num}\\)\\s*_+`, "i");
              if (reBold.test(renderedPassage)) renderedPassage = renderedPassage.replace(reBold, blankHtml);
              else renderedPassage = renderedPassage.replace(rePlain, blankHtml);
            });
            const okCount = p.questions.filter(q => state.checkedRW[q.id] === "correct").length;
            const anyCheckedInline = !isExam && p.questions.some(q => !!state.checkedRW[q.id]);
            const fbHtml = anyCheckedInline
              ? (okCount === p.questions.length
                ? `<div class="fb-ok rw-inline-fb">🎉 Tuyệt vời! Con đã điền đúng chính tả cả <b>${okCount}/${p.questions.length}</b> chỗ trống!</div>`
                : `<div class="fb-err rw-inline-fb">Con điền đúng <b>${okCount}/${p.questions.length}</b> chỗ trống. Các ô viền đỏ con kiểm tra lại chính tả trong Kho từ phía trên nhé!</div>`)
              : `<div class="rw-inline-fb"></div>`;
            passageHtml = `
              <div class="passage-box passage-inline-box">${renderedPassage}</div>
              ${isExam ? "" : `
              <div class="inline-check-row">
                <button type="button" class="btn btn-primary rw-inline-check-btn" data-part="${p.part}">✅ Kiểm tra bài đọc</button>
                <span class="muted" style="font-size:0.84rem;">Gõ xong có thể bấm Enter, rời ô hoặc bấm nút Kiểm tra.</span>
              </div>
              ${fbHtml}`}
            `;
          } else {
            passageHtml = `<div class="passage-box">${useLightHints ? applyLightHintsHtml(p.passage) : p.passage}</div>`;
          }
        }

        const displayQuestions = isRetryRW ? (p.questions || []).filter(q => retrySetRW.has(q.id)) : (p.questions || []);

        let rwQuestionsBlockHtml = "";
        if (!hasInlineBlanks) {
          if (useGroupedStoryP5) {
            const groups = normStoryImages.map(si => ({ si, items: [] }));
            displayQuestions.forEach((q, qIdx) => {
              const m = String(q.prompt || "").match(/\(Picture\s*(\d+)\)/i);
              let gIdx = m ? (parseInt(m[1], 10) - 1) : (qIdx === 0 ? 0 : qIdx <= 2 ? 1 : 2);
              if (gIdx < 0 || gIdx >= groups.length) gIdx = Math.min(groups.length - 1, Math.max(0, gIdx));
              groups[gIdx].items.push({ q, numIdx: qIdx + 1 });
            });
            rwQuestionsBlockHtml = `
              <div class="story-grouped-list">
                ${groups.map(g => `
                  <div class="story-group-block">
                    <div class="story-group-img-card">
                      <div class="story-lbl">${escapeHtml(g.si.label)}</div>
                      <img src="${escapeAttr(g.si.src)}" alt="${escapeAttr(g.si.label)}" class="story-group-img" onclick="window.openImageZoom('${escapeAttr(g.si.src)}')">
                    </div>
                    ${g.items.length ? `
                      <div class="exam-questions story-group-qs">
                        ${g.items.map(({ q, numIdx }) => renderExamQuestion(q, "RW", numIdx, state.answersRW[q.id], isExam ? null : state.checkedRW[q.id], { lightHints: useLightHints, isExam })).join("")}
                      </div>` : ""}
                  </div>
                `).join("")}
              </div>`;
          } else {
            rwQuestionsBlockHtml = `
              <div class="exam-questions">
                ${displayQuestions.map((q, qIdx) => renderExamQuestion(q, "RW", qIdx + 1, state.answersRW[q.id], isExam ? null : state.checkedRW[q.id], { lightHints: useLightHints, isExam })).join("")}
              </div>`;
          }
        }

        const cleanTitleRW = isExam ? String(p.title || "").replace(/\s*\([^)]*\)\s*$/, "") : p.title;
        const partInstRW = isExam ? getExamShortInstruction("RW", p.part) : (p.instruction || "");
        return `
        <div class="card exam-part-card" data-rw-part="${p.part}">
          <div class="gated-head">
            <div>
              <h3>📖 ${escapeHtml(cleanTitleRW)}</h3>
              ${hasGatedPrep ? `<span class="badge badge-done">🔓 Bước 2 / 2: Vào đề thật (Không lộ đáp án)</span>` : ""}
            </div>
            ${hasGatedPrep ? `<button type="button" class="btn btn-outline btn-xs rw-back-s1" data-part="${p.part}">← Quay lại Bước 1</button>` : ""}
          </div>
          <p class="muted exam-short-inst">${escapeHtml(partInstRW)}</p>
          ${sceneImg && window.SceneRenderer ? window.SceneRenderer.renderSceneImageBox(sceneImg, "") : ""}
          ${storyHtml}
          ${wordBankHtml}
          ${passageHtml}
          ${rwQuestionsBlockHtml}
        </div>
      `;
      }).join("");

      const submitRWLabel = isRetryRW ? "🏅 Nộp bài & Xem kết quả" : "🏅 Nộp R&W & Sang Speaking →";
      const finalBtnRW = lockedParts
        ? `<button type="button" class="btn btn-success btn-lg" id="grade-single-part">✅ Nộp bài Part ${lockedParts.join(" & ")}</button>`
        : `<button type="button" class="btn btn-success btn-lg" id="submit-RW">${submitRWLabel}</button>`;

      renderShell(`
        ${retryBannerRW}
        ${hintsBar}
        ${partsHtml}
        <div id="single-part-result"></div>
        ${renderPartBottomNav("RW", partNumsRW, activeP, finalBtnRW)}
      `, partBar);

      bindPartPagination("RW", renderRW);

      const hintsToggle = container.querySelector("#rw-light-hints-toggle");
      if (hintsToggle) {
        hintsToggle.onchange = e => {
          state.rwLightHints = e.target.checked;
          persistDraft();
          renderRW();
        };
      }

      // Bind Bước 1 R&W (single-choice index)
      container.querySelectorAll(".rw-prep-speak").forEach(btn => {
        btn.onclick = () => window.SpeechService.speak(btn.dataset.en, 0.9);
      });
      container.querySelectorAll(".rw-prep-opt").forEach(btn => {
        btn.onclick = () => {
          const pid = btn.dataset.pid;
          state.rwStep1Answers[pid] = Number(btn.dataset.oidx);
          delete state.rwStep1Checked[pid];
          container.querySelectorAll(`.rw-prep-opt[data-pid="${pid}"]`).forEach(b => b.classList.remove("selected", "opt-correct", "opt-wrong"));
          btn.classList.add("selected");
          persistDraft();
        };
      });
      container.querySelectorAll(".rw-verify-s1").forEach(btn => {
        btn.onclick = () => {
          const pNum = Number(btn.dataset.part);
          const pObj = test.readingWriting.parts.find(x => x.part === pNum);
          if (!pObj || !pObj.step1Prep) return;
          let ok = 0;
          pObj.step1Prep.forEach(it => {
            const correctIdx = it.optionsVi.indexOf(it.answerVi);
            const chosen = state.rwStep1Answers[it.id];
            const isOk = chosen !== undefined && chosen !== "" && Number(chosen) === correctIdx;
            state.rwStep1Checked[it.id] = isOk ? "correct" : "wrong";
            if (isOk) ok++;
          });
          if (Math.round((ok / pObj.step1Prep.length) * 100) >= 80) state.rwUnlocked[pNum] = true;
          persistDraft();
          renderRW();
        };
      });
      container.querySelectorAll(".rw-goto-s2").forEach(btn => {
        btn.onclick = () => { state.rwStage[Number(btn.dataset.part)] = 2; persistDraft(); renderRW(); scrollToExamTop(); };
      });
      container.querySelectorAll(".rw-back-s1").forEach(btn => {
        btn.onclick = () => { state.rwStage[Number(btn.dataset.part)] = 1; persistDraft(); renderRW(); scrollToExamTop(); };
      });

      bindQuestionInputs(container, state.answersRW, state.checkedRW, visibleParts, "RW", isExam);

      const gradeSingleRW = container.querySelector("#grade-single-part");
      if (gradeSingleRW) {
        gradeSingleRW.onclick = () => {
          const partLabel = lockedParts ? `Part ${lockedParts.join(" & ")}` : `Part ${activeP}`;
          const res = gradeParts(allowedPartsRW, state.answersRW, `R&W ${partLabel}`);
          const pct = Math.round((res.correct / Math.max(1, res.total)) * 100);
          if (typeof opts.onPartCompleted === "function") opts.onPartCompleted({ ...res, pct });
          const box = container.querySelector("#single-part-result");
          if (box) {
            box.innerHTML = `
              <div class="card single-part-score-box ${res.correct === res.total ? "fb-ok" : ""}">
                <h4>🎯 Kết quả Reading & Writing ${partLabel}: Con đúng <b>${res.correct}/${res.total}</b> câu (${pct}% • ${res.shields}/5 🛡️)</h4>
                ${res.wrongs.length ? `<ul style="margin:6px 0 0 18px;">${res.wrongs.map(w => `<li>${escapeHtml(w)}</li>`).join("")}</ul>` : `<div>🌟 Tuyệt vời! Con làm đúng hết ${partLabel} rồi!</div>`}
                ${typeof opts.onExit === "function" ? `<div style="margin-top:12px;"><button type="button" class="btn btn-success" id="btn-part-done-back">✅ Hoàn thành đề này → Quay về danh sách 4 đề BTVN</button></div>` : ""}
              </div>`;
            const backBtn = box.querySelector("#btn-part-done-back");
            if (backBtn) backBtn.onclick = () => opts.onExit();
          }
        };
      }

      const submitRWBtn = container.querySelector("#submit-RW");
      if (submitRWBtn) {
        submitRWBtn.onclick = async () => {
          const res = gradeParts(test.readingWriting.parts, state.answersRW, "R&W");
          state.scoreRW = res;
          state.wrongItems = [...(state.scoreL?.wrongs || []), ...(state.scoreRW?.wrongs || [])];
          if (isRetryRW) {
            state.retryMode = false;
            await renderCertificate();
          } else {
            renderSpeaking();
          }
          scrollToExamTop();
        };
      }
    }

    // ---- 3. SPEAKING (CHẾ ĐỘ LUYỆN TẬP / THI THẬT + CHỌN PART LẺ) ----
    function renderSpeaking() {
      state.activeSkill = "S";
      syncUrlSkill("S");
      startCountdown(window.APP_CONFIG.EXAM_TIMERS.S);

      const isExam = state.examMode === "exam";
      const spAllParts = test.speaking && test.speaking.interactive
        ? [1, 2, 3, 4]
        : (test.speaking?.parts || []).map(p => Number(p.part));
      const partNumsS = lockedParts ? spAllParts.filter(n => lockedParts.includes(n)) : spAllParts;
      const safePartNumsS = partNumsS.length ? partNumsS : spAllParts;
      const activeP = resolveCurrentPart("S", safePartNumsS);
      const partBar = renderPartSelectorBar("S", safePartNumsS);

      // Nếu đề có kịch bản Speaking tương tác (Chạm Point & Kéo thả Object Cards)
      if (test.speaking && test.speaking.interactive && window.SpeakingEngine) {
        renderShell(`<div id="sp-interactive-host"></div>`, partBar);
        bindPartPagination("S", renderSpeaking);
        const host = container.querySelector("#sp-interactive-host");
        window.SpeakingEngine.renderInteractive(host, test.speaking.interactive, state, {
          onPersist: () => persistDraft(),
          onSwitchPart: targetPart => {
            window.SpeechService.stopAllAudio();
            state.partFilter.S = Number(targetPart);
            persistDraft();
            renderSpeaking();
            scrollToExamTop();
          },
          onComplete: async ({ done, total }) => {
            clearTimer();
            window.SpeechService.stopAllAudio();
            const shieldsS = scoreToShields(done, total);
            state.scoreS = { correct: done, total, shields: shieldsS };
            if (lockedParts && typeof opts.onPartCompleted === "function") {
              const pct = Math.round((done / Math.max(1, total)) * 100);
              opts.onPartCompleted({ correct: done, total, shields: shieldsS, pct });
              if (typeof opts.onExit === "function") { opts.onExit(); return; }
            }
            await renderCertificate();
            scrollToExamTop();
          }
        }, { examMode: state.examMode, partFilter: activeP, partNumbers: safePartNumsS });
        return;
      }

      let totalPrompts = 0;
      const allowedSpParts = filterPartsByAllowed(test.speaking?.parts || []);
      const visibleSpParts = allowedSpParts.filter(p => Number(p.part) === activeP);
      const partsHtml = visibleSpParts.map(p => {
        const spImg = (p.part === 1 || p.part === 2)
          ? (test.id === "MOCK_01" ? "images/scenes/mock01_S_scene.png" : "images/scenes/park_S_scene.png")
          : "";
        return `
        <div class="card exam-part-card">
          <h3>🎤 ${escapeHtml(p.title)}</h3>
          ${spImg && window.SceneRenderer ? window.SceneRenderer.renderSceneImageBox(spImg, "") : ""}
          <div class="speaking-prompts">
            ${p.prompts.map(pr => {
              totalPrompts++;
              const isDone = !!state.speakingDone[pr.id];
              const recUrl = state.speakingRecordings[pr.id] || "";
              return `
                <div class="speaking-item" data-pid="${pr.id}">
                  <div class="sp-question">${formatBold(pr.questionHtml)}</div>
                  <div class="btn-row sp-controls">
                    <button type="button" class="btn btn-primary btn-sm sp-listen" data-text="${escapeAttr(pr.speechText)}">🔊 Giám khảo hỏi (en-GB)</button>
                    <button type="button" class="btn btn-outline btn-sm sp-toggle-hint">💡 Gợi ý tiếng Việt</button>
                    <button type="button" class="btn btn-outline btn-sm sp-toggle-sample">📝 Câu trả lời mẫu</button>
                    <button type="button" class="btn btn-danger btn-sm sp-rec-btn" data-pid="${pr.id}">🎙️ Thu âm</button>
                    <label class="sp-done-check">
                      <input type="checkbox" class="sp-check" data-pid="${pr.id}" ${isDone ? "checked" : ""}> Đã trả lời
                    </label>
                  </div>
                  <div class="sp-hint hidden">💡 <b>Gợi ý:</b> ${pr.hintVi}</div>
                  <div class="sp-sample hidden">✅ <b>Câu mẫu:</b> <i>${pr.sampleAnswer}</i></div>
                  <div class="sp-audio-playback" id="playback-${pr.id}">
                    ${recUrl ? `<audio controls src="${recUrl}"></audio>` : ""}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
      }).join("");

      const finalBtnS = `<button type="button" class="btn btn-success btn-lg" id="finish-exam">${lockedParts ? `✅ Nộp bài Part ${lockedParts.join(" & ")}` : "🏅 Nộp bài"}</button>`;
      renderShell(`
        <div class="card info-banner">
          👩‍🏫 <b>Hướng dẫn Speaking:</b> Bấm <b>Giám khảo hỏi</b> để nghe câu hỏi giọng Anh-Anh, bấm <b>Thu âm</b> để bé trả lời và nghe lại giọng mình.
        </div>
        ${partsHtml}
        ${renderPartBottomNav("S", safePartNumsS, activeP, finalBtnS)}
      `, partBar);
      bindPartPagination("S", renderSpeaking);

      container.querySelectorAll(".sp-listen").forEach(btn => {
        btn.onclick = () => window.SpeechService.speak(btn.dataset.text, 0.92);
      });
      container.querySelectorAll(".sp-toggle-hint").forEach(btn => {
        btn.onclick = () => btn.closest(".speaking-item").querySelector(".sp-hint").classList.toggle("hidden");
      });
      container.querySelectorAll(".sp-toggle-sample").forEach(btn => {
        btn.onclick = () => btn.closest(".speaking-item").querySelector(".sp-sample").classList.toggle("hidden");
      });
      container.querySelectorAll(".sp-check").forEach(chk => {
        chk.onchange = () => { state.speakingDone[chk.dataset.pid] = chk.checked; };
      });

      let recordingPid = null;
      container.querySelectorAll(".sp-rec-btn").forEach(btn => {
        btn.onclick = async () => {
          const pid = btn.dataset.pid;
          if (recordingPid === pid) {
            window.SpeechService.stopRecording();
            btn.textContent = "🎙️ Thu âm lại";
            btn.classList.remove("recording-pulse");
            recordingPid = null;
            return;
          }
          if (recordingPid) window.SpeechService.stopRecording();
          const started = await window.SpeechService.startRecording(
            url => {
              state.speakingRecordings[pid] = url;
              state.speakingDone[pid] = true;
              const chk = container.querySelector(`.sp-check[data-pid="${pid}"]`);
              if (chk) chk.checked = true;
              const pb = container.querySelector(`#playback-${pid}`);
              if (pb) pb.innerHTML = `<div class="rec-ready">🎧 Bản thu của bé:</div><audio controls src="${url}"></audio>`;
            },
            errMsg => alert(errMsg)
          );
          if (started) {
            recordingPid = pid;
            btn.textContent = "⏹ Dừng thu âm";
            btn.classList.add("recording-pulse");
          }
        };
      });

      container.querySelector("#finish-exam").onclick = async () => {
        clearTimer();
        window.SpeechService.stopAllAudio();
        const doneCount = Object.values(state.speakingDone).filter(Boolean).length;
        const shieldsS = scoreToShields(doneCount, totalPrompts);
        state.scoreS = { correct: doneCount, total: totalPrompts, shields: shieldsS };
        if (lockedParts && typeof opts.onPartCompleted === "function") {
          const pct = Math.round((doneCount / Math.max(1, totalPrompts)) * 100);
          opts.onPartCompleted({ correct: doneCount, total: totalPrompts, shields: shieldsS, pct });
          if (typeof opts.onExit === "function") { opts.onExit(); return; }
        }
        await renderCertificate();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }

    // ---- 4. CERTIFICATE (CHỈ CẤP CHỨNG CHỈ & LƯU THI ĐUA KHI Ở CHẾ ĐỘ THI THẬT) ----
    async function renderCertificate() {
      state.activeSkill = "CERT";
      try { localStorage.removeItem(draftKey); } catch {}
      if (!opts.hideNavSync && window.AppNav) window.AppNav.setNavState({ tab: "mock", testId: "", mode: "practice", skill: "" });
      clearTimer();

      const isExam = state.examMode === "exam";
      const sL = state.scoreL ? state.scoreL.shields : 0;
      const sRW = state.scoreRW ? state.scoreRW.shields : 0;
      const sS = state.scoreS ? state.scoreS.shields : 0;
      const totalShields = sL + sRW + sS;
      const totalCorrect = (state.scoreL?.correct || 0) + (state.scoreRW?.correct || 0) + (state.scoreS?.correct || 0);
      const totalQ = (state.scoreL?.total || 0) + (state.scoreRW?.total || 0) + (state.scoreS?.total || 0);
      const avgPct = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;

      // CHẾ ĐỘ LUYỆN TẬP: Hiện bảng tổng kết tự luyện, KHÔNG ghi đè điểm Thi thật / Bảng thi đua!
      if (!isExam) {
        renderShell(`
          <div class="card center-box" style="border-top:5px solid var(--primary);">
            <div class="big-emoji">🎯</div>
            <h2>Hoàn thành buổi Luyện tập!</h2>
            <p class="muted">${escapeHtml(test.name)} • <b>Chế độ Luyện tập</b> (không ghi đè điểm Thi thật & Bảng thi đua tháng).</p>
            <div class="cert-shields-grid" style="margin:14px 0;">
              <div class="cert-skill-box">
                <div class="cs-label">🎧 Listening</div>
                <div class="cs-num">${state.scoreL ? `<b>${state.scoreL.correct}/${state.scoreL.total}</b> câu (${state.scoreL.shields}/5🛡️)` : "Chưa làm"}</div>
              </div>
              <div class="cert-skill-box">
                <div class="cs-label">📖 Reading & Writing</div>
                <div class="cs-num">${state.scoreRW ? `<b>${state.scoreRW.correct}/${state.scoreRW.total}</b> câu (${state.scoreRW.shields}/5🛡️)` : "Chưa làm"}</div>
              </div>
              <div class="cert-skill-box">
                <div class="cs-label">🎤 Speaking</div>
                <div class="cs-num">${state.scoreS ? `<b>${state.scoreS.correct}/${state.scoreS.total}</b> câu (${state.scoreS.shields}/5🛡️)` : "Chưa làm"}</div>
              </div>
            </div>
            <div class="btn-row" style="justify-content:center;margin-top:12px;">
              <button type="button" class="btn btn-primary btn-lg" id="btn-switch-real-exam">🔥 Vào Chế độ Thi thật để lấy Chứng chỉ</button>
              <button type="button" class="btn btn-outline" id="btn-back-lobby">← Quay về Danh sách đề</button>
            </div>
          </div>
        `);
        container.querySelector("#btn-switch-real-exam").onclick = () => startExamSession(container, test, "L", "exam", opts);
        container.querySelector("#btn-back-lobby").onclick = () => {
          if (typeof opts.onExit === "function") opts.onExit();
          else renderLobby(container);
        };
        return;
      }

      const finL = state.scoreL ? state.scoreL.shields : 1;
      const finRW = state.scoreRW ? state.scoreRW.shields : 1;
      const finS = state.scoreS ? state.scoreS.shields : 1;
      const finTotal = finL + finRW + finS;

      state.retryMode = false;
      state.retryWrongIdsL = [];
      state.retryWrongIdsRW = [];
      state.wrongItems = [...(state.scoreL?.wrongs || []), ...(state.scoreRW?.wrongs || [])];

      const reviewData = buildExamReviewData(test, state.answersL, state.answersRW);
      const wrongCount = reviewData.wrongIdsL.length + reviewData.wrongIdsRW.length;
      const correctCount = reviewData.items.length - wrongCount;

      let comment = "Cố gắng thêm một chút ở các phần còn nhầm nhé, con đang tiến bộ rất tốt!";
      if (finTotal >= 14) comment = "Xuất sắc đỉnh cao! Con đã sẵn sàng chinh phục chứng chỉ Cambridge Starters điểm tuyệt đối!";
      else if (finTotal >= 11) comment = "Rất giỏi! Con nắm chắc kiến thức 4 kỹ năng, chỉ cần ôn nhẹ Hộp từ hay quên để đạt 15 khiên!";
      else if (finTotal >= 8) comment = "Làm tốt lắm! Con hãy luyện thêm bước Nghe tách từng câu và Daily Challenge mỗi ngày nhé!";

      const user = window.StorageService.getUser() || { Ma_Lop: "C27", Ten_HS: "Học sinh" };

      const saveRes = await window.StorageService.saveResult({
        Ma_Lop: user.Ma_Lop,
        Ma_HS: user.Ma_HS || "",
        Ten_HS: user.Ten_HS,
        Loai: "THI_AO",
        Mode: "exam",
        Ten_Bai_Hoac_De: test.name,
        Diem_L: `${finL}/5`,
        Diem_RW: `${finRW}/5`,
        Diem_S: `${finS}/5`,
        Tong_Khien_Sao: finTotal,
        Phan_Tram: avgPct,
        Cac_Cau_Sai: state.wrongItems.slice(0, 15).join("; ")
      });

      const wrongItemsList = reviewData.items.filter(it => !it.isCorrect);
      const correctItemsList = reviewData.items.filter(it => it.isCorrect);

      renderShell(`
        <div class="cert-card" id="cert-capture-area">
          <div class="cert-ribbon">CAMBRIDGE PRE A1 STARTERS • CHẾ ĐỘ THI THẬT</div>
          <h2 class="cert-title">🏅 CHỨNG NHẬN HOÀN THÀNH BÀI THI</h2>
          <div class="cert-student">${escapeHtml(user.Ten_HS)} <span class="cert-class">(${escapeHtml(user.Ma_Lop)})</span></div>
          <div class="cert-test-name">${escapeHtml(test.name)}</div>

          <div class="cert-shields-grid">
            <div class="cert-skill-box">
              <div class="cs-label">🎧 Listening</div>
              <div class="cs-shields">${"🛡️".repeat(finL)}${"▫️".repeat(5 - finL)}</div>
              <div class="cs-num"><b>${finL}/5</b> khiên (${state.scoreL ? `${state.scoreL.correct}/${state.scoreL.total}` : "0/0"})</div>
            </div>
            <div class="cert-skill-box">
              <div class="cs-label">📖 Reading & Writing</div>
              <div class="cs-shields">${"🛡️".repeat(finRW)}${"▫️".repeat(5 - finRW)}</div>
              <div class="cs-num"><b>${finRW}/5</b> khiên (${state.scoreRW ? `${state.scoreRW.correct}/${state.scoreRW.total}` : "0/0"})</div>
            </div>
            <div class="cert-skill-box">
              <div class="cs-label">🎤 Speaking</div>
              <div class="cs-shields">${"🛡️".repeat(finS)}${"▫️".repeat(5 - finS)}</div>
              <div class="cs-num"><b>${finS}/5</b> khiên (${state.scoreS ? `${state.scoreS.correct}/${state.scoreS.total}` : "0/0"})</div>
            </div>
          </div>

          <div class="cert-total">
            TỔNG ĐIỂM: <span>${totalCorrect}/${totalQ} CÂU (${avgPct}%)</span> • <span>${finTotal} / 15 KHIÊN</span>
          </div>
          <p class="cert-comment">“${comment}”</p>
          <div class="cert-date">Ngày hoàn thành: ${new Date().toLocaleDateString("vi-VN")} • ${saveRes.synced ? "☁️ Đã đồng bộ Google Sheets" : "💾 Đã lưu trên thiết bị"}</div>
        </div>

        <div class="card center-box" style="margin-top:16px;">
          <div class="btn-row" style="justify-content:center;flex-wrap:wrap;">
            ${wrongCount > 0 ? `<button type="button" class="btn btn-warning btn-lg" id="btn-retry-wrong">🔄 Làm lại các câu sai (${wrongCount} câu)</button>` : ""}
            <button type="button" class="btn btn-primary" id="btn-download-cert">📸 Tạo thẻ kết quả đẹp (Tải ảnh PNG)</button>
            <button type="button" class="btn btn-outline" id="btn-back-lobby">← Chọn đề thi khác</button>
          </div>
          <div class="exam-review-summary">
            <span class="review-pill review-pill-ok">✅ Đúng: ${correctCount} câu</span>
            <span class="review-pill review-pill-err">❌ Sai: ${wrongCount} câu</span>
          </div>
          ${wrongItemsList.length ? `
            <div class="wrong-review-box">
              <h4>❌ Các câu làm sai (${wrongItemsList.length} câu):</h4>
              <div class="exam-review-list">
                ${wrongItemsList.map(it => `
                  <div class="review-q-item review-wrong">
                    <div class="review-q-head">
                      <span class="review-badge-wrong">❌ Sai</span>
                      <span class="review-q-meta">[${escapeHtml(it.skillLabel)} P${it.part}]</span>
                    </div>
                    <div class="review-q-prompt">${escapeHtml(it.prompt)}</div>
                    <div class="review-q-ans">Con trả lời: <b>${it.userAns ? escapeHtml(it.userAns) : "(Chưa trả lời)"}</b></div>
                  </div>
                `).join("")}
              </div>
            </div>` : `<div class="fb-ok" style="margin-top:14px;">🌟 Xuất sắc! Con đã làm đúng 100% các câu Listening & Reading & Writing!</div>`}
          ${correctItemsList.length ? `
            <div class="correct-review-box">
              <h4>✅ Các câu làm đúng (${correctItemsList.length} câu):</h4>
              <div class="exam-review-list">
                ${correctItemsList.map(it => `
                  <div class="review-q-item review-correct">
                    <div class="review-q-head">
                      <span class="review-badge-correct">✅ Đúng</span>
                      <span class="review-q-meta">[${escapeHtml(it.skillLabel)} P${it.part}]</span>
                    </div>
                    <div class="review-q-prompt">${escapeHtml(it.prompt)}</div>
                    <div class="review-q-ans">Con trả lời: <b>${escapeHtml(it.userAns)}</b></div>
                  </div>
                `).join("")}
              </div>
            </div>` : ""}
        </div>
      `);

      const retryBtn = container.querySelector("#btn-retry-wrong");
      if (retryBtn) {
        retryBtn.onclick = () => {
          reviewData.wrongIdsL.forEach(qid => {
            delete state.answersL[qid];
            delete state.checkedL[qid];
          });
          reviewData.wrongIdsRW.forEach(qid => {
            delete state.answersRW[qid];
            delete state.checkedRW[qid];
          });
          state.retryMode = true;
          state.retryWrongIdsL = reviewData.wrongIdsL;
          state.retryWrongIdsRW = reviewData.wrongIdsRW;
          state.revealedLPart1 = false;
          state.revealedLPart4 = false;
          persistDraft();
          if (state.retryWrongIdsL.length > 0) renderListening();
          else renderRW();
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      }

      if (typeof opts.onExamCompleted === "function") {
        opts.onExamCompleted({ correct: totalCorrect, total: totalQ, pct: avgPct, shields: finTotal });
      }
      container.querySelector("#btn-back-lobby").onclick = () => {
        if (typeof opts.onExit === "function") opts.onExit();
        else renderLobby(container);
      };
      container.querySelector("#btn-download-cert").onclick = () => {
        downloadCertificatePng({
          student: user.Ten_HS, className: user.Ma_Lop, testName: test.name,
          sL: finL, sRW: finRW, sS: finS, totalShields: finTotal, avgPct, comment
        });
      };
    }

    function updateInstantQuestionBadge(root, q, val, status, skill) {
      const box = root.querySelector(`.eq-item[data-qid="${q.id}"]`);
      if (!box) return;
      box.classList.remove("eq-correct", "eq-wrong");
      const fb = box.querySelector(".eq-instant-fb");
      const valSpan = box.querySelector(".eq-svg-val");
      if (valSpan) valSpan.textContent = val ? `Đã chọn: ${val}` : "Chưa chọn trên hình SVG";

      if (status === "correct") {
        box.classList.add("eq-correct");
        if (fb) fb.innerHTML = `<span class="inst-ok">${q.isWordBankInput ? "✅ Đúng chính tả rồi!" : "✅ Đúng rồi!"}</span>`;
      } else if (status === "wrong") {
        box.classList.add("eq-wrong");
        const errMsg = skill === "L"
          ? "Nghe lại nhé!"
          : (q.isWordBankInput ? "Chưa đúng, con kiểm tra lại chính tả từng chữ cái trong Kho từ nhé!" : "Xem lại nhé!");
        if (fb) fb.innerHTML = `<span class="inst-err">❌ ${errMsg}</span>`;
      } else {
        if (fb) fb.innerHTML = "";
      }
    }

    function syncWordBankUsed(root, qMap, isExam = false) {
      if (isExam) return;
      root.querySelectorAll(".exam-part-card").forEach(card => {
        const wbCards = card.querySelectorAll(".wb-card[data-word]");
        if (!wbCards.length) return;
        const matchedWords = new Set();
        card.querySelectorAll(".eq-input").forEach(inp => {
          const qid = inp.dataset.qid;
          const w = String(inp.value || "").trim().toLowerCase();
          if (!w) return;
          if (qMap && qMap[qid]) {
            if (checkSingleAnswer(qMap[qid], w) === "correct") matchedWords.add(w);
          } else {
            matchedWords.add(w);
          }
        });
        wbCards.forEach(c => {
          const isEx = c.classList.contains("wb-example");
          const w = c.dataset.word;
          const used = isEx || matchedWords.has(w);
          c.classList.toggle("wb-used", used);
        });
      });
    }

    function bindQuestionInputs(root, answerMap, checkedMap, parts, skill, isExam = false) {
      const qMap = {};
      parts.forEach(p => (p.questions || []).forEach(q => { qMap[q.id] = q; }));

      function applyInlineInputState(inp, st) {
        inp.classList.remove("inline-ok", "inline-err");
        if (st === "correct") inp.classList.add("inline-ok");
        else if (st === "wrong") inp.classList.add("inline-err");
      }

      root.querySelectorAll(".eq-choice-btn[data-qid]").forEach(btn => {
        btn.onclick = () => {
          const qid = btn.dataset.qid;
          if (!qid || !qMap[qid]) return;
          answerMap[qid] = btn.dataset.val;
          root.querySelectorAll(`.eq-choice-btn[data-qid="${qid}"]`).forEach(b => {
            b.classList.remove("selected", "opt-correct", "opt-wrong");
          });
          btn.classList.add("selected");
          if (!isExam) {
            const st = checkSingleAnswer(qMap[qid], answerMap[qid]);
            checkedMap[qid] = st;
            if (st === "correct") btn.classList.add("opt-correct");
            else if (st === "wrong") btn.classList.add("opt-wrong");
            updateInstantQuestionBadge(root, qMap[qid], answerMap[qid], st, skill);
          } else {
            delete checkedMap[qid];
          }
          persistDraft();
        };
      });

      root.querySelectorAll(".eq-input").forEach(inp => {
        const isInline = inp.classList.contains("inline-blank-input");
        inp.oninput = () => {
          const qid = inp.dataset.qid;
          answerMap[qid] = inp.value;
          if (isExam) {
            delete checkedMap[qid];
            persistDraft();
            return;
          }
          if (isInline) {
            const st = checkSingleAnswer(qMap[qid], inp.value);
            if (st === "correct") {
              checkedMap[qid] = "correct";
              applyInlineInputState(inp, "correct");
            } else {
              delete checkedMap[qid];
              applyInlineInputState(inp, null);
            }
          } else {
            delete checkedMap[qid];
            updateInstantQuestionBadge(root, qMap[qid], inp.value, null, skill);
          }
          syncWordBankUsed(root, qMap, isExam);
          persistDraft();
        };
        if (isInline && !isExam) {
          inp.onblur = () => {
            const qid = inp.dataset.qid;
            const trimmed = String(inp.value || "").trim();
            if (!trimmed) {
              delete checkedMap[qid];
              applyInlineInputState(inp, null);
            } else {
              const st = checkSingleAnswer(qMap[qid], trimmed);
              checkedMap[qid] = st;
              applyInlineInputState(inp, st);
            }
            syncWordBankUsed(root, qMap, isExam);
            persistDraft();
          };
        }
        inp.onkeydown = e => {
          if (e.key === "Enter") {
            e.preventDefault();
            if (isExam) {
              persistDraft();
              return;
            }
            const qid = inp.dataset.qid;
            const st = checkSingleAnswer(qMap[qid], answerMap[qid]);
            checkedMap[qid] = st || "wrong";
            if (isInline) applyInlineInputState(inp, st || "wrong");
            else updateInstantQuestionBadge(root, qMap[qid], answerMap[qid], st, skill);
            syncWordBankUsed(root, qMap, isExam);
            persistDraft();
          }
        };
      });

      root.querySelectorAll(".rw-inline-check-btn").forEach(btn => {
        btn.onclick = () => {
          if (isExam) return;
          const pNum = Number(btn.dataset.part);
          const pObj = parts.find(x => x.part === pNum);
          if (!pObj) return;
          const card = btn.closest(".exam-part-card");
          let ok = 0;
          (pObj.questions || []).forEach(q => {
            const st = checkSingleAnswer(q, answerMap[q.id]) || "wrong";
            checkedMap[q.id] = st;
            if (st === "correct") ok++;
            const inp = card ? card.querySelector(`.inline-blank-input[data-qid="${q.id}"]`) : null;
            if (inp) applyInlineInputState(inp, st);
          });
          syncWordBankUsed(root, qMap, isExam);
          const fb = card ? card.querySelector(".rw-inline-fb") : null;
          if (fb) {
            const total = (pObj.questions || []).length;
            fb.className = ok === total ? "fb-ok rw-inline-fb" : "fb-err rw-inline-fb";
            fb.innerHTML = ok === total
              ? `🎉 Tuyệt vời! Con đã điền đúng chính tả cả <b>${ok}/${total}</b> chỗ trống!`
              : `Con điền đúng <b>${ok}/${total}</b> chỗ trống. Các ô viền đỏ con kiểm tra lại chính tả trong Kho từ phía trên nhé!`;
          }
          persistDraft();
        };
      });

      root.querySelectorAll(".eq-select").forEach(sel => {
        sel.onchange = () => {
          const qid = sel.dataset.qid;
          answerMap[qid] = sel.value;
          if (isExam) {
            delete checkedMap[qid];
            persistDraft();
            return;
          }
          const st = checkSingleAnswer(qMap[qid], answerMap[qid]);
          checkedMap[qid] = st;
          updateInstantQuestionBadge(root, qMap[qid], answerMap[qid], st, skill);
          persistDraft();
        };
      });

      root.querySelectorAll(".q-check-btn").forEach(btn => {
        btn.onclick = () => {
          if (isExam) return;
          const qid = btn.dataset.qid;
          const st = checkSingleAnswer(qMap[qid], answerMap[qid]);
          checkedMap[qid] = st;
          updateInstantQuestionBadge(root, qMap[qid], answerMap[qid], st, skill);
          syncWordBankUsed(root, qMap, isExam);
          persistDraft();
        };
      });

      syncWordBankUsed(root, qMap, isExam);
    }

    if (state.activeSkill === "RW") renderRW();
    else if (state.activeSkill === "S") renderSpeaking();
    else renderListening();
    scrollToExamTop();
  }

  function renderExamQuestion(q, skill, numIdx, currentVal, checkStatus, opts = {}) {
    const val = currentVal || "";
    const isExam = !!opts.isExam;
    const effectiveStatus = isExam ? null : checkStatus;
    const displayPrompt = q.type === "svg_match"
      ? `Câu ${numIdx}: Nghe và nối tên với đúng người trên tranh`
      : q.type === "svg_colour"
      ? `Câu ${numIdx}: Nghe và tô đúng màu cho đồ vật trên tranh`
      : q.prompt;
    const promptHtml = (skill === "RW" && opts.lightHints) ? applyLightHintsHtml(displayPrompt) : formatBold(displayPrompt);
    const statusClass = effectiveStatus === "correct" ? "eq-correct" : effectiveStatus === "wrong" ? "eq-wrong" : "";

    // Thanh điều khiển cắt lẻ từng câu cho Listening: CHỈ HIỆN ở chế độ Luyện tập (ẩn hoàn toàn ở mode=exam!)
    const clipBar = (skill === "L" && !isExam) ? `
      <div class="q-clip-bar">
        <button type="button" class="btn btn-primary btn-xs q-clip-play" data-qid="${q.id}">▶ Nghe câu ${numIdx}</button>
        <button type="button" class="btn btn-outline btn-xs q-clip-speed">${opts.clipRate === 0.75 ? "0.75x" : "1x"}</button>
        <button type="button" class="btn btn-outline btn-xs q-script-toggle">👁 Hiện chữ</button>
        <span class="eq-instant-fb">
          ${effectiveStatus === "correct" ? `<span class="inst-ok">✅ Đúng rồi!</span>` : effectiveStatus === "wrong" ? `<span class="inst-err">❌ Nghe lại nhé!</span>` : ""}
        </span>
      </div>
      <div class="q-script-box hidden">
        📝 <b>Script câu ${numIdx}:</b> ${formatBold(q.script || q.prompt)}
        ${q.hintVi ? `<div class="muted" style="margin-top:4px;">💡 ${escapeHtml(q.hintVi)}</div>` : ""}
      </div>
    ` : (isExam ? "" : `
      <div class="q-clip-bar">
        <span class="eq-instant-fb">
          ${effectiveStatus === "correct" ? `<span class="inst-ok">${q.isWordBankInput ? "✅ Đúng chính tả rồi!" : "✅ Đúng rồi!"}</span>` : effectiveStatus === "wrong" ? `<span class="inst-err">❌ ${q.isWordBankInput ? "Chưa đúng, con kiểm tra lại chính tả từng chữ cái trong Kho từ nhé!" : "Xem lại nhé!"}</span>` : ""}
        </span>
      </div>
    `);

    // ĐÃ BỎ HOÀN TOÀN dòng gợi ý tiếng Việt lộ đáp án ở Reading & Writing!
    const qImgHtml = q.image
      ? `<div class="q-item-img-wrap"><img src="${q.image}" alt="Hình minh họa" class="q-item-img" onclick="window.openImageZoom('${q.image}')"></div>`
      : "";

    let inputHtml = "";
    if (q.type === "svg_match" || q.type === "svg_colour") {
      inputHtml = `<div class="eq-svg-val muted">${val ? `Đã nối/chọn trên tranh: <b>${escapeHtml(val)}</b>` : (q.type === "svg_match" ? "👆 Bấm chọn Tên và Chấm tròn trên tranh ở trên để nối dây" : "🎨 Bấm chọn màu & tô trực tiếp trên tranh ở trên")}</div>`;
    } else if (q.type === "tickcross") {
      inputHtml = `
        <div class="eq-toggle-row">
          <button type="button" class="eq-choice-btn ${val === "tick" ? "selected" : ""}" data-qid="${q.id}" data-val="tick">✓ Đúng (Tick)</button>
          <button type="button" class="eq-choice-btn ${val === "cross" ? "selected" : ""}" data-qid="${q.id}" data-val="cross">✗ Sai (Cross)</button>
        </div>`;
    } else if (q.type === "yesno") {
      inputHtml = `
        <div class="eq-toggle-row">
          <button type="button" class="eq-choice-btn ${val === "yes" ? "selected" : ""}" data-qid="${q.id}" data-val="yes">YES</button>
          <button type="button" class="eq-choice-btn ${val === "no" ? "selected" : ""}" data-qid="${q.id}" data-val="no">NO</button>
        </div>`;
    } else if (q.type === "select") {
      inputHtml = `
        <select class="text-input eq-select" data-qid="${q.id}">
          <option value="">-- Chọn từ trong kho --</option>
          ${(q.options || []).map(o => `<option value="${escapeAttr(o)}" ${val === o ? "selected" : ""}>${escapeHtml(o)}</option>`).join("")}
        </select>`;
    } else if (q.type === "input") {
      inputHtml = `
        <div class="input-answer-row">
          <input type="text" class="text-input eq-input ${q.isWordBankInput ? "eq-wb-input" : ""}" data-qid="${q.id}" value="${escapeAttr(val)}" placeholder="${escapeAttr(q.placeholder || "Gõ đáp án...")}" autocomplete="off" autocapitalize="off" spellcheck="false">
          ${!isExam ? `<button type="button" class="btn btn-outline btn-xs q-check-btn" data-qid="${q.id}">✓ Kiểm tra</button>` : ""}
        </div>`;
    } else if (Array.isArray(q.optionImages) && q.optionImages.length > 0) {
      inputHtml = `
        <div class="p3-cards-grid">
          ${q.optionImages.map(opt => {
            const isSel = val === opt.letter;
            let cls = isSel ? "selected" : "";
            if (isSel && effectiveStatus === "correct") cls += " opt-correct";
            else if (isSel && effectiveStatus === "wrong") cls += " opt-wrong";
            return `
              <button type="button" class="eq-choice-btn p3-img-card ${cls}" data-qid="${q.id}" data-val="${opt.letter}" aria-label="Chọn đáp án ${opt.letter}">
                <span class="p3-letter-badge">${opt.letter}</span>
                <div class="p3-card-img-wrap">
                  <img src="${opt.src}" alt="Đáp án ${opt.letter}" class="p3-card-img" loading="lazy">
                </div>
              </button>
            `;
          }).join("")}
        </div>`;
    } else {
      inputHtml = `
        <div class="eq-options-col">
          ${(q.options || []).map((opt, idx) => {
            const letter = ["A", "B", "C", "D"][idx] || opt;
            const isSel = val === letter;
            let cls = isSel ? "selected" : "";
            if (isSel && effectiveStatus === "correct") cls += " opt-correct";
            else if (isSel && effectiveStatus === "wrong") cls += " opt-wrong";
            const displayOpt = opt;
            return `<button type="button" class="eq-choice-btn ${cls}" data-qid="${q.id}" data-val="${letter}">${escapeHtml(displayOpt)}</button>`;
          }).join("")}
        </div>`;
    }

    return `
      <div class="eq-item ${statusClass}" data-qid="${q.id}">
        <div class="eq-prompt">${promptHtml}</div>
        ${clipBar}
        ${qImgHtml}
        ${inputHtml}
      </div>`;
  }

  function buildExamReviewData(test, answersL, answersRW) {
    const norm = s => String(s || "").trim().toLowerCase();
    const items = [];
    const wrongIdsL = [];
    const wrongIdsRW = [];

    const processSkill = (parts, ansMap, skillKey, skillLabel, wrongIdsArr) => {
      (parts || []).forEach(p => {
        (p.questions || []).forEach(q => {
          const rawAns = String((ansMap || {})[q.id] || "").trim();
          const u = norm(rawAns);
          const accepted = [q.answer, ...(q.altAnswers || [])].map(norm);
          const isCorrect = !!(u && accepted.includes(u));
          if (!isCorrect) wrongIdsArr.push(q.id);
          items.push({
            skill: skillKey,
            skillLabel,
            part: p.part,
            qid: q.id,
            prompt: String(q.prompt || "").replace(/\*\*/g, ""),
            userAns: rawAns,
            isCorrect
          });
        });
      });
    };

    processSkill(test.listening?.parts, answersL, "L", "Listening", wrongIdsL);
    processSkill(test.readingWriting?.parts, answersRW, "RW", "R&W", wrongIdsRW);
    return { items, wrongIdsL, wrongIdsRW };
  }

  function gradeParts(parts, answerMap, label) {
    let correct = 0;
    let total = 0;
    const wrongs = [];
    const norm = s => String(s || "").trim().toLowerCase();

    parts.forEach(p => {
      (p.questions || []).forEach(q => {
        total++;
        const userAns = norm(answerMap[q.id]);
        const accepted = [q.answer, ...(q.altAnswers || [])].map(norm);
        if (userAns && accepted.includes(userAns)) {
          correct++;
        } else {
          wrongs.push(`[${label} P${p.part}] ${q.prompt.replace(/\*\*/g, "")} → Đáp án: ${q.answer}`);
          if (q.answer && String(q.answer).length >= 2 && !["a", "b", "c", "yes", "no", "tick", "cross"].includes(norm(q.answer))) {
            window.StorageService.addMistake({
              id: `EX_${norm(q.answer)}`,
              word: q.answer,
              vi: q.hintVi || q.prompt.replace(/\*\*/g, ""),
              pos: "exam",
              topicId: "mock"
            });
          }
        }
      });
    });

    return { correct, total, shields: scoreToShields(correct, total), wrongs };
  }

  function downloadCertificatePng(data) {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 720;
    const ctx = canvas.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, 1080, 720);
    grad.addColorStop(0, "#1e3a8a");
    grad.addColorStop(0.5, "#3b82f6");
    grad.addColorStop(1, "#0ea5e9");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 720);

    ctx.fillStyle = "#ffffff";
    roundRect(ctx, 48, 48, 984, 624, 28);
    ctx.fill();

    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 6;
    roundRect(ctx, 64, 64, 952, 592, 20);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#2563eb";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("CAMBRIDGE PRE A1 STARTERS • PHÒNG THI ẢO", 540, 122);

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 40px sans-serif";
    ctx.fillText("CHỨNG NHẬN THÀNH TÍCH", 540, 178);

    ctx.fillStyle = "#d97706";
    ctx.font = "bold 44px sans-serif";
    ctx.fillText(`${data.student} (${data.className})`, 540, 242);

    ctx.fillStyle = "#475569";
    ctx.font = "22px sans-serif";
    ctx.fillText(data.testName, 540, 284);

    [
      { label: "Listening", val: data.sL, x: 220 },
      { label: "Reading & Writing", val: data.sRW, x: 540 },
      { label: "Speaking", val: data.sS, x: 860 }
    ].forEach(sk => {
      ctx.fillStyle = "#f8fafc";
      roundRect(ctx, sk.x - 130, 320, 260, 140, 16);
      ctx.fill();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#334155";
      ctx.font = "bold 22px sans-serif";
      ctx.fillText(sk.label, sk.x, 360);
      ctx.fillStyle = "#f59e0b";
      ctx.font = "bold 36px sans-serif";
      ctx.fillText(`${sk.val} / 5 Khiên`, sk.x, 418);
    });

    ctx.fillStyle = "#fef3c7";
    roundRect(ctx, 180, 490, 720, 74, 16);
    ctx.fill();
    ctx.fillStyle = "#b45309";
    ctx.font = "bold 34px sans-serif";
    ctx.fillText(`TỔNG: ${data.totalShields} / 15 KHIÊN  (${data.avgPct}%)`, 540, 538);

    ctx.fillStyle = "#334155";
    ctx.font = "italic 20px sans-serif";
    ctx.fillText(data.comment.slice(0, 78), 540, 602);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "18px sans-serif";
    ctx.fillText(`Ngày cấp: ${new Date().toLocaleDateString("vi-VN")}`, 540, 638);

    const link = document.createElement("a");
    link.download = `Starters_Cert_${data.student.replace(/\s+/g, "_")}_${data.totalShields}khien.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function renderWordBank(wordBank, questions, answersMap, checkedMap, isExam = false) {
    if (!Array.isArray(wordBank) || !wordBank.length) return "";
    const isRichGrid = typeof wordBank[0] === "object" && wordBank[0] !== null;
    if (!isRichGrid) {
      return `<div class="word-bank"><b>Kho từ:</b> ${wordBank.map(w => `<span class="wb-chip">${escapeHtml(w)}</span>`).join("")}</div>`;
    }
    const matchedWords = new Set();
    if (!isExam) {
      (questions || []).forEach(q => {
        const v = String((answersMap || {})[q.id] || "").trim().toLowerCase();
        const accepted = [q.answer, ...(q.altAnswers || [])].map(s => String(s || "").trim().toLowerCase());
        if (v && accepted.includes(v)) matchedWords.add(v);
      });
    }
    return `
      <div class="wb-grid-wrap">
        <div class="wb-grid-title">📦 Kho từ minh họa (Con nhìn tranh & từ mẫu rồi gõ đúng chính tả trực tiếp vào chỗ trống trong đoạn văn bên dưới):</div>
        <div class="wb-grid">
          ${wordBank.map(item => {
            const wLower = String(item.word || "").trim().toLowerCase();
            const isEx = !!item.isExample;
            const isUsed = isEx || (!isExam && matchedWords.has(wLower));
            return `
              <div class="wb-card ${isEx ? "wb-example" : ""} ${isUsed ? "wb-used" : ""}" data-word="${escapeAttr(wLower)}">
                ${isEx ? `<span class="wb-example-badge">(ví dụ)</span>` : `<span class="wb-used-tick">✓</span>`}
                <div class="wb-card-img-wrap">
                  <img src="${escapeAttr(item.image)}" alt="${escapeAttr(item.word)}" class="wb-card-img" loading="lazy">
                </div>
                <div class="wb-card-word">${escapeHtml(item.word)}</div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }
  function escapeAttr(s) { return escapeHtml(s); }

  return {
    getAvailableTests,
    renderLobby,
    startExamSession,
    setExamFocusMode,
    clearTimer
  };
})();
