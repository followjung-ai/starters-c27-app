/**
 * CAMBRIDGE AUTHENTIC STARTERS 1 – TEST 1, TEST 2 & TEST 3 (GOLD STANDARD 100% CHÍNH XÁC TỪ SÁCH & MP3 GỐC)
 */
window.AUTH1_TEST_1 = {
  id: "AUTH1_T1",
  series: "Authentic Starters 1 (2018)",
  seriesKey: "authentic_1",
  name: "Authentic Starters 1 – Test 1 (Full MP3 + 2D chuẩn gốc)",
  subtitle: "Park Friends • Cakes • A Chair • Supermarket Speaking (100% đúng sách & MP3 gốc)",
  badge: "⭐ Chuẩn MP3 gốc",

  listening: {
    parts: [
      {
        part: 1,
        title: "Part 1: Listen and draw lines (Friends in the Park)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn nhỏ!",
        audioUrl: "audio/auth1_t1_L_p1.mp3",
        sceneKey: "auth1_t1_L_p1",
        idPrefix: "A1T1_L1",
        fallbackSpeech: "1. Grace is sitting under the tree reading. 2. Dan is holding a baseball bat and waving. 3. Alex has got a new skateboard. 4. Eva is the one with the kite and purple boots. 5. Alice has long black hair playing a board game at the table.",
        step1Clips: [
          { id: "A1T1_L1_C1", start: 103.0, end: 122.0, scriptEn: "There's **Grace**. She's **sitting under the tree**. Oh yes, she's **reading**.", optionsVi: ["Grace là bạn gái ngồi dưới gốc cây đang đọc sách", "Grace là bạn gái đang thả diều", "Grace là cậu bé đang trượt ván"], answerVi: "Grace là bạn gái ngồi dưới gốc cây đang đọc sách" },
          { id: "A1T1_L1_C2", start: 122.0, end: 144.0, scriptEn: "Oh look, **Dan's** there too. Is Dan **holding a baseball bat**? Yes, and he's **waving** at his friends.", optionsVi: ["Dan là cậu bé đang câu cá", "Dan là cậu bé cầm gậy bóng chày và vẫy tay", "Dan là cậu bé đang trượt ván"], answerVi: "Dan là cậu bé cầm gậy bóng chày và vẫy tay" },
          { id: "A1T1_L1_C3", start: 144.0, end: 165.0, scriptEn: "There's **Alex**. Can you see him? He's got a **new skateboard**. Yes, Alex loves **skateboarding**.", optionsVi: ["Alex là cậu bé cầm gậy bóng chày (baseball bat)", "Alex là cậu bé đang chơi ván trượt mới (skateboard)", "Alex là bạn gái ngồi ở bàn (sitting at the table)"], answerVi: "Alex là cậu bé đang chơi ván trượt mới (skateboard)" },
          { id: "A1T1_L1_C4", start: 167.0, end: 184.0, scriptEn: "Can you see **Eva**? Is she the one **with the kite**? Yes, she is. I like Eva's **purple boots**.", optionsVi: ["Eva là bạn gái đang đọc sách dưới cây", "Eva là bạn gái đi ủng tím đang thả diều", "Eva là bạn gái chơi cờ bàn"], answerVi: "Eva là bạn gái đi ủng tím đang thả diều" },
          { id: "A1T1_L1_C5", start: 184.0, end: 210.0, scriptEn: "Who's that girl with the **long black hair at the table**? That's my friend, **Alice**. Does Alice enjoy **playing board games**? Yes.", optionsVi: ["Alice là bạn gái tóc đen dài đang chơi cờ bàn (board game) ở bàn", "Alice là bạn gái thả diều (flying a kite)", "Alice là bạn gái ngồi dưới gốc cây (under the tree)"], answerVi: "Alice là bạn gái tóc đen dài đang chơi cờ bàn (board game) ở bàn" }
        ],
        questions: [
          { id: "A1T1_L1_1", type: "svg_match", audioSegment: { start: 103.0, end: 122.0 }, prompt: "Câu 1: Nối tên vào bạn **số 1** (girl reading under the tree)", script: "**Grace** is **sitting under the tree** and **reading**.", answer: "Grace" },
          { id: "A1T1_L1_2", type: "svg_match", audioSegment: { start: 122.0, end: 144.0 }, prompt: "Câu 2: Nối tên vào bạn **số 2** (boy holding a baseball bat, waving)", script: "**Dan** is **holding a baseball bat** and **waving**.", answer: "Dan" },
          { id: "A1T1_L1_3", type: "svg_match", audioSegment: { start: 144.0, end: 165.0 }, prompt: "Câu 3: Nối tên vào bạn **số 3** (boy with a new skateboard)", script: "**Alex** has got a **new skateboard**.", answer: "Alex" },
          { id: "A1T1_L1_4", type: "svg_match", audioSegment: { start: 167.0, end: 184.0 }, prompt: "Câu 4: Nối tên vào bạn **số 4** (girl with kite and purple boots)", script: "**Eva** is the one **with the kite** and **purple boots**.", answer: "Eva" },
          { id: "A1T1_L1_5", type: "svg_match", audioSegment: { start: 184.0, end: 210.0 }, prompt: "Câu 5: Nối tên vào bạn **số 5** (girl with long black hair at table)", script: "**Alice** is at the **table** playing **board games**.", answer: "Alice" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Listen and write a name or a number (Tom's Friend & School)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại MP3 gốc. Qua Bước 1 sẽ mở khóa ô điền Tên / Số!",
        audioUrl: "audio/auth1_t1_L_p2.mp3",
        fallbackSpeech: "1. Ben, B-E-N. 2. Twelve. 3. Five brothers. 4. Eighteen children. 5. Mrs Hall, H-A-L-L.",
        step1Clips: [
          { id: "A1T1_L2_C1", start: 58.0, end: 80.0, isNameSpelling: true, spellWord: "Ben", scriptEn: "And what's his name? **Ben**. Is that **B-E-N**? Yes, Ben.", optionsVi: ["Bạn của Tom tên là Ben (B-E-N)", "Bạn của Tom tên là Bill (B-I-L-L)", "Bạn của Tom tên là Sam (S-A-M)"], answerVi: "Bạn của Tom tên là Ben (B-E-N)" },
          { id: "A1T1_L2_C2", start: 88.5, end: 106.8, scriptEn: "And how old is he? Oh, he's **twelve**. **12**.", optionsVi: ["Cậu ấy 11 tuổi (eleven)", "Cậu ấy 12 tuổi (twelve)", "Cậu ấy 18 tuổi (eighteen)"], answerVi: "Cậu ấy 12 tuổi (twelve)" },
          { id: "A1T1_L2_C3", start: 118.0, end: 139.0, scriptEn: "He's got **five** brothers. **Five** brothers? And no sisters.", optionsVi: ["Cậu ấy có 5 anh/em trai (five)", "Cậu ấy có 2 anh/em trai (two)", "Cậu ấy có 5 chị gái (five)"], answerVi: "Cậu ấy có 5 anh/em trai (five)" },
          { id: "A1T1_L2_C4", start: 148.0, end: 171.0, scriptEn: "And how many children are there in your class? **Eighteen**. **18**?", optionsVi: ["Có 12 bạn trong lớp (twelve)", "Có 18 bạn trong lớp (eighteen)", "Có 8 bạn trong lớp (eight)"], answerVi: "Có 18 bạn trong lớp (eighteen)" },
          { id: "A1T1_L2_C5", start: 180.0, end: 199.5, isNameSpelling: true, spellWord: "Hall", scriptEn: "What's her name? **Mrs Hall**. That's **H-A-L-L**.", optionsVi: ["Cô giáo tên là Mrs Rice (R-I-C-E)", "Cô giáo tên là Mrs Hall (H-A-L-L)", "Cô giáo tên là Mrs White (W-H-I-T-E)"], answerVi: "Cô giáo tên là Mrs Hall (H-A-L-L)" }
        ],
        questions: [
          { id: "A1T1_L2_1", type: "input", isNameSpelling: true, spellWord: "Ben", audioSegment: { start: 58.0, end: 80.0 }, prompt: "1. What is Tom's **friend's** name?", script: "His name is **Ben** (**B-E-N**).", answer: "Ben", altAnswers: ["ben"] },
          { id: "A1T1_L2_2", type: "input", audioSegment: { start: 88.5, end: 106.8 }, prompt: "2. **How old** is Tom's friend?", script: "He's **twelve**.", answer: "12", altAnswers: ["twelve"] },
          { id: "A1T1_L2_3", type: "input", audioSegment: { start: 118.0, end: 139.0 }, prompt: "3. **How many brothers** has Tom's friend got?", script: "He's got **five** brothers.", answer: "5", altAnswers: ["five"] },
          { id: "A1T1_L2_4", type: "input", audioSegment: { start: 148.0, end: 171.0 }, prompt: "4. **How many children** are in Tom's class?", script: "There are **eighteen** children.", answer: "18", altAnswers: ["eighteen"] },
          { id: "A1T1_L2_5", type: "input", isNameSpelling: true, spellWord: "Hall", audioSegment: { start: 180.0, end: 199.5 }, prompt: "5. What is the name of Tom's **teacher**? → Mrs _____", script: "Her name is **Mrs Hall** (**H-A-L-L**).", answer: "Hall", altAnswers: ["hall"] }
        ]
      },
      {
        part: 3,
        title: "Part 3: Listen and tick (✓) A, B or C",
        instruction: "Bước 1: Nghe hiểu 5 đoạn hội thoại MP3 gốc. Qua Bước 1 sẽ mở khóa 3 thẻ hình A, B, C để bấm chọn trực tiếp!",
        audioUrl: "audio/auth1_t1_L_p3.mp3",
        fallbackSpeech: "1. Anna is taking books and pens, no jacket. 2. Bill's dad is painting the window. 3. Sam wants to play a new robot game on the computer. 4. Jill's bedroom has two beds, a desk under the window, no TV. 5. Nick's brother is watching football with glasses.",
        step1Clips: [
          { id: "A1T1_L3_C1", start: 48.5, end: 78.0, scriptEn: "Have you got your **books** and some **pens**? Yes, Mum. Have you got your jacket? No, I'm **not taking it**.", optionsVi: ["Anna mang sách và bút (không mang áo khoác)", "Anna chỉ mang áo khoác và bút", "Anna mang cả sách, bút và áo khoác"], answerVi: "Anna mang sách và bút (không mang áo khoác)" },
          { id: "A1T1_L3_C2", start: 84.0, end: 109.0, scriptEn: "Is he playing basketball? No. Is he cleaning the car? No. He's **painting the window**.", optionsVi: ["Bố Bill đang rửa xe ô tô (cleaning the car)", "Bố Bill đang chơi bóng rổ (playing basketball)", "Bố Bill đang sơn cửa sổ (painting the window)"], answerVi: "Bố Bill đang sơn cửa sổ (painting the window)" },
          { id: "A1T1_L3_C3", start: 115.0, end: 148.0, scriptEn: "Can we play on the **computer**? I've got a new **robot game**. Let's play that!", optionsVi: ["Sam muốn chơi quần vợt ngoài trời", "Sam muốn chơi game rô-bốt mới trên máy tính", "Sam muốn chơi game động vật"], answerVi: "Sam muốn chơi game rô-bốt mới trên máy tính" },
          { id: "A1T1_L3_C4", start: 155.0, end: 180.0, scriptEn: "It's got **two beds** and a **desk under the window**. Is there a TV? **No**, I can't have one.", optionsVi: ["Phòng Jill có 2 giường, bàn dưới cửa sổ và không có TV", "Phòng Jill có 1 giường và có TV", "Phòng Jill có 2 giường và có TV"], answerVi: "Phòng Jill có 2 giường, bàn dưới cửa sổ và không có TV" },
          { id: "A1T1_L3_C5", start: 186.0, end: 220.0, scriptEn: "My brother's **watching the football**. The boy with the camera? No, the one **with the glasses**.", optionsVi: ["Anh trai Nick đang ăn burger", "Anh trai Nick đeo kính và đang xem bóng đá", "Anh trai Nick cầm máy ảnh"], answerVi: "Anh trai Nick đeo kính và đang xem bóng đá" }
        ],
        questions: [
          { id: "A1T1_L3_1", audioSegment: { start: 48.5, end: 78.0 }, prompt: "1. What is **Anna** taking to school?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t1_L_p3_q1_A.png" }, { letter: "B", src: "images/scenes/auth1_t1_L_p3_q1_B.png" }, { letter: "C", src: "images/scenes/auth1_t1_L_p3_q1_C.png" }], options: ["A", "B", "C"], answer: "B", script: "**Books and pens** (no jacket)." },
          { id: "A1T1_L3_2", audioSegment: { start: 84.0, end: 109.0 }, prompt: "2. Which is **Bill's dad**?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t1_L_p3_q2_A.png" }, { letter: "B", src: "images/scenes/auth1_t1_L_p3_q2_B.png" }, { letter: "C", src: "images/scenes/auth1_t1_L_p3_q2_C.png" }], options: ["A", "B", "C"], answer: "C", script: "He's **painting the window**." },
          { id: "A1T1_L3_3", audioSegment: { start: 115.0, end: 148.0 }, prompt: "3. What would **Sam** like to do?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t1_L_p3_q3_A.png" }, { letter: "B", src: "images/scenes/auth1_t1_L_p3_q3_B.png" }, { letter: "C", src: "images/scenes/auth1_t1_L_p3_q3_C.png" }], options: ["A", "B", "C"], answer: "A", script: "Play a new **robot game** on the computer." },
          { id: "A1T1_L3_4", audioSegment: { start: 155.0, end: 180.0 }, prompt: "4. Which is **Jill's bedroom**?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t1_L_p3_q4_A.png" }, { letter: "B", src: "images/scenes/auth1_t1_L_p3_q4_B.png" }, { letter: "C", src: "images/scenes/auth1_t1_L_p3_q4_C.png" }], options: ["A", "B", "C"], answer: "B", script: "**Two beds**, a **desk under the window**, **no TV**." },
          { id: "A1T1_L3_5", audioSegment: { start: 186.0, end: 220.0 }, prompt: "5. Which is **Nick's brother**?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t1_L_p3_q5_A.png" }, { letter: "B", src: "images/scenes/auth1_t1_L_p3_q5_B.png" }, { letter: "C", src: "images/scenes/auth1_t1_L_p3_q5_C.png" }], options: ["A", "B", "C"], answer: "B", script: "Watching football **with the glasses**." }
        ]
      },
      {
        part: 4,
        title: "Part 4: Listen and colour the cakes (Tô màu 5 chiếc bánh)",
        instruction: "Bước 1: Nghe hiểu vị trí & màu sắc 5 chiếc bánh từ MP3 gốc. Qua Bước 1 sẽ mở khóa tranh tô màu!",
        audioUrl: "audio/auth1_t1_L_p4.mp3",
        sceneKey: "auth1_t1_L_p4",
        idPrefix: "A1T1_L4",
        fallbackSpeech: "1. Colour the cake in the boy's hand pink. 2. Colour the cake in front of the small girl yellow. 3. Colour the cake on the mat orange. 4. Colour the cake in front of the cat green. 5. Colour the cake next to the mother blue.",
        step1Clips: [
          { id: "A1T1_L4_C1", start: 52.0, end: 74.0, scriptEn: "Can you see the boy? He's got a **cake in his hand**. Colour that cake **pink**.", optionsVi: ["Tô màu HỒNG (pink) cái bánh trên tay cậu bé", "Tô màu VÀNG (yellow) cái bánh trên tay cậu bé", "Tô màu XANH DƯƠNG (blue) cái bánh trên tay cậu bé"], answerVi: "Tô màu HỒNG (pink) cái bánh trên tay cậu bé" },
          { id: "A1T1_L4_C2", start: 81.5, end: 110.0, scriptEn: "There's a **small girl at the table**. She's got a big cake. Colour the girl's cake **yellow**.", optionsVi: ["Tô màu CAM (orange) cái bánh của bé gái", "Tô màu VÀNG (yellow) cái bánh của bé gái ở bàn", "Tô màu XANH LÁ (green) cái bánh của bé gái"], answerVi: "Tô màu VÀNG (yellow) cái bánh của bé gái ở bàn" },
          { id: "A1T1_L4_C3", start: 112.0, end: 140.0, scriptEn: "Can you see the **cake on the mat**? Yes. Can you colour it **orange**?", optionsVi: ["Tô màu CAM (orange) cái bánh ở trên tấm thảm", "Tô màu HỒNG (pink) cái bánh trên tấm thảm", "Tô màu NÂU (brown) cái bánh trên tấm thảm"], answerVi: "Tô màu CAM (orange) cái bánh ở trên tấm thảm" },
          { id: "A1T1_L4_C4", start: 141.0, end: 180.0, scriptEn: "There's a **cake in front of the cat**. Can I colour that cake **green**? OK.", optionsVi: ["Tô màu XANH DƯƠNG (blue) cái bánh trước con mèo", "Tô màu XANH LÁ (green) cái bánh phía trước con mèo", "Tô màu VÀNG (yellow) cái bánh trước con mèo"], answerVi: "Tô màu XANH LÁ (green) cái bánh phía trước con mèo" },
          { id: "A1T1_L4_C5", start: 180.0, end: 207.0, scriptEn: "Can you see the **cake next to the girl's mother**? Colour the cake **blue**, please.", optionsVi: ["Tô màu XANH DƯƠNG (blue) cái bánh cạnh người mẹ", "Tô màu CAM (orange) cái bánh cạnh người mẹ", "Tô màu HỒNG (pink) cái bánh cạnh người mẹ"], answerVi: "Tô màu XANH DƯƠNG (blue) cái bánh cạnh người mẹ" }
        ],
        questions: [
          { id: "A1T1_L4_1", type: "svg_colour", audioSegment: { start: 52.0, end: 74.0 }, prompt: "Câu 1: Tô màu chiếc bánh **số 1** (in the boy's hand)", script: "Colour the cake **in his hand** **pink**.", answer: "pink" },
          { id: "A1T1_L4_2", type: "svg_colour", audioSegment: { start: 81.5, end: 110.0 }, prompt: "Câu 2: Tô màu chiếc bánh **số 2** (in front of the small girl)", script: "Colour the **girl's cake** **yellow**.", answer: "yellow" },
          { id: "A1T1_L4_3", type: "svg_colour", audioSegment: { start: 112.0, end: 140.0 }, prompt: "Câu 3: Tô màu chiếc bánh **số 3** (on the mat)", script: "Colour the cake **on the mat** **orange**.", answer: "orange" },
          { id: "A1T1_L4_4", type: "svg_colour", audioSegment: { start: 141.0, end: 180.0 }, prompt: "Câu 4: Tô màu chiếc bánh **số 4** (in front of the cat)", script: "Colour the cake **in front of the cat** **green**.", answer: "green" },
          { id: "A1T1_L4_5", type: "svg_colour", audioSegment: { start: 180.0, end: 207.0 }, prompt: "Câu 5: Tô màu chiếc bánh **số 5** (next to the mother)", script: "Colour the cake **next to the mother** **blue**.", answer: "blue" }
        ]
      }
    ]
  },

  readingWriting: {
    parts: [
      {
        part: 1,
        title: "Part 1: Look and read. Put a tick (✓) or a cross (✗)",
        instruction: "Nhìn hình minh họa và chọn ✓ (Đúng) hoặc ✗ (Sai).",
        questions: [
          { id: "A1T1_RW1_1", type: "tickcross", image: "images/scenes/auth1_t1_RW_p1_1.png", prompt: "1. This is a train.", answer: "tick" },
          { id: "A1T1_RW1_2", type: "tickcross", image: "images/scenes/auth1_t1_RW_p1_2.png", prompt: "2. These are sausages.", answer: "tick" },
          { id: "A1T1_RW1_3", type: "tickcross", image: "images/scenes/auth1_t1_RW_p1_3.png", prompt: "3. These are skirts.", answer: "cross" },
          { id: "A1T1_RW1_4", type: "tickcross", image: "images/scenes/auth1_t1_RW_p1_4.png", prompt: "4. This is a lamp.", answer: "cross" },
          { id: "A1T1_RW1_5", type: "tickcross", image: "images/scenes/auth1_t1_RW_p1_5.png", prompt: "5. This is a watch.", answer: "tick" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Look and read. Write YES or NO (At the Bus Stop)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu nhận định trước (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
        sceneImage: "images/scenes/auth1_t1_RW_p2.png",
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa từng câu nhận định (đạt ≥80% để mở khóa tranh)",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        step1Prep: [
          { id: "A1T1_RW2_P1", promptEn: "Two people are wearing red shorts.", audioEn: "Two people are wearing red shorts.", optionsVi: ["Có hai người đang mặc quần đùi màu đỏ.", "Có hai người đang đội mũ đỏ.", "Có một người đang đi giày đỏ."], answerVi: "Có hai người đang mặc quần đùi màu đỏ." },
          { id: "A1T1_RW2_P2", promptEn: "The door of the house is closed.", audioEn: "The door of the house is closed.", optionsVi: ["Cửa ngôi nhà đang mở.", "Cửa của ngôi nhà đang đóng.", "Cửa sổ ngôi nhà đang mở."], answerVi: "Cửa của ngôi nhà đang đóng." },
          { id: "A1T1_RW2_P3", promptEn: "The dog has brown ears.", audioEn: "The dog has brown ears.", optionsVi: ["Chú chó có đôi tai màu nâu.", "Chú chó có chiếc đuôi màu trắng.", "Chú chó đang ngủ."], answerVi: "Chú chó có đôi tai màu nâu." },
          { id: "A1T1_RW2_P4", promptEn: "The girl in a blue jacket is talking.", audioEn: "The girl in a blue jacket is talking.", optionsVi: ["Bạn gái mặc áo khoác xanh dương đang khóc.", "Bạn gái mặc áo khoác xanh dương đang nói chuyện.", "Bạn gái mặc váy hồng đang chạy."], answerVi: "Bạn gái mặc áo khoác xanh dương đang nói chuyện." },
          { id: "A1T1_RW2_P5", promptEn: "The man with black hair is driving.", audioEn: "The man with black hair is driving.", optionsVi: ["Người đàn ông tóc đen đang lái xe.", "Người đàn ông tóc đen đang đi bộ.", "Người đàn ông đang đọc báo."], answerVi: "Người đàn ông tóc đen đang lái xe." }
        ],
        questions: [
          { id: "A1T1_RW2_1", type: "yesno", prompt: "1. Two people are wearing red shorts.", answer: "no" },
          { id: "A1T1_RW2_2", type: "yesno", prompt: "2. The door of the house is closed.", answer: "yes" },
          { id: "A1T1_RW2_3", type: "yesno", prompt: "3. The dog has brown ears.", answer: "yes" },
          { id: "A1T1_RW2_4", type: "yesno", prompt: "4. The girl in a blue jacket is talking.", answer: "no" },
          { id: "A1T1_RW2_5", type: "yesno", prompt: "5. The man with black hair is driving.", answer: "yes" }
        ]
      },
      {
        part: 3,
        title: "Part 3: Spelling – Fruit (Look at the pictures and write)",
        instruction: "Nhìn tranh trái cây và gõ đúng từ tiếng Anh.",
        questions: [
          { id: "A1T1_RW3_1", type: "input", image: "images/scenes/auth1_t1_RW_p3_1.png", prompt: "1. (a, r, e, p)", answer: "pear" },
          { id: "A1T1_RW3_2", type: "input", image: "images/scenes/auth1_t1_RW_p3_2.png", prompt: "2. (e, m, o, n, l)", answer: "lemon" },
          { id: "A1T1_RW3_3", type: "input", image: "images/scenes/auth1_t1_RW_p3_3.png", prompt: "3. (a, g, r, n, e, o)", answer: "orange" },
          { id: "A1T1_RW3_4", type: "input", image: "images/scenes/auth1_t1_RW_p3_4.png", prompt: "4. (a, n, n, a, b, a)", answer: "banana" },
          { id: "A1T1_RW3_5", type: "input", image: "images/scenes/auth1_t1_RW_p3_5.png", prompt: "5. (e, p, a, e, n, l, i, p, p)", answer: "pineapple" }
        ]
      },
      {
        part: 4,
        title: "Part 4: Read this. Choose a word from the box (A chair)",
        instruction: "Bước 1: Hoàn thành Phần 1A (kho từ) + Phần 1B (hiểu nghĩa từng câu đầy đủ). Đạt ≥80% sẽ mở khóa Bước 2 để gõ trực tiếp vào đoạn văn!",
        sceneImage: "images/scenes/auth1_t1_RW_p4.png",
        step1Title: "🔒 Bước 1 / 2: Phần 1A (Kho từ) + Phần 1B (Hiểu nghĩa từng câu đầy đủ) — Đạt ≥80% để mở khóa Bước 2",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn Kho từ & Gõ vào đoạn văn",
        step1Prep: [
          { id: "A1T1_RW4_A1", section: "1A", sectionTitle: "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ", promptEn: "kitchen", audioEn: "kitchen", optionsVi: ["nhà bếp", "bữa tối", "xe máy"], answerVi: "nhà bếp" },
          { id: "A1T1_RW4_A2", section: "1A", promptEn: "dinner", audioEn: "dinner", optionsVi: ["quyển sách", "bữa tối", "tấm thảm"], answerVi: "bữa tối" },
          { id: "A1T1_RW4_A3", section: "1A", promptEn: "book", audioEn: "book", optionsVi: ["quyển sách", "cánh tay", "nhà bếp"], answerVi: "quyển sách" },
          { id: "A1T1_RW4_A4", section: "1A", promptEn: "tablet", audioEn: "tablet", optionsVi: ["xe máy", "máy tính bảng", "cái chân"], answerVi: "máy tính bảng" },
          { id: "A1T1_RW4_A5", section: "1A", promptEn: "rug", audioEn: "rug", optionsVi: ["tấm thảm", "bữa tối", "quyển sách"], answerVi: "tấm thảm" },
          { id: "A1T1_RW4_B1", section: "1B", sectionTitle: "Phần 1B – Hiểu nghĩa từng câu đầy đủ (vẫn để trống phần cần điền)", promptEn: "In Mark's flat there are **chairs next to the table in the ___**.", audioEn: "In Mark's flat there are chairs next to the table.", optionsVi: ["Trong căn hộ của Mark có những chiếc ghế cạnh bàn trong ...", "Trong căn hộ của Mark không có cái ghế nào.", "Mark thích lái xe máy."], answerVi: "Trong căn hộ của Mark có những chiếc ghế cạnh bàn trong ..." },
          { id: "A1T1_RW4_B2", section: "1B", promptEn: "Mark's family **sit and eat their ___** there.", audioEn: "Mark's family sit and eat there.", optionsVi: ["Gia đình Mark ngồi và ăn ... ở đó.", "Gia đình Mark đi ngủ ở đó.", "Gia đình Mark xem phim ở đó."], answerVi: "Gia đình Mark ngồi và ăn ... ở đó." },
          { id: "A1T1_RW4_B3", section: "1B", promptEn: "Mark sits on his chair and **reads his ___**.", audioEn: "Mark sits on his chair and reads.", optionsVi: ["Mark ngồi trên ghế và đọc ... của cậu ấy.", "Mark ngồi trên ghế và vẽ tranh.", "Mark đứng cạnh cửa sổ."], answerVi: "Mark ngồi trên ghế và đọc ... của cậu ấy." },
          { id: "A1T1_RW4_B4", section: "1B", promptEn: "... listens to his radio or **plays on his ___**.", audioEn: "He listens to his radio or plays.", optionsVi: ["... nghe đài radio hoặc chơi trên ... của cậu ấy.", "... chơi đá bóng ngoài sân.", "... nấu ăn trong bếp."], answerVi: "... nghe đài radio hoặc chơi trên ... của cậu ấy." },
          { id: "A1T1_RW4_B5", section: "1B", promptEn: "There's a **big red and blue ___ on the floor** under his chair.", audioEn: "There is a big red and blue thing on the floor under his chair.", optionsVi: ["Có một ... lớn màu đỏ và xanh dương trên sàn dưới ghế của cậu ấy.", "Có một chú chó ngủ dưới ghế.", "Có một chiếc đèn trên bàn."], answerVi: "Có một ... lớn màu đỏ và xanh dương trên sàn dưới ghế của cậu ấy." }
        ],
        wordBank: [
          { word: "legs", image: "images/vocab/wb_auth1_t1_legs.png", isExample: true },
          { word: "dinner", image: "images/vocab/wb_auth1_t1_dinner.png" },
          { word: "tablet", image: "images/vocab/wb_auth1_t1_tablet.png" },
          { word: "book", image: "images/vocab/wb_auth1_t1_book.png" },
          { word: "arm", image: "images/vocab/wb_auth1_t1_arm.png" },
          { word: "kitchen", image: "images/vocab/wb_auth1_t1_kitchen.png" },
          { word: "motorbike", image: "images/vocab/wb_auth1_t1_motorbike.png" },
          { word: "rug", image: "images/vocab/wb_auth1_t1_rug.png" }
        ],
        passage: "Chairs have four <b>legs</b>. In Mark's flat there are chairs next to the table in the <b>(1) _____</b>. Mark's family sit and eat their <b>(2) _____</b> there. There's a chair in Mark's bedroom too. Mark sits on his chair and reads his <b>(3) _____</b>, listens to his radio or plays on his <b>(4) _____</b>. There's a big red and blue <b>(5) _____</b> on the floor under his chair.",
        questions: [
          { id: "A1T1_RW4_1", type: "input", isWordBankInput: true, prompt: "Chỗ trống (1)", answer: "kitchen" },
          { id: "A1T1_RW4_2", type: "input", isWordBankInput: true, prompt: "Chỗ trống (2)", answer: "dinner" },
          { id: "A1T1_RW4_3", type: "input", isWordBankInput: true, prompt: "Chỗ trống (3)", answer: "book" },
          { id: "A1T1_RW4_4", type: "input", isWordBankInput: true, prompt: "Chỗ trống (4)", answer: "tablet" },
          { id: "A1T1_RW4_5", type: "input", isWordBankInput: true, prompt: "Chỗ trống (5)", answer: "rug" }
        ]
      },
      {
        part: 5,
        title: "Part 5: Story Pictures – At the Zoo (Write ONE-word answers)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu hỏi tiếng Anh trước. Đạt ≥80% sẽ mở khóa 3 tranh câu chuyện để trả lời 1 từ!",
        storyImages: [
          { src: "images/scenes/auth1_t1_RW_p5_1.png", label: "Picture 1 (Tranh 1)" },
          { src: "images/scenes/auth1_t1_RW_p5_2.png", label: "Picture 2 (Tranh 2)" },
          { src: "images/scenes/auth1_t1_RW_p5_3.png", label: "Picture 3 (Tranh 3)" }
        ],
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa của từng câu hỏi (đạt ≥80% để mở khóa 3 tranh câu chuyện)",
        step1Prep: [
          { id: "A1T1_RW5_P1", promptEn: "Who is wearing a hat?", optionsVi: ["Ai đang đội mũ?", "Ai đang vẽ tranh?", "Ai đang bơi?"], answerVi: "Ai đang đội mũ?" },
          { id: "A1T1_RW5_P2", promptEn: "How many animals are drinking now?", optionsVi: ["Các con vật màu gì?", "Bây giờ có bao nhiêu con vật đang uống nước?", "Con voi đang ở đâu?"], answerVi: "Bây giờ có bao nhiêu con vật đang uống nước?" },
          { id: "A1T1_RW5_P3", promptEn: "What is jumping from the tree?", optionsVi: ["Con gì đang nhảy từ trên cây xuống?", "Con gì đang ngủ trên cây?", "Có mấy cái cây?"], answerVi: "Con gì đang nhảy từ trên cây xuống?" },
          { id: "A1T1_RW5_P4", promptEn: "Which child is not happy?", optionsVi: ["Bạn nhỏ nào đang cười?", "Bạn nhỏ nào không vui?", "Bạn nhỏ nào mặc áo đỏ?"], answerVi: "Bạn nhỏ nào không vui?" },
          { id: "A1T1_RW5_P5", promptEn: "What is the boy doing?", optionsVi: ["Cậu bé đang ở đâu?", "Cậu bé đang làm gì?", "Cậu bé mặc quần màu gì?"], answerVi: "Cậu bé đang làm gì?" }
        ],
        questions: [
          { id: "A1T1_RW5_1", type: "input", prompt: "1. Who is wearing a hat? (Picture 1) → the _____", answer: "boy" },
          { id: "A1T1_RW5_2", type: "input", prompt: "2. How many animals are drinking now? (Picture 2) → _____", answer: "4", altAnswers: ["four"] },
          { id: "A1T1_RW5_3", type: "input", prompt: "3. What is jumping from the tree? (Picture 2) → a _____", answer: "monkey" },
          { id: "A1T1_RW5_4", type: "input", prompt: "4. Which child is not happy? (Picture 3) → the _____", answer: "girl" },
          { id: "A1T1_RW5_5", type: "input", prompt: "5. What is the boy doing? (Picture 3) → smiling and _____", answer: "waving", altAnswers: ["laughing", "pointing"] }
        ]
      }
    ]
  },

  speaking: {
    interactive: {
      sceneImage: "images/scenes/auth1_t1_S_scene.png",
      hotspots: {
        man:        { x: 62, y: 34, r: 14, rh: 34, label: "man" },
        woman:      { x: 44, y: 42, r: 14, rh: 34, label: "woman" },
        watermelons:{ x: 16, y: 61, r: 18, rh: 16, label: "watermelons" },
        pineapples: { x: 29, y: 46, r: 14, rh: 14, label: "pineapples" },
        flowers:    { x: 19, y: 34, r: 14, rh: 18, label: "flowers" },
        children:   { x: 56, y: 61, r: 16, rh: 22, label: "two children" }
      },
      pointHotspotKeys: ["man", "woman", "watermelons", "pineapples", "flowers", "children"],
      dropZones: {
        on_table:          { x: 89, y: 57 },
        between_watermelons:{ x: 16, y: 61 },
        under_table:       { x: 89, y: 75 }
      },
      part1Cards: [
        { id: "clock",  label: "clock",  image: "images/scenes/obj_auth1_t1_clock.png" },
        { id: "shell",  label: "shell",  image: "images/scenes/obj_auth1_t1_shell.png" },
        { id: "book",   label: "book",   image: "images/scenes/obj_auth1_t1_book.png" },
        { id: "fish",   label: "fish",   image: "images/scenes/obj_auth1_t1_fish.png" },
        { id: "ruler",  label: "ruler",  image: "images/scenes/obj_auth1_t1_ruler.png" },
        { id: "kite",   label: "kite",   image: "images/scenes/obj_auth1_t1_kite.png" },
        { id: "bear",   label: "bear",   image: "images/scenes/obj_auth1_t1_bear.png" },
        { id: "guitar", label: "guitar", image: "images/scenes/obj_auth1_t1_guitar.png" }
      ],
      steps: [
        { id: "SP_INTRO", partLabel: "Mở đầu (Intro)", mode: "speak", examinerEn: "Hello. My name's Ms Smith. What's your name?", questionVi: "Xin chào. Tên cô là Ms Smith. Tên con là gì?", backupEn: "What's your name?", evalType: "open", topic: "name", sampleAnswer: "Hello! My name's Minh Anh." },
        { id: "SP_P1_INTRO", partLabel: "Part 1: Supermarket Scene (Giới thiệu)", mode: "scene_intro", highlightKey: "man", examinerEn: "Look at this. This is a shop. The people are buying food. Here's the man.", hintVi: "Quan sát cửa hàng thực phẩm và người đàn ông đẩy xe rồi bấm Tiếp tục." },
        { id: "SP_P1_WOMAN", partLabel: "Part 1: Chạm đồ vật trên tranh (1/2)", mode: "point_scene", targetKey: "woman", examinerEn: "Where's the woman?", questionVi: "Người phụ nữ ở đâu?", backupEn: "Is this the woman?", hintVi: "Chạm trực tiếp vào người phụ nữ mặc áo hồng đang nghe điện thoại bên trái." },
        { id: "SP_P1_WM", partLabel: "Part 1: Chạm đồ vật trên tranh (2/2)", mode: "point_scene", targetKey: "watermelons", examinerEn: "Where are the watermelons?", questionVi: "Những quả dưa hấu ở đâu?", backupEn: "Are these the watermelons?", hintVi: "Chạm trực tiếp vào những quả dưa hấu màu xanh trên kệ." },
        { id: "SP_P1_SHELL", partLabel: "Part 1: Thẻ đồ vật 1/3 – Shell", mode: "pick_and_place", cardId: "shell", dropZoneKey: "on_table", pickExaminerEn: "Now look at these. Which is the shell?", pickHintVi: "Tìm và chạm đúng thẻ vỏ sò (shell) trong 8 thẻ.", placeExaminerEn: "I'm putting the shell on the table. Now you put the shell on the table.", placeBackupEn: "Where's the table? On the table.", placeHintVi: "Kéo thả thẻ vỏ sò đặt lên trên cái bàn màu vàng bên phải." },
        { id: "SP_P1_CLOCK", partLabel: "Part 1: Thẻ đồ vật 2/3 – Clock", mode: "pick_and_place", cardId: "clock", dropZoneKey: "between_watermelons", pickExaminerEn: "Which is the clock?", pickHintVi: "Tìm và chạm đúng thẻ đồng hồ (clock) trong 8 thẻ.", placeExaminerEn: "Put the clock between the watermelons.", placeBackupEn: "Where are the watermelons? Between them.", placeHintVi: "Kéo thả thẻ đồng hồ đặt ở giữa hai quả dưa hấu." },
        { id: "SP_P1_BOOK", partLabel: "Part 1: Thẻ đồ vật 3/3 – Book", mode: "pick_and_place", cardId: "book", dropZoneKey: "under_table", pickExaminerEn: "Which is the book?", pickHintVi: "Tìm và chạm đúng thẻ quyển sách (book) trong 8 thẻ.", placeExaminerEn: "Put the book under the table.", placeBackupEn: "Where's the table? Under the table.", placeHintVi: "Kéo thả thẻ quyển sách đặt dưới gầm bàn màu vàng." },
        { id: "SP_P2_PINE_1", partLabel: "Part 2: Chi tiết tranh (Pineapples – Câu 1/3)", mode: "scene_speak", highlightKey: "pineapples", examinerEn: "Now, what are these?", questionVi: "Đây là những quả gì?", backupEn: "Are these pineapples?", evalType: "fixed", keywords: ["pineapple", "pineapples"], sampleAnswer: "They're pineapples." },
        { id: "SP_P2_PINE_2", partLabel: "Part 2: Chi tiết tranh (Pineapples – Câu 2/3)", mode: "scene_speak", highlightKey: "pineapples", examinerEn: "What colour are they?", questionVi: "Chúng màu gì?", backupEn: "Are they yellow?", evalType: "fixed", keywords: ["yellow", "orange", "green"], sampleAnswer: "They're yellow." },
        { id: "SP_P2_PINE_3", partLabel: "Part 2: Chi tiết tranh (Pineapples – Câu 3/3)", mode: "scene_speak", highlightKey: "pineapples", examinerEn: "How many pineapples are there?", questionVi: "Có bao nhiêu quả dứa?", backupEn: "Are there two? Three?", evalType: "fixed", keywords: ["three", "3"], sampleAnswer: "Three. / There are three pineapples." },
        { id: "SP_P2_WOMAN", partLabel: "Part 2: Chi tiết tranh (Woman)", mode: "scene_speak", highlightKey: "woman", examinerEn: "What's the woman doing?", questionVi: "Người phụ nữ đang làm gì?", backupEn: "Is she phoning / talking on the phone?", evalType: "fixed", keywords: ["phone", "phoning", "talking", "calling", "standing", "walking"], sampleAnswer: "She's phoning / talking on the phone." },
        { id: "SP_P2_CHILDREN", partLabel: "Part 2: Chi tiết tranh (Two children)", mode: "scene_speak", highlightKey: "children", examinerEn: "Tell me about the children.", questionVi: "Hãy kể cho cô nghe về hai bạn nhỏ.", backupEn: "Are they waving? Are they sitting?", evalType: "describe", keywords: ["two", "waving", "wave", "sitting", "smiling", "happy", "boy", "boys", "children", "blue", "red", "t-shirt", "shirt", "shorts", "yellow", "blonde", "hair", "they are", "they're"], sampleAnswer: "They're waving. They're smiling." },
        { id: "SP_P3_GUITAR_1", partLabel: "Part 3.1: Object Card – Guitar (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t1_guitar.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is it a guitar?", evalType: "fixed", keywords: ["guitar"], sampleAnswer: "It's a guitar." },
        { id: "SP_P3_GUITAR_2", partLabel: "Part 3.1: Object Card – Guitar (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t1_guitar.png", examinerEn: "Can you play the guitar?", questionVi: "Con có biết chơi đàn ghi-ta không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "No, I can't. / Yes, I can." },
        { id: "SP_P3_GUITAR_3", partLabel: "Part 3.1: Object Card – Guitar (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t1_guitar.png", examinerEn: "What colour is this guitar?", questionVi: "Cây đàn ghi-ta này màu gì?", backupEn: "Is it blue?", evalType: "fixed", keywords: ["blue", "white"], sampleAnswer: "It's blue." },
        { id: "SP_P3_KITE_1", partLabel: "Part 3.2: Object Card – Kite (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t1_kite.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is it a kite?", evalType: "fixed", keywords: ["kite"], sampleAnswer: "It's a kite." },
        { id: "SP_P3_KITE_2", partLabel: "Part 3.2: Object Card – Kite (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t1_kite.png", examinerEn: "Have you got a kite?", questionVi: "Con có một con diều không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I have. / No, I haven't." },
        { id: "SP_P3_KITE_3", partLabel: "Part 3.2: Object Card – Kite (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t1_kite.png", examinerEn: "Where do you play?", questionVi: "Con thường chơi ở đâu?", backupEn: "Do you play in the park?", evalType: "open", topic: "place", sampleAnswer: "In the park. / At home." },
        { id: "SP_P3_FISH_1", partLabel: "Part 3.3: Object Card – Fish (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t1_fish.png", examinerEn: "What's this?", questionVi: "Đây là con gì?", backupEn: "Is it a fish?", evalType: "fixed", keywords: ["fish"], sampleAnswer: "It's a fish." },
        { id: "SP_P3_FISH_2", partLabel: "Part 3.3: Object Card – Fish (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t1_fish.png", examinerEn: "Do you eat fish?", questionVi: "Con có ăn cá không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_FISH_3", partLabel: "Part 3.3: Object Card – Fish (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t1_fish.png", examinerEn: "What's your favourite food?", questionVi: "Món ăn yêu thích của con là gì?", backupEn: "Do you like pizza or chicken?", evalType: "open", topic: "food", sampleAnswer: "My favourite food is pizza / chicken." },
        { id: "SP_P3_RULER_1", partLabel: "Part 3.4: Object Card – Ruler (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t1_ruler.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is it a ruler?", evalType: "fixed", keywords: ["ruler"], sampleAnswer: "It's a ruler." },
        { id: "SP_P3_RULER_2", partLabel: "Part 3.4: Object Card – Ruler (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t1_ruler.png", examinerEn: "Do you use a ruler at school?", questionVi: "Con có dùng thước kẻ ở trường không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_RULER_3", partLabel: "Part 3.4: Object Card – Ruler (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t1_ruler.png", examinerEn: "Is your ruler big or small?", questionVi: "Cái thước của con to hay nhỏ?", backupEn: "Is it small?", evalType: "open", topic: "general", sampleAnswer: "It's small. / It's big." },
        { id: "SP_P4_1", partLabel: "Part 4: Câu hỏi cá nhân (1/3)", mode: "speak", examinerEn: "Now, how old are you?", questionVi: "Con bao nhiêu tuổi?", backupEn: "Are you eight? Nine?", evalType: "open", topic: "age", sampleAnswer: "I'm eight years old." },
        { id: "SP_P4_2", partLabel: "Part 4: Câu hỏi cá nhân (2/3)", mode: "speak", examinerEn: "What's your friend's name?", questionVi: "Bạn của con tên là gì?", backupEn: "Is your friend's name Nam?", evalType: "open", topic: "name", sampleAnswer: "My friend's name is Nam." },
        { id: "SP_P4_3", partLabel: "Part 4: Câu hỏi cá nhân (3/3)", mode: "speak", examinerEn: "Where do you live?", questionVi: "Con sống ở đâu?", backupEn: "Do you live in Hanoi?", evalType: "open", topic: "place", sampleAnswer: "I live in Hanoi / Ho Chi Minh City." },
        { id: "SP_END", partLabel: "Kết thúc Speaking", mode: "finish", examinerEn: "OK. Thank you. Goodbye!", hintVi: "Bấm Hoàn thành Speaking để lưu kết quả." }
      ]
    },
    parts: [
      { part: 1, title: "Part 1: Supermarket Scene & Object Cards", questions: [{ id: "A1T1_S1", prompt: "Where's the woman? Put the shell on the table.", sampleAnswer: "Here it is." }] },
      { part: 2, title: "Part 2: Questions about the Scene", questions: [{ id: "A1T1_S2", prompt: "What are these? How many pineapples are there?", sampleAnswer: "They're pineapples. Three." }] },
      { part: 3, title: "Part 3: Object Cards (Guitar, Kite, Fish, Ruler)", questions: [{ id: "A1T1_S3", prompt: "What's your favourite food?", sampleAnswer: "Pizza / chicken." }] },
      { part: 4, title: "Part 4: Personal Questions", questions: [{ id: "A1T1_S4", prompt: "How old are you? Where do you live?", sampleAnswer: "I'm 8. I live in Hanoi." }] }
    ]
  }
};

window.AUTH1_TEST_2 = {
  id: "AUTH1_T2",
  series: "Authentic Starters 1 (2018)",
  seriesKey: "authentic_1",
  name: "Authentic Starters 1 – Test 2 (Full MP3 + 2D chuẩn gốc)",
  subtitle: "Beach Friends • Toy Cars • A Living Room • Swimming Pool Speaking (100% đúng sách & MP3 gốc)",
  badge: "⭐ Chuẩn MP3 gốc",

  listening: {
    parts: [
      {
        part: 1,
        title: "Part 1: Listen and draw lines (Friends on the Beach)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn nhỏ!",
        audioUrl: "audio/auth1_t2_L_p1.mp3",
        sceneKey: "auth1_t2_L_p1",
        idPrefix: "A1T2_L1",
        fallbackSpeech: "1. Grace is sitting on the sand eating fries. 2. Hugo is standing in the sea eating a burger. 3. Alice is sitting under the tree reading a book. 4. Mark is in the boat fishing. 5. Jill is wearing an orange dress looking at the jellyfish.",
        step1Clips: [
          { id: "A1T2_L1_C1", start: 95.0, end: 117.0, scriptEn: "Who is that girl? She is **sitting on the sand**. That is my friend **Grace**. She is **eating fries**.", optionsVi: ["Grace là bạn gái ngồi trên cát đang ăn khoai tây chiên", "Grace là bạn gái đang đọc sách dưới cây", "Grace là bạn gái mặc váy cam"], answerVi: "Grace là bạn gái ngồi trên cát đang ăn khoai tây chiên" },
          { id: "A1T2_L1_C2", start: 121.0, end: 141.0, scriptEn: "Look at that boy. He is **eating a burger**. Oh that is **Hugo**. He is **standing in the sea**.", optionsVi: ["Hugo là cậu bé đang câu cá trên thuyền", "Hugo là cậu bé đứng dưới biển đang ăn bánh burger", "Hugo là cậu bé chơi cầu lông"], answerVi: "Hugo là cậu bé đứng dưới biển đang ăn bánh burger" },
          { id: "A1T2_L1_C3", start: 144.0, end: 168.0, scriptEn: "Can you see my friend **Alice**? She is **sitting under the tree**. Oh yes, she is **reading a book**.", optionsVi: ["Alice là bạn gái đang ăn khoai tây chiên", "Alice là bạn gái ngồi dưới gốc cây đang đọc sách", "Alice là bạn gái nhìn con sứa"], answerVi: "Alice là bạn gái ngồi dưới gốc cây đang đọc sách" },
          { id: "A1T2_L1_C4", start: 171.0, end: 188.0, scriptEn: "Is that your friend **in the boat** too? **Mark**? Yes, Mark is my friend. Does he like **fishing**? Yes.", optionsVi: ["Mark là cậu bé ngồi trên thuyền đang câu cá", "Mark là cậu bé đứng dưới nước ăn burger", "Mark là cậu bé chơi cầu lông"], answerVi: "Mark là cậu bé ngồi trên thuyền đang câu cá" },
          { id: "A1T2_L1_C5", start: 192.0, end: 215.0, scriptEn: "Is that a **jellyfish** in the water? **Jill's** looking at it. Oh yes, Jill's wearing an **orange dress**.", optionsVi: ["Jill là bạn gái mặc váy cam đang nhìn con sứa dưới nước", "Jill là bạn gái đang ăn khoai tây chiên", "Jill là bạn gái đang đọc sách"], answerVi: "Jill là bạn gái mặc váy cam đang nhìn con sứa dưới nước" }
        ],
        questions: [
          { id: "A1T2_L1_1", type: "svg_match", audioSegment: { start: 95.0, end: 117.0 }, prompt: "Câu 1: Nối tên vào bạn **số 1** (girl eating fries on the sand)", script: "**Grace** is **eating fries** on the sand.", answer: "Grace" },
          { id: "A1T2_L1_2", type: "svg_match", audioSegment: { start: 121.0, end: 141.0 }, prompt: "Câu 2: Nối tên vào bạn **số 2** (boy standing in the sea eating a burger)", script: "**Hugo** is **standing in the sea** eating a burger.", answer: "Hugo" },
          { id: "A1T2_L1_3", type: "svg_match", audioSegment: { start: 144.0, end: 168.0 }, prompt: "Câu 3: Nối tên vào bạn **số 3** (girl reading a book under the tree)", script: "**Alice** is **sitting under the tree** reading.", answer: "Alice" },
          { id: "A1T2_L1_4", type: "svg_match", audioSegment: { start: 171.0, end: 188.0 }, prompt: "Câu 4: Nối tên vào bạn **số 4** (boy fishing in the boat)", script: "**Mark** is **in the boat** fishing.", answer: "Mark" },
          { id: "A1T2_L1_5", type: "svg_match", audioSegment: { start: 192.0, end: 215.0 }, prompt: "Câu 5: Nối tên vào bạn **số 5** (girl in orange dress looking at jellyfish)", script: "**Jill** is wearing an **orange dress** looking at the jellyfish.", answer: "Jill" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Listen and write a name or a number (May's Monster Pink)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại MP3 gốc. Qua Bước 1 sẽ mở khóa ô điền Tên / Số!",
        audioUrl: "audio/auth1_t2_L_p2.mp3",
        fallbackSpeech: "1. Number 12 bus. 2. Robot School, R-O-B-O-T. 3. Six legs. 4. Lucy, L-U-C-Y. 5. Three brown eggs.",
        step1Clips: [
          { id: "A1T2_L2_C1", start: 54.5, end: 73.0, scriptEn: "Where does he live? In a bus. Which number? It's a **number 12** bus.", optionsVi: ["Quái vật sống trên xe buýt số 12 (twelve)", "Quái vật sống trên xe buýt số 6 (six)", "Quái vật sống trên xe buýt số 2 (two)"], answerVi: "Quái vật sống trên xe buýt số 12 (twelve)" },
          { id: "A1T2_L2_C2", start: 81.0, end: 103.5, isNameSpelling: true, spellWord: "Robot", scriptEn: "What's its name? **Robot** School. Is that **R-O-B-O-T**? Yes.", optionsVi: ["Tên trường là Park School (P-A-R-K)", "Tên trường là Robot School (R-O-B-O-T)", "Tên trường là Pink School (P-I-N-K)"], answerVi: "Tên trường là Robot School (R-O-B-O-T)" },
          { id: "A1T2_L2_C3", start: 111.5, end: 126.0, scriptEn: "How many **legs** has he got? Ooh, he's got **six**. **6**.", optionsVi: ["Nó có 3 cái chân (three)", "Nó có 6 cái chân (six)", "Nó có 12 cái chân (twelve)"], answerVi: "Nó có 6 cái chân (six)" },
          { id: "A1T2_L2_C4", start: 130.5, end: 154.0, isNameSpelling: true, spellWord: "Lucy", scriptEn: "A chicken. Her name's **Lucy**. Is that **L-U-C-Y**? Yes.", optionsVi: ["Con gà tên là May (M-A-Y)", "Con gà tên là Lucy (L-U-C-Y)", "Con gà tên là Anna (A-N-N-A)"], answerVi: "Con gà tên là Lucy (L-U-C-Y)" },
          { id: "A1T2_L2_C5", start: 161.0, end: 181.5, scriptEn: "She's got some **eggs**. How many? She's got **three** brown eggs.", optionsVi: ["Con gà có 3 quả trứng nâu (three)", "Con gà có 6 quả trứng (six)", "Con gà có 2 quả trứng (two)"], answerVi: "Con gà có 3 quả trứng nâu (three)" }
        ],
        questions: [
          { id: "A1T2_L2_1", type: "input", audioSegment: { start: 54.5, end: 73.0 }, prompt: "1. What **number** is Pink's bus?", script: "It's a **number 12** bus.", answer: "12", altAnswers: ["twelve"] },
          { id: "A1T2_L2_2", type: "input", isNameSpelling: true, spellWord: "Robot", audioSegment: { start: 81.0, end: 103.5 }, prompt: "2. What is the name of Pink's **school**? → _____ School", script: "**Robot** School (**R-O-B-O-T**).", answer: "Robot", altAnswers: ["robot"] },
          { id: "A1T2_L2_3", type: "input", audioSegment: { start: 111.5, end: 126.0 }, prompt: "3. **How many legs** has Pink got?", script: "He's got **six** legs.", answer: "6", altAnswers: ["six"] },
          { id: "A1T2_L2_4", type: "input", isNameSpelling: true, spellWord: "Lucy", audioSegment: { start: 130.5, end: 154.0 }, prompt: "4. What is the name of the **chicken**?", script: "Her name's **Lucy** (**L-U-C-Y**).", answer: "Lucy", altAnswers: ["lucy"] },
          { id: "A1T2_L2_5", type: "input", audioSegment: { start: 161.0, end: 181.5 }, prompt: "5. **How many eggs** has the chicken got?", script: "She's got **three** brown eggs.", answer: "3", altAnswers: ["three"] }
        ]
      },
      {
        part: 3,
        title: "Part 3: Listen and tick (✓) A, B or C",
        instruction: "Bước 1: Nghe hiểu 5 đoạn hội thoại MP3 gốc. Qua Bước 1 sẽ mở khóa 3 thẻ hình A, B, C để bấm chọn trực tiếp!",
        audioUrl: "audio/auth1_t2_L_p3.mp3",
        fallbackSpeech: "1. Elephants are Pat's favourite animal. 2. Anna's grandmother is playing tennis. 3. The baby can throw the ball. 4. Sam wants a banana. 5. The computer is in the living room.",
        step1Clips: [
          { id: "A1T2_L3_C1", start: 46.0, end: 72.0, scriptEn: "Crocodiles? Oh, I don't like them. Hippos? No, they're ugly. **Elephants** are my favourite!", optionsVi: ["Pat thích cá sấu nhất (crocodiles)", "Pat thích hà mã nhất (hippos)", "Pat thích voi nhất (elephants)"], answerVi: "Pat thích voi nhất (elephants)" },
          { id: "A1T2_L3_C2", start: 76.0, end: 100.5, scriptEn: "Is your grandmother sleeping? No. She's **playing tennis** with her friends.", optionsVi: ["Bà của Anna đang ngủ (sleeping)", "Bà của Anna đang chơi quần vợt (playing tennis)", "Bà của Anna đang bơi (swimming)"], answerVi: "Bà của Anna đang chơi quần vợt (playing tennis)" },
          { id: "A1T2_L3_C3", start: 103.0, end: 127.0, scriptEn: "Can he bounce it? No. And he can't catch it, but he can **throw it**!", optionsVi: ["Em bé biết ném bóng (throw it)", "Em bé biết đập bóng (bounce it)", "Em bé biết bắt bóng (catch it)"], answerVi: "Em bé biết ném bóng (throw it)" },
          { id: "A1T2_L3_C4", start: 132.0, end: 160.0, scriptEn: "There's some pineapple or watermelon? No, thanks. Can I have a **banana**?", optionsVi: ["Sam muốn ăn dứa (pineapple)", "Sam muốn ăn dưa hấu (watermelon)", "Sam muốn ăn một quả chuối (banana)"], answerVi: "Sam muốn ăn một quả chuối (banana)" },
          { id: "A1T2_L3_C5", start: 162.0, end: 186.0, scriptEn: "In your bedroom? No. In your kitchen? No. Our **computer is in the living room**.", optionsVi: ["Máy tính ở trong phòng ngủ (bedroom)", "Máy tính ở trong phòng bếp (kitchen)", "Máy tính ở trong phòng khách (living room)"], answerVi: "Máy tính ở trong phòng khách (living room)" }
        ],
        questions: [
          { id: "A1T2_L3_1", audioSegment: { start: 46.0, end: 72.0 }, prompt: "1. What's **Pat's favourite animal**?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t2_L_p3_q1_A.png" }, { letter: "B", src: "images/scenes/auth1_t2_L_p3_q1_B.png" }, { letter: "C", src: "images/scenes/auth1_t2_L_p3_q1_C.png" }], options: ["A", "B", "C"], answer: "A", script: "**Elephants** are my favourite." },
          { id: "A1T2_L3_2", audioSegment: { start: 76.0, end: 100.5 }, prompt: "2. What is **Anna's grandmother** doing?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t2_L_p3_q2_A.png" }, { letter: "B", src: "images/scenes/auth1_t2_L_p3_q2_B.png" }, { letter: "C", src: "images/scenes/auth1_t2_L_p3_q2_C.png" }], options: ["A", "B", "C"], answer: "C", script: "She's **playing tennis**." },
          { id: "A1T2_L3_3", audioSegment: { start: 103.0, end: 127.0 }, prompt: "3. What can the **baby** do?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t2_L_p3_q3_A.png" }, { letter: "B", src: "images/scenes/auth1_t2_L_p3_q3_B.png" }, { letter: "C", src: "images/scenes/auth1_t2_L_p3_q3_C.png" }], options: ["A", "B", "C"], answer: "B", script: "He can **throw** the ball." },
          { id: "A1T2_L3_4", audioSegment: { start: 132.0, end: 160.0 }, prompt: "4. What does **Sam** want?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t2_L_p3_q4_A.png" }, { letter: "B", src: "images/scenes/auth1_t2_L_p3_q4_B.png" }, { letter: "C", src: "images/scenes/auth1_t2_L_p3_q4_C.png" }], options: ["A", "B", "C"], answer: "B", script: "Can I have a **banana**?" },
          { id: "A1T2_L3_5", audioSegment: { start: 162.0, end: 186.0 }, prompt: "5. Where is the **computer**?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t2_L_p3_q5_A.png" }, { letter: "B", src: "images/scenes/auth1_t2_L_p3_q5_B.png" }, { letter: "C", src: "images/scenes/auth1_t2_L_p3_q5_C.png" }], options: ["A", "B", "C"], answer: "C", script: "In the **living room**." }
        ]
      },
      {
        part: 4,
        title: "Part 4: Listen and colour the toy cars (Tô màu 5 chiếc ô tô đồ chơi)",
        instruction: "Bước 1: Nghe hiểu vị trí & màu sắc 5 chiếc ô tô từ MP3 gốc. Qua Bước 1 sẽ mở khóa tranh tô màu!",
        audioUrl: "audio/auth1_t2_L_p4.mp3",
        sceneKey: "auth1_t2_L_p4",
        idPrefix: "A1T2_L4",
        fallbackSpeech: "1. Colour the car on the truck blue. 2. Colour the car next to the flowers yellow. 3. Colour the car behind the bike green. 4. Colour the car in the dog's mouth purple. 5. Colour the car behind the bag red.",
        step1Clips: [
          { id: "A1T2_L4_C1", start: 43.0, end: 64.5, scriptEn: "Can you see the **big truck**? Colour the **car on the truck** **blue**.", optionsVi: ["Tô màu XANH DƯƠNG (blue) ô tô trên xe tải", "Tô màu VÀNG (yellow) ô tô trên xe tải", "Tô màu ĐỎ (red) ô tô trên xe tải"], answerVi: "Tô màu XANH DƯƠNG (blue) ô tô trên xe tải" },
          { id: "A1T2_L4_C2", start: 79.0, end: 103.5, scriptEn: "There's a toy **car next to the flowers**. Colour the car next to the flowers **yellow**.", optionsVi: ["Tô màu XANH LÁ (green) ô tô cạnh khóm hoa", "Tô màu VÀNG (yellow) ô tô cạnh khóm hoa", "Tô màu TÍM (purple) ô tô cạnh khóm hoa"], answerVi: "Tô màu VÀNG (yellow) ô tô cạnh khóm hoa" },
          { id: "A1T2_L4_C3", start: 113.0, end: 146.0, scriptEn: "Now find the **bike**. There's a **car behind it**. Colour that car **green**.", optionsVi: ["Tô màu XANH LÁ (green) ô tô phía sau xe đạp", "Tô màu ĐỎ (red) ô tô phía sau xe đạp", "Tô màu XANH DƯƠNG (blue) ô tô phía sau xe đạp"], answerVi: "Tô màu XANH LÁ (green) ô tô phía sau xe đạp" },
          { id: "A1T2_L4_C4", start: 155.0, end: 176.5, scriptEn: "The **car is in the dog's mouth**. Can you colour that car **purple**?", optionsVi: ["Tô màu VÀNG (yellow) ô tô trong miệng chú chó", "Tô màu TÍM (purple) ô tô trong miệng chú chó", "Tô màu NÂU (brown) ô tô trong miệng chú chó"], answerVi: "Tô màu TÍM (purple) ô tô trong miệng chú chó" },
          { id: "A1T2_L4_C5", start: 189.0, end: 210.0, scriptEn: "There's a toy **car behind the bag** (between the bag and the tree). Colour it **red**.", optionsVi: ["Tô màu ĐỎ (red) ô tô phía sau cái túi", "Tô màu XANH LÁ (green) ô tô phía sau cái túi", "Tô màu TÍM (purple) ô tô phía sau cái túi"], answerVi: "Tô màu ĐỎ (red) ô tô phía sau cái túi" }
        ],
        questions: [
          { id: "A1T2_L4_1", type: "svg_colour", audioSegment: { start: 43.0, end: 64.5 }, prompt: "Câu 1: Tô màu ô tô **số 1** (on the truck)", script: "Colour the car **on the truck** **blue**.", answer: "blue" },
          { id: "A1T2_L4_2", type: "svg_colour", audioSegment: { start: 79.0, end: 103.5 }, prompt: "Câu 2: Tô màu ô tô **số 2** (next to the flowers)", script: "Colour the car **next to the flowers** **yellow**.", answer: "yellow" },
          { id: "A1T2_L4_3", type: "svg_colour", audioSegment: { start: 113.0, end: 146.0 }, prompt: "Câu 3: Tô màu ô tô **số 3** (behind the bike)", script: "Colour the car **behind the bike** **green**.", answer: "green" },
          { id: "A1T2_L4_4", type: "svg_colour", audioSegment: { start: 155.0, end: 176.5 }, prompt: "Câu 4: Tô màu ô tô **số 4** (in the dog's mouth)", script: "Colour the car **in the dog's mouth** **purple**.", answer: "purple" },
          { id: "A1T2_L4_5", type: "svg_colour", audioSegment: { start: 189.0, end: 210.0 }, prompt: "Câu 5: Tô màu ô tô **số 5** (behind the bag)", script: "Colour the car **behind the bag** **red**.", answer: "red" }
        ]
      }
    ]
  },

  readingWriting: {
    parts: [
      {
        part: 1,
        title: "Part 1: Look and read. Put a tick (✓) or a cross (✗)",
        instruction: "Nhìn hình minh họa và chọn ✓ (Đúng) hoặc ✗ (Sai).",
        questions: [
          { id: "A1T2_RW1_1", type: "tickcross", image: "images/scenes/auth1_t2_RW_p1_1.png", prompt: "1. This is a handbag.", answer: "tick" },
          { id: "A1T2_RW1_2", type: "tickcross", image: "images/scenes/auth1_t2_RW_p1_2.png", prompt: "2. This is a lamp.", answer: "cross" },
          { id: "A1T2_RW1_3", type: "tickcross", image: "images/scenes/auth1_t2_RW_p1_3.png", prompt: "3. These are polar bears.", answer: "tick" },
          { id: "A1T2_RW1_4", type: "tickcross", image: "images/scenes/auth1_t2_RW_p1_4.png", prompt: "4. This is a robot.", answer: "tick" },
          { id: "A1T2_RW1_5", type: "tickcross", image: "images/scenes/auth1_t2_RW_p1_5.png", prompt: "5. This is a motorbike.", answer: "cross" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Look and read. Write YES or NO (In the Bathroom)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu nhận định trước (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
        sceneImage: "images/scenes/auth1_t2_RW_p2.png",
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa từng câu nhận định (đạt ≥80% để mở khóa tranh phòng tắm)",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        step1Prep: [
          { id: "A1T2_RW2_P1", promptEn: "Some clothes are on the chair.", audioEn: "Some clothes are on the chair.", optionsVi: ["Có một số quần áo ở trên ghế.", "Có quần áo ở trong bồn tắm.", "Chiếc ghế ở ngoài vườn."], answerVi: "Có một số quần áo ở trên ghế." },
          { id: "A1T2_RW2_P2", promptEn: "The boy has got brown hair.", audioEn: "The boy has got brown hair.", optionsVi: ["Cậu bé có mái tóc vàng.", "Cậu bé có mái tóc màu nâu.", "Cậu bé đang ngủ."], answerVi: "Cậu bé có mái tóc màu nâu." },
          { id: "A1T2_RW2_P3", promptEn: "There are three boats in the water.", audioEn: "There are three boats in the water.", optionsVi: ["Có ba chiếc thuyền ở trong nước.", "Có ba con vịt ở trong nước.", "Có một chiếc thuyền trên sàn."], answerVi: "Có ba chiếc thuyền ở trong nước." },
          { id: "A1T2_RW2_P4", promptEn: "There is a rug on the floor.", audioEn: "There is a rug on the floor.", optionsVi: ["Có một chiếc gương trên tường.", "Có một tấm thảm trên sàn nhà.", "Có một con mèo trên sàn."], answerVi: "Có một tấm thảm trên sàn nhà." },
          { id: "A1T2_RW2_P5", promptEn: "The girl is wearing green socks.", audioEn: "The girl is wearing green socks.", optionsVi: ["Bạn gái đang đi tất màu đỏ.", "Bạn gái đang đi tất màu xanh lá.", "Bạn gái đang đội mũ xanh lá."], answerVi: "Bạn gái đang đi tất màu xanh lá." }
        ],
        questions: [
          { id: "A1T2_RW2_1", type: "yesno", prompt: "1. Some clothes are on the chair.", answer: "no" },
          { id: "A1T2_RW2_2", type: "yesno", prompt: "2. The boy has got brown hair.", answer: "yes" },
          { id: "A1T2_RW2_3", type: "yesno", prompt: "3. There are three boats in the water.", answer: "no" },
          { id: "A1T2_RW2_4", type: "yesno", prompt: "4. There is a rug on the floor.", answer: "yes" },
          { id: "A1T2_RW2_5", type: "yesno", prompt: "5. The girl is wearing green socks.", answer: "no" }
        ]
      },
      {
        part: 3,
        title: "Part 3: Spelling – Food (Look at the pictures and write)",
        instruction: "Nhìn tranh đồ ăn và gõ đúng từ tiếng Anh.",
        questions: [
          { id: "A1T2_RW3_1", type: "input", image: "images/scenes/auth1_t2_RW_p3_1.png", prompt: "1. (s, f, h, i)", answer: "fish" },
          { id: "A1T2_RW3_2", type: "input", image: "images/scenes/auth1_t2_RW_p3_2.png", prompt: "2. (a, d, b, e, r)", answer: "bread" },
          { id: "A1T2_RW3_3", type: "input", image: "images/scenes/auth1_t2_RW_p3_3.png", prompt: "3. (i, s, c, p, h)", answer: "chips" },
          { id: "A1T2_RW3_4", type: "input", image: "images/scenes/auth1_t2_RW_p3_4.png", prompt: "4. (a, m, t, o, t, o)", answer: "tomato" },
          { id: "A1T2_RW3_5", type: "input", image: "images/scenes/auth1_t2_RW_p3_5.png", prompt: "5. (r, g, u, b, e, r)", answer: "burger" }
        ]
      },
      {
        part: 4,
        title: "Part 4: Read this. Choose a word from the box (A living room)",
        instruction: "Bước 1: Hoàn thành Phần 1A (kho từ) + Phần 1B (hiểu nghĩa từng câu đầy đủ). Đạt ≥80% sẽ mở khóa Bước 2 để gõ trực tiếp vào đoạn văn!",
        sceneImage: "images/scenes/auth1_t2_RW_p4.png",
        step1Title: "🔒 Bước 1 / 2: Phần 1A (Kho từ) + Phần 1B (Hiểu nghĩa từng câu đầy đủ) — Đạt ≥80% để mở khóa Bước 2",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn Kho từ & Gõ vào đoạn văn",
        step1Prep: [
          { id: "A1T2_RW4_A1", section: "1A", sectionTitle: "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ", promptEn: "kitchen", audioEn: "kitchen", optionsVi: ["nhà bếp", "cái thước", "quả kiwi"], answerVi: "nhà bếp" },
          { id: "A1T2_RW4_A2", section: "1A", promptEn: "television", audioEn: "television", optionsVi: ["ghế sofa", "tivi", "đàn piano"], answerVi: "tivi" },
          { id: "A1T2_RW4_A3", section: "1A", promptEn: "sofa", audioEn: "sofa", optionsVi: ["ghế sofa", "những bức tranh", "ngôi nhà"], answerVi: "ghế sofa" },
          { id: "A1T2_RW4_A4", section: "1A", promptEn: "piano", audioEn: "piano", optionsVi: ["cái thước", "đàn piano", "tivi"], answerVi: "đàn piano" },
          { id: "A1T2_RW4_A5", section: "1A", promptEn: "pictures", audioEn: "pictures", optionsVi: ["những bức tranh / ảnh", "nhà bếp", "ghế sofa"], answerVi: "những bức tranh / ảnh" },
          { id: "A1T2_RW4_B1", section: "1B", sectionTitle: "Phần 1B – Hiểu nghĩa từng câu đầy đủ (vẫn để trống phần cần điền)", promptEn: "His living room is **between the dining room and the ___**.", audioEn: "His living room is between the dining room and another room.", optionsVi: ["Phòng khách ở giữa phòng ăn và ...", "Phòng khách ở ngoài công viên.", "Phòng khách không có cửa sổ."], answerVi: "Phòng khách ở giữa phòng ăn và ..." },
          { id: "A1T2_RW4_B2", section: "1B", promptEn: "Ben's family **watches ___ in the living room**.", audioEn: "Ben's family watches in the living room.", optionsVi: ["Gia đình Ben xem ... trong phòng khách.", "Gia đình Ben ngủ trong phòng khách.", "Gia đình Ben nấu ăn trong phòng khách."], answerVi: "Gia đình Ben xem ... trong phòng khách." },
          { id: "A1T2_RW4_B3", section: "1B", promptEn: "Ben and his sister **sit on the ___ and play games** there.", audioEn: "Ben and his sister sit and play games there.", optionsVi: ["Ben và em gái ngồi trên ... và chơi trò chơi ở đó.", "Ben và em gái bơi ở đó.", "Ben và em gái ăn sáng ở đó."], answerVi: "Ben và em gái ngồi trên ... và chơi trò chơi ở đó." },
          { id: "A1T2_RW4_B4", section: "1B", promptEn: "Ben's mum **plays a ___ in the living room**.", audioEn: "Ben's mum plays music in the living room.", optionsVi: ["Mẹ của Ben chơi ... trong phòng khách.", "Mẹ của Ben đá bóng trong phòng khách.", "Mẹ của Ben đọc truyện."], answerVi: "Mẹ của Ben chơi ... trong phòng khách." },
          { id: "A1T2_RW4_B5", section: "1B", promptEn: "There are **___ of the family on the wall**.", audioEn: "There are things of the family on the wall.", optionsVi: ["Có những ... của gia đình ở trên tường.", "Có một chiếc bàn trên tường.", "Có một quả kiwi trên tường."], answerVi: "Có những ... của gia đình ở trên tường." }
        ],
        wordBank: [
          { word: "house", image: "images/vocab/wb_auth1_t2_house.png", isExample: true },
          { word: "piano", image: "images/vocab/wb_auth1_t2_piano.png" },
          { word: "kiwi", image: "images/vocab/wb_auth1_t2_kiwi.png" },
          { word: "kitchen", image: "images/vocab/wb_auth1_t2_kitchen.png" },
          { word: "television", image: "images/vocab/wb_auth1_t2_television.png" },
          { word: "ruler", image: "images/vocab/wb_auth1_t2_ruler.png" },
          { word: "pictures", image: "images/vocab/wb_auth1_t2_pictures.png" },
          { word: "sofa", image: "images/vocab/wb_auth1_t2_sofa.png" }
        ],
        passage: "You find a living room in a <b>house</b> or flat. Ben's living room has a door and two windows. His living room is between the dining room and the <b>(1) _____</b>. Ben's family watches <b>(2) _____</b> in the living room. Ben and his sister sit on the <b>(3) _____</b> and play games there. Ben's mum plays a <b>(4) _____</b> in the living room. There are <b>(5) _____</b> of the family on the wall.",
        questions: [
          { id: "A1T2_RW4_1", type: "input", isWordBankInput: true, prompt: "Chỗ trống (1)", answer: "kitchen" },
          { id: "A1T2_RW4_2", type: "input", isWordBankInput: true, prompt: "Chỗ trống (2)", answer: "television" },
          { id: "A1T2_RW4_3", type: "input", isWordBankInput: true, prompt: "Chỗ trống (3)", answer: "sofa" },
          { id: "A1T2_RW4_4", type: "input", isWordBankInput: true, prompt: "Chỗ trống (4)", answer: "piano" },
          { id: "A1T2_RW4_5", type: "input", isWordBankInput: true, prompt: "Chỗ trống (5)", answer: "pictures" }
        ]
      },
      {
        part: 5,
        title: "Part 5: Story Pictures – In the Garden (Write ONE-word answers)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu hỏi tiếng Anh trước. Đạt ≥80% sẽ mở khóa 3 tranh câu chuyện để trả lời 1 từ!",
        storyImages: [
          { src: "images/scenes/auth1_t2_RW_p5_1.png", label: "Picture 1 (Tranh 1)" },
          { src: "images/scenes/auth1_t2_RW_p5_2.png", label: "Picture 2 (Tranh 2)" },
          { src: "images/scenes/auth1_t2_RW_p5_3.png", label: "Picture 3 (Tranh 3)" }
        ],
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa của từng câu hỏi (đạt ≥80% để mở khóa 3 tranh câu chuyện)",
        step1Prep: [
          { id: "A1T2_RW5_P1", promptEn: "Where is the ball?", optionsVi: ["Quả bóng ở đâu?", "Quả bóng màu gì?", "Ai đang đá bóng?"], answerVi: "Quả bóng ở đâu?" },
          { id: "A1T2_RW5_P2", promptEn: "What is the ball hitting now?", optionsVi: ["Quả bóng đang bay vào đâu / trúng con gì bây giờ?", "Quả bóng đang nằm dưới ghế?", "Ai đang cầm bóng?"], answerVi: "Quả bóng đang bay vào đâu / trúng con gì bây giờ?" },
          { id: "A1T2_RW5_P3", promptEn: "What is the bird doing?", optionsVi: ["Con chim màu gì?", "Con chim đang làm gì?", "Có mấy con chim?"], answerVi: "Con chim đang làm gì?" },
          { id: "A1T2_RW5_P4", promptEn: "Where is the cat?", optionsVi: ["Con mèo đang ăn gì?", "Con mèo đang ở đâu?", "Con mèo màu gì?"], answerVi: "Con mèo đang ở đâu?" },
          { id: "A1T2_RW5_P5", promptEn: "What are the boys playing with now?", optionsVi: ["Các cậu bé đang ở đâu?", "Bây giờ các cậu bé đang chơi với cái gì?", "Các cậu bé mặc áo màu gì?"], answerVi: "Bây giờ các cậu bé đang chơi với cái gì?" }
        ],
        questions: [
          { id: "A1T2_RW5_1", type: "input", prompt: "1. Where is the ball? (Picture 1) → on the _____", answer: "flowers", altAnswers: ["flower"] },
          { id: "A1T2_RW5_2", type: "input", prompt: "2. What is the ball hitting now? (Picture 2) → the _____", answer: "cat" },
          { id: "A1T2_RW5_3", type: "input", prompt: "3. What is the bird doing? (Picture 2) → _____", answer: "flying" },
          { id: "A1T2_RW5_4", type: "input", prompt: "4. Where is the cat? (Picture 3) → in the _____", answer: "tree" },
          { id: "A1T2_RW5_5", type: "input", prompt: "5. What are the boys playing with now? (Picture 3) → a _____", answer: "kite" }
        ]
      }
    ]
  },

  speaking: {
    interactive: {
      sceneImage: "images/scenes/auth1_t2_S_scene.png",
      hotspots: {
        woman:     { x: 19, y: 43, r: 14, rh: 26, label: "woman" },
        girl:      { x: 47, y: 74, r: 14, rh: 20, label: "girl in the water" },
        tree:      { x: 74, y: 24, r: 18, rh: 36, label: "tree" },
        crocodile: { x: 84, y: 65, r: 18, rh: 16, label: "crocodile" },
        boy:       { x: 39, y: 46, r: 14, rh: 18, label: "boy" },
        table:     { x: 11, y: 56, r: 12, rh: 16, label: "table" }
      },
      pointHotspotKeys: ["woman", "girl", "tree", "crocodile", "boy", "table"],
      dropZones: {
        on_table:             { x: 11, y: 50 },
        between_ball_girl:    { x: 60, y: 74 },
        under_tree:           { x: 74, y: 53 }
      },
      part1Cards: [
        { id: "lemon",   label: "lemon",   image: "images/scenes/obj_auth1_t2_lemon.png" },
        { id: "fish",    label: "fish",    image: "images/scenes/obj_auth1_t2_fish.png" },
        { id: "dress",   label: "dress",   image: "images/scenes/obj_auth1_t2_dress.png" },
        { id: "guitar",  label: "guitar",  image: "images/scenes/obj_auth1_t2_guitar.png" },
        { id: "handbag", label: "handbag", image: "images/scenes/obj_auth1_t2_handbag.png" },
        { id: "mouse",   label: "mouse",   image: "images/scenes/obj_auth1_t2_mouse.png" },
        { id: "phone",   label: "phone",   image: "images/scenes/obj_auth1_t2_phone.png" },
        { id: "bike",    label: "bike",    image: "images/scenes/obj_auth1_t2_bike.png" }
      ],
      steps: [
        { id: "SP_INTRO", partLabel: "Mở đầu (Intro)", mode: "speak", examinerEn: "Hello. My name's Ms Smith. What's your name?", questionVi: "Xin chào. Tên cô là Ms Smith. Tên con là gì?", backupEn: "What's your name?", evalType: "open", topic: "name", sampleAnswer: "Hello! My name's Minh Anh." },
        { id: "SP_P1_INTRO", partLabel: "Part 1: Swimming Pool Scene (Giới thiệu)", mode: "scene_intro", highlightKey: "woman", examinerEn: "Look at this. It's a sunny day. The family is in the garden. Here's the woman.", hintVi: "Quan sát khu vườn có bể bơi và người phụ nữ ngồi đọc sách rồi bấm Tiếp tục." },
        { id: "SP_P1_GIRL", partLabel: "Part 1: Chạm đồ vật trên tranh (1/2)", mode: "point_scene", targetKey: "girl", examinerEn: "Where's the girl?", questionVi: "Bạn gái ở đâu?", backupEn: "Is this the girl?", hintVi: "Chạm trực tiếp vào bạn gái đang ở trong bể bơi." },
        { id: "SP_P1_TREE", partLabel: "Part 1: Chạm đồ vật trên tranh (2/2)", mode: "point_scene", targetKey: "tree", examinerEn: "Where's the tree?", questionVi: "Cái cây ở đâu?", backupEn: "Is this the tree?", hintVi: "Chạm trực tiếp vào cây dừa bên trái tranh." },
        { id: "SP_P1_LEMON", partLabel: "Part 1: Thẻ đồ vật 1/3 – Lemon", mode: "pick_and_place", cardId: "lemon", dropZoneKey: "on_table", pickExaminerEn: "Now look at these. Which is the lemon?", pickHintVi: "Tìm và chạm đúng thẻ quả chanh vàng (lemon) trong 8 thẻ.", placeExaminerEn: "I'm putting the lemon on the table. Now you put the lemon on the table.", placeBackupEn: "Where's the table? On the table.", placeHintVi: "Kéo thả thẻ quả chanh đặt lên trên chiếc bàn nhỏ giữa hai ghế dài." },
        { id: "SP_P1_GUITAR", partLabel: "Part 1: Thẻ đồ vật 2/3 – Guitar", mode: "pick_and_place", cardId: "guitar", dropZoneKey: "between_ball_girl", pickExaminerEn: "Which is the guitar?", pickHintVi: "Tìm và chạm đúng thẻ cây đàn ghi-ta (guitar) trong 8 thẻ.", placeExaminerEn: "Put the guitar between the ball and the girl.", placeBackupEn: "Where are the ball and the girl? Between them.", placeHintVi: "Kéo thả thẻ cây đàn đặt giữa quả bóng và bạn gái trong bể bơi." },
        { id: "SP_P1_HANDBAG", partLabel: "Part 1: Thẻ đồ vật 3/3 – Handbag", mode: "pick_and_place", cardId: "handbag", dropZoneKey: "under_tree", pickExaminerEn: "Which is the handbag?", pickHintVi: "Tìm và chạm đúng thẻ túi xách (handbag) trong 8 thẻ.", placeExaminerEn: "Put the handbag under the tree.", placeBackupEn: "Where's the tree? Under the tree.", placeHintVi: "Kéo thả thẻ túi xách đặt dưới gốc cây dừa bên trái." },
        { id: "SP_P2_CROC_1", partLabel: "Part 2: Chi tiết tranh (Crocodile – Câu 1/3)", mode: "scene_speak", highlightKey: "crocodile", examinerEn: "Now, what's this?", questionVi: "Đây là con gì?", backupEn: "Is it a crocodile?", evalType: "fixed", keywords: ["crocodile", "alligator"], sampleAnswer: "It's a crocodile." },
        { id: "SP_P2_CROC_2", partLabel: "Part 2: Chi tiết tranh (Crocodile – Câu 2/3)", mode: "scene_speak", highlightKey: "crocodile", examinerEn: "What colour is it?", questionVi: "Nó màu gì?", backupEn: "Is it green?", evalType: "fixed", keywords: ["green"], sampleAnswer: "It's green." },
        { id: "SP_P2_CROC_3", partLabel: "Part 2: Chi tiết tranh (Crocodile – Câu 3/3)", mode: "scene_speak", highlightKey: "crocodile", examinerEn: "How many crocodiles are there?", questionVi: "Có bao nhiêu con cá sấu?", backupEn: "Is there one? Two?", evalType: "fixed", keywords: ["one", "1"], sampleAnswer: "One. / There is one crocodile." },
        { id: "SP_P2_BOY", partLabel: "Part 2: Chi tiết tranh (Boy)", mode: "scene_speak", highlightKey: "boy", examinerEn: "What's the boy doing?", questionVi: "Cậu bé đang làm gì?", backupEn: "Is he sleeping?", evalType: "fixed", keywords: ["sleeping", "sleep", "lying", "sitting"], sampleAnswer: "He's sleeping." },
        { id: "SP_P2_WOMAN", partLabel: "Part 2: Chi tiết tranh (Woman)", mode: "scene_speak", highlightKey: "woman", examinerEn: "Tell me about the woman.", questionVi: "Hãy kể cho cô nghe về người phụ nữ.", backupEn: "Is she reading? What colour is her dress?", evalType: "describe", keywords: ["reading", "read", "book", "sitting", "chair", "purple", "pink", "dress", "woman", "brown", "hair", "smiling", "happy", "she is", "she's", "wearing"], sampleAnswer: "She's reading a book. She's wearing a purple dress." },
        { id: "SP_P3_BIKE_1", partLabel: "Part 3.1: Object Card – Bike (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t2_bike.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is it a bike?", evalType: "fixed", keywords: ["bike", "bicycle"], sampleAnswer: "It's a bike." },
        { id: "SP_P3_BIKE_2", partLabel: "Part 3.1: Object Card – Bike (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t2_bike.png", examinerEn: "Can you ride a bike?", questionVi: "Con có biết đi xe đạp không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I can." },
        { id: "SP_P3_BIKE_3", partLabel: "Part 3.1: Object Card – Bike (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t2_bike.png", examinerEn: "Is your bike clean or dirty?", questionVi: "Xe đạp của con sạch hay bẩn?", backupEn: "Is it clean?", evalType: "open", topic: "general", sampleAnswer: "It's clean." },
        { id: "SP_P3_FISH_1", partLabel: "Part 3.2: Object Card – Fish (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t2_fish.png", examinerEn: "What's this?", questionVi: "Đây là con gì?", backupEn: "Is it a fish?", evalType: "fixed", keywords: ["fish"], sampleAnswer: "It's a fish." },
        { id: "SP_P3_FISH_2", partLabel: "Part 3.2: Object Card – Fish (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t2_fish.png", examinerEn: "Do you eat fish?", questionVi: "Con có ăn cá không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_FISH_3", partLabel: "Part 3.2: Object Card – Fish (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t2_fish.png", examinerEn: "What's your favourite food?", questionVi: "Món ăn yêu thích của con là gì?", backupEn: "Do you like bananas?", evalType: "open", topic: "food", sampleAnswer: "Bananas. / My favourite food is bananas." },
        { id: "SP_P3_PHONE_1", partLabel: "Part 3.3: Object Card – Phone (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t2_phone.png", examinerEn: "What's this?", questionVi: "Đây là cái gì?", backupEn: "Is it a phone?", evalType: "fixed", keywords: ["phone", "mobile"], sampleAnswer: "It's a phone." },
        { id: "SP_P3_PHONE_2", partLabel: "Part 3.3: Object Card – Phone (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t2_phone.png", examinerEn: "Do you have a phone?", questionVi: "Con có điện thoại không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "No, I don't. / Yes, I do." },
        { id: "SP_P3_PHONE_3", partLabel: "Part 3.3: Object Card – Phone (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t2_phone.png", examinerEn: "What colour is this phone?", questionVi: "Chiếc điện thoại này màu gì?", backupEn: "Is it pink?", evalType: "fixed", keywords: ["pink", "red"], sampleAnswer: "It's pink." },
        { id: "SP_P3_MOUSE_1", partLabel: "Part 3.4: Object Card – Mouse (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t2_mouse.png", examinerEn: "What's this?", questionVi: "Đây là con gì?", backupEn: "Is it a mouse?", evalType: "fixed", keywords: ["mouse"], sampleAnswer: "It's a mouse." },
        { id: "SP_P3_MOUSE_2", partLabel: "Part 3.4: Object Card – Mouse (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t2_mouse.png", examinerEn: "Do you like mice?", questionVi: "Con có thích chuột không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "No, I don't." },
        { id: "SP_P3_MOUSE_3", partLabel: "Part 3.4: Object Card – Mouse (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t2_mouse.png", examinerEn: "What pet would you like to have?", questionVi: "Con muốn nuôi thú cưng nào?", backupEn: "Would you like to have a dog?", evalType: "open", topic: "animal", sampleAnswer: "A dog. / I'd like a dog." },
        { id: "SP_P4_1", partLabel: "Part 4: Câu hỏi cá nhân (1/3)", mode: "speak", examinerEn: "Now, how old are you?", questionVi: "Con bao nhiêu tuổi?", backupEn: "Are you nine?", evalType: "open", topic: "age", sampleAnswer: "I'm nine." },
        { id: "SP_P4_2", partLabel: "Part 4: Câu hỏi cá nhân (2/3)", mode: "speak", examinerEn: "Who do you play with?", questionVi: "Con thường chơi cùng ai?", backupEn: "Do you play with your friends?", evalType: "open", topic: "person", sampleAnswer: "My friends." },
        { id: "SP_P4_3", partLabel: "Part 4: Câu hỏi cá nhân (3/3)", mode: "speak", examinerEn: "What sport do you like?", questionVi: "Con thích môn thể thao nào?", backupEn: "Do you like football?", evalType: "open", topic: "sport", sampleAnswer: "Football. / I like football." },
        { id: "SP_END", partLabel: "Kết thúc Speaking", mode: "finish", examinerEn: "OK. Thank you. Goodbye!", hintVi: "Bấm Hoàn thành Speaking để lưu kết quả." }
      ]
    },
    parts: [
      { part: 1, title: "Part 1: Swimming Pool Scene & Object Cards", questions: [{ id: "A1T2_S1", prompt: "Where's the girl? Put the lemon on the table.", sampleAnswer: "Here it is." }] },
      { part: 2, title: "Part 2: Questions about the Scene", questions: [{ id: "A1T2_S2", prompt: "What's this? What colour is the crocodile?", sampleAnswer: "It's a crocodile. Green." }] },
      { part: 3, title: "Part 3: Object Cards (Bike, Fish, Phone, Mouse)", questions: [{ id: "A1T2_S3", prompt: "Can you ride a bike? What pet would you like?", sampleAnswer: "Yes, I can. A dog." }] },
      { part: 4, title: "Part 4: Personal Questions", questions: [{ id: "A1T2_S4", prompt: "Who do you play with? What sport do you like?", sampleAnswer: "My friends. Football." }] }
    ]
  }
};

window.AUTH1_TEST_3 = {
  id: "AUTH1_T3",
  series: "Authentic Starters 1 (2018)",
  seriesKey: "authentic_1",
  name: "Authentic Starters 1 – Test 3 (Full MP3 + 2D chuẩn gốc)",
  subtitle: "Classroom Friends • Birds • A Beach • Living Room Speaking (100% đúng sách & MP3 gốc)",
  badge: "⭐ Chuẩn MP3 gốc",

  listening: {
    parts: [
      {
        part: 1,
        title: "Part 1: Listen and draw lines (Friends in the Classroom)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại MP3 gốc (tự lặp). Đạt ≥80% sẽ mở khóa Bước 2 để nối tên 5 bạn nhỏ!",
        audioUrl: "audio/auth1_t3_L_p1.mp3",
        sceneKey: "auth1_t3_L_p1",
        idPrefix: "A1T3_L1",
        fallbackSpeech: "1. Sue is opening the cupboard wearing a baseball cap. 2. Alex is painting a picture of a donkey. 3. Lucy is standing next to the door wearing shorts. 4. Matt is holding a big box of crayons. 5. Jill is talking to the teacher.",
        step1Clips: [
          { id: "A1T3_L1_C1", start: 84.0, end: 101.5, scriptEn: "Who's **opening the cupboard**? That's **Sue**. I like Sue's **baseball cap**.", optionsVi: ["Sue là bạn gái đội mũ lưỡi trai đang mở tủ", "Sue là bạn gái mặc quần đùi đứng cạnh cửa", "Sue là bạn gái đang nói chuyện với cô giáo"], answerVi: "Sue là bạn gái đội mũ lưỡi trai đang mở tủ" },
          { id: "A1T3_L1_C2", start: 106.5, end: 121.5, scriptEn: "Where's your friend **Alex**? He's **painting a picture of a donkey**.", optionsVi: ["Alex là cậu bé cầm hộp bút màu", "Alex là cậu bé đang vẽ bức tranh con lừa", "Alex là cậu bé đang xem áp phích trên tường"], answerVi: "Alex là cậu bé đang vẽ bức tranh con lừa" },
          { id: "A1T3_L1_C3", start: 124.5, end: 141.0, scriptEn: "And that's **Lucy**. She's **standing next to the door**. And she's **wearing shorts**.", optionsVi: ["Lucy là bạn gái đang mở tủ", "Lucy là bạn gái mặc quần đùi đứng cạnh cửa ra vào", "Lucy là bạn gái đang nói chuyện với cô giáo"], answerVi: "Lucy là bạn gái mặc quần đùi đứng cạnh cửa ra vào" },
          { id: "A1T3_L1_C4", start: 141.0, end: 159.0, scriptEn: "Can you see **Matt**? Is Matt **holding a big box of crayons**? Yes, he's walking to the table.", optionsVi: ["Matt là cậu bé đang cầm hộp bút sáp màu lớn đi tới bàn", "Matt là cậu bé đang vẽ con lừa", "Matt là cậu bé đang xem tranh ngựa vằn"], answerVi: "Matt là cậu bé đang cầm hộp bút sáp màu lớn đi tới bàn" },
          { id: "A1T3_L1_C5", start: 161.5, end: 179.0, scriptEn: "And one child's **talking to the teacher**. That's **Jill**. Does Jill ask a lot of questions? Oh yes!", optionsVi: ["Jill là bạn gái đang mở tủ", "Jill là bạn gái đang nói chuyện với cô giáo", "Jill là bạn gái đứng cạnh cửa"], answerVi: "Jill là bạn gái đang nói chuyện với cô giáo" }
        ],
        questions: [
          { id: "A1T3_L1_1", type: "svg_match", audioSegment: { start: 84.0, end: 101.5 }, prompt: "Câu 1: Nối tên vào bạn **số 1** (girl wearing a baseball cap, opening cupboard)", script: "**Sue** is wearing a **baseball cap** opening the cupboard.", answer: "Sue" },
          { id: "A1T3_L1_2", type: "svg_match", audioSegment: { start: 106.5, end: 121.5 }, prompt: "Câu 2: Nối tên vào bạn **số 2** (boy painting a donkey)", script: "**Alex** is **painting** a picture of a donkey.", answer: "Alex" },
          { id: "A1T3_L1_3", type: "svg_match", audioSegment: { start: 124.5, end: 141.0 }, prompt: "Câu 3: Nối tên vào bạn **số 3** (girl wearing shorts next to the door)", script: "**Lucy** is **standing next to the door** wearing shorts.", answer: "Lucy" },
          { id: "A1T3_L1_4", type: "svg_match", audioSegment: { start: 141.0, end: 159.0 }, prompt: "Câu 4: Nối tên vào bạn **số 4** (boy holding a box of crayons)", script: "**Matt** is **holding a big box of crayons**.", answer: "Matt" },
          { id: "A1T3_L1_5", type: "svg_match", audioSegment: { start: 161.5, end: 179.0 }, prompt: "Câu 5: Nối tên vào bạn **số 5** (girl talking to the teacher)", script: "**Jill** is **talking to the teacher**.", answer: "Jill" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Listen and write a name or a number (Bill's Monster Drawing)",
        instruction: "Bước 1: Nghe hiểu từng câu thoại MP3 gốc. Qua Bước 1 sẽ mở khóa ô điền Tên / Số!",
        audioUrl: "audio/auth1_t3_L_p2.mp3",
        fallbackSpeech: "1. Ugly, U-G-L-Y. 2. Fifteen drawings. 3. Mrs Rice, R-I-C-E. 4. Twenty boys. 5. Park School, P-A-R-K.",
        step1Clips: [
          { id: "A1T3_L2_C1", start: 62.0, end: 84.0, isNameSpelling: true, spellWord: "Ugly", scriptEn: "Has Bill's monster got a name? Yes, its name is **Ugly**. You spell it **U-G-L-Y**.", optionsVi: ["Con quái vật tên là Ugly (U-G-L-Y)", "Con quái vật tên là Bill (B-I-L-L)", "Con quái vật tên là Pink (P-I-N-K)"], answerVi: "Con quái vật tên là Ugly (U-G-L-Y)" },
          { id: "A1T3_L2_C2", start: 85.0, end: 105.5, scriptEn: "How many drawings of monsters has he got? **Fifteen**. **15**.", optionsVi: ["Cậu ấy có 6 bức tranh (six)", "Cậu ấy có 15 bức tranh quái vật (fifteen)", "Cậu ấy có 20 bức tranh (twenty)"], answerVi: "Cậu ấy có 15 bức tranh quái vật (fifteen)" },
          { id: "A1T3_L2_C3", start: 110.0, end: 144.5, isNameSpelling: true, spellWord: "Rice", scriptEn: "What's his teacher's name? **Mrs Rice**. You spell her name **R-I-C-E**.", optionsVi: ["Cô giáo tên là Mrs Hall (H-A-L-L)", "Cô giáo tên là Mrs Rice (R-I-C-E)", "Cô giáo tên là Mrs Park (P-A-R-K)"], answerVi: "Cô giáo tên là Mrs Rice (R-I-C-E)" },
          { id: "A1T3_L2_C4", start: 156.0, end: 175.5, scriptEn: "Are there lots of children in Bill's class? Yes, there are **twenty** boys in his class.", optionsVi: ["Có 15 bạn trong lớp (fifteen)", "Có 20 bạn nam trong lớp (twenty)", "Có 12 bạn trong lớp (twelve)"], answerVi: "Có 20 bạn nam trong lớp (twenty)" },
          { id: "A1T3_L2_C5", start: 185.0, end: 208.0, isNameSpelling: true, spellWord: "Park", scriptEn: "Which school does Bill go to? He goes to **Park** School. **P-A-R-K**.", optionsVi: ["Trường của Bill là Robot School (R-O-B-O-T)", "Trường của Bill là Park School (P-A-R-K)", "Trường của Bill là Green School (G-R-E-E-N)"], answerVi: "Trường của Bill là Park School (P-A-R-K)" }
        ],
        questions: [
          { id: "A1T3_L2_1", type: "input", isNameSpelling: true, spellWord: "Ugly", audioSegment: { start: 62.0, end: 84.0 }, prompt: "1. What is the **monster's** name?", script: "Its name is **Ugly** (**U-G-L-Y**).", answer: "Ugly", altAnswers: ["ugly"] },
          { id: "A1T3_L2_2", type: "input", audioSegment: { start: 85.0, end: 105.5 }, prompt: "2. **How many drawings** of monsters has Bill got?", script: "He's got **fifteen** drawings.", answer: "15", altAnswers: ["fifteen"] },
          { id: "A1T3_L2_3", type: "input", isNameSpelling: true, spellWord: "Rice", audioSegment: { start: 110.0, end: 144.5 }, prompt: "3. What is Bill's **teacher's** name? → Mrs _____", script: "**Mrs Rice** (**R-I-C-E**).", answer: "Rice", altAnswers: ["rice"] },
          { id: "A1T3_L2_4", type: "input", audioSegment: { start: 156.0, end: 175.5 }, prompt: "4. **How many boys** are in Bill's class?", script: "There are **twenty** boys.", answer: "20", altAnswers: ["twenty"] },
          { id: "A1T3_L2_5", type: "input", isNameSpelling: true, spellWord: "Park", audioSegment: { start: 185.0, end: 208.0 }, prompt: "5. Which **school** does Bill go to? → _____ School", script: "**Park** School (**P-A-R-K**).", answer: "Park", altAnswers: ["park"] }
        ]
      },
      {
        part: 3,
        title: "Part 3: Listen and tick (✓) A, B or C",
        instruction: "Bước 1: Nghe hiểu 5 đoạn hội thoại MP3 gốc. Qua Bước 1 sẽ mở khóa 3 thẻ hình A, B, C để bấm chọn trực tiếp!",
        audioUrl: "audio/auth1_t3_L_p3.mp3",
        fallbackSpeech: "1. Tom can have sausages, tomatoes and peas. 2. Anna is sleeping in the living room armchair. 3. May's mouse has a grey tail, white ears and white body. 4. Ben is playing baseball today. 5. Alex is playing his new computer game.",
        step1Clips: [
          { id: "A1T3_L3_C1", start: 46.0, end: 68.0, scriptEn: "We've got **sausages**. Can we have **tomatoes and peas** with them? Yes, we can.", optionsVi: ["Tom sẽ ăn cá và khoai tây chiên", "Tom sẽ ăn xúc xích, cà chua và đậu Hà Lan", "Tom sẽ ăn gà và bánh mì"], answerVi: "Tom sẽ ăn xúc xích, cà chua và đậu Hà Lan" },
          { id: "A1T3_L3_C2", start: 71.0, end: 94.0, scriptEn: "Is she in the garden? No. In her bedroom? No, **in the living room in the armchair**.", optionsVi: ["Anna đang ngủ trên ghế bành trong phòng khách", "Anna đang ngủ ngoài vườn", "Anna đang ngủ trong phòng ngủ"], answerVi: "Anna đang ngủ trên ghế bành trong phòng khách" },
          { id: "A1T3_L3_C3", start: 97.0, end: 124.0, scriptEn: "My mouse has got a **grey tail**, **white ears** and a **white body**.", optionsVi: ["Chuột của May có đuôi xám, tai trắng và thân trắng", "Chuột của May có thân xám và tai xám", "Chuột của May có tai đen và đuôi trắng"], answerVi: "Chuột của May có đuôi xám, tai trắng và thân trắng" },
          { id: "A1T3_L3_C4", start: 127.0, end: 154.0, scriptEn: "Is Ben playing hockey today? Not today. He's **playing baseball** with his friends.", optionsVi: ["Hôm nay Ben chơi khúc côn cầu (hockey)", "Hôm nay Ben chơi bóng chày (baseball)", "Hôm nay Ben chơi cầu lông (badminton)"], answerVi: "Hôm nay Ben chơi bóng chày (baseball)" },
          { id: "A1T3_L3_C5", start: 158.0, end: 180.0, scriptEn: "Is he riding his bike? No. Drawing pictures? No. He's **playing his new computer game**.", optionsVi: ["Alex đang đạp xe ngoài sân", "Alex đang vẽ tranh", "Alex đang chơi trò chơi máy tính mới"], answerVi: "Alex đang chơi trò chơi máy tính mới" }
        ],
        questions: [
          { id: "A1T3_L3_1", audioSegment: { start: 46.0, end: 68.0 }, prompt: "1. What can **Tom** have for dinner?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t3_L_p3_q1_A.png" }, { letter: "B", src: "images/scenes/auth1_t3_L_p3_q1_B.png" }, { letter: "C", src: "images/scenes/auth1_t3_L_p3_q1_C.png" }], options: ["A", "B", "C"], answer: "C", script: "**Sausages, tomatoes and peas**." },
          { id: "A1T3_L3_2", audioSegment: { start: 71.0, end: 94.0 }, prompt: "2. Where is **Anna**?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t3_L_p3_q2_A.png" }, { letter: "B", src: "images/scenes/auth1_t3_L_p3_q2_B.png" }, { letter: "C", src: "images/scenes/auth1_t3_L_p3_q2_C.png" }], options: ["A", "B", "C"], answer: "A", script: "Sleeping **in the living room in the armchair**." },
          { id: "A1T3_L3_3", audioSegment: { start: 97.0, end: 124.0 }, prompt: "3. Which is **May's mouse**?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t3_L_p3_q3_A.png" }, { letter: "B", src: "images/scenes/auth1_t3_L_p3_q3_B.png" }, { letter: "C", src: "images/scenes/auth1_t3_L_p3_q3_C.png" }], options: ["A", "B", "C"], answer: "A", script: "**Grey tail, white ears, white body**." },
          { id: "A1T3_L3_4", audioSegment: { start: 127.0, end: 154.0 }, prompt: "4. Which sport is **Ben** doing today?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t3_L_p3_q4_A.png" }, { letter: "B", src: "images/scenes/auth1_t3_L_p3_q4_B.png" }, { letter: "C", src: "images/scenes/auth1_t3_L_p3_q4_C.png" }], options: ["A", "B", "C"], answer: "B", script: "He's **playing baseball**." },
          { id: "A1T3_L3_5", audioSegment: { start: 158.0, end: 180.0 }, prompt: "5. What is **Alex** doing now?", optionImages: [{ letter: "A", src: "images/scenes/auth1_t3_L_p3_q5_A.png" }, { letter: "B", src: "images/scenes/auth1_t3_L_p3_q5_B.png" }, { letter: "C", src: "images/scenes/auth1_t3_L_p3_q5_C.png" }], options: ["A", "B", "C"], answer: "C", script: "Playing his **new computer game**." }
        ]
      },
      {
        part: 4,
        title: "Part 4: Listen and colour the birds (Tô màu 5 chú chim)",
        instruction: "Bước 1: Nghe hiểu vị trí & màu sắc 5 chú chim từ MP3 gốc. Qua Bước 1 sẽ mở khóa tranh tô màu!",
        audioUrl: "audio/auth1_t3_L_p4.mp3",
        sceneKey: "auth1_t3_L_p4",
        idPrefix: "A1T3_L4",
        fallbackSpeech: "1. Colour the bird under the tree yellow. 2. Colour the bird on the dog's head pink. 3. Colour the bird behind the girl red. 4. Colour the bird in the flowers brown. 5. Colour the flying bird green.",
        step1Clips: [
          { id: "A1T3_L4_C1", start: 46.0, end: 66.0, scriptEn: "Now, let's colour the **bird under the tree** **yellow**, please.", optionsVi: ["Tô màu VÀNG (yellow) chú chim dưới gốc cây", "Tô màu HỒNG (pink) chú chim dưới gốc cây", "Tô màu ĐỎ (red) chú chim dưới gốc cây"], answerVi: "Tô màu VÀNG (yellow) chú chim dưới gốc cây" },
          { id: "A1T3_L4_C2", start: 80.5, end: 103.5, scriptEn: "And there's a **bird on the dog's head**. Colour the bird on the dog's head **pink**.", optionsVi: ["Tô màu NÂU (brown) chú chim trên đầu chú chó", "Tô màu HỒNG (pink) chú chim trên đầu chú chó", "Tô màu XANH LÁ (green) chú chim trên đầu chú chó"], answerVi: "Tô màu HỒNG (pink) chú chim trên đầu chú chó" },
          { id: "A1T3_L4_C3", start: 115.0, end: 137.5, scriptEn: "One **bird is behind the girl**. Can I do it **red**? Yes, that's good.", optionsVi: ["Tô màu ĐỎ (red) chú chim phía sau bạn gái", "Tô màu VÀNG (yellow) chú chim phía sau bạn gái", "Tô màu XANH DƯƠNG (blue) chú chim phía sau bạn gái"], answerVi: "Tô màu ĐỎ (red) chú chim phía sau bạn gái" },
          { id: "A1T3_L4_C4", start: 146.0, end: 169.0, scriptEn: "Now find the **bird in the flowers**. Colour the bird in the flowers **brown**.", optionsVi: ["Tô màu HỒNG (pink) chú chim trong khóm hoa", "Tô màu NÂU (brown) chú chim trong khóm hoa", "Tô màu XANH LÁ (green) chú chim trong khóm hoa"], answerVi: "Tô màu NÂU (brown) chú chim trong khóm hoa" },
          { id: "A1T3_L4_C5", start: 175.0, end: 209.5, scriptEn: "One **bird's flying**. Colour it **green**.", optionsVi: ["Tô màu XANH LÁ (green) chú chim đang bay", "Tô màu ĐỎ (red) chú chim đang bay", "Tô màu VÀNG (yellow) chú chim đang bay"], answerVi: "Tô màu XANH LÁ (green) chú chim đang bay" }
        ],
        questions: [
          { id: "A1T3_L4_1", type: "svg_colour", audioSegment: { start: 46.0, end: 66.0 }, prompt: "Câu 1: Tô màu chú chim **số 1** (under the tree)", script: "Colour the bird **under the tree** **yellow**.", answer: "yellow" },
          { id: "A1T3_L4_2", type: "svg_colour", audioSegment: { start: 80.5, end: 103.5 }, prompt: "Câu 2: Tô màu chú chim **số 2** (on the dog's head)", script: "Colour the bird **on the dog's head** **pink**.", answer: "pink" },
          { id: "A1T3_L4_3", type: "svg_colour", audioSegment: { start: 115.0, end: 137.5 }, prompt: "Câu 3: Tô màu chú chim **số 3** (behind the girl)", script: "Colour the bird **behind the girl** **red**.", answer: "red" },
          { id: "A1T3_L4_4", type: "svg_colour", audioSegment: { start: 146.0, end: 169.0 }, prompt: "Câu 4: Tô màu chú chim **số 4** (in the flowers)", script: "Colour the bird **in the flowers** **brown**.", answer: "brown" },
          { id: "A1T3_L4_5", type: "svg_colour", audioSegment: { start: 175.0, end: 209.5 }, prompt: "Câu 5: Tô màu chú chim **số 5** (flying)", script: "Colour the **flying** bird **green**.", answer: "green" }
        ]
      }
    ]
  },

  readingWriting: {
    parts: [
      {
        part: 1,
        title: "Part 1: Look and read. Put a tick (✓) or a cross (✗)",
        instruction: "Nhìn hình minh họa và chọn ✓ (Đúng) hoặc ✗ (Sai).",
        questions: [
          { id: "A1T3_RW1_1", type: "tickcross", image: "images/scenes/auth1_t3_RW_p1_1.png", prompt: "1. This is a kite.", answer: "cross" },
          { id: "A1T3_RW1_2", type: "tickcross", image: "images/scenes/auth1_t3_RW_p1_2.png", prompt: "2. These are crayons.", answer: "tick" },
          { id: "A1T3_RW1_3", type: "tickcross", image: "images/scenes/auth1_t3_RW_p1_3.png", prompt: "3. This is a lemon.", answer: "cross" },
          { id: "A1T3_RW1_4", type: "tickcross", image: "images/scenes/auth1_t3_RW_p1_4.png", prompt: "4. This is a spider.", answer: "cross" },
          { id: "A1T3_RW1_5", type: "tickcross", image: "images/scenes/auth1_t3_RW_p1_5.png", prompt: "5. These are ships.", answer: "tick" }
        ]
      },
      {
        part: 2,
        title: "Part 2: Look and read. Write YES or NO (In the Garden)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu nhận định trước (ẩn tranh). Đạt ≥80% sẽ mở khóa Bước 2 để nhìn tranh chọn YES / NO!",
        sceneImage: "images/scenes/auth1_t3_RW_p2.png",
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa từng câu nhận định (đạt ≥80% để mở khóa tranh)",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn tranh chọn YES/NO",
        step1Prep: [
          { id: "A1T3_RW2_P1", promptEn: "The man with black hair is taking a photo.", audioEn: "The man with black hair is taking a photo.", optionsVi: ["Người đàn ông tóc đen đang chụp ảnh.", "Người đàn ông tóc đen đang đọc sách.", "Người đàn ông đang ngủ."], answerVi: "Người đàn ông tóc đen đang chụp ảnh." },
          { id: "A1T3_RW2_P2", promptEn: "The door of the house is open.", audioEn: "The door of the house is open.", optionsVi: ["Cửa ngôi nhà đang đóng.", "Cửa ngôi nhà đang mở.", "Cửa sổ đang đóng."], answerVi: "Cửa ngôi nhà đang mở." },
          { id: "A1T3_RW2_P3", promptEn: "A baby is playing with his toys.", audioEn: "A baby is playing with his toys.", optionsVi: ["Một em bé đang chơi với đồ chơi của bé.", "Một em bé đang khóc.", "Một em bé đang uống sữa."], answerVi: "Một em bé đang chơi với đồ chơi của bé." },
          { id: "A1T3_RW2_P4", promptEn: "The woman in the garden is wearing a red dress.", audioEn: "The woman in the garden is wearing a red dress.", optionsVi: ["Người phụ nữ trong vườn mặc váy xanh.", "Người phụ nữ trong vườn đang mặc váy đỏ.", "Người phụ nữ đang đội mũ đỏ."], answerVi: "Người phụ nữ trong vườn đang mặc váy đỏ." },
          { id: "A1T3_RW2_P5", promptEn: "The brown horse has a white tail.", audioEn: "The brown horse has a white tail.", optionsVi: ["Con ngựa nâu có cái đuôi màu trắng.", "Con ngựa trắng có cái đuôi màu đen.", "Con ngựa đang ăn táo."], answerVi: "Con ngựa nâu có cái đuôi màu trắng." }
        ],
        questions: [
          { id: "A1T3_RW2_1", type: "yesno", prompt: "1. The man with black hair is taking a photo.", answer: "yes" },
          { id: "A1T3_RW2_2", type: "yesno", prompt: "2. The door of the house is open.", answer: "no" },
          { id: "A1T3_RW2_3", type: "yesno", prompt: "3. A baby is playing with his toys.", answer: "yes" },
          { id: "A1T3_RW2_4", type: "yesno", prompt: "4. The woman in the garden is wearing a red dress.", answer: "no" },
          { id: "A1T3_RW2_5", type: "yesno", prompt: "5. The brown horse has a white tail.", answer: "no" }
        ]
      },
      {
        part: 3,
        title: "Part 3: Spelling – Things in the House (Look at the pictures and write)",
        instruction: "Nhìn tranh đồ vật trong nhà và gõ đúng từ tiếng Anh.",
        questions: [
          { id: "A1T3_RW3_1", type: "input", image: "images/scenes/auth1_t3_RW_p3_1.png", prompt: "1. (o, d, o, r)", answer: "door" },
          { id: "A1T3_RW3_2", type: "input", image: "images/scenes/auth1_t3_RW_p3_2.png", prompt: "2. (f, a, o, s)", answer: "sofa" },
          { id: "A1T3_RW3_3", type: "input", image: "images/scenes/auth1_t3_RW_p3_3.png", prompt: "3. (a, c, r, h, i)", answer: "chair" },
          { id: "A1T3_RW3_4", type: "input", image: "images/scenes/auth1_t3_RW_p3_4.png", prompt: "4. (r, i, r, m, o, r)", answer: "mirror" },
          { id: "A1T3_RW3_5", type: "input", image: "images/scenes/auth1_t3_RW_p3_5.png", prompt: "5. (e, v, t, e, l, i, s, i, o, n)", answer: "television" }
        ]
      },
      {
        part: 4,
        title: "Part 4: Read this. Choose a word from the box (A beach)",
        instruction: "Bước 1: Hoàn thành Phần 1A (kho từ) + Phần 1B (hiểu nghĩa từng câu đầy đủ). Đạt ≥80% sẽ mở khóa Bước 2 để gõ trực tiếp vào đoạn văn!",
        sceneImage: "images/scenes/auth1_t3_RW_p4.png",
        step1Title: "🔒 Bước 1 / 2: Phần 1A (Kho từ) + Phần 1B (Hiểu nghĩa từng câu đầy đủ) — Đạt ≥80% để mở khóa Bước 2",
        step2ButtonText: "🔓 Tiếp tục → Mở khóa Bước 2: Nhìn Kho từ & Gõ vào đoạn văn",
        step1Prep: [
          { id: "A1T3_RW4_A1", section: "1A", sectionTitle: "Phần 1A – Hiểu nhanh nghĩa từ trong kho từ", promptEn: "hats", audioEn: "hats", optionsVi: ["những chiếc mũ", "cát", "hà mã"], answerVi: "những chiếc mũ" },
          { id: "A1T3_RW4_A2", section: "1A", promptEn: "books", audioEn: "books", optionsVi: ["những quyển sách", "bút chì", "cá"], answerVi: "những quyển sách" },
          { id: "A1T3_RW4_A3", section: "1A", promptEn: "sand", audioEn: "sand", optionsVi: ["bóng đá", "cát", "biển"], answerVi: "cát" },
          { id: "A1T3_RW4_A4", section: "1A", promptEn: "football", audioEn: "football", optionsVi: ["bóng đá", "những chiếc mũ", "cá"], answerVi: "bóng đá" },
          { id: "A1T3_RW4_A5", section: "1A", promptEn: "fish", audioEn: "fish", optionsVi: ["hà mã", "cá", "cát"], answerVi: "cá" },
          { id: "A1T3_RW4_B1", section: "1B", sectionTitle: "Phần 1B – Hiểu nghĩa từng câu đầy đủ (vẫn để trống phần cần điền)", promptEn: "They **wear ___ on their heads**.", audioEn: "They wear things on their heads.", optionsVi: ["Họ đội ... ở trên đầu.", "Họ đi giày trên chân.", "Họ bơi dưới nước."], answerVi: "Họ đội ... ở trên đầu." },
          { id: "A1T3_RW4_B2", section: "1B", promptEn: "Some people go to sleep and **some sit and read ___** there.", audioEn: "Some people sit and read there.", optionsVi: ["Một số người ngủ và một số người ngồi đọc ... ở đó.", "Mọi người đều đi học.", "Không ai thích bãi biển."], answerVi: "Một số người ngủ và một số người ngồi đọc ... ở đó." },
          { id: "A1T3_RW4_B3", section: "1B", promptEn: "Children **run on the ___**...", audioEn: "Children run on the beach.", optionsVi: ["Trẻ em chạy trên ...", "Trẻ em ngồi trong lớp.", "Trẻ em ngủ trên giường."], answerVi: "Trẻ em chạy trên ..." },
          { id: "A1T3_RW4_B4", section: "1B", promptEn: "... or **play ___ with their friends**.", audioEn: "Or play a sport with their friends.", optionsVi: ["... hoặc chơi ... cùng bạn bè của chúng.", "... hoặc vẽ tranh cùng bạn bè.", "... hoặc nấu ăn."], answerVi: "... hoặc chơi ... cùng bạn bè của chúng." },
          { id: "A1T3_RW4_B5", section: "1B", promptEn: "**___ live in the water** and children like catching them.", audioEn: "Animals live in the water and children like catching them.", optionsVi: ["... sống ở dưới nước và trẻ em thích bắt chúng.", "Hà mã sống trên cây.", "Bút chì sống dưới nước."], answerVi: "... sống ở dưới nước và trẻ em thích bắt chúng." }
        ],
        wordBank: [
          { word: "sea", image: "images/vocab/wb_auth1_t3_sea.png", isExample: true },
          { word: "pencil", image: "images/vocab/wb_auth1_t3_pencil.png" },
          { word: "fish", image: "images/vocab/wb_auth1_t3_fish.png" },
          { word: "books", image: "images/vocab/wb_auth1_t3_books.png" },
          { word: "hippo", image: "images/vocab/wb_auth1_t3_hippo.png" },
          { word: "hats", image: "images/vocab/wb_auth1_t3_hats.png" },
          { word: "football", image: "images/vocab/wb_auth1_t3_football.png" },
          { word: "sand", image: "images/vocab/wb_auth1_t3_sand.png" }
        ],
        passage: "Beaches are next to the <b>sea</b>. People like going to the beach. They wear <b>(1) _____</b> on their heads. Some people go to sleep and some sit and read <b>(2) _____</b> there. Children run on the <b>(3) _____</b> or play <b>(4) _____</b> with their friends. <b>(5) _____</b> live in the water and children like catching them. You can find beautiful shells on beaches too.",
        questions: [
          { id: "A1T3_RW4_1", type: "input", isWordBankInput: true, prompt: "Chỗ trống (1)", answer: "hats" },
          { id: "A1T3_RW4_2", type: "input", isWordBankInput: true, prompt: "Chỗ trống (2)", answer: "books" },
          { id: "A1T3_RW4_3", type: "input", isWordBankInput: true, prompt: "Chỗ trống (3)", answer: "sand" },
          { id: "A1T3_RW4_4", type: "input", isWordBankInput: true, prompt: "Chỗ trống (4)", answer: "football" },
          { id: "A1T3_RW4_5", type: "input", isWordBankInput: true, prompt: "Chỗ trống (5)", answer: "fish" }
        ]
      },
      {
        part: 5,
        title: "Part 5: Story Pictures – Birthday Party (Write ONE-word answers)",
        instruction: "Bước 1: Hiểu nghĩa 5 câu hỏi tiếng Anh trước. Đạt ≥80% sẽ mở khóa 3 tranh câu chuyện để trả lời 1 từ!",
        storyImages: [
          { src: "images/scenes/auth1_t3_RW_p5_1.png", label: "Picture 1 (Tranh 1)" },
          { src: "images/scenes/auth1_t3_RW_p5_2.png", label: "Picture 2 (Tranh 2)" },
          { src: "images/scenes/auth1_t3_RW_p5_3.png", label: "Picture 3 (Tranh 3)" }
        ],
        step1Title: "🔒 Bước 1 / 2: Hiểu đúng nghĩa của từng câu hỏi (đạt ≥80% để mở khóa 3 tranh câu chuyện)",
        step1Prep: [
          { id: "A1T3_RW5_P1", promptEn: "What is the girl holding?", optionsVi: ["Bạn gái đang cầm cái gì?", "Bạn gái mặc áo màu gì?", "Bạn gái đang ở đâu?"], answerVi: "Bạn gái đang cầm cái gì?" },
          { id: "A1T3_RW5_P2", promptEn: "Where is the dad putting the cake?", optionsVi: ["Bố đang ăn cái bánh ở đâu?", "Bố đang đặt cái bánh ở đâu?", "Cái bánh màu gì?"], answerVi: "Bố đang đặt cái bánh ở đâu?" },
          { id: "A1T3_RW5_P3", promptEn: "Who is throwing the ball?", optionsVi: ["Ai đang ném quả bóng?", "Quả bóng màu gì?", "Quả bóng ở đâu?"], answerVi: "Ai đang ném quả bóng?" },
          { id: "A1T3_RW5_P4", promptEn: "Where is the ball now?", optionsVi: ["Ai đang cầm bóng?", "Bây giờ quả bóng ở đâu?", "Có bao nhiêu quả bóng?"], answerVi: "Bây giờ quả bóng ở đâu?" },
          { id: "A1T3_RW5_P5", promptEn: "Who has got cake on his face?", optionsVi: ["Ai bị dính bánh lên mặt?", "Ai đang cắt bánh?", "Ai đang khóc?"], answerVi: "Ai bị dính bánh lên mặt?" }
        ],
        questions: [
          { id: "A1T3_RW5_1", type: "input", prompt: "1. What is the girl holding? (Picture 1) → a _____", answer: "balloon" },
          { id: "A1T3_RW5_2", type: "input", prompt: "2. Where is the dad putting the cake? (Picture 2) → on the _____", answer: "table" },
          { id: "A1T3_RW5_3", type: "input", prompt: "3. Who is throwing the ball? (Picture 2) → the _____", answer: "boy" },
          { id: "A1T3_RW5_4", type: "input", prompt: "4. Where is the ball now? (Picture 3) → on the _____", answer: "cake" },
          { id: "A1T3_RW5_5", type: "input", prompt: "5. Who has got cake on his face? (Picture 3) → _____", answer: "dad", altAnswers: ["father", "man"] }
        ]
      }
    ]
  },

  speaking: {
    interactive: {
      sceneImage: "images/scenes/auth1_t3_S_scene.png",
      hotspots: {
        children: { x: 32, y: 48, r: 20, rh: 26, label: "children" },
        window:   { x: 67, y: 29, r: 18, rh: 26, label: "window" },
        table:    { x: 47, y: 73, r: 18, rh: 18, label: "table" },
        robots:   { x: 33, y: 59, r: 18, rh: 16, label: "robots" },
        baby:     { x: 82, y: 57, r: 14, rh: 20, label: "baby" },
        lorry:    { x: 73, y: 86, r: 14, rh: 14, label: "lorry" }
      },
      pointHotspotKeys: ["children", "window", "table", "robots", "baby", "lorry"],
      dropZones: {
        on_table:      { x: 47, y: 63 },
        next_to_tv:    { x: 12, y: 48 },
        under_chair:   { x: 88, y: 84 }
      },
      part1Cards: [
        { id: "rubber",     label: "rubber",     image: "images/scenes/obj_auth1_t3_rubber.png" },
        { id: "grapes",     label: "grapes",     image: "images/scenes/obj_auth1_t3_grapes.png" },
        { id: "balloon",    label: "balloon",    image: "images/scenes/obj_auth1_t3_balloon.png" },
        { id: "glasses",    label: "glasses",    image: "images/scenes/obj_auth1_t3_glasses.png" },
        { id: "elephant",   label: "elephant",   image: "images/scenes/obj_auth1_t3_elephant.png" },
        { id: "radio",      label: "radio",      image: "images/scenes/obj_auth1_t3_radio.png" },
        { id: "egg",        label: "egg",        image: "images/scenes/obj_auth1_t3_egg.png" },
        { id: "basketball", label: "basketball", image: "images/scenes/obj_auth1_t3_basketball.png" }
      ],
      steps: [
        { id: "SP_INTRO", partLabel: "Mở đầu (Intro)", mode: "speak", examinerEn: "Hello. My name's Ms Smith. What's your name?", questionVi: "Xin chào. Tên cô là Ms Smith. Tên con là gì?", backupEn: "What's your name?", evalType: "open", topic: "name", sampleAnswer: "Hello! My name's Minh Anh." },
        { id: "SP_P1_INTRO", partLabel: "Part 1: Living Room Scene (Giới thiệu)", mode: "scene_intro", highlightKey: "children", examinerEn: "Look at this. This is a living room. The children are playing. Here are the children.", hintVi: "Quan sát phòng khách và hai bạn nhỏ đang chơi trên ghế sofa rồi bấm Tiếp tục." },
        { id: "SP_P1_WIN", partLabel: "Part 1: Chạm đồ vật trên tranh (1/2)", mode: "point_scene", targetKey: "window", examinerEn: "Where's the window?", questionVi: "Cửa sổ ở đâu?", backupEn: "Is this the window?", hintVi: "Chạm trực tiếp vào khung cửa sổ có rèm xanh ở phía trên." },
        { id: "SP_P1_TBL", partLabel: "Part 1: Chạm đồ vật trên tranh (2/2)", mode: "point_scene", targetKey: "table", examinerEn: "Where's the table?", questionVi: "Cái bàn ở đâu?", backupEn: "Is this the table?", hintVi: "Chạm trực tiếp vào chiếc bàn gỗ nhỏ ở giữa phòng." },
        { id: "SP_P1_RADIO", partLabel: "Part 1: Thẻ đồ vật 1/3 – Radio", mode: "pick_and_place", cardId: "radio", dropZoneKey: "on_table", pickExaminerEn: "Now look at these. Which is the radio?", pickHintVi: "Tìm và chạm đúng thẻ chiếc đài radio trong 8 thẻ.", placeExaminerEn: "I'm putting the radio on the table. Now you put the radio on the table.", placeBackupEn: "Where's the table? On the table.", placeHintVi: "Kéo thả thẻ chiếc đài radio đặt lên trên chiếc bàn gỗ giữa phòng." },
        { id: "SP_P1_BALLOON", partLabel: "Part 1: Thẻ đồ vật 2/3 – Balloon", mode: "pick_and_place", cardId: "balloon", dropZoneKey: "next_to_tv", pickExaminerEn: "Which is the balloon?", pickHintVi: "Tìm và chạm đúng thẻ quả bóng bay (balloon) trong 8 thẻ.", placeExaminerEn: "Put the balloon next to the television.", placeBackupEn: "Where's the television? Next to the television.", placeHintVi: "Kéo thả thẻ quả bóng bay đặt cạnh chiếc tivi bên trái." },
        { id: "SP_P1_RUBBER", partLabel: "Part 1: Thẻ đồ vật 3/3 – Rubber", mode: "pick_and_place", cardId: "rubber", dropZoneKey: "under_chair", pickExaminerEn: "Which is the rubber?", pickHintVi: "Tìm và chạm đúng thẻ cục tẩy (rubber) trong 8 thẻ.", placeExaminerEn: "Put the rubber under the chair.", placeBackupEn: "Where's the chair? Under the chair.", placeHintVi: "Kéo thả thẻ cục tẩy đặt dưới gầm chiếc ghế gỗ góc phải." },
        { id: "SP_P2_ROB_1", partLabel: "Part 2: Chi tiết tranh (Robots – Câu 1/3)", mode: "scene_speak", highlightKey: "robots", examinerEn: "Now, what are these?", questionVi: "Đây là những đồ chơi gì?", backupEn: "Are these robots?", evalType: "fixed", keywords: ["robot", "robots"], sampleAnswer: "They're robots." },
        { id: "SP_P2_ROB_2", partLabel: "Part 2: Chi tiết tranh (Robots – Câu 2/3)", mode: "scene_speak", highlightKey: "robots", examinerEn: "What colour are they?", questionVi: "Chúng màu gì?", backupEn: "Are they grey?", evalType: "fixed", keywords: ["grey", "gray", "silver", "white", "red"], sampleAnswer: "They're grey." },
        { id: "SP_P2_ROB_3", partLabel: "Part 2: Chi tiết tranh (Robots – Câu 3/3)", mode: "scene_speak", highlightKey: "robots", examinerEn: "How many robots are there?", questionVi: "Có bao nhiêu con rô-bốt?", backupEn: "Are there two? Three?", evalType: "fixed", keywords: ["three", "3"], sampleAnswer: "Three. / There are three robots." },
        { id: "SP_P2_BABY", partLabel: "Part 2: Chi tiết tranh (Baby)", mode: "scene_speak", highlightKey: "baby", examinerEn: "What's the baby doing?", questionVi: "Em bé đang làm gì?", backupEn: "Is the baby sleeping?", evalType: "fixed", keywords: ["sleeping", "sleep"], sampleAnswer: "The baby is sleeping." },
        { id: "SP_P2_LORRY", partLabel: "Part 2: Chi tiết tranh (Lorry)", mode: "scene_speak", highlightKey: "lorry", examinerEn: "Tell me about the lorry.", questionVi: "Hãy kể cho cô nghe về chiếc xe tải đồ chơi.", backupEn: "What colour is it? Where is it?", evalType: "describe", keywords: ["red", "blue", "floor", "toy", "small", "truck", "lorry", "on the floor", "next to", "it is", "it's"], sampleAnswer: "It's red and blue. It's on the floor." },
        { id: "SP_P3_GRAPES_1", partLabel: "Part 3.1: Object Card – Grapes (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t3_grapes.png", examinerEn: "What are these?", questionVi: "Đây là quả gì?", backupEn: "Are they grapes?", evalType: "fixed", keywords: ["grape", "grapes"], sampleAnswer: "They're grapes." },
        { id: "SP_P3_GRAPES_2", partLabel: "Part 3.1: Object Card – Grapes (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t3_grapes.png", examinerEn: "Do you like grapes?", questionVi: "Con có thích nho không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_GRAPES_3", partLabel: "Part 3.1: Object Card – Grapes (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t3_grapes.png", examinerEn: "What's your favourite fruit?", questionVi: "Loại trái cây yêu thích của con là gì?", backupEn: "Do you like apples?", evalType: "open", topic: "fruit", sampleAnswer: "Apples. / My favourite fruit is apples." },
        { id: "SP_P3_GLASSES_1", partLabel: "Part 3.2: Object Card – Glasses (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t3_glasses.png", examinerEn: "What are these?", questionVi: "Đây là cái gì?", backupEn: "Are they glasses?", evalType: "fixed", keywords: ["glasses", "sunglasses"], sampleAnswer: "They're glasses." },
        { id: "SP_P3_GLASSES_2", partLabel: "Part 3.2: Object Card – Glasses (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t3_glasses.png", examinerEn: "Do you wear glasses?", questionVi: "Con có đeo kính không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "No, I don't. / Yes, I do." },
        { id: "SP_P3_GLASSES_3", partLabel: "Part 3.2: Object Card – Glasses (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t3_glasses.png", examinerEn: "What are you wearing today?", questionVi: "Hôm nay con đang mặc gì?", backupEn: "Are you wearing a T-shirt?", evalType: "open", topic: "clothes", sampleAnswer: "I'm wearing a T-shirt and shorts." },
        { id: "SP_P3_ELEP_1", partLabel: "Part 3.3: Object Card – Elephant (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t3_elephant.png", examinerEn: "What's this?", questionVi: "Đây là con gì?", backupEn: "Is it an elephant?", evalType: "fixed", keywords: ["elephant"], sampleAnswer: "It's an elephant." },
        { id: "SP_P3_ELEP_2", partLabel: "Part 3.3: Object Card – Elephant (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t3_elephant.png", examinerEn: "Do you like elephants?", questionVi: "Con có thích voi không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I do." },
        { id: "SP_P3_ELEP_3", partLabel: "Part 3.3: Object Card – Elephant (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t3_elephant.png", examinerEn: "What's your favourite animal?", questionVi: "Con vật yêu thích của con là gì?", backupEn: "Do you like dogs or cats?", evalType: "open", topic: "animal", sampleAnswer: "Dogs. / My favourite animal is a dog." },
        { id: "SP_P3_BBALL_1", partLabel: "Part 3.4: Object Card – Basketball (Câu 1/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t3_basketball.png", examinerEn: "What's this?", questionVi: "Đây là môn thể thao gì?", backupEn: "Is it basketball?", evalType: "fixed", keywords: ["basketball", "ball"], sampleAnswer: "It's basketball." },
        { id: "SP_P3_BBALL_2", partLabel: "Part 3.4: Object Card – Basketball (Câu 2/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t3_basketball.png", examinerEn: "Can you play basketball?", questionVi: "Con có biết chơi bóng rổ không?", backupEn: "Yes or no?", evalType: "open", topic: "yesno", sampleAnswer: "Yes, I can. / No, I can't." },
        { id: "SP_P3_BBALL_3", partLabel: "Part 3.4: Object Card – Basketball (Câu 3/3)", mode: "card_speak", cardImage: "images/scenes/obj_auth1_t3_basketball.png", examinerEn: "What's your favourite sport?", questionVi: "Môn thể thao yêu thích của con là gì?", backupEn: "Do you like swimming?", evalType: "open", topic: "sport", sampleAnswer: "Swimming. / Football." },
        { id: "SP_P4_1", partLabel: "Part 4: Câu hỏi cá nhân (1/3)", mode: "speak", examinerEn: "Now, how many people are there in your family?", questionVi: "Gia đình con có bao nhiêu người?", backupEn: "Are there four people?", evalType: "open", topic: "number", sampleAnswer: "Four. / There are four people." },
        { id: "SP_P4_2", partLabel: "Part 4: Câu hỏi cá nhân (2/3)", mode: "speak", examinerEn: "What's your favourite lesson at school?", questionVi: "Môn học yêu thích ở trường của con là gì?", backupEn: "Do you like English or art?", evalType: "open", topic: "general", sampleAnswer: "English. / Art." },
        { id: "SP_P4_3", partLabel: "Part 4: Câu hỏi cá nhân (3/3)", mode: "speak", examinerEn: "What do you do after school?", questionVi: "Sau giờ học con thường làm gì?", backupEn: "Do you play with your friends?", evalType: "open", topic: "general", sampleAnswer: "I play with my friends. / I read books." },
        { id: "SP_END", partLabel: "Kết thúc Speaking", mode: "finish", examinerEn: "OK. Thank you. Goodbye!", hintVi: "Bấm Hoàn thành Speaking để lưu kết quả." }
      ]
    },
    parts: [
      { part: 1, title: "Part 1: Living Room Scene & Object Cards", questions: [{ id: "A1T3_S1", prompt: "Where's the window? Put the radio on the table.", sampleAnswer: "Here it is." }] },
      { part: 2, title: "Part 2: Questions about the Scene", questions: [{ id: "A1T3_S2", prompt: "What are these? How many robots are there?", sampleAnswer: "They're robots. Three." }] },
      { part: 3, title: "Part 3: Object Cards (Grapes, Glasses, Elephant, Basketball)", questions: [{ id: "A1T3_S3", prompt: "Do you like grapes? What's your favourite animal?", sampleAnswer: "Yes, I do. Dogs." }] },
      { part: 4, title: "Part 4: Personal Questions", questions: [{ id: "A1T3_S4", prompt: "How many people are in your family?", sampleAnswer: "Four." }] }
    ]
  }
};
